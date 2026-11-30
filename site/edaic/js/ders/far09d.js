(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({id: 'secim', ad, liste: adlar.map(ad => ({d: ad, ad}))});
  const ortada = {a: 'middle', c: 'b k'};
  const sayi = n => n.toLocaleString('tr-TR', {maximumFractionDigits: 5});

  // Yatay konum yalnız yönü gösterir; kaynakta maruziyete göre sayısal MAK farkı yoktur.
  function esik(madde, kronik) {
    const saga = (madde === 'Amfetamin') !== kronik;
    return saga ? 0.67 : 0.33;
  }
  const fazlar = [
    {ad: 'Akut', renk: 'clin', kronik: false},
    {ad: 'Kronik', renk: 'accent', kronik: true}
  ];
  VIZ.a09d_mak = el => SEKIL.grafik(el, {
    baslik: 'Akut ve kronik maruziyette yüzde elli yanıtsızlık eşiği',
    vb: [630, 270], vbDar: [390, 270],
    x: {min: 0, max: 1, ad: 'Alveoler parsiyel basınç →'},
    y: {min: 0, max: 100, ad: 'İnsizyona yanıtsızlık (%)', adimlar: [50]},
    secenek: secim('Maruziyet', ['Opioid', 'Alkol', 'Amfetamin']),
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
    okuma: p => p.secim === 'Amfetamin'
      ? 'Amfetamin akut alındığında aynı %50 yanıtsızlık için daha yüksek, kronik alındığında daha düşük parsiyel basınç gerekir. [[K3 s. 119–120]]'
      : p.secim + ' akut alındığında aynı %50 yanıtsızlık için daha düşük, kronik alındığında daha yüksek parsiyel basınç gerekir. [[K3 s. 119–120]]'
  });

  const gazlar = {
    'Desfluran': 2540, 'İzofluran': 510, 'Nitröz oksit': 298, 'Sevofluran': 130
  };
  VIZ.a09d_cevre = el => SEKIL.grafik(el, {
    baslik: 'Salınan gaz kütlesi ve yüz yıllık CO₂ eşdeğeri',
    vb: [640, 302], vbDar: [390, 290],
    x: {min: 0, max: 1, ad: 'Salınan gaz (kg)', adimlar: [0, 0.5, 1]},
    y: {min: 0, max: 2800, ad: 'CO₂ eşdeğeri (kg)', adimlar: [510, 2540]},
    secenek: secim('Ajan', Object.keys(gazlar)),
    param: [{id: 'kutle', ad: 'Salınan kütle', min: 0, max: 1, adim: 0.01, deger: 1, birim: 'kg'}],
    egriler: [{renk: 'accent', f: (x, p) => x * gazlar[p.secim]}],
    noktalar: p => [{x: p.kutle, y: p.kutle * gazlar[p.secim]}],
    ek: (S, p, X, Y) => {
      const sonuc = p.kutle * gazlar[p.secim];
      return S.cizgi([ [X(p.kutle), Y(0)], [X(p.kutle), Y(sonuc)] ], {renk: 'muted', kesik: true, w: 1})
        + S.t(X(0.04), Y(2450), p.secim + ' · GWP₁₀₀ ' + sayi(gazlar[p.secim]), {c: 'b k'});
    },
    okuma: p => sayi(p.kutle) + ' kg × ' + sayi(gazlar[p.secim]) + ' = <b>' + sayi(p.kutle * gazlar[p.secim])
      + ' kg CO₂ eşdeğeri</b> (100 yıl). [[K3 s. 120–121]]'
  });

  // Katsayılar yalnız çizim geometrisidir; zaman kalibrasyonu veya sayısal kinetik tahmini değildir.
  const egriGruplari = [
    {ad: 'N₂O', hiz: 6.8, renk: 'accent', kesik: true},
    {ad: 'Desfluran', hiz: 4.6, renk: 'clin'},
    {ad: 'N₂O', hiz: 3.65, renk: 'accent', kesik: true},
    {ad: 'Sevofluran', hiz: 2.95, renk: 'basic'},
    {ad: 'İzofluran', hiz: 2.05, renk: 'warn'},
    {ad: 'Halotan', hiz: 1.45, renk: 'crit'}
  ];
  const kinetikOran = (x, hiz) => 1 - Math.exp(-hiz * Math.pow(x, 0.76));
  VIZ.a09d_kinetik = el => SEKIL.grafik(el, {
    baslik: 'İnhalasyon ajanlarında FA/FI oranının zamana göre yükselişi',
    vb: [640, 300], vbDar: [390, 300],
    x: {min: 0, max: 1.4, ad: 'Zaman →'}, y: {min: 0, max: 1.06, ad: 'FA / FI', adimlar: [0.5, 1]},
    secenek: secim('Karşılaştırma', ['Tümü', 'Volatil ajanlar', 'N₂O', 'FRC']),
    ek: (S, p, X, Y) => {
      const frcEgrileri = [
        {ad: 'Küçük FRC', hiz: 4.6, renk: 'clin'},
        {ad: 'Büyük FRC', hiz: 1.45, renk: 'basic', kesik: true}
      ];
      const gorunen = p.secim === 'FRC' ? frcEgrileri : egriGruplari.filter(e => p.secim === 'Tümü' || (p.secim === 'N₂O') === (e.ad === 'N₂O'));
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
      ? 'Aynı ajan küçük FRC’de daha az seyrelir. Alveoler parsiyel basınç büyük FRC’ye göre daha hızlı yükselir. [[K3 s. 122]]'
      : p.secim === 'N₂O'
      ? 'Kesikli eğrilerin ikisi de nitröz oksite aittir. Kitap iki eğrinin açıklaması için Şekil 9.9’a gönderir; ayrıntı nitröz oksit bölümündedir. [[K3 s. 122]] [[K3 s. 123]]'
      : 'Volatil ajanlarda aynı alveoler/inspire edilen konsantrasyon oranına önce desfluran, ardından sevofluran, izofluran ve halotan ulaşır. [[K3 s. 122]]'
  });

  // Enzim kesitinde bağ ve atomlar aynı koordinat sisteminde hareket eder.
  const cep = 'M20 110 C18 80 44 54 75 60 C95 36 125 41 145 59 C157 46 170 54 178 70 '
    + 'C189 87 191 105 207 106 C220 106 225 91 234 83 C253 63 279 77 280 97 '
    + 'C310 106 311 137 293 151 C298 175 277 191 249 186 C233 207 206 201 188 191 '
    + 'C168 205 139 199 124 186 C97 202 72 188 66 172 C39 173 20 152 27 132 Q15 123 20 110 Z';
  VIZ.a09d_bag = el => SEKIL.sahne(el, {
    baslik: 'CYP2E1 cebinde karbon–halojen bağının metabolizması', vb: [540, 245], vbDar: [360, 246],
    secenek: secim('Bağ', ['C–Cl', 'C–Br', 'C–F']), hareket: true, sure: 7,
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
        + S.t(S.w / 2, 230, ayrilir ? 'Bağın parçalanması ve iyon salınımı' : 'C–F bağı çoğunlukla korunur', ortada);
    },
    metin: p => p.secim === 'C–F' ? 'C–F bağı stabildir ve çok az metabolize edilir. [[K3 s. 123]]'
      : p.secim + ' bağı metabolize olduğunda ' + (p.secim === 'C–Cl' ? 'klorür' : 'bromür') + ' iyonu serbestleşir. [[K3 s. 123]]'
  });
})();
