/* ===== Görsel destekli soru üreticileri (her konu için) =====
   Görsel alanı 800 × 400'dür. Uygulama, her testte soruların en az %60'ını bu türden seçer. */
const VC = { R: '#e5484d', B: '#3b82f6', G: '#22a06b', Y: '#f5b800', P: '#8b5cf6', O: '#f08a24' };
function clockAt(g, cx, cy, r, h, m) {
  g.circ(cx, cy, r, { fill: 'card', stroke: 'ink', lw: 4 });
  for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; g.line(cx + r * .82 * Math.cos(an), cy + r * .82 * Math.sin(an), cx + r * .93 * Math.cos(an), cy + r * .93 * Math.sin(an), { lw: 3 }); }
  const ma = m / 60 * 2 * Math.PI - Math.PI / 2, ha = ((h % 12) + m / 60) / 12 * 2 * Math.PI - Math.PI / 2;
  g.line(cx, cy, cx + r * .5 * Math.cos(ha), cy + r * .5 * Math.sin(ha), { lw: 8 }); g.line(cx, cy, cx + r * .78 * Math.cos(ma), cy + r * .78 * Math.sin(ma), { lw: 4, color: 'a3' }); g.circ(cx, cy, 6, { fill: 'ink' });
}
const pad2 = m => String(m).padStart(2, '0');
const uniq = a => [...new Set(a)];

