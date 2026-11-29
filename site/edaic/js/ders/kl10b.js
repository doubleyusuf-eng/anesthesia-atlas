(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Metin görünümündeki dallar ile etkileşimli görünüm aynı veriyi kullanır.
  function karar(el, baslik) {
    const dallar = Array.from(el.querySelectorAll('.kl10b-dal'), dal => ({
      ad: dal.querySelector('b').textContent,
      yol: Array.from(dal.querySelectorAll('.kl10b-dugum'), n => n.textContent),
      metin: dal.querySelector('.kl10b-okuma').innerHTML,
    }));
    return SEKIL.sahne(el, {
      baslik, vb: [600, 185], vbDar: [302, 185],
      secenek: { id: 'dal', ad: baslik, liste: dallar.map(({ ad }, i) => ({ ad, d: String(i) })) },
      ciz(S, t, p) {
        const orta = S.w / 2;
        const en = Math.min(S.w - 8, 400);
        return dallar[p.dal].yol.map((ad, i) => {
          const y = 5 + i * 64;
          const renk = ['basic', 'clin', 'accent'][i];
          const kutu = S.kutu(orta - en / 2, y, en, 43, {
            yazi: S.esc(ad), renk, dolgu: renk + '-soft',
          });
          if (i === 2) return kutu;
          const bas = [orta, y + 44];
          const uc = [orta, y + 62];
          return kutu + S.ok([bas, uc], { renk: 'muted' });
        }).join('');
      },
      metin: p => dallar[p.dal].metin,
    });
  }

  VIZ.kl10b_para = el => karar(el, 'Sendrom');
  VIZ.kl10b_enf = el => karar(el, 'Başlangıç bulgusu');
  VIZ.kl10b_noron = el => karar(el, 'Güç kaybının seyri');
  VIZ.kl10b_distrofi = el => karar(el, 'Kas dağılımı ve başlangıç');
  VIZ.kl10b_anestezi = el => karar(el, 'Distrofi tipi');
  VIZ.kl10b_miyotoni = el => karar(el, 'Hareketin etkisi');
  VIZ.kl10b_paralizi = el => karar(el, 'Potasyum örüntüsü');

  VIZ.kl10b_vaka = el => SEKIL.cizim(el, {
    baslik: 'Kuadriseps biyopsisinde kas ve deri alanı',
    giris: 'Kas biyopsisinde femoral blok yeterli olabilir, anterolateral deri için ek blok gerekebilir. [[K7 s. 1204]]',
    gorunumler: [{
      ad: 'Sağ uyluk, önden', resim: 'img/klinik/10b-uyluk.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 251, y: 264, ad: 'Kuadriseps', metin: 'Femoral sinir bloğu kuadriseps kasının biyopsisi için iyi anestezi sağlayabilir. [[K7 s. 1204]]' },
        { x: 669, y: 277, ad: 'Anterolateral deri', metin: 'Uyluğun anterolateral derisini uyuşturmak için lateral femoral kutanöz sinire ayrı enjeksiyon gerekebilir. [[K7 s. 1204]]' },
      ],
    }],
  });
})();
