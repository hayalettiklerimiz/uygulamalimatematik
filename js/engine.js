/* ===== Animasyon motoru: çizim yardımcıları, sesli anlatım, oynatıcı ===== */
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const Ease = {
  lin: t => t,
  out: t => 1 - Math.pow(1 - t, 3),
  inout: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  back: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
};
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');  // 1234567 -> "1 234 567"
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);

function readColors() {
  const cs = getComputedStyle(document.documentElement);
  const g = k => cs.getPropertyValue(k).trim();
  return { bg: g('--stage'), grid: g('--grid'), ink: g('--ink'), muted: g('--muted'), line: g('--line'), card: g('--surface'),
           card2: g('--surface2'), g1: g('--g1'), g2: g('--g2'), a1: g('--a1'), a2: g('--a2'), a3: g('--a3'), a4: g('--a4'), good: g('--good'), bad: g('--bad') };
}
let COLORS = null;
function hexA(hex, a) {
  if (!hex || hex[0] !== '#') return hex;
  let h = hex.slice(1); if (h.length === 3) h = h.split('').map(x => x + x).join('');
  const n = parseInt(h, 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
}

/* ---------- Çizim yardımcısı ---------- */
class G {
  constructor(ctx, W = 1600, H = 900) { this.x = ctx; this.W = W; this.H = H; this.p = 1; this.time = 0; this.talk = false; this.c = COLORS || (COLORS = readColors()); }
  e(a, b, ease = 'out') { if (b <= a) return this.p >= a ? 1 : 0; return Ease[ease](clamp((this.p - a) / (b - a))); }
  col(k) { return this.c[k] || k; }
  bg() {
    const x = this.x; x.fillStyle = this.c.bg; x.fillRect(0, 0, this.W, this.H);
    const gr = x.createRadialGradient(this.W * .85, 0, 20, this.W * .85, 0, this.W * .7);
    gr.addColorStop(0, hexA(this.c.g2, .10)); gr.addColorStop(1, hexA(this.c.g2, 0)); x.fillStyle = gr; x.fillRect(0, 0, this.W, this.H);
    const gr2 = x.createRadialGradient(0, this.H, 20, 0, this.H, this.W * .55);
    gr2.addColorStop(0, hexA(this.c.g1, .08)); gr2.addColorStop(1, hexA(this.c.g1, 0)); x.fillStyle = gr2; x.fillRect(0, 0, this.W, this.H);
    x.fillStyle = this.c.grid;
    for (let i = 40; i < this.W; i += 50) for (let j = 40; j < this.H; j += 50) { x.beginPath(); x.arc(i, j, 2, 0, 6.283); x.fill(); }
  }
  font(size, weight = 800) { return `${weight >= 800 && size >= 40 ? 700 : weight} ${size}px ${weight >= 800 && size >= 40 ? '"Sora",' : ''} "Plus Jakarta Sans", system-ui, sans-serif`; }
  txt(s, x, y, o = {}) {
    const c = this.x; c.save();
    c.globalAlpha = (o.a ?? 1); c.fillStyle = this.col(o.color || 'ink');
    c.font = this.font(o.size || 40, o.w || 800); c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'middle';
    if (o.sc && o.sc !== 1) { c.translate(x, y); c.scale(o.sc, o.sc); x = 0; y = 0; }
    const lines = String(s).split('\n'); const lh = (o.size || 40) * (o.lh || 1.25);
    const y0 = y - (lines.length - 1) * lh / 2;
    lines.forEach((ln, i) => c.fillText(ln, x, y0 + i * lh, o.maxW));
    c.restore();
  }
  measure(s, size = 40, w = 800) { this.x.font = this.font(size, w); return this.x.measureText(s).width; }
  rr(x, y, w, h, r = 18, o = {}) {
    const c = this.x; c.save(); c.globalAlpha = o.a ?? 1; c.beginPath();
    if (c.roundRect) c.roundRect(x, y, w, h, r); else { c.rect(x, y, w, h); }
    if (o.fill !== null) { c.fillStyle = this.col(o.fill || 'card'); c.fill(); }
    if (o.stroke) { c.strokeStyle = this.col(o.stroke); c.lineWidth = o.lw || 3; if (o.dash) c.setLineDash(o.dash); c.stroke(); }
    c.restore();
  }
  circ(x, y, r, o = {}) {
    const c = this.x; c.save(); c.globalAlpha = o.a ?? 1; c.beginPath(); c.arc(x, y, Math.max(0, r), o.s ?? 0, o.e ?? Math.PI * 2);
    if (o.fill) { c.fillStyle = this.col(o.fill); c.fill(); }
    if (o.stroke) { c.strokeStyle = this.col(o.stroke); c.lineWidth = o.lw || 3; if (o.dash) c.setLineDash(o.dash); c.stroke(); }
    c.restore();
  }
  line(x1, y1, x2, y2, o = {}) {
    const t = o.t ?? 1; if (t <= 0) return;
    const c = this.x; c.save(); c.globalAlpha = o.a ?? 1; c.strokeStyle = this.col(o.color || 'ink'); c.lineWidth = o.lw || 4; c.lineCap = 'round';
    if (o.dash) c.setLineDash(o.dash);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t); c.stroke(); c.restore();
  }
  arrow(x1, y1, x2, y2, o = {}) {
    const t = o.t ?? 1; if (t <= 0) return;
    const ex = x1 + (x2 - x1) * t, ey = y1 + (y2 - y1) * t;
    this.line(x1, y1, ex, ey, o);
    const ang = Math.atan2(ey - y1, ex - x1), hs = o.head || 18;
    const c = this.x; c.save(); c.globalAlpha = o.a ?? 1; c.fillStyle = this.col(o.color || 'ink'); c.beginPath();
    c.moveTo(ex, ey); c.lineTo(ex - hs * Math.cos(ang - .45), ey - hs * Math.sin(ang - .45));
    c.lineTo(ex - hs * Math.cos(ang + .45), ey - hs * Math.sin(ang + .45)); c.closePath(); c.fill(); c.restore();
    if (o.both) { const a2 = ang + Math.PI; c.save(); c.globalAlpha = o.a ?? 1; c.fillStyle = this.col(o.color || 'ink'); c.beginPath();
      c.moveTo(x1, y1); c.lineTo(x1 - hs * Math.cos(a2 - .45), y1 - hs * Math.sin(a2 - .45)); c.lineTo(x1 - hs * Math.cos(a2 + .45), y1 - hs * Math.sin(a2 + .45)); c.closePath(); c.fill(); c.restore(); }
  }
  poly(pts, o = {}) {
    const t = o.t ?? 1; if (t <= 0 || pts.length < 2) return;
    const c = this.x; c.save(); c.globalAlpha = o.a ?? 1;
    const closed = o.closed !== false; const P = closed ? pts.concat([pts[0]]) : pts;
    let L = 0; const seg = []; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(d); L += d; }
    if (o.fill && t >= 1) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = this.col(o.fill); c.globalAlpha = (o.a ?? 1) * (o.fa ?? .25); c.fill(); c.globalAlpha = o.a ?? 1; }
    c.beginPath(); c.moveTo(P[0][0], P[0][1]); let rem = L * t;
    for (let i = 1; i < P.length && rem > 0; i++) { const d = seg[i - 1]; const k = Math.min(1, rem / d);
      c.lineTo(P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k); rem -= d; }
    c.strokeStyle = this.col(o.color || 'ink'); c.lineWidth = o.lw || 5; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); c.restore();
  }
  dot(x, y, o = {}) { this.circ(x, y, o.r || 9, { fill: o.color || 'ink', a: o.a }); if (o.label) this.txt(o.label, x + (o.lx ?? 0), y + (o.ly ?? -32), { size: o.size || 34, color: o.lc || 'ink', a: o.a }); }
  title(main, sub) {
    const a = this.e(0, .06); if (a <= 0) return;
    const c = this.x, lg = c.createLinearGradient(0, 46, 0, 108); lg.addColorStop(0, this.c.g1); lg.addColorStop(1, this.c.g2);
    c.save(); c.globalAlpha = a; c.fillStyle = lg; c.beginPath(); if (c.roundRect) c.roundRect(60, 46, 10, 62, 5); else c.rect(60, 46, 10, 62); c.fill(); c.restore();
    this.txt(main, 92, 77, { size: 46, align: 'left', w: 900, a });
    if (sub) this.txt(sub, 94, 128, { size: 26, align: 'left', w: 700, color: 'muted', a });
  }
  chip(s, x, y, o = {}) {
    const size = o.size || 36, w = this.measure(s, size, o.w || 800) + size * 1.1, h = size * 1.6;
    const sc = o.sc ?? 1; if (sc <= 0) return;
    const c = this.x; c.save(); c.translate(x, y); c.scale(sc, sc);
    this.rr(-w / 2, -h / 2, w, h, h / 2, { fill: o.fill || 'a1', a: o.a, stroke: o.stroke, lw: o.lw });
    this.txt(s, 0, 2, { size, color: o.color || '#ffffff', a: o.a, w: o.w });
    c.restore(); return w;
  }
  card(x, y, w, h, o = {}) { this.rr(x + 4, y + 6, w, h, o.r ?? 22, { fill: '#000000', a: .05 * (o.a ?? 1) }); this.rr(x, y, w, h, o.r ?? 22, { fill: o.fill || 'card', stroke: o.stroke || 'line', lw: o.lw || 3, a: o.a }); }
  pop(a, b) { return this.e(a, b, 'back'); }
  /* kesir şeridi */
  fracBar(x, y, w, h, n, k, o = {}) {
    const t = o.t ?? 1, cw = w / n, col = o.color || 'a1';
    for (let i = 0; i < n; i++) {
      const fillOn = i < k && t * n > i;
      this.rr(x + i * cw, y, cw, h, 0, { fill: fillOn ? col : 'card', a: o.a, stroke: 'ink', lw: 3 });
    }
    if (o.label) this.txt(o.label, x + w + 50, y + h / 2, { size: o.ls || 40, a: o.a, align: 'left' });
  }
  pieF(cx, cy, r, n, k, o = {}) {
    const t = o.t ?? 1, col = o.color || 'a1', c = this.x;
    for (let i = 0; i < n; i++) {
      const s = -Math.PI / 2 + i * 2 * Math.PI / n, e = s + 2 * Math.PI / n;
      c.save(); c.globalAlpha = o.a ?? 1; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r, s, e); c.closePath();
      c.fillStyle = this.col(i < k && t * n > i ? col : 'card'); c.fill(); c.strokeStyle = this.col('ink'); c.lineWidth = 3; c.stroke(); c.restore();
    }
  }
  numLine(x, y, w, min, max, o = {}) {
    const t = o.t ?? 1, step = o.step || 1, xOf = v => x + (v - min) / (max - min) * w;
    this.arrow(x - 20, y, x + w + 40, y, { t, lw: 4, a: o.a });
    const n = Math.round((max - min) / step);
    for (let i = 0; i <= n; i++) {
      const v = min + i * step, X = xOf(v); if ((X - x) / w > t) break;
      const major = o.major ? Math.abs(Math.round(v / o.major) * o.major - v) < 1e-9 : true;
      this.line(X, y - (major ? 16 : 9), X, y + (major ? 16 : 9), { lw: 3, a: o.a });
      if (major && o.labels !== false) this.txt(o.lab ? o.lab(v) : String(v), X, y + 46, { size: o.size || 30, a: o.a, w: 700 });
    }
    return xOf;
  }
  unitGrid(x, y, cols, rows, cell, o = {}) {
    const t = o.t ?? 1, k = o.k ?? cols * rows, total = cols * rows;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const idx = j * cols + i, on = idx < k && idx < t * total;
      this.rr(x + i * cell, y + j * cell, cell, cell, 0, { fill: on ? (o.color || 'a1') : (o.empty || 'card'), a: on ? (o.fa ?? .85) * (o.a ?? 1) : (o.a ?? 1), stroke: 'ink', lw: 2 });
    }
  }
  /* açı: merkez, yarıçap, başlangıç ve bitiş açıları (derece, saat yönünün tersi) */
  angle(cx, cy, r, a0, a1, o = {}) {
    const t = o.t ?? 1, d2r = Math.PI / 180, aa = a0 + (a1 - a0) * t;
    const ray = o.ray || r * 2.2;
    this.line(cx, cy, cx + ray * Math.cos(a0 * d2r), cy - ray * Math.sin(a0 * d2r), { lw: o.lw || 6, color: o.rc || 'ink', a: o.a });
    this.line(cx, cy, cx + ray * Math.cos(aa * d2r), cy - ray * Math.sin(aa * d2r), { lw: o.lw || 6, color: o.rc || 'ink', a: o.a });
    const c = this.x; c.save(); c.globalAlpha = (o.a ?? 1);
    if (Math.abs(a1 - a0) === 90 && o.square !== false && t >= 1) {
      const s = r * .45, u = [Math.cos(a0 * d2r), -Math.sin(a0 * d2r)], v = [Math.cos(a1 * d2r), -Math.sin(a1 * d2r)];
      c.beginPath(); c.moveTo(cx + u[0] * s, cy + u[1] * s); c.lineTo(cx + u[0] * s + v[0] * s, cy + u[1] * s + v[1] * s); c.lineTo(cx + v[0] * s, cy + v[1] * s);
      c.strokeStyle = this.col(o.color || 'a3'); c.lineWidth = 4; c.stroke();
    } else {
      c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r, -a0 * d2r, -aa * d2r, aa > a0); c.closePath();
      c.fillStyle = this.col(o.color || 'a3'); c.globalAlpha = (o.a ?? 1) * .22; c.fill(); c.globalAlpha = o.a ?? 1;
      c.beginPath(); c.arc(cx, cy, r, -a0 * d2r, -aa * d2r, aa > a0); c.strokeStyle = this.col(o.color || 'a3'); c.lineWidth = 4; c.stroke();
    }
    c.restore();
    if (o.label && t >= .99) { const m = (a0 + a1) / 2 * d2r, lr = r + (o.lo || 46); this.txt(o.label, cx + lr * Math.cos(m), cy - lr * Math.sin(m), { size: o.size || 34, color: o.color || 'a3', a: o.a }); }
    this.circ(cx, cy, 7, { fill: 'ink', a: o.a });
  }
  protractor(cx, cy, r, o = {}) {
    const c = this.x, a = o.a ?? 1; c.save(); c.globalAlpha = a * .9;
    c.beginPath(); c.arc(cx, cy, r, Math.PI, 0); c.closePath(); c.fillStyle = hexA(this.c.a1, .12); c.fill(); c.strokeStyle = this.c.a1; c.lineWidth = 3; c.stroke();
    for (let d = 0; d <= 180; d += 5) {
      const rad = d * Math.PI / 180, l = d % 10 === 0 ? (d % 30 === 0 ? 30 : 20) : 10;
      c.beginPath(); c.moveTo(cx + r * Math.cos(rad), cy - r * Math.sin(rad)); c.lineTo(cx + (r - l) * Math.cos(rad), cy - (r - l) * Math.sin(rad)); c.lineWidth = 2; c.stroke();
    }
    c.restore();
    for (let d = 0; d <= 180; d += 30) { const rad = d * Math.PI / 180; this.txt(String(d), cx + (r - 52) * Math.cos(rad), cy - (r - 52) * Math.sin(rad), { size: 22, color: 'a1', a }); }
    this.circ(cx, cy, 6, { fill: 'a1', a });
  }
  barChart(x, y, w, h, data, o = {}) {
    const t = o.t ?? 1, max = o.max || Math.max(...data.map(d => d.v)), bw = w / data.length;
    const cols = ['a1', 'a2', 'a4', 'a3', 'muted', 'a1'];
    this.line(x, y + h, x + w, y + h, { lw: 4, a: o.a }); this.line(x, y, x, y + h, { lw: 4, a: o.a });
    const step = o.step || Math.ceil(max / 5);
    for (let v = step; v <= max; v += step) { const Y = y + h - v / max * h; this.line(x, Y, x + w, Y, { lw: 1.5, color: 'line', a: o.a }); this.txt(String(v), x - 26, Y, { size: 24, color: 'muted', a: o.a }); }
    data.forEach((d, i) => {
      const k = clamp(t * data.length - i), bh = d.v / max * h * Ease.out(k);
      this.rr(x + i * bw + bw * .18, y + h - bh, bw * .64, bh, 8, { fill: d.c || (o.one ? o.one : cols[i % cols.length]), a: o.a });
      this.txt(d.label, x + i * bw + bw / 2, y + h + 34, { size: o.ls || 26, a: o.a, w: 700 });
      if (k > .9 && o.values !== false) this.txt(String(d.v), x + i * bw + bw / 2, y + h - bh - 24, { size: 28, a: o.a });
    });
  }
  pieChart(cx, cy, r, data, o = {}) {
    const t = o.t ?? 1, tot = data.reduce((s, d) => s + d.v, 0), cols = ['a1', 'a2', 'a4', 'a3', 'muted'], c = this.x;
    let s = -Math.PI / 2;
    data.forEach((d, i) => {
      const full = d.v / tot * Math.PI * 2, ang = Math.min(full, Math.max(0, t * Math.PI * 2 - (s + Math.PI / 2)));
      if (ang > 0) { c.save(); c.globalAlpha = o.a ?? 1; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r, s, s + ang); c.closePath(); c.fillStyle = this.col(d.c || cols[i % 5]); c.fill(); c.strokeStyle = this.c.card; c.lineWidth = 4; c.stroke(); c.restore(); }
      if (t >= 1 && o.labels !== false) { const m = s + full / 2; this.txt(o.pct ? Math.round(d.v / tot * 100) + '%' : d.label, cx + r * .62 * Math.cos(m), cy + r * .62 * Math.sin(m), { size: 26, color: '#ffffff', a: o.a }); }
      s += full;
    });
  }
  dotPlot(x, y, w, data, o = {}) {
    const t = o.t ?? 1, bw = w / data.length, R = o.r || 16;
    this.line(x, y, x + w, y, { lw: 4, a: o.a });
    let shown = 0; const total = data.reduce((s, d) => s + d.v, 0);
    data.forEach((d, i) => {
      this.txt(d.label, x + i * bw + bw / 2, y + 36, { size: 26, a: o.a, w: 700 });
      for (let k = 0; k < d.v; k++) { shown++; if (shown / total > t) continue; this.circ(x + i * bw + bw / 2, y - R - 6 - k * (R * 2 + 6), R, { fill: d.c || o.color || 'a1', a: o.a }); }
    });
  }
  table(x, y, colW, rowH, rows, o = {}) {
    const W = colW.reduce((a, b) => a + b, 0), a = o.a ?? 1;
    rows.forEach((r, j) => {
      let cx = x;
      r.forEach((cell, i) => {
        const hi = o.hi && o.hi(j, i);
        this.rr(cx, y + j * rowH, colW[i], rowH, 0, { fill: hi ? hi : (j === 0 && o.head !== false ? 'card2' : 'card'), stroke: 'line', lw: 2, a });
        this.txt(cell, cx + colW[i] / 2, y + j * rowH + rowH / 2 + 2, { size: o.size || 30, w: j === 0 ? 900 : 700, a, color: hi ? '#ffffff' : 'ink' });
        cx += colW[i];
      });
    });
    this.rr(x, y, W, rowH * rows.length, 0, { fill: null, stroke: 'ink', lw: 3, a });
  }
  /* Maskot: "Pi" */
  mascot(x, y, s = 1, o = {}) {
    const c = this.x, a = o.a ?? 1; if (a <= 0) return;
    c.save(); c.translate(x, y + Math.sin(this.time * 2) * 4 * s); c.scale(s, s); c.globalAlpha = a;
    c.fillStyle = this.c.a1; c.beginPath(); if (c.roundRect) c.roundRect(-70, -60, 140, 120, 40); else c.rect(-70, -60, 140, 120); c.fill();
    c.strokeStyle = this.c.a1; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -60); c.lineTo(0, -88); c.stroke();
    c.fillStyle = this.c.a2; c.beginPath(); c.arc(0, -94, 11, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(-28, -12, 18, 0, 7); c.arc(28, -12, 18, 0, 7); c.fill();
    const blink = (Math.sin(this.time * 1.3) > .985) ? .2 : 1;
    c.fillStyle = '#1b1f2a'; c.beginPath(); c.ellipse(-25, -10, 8, 8 * blink, 0, 0, 7); c.ellipse(31, -10, 8, 8 * blink, 0, 0, 7); c.fill();
    const m = this.talk ? (Math.abs(Math.sin(this.time * 14)) * 12 + 3) : 4;
    c.fillStyle = '#1b1f2a'; c.beginPath(); c.ellipse(0, 28, 20, m, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-40, -38, 16, 8, -.5, 0, 7); c.fill();
    c.restore();
    if (o.say) { const w = Math.max(200, this.measure(o.say, 30, 800) + 50); const bx = x + (o.left ? -w - 60 * s : 70 * s), by = y - 120 * s;
      this.rr(bx, by, w, 70, 22, { fill: 'card', stroke: 'a1', lw: 3, a }); this.txt(o.say, bx + w / 2, by + 37, { size: 30, a }); }
  }
  star(x, y, r, o = {}) { const pts = []; for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * .45 : r, an = -Math.PI / 2 + i * Math.PI / 5; pts.push([x + rr * Math.cos(an), y + rr * Math.sin(an)]); } this.poly(pts, { fill: o.color || 'a2', fa: 1, color: o.color || 'a2', lw: 2, a: o.a }); }
}