const VQ = window.VQ = {
  /* ---- 1.1 ---- */
  t1l1: [
    () => { const n = rnd(1, 999) * 1e6 + rnd(0, 999) * 1e3 + rnd(0, 999); const s = String(n); const right = okunus(n);
      const alts = uniq([right, okunus(n + 1000), okunus(n + 1e6), okunus(Math.floor(n / 1000))]).slice(0, 4);
      return { type: 'mc', q: 'Bölük tablosunda gösterilen sayının okunuşu hangisidir?', vis: g => { ['Milyonlar', 'Binler', 'Birler'].forEach((b, i) => { g.rr(70 + i * 220, 60, 220, 50, 0, { fill: BCOL[2 - i], stroke: 'card', lw: 3 }); g.txt(b, 180 + i * 220, 86, { size: 24, color: '#ffffff' }); });
        const p = s.padStart(9, ' '); p.split('').forEach((d, j) => { g.rr(70 + j * 73.3, 110, 73.3, 110, 0, { fill: 'card', stroke: 'line', lw: 2 }); if (d !== ' ') g.txt(d, 70 + j * 73.3 + 36, 168, { size: 54, w: 900, color: BCOL[Math.floor((8 - j) / 3)] }); });
        for (let j = 0; j < 9; j++) g.txt('YOB'[j % 3], 70 + j * 73.3 + 36, 250, { size: 22, color: 'muted' }); }, choices: shuffle(alts), answer: right, explain: `${fmt(n)} → “${right}”` }; },
    () => { const n = rnd(10, 999) * 1e6 + rnd(100, 999) * 1e3 + rnd(100, 999); const s = String(n), i = rnd(0, s.length - 1), grp = Math.floor((s.length - 1 - i) / 3); const names = ['Birler', 'Binler', 'Milyonlar'];
      return { type: 'mc', q: 'Turuncu kutudaki rakam hangi bölüktedir?', vis: g => g.digits(s, 400, 140, { bw: 70, h: 100, size: 52, gap: 24, color: (gr, k) => k === i ? VC.O : null }), choices: names, answer: names[grp], explain: `Sağdan sola üçer basamak: birler, binler, milyonlar. Bu rakam ${names[grp].toLowerCase()} bölüğünde.` }; }
  ],
  /* ---- 1.2 ---- */
  t1l2: [
    () => { const n = rnd(1000000, 9999999), s = String(n); let i = rnd(0, 5); if (s[i] === '0') i = 0; const v = Number(s[i]) * 10 ** (s.length - 1 - i);
      return { type: 'input', num: true, q: 'Renkli kutudaki rakamın basamak değeri kaçtır?', vis: g => g.digits(s, 400, 140, { bw: 80, h: 110, size: 56, gap: 26, color: (gr, k) => k === i ? 'a1' : null }), answer: String(v), explain: `${s[i]} × ${fmt(10 ** (s.length - 1 - i))} = ${fmt(v)}` }; },
    () => { const parts = [rnd(1, 9) * 1e6, rnd(1, 9) * 1e4, rnd(1, 9) * 100, rnd(1, 9)], n = parts.reduce((a, b) => a + b);
      return { type: 'input', num: true, q: 'Kartlardaki basamak değerleri toplanınca hangi sayı oluşur?', vis: g => parts.forEach((p, i) => { g.rr(30 + i * 190, 140, 170, 110, 20, { fill: BCOL[(3 - i) % 4], a: .9 }); g.txt(fmt(p), 115 + i * 190, 195, { size: 34, color: '#ffffff' }); if (i < 3) g.txt('+', 210 + i * 190, 195, { size: 40 }); }), answer: String(n), explain: `${parts.map(fmt).join(' + ')} = ${fmt(n)}` }; }
  ],
  /* ---- 1.3 ---- */
  t1l3: [
    () => { const a = rnd(1200, 4800), b = rnd(800, 3500);
      return { type: 'input', num: true, q: 'Şerit modelinde “?” ile gösterilen sayı kaçtır?', vis: g => { const W = 660, wa = W * a / (a + b); g.rr(70, 120, wa, 80, 0, { fill: 'a1', a: .8, stroke: 'ink', lw: 3 }); g.rr(70 + wa, 120, W - wa, 80, 0, { fill: 'a2', a: .8, stroke: 'ink', lw: 3 });
        g.txt(fmt(a), 70 + wa / 2, 160, { size: 32, color: '#ffffff' }); g.txt('?', 70 + wa + (W - wa) / 2, 160, { size: 44, color: '#ffffff' }); g.arrow(70, 260, 730, 260, { both: true, lw: 3, head: 12 }); g.txt('Toplam: ' + fmt(a + b), 400, 300, { size: 32 }); }, answer: String(b), explain: `${fmt(a + b)} − ${fmt(a)} = ${fmt(b)}` }; },
    () => { const h1 = rnd(8, 13), m1 = rnd(0, 11) * 5, d = rnd(5, 30) * 5 + 30, t2 = h1 * 60 + m1 + d, h2 = Math.floor(t2 / 60), m2 = t2 % 60;
      return { type: 'input', num: true, q: `Ders soldaki saatte başlayıp sağdaki saatte bitti. Ders kaç dakika sürdü?`, vis: g => { clockAt(g, 220, 190, 120, h1, m1); clockAt(g, 580, 190, 120, h2, m2); g.txt(`${h1}.${pad2(m1)}`, 220, 350, { size: 30 }); g.txt(`${h2}.${pad2(m2)}`, 580, 350, { size: 30 }); g.arrow(360, 190, 440, 190, { lw: 4, color: 'muted' }); }, answer: String(d), explain: `${h1}.${pad2(m1)} → ${h2}.${pad2(m2)} arası ${Math.floor(d / 60)} saat ${d % 60} dakika = ${d} dakika.` }; },
    () => { const per = rnd(6, 12), rows = rnd(3, 6), extra = rnd(1, per - 1), n = per * rows + extra;
      return { type: 'mc', q: `${n} fidan, her sırada ${per} fidan olacak şekilde dikiliyor. Tüm fidanlar için kaç sıra gerekir?`, vis: g => { for (let i = 0; i < n; i++) { const r = Math.floor(i / per), c = i % per; g.circ(80 + c * 54, 60 + r * 52, 16, { fill: r < rows ? 'a4' : 'a3' }); } }, choices: shuffle([String(rows), String(rows + 1), String(rows + 2), String(rows - 1)]), answer: String(rows + 1), explain: `${n} ÷ ${per} = ${rows} kalan ${extra}. Kalan ${extra} fidan için bir sıra daha: ${rows + 1}.` }; }
  ],
  /* ---- 1.4 ---- */
  t1l4: [
    () => { const n = pick([5, 6, 8, 10]), k = rnd(1, n - 1);
      return { type: 'mc', q: 'Şeridin boyalı kısmı bütünün kaçta kaçıdır?', vis: g => g.fracBar(100, 150, 600, 100, n, k, { color: 'a2' }), choices: shuffle(uniq([`${k}/${n}`, `${n - k}/${n}`, `${k}/${n - k}`, `${n}/${k}`])), answer: `${k}/${n}`, explain: `${n} eş parçadan ${k} tanesi boyalı: ${k}/${n}.` }; },
    () => { const k = rnd(3, 97); const right = (k / 100).toFixed(2).replace('.', ',');
      return { type: 'mc', q: 'Yüzlük karttaki boyalı kısmın ondalık gösterimi hangisidir?', vis: g => g.unitGrid(275, 25, 10, 10, 35, { k, color: 'a4' }), choices: shuffle(uniq([right, (k / 10).toFixed(1).replace('.', ','), String(k), '0,' + String(k).padStart(3, '0')])), answer: right, explain: `100 kareden ${k} tanesi boyalı: ${k}/100 = ${right}.` }; },
    () => { const d = pick([4, 5, 10]), k = rnd(1, d - 1);
      return { type: 'mc', q: 'Sayı doğrusunda kırmızı noktanın gösterdiği kesir hangisidir?', vis: g => { const xOf = g.numLine(100, 200, 600, 0, 1, { step: 1 / d, lab: v => (v === 0 || Math.abs(v - 1) < 1e-9) ? String(Math.round(v)) : '' }); g.circ(xOf(k / d), 200, 14, { fill: 'a3' }); }, choices: shuffle(uniq([`${k}/${d}`, `${k + 1}/${d}`, `${d - k}/${d}`, `${k}/${d + 1}`])), answer: `${k}/${d}`, explain: `0 ile 1 arası ${d} eş parçaya bölünmüş; nokta ${k}. çizgide: ${k}/${d}.` }; },
    () => { const t = rnd(1, 2), d = pick([3, 4, 6]), k = rnd(1, d - 1);
      return { type: 'mc', q: 'Şekildeki boyalı kısım hangi tam sayılı kesirle gösterilir?', vis: g => { for (let i = 0; i < t; i++) g.pieF(130 + i * 230, 200, 100, d, d, { color: 'a1' }); g.pieF(130 + t * 230, 200, 100, d, k, { color: 'a1' }); }, choices: shuffle(uniq([`${t} tam ${k}/${d}`, `${t + 1} tam ${k}/${d}`, `${t} tam ${d - k}/${d}`, `${k} tam ${t}/${d}`])), answer: `${t} tam ${k}/${d}`, explain: `${t} bütün ve ${k}/${d}: ${t} tam ${k}/${d} = ${t * d + k}/${d}.` }; }
  ],
  /* ---- 1.5 ---- */
  t1l5: [
    () => { const [a, b] = shuffle([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 8], [3, 8], [4, 5]]).slice(0, 2); if (a[0] / a[1] === b[0] / b[1]) return null; const big = a[0] / a[1] > b[0] / b[1] ? 'A' : 'B';
      return { type: 'mc', q: 'A ve B şeritleri aynı bütünü gösteriyor. Hangisinin boyalı kısmı daha büyüktür?', vis: g => { g.txt('A', 60, 120, { size: 40 }); g.fracBar(100, 80, 560, 80, a[1], a[0], { color: 'a1', label: `${a[0]}/${a[1]}`, ls: 32 }); g.txt('B', 60, 260, { size: 40 }); g.fracBar(100, 220, 560, 80, b[1], b[0], { color: 'a2', label: `${b[0]}/${b[1]}`, ls: 32 }); }, choices: ['A', 'B'], answer: big, explain: `${a[0]}/${a[1]} ≈ %${Math.round(a[0] / a[1] * 100)}, ${b[0]}/${b[1]} ≈ %${Math.round(b[0] / b[1] * 100)}.` }; },
    () => { const [n, d] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]), k = pick([2, 3]);
      return { type: 'mc', q: 'Üstteki şeritle alttaki şeridin boyalı kısımları eşittir. Alttaki şerit hangi kesri gösterir?', vis: g => { g.fracBar(120, 90, 560, 80, d, n, { color: 'a1' }); g.fracBar(120, 230, 560, 80, d * k, n * k, { color: 'a4' }); g.line(120 + 560 * n / d, 70, 120 + 560 * n / d, 330, { dash: [8, 6], color: 'a3', lw: 3 }); }, choices: shuffle(uniq([`${n * k}/${d * k}`, `${n}/${d * k}`, `${n * k}/${d}`, `${n + k}/${d + k}`])), answer: `${n * k}/${d * k}`, explain: `${n}/${d} kesrinin pay ve paydası ${k} ile çarpılır: ${n * k}/${d * k}.` }; },
    () => { const opts = shuffle([['3/8', 3 / 8], ['5/9', 5 / 9], ['1/3', 1 / 3], ['7/10', .7], ['2/5', .4], ['4/6', 4 / 6]]).slice(0, 3); const mx = opts.reduce((m, x) => x[1] > m[1] ? x : m);
      return { type: 'mc', q: 'Sayı doğrusuna yerleştirilen kesirlerden en büyüğü hangisidir?', vis: g => { const xOf = g.numLine(100, 240, 600, 0, 1, { step: .5, lab: v => v === 0 ? '0' : v === 1 ? '1' : '1/2' }); opts.forEach((o, i) => { g.circ(xOf(o[1]), 240, 12, { fill: ['a1', 'a2', 'a4'][i] }); g.txt(o[0], xOf(o[1]), 170 - (i % 2) * 50, { size: 30, color: ['a1', 'a2', 'a4'][i] }); }); }, choices: opts.map(o => o[0]), answer: mx[0], explain: `Sayı doğrusunda en sağdaki en büyüktür: ${mx[0]}.` }; }
  ],
  /* ---- 2.1 ---- */
  t2l1: [
    () => { const a = rnd(3, 9), b = rnd(2, 8), c = rnd(2, 9); const need = a + b - c; if (need < 1) return null;
      return { type: 'input', num: true, q: 'Terazinin dengede kalması için sağ kefeye kaç eklenmelidir?', vis: g => { g.x.save(); g.x.translate(400, 30); g.x.scale(.75, .75); g.balance(0, 100, -.08, [{ t: String(a) }, { t: String(b) }], [{ t: String(c), c: 'a2' }, { t: '?', c: 'a3' }]); g.x.restore(); }, answer: String(need), explain: `${a} + ${b} = ${a + b}. ${c} + ? = ${a + b} → ? = ${need}.` }; },
    () => { const x = rnd(2, 9), k = rnd(2, 4), a = rnd(1, 9);
      return { type: 'input', num: true, q: 'Terazi dengededir. Her kutu (□) aynı değerdeyse bir kutu kaçtır?', vis: g => { g.x.save(); g.x.translate(400, 30); g.x.scale(.75, .75); g.balance(0, 100, 0, Array(k).fill({ t: '□', c: 'a3' }).concat([{ t: String(a) }]), [{ t: String(k * x + a), c: 'a2' }]); g.x.restore(); }, answer: String(x), explain: `${k} × □ + ${a} = ${k * x + a} → ${k} × □ = ${k * x} → □ = ${x}.` }; }
  ],
  /* ---- 2.2 ---- */
  t2l2: [
    () => { const r = rnd(3, 6), a = rnd(4, 8), b = rnd(2, 4);
      return { type: 'mc', q: 'Şekildeki toplam kare sayısını gösteren ifade hangisidir?', vis: g => { const c = 30; g.unitGrid(120, 80, a, r, c, { color: 'a1' }); g.unitGrid(120 + a * c + 20, 80, b, r, c, { color: 'a2' }); g.txt(String(a), 120 + a * c / 2, 60, { size: 26 }); g.txt(String(b), 140 + a * c + b * c / 2, 60, { size: 26 }); g.txt(String(r), 95, 80 + r * c / 2, { size: 26 }); }, choices: shuffle([`${r} × (${a} + ${b})`, `${r} + ${a} × ${b}`, `(${r} + ${a}) × ${b}`, `${r} × ${a} + ${b}`]), answer: `${r} × (${a} + ${b})`, explain: `${r} × (${a} + ${b}) = ${r} × ${a} + ${r} × ${b} = ${r * (a + b)} (dağılma özelliği).` }; },
    () => { const a = rnd(2, 5), b = rnd(a + 1, 7);
      return { type: 'mc', q: 'İki şekildeki kare sayıları eşittir. Bu durum hangi özelliği gösterir?', vis: g => { g.unitGrid(80, 80, b, a, 30, { color: 'a1' }); g.unitGrid(500, 40, a, b, 30, { color: 'a4' }); g.txt(`${a} × ${b}`, 80 + b * 15, 80 + a * 30 + 40, { size: 28 }); g.txt(`${b} × ${a}`, 500 + a * 15, 40 + b * 30 + 34, { size: 28 }); }, choices: shuffle(['Çarpmada değişme', 'Çarpmada birleşme', 'Dağılma', 'Toplamada değişme']), answer: 'Çarpmada değişme', explain: `${a} × ${b} = ${b} × ${a} = ${a * b}: çarpanların yeri değişse de sonuç değişmez.` }; }
  ],
  /* ---- 2.3 ---- */
  t2l3: [
    () => { const n = rnd(2, 6);
      return { type: 'mc', q: 'Şekildeki kare kaç birim kareden oluşur? Üslü gösterimi hangisidir?', vis: g => { const c = Math.min(50, 280 / n); g.unitGrid(400 - n * c / 2, 200 - n * c / 2, n, n, c, { color: 'a1' }); }, choices: shuffle(uniq([`${n}² = ${n * n}`, `${n}³ = ${n ** 3}`, `2 × ${n} = ${2 * n}`, `${n}² = ${2 * n}`])), answer: `${n}² = ${n * n}`, explain: `${n} × ${n} = ${n * n} = ${n}²` }; },
    () => { const forms = [['8 + 4 × 3', '4 × 3'], ['(8 + 4) × 3', '8 + 4'], ['20 − 6 ÷ 2', '6 ÷ 2'], ['5 + 3² × 2', '3²'], ['18 ÷ 3 − 2', '18 ÷ 3']]; const [e, f] = pick(forms);
      const opts = uniq([f].concat(shuffle(forms.map(x => x[1]).filter(x => x !== f)).slice(0, 3)));
      return { type: 'mc', q: 'Kartta yazan işlemde ilk olarak hangi işlem yapılmalıdır?', vis: g => { g.card(150, 120, 500, 160, {}); g.txt(e, 400, 200, { size: 60, w: 900 }); }, choices: shuffle(opts), answer: f, explain: 'Sıra: parantez → üslü ifade → çarpma/bölme → toplama/çıkarma.' }; }
  ],
  /* ---- 2.4 ---- */
  t2l4: [
    () => { const k = rnd(2, 4);
      return { type: 'input', num: true, q: 'Nokta örüntüsünde 4. adımda kaç nokta olur?', vis: g => { for (let s = 1; s <= 3; s++) { const ox = 60 + (s - 1) * 250; for (let r = 0; r < k; r++) for (let c = 0; c < s; c++) g.circ(ox + c * 30, 150 + r * 30, 10, { fill: 'a1' }); g.txt(`${s}. adım`, ox + 40, 330, { size: 26 }); } }, answer: String(4 * k), explain: `Her adımda ${k} nokta eklenir: ${k}, ${2 * k}, ${3 * k}, ${4 * k}.` }; },
    () => { const s = rnd(2, 6), d = rnd(3, 8), t = [0, 1, 2, 3, 4].map(i => s + i * d), miss = rnd(1, 3);
      return { type: 'input', num: true, q: 'Örüntüde “?” yerine hangi sayı gelmelidir?', vis: g => t.forEach((v, i) => { g.chip(i === miss ? '?' : String(v), 100 + i * 150, 200, { size: 46, fill: i === miss ? 'a3' : 'a1' }); if (i < 4) g.txt(`+${d}`, 175 + i * 150, 130, { size: 26, color: 'muted', a: i === miss || i + 1 === miss ? 0 : 1 }); }), answer: String(t[miss]), explain: `Kural: her adımda ${d} eklenir. ? = ${t[miss]}.` }; }
  ],
  /* ---- 2.5 ---- */
  t2l5: [
    () => { const x = rnd(2, 12), m = rnd(2, 5), a = rnd(1, 9);
      return { type: 'input', num: true, q: 'Akış şemasına göre ekrana ne yazdırılır?', vis: g => { g.fshape('oval', 110, 200, 160, 60, 'Başla', { color: 'a4', size: 22 }); g.arrow(192, 200, 222, 200, { lw: 3, head: 10 }); g.fshape('para', 300, 200, 140, 60, 'Gir: ' + x, { color: 'a2', size: 22 }); g.arrow(380, 200, 410, 200, { lw: 3, head: 10 });
        g.fshape('rect', 500, 200, 160, 60, `s = x × ${m} + ${a}`, { color: 'a1', size: 20 }); g.arrow(582, 200, 612, 200, { lw: 3, head: 10 }); g.fshape('para', 690, 200, 140, 60, 'Yazdır s', { color: 'a2', size: 22 }); }, answer: String(x * m + a), explain: `${x} × ${m} + ${a} = ${x * m + a}` }; },
    () => { const items = [['oval', 'Başla / Bitir'], ['para', 'Gir / Yazdır'], ['rect', 'İşlem'], ['dia', 'Karar']]; const [t, m] = pick(items);
      return { type: 'mc', q: 'Akış şemasındaki bu şekil neyi gösterir?', vis: g => g.fshape(t, 400, 200, t === 'dia' ? 220 : 280, t === 'dia' ? 170 : 110, '', { color: 'a1' }), choices: shuffle(items.map(i => i[1])), answer: m, explain: `Bu şekil “${m}” adımını gösterir.` }; }
  ],
  /* ---- 3.1 ---- */
  t3l1: [
    () => { const r = rnd(2, 12);
      return { type: 'input', num: true, q: 'Şekildeki çemberin çapı kaç cm\'dir?', vis: g => { g.circ(400, 200, 150, { stroke: 'a1', lw: 5 }); g.dot(400, 200, { label: 'O', ly: 30 }); g.line(400, 200, 400 + 150 * Math.cos(-.7), 200 + 150 * Math.sin(-.7), { lw: 4, color: 'a3' }); g.txt(`r = ${r} cm`, 520, 110, { size: 30, color: 'a3' }); }, answer: String(2 * r), explain: `Çap = 2 × r = ${2 * r} cm.` }; },
    () => { const k = rnd(3, 6);
      return { type: 'input', num: true, q: 'Şekilde A noktasından başlayan kaç tane ışın vardır?', vis: g => { for (let i = 0; i < k; i++) { const an = (-70 + i * 140 / (k - 1)) * Math.PI / 180; g.arrow(250, 200, 250 + 400 * Math.cos(an) * (Math.abs(an) > 1 ? .45 : 1), 200 + 170 * Math.sin(an), { lw: 4 }); } g.dot(250, 200, { label: 'A', lx: -30, ly: 0, color: 'a3' }); }, answer: String(k), explain: `A noktasından tek yönde uzanan ${k} ışın var.` }; }
  ],
  /* ---- 3.2 ---- */
  t3l2: [
    () => { const h = pick([1, 2, 3, 4, 5]);
      return { type: 'input', num: true, q: 'Saatin akrep ve yelkovanı arasındaki küçük açı kaç derecedir?', vis: g => { clockAt(g, 400, 200, 160, h, 0); g.txt(`${h}.00`, 650, 200, { size: 40 }); }, answer: String(h * 30), explain: `Her saat aralığı 30°: ${h} × 30 = ${h * 30}°.` }; },
    () => { const d = rnd(1, 17) * 10;
      return { type: 'input', num: true, q: 'İletkiye göre açının ölçüsü kaç derecedir?', vis: angleVis(d, true), answer: String(d), explain: `Bir kol 0°'da, diğer kol ${d}°'yi gösteriyor.` }; }
  ],
  /* ---- 3.3 ---- */
  t3l3: [
    () => { const d = rnd(30, 75);
      return { type: 'input', num: true, q: 'Kesişen iki doğruda x kaç derecedir?', vis: g => { const cx = 400, cy = 200; g.lineThru(cx, cy, 0, 640); g.lineThru(cx, cy, d, 420); g.arcA(cx, cy, 60, 0, d, { color: 'a1', label: d + '°', size: 26 }); g.arcA(cx, cy, 60, 180, 180 + d, { color: 'a3', label: 'x', size: 30 }); }, answer: String(d), explain: 'x ile verilen açı ters açılardır; ters açılar eştir.' }; },
    () => { const d = rnd(40, 75), other = pick([true, false]);
      return { type: 'input', num: true, q: 'd ∥ e (paralel). x kaç derecedir?', vis: g => { const y1 = 120, y2 = 290, k = 1 / Math.tan(d * Math.PI / 180), x1 = 450, x2 = x1 - (y2 - y1) * k; g.lineThru(400, y1, 0, 700, { color: 'a1' }); g.lineThru(400, y2, 0, 700, { color: 'a1' }); g.txt('d', 760, y1 - 20, { size: 26 }); g.txt('e', 760, y2 - 20, { size: 26 });
        g.lineThru((x1 + x2) / 2, (y1 + y2) / 2, d, 380); g.arcA(x1, y1, 45, 0, d, { color: 'a4', label: d + '°', size: 24 }); if (other) g.arcA(x2, y2, 40, d, 180, { color: 'a3', label: 'x', size: 28 }); else g.arcA(x2, y2, 45, 180, 180 + d, { color: 'a3', label: 'x', size: 28 }); }, answer: String(other ? 180 - d : d), explain: other ? `Dar ve geniş açı toplamı 180°: x = 180 − ${d} = ${180 - d}°.` : `Dar açılar birbirine eşittir: x = ${d}°.` }; }
  ],
  /* ---- 3.4 ---- */
  t3l4: [
    () => { const a = rnd(35, 80), b = rnd(35, 145 - a - 10), c = 180 - a - b;
      return { type: 'input', num: true, q: 'Üçgende x açısı kaç derecedir?', vis: g => { const ar = a * Math.PI / 180, br = b * Math.PI / 180, L = Math.sin(br) / Math.sin(ar + br); let A = [0, 0], B = [1, 0], C = [L * Math.cos(ar), -L * Math.sin(ar)];
        const xs = [A[0], B[0], C[0]], ys = [A[1], B[1], C[1]], sc = Math.min(600 / (Math.max(...xs) - Math.min(...xs)), 290 / (Math.max(...ys) - Math.min(...ys)));
        const T = P => [400 + (P[0] - (Math.max(...xs) + Math.min(...xs)) / 2) * sc, 345 + P[1] * sc]; A = T(A); B = T(B); C = T(C);
        g.poly([A, B, C], { fill: 'a1', color: 'a1', lw: 5, fa: .15 }); g.txt(a + '°', A[0] + 60, A[1] - 22, { size: 28, color: 'a4' }); g.txt(b + '°', B[0] - 60, B[1] - 22, { size: 28, color: 'a4' }); g.txt('x', C[0], C[1] + 42, { size: 34, color: 'a3' }); }, answer: String(c), explain: `180 − (${a} + ${b}) = ${c}°` }; },
    () => { const k = rnd(3, 8), nm = { 3: 'Üçgen', 4: 'Dörtgen', 5: 'Beşgen', 6: 'Altıgen', 7: 'Yedigen', 8: 'Sekizgen' };
      return { type: 'mc', q: 'Şekildeki çokgenin adı nedir?', vis: g => { const ps = []; for (let j = 0; j < k; j++) { const an = -Math.PI / 2 + j * 2 * Math.PI / k + (Math.random() - .5) * .25, R = 140 + rnd(-15, 15); ps.push([400 + R * Math.cos(an), 205 + R * Math.sin(an)]); } g.poly(ps, { fill: 'a2', color: 'a2', lw: 5, fa: .25 }); ps.forEach(p => g.circ(p[0], p[1], 7, { fill: 'ink' })); }, choices: shuffle(Object.values(nm).filter(x => x !== nm[k])).slice(0, 3).concat(nm[k]).sort(), answer: nm[k], explain: `${k} kenar ve ${k} köşe var: ${nm[k]}.` }; },
    () => { const a = rnd(70, 110), b = rnd(70, 110), c = rnd(70, 110), d = 360 - a - b - c; if (d < 40 || d > 160) return null;
      return { type: 'input', num: true, q: 'Dörtgende x açısı kaç derecedir?', vis: g => { const P = [[180, 320], [620, 330], [580, 90], [220, 80]]; g.poly(P, { fill: 'a4', color: 'a4', lw: 5, fa: .15 }); [[a, 240, 290], [b, 560, 295], [c, 530, 120]].forEach(([v, x, y]) => g.txt(v + '°', x, y, { size: 28, color: 'a1' })); g.txt('x', 270, 115, { size: 34, color: 'a3' }); }, answer: String(d), explain: `360 − (${a} + ${b} + ${c}) = ${d}°` }; }
  ],
  /* ---- 3.5 ---- */
  t3l5: [
    () => { const t = pick(['Eşkenar', 'İkizkenar', 'Çeşitkenar']), s = t === 'Eşkenar' ? [6, 6, 6] : t === 'İkizkenar' ? [7, 7, 4] : [5, 7, 8];
      return { type: 'mc', q: 'Kenar uzunlukları verilen üçgen hangi türdendir?', vis: g => { const A = [180, 330], B = [620, 330], C = t === 'Çeşitkenar' ? [480, 70] : [400, t === 'Eşkenar' ? 50 : 30]; g.poly([A, B, C], { fill: 'a2', color: 'a2', lw: 5, fa: .2 });
        g.txt(s[2] + ' cm', 400, 370, { size: 28 }); g.txt(s[0] + ' cm', (A[0] + C[0]) / 2 - 50, (A[1] + C[1]) / 2, { size: 28 }); g.txt(s[1] + ' cm', (B[0] + C[0]) / 2 + 55, (B[1] + C[1]) / 2, { size: 28 }); }, choices: ['Eşkenar', 'İkizkenar', 'Çeşitkenar'], answer: t, explain: t === 'Eşkenar' ? 'Üç kenar eşit.' : t === 'İkizkenar' ? 'İki kenar eşit.' : 'Kenarların hepsi farklı.' }; },
    () => { const ab = 5, cases = [[5, 5, 'Eşkenar'], [5, 4, 'İkizkenar'], [4, 4, 'İkizkenar'], [4, 3, 'Çeşitkenar']]; const [r1, r2, ans] = pick(cases);
      return { type: 'mc', q: `|AB| = 5 cm. A merkezli çemberin yarıçapı ${r1} cm, B merkezli çemberin yarıçapı ${r2} cm. Kesişim noktası C ise ABC üçgeni hangi türdendir?`, vis: g => { const s = 50, A = [400 - 2.5 * s, 270], B = [400 + 2.5 * s, 270]; const C = circInter(A[0], A[1], r1 * s, B[0], B[1], r2 * s);
        g.circ(A[0], A[1], r1 * s, { stroke: 'a1', lw: 2, dash: [8, 6] }); g.circ(B[0], B[1], r2 * s, { stroke: 'a2', lw: 2, dash: [8, 6] }); g.poly([A, B, C], { color: 'a3', lw: 4, fill: 'a3', fa: .15 }); g.dot(A[0], A[1], { label: 'A', ly: 30 }); g.dot(B[0], B[1], { label: 'B', ly: 30 }); g.dot(C[0], C[1], { label: 'C', color: 'a3' }); }, choices: ['Eşkenar', 'İkizkenar', 'Çeşitkenar'], answer: ans, explain: `|AC| = ${r1}, |BC| = ${r2}, |AB| = 5 → ${ans}.` }; }
  ],
  /* ---- 4.1 ---- */
  t4l1: [
    () => { const a = rnd(5, 14), b = rnd(2, a - 1);
      return { type: 'input', num: true, q: 'Dikdörtgenin çevre uzunluğu kaç cm\'dir?', vis: g => { const W = Math.min(560, a * 40), H = Math.min(260, b * 40); g.rectDim(400 - W / 2, 200 - H / 2 + 10, W, H, a + ' cm', b + ' cm', { fill: 'a1' }); }, answer: String(2 * (a + b)), explain: `2 × (${a} + ${b}) = ${2 * (a + b)} cm` }; },
    () => { const a = rnd(3, 9), b = rnd(2, 5);
      return { type: 'input', num: true, q: 'Kareli kâğıtta her karenin kenarı 1 cm\'dir. Boyalı dikdörtgenin çevresi kaç cm\'dir?', vis: g => { const c = 34; for (let i = 0; i <= 18; i++) g.line(94 + i * c, 40, 94 + i * c, 40 + 10 * c, { lw: 1, color: 'line' }); for (let j = 0; j <= 10; j++) g.line(94, 40 + j * c, 94 + 18 * c, 40 + j * c, { lw: 1, color: 'line' }); g.rr(94 + 3 * c, 40 + 3 * c, a * c, b * c, 0, { fill: 'a2', a: .5, stroke: 'a2', lw: 4 }); }, answer: String(2 * (a + b)), explain: `Kenarlar ${a} cm ve ${b} cm: 2 × (${a} + ${b}) = ${2 * (a + b)} cm.` }; }
  ],
  /* ---- 4.2 ---- */
  t4l2: [
    () => { const a = rnd(4, 8), b = rnd(3, 5), c2 = rnd(1, a - 2), d2 = rnd(1, b - 1), area = a * b - c2 * d2;
      return { type: 'input', num: true, q: 'Boyalı şeklin alanı kaç birim karedir?', vis: g => { const c = 54, ox = 400 - a * c / 2, oy = 200 - b * c / 2; for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const cut = i >= a - c2 && j < d2; g.rr(ox + i * c, oy + j * c, c, c, 0, { fill: cut ? 'card' : 'a4', a: cut ? .4 : .7, stroke: 'ink', lw: 1.5 }); } }, answer: String(area), explain: `${a} × ${b} = ${a * b}, köşedeki boş ${c2} × ${d2} = ${c2 * d2} çıkarılır: ${area}.` }; },
    () => { const a = rnd(4, 15), b = rnd(2, 9);
      return { type: 'input', num: true, q: 'Dikdörtgenin alanı kaç cm²\'dir?', vis: g => { const W = Math.min(560, a * 38), H = Math.min(260, b * 32); g.rectDim(400 - W / 2, 200 - H / 2 + 10, W, H, a + ' cm', b + ' cm', { fill: 'a4' }); }, answer: String(a * b), explain: `${a} × ${b} = ${a * b} cm²` }; }
  ],
  /* ---- 4.3 ---- */
  t4l3: [
    () => { const half = rnd(6, 9), a1 = rnd(1, 2), a2 = Math.floor(half / 2);
      return { type: 'mc', q: 'İki dikdörtgenin çevreleri eşittir. Hangisinin alanı daha büyüktür?', vis: g => { const c = 40; g.unitGrid(40, 150, half - a1, a1, c, { color: 'a1' }); g.txt('A', 40 + (half - a1) * c / 2, 120, { size: 32 }); g.unitGrid(440, 130, half - a2, a2, c, { color: 'a2' }); g.txt('B', 440 + (half - a2) * c / 2, 100, { size: 32 }); }, choices: ['A', 'B', 'Eşit'], answer: (half - a2) * a2 > (half - a1) * a1 ? 'B' : (half - a2) * a2 === (half - a1) * a1 ? 'Eşit' : 'A', explain: `A: ${half - a1} × ${a1} = ${(half - a1) * a1}, B: ${half - a2} × ${a2} = ${(half - a2) * a2} birim kare.` }; },
    () => { const a = rnd(8, 20), b = rnd(4, a - 1), ask = pick(['cit', 'cim']);
      return { type: 'input', num: true, q: ask === 'cit' ? 'Bahçenin etrafına 1 sıra çit çekilecek. Kaç metre çit gerekir?' : 'Bahçenin tamamına çim ekilecek. Kaç m² çim gerekir?', vis: g => { const W = 520, H = 240; g.rectDim(140, 100, W, H, a + ' m', b + ' m', { fill: 'a4', fa: .3 }); for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) g.txt('🌱', 170 + i * 50, 130 + j * 58, { size: 22 }); if (ask === 'cit') g.rr(140, 100, W, H, 0, { fill: null, stroke: 'a2', lw: 8, dash: [14, 8] }); }, answer: String(ask === 'cit' ? 2 * (a + b) : a * b), explain: ask === 'cit' ? `Çevre: 2 × (${a} + ${b}) = ${2 * (a + b)} m` : `Alan: ${a} × ${b} = ${a * b} m²` }; }
  ],
  /* ---- 5.1 ---- */
  t5l1: [
    () => { const cats = ['Mavi', 'Kırmızı', 'Yeşil', 'Sarı'], v = cats.map(() => rnd(2, 12)); const tot = v.reduce((a, b) => a + b);
      return { type: 'input', num: true, q: 'Sıklık tablosuna göre ankete kaç kişi katılmıştır?', vis: g => g.table(180, 40, [260, 180], 64, [['Renk', 'Sıklık']].concat(cats.map((c, i) => [c, String(v[i])])), { size: 28 }), answer: String(tot), explain: `${v.join(' + ')} = ${tot}` }; },
    () => { const cats = ['Elma', 'Muz', 'Çilek', 'Kiraz'], v = cats.map(() => rnd(2, 9)); const mx = Math.max(...v); if (v.filter(x => x === mx).length > 1) return null;
      return { type: 'mc', q: 'Çeteleye göre en çok tercih edilen meyve hangisidir?', vis: g => cats.forEach((c, j) => { g.txt(c, 150, 70 + j * 80, { size: 28, align: 'right' }); for (let i = 0; i < v[j]; i++) { const grp = Math.floor(i / 5), pos = i % 5, gx = 190 + grp * 120; if (pos < 4) g.line(gx + pos * 20, 50 + j * 80, gx + pos * 20, 90 + j * 80, { lw: 5, color: 'a1' }); else g.line(gx - 10, 84 + j * 80, gx + 72, 56 + j * 80, { lw: 5, color: 'a3' }); } }), choices: cats, answer: cats[v.indexOf(mx)], explain: `En çok çizgi: ${cats[v.indexOf(mx)]} (${mx}).` }; }
  ],
  /* ---- 5.2 ---- */
  t5l2: [
    () => { const data = [{ label: 'Futbol', v: rnd(3, 10) }, { label: 'Basket', v: rnd(3, 10) }, { label: 'Voleybol', v: rnd(3, 10) }, { label: 'Yüzme', v: rnd(3, 10) }]; const mx = data.reduce((m, d) => d.v > m.v ? d : m); if (data.filter(d => d.v === mx.v).length > 1) return null;
      return { type: 'mc', q: 'Daire grafiğine göre en çok tercih edilen spor hangisidir?', vis: g => { g.pieChart(260, 200, 160, data, { labels: false }); data.forEach((d, i) => { g.rr(500, 90 + i * 60, 34, 34, 8, { fill: ['a1', 'a2', 'a4', 'a3'][i] }); g.txt(d.label, 550, 108 + i * 60, { size: 28, align: 'left' }); }); }, choices: data.map(d => d.label), answer: mx.label, explain: `En büyük dilim: ${mx.label}.` }; },
    () => { const data = [{ label: 'Kedi', v: rnd(2, 8) }, { label: 'Köpek', v: rnd(2, 8) }, { label: 'Kuş', v: rnd(2, 8) }]; const [a, b] = shuffle([0, 1, 2]).slice(0, 2); if (data[a].v === data[b].v) return null;
      return { type: 'input', num: true, q: `Nokta grafiğine göre ${data[a].label} seçenlerle ${data[b].label} seçenler arasında kaç kişi fark vardır?`, vis: g => g.dotPlot(150, 330, 500, data, { r: 13 }), answer: String(Math.abs(data[a].v - data[b].v)), explain: `${data[a].v} ve ${data[b].v}: fark ${Math.abs(data[a].v - data[b].v)}.` }; },
    () => { const data = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'].map(l => ({ label: l, v: rnd(1, 10) })); const tot = data.reduce((s, d) => s + d.v, 0);
      return { type: 'input', num: true, q: 'Sütun grafiğine göre hafta boyunca toplam kaç kitap okunmuştur?', vis: g => g.barChart(120, 40, 620, 290, data, { max: 10, step: 2, ls: 22 }), answer: String(tot), explain: `${data.map(d => d.v).join(' + ')} = ${tot}` }; }
  ],
  /* ---- 5.3 ---- */
  t5l3: [
    () => { const a = rnd(90, 94), b = a + rnd(2, 4);
      return { type: 'mc', q: 'Bu grafikte B sütunu A\'nın birkaç katı gibi görünüyor. Gerçekte durum nedir?', vis: g => { g.line(150, 340, 650, 340, { lw: 3 }); g.line(150, 340, 150, 40, { lw: 3 }); [a - 2, a + 2, b + 1].forEach(v => {}); g.txt(String(a - 2), 120, 340, { size: 22, color: 'muted' }); g.txt(String(b + 1), 120, 40, { size: 22, color: 'muted' });
        const h = v => (v - (a - 2)) / (b + 1 - (a - 2)) * 300; g.rr(240, 340 - h(a), 120, h(a), 8, { fill: 'a1' }); g.rr(440, 340 - h(b), 120, h(b), 8, { fill: 'a2' }); g.txt('A: ' + a, 300, 370, { size: 24 }); g.txt('B: ' + b, 500, 370, { size: 24 }); }, choices: shuffle(['Fark çok küçük; eksen 0\'dan başlamadığı için büyük görünüyor', 'B gerçekten A\'nın 3 katıdır', 'A daha büyüktür', 'Grafik tamamen doğrudur']), answer: 'Fark çok küçük; eksen 0\'dan başlamadığı için büyük görünüyor', explain: `${b} − ${a} = ${b - a}. Eksen ${a - 2}'den başladığı için fark abartılı görünüyor.` }; },
    () => { const small = rnd(3, 5), big = rnd(40, 80), sp = pick(['oyunu', 'dersi', 'yemeği', 'kitabı']); const first = pick([true, false]);
      const A = first ? small : big, B = first ? big : small;
      return { type: 'mc', q: `İki farklı ankette okulun en sevilen ${sp} soruldu. Hangi anketin sonucu daha güvenilirdir?`, vis: g => { [[A, 'A anketi', 200], [B, 'B anketi', 600]].forEach(([k, t, x]) => { g.card(x - 170, 50, 340, 300, {}); g.txt(t, x, 90, { size: 28, w: 900 });
        const shown = Math.min(k, 40); for (let i = 0; i < shown; i++) g.circ(x - 130 + (i % 8) * 37, 140 + Math.floor(i / 8) * 37, 13, { fill: 'a1' }); g.txt(k + ' kişi', x, 330, { size: 26, color: 'muted' }); }); },
        choices: ['A anketi', 'B anketi'], answer: A > B ? 'A anketi' : 'B anketi', explain: `Daha çok kişiye sorulan anket (${Math.max(A, B)} kişi) daha güvenilirdir; ${Math.min(A, B)} kişi çok az.` }; },
    () => ({ type: 'mc', q: 'Okulun en sevilen sporunu bulmak için hangi grup daha güvenilir sonuç verir?', vis: g => { g.card(40, 60, 340, 280, {}); g.txt('A grubu', 210, 100, { size: 28, w: 900 }); for (let i = 0; i < 6; i++) g.txt('⛹️', 100 + (i % 3) * 60, 170 + Math.floor(i / 3) * 70, { size: 40 }); g.txt('Basketbol takımı', 210, 310, { size: 22, color: 'muted' });
        g.card(420, 60, 340, 280, {}); g.txt('B grubu', 590, 100, { size: 28, w: 900 }); for (let i = 0; i < 18; i++) g.txt('🙂', 460 + (i % 6) * 50, 150 + Math.floor(i / 6) * 50, { size: 30 }); g.txt('Her sınıftan rastgele', 590, 310, { size: 22, color: 'muted' }); }, choices: ['A grubu', 'B grubu'], answer: 'B grubu', explain: 'Farklı sınıflardan rastgele ve daha çok kişiye sormak yanlılığı azaltır.' })
  ],
  /* ---- 6.1 ---- */
  t6l1: [
    () => { const opts = [[0, 'İmkânsız'], [.15, 'Az olasılıklı'], [.5, 'Eşit olasılıklı'], [.85, 'Çok olasılıklı'], [1, 'Kesin']]; const [v, n] = pick(opts);
      return { type: 'mc', q: 'Olasılık spektrumunda okla gösterilen yerdeki olay nasıl bir olaydır?', vis: g => { const xOf = g.numLine(100, 230, 600, 0, 1, { step: .5, lab: x => x === 0 ? '0' : x === 1 ? '1' : '1/2' }); g.arrow(xOf(v), 110, xOf(v), 210, { lw: 5, color: 'a3', head: 16 }); }, choices: opts.map(o => o[1]), answer: n, explain: `0: imkânsız, 1/2: eşit, 1: kesin. Bu nokta: ${n}.` }; },
    () => { const all = pick([true, false]);
      return { type: 'mc', q: `Çark döndürüldüğünde okun ${all ? 'mavi' : 'kırmızı'} bölgede durması nasıl bir olaydır?`, vis: g => { const c = g.x; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(400, 210); c.arc(400, 210, 160, i * Math.PI / 3, (i + 1) * Math.PI / 3); c.closePath(); c.fillStyle = VC.B; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke(); } g.poly([[385, 30], [415, 30], [400, 60]], { fill: 'ink', fa: 1, color: 'ink' }); }, choices: ['İmkânsız', 'Kesin', 'Eşit olasılıklı'], answer: all ? 'Kesin' : 'İmkânsız', explain: all ? 'Çarkın tamamı mavi: kesin (1).' : 'Çarkta kırmızı yok: imkânsız (0).' }; }
  ],
  /* ---- 6.2 ---- */
  t6l2: [
    () => { const k = rnd(1, 5), cols = [VC.O, VC.P];
      return { type: 'mc', q: '6 eş parçalı çarkta okun turuncu bölgede durması nasıl bir olaydır?', vis: g => { const c = g.x; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(400, 210); c.arc(400, 210, 160, i * Math.PI / 3 - Math.PI / 2, (i + 1) * Math.PI / 3 - Math.PI / 2); c.closePath(); c.fillStyle = i < k ? cols[0] : cols[1]; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke(); } g.poly([[385, 30], [415, 30], [400, 60]], { fill: 'ink', fa: 1, color: 'ink' }); }, choices: ['Az olasılıklı', 'Eşit olasılıklı', 'Çok olasılıklı'], answer: k < 3 ? 'Az olasılıklı' : k === 3 ? 'Eşit olasılıklı' : 'Çok olasılıklı', explain: `Turuncu ${k}/6 parça; ${k < 3 ? 'yarıdan az' : k === 3 ? 'tam yarı' : 'yarıdan fazla'}.` }; },
    () => { const g1 = rnd(2, 8), g2 = rnd(2, 8); if (g1 === g2) return null;
      return { type: 'mc', q: 'Yeşil top çekmek istiyorsun. Hangi torbayı seçmelisin?', vis: g => { g.x.save(); g.x.scale(.8, .8); g.bag(250, 250, Array(g1).fill(VC.G).concat(Array(10 - g1).fill(VC.Y))); g.bag(750, 250, Array(g2).fill(VC.G).concat(Array(10 - g2).fill(VC.Y))); g.x.restore(); g.txt('1. torba', 200, 370, { size: 26 }); g.txt('2. torba', 600, 370, { size: 26 }); }, choices: ['1. torba', '2. torba'], answer: g1 > g2 ? '1. torba' : '2. torba', explain: `Yeşil toplar: 1. torbada ${g1}, 2. torbada ${g2}. Toplam eşit; yeşili fazla olan seçilir.` }; }
  ]
};
