(() => {
  'use strict';
  const VIZ = window.VIZ;
  const ortala = { a: 'middle', c: 'b' };
  const grafikBoyutu = { vb: [600, 290], vbDar: [360, 260] };
  const sayi = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 });

  VIZ.yb01d_olcum = el => SEKIL.grafik(el, {
    ...grafikBoyutu, baslik: 'pH ile iyonize kalsiyumun ters yönlü değişimi',
    x: { min: -0.1, max: 0.1, ad: 'Başlangıca göre pH değişimi', adimlar: [-0.1, 0, 0.1] },
    y: { min: -0.16, max: 0.16, ad: '', adimlar: [-0.16, 0, 0.16] },
    param: [{ id: 'ph', ad: 'pH değişimi', min: -0.1, max: 0.1, adim: 0.1, deger: 0.1 }],
    egriler: [{ f: x => -1.6 * x, renk: 'basic' }],
    yatay: () => [{ y: 0 }],
    dikey: p => [{ x: p.ph, renk: 'clin' }],
    noktalar: p => [{ x: p.ph, y: -1.6 * p.ph, renk: 'clin' }],
    ek: (S, p, X, Y) => S.t(X(0.096), Y(0.13), 'Δ İyonize Ca²⁺ (mg/dL)', { a: 'end' }),
    okuma: p => (p.ph ? 'İyonize kalsiyum başlangıca göre yaklaşık 0,16 mg/dL ' + (p.ph > 0 ? 'azalır.' : 'artar.') : 'pH sabitken bu mekanizmaya bağlı değişim sıfırdır.') + ' [[K7 s. 2182]]',
  });

  // Hiler damar girişi solda, pelvis ve üreter alt iç kenarda.
  function bobrek(S, x, y) {
    let s = yol(S, 'M-27 -5 C-56 -35 -23 -77 13 -66 C63 -52 65 38 25 64 C-9 87 -48 58 -32 28 Q-10 6 -27 -5Z', 'crit-soft', 'crit', 3);
    for (const aci of [-88, -45, 0, 45, 88]) {
      s += '<g transform="rotate(' + aci + ')">' +
        yol(S, 'M9 0 Q19 -4 30 -12 Q39 0 30 12Z', 'clin-soft', 'clin', 1.4) +
        yol(S, 'M0 0 L10 0 M12 -4 Q6 0 12 4', 'none', 'warn', 3) + '</g>';
    }
    return '<g transform="translate(' + x + ' ' + y + ')">' + s +
      yol(S, 'M5 -7 Q-24 -1 -41 26 L-47 76 H-38 L-33 30 Q-26 16 5 8Z', 'warn-soft', 'warn') + '</g>';
  }

  function renalAkis(S, t, ion, diurez) {
    const x = S.w - 69, y = 136;
    const flux = [ [12, y], [x - 18, y] ];
    let s = S.cizgi(flux, { w: 38, renk: 'crit' }) + S.cizgi(flux, { w: 33, renk: 'crit-soft' });
    for (let i = 0; i < 5; i++) {
      const a = 14 + (x - 38) * ((i / 5 + t * 0.16) % 1);
      s += '<g transform="translate(' + a + ' ' + (y + 7) + ') rotate(-12) scale(1 .52)">' +
        S.daire(0, 0, 9, { renk: 'crit', dolgu: 'crit-soft', w: 4 }) + '</g>';
    }
    s += S.akis([ [12, y - 7], [x - 18, y - 7] ], t, { renk: 'accent', hiz: .16, n: 7 }) +
      S.t(10, 105, ion, { c: 'b', renk: 'accent' }) + bobrek(S, x, y) +
      S.t(x, 49, 'Böbrek', ortala);
    // İnfüzyon torbası, damla haznesi ve damar yolu.
    s += yol(S, 'M62 23 L83 10 H99 L120 23 Q126 53 119 75 L96 81 V90 H86 V81 L63 75 Q56 53 62 23Z', 'paper', 'basic') +
      S.daire(91, 18, 3, { renk: 'basic' }) +
      yol(S, 'M65 40 Q80 36 92 40 T117 40 L115 71 L91 77 L67 71Z', 'basic-soft', 'basic', 1) +
      yol(S, 'M84 90 H98 L97 106 Q91 112 85 106Z M91 110 V120', 'none', 'basic') +
      S.daire(91, 94 + 10 * ((t * 1.7) % 1), 2, { renk: 'basic', dolgu: 'basic' }) +
      S.t(132, 32, diurez ? ['İV sıvı', '+ kıvrım', 'diüretiği'] : 'İV salin', { c: 'b' });
    const idrar = [ [x - 1, y], [x - 36, 164], [x - 43, 212], [x - 43, 230] ];
    s += S.ok(idrar, { renk: 'warn' }) + S.akis(idrar, t, { n: diurez ? 6 : 2, hiz: diurez ? .48 : .18, renk: 'accent' });
    return s + S.t(11, 192, diurez ? 'İdrarla ' + ion + ' atılımı ↑' : 'Hacim açığı ↓', { c: 'b' }) +
      S.t(11, 219, diurez ? (ion === 'Ca²⁺' ? 'Hedef 200–300 mL/saat' : 'Seri Ca²⁺ ve Mg²⁺ izlemi') : 'Önce rehidrasyon');
  }

  VIZ.yb01d_hiper = el => SEKIL.sahne(el, {
    vb: [500, 244], vbDar: [360, 244], hareket: true, baslik: 'Hiperkalsemide rehidrasyon ve kalsiyum atılımı',
    secenek: { id: 'hacim', ad: 'Hacim açığı', liste: [
      { d: 'var', ad: 'Sürüyor' }, { d: 'yok', ad: 'Giderildi' },
    ] },
    ciz: (S, t, p) => renalAkis(S, t, 'Ca²⁺', p.hacim === 'yok'),
    metin: p => (p.hacim === 'var' ? YB01D_OKUMA.hiper[0] :
      YB01D_OKUMA.hiper.slice(1).join(' ') + ' Akut tehlike giderilince nedene yönelik tedavi planlanır. [[K7 s. 2184]]') +
      ' Akış şematiktir. [[K7 s. 2183–2184]]',
  });

  VIZ.yb01d_tuz = el => SEKIL.grafik(el, {
    ...grafikBoyutu, baslik: 'Eşit hacimde elementer kalsiyum miktarı',
    x: { min: 0, max: 10, ad: '%10 çözelti hacmi (mL)', adimlar: [0, 5, 10] },
    y: { min: 0, max: 272, ad: '', adimlar: [0, 93, 272] },
    param: [{ id: 'hacim', ad: 'Karşılaştırılan hacim', min: 0, max: 10, adim: 1, deger: 10, birim: 'mL' }],
    egriler: [
      { f: x => x * 27.2, renk: 'clin' },
      { f: x => x * 9.3, renk: 'basic', kesik: true },
    ],
    dikey: p => [{ x: p.hacim }],
    noktalar: p => [{ x: p.hacim, y: 27.2 * p.hacim, renk: 'clin' }, { x: p.hacim, y: 9.3 * p.hacim, renk: 'basic' }],
    ek: (S, p, X, Y) => S.t(X(0.3), Y(245), 'Elementer Ca²⁺ (mg)') +
      S.t(X(7.2), Y(7.2 * 27.2) - 14, 'Klorür', { a: 'end', c: 'b', renk: 'clin' }) +
      S.t(X(7.6), Y(7.6 * 9.3) + 23, 'Glukonat', { a: 'middle', c: 'b', renk: 'basic' }),
    okuma: p => p.hacim + ' mL’de kalsiyum klorür ' + sayi(27.2 * p.hacim) + ' mg, kalsiyum glukonat ' + sayi(9.3 * p.hacim) + ' mg elementer Ca²⁺ içerir. [[K7 s. 2187]]',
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
      S.t(14, 22, 'Hücre içi', { c: 'b' }) + S.t(w - 14, 22, 'Hücre dışı', { a: 'end', c: 'b' }) +
      S.t(w * 0.79, 114, 'Fosfat', ortala) + S.t(w / 2, 244, 'Plazma fosforu ' + (lizis ? '↑' : '↓'), ortala);
  }

  function tubul(S, t) {
    const w = S.w;
    let s = S.t(14, 22, 'Proksimal tübül lümeni', { c: 'b' });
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
      S.t(w / 2, 59, 'İdrara giden fosfat ↑', ortala) +
      S.ok([ [w / 2, 91], [w / 2, 192] ], { renk: 'muted', kesik: true }) +
      S.t(w / 2, 222, 'Kana geri emilim ↓', ortala);
  }

  VIZ.yb01d_fosfat = el => SEKIL.sahne(el, {
    vb: [560, 260], vbDar: [360, 260], hareket: true, baslik: 'Fosfatın kompartımanlar arasında geçişi',
    secenek: { id: 'durum', ad: 'Mekanizma', liste: [
      { d: 'insulin', ad: 'İnsülin' }, { d: 'lizis', ad: 'Tümör lizisi' }, { d: 'pth', ad: 'PTH' },
    ] },
    ciz: (S, t, p) => p.durum === 'pth' ? tubul(S, t) : hucre(S, t, p.durum === 'lizis'),
    metin: p => YB01D_OKUMA.fosfat[{ insulin: 0, lizis: 1, pth: 2 }[p.durum]],
  });

  VIZ.yb01d_renal = el => SEKIL.cizim(el, {
    baslik: 'Magnezyum geri emiliminin iki ana bölgesi',
    giris: 'Süzülen magnezyumun geri emilen payını görmek için tübül segmentini seçin. [[K7 s. 2191]]',
    gorunumler: [{ ad: 'Tübül kesiti', resim: 'img/yogun/01d-nefron.webp', en: 1024, boy: 683,
      kirp: [90, 0, 655, 683], noktalar: [
        { x: 350, y: 270, ad: 'Proksimal tübül', metin: 'Süzülen magnezyumun %25’i proksimal tübülde geri emilir. [[K7 s. 2191]]' },
        { x: 646, y: 305, ad: 'Kalın çıkan kol', metin: 'Süzülen magnezyumun %50–60’ı Henle kulpunun kalın çıkan kolunda geri emilir. [[K7 s. 2191]]' },
      ] }],
  });

  function iletim(S, t) {
    // Aynı P başlangıcıyla iki iz. Çentikler PR ve QRS sınırlarını işaretler.
    let s = '';
    for (let i = 0; i < 2; i++) {
      const y = 65 + i * 119, q = i ? 150 : 106, son = i ? 206 : 134;
      const renk = i ? 'clin' : 'basic';
      const iz = 'M10 0 H50 C62 0 62 -14 72 -14 S82 0 94 0 H' + q +
        ' l5 7 L' + (q + (son - q) * .44) + ' -47 L' + (son - 7) + ' 16 L' + son +
        ' 0 h34 c15 0 17 -21 34 -21 s19 21 42 21 H350';
      s += '<g transform="translate(0 ' + y + ')">' + yol(S, iz, 'none', renk, 2.6) +
        yol(S, 'M50 20 v6 H' + son + ' v-6 M' + q + ' 20 v6', 'none', renk, 1.5) +
        S.t((50 + q) / 2, 45, i ? 'PR ↑' : 'PR', { ...ortala, renk }) +
        S.t((q + son) / 2 + 6, 45, i ? 'QRS ↑' : 'QRS', { ...ortala, renk }) + '</g>';
      s += S.t(347, y - 52, i ? 'Toksisitede olası iz' : 'Referans iz', { a: 'end', c: 'b' });
    }
    const x = 10 + 340 * ((t * .28) % 1);
    return '<g transform="scale(' + S.w / 360 + ' 1)">' + s +
      [65, 184].map(y => S.cizgi([ [x, y - 46], [x, y + 17] ], { renk: 'muted', soluk: true })).join('') + '</g>';
  }

  function diyaliz(S, t) {
    const w = S.w;
    let s = S.t(w / 2, 25, 'Diyalizle Mg²⁺ uzaklaştırılması', ortala);
    for (const [y, renk, ad, ters] of [ [74, 'crit', 'Kan', false], [181, 'basic', 'Diyalizat', true] ]) {
      const hat = [ [12, y], [w - 12, y] ];
      s += S.cizgi(hat, { renk, w: 50 }) + S.cizgi(hat, { renk: renk + '-soft', w: 46 }) +
        S.akis(hat, t, { renk, n: 9, hiz: .16, ters }) +
        S.ok(ters ? [ [w - 50, y], [w - 80, y] ] : [ [w - 80, y], [w - 50, y] ], { renk, w: 3 }) +
        S.t(14, ters ? 231 : 43, ad, { c: 'b' });
    }
    s += S.t(10, 133, 'Zar', { c: 'b' }) + S.t(w - 10, 133, 'Mg²⁺', { a: 'end', c: 'b' });
    for (let x = 50; x < w - 57; x += 10)
      s += yol(S, 'M' + x + ' 121 v13', 'none', 'muted', 5);
    for (let i = 0; i < 4; i++) {
      const x = 68 + i * (w - 155) / 3;
      const gecis = [ [x, 84], [x, 167] ];
      s += S.ok(gecis, { renk: 'accent' }) + S.akis(gecis, t + i, { renk: 'accent', n: 2, hiz: .31 });
    }
    return s;
  }

  VIZ.yb01d_toksisite = el => SEKIL.sahne(el, {
    vb: [440, 244], vbDar: [360, 244], hareket: true, baslik: 'Hipermagnezemide iletim değişiklikleri ve atılım yolları',
    secenek: { id: 'durum', ad: 'Klinik durum', liste: [
      { d: 'ekg', ad: 'Kardiyak etki' }, { d: 'renal', ad: 'Böbrek işlevi yeterli' }, { d: 'diyaliz', ad: 'Böbrek yetmezliği' },
    ] },
    ciz: (S, t, p) => p.durum === 'ekg' ? iletim(S, t) :
      p.durum === 'renal' ? renalAkis(S, t, 'Mg²⁺', true) : diyaliz(S, t),
    metin: p => p.durum === 'ekg' ?
      'Şematik EKG’de PR aralığı uzamış, QRS kompleksi genişlemiştir. [[K7 s. 2192]] ' + YB01D_OKUMA.toksisite.slice(0, 2).join(' ') :
      YB01D_OKUMA.toksisite[p.durum === 'renal' ? 2 : 3] + ' Akış şematiktir. [[K7 s. 2192–2193]]',
  });

  VIZ.yb01d_konduit = el => SEKIL.cizim(el, {
    baslik: 'Üreter, ileal konduit ve stoma', giris: YB01D_OKUMA.konduit[0],
    gorunumler: [{ ad: 'Konduit', resim: 'img/yogun/01d-konduit.webp', en: 1024, boy: 683, noktalar: [
      { x: 124, y: 203, ad: 'Üreter', metin: YB01D_OKUMA.konduit[1] },
      { x: 491, y: 463, ad: 'İleal konduit', metin: YB01D_OKUMA.konduit[2] },
      { x: 929, y: 387, ad: 'Stoma', metin: YB01D_OKUMA.konduit[3] },
    ] }],
  });
})();
