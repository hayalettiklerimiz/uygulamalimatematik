/* ===== 3. Tema: Geometrik Şekiller ===== */
const D2R = Math.PI / 180;
/* yay (sadece açı yayı, matematik yönü: saat yönünün tersi, derece) */
G.prototype.arcA = function (cx, cy, r, a0, a1, o = {}) {
  const c = this.x, a = o.a ?? 1, col = this.col(o.color || 'a3'); if (a <= 0) return;
  c.save(); c.globalAlpha = a * .25; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r, -a0 * D2R, -a1 * D2R, true); c.closePath(); c.fillStyle = col; c.fill();
  c.globalAlpha = a; c.beginPath(); c.arc(cx, cy, r, -a0 * D2R, -a1 * D2R, true); c.strokeStyle = col; c.lineWidth = 4; c.stroke(); c.restore();
  if (o.label) { const m = (a0 + a1) / 2 * D2R, lr = r + (o.lo || 40); this.txt(o.label, cx + lr * Math.cos(m), cy - lr * Math.sin(m), { size: o.size || 32, color: o.color || 'a3', a }); }
};
/* sonsuz doğru (iki yönlü ok) – merkez, açı, uzunluk */
G.prototype.lineThru = function (cx, cy, ang, len, o = {}) {
  const dx = Math.cos(ang * D2R) * len / 2, dy = -Math.sin(ang * D2R) * len / 2;
  this.arrow(cx - dx, cy - dy, cx + dx, cy + dy, Object.assign({ both: true, lw: 5, head: 16 }, o));
};
function circInter(x1, y1, r1, x2, y2, r2) { const d = Math.hypot(x2 - x1, y2 - y1), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const mx = x1 + a * (x2 - x1) / d, my = y1 + a * (y2 - y1) / d; return [mx + h * (y2 - y1) / d, my - h * (x2 - x1) / d]; }
/* kenar eşlik çentiği */
G.prototype.tick = function (x1, y1, x2, y2, n = 1, o = {}) { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, ang = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(ang), ny = Math.cos(ang);
  for (let i = 0; i < n; i++) { const off = (i - (n - 1) / 2) * 12; const cx = mx + Math.cos(ang) * off, cy = my + Math.sin(ang) * off; this.line(cx - nx * 14, cy - ny * 14, cx + nx * 14, cy + ny * 14, { lw: 4, color: o.color || 'a3', a: o.a }); } };
/* ölçülü açı görseli (soru için) */
function angleVis(deg, withProt) { return g => { const cx = 400, cy = 330; if (withProt) g.protractor(cx, cy, 270); g.angle(cx, cy, 70, 0, deg, { ray: 290, lw: 5, color: 'a3' }); }; }

