/* ===== 2. Tema: İşlemlerle Cebirsel Düşünme ===== */
/* terazi */
G.prototype.balance = function (cx, cy, tilt, left, right, o = {}) {
  const a = o.a ?? 1, L = 360, c = this.x;
  this.poly([[cx - 60, cy + 260], [cx + 60, cy + 260], [cx, cy]], { fill: 'muted', fa: .5, color: 'muted', lw: 4, a });
  const dx = Math.cos(tilt) * L, dy = Math.sin(tilt) * L;
  const lx = cx - dx, ly = cy - dy, rx = cx + dx, ry = cy + dy;
  this.line(lx, ly, rx, ry, { lw: 10, color: 'ink', a }); this.circ(cx, cy, 12, { fill: 'a2', a });
  [[lx, ly, left], [rx, ry, right]].forEach(([x, y, items]) => {
    this.line(x, y, x - 110, y + 120, { lw: 2, color: 'muted', a }); this.line(x, y, x + 110, y + 120, { lw: 2, color: 'muted', a });
    this.rr(x - 140, y + 120, 280, 16, 8, { fill: 'ink', a });
    const w = 74, gap = 8, tot = items.length * (w + gap) - gap;
    items.forEach((it, i) => { const ia = (it.a ?? 1) * a; const bx = x - tot / 2 + i * (w + gap), by = y + 120 - 74 - (it.dy || 0);
      this.rr(bx, by, w, 72, 12, { fill: it.c || 'a1', a: ia }); this.txt(it.t, bx + w / 2, by + 38, { size: it.t.length > 2 ? 26 : 38, color: '#ffffff', a: ia }); });
  });
};
/* akış şeması şekilleri */
G.prototype.fshape = function (type, x, y, w, h, text, o = {}) {
  const a = o.a ?? 1, col = o.color || 'a1';
  if (type === 'oval') this.rr(x - w / 2, y - h / 2, w, h, h / 2, { fill: col, a });
  else if (type === 'rect') this.rr(x - w / 2, y - h / 2, w, h, 6, { fill: col, a });
  else if (type === 'para') this.poly([[x - w / 2 + 24, y - h / 2], [x + w / 2 + 24, y - h / 2], [x + w / 2 - 24, y + h / 2], [x - w / 2 - 24, y + h / 2]], { fill: col, fa: 1, color: col, lw: 2, a });
  else if (type === 'dia') this.poly([[x, y - h / 2], [x + w / 2, y], [x, y + h / 2], [x - w / 2, y]], { fill: col, fa: 1, color: col, lw: 2, a });
  if (text) this.txt(text, x, y + 2, { size: o.size || 28, color: '#ffffff', a, maxW: w - 20 });
};

