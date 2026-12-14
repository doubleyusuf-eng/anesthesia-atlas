(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({id: 'secim', ad, liste: adlar.map(ad => ({d: ad, ad}))});
  const ortada = {a: 'middle', c: 'b k'};
  const sayi = n => n.toLocaleString('es-ES', {maximumFractionDigits: 5});

  // Yatay konum yalnız yönü gösterir; kaynakta maruziyete göre sayısal MAK farkı yoktur.
  function esik(madde, kronik) {
    const saga = (madde === 'Anfetamina') !== kronik;
    return saga ? 0.67 : 0.33;
  }
  const fazlar = [
    {ad: 'Aguda', renk: 'clin', kronik: false},
    {ad: 'Crónica', renk: 'accent', kronik: true}
  ];
  VIZ.a09d_mak = el => SEKIL.grafik(el, {
    baslik: 'Umbral de ausencia de respuesta en el cincuenta por ciento de los sujetos tras exposición aguda o crónica',
    vb: [630, 270], vbDar: [390, 270],
    x: {min: 0, max: 1, ad: 'Presión parcial alveolar →'},
    y: {min: 0, max: 100, ad: 'Sin respuesta a la incisión (%)', adimlar: [50]},
    secenek: secim('Exposición', ['Opioide', 'Alcohol', 'Anfetamina']),
    egriler: fazlar.map(faz => ({
      renk: faz.renk, kesik: faz.kronik,
      f: (x, p) => 100 / (1 + Math.exp(-13 * (x - esik(p.secim, faz.kronik))))
    })),
    ek: (S, p, X, Y) => fazlar.map(faz => {
      const x = X(esik(p.secim, faz.kronik));
      return S.cizgi([ [x, Y(50)], [x, Y(0)] ], {renk: faz.renk, kesik: true, w: 1})
        + S.daire(x, Y(50), 5, {dolgu: faz.renk, renk: 'paper'})
        + S.t(x, Y(0) + 18, faz.ad, {...ortada, renk: faz.renk});
    }).join(''),
    okuma: p => p.secim === 'Anfetamina'
      ? 'Para evitar la respuesta en el 50% de los sujetos se necesita una presión parcial más alta tras el consumo agudo de anfetamina y más baja tras el consumo crónico. [[K3 s. 119–120]]'
      : p.secim + ': para evitar la respuesta en el 50% de los sujetos se necesita una presión parcial más baja tras el consumo agudo y más alta tras el consumo crónico. [[K3 s. 119–120]]'
  });

  const gazlar = {
    'Desflurano': 2540, 'Isoflurano': 510, 'Óxido nitroso': 298, 'Sevoflurano': 130
  };
  VIZ.a09d_cevre = el => SEKIL.grafik(el, {
    baslik: 'Masa de gas liberada y su equivalente de CO₂ a cien años',
    vb: [640, 302], vbDar: [390, 290],
    x: {min: 0, max: 1, ad: 'Gas liberado (kg)', adimlar: [0, 0.5, 1]},
    y: {min: 0, max: 2800, ad: 'Equivalente de CO₂ (kg)', adimlar: [510, 2540]},
    secenek: secim('Agente', Object.keys(gazlar)),
    param: [{id: 'kutle', ad: 'Masa liberada', min: 0, max: 1, adim: 0.01, deger: 1, birim: 'kg'}],
    egriler: [{renk: 'accent', f: (x, p) => x * gazlar[p.secim]}],
    noktalar: p => [{x: p.kutle, y: p.kutle * gazlar[p.secim]}],
    ek: (S, p, X, Y) => {
      const sonuc = p.kutle * gazlar[p.secim];
      return S.cizgi([ [X(p.kutle), Y(0)], [X(p.kutle), Y(sonuc)] ], {renk: 'muted', kesik: true, w: 1})
        + S.t(X(0.04), Y(2450), p.secim + ' · GWP₁₀₀ ' + sayi(gazlar[p.secim]), {c: 'b k'});
    },
    okuma: p => sayi(p.kutle) + ' kg × ' + sayi(gazlar[p.secim]) + ' = <b>' + sayi(p.kutle * gazlar[p.secim])
      + ' kg de equivalente de CO₂</b> (100 años). [[K3 s. 120–121]]'
  });

  // Katsayılar yalnız çizim geometrisidir; zaman kalibrasyonu veya sayısal kinetik tahmini değildir.
  const egriGruplari = [
    {ad: 'N₂O', hiz: 6.8, renk: 'accent', kesik: true},
    {ad: 'Desflurano', hiz: 4.6, renk: 'clin'},
    {ad: 'N₂O', hiz: 3.65, renk: 'accent', kesik: true},
    {ad: 'Sevoflurano', hiz: 2.95, renk: 'basic'},
    {ad: 'Isoflurano', hiz: 2.05, renk: 'warn'},
    {ad: 'Halotano', hiz: 1.45, renk: 'crit'}
  ];
  const kinetikOran = (x, hiz) => 1 - Math.exp(-hiz * Math.pow(x, 0.76));
  VIZ.a09d_kinetik = el => SEKIL.grafik(el, {
    baslik: 'Aumento de la razón FA/FI a lo largo del tiempo en los agentes inhalados',
    vb: [640, 300], vbDar: [390, 300],
    x: {min: 0, max: 1.4, ad: 'Tiempo →'}, y: {min: 0, max: 1.06, ad: 'FA / FI', adimlar: [0.5, 1]},
    secenek: secim('Comparación', ['Todos', 'Agentes volátiles', 'N₂O', 'FRC']),
    ek: (S, p, X, Y) => {
      const frcEgrileri = [
        {ad: 'CRF pequeña', hiz: 4.6, renk: 'clin'},
        {ad: 'CRF grande', hiz: 1.45, renk: 'basic', kesik: true}
      ];
      const gorunen = p.secim === 'FRC' ? frcEgrileri : egriGruplari.filter(e => p.secim === 'Todos' || (p.secim === 'N₂O') === (e.ad === 'N₂O'));
      return gorunen.map((e, i) => {
        const noktalar = Array.from({length: 101}, (_, j) => [X(j / 100), Y(kinetikOran(j / 100, e.hiz))]);
        const son = noktalar[noktalar.length - 1];
        const etiketY = Y(1) + 4 + 25 * i;
        return S.cizgi(noktalar, {renk: e.renk, kesik: e.kesik, w: 2.8})
          + S.cizgi([son, [X(1.065), etiketY - 4]], {renk: e.renk, w: 1})
          + S.t(X(1.08), etiketY, e.ad, {c: 'b k', renk: e.renk});
      }).join('');
    },
    okuma: p => p.secim === 'FRC'
      ? 'El mismo agente se diluye menos en una CRF pequeña. La presión parcial alveolar sube más rápido que en una CRF grande. [[K3 s. 122]]'
      : p.secim === 'N₂O'
      ? 'Las dos curvas discontinuas corresponden al óxido nitroso. El libro remite a la Figura 9.9 para explicar las dos curvas; el detalle está en la sección del óxido nitroso. [[K3 s. 122]] [[K3 s. 123]]'
      : 'Entre los agentes volátiles, el desflurano es el primero en alcanzar un mismo cociente entre la concentración alveolar y la inspirada. Le siguen el sevoflurano, el isoflurano y el halotano. [[K3 s. 122]]'
  });

  // Enzim kesitinde bağ ve atomlar aynı koordinat sisteminde hareket eder.
  const cep = 'M20 110 C18 80 44 54 75 60 C95 36 125 41 145 59 C157 46 170 54 178 70 '
    + 'C189 87 191 105 207 106 C220 106 225 91 234 83 C253 63 279 77 280 97 '
    + 'C310 106 311 137 293 151 C298 175 277 191 249 186 C233 207 206 201 188 191 '
    + 'C168 205 139 199 124 186 C97 202 72 188 66 172 C39 173 20 152 27 132 Q15 123 20 110 Z';
  VIZ.a09d_bag = el => SEKIL.sahne(el, {
    baslik: 'Metabolismo del enlace carbono–halógeno en el bolsillo de CYP2E1', vb: [540, 245], vbDar: [360, 246],
    secenek: secim('Enlace', ['C–Cl', 'C–Br', 'C–F']), hareket: true, sure: 7,
    ciz: (S, t, p) => {
      const atom = p.secim.slice(2), ayrilir = atom !== 'F';
      const adim = S.clamp(t / 2, 0, 1);
      const ayrilma = ayrilir ? S.clamp((t - 3) / 1.8, 0, 1) : 0;
      const dx = (1 - adim) * 38, dy = (1 - adim) * -48;
      const cx = 193 + dx, cy = 84 + dy, hx = cx + 32 + 54 * ayrilma, hy = cy - 9 - 51 * ayrilma;
      let svg = '<path d="' + cep + '" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="2.6"/>';
      for (const d of [
        'M40 111 C38 90 57 75 78 80 S105 93 124 78 S152 64 162 79',
        'M46 142 C62 120 77 138 95 127 S116 97 139 104 S169 138 190 123',
        'M76 161 C98 182 127 149 143 153 S163 179 188 174',
        'M201 157 C227 158 220 127 244 117 S265 104 266 98',
        'M212 181 C248 192 239 148 267 145 Q281 144 283 133'
      ]) svg += '<path d="' + d + '" fill="none" stroke="var(--c-basic)" stroke-opacity=".32" stroke-width="6" stroke-linecap="round"/>';
      svg += S.t(109, 151, 'CYP2E1', {...ortada, renk: 'basic'})
        + S.cizgi([ [cx - 32, cy - 11], [cx - 16, cy + 1], [cx, cy] ], {renk: 'clin', w: 3});
      if (ayrilma < 0.08) svg += S.cizgi([ [cx, cy], [hx, hy] ], {renk: 'clin', w: 4});
      svg += S.daire(cx, cy, 12, {renk: 'clin', dolgu: 'clin-soft'})
        + S.t(cx, cy + 5, 'C', ortada)
        + S.daire(hx, hy, 16, {renk: 'accent', dolgu: 'accent-soft'})
        + S.t(hx, hy + 5, atom + (ayrilma > 0.08 ? '⁻' : ''), ortada);
      return '<g transform="translate(' + (S.w - 320) / 2 + ' 6)">' + svg + '</g>'
        + S.t(S.w / 2, 230, ayrilir ? 'Ruptura del enlace y liberación del ion' : 'El enlace C–F se conserva en su mayor parte', ortada);
    },
    metin: p => p.secim === 'C–F' ? 'El enlace C–F es estable y se metaboliza muy poco. [[K3 s. 123]]'
      : p.secim + ': al metabolizarse el enlace se libera un ion ' + (p.secim === 'C–Cl' ? 'cloruro' : 'bromuro') + '. [[K3 s. 123]]'
  });
})();
