/* ===== 4. Tema: Geometrik Nicelikler · 5. Tema: İstatistik · 6. Tema: Olasılık ===== */
G.prototype.rectDim = function (x, y, w, h, lw, lh, o = {}) {
  const a = o.a ?? 1; this.rr(x, y, w, h, 0, { fill: o.fill || 'a1', a: a * (o.fa ?? .25) }); this.rr(x, y, w, h, 0, { fill: null, stroke: o.fill || 'a1', lw: 5, a });
  if (lw !== null) this.txt(lw, x + w / 2, y - 28, { size: o.size || 32, a }); if (lh !== null) this.txt(lh, x - 18, y + h / 2, { size: o.size || 32, a, align: 'right' });
};
const RED = '#e5484d', BLUE = '#3b82f6', GREEN = '#22a06b', YEL = '#f5b800', PURP = '#8b5cf6', ORNG = '#f08a24';
G.prototype.bag = function (cx, cy, balls, o = {}) {
  const a = o.a ?? 1; this.rr(cx - 150, cy - 110, 300, 260, 60, { fill: 'card2', stroke: 'muted', lw: 4, a }); this.rr(cx - 110, cy - 140, 220, 50, 20, { fill: 'muted', a: a * .6 });
  balls.forEach((c, i) => { const col = i % 5, row = Math.floor(i / 5); this.circ(cx - 104 + col * 52, cy + 100 - row * 52, 22, { fill: c, a }); });
};

