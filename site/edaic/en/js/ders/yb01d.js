(() => {
  'use strict';
  const VIZ = window.VIZ;
  const ortala = { a: 'middle', c: 'b' };
  const grafikBoyutu = { vb: [600, 290], vbDar: [360, 260] };
  const sayi = n => n.toLocaleString('en-GB', { maximumFractionDigits: 2 });

  VIZ.yb01d_olcum = el => SEKIL.grafik(el, {
    ...grafikBoyutu, baslik: 'Inverse relationship between pH and ionised calcium',
    x: { min: -0.1, max: 0.1, ad: 'Change in pH from baseline', adimlar: [-0.1, 0, 0.1] },
    y: { min: -0.16, max: 0.16, ad: '', adimlar: [-0.16, 0, 0.16] },
    param: [{ id: 'ph', ad: 'Change in pH', min: -0.1, max: 0.1, adim: 0.1, deger: 0.1 }],
    egriler: [{ f: x => -1.6 * x, renk: 'basic' }],
    yatay: () => [{ y: 0 }],
    dikey: p => [{ x: p.ph, renk: 'clin' }],
    noktalar: p => [{ x: p.ph, y: -1.6 * p.ph, renk: 'clin' }],
    ek: (S, p, X, Y) => S.t(X(0.096), Y(0.13), 'Δ Ionised Ca²⁺ (mg/dL)', { a: 'end' }),
    okuma: p => (p.ph ? 'Ionised calcium relative to baseline is about 0.16 mg/dL ' + (p.ph > 0 ? 'lower.' : 'artar.') : 'When pH is constant, the change due to this mechanism is zero.') + ' [[K7 s. 2182]]',
  });

  // Karar ve iki olası sonuç aynı anda görünür. Adım seçimi klinik soruyu değiştirir.
  function karar(S, soru, evet, hayir) {
    const orta = S.w / 2, sol = orta / 2, sag = orta + sol;
    const boy = S.dar ? 108 : 136, kutuEn = orta - 16;
    const elmas = [ [orta, 8], [orta + boy, 64], [orta, 120], [orta - boy, 64], [orta, 8] ];
    function dal(x, ad, sonuc, renk) {
      const kenar = x < orta ? orta - boy / 2 : orta + boy / 2;
      return S.ok([ [kenar, 92], [x, 119], [x, 159] ], { renk }) +
        S.t(x + 9, 144, ad, { renk, c: 'b' }) +
        S.kutu(x - kutuEn / 2, 164, kutuEn, 66, { yazi: sonuc, renk, dolgu: renk + '-soft' });
    }
    return S.cizgi(elmas, { renk: 'basic', dolgu: 'basic-soft' }) +
      S.t(orta, 60, soru, ortala) + dal(sol, 'Yes', evet, 'clin') + dal(sag, 'No', hayir, 'basic');
  }
  function algoritma(el, baslik, adimlar) {
    return SEKIL.adim(el, { vb: [590, 244], vbDar: [360, 244], baslik, oto: false,
      adimlar: adimlar.map(([ad, soru, evet, hayir, metin]) => ({
        ad, metin, ciz: S => karar(S, soru, evet, hayir),
      })),
    });
  }

  VIZ.yb01d_hiper = el => algoritma(el, 'Volume and treatment response in symptomatic hypercalcaemia', [
    ['Volume status', ['Volume deficit', 'corrected?'], ['Loop diuretic', 'for diuresis'], ['With IV saline', 'rehydration'], YB01D_OKUMA.hiper[0] + ' ' + YB01D_OKUMA.hiper[1]],
    ['After diuresis', ['Is further Ca', 'reduction needed?'], ['Consider a bisphosphonate', 'or calcitonin'], ['Investigate the cause', 'and treat it'], YB01D_OKUMA.hiper[2] + ' Once the acute danger is controlled, treatment of the cause is planned. [[K7 s. 2184]]'],
  ]);

  VIZ.yb01d_tuz = el => SEKIL.grafik(el, {
    ...grafikBoyutu, baslik: 'Elemental calcium in equal volumes',
    x: { min: 0, max: 10, ad: '10% solution volume (mL)', adimlar: [0, 5, 10] },
    y: { min: 0, max: 272, ad: '', adimlar: [0, 93, 272] },
    param: [{ id: 'hacim', ad: 'Volume compared', min: 0, max: 10, adim: 1, deger: 10, birim: 'mL' }],
    egriler: [
      { f: x => x * 27.2, renk: 'clin' },
      { f: x => x * 9.3, renk: 'basic', kesik: true },
    ],
    dikey: p => [{ x: p.hacim }],
    noktalar: p => [{ x: p.hacim, y: 27.2 * p.hacim, renk: 'clin' }, { x: p.hacim, y: 9.3 * p.hacim, renk: 'basic' }],
    ek: (S, p, X, Y) => S.t(X(0.3), Y(245), 'Elemental Ca²⁺ (mg)') +
      S.t(X(7.2), Y(7.2 * 27.2) - 14, 'Chloride', { a: 'end', c: 'b', renk: 'clin' }) +
      S.t(X(7.6), Y(7.6 * 9.3) + 23, 'Gluconate', { a: 'middle', c: 'b', renk: 'basic' }),
    okuma: p => p.hacim + ' mL of calcium chloride contains ' + sayi(27.2 * p.hacim) + ' mg and calcium gluconate ' + sayi(9.3 * p.hacim) + ' mg of elemental Ca²⁺. [[K7 s. 2187]]',
  });

  function yol(S, d, dolgu, kenar, kalinlik = 2) {
    return '<path d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(kenar) +
      '" stroke-width="' + kalinlik + '" stroke-linejoin="round" stroke-linecap="round"/>';
  }

  // Kesit solda sitoplazmayı, sağda hücre dışı sıvıyı gösterir.
  function hucre(S, t, lizis) {
    const w = S.w, x = w * 0.49;
    const zar = 'M-6 42 Q' + (x - 26) + ' 24 ' + x + ' 82 Q' + (x + 9) + ' 104 ' + (x + 8) + ' 122';
    const altZar = 'Q' + (x + 8) + ' 192 ' + (x - 24) + ' 200 Q60 218 -6 197';
    let s = yol(S, zar + ' L' + (x + 8) + ' 150 ' + altZar + ' Z', 'basic-soft', 'none');
    s += yol(S, zar + (lizis ? 'l-9 5 7 4' : 'L' + (x + 8) + ' 150 ' + altZar), 'none', 'basic', 5);
    if (lizis) s += yol(S, 'M' + (x + 18) + ' 145 l-10 5 ' + altZar, 'none', 'basic', 5);
    s += '<ellipse cx="' + (x * 0.38) + '" cy="100" rx="33" ry="24" fill="' + S.renk('basic-soft') + '" stroke="' + S.renk('basic') + '"/>' +
      S.daire(x * 0.38 - 5, 96, 7, { dolgu: 'basic', renk: 'basic' });
    // Çekirdek ve mitokondri hücre içini ayırt ettirir.
    s += '<g transform="translate(30 159) rotate(8)">' +
      yol(S, 'M0 5 C-6 -8 12 -15 26 -10 S56 -9 53 4 S29 15 14 13 Q3 13 0 5Z', 'clin-soft', 'clin') +
      yol(S, 'M4 1 Q11 -10 13 0 T22 1 T32 0 T43 0', 'none', 'clin') + '</g>';
    const yolak = [ [w * 0.79, 134], [x + 8, 134], [x - 49, 151] ];
    if (lizis) yolak.reverse();
    return s + S.ok(yolak, { renk: 'accent' }) + S.akis(yolak, t, { renk: 'accent', n: 5 }) +
      S.t(14, 22, 'Intracellular', { c: 'b' }) + S.t(w - 14, 22, 'Extracellular', { a: 'end', c: 'b' }) +
      S.t(w * 0.79, 114, 'Phosphate', ortala) + S.t(w / 2, 244, 'Plasma phosphorus ' + (lizis ? '↑' : '↓'), ortala);
  }

  function tubul(S, t) {
    const w = S.w;
    let s = S.t(14, 22, 'Proximal tubule lumen', { c: 'b' });
    for (let i = 0; i < 8; i++) {
      const x = w * i / 8, en = w / 8;
      s += '<g transform="translate(' + x + ' 113)">' +
        yol(S, 'M0 0 Q' + (en / 2) + ' -5 ' + en + ' 0 v54 q-8 7 -16 2 H4 Z', 'basic-soft', 'basic') +
        S.daire(en / 2, 36, 7, { renk: 'basic', dolgu: 'basic' });
      for (let j = 1; j < 8; j++) s += yol(S, 'M' + (en * j / 8) + ' 0 v-8', 'none', 'basic');
      s += '</g>';
    }
    const akis = [ [20, 74], [w - 20, 74] ];
    return s + S.ok(akis, { renk: 'accent' }) + S.akis(akis, t, { renk: 'accent', n: 7 }) +
      S.t(w / 2, 59, 'Urinary phosphate excretion ↑', ortala) +
      S.ok([ [w / 2, 91], [w / 2, 192] ], { renk: 'muted', kesik: true }) +
      S.t(w / 2, 222, 'Reabsorption into blood ↓', ortala);
  }

  VIZ.yb01d_fosfat = el => SEKIL.sahne(el, {
    vb: [560, 260], vbDar: [360, 260], hareket: true, baslik: 'Movement of phosphate between compartments',
    secenek: { id: 'durum', ad: 'Mechanism', liste: [
      { d: 'insulin', ad: 'Insulin' }, { d: 'lizis', ad: 'Tumour lysis' }, { d: 'pth', ad: 'PTH' },
    ] },
    ciz: (S, t, p) => p.durum === 'pth' ? tubul(S, t) : hucre(S, t, p.durum === 'lizis'),
    metin: p => YB01D_OKUMA.fosfat[{ insulin: 0, lizis: 1, pth: 2 }[p.durum]],
  });

  VIZ.yb01d_renal = el => SEKIL.cizim(el, {
    baslik: 'The two main sites of magnesium reabsorption',
    giris: 'Select a tubule segment to see the share of filtered magnesium reabsorbed. [[K7 s. 2191]]',
    gorunumler: [{ ad: 'Section of a renal tubule', resim: '../img/yogun/01d-nefron.webp', en: 1024, boy: 683,
      kirp: [90, 0, 655, 683], noktalar: [
        { x: 350, y: 270, ad: 'Proximal tubule', metin: '25% of filtered magnesium is reabsorbed in the proximal tubule. [[K7 s. 2191]]' },
        { x: 646, y: 305, ad: 'Thick ascending limb', metin: '50–60% of filtered magnesium is reabsorbed in the thick ascending limb of the loop of Henle. [[K7 s. 2191]]' },
      ] }],
  });

  VIZ.yb01d_toksisite = el => algoritma(el, 'Treatment decisions in hypermagnesaemia', [
    ['Clinical severity', ['Is the elevation mild', 'and asymptomatic?'], ['Stop the source', 'of magnesium'], ['Consider', 'IV calcium'], YB01D_OKUMA.toksisite[0] + ' ' + YB01D_OKUMA.toksisite[1]],
    ['Elimination', ['Renal function', 'adequate?'], ['IV fluid and', 'loop diuretic'], ['In marked impairment', 'dialysis'], YB01D_OKUMA.toksisite[2] + ' ' + YB01D_OKUMA.toksisite[3]],
  ]);

  VIZ.yb01d_konduit = el => SEKIL.cizim(el, {
    baslik: 'Ureter, ileal conduit and stoma', giris: YB01D_OKUMA.konduit[0],
    gorunumler: [{ ad: 'Conduit', resim: '../img/yogun/01d-konduit.webp', en: 1024, boy: 683, noktalar: [
      { x: 124, y: 203, ad: 'Ureter', metin: YB01D_OKUMA.konduit[1] },
      { x: 491, y: 463, ad: 'Ileal conduit', metin: YB01D_OKUMA.konduit[2] },
      { x: 929, y: 387, ad: 'Stoma', metin: YB01D_OKUMA.konduit[3] },
    ] }],
  });
})();
