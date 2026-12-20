/* ===== Temalar ve 1. Tema: Sayılar ve Nicelikler ===== */
const THEMES = [];

/* --- ortak yardımcılar --- */
const BIR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
const ON = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
const BOLUK = ['', 'bin', 'milyon', 'milyar'];
function uc(v) { const y = Math.floor(v / 100), o = Math.floor(v / 10) % 10, b = v % 10;
  return [y ? (y > 1 ? BIR[y] + ' yüz' : 'yüz') : '', ON[o], BIR[b]].filter(Boolean).join(' '); }
function okunus(n) {
  if (n === 0) return 'sıfır';
  const parts = []; let i = 0;
  while (n > 0) { const v = n % 1000; if (v) parts.unshift(i === 1 && v === 1 ? 'bin' : (uc(v) + (BOLUK[i] ? ' ' + BOLUK[i] : ''))); n = Math.floor(n / 1000); i++; }
  return parts.join(' ');
}
const BCOL = ['a4', 'a2', 'a1', 'a3']; // birler, binler, milyonlar, milyarlar
/* kesir çizimi */
G.prototype.frac = function (x, y, n, d, o = {}) {
  const s = o.size || 48, a = o.a ?? 1, w = Math.max(this.measure(String(n), s), this.measure(String(d), s)) + 16;
  this.txt(String(n), x, y - s * .62, { size: s, a, color: o.color || 'ink', w: 900 });
  this.line(x - w / 2, y, x + w / 2, y, { lw: Math.max(3, s / 12), a, color: o.color || 'ink' });
  this.txt(String(d), x, y + s * .66, { size: s, a, color: o.color || 'ink', w: 900 });
};
/* rakam kutuları – bölüklere ayrılmış */
G.prototype.digits = function (str, cx, y, o = {}) {
  const bw = o.bw || 100, gap = o.gap ?? 36, h = o.h || 120, ds = str.split(''), n = ds.length;
  const groups = Math.ceil(n / 3), W = n * bw + (groups - 1) * gap; let x = cx - W / 2; const pos = [];
  ds.forEach((d, i) => {
    const fromRight = n - 1 - i, grp = Math.floor(fromRight / 3);
    if (i > 0 && fromRight % 3 === 2) x += gap;
    const colorOn = o.color ? o.color(grp, i) : null;
    this.rr(x + 4, y, bw - 8, h, 16, { fill: colorOn || 'card', stroke: colorOn || 'line', lw: 3, a: o.a });
    this.txt(d, x + bw / 2, y + h / 2 + 3, { size: o.size || 72, w: 900, color: colorOn ? '#ffffff' : 'ink', a: (o.a ?? 1) * (o.da ? o.da(i, grp) : 1) });
    pos.push({ x: x + bw / 2, grp }); x += bw;
  });
  return pos;
};