THEMES.push({
  id: 't4', no: 4, name: 'Geometrik Nicelikler', icon: '📏', color: 'a3',
  desc: 'Dikdörtgenin çevre uzunluğu ve alanı, aralarındaki ilişki ve problemler.',
  lessons: [
  { id: 't4l1', code: 'MAT.5.4.1', title: 'Dikdörtgenin Çevre Uzunluğu',
    goal: 'Çevre uzunluğunu hesaplar, verilen çevreye sahip farklı dikdörtgenler oluştururuz.',
    scenes: [
    { t: 'Çevre nedir?', s: 'Bir şeklin çevresini dolaşan karıncayı düşünelim. Karıncanın yürüdüğü toplam yol, şeklin çevre uzunluğudur. Çevre uzunluğu, şeklin bütün kenar uzunluklarının toplamıdır.',
      d: g => { g.title('Çevre Uzunluğu', 'Kenarların toplamı');
        const x = 400, y = 280, w = 800, h = 360; g.rectDim(x, y, w, h, '8 cm', '4 cm', { a: g.e(.02, .1) });
        const t = g.e(.15, .85, 'lin'), L = 2 * (w + h); let d = t * L, px, py;
        if (d < w) { px = x + d; py = y; } else if (d < w + h) { px = x + w; py = y + d - w; } else if (d < 2 * w + h) { px = x + w - (d - w - h); py = y + h; } else { px = x; py = y + h - (d - 2 * w - h); }
        const P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; g.poly(P, { closed: true, t, color: 'a3', lw: 10 });
        g.txt('🐜', px, py - 6, { size: 50 });
        g.txt('Ç = 8 + 4 + 8 + 4 = 24 cm', 800, 760, { size: 48, w: 900, a: g.e(.85, .95) });
      } },
    { t: 'Kısa yol', s: 'Dikdörtgenin karşılıklı kenarları eşit uzunluktadır. Bu yüzden çevreyi hesaplarken uzun kenar ile kısa kenarı toplayıp ikiyle çarpabiliriz. Uzun kenarı sekiz, kısa kenarı dört santimetre olan dikdörtgenin çevresi: sekiz artı dört on iki, on iki çarpı iki yirmi dört santimetredir.',
      d: g => { g.title('Dikdörtgende Kısa Yol', 'Ç = 2 × (uzun kenar + kısa kenar)');
        g.rectDim(220, 280, 560, 280, '8 cm', '4 cm', { a: g.e(.02, .1) }); g.txt('8 cm', 500, 600, { size: 32, a: g.e(.1, .2) }); g.txt('4 cm', 830, 420, { size: 32, a: g.e(.1, .2), align: 'left' });
        g.line(220, 280, 780, 280, { lw: 10, color: 'a1', a: g.e(.2, .3) }); g.line(220, 560, 780, 560, { lw: 10, color: 'a1', a: g.e(.2, .3) });
        g.line(220, 280, 220, 560, { lw: 10, color: 'a2', a: g.e(.3, .4) }); g.line(780, 280, 780, 560, { lw: 10, color: 'a2', a: g.e(.3, .4) });
        g.txt('Ç(ABCD) = 2 × (8 + 4)', 1200, 360, { size: 46, w: 900, a: g.e(.5, .6) }); g.txt('= 2 × 12', 1200, 440, { size: 46, a: g.e(.62, .72) }); g.chip('= 24 cm', 1200, 540, { size: 50, fill: 'a4', sc: g.pop(.75, .85) });
      } },
    { t: 'Aynı çevre, farklı dikdörtgen', s: 'Çevresi yirmi santimetre olan, kenarları doğal sayı olan kaç farklı dikdörtgen çizebiliriz? Çevre yirmi ise uzun ve kısa kenarın toplamı onun yarısı, yani on olmalıdır. Dokuz ve bir, sekiz ve iki, yedi ve üç, altı ve dört, beş ve beş. Beş ve beş aslında bir karedir, kare de özel bir dikdörtgendir.',
      d: g => { g.title('Çevresi 20 cm Olan Dikdörtgenler', 'Uzun + kısa = 20 ÷ 2 = 10');
        const s = 32; [[9, 1], [8, 2], [7, 3], [6, 4], [5, 5]].forEach(([a, b], i) => { const al = g.e(.2 + i * .13, .3 + i * .13), x = [120, 460, 800, 120, 560][i], y = [270, 270, 270, 520, 520][i];
          g.unitGrid(x, y, a, b, s, { color: ['a1', 'a2', 'a4', 'a3', 'a1'][i], a: al, fa: .5 }); g.txt(`${a} + ${b} = 10`, x + a * s / 2, y + b * s + 34, { size: 28, a: al }); });
        g.txt('5 farklı dikdörtgen', 1250, 560, { size: 40, w: 900, a: g.e(.85, .92) }); g.txt('(5 × 5 bir karedir)', 1250, 620, { size: 30, color: 'muted', a: g.e(.88, .95) });
      } },
    { t: 'Eksik kenarı bulma', s: 'Çevresi ve bir kenarı bilinen dikdörtgenin diğer kenarını bulabiliriz. Çevresi otuz santimetre, uzun kenarı on bir santimetre olan dikdörtgenin kısa kenarı kaçtır? Otuzun yarısı on beş. On beşten on biri çıkarırsak kısa kenar dört santimetre bulunur.',
      d: g => { g.title('Eksik Kenarı Bul', 'Ç = 30 cm, uzun kenar = 11 cm');
        g.rectDim(250, 300, 660, 240, '11 cm', '? cm', { a: g.e(.02, .12), fill: 'a2' });
        g.txt('30 ÷ 2 = 15', 1250, 330, { size: 48, w: 900, a: g.e(.3, .4) }); g.txt('(uzun + kısa)', 1250, 390, { size: 30, color: 'muted', a: g.e(.35, .45) });
        g.txt('15 − 11 = 4', 1250, 490, { size: 48, w: 900, a: g.e(.55, .65) }); g.chip('Kısa kenar = 4 cm', 1250, 610, { size: 40, fill: 'a4', sc: g.pop(.75, .85) });
      } }
    ],
    gens: [
      () => { const a = rnd(5, 25), b = rnd(2, a - 1); return { type: 'input', q: `Uzun kenarı ${a} cm, kısa kenarı ${b} cm olan dikdörtgenin çevresi kaç cm'dir?`, answer: String(2 * (a + b)), num: true, explain: `2 × (${a} + ${b}) = ${2 * (a + b)} cm` }; },
      () => { const a = rnd(6, 20), b = rnd(2, a - 1); return { type: 'input', q: `Çevresi ${2 * (a + b)} cm, uzun kenarı ${a} cm olan dikdörtgenin kısa kenarı kaç cm'dir?`, answer: String(b), num: true, explain: `${2 * (a + b)} ÷ 2 = ${a + b}, ${a + b} − ${a} = ${b} cm` }; },
      () => { const half = rnd(5, 12); const n = Math.floor(half / 2); return { type: 'input', q: `Çevresi ${2 * half} cm olan ve kenar uzunlukları doğal sayı olan kaç farklı dikdörtgen çizilebilir? (Kare de dikdörtgendir)`, answer: String(n), num: true, explain: `Uzun + kısa = ${half}. Olası kısa kenarlar: ${Array.from({ length: n }, (_, i) => i + 1).join(', ')} → ${n} dikdörtgen.` }; },
      () => { const a = rnd(3, 20); return { type: 'input', q: `Bir kenarı ${a} m olan karenin çevresi kaç m'dir?`, answer: String(4 * a), num: true, explain: `4 × ${a} = ${4 * a} m` }; },
      () => { const a = rnd(10, 40), b = rnd(5, a - 1); return { type: 'input', q: `Uzun kenarı ${a} m, kısa kenarı ${b} m olan dikdörtgen bir bahçenin etrafı tel ile 1 tur çevrilecek. Kaç m tel gerekir?`, answer: String(2 * (a + b)), num: true, explain: `Çevre = 2 × (${a} + ${b}) = ${2 * (a + b)} m` }; }
    ] },

  { id: 't4l2', code: 'MAT.5.4.2', title: 'Dikdörtgenin Alanı',
    goal: 'Alanı birim karelerle ölçer, alan bağıntısını (uzun × kısa) keşfederiz.',
    scenes: [
    { t: 'Alan nedir?', s: 'Bir şeklin kapladığı yüzeyin büyüklüğüne alan denir. Alanı ölçmek için birim kareler kullanırız. Bir kenarı bir santimetre olan kareye bir santimetrekare denir. Bir yüzeyi kaç birim kare kaplıyorsa alanı o kadardır.',
      d: g => { g.title('Alan', 'Kaplanan yüzeyin büyüklüğü');
        g.rr(220, 300, 120, 120, 0, { fill: 'a1', a: g.e(.05, .15) * .6, stroke: 'a1' }); g.txt('1 cm', 280, 270, { size: 28, a: g.e(.1, .2) }); g.txt('1 cm', 190, 360, { size: 28, a: g.e(.1, .2), align: 'right' });
        g.txt('1 cm²', 280, 470, { size: 40, w: 900, color: 'a1', a: g.e(.15, .25) }); g.txt('birim kare', 280, 520, { size: 28, color: 'muted', a: g.e(.15, .25) });
        g.unitGrid(600, 260, 6, 4, 80, { t: g.e(.35, .8, 'lin'), color: 'a2' });
        g.txt(String(Math.round(g.e(.35, .8, 'lin') * 24)) + ' birim kare', 840, 640, { size: 44, w: 900, a: g.e(.35, .4) });
      } },
    { t: 'Saymadan bulma', s: 'Birim kareleri tek tek saymak yerine satır ve sütunlara bakalım. Her satırda altı birim kare var ve dört satır var. Dört çarpı altı, yirmi dört birim kare. Yani dikdörtgenin alanı, ardışık iki kenarının uzunlukları çarpımına eşittir.',
      d: g => { g.title('Alan = Uzun Kenar × Kısa Kenar', 'A(ABCD) = a × b');
        for (let r = 0; r < 4; r++) g.unitGrid(200, 260 + r * 80, 6, 1, 80, { color: ['a1', 'a2', 'a4', 'a3'][r], a: g.e(.08 + r * .1, .16 + r * .1) });
        for (let r = 0; r < 4; r++) g.txt('6', 720, 300 + r * 80, { size: 36, a: g.e(.08 + r * .1, .16 + r * .1) });
        g.txt('6 + 6 + 6 + 6 = 4 × 6', 1150, 380, { size: 44, a: g.e(.5, .6) }); g.chip('= 24 cm²', 1150, 480, { size: 50, fill: 'a4', sc: g.pop(.65, .75) });
        g.txt('A = uzun kenar × kısa kenar', 800, 720, { size: 44, w: 900, a: g.e(.8, .9) });
      } },
    { t: 'Alan birimleri', s: 'Küçük yüzeyleri santimetrekareyle, büyük yüzeyleri metrekareyle ölçeriz. Bir defterin kapağının alanı santimetrekareyle, sınıfımızın tabanının alanı metrekareyle ölçülür. Uzun kenarı dokuz metre, kısa kenarı yedi metre olan bir sınıfın alanı altmış üç metrekaredir.',
      d: g => { g.title('Alan Birimleri', 'cm² ve m²');
        g.card(150, 230, 560, 460, { a: g.e(.03, .12) }); g.rr(300, 300, 260, 340, 12, { fill: 'a1', a: g.e(.05, .15) }); g.txt('📓', 430, 470, { size: 120, a: g.e(.05, .15) }); g.txt('Defter → cm²', 430, 670, { size: 34, a: g.e(.15, .25) });
        g.card(890, 230, 560, 460, { a: g.e(.35, .45) }); g.rectDim(1010, 320, 360, 280, '9 m', '7 m', { fill: 'a2', a: g.e(.4, .5) });
        g.txt('A = 9 × 7 = 63 m²', 1170, 660, { size: 38, w: 900, color: 'a2', a: g.e(.6, .7) });
      } },
    { t: 'Eksik kenarı bulma', s: 'Alanı ve bir kenarı bilinen dikdörtgenin diğer kenarını bölme ile buluruz. Alanı kırk sekiz santimetrekare, bir kenarı sekiz santimetre olan dikdörtgenin diğer kenarı, kırk sekiz bölü sekiz, altı santimetredir.',
      d: g => { g.title('Alandan Kenara', 'A = 48 cm², bir kenar 8 cm');
        g.unitGrid(200, 260, 8, 6, 60, { t: g.e(.05, .35), color: 'a4', fa: .5 }); g.txt('8 cm', 440, 230, { size: 32, a: g.e(.05, .1) }); g.txt('? cm', 160, 440, { size: 32, align: 'right', a: g.e(.05, .1) });
        g.txt('48 ÷ 8 = 6', 1200, 400, { size: 56, w: 900, a: g.e(.45, .55) }); g.chip('Diğer kenar = 6 cm', 1200, 520, { size: 40, fill: 'a4', sc: g.pop(.65, .75) });
      } }
    ],
    gens: [
      () => { const a = rnd(3, 9), b = rnd(2, 5); return { type: 'input', q: 'Şekildeki dikdörtgenin alanı kaç birim karedir?', vis: g => g.unitGrid(400 - a * 20, 200 - b * 20, a, b, 40, { color: 'a2', fa: .55 }), answer: String(a * b), num: true, explain: `${a} × ${b} = ${a * b} birim kare` }; },
      () => { const a = rnd(5, 20), b = rnd(2, a); return { type: 'input', q: `Kenar uzunlukları ${a} cm ve ${b} cm olan dikdörtgenin alanı kaç cm²'dir?`, answer: String(a * b), num: true, explain: `${a} × ${b} = ${a * b} cm²` }; },
      () => { const a = rnd(3, 12), b = rnd(3, 12); return { type: 'input', q: `Alanı ${a * b} cm² olan dikdörtgenin bir kenarı ${a} cm ise diğer kenarı kaç cm'dir?`, answer: String(b), num: true, explain: `${a * b} ÷ ${a} = ${b} cm` }; },
      () => { const items = [['Bir futbol sahasının alanı', 'm²'], ['Bir silginin bir yüzünün alanı', 'cm²'], ['Okul bahçesinin alanı', 'm²'], ['Bir fotoğrafın alanı', 'cm²']]; const [q, a] = pick(items); return { type: 'mc', q: `${q} hangi birimle ölçülmeye daha uygundur?`, choices: ['cm²', 'm²'], answer: a, explain: `Küçük yüzeyler cm², büyük yüzeyler m² ile ölçülür.` }; },
      () => { const a = rnd(3, 12); return { type: 'input', q: `Bir kenarı ${a} cm olan karenin alanı kaç cm²'dir?`, answer: String(a * a), num: true, explain: `${a} × ${a} = ${a * a} cm²` }; }
    ] },

  { id: 't4l3', code: 'MAT.5.4.3–4', title: 'Çevre–Alan İlişkisi ve Problemler',
    goal: 'Aynı çevreli dikdörtgenlerin alanlarını, aynı alanlı dikdörtgenlerin çevrelerini karşılaştırırız.',
    scenes: [
    { t: 'Aynı çevre, farklı alan', s: 'Çevresi on altı santimetre olan dikdörtgenleri karşılaştıralım. Yedi ve bir olanın alanı yedi, altı ve iki olanın on iki, beş ve üç olanın on beş, dört ve dört olan karenin alanı on altı santimetrekare. Çevreleri aynı ama alanları farklı! Kenarlar birbirine yaklaştıkça alan büyüyor.',
      d: g => { g.title('Aynı Çevre (16 cm), Farklı Alan', 'Uzun + kısa = 8');
        const s = 40; [[7, 1], [6, 2], [5, 3], [4, 4]].forEach(([a, b], i) => { const al = g.e(.15 + i * .17, .25 + i * .17), x = 140 + i * 360, y = 260;
          g.unitGrid(x, y, a, b, s, { color: ['a1', 'a2', 'a4', 'a3'][i], a: al, fa: .5 }); g.txt(`${a} × ${b}`, x + a * s / 2, 470, { size: 30, a: al }); g.txt(`A = ${a * b} cm²`, x + a * s / 2, 520, { size: 32, w: 900, color: ['a1', 'a2', 'a4', 'a3'][i], a: al }); });
        g.barChart(300, 600, 1000, 180, [{ label: '7×1', v: 7 }, { label: '6×2', v: 12 }, { label: '5×3', v: 15 }, { label: '4×4', v: 16 }], { t: g.e(.8, .95), max: 16, values: false, step: 8, ls: 22 });
      } },
    { t: 'Aynı alan, farklı çevre', s: 'Şimdi tersini deneyelim. Alanı on iki santimetrekare olan dikdörtgenler: on ikiye bir olanın çevresi yirmi altı, altıya iki olanın on altı, dörde üç olanın on dört santimetre. Alanları aynı ama çevreleri farklı!',
      d: g => { g.title('Aynı Alan (12 cm²), Farklı Çevre', 'uzun × kısa = 12');
        const s = 44; [[12, 1, 26], [6, 2, 16], [4, 3, 14]].forEach(([a, b, c], i) => { const al = g.e(.15 + i * .2, .27 + i * .2), x = [100, 760, 1180][i], y = 300;
          g.unitGrid(x, y, a, b, s, { color: ['a1', 'a2', 'a4'][i], a: al, fa: .5 }); g.txt(`${a} × ${b}`, x + a * s / 2, 520, { size: 30, a: al }); g.txt(`Ç = ${c} cm`, x + a * s / 2, 570, { size: 34, w: 900, color: ['a1', 'a2', 'a4'][i], a: al }); });
        g.chip('Alan aynı, çevre farklı olabilir!', 800, 730, { size: 40, fill: 'a3', sc: g.pop(.82, .92) });
      } },
    { t: 'Problem çözme', s: 'Bir problem çözelim. Uzun kenarı on iki metre, kısa kenarı sekiz metre olan bir bahçenin etrafı çitle çevrilecek ve bahçenin tamamına çim ekilecek. Kaç metre çit gerekir? Bu bir çevre sorusu: iki çarpı on iki artı sekiz, kırk metre. Kaç metrekare çim gerekir? Bu bir alan sorusu: on iki çarpı sekiz, doksan altı metrekare. Soruyu dikkatle oku: çevre mi, alan mı soruluyor?',
      d: g => { g.title('Problem: Bahçe', '12 m × 8 m');
        g.rectDim(220, 280, 600, 400, '12 m', '8 m', { fill: 'a4', a: g.e(.02, .1), fa: .35 });
        for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2 === 0) g.txt('🌱', 245 + i * 50, 305 + j * 50, { size: 24, a: g.e(.55, .7) });
        g.poly([[220, 280], [820, 280], [820, 680], [220, 680]], { t: g.e(.2, .4), color: 'a2', lw: 12, dash: [14, 8] });
        g.txt('Çit (çevre):', 1000, 330, { size: 34, align: 'left', color: 'a2', a: g.e(.25, .35) }); g.txt('2 × (12 + 8) = 40 m', 1000, 390, { size: 40, w: 900, align: 'left', a: g.e(.35, .45) });
        g.txt('Çim (alan):', 1000, 500, { size: 34, align: 'left', color: 'a4', a: g.e(.55, .65) }); g.txt('12 × 8 = 96 m²', 1000, 560, { size: 40, w: 900, align: 'left', a: g.e(.65, .75) });
        g.chip('Çevre mi, alan mı?', 1180, 700, { size: 36, fill: 'a3', sc: g.pop(.85, .95) });
      } }
    ],
    gens: [
      () => { const half = rnd(6, 10), a1 = rnd(1, Math.floor(half / 2) - 1), a2 = Math.floor(half / 2); const r1 = `${half - a1} cm × ${a1} cm`, r2 = `${half - a2} cm × ${a2} cm`;
        return { type: 'mc', q: `Çevreleri ${2 * half} cm olan iki dikdörtgenden hangisinin alanı daha büyüktür?`, choices: [r1, r2], answer: r2, explain: `${r1}: ${(half - a1) * a1} cm², ${r2}: ${(half - a2) * a2} cm². Kenarlar birbirine yakın olanın alanı daha büyüktür.` }; },
      () => { const A = pick([12, 18, 20, 24, 36]); const pairs = []; for (let b = 1; b * b <= A; b++) if (A % b === 0) pairs.push([A / b, b]); const [x, y] = pairs[pairs.length - 1], [u, v] = pairs[0];
        return { type: 'mc', q: `Alanları ${A} cm² olan dikdörtgenlerden hangisinin çevresi en kısadır?`, choices: shuffle(pairs.map(p => `${p[0]} cm × ${p[1]} cm`)), answer: `${x} cm × ${y} cm`, explain: `Çevreler: ${pairs.map(p => `${p[0]}×${p[1]} → ${2 * (p[0] + p[1])} cm`).join(', ')}.` }; },
      () => { const a = rnd(8, 25), b = rnd(4, a - 1), price = pick([5, 10, 20]); return { type: 'input', q: `Kenarları ${a} m ve ${b} m olan dikdörtgen bir tarlanın metrekaresine ${price} TL'lik gübre atılacak. Toplam kaç TL gerekir?`, answer: String(a * b * price), num: true, explain: `Alan: ${a} × ${b} = ${a * b} m². ${a * b} × ${price} = ${a * b * price} TL.` }; },
      () => { const a = rnd(5, 15), b = rnd(3, a), k = rnd(2, 3); return { type: 'input', q: `Kenarları ${a} m ve ${b} m olan bir bahçenin etrafı ${k} sıra tel ile çevrilecek. Kaç m tel gerekir?`, answer: String(2 * (a + b) * k), num: true, explain: `Çevre: 2 × (${a} + ${b}) = ${2 * (a + b)} m. ${k} sıra: ${2 * (a + b)} × ${k} = ${2 * (a + b) * k} m.` }; },
      () => { const items = [['Bir odanın tabanına halı döşemek', 'Alan'], ['Bir resmin etrafına çerçeve yapmak', 'Çevre'], ['Bir duvarı boyamak', 'Alan'], ['Bir bahçenin etrafına çit çekmek', 'Çevre']]; const [q, a] = pick(items); return { type: 'mc', q: `“${q}” için çevre mi alan mı hesaplanmalıdır?`, choices: ['Çevre', 'Alan'], answer: a, explain: a === 'Alan' ? 'Yüzeyin kaplanması → alan.' : 'Kenarlar boyunca uzunluk → çevre.' }; }
    ] }
  ]
});

