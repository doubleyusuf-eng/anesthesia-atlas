(() => {
  'use strict';
  const boyut = { vb: [520, 150], vbDar: [320, 150] };

  function akis(S, ilk, son, eslesme) {
    const x = S.w / 2;
    const w = Math.min(S.w - 14, 380);
    const kutu = (y, yazi, vurgu) => S.kutu(x - w / 2, y, w, 44, {
      yazi: S.esc(yazi), renk: vurgu ? 'accent' : 'line', dolgu: vurgu ? 'accent-soft' : 'paper',
    });
    const yol = [[x, 53], [x, 91]];
    // Child grubunda iki laboratuvar ölçütü eş düzeydedir.
    return kutu(8, ilk, false) + (eslesme
      ? S.t(x, 79, 've', { a: 'middle', c: 'm' })
      : S.ok(yol, { renk: 'accent' })) + kutu(96, son, true);
  }
  function secim(el, id, baslik) {
    const yollar = KL13B_YOLLAR[id];
    return SEKIL.sahne(el, {
      ...boyut, baslik,
      secenek: { id: 'dal', ad: baslik, liste: yollar.map(([ad], i) => ({ ad, d: String(i) })) },
      ciz(S, t, p) {
        const [,ilk, son] = yollar[p.dal];
        return akis(S, ilk, son, id === 'rezerv');
      },
      metin: p => yollar[p.dal][3],
    });
  }
  function adimlar(el, id, baslik) {
    return SEKIL.adim(el, {
      ...boyut, baslik, oto: false,
      adimlar: KL13B_YOLLAR[id].map(([ad, ilk, son, metin]) => ({
        ad, metin, ciz: S => akis(S, ilk, son, false),
      })),
    });
  }
  VIZ.kl13b_hasar = el => adimlar(el, 'hasar', 'Hepatosit hasarının sonuçları');
  VIZ.kl13b_kanama = el => adimlar(el, 'kanama', 'Varis kanamasında seçenekler');
  VIZ.kl13b_rezerv = el => secim(el, 'rezerv', 'Child risk grubunu seçin');
  VIZ.kl13b_akciger = el => SEKIL.sahne(el, {
    vb: [360, 184], baslik: 'Pulmoner damar lümeni ve klinik sonuç',
    secenek: { id: 'yanit', ad: 'Damar yanıtını seçin',
      liste: [{ d: 'genis', ad: 'HPS' }, { d: 'dar', ad: 'POPH' }] },
    ciz(S, t, p) {
      const genis = p.yanit === 'genis';
      const [, , sonuc] = KL13B_YOLLAR.akciger[genis ? 0 : 1];
      return S.daire(60, 86, 45, { dolgu: 'accent-soft', renk: 'accent' })
        + S.daire(60, 86, genis ? 39 : 15, { dolgu: 'paper', renk: 'accent' })
        + S.t(60, 153, 'Damar kesiti', { a: 'middle' })
        + S.kutu(118, 26, 236, 47, { yazi: genis ? 'Arteriyoler dilatasyon' : ['Vazokonstriksiyon', 've fibrozis'] })
        + S.ok([[236, 78], [236, 104]], { renk: 'accent' })
        + S.kutu(118, 111, 236, 47, { yazi: genis ? sonuc : ['Sağ ventrikülde', 'yük artışı'], dolgu: 'accent-soft' });
    },
    metin: p => KL13B_YOLLAR.akciger[p.yanit === 'genis' ? 0 : 1][3],
  });
  VIZ.kl13b_kontrast = el => secim(el, 'kontrast', 'HPS incelemesini seçin');
  VIZ.kl13b_poph = el => secim(el, 'poph', 'POPH ağırlığını seçin');
  VIZ.kl13b_diurez = el => secim(el, 'diurez', 'Asite eşlik eden bulgu');
  VIZ.kl13b_bobrek = el => adimlar(el, 'bobrek', 'Hepatorenal sendromun gelişimi');
  VIZ.kl13b_beyin = el => secim(el, 'beyin', 'Tetikleyici ve tedavi seçenekleri');
  VIZ.kl13b_induksiyon = el => secim(el, 'induksiyon', 'Anestezi yaklaşımı');
  VIZ.kl13b_izlem = el => secim(el, 'izlem', 'İntraoperatif bulgu');
  VIZ.kl13b_asit = el => SEKIL.cizim(el, {
    baslik: 'Masif asitte diyafram ve akciğer tabanı',
    giris: 'Peritondaki sıvıdan diyaframa ve akciğer tabanına ilerleyerek solunum mekaniğindeki değişimi izleyin. [[K7 s. 1384–1385]]',
    gorunumler: [{ ad: 'Önden', resim: 'img/klinik/13b-asit.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 708, y: 601, ad: 'Periton boşluğunda asit', metin: 'Büyük miktarda asit restriktif ventilasyon kusuruna yol açar ve solunum işini artırır. [[K7 s. 1384]]' },
        { x: 402, y: 294, ad: 'Yükselmiş diyafram', metin: 'Asitin yukarı ittiği diyafram akciğer hacimlerini, özellikle fonksiyonel rezidüel kapasiteyi azaltır. [[K7 s. 1384]]' },
        { x: 666, y: 310, ad: 'Akciğer tabanı', metin: 'Diyafram yükselince atelektaziye yatkınlık artar ve atelektazi klinik muayenede belirgin olmayabilir. [[K7 s. 1384–1385]]' },
      ] }],
  });
  VIZ.kl13b_tamponad = el => SEKIL.cizim(el, {
    baslik: 'Sengstaken–Blakemore tüpünün distal bölümü',
    giris: 'Varis kanamasında Sengstaken–Blakemore tüpüyle balon tamponadı cerrahi dışı seçenekler arasında yer alır. [[K7 s. 1379]]',
    gorunumler: [{ ad: 'Distal bölüm', resim: 'img/klinik/13b-tamponad.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 493, y: 340, ad: 'Özofageal balon', metin: 'Kitap gastroözofageal varis kanamasında balon tamponadı için bu tüpü sayar. [[K7 s. 1378–1379]]' },
        { x: 528, y: 752, ad: 'Gastrik balon', metin: 'Balon tamponadı uygulanırken kan kaybının intravenöz sıvı ve kan ürünleriyle karşılanması da tedavinin parçasıdır. [[K7 s. 1379]]' },
      ] }],
  });
})();
