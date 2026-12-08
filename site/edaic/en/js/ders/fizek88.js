(function () {
  'use strict';
  const VIZ = window.VIZ;
  VIZ.fek88_dag = el => SEKIL.sahne(el, {
    baslik: 'Arterial gas pressures in chronic mountain sickness',
    vb: [640, 185], vbDar: [360, 185],
    ciz: S => {
      const orta = S.w / 2;
      const genislik = Math.min(180, orta - 16);
      return S.t(orta, 26, 'Impaired response to hypoxia', { a: 'middle', c: 'b' })
        + [ ['PaO₂', 'Low', 'basic'], ['PaCO₂', 'High', 'clin'] ].map(([ad, durum, renk], i) => {
          const x = orta + (i ? 1 : -1) * (genislik / 2 + 6);
          return S.kutu(x - genislik / 2, 48, genislik, 122, { renk, dolgu: renk + '-soft' })
            + S.t(x, 76, ad, { a: 'middle', c: 'b' })
            + S.ok([[x, i ? 122 : 93], [x, i ? 93 : 122]], { renk, w: 3 })
            + S.t(x, 152, durum, { a: 'middle' });
        }).join('');
    },
    metin: () => 'In arterial blood the partial pressure of oxygen is low and that of carbon dioxide is high. [[K2 s. 445]]'
  });

  const etkiler = {
    renk: ['4 G', 'Retina', 'Loss of colour and detail', 'During headward acceleration at 4 G, it becomes difficult to distinguish colours and fine detail (grey-out). [[K2 s. 445]]'],
    gorme: ['4,5–5 G', 'Retina', 'Loss of vision', 'At 4.5–5 G, the reduction in retinal perfusion leads to loss of vision (blackout). [[K2 s. 445]]'],
    bilinc: ['Above 5 G', 'Brain', 'Loss of consciousness', 'Above 5 G, consciousness is lost when cerebral blood flow falls. [[K2 s. 445]]']
  };
  VIZ.fek88_ivme = el => SEKIL.sahne(el, {
    baslik: 'Function affected by the level of acceleration',
    vb: [640, 176], vbDar: [360, 176],
    secenek: { id: 'duzey', ad: 'Headward acceleration', liste: Object.entries(etkiler).map(([d, satir]) => ({ d, ad: satir[0] })) },
    ciz: (S, t, p) => {
      const [ivme, organ, sonuc] = etkiler[p.duzey];
      const x = S.w / 2;
      return S.t(x, 26, ivme + ' · Headward acceleration', { a: 'middle', c: 'b' })
        + S.kutu(x - 102, 45, 204, 40, { yazi: organ + ' · blood flow ↓', renk: 'basic', dolgu: 'basic-soft' })
        + S.ok([[x, 88], [x, 112]], { renk: 'clin' })
        + S.kutu(x - 126, 116, 252, 44, { yazi: sonuc, renk: 'clin', dolgu: 'clin-soft' });
    },
    metin: p => etkiler[p.duzey][3]
  });

  VIZ.fek88_akciger = el => SEKIL.sahne(el, {
    baslik: 'Regional response of the lung to acceleration',
    vb: [640, 185], vbDar: [360, 185],
    secenek: { id: 'bolge', ad: 'Lung region', liste: [{ d: 'apeks', ad: 'Apex' }, { d: 'taban', ad: 'Base' }] },
    ciz: (S, t, p) => {
      const apeks = p.bolge === 'apeks';
      const x = S.w / 2 - 24;
      const y = apeks ? 55 : 136;
      return S.cizgi([[x-60,156],[x-48,102],[x-24,54],[x-5,27],[x+7,30],[x+10,150],[x-60,156]], { dolgu: 'basic-soft', renk: 'basic' })
        + S.daire(x - 5, y, 6, { dolgu: 'clin', renk: 'clin' })
        + S.ok([[x + 3,y],[x + 38,y]], { renk: 'clin' })
        + S.t(x + 46, y - 4, apeks ? 'Apex' : 'Base', { c: 'b' })
        + S.t(x + 46, y + 19, apeks ? 'V/Q high' : 'V/Q low');
    },
    metin: p => p.bolge === 'apeks'
      ? 'Apical alveoli are fully distended and poorly ventilated. [[K2 s. 445]] As perfusion falls to zero, V/Q rises greatly. [[K2 s. 445]]'
      : 'The basal alveoli are well perfused. [[K2 s. 445]] Ventilation also increases, but because the increase in blood flow is greater, V/Q falls. [[K2 s. 445]]'
  });

  const hacimYaniti = [
    { ad: 'Fluid shift', neden: 'Lower limbs', sonuc: 'Thorax, neck and head', metin: 'About 2 L of body fluid shifts from the dependent regions to the thorax, neck and head. [[K2 s. 446]]' },
    { ad: 'Stretch', neden: 'Venous pressure ↑', sonuc: 'Stretch of volume receptors', metin: 'The rise in venous pressure stretches the volume receptors in the atria and venules. [[K2 s. 446]]' },
    { ad: 'Hormone response', neden: 'Volume receptors', sonuc: 'ADH ↓     ANP ↑', metin: 'Production of antidiuretic hormone (ADH) falls and atrial natriuretic peptide (ANP) rises. [[K2 s. 446]]' },
    { ad: 'Diuresis', neden: 'Urine output ↑', sonuc: 'Thoracic blood volume ↓', metin: 'Diuresis reduces the initially increased intrathoracic blood volume. [[K2 s. 446]]' }
  ];
  VIZ.fek88_sivi = el => SEKIL.adim(el, {
    baslik: 'Stages of the volume response in weightlessness',
    vb: [640, 165], vbDar: [360, 165], oto: false,
    adimlar: hacimYaniti.map(({ ad, metin, neden, sonuc }) => ({
      ad, metin, ciz: S => {
        const x = S.w / 2;
        return S.kutu(x - 145, 12, 290, 48, { yazi: neden, renk: 'basic', dolgu: 'basic-soft' })
          + S.ok([[x, 64], [x, 95]], { renk: 'accent' })
          + S.kutu(x - 150, 99, 300, 48, { yazi: sonuc, renk: 'clin', dolgu: 'clin-soft' });
      }
    }))
  });
})();
