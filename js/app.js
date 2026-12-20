/* ===== Uygulama: yönlendirme, ekranlar, ayarlar ===== */
const App = (() => {
  const $ = s => document.querySelector(s), app = $('#app');
  let player = null;
  const LESSONS = []; THEMES.forEach(t => t.lessons.forEach((l, i) => { l.theme = `${t.no}. Tema · ${t.name}`; l.tid = t.id; l.no = `${t.no}.${i + 1}`; LESSONS.push(l); }));
  const lessonById = id => LESSONS.find(l => l.id === id);
  const themeById = id => THEMES.find(t => t.id === id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toast = (m) => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); };
  const starsOf = p => p == null ? '' : (p >= 90 ? '★★★' : p >= 70 ? '★★☆' : p >= 50 ? '★☆☆' : '☆☆☆');
  const recOf = (s, id) => (s && s.lessons[id]) || null;
  const I = (n, st = '') => `<svg class="i"${st ? ` style="${st}"` : ''}><use href="#${n.includes('-') ? n : 'i-' + n}"/></svg>`;
  const TICON = { t1: 't-num', t2: 't-scale', t3: 't-geo', t4: 't-ruler', t5: 't-stat', t6: 't-dice' };
  const tvar = t => `--tc:var(--c${t.no})`;
  const ring = (p, label, st = '') => `<span class="ring" style="--p:${Math.round(p)};${st}"><span>${label}</span></span>`;
  const initials = n => n.split(/\s+/).map(w => w[0] || '').join('').slice(0, 2).toLocaleUpperCase('tr');
  const ss = { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return ss[k]; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} ss[k] = v; }, del: k => { try { sessionStorage.removeItem(k); } catch (e) {} delete ss[k]; } };
  /* sayfa içi pencere (alert/confirm/prompt yerine) */
  function dialog({ title, html = '', input = null, ok = 'Tamam', cancel = 'Vazgeç', danger = false }) {
    return new Promise(res => {
      const w = document.createElement('div'); w.className = 'modal';
      w.innerHTML = `<div class="mbox card"><h3>${title}</h3><div class="mbody">${html}</div>${input !== null ? `<input class="min" id="mIn" value="${esc(input)}" maxlength="12" inputmode="numeric">` : ''}
        <div class="row" style="justify-content:flex-end;margin-top:1rem">${cancel ? `<button class="btn ghost" data-r="0">${cancel}</button>` : ''}<button class="btn ${danger ? 'danger' : ''}" data-r="1">${ok}</button></div></div>`;
      document.body.appendChild(w); const inp = w.querySelector('#mIn'); if (inp) inp.focus();
      w.onclick = e => { const b = e.target.closest('[data-r]'); if (!b && e.target !== w) return; const r = b ? b.dataset.r === '1' : false; w.remove(); res(r ? (inp ? inp.value : true) : (inp ? null : false)); };
    });
  }

  /* ---------- ayarlar ---------- */
  function applySettings() {
    const st = Store.settings;
    document.documentElement.dataset.theme = st.theme; COLORS = readColors();
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    document.documentElement.style.setProperty('--fs', st.board ? st.fs * 1.3 : st.fs);
    document.body.classList.toggle('board', st.board); $('#btnBoard').classList.toggle('on', st.board);
    $('#btnMute').innerHTML = I(st.muted || st.vol === 0 ? 'mute' : 'vol');
    $('#volRange').value = Math.round(st.vol * 100);
    const s = Store.current(); $('#studentName').textContent = s ? s.name.split(' ')[0] : 'Giriş'; $('#studentAv').innerHTML = s ? esc(initials(s.name)) : I('user', 'width:1rem;height:1rem');
    document.querySelectorAll('#themePop [data-t]').forEach(b => b.classList.toggle('cur', b.dataset.t === st.theme));
  }
  function bindTop() {
    $('#btnHome').onclick = () => go('#/');
    $('#btnFontUp').onclick = () => { Store.setSetting('fs', Math.min(1.6, +(Store.settings.fs + .1).toFixed(2))); applySettings(); toast('Yazı boyutu: %' + Math.round(Store.settings.fs * 100)); };
    $('#btnFontDown').onclick = () => { Store.setSetting('fs', Math.max(.8, +(Store.settings.fs - .1).toFixed(2))); applySettings(); toast('Yazı boyutu: %' + Math.round(Store.settings.fs * 100)); };
    $('#btnMute').onclick = () => { Store.setSetting('muted', !Store.settings.muted); if (Store.settings.muted) Speech.cancel(); applySettings(); player && player.setMuted(); toast(Store.settings.muted ? 'Ses kapatıldı' : 'Ses açıldı'); };
    $('#volRange').oninput = e => { Store.setSetting('vol', e.target.value / 100); if (Store.settings.vol > 0 && Store.settings.muted) Store.setSetting('muted', false); applySettings(); };
    $('#volRange').onchange = () => player && player.restartSpeech();
    $('#btnBoard').onclick = () => { Store.setSetting('board', !Store.settings.board); applySettings(); toast(Store.settings.board ? 'Akıllı tahta modu açık' : 'Akıllı tahta modu kapalı'); setTimeout(() => player && player.resize(), 50); };
    const pop = $('#themePop');
    $('#btnTheme').onclick = e => { e.stopPropagation(); pop.hidden = !pop.hidden; };
    pop.querySelectorAll('button').forEach(b => b.onclick = () => { Store.setSetting('theme', b.dataset.t); applySettings(); pop.hidden = true; if (location.hash.startsWith('#/p/') || location.hash.startsWith('#/tt/')) route(); });
    document.addEventListener('click', e => { if (!pop.hidden && !pop.contains(e.target)) pop.hidden = true; });
    $('#btnStudent').onclick = () => go('#/ogrenci');
  }

  /* ---------- yönlendirme ---------- */
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function route() {
    if (player) { player.destroy(); player = null; }
    Speech.cancel(); window.scrollTo(0, 0);
    const h = location.hash.replace(/^#\/?/, '').split('/');
    if (!Store.current() && !ss.get('mat5_guest') && h[0] !== 'ogrenci' && h[0] !== 'ogretmen') return viewStudent(true);
    switch (h[0]) {
      case 't': return viewTheme(h[1]);
      case 'w': return viewWatch(h[1]);
      case 'p': return viewPractice(h[1]);
      case 'tt': return viewThemeTest(h[1]);
      case 'ogrenci': return viewStudent(false);
      case 'rapor': return viewReport();
      case 'ogretmen': return viewTeacher();
      default: return viewHome();
    }
  }

  /* ---------- ana sayfa ---------- */
  function viewHome() {
    const s = Store.current();
    const watched = s ? LESSONS.filter(l => recOf(s, l.id)?.watched).length : 0;
    const scores = s ? LESSONS.map(l => recOf(s, l.id)?.best).filter(v => v != null) : [];
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
    const nextL = LESSONS.find(l => !recOf(s, l.id)?.watched) || LESSONS.find(l => (recOf(s, l.id)?.best ?? 0) < 70) || LESSONS[0];
    const pct = watched / LESSONS.length * 100;
    app.innerHTML = `
      <section class="hero fade-in"><span class="deco">π</span>
        <div style="position:relative">
          <div class="eyebrow" style="color:inherit;opacity:.85">5. Sınıf Matematik · Ders öncesi hazırlık</div>
          <h1>${s ? `Merhaba ${esc(s.name.split(' ')[0])}, derse hazır mısın?` : 'Derse hazır gel, derste parla!'}</h1>
          <p>Konuları sesli animasyonlarla izle, ardından uygulama bölümünde kendini dene. Öğretmenin ilerlemeni görebilir.</p>
          <div class="row"><button class="btn" id="goNext">${I('play', 'width:1rem;height:1rem')} ${watched ? 'Kaldığın yerden devam et' : 'İlk konuyu başlat'}</button>
            <button class="btn ghost" onclick="location.hash='#/rapor'">${I('chart')} Raporum</button></div>
          <div style="margin-top:.8rem;font-size:.85rem;opacity:.85">Sıradaki: <b>${nextL.no} ${nextL.title}</b></div>
        </div>
        <div class="hstats">
          <div class="hstat wide">${ring(pct, '%' + Math.round(pct))}<div><b>${watched}/${LESSONS.length}</b><span>izlenen konu</span></div></div>
          <div class="hstat"><b>${avg == null ? '–' : '%' + avg}</b><span>ortalama puan</span></div>
          <div class="hstat"><b>${Math.round(LESSONS.reduce((a, l) => a + lessonDur(l), 0) / 60)} dk</b><span>toplam animasyon</span></div>
        </div>
      </section>
      <div class="sec-h"><h2>Temalar</h2><button class="btn sm ghost" onclick="location.hash='#/ogretmen'">${I('teach')} Öğretmen paneli</button></div>
      <div class="theme-grid">${THEMES.map((t, k) => {
        const w = s ? t.lessons.filter(l => recOf(s, l.id)?.watched).length : 0, tp = w / t.lessons.length * 100;
        return `<button class="tcard fade-in" style="${tvar(t)};animation-delay:${k * 60}ms" data-t="${t.id}">
          <div class="top"><span class="ico"><svg class="i"><use href="#${TICON[t.id]}"/></svg></span><span class="num">${t.no}</span></div>
          <div class="body"><span class="eyebrow">${t.no}. Tema · ${t.lessons.length} konu · ⏱ ${fmtDur(t.lessons.reduce((a, l) => a + lessonDur(l), 0))}</span><h3>${t.name}</h3><p>${t.desc}</p>
            <div class="foot"><span class="pill ${w === t.lessons.length ? 'ok' : ''}">${w}/${t.lessons.length} izlendi</span>${ring(tp, Math.round(tp) + '%')}</div></div></button>`; }).join('')}</div>
      <p class="credit">Anlatım sesi: <a href="https://huggingface.co/ozgurguler/ahenk-cep-tr" target="_blank" rel="noopener">Ahenk Cep</a> (Özgür Güler, CC BY 4.0) ile üretilmiş <b>yapay zekâ sesidir</b>; gerçek bir kişiye ait değildir. Uygulama bölümündeki soruları cihazın kendi Türkçe sesi okur.</p>`;
    app.querySelectorAll('.tcard').forEach(b => b.onclick = () => go('#/t/' + b.dataset.t));
    $('#goNext').onclick = () => go('#/w/' + nextL.id);
  }

  /* ---------- tema sayfası ---------- */
  function viewTheme(tid) {
    const t = themeById(tid); if (!t) return go('#/'); const s = Store.current();
    const tr = recOf(s, 'tema:' + t.id);
    app.innerHTML = `<div style="${tvar(t)}">
      <button class="back" onclick="location.hash='#/'">${I('back')} Temalar</button>
      <section class="tband fade-in"><span class="ico"><svg class="i"><use href="#${TICON[t.id]}"/></svg></span>
        <div style="flex:1;min-width:220px;position:relative;z-index:1"><div style="opacity:.85;font-weight:700;font-size:.85rem">${t.no}. Tema · ${t.lessons.length} konu · ⏱ toplam ${fmtDur(t.lessons.reduce((a, l) => a + lessonDur(l), 0))}</div><h1>${t.name}</h1><p>${t.desc}</p></div>
        <button class="btn" id="btnTT">${I('trophy')} Tema Testi ${tr?.best != null ? `· %${tr.best}` : ''}</button></section>
      <div class="lesson-list">${t.lessons.map((l, i) => { const r = recOf(s, l.id);
        return `<div class="card lrow fade-in ${r?.watched ? 'done' : ''}" style="animation-delay:${i * 50}ms"><div class="n">${r?.watched ? '✓' : `${t.no}.${i + 1}`}</div>
          <div><h3>${l.title}</h3><div class="muted" style="font-size:.9rem;margin-top:.15rem">${l.goal}</div>
            <div class="meta"><span class="pill">${l.code}</span><span class="pill">⏱ ${fmtDur(lessonDur(l))}</span><span class="pill">${l.scenes.length} sahne</span><span class="pill">8 soru</span>${Store.notes(l.id).length ? `<span class="pill">✎ ${Store.notes(l.id).length} not</span>` : ''}
            ${r?.best != null ? `<span class="pill ok">En iyi %${r.best}</span><span class="stars">${starsOf(r.best)}</span>` : ''}</div></div>
          <div class="acts"><button class="btn" data-w="${l.id}">${I('play', 'width:.95rem;height:.95rem')} İzle</button><button class="btn ghost" data-p="${l.id}">${I('pen')} Uygula</button></div></div>`; }).join('')}</div></div>`;
    app.querySelectorAll('[data-w]').forEach(b => b.onclick = () => go('#/w/' + b.dataset.w));
    app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => go('#/p/' + b.dataset.p));
    $('#btnTT').onclick = () => go('#/tt/' + t.id);
  }

  /* ---------- izleme ---------- */
  function viewWatch(lid) {
    const l = lessonById(lid); if (!l) return go('#/');
    const idx = LESSONS.indexOf(l), next = LESSONS[idx + 1];
    app.innerHTML = `
      <button class="back watch-back" onclick="location.hash='#/t/${l.tid}'">${I('back')} ${l.theme}</button>
      <div class="watch-head"><div><div class="eyebrow">${l.no} · ${l.code} · ${l.scenes.length} sahne · <span class="dur">⏱ ${fmtDur(lessonDur(l))}</span></div><h1>${l.title}</h1><div class="muted">${l.goal}</div></div></div>
      <div class="player-wrap">
        <div><div id="pl"></div>
          <div id="nEdit"></div>
          ${!window.AHENK_AUDIO && (!Speech.ok || !Speech.hasTR) ? `<div class="voice-warn">Bu cihazda Türkçe ses bulunamadı; animasyon altyazılarla oynatılır.</div>` : ''}
          <div class="after"><button class="btn" id="goPr">${I('pen')} Uygulamaya geç</button><button class="btn ghost" id="addNote">${I('pen')} Bu ana not ekle</button><button class="btn ghost" id="sumBtn">💡 Hap bilgi özeti</button>
            <label class="switch" title="Her sahnenin sonunda 3 saniyelik özet kartı"><input type="checkbox" id="hapTog" ${Store.settings.hap !== false ? 'checked' : ''}> Özet kartları</label>${next ? `<button class="btn ghost" id="goNext">Sonraki konu: ${next.no} ${I('arrow')}</button>` : ''}</div></div>
        <aside><div class="card chapters"><h3>Sahneler <span class="pill">${fmtDur(lessonDur(l))}</span></h3><div id="chaps"></div></div>
          <div class="card notes"><h3>Notlarım <span class="pill" id="nCount">0</span></h3><div id="nList"></div></div></aside>
      </div>`;
    const chaps = $('#chaps');
    const drawChaps = cur => { const r = recOf(Store.current(), l.id); chaps.innerHTML = l.scenes.map((sc, i) => `<button class="chap ${i === cur ? 'cur' : ''} ${r && r.scenes.includes(i) ? 'done' : ''}" data-i="${i}"><b>${i + 1}</b><span style="flex:1">${sc.t}</span><small class="muted">${fmtTime(sceneDur(l, i))}</small></button>`).join('');
      chaps.querySelectorAll('.chap').forEach(b => b.onclick = () => player.go(+b.dataset.i, true)); };
    /* --- notlar --- */
    const stamp = n => { let t = 0; for (let i = 0; i < n.si; i++) t += sceneDur(l, i); return fmtTime(t + n.t); };
    const drawNotes = (flashId) => {
      const ns = Store.notes(l.id); $('#nCount').textContent = ns.length; player.setMarks(ns);
      $('#nList').innerHTML = !Store.current() ? '<p class="muted" style="font-size:.88rem">Not ekleyebilmek için öğrenci girişi yapmalısın.</p>'
        : ns.length ? ns.map(n => `<div class="note ${n.id === flashId ? 'flash' : ''}" data-id="${n.id}"><div class="nh"><button class="ts" data-go="${n.id}" title="Bu ana git">▶ ${stamp(n)} · Sahne ${n.si + 1}</button>
            <span class="na"><button data-ed="${n.id}" title="Düzenle">${I('pen')}</button><button data-del="${n.id}" title="Sil">✕</button></span></div><p>${esc(n.text)}</p></div>`).join('')
        : '<p class="muted" style="font-size:.88rem">Henüz not yok. Oynatma çubuğundaki ✎ düğmesiyle (veya N tuşuyla) izlediğin ana not ekleyebilirsin. Notlar çubukta işaret olarak görünür.</p>';
    };
    const editor = (note) => {
      if (!Store.current()) { toast('Not eklemek için öğrenci girişi yap.'); return; }
      const si = note ? note.si : player.si, t = note ? note.t : player.sceneTime();
      const box = $('#nEdit');
      box.innerHTML = `<div class="neditor"><div class="row" style="justify-content:space-between;margin-bottom:.5rem"><b>${note ? 'Notu düzenle' : 'Yeni not'}</b><span class="pill">⏱ ${stamp({ si, t })} · Sahne ${si + 1}: ${esc(l.scenes[si].t)}</span></div>
        <textarea id="nTxt" maxlength="600" placeholder="Bu anla ilgili notunu yaz…">${note ? esc(note.text) : ''}</textarea>
        <div class="row" style="justify-content:flex-end;margin-top:.6rem"><button class="btn sm ghost" id="nCancel">Vazgeç</button><button class="btn sm" id="nSave">Kaydet</button></div></div>`;
      const ta = $('#nTxt'); ta.focus(); box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      $('#nCancel').onclick = () => box.innerHTML = '';
      const save = () => { const v = ta.value.trim(); if (!v) return toast('Not boş olamaz.');
        let id; if (note) { Store.updateNote(l.id, note.id, v); id = note.id; toast('Not güncellendi'); } else { id = Store.addNote(l.id, si, t, v).id; toast('Not eklendi'); }
        box.innerHTML = ''; drawNotes(id); };
      $('#nSave').onclick = save; ta.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) save(); e.stopPropagation(); };
    };
    const jump = id => { const n = Store.notes(l.id).find(x => x.id === id); if (n) { player.seekTo(n.si, n.t); drawNotes(id); } };
    $('#nList').onclick = e => {
      const g = e.target.closest('[data-go]'), ed = e.target.closest('[data-ed]'), del = e.target.closest('[data-del]');
      if (g) jump(g.dataset.go);
      else if (ed) editor(Store.notes(l.id).find(x => x.id === ed.dataset.ed));
      else if (del) dialog({ title: 'Notu sil', html: '<p>Bu not silinsin mi?</p>', ok: 'Sil', danger: true }).then(r => { if (r) { Store.deleteNote(l.id, del.dataset.del); drawNotes(); toast('Not silindi'); } });
    };
    player = new Player($('#pl'), l, { onScene: drawChaps, onEnd: () => { drawChaps(player.si); toast('Animasyon bitti! Hap bilgi özetini indirebilirsin.'); $('#sumBtn').classList.remove('ghost'); },
      onNote: () => editor(null), onMark: id => { jump(id); const el = app.querySelector(`.note[data-id="${id}"]`); if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } });
    drawNotes();
    $('#addNote').onclick = () => { if (player.playing) player.toggle(); editor(null); };
    $('#sumBtn').onclick = () => { if (player.playing) player.toggle(); showSummary(l); };
    $('#hapTog').onchange = e => { Store.setSetting('hap', e.target.checked); toast(e.target.checked ? 'Özet kartları açık' : 'Özet kartları kapalı'); };
    $('#goPr').onclick = () => go('#/p/' + l.id);
    if (next) $('#goNext').onclick = () => go('#/w/' + next.id);
    setTimeout(() => { const w = app.querySelector('.voice-warn'); if (w && Speech.hasTR) w.remove(); }, 1500);
  }

  /* ---------- hap bilgi özet sayfası ---------- */
  function showSummary(l) {
    const st = Store.current(), cv = buildSummaryPage(l, st ? st.name : ''), url = cv.toDataURL('image/png');
    const name = `ozet-${l.no.replace('.', '-')}-${l.title.toLocaleLowerCase('tr').replace(/[^a-z0-9çğıöşü]+/g, '-').replace(/^-|-$/g, '')}.png`;
    const w = document.createElement('div'); w.className = 'modal';
    w.innerHTML = `<div class="mbox wide card"><div class="row" style="justify-content:space-between;margin-bottom:.7rem"><h3 style="margin:0">💡 Hap Bilgi Özeti · ${l.no}</h3><span class="pill">A4 · PNG</span></div>
      <img class="sumimg" src="${url}" alt="${esc(l.title)} hap bilgi özeti">
      <p class="muted" style="font-size:.82rem;margin:.6rem 0 0">İndirme engellenirse görsele uzun basıp (telefon) veya sağ tıklayıp (bilgisayar) kaydedebilirsiniz.</p>
      <div class="row" style="justify-content:flex-end;margin-top:.9rem"><button class="btn ghost" data-a="close">Kapat</button><button class="btn ghost" data-a="print">Yazdır</button><button class="btn" data-a="dl">⬇ PNG indir</button></div></div>`;
    document.body.appendChild(w);
    w.onclick = e => { const a = e.target.closest('[data-a]')?.dataset.a; if (e.target === w || a === 'close') w.remove();
      else if (a === 'dl') { try { const el = document.createElement('a'); el.href = url; el.download = name; document.body.appendChild(el); el.click(); el.remove(); toast('Özet indiriliyor'); } catch (err) { toast('İndirme engellendi; görsele uzun basarak kaydedin.'); } }
      else if (a === 'print') { try { const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0'; document.body.appendChild(f);
        f.contentDocument.write(`<html><head><title>${esc(l.title)}</title><style>@page{size:A4;margin:0}body{margin:0}img{width:100%;display:block}</style></head><body><img src="${url}"></body></html>`); f.contentDocument.close();
        setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (er) { toast('Yazdırma bu önizlemede kapalı; PNG indirip yazdırın.'); } setTimeout(() => f.remove(), 2000); }, 300); } catch (err) { toast('Yazdırma bu önizlemede kapalı; PNG indirip yazdırın.'); } } };
  }

  /* ---------- uygulama ---------- */
  function viewPractice(lid) {
    const l = lessonById(lid); if (!l) return go('#/');
    new Quiz(app, { title: `${l.no} ${l.title}`, sub: 'Uygulama · 8 soru', gens: l.gens, vgens: (window.VQ && VQ[l.id]) || [], n: 8, recId: l.id, onBack: () => go('#/t/' + l.tid), onRetry: () => viewPractice(lid) });
  }
  function viewThemeTest(tid) {
    const t = themeById(tid); if (!t) return go('#/');
    const gens = t.lessons.flatMap(l => l.gens), vgens = t.lessons.flatMap(l => (window.VQ && VQ[l.id]) || []);
    new Quiz(app, { title: `${t.no}. Tema Testi`, sub: t.name + ' · 12 soru', gens, vgens, n: 12, recId: 'tema:' + t.id, onBack: () => go('#/t/' + t.id), onRetry: () => viewThemeTest(tid) });
  }

  /* ---------- öğrenci girişi ---------- */
  function viewStudent(first) {
    const list = Store.students(), cur = Store.current();
    app.innerHTML = `
      ${first ? '' : `<button class="back" onclick="location.hash='#/'">${I('back')} Ana sayfa</button>`}
      <div class="welcome fade-in">
        <div class="side"><span class="deco">∑</span><div style="position:relative"><div style="opacity:.85;font-weight:700">Matematik 5 · Hazırlık Atölyesi</div>
          <h2>${first ? 'Hoş geldin!' : 'Öğrenci seç'}</h2><p>Animasyonları izle, uygulamaları çöz, yıldızları topla. İlerlemen ve puanların bu cihazda saklanır.</p></div></div>
        <div class="card">
          <h3 style="margin-bottom:.8rem">Yeni öğrenci</h3>
          <div class="form">
            <label>Ad Soyad<input id="sName" maxlength="40" placeholder="Örn: Elif Yılmaz"></label>
            <div class="grid2" style="gap:.6rem"><label>Okul No<input id="sNo" maxlength="8" inputmode="numeric" placeholder="123"></label>
            <label>Sınıf / Şube<input id="sCls" maxlength="8" placeholder="5-A"></label></div>
            <button class="btn" id="sAdd">Başla ${I('arrow')}</button>
            <button class="btn ghost" id="sGuest">Misafir olarak devam et</button>
          </div>
          ${list.length ? `<h3 style="margin:1.3rem 0 .2rem">Bu cihazdaki öğrenciler</h3><div class="slist">${list.map(s => `<div class="srow ${cur && cur.id === s.id ? 'cur' : ''}"><div class="row" style="flex-wrap:nowrap;gap:.7rem"><span class="av">${esc(initials(s.name))}</span><div><b>${esc(s.name)}</b><div class="muted" style="font-size:.82rem">${esc(s.sinif || '')} ${s.no ? '· No: ' + esc(s.no) : ''}</div></div></div>
            <button class="btn sm ${cur && cur.id === s.id ? '' : 'ghost'}" data-sel="${s.id}">${cur && cur.id === s.id ? 'Aktif' : 'Seç'}</button></div>`).join('')}</div>` : ''}
          ${cur ? '<button class="btn ghost sm" id="sOut">Çıkış yap</button>' : ''}
        </div></div>`;
    $('#sAdd').onclick = () => { const n = $('#sName').value.trim(); if (n.length < 2) return toast('Lütfen adını yaz.'); Store.addStudent(n, $('#sNo').value, $('#sCls').value); applySettings(); toast('Hoş geldin ' + n.split(' ')[0] + '!'); go('#/'); };
    $('#sGuest').onclick = () => { ss.set('mat5_guest', '1'); Store.logout(); applySettings(); go('#/'); };
    app.querySelectorAll('[data-sel]').forEach(b => b.onclick = () => { Store.select(b.dataset.sel); applySettings(); go('#/'); });
    const out = $('#sOut'); if (out) out.onclick = () => { Store.logout(); ss.del('mat5_guest'); applySettings(); viewStudent(true); };
  }

  /* ---------- öğrenci raporu ---------- */
  function viewReport() {
    const s = Store.current();
    if (!s) { app.innerHTML = `<button class="back" onclick="location.hash='#/'">${I('back')} Ana sayfa</button><div class="card"><h2>Raporum</h2><p class="muted">Rapor için öğrenci girişi yapmalısın.</p><button class="btn" onclick="location.hash='#/ogrenci'">Giriş yap</button></div>`; return; }
    const recs = LESSONS.map(l => [l, recOf(s, l.id)]);
    const watched = recs.filter(([, r]) => r?.watched).length, sc = recs.map(([, r]) => r?.best).filter(v => v != null);
    const att = recs.reduce((a, [, r]) => a + (r?.attempts.length || 0), 0), min = Math.round(recs.reduce((a, [, r]) => a + (r?.watchSec || 0), 0) / 60);
    const weak = recs.filter(([, r]) => r?.best != null && r.best < 70).map(([l]) => l);
    app.innerHTML = `
      <button class="back" onclick="location.hash='#/'">${I('back')} Ana sayfa</button>
      <h1 style="font-size:1.8rem">${esc(s.name)} · Raporum</h1>
      <div class="stats">
        <div class="card stat"><span class="muted">İzlenen konu</span><b>${watched}/${LESSONS.length}</b></div>
        <div class="card stat"><span class="muted">Ortalama puan</span><b>${sc.length ? '%' + Math.round(sc.reduce((a, b) => a + b) / sc.length) : '–'}</b></div>
        <div class="card stat"><span class="muted">Uygulama denemesi</span><b>${att}</b></div>
        <div class="card stat"><span class="muted">İzleme süresi</span><b>${min} dk</b></div></div>
      ${weak.length ? `<div class="card" style="margin-bottom:1rem"><b>🔁 Tekrar etmen önerilen konular:</b><div class="row" style="margin-top:.5rem">${weak.map(l => `<button class="btn sm ghost" onclick="location.hash='#/w/${l.id}'">${l.no} ${l.title}</button>`).join('')}</div></div>` : ''}
      <div class="tbl-wrap"><table><thead><tr><th>Konu</th><th>İzlendi</th><th>En iyi</th><th>Deneme</th><th>Son puan</th></tr></thead><tbody>
      ${recs.map(([l, r]) => `<tr><td>${l.no} ${l.title}</td><td>${r?.watched ? '✅' : (r?.scenes.length ? `${r.scenes.length}/${l.scenes.length}` : '–')}</td>
        <td>${r?.best != null ? `<span class="${r.best >= 85 ? 'sc-h' : r.best >= 60 ? 'sc-m' : 'sc-l'}">%${r.best}</span>` : '–'}</td><td>${r?.attempts.length || 0}</td>
        <td>${r?.attempts.length ? '%' + r.attempts[r.attempts.length - 1].pct : '–'}</td></tr>`).join('')}
      </tbody></table></div>`;
  }

  /* ---------- öğretmen paneli ---------- */
  function viewTeacher() {
    const pin = Store.settings.pin;
    if (pin && ss.get('mat5_t') !== '1') {
      app.innerHTML = `<button class="back" onclick="location.hash='#/'">${I('back')} Ana sayfa</button><div class="card" style="max-width:420px"><h2>Öğretmen Paneli</h2><div class="form" style="margin-top:.8rem"><label>PIN<input id="tPin" type="password" inputmode="numeric" maxlength="8"></label><button class="btn" id="tGo">Giriş</button></div></div>`;
      const ok = () => { if ($('#tPin').value === pin) { ss.set('mat5_t', '1'); viewTeacher(); } else toast('PIN hatalı'); };
      $('#tGo').onclick = ok; $('#tPin').onkeydown = e => { if (e.key === 'Enter') ok(); }; return;
    }
    const st = Store.students();
    const cell = (s, l) => { const r = recOf(s, l.id); if (!r) return '<td class="muted">–</td>'; const b = r.best;
      return `<td title="${l.title}">${r.watched ? '👁 ' : ''}${b != null ? `<span class="${b >= 85 ? 'sc-h' : b >= 60 ? 'sc-m' : 'sc-l'}">${b}</span>` : (r.watched ? '' : '·')}</td>`; };
    const lessonAvg = l => { const v = st.map(s => recOf(s, l.id)?.best).filter(x => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b) / v.length) : null; };
    app.innerHTML = `
      <button class="back" onclick="location.hash='#/'">${I('back')} Ana sayfa</button>
      <div class="row" style="justify-content:space-between"><h1 style="font-size:1.8rem">Öğretmen Paneli</h1>
        <div class="row"><button class="btn sm" id="tCsv">⬇ Excel (CSV)</button><button class="btn sm ghost" id="tJson">Yedekle</button>
        <label class="btn sm ghost" style="cursor:pointer">Yedek yükle<input type="file" id="tImp" accept=".json" hidden></label><button class="btn sm ghost" id="tPinSet">PIN</button></div></div>
      <p class="muted">Bu cihazdaki ${st.length} öğrencinin verileri. 👁 = animasyonu izledi, sayı = uygulamadaki en iyi puan (%). Farklı cihazlardaki verileri birleştirmek için öğrenci cihazından “Yedekle” ile dosya alıp burada “Yedek yükle” ile ekleyebilirsiniz.</p>
      ${st.length ? `<div class="tbl-wrap"><table><thead><tr><th>Öğrenci</th>${LESSONS.map(l => `<th title="${l.title}">${l.no}</th>`).join('')}<th>İzlenen</th><th>Ort.</th><th></th></tr></thead><tbody>
        ${st.map(s => { const sc = LESSONS.map(l => recOf(s, l.id)?.best).filter(v => v != null), w = LESSONS.filter(l => recOf(s, l.id)?.watched).length;
          return `<tr><td><b>${esc(s.name)}</b> <span class="muted">${esc(s.sinif || '')} ${esc(s.no || '')}</span></td>${LESSONS.map(l => cell(s, l)).join('')}<td>${w}</td><td><b>${sc.length ? Math.round(sc.reduce((a, b) => a + b) / sc.length) : '–'}</b></td><td><button class="btn sm danger" data-del="${s.id}" title="Sil">✕</button></td></tr>`; }).join('')}
        <tr><td><b>Sınıf ortalaması</b></td>${LESSONS.map(l => { const a = lessonAvg(l); return `<td><b>${a ?? '–'}</b></td>`; }).join('')}<td></td><td></td><td></td></tr>
      </tbody></table></div>` : '<div class="card"><p class="muted">Henüz kayıtlı öğrenci yok.</p></div>'}
      <div class="card" style="margin-top:1rem"><h3>Konu anahtarı</h3><div style="columns:2 260px;margin-top:.5rem;font-size:.9rem">${LESSONS.map(l => `<div><b>${l.no}</b> ${l.title}</div>`).join('')}</div></div>`;
    $('#tCsv').onclick = exportCSV; $('#tJson').onclick = () => download('mat5-yedek-' + new Date().toISOString().slice(0, 10) + '.json', Store.exportJSON(), 'application/json');
    $('#tImp').onchange = e => { const f = e.target.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => { try { Store.importJSON(rd.result, true); toast('Yedek birleştirildi'); viewTeacher(); } catch (err) { toast('Dosya okunamadı'); } }; rd.readAsText(f); };
    $('#tPinSet').onclick = async () => { const p = await dialog({ title: 'Öğretmen PIN', html: '<p class="muted">Öğretmen paneli için bir PIN belirleyin. Boş bırakırsanız PIN kaldırılır.</p>', input: '', ok: 'Kaydet' }); if (p === null) return; Store.setSetting('pin', p.trim()); toast(p.trim() ? 'PIN ayarlandı' : 'PIN kaldırıldı'); };
    app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const s = st.find(x => x.id === b.dataset.del); dialog({ title: 'Öğrenciyi sil', html: `<p><b>${esc(s.name)}</b> adlı öğrencinin tüm verileri silinsin mi? Bu işlem geri alınamaz.</p>`, ok: 'Sil', danger: true }).then(r => { if (r) { Store.removeStudent(s.id); applySettings(); viewTeacher(); } }) });
  }
  function download(name, txt, type) {
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800); } catch (e) {}
    // İndirme engellenirse (ör. gömülü önizleme) içeriği kopyalanabilir göster
    dialog({ title: '⬇ ' + name, html: `<p class="muted">Dosya indirilmediyse aşağıdaki içeriği kopyalayıp bir dosyaya yapıştırabilirsiniz${name.endsWith('.csv') ? ' (Excel: Veri → Metinden, ayırıcı “;”)' : ''}.</p><textarea class="mta" readonly>${esc(txt.replace(/^\ufeff/, ''))}</textarea>`, ok: '📋 Kopyala', cancel: 'Kapat' }).then(r => { if (r) { try { navigator.clipboard.writeText(txt.replace(/^\ufeff/, '')).then(() => toast('Kopyalandı'), () => toast('Kopyalanamadı; metni seçip kopyalayın')); } catch (e) { toast('Metni seçip kopyalayın'); } } });
  }
  function exportCSV() {
    const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const head = ['Ad Soyad', 'No', 'Sınıf', ...LESSONS.map(l => `${l.no} izlendi`), ...LESSONS.map(l => `${l.no} en iyi %`), ...THEMES.map(t => `Tema ${t.no} testi %`), 'İzlenen konu', 'Ortalama %', 'İzleme (dk)'];
    const rows = Store.students().map(s => { const sc = LESSONS.map(l => recOf(s, l.id)?.best).filter(v => v != null);
      return [s.name, s.no, s.sinif, ...LESSONS.map(l => recOf(s, l.id)?.watched ? 'Evet' : 'Hayır'), ...LESSONS.map(l => recOf(s, l.id)?.best ?? ''), ...THEMES.map(t => recOf(s, 'tema:' + t.id)?.best ?? ''),
        LESSONS.filter(l => recOf(s, l.id)?.watched).length, sc.length ? Math.round(sc.reduce((a, b) => a + b) / sc.length) : '', Math.round(Object.values(s.lessons).reduce((a, r) => a + (r.watchSec || 0), 0) / 60)]; });
    download('mat5-ogrenci-raporu.csv', '\ufeff' + [head, ...rows].map(r => r.map(q).join(';')).join('\r\n'), 'text/csv;charset=utf-8');
  }

  /* ---------- başlat ---------- */
  applySettings(); bindTop();
  window.addEventListener('hashchange', route);
  window.addEventListener('resize', () => { if (location.hash.startsWith('#/p/') || location.hash.startsWith('#/tt/')) { const cv = document.querySelector('.qvis'); if (cv) { /* görsel yeniden çizilmez; yeni soruda düzelir */ } } });
  route();
  return { go, LESSONS, get player() { return player; } };
})();
