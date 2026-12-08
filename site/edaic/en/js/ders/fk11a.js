(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secenek = (ad, adlar) => ({
    id: 'secim', ad, liste: adlar.map(ad => ({ ad, d: ad })),
  });
  const ortada = { a: 'middle', c: 'b' };
  VIZ.fk11a_yol = el => SEKIL.sahne(el, {
    baslik: 'Paths taken by sample gas and measurement data', vb: [640, 305], vbDar: [360, 241],
    hareket: true, sure: 10,
    secenek: secenek('Sampling method', ['Main-stream', 'Side-stream']),
    metin: ({ secim }) => secim === 'Main-stream'
      ? 'As gas passes through the adapter, the clip-on detector measures it. The pulses in the cable represent the data sent to the monitor. [[K6 s. 195]]'
      : 'Part of the gas is diverted into a thin line. A fan draws the sample through the water trap to the measurement module. [[K6 s. 196]] Transport takes a few seconds. [[K6 s. 197]]',
    ciz(S, t, { secim }) {
      const ana = secim === 'Main-stream';
      // Yollar resimle aynı koordinatlarda. Kırpma ve ölçek ikisine birlikte uygulanır.
      const hat = ana
        ? [ [300, 155], [300, 122], [306, 97], [319, 79], [346, 64], [391, 55], [440, 51], [524, 52], [600, 46] ]
        : [ [146, 110], [146, 63], [150, 49], [160, 42], [173, 41], [188, 47], [211, 66], [230, 79], [248, 86], [270, 88], [385, 88], [399, 91], [425, 94], [461, 95], [485, 95] ];
      const gaz = ana ? [ [0, 239], [600, 239] ] : [ [0, 110], [180, 110], [199, 118], [216, 141], [228, 165], [228, 204] ];
      const boy = ana ? 400 : 204;
      const cerceve = ana ? '0 27 600 268' : '0 0 600 204';
      const resim = ana ? 'ana-akim' : 'yan-akim';
      return `<svg x="0" y="0" width="${S.w}" height="${S.h - 40}" viewBox="${cerceve}"><image width="600" height="${boy}" href="../img/fizik/11a-${resim}.webp"/>`
        + S.akis(gaz, t, { renk: 'basic', n: 8, hiz: 0.2, r: 4 })
        + S.akis(hat, t, { renk: ana ? 'clin' : 'basic', n: 5, hiz: ana ? 0.6 : 0.2, r: 4 }) + '</svg>'
        + S.daire(17, S.h - 15, 5, { dolgu: 'basic' }) + S.t(30, S.h - 10, ana ? 'Breathing gas' : 'Breathing gas and diverted sample')
        + (ana ? S.daire(S.w * 0.52, S.h - 15, 5, { dolgu: 'clin' }) + S.t(S.w * 0.52 + 13, S.h - 10, 'Measurement data') : '');
    },
  });

  VIZ.fk11a_beer = el => SEKIL.grafik(el, {
    baslik: 'CO₂ concentration and relative absorbance', vb: [640, 285], vbDar: [360, 258],
    x: { min: 0, max: 5, ad: 'CO₂ concentration (% by volume)', adimlar: [0, 5] },
    y: { min: 0, max: 1, ad: 'Relative absorbance', adimlar: [0, 0.5, 1] },
    param: [{ id: 'c', ad: 'CO₂ by volume', min: 0, max: 5, adim: 0.1, deger: 5, birim: '%' }],
    egriler: [{ f: c => c / 5, renk: 'accent' }],
    noktalar: p => [{ x: p.c, y: p.c / 5 }],
    dikey: p => [{ x: p.c }], yatay: p => [{ y: p.c / 5 }],
    okuma: p => 'At ' + p.c.toLocaleString('en-GB') + '% CO₂ by volume, absorbance as a percentage of that at 5% CO₂ is '
      + Math.round(100 * p.c / 5) + ' olur. [[K6 s. 197–198]]',
  });

  // Yatay konum ve bant genişlikleri şematiktir. Yalnız CO₂ tepe dalga boyu ölçeklidir.
  const safTepe = x => Math.exp(-Math.pow((x - 0.46) / 0.092, 2));
  const karisimTepe = x => 0.73 * Math.exp(-Math.pow((x - 0.51) / 0.17, 2));
  const dalgaKonumu = { 'Short-wavelength side': 0.32, 'CO₂ peak': 0.46, 'Long-wavelength side': 0.64 };
  VIZ.fk11a_tepe = el => SEKIL.grafik(el, {
    baslik: 'Collision broadening and absorbance at the selected wavelength', vb: [640, 305], vbDar: [360, 290],
    x: { min: 0, max: 1, ad: 'Wavelength (µm)' },
    y: { min: 0, max: 1.2, ad: 'Relative absorbance' },
    secenek: secenek('Measurement wavelength', ['CO₂ peak', 'Short-wavelength side', 'Long-wavelength side']),
    egriler: [
      { f: safTepe, renk: 'basic', w: 3 },
      { f: karisimTepe, renk: 'clin', w: 3, kesik: true },
    ],
    dikey: p => [{ x: dalgaKonumu[p.secim] }],
    noktalar: p => {
      const x = dalgaKonumu[p.secim];
      return [{ x, y: safTepe(x), renk: 'basic' }, { x, y: karisimTepe(x), renk: 'clin' }];
    },
    ek: (S, p, X, Y) => S.t(X(0.46), Y(0) + 20, '4,28', ortada)
      + S.t(X(0.21), Y(1.01), 'CO₂', { renk: 'basic', c: 'b' })
      + S.t(X(0.61), Y(0.82), 'Mixture', { renk: 'clin', c: 'b' }),
    okuma: p => (p.secim === 'CO₂ peak'
      ? 'The solid curve peaks at 4.28 µm for pure CO₂. [[K6 s. 197]]'
      : 'The markers show the absorption of the two samples at the same wavelength. [[K6 s. 197–198]]')
      + ' In the presence of N₂O the CO₂ band may broaden and the position of the peak may shift (dashed curve). [[K6 s. 197–198]]',
  });

  VIZ.fk11a_hucre3b = el => {
    const derisim = { id: 'c', ad: 'CO₂ in sample', min: 0, max: 5, adim: 0.5, deger: 5, birim: '%' };
    let yedekIsin;
    return SEKIL.uc(el, {
      baslik: 'Measurement cell of an infrared capnograph',
      gorus: { target: [0, 0.29, 0], theta: 0.13, phi: 1.23, dist: 2.45, fitAspect: 1.6 },
      param: [derisim],
      kur(K, G) {
        const { THREE: T, MAT, std, glass, put, cylG, rbox } = K;
        const eksen = 0.32;
        const yuva = (x, w) => put(G, rbox(w, 0.17, 0.26, 0.014, MAT.shell2), x, 0.15);
        const disk = (x, r, boy, malzeme) =>
          put(G, new T.Mesh(cylG(r, r, boy, 48), malzeme), x, eksen, 0, 0, 0, Math.PI / 2);
        const halka = (x, r, kesit) =>
          put(G, new T.Mesh(new T.TorusGeometry(r, kesit, 10, 48), MAT.metal), x, eksen, 0, 0, Math.PI / 2);
        put(G, rbox(1.69, 0.07, 0.47, 0.02, MAT.dark), 0, 0.055);
        yuva(-0.69, 0.19);
        yuva(-0.43, 0.065);
        yuva(0.68, 0.16);
        disk(-0.78, 0.115, 0.045, MAT.shell);
        const bobin = Array.from({ length: 113 }, (_, i) => {
          const t = i / 112, a = 12 * Math.PI * t;
          return new T.Vector3(-0.75 + 0.15 * t, eksen + 0.045 * Math.cos(a), 0.045 * Math.sin(a));
        });
        put(G, new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(bobin), 112, 0.009, 8, false),
          std(0xff9742, 0.35, 0.2, { emissive: 0x9a3209 })));
        disk(-0.43, 0.107, 0.016, glass(0x539aaa, 0.7));
        halka(-0.43, 0.11, 0.012);
        // Açık ön yüzey, hazne döndürüldüğünde arka metal cidarı ve iki safir pencereyi gösterir.
        const cidar = new T.CylinderGeometry(0.145, 0.145, 0.68, 48, 1, true, Math.PI / 2, Math.PI);
        put(G, new T.Mesh(cidar, std(0xb2c3cd, 0.36, 0.55, { side: T.DoubleSide })), 0.08, eksen, 0, 0, 0, Math.PI / 2);
        for (const x of [-0.26, 0.42]) {
          disk(x, 0.135, 0.015, glass(0x83d2ed, 0.30));
          halka(x, 0.14, 0.013);
          yuva(x, 0.065);
          const port = put(G, new T.Mesh(cylG(0.031, 0.037, 0.107, 24, true), MAT.chrome),
            x + (x < 0 ? 0.07 : -0.07), eksen + 0.14, -0.055);
          put(port, new T.Mesh(new T.TorusGeometry(0.031, 0.005, 8, 32), MAT.metal), 0, 0.053, 0, Math.PI / 2);
        }
        disk(0.69, 0.12, 0.095, MAT.shell);
        disk(0.637, 0.089, 0.015, MAT.black);

        const isik = new T.MeshBasicMaterial({ color: K.lin(0xce590c), toneMapped: false, transparent: true, opacity: 0.86, depthWrite: false });
        disk(-0.43, 0.014, 0.34, isik);
        const demet = [];
        for (let i = 0; i < 16; i++) {
          const x = -0.26 + (i + 0.5) * 0.9 / 16;
          demet.push(disk(x, 0.017, 0.9 / 16, isik.clone()));
        }
        const atom = new T.SphereGeometry(0.015, 14, 10);
        const oksijen = std(0xbd4030, 0.36);
        const molekuller = Array.from({ length: 10 }, (_, i) => {
          const grup = put(G, new T.Group(), -0.21 + (i * 7 % 10) * 0.061, eksen, 0);
          for (const k of [-1, 0, 1]) put(grup, new T.Mesh(atom, k ? oksijen : MAT.dark), 0.026 * k);
          return grup;
        });
        return {
          upd(dt, t, p) {
            demet.forEach((parca, i) => {
              const derinlik = Math.min(1, (i + 0.5) / 12);
              parca.material.opacity = 0.86 * Math.exp(-1.8 * p.c / 5 * derinlik);
            });
            molekuller.forEach((m, i) => {
              m.visible = i < p.c * 2;
              const faz = t * 0.85 + i * 2.4;
              m.position.y = eksen + 0.057 * Math.sin(faz);
              m.position.z = 0.065 * Math.cos(faz);
              m.rotation.z = 0.85 * Math.sin(faz);
              m.rotation.y = i * 1.2 + t * 0.2;
            });
          },
        };
      },
      metin: p => {
        if (yedekIsin) yedekIsin.style.opacity = Math.exp(-1.8 * p.c / 5);
        return 'The filter passes the beam from the wire on the left at a wavelength of 4.28 µm. [[K6 s. 197–198]] '
          + 'The sample contains ' + p.c.toLocaleString('en-GB') + '% CO₂ by volume. '
          + (p.c ? 'CO₂ absorbs part of the radiation.' : 'There is no CO₂ absorption.')
          + ' The photodetector on the right measures the transmitted radiation. [[K6 s. 197–198]]';
      },
      yedek(kutu) {
        kutu.innerHTML = '<svg viewBox="0 0 1024 342" role="img" aria-label="Optical cross-section of the measurement cell"><image href="../img/fizik/11a-analizor.webp" width="1024" height="342"/><path d="M147 155H343" stroke="#cf751b" stroke-width="7"/><path class="fk11a-gecen" d="M343 155H883" stroke="#cf751b" stroke-width="7"/></svg>';
        yedekIsin = kutu.querySelector('.fk11a-gecen');
        yedekIsin.style.opacity = Math.exp(-1.8 * el.querySelector('input').value / 5);
        const buton = el.querySelector('.sk-oyn');
        if (buton) buton.hidden = true;
      },
    });
  };

  const evreler = [
    { ad: 'A–B', metin: 'At the start of expiration, mixing of gases in the sample chamber gives the CO₂ rise its S shape. [[K6 s. 199]]' },
    { ad: 'B–C', metin: 'The expiratory plateau rises slightly and reaches the highest concentration at point C. [[K6 s. 199]]' },
    { ad: 'C–D', metin: 'The dashed line at C is the EtCO₂ level. [[K6 s. 199]] When inspiration begins, the CO₂ concentration falls. [[K6 s. 199]]' },
    { ad: 'D–E', metin: 'For the rest of inspiration CO₂ stays low. [[K6 s. 195]] [[K6 s. 199]]' },
  ];
  VIZ.fk11a_kapno = el => SEKIL.sahne(el, {
    baslik: 'CO₂ concentration against time in one breath', vb: [640, 235], vbDar: [360, 235],
    secenek: secenek('Respiratory phase', evreler.map(e => e.ad)),
    metin: ({ secim }) => evreler.find(e => e.ad === secim).metin,
    ciz: (S, t, { secim }) => {
      const x = u => 30 + u * (S.w - 60);
      const noktalar = [ [0, 170], [0.27, 81], [0.63, 61], [0.76, 170], [1, 170]];
      let svg = S.t(18, 22, 'CO₂ concentration') + S.t(S.w - 14, 222, 'Time', { a: 'end' })
        + S.cizgi([ [16, 33], [16, 184], [S.w - 14, 184]], { renk: 'ink' })
        + S.cizgi([ [16, 61], [S.w - 18, 61]], { renk: 'muted', kesik: true })
        + S.t(S.w - 18, 48, 'EtCO₂', { a: 'end', c: 'b' });
      evreler.forEach((evre, i) => {
        const [a, ya] = noktalar[i], [b, yb] = noktalar[i + 1];
        const pts = Array.from({ length: 33 }, (_, k) => {
          const u = k / 32, sekil = (i === 0 || i === 2) ? u * u * (3 - 2 * u) : u;
          return [x(a + (b - a) * u), ya + (yb - ya) * sekil];
        });
        svg += S.cizgi(pts, { renk: evre.ad === secim ? 'accent' : 'muted', w: evre.ad === secim ? 6 : 3 });
      });
      return svg + noktalar.map(([u, y], i) => S.daire(x(u), y, 4, { dolgu: 'ink' })
        + S.t(x(u), y + (i === 2 ? -11 : i === 1 ? 25 : -12), 'ABCDE'[i], ortada)).join('');
    },
  });

  VIZ.fk11a_ornekcihaz = el => SEKIL.cizim(el, {
    baslik: 'Main-stream and side-stream sampling in the breathing system',
    giris: 'In main-stream sampling the detector is fitted to the circuit; in side-stream sampling a thin line carries the gas to the monitor. [[K6 s. 195–196]]',
    gorunumler: [
      { ad: 'Main-stream', resim: '../img/fizik/11a-ana-akim.webp', en: 1024, boy: 683, kirp: [0, 54, 1024, 472],
        noktalar: [
          { x: 337, y: 408, ad: 'Circuit adapter', metin: 'This special piece of tubing in the breathing system carries the detector. [[K6 s. 195]]' },
          { x: 509, y: 297, ad: 'Clip-on detector', metin: 'The detector clips onto the outside of the adapter and measures the gas as it passes through. [[K6 s. 195]]' },
          { x: 673, y: 97, ad: 'Data cable', metin: 'Carries the measurement information between the detector and the anaesthesia monitor. [[K6 s. 195]]' },
        ] },
      { ad: 'Side-stream', resim: '../img/fizik/11a-yan-akim.webp', en: 1024, boy: 349,
        noktalar: [
          { x: 252, y: 142, ad: 'Sampling point on the circuit', metin: 'The thin sample line connects to the breathing system here. [[K6 s. 196]]' },
          { x: 494, y: 150, ad: 'Sample line', metin: 'The slight negative pressure generated at the module end draws gas through this thin tube. [[K6 s. 196]]' },
          { x: 717, y: 219, ad: 'Water trap', metin: 'Traps condensed water from the sample before the water reaches the module. [[K6 s. 196]]' },
          { x: 906, y: 176, ad: 'Measurement module', metin: 'The module in the monitor may be large enough to house an oxygen analyser in series with the infrared analyser. [[K6 s. 196]]' },
        ] },
    ],
  });
  VIZ.fk11a_optik = el => SEKIL.cizim(el, {
    baslik: 'Cross-section of the sample chamber in an infrared analyser',
    giris: 'Radiation passes through the filter and the sample chamber on its way from the wire on the left to the photodetector on the right. [[K6 s. 198]]',
    gorunumler: [{ ad: 'Optical path', resim: '../img/fizik/11a-analizor.webp', en: 1024, boy: 342,
      noktalar: [
        { x: 134, y: 155, ad: 'Heated wire', metin: 'The heated wire is the source of infrared radiation. [[K6 s. 198]]' },
        { x: 261, y: 155, ad: 'Wavelength filter', metin: 'Selects the wavelength absorbed by the target gas. [[K6 s. 198]]' },
        { x: 343, y: 156, ad: 'Entry window', metin: 'A material that transmits infrared, such as sapphire, allows the radiation to reach the sample. [[K6 s. 198]]' },
        { x: 552, y: 157, ad: 'Sample chamber', metin: 'The selected radiation passes through the gas to be measured. [[K6 s. 198]]' },
        { x: 783, y: 155, ad: 'Exit window', metin: 'The transparent window at the chamber outlet passes the radiation to the photodetector. [[K6 s. 198]]' },
        { x: 884, y: 151, ad: 'Photodetector', metin: 'Measures the intensity of the infrared radiation that has passed through the sample chamber. [[K6 s. 198]]' },
      ] }],
  });
})();
