(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortada = { a: 'middle', c: 'b' };
  const boyut = { vb: [600, 220], vbDar: [360, 220] };
  const grafikBoyutu = { vb: [640, 270], vbDar: [360, 270] };
  const secim = (ad, adlar) => ({ id: 'tur', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  const eksen = (ad, min, max, adimlar = []) => ({ ad, min, max, adimlar });
  const yol = (S, d, renk, dolgu = 'none', w = 2) =>
    '<path d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(renk) + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"/>';
  function akciger(S, x, y, olcek) {
    const sag = 'M-5 14 Q-12 -10 -23 -4 C-35 0 -48 32 -47 58 Q-45 68 -32 63 L-10 58 Q-5 56 -6 44 Z';
    const sol = 'M5 15 Q14 -9 23 -3 C36 2 48 35 46 59 Q44 66 31 63 L11 58 Q5 54 11 43 Q17 36 8 27 Z';
    const brons = 'M0 1 V17 L-18 34 L-32 48 M-18 34 L-28 26 M-23 40 L-21 50 M0 17 L18 32 L32 46 M18 32 L28 24 M25 39 L22 51';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + olcek + ')">' +
      yol(S, sag, 'clin', 'clin-soft') + yol(S, sol, 'clin', 'clin-soft') +
      yol(S, 'M-42 39 Q-32 39 -23 34 M-15 30 Q-27 41 -37 60 M12 31 Q25 40 38 59', 'clin', 'none', 1) +
      yol(S, brons, 'clin', 'none', 3) + yol(S, brons, 'paper', 'none', 1) + '</g>';
  }
  function gazYolu(S, pts, t, renk, ters = false) {
    return S.cizgi(pts, { renk, w: 10 }) + S.cizgi(pts, { renk: 'paper', w: 7 })
      + S.akis(pts, t, { renk, ters, r: 2.8, n: 4 });
  }

  VIZ.fk14b_uretec = el => SEKIL.sahne(el, {
    vb: [640, 235], vbDar: [360, 235], hareket: true, sure: 4,
    baslik: 'Lung filling with the same circuit change',
    secenek: secim('Circuit', ['Leak', 'Low compliance']),
    ciz(S, t, p) {
      const kacak = p.tur === 'Leak';
      return ['Pressure generator', 'Flow generator'].map((ad, i) => {
        const x = S.w * (i + 0.5) / 2;
        const tam = kacak === (i === 0);
        const u = Math.min(1, (t + 0.8) / 3);
        const dolum = 0.68 + (tam ? 0.47 : 0.16) * u;
        const ana = [ [x - 51, 76], [x, 76], [x, 106] ];
        const cx = x - 64;
        const mekanizma = i === 0
          ? yol(S, 'M-10 5 A11 11 0 0 1 10 5 M0 4 L6 -4', 'basic')
          : '<g transform="rotate(' + (t * 150) + ')">' +
            [0, 120, 240].map(a => '<g transform="rotate(' + a + ')">' +
              yol(S, 'M0 0 Q-9 -4 -6 -10 Q3 -9 0 0Z', 'basic', 'basic-soft') + '</g>').join('') + '</g>';
        let svg = S.t(x, 26, ad, ortada) + S.daire(cx, 76, 15, { renk: 'basic', dolgu: 'paper' })
          + '<g transform="translate(' + cx + ' 76)">' + mekanizma + '</g>'
          + gazYolu(S, ana, t, 'basic')
          + akciger(S, x, 104, dolum)
          + S.t(x, 208, tam ? 'Volume maintained' : 'Volume falls', ortada);
        if (kacak) svg += gazYolu(S, [ [x - 28, 76], [x - 28, 57], [x - 15, 45] ], t, 'accent');
        return svg;
      }).join('');
    },
    metin: p => p.tur === 'Leak'
      ? 'The flow branching upwards is the gas that is leaking. A pressure generator can make up for the leak. When part of a constant flow leaks, less gas reaches the lung. [[K6 s. 253]]'
      : 'When compliance falls, the pressure generator cannot adapt to it, and the volume entering the lung falls. A flow generator can compensate for the change in compliance. [[K6 s. 253]]',
  });
  VIZ.fk14b_koruk = el => SEKIL.cizim(el, {
    baslik: 'Bellows in a bottle and two gas pathways', giris: 'Identify the separate connections for the fresh gas inside the bellows and the driving gas outside the bellows. [[K6 s. 254]]',
    gorunumler: [{ ad: 'Side view', resim: '../img/fizik/14b-koruk.webp', en: 1024, boy: 1024, noktalar: [
      nokta(505, 504, 'Bellows', 'The bellows contain anaesthetic gas from the fresh gas outlet. [[K6 s. 254]]'),
      nokta(498, 200, 'Outer chamber', 'A rapid rise in pressure inside the bottle compresses the bellows. [[K6 s. 254]]'),
      nokta(875, 249, 'Driving gas connection', 'An independent high-pressure source feeds the chamber outside the bellows. [[K6 s. 254]]'),
      nokta(313, 976, 'Breathing circuit connection', 'Compressing the bellows delivers gas to the patient. When chamber pressure is released, elastic recoil of the lungs and incoming fresh gas refill the bellows. [[K6 s. 254]]'),
    ] }],
  });

  VIZ.fk14b_faz = el => {
    // Tek faz tamamlandığında saati durdur. Oynat seçilirse aynı fazı baştan göster.
    let bitti = false;
    const tekrar = e => {
      if (bitti && e.target.closest('.sk-oyn[aria-pressed="false"]')) el.querySelector('.sk-bas').click();
    };
    el.addEventListener('click', tekrar, true);
    const temizle = SEKIL.sahne(el, {
      vb: [640, 350], vbDar: [360, 350], hareket: true, sure: 5, dongu: false,
      baslik: 'Gas compartments and opposing volume changes',
      secenek: secim('Respiratory phase', ['Inspiration', 'Expiration']),
      ciz(S, t, p) {
        bitti = t >= 5;
        if (bitti) el.querySelector('.sk-oyn[aria-pressed="true"]')?.click();
        const giris = p.tur === 'Inspiration';
        const u = Math.min(1, t / 5), ilerleme = v => (1 - Math.cos(Math.PI * v)) / 2;
        const dolum = v => giris ? ilerleme(v) : 1 - ilerleme(v);
        const x = S.w * 0.3, hasta = S.w * 0.8, taban = 153, ust = 53 + 49 * dolum(u);
        const kat = (taban - ust) / 8;
        let govde = 'M-37 ' + taban;
        for (let i = 0; i < 8; i++) govde += ' l-8 ' + (-kat / 2) + ' 8 ' + (-kat / 2);
        govde += ' q37 -7 74 0';
        for (let i = 0; i < 8; i++) govde += ' l8 ' + (kat / 2) + ' -8 ' + (kat / 2);
        let kesit = yol(S, 'M-58 155 V54 Q-58 30 -36 30 H36 Q58 30 58 54 V155Z', 'basic', 'basic-soft', 3)
          + yol(S, govde + ' Z', 'clin', 'clin-soft');
        for (let i = 0; i < 8; i++) {
          const y = ust + (i + 0.5) * kat;
          kesit += yol(S, 'M-45 ' + y + ' Q0 ' + (y + kat * 0.44) + ' 45 ' + y, 'clin', 'none', 1.5);
        }
        const hastaYolu = [ [x, 154], [x, 179], [x + 73, 179], [x + 73, 66], [hasta, 66], [hasta, 85] ];
        const boru = (pts, renk, ters) => S.cizgi(pts, { renk, w: 10 }) +
          S.cizgi(pts, { renk: 'paper', w: 7 }) + (u < 1 ? S.akis(pts, t, { renk, ters, r: 2.7 }) : '');
        let svg = '<g transform="translate(' + x + ' 0)">' + kesit +
          yol(S, 'M-61 154 H61 V162 H-61Z', 'muted', 'paper') + '</g>'
          + boru([ [9, 69], [x - 53, 69] ], 'basic', !giris)
          + boru(hastaYolu, 'clin', !giris) + akciger(S, hasta, 83, 0.72 + 0.42 * dolum(u))
          + S.ok(giris ? [ [16, 83], [x - 65, 83] ] : [ [x - 65, 83], [16, 83] ], { renk: 'basic' })
          + S.t(x, 18, 'Outer chamber', ortada) + S.t(hasta, 18, 'Lung', ortada);
        if (!giris) svg += boru([ [x + 73, 201], [x + 73, 179], [x + 40, 179] ], 'accent', false)
          + S.t(x + 85, 202, 'Fresh gas', { renk: 'accent' });
        const sol = 28, sag = S.w - 25, X = v => sol + (sag - sol) * v;
        svg += S.t(sol, 226, 'Relative volume', { c: 'b' }) +
          S.t(sag, 226, 'Through the phase →', { a: 'end' });
        for (const [ad, renk, hacim] of [
          ['Bellows', 'basic', v => 1 - dolum(v)], ['Lung', 'clin', dolum],
        ]) {
          const Y = v => 304 - 62 * hacim(v);
          const pts = Array.from({ length: 61 }, (_, i) => [X(i / 60), Y(i / 60)]);
          svg += S.cizgi(pts, { renk, w: 3, kesik: ad === 'Bellows' })
            + S.daire(X(u), Y(u), 5, { dolgu: renk, renk: 'paper' });
        }
        return svg + S.t(sol, 334, '┄ Bellows', { renk: 'basic', c: 'b' })
          + S.t(sag, 334, '━ Lung', { a: 'end', renk: 'clin', c: 'b' });
      },
      metin: p => p.tur === 'Inspiration'
        ? 'The blue pathway carries the driving gas to the outer chamber. The anaesthetic gas in the compressed bellows goes to the lung by a separate pathway. [[K6 s. 254]]'
        : 'The chamber is opened to the atmosphere. The gas returning from the lung and the fresh gas joining the circuit refill the bellows. [[K6 s. 254]]',
    });
    return () => { el.removeEventListener('click', tekrar, true); temizle(); };
  };
  VIZ.fk14b_akim = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'How inspiratory flow changes over time',
    secenek: secim('Flow pattern', ['Constant', 'Decelerating', 'Sinusoidal']),
    param: [{ id: 'konum', ad: 'Cursor through inspiration', min: 0, max: 100, adim: 1, deger: 50, birim: '%' }],
    ciz: (S, t, p) => {
      const sol = 38, sag = S.w - 26, taban = 168;
      const konum = u => {
        let akim = 1;
        if (p.tur === 'Decelerating') akim = 1 - u;
        if (p.tur === 'Sinusoidal') akim = Math.sin(Math.PI * u);
        return [sol + (sag - sol) * u, taban - 108 * akim];
      };
      const yol = Array.from({ length: 81 }, (_, i) => konum(i / 80));
      yol.unshift([sol, taban]);
      yol.push([sag, taban]);
      const [x, y] = konum(p.konum / 100);
      return S.t(sol, 22, 'Inspiratory flow', { c: 'b' })
        + S.ok([ [sol, taban], [sol, 36]], { renk: 'muted' })
        + S.ok([ [sol, taban], [sag + 13, taban]], { renk: 'muted' })
        + S.cizgi(yol, { renk: 'accent', w: 4 })
        + S.cizgi([ [x, taban], [x, y]], { renk: 'basic', kesik: true })
        + S.daire(x, y, 5, { dolgu: 'basic', renk: 'paper' })
        + S.t(sol, 198, 'Start') + S.t(sag, 198, 'End of inspiration', { a: 'end' });
    },
    metin: p => ({
      'Constant': 'In a square wave, the flow stays the same until the target tidal volume or pressure is reached. [[K6 s. 254]]',
      'Decelerating': 'The flow decreases as inspiration proceeds. [[K6 s. 254]]',
      'Sinusoidal': 'The rise and fall of the flow resembles the pattern in spontaneous breathing. [[K6 s. 254]]',
    })[p.tur],
  });

  // Lab 8: aynı inspiratuvar hacim ve akım anında mekanik yükleri karşılaştır.
  // Geometri için göreli ölçek kullanılır. Ekranda klinik basınç tahmini verilmez.
  VIZ.fk14b_hareket3b = el => {
    let yedekAlan;
    const yuk = p => ({
      taban: 0.18,
      elastik: 0.26 * p.hacim / 6 / p.kompliyans,
      direnc: p.tur === 'Flow continues' ? 0.13 * p.direnc : 0,
    });
    function yedekCiz(p) {
      if (!yedekAlan) return;
      const S = SEKIL.yardim(true), h = yuk(p);
      let y = 168, svg = akciger(S, 84, 74, Math.cbrt(p.hacim / 6));
      for (const [deger, renk, ad] of [ [h.taban, 'muted', 'PEEP'], [h.elastik, 'ok', 'V/C'], [h.direnc, 'warn', 'R·F'] ]) {
        if (!deger) continue;
        const boy = deger * 99;
        y -= boy;
        svg += S.kutu(216, y, 50, boy, { dolgu: renk, r: 0 }) + S.t(278, y + boy / 2 + 5, ad);
      }
      yedekAlan.innerHTML = '<svg role="img" aria-label="Test lung and pressure components" viewBox="0 0 360 196">' + svg + '</svg>';
    }
    const param = [
      { id: 'hacim', ad: 'Inspiratory volume', min: 6, max: 12, adim: 6, deger: 6, birim: 'mL/kg' },
      { id: 'kompliyans', ad: 'Relative compliance', min: 0.5, max: 2, adim: 0.5, deger: 1, birim: '×' },
      { id: 'direnc', ad: 'Relative resistance', min: 0.5, max: 2, adim: 0.5, deger: 1, birim: '×' },
    ];
    let son;
    return SEKIL.uc(el, {
      baslik: 'The three components of airway pressure', kucuk: true, param,
      secenek: secim('Inspiratory flow', ['Flow continues', 'Flow stopped']),
      gorus: { target: [0, 0.55, 0], dist: 2.95, theta: 0.12, phi: 1.38, fitAspect: 1.65 },
      kur(K, G, A) {
        const { THREE, MAT, put, std, cylG, glass, rbox, labelTex } = K;
        const silindir = (r, h, mat, x, y, z, yatay = false) =>
          put(G, new THREE.Mesh(cylG(r, r, h, 36), mat), x, y, z, 0, 0, yatay ? Math.PI / 2 : 0);
        put(G, rbox(0.37, 0.45, 0.31, 0.035, MAT.shell), -0.78, 0.24, 0);
        const ekran = new THREE.MeshStandardMaterial({ map: labelTex('VCV', '#172934', '#D9F0F2') });
        put(G, new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.11), ekran), -0.78, 0.34, 0.161);
        for (const x of [-0.86, -0.73]) silindir(0.035, 0.025, MAT.metal, x, 0.47, 0);
        silindir(0.06, 0.44, glass(0x91c5d5, 0.32), -0.38, 0.25, 0, true);
        const dar = silindir(0.036, 0.20, glass(0xf49235, 0.6), -0.10, 0.25, 0, true);
        silindir(0.06, 0.18, glass(0x91c5d5, 0.32), 0.09, 0.25, 0, true);
        const profil = [ [0, 0], [0.042, 0], [0.046, 0.06], [0.10, 0.10], [0.145, 0.19],
          [0.16, 0.27], [0.135, 0.33], [0.07, 0.37], [0, 0.38] ];
        const kese = put(G, new THREE.Mesh(new THREE.LatheGeometry(profil.map(a => new THREE.Vector2(...a)), 48),
          std(0xd79291, 0.52)), 0.18, 0.25, 0, 0, 0, -Math.PI / 2);
        const tane = new THREE.SphereGeometry(0.011, 12, 8);
        const mavi = std(0x2a79ab, 0.32);
        const gaz = Array.from({ length: 12 }, () => put(G, new THREE.Mesh(tane, mavi)));
        A.etiket('Resistance', [-0.10, 0.45, 0]);
        A.etiket('Test lung', [0.34, 0.04, 0.12]);
        const toplam = A.etiket('P', [0.76, 0.75, 0]);
        const sutun = [0x85959d, 0x25928b, 0xd37c32].map(c =>
          put(G, new THREE.Mesh(new THREE.BoxGeometry(0.18, 1, 0.18), std(c, 0.5)), 0.76, 0, 0));
        put(G, rbox(0.34, 0.045, 0.32, 0.016, MAT.dark), 0.76, 0.025, 0);
        return { upd(dt, t, p) {
          const h = yuk(p);
          let y = 0.05;
          [h.taban, h.elastik, h.direnc].forEach((v, i) => {
            sutun[i].visible = v > 0;
            sutun[i].scale.y = v;
            sutun[i].position.y = y + v / 2;
            y += v;
          });
          toplam.pos.y = y + 0.11;
          kese.scale.setScalar(Math.cbrt(p.hacim / 6));
          dar.scale.set(1 / Math.sqrt(p.direnc), 1, 1 / Math.sqrt(p.direnc));
          gaz.forEach((g, i) => {
            g.visible = h.direnc > 0;
            g.position.set(-0.60 + 0.78 * ((t * 0.38 + i / gaz.length) % 1), 0.25, 0);
          });
        } };
      },
      metin(p) {
        son = p;
        yedekCiz(p);
        return 'P = V/C + R·F + PEEP. The grey base shows PEEP, the green layer the elastic load, and the orange layer the resistance to flow. ' +
          (p.tur === 'Flow continues' ? 'While flow is present, all three components contribute to the pressure.' : 'At the same volume, stopping flow reduces the resistive pressure component to zero.') +
          ' Model from Lab 8. The baseline pressure example in K6 is 5 cmH₂O. [[K6 s. 255]]';
      },
      yedek(alan) { yedekAlan = alan; yedekCiz(son); },
    });
  };

  // Hasta çabası ve cihaz yanıtı iki ayrı izde aynı zaman eksenini kullanır.
  function iz(S, sol, sag, taban, genlik, fonksiyon, renk) {
    const pts = Array.from({ length: 201 }, (_, i) => {
      const x = i / 200;
      return [sol + (sag - sol) * x, taban - genlik * fonksiyon(x)];
    });
    return S.cizgi([ [sol, taban], [sag, taban] ], { renk: 'muted', kesik: true, w: 1 })
      + S.cizgi(pts, { renk, w: 3 });
  }
  function plato(x, bas, son) {
    if (x <= bas || x >= son) return 0;
    return Math.min(1 - Math.exp(-(x - bas) * 110), 1 - Math.exp(-(son - x) * 86));
  }
  VIZ.fk14b_soluk = el => SEKIL.sahne(el, {
    vb: [640, 283], vbDar: [360, 283], baslik: 'Timing relationship between patient effort and ventilator response',
    secenek: secim('Mode', ['SIMV', 'Pressure support']),
    param: [{ id: 'zaman', ad: 'Onset of patient effort (relative time)', min: 45, max: 70, deger: 58, adim: 1, birim: '%' }],
    ciz(S, t, p) {
      const sol = 18, sag = S.w - 18, X = u => sol + (sag - sol) * u;
      const bas = p.zaman / 100, tetik = bas + 0.035;
      const caba = x => x > bas && x < bas + 0.15 ? Math.sin(Math.PI * (x - bas) / 0.15) : 0;
      const zorunlu = p.tur === 'SIMV';
      const basinc = x => plato(x, tetik, tetik + 0.21) + (zorunlu ? plato(x, 0.08, 0.30) : 0);
      const alan = (fn, y, h, renk) => S.cizgi(Array.from({length: 201}, (_, i) =>
        [X(i / 200), y - h * fn(i / 200)]), { dolgu: renk, renk: 'none' });
      return S.t(sol, 25, 'Patient effort', { c: 'b' })
        + alan(caba, 45, -42, 'basic-soft') + iz(S, sol, sag, 45, -42, caba, 'basic')
        + S.t(sol, 118, 'Airway pressure', { c: 'b' })
        + alan(basinc, 219, 56, 'clin-soft') + iz(S, sol, sag, 219, 56, basinc, 'clin')
        + S.cizgi([ [X(tetik), 45], [X(tetik), 219] ], { kesik: true, renk: 'muted', w: 1 })
        + S.daire(X(tetik), 45 + 42 * caba(tetik), 4, { dolgu: 'basic' })
        + S.t(X(tetik + 0.1), 150, 'Triggered', ortada)
        + (zorunlu ? S.t(X(0.19), 150, 'Mandatory', ortada) : '')
        + S.t(sol, 247, 'PEEP 5 cmH₂O') + S.t(sag, 270, 'Time →', { a: 'end' });
    },
    metin: p => p.tur === 'SIMV' ? 'The machine delivers the first breath. At the second breath, patient effort is seen first and pressure support then begins. [[K6 s. 255–256]]'
      : 'The mandatory breath is removed. The same pressure support is given to the breath that follows patient effort. [[K6 s. 256]]',
  });

  VIZ.fk14b_hedef = el => SEKIL.grafik(el, {
    ...grafikBoyutu, baslik: 'The two tidal volumes compared in ARDSNet',
    x: eksen('Inspiratory time (relative)', 0, 1.12),
    y: eksen('Volume (mL/kg)', 0, 15, [0, 6, 12]),
    secenek: secim('Trial arm', ['6 mL/kg', '12 mL/kg']),
    egriler: [6, 12].map(h => ({ f: x => x <= 1 ? x * h : NaN, renk: h === 6 ? 'basic' : 'clin',
      kesik: true })),
    ek(S, p, X, Y) {
      const h = parseInt(p.tur, 10);
      return S.cizgi([ [X(0), Y(0)], [X(1), Y(h)] ], { renk: h === 6 ? 'basic' : 'clin', w: 4 })
        + S.t(X(1), Y(h) - 13, p.tur, { a: 'end', c: 'b' });
    },
    noktalar: p => [{ x: 1, y: parseInt(p.tur, 10) }],
    okuma: p => p.tur === '6 mL/kg' ? 'The tidal volume of the selected arm is 6 mL/kg. Mortality was lower in this arm. [[K6 s. 257]]'
      : 'The target in the comparison arm is 12 mL/kg, that is, twice that of the 6 mL/kg arm. The curves show lung filling schematically. [[K6 s. 257]]',
  });

  VIZ.fk14b_osilasyon = el => SEKIL.grafik(el, {
    ...grafikBoyutu, baslik: 'Pressure maintained during HFOV',
    x: eksen('Time after recruitment (s)', 0, 1, [0, 0.5, 1]),
    y: eksen('Airway pressure (relative)', 0, 1),
    secenek: secim('Recruited alveoli', ['Oscillation present', 'Mean pressure only']),
    egriler: [{ f: (x, p) => 0.58 + (p.tur === 'Oscillation present' ? 0.12 * Math.sin(2 * Math.PI * 15 * x) : 0), renk: 'clin' }],
    ek: (S, p, X, Y) => S.cizgi([ [X(0), Y(0.58)], [X(1), Y(0.58)] ], { renk: 'basic', kesik: true, w: 1.5 })
      + S.t(X(0.98), Y(0.82), 'Mean pressure', { a: 'end', c: 'b' }),
    okuma: p => p.tur === 'Oscillation present'
      ? 'The upper rate in the book is 900/min. In one second, 15 oscillations around the mean pressure are seen. [[K6 s. 257]]'
      : 'After the alveoli are initially opened, the mean airway pressure is kept high. The dashed line shows this level. [[K6 s. 257]]',
  });

  VIZ.fk14b_niv = el => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [360, 320], baslik: 'Respiratory flow and mask pressure relative to atmospheric pressure',
    secenek: secim('Mask support', ['CPAP', 'BPAP']),
    param: [{ id: 'konum', ad: 'Position within the breath', min: 0, max: 100, adim: 1, deger: 24, birim: '%' }],
    ciz(S, t, p) {
      const sol = 19, sag = S.w - sol, X = u => sol + (sag - sol) * u;
      const bpap = p.tur === 'BPAP', u = p.konum / 100;
      const akim = x => x < 0.46 ? Math.sin(Math.PI * x / 0.46)
        : -Math.sin(Math.PI * (x - 0.46) / 0.54);
      const basinc = x => 0.38 + (bpap ? 0.62 * plato(x, 0, 0.46) : 0);
      return S.kutu(sol, 12, X(0.46) - sol, 256, { dolgu: 'basic-soft', renk: 'none', r: 0 })
        + S.t(X(0.23), 35, 'Inspiration', ortada) + S.t(X(0.73), 35, 'Expiration', ortada)
        + S.t(sol + 4, 63, 'Flow', { c: 'b' }) + iz(S, sol, sag, 103, 31, akim, 'basic')
        + S.t(sol + 4, 166, 'Mask pressure', { c: 'b' })
        + iz(S, sol, sag, 268, 68, basinc, 'clin')
        + S.cizgi([ [X(u), 68], [X(u), 140] ], { renk: 'muted', w: 1, kesik: true })
        + S.cizgi([ [X(u), 198], [X(u), 268] ], { renk: 'muted', w: 1, kesik: true })
        + S.daire(X(u), 103 - 31 * akim(u), 5, { dolgu: 'basic', renk: 'paper' })
        + S.daire(X(u), 268 - 68 * basinc(u), 5, { dolgu: 'clin', renk: 'paper' })
        + S.t(X(0.23), bpap ? 193 : 234, bpap ? 'IPAP' : 'CPAP', ortada)
        + S.t(X(0.73), 234, bpap ? 'EPAP' : 'CPAP', ortada)
        + S.t(sol, 291, 'Atmospheric pressure', { c: 'm' }) + S.t(sag, 310, 'Time →', { a: 'end' });
    },
    metin(p) {
      const faz = p.konum === 0 || p.konum === 46 || p.konum === 100 ? 'The cursor is at the phase boundary.'
        : p.konum < 46 ? 'The cursor marks inspiration. Gas flows towards the patient.' : 'The cursor marks expiration. Gas flows away from the patient.';
      return faz + (p.tur === 'CPAP'
        ? ' Mask pressure stays at the same positive level in both phases. [[K6 s. 255]] [[K6 s. 258]]'
        : ' Pressure rises to IPAP in inspiration and returns to EPAP in expiration. The difference between them is the inspiratory support. [[K6 s. 258]]');
    },
  });
  VIZ.fk14b_zirh = el => SEKIL.cizim(el, {
    baslik: 'The cuirass sitting on the anterior chest wall', giris: 'Identify the rim of the cuirass and the airway that remains accessible. [[K6 s. 259]]',
    gorunumler: [{ ad: 'Anterolateral view', resim: '../img/fizik/14b-gogus-zirhi.webp', en: 1024, boy: 683, noktalar: [
      nokta(483, 317, 'Chest cuirass', 'The cuirass allows negative pressure to be applied over the anterior chest wall. [[K6 s. 259]]'),
      nokta(543, 464, 'Contact edge', 'The rim of the cuirass forms an airtight seal with the anterior chest wall. [[K6 s. 259]]'),
      nokta(212, 237, 'Exposed airway', 'An artificial airway is not needed for ventilation, but the need to protect the airway is assessed separately. [[K6 s. 259]]'),
    ] }],
  });
})();