THEMES.push({
  id: 't2', no: 2, name: 'İşlemlerle Cebirsel Düşünme', icon: '⚖️', color: 'a2',
  desc: 'Eşitliğin korunumu, işlem özellikleri, işlem önceliği, örüntüler ve algoritmalar.',
  lessons: [
  /* ---------- 2.1 ---------- */
  { id: 't2l1', code: 'MAT.5.2.1', title: 'Eşitliğin Korunumu',
    goal: 'Eşitliğin iki tarafına aynı işlem yapıldığında eşitliğin korunduğunu keşfederiz.',
    scenes: [
    { t: 'Eşitlik bir terazidir', s: 'Eşittir işareti, iki tarafın aynı değere sahip olduğunu gösterir. Bunu bir terazi gibi düşünebiliriz. Sol kefede üç ve beş, sağ kefede sekiz var. Üç artı beş, sekize eşit olduğu için terazi dengededir.',
      d: g => { g.title('Eşitlik = Denge', '3 + 5 = 8');
        const sw = Math.sin(g.time * 2) * .01 * (1 - g.e(.1, .3));
        g.balance(800, 330, sw, [{ t: '3', c: 'a1' }, { t: '5', c: 'a1' }], [{ t: '8', c: 'a2' }], { a: g.e(0, .1) });
        g.txt('3 + 5  =  8', 800, 760, { size: 64, w: 900, a: g.e(.4, .5) });
        g.chip('Dengede ✓', 800, 220, { size: 34, fill: 'a4', sc: g.pop(.6, .7) });
      } },
    { t: 'İki tarafa ekleme', s: 'Şimdi sadece sol kefeye iki ekleyelim. Terazi sola yatar, denge bozulur! Dengeyi yeniden kurmak için sağ kefeye de iki eklemeliyiz. Üç artı beş artı iki, sekiz artı ikiye eşittir. Eşitliğin iki tarafına aynı sayıyı eklersek eşitlik korunur.',
      d: g => { g.title('İki Tarafa Aynı Sayıyı Ekle', 'Eşitlik korunur');
        const addL = g.e(.15, .25), addR = g.e(.5, .6); const tilt = -.12 * addL * (1 - addR);
        g.balance(800, 330, tilt, [{ t: '3' }, { t: '5' }, { t: '+2', c: 'a3', a: addL, dy: (1 - addL) * 120 }], [{ t: '8', c: 'a2' }, { t: '+2', c: 'a3', a: addR, dy: (1 - addR) * 120 }]);
        g.txt('3 + 5 + 2  =  8 + 2', 800, 740, { size: 56, w: 900, a: g.e(.62, .72) });
        g.txt('10 = 10', 800, 820, { size: 40, color: 'a4', a: g.e(.75, .85) });
        g.chip('Denge bozuldu!', 450, 220, { size: 30, fill: 'a3', sc: addL > .5 && addR < .5 ? 1 : 0 });
      } },
    { t: 'İki taraftan çıkarma', s: 'Aynı şey çıkarma için de geçerlidir. On iki eşittir yedi artı beş. Her iki taraftan da beş çıkaralım. On iki eksi beş, yedi eder. Yedi artı beş eksi beş de yedi eder. Eşitlik yine korunur.',
      d: g => { g.title('İki Taraftan Aynı Sayıyı Çıkar', 'Eşitlik korunur');
        const r = g.e(.3, .5);
        g.balance(800, 330, 0, [{ t: '12', c: 'a2' }], [{ t: '7' }, { t: '5', c: 'a3', a: 1 - r, dy: r * 120 }]);
        g.txt('12 − 5  =  7 + 5 − 5', 800, 740, { size: 56, w: 900, a: g.e(.5, .62) });
        g.txt('7 = 7', 800, 820, { size: 40, color: 'a4', a: g.e(.7, .8) });
      } },
    { t: 'Çarpma ve bölme', s: 'Eşitliğin iki tarafını aynı sayıyla çarparsak ya da aynı sayıya bölersek de eşitlik korunur. Dört artı iki eşittir altı. İki tarafı üçle çarpalım: on sekiz eşittir on sekiz. Yirmi dört eşittir altı çarpı dört. İki tarafı ikiye bölelim: on iki eşittir on iki.',
      d: g => { g.title('Çarpma ve Bölmede de Korunur', 'İki taraf aynı sayıyla çarpılır veya bölünür');
        g.card(150, 220, 1300, 240, { a: g.e(.02, .1) }); g.card(150, 520, 1300, 240, { a: g.e(.45, .55) });
        g.txt('4 + 2  =  6', 800, 290, { size: 54, w: 900, a: g.e(.05, .15) });
        g.txt('(4 + 2) × 3  =  6 × 3', 800, 370, { size: 46, color: 'a1', a: g.e(.2, .3) }); g.txt('18 = 18 ✓', 800, 430, { size: 36, color: 'a4', a: g.e(.32, .4) });
        g.txt('24  =  6 × 4', 800, 590, { size: 54, w: 900, a: g.e(.5, .6) });
        g.txt('24 ÷ 2  =  (6 × 4) ÷ 2', 800, 670, { size: 46, color: 'a2', a: g.e(.65, .75) }); g.txt('12 = 12 ✓', 800, 730, { size: 36, color: 'a4', a: g.e(.78, .88) });
      } },
    { t: 'Bilinmeyeni bulma', s: 'Bu kuralı bilinmeyen sayıyı bulmak için kullanabiliriz. Kutu artı dört, ona eşit. Her iki taraftan dört çıkaralım. Sol tarafta yalnızca kutu kalır, sağ tarafta altı. Demek ki kutunun değeri altıdır.',
      d: g => { g.title('Bilinmeyeni Bulalım', '□ + 4 = 10');
        const r = g.e(.35, .55);
        g.balance(800, 320, 0, [{ t: '□', c: 'a3' }, { t: '4', a: 1 - r, dy: r * 120 }], [{ t: '6', c: 'a2', a: g.e(.55, .65) }, { t: '4', a: 1 - r, dy: r * 120 }]);
        g.txt('□ + 4 − 4  =  10 − 4', 800, 730, { size: 54, w: 900, a: g.e(.3, .45) });
        g.chip('□ = 6', 800, 820, { size: 50, fill: 'a4', sc: g.pop(.7, .8) });
      } }
    ],
    gens: [
      () => { const x = rnd(3, 60), a = rnd(2, 40); return { type: 'input', q: `□ + ${a} = ${x + a}   □ kaçtır?`, answer: String(x), num: true, explain: `Her iki taraftan ${a} çıkarırız: □ = ${x + a} − ${a} = ${x}.` }; },
      () => { const x = rnd(15, 80), a = rnd(2, x - 2); return { type: 'input', q: `□ − ${a} = ${x - a}   □ kaçtır?`, answer: String(x), num: true, explain: `Her iki tarafa ${a} ekleriz: □ = ${x - a} + ${a} = ${x}.` }; },
      () => { const x = rnd(2, 12), a = rnd(2, 9); return { type: 'input', q: `□ × ${a} = ${x * a}   □ kaçtır?`, answer: String(x), num: true, explain: `Her iki tarafı ${a}'ya böleriz: □ = ${x * a} ÷ ${a} = ${x}.` }; },
      () => { const a = rnd(5, 20), b = rnd(3, 15), k = rnd(2, 6); const c = a + b; const right = `${a} + ${b} − ${k} = ${c} − ${k}`;
        return { type: 'mc', q: `${a} + ${b} = ${c} eşitliğinin her iki tarafından ${k} çıkarılırsa hangi eşitlik elde edilir?`, choices: shuffle([right, `${a} + ${b} − ${k} = ${c}`, `${a} + ${b} = ${c} − ${k}`, `${a} − ${k} + ${b} = ${c} + ${k}`]), answer: right, explain: 'Eşitliğin korunması için aynı sayı iki taraftan da çıkarılır.' }; },
      () => { const a = rnd(3, 9), x = rnd(2, 9); return { type: 'input', q: `Terazi dengededir. Sol kefede ${a} ve □, sağ kefede ${a + x} var. □ kaçtır?`, vis: g => { g.x.save(); g.x.translate(400, 30); g.x.scale(.75, .75); g.balance(0, 100, 0, [{ t: String(a) }, { t: '□', c: 'a3' }], [{ t: String(a + x), c: 'a2' }]); g.x.restore(); }, answer: String(x), num: true, explain: `${a} + □ = ${a + x} → □ = ${x}` }; }
    ] },

  /* ---------- 2.2 ---------- */
  { id: 't2l2', code: 'MAT.5.2.1', title: 'Değişme, Birleşme ve Dağılma Özellikleri',
    goal: 'Toplama ve çarpmanın özelliklerini keşfeder, zihinden işlemde kullanırız.',
    scenes: [
    { t: 'Toplamada değişme', s: 'Toplamada sayıların yerini değiştirmek sonucu değiştirmez. Üç artı beş sekiz eder, beş artı üç de sekiz eder. Buna toplama işleminin değişme özelliği denir.',
      d: g => { g.title('Değişme Özelliği – Toplama', 'a + b = b + a');
        const sw = g.e(.3, .55, 'inout');
        for (let i = 0; i < 3; i++) g.circ(380 + i * 80 + sw * 400, 360, 30, { fill: 'a1', a: g.e(.02, .1) });
        for (let i = 0; i < 5; i++) g.circ(660 + i * 80 - sw * 280, 360, 30, { fill: 'a2', a: g.e(.02, .1) });
        g.txt(sw < .5 ? '3 + 5 = 8' : '5 + 3 = 8', 800, 520, { size: 64, w: 900 });
        g.chip('Sonuç değişmedi!', 800, 680, { size: 40, fill: 'a4', sc: g.pop(.65, .75) });
      } },
    { t: 'Çarpmada değişme', s: 'Çarpmada da değişme özelliği vardır. Dört sıra ve her sırada altı kare yirmi dört kare eder. Şekli döndürürsek altı sıra ve her sırada dört kare olur. Yine yirmi dört kare! Dört çarpı altı, altı çarpı dörde eşittir.',
      d: g => { g.title('Değişme Özelliği – Çarpma', '4 × 6 = 6 × 4');
        const r = g.e(.35, .6, 'inout'); g.x.save(); g.x.translate(560, 470); g.x.rotate(r * Math.PI / 2);
        g.unitGrid(-180, -120, 6, 4, 60, { t: g.e(.02, .2), color: 'a1' }); g.x.restore();
        g.txt(r < .5 ? '4 sıra × 6 = 24' : '6 sıra × 4 = 24', 1150, 400, { size: 54, w: 900 });
        g.txt('4 × 6 = 6 × 4', 1150, 520, { size: 50, color: 'a1', a: g.e(.7, .8) });
      } },
    { t: 'Birleşme özelliği', s: 'Üç sayıyı toplarken ya da çarparken hangi ikisini önce gruplandırdığımız sonucu değiştirmez. Buna birleşme özelliği denir. İki artı üç, sonra artı yedi on iki eder. İki artı, üç artı yedi de on iki eder. Akıllıca gruplamak işimizi kolaylaştırır: yirmi beş çarpı dört yüz eder, sonra yediyle çarparsak yedi yüz.',
      d: g => { g.title('Birleşme Özelliği', '(a + b) + c = a + (b + c)');
        g.txt('(2 + 3) + 7', 450, 300, { size: 56, w: 900, a: g.e(.05, .15) }); g.txt('= 5 + 7 = 12', 450, 380, { size: 44, color: 'a1', a: g.e(.15, .25) });
        g.txt('2 + (3 + 7)', 1150, 300, { size: 56, w: 900, a: g.e(.25, .35) }); g.txt('= 2 + 10 = 12', 1150, 380, { size: 44, color: 'a2', a: g.e(.35, .45) });
        g.txt('=', 800, 300, { size: 64, a: g.e(.45, .5) });
        g.card(300, 500, 1000, 230, { a: g.e(.55, .62) });
        g.txt('(25 × 4) × 7  =  100 × 7  =  700', 800, 580, { size: 48, w: 900, a: g.e(.6, .72) });
        g.txt('Kolay grupları bul: 25 × 4 = 100', 800, 670, { size: 34, color: 'muted', a: g.e(.75, .85) });
      } },
    { t: 'Dağılma özelliği', s: 'Çarpmanın toplama üzerine dağılma özelliği çok kullanışlıdır. Altı çarpı on üçü düşünelim. On üçü on ve üç olarak ayıralım. Altı çarpı on, altmış; altı çarpı üç, on sekiz. Toplarsak yetmiş sekiz. Yani altı çarpı on artı üç, altı çarpı on artı altı çarpı üçe eşittir.',
      d: g => { g.title('Dağılma Özelliği', 'a × (b + c) = a × b + a × c');
        const sp = 30 * g.e(.3, .45), cell = 46;
        g.unitGrid(150, 230, 10, 6, cell, { t: g.e(.05, .25), color: 'a1' }); g.unitGrid(150 + 10 * cell + sp, 230, 3, 6, cell, { t: g.e(.15, .3), color: 'a2' });
        g.txt('10', 150 + 5 * cell, 205, { size: 32, a: g.e(.3, .4) }); g.txt('3', 150 + 11.5 * cell + sp, 205, { size: 32, a: g.e(.3, .4) }); g.txt('6', 120, 230 + 3 * cell, { size: 32, a: g.e(.05, .15) });
        g.txt('6 × 10 = 60', 150 + 5 * cell, 560, { size: 38, color: 'a1', a: g.e(.45, .55) }); g.txt('6 × 3 = 18', 150 + 11.5 * cell + sp, 610, { size: 38, color: 'a2', a: g.e(.55, .65) });
        g.txt('6 × (10 + 3)', 1250, 330, { size: 50, w: 900, a: g.e(.6, .68) }); g.txt('= 6 × 10 + 6 × 3', 1250, 410, { size: 44, a: g.e(.68, .76) }); g.txt('= 60 + 18 = 78', 1250, 490, { size: 50, color: 'a4', w: 900, a: g.e(.78, .88) });
      } },
    { t: 'Çıkarma üzerine dağılma', s: 'Çarpma, çıkarma üzerine de dağılır. Yedi çarpı doksan sekizi zihinden hesaplayalım. Doksan sekiz, yüz eksi ikidir. Yedi çarpı yüz yedi yüz, yedi çarpı iki on dört. Yedi yüzden on dört çıkarırsak altı yüz seksen altı buluruz.',
      d: g => { g.title('Çıkarma Üzerine Dağılma', 'Zihinden işlem kolaylığı');
        g.txt('7 × 98 = ?', 800, 260, { size: 70, w: 900, a: g.e(.02, .1) });
        g.txt('= 7 × (100 − 2)', 800, 380, { size: 54, color: 'a1', a: g.e(.2, .32) });
        g.txt('= 7 × 100 − 7 × 2', 800, 480, { size: 54, color: 'a2', a: g.e(.4, .52) });
        g.txt('= 700 − 14', 800, 580, { size: 54, a: g.e(.6, .7) });
        g.chip('= 686', 800, 700, { size: 60, fill: 'a4', sc: g.pop(.78, .88) });
      } },
    { t: 'Her işlemde geçerli mi?', s: 'Peki bu özellikler her işlemde geçerli mi? Hayır! Sekiz eksi üç beş eder ama üç eksi sekizi doğal sayılarla yapamayız. On iki bölü dört üç eder ama dört bölü on iki aynı sonucu vermez. Değişme ve birleşme özellikleri yalnızca toplama ve çarpmada geçerlidir.',
      d: g => { g.title('Çıkarma ve Bölmede Değişme Yok!', 'Dikkat edilmesi gereken durum');
        g.card(150, 230, 600, 400, { a: g.e(.05, .15) }); g.card(850, 230, 600, 400, { a: g.e(.35, .45) });
        g.txt('8 − 3 = 5', 450, 330, { size: 54, w: 900, a: g.e(.08, .18) }); g.txt('3 − 8 = ?', 450, 450, { size: 54, w: 900, color: 'a3', a: g.e(.18, .28) }); g.txt('≠', 450, 550, { size: 70, color: 'a3', a: g.e(.28, .35) });
        g.txt('12 ÷ 4 = 3', 1150, 330, { size: 54, w: 900, a: g.e(.4, .5) }); g.txt('4 ÷ 12 ≠ 3', 1150, 450, { size: 54, w: 900, color: 'a3', a: g.e(.5, .6) }); g.txt('≠', 1150, 550, { size: 70, color: 'a3', a: g.e(.6, .65) });
        g.chip('Değişme ve birleşme: sadece + ve ×', 800, 740, { size: 38, fill: 'a1', sc: g.pop(.78, .88) });
      } }
    ],
    gens: [
      () => { const items = [['17 + 25 = 25 + 17', 'Toplamada değişme'], ['8 × 13 = 13 × 8', 'Çarpmada değişme'], ['(6 + 9) + 1 = 6 + (9 + 1)', 'Toplamada birleşme'], ['(5 × 2) × 9 = 5 × (2 × 9)', 'Çarpmada birleşme'], ['4 × (10 + 7) = 4 × 10 + 4 × 7', 'Dağılma']]; const [e, r] = pick(items);
        return { type: 'mc', q: `${e} eşitliğinde hangi özellik kullanılmıştır?`, choices: shuffle(['Toplamada değişme', 'Çarpmada değişme', 'Toplamada birleşme', 'Çarpmada birleşme', 'Dağılma'].filter(x => x !== r)).slice(0, 3).concat(r).sort(), answer: r, explain: `${e} → ${r} özelliği.` }; },
      () => { const a = rnd(3, 9), b = rnd(1, 9); return { type: 'input', q: `${a} × (10 + □) = ${a * 10} + ${a * b}   □ kaçtır?`, answer: String(b), num: true, explain: `${a} × □ = ${a * b} olmalı, □ = ${b}.` }; },
      () => { const a = rnd(3, 9), b = pick([101, 102, 103, 99, 98, 21, 19]); return { type: 'input', q: `Dağılma özelliğini kullanarak zihinden hesapla: ${a} × ${b} = ?`, answer: String(a * b), num: true, explain: `${a} × ${b} = ${a} × ${b > 100 || b === 21 ? (b > 100 ? '(100 + ' + (b - 100) + ')' : '(20 + 1)') : (b > 50 ? '(100 − ' + (100 - b) + ')' : '(20 − 1)')} = ${a * b}` }; },
      () => { const a = rnd(10, 30), b = rnd(2, 9); const wrong = `${a} − ${b} = ${b} − ${a}`;
        return { type: 'mc', q: 'Aşağıdaki eşitliklerden hangisi yanlıştır?', choices: shuffle([wrong, `${a} + ${b} = ${b} + ${a}`, `${a} × ${b} = ${b} × ${a}`, `(${a} + ${b}) + 1 = ${a} + (${b} + 1)`]), answer: wrong, explain: 'Çıkarma işleminde değişme özelliği yoktur.' }; },
      () => { const n = pick([4, 5, 2]), m = n === 4 ? 25 : n === 5 ? 20 : 50, k = rnd(3, 9); return { type: 'input', q: `Birleşme özelliğini kullanarak hesapla: ${m} × ${k} × ${n} = ?`, answer: String(m * k * n), num: true, explain: `(${m} × ${n}) × ${k} = ${m * n} × ${k} = ${m * n * k}` }; }
    ] },

  /* ---------- 2.3 ---------- */
  { id: 't2l3', code: 'MAT.5.2.2', title: 'İşlem Önceliği ve Kare–Küp',
    goal: 'Parantez, üslü ifade, çarpma-bölme, toplama-çıkarma sırasını uygularız.',
    scenes: [
    { t: 'Neden kurala ihtiyaç var?', s: 'Dört artı üç çarpı beş işlemini iki arkadaş farklı yaptı. Ali önce toplayıp otuz beş buldu. Ayşe önce çarpıp on dokuz buldu. Hangisi doğru? Herkesin aynı sonucu bulması için işlem önceliği kuralları vardır. Doğru cevap on dokuzdur.',
      d: g => { g.title('İşlem Önceliği', '4 + 3 × 5 = ?');
        g.txt('4 + 3 × 5', 800, 250, { size: 76, w: 900, a: g.e(.02, .1) });
        g.card(170, 340, 560, 300, { a: g.e(.15, .25) }); g.txt('Ali', 450, 390, { size: 36, color: 'muted', a: g.e(.15, .25) }); g.txt('7 × 5 = 35', 450, 490, { size: 50, w: 900, a: g.e(.2, .3) });
        g.card(870, 340, 560, 300, { a: g.e(.3, .4) }); g.txt('Ayşe', 1150, 390, { size: 36, color: 'muted', a: g.e(.3, .4) }); g.txt('4 + 15 = 19', 1150, 490, { size: 50, w: 900, a: g.e(.35, .45) });
        g.txt('✗', 450, 590, { size: 70, color: 'a3', a: g.e(.8, .88) }); g.txt('✓', 1150, 590, { size: 70, color: 'a4', a: g.e(.8, .88) });
        g.chip('Önce çarpma!', 800, 760, { size: 40, fill: 'a1', sc: g.pop(.85, .95) });
      } },
    { t: 'Öncelik sırası', s: 'İşlem önceliği sırası şöyledir. Birinci olarak parantez içindeki işlemler yapılır. İkinci olarak üslü ifadeler, yani kare ve küpler hesaplanır. Üçüncü olarak çarpma ve bölme, soldan sağa doğru yapılır. En son toplama ve çıkarma, yine soldan sağa doğru yapılır.',
      d: g => { g.title('İşlem Önceliği Sırası', 'Merdiveni yukarıdan aşağı in');
        [['1', '( ) Parantez', 'a3'], ['2', 'Üslü ifade: 3², 2³', 'a2'], ['3', '× ÷  soldan sağa', 'a1'], ['4', '+ −  soldan sağa', 'a4']].forEach(([n, t, c], i) => {
          const s = g.e(.08 + i * .18, .2 + i * .18), x = 220 + i * 230, y = 220 + i * 140;
          g.rr(x, y, 760 * s, 110, 20, { fill: c, a: s }); g.txt(n, x + 55, y + 57, { size: 56, color: '#ffffff', a: s, w: 900 }); g.txt(t, x + 110, y + 57, { size: 40, color: '#ffffff', align: 'left', a: s }); });
      } },
    { t: 'Kare ve küp', s: 'Bir sayının kendisiyle çarpımına o sayının karesi denir. Üçün karesi, üç çarpı üç, dokuz eder. Bunu kenarı üç birim olan bir kare gibi düşünebiliriz. Bir sayının kendisiyle üç kez çarpımına ise küpü denir. İkinin küpü, iki çarpı iki çarpı iki, sekiz eder: kenarı iki birim olan bir küp.',
      d: g => { g.title('Kare ve Küp', 'Üslü ifadeler');
        g.unitGrid(200, 270, 3, 3, 90, { t: g.e(.05, .3), color: 'a1' });
        g.txt('3² = 3 × 3 = 9', 335, 620, { size: 50, w: 900, color: 'a1', a: g.e(.25, .35) }); g.txt('“üçün karesi”', 335, 690, { size: 32, color: 'muted', a: g.e(.3, .4) });
        const cube = (x, y, s, col, a) => { const d = s * .5; g.poly([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], { fill: col, fa: .85, color: 'ink', lw: 3, a }); g.poly([[x, y], [x + d, y - d], [x + s + d, y - d], [x + s, y]], { fill: col, fa: .55, color: 'ink', lw: 3, a }); g.poly([[x + s, y], [x + s + d, y - d], [x + s + d, y + s - d], [x + s, y + s]], { fill: col, fa: .35, color: 'ink', lw: 3, a }); };
        const cs = 110; const order = [[1, 1, 0], [0, 1, 0], [1, 1, 1], [0, 1, 1], [1, 0, 0], [0, 0, 0], [1, 0, 1], [0, 0, 1]];
        order.sort((p, q) => (q[2] - p[2]) || (q[1] - p[1]) || (p[0] - q[0])).forEach(([i, j, k], n) => cube(980 + i * cs + k * cs * .5, 300 + j * cs - k * cs * .5 + 60, cs, 'a2', g.e(.45 + n * .03, .5 + n * .03)));
        g.txt('2³ = 2 × 2 × 2 = 8', 1180, 620, { size: 50, w: 900, color: 'a2', a: g.e(.7, .8) }); g.txt('“ikinin küpü”', 1180, 690, { size: 32, color: 'muted', a: g.e(.75, .85) });
      } },
    { t: 'Adım adım çözüm', s: 'Yirmi eksi on iki bölü dört çarpı iki artı üçün karesi işlemini adım adım yapalım. Parantez yok. Önce üslü ifade: üçün karesi dokuz. Sonra soldan sağa bölme ve çarpma: on iki bölü dört üç, üç çarpı iki altı. En son soldan sağa çıkarma ve toplama: yirmi eksi altı on dört, on dört artı dokuz yirmi üç.',
      d: g => { g.title('Adım Adım Çözüm', '20 − 12 ÷ 4 × 2 + 3²');
        const steps = [['20 − 12 ÷ 4 × 2 + 3²', ''], ['20 − 12 ÷ 4 × 2 + 9', 'üslü: 3² = 9'], ['20 − 3 × 2 + 9', 'bölme: 12 ÷ 4 = 3'], ['20 − 6 + 9', 'çarpma: 3 × 2 = 6'], ['14 + 9', 'çıkarma: 20 − 6 = 14'], ['23', 'toplama: 14 + 9 = 23']];
        steps.forEach(([e, n], i) => { const a = g.e(i * .15, .1 + i * .15), y = 220 + i * 105;
          g.txt(e, 640, y, { size: 50, w: 900, a, color: i === 5 ? 'a4' : 'ink' }); if (n) g.txt(n, 1080, y, { size: 32, color: ['', 'a2', 'a1', 'a1', 'a4', 'a4'][i], align: 'left', a }); });
      } },
    { t: 'Problemden sayı cümlesine', s: 'Günlük hayatta da işlem önceliğini kullanırız. Zeynep tanesi yirmi beş lira olan üç defter ve tanesi on lira olan iki kalem aldı. Ödediği parayı tek bir sayı cümlesiyle yazalım: üç çarpı yirmi beş artı iki çarpı on. Önce çarpmalar: yetmiş beş ve yirmi. Sonra toplama: doksan beş lira.',
      d: g => { g.title('Problemden Sayı Cümlesine', 'Önce çarpmalar, sonra toplama');
        for (let i = 0; i < 3; i++) { g.rr(200 + i * 130, 260, 100, 130, 10, { fill: 'a1', a: g.e(.05 + i * .04, .1 + i * .04) }); g.txt('25 TL', 250 + i * 130, 420, { size: 26, a: g.e(.05 + i * .04, .1 + i * .04) }); }
        for (let i = 0; i < 2; i++) { g.rr(720 + i * 110, 250, 26, 150, 8, { fill: 'a2', a: g.e(.18 + i * .04, .24 + i * .04) }); g.txt('10 TL', 733 + i * 110, 420, { size: 26, a: g.e(.18 + i * .04, .24 + i * .04) }); }
        g.txt('3 × 25 + 2 × 10', 800, 540, { size: 62, w: 900, a: g.e(.4, .5) });
        g.txt('= 75 + 20', 800, 630, { size: 50, color: 'a1', a: g.e(.6, .7) });
        g.chip('= 95 TL', 800, 740, { size: 54, fill: 'a4', sc: g.pop(.78, .88) });
      } }
    ],
    gens: [
      () => { const a = rnd(2, 20), b = rnd(2, 9), c = rnd(2, 9); return { type: 'input', q: `${a} + ${b} × ${c} = ?`, answer: String(a + b * c), num: true, explain: `Önce çarpma: ${b} × ${c} = ${b * c}, sonra ${a} + ${b * c} = ${a + b * c}.` }; },
      () => { const a = rnd(2, 12), b = rnd(2, 9), c = rnd(2, 6); return { type: 'input', q: `(${a} + ${b}) × ${c} = ?`, answer: String((a + b) * c), num: true, explain: `Önce parantez: ${a + b}, sonra × ${c} = ${(a + b) * c}.` }; },
      () => { const c = rnd(2, 6), q = rnd(2, 8), b = c * q, a = rnd(q + 1, 40); return { type: 'input', q: `${a} − ${b} ÷ ${c} = ?`, answer: String(a - q), num: true, explain: `Önce bölme: ${b} ÷ ${c} = ${q}, sonra ${a} − ${q} = ${a - q}.` }; },
      () => { const a = rnd(2, 9), b = rnd(2, 5), e = pick([2, 3]); if (e === 3 && b > 4) return null; const v = b ** e; return { type: 'input', q: `${a} × 2 + ${b}${e === 2 ? '²' : '³'} = ?`, answer: String(a * 2 + v), num: true, explain: `Önce üslü: ${b}${e === 2 ? '²' : '³'} = ${v}. Sonra çarpma: ${a} × 2 = ${a * 2}. Toplam: ${a * 2 + v}.` }; },
      () => { const n = rnd(2, 10), e = pick([2, 3]); if (e === 3 && n > 5) return null; return { type: 'input', q: `${n}${e === 2 ? '²' : '³'} ifadesinin değeri kaçtır?`, answer: String(n ** e), num: true, explain: `${Array(e).fill(n).join(' × ')} = ${n ** e}` }; },
      () => { const p = rnd(15, 40), k = rnd(2, 5), q = rnd(5, 15), m = rnd(2, 4); const right = `${k} × ${p} + ${m} × ${q}`;
        return { type: 'mc', q: `Tanesi ${p} TL olan ${k} kitap ve tanesi ${q} TL olan ${m} kalem alındı. Ödenen tutarı gösteren sayı cümlesi hangisidir?`, choices: shuffle([right, `(${k} + ${p}) × (${m} + ${q})`, `${k} + ${p} × ${m} + ${q}`, `${k} × ${p} × ${m} × ${q}`]), answer: right, explain: `Kitaplar ${k} × ${p}, kalemler ${m} × ${q}; toplamı: ${right} = ${k * p + m * q} TL.` }; }
    ] },

  /* ---------- 2.4 ---------- */
  { id: 't2l4', code: 'MAT.5.2.3', title: 'Sayı ve Şekil Örüntüleri',
    goal: 'Örüntünün kuralını bulur, istenen adımdaki terimi hesaplarız.',
    scenes: [
    { t: 'Örüntü nedir?', s: 'Belirli bir kurala göre devam eden dizilere örüntü denir. Şekillerle örüntü oluşturabiliriz: daire, üçgen, kare, sonra yine daire, üçgen, kare. Sayılarla da örüntü oluşturabiliriz: üç, yedi, on bir, on beş. Peki sonraki sayı ne olmalı?',
      d: g => { g.title('Örüntü Nedir?', 'Bir kurala göre devam eden diziler');
        for (let i = 0; i < 8; i++) { const a = g.e(.03 + i * .04, .08 + i * .04), x = 230 + i * 160, y = 330, t = i % 3;
          if (t === 0) g.circ(x, y, 50, { fill: 'a1', a }); else if (t === 1) g.poly([[x, y - 55], [x + 55, y + 45], [x - 55, y + 45]], { fill: 'a2', fa: 1, color: 'a2', a }); else g.rr(x - 48, y - 48, 96, 96, 8, { fill: 'a4', a }); }
        g.txt('?', 230 + 8 * 160, 330, { size: 80, color: 'a3', a: g.e(.35, .4) });
        [3, 7, 11, 15].forEach((v, i) => g.chip(String(v), 330 + i * 230, 600, { size: 54, fill: 'a1', sc: g.pop(.5 + i * .06, .6 + i * .06) }));
        g.chip('?', 330 + 4 * 230, 600, { size: 54, fill: 'a3', sc: g.pop(.8, .9) });
      } },
    { t: 'Kuralı bulma', s: 'Kuralı bulmak için ardışık terimler arasındaki farka bakalım. Üçten yediye dört artmış. Yediden on bire dört, on birden on beşe yine dört. Kural: her adımda dört eklenir. O halde sonraki terim on beş artı dört, on dokuzdur.',
      d: g => { g.title('Kuralı Bul', 'Ardışık terimler arasındaki fark');
        const v = [3, 7, 11, 15, 19];
        v.forEach((n, i) => { g.chip(String(n), 280 + i * 260, 380, { size: 58, fill: i === 4 ? 'a4' : 'a1', sc: i === 4 ? g.pop(.75, .85) : 1 });
          if (i < 4) { const a = g.e(.15 + i * .13, .25 + i * .13); g.x.save(); g.x.globalAlpha = a; g.x.strokeStyle = g.c.a2; g.x.lineWidth = 5; g.x.beginPath(); g.x.arc(410 + i * 260, 330, 110, Math.PI * 1.15, Math.PI * 1.85); g.x.stroke(); g.x.restore(); g.txt('+4', 410 + i * 260, 190, { size: 40, color: 'a2', a }); } });
        g.txt('Kural: her adımda 4 eklenir', 800, 600, { size: 46, a: g.e(.65, .75) });
      } },
    { t: 'Adım ile terim ilişkisi', s: 'Onuncu terimi bulmak için tek tek saymak yerine adım numarası ile terim arasındaki ilişkiyi buluruz. Birinci adımda üç, ikinci adımda yedi, üçüncü adımda on bir. Her terim, adım sayısının dört katının bir eksiği. Kontrol edelim: dört çarpı üç eksi bir, on bir. Doğru! Onuncu terim: dört çarpı on eksi bir, otuz dokuz.',
      d: g => { g.title('Adım – Terim İlişkisi', 'Terim = 4 × adım − 1');
        const rows = [['Adım', '1', '2', '3', '4', '5', '…', '10'], ['Terim', '3', '7', '11', '15', '19', '…', '39']];
        g.table(220, 230, [200, 140, 140, 140, 140, 140, 100, 160], 100, rows, { a: g.e(.02, .12), size: 40, hi: (j, i) => (i === 7 && j === 1 && g.p > .82) ? 'a4' : null });
        g.txt('4 × 1 − 1 = 3', 450, 520, { size: 40, a: g.e(.25, .35) }); g.txt('4 × 2 − 1 = 7', 800, 520, { size: 40, a: g.e(.32, .42) }); g.txt('4 × 3 − 1 = 11 ✓', 1170, 520, { size: 40, color: 'a4', a: g.e(.5, .6) });
        g.chip('10. terim: 4 × 10 − 1 = 39', 800, 680, { size: 44, fill: 'a1', sc: g.pop(.78, .88) });
      } },
    { t: 'Şekil örüntüsü', s: 'Şimdi kibrit çöplerinden kareler oluşturalım. Bir kare için dört çöp, iki kare için yedi çöp, üç kare için on çöp gerekiyor. Her yeni kare için üç çöp ekleniyor. Kuralı şöyle yazabiliriz: çöp sayısı, kare sayısının üç katının bir fazlası.',
      d: g => { g.title('Şekil Örüntüsü', 'Kibrit çöpü kareler');
        const stick = (x1, y1, x2, y2, a) => { g.line(x1, y1, x2, y2, { lw: 9, color: 'a2', a }); g.circ(x2, y2, 8, { fill: 'a3', a }); };
        const sq = (x0, n, a0) => { const s = 90; for (let i = 0; i <= n; i++) stick(x0 + i * s, 380, x0 + i * s, 290, g.e(a0 + i * .02, a0 + .05 + i * .02)); for (let i = 0; i < n; i++) { stick(x0 + i * s, 290, x0 + (i + 1) * s, 290, g.e(a0 + .05, a0 + .1)); stick(x0 + i * s, 380, x0 + (i + 1) * s, 380, g.e(a0 + .05, a0 + .1)); } };
        sq(180, 1, .05); sq(450, 2, .18); sq(810, 3, .31);
        g.txt('4 çöp', 225, 450, { size: 34, a: g.e(.1, .15) }); g.txt('7 çöp', 540, 450, { size: 34, a: g.e(.23, .28) }); g.txt('10 çöp', 945, 450, { size: 34, a: g.e(.36, .41) });
        g.txt('+3', 380, 520, { size: 36, color: 'a2', a: g.e(.45, .5) }); g.txt('+3', 740, 520, { size: 36, color: 'a2', a: g.e(.5, .55) });
        g.chip('Çöp sayısı = 3 × kare sayısı + 1', 800, 680, { size: 42, fill: 'a1', sc: g.pop(.7, .8) });
      } },
    { t: 'Kuralı doğrulama', s: 'Bulduğumuz kural her adım için doğru mu? Beşinci adımı deneyelim: üç çarpı beş artı bir, on altı çöp. Şekli çizip sayarsak gerçekten on altı çöp buluruz. Kural doğrulandı! Bir kuralı farklı örneklerle sınamak, matematikçilerin en önemli alışkanlıklarından biridir.',
      d: g => { g.title('Kuralı Sına', '5. adım: 3 × 5 + 1 = 16');
        const s = 110, x0 = 525, a = g.e(.1, .5, 'lin'); let k = 0; const tot = 16;
        for (let i = 0; i <= 5; i++) { k++; g.line(x0 + i * s, 420, x0 + i * s, 310, { lw: 9, color: 'a2', a: k / tot <= a + .01 ? 1 : 0 }); }
        for (let i = 0; i < 5; i++) { k++; g.line(x0 + i * s, 310, x0 + (i + 1) * s, 310, { lw: 9, color: 'a2', a: k / tot <= a + .01 ? 1 : 0 }); k++; g.line(x0 + i * s, 420, x0 + (i + 1) * s, 420, { lw: 9, color: 'a2', a: k / tot <= a + .01 ? 1 : 0 }); }
        g.txt(String(Math.min(16, Math.round(a * 16))) + ' çöp', 800, 520, { size: 48, w: 900, a: g.e(.1, .15) });
        g.chip('Kural doğru ✓', 800, 680, { size: 46, fill: 'a4', sc: g.pop(.6, .7) });
      } }
    ],
    gens: [
      () => { const s = rnd(1, 15), d = rnd(2, 9); const t = [0, 1, 2, 3].map(i => s + i * d); return { type: 'input', q: `${t.join(', ')}, … örüntüsünde sonraki terim kaçtır?`, answer: String(s + 4 * d), num: true, explain: `Her adımda ${d} eklenir: ${t[3]} + ${d} = ${s + 4 * d}.` }; },
      () => { const s = rnd(60, 120), d = rnd(3, 12); const t = [0, 1, 2, 3].map(i => s - i * d); return { type: 'mc', q: `${t.join(', ')}, … örüntüsünün kuralı nedir?`, choices: shuffle([`Her adımda ${d} azalır`, `Her adımda ${d} artar`, `Her adımda ${d + 1} azalır`, `Her adımda 2 katına çıkar`]), answer: `Her adımda ${d} azalır`, explain: `${t[0]} − ${t[1]} = ${d}. Her adımda ${d} azalıyor.` }; },
      () => { const m = rnd(2, 6), c = rnd(-2, 4); const n = rnd(8, 20); const term = k => m * k + c; return { type: 'input', q: `Bir örüntünün ilk terimleri: ${term(1)}, ${term(2)}, ${term(3)}, ${term(4)}. Kural “terim = ${m} × adım ${c >= 0 ? '+ ' + c : '− ' + (-c)}” ise ${n}. terim kaçtır?`, answer: String(term(n)), num: true, explain: `${m} × ${n} ${c >= 0 ? '+ ' + c : '− ' + (-c)} = ${term(n)}` }; },
      () => { const n = rnd(4, 9); return { type: 'input', q: `Kibrit çöplerinden yan yana kareler yapılıyor (1 kare: 4, 2 kare: 7, 3 kare: 10 çöp). ${n} kare için kaç çöp gerekir?`, vis: g => { const s = 70; for (let k = 0; k < 3; k++) { const x0 = 40 + [0, 120, 320][k], n2 = k + 1; for (let i = 0; i <= n2; i++) g.line(x0 + i * s, 280, x0 + i * s, 210, { lw: 7, color: 'a2' }); for (let i = 0; i < n2; i++) { g.line(x0 + i * s, 210, x0 + (i + 1) * s, 210, { lw: 7, color: 'a2' }); g.line(x0 + i * s, 280, x0 + (i + 1) * s, 280, { lw: 7, color: 'a2' }); } g.txt(`${3 * n2 + 1} çöp`, x0 + n2 * s / 2, 330, { size: 26 }); } }, answer: String(3 * n + 1), num: true, explain: `Kural: 3 × kare sayısı + 1 → 3 × ${n} + 1 = ${3 * n + 1}.` }; },
      () => { const s = rnd(1, 5), r = pick([2, 3]); const t = [0, 1, 2, 3].map(i => s * r ** i); return { type: 'input', q: `${t.join(', ')}, … örüntüsünde sonraki terim kaçtır?`, answer: String(s * r ** 4), num: true, explain: `Her adımda ${r} ile çarpılır: ${t[3]} × ${r} = ${s * r ** 4}.` }; }
    ] },

  /* ---------- 2.5 ---------- */
  { id: 't2l5', code: 'MAT.5.2.4', title: 'Algoritmalar',
    goal: 'Aritmetik işlem içeren algoritmaları doğal dil, sözde kod ve akış şeması ile yorumlarız.',
    scenes: [
    { t: 'Algoritma nedir?', s: 'Bir işi yapmak ya da bir problemi çözmek için izlenen sıralı adımlara algoritma denir. Algoritma kelimesi, ünlü matematikçi Harizmi’nin adından gelir. Adımların sırası çok önemlidir. Örneğin çorabı ayakkabıdan sonra giyemeyiz, değil mi?',
      d: g => { g.title('Algoritma Nedir?', 'Sıralı adımlar');
        g.card(140, 220, 560, 480, { a: g.e(.02, .1) }); g.txt('El-Harizmi', 420, 280, { size: 40, w: 900, a: g.e(.05, .12) }); g.txt('(780 – 850)', 420, 330, { size: 28, color: 'muted', a: g.e(.05, .12) });
        g.txt('📜', 420, 480, { size: 140, a: g.e(.1, .2) }); g.txt('“Algoritma” adını ondan alır', 420, 640, { size: 28, a: g.e(.15, .25) });
        ['1. Çorabı giy', '2. Ayakkabıyı giy', '3. Bağcığı bağla'].forEach((t, i) => g.chip(t, 1110, 300 + i * 130, { size: 38, fill: ['a1', 'a2', 'a4'][i], sc: g.pop(.4 + i * .1, .5 + i * .1) }));
        g.txt('Sıra değişirse sonuç bozulur!', 1110, 700, { size: 32, color: 'a3', a: g.e(.8, .9) });
      } },
    { t: 'Üç ifade yolu', s: 'Bir algoritmayı üç şekilde ifade edebiliriz. Doğal dil, yani günlük konuşma dilimiz. Sözde kod; başla, gir, hesapla, yazdır ve bitir gibi kısa komutlar. Bir de akış şeması; adımları şekillerle ve oklarla gösteririz. Bu yöntemler, bilgisayar programlamanın da temelidir.',
      d: g => { g.title('Algoritmanın İfade Yolları', 'Doğal dil – Sözde kod – Akış şeması');
        const cols = [['Doğal Dil', ['İki sayı al.', 'Onları topla.', 'Sonucu söyle.']], ['Sözde Kod', ['BAŞLA', 'GİR a, b', 'HESAPLA t = a + b', 'YAZDIR t', 'BİTİR']]];
        cols.forEach(([h, lines], i) => { const x = 140 + i * 450, a = g.e(.05 + i * .2, .15 + i * .2); g.card(x, 210, 400, 520, { a }); g.txt(h, x + 200, 260, { size: 36, w: 900, color: ['a1', 'a2'][i], a });
          lines.forEach((l, k) => g.txt(l, x + 30, 340 + k * 70, { size: 32, align: 'left', a, w: i ? 900 : 700 })); });
        const a = g.e(.5, .6); g.card(1040, 210, 420, 520, { a }); g.txt('Akış Şeması', 1250, 260, { size: 36, w: 900, color: 'a4', a });
        g.fshape('oval', 1250, 330, 200, 56, 'Başla', { a, color: 'a4', size: 24 }); g.arrow(1250, 360, 1250, 392, { a, head: 10, lw: 3 });
        g.fshape('para', 1250, 425, 200, 56, 'Gir a, b', { a, color: 'a2', size: 24 }); g.arrow(1250, 455, 1250, 487, { a, head: 10, lw: 3 });
        g.fshape('rect', 1250, 520, 210, 56, 't = a + b', { a, color: 'a1', size: 24 }); g.arrow(1250, 550, 1250, 582, { a, head: 10, lw: 3 });
        g.fshape('para', 1250, 615, 200, 56, 'Yazdır t', { a, color: 'a2', size: 24 }); g.arrow(1250, 645, 1250, 667, { a, head: 10, lw: 3 });
        g.fshape('oval', 1250, 695, 200, 50, 'Bitir', { a, color: 'a4', size: 24 });
      } },
    { t: 'Akış şeması şekilleri', s: 'Akış şemasında her şeklin bir anlamı vardır. Oval şekil başla ve bitir adımlarını gösterir. Paralelkenar veri girişi ve sonucu yazdırmayı gösterir. Dikdörtgen hesaplama gibi işlemleri gösterir. Eşkenar dörtgen ise bir karar verileceğini, yani evet ya da hayır sorusunu gösterir.',
      d: g => { g.title('Akış Şeması Şekilleri', 'Her şeklin bir görevi var');
        [['oval', 'Başla / Bitir', 'a4'], ['para', 'Gir / Yazdır', 'a2'], ['rect', 'İşlem (hesapla)', 'a1'], ['dia', 'Karar (Evet / Hayır)', 'a3']].forEach(([t, n, c], i) => {
          const s = g.pop(.08 + i * .2, .2 + i * .2), x = 250 + i * 370;
          g.x.save(); g.x.translate(x, 420); g.x.scale(s, s); g.fshape(t, 0, 0, t === 'dia' ? 220 : 240, t === 'dia' ? 160 : 110, '', { color: c }); g.x.restore();
          g.txt(n, x, 580, { size: 32, a: s, maxW: 330 }); });
      } },
    { t: 'Market algoritması', s: 'Marketteki bir ürünün yedi yüz gramlık paketinin fiyatını girince, bir kilogramının fiyatını veren bir algoritma yazalım. Yedi yüz gram, yedi tane yüz gramdır. Fiyatı yediye bölersek yüz gramın fiyatını buluruz. Bir kilogram on tane yüz gram olduğu için onla çarparız. Örneğin paket yüz kırk liraysa: yüz kırk bölü yedi yirmi, yirmi çarpı on, iki yüz lira.',
      d: g => { g.title('Örnek: 700 g → 1 kg Fiyatı', 'Gir → Hesapla → Yazdır');
        const sh = [['oval', 'Başla', 'a4', ''], ['para', 'Gir: fiyat', 'a2', '140'], ['rect', 'y = fiyat ÷ 7', 'a1', '20'], ['rect', 'k = y × 10', 'a1', '200'], ['para', 'Yazdır: k', 'a2', '200 TL'], ['oval', 'Bitir', 'a4', '']];
        sh.forEach(([t, n, c, v], i) => { const a = g.e(.03 + i * .06, .1 + i * .06), y = 210 + i * 108; g.fshape(t, 500, y, 300, 70, n, { color: c, a, size: 28 });
          if (i < 5) g.arrow(500, y + 36, 500, y + 70, { a, head: 10, lw: 3 });
          if (v) { const va = g.e(.45 + i * .08, .52 + i * .08); g.arrow(680, y, 830, y, { a: va, color: 'muted', lw: 3, head: 12 }); g.chip(v, 950, y, { size: 36, fill: c, sc: g.pop(.45 + i * .08, .55 + i * .08) }); } });
        g.txt('140 ÷ 7 = 20 TL (100 g)', 1300, 420, { size: 30, a: g.e(.6, .7) }); g.txt('20 × 10 = 200 TL (1 kg)', 1300, 500, { size: 30, a: g.e(.7, .8) });
      } },
    { t: 'Karar ve döngü', s: 'Algoritmalarda karar ve döngü yapıları da olabilir. Bir sayısından başlayalım. Sayıyı yazdır, sonra üç ekle. Sayı yirmiden küçük mü? Evetse başa dön ve tekrarla. Hayırsa bitir. Bu algoritma bir, dört, yedi, on, on üç, on altı ve on dokuz sayılarını yazdırır. Döngü sayesinde aynı adımları tekrar tekrar yazmamıza gerek kalmaz.',
      d: g => { g.title('Karar ve Döngü', 'Koşul sağlandıkça tekrarla');
        g.fshape('oval', 380, 220, 220, 60, 'Başla: s = 1', { color: 'a4', size: 26, a: g.e(.02, .08) }); g.arrow(380, 252, 380, 292, { head: 10, lw: 3, a: g.e(.02, .08) });
        g.fshape('para', 380, 325, 230, 62, 'Yazdır s', { color: 'a2', size: 26, a: g.e(.05, .1) }); g.arrow(380, 358, 380, 398, { head: 10, lw: 3, a: g.e(.05, .1) });
        g.fshape('rect', 380, 430, 230, 62, 's = s + 3', { color: 'a1', size: 26, a: g.e(.08, .13) }); g.arrow(380, 462, 380, 502, { head: 10, lw: 3, a: g.e(.08, .13) });
        g.fshape('dia', 380, 580, 280, 150, 's < 20 ?', { color: 'a3', size: 28, a: g.e(.1, .16) });
        const la = g.e(.12, .18); g.line(240, 580, 160, 580, { lw: 3, a: la }); g.line(160, 580, 160, 325, { lw: 3, a: la }); g.arrow(160, 325, 255, 325, { lw: 3, head: 10, a: la }); g.txt('Evet', 195, 610, { size: 24, color: 'a4', a: la });
        g.arrow(380, 656, 380, 720, { head: 10, lw: 3, a: la }); g.txt('Hayır', 440, 690, { size: 24, color: 'a3', a: la }); g.fshape('oval', 380, 752, 180, 54, 'Bitir', { color: 'a4', size: 24, a: la });
        const out = [1, 4, 7, 10, 13, 16, 19], k = Math.floor(g.e(.25, .85, 'lin') * out.length + .001);
        out.forEach((v, i) => { if (i < k) g.chip(String(v), 780 + (i % 4) * 180, 330 + Math.floor(i / 4) * 140, { size: 50, fill: 'a2' }); });
        g.txt('Çıktı:', 780, 240, { size: 36, w: 900, align: 'left', a: g.e(.2, .25) });
        g.txt('19 + 3 = 22 → 22 < 20 değil → Bitir', 1060, 690, { size: 30, color: 'muted', a: g.e(.88, .95) });
      } }
    ],
    gens: [
      () => { const m = rnd(2, 5), a = rnd(1, 9), x = rnd(3, 15); return { type: 'input', q: `Bir sayı makinesi girilen sayıyı ${m} ile çarpıp ${a} ekliyor. ${x} girilirse çıktı kaç olur?`, answer: String(m * x + a), num: true, explain: `${x} × ${m} = ${m * x}, ${m * x} + ${a} = ${m * x + a}.` }; },
      () => { const m = rnd(2, 5), a = rnd(1, 9), x = rnd(3, 15); return { type: 'input', q: `Bir sayı makinesi girilen sayıyı ${m} ile çarpıp ${a} ekliyor. Çıktı ${m * x + a} ise girilen sayı kaçtır?`, answer: String(x), num: true, explain: `Tersten git: ${m * x + a} − ${a} = ${m * x}, ${m * x} ÷ ${m} = ${x}.` }; },
      () => { const s = rnd(1, 5), d = rnd(2, 5), lim = rnd(18, 35); let v = s, last = s; while (v < lim) { last = v; v += d; } return { type: 'input', q: `Algoritma: s = ${s} ile başla. s'yi yazdır, s'ye ${d} ekle. s < ${lim} ise tekrarla, değilse bitir. Yazdırılan son sayı kaçtır?`, answer: String(last), num: true, explain: `Yazdırılan sayılar: ${(() => { const a = []; let t = s; while (true) { a.push(t); t += d; if (!(t < lim)) break; } return a.join(', '); })()}. Son yazdırılan: ${last}.` }; },
      () => ({ type: 'order', q: 'İki sayının ortalamasını bulan algoritmanın adımlarını doğru sıraya koy.', items: shuffle(['BAŞLA', 'GİR a, b', 'HESAPLA t = a + b', 'HESAPLA o = t ÷ 2', 'YAZDIR o', 'BİTİR']), answer: ['BAŞLA', 'GİR a, b', 'HESAPLA t = a + b', 'HESAPLA o = t ÷ 2', 'YAZDIR o', 'BİTİR'], explain: 'Önce sayılar girilir, toplanır, ikiye bölünür ve sonuç yazdırılır.' }),
      () => { const items = [['Oval', 'Başla / Bitir'], ['Paralelkenar', 'Veri girişi / Yazdırma'], ['Dikdörtgen', 'İşlem / Hesaplama'], ['Eşkenar dörtgen', 'Karar (Evet / Hayır)']]; const [s, m] = pick(items);
        return { type: 'mc', q: `Akış şemasında “${s}” şekli neyi gösterir?`, choices: shuffle(items.map(x => x[1])), answer: m, explain: `${s} → ${m}.` }; },
      () => { const p = pick([70, 140, 210, 280, 350]); return { type: 'input', q: `700 g'lık paketin fiyatı ${p} TL. “fiyat ÷ 7 × 10” algoritmasına göre 1 kg'ın fiyatı kaç TL'dir?`, answer: String(p / 7 * 10), num: true, explain: `${p} ÷ 7 = ${p / 7} TL (100 g), × 10 = ${p / 7 * 10} TL (1 kg).` }; }
    ] }
  ]
});