/* ---------- Sesli anlatım (Web Speech API) ---------- */
const Speech = (() => {
  const syn = window.speechSynthesis; let voice = null, token = 0;
  function pickVoice() {
    if (!syn) return;
    const vs = syn.getVoices();
    const tr = vs.filter(v => /^tr/i.test(v.lang));
    voice = tr.find(v => /google|natural|online|neural/i.test(v.name)) || tr[0] || null;
  }
  if (syn) { pickVoice(); syn.onvoiceschanged = pickVoice; }
  return {
    get ok() { return !!syn; },
    get hasTR() { return !!voice; },
    speak(text, { rate = 1, volume = 1, onend } = {}) {
      if (!syn) { onend && setTimeout(onend, 10); return; }
      const my = ++token; const u = new SpeechSynthesisUtterance(text);
      u.lang = 'tr-TR'; if (voice) u.voice = voice; u.rate = rate; u.volume = volume; u.pitch = 1.03;
      u.onend = u.onerror = () => { if (my === token) onend && onend(); };
      syn.speak(u);
      if (syn.paused) syn.resume();
    },
    cancel() { token++; if (syn) syn.cancel(); }
  };
})();

/* ---------- Ahenk Cep anlatım sesleri (konu başına tek MP3; sahneler içinde zaman aralığı) ---------- */
const Narr = (() => {
  let au = null, token = 0, cur = null;
  const seg = key => (window.AHENK_SCENE && window.AHENK_SCENE[key]) || null;
  return {
    durs: key => (window.AHENK_AUDIO && window.AHENK_AUDIO[key] && seg(key)) ? window.AHENK_AUDIO[key] : null,
    offs: key => (window.AHENK_OFFS && window.AHENK_OFFS[key]) || null,
    // sahneyi, sahne içindeki 'from' saniyesinden çalar; ontime(cümleNo) ve onend çağırır
    play(key, from, { rate = 1, volume = 1, ontime, onend, onfail } = {}) {
      const my = ++token, offs = this.offs(key) || [0], sg = seg(key); if (!sg) { onfail && onfail(); return; }
      const [file, st, en] = sg, src = 'audio/' + file + '.mp3';
      au = au || new Audio(); au.preload = 'auto'; au.onended = au.onerror = au.ontimeupdate = au.onloadedmetadata = null;
      cur = { my, st, en, onend, ontime, offs, done: false };
      const start = () => { try { au.currentTime = st + from; } catch (e) {} au.playbackRate = rate; au.volume = Math.max(0, Math.min(1, volume));
        const pr = au.play(); if (pr && pr.catch) pr.catch(() => { if (my === token) onfail && onfail(); }); };
      au.ontimeupdate = () => this.tick();
      au.onended = () => this.finish(my);
      au.onerror = () => { if (my === token) onfail && onfail(); };
      try { au.preservesPitch = true; } catch (e) {}
      if (!au.src.endsWith(src)) { au.src = src; au.onloadedmetadata = () => { if (my === token) start(); }; au.load(); }
      else start();
    },
    // oynatıcı her karede çağırır: cümle takibi ve sahne sonunda durdurma
    tick() {
      if (!au || !cur || cur.done || cur.my !== token) return;
      const t = au.currentTime - cur.st; let i = 0; while (i + 1 < cur.offs.length && t + .05 >= cur.offs[i + 1]) i++; cur.ontime && cur.ontime(i);
      if (au.currentTime >= cur.en - .03) this.finish(cur.my);
    },
    finish(my) { if (!cur || cur.my !== my || cur.done) return; cur.done = true; if (au) au.pause(); cur.onend && cur.onend(); },
    set(rate, volume) { if (au) { au.playbackRate = rate; au.volume = Math.max(0, Math.min(1, volume)); } },
    stop() { token++; cur = null; if (au) { au.onended = au.ontimeupdate = au.onloadedmetadata = null; au.pause(); } }
  };
})();