THEMES.push({
  id: 't3', no: 3, name: 'Geometrik Şekiller', icon: '📐', color: 'a4',
  desc: 'Temel çizimler, açı ölçme, doğruların oluşturduğu açılar, çokgenler ve üçgen inşası.',
  lessons: [
  /* ---------- 3.1 ---------- */
  { id: 't3l1', code: 'MAT.5.3.1–2', title: 'Nokta, Doğru, Işın, Dikme ve Çember',
    goal: 'Temel geometrik kavramları tanır, uygun araçlarla çizeriz.',
    scenes: [
    { t: 'Nokta', s: 'Geometrinin en temel kavramı noktadır. Nokta bir yer belirtir ama eni, boyu ve kalınlığı yoktur. Kâğıda bıraktığımız kalem izi bir noktayı temsil eder. Noktalar büyük harflerle adlandırılır: A noktası, B noktası gibi.',
      d: g => { g.title('Nokta', 'Bir yer belirtir, boyutu yoktur');
        [['A', 400, 400], ['B', 800, 520], ['C', 1200, 360]].forEach(([n, x, y], i) => { const s = g.pop(.1 + i * .15, .2 + i * .15); g.circ(x, y, 14 * s, { fill: 'a1' }); g.txt(n, x, y - 50, { size: 50, w: 900, a: s }); });
        g.txt('✏️', 900, 640, { size: 80, a: g.e(.6, .7) }); g.txt('Noktalar BÜYÜK harfle adlandırılır', 800, 760, { size: 36, a: g.e(.7, .8) });
      } },
    { t: 'Doğru', s: 'İki noktadan geçen ve iki yönde sonsuza kadar uzayan düz çizgiye doğru denir. Doğrunun başlangıcı ve sonu yoktur, bu yüzden uçlarına ok çizeriz. A ve B noktalarından geçen doğruya A B doğrusu denir. İki noktadan yalnızca bir doğru geçer.',
      d: g => { g.title('Doğru', 'İki yönde sonsuza uzar');
        g.dot(600, 450, { label: 'A', a: g.e(.02, .1), color: 'a1' }); g.dot(1000, 450, { label: 'B', a: g.e(.05, .12), color: 'a1' });
        const t = g.e(.15, .4); g.line(800, 450, 800 - 650 * t, 450, { lw: 6 }); g.line(800, 450, 800 + 650 * t, 450, { lw: 6 });
        if (t > .98) { g.arrow(200, 450, 140, 450, { lw: 6, head: 22 }); g.arrow(1400, 450, 1460, 450, { lw: 6, head: 22 }); }
        const a = g.e(.5, .6); g.txt('AB', 800, 650, { size: 70, w: 900, a }); g.arrow(750, 595, 850, 595, { both: true, lw: 4, head: 12, a });
        g.txt('“AB doğrusu”', 800, 740, { size: 34, color: 'muted', a });
      } },
    { t: 'Doğru parçası', s: 'Bir doğrunun iki noktası arasında kalan sınırlı parçasına doğru parçası denir. Doğru parçasının başlangıcı ve sonu vardır, bu yüzden uzunluğu ölçülebilir. Doğru parçasını cetvelle çizer ve köşeli parantezle gösteririz: A B doğru parçası.',
      d: g => { g.title('Doğru Parçası', 'İki ucu var, ölçülebilir');
        const ra = g.e(.25, .35); g.rr(380, 470, 840, 90, 8, { fill: 'a2', a: ra * .35, stroke: 'a2' });
        for (let i = 0; i <= 20; i++) g.line(420 + i * 40, 470, 420 + i * 40, 470 + (i % 2 ? 20 : 38), { lw: 2, a: ra }); for (let i = 0; i <= 10; i++) g.txt(String(i), 420 + i * 80, 535, { size: 20, a: ra });
        g.line(420, 440, 420 + 640 * g.e(.35, .55), 440, { lw: 7, color: 'a1' }); g.dot(420, 440, { label: 'A', color: 'a1' }); g.dot(1060, 440, { label: 'B', color: 'a1', a: g.e(.55, .6) });
        g.txt('[AB]', 800, 680, { size: 70, w: 900, a: g.e(.65, .75) }); g.txt('|AB| = 8 cm', 800, 770, { size: 38, color: 'a1', a: g.e(.8, .9) });
      } },
    { t: 'Işın', s: 'Bir noktada başlayıp tek yönde sonsuza kadar uzayan çizgiye ışın denir. Güneşten çıkan ışık ışınlarını düşünebilirsin. Işının başlangıç noktası vardır ama sonu yoktur. A noktasından başlayıp B noktasından geçen ışını köşeli parantez A B diye yazarız.',
      d: g => { g.title('Işın', 'Başlangıcı var, tek yönde sonsuz');
        g.circ(300, 450, 70 * g.pop(.02, .12), { fill: 'a2' });
        for (let i = 0; i < 7; i++) { const an = (-45 + i * 15) * D2R; g.arrow(300 + 85 * Math.cos(an), 450 + 85 * Math.sin(an), 300 + 260 * Math.cos(an), 450 + 260 * Math.sin(an), { t: g.e(.12, .3), color: 'a2', lw: 4 }); }
        g.dot(700, 450, { label: 'A', color: 'a1', a: g.e(.35, .4) }); g.dot(1000, 450, { label: 'B', color: 'a1', a: g.e(.38, .42) });
        g.arrow(700, 450, 1450, 450, { t: g.e(.42, .6), lw: 6, head: 22 });
        g.txt('[AB', 1000, 660, { size: 70, w: 900, a: g.e(.7, .8) }); g.arrow(980, 605, 1070, 605, { lw: 4, head: 12, a: g.e(.7, .8) });
      } },
    { t: 'Dikme', s: 'Bir doğruya dik açı yapacak şekilde çizilen doğruya dikme denir. Dikmeyi gönye ile çizeriz. Gönyenin bir kenarını doğrunun üzerine yerleştirir, dik kenarı boyunca çizgi çizeriz. İki doğrunun kesiştiği yerde dik açı sembolü olan küçük kareyi gösteririz.',
      d: g => { g.title('Dikme', 'Gönye ile dik açı');
        g.lineThru(800, 620, 0, 1100, { t: g.e(.02, .15) }); g.txt('d', 1380, 580, { size: 40, a: g.e(.1, .15) });
        const ga = g.e(.25, .4); g.poly([[800, 620], [1100, 620], [800, 320]], { fill: 'a2', fa: .3, color: 'a2', lw: 4, a: ga });
        g.line(800, 620, 800, 250, { t: g.e(.45, .65), lw: 6, color: 'a1' }); g.dot(800, 250, { label: 'P', color: 'a1', a: g.e(.62, .68), lx: 40, ly: 0 });
        const sa = g.e(.7, .78); g.line(800, 580, 840, 580, { lw: 4, color: 'a3', a: sa }); g.line(840, 580, 840, 620, { lw: 4, color: 'a3', a: sa });
        g.txt('90°', 900, 545, { size: 36, color: 'a3', a: sa });
      } },
    { t: 'Çember', s: 'Bir noktaya eşit uzaklıktaki noktaların oluşturduğu kapalı eğriye çember denir. Bu sabit noktaya merkez, merkezden çembere olan uzaklığa yarıçap denir. Merkezden geçen ve iki ucu çember üzerinde olan doğru parçasına çap denir. Çap, yarıçapın iki katıdır. Çemberi pergel ile çizeriz. Çemberin iç bölgesiyle birlikte oluşturduğu şekle ise daire denir.',
      d: g => { g.title('Çember', 'Pergel ile çizilir');
        const t = g.e(.1, .35), cx = 560, cy = 480, r = 230;
        g.circ(cx, cy, r, { stroke: 'a1', lw: 6, s: 0, e: t * Math.PI * 2 }); const ang = t * Math.PI * 2;
        g.line(cx, cy, cx + r * Math.cos(ang), cy + r * Math.sin(ang), { lw: 5, color: 'muted', a: t < 1 ? 1 : 0 }); g.txt('✒️', cx + r * Math.cos(ang), cy + r * Math.sin(ang) - 30, { size: 50, a: t < 1 && t > 0 ? 1 : 0 });
        g.dot(cx, cy, { label: 'O', ly: 36, color: 'ink', a: g.e(.05, .1) });
        g.line(cx, cy, cx + r * Math.cos(-.6), cy + r * Math.sin(-.6), { lw: 5, color: 'a3', t: g.e(.4, .5) }); g.txt('r', cx + 120 * Math.cos(-.6) + 20, cy + 120 * Math.sin(-.6) - 30, { size: 40, color: 'a3', a: g.e(.45, .5) });
        g.line(cx - r, cy, cx + r, cy, { lw: 5, color: 'a4', t: g.e(.55, .65) });
        g.txt('Merkez: O', 1120, 330, { size: 38, align: 'left', a: g.e(.1, .2), x: 0 }); g.txt('Yarıçap: r', 1120, 410, { size: 38, color: 'a3', align: 'left', a: g.e(.4, .5) });
        g.txt('Çap = 2 × r', 1120, 490, { size: 38, color: 'a4', align: 'left', a: g.e(.6, .7) }); g.txt('İç bölge + çember = daire', 1050, 600, { size: 32, color: 'muted', align: 'left', a: g.e(.85, .92) });
        g.circ(cx, cy, r - 3, { fill: 'a1', a: .12 * g.e(.85, .92) });
      } },
    { t: 'Özet', s: 'Hatırlayalım: Doğrunun iki yönde oku vardır. Doğru parçasının iki ucu vardır. Işının bir başlangıç noktası ve tek yönde oku vardır. Dikme gönyeyle, çember pergelle, doğru parçası cetvelle çizilir.',
      d: g => { g.title('Özet', 'Kavramlar ve gösterimleri');
        [['Doğru', 'AB ↔', 'both'], ['Doğru parçası', '[AB]', 'seg'], ['Işın', '[AB', 'ray']].forEach(([n, s, k], i) => { const a = g.e(.05 + i * .2, .15 + i * .2), y = 260 + i * 160;
          g.txt(n, 330, y, { size: 40, w: 900, a }); const x1 = 560, x2 = 1060;
          if (k === 'both') g.arrow(x1, y, x2, y, { both: true, lw: 6, a }); else if (k === 'seg') g.line(x1, y, x2, y, { lw: 6, a }); else g.arrow(x1, y, x2, y, { lw: 6, a });
          g.dot(x1 + 80, y, { a, color: 'a1' }); g.dot(x2 - 80, y, { a, color: 'a1' }); g.txt(s, 1260, y, { size: 44, color: 'a1', a }); });
        g.txt('Cetvel 📏   Gönye 📐   Pergel ✒️', 800, 760, { size: 40, a: g.e(.75, .85) });
      } }
    ],
    gens: [
      () => { const k = pick(['Doğru', 'Doğru parçası', 'Işın']); return { type: 'mc', q: 'Şekilde gösterilen geometrik kavram hangisidir?', vis: g => { const y = 200; if (k === 'Doğru') g.arrow(120, y, 680, y, { both: true, lw: 6 }); else if (k === 'Işın') g.arrow(150, y, 690, y, { lw: 6 }); else g.line(150, y, 650, y, { lw: 6 }); g.dot(k === 'Işın' ? 150 : 250, y, { label: 'A', color: 'a1' }); g.dot(k === 'Işın' ? 400 : 550, y, { label: 'B', color: 'a1' }); }, choices: ['Doğru', 'Doğru parçası', 'Işın', 'Nokta'], answer: k, explain: k === 'Doğru' ? 'İki yönde ok var: doğru.' : k === 'Işın' ? 'Başlangıcı var, tek yönde ok var: ışın.' : 'İki ucu var, sınırlı: doğru parçası.' }; },
      () => { const items = [['[AB]', 'Doğru parçası'], ['[AB', 'Işın'], ['AB ↔', 'Doğru']]; const [s, m] = pick(items); return { type: 'mc', q: `“${s}” gösterimi neyi ifade eder?`, choices: shuffle(['Doğru parçası', 'Işın', 'Doğru', 'Çember']), answer: m, explain: `${s} → ${m}.` }; },
      () => { const r = rnd(2, 15); return Math.random() < .5 ? { type: 'input', q: `Yarıçapı ${r} cm olan bir çemberin çapı kaç cm'dir?`, answer: String(2 * r), num: true, explain: `Çap = 2 × yarıçap = 2 × ${r} = ${2 * r} cm.` } : { type: 'input', q: `Çapı ${2 * r} cm olan bir çemberin yarıçapı kaç cm'dir?`, answer: String(r), num: true, explain: `Yarıçap = çap ÷ 2 = ${2 * r} ÷ 2 = ${r} cm.` }; },
      () => { const items = [['Çember', 'Pergel'], ['Dikme', 'Gönye'], ['Doğru parçası', 'Cetvel']]; const [s, m] = pick(items); return { type: 'mc', q: `${s} çizmek için en uygun araç hangisidir?`, choices: shuffle(['Pergel', 'Gönye', 'Cetvel', 'İletki']), answer: m, explain: `${s} → ${m} ile çizilir.` }; },
      () => ({ type: 'mc', q: 'Farklı iki noktadan kaç farklı doğru geçer?', choices: ['1', '2', 'Sonsuz', 'Hiç'], answer: '1', explain: 'İki noktadan yalnızca bir doğru geçer.' }),
      () => ({ type: 'tf', q: 'Bir ışının uzunluğu cetvel ile ölçülebilir.', answer: 'Yanlış', explain: 'Işın tek yönde sonsuza uzar; uzunluğu ölçülemez. Sadece doğru parçası ölçülebilir.' })
    ] },

  /* ---------- 3.2 ---------- */
  { id: 't3l2', code: 'MAT.5.3.3', title: 'Açılar ve Açı Ölçme',
    goal: 'Açıları iletki ile ölçer, ölçüsüne göre sınıflandırırız.',
    scenes: [
    { t: 'Açı nedir?', s: 'Başlangıç noktaları ortak olan iki ışının oluşturduğu şekle açı denir. Ortak başlangıç noktasına açının köşesi, ışınlara da açının kolları denir. Bu açıyı A B C açısı diye okuruz. Köşe harfi her zaman ortada yazılır.',
      d: g => { g.title('Açı', 'Ortak başlangıçlı iki ışın');
        const cx = 560, cy = 600; g.arrow(cx, cy, cx + 600, cy, { t: g.e(.05, .2), lw: 6 }); g.arrow(cx, cy, cx + 600 * Math.cos(50 * D2R), cy - 600 * Math.sin(50 * D2R), { t: g.e(.15, .3), lw: 6 });
        g.arcA(cx, cy, 100, 0, 50, { a: g.e(.3, .4) });
        g.dot(cx, cy, { label: 'B', ly: 40, a: g.e(.35, .4) }); g.dot(cx + 420, cy, { label: 'C', ly: 40, a: g.e(.38, .42), color: 'a1' }); g.dot(cx + 420 * Math.cos(50 * D2R), cy - 420 * Math.sin(50 * D2R), { label: 'A', lx: -40, a: g.e(.38, .42), color: 'a1' });
        g.chip('köşe', cx - 150, cy, { size: 30, fill: 'a3', sc: g.pop(.45, .52) }); g.chip('kol', cx + 330, cy - 60, { size: 30, fill: 'a1', sc: g.pop(.5, .57) }); g.chip('kol', cx + 160, cy - 300, { size: 30, fill: 'a1', sc: g.pop(.52, .59) });
        g.txt('∠ABC', 1300, 300, { size: 64, w: 900, a: g.e(.7, .78) }); g.txt('köşe ortada!', 1300, 380, { size: 30, color: 'a3', a: g.e(.78, .86) });
      } },
    { t: 'İletki ile ölçme', s: 'Açıları iletki ile ölçeriz ve birimi derecedir. İletkinin merkezini açının köşesine yerleştiririz. Bir kolu sıfır çizgisiyle çakıştırırız. Diğer kolun iletki üzerinde gösterdiği sayı, açının ölçüsüdür. Bu açı altmış beş derecedir.',
      d: g => { g.title('İletki ile Açı Ölçme', 'Birim: derece (°)');
        const cx = 800, cy = 680, pa = g.e(.1, .3), off = (1 - pa) * 200;
        g.x.save(); g.x.translate(0, off); g.protractor(cx, cy, 380, { a: pa }); g.x.restore();
        g.angle(cx, cy, 90, 0, 65, { t: g.e(.35, .6), ray: 470, color: 'a3', label: g.p > .7 ? '65°' : '', lo: 30 });
        const k = g.e(.6, .8); if (k > 0) g.circ(cx + 340 * Math.cos(65 * D2R), cy - 340 * Math.sin(65 * D2R), 26, { stroke: 'a3', lw: 5, a: k });
        g.chip('1. Merkez köşeye', 260, 260, { size: 28, fill: 'a1', sc: g.pop(.2, .28) }); g.chip('2. Kol 0 çizgisine', 260, 340, { size: 28, fill: 'a1', sc: g.pop(.3, .38) }); g.chip('3. Diğer kolu oku', 260, 420, { size: 28, fill: 'a1', sc: g.pop(.6, .68) });
      } },
    { t: 'Açı türleri', s: 'Açıları ölçülerine göre sınıflandırırız. Ölçüsü doksan dereceden küçük olan açı dar açıdır. Tam doksan derece olan açı dik açıdır. Doksan ile yüz seksen derece arasındaki açı geniş açıdır. Yüz seksen derecelik açı doğru açı, üç yüz altmış derecelik açı ise tam açıdır.',
      d: g => { g.title('Açı Türleri', 'Ölçülerine göre');
        [['Dar', 50, '< 90°'], ['Dik', 90, '= 90°'], ['Geniş', 130, '90°–180°'], ['Doğru', 180, '= 180°'], ['Tam', 359, '= 360°']].forEach(([n, d, r], i) => {
          const a = g.e(.05 + i * .17, .15 + i * .17), x = 180 + i * 310 - (d >= 180 ? -20 : 40), y = 520;
          g.angle(x, y, 50, 0, d, { a, ray: 130, lw: 5, color: ['a4', 'a3', 'a2', 'a1', 'a1'][i], t: a });
          g.txt(n + ' açı', 180 + i * 310, 640, { size: 34, w: 900, a }); g.txt(r, 180 + i * 310, 690, { size: 28, color: 'muted', a }); });
      } },
    { t: 'Çevremizdeki açılar', s: 'Çevremizde birçok açı görürüz. Saat tam üçü gösterdiğinde akrep ile yelkovan arasında dik açı oluşur. Saat ikide altmış derecelik dar açı, saat beşte yüz elli derecelik geniş açı oluşur. Saat altıda ise kollar doğru açı oluşturur.',
      d: g => { g.title('Saatteki Açılar', 'Her saat aralığı 30°');
        [[3, '90° dik'], [2, '60° dar'], [5, '150° geniş'], [6, '180° doğru']].forEach(([h, l], i) => { const a = g.e(.05 + i * .2, .15 + i * .2), cx = 250 + i * 370, cy = 430;
          g.circ(cx, cy, 140, { fill: 'card', stroke: 'ink', lw: 5, a }); for (let k = 0; k < 12; k++) { const an = k * Math.PI / 6; g.line(cx + 120 * Math.cos(an), cy + 120 * Math.sin(an), cx + 134 * Math.cos(an), cy + 134 * Math.sin(an), { lw: 4, a }); }
          const ha = h / 12 * 360; g.arcA(cx, cy, 50, 90, 90 - ha, { a, color: 'a3' });
          g.line(cx, cy, cx, cy - 110, { lw: 6, color: 'a3', a }); g.line(cx, cy, cx + 80 * Math.sin(ha * D2R), cy - 80 * Math.cos(ha * D2R), { lw: 10, a });
          g.txt(`Saat ${h}.00`, cx, 610, { size: 32, w: 900, a }); g.txt(l, cx, 660, { size: 30, color: 'a3', a }); });
      } }
    ],
    gens: [
      () => { const d = rnd(2, 17) * 10; return { type: 'input', q: 'İletki ile ölçülen açının ölçüsü kaç derecedir?', vis: angleVis(d, true), answer: String(d), num: true, explain: `Bir kol 0°'da, diğer kol ${d}°'yi gösteriyor.` }; },
      () => { const d = pick([rnd(10, 85), 90, rnd(95, 175), 180]); const t = d < 90 ? 'Dar açı' : d === 90 ? 'Dik açı' : d < 180 ? 'Geniş açı' : 'Doğru açı'; return { type: 'mc', q: `Ölçüsü ${d}° olan açı hangi türdendir?`, choices: ['Dar açı', 'Dik açı', 'Geniş açı', 'Doğru açı'], answer: t, explain: 'Dar < 90° , Dik = 90° , 90° < Geniş < 180° , Doğru = 180°' }; },
      () => { const h = pick([1, 2, 3, 4, 5, 6]); return { type: 'input', q: `Saat tam ${h}.00'te akrep ile yelkovan arasındaki (küçük) açı kaç derecedir?`, answer: String(h * 30), num: true, explain: `Her saat aralığı 360 ÷ 12 = 30°. ${h} × 30 = ${h * 30}°.` }; },
      () => ({ type: 'mc', q: '∠KLM açısının köşesi hangi noktadır?', choices: ['K', 'L', 'M'], answer: 'L', explain: 'Açı adlandırılırken köşe harfi ortada yazılır: L.' }),
      () => { const d = pick([30, 45, 60, 120, 135, 150]); return { type: 'mc', q: 'Şekildeki açının türü nedir?', vis: angleVis(d, false), choices: ['Dar açı', 'Dik açı', 'Geniş açı'], answer: d < 90 ? 'Dar açı' : 'Geniş açı', explain: `Açı ${d < 90 ? '90°\'den küçük' : '90° ile 180° arasında'}.` }; }
    ] },

  /* ---------- 3.3 ---------- */
  { id: 't3l3', code: 'MAT.5.3.4', title: 'Doğruların Oluşturduğu Açılar',
    goal: 'Kesişen ve paralel doğruların oluşturduğu açılar arasındaki ilişkileri buluruz.',
    scenes: [
    { t: 'İki doğrunun durumları', s: 'Düzlemdeki iki doğru birbirine göre farklı durumlarda olabilir. Hiç kesişmeyen doğrulara paralel doğrular denir. Bir noktada kesişen doğrular kesişen doğrulardır. Dik açı yaparak kesişiyorlarsa dik kesişen doğrulardır. Üst üste gelen doğrulara ise çakışık doğrular denir.',
      d: g => { g.title('İki Doğrunun Durumları', 'Paralel – Kesişen – Dik – Çakışık');
        const P = [['Paralel', (x, a) => { g.lineThru(x, 380, 0, 280, { a }); g.lineThru(x, 480, 0, 280, { a }); }], ['Kesişen', (x, a) => { g.lineThru(x, 430, 25, 300, { a }); g.lineThru(x, 430, 140, 300, { a }); }],
                   ['Dik kesişen', (x, a) => { g.lineThru(x, 430, 0, 280, { a }); g.lineThru(x, 430, 90, 260, { a }); g.rr(x, 400, 30, 30, 0, { fill: null, stroke: 'a3', lw: 3, a }); }], ['Çakışık', (x, a) => { g.lineThru(x, 430, 20, 300, { a, color: 'a1', lw: 9 }); g.lineThru(x, 430, 20, 300, { a, color: 'a2', lw: 3, dash: [12, 10] }); }]];
        P.forEach(([n, f], i) => { const a = g.e(.05 + i * .2, .15 + i * .2), x = 230 + i * 380; g.card(x - 170, 260, 340, 350, { a }); f(x, a); g.txt(n, x, 660, { size: 34, w: 900, a }); });
      } },
    { t: 'Ters açılar', s: 'İki doğru kesiştiğinde dört açı oluşur. Karşılıklı duran açılara ters açılar denir ve ters açıların ölçüleri eşittir. Bu şekilde altmış derecelik açının tersi de altmış derece, yüz yirmi derecelik açının tersi de yüz yirmi derecedir.',
      d: g => { g.title('Ters Açılar', 'Ters açıların ölçüleri eşittir');
        const cx = 800, cy = 480; g.lineThru(cx, cy, 0, 900, { t: g.e(.02, .12) }); g.lineThru(cx, cy, 60, 720, { t: g.e(.08, .18) });
        g.arcA(cx, cy, 90, 0, 60, { color: 'a1', label: '60°', a: g.e(.25, .35) }); g.arcA(cx, cy, 90, 180, 240, { color: 'a1', label: '60°', a: g.e(.35, .45) });
        g.arcA(cx, cy, 70, 60, 180, { color: 'a2', label: '120°', a: g.e(.5, .6) }); g.arcA(cx, cy, 70, 240, 360, { color: 'a2', label: '120°', a: g.e(.6, .7) });
        g.chip('Ters açılar eş', 800, 800, { size: 38, fill: 'a4', sc: g.pop(.75, .85) });
      } },
    { t: 'Komşu ve bütünler açılar', s: 'Köşeleri ve birer kolları ortak olan açılara komşu açılar denir. Bir doğru üzerindeki komşu iki açının ölçüleri toplamı yüz seksen derecedir. Ölçüleri toplamı yüz seksen derece olan açılara bütünler açılar denir. Altmış derece ile yüz yirmi derece bütünlerdir.',
      d: g => { g.title('Komşu ve Bütünler Açılar', 'Toplamları 180° ise bütünler');
        const cx = 700, cy = 600; g.line(cx - 450, cy, cx + 450, cy, { lw: 6, t: g.e(.02, .1) }); g.arrow(cx, cy, cx + 400 * Math.cos(60 * D2R), cy - 400 * Math.sin(60 * D2R), { lw: 6, t: g.e(.1, .2) });
        g.arcA(cx, cy, 110, 0, 60, { color: 'a1', label: '60°', a: g.e(.25, .35) }); g.arcA(cx, cy, 90, 60, 180, { color: 'a2', label: '120°', a: g.e(.4, .5) });
        g.txt('60° + 120° = 180°', 1250, 330, { size: 46, w: 900, a: g.e(.6, .7) }); g.chip('Bütünler açılar', 1250, 430, { size: 36, fill: 'a4', sc: g.pop(.7, .8) });
      } },
    { t: 'Tümler açılar', s: 'Ölçüleri toplamı doksan derece olan açılara tümler açılar denir. Bir dik açıyı ikiye bölen ışın, birbirini tümleyen iki açı oluşturur. Otuz beş derecenin tümleri elli beş derecedir, çünkü otuz beş artı elli beş doksan eder.',
      d: g => { g.title('Tümler Açılar', 'Toplamları 90° ise tümler');
        const cx = 500, cy = 680; g.arrow(cx, cy, cx + 520, cy, { lw: 6, t: g.e(.02, .1) }); g.arrow(cx, cy, cx, cy - 480, { lw: 6, t: g.e(.05, .12) });
        g.rr(cx, cy - 36, 36, 36, 0, { fill: null, stroke: 'a3', lw: 3, a: g.e(.12, .18) });
        g.arrow(cx, cy, cx + 500 * Math.cos(35 * D2R), cy - 500 * Math.sin(35 * D2R), { lw: 6, t: g.e(.2, .32) });
        g.arcA(cx, cy, 150, 0, 35, { color: 'a1', label: '35°', a: g.e(.35, .45) }); g.arcA(cx, cy, 120, 35, 90, { color: 'a2', label: '55°', a: g.e(.5, .6) });
        g.txt('35° + 55° = 90°', 1200, 380, { size: 46, w: 900, a: g.e(.65, .75) }); g.chip('Tümler açılar', 1200, 480, { size: 36, fill: 'a4', sc: g.pop(.75, .85) });
      } },
    { t: 'Paralel doğrular ve kesen', s: 'İki paralel doğruyu üçüncü bir doğru kestiğinde sekiz açı oluşur. Bu açılardan dar olanların hepsi birbirine eşittir, geniş olanların hepsi de birbirine eşittir. Bir dar açı ile bir geniş açının toplamı ise yüz seksen derecedir. Burada dar açılar elli beş, geniş açılar yüz yirmi beş derecedir.',
      d: g => { g.title('Paralel İki Doğru ve Kesen', '8 açı oluşur');
        const y1 = 330, y2 = 600, ang = 55, k = 1 / Math.tan(ang * D2R), x1 = 700, x2 = x1 - (y2 - y1) * k;
        g.lineThru(800, y1, 0, 1200, { t: g.e(.02, .1), color: 'a1' }); g.lineThru(800, y2, 0, 1200, { t: g.e(.05, .12), color: 'a1' });
        g.lineThru((x1 + x2) / 2, (y1 + y2) / 2, ang, 620, { t: g.e(.12, .22) });
        [[x1, y1], [x2, y2]].forEach(([x, y], j) => { const b = .3 + j * .2;
          g.arcA(x, y, 60, 0, ang, { color: 'a4', label: '55°', a: g.e(b, b + .08), size: 26 }); g.arcA(x, y, 50, ang, 180, { color: 'a2', label: '125°', a: g.e(b + .05, b + .12), size: 26 });
          g.arcA(x, y, 60, 180, 180 + ang, { color: 'a4', label: '55°', a: g.e(b + .08, b + .15), size: 26 }); g.arcA(x, y, 50, 180 + ang, 360, { color: 'a2', label: '125°', a: g.e(b + .1, b + .17), size: 26 }); });
        g.txt('Dar açılar eş, geniş açılar eş', 1220, 760, { size: 32, a: g.e(.75, .85) }); g.txt('55° + 125° = 180°', 1220, 820, { size: 32, color: 'a4', a: g.e(.82, .92) });
      } }
    ],
    gens: [
      () => { const d = rnd(20, 160); return { type: 'input', q: `Kesişen iki doğrunun oluşturduğu açılardan biri ${d}°'dir. Bu açının ters açısı kaç derecedir?`, answer: String(d), num: true, explain: 'Ters açıların ölçüleri eşittir.' }; },
      () => { const d = rnd(20, 160); return { type: 'input', q: `${d}°'lik açının bütünleri kaç derecedir?`, answer: String(180 - d), num: true, explain: `180° − ${d}° = ${180 - d}°` }; },
      () => { const d = rnd(10, 80); return { type: 'input', q: `${d}°'lik açının tümleri kaç derecedir?`, answer: String(90 - d), num: true, explain: `90° − ${d}° = ${90 - d}°` }; },
      () => { const d = rnd(35, 80); return { type: 'input', q: `İki paralel doğru bir kesenle kesiliyor. Oluşan dar açılardan biri ${d}° ise geniş açılardan biri kaç derecedir?`, answer: String(180 - d), num: true, explain: `Dar ve geniş açı toplamı 180°: 180 − ${d} = ${180 - d}°` }; },
      () => { const d = rnd(25, 70); return { type: 'input', q: 'Şekilde kesişen iki doğru verilmiştir. x açısı kaç derecedir?', vis: g => { const cx = 400, cy = 210; g.lineThru(cx, cy, 0, 640); g.lineThru(cx, cy, d, 400); g.arcA(cx, cy, 60, 0, d, { color: 'a1', label: d + '°', size: 26 }); g.arcA(cx, cy, 50, d, 180, { color: 'a3', label: 'x', size: 30 }); }, answer: String(180 - d), num: true, explain: `x ile ${d}° komşu bütünlerdir: 180 − ${d} = ${180 - d}°` }; },
      () => { const items = [['Hiç kesişmeyen iki doğru', 'Paralel'], ['Dik açı oluşturarak kesişen iki doğru', 'Dik kesişen'], ['Üst üste gelen iki doğru', 'Çakışık']]; const [q, a] = pick(items); return { type: 'mc', q: `${q} nasıl adlandırılır?`, choices: shuffle(['Paralel', 'Dik kesişen', 'Çakışık', 'Ters']), answer: a, explain: `${q}: ${a} doğrular.` }; }
    ] },

  /* ---------- 3.4 ---------- */
  { id: 't3l4', code: 'MAT.5.3.5–6', title: 'Çokgenler',
    goal: 'Çokgenleri ardışık kesişen doğrularla oluşturur, kenar ve açı özelliklerini inceleriz.',
    scenes: [
    { t: 'Çokgen nasıl oluşur?', s: 'En az üç doğru, sonuncusu ilkiyle kesişecek şekilde ardışık olarak kesiştiğinde kapalı bir şekil oluşur. Doğru parçalarıyla sınırlanan bu kapalı şekillere çokgen denir. Üç doğru bir üçgen, dört doğru bir dörtgen oluşturur.',
      d: g => { g.title('Çokgen Nasıl Oluşur?', 'Ardışık kesişen doğrular → kapalı şekil');
        const A = [450, 260], B = [700, 640], C = [200, 640];
        const ext = (P, Q, t) => { const dx = Q[0] - P[0], dy = Q[1] - P[1]; g.line(P[0] - dx * .35, P[1] - dy * .35, P[0] + dx * 1.35, P[1] + dy * 1.35, { t, lw: 3, color: 'muted', dash: [10, 8] }); };
        ext(A, B, g.e(.05, .15)); ext(B, C, g.e(.12, .22)); ext(C, A, g.e(.19, .29));
        g.poly([A, B, C], { t: g.e(.35, .5), fill: 'a1', color: 'a1', lw: 7 });
        const Q = [[1000, 300], [1380, 330], [1330, 640], [960, 600]]; Q.forEach((p, i) => { const q = Q[(i + 1) % 4]; ext(p, q, g.e(.5 + i * .05, .58 + i * .05)); });
        g.poly(Q, { t: g.e(.7, .85), fill: 'a2', color: 'a2', lw: 7 });
        g.txt('Üçgen', 450, 730, { size: 38, w: 900, a: g.e(.5, .55) }); g.txt('Dörtgen', 1170, 730, { size: 38, w: 900, a: g.e(.85, .9) });
      } },
    { t: 'Çokgenin elemanları', s: 'Çokgeni oluşturan doğru parçalarına kenar, kenarların birleştiği noktalara köşe denir. İki kenarın çokgenin içinde oluşturduğu açıya iç açı denir. Çokgenler kenar sayılarına göre adlandırılır: üçgen, dörtgen, beşgen, altıgen.',
      d: g => { g.title('Kenar – Köşe – İç Açı', 'Çokgenin elemanları');
        const pts = [], n = 5, cx = 420, cy = 480, R = 230; for (let i = 0; i < n; i++) { const an = -Math.PI / 2 + i * 2 * Math.PI / n; pts.push([cx + R * Math.cos(an), cy + R * Math.sin(an)]); }
        g.poly(pts, { fill: 'a4', color: 'ink', lw: 6, t: g.e(.02, .15) });
        pts.forEach((p, i) => g.dot(p[0], p[1], { label: 'ABCDE'[i], color: 'a3', a: g.e(.2, .3), lx: (p[0] - cx) * .22, ly: (p[1] - cy) * .22 }));
        g.chip('köşe', pts[1][0] + 110, pts[1][1] - 30, { size: 28, fill: 'a3', sc: g.pop(.25, .32) }); g.chip('kenar', (pts[1][0] + pts[2][0]) / 2 + 100, (pts[1][1] + pts[2][1]) / 2, { size: 28, fill: 'ink', color: 'card', sc: g.pop(.32, .4) });
        const cnt = [['Üçgen', 3], ['Dörtgen', 4], ['Beşgen', 5], ['Altıgen', 6]]; cnt.forEach(([nm, k], i) => { const a = g.e(.5 + i * .1, .6 + i * .1), x = 1000 + (i % 2) * 280, y = 330 + Math.floor(i / 2) * 280, ps = [];
          for (let j = 0; j < k; j++) { const an = -Math.PI / 2 + j * 2 * Math.PI / k; ps.push([x + 90 * Math.cos(an), y + 90 * Math.sin(an)]); } g.poly(ps, { fill: 'a1', color: 'a1', lw: 4, a }); g.txt(`${nm} (${k})`, x, y + 130, { size: 28, a }); });
      } },
    { t: 'Üçgenin iç açıları', s: 'Bir üçgenin iç açılarını kesip yan yana getirelim. Elli, altmış ve yetmiş derecelik açılar yan yana gelince bir doğru açı oluşturur. Demek ki bir üçgenin iç açılarının ölçüleri toplamı her zaman yüz seksen derecedir.',
      d: g => { g.title('Üçgenin İç Açıları Toplamı', '50° + 60° + 70° = 180°');
        const V = [[300, 640], [760, 640], [0, 0]]; const ang = [50, 60]; V[2] = [300 + 460 * Math.sin(60 * D2R) / Math.sin(70 * D2R) * Math.cos(50 * D2R), 640 - 460 * Math.sin(60 * D2R) / Math.sin(70 * D2R) * Math.sin(50 * D2R)];
        g.poly(V, { fill: 'a1', color: 'ink', lw: 5, a: g.e(.02, .1), fa: .12 });
        const cols = ['a1', 'a2', 'a4'], labs = ['50°', '60°', '70°'], deg = [50, 60, 70], c = g.x;
        const wedge = (k) => { const P = V[k], Q = V[(k + 1) % 3], R = V[(k + 2) % 3]; let d1 = Math.atan2(Q[1] - P[1], Q[0] - P[0]), d2 = Math.atan2(R[1] - P[1], R[0] - P[0]); let df = d2 - d1; while (df > Math.PI) df -= 2 * Math.PI; while (df < -Math.PI) df += 2 * Math.PI; return df < 0 ? { x: P[0], y: P[1], s: d2, w: -df } : { x: P[0], y: P[1], s: d1, w: df }; };
        const tgt = [1180, 640]; let st = Math.PI;
        [0, 1, 2].forEach(k => { const w = wedge(k), m = g.e(.35 + k * .15, .5 + k * .15, 'inout'); const x = w.x + (tgt[0] - w.x) * m, y = w.y + (tgt[1] - w.y) * m, s = w.s + (st - w.s) * m;
          c.save(); c.globalAlpha = g.e(.15, .25); c.beginPath(); c.moveTo(x, y); c.arc(x, y, 120, s, s + w.w); c.closePath(); c.fillStyle = g.col(cols[k]); c.fill(); c.restore();
          if (m > .95) { const mid = s + w.w / 2; g.txt(labs[k], x + 160 * Math.cos(mid), y + 160 * Math.sin(mid), { size: 32, color: cols[k] }); }
          else if (g.e(.15, .25) > 0) { const mid = w.s + w.w / 2; g.txt(labs[k], w.x + 130 * Math.cos(mid), w.y + 130 * Math.sin(mid), { size: 30, color: cols[k], a: 1 - m }); }
          st += w.w; });
        g.line(940, 640, 1420, 640, { lw: 5, t: g.e(.3, .4) });
        g.chip('Toplam 180°', 1180, 760, { size: 40, fill: 'a3', sc: g.pop(.82, .92) });
      } },
    { t: 'Dörtgenin iç açıları', s: 'Bir dörtgeni köşegeniyle iki üçgene ayırabiliriz. Her üçgenin iç açıları toplamı yüz seksen derece olduğundan, dörtgenin iç açıları toplamı yüz seksen artı yüz seksen, yani üç yüz altmış derecedir. Karede ve dikdörtgende dört açı da doksan derecedir.',
      d: g => { g.title('Dörtgenin İç Açıları', 'İki üçgen: 180° + 180° = 360°');
        const Q = [[250, 300], [700, 260], [760, 620], [300, 680]];
        g.poly([Q[0], Q[1], Q[2]], { fill: 'a1', color: 'ink', lw: 5, fa: g.e(.3, .4) * .35, a: g.e(.02, .1) }); g.poly([Q[0], Q[2], Q[3]], { fill: 'a2', color: 'ink', lw: 5, fa: g.e(.35, .45) * .35, a: g.e(.02, .1) });
        g.line(Q[0][0], Q[0][1], Q[2][0], Q[2][1], { t: g.e(.15, .3), dash: [12, 8], color: 'a3', lw: 5 });
        g.txt('180°', 560, 390, { size: 38, color: 'a1', a: g.e(.35, .45) }); g.txt('180°', 420, 560, { size: 38, color: 'a2', a: g.e(.4, .5) });
        g.chip('360°', 500, 780, { size: 44, fill: 'a3', sc: g.pop(.55, .65) });
        g.rr(1000, 300, 320, 320, 0, { fill: 'a4', a: g.e(.65, .75) * .25, stroke: 'a4', lw: 5 });
        [[1000, 300, 1, 1], [1320, 300, -1, 1], [1320, 620, -1, -1], [1000, 620, 1, -1]].forEach(([x, y, sx, sy]) => g.poly([[x + sx * 40, y], [x + sx * 40, y + sy * 40], [x, y + sy * 40]], { closed: false, color: 'a3', lw: 4, a: g.e(.75, .85) }));
        g.txt('4 × 90° = 360°', 1160, 700, { size: 36, a: g.e(.8, .9) });
      } },
    { t: 'Düzgün çokgenler', s: 'Bütün kenarları eşit uzunlukta ve bütün iç açıları eşit ölçüde olan çokgenlere düzgün çokgen denir. Eşkenar üçgen, kare, düzgün beşgen ve düzgün altıgen bunlara örnektir. Bal peteklerinin düzgün altıgen olduğunu biliyor muydun? Bir iç açının yanındaki doğru açıyı tamamlayan açıya dış açı denir: iç açı ile dış açının toplamı yüz seksen derecedir.',
      d: g => { g.title('Düzgün Çokgenler', 'Kenarlar eş, açılar eş');
        [[3, 'Eşkenar üçgen', '60°'], [4, 'Kare', '90°'], [5, 'Düzgün beşgen', '108°'], [6, 'Düzgün altıgen', '120°']].forEach(([k, nm, ia], i) => {
          const a = g.e(.05 + i * .12, .15 + i * .12), x = 250 + i * 370, y = 380, R = 120, ps = []; for (let j = 0; j < k; j++) { const an = -Math.PI / 2 + Math.PI / k * (k % 2 ? 0 : 1) + j * 2 * Math.PI / k; ps.push([x + R * Math.cos(an), y + R * Math.sin(an)]); }
          g.poly(ps, { fill: ['a1', 'a2', 'a4', 'a3'][i], color: ['a1', 'a2', 'a4', 'a3'][i], lw: 5, a, fa: .3 }); for (let j = 0; j < k; j++) g.tick(ps[j][0], ps[j][1], ps[(j + 1) % k][0], ps[(j + 1) % k][1], 1, { a, color: 'ink' });
          g.txt(nm, x, 560, { size: 30, w: 900, a }); g.txt('iç açı ' + ia, x, 605, { size: 28, color: 'muted', a }); });
        g.txt('iç açı + dış açı = 180°', 800, 740, { size: 40, a: g.e(.75, .85) }); g.txt('Kare: 90° + 90° = 180°', 800, 805, { size: 32, color: 'muted', a: g.e(.85, .93) });
      } }
    ],
    gens: [
      () => { const a = rnd(30, 90), b = rnd(20, 150 - a); return { type: 'input', q: `Bir üçgenin iki iç açısı ${a}° ve ${b}°'dir. Üçüncü açı kaç derecedir?`, answer: String(180 - a - b), num: true, explain: `180 − (${a} + ${b}) = ${180 - a - b}°` }; },
      () => { const a = rnd(60, 120), b = rnd(60, 120), c = rnd(60, 120); const d = 360 - a - b - c; if (d < 20 || d > 170) return null; return { type: 'input', q: `Bir dörtgenin üç iç açısı ${a}°, ${b}° ve ${c}°'dir. Dördüncü açı kaç derecedir?`, answer: String(d), num: true, explain: `360 − (${a} + ${b} + ${c}) = ${d}°` }; },
      () => { const k = rnd(3, 8); const nm = { 3: 'Üçgen', 4: 'Dörtgen', 5: 'Beşgen', 6: 'Altıgen', 7: 'Yedigen', 8: 'Sekizgen' }; return { type: 'mc', q: `${k} kenarlı çokgene ne ad verilir?`, choices: shuffle(Object.values(nm)).filter(x => x !== nm[k]).slice(0, 3).concat(nm[k]).sort(), answer: nm[k], explain: `Çokgenler kenar sayısına göre adlandırılır: ${k} kenar → ${nm[k]}.` }; },
      () => { const i = rnd(60, 160); return { type: 'input', q: `Bir çokgenin iç açılarından biri ${i}° ise bu köşedeki dış açı kaç derecedir?`, answer: String(180 - i), num: true, explain: `İç açı + dış açı = 180° → 180 − ${i} = ${180 - i}°` }; },
      () => ({ type: 'mc', q: 'Aşağıdakilerden hangisi her zaman düzgün çokgendir?', choices: shuffle(['Kare', 'Dikdörtgen', 'Çeşitkenar üçgen', 'Paralelkenar']), answer: 'Kare', explain: 'Karenin tüm kenarları ve tüm açıları eşittir. Dikdörtgenin kenarları eşit olmayabilir.' }),
      () => ({ type: 'tf', q: 'Eşkenar üçgenin her bir iç açısı 60°\'dir.', answer: 'Doğru', explain: '180° ÷ 3 = 60°.' })
    ] },

  /* ---------- 3.5 ---------- */
  { id: 't3l5', code: 'MAT.5.3.7', title: 'Çember ile Üçgen İnşası',
    goal: 'Kesişen iki çember yardımıyla eşkenar, ikizkenar ve çeşitkenar üçgen inşa ederiz.',
    scenes: [
    { t: 'Kenarlarına göre üçgenler', s: 'Üçgenleri kenar uzunluklarına göre üç gruba ayırırız. Üç kenarı da eşit olan üçgen eşkenar üçgendir. İki kenarı eşit olan üçgen ikizkenar üçgendir. Üç kenarı da farklı uzunlukta olan üçgen ise çeşitkenar üçgendir. Eşit kenarları küçük çizgilerle gösteririz.',
      d: g => { g.title('Kenarlarına Göre Üçgenler', 'Eşkenar – İkizkenar – Çeşitkenar');
        const T = [['Eşkenar', [[160, 600], [460, 600], [310, 340]], [1, 1, 1], 'a1'], ['İkizkenar', [[650, 600], [950, 600], [800, 280]], [0, 1, 1], 'a2'], ['Çeşitkenar', [[1120, 600], [1460, 600], [1220, 360]], [0, 0, 0], 'a4']];
        T.forEach(([n, P, tk, c], i) => { const a = g.e(.05 + i * .25, .18 + i * .25); g.poly(P, { fill: c, color: c, lw: 6, a, fa: .25 });
          const ticks = i === 0 ? [1, 1, 1] : i === 1 ? [0, 2, 2] : [1, 2, 3]; for (let k = 0; k < 3; k++) if (ticks[k]) g.tick(P[k][0], P[k][1], P[(k + 1) % 3][0], P[(k + 1) % 3][1], ticks[k], { a, color: 'ink' });
          g.txt(n, (P[0][0] + P[1][0]) / 2, 680, { size: 36, w: 900, a }); g.txt(['3 kenar eş', '2 kenar eş', 'kenarlar farklı'][i], (P[0][0] + P[1][0]) / 2, 730, { size: 28, color: 'muted', a }); });
      } },
    { t: 'Eşkenar üçgen inşası', s: 'Önce bir A B doğru parçası çizelim. Pergelin ucunu A noktasına koyup yarıçapı A B uzunluğu kadar olan bir çember çizelim. Sonra aynı yarıçapla B merkezli bir çember çizelim. İki çember iki noktada kesişir. Kesişim noktalarından birine C diyelim. A, B ve C noktalarını birleştirirsek eşkenar üçgen elde ederiz, çünkü üç kenar da yarıçapa eşittir.',
      d: g => { g.title('Eşkenar Üçgen İnşası', 'İki çember, aynı yarıçap = |AB|');
        const A = [650, 640], B = [950, 640], r = 300, C = circInter(A[0], A[1], r, B[0], B[1], r);
        g.line(A[0], A[1], B[0], B[1], { lw: 6, t: g.e(.02, .12) }); g.dot(A[0], A[1], { label: 'A', ly: 40, a: g.e(.02, .08) }); g.dot(B[0], B[1], { label: 'B', ly: 40, a: g.e(.08, .12) });
        g.circ(A[0], A[1], r, { stroke: 'a1', lw: 3, s: Math.PI, e: Math.PI + g.e(.15, .35) * Math.PI * 2, dash: [10, 6] });
        g.circ(B[0], B[1], r, { stroke: 'a2', lw: 3, s: Math.PI, e: Math.PI + g.e(.38, .58) * Math.PI * 2, dash: [10, 6] });
        g.dot(C[0], C[1], { label: 'C', color: 'a3', a: g.e(.6, .65) });
        g.poly([A, B, C], { t: g.e(.66, .8), color: 'a3', lw: 7, fill: 'a3' });
        if (g.p > .82) { g.tick(A[0], A[1], B[0], B[1], 1, { color: 'ink' }); g.tick(B[0], B[1], C[0], C[1], 1, { color: 'ink' }); g.tick(C[0], C[1], A[0], A[1], 1, { color: 'ink' }); }
        g.txt('|AC| = |BC| = |AB| = r', 1300, 260, { size: 34, a: g.e(.85, .93) });
      } },
    { t: 'İkizkenar üçgen inşası', s: 'Şimdi A merkezli çemberin yarıçapını yine A B kadar, B merkezli çemberin yarıçapını ise daha kısa alalım. Kesişim noktası C olsun. A C uzunluğu, A B uzunluğuna eşittir; çünkü ikisi de aynı çemberin yarıçapıdır. B C ise farklıdır. Böylece iki kenarı eşit olan bir ikizkenar üçgen elde ederiz.',
      d: g => { g.title('İkizkenar Üçgen İnşası', 'Yarıçaplardan biri |AB|, diğeri farklı');
        const A = [650, 640], B = [950, 640], r1 = 300, r2 = 200, C = circInter(A[0], A[1], r1, B[0], B[1], r2);
        g.line(A[0], A[1], B[0], B[1], { lw: 6 }); g.dot(A[0], A[1], { label: 'A', ly: 40 }); g.dot(B[0], B[1], { label: 'B', ly: 40 });
        g.circ(A[0], A[1], r1, { stroke: 'a1', lw: 3, s: Math.PI, e: Math.PI + g.e(.05, .25) * Math.PI * 2, dash: [10, 6] });
        g.circ(B[0], B[1], r2, { stroke: 'a2', lw: 3, s: Math.PI, e: Math.PI + g.e(.28, .45) * Math.PI * 2, dash: [10, 6] });
        g.dot(C[0], C[1], { label: 'C', color: 'a3', a: g.e(.48, .52), lx: 30 });
        g.poly([A, B, C], { t: g.e(.52, .68), color: 'a3', lw: 7, fill: 'a3' });
        if (g.p > .7) { g.tick(A[0], A[1], B[0], B[1], 2, { color: 'ink' }); g.tick(C[0], C[1], A[0], A[1], 2, { color: 'ink' }); }
        g.txt('|AC| = |AB| = 300', 1300, 260, { size: 34, a: g.e(.72, .8) }); g.txt('|BC| = 200', 1300, 320, { size: 34, a: g.e(.78, .86) }); g.chip('İkizkenar', 1300, 410, { size: 34, fill: 'a2', sc: g.pop(.86, .94) });
      } },
    { t: 'Çeşitkenar üçgen inşası', s: 'Son olarak iki çemberin yarıçaplarını hem A B uzunluğundan hem de birbirinden farklı seçelim. Bu durumda A B, A C ve B C uzunluklarının üçü de birbirinden farklı olur ve çeşitkenar bir üçgen elde ederiz. Unutma: iki çemberin kesişmesi için yarıçapların toplamı A B uzunluğundan büyük olmalıdır.',
      d: g => { g.title('Çeşitkenar Üçgen İnşası', 'Üç farklı uzunluk');
        const A = [650, 640], B = [950, 640], r1 = 250, r2 = 210, C = circInter(A[0], A[1], r1, B[0], B[1], r2);
        g.line(A[0], A[1], B[0], B[1], { lw: 6 }); g.dot(A[0], A[1], { label: 'A', ly: 40 }); g.dot(B[0], B[1], { label: 'B', ly: 40 });
        g.circ(A[0], A[1], r1, { stroke: 'a1', lw: 3, s: Math.PI, e: Math.PI + g.e(.05, .25) * Math.PI * 2, dash: [10, 6] });
        g.circ(B[0], B[1], r2, { stroke: 'a2', lw: 3, s: Math.PI, e: Math.PI + g.e(.28, .45) * Math.PI * 2, dash: [10, 6] });
        g.dot(C[0], C[1], { label: 'C', color: 'a3', a: g.e(.48, .52) });
        g.poly([A, B, C], { t: g.e(.52, .68), color: 'a4', lw: 7, fill: 'a4' });
        g.txt('|AB| = 300', 1300, 260, { size: 32, a: g.e(.7, .76) }); g.txt('|AC| = 250', 1300, 315, { size: 32, a: g.e(.74, .8) }); g.txt('|BC| = 210', 1300, 370, { size: 32, a: g.e(.78, .84) });
        g.chip('Çeşitkenar', 1300, 460, { size: 34, fill: 'a4', sc: g.pop(.85, .93) });
      } },
    { t: 'Genelleme', s: 'Genelleyelim. İki çemberin yarıçapları da A B uzunluğuna eşitse eşkenar üçgen oluşur. Yarıçaplardan yalnızca biri A B uzunluğuna eşitse ya da iki yarıçap birbirine eşitse ikizkenar üçgen oluşur. Hepsi farklıysa çeşitkenar üçgen oluşur. Çemberin özelliklerini kullanmak, üçgen inşa etmenin etkili bir yoludur.',
      d: g => { g.title('Genelleme', 'Çember yarıçapları → üçgen türü');
        g.table(220, 250, [420, 320, 420], 100, [['Yarıçaplar', 'Üçgen', 'Eşit kenar'], ['r₁ = r₂ = |AB|', 'Eşkenar', '3'], ['r₁ = |AB| veya r₁ = r₂', 'İkizkenar', '2'], ['hepsi farklı', 'Çeşitkenar', 'yok']], { a: g.e(.02, .15), size: 34, hi: (j, i) => j > 0 && i === 1 && g.p > .3 + j * .15 ? ['', 'a1', 'a2', 'a4'][j] : null });
        g.mascot(800, 760, .8, { a: g.e(.85, .92) });
      } }
    ],
    gens: [
      () => { const t = pick(['e', 'i', 'c']); let s; if (t === 'e') { const a = rnd(3, 12); s = [a, a, a]; } else if (t === 'i') { const a = rnd(4, 12), b = rnd(3, 2 * a - 1); if (a === b) return null; s = shuffle([a, a, b]); } else { const a = rnd(5, 12), b = rnd(3, a - 1), c = rnd(a - b + 1, a + b - 1); if (new Set([a, b, c]).size < 3) return null; s = [a, b, c]; }
        const ans = { e: 'Eşkenar', i: 'İkizkenar', c: 'Çeşitkenar' }[t]; return { type: 'mc', q: `Kenar uzunlukları ${s.join(' cm, ')} cm olan üçgen hangi türdendir?`, choices: ['Eşkenar', 'İkizkenar', 'Çeşitkenar'], answer: ans, explain: `${t === 'e' ? 'Üç kenar eşit' : t === 'i' ? 'İki kenar eşit' : 'Kenarların hepsi farklı'} → ${ans} üçgen.` }; },
      () => ({ type: 'mc', q: '|AB| = 6 cm. A merkezli ve B merkezli iki çember, yarıçapları 6 cm olacak şekilde çiziliyor. Kesişim noktası C ise ABC üçgeni hangi türdendir?', choices: ['Eşkenar', 'İkizkenar', 'Çeşitkenar'], answer: 'Eşkenar', explain: '|AC| = |BC| = |AB| = 6 cm. Üç kenar eşit.' }),
      () => { const ab = rnd(5, 9), r = rnd(ab - 3, ab - 1); return { type: 'mc', q: `|AB| = ${ab} cm. A merkezli çemberin yarıçapı ${ab} cm, B merkezli çemberin yarıçapı ${r} cm. Kesişim noktası C ise ABC üçgeni hangi türdendir?`, choices: ['Eşkenar', 'İkizkenar', 'Çeşitkenar'], answer: 'İkizkenar', explain: `|AC| = ${ab} cm = |AB|, |BC| = ${r} cm. İki kenar eşit.` }; },
      () => { const a = rnd(3, 15); return { type: 'input', q: `Bir kenarı ${a} cm olan eşkenar üçgenin çevresi kaç cm'dir?`, answer: String(3 * a), num: true, explain: `3 × ${a} = ${3 * a} cm` }; },
      () => { const a = rnd(5, 12), b = rnd(3, 9); return { type: 'input', q: `İkizkenar bir üçgenin eşit kenarları ${a} cm, diğer kenarı ${b} cm'dir. Çevresi kaç cm'dir?`, answer: String(2 * a + b), num: true, explain: `${a} + ${a} + ${b} = ${2 * a + b} cm` }; }
    ] }
  ]
});