const VER1 = [{ label: 'Elma', v: 8 }, { label: 'Muz', v: 5 }, { label: 'Çilek', v: 10 }, { label: 'Portakal', v: 3 }, { label: 'Kiraz', v: 4 }];
THEMES.push({
  id: 't5', no: 5, name: 'İstatistiksel Araştırma Süreci', icon: '📊', color: 'a1',
  desc: 'Kategorik veri, sıklık tablosu, grafikler ve başkalarının yorumlarını değerlendirme.',
  lessons: [
  { id: 't5l1', code: 'MAT.5.5.1', title: 'Araştırma Süreci ve Sıklık Tablosu',
    goal: 'Araştırma sorusu oluşturur, kategorik veri toplar ve sıklık tablosunda düzenleriz.',
    scenes: [
    { t: 'İstatistiksel araştırma', s: 'Merak ettiğimiz bir soruya verilerle cevap aramaya istatistiksel araştırma denir. Bu süreç beş adımdan oluşur: araştırma sorusu oluştur, plan yap ve veri topla, veriyi düzenle, veriyi görselleştir ve analiz et, son olarak sonuçları yorumla ve soruyu cevapla.',
      d: g => { g.title('İstatistiksel Araştırma Süreci', 'Sorudan sonuca');
        [['❓', 'Soru sor'], ['📋', 'Veri topla'], ['🗂️', 'Düzenle'], ['📊', 'Görselleştir'], ['💡', 'Yorumla']].forEach(([ic, n], i) => { const s = g.pop(.05 + i * .15, .17 + i * .15), an = -Math.PI / 2 + i * 2 * Math.PI / 5, x = 800 + 290 * Math.cos(an), y = 500 + 250 * Math.sin(an);
          g.circ(x, y, 85 * s, { fill: ['a1', 'a2', 'a4', 'a3', 'a1'][i] }); g.txt(ic, x, y - 10, { size: 50 * s }); g.txt(n, x, y + 48, { size: 24 * s, color: '#ffffff' }); });
        g.mascot(800, 520, .7, { a: g.e(.8, .9) });
      } },
    { t: 'Kategorik veri', s: 'Sınıfımızdaki öğrencilerin en sevdiği meyveyi merak ediyoruz. Araştırma sorumuz: Sınıfımızda en çok sevilen meyve hangisidir? Elma, muz, çilek gibi cevaplar sayı değil, birer kategoridir. Bu tür verilere kategorik veri denir.',
      d: g => { g.title('Kategorik Veri', '“En sevdiğin meyve hangisi?”');
        const fr = ['🍎', '🍌', '🍓', '🍊', '🍒'], seq = [0, 2, 1, 0, 2, 3, 2, 0, 4, 2, 1, 0, 2, 4, 1, 0, 2, 3, 0, 2, 4, 1, 2, 0, 3, 2, 4, 0, 1, 2];
        seq.forEach((f, i) => { const a = g.e(.05 + i * .015, .08 + i * .015), x = 160 + (i % 10) * 90, y = 280 + Math.floor(i / 10) * 120; g.circ(x, y, 38, { fill: 'card2', a }); g.txt(fr[f], x, y + 2, { size: 46, a }); });
        g.card(1100, 260, 380, 330, { a: g.e(.55, .65) }); g.txt('Kategoriler:', 1290, 310, { size: 32, w: 900, a: g.e(.6, .7) }); g.txt('Elma, Muz, Çilek,\nPortakal, Kiraz', 1290, 420, { size: 32, a: g.e(.65, .75) });
        g.chip('Kategorik veri', 800, 720, { size: 40, fill: 'a1', sc: g.pop(.8, .9) });
      } },
    { t: 'Çetele ve sıklık tablosu', s: 'Topladığımız verileri düzenlemek için çetele tutarız. Her cevap için bir çizgi çizer, beşinci çizgiyi çapraz çizerek beşli gruplar yaparız. Sonra çizgileri sayıp sıklık tablosuna yazarız. Bir kategorinin kaç kez tekrarlandığına sıklık denir. Toplam sıklık, ankete katılan kişi sayısına eşittir.',
      d: g => { g.title('Çetele ve Sıklık Tablosu', 'Kaç kez tekrarlandı?');
        const rows = [['Meyve', 'Çetele', 'Sıklık']].concat(VER1.map(d => [d.label, '', String(d.v)])).concat([['Toplam', '', '30']]);
        g.table(260, 210, [260, 480, 200], 80, rows, { a: g.e(.02, .1), size: 32, hi: (j, i) => j === 6 && g.p > .85 ? 'a4' : null });
        VER1.forEach((d, j) => { const k = Math.round(g.e(.12 + j * .1, .22 + j * .1, 'lin') * d.v), x0 = 540, y = 210 + (j + 1) * 80 + 40;
          for (let i = 0; i < k; i++) { const grp = Math.floor(i / 5), pos = i % 5, gx = x0 + grp * 120; if (pos < 4) g.line(gx + pos * 20, y - 24, gx + pos * 20, y + 24, { lw: 5, color: 'a1' }); else g.line(gx - 10, y + 18, gx + 72, y - 18, { lw: 5, color: 'a3' }); } });
        g.txt('Sıklık toplamı = katılan kişi sayısı', 1250, 760, { size: 30, color: 'muted', a: g.e(.88, .95) });
      } },
    { t: 'Sonuca ulaşma', s: 'Sıklık tablosuna bakarak araştırma sorumuzu cevaplayalım. En çok sevilen meyve on kişiyle çilek. En az sevilen meyve üç kişiyle portakal. Ayrıca çileği sevenler, portakalı sevenlerden yedi kişi fazla. Veriye dayalı karar vermek, tahminle karar vermekten çok daha güvenilirdir.',
      d: g => { g.title('Veriden Sonuca', 'Araştırma sorusunu cevapla');
        VER1.forEach((d, i) => { const a = g.e(.05 + i * .05, .12 + i * .05), y = 260 + i * 90; g.txt(d.label, 330, y, { size: 34, align: 'right', a });
          g.rr(360, y - 28, d.v * 60 * g.e(.1 + i * .05, .3 + i * .05), 56, 10, { fill: d.v === 10 ? 'a4' : d.v === 3 ? 'a3' : 'a1', a }); g.txt(String(d.v), 380 + d.v * 60, y, { size: 32, align: 'left', a: g.e(.3, .35) }); });
        g.chip('En çok: Çilek (10)', 1200, 330, { size: 36, fill: 'a4', sc: g.pop(.4, .5) }); g.chip('En az: Portakal (3)', 1200, 440, { size: 36, fill: 'a3', sc: g.pop(.55, .65) });
        g.txt('10 − 3 = 7 kişi fazla', 1200, 560, { size: 36, a: g.e(.7, .8) });
      } }
    ],
    gens: [
      () => { const cats = shuffle(['Futbol', 'Basketbol', 'Voleybol', 'Yüzme', 'Satranç']).slice(0, 4), v = cats.map(() => rnd(2, 12)); const mx = Math.max(...v); if (v.filter(x => x === mx).length > 1) return null;
        return { type: 'mc', q: `Sıklık tablosu: ${cats.map((c, i) => `${c}: ${v[i]}`).join(', ')}. En çok tercih edilen spor hangisidir?`, choices: cats, answer: cats[v.indexOf(mx)], explain: `En büyük sıklık ${mx}: ${cats[v.indexOf(mx)]}.` }; },
      () => { const v = [rnd(3, 12), rnd(3, 12), rnd(3, 12), rnd(3, 12)]; return { type: 'input', q: `Bir ankette dört seçeneğin sıklıkları ${v.join(', ')} ise ankete kaç kişi katılmıştır?`, answer: String(v.reduce((a, b) => a + b)), num: true, explain: `Sıklıkların toplamı: ${v.join(' + ')} = ${v.reduce((a, b) => a + b)}` }; },
      () => { const n = rnd(6, 19); return { type: 'input', q: 'Çetelede gösterilen sıklık kaçtır?', vis: g => { for (let i = 0; i < n; i++) { const grp = Math.floor(i / 5), pos = i % 5, gx = 120 + grp * 150; if (pos < 4) g.line(gx + pos * 26, 150, gx + pos * 26, 250, { lw: 7, color: 'a1' }); else g.line(gx - 14, 235, gx + 92, 165, { lw: 7, color: 'a3' }); } }, answer: String(n), num: true, explain: `${Math.floor(n / 5)} beşli grup ve ${n % 5} çizgi: ${Math.floor(n / 5)} × 5 + ${n % 5} = ${n}` }; },
      () => { const items = [['Sınıftaki öğrencilerin göz renkleri', 'Kategorik'], ['Öğrencilerin boy uzunlukları (cm)', 'Sayısal'], ['En sevilen renk', 'Kategorik'], ['Bir günde okunan sayfa sayısı', 'Sayısal'], ['Okula geliş şekli (yürüyerek, servis…)', 'Kategorik']]; const [q, a] = pick(items); return { type: 'mc', q: `“${q}” verisi hangi türdendir?`, choices: ['Kategorik', 'Sayısal'], answer: a, explain: a === 'Kategorik' ? 'Cevaplar sayı değil, kategoridir.' : 'Cevaplar ölçülen/sayılan sayılardır.' }; },
      () => ({ type: 'order', q: 'İstatistiksel araştırma sürecinin adımlarını sıraya koy.', items: shuffle(['Araştırma sorusu oluştur', 'Veri topla', 'Veriyi düzenle', 'Grafikle göster', 'Sonucu yorumla']), answer: ['Araştırma sorusu oluştur', 'Veri topla', 'Veriyi düzenle', 'Grafikle göster', 'Sonucu yorumla'], explain: 'Soru → veri toplama → düzenleme → görselleştirme → yorum.' })
    ] },

  { id: 't5l2', code: 'MAT.5.5.1', title: 'Sütun, Nokta ve Daire Grafikleri',
    goal: 'Kategorik veriyi uygun grafikle gösterir, grafiği okuyup yorumlarız.',
    scenes: [
    { t: 'Sütun grafiği', s: 'Sütun grafiğinde her kategori bir sütunla gösterilir. Sütunun yüksekliği o kategorinin sıklığını gösterir. Yatay eksende kategoriler, dikey eksende sıklıklar yer alır. Sütun grafiği kategorileri birbiriyle karşılaştırmak için çok kullanışlıdır.',
      d: g => { g.title('Sütun Grafiği', 'Kategorileri karşılaştır');
        g.barChart(300, 230, 1000, 460, VER1, { t: g.e(.1, .6), max: 10, step: 2 });
        g.txt('Sıklık', 230, 200, { size: 28, color: 'muted', a: g.e(.05, .1) }); g.txt('Meyveler', 800, 800, { size: 28, color: 'muted', a: g.e(.05, .1) });
        g.chip('En uzun sütun = en çok', 1250, 200, { size: 28, fill: 'a4', sc: g.pop(.7, .8) });
      } },
    { t: 'Nokta grafiği', s: 'Nokta grafiğinde her veri bir noktayla gösterilir. Bir kategoriye kaç kişi cevap verdiyse üst üste o kadar nokta çizeriz. Nokta grafiği az sayıda veriyi göstermek ve her bir cevabı görmek için uygundur.',
      d: g => { g.title('Nokta Grafiği', 'Her nokta bir veri');
        g.dotPlot(300, 700, 1000, VER1, { t: g.e(.1, .7, 'lin'), r: 20 });
        g.chip('1 nokta = 1 kişi', 1250, 230, { size: 30, fill: 'a1', sc: g.pop(.7, .8) });
      } },
    { t: 'Daire grafiği', s: 'Daire grafiğinde bütün, yani tüm veriler bir daireyle gösterilir. Her kategori dairenin bir dilimidir. Dilimin büyüklüğü, o kategorinin bütün içindeki payını gösterir. Örneğin çileği seven on kişi otuz kişinin üçte biridir. Daire grafiği parça ile bütün arasındaki ilişkiyi görmek için idealdir.',
      d: g => { g.title('Daire Grafiği', 'Parça – bütün ilişkisi');
        g.pieChart(600, 500, 260, VER1, { t: g.e(.1, .6) });
        VER1.forEach((d, i) => { const a = g.e(.6 + i * .04, .66 + i * .04); g.rr(1000, 290 + i * 70, 40, 40, 8, { fill: ['a1', 'a2', 'a4', 'a3', 'muted'][i], a }); g.txt(`${d.label} (${d.v})`, 1060, 312 + i * 70, { size: 32, align: 'left', a }); });
        g.txt('Çilek: 10/30 = 1/3', 1150, 700, { size: 34, w: 900, color: 'a4', a: g.e(.8, .9) });
      } },
    { t: 'Hangi grafik?', s: 'Hangi grafiği seçeceğimiz amacımıza bağlıdır. Kategorileri karşılaştırmak istiyorsak sütun grafiği, her veriyi tek tek görmek istiyorsak nokta grafiği, bir kategorinin bütün içindeki payını göstermek istiyorsak daire grafiği seçeriz.',
      d: g => { g.title('Hangi Grafiği Seçmeliyim?', 'Amaca göre seç');
        const data = VER1.slice(0, 4);
        g.card(100, 220, 440, 470, { a: g.e(.05, .15) }); g.barChart(160, 280, 340, 250, data, { t: g.e(.05, .2), max: 10, step: 5, ls: 18, values: false }); g.txt('Sütun', 320, 600, { size: 34, w: 900, a: g.e(.1, .2) }); g.txt('karşılaştırma', 320, 645, { size: 26, color: 'muted', a: g.e(.1, .2) });
        g.card(580, 220, 440, 470, { a: g.e(.3, .4) }); g.dotPlot(630, 520, 340, data, { t: g.e(.3, .5), r: 11 }); g.txt('Nokta', 800, 600, { size: 34, w: 900, a: g.e(.35, .45) }); g.txt('her veri görünür', 800, 645, { size: 26, color: 'muted', a: g.e(.35, .45) });
        g.card(1060, 220, 440, 470, { a: g.e(.55, .65) }); g.pieChart(1280, 400, 130, data, { t: g.e(.55, .75), labels: false }); g.txt('Daire', 1280, 600, { size: 34, w: 900, a: g.e(.6, .7) }); g.txt('parça – bütün', 1280, 645, { size: 26, color: 'muted', a: g.e(.6, .7) });
      } }
    ],
    gens: [
      () => { const cats = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe'].map(l => ({ label: l.slice(0, 3), full: l, v: rnd(2, 10) })); const k = pick(cats);
        return { type: 'input', q: `Grafiğe göre ${k.full} günü kaç kitap okunmuştur?`, vis: g => g.barChart(120, 50, 600, 280, cats, { max: 10, step: 2, values: false, ls: 24 }), answer: String(k.v), num: true, explain: `${k.full} sütununun yüksekliği ${k.v}.` }; },
      () => { const cats = [{ label: 'Kedi', v: rnd(1, 7) }, { label: 'Köpek', v: rnd(1, 7) }, { label: 'Kuş', v: rnd(1, 7) }, { label: 'Balık', v: rnd(1, 7) }]; const tot = cats.reduce((s, c) => s + c.v, 0);
        return { type: 'input', q: 'Nokta grafiğine göre kaç öğrenci ankete katılmıştır?', vis: g => g.dotPlot(150, 320, 500, cats, { r: 12 }), answer: String(tot), num: true, explain: `Tüm noktaları say: ${cats.map(c => c.v).join(' + ')} = ${tot}` }; },
      () => { const items = [['Bir sınıftaki öğrencilerin yarısından fazlasının servisle geldiğini göstermek', 'Daire grafiği'], ['Dört farklı şehrin yıllık yağış miktarını karşılaştırmak', 'Sütun grafiği'], ['Az sayıda öğrencinin tek tek cevaplarını göstermek', 'Nokta grafiği']]; const [q, a] = pick(items);
        return { type: 'mc', q: `“${q}” için en uygun grafik hangisidir?`, choices: ['Sütun grafiği', 'Nokta grafiği', 'Daire grafiği'], answer: a, explain: 'Karşılaştırma → sütun; tek tek veri → nokta; parça–bütün → daire.' }; },
      () => { const a = rnd(4, 12), b = rnd(2, a - 1); return { type: 'input', q: `Sütun grafiğinde “Elma” sütunu ${a}, “Armut” sütunu ${b} birim yüksekliğindedir. Elmayı seçenler armudu seçenlerden kaç kişi fazladır?`, answer: String(a - b), num: true, explain: `${a} − ${b} = ${a - b}` }; },
      () => ({ type: 'mc', q: 'Daire grafiğinde dairenin yarısını kaplayan dilim, verilerin ne kadarını gösterir?', choices: ['%50', '%25', '%75', '%100'], answer: '%50', explain: 'Yarım = 1/2 = %50.' })
    ] },

  { id: 't5l3', code: 'MAT.5.5.2', title: 'İstatistiksel Yorumları Değerlendirme',
    goal: 'Başkalarının veriye dayalı yorumlarındaki hataları ve yanlılıkları fark ederiz.',
    scenes: [
    { t: 'Her yorum doğru mu?', s: 'Haberlerde, reklamlarda ve sosyal medyada verilere dayalı birçok yorum görürüz. Ama her yorum doğru olmayabilir. Bir yorumu kabul etmeden önce şu soruları sorarız: Veri kimden toplandı? Yeterince kişiye soruldu mu? Grafik doğru çizilmiş mi?',
      d: g => { g.title('Eleştirel Bakış', 'Her yorum doğru mu?');
        g.card(200, 230, 1200, 160, { a: g.e(.03, .12) }); g.txt('📢 “Öğrencilerin hepsi basketbolu seviyor!”', 800, 310, { size: 42, w: 900, a: g.e(.05, .15) });
        ['Veri kimden toplandı?', 'Kaç kişiye soruldu?', 'Grafik doğru mu?'].forEach((q, i) => g.chip('🔍 ' + q, 800, 480 + i * 100, { size: 36, fill: ['a1', 'a2', 'a4'][i], sc: g.pop(.35 + i * .15, .45 + i * .15) }));
      } },
    { t: 'Yanlı örneklem', s: 'Okulun en sevilen sporunu bulmak isteyen biri soruyu sadece basketbol takımındaki öğrencilere sorarsa sonuç yanlı olur. Çünkü bu öğrenciler zaten basketbolu seven kişilerdir. Doğru bir sonuç için farklı sınıflardan, farklı öğrencilerden veri toplamalıyız.',
      d: g => { g.title('Yanlı Örneklem', 'Kime sorduğun önemli!');
        g.card(120, 230, 640, 470, { a: g.e(.03, .12) }); g.txt('Sadece basketbol takımı', 440, 280, { size: 30, color: 'a3', a: g.e(.05, .15) });
        for (let i = 0; i < 12; i++) g.txt('⛹️', 220 + (i % 6) * 80, 380 + Math.floor(i / 6) * 100, { size: 50, a: g.e(.08 + i * .01, .12 + i * .01) });
        g.txt('%100 basketbol 🤔', 440, 640, { size: 36, w: 900, color: 'a3', a: g.e(.3, .4) });
        g.card(840, 230, 640, 470, { a: g.e(.5, .6) }); g.txt('Farklı sınıflardan öğrenciler', 1160, 280, { size: 30, color: 'a4', a: g.e(.5, .6) });
        g.pieChart(1160, 470, 140, [{ label: 'Futbol', v: 9 }, { label: 'Basket', v: 6 }, { label: 'Voleybol', v: 5 }, { label: 'Diğer', v: 4 }], { t: g.e(.55, .75), labels: false });
        g.txt('Daha güvenilir ✓', 1160, 660, { size: 36, w: 900, color: 'a4', a: g.e(.75, .85) });
      } },
    { t: 'Yanıltıcı grafik', s: 'Grafikler de yanıltıcı olabilir. Soldaki grafikte dikey eksen sıfırdan değil, doksandan başlıyor. Bu yüzden doksan iki ile doksan altı arasındaki küçük fark çok büyük görünüyor. Sağdaki grafikte eksen sıfırdan başladığı için farkın aslında küçük olduğunu görürüz. Grafik okurken eksenlere mutlaka dikkat etmeliyiz.',
      d: g => { g.title('Yanıltıcı Grafik', 'Eksen nereden başlıyor?');
        const ax = (x, y0, h, from, to, vals, a) => { g.line(x, y0, x, y0 - h, { lw: 4, a }); g.line(x, y0, x + 480, y0, { lw: 4, a }); [from, (from + to) / 2, to].forEach((v, i) => g.txt(String(v), x - 34, y0 - i * h / 2, { size: 24, color: 'muted', a }));
          vals.forEach((v, i) => { const bh = (v - from) / (to - from) * h * g.e(.15 + i * .1, .35 + i * .1); g.rr(x + 80 + i * 200, y0 - bh, 120, bh, 8, { fill: ['a1', 'a2'][i], a }); g.txt(['A', 'B'][i] + ': ' + v, x + 140 + i * 200, y0 + 34, { size: 28, a }); }); };
        ax(200, 680, 400, 90, 98, [92, 96], g.e(.02, .1)); g.txt('Eksen 90\'dan başlıyor', 440, 230, { size: 30, color: 'a3', a: g.e(.3, .4) }); g.txt('✗', 680, 400, { size: 80, color: 'a3', a: g.e(.45, .55) });
        ax(940, 680, 400, 0, 100, [92, 96], g.e(.55, .65)); g.txt('Eksen 0\'dan başlıyor', 1180, 230, { size: 30, color: 'a4', a: g.e(.65, .75) }); g.txt('✓', 1420, 400, { size: 80, color: 'a4', a: g.e(.8, .9) });
      } },
    { t: 'Küçük örneklem ve sonuç', s: 'Çok az kişiye sorulan sorular da yanıltıcı sonuç verir. Sadece üç arkadaşına sorup “herkes bu oyunu seviyor” demek doğru değildir. Bir yorumu değerlendirirken verileri inceler, gerekçelerle kabul eder ya da çürütürüz. Böylece bilinçli birer veri okuryazarı oluruz.',
      d: g => { g.title('Küçük Örneklem', 'Kaç kişiye sorduğun da önemli!');
        for (let i = 0; i < 3; i++) g.txt('🙂', 300 + i * 90, 380, { size: 70, a: g.e(.05 + i * .05, .1 + i * .05) }); g.txt('3 kişi → “Herkes seviyor!”', 390, 500, { size: 34, color: 'a3', a: g.e(.2, .3) });
        for (let i = 0; i < 40; i++) g.txt('🙂', 840 + (i % 10) * 60, 300 + Math.floor(i / 10) * 70, { size: 40, a: g.e(.35 + i * .005, .4 + i * .005) }); g.txt('Daha çok kişi → daha güvenilir', 1110, 620, { size: 34, color: 'a4', a: g.e(.6, .7) });
        g.chip('Kabul et ya da çürüt: gerekçe göster!', 800, 760, { size: 38, fill: 'a1', sc: g.pop(.8, .9) });
      } }
    ],
    gens: [
      () => ({ type: 'mc', q: 'Bir öğrenci okulun en sevilen yemeğini bulmak için yalnızca kendi en yakın 4 arkadaşına sormuştur. Bu araştırmadaki temel sorun nedir?', choices: shuffle(['Örneklem çok küçük ve yanlı', 'Grafik yanlış çizilmiş', 'Veri sayısal değil', 'Hiçbir sorun yok']), answer: 'Örneklem çok küçük ve yanlı', explain: 'Az ve benzer kişilere sorulan sorular tüm okulu temsil etmez.' }),
      () => ({ type: 'mc', q: 'Bir spor ayakkabı firması “Kullanıcıların %90\'ı ürünümüzü beğendi” diyor. Anketi yalnızca ürünü satın alan 10 kişiye uygulamıştır. Bu yorum için ne söylenebilir?', choices: shuffle(['Yanlı ve az veriye dayanıyor, güvenilir değil', 'Kesinlikle doğrudur', 'Grafik olmadığı için yanlıştır', 'Yüzde kullanılamaz']), answer: 'Yanlı ve az veriye dayanıyor, güvenilir değil', explain: 'Sadece ürünü alan az sayıda kişiye sorulmuş; örneklem küçük ve yanlı.' }),
      () => ({ type: 'tf', q: 'Bir sütun grafiğinde dikey eksen 0\'dan başlamazsa, sütunlar arasındaki farklar olduğundan büyük görünebilir.', answer: 'Doğru', explain: 'Eksen kesilirse küçük farklar büyük görünür; grafik yanıltıcı olur.' }),
      () => { const a = rnd(20, 40), b = a + rnd(1, 3); return { type: 'mc', q: `Bir haberde: “B okulunun öğrenci sayısı (${b}) A okulunun (${a}) neredeyse 2 katı!” deniyor ve dikey ekseni ${a - 2}'den başlayan bir grafik gösteriliyor. Bu yorum doğru mu?`, choices: ['Hayır, fark çok küçük; grafik yanıltıcı', 'Evet, B okulu 2 katıdır'], answer: 'Hayır, fark çok küçük; grafik yanıltıcı', explain: `${b} − ${a} = ${b - a}. Fark çok küçük; eksen kesildiği için büyük görünüyor.` }; },
      () => ({ type: 'mc', q: 'Okuldaki öğrencilerin en sevdiği dersi araştırmak için en uygun yöntem hangisidir?', choices: shuffle(['Her sınıftan rastgele öğrencilere sormak', 'Sadece matematik kulübüne sormak', 'Sadece öğretmenlere sormak', 'Sadece 5. sınıflara sormak']), answer: 'Her sınıftan rastgele öğrencilere sormak', explain: 'Farklı gruplardan rastgele seçim, yanlılığı azaltır.' })
    ] }
  ]
});

