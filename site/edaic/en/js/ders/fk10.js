(function () {
  'use strict';
  const VIZ = window.VIZ;
  const n = (x, y, ad, metin) => ({ x, y, ad, metin });
  const boyut = { vb: [640, 280], vbDar: [360, 265] };
  const sayi = x => x.toLocaleString('en-GB', { maximumFractionDigits: 3 });
  const eksen = (ad, max, adimlar) => ({ ad, min: 0, max, adimlar });
  const orta = { a: 'middle', c: 'b' };

  VIZ.fk10_tup = el => SEKIL.cizim(el, {
    baslik: 'Salt solution separated by a permeable membrane', giris: 'Follow the passage between the two arms. [[K6 s. 180]]',
    gorunumler: [{ ad: 'At equilibrium', resim: '../img/fizik/10-u-tupu.webp', en: 1024, boy: 936, noktalar: [
      n(260, 435, 'Solvent', 'Water molecules can cross the permeable membrane in both directions. [[K6 s. 180]]'),
      n(512, 837, 'Permeable membrane', 'This membrane lets both water and dissolved salt through. [[K6 s. 180]]'),
      n(753, 550, 'Solution in the opposite arm', 'At equilibrium the salt concentrations are equal and net diffusion is zero. [[K6 s. 180]]'),
    ] }],
  });

  VIZ.fk10_fick = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Fick’s law for a given gas and surface area',
    x: eksen('Partial pressure difference (relative)', 1, [0, 0.5, 1]),
    y: eksen('Transfer rate (relative)', 1, [0, 0.5, 1]),
    param: [{ id: 'l', ad: 'Membrane thickness', min: 0.5, max: 1, adim: 0.01, deger: 0.5, birim: 'µm' }],
    egriler: [{ f: (x, p) => x * 0.5 / p.l }],
    okuma: p => 'At the same pressure difference, the transfer rate through a ' + sayi(p.l) + ' µm membrane, relative to that through a 0.5 µm membrane, is ' + sayi(0.5 / p.l) + '. [[K6 s. 181–182]]',
  });

  VIZ.fk10_graham = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Molecular weight and diffusion rate in the gas phase',
    x: { ad: 'Molecular weight ratio', min: 1, max: 4, adimlar: [1, 2, 3, 4] },
    y: eksen('Rate ratio', 1, [0, 0.5, 1]),
    param: [{ id: 'm', ad: 'Molecular weight relative to the reference', min: 1, max: 4, adim: 0.1, deger: 1 }],
    egriler: [{ f: x => 1 / Math.sqrt(x) }],
    noktalar: p => [{ x: p.m, y: 1 / Math.sqrt(p.m) }],
    okuma: p => 'For a gas whose molecular weight is ' + sayi(p.m) + ' times the reference, the rate ratio is 1/√' + sayi(p.m) + ' ≈ ' + sayi(1 / Math.sqrt(p.m)) + ' olur. [[K6 s. 181–182]]',
  });

  // Eğrisel kesitler temanın renklerini kit ile aynı yoldan alır.
  function yol(S, d, dolgu, renk, kalinlik = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${kalinlik}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  function alyuvar(S, x, y, aci) {
    return `<g transform="translate(${x} ${y}) rotate(${aci})">`
      + yol(S, 'M-15 0C-16 -9 -4 -10 1 -7C10 -9 18 -4 15 3C11 12 -13 11 -15 0Z', 'crit', 'crit')
      + yol(S, 'M-8 0Q0 6 8 -1Q2 2 -8 -1Z', 'crit-soft', 'crit-soft', 1) + '</g>';
  }

  VIZ.fk10_kabarcik = el => SEKIL.sahne(el, {
    baslik: 'Diffusion of N₂O into a nitrogen bubble in a capillary', vb: [640, 235], vbDar: [360, 235], hareket: true,
    secenek: { id: 'evre', ad: 'N₂O in the blood', liste: [{ d: 'sonra', ad: 'When N₂O enters the blood' }, { d: 'once', ad: 'Before induction' }] },
    ciz(S, t, p) {
      const w = S.w, x = w * 0.66, sonra = p.evre === 'sonra';
      const buyume = sonra ? Math.min(t / 4, 1) : 0, rx = 35 + 24 * buyume, ry = 27 + 13 * buyume;
      const damar = `M-8 62 Q${w / 3} 38 ${x} 63 T${w + 8} 57 V161 Q${w * 0.8} 187 ${x} 169 T-8 171Z`;
      let s = yol(S, damar, 'crit-soft', 'crit', 6) + yol(S, damar, 'none', 'paper', 1);
      for (let i = 0; i < 5; i++) {
        const xx = (w * (i + 0.15) / 5 + t * 12) % w;
        const yy = xx < x - rx - 20 || xx > x + rx + 20 ? 95 + 28 * Math.sin(i + xx / 90) : 157;
        s += alyuvar(S, xx, yy, 16 * Math.sin(i + t / 3));
      }
      s += `<ellipse cx="${x}" cy="111" rx="${rx}" ry="${ry}" fill="${S.renk('paper')}" stroke="${S.renk('basic')}" stroke-width="3"/>`
        + yol(S, `M${x - rx * 0.72} 104 Q${x - rx * 0.56} ${112 - ry} ${x} ${116 - ry}`, 'none', 'basic', 2)
        + S.t(x, 117, 'N₂', orta);
      if (sonra) {
        const iz = [ [w * 0.16, 127], [x - rx - 22, 128], [x - rx + 10, 118] ];
        s += S.ok(iz, { renk: 'clin' }) + S.akis(iz, t, { renk: 'clin', n: 5, r: 4 })
          + S.t(w * 0.19, 150, 'N₂O', orta);
        for (let i = 0; i < Math.round(9 * buyume); i++) {
          const a = i * 2.4 + t * 0.12;
          s += S.daire(x + rx * 0.68 * Math.cos(a), 111 + ry * 0.65 * Math.sin(a), 3, { dolgu: 'clin', renk: 'clin' });
        }
      }
      return s + S.t(10, 30, 'Capillary blood', { c: 'b' }) + S.t(x, 211, 'Gas bubble', orta);
    },
    metin: p => (p.evre === 'sonra' ? 'N₂O dissolved in the blood enters the bubble. The gas added to the nitrogen already inside expands the bubble.' : 'Before induction, the N₂O partial pressure in the nitrogen bubble is zero.') + ' [[K6 s. 184]]',
  });

  // Şekil 10.2 metninde mutlak basınç dizisi yok. Yalnız denge zamanları niceldir.
  const kalanFark = (t, denge) => Math.max(0, 1 - t / denge) ** 2;
  VIZ.fk10_gecis = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'How the pressure difference between alveolar gas and blood narrows during capillary transit',
    x: eksen('Capillary transit time (s)', 0.75, [0, 0.1, 0.3, 0.4, 0.75]),
    y: eksen('Remaining difference (relative)', 1, [0, 0.5, 1]),
    param: [{ id: 't', ad: 'Time elapsed since entering the capillary', min: 0, max: 0.75, adim: 0.01, deger: 0.1, birim: 's' }],
    bolgeler: () => [{ x1: 0.3, x2: 0.4 }],
    egriler: [{ f: x => kalanFark(x, 0.35), renk: 'clin' }, { f: x => kalanFark(x, 0.1), renk: 'basic', kesik: true }],
    dikey: p => [{ x: p.t }],
    noktalar: p => [0.35, 0.1].map((d, i) => ({ x: p.t, y: kalanFark(p.t, d), renk: i ? 'basic' : 'clin' })),
    ek: (S, p, X, Y) => S.t(X(0.16), Y(0.39), 'O₂', { c: 'b', renk: 'clin' }) + S.t(X(0.065), Y(0.13), 'CO₂', { a: 'end', c: 'b', renk: 'basic' }),
    okuma: p => (p.t < 0.1 ? 'A partial pressure difference persists for both gases.' : p.t < 0.3 ? 'As CO₂ equilibrates, O₂ transfer continues.' : p.t < 0.4 ? 'You are within the approximate equilibration range for O₂.' : 'Both gases have equilibrated.') + ' [[K6 s. 183]]',
  });

  VIZ.fk10_test = el => SEKIL.sahne(el, {
    baslik: 'He remaining in the alveolus and CO passing into the capillary in the single-breath test', vb: [440, 270], vbDar: [360, 270], hareket: true,
    param: [{ id: 'sn', ad: 'Breath-hold time', min: 0, max: 10, adim: 1, deger: 5, birim: 's' }],
    ciz(S, t, p) {
      const m = S.w / 2;
      let s = `<g transform="translate(${m} 0)">`
        + yol(S, 'M-26 37V61C-26 75 -69 66 -88 100C-124 162 -66 203 -10 205C61 213 121 165 93 111C71 70 24 76 24 60V37', 'basic-soft', 'basic', 4)
        + yol(S, 'M-137 157C-111 214 -74 240 -5 240C78 247 123 201 139 157L124 150C96 204 55 225 -5 220C-69 219 -99 194 -122 149Z', 'crit-soft', 'crit', 2)
        + alyuvar(S, -75, 213, 25) + alyuvar(S, 77, 213, -27)
        + S.t(0, 108, 'Alveolar gas', orta) + S.t(0, 263, 'Capillary blood', orta);
      for (let i = 0; i < 8; i++) {
        const x = -62 + 17 * i, y = 137 + 8 * Math.sin(i * 2 + t);
        s += S.daire(x, y, 4, { dolgu: 'basic', renk: 'basic' });
        const ilerleme = S.clamp(p.sn / 10 * 1.6 - i / 10, 0, 1);
        const yy = 162 + ilerleme * (68 - Math.abs(x) * 0.24) + 2 * Math.sin(t + i);
        s += yol(S, `M${x} ${yy - 5}l5 5 -5 5 -5 -5Z`, 'clin', 'clin', 1);
      }
      return s + '</g>' + S.daire(25, 19, 4, { dolgu: 'basic', renk: 'basic' })
        + S.t(35, 24, 'He') + yol(S, 'M94 14l5 5 -5 5 -5 -5Z', 'clin', 'clin') + S.t(106, 24, 'CO');
    },
    metin: p => (p.sn === 0 ? 'With a vital capacity breath, about 0.3% CO and 10% He reach the alveolus.' : p.sn === 10 ? 'The breath-hold ends. The first 0.75 L of expiration is discarded and CO is measured in the next sample.' : 'CO passes from the alveolus into the blood. Helium passage into the blood is negligible; its dilution gives the alveolar volume.') + ' [[K6 s. 185–186]]',
  });

  VIZ.fk10_ozmoz = el => SEKIL.sahne(el, {
    baslik: 'Osmosis in a U-tube with a semi-permeable membrane', vb: [440, 284], vbDar: [360, 284], hareket: true,
    secenek: { id: 'durum', ad: 'Right-hand solution', liste: ['Hypertonic', 'Isotonic', 'Hypotonic'].map(ad => ({ d: ad, ad })) },
    ciz(S, t, p) {
      const yon = p.durum === 'Isotonic' ? 0 : p.durum === 'Hypertonic' ? 1 : -1;
      const fark = yon * 19 * Math.min(t / 6, 1), sol = 82 + fark, sag = 82 - fark;
      const alt = 'V163 Q-131 226 -65 226 H65 Q131 226 131 163';
      const ic = 'V158 Q81 176 62 176 H-62 Q-81 176 -81 158';
      let s = `<g transform="translate(${S.w / 2} 0)">`
        + yol(S, `M-131 ${sol} ${alt} V${sag} Q106 ${sag+4} 81 ${sag} ${ic} V${sol}Q-106 ${sol+4} -131 ${sol}Z`, 'basic-soft', 'basic', 1)
        + yol(S, 'M-131 44 ' + alt + ' V44 M81 44 ' + ic + ' V44', 'none', 'muted', 3);
      for (const taraf of [-1, 1]) {
        const adet = taraf < 0 || !yon ? 5 : yon > 0 ? 10 : 2;
        for (let i = 0; i < adet; i++) {
          const x = taraf * (94 + (i % 2) * 21) + 2 * Math.sin(i + t);
          const y = 114 + Math.floor(i / 2) * 12 + 4 * Math.cos(t + i);
          s += yol(S, `M${x - 4} ${y - 4}h8v8h-8Z`, 'clin', 'clin', 1);
        }
      }
      for (const y of [177, 199, 219]) s += yol(S, `M0 ${y}v7`, 'none', 'ink', 5);
      for (const dir of [-1, 1]) {
        const y = dir > 0 ? 191 : 212, iz = [ [-dir * 46, y], [dir * 46, y] ];
        s += S.ok(iz, { renk: 'basic', w: 1.5 }) + S.akis(iz, t, { n: 3 + dir * yon, hiz: 0.4, r: 3, renk: 'basic' });
      }
      return s + S.t(-106, 28, 'Left arm', orta) + S.t(106, 28, 'Right arm', orta)
        + S.t(0, 260, 'Selective membrane', orta) + '</g>';
    },
    metin: p => (p.durum === 'Isotonic' ? 'Water crosses at equal rates in both directions. The fluid levels in the arms stay equal.' : 'The solute particles stay in their own arm. With net water movement the fluid in the ' + (p.durum === 'Hypertonic' ? 'right' : 'sol') + ' arm rises.') + ' [[K6 s. 186–187]]',
  });

  VIZ.fk10_henry = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Partial pressure and dissolved gas at constant temperature',
    x: eksen('N₂O partial pressure (kPa)', 101, [0, 50.5, 101]),
    y: eksen('Dissolved N₂O (mL)', 47, [0, 23.5, 47]),
    param: [{ id: 'p', ad: 'N₂O partial pressure', min: 0, max: 101, adim: 0.5, deger: 101, birim: 'kPa' }],
    egriler: [{ f: x => 47 * x / 101 }], noktalar: p => [{ x: p.p, y: 47 * p.p / 101 }],
    okuma: p => 'At 37 °C, the calculated volume of N₂O dissolved in 100 mL of blood at ' + sayi(p.p) + ' kPa is ' + sayi(47 * p.p / 101) + ' mL’dir. [[K6 s. 188]] [[K6 s. 191]]',
  });

  VIZ.fk10_henry3b = el => {
    const fazlar = [
      { ad: 'Blood', x: -0.31, hacim: 47, renk: 0xb63749 },
      { ad: 'Oil', x: 0.31, hacim: 140, renk: 0xe7ae47 },
    ];
    const hacim = (faz, p) => faz.hacim * p / 101;
    const kaynak = ' [[K6 s. 188]] [[K6 s. 191–192]]';
    let yedekCiz;
    const yedekGuncelle = e => { if (e.target.dataset.k === 'p' && yedekCiz) yedekCiz(+e.target.value); };
    const temizle = SEKIL.uc(el, {
      baslik: 'N₂O over equal volumes of blood and oil', gorus: { target: [0, 0.45, 0], dist: 2.05, theta: 0.08, phi: 1.35, fitAspect: 1.18 },
      param: [{ id: 'p', ad: 'N₂O partial pressure', min: 0, max: 101, adim: 0.5, deger: 101, birim: 'kPa' }],
      kur(K, G, A) {
        const { THREE, put, cylG, glass, std, MAT } = K;
        const kure = new THREE.SphereGeometry(0.0105, 8, 6), madde = std(0x225a94, 0.38);
        const matris = new THREE.Object3D(), suruler = [];
        for (const faz of fazlar) {
          const silindir = (r, h, y, malzeme, acik = false) => put(G, new THREE.Mesh(cylG(r, r, h, 48, acik), malzeme), faz.x, y, 0);
          silindir(0.205, 0.045, 0.023, MAT.dark);
          silindir(0.20, 0.72, 0.405, glass(0xdcf0fa, 0.15), true);
          silindir(0.205, 0.035, 0.78, MAT.metal);
          silindir(0.195, 0.36, 0.225, glass(faz.renk, 0.45));
          A.etiket(faz.ad, [faz.x, 0.89, 0]);
          for (const gaz of [true, false]) {
            const kapasite = gaz ? 100 : faz.hacim;
            const m = new THREE.InstancedMesh(kure, madde, kapasite);
            m.frustumCulled = false; m.userData.nopick = true; G.add(m);
            suruler.push({ m, kapasite, gaz, x: faz.x });
          }
        }
        return { upd(dt, t, p) {
          for (const { m, kapasite, gaz, x } of suruler) {
            m.count = Math.round(kapasite * p.p / 101);
            for (let i = 0; i < m.count; i++) {
              const a = i * 2.4 + t * (gaz ? 0.48 : 0.13);
              const r = 0.177 * Math.sqrt(((i * 37 + 13) % 101) / 101);
              const y = (gaz ? 0.43 : 0.065) + 0.31 * (0.5 + 0.5 * Math.sin(i * 1.71 + t * (gaz ? 0.85 : 0.29)));
              matris.position.set(x + r * Math.cos(a), y, r * Math.sin(a));
              matris.updateMatrix(); m.setMatrixAt(i, matris.matrix);
            }
            m.instanceMatrix.needsUpdate = true;
          }
        } };
      },
      metin: p => `At 37 °C and ${sayi(p.p)} kPa, 100 mL of blood holds about ${sayi(hacim(fazlar[0], p.p))} mL and 100 mL of oil about ${sayi(hacim(fazlar[1], p.p))} mL of N₂O. The equilibrium partial pressure is the same in both vessels.` + kaynak,
      yedek(kutu) {
        const S = SEKIL.yardim(true);
        el.querySelector('.btn-row')?.setAttribute('hidden', '');
        yedekCiz = p => {
          let s = '';
          for (const [i, faz] of fazlar.entries()) {
            const x = 46 + i * 160, renk = i ? 'warn-soft' : 'crit-soft';
            s += S.kutu(x, 35, 104, 150, { r: 7 }) + S.kutu(x+2, 110, 100, 73, { r: 4, dolgu: renk })
              + S.t(x+52, 23, faz.ad, orta);
            for (const gaz of [true, false]) {
              const adet = Math.round((gaz ? 100 : faz.hacim) * p / 101 / 4);
              for (let k = 0; k < adet; k++) {
                s += S.daire(x + 8 + ((k * 37) % 89), (gaz ? 42 : 118) + (k * 19 % 58), 2.8, { renk: 'basic', dolgu: 'basic' });
              }
            }
          }
          kutu.innerHTML = '<svg class="sk-svg" role="img" aria-label="N₂O dissolved in blood and oil" viewBox="0 0 360 195">' + s + '</svg>';
        };
        el.addEventListener('input', yedekGuncelle);
        yedekCiz(+el.querySelector('[data-k="p"]').value);
      },
    });
    return () => { el.removeEventListener('input', yedekGuncelle); temizle(); };
  };

  VIZ.fk10_dagilim = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Gas and blood concentrations at equilibrium',
    x: eksen('Concentration in gas (%)', 8, [0, 4, 8]), y: eksen('Concentration in blood (%)', 4, [0, 2, 4]),
    param: [{ id: 'c', ad: 'Concentration in gas', min: 0, max: 8, adim: 0.1, deger: 8, birim: '%' }],
    egriler: [{ f: x => 0.5 * x }], noktalar: p => [{ x: p.c, y: 0.5 * p.c }],
    okuma: p => 'For an agent with a blood/gas coefficient of 0.5, the equilibrium blood concentration (expressed as a percentage) is ' + sayi(p.c) + ' × 0,5 = %' + sayi(p.c * 0.5) + ' olur. [[K6 s. 191]]',
  });

  VIZ.fk10_raoult = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Vapour pressure lowering in Raoult\'s law',
    x: eksen('Solute concentration (relative)', 1, [0, 0.5, 1]), y: eksen('Pressure fall (relative)', 1, [0, 0.5, 1]),
    param: [{ id: 'c', ad: 'Relative particle concentration', min: 0, max: 1, adim: 0.01, deger: 0.5 }],
    egriler: [{ f: x => x }], noktalar: p => [{ x: p.c, y: p.c }],
    okuma: p => 'When the concentration is ' + sayi(100 * p.c) + '% of its reference value, the fall in vapour pressure is also ' + sayi(100 * p.c) + '% of the reference fall. [[K6 s. 192–193]]',
  });

  VIZ.fk10_ozmometre = el => SEKIL.cizim(el, {
    baslik: 'Measuring section of a freezing-point osmometer', giris: 'Find the ends of the temperature probe and the stirrer within the sample. [[K6 s. 193]]',
    gorunumler: [{ ad: 'Measuring chamber', resim: '../img/fizik/10-ozmometre.webp', en: 1024, boy: 683, noktalar: [
      n(523, 341, 'Sample chamber', 'Here the sample reaches the state in which liquid and ice are in equilibrium. [[K6 s. 193]]'),
      n(427, 454, 'Stirrer', 'The sample is stirred continuously while it is cooled. [[K6 s. 193]]'),
      n(601, 450, 'Thermistor', 'A sensitive temperature probe measures small changes in freezing point. [[K6 s. 193]]'),
      n(742, 314, 'Cooling compartment', 'The sample is cooled in this compartment below its expected freezing point. [[K6 s. 193]]'),
    ] }],
  });
})();
