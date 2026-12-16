(() => {
  'use strict';
  const VIZ = window.VIZ;
  const ortala = { a: 'middle', c: 'b' };
  const grafikBoyutu = { vb: [600, 290], vbDar: [360, 260] };
  const sayi = n => n.toLocaleString('es-ES', { maximumFractionDigits: 2 });

  VIZ.yb01d_olcum = el => SEKIL.grafik(el, {
    ...grafikBoyutu, baslik: 'Relación inversa entre el pH y el calcio ionizado',
    x: { min: -0.1, max: 0.1, ad: 'Cambio del pH respecto al basal', adimlar: [-0.1, 0, 0.1] },
    y: { min: -0.16, max: 0.16, ad: '', adimlar: [-0.16, 0, 0.16] },
    param: [{ id: 'ph', ad: 'Cambio del pH', min: -0.1, max: 0.1, adim: 0.1, deger: 0.1 }],
    egriler: [{ f: x => -1.6 * x, renk: 'basic' }],
    yatay: () => [{ y: 0 }],
    dikey: p => [{ x: p.ph, renk: 'clin' }],
    noktalar: p => [{ x: p.ph, y: -1.6 * p.ph, renk: 'clin' }],
    ek: (S, p, X, Y) => S.t(X(0.096), Y(0.13), 'Δ Ca²⁺ ionizado (mg/dL)', { a: 'end' }),
    okuma: p => (p.ph ? 'Respecto al valor basal, el calcio ionizado es unos 0,16 mg/dL ' + (p.ph > 0 ? 'menor.' : 'mayor.') : 'Con el pH constante, el cambio debido a este mecanismo es nulo.') + ' [[K7 s. 2182]]',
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
      S.t(orta, 60, soru, ortala) + dal(sol, 'Sí', evet, 'clin') + dal(sag, 'No', hayir, 'basic');
  }
  function algoritma(el, baslik, adimlar) {
    return SEKIL.adim(el, { vb: [590, 244], vbDar: [360, 244], baslik, oto: false,
      adimlar: adimlar.map(([ad, soru, evet, hayir, metin]) => ({
        ad, metin, ciz: S => karar(S, soru, evet, hayir),
      })),
    });
  }

  VIZ.yb01d_hiper = el => algoritma(el, 'Volumen y respuesta al tratamiento en la hipercalcemia sintomática', [
    ['Volemia', ['¿Hipovolemia', 'corregida?'], ['Diuresis con', 'diurético de asa'], ['Rehidratación', 'con salino IV'], YB01D_OKUMA.hiper[0] + ' ' + YB01D_OKUMA.hiper[1]],
    ['Tras la diuresis', ['¿Hace falta', 'bajar más el Ca?'], ['Valorar bisfosfonato', 'o calcitonina'], ['Investigar la causa', 'y tratarla'], YB01D_OKUMA.hiper[2] + ' Una vez resuelto el peligro agudo, se planifica el tratamiento etiológico. [[K7 s. 2184]]'],
  ]);

  VIZ.yb01d_tuz = el => SEKIL.grafik(el, {
    ...grafikBoyutu, baslik: 'Calcio elemental en volúmenes iguales',
    x: { min: 0, max: 10, ad: 'Volumen al 10% (mL)', adimlar: [0, 5, 10] },
    y: { min: 0, max: 272, ad: '', adimlar: [0, 93, 272] },
    param: [{ id: 'hacim', ad: 'Volumen comparado', min: 0, max: 10, adim: 1, deger: 10, birim: 'mL' }],
    egriler: [
      { f: x => x * 27.2, renk: 'clin' },
      { f: x => x * 9.3, renk: 'basic', kesik: true },
    ],
    dikey: p => [{ x: p.hacim }],
    noktalar: p => [{ x: p.hacim, y: 27.2 * p.hacim, renk: 'clin' }, { x: p.hacim, y: 9.3 * p.hacim, renk: 'basic' }],
    ek: (S, p, X, Y) => S.t(X(0.3), Y(245), 'Ca²⁺ elemental (mg)') +
      S.t(X(7.2), Y(7.2 * 27.2) - 14, 'Cloruro', { a: 'end', c: 'b', renk: 'clin' }) +
      S.t(X(7.6), Y(7.6 * 9.3) + 23, 'Gluconato', { a: 'middle', c: 'b', renk: 'basic' }),
    okuma: p => p.hacim + ' mL de cloruro cálcico contienen ' + sayi(27.2 * p.hacim) + ' mg y el mismo volumen de gluconato cálcico contiene ' + sayi(9.3 * p.hacim) + ' mg de Ca²⁺ elemental. [[K7 s. 2187]]',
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
      S.t(14, 22, 'Intracelular', { c: 'b' }) + S.t(w - 14, 22, 'Extracelular', { a: 'end', c: 'b' }) +
      S.t(w * 0.79, 114, 'Fosfato', ortala) + S.t(w / 2, 244, 'Fósforo plasmático ' + (lizis ? '↑' : '↓'), ortala);
  }

  function tubul(S, t) {
    const w = S.w;
    let s = S.t(14, 22, 'Luz del túbulo proximal', { c: 'b' });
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
      S.t(w / 2, 59, 'Fosfato en orina ↑', ortala) +
      S.ok([ [w / 2, 91], [w / 2, 192] ], { renk: 'muted', kesik: true }) +
      S.t(w / 2, 222, 'Reabsorción a la sangre ↓', ortala);
  }

  VIZ.yb01d_fosfat = el => SEKIL.sahne(el, {
    vb: [560, 260], vbDar: [360, 260], hareket: true, baslik: 'Paso del fosfato entre compartimentos',
    secenek: { id: 'durum', ad: 'Mecanismo', liste: [
      { d: 'insulin', ad: 'Insulina' }, { d: 'lizis', ad: 'Lisis tumoral' }, { d: 'pth', ad: 'PTH' },
    ] },
    ciz: (S, t, p) => p.durum === 'pth' ? tubul(S, t) : hucre(S, t, p.durum === 'lizis'),
    metin: p => YB01D_OKUMA.fosfat[{ insulin: 0, lizis: 1, pth: 2 }[p.durum]],
  });

  VIZ.yb01d_renal = el => SEKIL.cizim(el, {
    baslik: 'Las dos regiones principales de reabsorción del magnesio',
    giris: 'Seleccione un segmento tubular para ver la fracción reabsorbida del magnesio filtrado. [[K7 s. 2191]]',
    gorunumler: [{ ad: 'Corte tubular', resim: '../img/yogun/01d-nefron.webp', en: 1024, boy: 683,
      kirp: [90, 0, 655, 683], noktalar: [
        { x: 350, y: 270, ad: 'Túbulo proximal', metin: 'El 25% del magnesio filtrado se reabsorbe en el túbulo proximal. [[K7 s. 2191]]' },
        { x: 646, y: 305, ad: 'Rama ascendente gruesa', metin: 'El 50–60% del magnesio filtrado se reabsorbe en la rama ascendente gruesa del asa de Henle. [[K7 s. 2191]]' },
      ] }],
  });

  VIZ.yb01d_toksisite = el => algoritma(el, 'Decisiones terapéuticas en la hipermagnesemia', [
    ['Gravedad clínica', ['¿Elevación leve', 'y asintomática?'], ['Suspender', 'el aporte de Mg'], ['Considerar', 'calcio IV'], YB01D_OKUMA.toksisite[0] + ' ' + YB01D_OKUMA.toksisite[1]],
    ['Eliminación', ['¿Función renal', 'adecuada?'], ['Líquidos IV y', 'diurético de asa'], ['Si hay deterioro marcado,', 'diálisis'], YB01D_OKUMA.toksisite[2] + ' ' + YB01D_OKUMA.toksisite[3]],
  ]);

  VIZ.yb01d_konduit = el => SEKIL.cizim(el, {
    baslik: 'Uréter, conducto ileal y estoma', giris: YB01D_OKUMA.konduit[0],
    gorunumler: [{ ad: 'Conducto', resim: '../img/yogun/01d-konduit.webp', en: 1024, boy: 683, noktalar: [
      { x: 124, y: 203, ad: 'Uréter', metin: YB01D_OKUMA.konduit[1] },
      { x: 491, y: 463, ad: 'Conducto ileal', metin: YB01D_OKUMA.konduit[2] },
      { x: 929, y: 387, ad: 'Estoma', metin: YB01D_OKUMA.konduit[3] },
    ] }],
  });
})();