/* sahne / konu süreleri (1× hızda, saniye) */
function sceneDur(l, i) { const hold = (Store.settings.hap !== false && window.HAP && HAP[l.id] && HAP[l.id][i]) ? 3.6 : .9, d = Narr.durs(l.id + '_' + i); return d ? d.reduce((a, b) => a + b, 0) + d.length * .25 + .4 + hold : l.scenes[i].s.length / 13.5 + .6 + hold; }
function lessonDur(l) { let t = 0; for (let i = 0; i < l.scenes.length; i++) t += sceneDur(l, i); return t; }
const fmtTime = sec => { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };
const fmtDur = sec => { sec = Math.round(sec); const m = Math.floor(sec / 60), s = sec % 60; return m ? `${m} dk${s ? ' ' + s + ' sn' : ''}` : `${s} sn`; };

/* ---------- Ses efektleri ---------- */
const Sfx = (() => {
  let ac = null;
  function tone(freqs, dur = .12, type = 'sine') {
    const st = Store.settings; if (st.muted || st.vol <= 0) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      let t = ac.currentTime;
      freqs.forEach(f => {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25 * st.vol, t + .02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + .02); t += dur * .8;
      });
    } catch (e) {}
  }
  return { ok: () => tone([660, 880], .12), no: () => tone([300, 220], .16, 'triangle'), win: () => tone([523, 659, 784, 1046], .14), tick: () => tone([700], .05) };
})();

