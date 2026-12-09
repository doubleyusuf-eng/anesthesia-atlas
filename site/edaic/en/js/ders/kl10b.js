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

  VIZ.kl10b_para = el => karar(el, 'Syndrome');
  VIZ.kl10b_enf = el => karar(el, 'Presenting finding');
  VIZ.kl10b_noron = el => karar(el, 'Course of weakness');
  VIZ.kl10b_distrofi = el => karar(el, 'Distribution and onset of weakness');
  VIZ.kl10b_anestezi = el => karar(el, 'Type of dystrophy');
  VIZ.kl10b_miyotoni = el => karar(el, 'Effect of movement');
  VIZ.kl10b_paralizi = el => karar(el, 'Potassium pattern');

  VIZ.kl10b_vaka = el => SEKIL.cizim(el, {
    baslik: 'Muscle and skin territory in quadriceps biopsy',
    giris: 'For a muscle biopsy, a femoral block may be sufficient, but an additional block may be needed for the anterolateral skin. [[K7 s. 1204]]',
    gorunumler: [{
      ad: 'Thigh, anterior view', resim: '../img/klinik/10b-uyluk.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 251, y: 264, ad: 'Quadriceps', metin: 'A femoral nerve block can provide good anaesthesia for biopsy of the quadriceps muscle. [[K7 s. 1204]]' },
        { x: 669, y: 277, ad: 'Anterolateral skin', metin: 'A separate injection around the lateral femoral cutaneous nerve may be needed to anaesthetise the anterolateral skin of the thigh. [[K7 s. 1204]]' },
      ],
    }],
  });
})();