THEMES.push({
  id: 't6', no: 6, name: 'Veriden Olasılığa', icon: '🎲', color: 'a2',
  desc: 'Olasılık spektrumu (0–1) ve olayları az ya da çok olasılıklı olarak değerlendirme.',
  lessons: [
  { id: 't6l1', code: 'MAT.5.6.1', title: 'Olasılık Spektrumu',
    goal: 'Bir olayın olasılığının 0 (imkânsız) ile 1 (kesin) arasında olduğunu yorumlarız.',
    scenes: [
    { t: 'Olasılık nedir?', s: 'Yarın yağmur yağacak mı? Zar atınca altı gelecek mi? Bir olayın gerçekleşme şansına olasılık denir. Bazı olaylar kesinlikle gerçekleşir, bazıları asla gerçekleşmez, bazılarının ise gerçekleşip gerçekleşmeyeceğini bilemeyiz.',
      d: g => { g.title('Olasılık', 'Bir olayın gerçekleşme şansı');
        [['🌧️', 'Yarın yağmur yağacak mı?'], ['🎲', 'Zarda 6 gelecek mi?'], ['🪙', 'Para yazı mı gelecek?']].forEach(([ic, q], i) => { const s = g.pop(.08 + i * .2, .2 + i * .2), x = 300 + i * 500;
          g.circ(x, 400, 120 * s, { fill: 'card2' }); g.txt(ic, x, 400, { size: 110 * s }); g.txt(q, x, 590, { size: 32, a: s }); });
        g.mascot(800, 740, .7, { a: g.e(.75, .85), say: 'Ne kadar olası?' });
      } },
    { t: 'İmkânsız ve kesin', s: 'Gerçekleşmesi mümkün olmayan olaylara imkânsız olay denir; olasılığı sıfırdır. Örneğin normal bir zar atıldığında yedi gelmesi imkânsızdır. Kesinlikle gerçekleşecek olaylara kesin olay denir; olasılığı birdir. Örneğin zar atıldığında altıdan küçük ya da altıya eşit bir sayı gelmesi kesindir.',
      d: g => { g.title('İmkânsız ve Kesin Olay', 'Olasılık 0 ve olasılık 1');
        g.card(120, 230, 640, 460, { a: g.e(.03, .12) }); g.txt('🎲 → 7', 440, 350, { size: 80, a: g.e(.05, .15) }); g.chip('İmkânsız = 0', 440, 500, { size: 42, fill: 'a3', sc: g.pop(.2, .3) }); g.txt('Zarda 7 yoktur', 440, 610, { size: 30, color: 'muted', a: g.e(.25, .35) });
        g.card(840, 230, 640, 460, { a: g.e(.45, .55) }); g.txt('🎲 → ≤ 6', 1160, 350, { size: 80, a: g.e(.5, .6) }); g.chip('Kesin = 1', 1160, 500, { size: 42, fill: 'a4', sc: g.pop(.65, .75) }); g.txt('Her yüz 6 veya daha küçük', 1160, 610, { size: 30, color: 'muted', a: g.e(.7, .8) });
      } },
    { t: 'Olasılık spektrumu', s: 'Olasılıkları sıfır ile bir arasındaki bir doğru üzerinde gösterebiliriz. Buna olasılık spektrumu denir. Sıfıra yakın olaylar az olasılıklı, bire yakın olaylar çok olasılıklıdır. Tam ortada, yani yarımda, olayın olma ve olmama şansı eşittir. Örneğin madeni para atıldığında yazı gelmesi.',
      d: g => { g.title('Olasılık Spektrumu', '0 ile 1 arası (0 ve 1 dâhil)');
        const x0 = 200, w = 1200, y = 480, c = g.x, a = g.e(.05, .2);
        const grd = c.createLinearGradient(x0, 0, x0 + w, 0); grd.addColorStop(0, g.c.a3); grd.addColorStop(.5, g.c.a2); grd.addColorStop(1, g.c.a4);
        c.save(); c.globalAlpha = a; c.fillStyle = grd; c.beginPath(); if (c.roundRect) c.roundRect(x0, y - 22, w * g.e(.05, .25), 44, 22); else c.rect(x0, y - 22, w * g.e(.05, .25), 44); c.fill(); c.restore();
        [[0, '0', 'İmkânsız'], [.25, '', 'Az olasılıklı'], [.5, '1/2', 'Eşit olasılıklı'], [.75, '', 'Çok olasılıklı'], [1, '1', 'Kesin']].forEach(([v, l, n], i) => { const aa = g.e(.25 + i * .1, .33 + i * .1), x = x0 + v * w;
          g.line(x, y - 40, x, y + 40, { lw: 4, a: aa }); if (l) g.txt(l, x, y - 75, { size: 40, w: 900, a: aa }); g.txt(n, x, y + 80, { size: 28, a: aa, maxW: 260 }); });
        g.txt('🪙', x0 + w / 2, y + 170, { size: 70, a: g.e(.8, .9) }); g.txt('Yazı gelmesi', x0 + w / 2, y + 250, { size: 28, color: 'muted', a: g.e(.8, .9) });
      } },
    { t: 'Olayları yerleştirme', s: 'Şimdi bazı olayları spektrum üzerine yerleştirelim. Güneşin batıdan doğması imkânsızdır. Kış mevsiminde Erzurum’a kar yağması çok olasılıklıdır. Sınıftan rastgele seçilen öğrencinin doğum gününün bugün olması ise az olasılıklıdır. Yarın sabah güneşin doğması kesindir.',
      d: g => { g.title('Olayları Spektruma Yerleştir', 'Tahmin et ve gerekçelendir');
        const x0 = 200, w = 1200, y = 560; g.line(x0, y, x0 + w, y, { lw: 8, color: 'muted' }); [0, .5, 1].forEach(v => g.txt(v === .5 ? '1/2' : String(v), x0 + v * w, y + 50, { size: 34, w: 900 }));
        [[0, '☀️ Batıdan doğması', 'a3', 260], [.85, '❄️ Erzurum’a kışın kar', 'a4', 260], [.12, '🎂 Doğum günü bugün', 'a2', 380], [1, '🌅 Yarın güneş doğar', 'a4', 380]].forEach(([v, t, c, yy], i) => {
          const a = g.e(.1 + i * .2, .22 + i * .2), x = x0 + v * w; g.line(x, yy + 36, x, y - 14, { lw: 3, color: c, a, dash: [8, 6] }); g.circ(x, y, 16, { fill: c, a }); g.chip(t, Math.min(1320, Math.max(280, x)), yy, { size: 28, fill: c, sc: g.pop(.1 + i * .2, .22 + i * .2) }); });
      } }
    ],
    gens: [
      () => { const items = [['Normal bir zarda 8 gelmesi', 'İmkânsız'], ['Haftanın bir gününün pazartesi olması (rastgele gün)', 'Az olasılıklı'], ['Madeni paranın tura gelmesi', 'Eşit olasılıklı'], ['Temmuz ayında Antalya\'da havanın sıcak olması', 'Çok olasılıklı'], ['Bir zar atıldığında 1 ile 6 arasında bir sayı gelmesi', 'Kesin'], ['Bir balığın ağaca tırmanması', 'İmkânsız']]; const [q, a] = pick(items);
        return { type: 'mc', q: `“${q}” olayı olasılık spektrumunda nereye yerleştirilir?`, choices: ['İmkânsız', 'Az olasılıklı', 'Eşit olasılıklı', 'Çok olasılıklı', 'Kesin'], answer: a, explain: `Bu olay: ${a}.` }; },
      () => { const v = pick(['1,5', '2', '−1', '0,5', '0', '1', '3/4', '5/4']); const ok = ['0,5', '0', '1', '3/4'].includes(v); return { type: 'tf', q: `Bir olayın olasılığı ${v} olabilir.`, answer: ok ? 'Doğru' : 'Yanlış', explain: 'Olasılık her zaman 0 ile 1 arasındadır (0 ve 1 dâhil).' }; },
      () => ({ type: 'mc', q: 'İmkânsız bir olayın olasılığı kaçtır?', choices: ['0', '1/2', '1', '2'], answer: '0', explain: 'İmkânsız olay → 0.' }),
      () => ({ type: 'mc', q: 'Kesin bir olayın olasılığı kaçtır?', choices: ['0', '1/2', '1', '10'], answer: '1', explain: 'Kesin olay → 1.' }),
      () => ({ type: 'mc', q: 'Madeni para atıldığında yazı gelme olasılığı spektrumda nerededir?', choices: ['Tam ortada (1/2)', '0\'a çok yakın', '1\'e çok yakın', '1\'den büyük'], answer: 'Tam ortada (1/2)', explain: 'Yazı ve tura eşit şansa sahiptir: 1/2.' })
    ] },

  { id: 't6l2', code: 'MAT.5.6.2', title: 'Az ve Çok Olasılıklı Olaylar',
    goal: 'Olayların olasılığını nedensel ve mantıksal ilişkilerle az ya da çok olasılıklı olarak belirleriz.',
    scenes: [
    { t: 'Torbadan top çekme', s: 'Bir torbada sekiz kırmızı ve iki mavi top var. Gözümüz kapalı bir top çekersek hangi rengin gelmesi daha olasıdır? Kırmızı toplar daha fazla olduğu için kırmızı gelmesi çok olasılıklı, mavi gelmesi az olasılıklıdır.',
      d: g => { g.title('Torbadan Top Çekme', '8 kırmızı, 2 mavi');
        g.bag(500, 470, [RED, RED, RED, RED, RED, RED, RED, RED, BLUE, BLUE], { a: g.e(.02, .15) });
        g.chip('🔴 Kırmızı: çok olasılıklı', 1150, 380, { size: 34, fill: RED, sc: g.pop(.4, .5) }); g.chip('🔵 Mavi: az olasılıklı', 1150, 500, { size: 34, fill: BLUE, sc: g.pop(.6, .7) });
        g.txt('Sayısı fazla olan → daha olası', 1150, 640, { size: 32, color: 'muted', a: g.e(.75, .85) });
      } },
    { t: 'Karşılaştırma', s: 'İki torbayı karşılaştıralım. Birinci torbada üç yeşil, yedi sarı top var. İkinci torbada altı yeşil, dört sarı top var. Yeşil top çekmek istiyorsak hangi torbayı seçmeliyiz? İkinci torbada yeşil toplar daha fazla olduğu için ikinci torbayı seçmeliyiz.',
      d: g => { g.title('Hangi Torbayı Seçmeliyim?', 'Yeşil top çekmek istiyoruz');
        g.bag(420, 470, [GREEN, GREEN, GREEN, YEL, YEL, YEL, YEL, YEL, YEL, YEL], { a: g.e(.02, .15) }); g.txt('1. torba: 3 yeşil, 7 sarı', 420, 700, { size: 30, a: g.e(.1, .2) });
        g.bag(1180, 470, [GREEN, GREEN, GREEN, GREEN, GREEN, GREEN, YEL, YEL, YEL, YEL], { a: g.e(.2, .35) }); g.txt('2. torba: 6 yeşil, 4 sarı', 1180, 700, { size: 30, a: g.e(.3, .4) });
        g.chip('2. torba ✓', 1180, 230, { size: 40, fill: GREEN, sc: g.pop(.75, .85) });
      } },
    { t: 'Çark', s: 'Eş parçalara bölünmüş bir çark düşünelim. Altı parçadan dördü turuncu, biri mor, biri yeşil. Çark döndürüldüğünde okun turuncu gelmesi çok olasılıklıdır, mor gelmesi ise az olasılıklıdır. Daha büyük alan, daha fazla şans demektir.',
      d: g => { g.title('Çark Çevirme', 'Büyük alan = daha fazla şans');
        const rot = g.e(.1, .6) * Math.PI * 6.3, cx = 560, cy = 500, r = 250, cols = [ORNG, ORNG, ORNG, ORNG, PURP, GREEN], c = g.x;
        for (let i = 0; i < 6; i++) { c.save(); c.translate(cx, cy); c.rotate(rot); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, i * Math.PI / 3, (i + 1) * Math.PI / 3); c.closePath(); c.fillStyle = g.col(cols[i]); c.fill(); c.strokeStyle = g.c.card; c.lineWidth = 5; c.stroke(); c.restore(); }
        g.poly([[cx - 22, cy - r - 40], [cx + 22, cy - r - 40], [cx, cy - r + 10]], { fill: 'ink', fa: 1, color: 'ink', lw: 2 }); g.circ(cx, cy, 20, { fill: 'card' });
        g.chip('Turuncu: 4/6 → çok olasılıklı', 1180, 380, { size: 30, fill: ORNG, sc: g.pop(.65, .75) }); g.chip('Mor: 1/6 → az olasılıklı', 1180, 490, { size: 30, fill: PURP, sc: g.pop(.75, .85) });
      } },
    { t: 'Gerekçe göster', s: 'Bir olayın olasılığını söylerken mutlaka gerekçe gösteririz. Örneğin: Okul servisinin yağmurlu bir günde geç kalması çok olasılıklıdır, çünkü trafik yoğun olur. Gerekçeli tahminler, verilere ve mantığa dayanır. Tebrikler, bu konuyu tamamladın!',
      d: g => { g.title('Tahmin + Gerekçe', '“…, çünkü …”');
        g.card(200, 240, 1200, 200, { a: g.e(.05, .15) }); g.txt('🚌🌧️ Yağmurlu günde servisin geç kalması', 800, 310, { size: 38, w: 900, a: g.e(.08, .18) }); g.txt('→ çok olasılıklı, çünkü trafik yoğun olur.', 800, 380, { size: 34, color: 'a4', a: g.e(.3, .4) });
        for (let i = 0; i < 5; i++) g.star(560 + i * 120, 580, 44 * g.pop(.6 + i * .05, .7 + i * .05));
        g.mascot(800, 760, .7, { a: g.e(.8, .9), say: 'Harikasın!' });
      } }
    ],
    gens: [
      () => { const r = rnd(1, 9), b = 10 - r; if (r === b) return null; return { type: 'mc', q: `Bir torbada ${r} kırmızı ve ${b} mavi top var. Rastgele çekilen topun hangi renkte olması daha olasıdır?`, vis: g => g.bag(400, 210, Array(r).fill(RED).concat(Array(b).fill(BLUE))), choices: ['Kırmızı', 'Mavi'], answer: r > b ? 'Kırmızı' : 'Mavi', explain: `${r > b ? 'Kırmızı' : 'Mavi'} toplar daha fazla (${Math.max(r, b)} > ${Math.min(r, b)}).` }; },
      () => { const g1 = rnd(2, 8), g2 = rnd(2, 8); if (g1 === g2) return null; return { type: 'mc', q: `1. torbada ${g1} yeşil ${10 - g1} sarı, 2. torbada ${g2} yeşil ${10 - g2} sarı top var. Yeşil top çekmek için hangi torba seçilmelidir?`, choices: ['1. torba', '2. torba'], answer: g1 > g2 ? '1. torba' : '2. torba', explain: 'Toplam top sayıları eşit; yeşil topu fazla olan torba seçilmelidir.' }; },
      () => { const k = rnd(1, 5); return { type: 'mc', q: `6 eş parçalı bir çarkın ${k} parçası kırmızı, diğerleri beyazdır. Okun kırmızıda durması nasıl bir olaydır?`, choices: ['Az olasılıklı', 'Eşit olasılıklı', 'Çok olasılıklı'], answer: k < 3 ? 'Az olasılıklı' : k === 3 ? 'Eşit olasılıklı' : 'Çok olasılıklı', explain: `${k}/6 ${k < 3 ? '1/2\'den küçük' : k === 3 ? '1/2\'ye eşit' : '1/2\'den büyük'}.` }; },
      () => ({ type: 'mc', q: 'Bir zar atıldığında hangisinin gelmesi daha olasıdır?', choices: ['Çift sayı (2, 4, 6)', 'Sadece 6'], answer: 'Çift sayı (2, 4, 6)', explain: 'Çift sayı 3 durumda, 6 ise yalnızca 1 durumda gelir.' }),
      () => { const items = [['Ocak ayında Kars\'ta kar yağması', 'Çok olasılıklı'], ['Bir öğrencinin aynı gün hem doğum günü hem de bayram olması', 'Az olasılıklı'], ['Kalabalık bir sınıfta en az bir öğrencinin gözlüklü olması', 'Çok olasılıklı'], ['Rastgele seçilen bir ayın şubat olması', 'Az olasılıklı']]; const [q, a] = pick(items);
        return { type: 'mc', q: `“${q}” nasıl bir olaydır?`, choices: ['Az olasılıklı', 'Çok olasılıklı'], answer: a, explain: `Mantıksal olarak düşünüldüğünde: ${a.toLowerCase()}.` }; }
    ] }
  ]
});