/* ---------- Oynatıcı ---------- */
class Player {
  constructor(root, lesson, hooks = {}) {
    this.L = lesson; this.h = hooks; this.si = 0; this.playing = false; this.elapsed = 0; this.dur = 5; this.hold = 0; this.sent = 0;
    this.speechDone = true; this.speaking = false; this.started = false; this.watchAcc = 0;
    root.innerHTML = `
      <div class="player" id="player">
        <div class="stage" id="stage"><canvas></canvas>
          <div class="hap" id="hap" hidden><div class="hap-in"><span class="hap-k">💡 Hap bilgi · Sahne <b id="hapN"></b></span><p id="hapT"></p><small>Geçmek için dokun</small><i class="hap-bar"></i></div></div>
          <button class="big-play" id="bigPlay" aria-label="Başlat"><svg class="i" style="width:2.2rem;height:2.2rem;margin-left:.3rem"><use href="#i-play"/></svg></button></div>
        <div class="sub" id="sub"></div>
        <div class="ctrl">
          <button class="cb" id="pPrev" title="Önceki sahne (←)"><svg class="i"><use href="#i-prev"/></svg></button>
          <button class="cb main" id="pPlay" title="Oynat / Duraklat (Boşluk)"><svg class="i"><use href="#i-play"/></svg></button>
          <button class="cb" id="pNext" title="Sonraki sahne (→)"><svg class="i"><use href="#i-next"/></svg></button>
          <div class="seek" id="seek"><div class="segs" id="segs"></div><div class="marks" id="marks"></div></div>
          <span class="time" id="pTime">0:00</span>
          <button class="cb" id="pNote" title="Bu ana not ekle (N)"><svg class="i"><use href="#i-pen"/></svg></button>
          <button class="cb" id="p3d" title="Durdur ve 3B göster"><span style="font-weight:800;font-size:.8rem">3B</span></button>
          <select class="speed" id="pSpeed" title="Hız"><option value="0.8">0.8×</option><option value="1">1×</option><option value="1.2">1.2×</option><option value="1.4">1.4×</option></select>
          <button class="cb" id="pCC" title="Altyazı"><svg class="i"><use href="#i-cc"/></svg></button>
          <button class="cb" id="pFS" title="Tam ekran (F)"><svg class="i"><use href="#i-full"/></svg></button>
        </div>
      </div>`;
    this.el = root.querySelector('#player'); this.stage = root.querySelector('#stage'); this.cv = this.stage.querySelector('canvas');
    this.ctx = this.cv.getContext('2d'); this.sub = root.querySelector('#sub');
    const $ = id => root.querySelector(id);
    this.hapEl = $('#hap'); this.hapEl.onclick = () => { this.skipCard = true; if (!this.playing) this.toggle(); }; this.btnPlay = $('#pPlay'); this.big = $('#bigPlay'); this.seek = $('#seek'); this.tm = $('#pTime');
    this.sd = lesson.scenes.map((_, i) => sceneDur(lesson, i)); this.total = this.sd.reduce((a, b) => a + b, 0);
    this.segs = root.querySelector('#segs'); this.marksEl = root.querySelector('#marks');
    this.segs.innerHTML = lesson.scenes.map((s, i) => `<button title="Sahne ${i + 1}: ${s.t}" data-i="${i}" style="flex:${this.sd[i].toFixed(1)}"><i></i></button>`).join('');
    this.segs.onclick = e => { const b = e.target.closest('button'); if (b) this.go(+b.dataset.i, true); };
    this.marksEl.onclick = e => { const m = e.target.closest('[data-n]'); if (m) this.h.onMark && this.h.onMark(m.dataset.n); };
    $('#pNote').onclick = () => { if (this.playing) this.toggle(); this.h.onNote && this.h.onNote(); };
    $('#p3d').onclick = () => { if (this.playing) this.toggle(); open3D(this); };
    $('#pPrev').onclick = () => this.go(Math.max(0, this.si - 1), this.playing || !this.started);
    $('#pNext').onclick = () => this.go(Math.min(this.L.scenes.length - 1, this.si + 1), this.playing || !this.started);
    this.btnPlay.onclick = () => this.toggle(); this.big.onclick = () => this.toggle();
    const sp = $('#pSpeed'); sp.value = String(Store.settings.speed); sp.onchange = () => { Store.setSetting('speed', +sp.value); const f = this.elapsed / this.dur; this.dur = this.estimate(this.scene.s); this.elapsed = f * this.dur; this.restartSpeech(); };
    const cc = $('#pCC'); cc.classList.toggle('on', Store.settings.cc); this.sub.hidden = !Store.settings.cc;
    cc.onclick = () => { Store.setSetting('cc', !Store.settings.cc); cc.classList.toggle('on', Store.settings.cc); this.sub.hidden = !Store.settings.cc; };
    $('#pFS').onclick = () => this.fullscreen();
    this.stage.addEventListener('dblclick', () => this.fullscreen());
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(this.stage);
    this.onKey = e => {
      if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); this.toggle(); }
      else if (e.key === 'ArrowRight') this.go(Math.min(this.L.scenes.length - 1, this.si + 1), this.playing);
      else if (e.key === 'ArrowLeft') this.go(Math.max(0, this.si - 1), this.playing);
      else if (e.key === 'f' || e.key === 'F') this.fullscreen();
      else if (e.key === 'n' || e.key === 'N') { if (this.playing) this.toggle(); this.h.onNote && this.h.onNote(); }
    };
    document.addEventListener('keydown', this.onKey);
    this.onFs = () => { const fsOn = !!(document.fullscreenElement || document.webkitFullscreenElement); if (!fsOn) this.el.classList.remove('fs'); setTimeout(() => this.resize(), 60); };
    document.addEventListener('fullscreenchange', this.onFs); document.addEventListener('webkitfullscreenchange', this.onFs);
    this.go(0, false);
    this.last = performance.now(); this.alive = true; this.loop = this.loop.bind(this); requestAnimationFrame(this.loop);
    this.resize();
  }
  destroy() { this.alive = false; Speech.cancel(); Narr.stop(); this.ro.disconnect(); document.removeEventListener('keydown', this.onKey);
    document.removeEventListener('fullscreenchange', this.onFs); document.removeEventListener('webkitfullscreenchange', this.onFs);
    if (this.watchAcc > 1) Store.addWatch(this.L.id, this.watchAcc);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
  resize() {
    const r = this.stage.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    this.cv.width = Math.max(1, Math.round(r.width * dpr)); this.cv.height = Math.max(1, Math.round(r.height * dpr));
    const s = Math.min(r.width / 1600, r.height / 900); this.tf = { dpr, s, ox: (r.width - 1600 * s) / 2, oy: (r.height - 900 * s) / 2 };
  }
  get scene() { return this.L.scenes[this.si]; }
  split(t) { return t.match(/[^.!?…]+[.!?…]*["”]?\s*/g).map(s => s.trim()).filter(Boolean); }
  estimate(txt) { const d = Narr.durs(this.key); if (d) return (d.reduce((a, b) => a + b, 0) + d.length * .25) / Store.settings.speed + 0.4; return txt.length / 13.5 / (Store.settings.speed * 1.0) + 0.6; }
  get key() { return this.L.id + '_' + this.si; }
  stopVoice() { Speech.cancel(); Narr.stop(); }
  go(i, autoplay) {
    this.stopVoice(); this.hideCard(); this.si = i; this.elapsed = 0; this.hold = 0; this.sent = 0;
    this.sents = this.split(this.scene.s); this.lens = this.sents.map(s => s.length); this.totalLen = this.lens.reduce((a, b) => a + b, 0);
    this.dur = this.estimate(this.scene.s); this.speechDone = true; this.speaking = false;
    if (autoplay) { this.playing = true; this.started = true; this.big.hidden = true; this.speakFrom(0); }
    this.updUI(); this.h.onScene && this.h.onScene(i);
  }
  voiceMode() { if (Store.settings.muted || Store.settings.vol <= 0) return null; const d = Narr.durs(this.key); if (d && d.length === this.sents.length && !this.ahenkFail) return 'ahenk'; return Speech.ok && Speech.hasTR ? 'speech' : null; }
  useVoice() { return !!this.voiceMode(); }
  speakFrom(k) {
    this.sent = k; const mode = this.voiceMode();
    if (!mode) { this.speechDone = true; this.speaking = false; return; }
    this.speechDone = false; this.speaking = true;
    const st = Store.settings;
    const next = () => {
      if (!this.playing) return;
      if (k + 1 < this.sents.length) this.speakFrom(k + 1);
      else { this.speechDone = true; this.speaking = false; if (this.elapsed < this.dur) this.dur = this.elapsed + Math.min(1, this.dur - this.elapsed); }
    };
    if (mode === 'ahenk') {
      Narr.play(this.key, (Narr.offs(this.key) || [0])[k] || 0, { rate: st.speed, volume: st.vol,
        ontime: i => { this.sent = i; },
        onend: () => { if (!this.playing) return; this.speechDone = true; this.speaking = false; if (this.elapsed < this.dur) this.dur = this.elapsed + Math.min(1, this.dur - this.elapsed); },
        onfail: () => { this.ahenkFail = true; this.speakFrom(k); } });
      return;
    }
    else Speech.speak(this.sents[k], { rate: st.speed * 0.98, volume: st.vol, onend: next });
  }
  restartSpeech() { if (!this.playing) return; if (this.voiceMode() === 'ahenk' && this.speaking) { Narr.set(Store.settings.speed, Store.settings.vol); return; } this.stopVoice(); this.speakFrom(this.curSentence()); }
  curSentence() {
    if (this.speaking) return this.sent;
    const L = (Narr.durs(this.key) && Narr.durs(this.key).length === this.lens.length) ? Narr.durs(this.key) : this.lens, T = L.reduce((a, b) => a + b, 0);
    const f = clamp(this.elapsed / this.dur) * T; let acc = 0;
    for (let i = 0; i < L.length; i++) { acc += L[i]; if (f <= acc) return i; } return L.length - 1;
  }
  toggle() {
    if (this.hapEl) this.hapEl.classList.toggle('paused', this.playing);
    if (this.playing) { this.playing = false; this.stopVoice(); this.speaking = false; }
    else {
      if (this.ended) { this.ended = false; this.go(0, true); return; }
      this.playing = true; this.started = true; this.big.hidden = true;
      if (!this.speechDone || this.elapsed < 0.05) this.speakFrom(this.curSentence());
    }
    this.updUI();
  }
  setMuted() { // ses ayarı değişince çağrılır
    if (!this.playing) return;
    if (!this.useVoice()) { this.stopVoice(); this.speechDone = true; this.speaking = false; }
    else if (this.speechDone && this.elapsed < this.dur) this.speakFrom(this.curSentence());
  }
  fullscreen() {
    const el = this.el, d = document;
    const on = d.fullscreenElement || d.webkitFullscreenElement || el.classList.contains('fs');
    if (on) {
      if (d.fullscreenElement) d.exitFullscreen(); else if (d.webkitFullscreenElement) d.webkitExitFullscreen();
      el.classList.remove('fs');
    } else {
      const req = el.requestFullscreen || el.webkitRequestFullscreen;
      if (req) { Promise.resolve(req.call(el)).then(() => { try { screen.orientation.lock('landscape').catch(() => {}); } catch (e) {} }).catch(() => el.classList.add('fs')); }
      else el.classList.add('fs');
    }
    setTimeout(() => this.resize(), 120);
  }
  showCard(t) { this.cardOn = true; this.skipCard = false; this.hapEl.querySelector('#hapN').textContent = this.si + 1; this.hapEl.querySelector('#hapT').textContent = t;
    this.hapEl.hidden = false; const bar = this.hapEl.querySelector('.hap-bar'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; this.hapEl.classList.add('show'); }
  hideCard() { this.cardOn = false; this.skipCard = false; if (this.hapEl) { this.hapEl.hidden = true; this.hapEl.classList.remove('show'); } }
  /* konu içindeki konum (1× hız ölçeğinde) */
  sceneTime() { return clamp(this.elapsed / this.dur) * this.sd[this.si]; }
  globalTime() { let t = 0; for (let i = 0; i < this.si; i++) t += this.sd[i]; return t + this.sceneTime(); }
  seekTo(si, t) { this.go(si, false); this.started = true; this.big.hidden = true; this.elapsed = clamp(t / this.sd[si]) * this.dur; this.updUI(); }
  setMarks(notes) {
    let acc = [], t = 0; this.sd.forEach(d => { acc.push(t); t += d; });
    this.marksEl.innerHTML = notes.map(n => `<button data-n="${n.id}" title="${String(n.text).replace(/[<>"&]/g, '').slice(0, 80)}" style="left:${((acc[n.si] || 0) + Math.min(n.t, this.sd[n.si] || 0)) / this.total * 100}%"></button>`).join('');
  }
  /* sahnenin şu anki karesini katmanlar hâlinde çiz (3B mod için) */
  renderLayer(cv, withBg) {
    const W = 1600, H = 900, x = cv.getContext('2d'); cv.width = W; cv.height = H; x.clearRect(0, 0, W, H);
    const g = new G(x); g.p = this.started ? clamp(this.elapsed / (this.dur * .9)) : 1; g.time = performance.now() / 1000;
    if (withBg) { g.bg(); return; }
    try { this.scene.d(g, g.p); } catch (e) {}
  }
  updUI() {
    this.btnPlay.innerHTML = `<svg class="i"><use href="#i-${this.playing ? 'pause' : 'play'}"/></svg>`; this.btnPlay.title = this.playing ? 'Duraklat (Boşluk)' : 'Oynat (Boşluk)';
    [...this.segs.children].forEach((b, i) => b.firstChild.style.width = i < this.si ? '100%' : (i > this.si ? '0%' : b.firstChild.style.width));
  }
  loop(now) {
    if (!this.alive) return;
    const dt = Math.min(.1, (now - this.last) / 1000); this.last = now; Narr.tick();
    if (this.playing) {
      this.elapsed += dt; this.watchAcc += dt;
      if (this.elapsed >= this.dur && this.speechDone) {
        this.hold += dt;
        const hap = Store.settings.hap !== false && window.HAP && HAP[this.L.id] && HAP[this.L.id][this.si];
        if (hap && this.hold > .5 && !this.cardOn) this.showCard(hap);
        const need = hap ? (this.skipCard ? 0 : 3.6) : .9;
        if (this.hold > need) { this.hideCard();
          Store.markScene(this.L.id, this.si, this.L.scenes.length);
          if (this.si < this.L.scenes.length - 1) this.go(this.si + 1, true);
          else { this.playing = false; this.ended = true; this.updUI(); this.big.hidden = false; this.big.innerHTML = '<svg class="i" style="width:2.2rem;height:2.2rem"><use href="#i-retry"/></svg>'; this.h.onEnd && this.h.onEnd(); }
        }
      }
    }
    const p = clamp(this.elapsed / (this.dur * .9));
    const cur = this.segs.children[this.si]; if (cur) cur.firstChild.style.width = (clamp(this.elapsed / this.dur) * 100) + '%';
    const tt = `${fmtTime(this.globalTime())} / ${fmtTime(this.total)}`; if (this.tm.textContent !== tt) this.tm.textContent = tt;
    const subTxt = this.ended ? '✅ Animasyon tamamlandı — şimdi uygulama zamanı!' : (this.started ? this.sents[this.curSentence()] : '');
    if (this.sub.textContent !== subTxt) this.sub.textContent = subTxt;
    this.draw(this.started ? p : 1, now / 1000);
    requestAnimationFrame(this.loop);
  }
  draw(p, time) {
    const { dpr, s, ox, oy } = this.tf || { dpr: 1, s: 1, ox: 0, oy: 0 }, x = this.ctx;
    x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = COLORS.bg; x.fillRect(0, 0, this.cv.width, this.cv.height);
    x.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
    const g = new G(x); g.p = p; g.time = time; g.talk = this.speaking && this.playing;
    g.bg();
    try { this.scene.d(g, p); } catch (err) { console.error(err); }
    if (!this.started) { // kapak
      x.fillStyle = hexA(COLORS.bg, .82); x.fillRect(0, 0, 1600, 900);
      g.chip(this.L.no ? this.L.no + ' · ' + this.L.code : this.L.code, 800, 170, { size: 26, fill: 'g1', w: 700 });
      g.txt(this.L.title, 800, 250, { size: 60, w: 900, maxW: 1400 }); g.txt(this.L.theme, 800, 318, { size: 28, color: 'muted', w: 600 });
      g.txt(`${this.L.scenes.length} sahne · sesli anlatım`, 800, 640, { size: 26, color: 'muted', w: 600 });
    }
  }
}

/* ---------- 3B görünüm: sahneyi katmanlara ayırıp perspektifle döndürür ---------- */
function open3D(player) {
  const w = document.createElement('div'); w.className = 'v3d';
  w.innerHTML = `<div class="v3d-top"><b>3B Görünüm</b><span class="muted">Sürükle: döndür · Tekerlek / iki parmak: yakınlaştır</span>
      <div class="row"><button class="btn sm ghost" data-a="auto">Otomatik dön</button><button class="btn sm ghost" data-a="reset">Sıfırla</button><button class="btn sm" data-a="close">Kapat</button></div></div>
    <div class="v3d-scene"><div class="v3d-card"><canvas class="l0"></canvas><canvas class="l1"></canvas><canvas class="l2"></canvas><div class="v3d-edge"></div></div></div>`;
  document.body.appendChild(w);
  const [c0, c1, c2] = w.querySelectorAll('canvas'), card = w.querySelector('.v3d-card');
  player.renderLayer(c0, true); player.renderLayer(c2, false);
  const x1 = c1.getContext('2d'); c1.width = 1600; c1.height = 900; x1.filter = 'blur(10px)'; x1.globalAlpha = .45; x1.drawImage(c2, 0, 0); // gölge katmanı
  let rx = -18, ry = 24, z = 1, auto = true, drag = null, t0 = performance.now(), alive = true;
  const apply = () => { card.style.transform = `scale(${z}) rotateX(${rx}deg) rotateY(${ry}deg)`; };
  const loop = now => { if (!alive) return; if (auto && !drag) { ry = 24 * Math.sin((now - t0) / 2200); rx = -14 + 6 * Math.sin((now - t0) / 3100); } apply(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  const sc = w.querySelector('.v3d-scene'); const pts = new Map();
  sc.addEventListener('pointerdown', e => { sc.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); drag = { x: e.clientX, y: e.clientY, rx, ry, d: null }; auto = false; });
  sc.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (drag.d) z = clamp(z * d / drag.d, .5, 2.2); drag.d = d; return; }
    ry = clamp(drag.ry + (e.clientX - drag.x) * .25, -55, 55); rx = clamp(drag.rx - (e.clientY - drag.y) * .25, -45, 45); });
  const up = e => { pts.delete(e.pointerId); if (!pts.size) drag = null; };
  sc.addEventListener('pointerup', up); sc.addEventListener('pointercancel', up);
  sc.addEventListener('wheel', e => { e.preventDefault(); z = clamp(z * (e.deltaY > 0 ? .92 : 1.08), .5, 2.2); }, { passive: false });
  const close = () => { alive = false; w.remove(); document.removeEventListener('keydown', key); };
  const key = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', key);
  w.querySelector('.v3d-top').onclick = e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'close') close(); else if (a === 'reset') { rx = -18; ry = 24; z = 1; auto = false; } else if (a === 'auto') { auto = !auto; t0 = performance.now(); } };
}
