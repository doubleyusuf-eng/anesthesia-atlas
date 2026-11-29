(() => {
  const VIZ = window.VIZ;
  const boyut = { vb: [570, 187], vbDar: [320, 187] };
  const orta = { a: 'middle', c: 'b' };
  function secim(el, id, baslik, adlar, ciz) {
    return SEKIL.sahne(el, {
      ...boyut, baslik,
      secenek: { id: 'secim', ad: baslik, liste: adlar.map((ad, i) => ({ ad, d: String(i) })) },
      ciz: (S, t, p) => ciz(S, Number(p.secim)),
      metin: p => YB01D_OKUMA[id][p.secim],
    });
  }
  function akim(S, kaynak, hedef, etki) {
    const x = S.w / 2;
    const w = Math.min(S.w - 32, 300);
    return S.kutu(x - w / 2, 4, w, 38, { yazi: kaynak, renk: 'basic', dolgu: 'basic-soft' }) +
      S.ok([ [x, 44], [x, 68] ], { renk: 'clin' }) +
      S.kutu(x - w / 2, 72, w, 44, { yazi: hedef, renk: 'clin', dolgu: 'clin-soft' }) +
      S.t(x, 151, etki, orta);
  }

  VIZ.yb01d_olcum = el => secim(el, 'olcum', 'Kalsiyum fraksiyonları', ['Albümin düşüşü', 'pH artışı', 'pH düşüşü'], (S, i) =>
    akim(S, ['Albümin −1 g/dL', 'pH +0,1', 'pH −0,1'][i],
      ['Total Ca: −0,8 ila −1,0 mg/dL', 'Proteine bağlanma ↑', 'Proteine bağlanma ↓'][i],
      ['İyonize Ca değişmez', 'İyonize Ca: −0,16 mg/dL', 'İyonize Ca: +0,16 mg/dL'][i]));

  VIZ.yb01d_hiper = el => SEKIL.adim(el, {
    ...boyut, oto: false, baslik: 'Hiperkalsemide tedavi sırası',
    adimlar: [
      ['Hacim', 'Semptomatik hiperkalsemi', 'İntravenöz salin', 'Önce rehidrasyon'],
      ['Diürez', 'Rehidrasyon sonrası', 'Kıvrım diüretiği', 'İdrar hedefi: 200–300 mL/saat'],
      ['Yeniden ölçüm', 'Ca >15 mg/dL', 'Bifosfonat veya kalsitonin', ['Kalp veya böbrek yetmezliğinde', 'hemodiyaliz gerekebilir']],
    ].map(([ad, kaynak, hedef, etki], i) => ({
      ad, metin: YB01D_OKUMA.hiper[i], ciz: S => akim(S, kaynak, hedef, etki),
    })),
  });

  VIZ.yb01d_tuz = el => secim(el, 'tuz', '%10 çözeltide kalsiyum', ['Kalsiyum klorür', 'Kalsiyum glukonat'], (S, i) => {
    const mg = i === 0 ? 272 : 93;
    const en = S.w - 48;
    return S.t(24, 28, '10 mL çözeltide elementer Ca²⁺') +
      S.kutu(24, 46, en, 24, { dolgu: 'chip', r: 3 }) +
      S.kutu(24, 46, en * mg / 272, 24, { dolgu: 'clin', renk: 'clin', r: 3 }) +
      S.t(24, 102, mg + ' mg Ca²⁺', { c: 'b' }) +
      S.t(24, 148, 'Semptomatik hastada: ' + (i === 0 ? '3–5' : '10–20') + ' mL IV');
  });

  VIZ.yb01d_fosfat = el => secim(el, 'fosfat', 'Fosfatın izlediği yol', ['İnsülin', 'Tümör lizisi', 'PTH'], (S, i) =>
    akim(S, ['Hücre dışı fosfat', 'Yıkılan hücreden fosfat', 'Proksimal tübülde fosfat'][i],
      ['Hücre içine giriş', 'Hücre dışına çıkış', 'Geri emilim azalır'][i],
      ['Plazma fosforu ↓', 'Plazma fosforu ↑ · Ca²⁺ ↓', 'İdrarla fosfat atılımı ↑'][i]));

  VIZ.yb01d_renal = el => secim(el, 'renal', 'Hacim değişikliğine renal yanıt', ['Hacim kaybı', 'Hacim genişlemesi'], (S, i) =>
    akim(S, i ? 'Akut hacim genişlemesi' : 'Hücre dışı sıvı kaybı',
      i ? 'İdrarla Mg²⁺ atılımı ↑' : 'Mg²⁺ geri emilimi ↑',
      i ? 'Magnezyum kaybı artar' : 'Magnezyum tutulur'));

  VIZ.yb01d_toksisite = el => secim(el, 'toksisite', 'Magnezyum fazlalığında klinik karar', ['Hafif', 'Toksisite', 'Böbrek yeterli', 'Böbrek yetmezliği'], (S, i) =>
    akim(S, ['Hafif yükseklik', 'Klinik toksisite', 'Eliminasyon gerekli', 'Belirgin renal bozukluk'][i],
      ['Mg²⁺ kaynağını kes', 'İntravenöz kalsiyum', 'Sıvı + kıvrım diüretiği', 'Diyaliz'][i],
      ['Yeni yükü durdur', 'Geçici antagonizma', 'İdrarla Mg²⁺ atılımı ↑', 'Magnezyumu uzaklaştır'][i]));

  VIZ.yb01d_konduit = el => SEKIL.cizim(el, {
    baslik: 'Üreter, ileal konduit ve stoma', giris: YB01D_OKUMA.konduit[0],
    gorunumler: [{ ad: 'Konduit', resim: 'img/yogun/01d-konduit.webp', en: 1024, boy: 683, noktalar: [
      { x: 124, y: 203, ad: 'Üreter', metin: YB01D_OKUMA.konduit[1] },
      { x: 491, y: 463, ad: 'İleal konduit', metin: YB01D_OKUMA.konduit[2] },
      { x: 929, y: 387, ad: 'Stoma', metin: YB01D_OKUMA.konduit[3] },
    ] }],
  });
})();