/* ======================= 1. TEMA ======================= */
THEMES.push({
  id: 't1', no: 1, name: 'Sayılar ve Nicelikler', icon: '🔢', color: 'a1',
  desc: 'Çok basamaklı sayılar, basamak değeri, dört işlem problemleri ve kesirler.',
  lessons: [
  /* ---------- 1.1 ---------- */
  { id: 't1l1', code: 'MAT.5.1.1', title: 'Çok Basamaklı Sayıları Okuma ve Yazma',
    goal: 'Bölükleri kullanarak 12 basamağa kadar sayıları okur ve yazarız.',
    scenes: [
    { t: 'Büyük sayılar her yerde', s: 'Merhaba, ben Pi! Bugün çok büyük sayıları okumayı ve yazmayı öğreneceğiz. Dünya ile Güneş arasındaki uzaklık yaklaşık yüz kırk dokuz milyon altı yüz bin kilometredir. Peki bu kadar büyük bir sayıyı nasıl kolayca okuyabiliriz?',
      d: g => { g.title('Çok Basamaklı Sayılar', 'Büyük sayıları okuma ve yazma');
        g.mascot(230, 640, 1.1, { a: g.e(0, .1), say: g.p > .7 ? 'Nasıl okuruz?' : '' });
        const s = g.pop(.12, .3); g.circ(1340, 400, 120 * s, { fill: 'a2' }); for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6 + g.time * .2; g.line(1340 + 140 * Math.cos(an) * s, 400 + 140 * Math.sin(an) * s, 1340 + 175 * Math.cos(an) * s, 400 + 175 * Math.sin(an) * s, { color: 'a2', lw: 6 }); }
        g.circ(640, 400, 46 * g.pop(.1, .25), { fill: 'a4' }); g.circ(628, 388, 16 * g.pop(.1, .25), { fill: 'a1', a: .6 });
        g.txt('Dünya', 640, 485, { size: 30, a: g.e(.15, .25) }); g.txt('Güneş', 1340, 575, { size: 30, a: g.e(.15, .25) });
        g.arrow(700, 400, 1200, 400, { t: g.e(.25, .5), dash: [14, 10], lw: 4, both: g.p > .5, color: 'muted' });
        g.chip('149 600 000 km', 950, 330, { size: 44, sc: g.pop(.45, .6), fill: 'a1' });
      } },
    { t: 'Sırrı: Bölükler', s: 'Büyük sayıları okumanın sırrı bölüklerdir. Sayıyı sağdan sola doğru üçerli gruplara ayırırız. Her üç basamaklı gruba bölük denir. En sağda birler bölüğü, onun solunda binler bölüğü, daha solda da milyonlar bölüğü bulunur.',
      d: g => { g.title('Bölük Nedir?', 'Sağdan sola doğru üçerli gruplar');
        const ks = [g.e(.3, .42), g.e(.45, .57), g.e(.6, .72)];
        const pos = g.digits('149600000', 800, 300, { bw: 112, gap: 46 * g.e(.2, .3), color: grp => ks[grp] > .5 ? BCOL[grp] : null, a: g.e(.05, .15) });
        ['Birler bölüğü', 'Binler bölüğü', 'Milyonlar bölüğü'].forEach((nm, grp) => {
          const ps = pos.filter(q => q.grp === grp), x1 = ps[0].x - 50, x2 = ps[ps.length - 1].x + 50, a = ks[grp];
          g.line(x1, 450, x1, 470, { a, color: BCOL[grp], lw: 5 }); g.line(x1, 470, x2, 470, { a, color: BCOL[grp], lw: 5 }); g.line(x2, 450, x2, 470, { a, color: BCOL[grp], lw: 5 });
          g.txt(nm, (x1 + x2) / 2, 510, { size: 32, color: BCOL[grp], a });
        });
        g.arrow(1250, 640, 350, 640, { t: g.e(.25, .5), color: 'muted', lw: 5 }); g.txt('sağdan sola üçer üçer', 800, 600, { size: 30, color: 'muted', a: g.e(.3, .4) });
        g.txt('149 600 000', 800, 760, { size: 76, w: 900, a: g.e(.8, .9) });
      } },
    { t: 'Bölük tablosu', s: 'Her bölüğün içinde yüzler, onlar ve birler basamakları vardır. Milyonlar bölüğünün solunda da milyarlar bölüğü gelir. Böylece on iki basamaklı sayılara kadar her sayıyı bu tabloya yerleştirebiliriz. Örneğin üç milyon iki yüz kırk bir bin yüz yirmi üç sayısını tabloya yerleştirelim.',
      d: g => { g.title('Bölük Tablosu', 'Her bölükte yüzler – onlar – birler');
        const names = ['Milyarlar', 'Milyonlar', 'Binler', 'Birler'], x0 = 160, cw = 106, y0 = 240;
        names.forEach((nm, i) => { const a = g.e(.02 + i * .06, .1 + i * .06), grp = 3 - i;
          g.rr(x0 + i * cw * 3, y0, cw * 3, 80, 0, { fill: BCOL[grp], stroke: 'card', lw: 4, a }); g.txt(nm + ' Bölüğü', x0 + i * cw * 3 + cw * 1.5, y0 + 42, { size: 32, color: '#ffffff', a });
          ['Y', 'O', 'B'].forEach((b, k) => { g.rr(x0 + (i * 3 + k) * cw, y0 + 80, cw, 64, 0, { fill: 'card2', stroke: 'line', lw: 2, a }); g.txt(b, x0 + (i * 3 + k) * cw + cw / 2, y0 + 113, { size: 30, a }); }); });
        const num = '3241123'.padStart(12, ' ');
        num.split('').forEach((d, j) => { const k = g.e(.45 + j * .025, .55 + j * .025); g.rr(x0 + j * cw, y0 + 144, cw, 120, 0, { fill: 'card', stroke: 'line', lw: 2 });
          if (d !== ' ') g.txt(d, x0 + j * cw + cw / 2, y0 + 204 - 40 * (1 - k), { size: 70, w: 900, a: k, color: BCOL[Math.floor((11 - j) / 3)] }); });
        g.txt('Y: yüzler   O: onlar   B: birler', 800, 640, { size: 28, color: 'muted', a: g.e(.3, .4) });
        g.chip('3 241 123', 800, 740, { size: 50, sc: g.pop(.85, .95), fill: 'ink', color: 'card' });
      } },
    { t: 'Nasıl okuruz?', s: 'Okumaya en soldaki bölükten başlarız. Her bölüğü üç basamaklı bir sayı gibi okur, sonuna bölüğün adını ekleriz. Üç milyon, iki yüz kırk bir bin, yüz yirmi üç. Dikkat! Birler bölüğünün adı söylenmez.',
      d: g => { g.title('Sayıları Okuma', 'Her bölük + bölüğün adı');
        const parts = [['3', 'üç milyon', 2], ['241', 'iki yüz kırk bir bin', 1], ['123', 'yüz yirmi üç', 0]];
        parts.forEach(([n, w, grp], i) => { const a = g.e(.1 + i * .22, .25 + i * .22), x = 330 + i * 470;
          g.card(x - 190, 250, 380, 170, { a: g.e(.03, .1) }); g.txt(n, x, 335, { size: 96, w: 900, color: BCOL[grp], a: g.e(.03, .1) });
          g.arrow(x, 440, x, 520, { t: a, color: BCOL[grp] });
          g.chip(w, x, 590, { size: 34, fill: BCOL[grp], sc: g.pop(.12 + i * .22, .27 + i * .22) }); });
        g.txt('“üç milyon iki yüz kırk bir bin yüz yirmi üç”', 800, 730, { size: 40, w: 800, a: g.e(.78, .88) });
        g.txt('Birler bölüğünün adı okunmaz!', 800, 810, { size: 32, color: 'a3', a: g.e(.88, .96) });
      } },
    { t: 'Sıfırlı bölükler', s: 'Peki bir bölüğün tamamı sıfır olursa ne olur? O bölüğün adını hiç okumayız. Üç milyon sayısında sadece milyon adı geçer. Üç milyon seksen beş sayısında ise binler bölüğü sıfır olduğu için bin kelimesi söylenmez.',
      d: g => { g.title('Sıfır Olan Bölükler', 'Tamamı sıfır olan bölüğün adı okunmaz');
        const rows = [['3 000 000', 'üç milyon'], ['3 241 123', 'üç milyon iki yüz kırk bir bin yüz yirmi üç'], ['3 000 085', 'üç milyon seksen beş']];
        rows.forEach(([n, w], i) => { const a = g.e(.1 + i * .22, .22 + i * .22), y = 260 + i * 180;
          g.card(110, y - 70, 1380, 140, { a });
          const groups = n.split(' ');
          groups.forEach((gr, k) => { const zero = gr === '000'; g.txt(gr, 230 + k * 140, y, { size: 54, w: 900, a: a * (zero ? .3 : 1), color: zero ? 'muted' : BCOL[2 - k] }); if (zero) g.line(185 + k * 140, y + 4, 275 + k * 140, y + 4, { color: 'a3', lw: 4, a, t: g.e(.15 + i * .22, .3 + i * .22) }); });
          g.txt(w, 1060, y, { size: 32, a, maxW: 700 }); });
      } },
    { t: 'Sayıları yazma', s: 'Şimdi tersini yapalım: okunuşu verilen sayıyı yazalım. Yirmi beş milyar dört yüz milyon on iki. Her bölük üç basamaklı olmalı. Okunuşta adı geçmeyen binler bölüğüne üç sıfır yazarız. On iki için de birler bölüğüne sıfır, bir, iki yazarız.',
      d: g => { g.title('Sayıları Yazma', 'Eksik basamakları 0 ile doldur');
        g.txt('“yirmi beş milyar dört yüz milyon on iki”', 800, 225, { size: 40, a: g.e(.02, .1) });
        const parts = [['25', 'milyar', 3], ['400', 'milyon', 2], ['000', 'bin', 1], ['012', 'birler', 0]];
        parts.forEach(([n, nm, grp], i) => { const a = g.e(.2 + i * .15, .3 + i * .15), x = 290 + i * 340;
          g.rr(x - 145, 320, 290, 220, 22, { fill: 'card', stroke: BCOL[grp], lw: 4, a: g.e(.1, .2) });
          g.txt(nm, x, 360, { size: 30, color: BCOL[grp], a: g.e(.1, .2) });
          g.txt(n, x, 460, { size: 90, w: 900, a, color: n === '000' ? 'muted' : 'ink', sc: .6 + .4 * a }); });
        g.chip('25 400 000 012', 800, 680, { size: 58, fill: 'a1', sc: g.pop(.82, .94) });
        g.txt('12 basamaklı bir sayı', 800, 780, { size: 30, color: 'muted', a: g.e(.88, .96) });
      } },
    { t: 'Özet', s: 'Özetleyelim. Sayıyı sağdan sola üçerli bölüklere ayır. Soldan başlayarak her bölüğü oku ve adını ekle. Tamamı sıfır olan bölüğün adını okuma. Yazarken her bölüğü üç basamakla tamamla. Şimdi uygulama bölümünde kendini deneyebilirsin!',
      d: g => { g.title('Özet', 'Hatırla!');
        ['Sağdan sola üçerli bölüklere ayır.', 'Soldan başla: bölüğü oku + adını ekle.', 'Tamamı 0 olan bölüğün adı okunmaz.', 'Yazarken her bölüğü 3 basamakla tamamla.'].forEach((t, i) => {
          const a = g.e(.05 + i * .17, .15 + i * .17); g.circ(250, 260 + i * 120, 34, { fill: BCOL[(i + 2) % 4], a }); g.txt(String(i + 1), 250, 262 + i * 120, { size: 36, color: '#ffffff', a });
          g.txt(t, 310, 262 + i * 120, { size: 40, align: 'left', a }); });
        g.mascot(1350, 680, 1, { a: g.e(.7, .8), say: 'Sıra sende!', left: true });
      } }
    ],
    gens: [
      () => { const n = rnd(1, 9) * Math.pow(10, rnd(6, 10)) + pick([0, rnd(1, 999)]) * 1000 + rnd(0, 999); const right = okunus(n);
        const d = new Set([right]); let guard = 0; while (d.size < 4 && guard++ < 50) { const m = n + pick([1000, -1000, 1000000, 10, 100000, 1000000000].filter(x => n + x > 0)); d.add(okunus(m)); }
        return { type: 'mc', q: `${fmt(n)} sayısının okunuşu hangisidir?`, choices: shuffle([...d]), answer: right, explain: `Sağdan sola bölüklere ayır: ${fmt(n)}. Her bölüğü okuyup adını ekleriz: “${right}”.` }; },
      () => { const n = rnd(1, 99) * Math.pow(10, rnd(6, 9)) + rnd(0, 1) * rnd(1, 999) * 1000 + rnd(0, 120);
        return { type: 'input', q: `Okunuşu “${okunus(n)}” olan sayıyı rakamlarla yazınız.`, answer: String(n), num: true, explain: `Doğru yazılış: ${fmt(n)}. Adı geçmeyen bölüklere 000 yazılır.` }; },
      () => { const n = rnd(10, 999) * 1e6 + rnd(100, 999) * 1e3 + rnd(100, 999); const s = String(n); const i = rnd(0, s.length - 1); const grp = Math.floor((s.length - 1 - i) / 3);
        const names = ['Birler', 'Binler', 'Milyonlar', 'Milyarlar']; const marked = s.split('').map((c, k) => k === i ? `[${c}]` : c).join('');
        return { type: 'mc', q: `${marked.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} sayısında köşeli parantez içindeki rakam hangi bölüktedir?`, choices: names.slice(0, 3), answer: names[grp] , explain: `Sağdan sola üçer basamak sayılır: birler, binler, milyonlar. Bu rakam ${names[grp].toLowerCase()} bölüğündedir.` }; },
      () => { const base = rnd(100, 999) * 1e6; const a = base + rnd(0, 999) * 1e3 + rnd(0, 999), b = base + rnd(0, 999) * 1e3 + rnd(0, 999); if (a === b) return null;
        return { type: 'mc', q: `Hangisi daha büyüktür?`, choices: [fmt(a), fmt(b)], answer: fmt(Math.max(a, b)), explain: `Basamak sayıları eşit, milyonlar bölüğü aynı. Binler bölüğünü karşılaştırırız: ${fmt(Math.max(a, b))} daha büyüktür.` }; },
      () => { const k = rnd(7, 12); return { type: 'mc', q: `${k} basamaklı bir sayının en solundaki bölüğü hangisidir?`, choices: ['Binler', 'Milyonlar', 'Milyarlar', 'Birler'], answer: k <= 9 ? 'Milyonlar' : 'Milyarlar', explain: `7–9 basamaklı sayılarda en sol bölük milyonlar, 10–12 basamaklı sayılarda milyarlardır.` }; }
    ] },

  /* ---------- 1.2 ---------- */
  { id: 't1l2', code: 'MAT.5.1.1', title: 'Basamak Değerlerini Çözümleme',
    goal: 'Basamak adı ile basamak değerini ayırt eder, sayıları çözümleriz.',
    scenes: [
    { t: 'Basamak adı – basamak değeri', s: 'Bir rakamın bulunduğu yerin bir adı vardır: buna basamak adı denir. Rakamın o yerde gösterdiği değere ise basamak değeri denir. Dört bin yedi yüz yirmi beş sayısında yedi rakamı yüzler basamağındadır. Basamak değeri ise yedi yüzdür.',
      d: g => { g.title('Basamak Adı ve Değeri', 'Rakam nerede duruyor, ne kadar değerli?');
        const pos = g.digits('4725', 800, 250, { bw: 150, size: 96, h: 150, color: (grp, i) => i === 1 && g.p > .3 ? 'a1' : null, a: g.e(0, .1) });
        ['Binler', 'Yüzler', 'Onlar', 'Birler'].forEach((n, i) => g.txt(n, pos[i].x, 440, { size: 30, color: i === 1 ? 'a1' : 'muted', a: g.e(.1, .2) }));
        g.arrow(pos[1].x, 470, 560, 600, { t: g.e(.35, .5), color: 'a1' }); g.chip('Basamak adı: Yüzler', 520, 650, { size: 36, fill: 'a1', sc: g.pop(.45, .55) });
        g.arrow(pos[1].x, 470, 1040, 600, { t: g.e(.6, .72), color: 'a4' }); g.chip('Basamak değeri: 700', 1080, 650, { size: 36, fill: 'a4', sc: g.pop(.68, .8) });
        g.txt('7 × 100 = 700', 1080, 750, { size: 40, a: g.e(.8, .9) });
      } },
    { t: 'Çözümleme', s: 'Bir sayıyı basamak değerlerinin toplamı şeklinde yazmaya çözümleme denir. Beş milyon üç yüz yedi bin iki yüz seksen dört sayısını çözümleyelim. Her rakamın basamak değerini yazar, hepsini toplarız. Sıfır olan basamağın değeri sıfırdır.',
      d: g => { g.title('Sayıyı Çözümleme', 'Basamak değerlerinin toplamı');
        const pos = g.digits('5307284', 800, 190, { bw: 120, h: 120, gap: 40, color: grp => BCOL[grp], a: g.e(0, .08) });
        const vals = ['5 000 000', '300 000', '0', '7 000', '200', '80', '4'];
        vals.forEach((v, i) => { const a = g.e(.12 + i * .08, .2 + i * .08), y = 400 + (i % 2) * 80;
          g.line(pos[i].x, 320, pos[i].x, y - 30, { t: a, color: BCOL[pos[i].grp], lw: 3, dash: [6, 6] });
          g.txt(v, pos[i].x, y, { size: 34, w: 900, a, color: v === '0' ? 'muted' : BCOL[pos[i].grp] }); });
        g.txt('5 307 284 = 5 000 000 + 300 000 + 7 000 + 200 + 80 + 4', 800, 660, { size: 40, a: g.e(.78, .88), maxW: 1450 });
        g.txt('= (5 × 1 000 000) + (3 × 100 000) + (7 × 1 000) + (2 × 100) + (8 × 10) + (4 × 1)', 800, 740, { size: 32, color: 'muted', a: g.e(.88, .96), maxW: 1450 });
      } },
    { t: 'Aynı rakam, farklı değer', s: 'Aynı rakam farklı basamaklarda farklı değer alır. Üç yüz otuz üç bin üç yüz otuz üç sayısındaki bütün rakamlar üçtür. Ama sola doğru her adımda basamak değeri on katına çıkar: üç, otuz, üç yüz, üç bin ve böyle devam eder.',
      d: g => { g.title('Sola Gittikçe 10 Kat', 'Aynı rakam, farklı basamak değeri');
        const pos = g.digits('333333', 800, 210, { bw: 150, h: 130, gap: 50, color: grp => BCOL[grp], a: g.e(0, .1) });
        const vals = ['300 000', '30 000', '3 000', '300', '30', '3'];
        for (let i = 5; i >= 0; i--) { const k = 5 - i, a = g.e(.15 + k * .1, .25 + k * .1); g.txt(vals[i], pos[i].x, 420, { size: 34, w: 900, a, color: BCOL[pos[i].grp] });
          if (i < 5) { g.arrow(pos[i + 1].x - 30, 500, pos[i].x + 30, 500, { t: a, color: 'muted', lw: 3, head: 12 }); g.txt('×10', (pos[i].x + pos[i + 1].x) / 2, 535, { size: 26, color: 'muted', a }); } }
        g.mascot(800, 720, .9, { a: g.e(.8, .9), say: 'Her adım 10 kat!' });
      } },
    { t: 'Karşılaştırma', s: 'İki sayıyı karşılaştırırken önce basamak sayılarına bakarız. Basamak sayısı fazla olan sayı daha büyüktür. Basamak sayıları eşitse en soldaki basamaktan başlayarak karşılaştırırız. İlk farklı rakamı büyük olan sayı daha büyüktür.',
      d: g => { g.title('Sayıları Karşılaştırma', 'Önce basamak sayısı, sonra soldan sağa');
        g.card(120, 210, 640, 330, { a: g.e(.05, .15) }); g.txt('Basamak sayısı farklı', 440, 260, { size: 32, color: 'muted', a: g.e(.05, .15) });
        g.txt('1 250 000', 440, 350, { size: 54, w: 900, a: g.e(.1, .2) }); g.txt('987 654', 440, 470, { size: 54, w: 900, a: g.e(.1, .2) });
        g.chip('>', 680, 410, { size: 50, fill: 'a4', sc: g.pop(.25, .35) }); g.txt('7 basamak > 6 basamak', 440, 590, { size: 30, a: g.e(.3, .4) });
        g.card(840, 210, 640, 330, { a: g.e(.45, .55) }); g.txt('Basamak sayısı eşit', 1160, 260, { size: 32, color: 'muted', a: g.e(.45, .55) });
        g.txt('4 518 309', 1160, 350, { size: 54, w: 900, a: g.e(.5, .6) }); g.txt('4 581 002', 1160, 470, { size: 54, w: 900, a: g.e(.5, .6) });
        const hx = 1160 - g.measure('4 518 309', 54, 900) / 2 + g.measure('4 5', 54, 900);
        g.rr(hx - 4, 305, g.measure('1', 54, 900) + 8, 210, 10, { fill: null, stroke: 'a3', lw: 5, a: g.e(.65, .75) });
        g.chip('<', 1400, 410, { size: 50, fill: 'a4', sc: g.pop(.75, .85) }); g.txt('İlk farklı rakam: 1 < 8', 1160, 590, { size: 30, a: g.e(.8, .9) });
      } },
    { t: 'Özet', s: 'Unutma: basamak değeri, rakam ile basamağın değerinin çarpımıdır. Sayıyı çözümlerken basamak değerlerini toplarız. Sola doğru her basamak on kat daha değerlidir.',
      d: g => { g.title('Özet', 'Basamak değeri = rakam × basamağın değeri');
        g.card(200, 230, 1200, 360, { a: g.e(0, .1) });
        g.txt('8 042 615', 800, 320, { size: 70, w: 900, a: g.e(.05, .15) });
        g.txt('= 8 000 000 + 40 000 + 2 000 + 600 + 10 + 5', 800, 430, { size: 42, a: g.e(.25, .4) });
        g.txt('4 rakamının basamak değeri: 4 × 10 000 = 40 000', 800, 520, { size: 36, color: 'a1', a: g.e(.5, .6) });
        g.mascot(800, 730, .9, { a: g.e(.7, .8), say: 'Hadi uygulayalım!' });
      } }
    ],
    gens: [
      () => { const n = rnd(1000000, 99999999); const s = String(n); const i = rnd(0, s.length - 2); if (s[i] === '0') return null; const v = Number(s[i]) * Math.pow(10, s.length - 1 - i);
        return { type: 'input', q: `${fmt(n)} sayısında soldan ${i + 1}. rakam olan ${s[i]} rakamının basamak değeri kaçtır?`, answer: String(v), num: true, explain: `${s[i]} × ${fmt(Math.pow(10, s.length - 1 - i))} = ${fmt(v)}` }; },
      () => { const a = rnd(1, 9), b = rnd(1, 9), c = rnd(1, 9), e1 = rnd(6, 8), e2 = rnd(3, 5), n = a * 10 ** e1 + b * 10 ** e2 + c * 10;
        return { type: 'input', q: `${fmt(a * 10 ** e1)} + ${fmt(b * 10 ** e2)} + ${c * 10} şeklinde çözümlenen sayı kaçtır?`, answer: String(n), num: true, explain: `Basamak değerlerini toplarız: ${fmt(n)}` }; },
      () => { const n = rnd(100000, 9999999), s = String(n), i = rnd(0, s.length - 1); const names = ['Birler', 'Onlar', 'Yüzler', 'Binler', 'On binler', 'Yüz binler', 'Milyonlar']; const right = names[s.length - 1 - i];
        const ch = shuffle(names.slice(0, s.length)).filter(x => x !== right).slice(0, 3).concat(right);
        return { type: 'mc', q: `${fmt(n)} sayısında soldan ${i + 1}. rakam (${s[i]}) hangi basamaktadır?`, choices: shuffle(ch), answer: right, explain: `Sağdan sola: birler, onlar, yüzler, binler, on binler, yüz binler, milyonlar. Cevap: ${right}.` }; },
      () => { const arr = [rnd(100000, 999999), rnd(1000000, 9999999), rnd(100000, 999999), rnd(10000, 99999)]; if (new Set(arr).size < 4) return null; const sorted = arr.slice().sort((a, b) => a - b);
        return { type: 'order', q: 'Sayıları küçükten büyüğe doğru sırala (sırayla dokun).', items: arr.map(fmt), answer: sorted.map(fmt), explain: `Doğru sıra: ${sorted.map(fmt).join(' < ')}` }; },
      () => { const d = rnd(1, 9); const k = rnd(2, 6); return { type: 'mc', q: `Bir rakam bir basamak sola kaydırılırsa basamak değeri nasıl değişir? (Örn: ${d} → ${d}0)`, choices: ['10 katına çıkar', '10 azalır', 'Değişmez', '2 katına çıkar'], answer: '10 katına çıkar', explain: 'Sola doğru her basamak bir öncekinin 10 katıdır.' }; }
    ] },

  /* ---------- 1.3 ---------- */
  { id: 't1l3', code: 'MAT.5.1.2', title: 'Doğal Sayılarla Dört İşlem Problemleri',
    goal: 'Gerçek yaşam problemlerini anlama, tahmin, strateji ve kontrol adımlarıyla çözeriz.',
    scenes: [
    { t: 'Problem çözme adımları', s: 'Bir problemi çözerken beş adımı izleriz. Önce problemi anlarız: verilenler ve istenenler neler? Sonra bir plan yaparız ve hangi işlemi kullanacağımıza karar veririz. Sonucu tahmin ederiz, işlemi yaparız ve en sonunda sonucu kontrol ederiz.',
      d: g => { g.title('Problem Çözme Adımları', 'Anla – Planla – Tahmin et – Çöz – Kontrol et');
        const st = [['🔍', 'Anla'], ['🗺️', 'Planla'], ['💭', 'Tahmin et'], ['✏️', 'Çöz'], ['✅', 'Kontrol et']];
        st.forEach(([ic, n], i) => { const s = g.pop(.08 + i * .15, .2 + i * .15), x = 220 + i * 290;
          g.circ(x, 400, 100 * s, { fill: ['a1', 'a2', 'a4', 'a3', 'a1'][i] }); g.txt(ic, x, 395, { size: 70 * s }); g.txt(n, x, 550, { size: 36, a: s });
          if (i < 4) g.arrow(x + 110, 400, x + 180, 400, { t: g.e(.18 + i * .15, .25 + i * .15), color: 'muted' }); });
        g.txt('Verilenler nelerdir? İstenen nedir?', 800, 690, { size: 34, color: 'muted', a: g.e(.2, .3) });
      } },
    { t: 'Toplama ve tahmin', s: 'Küresel ısınma yüzünden buzullar eriyor. Son on yılda yaklaşık kırk beş bin dört yüz seksen beş futbol sahası, bu yıl ise elli bir bin üç yüz yetmiş üç futbol sahası büyüklüğünde buzul eridi. Toplam ne kadar eridiğini bulalım. Önce yuvarlayarak tahmin edelim: kırk beş bin artı elli bir bin, yaklaşık doksan altı bin. Şimdi işlemi yapalım: sonuç doksan altı bin sekiz yüz elli sekiz. Tahminimize çok yakın!',
      d: g => { g.title('Toplama Problemi', 'Önce tahmin, sonra işlem');
        g.card(110, 200, 620, 520, { a: g.e(0, .08) });
        g.txt('🧊 Son 10 yıl: 45 485', 420, 290, { size: 38, a: g.e(.05, .12) }); g.txt('🧊 Bu yıl: 51 373', 420, 360, { size: 38, a: g.e(.08, .15) });
        g.txt('Tahmin:', 420, 470, { size: 34, color: 'muted', a: g.e(.35, .42) }); g.txt('45 000 + 51 000 ≈ 96 000', 420, 530, { size: 40, color: 'a2', a: g.e(.4, .5) });
        const x = 1180, a = g.e(.55, .62);
        g.txt('  45 485', x, 300, { size: 64, w: 900, a, align: 'right' }); g.txt('+ 51 373', x, 380, { size: 64, w: 900, a, align: 'right' });
        g.line(x - 330, 425, x + 10, 425, { lw: 5, t: g.e(.6, .66) });
        const res = '96 858', show = Math.floor(res.length * g.e(.66, .82, 'lin'));
        g.txt(res.slice(res.length - show), x, 480, { size: 64, w: 900, color: 'a1', align: 'right' });
        g.txt('1', x - 175, 250, { size: 30, color: 'a3', a: g.e(.7, .75) });
        g.chip('Tahmine çok yakın ✓', 1000, 620, { size: 34, fill: 'a4', sc: g.pop(.86, .95) });
      } },
    { t: 'Çarpma', s: 'Okulumuzdaki yirmi dört sınıfın her biri kütüphaneye yüz otuz beş kitap bağışladı. Toplam kitap sayısını bulmak için çarpma yaparız. Yüz otuz beşi yirmiyle çarparsak iki bin yedi yüz, dörtle çarparsak beş yüz kırk eder. Bunları toplarsak üç bin iki yüz kırk kitap bulunur.',
      d: g => { g.title('Çarpma Problemi', '135 × 24 = ?');
        for (let i = 0; i < 24; i++) { const a = g.e(.02 + i * .008, .06 + i * .008); g.rr(120 + (i % 8) * 70, 220 + Math.floor(i / 8) * 90, 54, 70, 8, { fill: ['a1', 'a2', 'a4', 'a3'][i % 4], a }); g.txt('📚', 147 + (i % 8) * 70, 255 + Math.floor(i / 8) * 90, { size: 30, a }); }
        g.txt('24 sınıf × 135 kitap', 400, 540, { size: 34, a: g.e(.2, .3) });
        const x0 = 830, y0 = 230, W = 640, H1 = 260, H2 = 60, a = g.e(.35, .45);
        g.rr(x0, y0, W, H1, 0, { fill: 'a1', a: a * .25, stroke: 'a1' }); g.rr(x0, y0 + H1, W, H2, 0, { fill: 'a2', a: a * .3, stroke: 'a2' });
        g.txt('135', x0 + W / 2, y0 - 30, { size: 34, a }); g.txt('20', x0 - 40, y0 + H1 / 2, { size: 34, a }); g.txt('4', x0 - 40, y0 + H1 + H2 / 2, { size: 34, a });
        g.txt('135 × 20 = 2 700', x0 + W / 2, y0 + H1 / 2, { size: 40, w: 900, a: g.e(.45, .55) }); g.txt('135 × 4 = 540', x0 + W / 2, y0 + H1 + H2 / 2, { size: 32, w: 900, a: g.e(.55, .65) });
        g.txt('2 700 + 540 = 3 240', x0 + W / 2, 650, { size: 48, w: 900, color: 'a1', a: g.e(.72, .82) });
        g.chip('3 240 kitap', 1150, 740, { size: 40, fill: 'a4', sc: g.pop(.84, .94) });
      } },
    { t: 'Bölme ve kalan', s: 'Bin iki yüz elli fidan, her sırada otuz altı fidan olacak şekilde dikilecek. Bin iki yüz elliyi otuz altıya bölersek bölüm otuz dört, kalan yirmi altı olur. Bu ne demek? Otuz dört sıra tam dolar ve yirmi altı fidan artar. Bütün fidanları dikmek istiyorsak otuz beşinci bir sıra daha gerekir. Kalanı her zaman probleme göre yorumlarız.',
      d: g => { g.title('Bölme ve Kalanı Yorumlama', '1 250 ÷ 36');
        const a = g.e(.05, .15), x = 220, y = 250;
        g.txt('1 250', x + 70, y, { size: 60, w: 900, a }); g.line(x + 190, y - 40, x + 190, y + 110, { lw: 5, a }); g.txt('36', x + 260, y, { size: 60, w: 900, a }); g.line(x + 190, y + 35, x + 360, y + 35, { lw: 5, a });
        g.txt('34', x + 260, y + 80, { size: 60, w: 900, color: 'a1', a: g.e(.3, .4) });
        g.txt('− 1 224', x + 50, y + 90, { size: 50, a: g.e(.35, .45) }); g.line(x - 40, y + 130, x + 160, y + 130, { lw: 4, a: g.e(.4, .45) });
        g.txt('26', x + 110, y + 180, { size: 60, w: 900, color: 'a3', a: g.e(.45, .52) });
        g.txt('bölüm', x + 400, y + 80, { size: 28, color: 'a1', a: g.e(.35, .45), align: 'left' }); g.txt('kalan', x + 160, y + 180, { size: 28, color: 'a3', a: g.e(.5, .55), align: 'left' });
        for (let r = 0; r < 7; r++) for (let c = 0; c < 12; c++) { const idx = r * 12 + c, a2 = g.e(.5 + idx * .003, .55 + idx * .003); g.circ(900 + c * 48, 250 + r * 50, 14, { fill: r < 6 ? 'a4' : (c < 5 ? 'a3' : 'line'), a: a2 }); }
        g.txt('… 34 tam sıra', 1160, 600, { size: 32, color: 'a4', a: g.e(.6, .7) }); g.txt('26 fidan artar → 35. sıra gerekir!', 1160, 660, { size: 34, color: 'a3', a: g.e(.75, .85) });
        g.chip('Kontrol: 36 × 34 + 26 = 1 250', 520, 760, { size: 32, fill: 'ink', color: 'card', sc: g.pop(.88, .96) });
      } },
    { t: 'Zaman problemleri', s: 'Zaman problemlerinde de dört işlem kullanırız. Bir film saat on dört otuz beşte başlayıp on yedi onda bitiyor. Film ne kadar sürdü? On dört otuz beşten on altı otuz beşe kadar iki saat geçer. On altı otuz beşten on yedi ona kadar da otuz beş dakika geçer. Film toplam iki saat otuz beş dakika sürer. Ayrıca bir saatin altmış dakika olduğunu unutma: yüz elli dakika, iki saat otuz dakikadır.',
      d: g => { g.title('Zaman Problemleri', 'İki saat arasındaki süre');
        const clock = (cx, cy, h, m, a) => { g.circ(cx, cy, 120, { fill: 'card', stroke: 'ink', lw: 5, a }); for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; g.line(cx + 100 * Math.cos(an), cy + 100 * Math.sin(an), cx + 112 * Math.cos(an), cy + 112 * Math.sin(an), { lw: 4, a }); }
          const ma = (m / 60) * 2 * Math.PI - Math.PI / 2, ha = ((h % 12) + m / 60) / 12 * 2 * Math.PI - Math.PI / 2; g.line(cx, cy, cx + 60 * Math.cos(ha), cy + 60 * Math.sin(ha), { lw: 9, a }); g.line(cx, cy, cx + 92 * Math.cos(ma), cy + 92 * Math.sin(ma), { lw: 5, color: 'a3', a }); g.circ(cx, cy, 8, { fill: 'ink', a }); };
        clock(290, 380, 14, 35, g.e(.03, .12)); g.txt('Başlangıç 14.35', 290, 540, { size: 32, a: g.e(.03, .12) });
        clock(1310, 380, 17, 10, g.e(.08, .16)); g.txt('Bitiş 17.10', 1310, 540, { size: 32, a: g.e(.08, .16) });
        g.arrow(440, 330, 760, 330, { t: g.e(.25, .38), color: 'a1' }); g.chip('+2 saat → 16.35', 600, 280, { size: 28, fill: 'a1', sc: g.pop(.3, .4) });
        g.arrow(840, 330, 1160, 330, { t: g.e(.42, .55), color: 'a2' }); g.chip('+35 dk → 17.10', 1000, 280, { size: 28, fill: 'a2', sc: g.pop(.48, .58) });
        g.chip('Süre: 2 saat 35 dakika', 800, 450, { size: 40, fill: 'a4', sc: g.pop(.6, .7) });
        g.txt('150 dk ÷ 60 = 2 kalan 30  →  2 saat 30 dakika', 800, 680, { size: 38, a: g.e(.82, .92) });
      } },
    { t: 'Birim fiyat', s: 'Bilinçli bir tüketici ürünleri birim fiyatına göre karşılaştırır. Üç kilogramlık deterjan iki yüz yetmiş lira, beş kilogramlık deterjan dört yüz yirmi beş lira. Bir kilogramın fiyatını bulmak için bölme yaparız. İlkinde kilogramı doksan lira, ikincisinde seksen beş lira. Demek ki beş kilogramlık paket daha avantajlıdır.',
      d: g => { g.title('Birim Fiyat Karşılaştırma', '1 kg kaç lira?');
        const box = (x, kg, tl, unit, a, best) => { g.card(x, 220, 520, 440, { a, stroke: best && g.p > .85 ? 'a4' : 'line', lw: best && g.p > .85 ? 6 : 3 }); g.rr(x + 160, 260, 200, 200, 20, { fill: kg === 3 ? 'a1' : 'a2', a });
          g.txt(kg + ' kg', x + 260, 360, { size: 54, color: '#ffffff', a }); g.txt(tl + ' TL', x + 260, 510, { size: 46, w: 900, a }); };
        box(200, 3, 270, 90, g.e(.05, .15), false); box(880, 5, 425, 85, g.e(.1, .2), true);
        g.txt('270 ÷ 3 = 90 TL/kg', 460, 600, { size: 36, color: 'a1', a: g.e(.45, .55) }); g.txt('425 ÷ 5 = 85 TL/kg', 1140, 600, { size: 36, color: 'a2', a: g.e(.6, .7) });
        g.chip('5 kg paket daha avantajlı ✓', 800, 760, { size: 40, fill: 'a4', sc: g.pop(.82, .92) });
      } }
    ],
    gens: [
      () => { const a = rnd(12000, 59999), b = rnd(10000, 39999); const ctx = pick([['Bir kitap kampanyasında birinci hafta', 'ikinci hafta', 'kitap toplandı'], ['Bir şehrin bir ilçesinde', 'diğer ilçesinde', 'kişi yaşıyor'], ['Bir fabrika ocak ayında', 'şubat ayında', 'ürün üretti']]);
        return { type: 'input', q: `${ctx[0]} ${fmt(a)}, ${ctx[1]} ${fmt(b)} ${ctx[2]}. Toplam kaçtır?`, answer: String(a + b), num: true, explain: `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}` }; },
      () => { const a = rnd(40000, 99999), b = rnd(10000, a - 1000);
        return { type: 'input', q: `Bir uçak ${fmt(a)} km'lik yolculuğun ${fmt(b)} km'sini tamamladı. Kaç km yolu kaldı?`, answer: String(a - b), num: true, explain: `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)} km` }; },
      () => { const a = rnd(105, 450), b = rnd(12, 48);
        return { type: 'input', q: `Bir ağaç dikme kampanyasında ${b} okulun her biri ${a} fidan dikti. Toplam kaç fidan dikildi?`, answer: String(a * b), num: true, explain: `${a} × ${b} = ${fmt(a * b)}` }; },
      () => { const per = rnd(25, 48), n = rnd(150, 980); const q = Math.floor(n / per), r = n % per; if (!r) return null;
        return { type: 'mc', q: `${n} öğrenci, ${per} kişilik otobüslerle geziye gidecek. Tüm öğrenciler için en az kaç otobüs gerekir?`, choices: shuffle([String(q), String(q + 1), String(q - 1), String(q + 2)]), answer: String(q + 1), explain: `${n} ÷ ${per} = ${q} kalan ${r}. Kalan ${r} öğrenci için bir otobüs daha gerekir: ${q + 1}.` }; },
      () => { const h1 = rnd(8, 14), m1 = rnd(0, 11) * 5, dur = rnd(70, 220); const t2 = h1 * 60 + m1 + dur; const h2 = Math.floor(t2 / 60), m2 = t2 % 60; const pad = m => String(m).padStart(2, '0');
        return { type: 'input', q: `Bir etkinlik ${h1}.${pad(m1)}'te başlayıp ${h2}.${pad(m2)}'te bitti. Etkinlik kaç dakika sürdü?`, answer: String(dur), num: true, explain: `${h1}.${pad(m1)} → ${h2}.${pad(m2)} arası ${Math.floor(dur / 60)} saat ${dur % 60} dakika = ${dur} dakikadır.` }; },
      () => { const u1 = rnd(20, 60), u2 = u1 + pick([-5, -3, 3, 5, -2, 2]); const k1 = rnd(2, 4), k2 = k1 + rnd(1, 3); const p1 = u1 * k1, p2 = u2 * k2; const best = u1 < u2 ? `${k1} kg – ${p1} TL` : `${k2} kg – ${p2} TL`;
        return { type: 'mc', q: `Hangi paket daha avantajlıdır? (Birim fiyatı düşük olan)`, choices: [`${k1} kg – ${p1} TL`, `${k2} kg – ${p2} TL`], answer: best, explain: `1 kg fiyatları: ${p1} ÷ ${k1} = ${u1} TL, ${p2} ÷ ${k2} = ${u2} TL. Birim fiyatı düşük olan daha avantajlıdır.` }; }
    ] },

  /* ---------- 1.4 ---------- */
  { id: 't1l4', code: 'MAT.5.1.3', title: 'Kesirlerin Farklı Gösterimleri',
    goal: 'Birim, bileşik ve tam sayılı kesirleri; ondalık ve yüzde gösterimleri ilişkilendiririz.',
    scenes: [
    { t: 'Birim kesir', s: 'Bir bütünü eşit parçalara böldüğümüzde parçalardan her biri birim kesirdir. Bir pizzayı dört eş parçaya bölelim. Bir dilim, pizzanın dörtte biridir. Kesrin üstündeki sayıya pay, altındakine payda denir. Payda, bütünün kaç eş parçaya bölündüğünü gösterir.',
      d: g => { g.title('Birim Kesir', 'Bütün eş parçalara bölünür');
        const s = g.pop(.02, .15); g.circ(450, 470, 230 * s, { fill: 'a2' }); g.circ(450, 470, 205 * s, { fill: '#f7d070' });
        for (let i = 0; i < 4; i++) { const an = i * Math.PI / 2 - Math.PI / 2; g.line(450, 470, 450 + 230 * Math.cos(an), 470 + 230 * Math.sin(an), { lw: 6, color: 'card', t: g.e(.15 + i * .04, .2 + i * .04) }); }
        const off = 70 * g.e(.35, .5); g.x.save(); g.x.translate(off, -off); g.x.beginPath(); g.x.moveTo(450, 470); g.x.arc(450, 470, 230, -Math.PI / 2, 0); g.x.closePath(); g.x.fillStyle = g.c.a3; g.x.globalAlpha = g.e(.35, .45); g.x.fill(); g.x.restore();
        g.frac(1000, 420, 1, 4, { size: 110, a: g.e(.45, .55) });
        g.txt('← pay', 1110, 350, { size: 34, align: 'left', color: 'a1', a: g.e(.6, .68) }); g.txt('← payda', 1110, 495, { size: 34, align: 'left', color: 'a4', a: g.e(.7, .78) });
        g.txt('Payda: bütün kaç eş parçaya bölündü?', 1050, 680, { size: 32, a: g.e(.8, .9) });
      } },
    { t: 'Basit ve bileşik kesir', s: 'Payı paydasından küçük olan kesirlere basit kesir denir. Örneğin dörtte üç, bir bütünden azdır. Payı paydasına eşit ya da paydasından büyük olan kesirlere bileşik kesir denir. Dörtte beş, bir bütün ve bir parça daha demektir.',
      d: g => { g.title('Basit ve Bileşik Kesir', 'Bütünden az mı, fazla mı?');
        g.pieF(330, 430, 150, 4, 3, { t: g.e(.1, .3), color: 'a1' }); g.frac(330, 700, 3, 4, { size: 60, a: g.e(.25, .35) }); g.chip('Basit kesir', 330, 230, { size: 32, fill: 'a1', sc: g.pop(.2, .3) });
        g.pieF(880, 430, 150, 4, 4, { t: g.e(.5, .65), color: 'a3' }); g.pieF(1250, 430, 150, 4, 1, { t: g.e(.62, .7), color: 'a3' }); g.txt('+', 1065, 430, { size: 70, a: g.e(.6, .65) });
        g.frac(1065, 700, 5, 4, { size: 60, a: g.e(.7, .8) }); g.chip('Bileşik kesir', 1065, 230, { size: 32, fill: 'a3', sc: g.pop(.6, .7) });
      } },
    { t: 'Tam sayılı kesir', s: 'Bileşik kesirleri tam sayılı kesir olarak da yazabiliriz. Dörtte beşte dört parça bir bütün eder, bir parça da artar. Yani dörtte beş, bir tam dörtte birdir. Bunun için payı paydaya böleriz: bölüm tam kısmı, kalan da yeni payı verir.',
      d: g => { g.title('Tam Sayılı Kesir', 'Bileşik kesri bütün + parça olarak yaz');
        g.frac(250, 430, 5, 4, { size: 90, a: g.e(.02, .1) }); g.txt('=', 410, 430, { size: 80, a: g.e(.3, .35) });
        g.txt('1', 520, 430, { size: 120, w: 900, color: 'a1', a: g.e(.35, .45) }); g.frac(620, 430, 1, 4, { size: 70, color: 'a3', a: g.e(.4, .5) });
        g.pieF(950, 430, 130, 4, 4, { color: 'a1', t: g.e(.1, .25) }); g.pieF(1290, 430, 130, 4, 1, { color: 'a3', t: g.e(.2, .3) });
        g.txt('1 bütün', 950, 600, { size: 32, color: 'a1', a: g.e(.35, .45) }); g.txt('1/4', 1290, 600, { size: 32, color: 'a3', a: g.e(.35, .45) });
        g.txt('5 ÷ 4 = 1 kalan 1   →   bölüm: tam kısım, kalan: pay', 800, 760, { size: 36, a: g.e(.7, .82) });
      } },
    { t: 'Ondalık gösterim', s: 'Paydası on ya da yüz olan kesirleri ondalık gösterimle yazabiliriz. Onda üç, sıfır virgül üç diye yazılır. Yüzlük karta bakalım: yüz kareden yirmi beşi boyalı. Bu yüzde yirmi beş parça demektir ve sıfır virgül yirmi beş diye yazılır.',
      d: g => { g.title('Ondalık Gösterim', 'Paydası 10 veya 100 olan kesirler');
        g.fracBar(120, 240, 600, 90, 10, 3, { t: g.e(.05, .2), color: 'a1' });
        g.frac(300, 470, 3, 10, { size: 60, a: g.e(.2, .3) }); g.txt('= 0,3', 470, 470, { size: 60, w: 900, color: 'a1', a: g.e(.25, .35) });
        g.unitGrid(900, 220, 10, 10, 46, { k: 25, t: g.e(.4, .6), color: 'a3' });
        g.frac(1000, 760, 25, 100, { size: 46, a: g.e(.62, .72) }); g.txt('= 0,25', 1200, 760, { size: 56, w: 900, color: 'a3', a: g.e(.7, .8) });
        g.txt('onda üç', 300, 590, { size: 30, color: 'muted', a: g.e(.3, .4) });
      } },
    { t: 'Yüzde', s: 'Paydası yüz olan kesirleri yüzde sembolüyle de gösterebiliriz. Yüzde yirmi beş, yüz parçanın yirmi beşi demektir. Yarım da yüzde ellidir, çünkü ikide bir, yüzde elliye denktir. Sayı doğrusunda sıfır ile bir arasına bu değerleri yerleştirebiliriz.',
      d: g => { g.title('Yüzde Gösterimi', '% = yüzde, yani “100 parçada”');
        g.txt('25/100 = %25', 450, 260, { size: 54, w: 900, a: g.e(.05, .15) }); g.txt('1/2 = 50/100 = %50', 1100, 260, { size: 54, w: 900, color: 'a1', a: g.e(.25, .35) });
        const xOf = g.numLine(250, 520, 1100, 0, 1, { step: .25, lab: v => v === 0 ? '0' : v === 1 ? '1' : '', t: g.e(.4, .55) });
        [[.25, '1/4', '0,25', '%25', 'a2'], [.5, '1/2', '0,5', '%50', 'a1'], [.75, '3/4', '0,75', '%75', 'a4']].forEach(([v, f, d, pc, col], i) => {
          const a = g.e(.55 + i * .12, .65 + i * .12); g.circ(xOf(v), 520, 14, { fill: col, a });
          g.txt(f, xOf(v), 440, { size: 36, color: col, a }); g.txt(d, xOf(v), 610, { size: 32, a }); g.txt(pc, xOf(v), 660, { size: 32, a }); });
      } },
    { t: 'Aynı miktar, dört gösterim', s: 'Aynı miktarı dört farklı şekilde gösterebiliriz. Dörtte bir, yüzde yirmi beş parça, sıfır virgül yirmi beş ve yüzde yirmi beş. Hepsi aynı büyüklüktür! Durumuna göre en kullanışlı gösterimi seçeriz: indirimde yüzde, para hesabında ondalık gösterim.',
      d: g => { g.title('Aynı Miktar, Farklı Gösterimler', 'Hepsi birbirine eşit');
        g.pieF(800, 410, 140, 4, 1, { color: 'a1', t: g.e(.02, .12) });
        [['1/4', 'kesir', 300, 340], ['25/100', 'yüzde birlik', 1300, 340], ['0,25', 'ondalık', 300, 620], ['%25', 'yüzde', 1300, 620]].forEach(([v, n, x, y], i) => {
          const s = g.pop(.15 + i * .15, .28 + i * .15); g.card(x - 180, y - 80, 360, 160, { a: s }); g.txt(v, x, y - 10, { size: 60, w: 900, a: s, color: ['a1', 'a2', 'a4', 'a3'][i] }); g.txt(n, x, y + 50, { size: 26, color: 'muted', a: s });
          g.line(x + (x < 800 ? 190 : -190), y, 800 + (x < 800 ? -150 : 150), 410 + (y < 450 ? -40 : 40), { t: s, color: 'line', dash: [8, 8] }); });
        g.txt('🏷️ İndirim: %25   💰 Para: 0,25 TL', 800, 800, { size: 34, a: g.e(.8, .9) });
      } }
    ],
    gens: [
      () => { const n = pick([3, 4, 5, 6, 8]), k = rnd(1, n - 1);
        return { type: 'mc', q: 'Şekildeki boyalı kısım bütünün kaçta kaçıdır?', vis: g => g.pieF(400, 200, 160, n, k, { color: 'a1' }), choices: shuffle([`${k}/${n}`, `${n - k}/${n}`, `${k}/${n + 1}`, `${n}/${k}`]).filter((v, i, a) => a.indexOf(v) === i), answer: `${k}/${n}`, explain: `Bütün ${n} eş parçaya bölünmüş, ${k} tanesi boyalı: ${k}/${n}.` }; },
      () => { const d = pick([3, 4, 5, 6, 7, 8]), t = rnd(1, 3), k = rnd(1, d - 1), n = t * d + k;
        return { type: 'mc', q: `${n}/${d} bileşik kesrinin tam sayılı kesir gösterimi hangisidir?`, choices: shuffle([`${t} tam ${k}/${d}`, `${t + 1} tam ${k}/${d}`, `${t} tam ${d - k}/${d}`, `${k} tam ${t}/${d}`]).filter((v, i, a) => a.indexOf(v) === i), answer: `${t} tam ${k}/${d}`, explain: `${n} ÷ ${d} = ${t} kalan ${k}. Bölüm tam kısım, kalan pay olur: ${t} tam ${k}/${d}.` }; },
      () => { const k = rnd(1, 99); const ans = (k / 100).toFixed(2).replace('.', ',');
        return { type: 'mc', q: `${k}/100 kesrinin ondalık gösterimi hangisidir?`, choices: shuffle([ans, (k / 10).toFixed(1).replace('.', ','), '0,' + String(k).padStart(3, '0'), String(k) + ',0']).filter((v, i, a) => a.indexOf(v) === i), answer: ans, explain: `Paydası 100 olan kesirde virgülden sonra iki basamak olur: ${ans}.` }; },
      () => { const k = rnd(5, 95);
        return { type: 'input', q: 'Yüzlük karttaki boyalı kısmı yüzde (%) olarak yazınız. (Sadece sayıyı yazın)', vis: g => g.unitGrid(275, 25, 10, 10, 35, { k, color: 'a3' }), answer: String(k), num: true, explain: `100 kareden ${k} tanesi boyalı: %${k}.` }; },
      () => { const pairs = [['1/2', '%50'], ['1/4', '%25'], ['3/4', '%75'], ['1/5', '%20'], ['1/10', '%10'], ['2/5', '%40']]; const [f, pc] = pick(pairs);
        return { type: 'mc', q: `${f} kesri yüzde kaçtır?`, choices: shuffle(pairs.map(p => p[1])).slice(0, 3).concat(pc).filter((v, i, a) => a.indexOf(v) === i), answer: pc, explain: `Paydayı 100 yapacak şekilde genişlet: ${f} = ${pc.slice(1)}/100 = ${pc}.` }; },
      () => { const v = pick([[0.5, '0,5', '%50'], [0.3, '0,3', '%30'], [0.75, '0,75', '%75'], [0.2, '0,2', '%20'], [0.09, '0,09', '%9']]);
        return { type: 'mc', q: `${v[1]} ondalık gösteriminin yüzde gösterimi hangisidir?`, choices: shuffle([v[2], `%${v[1].replace('0,', '')}0`, `%${Math.round(v[0] * 10)}`, `%${Math.round(v[0] * 1000)}`]).filter((x, i, a) => a.indexOf(x) === i), answer: v[2], explain: `${v[1]} = ${Math.round(v[0] * 100)}/100 = ${v[2]}` }; }
    ] },

  /* ---------- 1.5 ---------- */
  { id: 't1l5', code: 'MAT.5.1.4', title: 'Kesirleri Karşılaştırma',
    goal: 'Farklı gösterimlerle verilen kesirleri karşılaştırır, denk kesirleri buluruz.',
    scenes: [
    { t: 'Paydaları eşit', s: 'Paydaları eşit olan kesirlerde parçalar aynı büyüklüktedir. Bu yüzden payı büyük olan kesir daha büyüktür. Yedide beş, yedide ikiden büyüktür, çünkü daha çok parça alınmıştır.',
      d: g => { g.title('Paydaları Eşit Kesirler', 'Payı büyük olan büyüktür');
        g.fracBar(200, 270, 840, 100, 7, 2, { t: g.e(.05, .25), color: 'a2' }); g.frac(1180, 320, 2, 7, { size: 54, a: g.e(.2, .3) });
        g.fracBar(200, 470, 840, 100, 7, 5, { t: g.e(.25, .45), color: 'a1' }); g.frac(1180, 520, 5, 7, { size: 54, a: g.e(.4, .5) });
        g.chip('5/7 > 2/7', 800, 720, { size: 50, fill: 'a4', sc: g.pop(.6, .72) });
      } },
    { t: 'Payları eşit', s: 'Payları eşitse durum değişir. Bütün ne kadar çok parçaya bölünürse, her parça o kadar küçük olur. Üçte bir, beşte birden büyüktür. Yani payları eşit kesirlerde paydası küçük olan daha büyüktür.',
      d: g => { g.title('Payları Eşit Kesirler', 'Paydası küçük olan büyüktür');
        g.fracBar(200, 270, 840, 100, 3, 1, { t: g.e(.05, .25), color: 'a1' }); g.frac(1180, 320, 1, 3, { size: 54, a: g.e(.2, .3) });
        g.fracBar(200, 470, 840, 100, 5, 1, { t: g.e(.25, .45), color: 'a2' }); g.frac(1180, 520, 1, 5, { size: 54, a: g.e(.4, .5) });
        g.line(480, 250, 480, 600, { dash: [10, 8], color: 'a3', t: g.e(.5, .6) });
        g.chip('1/3 > 1/5', 800, 720, { size: 50, fill: 'a4', sc: g.pop(.65, .75) });
      } },
    { t: 'Denk kesirler', s: 'Aynı büyüklüğü gösteren kesirlere denk kesirler denir. İkide bir, dörtte iki ve sekizde dört aynı uzunluktadır. Bir kesrin payını ve paydasını sıfır hariç aynı sayıyla çarparak ya da bölerek denk kesirler elde ederiz.',
      d: g => { g.title('Denk Kesirler', 'Aynı büyüklük, farklı yazılış');
        [[2, 1, 'a1'], [4, 2, 'a2'], [8, 4, 'a4']].forEach(([n, k, c], i) => { g.fracBar(200, 230 + i * 140, 800, 90, n, k, { t: g.e(.05 + i * .12, .2 + i * .12), color: c }); g.frac(1120, 275 + i * 140, k, n, { size: 46, a: g.e(.15 + i * .12, .25 + i * .12) }); });
        g.line(600, 210, 600, 620, { dash: [10, 8], color: 'a3', t: g.e(.45, .55) });
        g.txt('1/2  =  (1×2)/(2×2) = 2/4  =  (1×4)/(2×4) = 4/8', 800, 720, { size: 40, a: g.e(.62, .75) });
        g.txt('Pay ve paydayı aynı sayıyla çarp veya böl (0 hariç)', 800, 800, { size: 32, color: 'muted', a: g.e(.78, .88) });
      } },
    { t: 'Farklı paydalar', s: 'Paydaları ve payları farklı kesirleri karşılaştırmak için paydaları eşitleriz. Üçte iki ile dörtte üçü karşılaştıralım. İkisini de paydası on iki olan kesirlere çevirelim: on ikide sekiz ve on ikide dokuz. Demek ki dörtte üç daha büyüktür.',
      d: g => { g.title('Paydaları Eşitle, Karşılaştır', '2/3 mü, 3/4 mü?');
        g.frac(250, 330, 2, 3, { size: 70, a: g.e(.02, .1) }); g.frac(250, 580, 3, 4, { size: 70, a: g.e(.02, .1) });
        g.txt('×4', 380, 330, { size: 34, color: 'a3', a: g.e(.25, .35) }); g.txt('×3', 380, 580, { size: 34, color: 'a3', a: g.e(.3, .4) });
        g.frac(500, 330, 8, 12, { size: 70, color: 'a1', a: g.e(.3, .4) }); g.frac(500, 580, 9, 12, { size: 70, color: 'a2', a: g.e(.35, .45) });
        g.fracBar(660, 290, 760, 80, 12, 8, { t: g.e(.45, .6), color: 'a1' }); g.fracBar(660, 540, 760, 80, 12, 9, { t: g.e(.5, .65), color: 'a2' });
        g.chip('3/4 > 2/3', 1040, 760, { size: 50, fill: 'a4', sc: g.pop(.75, .85) });
      } },
    { t: 'Farklı gösterimler', s: 'Kesir, ondalık ve yüzde gösterimleri karışık verilmişse hepsini aynı gösterime çeviririz. Sıfır virgül altı, beşte üç ve yüzde elli beşi karşılaştıralım. Hepsini yüzdeye çevirirsek: yüzde altmış, yüzde altmış ve yüzde elli beş olur. İlk ikisi eşittir, yüzde elli beş ise en küçüğüdür.',
      d: g => { g.title('Farklı Gösterimleri Karşılaştırma', 'Hepsini aynı gösterime çevir');
        [['0,6', '%60', 'a1'], ['3/5', '%60', 'a2'], ['%55', '%55', 'a3']].forEach(([v, pc, c], i) => { const x = 330 + i * 470;
          g.card(x - 170, 210, 340, 170, { a: g.e(.03 + i * .05, .1 + i * .05) }); g.txt(v, x, 295, { size: 64, w: 900, color: c, a: g.e(.03 + i * .05, .1 + i * .05) });
          g.arrow(x, 400, x, 470, { t: g.e(.3 + i * .1, .38 + i * .1), color: c }); g.chip(pc, x, 520, { size: 44, fill: c, sc: g.pop(.35 + i * .1, .45 + i * .1) }); });
        const xOf = g.numLine(250, 700, 1100, 50, 65, { step: 1, major: 5, lab: v => '%' + v, t: g.e(.65, .78) });
        g.circ(xOf(60), 700, 16, { fill: 'a1', a: g.e(.8, .86) }); g.circ(xOf(55), 700, 16, { fill: 'a3', a: g.e(.84, .9) });
      } },
    { t: 'Tahmin için 1/2', s: 'Kesirleri karşılaştırırken yarımı referans alabiliriz. Sekizde üç yarımdan azdır, çünkü sekizin yarısı dörttür. Dokuzda beş ise yarımdan fazladır. Bu yüzden işlem yapmadan sekizde üç, dokuzda beşten küçüktür diyebiliriz.',
      d: g => { g.title('Referans Nokta: 1/2', 'İşlem yapmadan tahmin et');
        const xOf = g.numLine(220, 470, 1160, 0, 1, { step: .5, lab: v => v === 0 ? '0' : v === 1 ? '1' : '1/2', t: g.e(.05, .2) });
        g.circ(xOf(3 / 8), 470, 16, { fill: 'a2', a: g.e(.3, .38) }); g.txt('3/8', xOf(3 / 8), 400, { size: 44, color: 'a2', a: g.e(.3, .38) });
        g.circ(xOf(5 / 9), 470, 16, { fill: 'a1', a: g.e(.5, .58) }); g.txt('5/9', xOf(5 / 9), 400, { size: 44, color: 'a1', a: g.e(.5, .58) });
        g.txt('3/8 < 1/2 (4/8)', 500, 650, { size: 38, a: g.e(.35, .45) }); g.txt('5/9 > 1/2 (4,5/9)', 1100, 650, { size: 38, a: g.e(.55, .65) });
        g.chip('3/8 < 5/9', 800, 780, { size: 48, fill: 'a4', sc: g.pop(.78, .88) });
      } }
    ],
    gens: [
      () => { const d = rnd(5, 12), a = rnd(1, d - 1); let b = rnd(1, d - 1); if (a === b) b = a === 1 ? 2 : a - 1;
        return { type: 'mc', q: `Hangisi daha büyüktür?`, choices: [`${a}/${d}`, `${b}/${d}`], answer: `${Math.max(a, b)}/${d}`, explain: 'Paydaları eşit kesirlerde payı büyük olan büyüktür.' }; },
      () => { const n = rnd(1, 4), a = rnd(n + 1, 9); let b = rnd(n + 1, 12); if (a === b) b++;
        return { type: 'mc', q: `Hangisi daha büyüktür?`, choices: [`${n}/${a}`, `${n}/${b}`], answer: `${n}/${Math.min(a, b)}`, explain: 'Payları eşit kesirlerde paydası küçük olan büyüktür, çünkü parçalar daha büyüktür.' }; },
      () => { const a = rnd(1, 5), b = a + rnd(1, 5), k = rnd(2, 6); const g2 = gcd(a, b); const A = a / g2, B = b / g2;
        return { type: 'input', q: `${A}/${B} = ?/${B * k}   Soru işareti yerine hangi sayı gelmelidir?`, answer: String(A * k), num: true, explain: `Payda ${k} ile çarpılmış; pay da ${k} ile çarpılır: ${A} × ${k} = ${A * k}.` }; },
      () => { const sets = [[['0,4', 40], ['3/5', 60], ['%45', 45]], [['1/2', 50], ['0,55', 55], ['%48', 48]], [['3/4', 75], ['0,7', 70], ['%72', 72]], [['2/5', 40], ['0,35', 35], ['%38', 38]], [['9/10', 90], ['0,85', 85], ['%95', 95]]]; const s = pick(sets); const mx = s.reduce((m, x) => x[1] > m[1] ? x : m);
        return { type: 'mc', q: 'Aşağıdakilerden hangisi en büyüktür?', choices: shuffle(s.map(x => x[0])), answer: mx[0], explain: `Hepsini yüzdeye çevir: ${s.map(x => `${x[0]} = %${x[1]}`).join(', ')}. En büyük: ${mx[0]}.` }; },
      () => { const fr = shuffle([[1, 2], [1, 4], [3, 4], [1, 8], [5, 8], [7, 8], [1, 3], [2, 3]]).slice(0, 4); const sorted = fr.slice().sort((x, y) => x[0] / x[1] - y[0] / y[1]);
        if (new Set(fr.map(f => f[0] / f[1])).size < 4) return null;
        return { type: 'order', q: 'Kesirleri küçükten büyüğe sırala (sırayla dokun).', items: fr.map(f => `${f[0]}/${f[1]}`), answer: sorted.map(f => `${f[0]}/${f[1]}`), explain: `Doğru sıra: ${sorted.map(f => `${f[0]}/${f[1]}`).join(' < ')}` }; },
      () => { const d = pick([6, 8, 10]), k = rnd(1, d - 1); if (k * 2 === d) return null; const ans = k * 2 < d ? '1/2\'den küçük' : '1/2\'den büyük';
        return { type: 'mc', q: `${k}/${d} kesri 1/2 ile karşılaştırıldığında nasıldır?`, choices: ['1/2\'den küçük', '1/2\'den büyük', '1/2\'ye eşit'], answer: ans, explain: `${d}'nin yarısı ${d / 2}'tür. Pay ${k}, ${k < d / 2 ? 'yarımdan azdır' : 'yarımdan fazladır'}.` }; }
    ] }
  ]
});
