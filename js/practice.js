/* ===== Uygulama (alıştırma) motoru ===== */
function pickFrom(gens, n, seen) {
  const out = []; let order = shuffle(gens.map((_, i) => i)), k = 0, guard = 0;
  while (out.length < n && guard++ < n * 30 && gens.length) {
    if (k >= order.length) { order = shuffle(order); k = 0; }
    let q = null; try { q = gens[order[k]](); } catch (e) { console.warn(e); }
    k++;
    if (!q || seen.has(q.q + (q.answer || ''))) continue;
    if (q.choices) q.choices = [...new Set(q.choices)];
    seen.add(q.q + (q.answer || '')); out.push(q);
  }
  return out;
}
/* Soruların en az %60'ı görselli olacak şekilde seçer */
function buildQuestions(gens, n, vgens = []) {
  const seen = new Set();
  const vis = pickFrom(vgens, Math.ceil(n * .6), seen);
  const rest = pickFrom(gens.concat(vgens), n - vis.length, seen);
  return shuffle(vis.concat(rest));
}
const norm = (s, num) => { s = String(s).trim().toLocaleLowerCase('tr'); return num ? s.replace(/[\s.]/g, '') : s.replace(/\s+/g, ' '); };

class Quiz {
  constructor(root, { title, sub, gens, vgens = [], n = 8, recId, onBack, onRetry }) {
    this.root = root; this.title = title; this.sub = sub; this.recId = recId; this.onBack = onBack; this.onRetry = onRetry;
    this.qs = buildQuestions(gens, n, vgens); this.i = 0; this.score = 0; this.wrongs = [];
    this.render();
  }
  speak(txt) { if (!Store.settings.muted && Store.settings.vol > 0) { Speech.cancel(); Speech.speak(txt.replace(/□/g, 'kutu').replace(/×/g, ' çarpı ').replace(/÷/g, ' bölü ').replace(/−/g, ' eksi '), { rate: Store.settings.speed, volume: Store.settings.vol }); } }
  render() {
    Speech.cancel();
    if (this.i >= this.qs.length) return this.finish();
    const q = this.qs[this.i], tot = this.qs.length;
    this.root.innerHTML = `
      <div class="quiz">
        <button class="back" id="qBack"><svg class="i"><use href="#i-back"/></svg> Geri</button>
        <div class="qhead"><div><h2>${this.title}</h2><div class="muted">${this.sub || ''}</div></div>
          <div class="row"><span class="pill">Soru ${this.i + 1} / ${tot}</span><span class="pill ok">✓ ${this.score} doğru</span></div></div>
        <div class="bar" style="margin-bottom:1rem"><i style="width:${this.i / tot * 100}%"></i></div>
        <div class="qcard">
          <div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap">
            <p class="qtext">${q.q}</p><button class="tbtn tgroup" id="qSpeak" title="Soruyu sesli oku"><svg class="i"><use href="#i-speak"/></svg></button></div>
          ${q.vis ? '<canvas class="qvis" id="qVis"></canvas>' : ''}
          <div id="qAns"></div>
          <div id="qFb"></div>
          <div class="qfoot" id="qFoot"></div>
        </div>
      </div>`;
    this.root.querySelector('#qBack').onclick = () => this.onBack();
    this.root.querySelector('#qSpeak').onclick = () => this.speak(q.q);
    if (q.vis) this.drawVis(q);
    const box = this.root.querySelector('#qAns');
    if (q.type === 'mc' || q.type === 'tf') {
      const ch = q.type === 'tf' ? ['Doğru', 'Yanlış'] : q.choices;
      box.innerHTML = `<div class="choices">${ch.map(c => `<button class="choice">${c}</button>`).join('')}</div>`;
      box.querySelectorAll('.choice').forEach(b => b.onclick = () => this.check(b.textContent, b));
    } else if (q.type === 'input') {
      box.innerHTML = `<div class="ans-row"><input id="qIn" ${q.num ? 'inputmode="numeric"' : ''} autocomplete="off" placeholder="Cevabını yaz"><button class="btn" id="qOk">Kontrol et</button></div>`;
      const inp = box.querySelector('#qIn'); setTimeout(() => { if (window.innerWidth > 700) inp.focus(); }, 50);
      const go = () => { if (inp.value.trim()) this.check(inp.value); };
      box.querySelector('#qOk').onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
    } else if (q.type === 'order') {
      this.sel = [];
      const draw = () => {
        const pool = q.items.filter((_, i) => !this.sel.includes(i));
        box.innerHTML = `<div class="muted" style="margin-bottom:.4rem;font-weight:700">Seçtiklerin:</div><div class="order-out">${this.sel.map(i => `<button data-i="${i}">${q.items[i]}</button>`).join('')}</div>
          <div class="order-pool">${q.items.map((t, i) => this.sel.includes(i) ? '' : `<button data-i="${i}">${t}</button>`).join('')}</div>
          <div class="row"><button class="btn" id="qOk" ${this.sel.length < q.items.length ? 'disabled' : ''}>Kontrol et</button><button class="btn ghost" id="qClr">Temizle</button></div>`;
        box.querySelectorAll('.order-pool button').forEach(b => b.onclick = () => { this.sel.push(+b.dataset.i); Sfx.tick(); draw(); });
        box.querySelectorAll('.order-out button').forEach(b => b.onclick = () => { this.sel = this.sel.filter(x => x !== +b.dataset.i); draw(); });
        box.querySelector('#qClr').onclick = () => { this.sel = []; draw(); };
        box.querySelector('#qOk').onclick = () => this.check(this.sel.map(i => q.items[i]));
      };
      draw();
    }
  }
  drawVis(q) {
    const cv = this.root.querySelector('#qVis'); const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.width / 2 * dpr);
    const x = cv.getContext('2d'); const s = cv.width / 800; x.setTransform(s, 0, 0, s, 0, 0);
    const g = new G(x, 800, 400); g.c = COLORS; x.fillStyle = COLORS.bg; x.fillRect(0, 0, 800, 400);
    try { q.vis(g); } catch (e) { console.warn(e); }
  }
  check(val, btn) {
    const q = this.qs[this.i]; let ok;
    if (q.type === 'order') ok = JSON.stringify(val) === JSON.stringify(q.answer);
    else ok = norm(val, q.num) === norm(q.answer, q.num);
    if (ok) { this.score++; Sfx.ok(); } else { Sfx.no(); this.wrongs.push(this.i); }
    const box = this.root.querySelector('#qAns');
    box.querySelectorAll('button, input').forEach(el => el.disabled = true);
    if (q.type === 'mc' || q.type === 'tf') box.querySelectorAll('.choice').forEach(b => { if (norm(b.textContent) === norm(q.answer)) b.classList.add('right'); else if (b === btn) b.classList.add('wrong'); });
    const ans = q.type === 'order' ? q.answer.join(' → ') : (q.num ? fmt(q.answer) : q.answer);
    this.root.querySelector('#qFb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? '<b>Doğru!</b> ' : `<b>Doğru cevap: ${ans}</b><br>`}${q.explain || ''}</div>`;
    const foot = this.root.querySelector('#qFoot');
    foot.innerHTML = `<button class="btn" id="qNext">${this.i + 1 < this.qs.length ? 'Sonraki soru' : 'Sonucu gör'}</button>`;
    const nb = foot.querySelector('#qNext'); nb.onclick = () => { this.i++; this.render(); }; nb.focus();
  }
  finish() {
    const tot = this.qs.length, pct = Math.round(this.score / tot * 100);
    if (Store.current()) Store.addAttempt(this.recId, this.score, tot, this.wrongs.length);
    const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    if (stars >= 2) Sfx.win();
    const msg = stars === 3 ? 'Muhteşem! Derse hazırsın. 🎉' : stars === 2 ? 'Çok iyi! Birkaç noktayı tekrar edebilirsin.' : stars === 1 ? 'Fena değil. Animasyonu bir kez daha izlemeni öneririm.' : 'Animasyonu tekrar izleyip yeniden dene. Başarabilirsin! 💪';
    this.root.innerHTML = `
      <div class="quiz"><div class="qcard result">
        <div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
        <div class="big">%${pct}</div>
        <p style="font-size:1.2rem;font-weight:800">${this.score} / ${tot} doğru</p>
        <p class="muted">${msg}</p>
        ${Store.current() ? '<p class="muted" style="font-size:.85rem">Sonucun kaydedildi.</p>' : '<p class="muted" style="font-size:.85rem">Misafir modundasın; sonuç kaydedilmedi.</p>'}
        <div class="row" style="justify-content:center;margin-top:1rem">
          <button class="btn" id="rRetry"><svg class="i"><use href="#i-retry"/></svg> Yeni sorularla tekrar</button><button class="btn ghost" id="rBack">Konulara dön</button></div>
      </div></div>`;
    this.root.querySelector('#rRetry').onclick = () => this.onRetry();
    this.root.querySelector('#rBack').onclick = () => this.onBack();
  }
}
