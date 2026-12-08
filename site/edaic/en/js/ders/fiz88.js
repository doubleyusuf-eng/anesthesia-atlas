(function () {
  'use strict';
  const VIZ = window.VIZ;
  const { REF } = window.VIZ_YARDIM;

  // Aynı durum düğmeleri çizimi ve kaynaklı açıklamayı birlikte değiştirir.
  function sahne(el, baslik, secim, durumlar, ciz) {
    return SEKIL.sahne(el, {
      baslik, vb: [640, 220], vbDar: [360, 220],
      secenek: { id: 'durum', ad: secim, liste: durumlar.map(({ ad }, i) => ({ d: String(i), ad })) },
      ciz: (S, t, p) => ciz(S, Number(p.durum), durumlar[p.durum]),
      metin: p => REF(durumlar[p.durum].metin),
    });
  }

  function dugum(S, y, etiket, renk) {
    const w = Math.min(S.w - 38, 380);
    return S.kutu((S.w - w) / 2, y, w, 44, { yazi: etiket, renk, dolgu: renk + '-soft' });
  }

  function zincir(S, etiketler) {
    const x = S.w / 2;
    return dugum(S, 8, etiketler[0], 'basic') + S.ok([[x, 54], [x, 80]], { renk: 'basic' })
      + dugum(S, 83, etiketler[1], 'accent') + S.ok([[x, 130], [x, 156]], { renk: 'accent' })
      + dugum(S, 160, etiketler[2], 'clin');
  }

  VIZ.f88_refleks = el => sahne(el, 'Effects of facial cooling on breathing, the heart and blood vessels', 'Response', [
    { ad: 'Breathing', yol: ['Ice-cold water → trigeminal area', 'Often a sudden gasp', 'Apnoea'],
      metin: 'Breathing often stops after a sudden gasp, and this apnoea prevents the lungs from filling with water. [[K1 s. 434]]' },
    { ad: 'Heart', yol: ['Ice-cold water → trigeminal area', 'Vagus → sinus and AV nodes', 'Bradycardia'],
      metin: 'The vagus reduces the firing rate of the sinus node and slows conduction through the AV node. [[K1 s. 434]]' },
    { ad: 'Vessels', yol: ['Ice-cold water → trigeminal area', 'Peripheral vasoconstriction', 'Blood is directed to the heart and brain'],
      metin: 'Constriction of peripheral vessels redirects blood from the peripheral tissues to the heart and brain, supporting perfusion of these organs. [[K1 s. 434]]' },
  ], (S, i, durum) => zincir(S, durum.yol));

  VIZ.f88_su = el => sahne(el, 'Distribution of blood on land and in water with the head out', 'Environment', [
    { ad: 'On land', metin: 'On land, gravity causes blood to pool in the leg veins. [[K1 s. 434]]' },
    { ad: 'In water', metin: 'Water exerts external pressure on the legs. Pooled blood returns to the heart, stretching the walls of its chambers. [[K1 s. 434]]' },
  ], (S, suda) => {
    const x = S.w / 2, yon = suda ? [[x, 153], [x, 70]] : [[x, 70], [x, 153]];
    return dugum(S, 16, 'Heart', 'clin') + dugum(S, 162, 'Leg veins', 'basic')
      + S.ok(yon, { renk: 'accent', w: 4 })
      + S.t(x + 14, 107, suda ? ['Venous', 'return'] : ['Venous', 'pooling']);
  });

  VIZ.f88_nefes = el => sahne(el, 'Relative volume of air remaining in the lungs during the dive', 'Phase', [
    { ad: 'Start', hacim: 1, metin: 'The dashed line shows the volume of air just before the breath-hold dive. [[K1 s. 434–435]]' },
    { ad: 'At depth', hacim: 0.54, metin: 'As ambient pressure rises, the volume occupied by the same breath falls. [[K1 s. 434–435]]' },
    { ad: 'Return to the surface', hacim: 0.94, metin: 'The air expands again, but because of the net gas loss during the dive it does not quite reach the starting volume. [[K1 s. 435]]' },
  ], (S, i, durum) => {
    const x = S.w / 2, taban = 184, baslangic = 112, yukseklik = baslangic * durum.hacim;
    return S.t(x, 30, 'Volume of air in the lungs', { a: 'middle', c: 'b' })
      + S.kutu(x - 70, taban - yukseklik, 140, yukseklik, { renk: 'basic', dolgu: 'basic-soft', r: 3 })
      + S.cizgi([[x - 116, taban - baslangic], [x + 116, taban - baslangic]], { kesik: true })
      + S.t(x, 209, durum.ad, { a: 'middle' });
  });

  VIZ.f88_scuba = el => sahne(el, 'Gas density, nitrogen narcosis and oxygen toxicity during SCUBA diving', 'Gas effect', [
    { ad: 'Density', yol: ['Denser gas', 'Turbulence on inspiration ↑', 'Work of breathing ↑'],
      metin: 'Helium is less dense than nitrogen, so Heliox lightens the respiratory load caused by dense gas. [[K1 s. 435]]' },
    { ad: 'N₂ narcosis', yol: ['Very high N₂ pressure', 'Effect on the central nervous system', 'From euphoria to coma'],
      metin: 'In narcosis, coordination of movements and the ability to sustain attention can be impaired. [[K1 s. 435]]' },
    { ad: 'O₂ toxicity', yol: ['High O₂ partial pressure', 'Lungs and nervous system', 'Acute injury, seizures, loss of consciousness'],
      metin: 'The depth of the dive determines the maximum underwater time calculated to limit O₂ exposure. [[K1 s. 435]]' },
  ], (S, i, durum) => zincir(S, durum.yol));

  VIZ.f88_azot = el => sahne(el, 'Passage of nitrogen into the tissues, its elimination and bubble formation during diving', 'Phase of the dive', [
    { ad: 'At depth', metin: 'N₂ breathed at high partial pressure passes from the alveolus into the blood and accumulates in the tissues. [[K1 s. 435]]' },
    { ad: 'Staged ascent', metin: 'A slow fall in pressure gives time to reach equilibrium, and N₂ is eliminated from the tissue. [[K1 s. 435]]' },
    { ad: 'Rapid ascent', metin: 'With a sudden fall in pressure, dissolved nitrogen can form gas bubbles in the joints and in the circulation. [[K1 s. 435]]' },
  ], (S, i) => {
    if (i < 2) return zincir(S, i === 0 ? ['Alveolus', 'Blood', 'N₂ dissolved in tissue'] : ['N₂ dissolved in tissue', 'Blood', 'Alveolus']);
    const x = S.w / 2;
    return dugum(S, 8, 'Dissolved N₂', 'basic')
      + S.ok([[x, 55], [x, 81]], { renk: 'basic' })
      + S.daire(x - 17, 112, 13, { renk: 'clin', dolgu: 'clin-soft' })
      + S.daire(x + 8, 98, 8, { renk: 'clin' }) + S.daire(x + 18, 119, 9, { renk: 'clin' })
      + S.t(x, 154, 'Gas bubbles', { a: 'middle', c: 'b' })
      + S.t(x, 188, ['Joints · Pulmonary circulation', 'Arterial circulation'], { a: 'middle' });
  });
})();
