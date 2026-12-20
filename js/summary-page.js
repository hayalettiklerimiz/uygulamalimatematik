/* ===== Tek sayfalık "Hap Bilgi Özeti" (A4, PNG) ===== */
function wrapLines(ctx, text, maxW) {
  const words = String(text).split(/\s+/), lines = []; let cur = '';
  words.forEach(w => { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
  if (cur) lines.push(cur); return lines;
}
/* Yazdırmaya uygun açık renkler (Safir teması) */
function printColors() {
  const el = document.createElement('div'); el.dataset.theme = 'safir'; el.style.display = 'none'; document.body.appendChild(el);
  const cs = getComputedStyle(el), g = k => cs.getPropertyValue(k).trim();
  const c = { bg: g('--stage'), grid: g('--grid'), ink: g('--ink'), muted: g('--muted'), line: g('--line'), card: g('--surface'), card2: g('--surface2'), g1: g('--g1'), g2: g('--g2'),
              a1: g('--a1'), a2: g('--a2'), a3: g('--a3'), a4: g('--a4'), good: g('--good'), bad: g('--bad') };
  el.remove(); return c;
}
function buildSummaryPage(L, studentName) {
  const W = 1240, H = 1754, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d'), C = printColors(), F = (s, w = 700, head) => `${w} ${s}px ${head ? '"Sora",' : ''} "Plus Jakarta Sans", system-ui, sans-serif`;
  const rr = (X, Y, w, h, r) => { x.beginPath(); if (x.roundRect) x.roundRect(X, Y, w, h, r); else x.rect(X, Y, w, h); };
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
  // başlık bandı
  const lg = x.createLinearGradient(0, 0, W, 200); lg.addColorStop(0, C.g1); lg.addColorStop(1, C.g2);
  x.fillStyle = lg; rr(40, 40, W - 80, 190, 28); x.fill();
  x.fillStyle = 'rgba(255,255,255,.12)'; x.font = F(220, 800, true); x.textAlign = 'right'; x.textBaseline = 'alphabetic'; x.fillText('π', W - 70, 235);
  x.textAlign = 'left'; x.fillStyle = 'rgba(255,255,255,.85)'; x.font = F(22, 700); x.fillText(`HAP BİLGİ ÖZETİ  ·  ${L.no} · ${L.code}`, 80, 92);
  x.fillStyle = '#fff'; x.font = F(44, 800, true); wrapLines(x, L.title, W - 260).slice(0, 2).forEach((ln, i) => x.fillText(ln, 80, 148 + i * 50));
  x.fillStyle = 'rgba(255,255,255,.85)'; x.font = F(20, 600); x.fillText(`${L.theme}  ·  ${L.scenes.length} sahne  ·  ${fmtDur(lessonDur(L))}`, 80, 210);
  // amaç
  x.fillStyle = C.ink; x.font = F(22, 600); wrapLines(x, '🎯 ' + L.goal, W - 120).slice(0, 2).forEach((ln, i) => x.fillText(ln, 60, 280 + i * 30));
  // sahne kartları
  const n = L.scenes.length, cols = n > 6 ? 3 : 2, rows = Math.ceil(n / cols), gap = 28, top = 330, bottom = H - 90;
  const cw = (W - 120 - gap * (cols - 1)) / cols, avail = (bottom - top - gap * (rows - 1)) / rows;
  const tw = cw - 28, th = Math.min(tw * 9 / 16, avail - 150), ch = Math.min(avail, th + (cols === 3 ? 165 : 150));
  const sc = document.createElement('canvas'); sc.width = 1600; sc.height = 900; const sx = sc.getContext('2d');
  const hap = (window.HAP && HAP[L.id]) || [];
  L.scenes.forEach((s, i) => {
    const col = i % cols, row = Math.floor(i / cols), X = 60 + col * (cw + gap), Y = top + row * (ch + gap);
    x.fillStyle = C.card2; rr(X, Y, cw, ch, 22); x.fill(); x.strokeStyle = C.line; x.lineWidth = 2; x.stroke();
    // sahne görseli (p = 1)
    const g = new G(sx); g.c = C; g.p = 1; g.time = 0; g.bg(); try { s.d(g, 1); } catch (e) {}
    const tx = X + 14, ty = Y + 14, tW = tw, tH = th;
    x.save(); rr(tx, ty, tW, tH, 14); x.clip(); const s2 = Math.min(tW / 1600, tH / 900); x.fillStyle = C.bg; x.fillRect(tx, ty, tW, tH);
    x.drawImage(sc, tx + (tW - 1600 * s2) / 2, ty + (tH - 900 * s2) / 2, 1600 * s2, 900 * s2); x.restore();
    // numara rozeti
    x.fillStyle = C.g1; x.beginPath(); x.arc(tx + tW - 26, ty + 26, 20, 0, 7); x.fill(); x.fillStyle = '#fff'; x.font = F(20, 800); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(i + 1), tx + tW - 26, ty + 27);
    x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    x.fillStyle = C.ink; x.font = F(cols === 3 ? 21 : 24, 800, true); x.fillText(s.t, X + 16, ty + tH + 38, cw - 32);
    x.fillStyle = C.muted; x.font = F(cols === 3 ? 17 : 19, 600); const lh = cols === 3 ? 23 : 26, maxL = Math.max(1, Math.floor((Y + ch - (ty + tH + 50)) / lh));
    wrapLines(x, hap[i] || '', cw - 32).slice(0, maxL).forEach((ln, k) => x.fillText(ln, X + 16, ty + tH + 70 + k * lh));
  });
  // öğrencinin notları (kalan boşluğa)
  const notes = (typeof Store !== 'undefined' && Store.notes) ? Store.notes(L.id) : [];
  let ny = top + rows * ch + (rows - 1) * gap + 50;
  if (notes.length && ny < bottom - 80) {
    x.fillStyle = C.ink; x.font = F(26, 800, true); x.textAlign = 'left'; x.fillText('📝 Notlarım', 60, ny); ny += 40;
    x.font = F(20, 600);
    for (const n of notes) { const lines = wrapLines(x, `Sahne ${n.si + 1}: ${n.text}`, W - 150); if (ny + lines.length * 28 > bottom) break;
      x.fillStyle = C.a2; x.beginPath(); x.arc(72, ny - 7, 6, 0, 7); x.fill(); x.fillStyle = C.ink; lines.forEach((ln, k) => x.fillText(ln, 90, ny + k * 28)); ny += lines.length * 28 + 12; }
  }
  // alt bilgi
  x.fillStyle = C.muted; x.font = F(17, 600); x.textAlign = 'left';
  const d = new Date(); x.fillText(`Matematik 5 · Hazırlık Atölyesi${studentName ? '  ·  Öğrenci: ' + studentName : ''}  ·  ${d.toLocaleDateString('tr-TR')}`, 60, H - 45);
  x.textAlign = 'right'; x.fillText('Anlatım sesi: Ahenk Cep (yapay zekâ sesi)', W - 60, H - 45);
  return cv;
}
