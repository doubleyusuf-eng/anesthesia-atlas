(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, entries) => ({ id: 'kip', ad, liste: entries.map(([d, ad]) => ({ d, ad })) });
  const orta = { a: 'middle', c: 'b' };
  const yol = (S, d, renk, dolgu = 'none', w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const grup = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`;

  function zar(S, y, bosluk) {
    let out = '';
    for (let x = 14; x < S.w - 8; x += 16) {
      if (Math.abs(x - S.w / 2) < bosluk) continue;
      for (const yon of [1, -1]) {
        const h = yon === 1 ? y : y + 46;
        out += grup(x, h, `<g transform="scale(1 ${yon})">` +
          yol(S, 'M-2 4l-2 7 3 4 -2 6 M2 4l3 7 -2 4 2 5', 'basic') +
          S.daire(0, 0, 5, { renk: 'basic', dolgu: 'basic-soft' }) + '</g>');
      }
    }
    return out;
  }

  VIZ.a12c_blok = el => SEKIL.sahne(el, {
    baslik: 'Asetilkolin ve gevşeticinin α bağlanma yerinde yarışması',
    vb: [640, 259], vbDar: [360, 259], hareket: true, sure: 5,
    secenek: sec('Bağlanan molekül', [ ['ilac', 'Gevşetici'], ['ach', 'Asetilkolin'] ]),
    ciz(S, t, p) {
      const x = S.w / 2, ilac = p.kip === 'ilac';
      const u = Math.min(1, t / 2.2);
      const rakip = 18 * Math.sin(Math.PI * t / 5);
      const ligand = (dx, dy, buyuk) => grup(x + dx, dy,
        (buyuk ? yol(S, 'M-43 -2l6 -10 13 0 6 10 -6 10 -13 0z M-18 -2l7 -5 8 6', 'clin', 'clin-soft') :
          yol(S, 'M-23 -6l7 7 7 -6 8 5', 'basic')) +
        S.daire(0, 0, 8, { renk: buyuk ? 'clin' : 'basic', dolgu: buyuk ? 'clin-soft' : 'basic-soft' }) +
        S.t(0, 5, '+', { a: 'middle', renk: buyuk ? 'clin' : 'basic' }));
      let svg = zar(S, 150, 64);
      // The concave extracellular pocket is continuous with the membrane-spanning subunit.
      const parca = 'M-56 134Q-74 116 -64 93Q-62 83 -53 83Q-52 99 -43 99Q-32 99 -32 83Q-16 75 -9 93Q-3 105 -8 124L-15 151L-9 197Q-13 210 -25 201L-32 162L-40 198Q-47 209 -51 197L-46 153Z';
      svg += grup(x, 0, yol(S, parca, 'basic', 'basic-soft') +
        `<g transform="scale(-1 1)">${yol(S, parca, 'basic', 'basic-soft')}</g>` +
        S.t(-42, 130, 'α', orta));
      svg += ligand(-93 + 50 * u, 46 + 44 * u, ilac);
      svg += ligand(44 - rakip, 47 + rakip, !ilac);
      return svg + S.t(x - 66, 23, ilac ? 'Gevşetici' : 'ACh', orta) +
        S.t(x + 52, 23, ilac ? 'ACh' : 'Gevşetici', orta) +
        S.t(x, 238, 'Postjunksiyonel kas zarı', orta);
    },
    metin: p => (p.kip === 'ilac' ? 'Gevşeticinin kuaterner amonyum grubu α alt birimine bağlanınca ACh’nin etkisi azalır.' :
      'ACh ve gevşetici aynı bağlanma yeri için yarışır.') + ' [[K3 s. 191]] Periferik sinir stimülatörüyle blok saptanması için reseptör işgali %70’i aşmalıdır. [[K3 s. 192]]'
  });

  VIZ.a12c_potasyum = el => SEKIL.sahne(el, {
    baslik: 'Dış potasyum, istirahat potansiyeli ve blok şiddeti',
    vb: [640, 300], vbDar: [360, 300],
    secenek: sec('Potasyum durumu', [ ['az', 'Akut hipokalemi'], ['cok', 'Hiperkalemi'] ]),
    ciz(S, t, p) {
      const az = p.kip === 'az', w = S.w, x = w * .55, y = az ? 126 : 55;
      let svg = S.t(16, 26, 'Hücre dışı K⁺', { c: 'b' });
      for (let i = 0; i < (az ? 2 : 6); i++) {
        svg += S.t(20 + (i % 3) * w * .105, 52 + Math.floor(i / 3) * 21, 'K⁺', { renk: 'basic' });
      }
      svg += `<svg x="5" y="82" width="${w * .41}" height="60">${zar(S, 5, 0)}</svg>` +
        S.t(16, 169, 'Kas lifi', { c: 'm' }) +
        S.t(w - 15, 26, 'Zar potansiyeli', { a: 'end', c: 'b' }) +
        S.cizgi([ [x, 92], [w - 20, 92] ], { renk: 'muted', kesik: true }) +
        S.cizgi([ [x, 92], [x + 21, 92], [x + 40, y], [w - 20, y] ], { renk: 'basic', w: 4 }) +
        S.t(w - 15, 169, az ? 'Daha negatif' : 'Daha az negatif', { a: 'end', renk: 'basic' });
      for (const [i, ad] of ['Nondepolarizan', 'Depolarizan'].entries()) {
        const cx = w * (i ? .75 : .25), guclu = i ? !az : az;
        svg += S.t(cx, 213, ad, orta) + S.ok([ [cx, guclu ? 257 : 230], [cx, guclu ? 230 : 257] ], { renk: 'clin', w: 4 }) +
          S.t(cx, 284, guclu ? 'Blok güçlenir' : 'Blok zayıflar', { a: 'middle', renk: 'clin' });
      }
      return svg;
    },
    metin: p => (p.kip === 'az' ? 'Akut hipokalemide istirahat potansiyeli daha negatif olur ve nondepolarizan blok güçlenir.' :
      'Hiperkalemide depolarizan blok güçlenirken nondepolarizan blok zayıflar.') + ' [[K3 s. 194]]'
  });

  VIZ.a12c_doz = el => SEKIL.grafik(el, {
    baslik: 'Rokuronyum dozuna göre entübasyon koşullarına ulaşma süresi',
    vb: [640, 245], vbDar: [360, 245],
    secenek: sec('Rokuronyum dozu', [ ['standart', '0,6 mg/kg'], ['yuksek', '0,9–1,2 mg/kg'] ]),
    x: { min: 0, max: 126, ad: 'Entübasyon koşullarına ulaşma süresi (s)', adimlar: [0, 60, 100, 120] },
    y: { min: 0, max: 3, ad: '' },
    ek(S, p, X, Y) {
      const satir = (y, ad, standart) => {
        const renk = (p.kip === 'standart') === standart ? 'clin' : 'muted';
        const v = standart ? 100 : 60;
        return S.t(X(0) + 6, Y(y) - 14, ad, { renk, c: 'b' }) +
          S.cizgi([ [X(0), Y(y)], [X(v), Y(y)] ], { renk, kesik: true, w: 1.5 }) +
          (standart ? S.cizgi([ [X(100), Y(y)], [X(120), Y(y)] ], { renk, w: 9 }) :
            S.daire(X(60), Y(y), 6, { renk, dolgu: renk }));
      };
      return satir(2, '0,6 mg/kg', true) + satir(.65, '0,9–1,2 mg/kg', false);
    },
    okuma: p => p.kip === 'standart' ? '0,6 mg/kg ile entübasyon koşullarına 100–120 saniyede ulaşılır. Etki süresi vekuronyuma benzer. [[K3 s. 195]]' :
      '0,9–1,2 mg/kg ile süre 60 saniyeye inebilir, ancak ilacın etki süresi belirgin uzar. [[K3 s. 195]] Yüksek dozda kalp hızı artabilir. [[K3 s. 196]]'
  });

  VIZ.a12c_yikim = el => SEKIL.sahne(el, {
    baslik: 'Ester bağı ve Hofmann eliminasyonunda değişen bağlar',
    vb: [640, 258], vbDar: [360, 258], hareket: true, sure: 5,
    secenek: sec('Yıkım yolu', [ ['ester', 'Atrakuryum · ester'], ['hof', 'Atrakuryum · Hofmann'], ['sis', 'Sisatrakuryum'] ]),
    ciz(S, t, p) {
      const x = S.w / 2, ester = p.kip === 'ester', u = Math.min(1, t / 2);
      const form = (x, y, label, renk) => S.t(x, y, label, { ...orta, renk });
      const bag = (x1, y1, x2, y2, renk) => S.cizgi([ [x1, y1], [x2, y2] ], { renk, w: 2.5 });
      // R groups stand for the omitted remainder of the molecule.
      const sol = ester ? 'R–C' : 'R₃N⁺';
      const sag = ester ? 'O–R′' : 'CH₂–CH₂–COOR′';
      const b = ester ? -4 : -54;
      let govde = form(b - 24, 82, sol, 'ink') + bag(b - 4, 76, b + 14, 76, 'clin') +
        S.t(b + 18, 82, sag, { c: 'b' });
      if (ester) {
        govde += form(b - 13, 49, 'O', 'ink') + bag(b - 15, 55, b - 15, 66, 'ink') + bag(b - 11, 55, b - 11, 66, 'ink');
      }
      // Follow the two sides of the highlighted bond into the product row.
      const v = Math.min(1, t / 2.8);
      const dx = u * 12;
      const iz = (sx, ex, renk) => {
        const px = S.lerp(sx, ex, v);
        const py = S.lerp(86, 164, v);
        return S.cizgi([ [sx, 87], [ex, 164] ], { renk, kesik: true, soluk: true, w: 1 }) +
          S.daire(px, py, 3, { renk, dolgu: renk });
      };
      govde += S.ok([ [0, 96], [0, 148] ], { renk: 'muted' }) +
        iz(b - 20, -75, 'basic') + iz(b + (ester ? 48 : 95), 81, 'clin') +
        form(-63 - dx, 184, ester ? 'R–COOH' : 'R₃N', 'basic') +
        form(0, 184, '+', 'muted') +
        form(69 + dx, 184, ester ? 'HO–R′' : 'CH₂=CH–COOR′', 'clin') +
        form(-63 - dx, 213, ester ? 'Asit' : 'Laudanozin', 'basic') +
        form(69 + dx, 213, ester ? 'Alkol' : 'Akrilat', 'clin');
      return S.t(x, 22, ester ? 'Ester hidrolizi' : 'Hofmann eliminasyonu', orta) + grup(x, 0, govde) +
        S.t(x, 247, 'R, R′ · molekülün kalan bölümleri', { a: 'middle', c: 'm' });
    },
    metin: p => ({
      ester: 'Nonspesifik esterazlar atrakuryum metabolizmasının %60’ını karşılar. Yolun ürünleri kuaterner asit, kuaterner alkol ve laudanozindir. [[K3 s. 197]]',
      hof: 'Normal vücut sıcaklığı ve pH’sında atrakuryum kendiliğinden laudanozin ve kuaterner monoakrilata ayrılır. [[K3 s. 197]]',
      sis: 'Sisatrakuryumun başlıca yıkım yolu Hofmann eliminasyonudur. Oluşan monokuaterner akrilat daha sonra esterazlarla monokuaterner alkol ve akrilik aside ayrılır. [[K3 s. 197]]'
    })[p.kip]
  });

  VIZ.a12c_izomer = el => SEKIL.grafik(el, {
    baslik: 'Eşit başlangıç düzeyinden yarıya inme süresinin karşılaştırılması',
    vb: [640, 270], vbDar: [360, 270],
    secenek: sec('İzomer', [ ['ct', 'Sis-trans'], ['tt', 'Trans-trans'], ['cc', 'Sis-sis'] ]),
    x: { min: 0, max: 10.4, ad: 'Zaman (diğer izomerlerin yarı ömrü birimi)', adimlar: [0, 1, 10] },
    y: { min: 0, max: 100, ad: 'Başlangıca göre kalan (%)', adimlar: [0, 50, 100] },
    yatay: () => [{ y: 50 }],
    egriler: [{ renk: 'basic', f: (x, p) => 100 * Math.pow(.5, x / (p.kip === 'cc' ? 10 : 1)) }],
    noktalar: p => [{ x: p.kip === 'cc' ? 10 : 1, y: 50, renk: 'clin' }],
    okuma: p => p.kip === 'cc' ? 'Sis-sis izomerinin yarı ömrü diğerlerinin 10 katı, potensi ise yaklaşık %10’udur. Enzimatik metabolizmaya uğramaz. [[K3 s. 198]]' :
      'Sis-trans ve trans-trans izomerlerini plazma kolinesterazı metabolize eder. [[K3 s. 199]]'
  });
})();
