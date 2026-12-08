(function () {
  'use strict';
  const VIZ = window.VIZ;
  const tau = 2 * Math.PI;
  const secim = (ad, adlar) => ({ id: 'tur', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const olcu = h => ({ vb: [600, h], vbDar: [350, h] });
  const orta = { a: 'middle', c: 'b' };
  const sayi = n => n.toLocaleString('en-GB', { maximumFractionDigits: 3 });

  const ornekle = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const yol = (S, d, dolgu, renk, w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linejoin="round"/>`;

  VIZ.fk05a_titresim = el => SEKIL.sahne(el, {
    ...olcu(208), baslik: 'Wave travelling to the right through air and along a rope', hareket: true, sure: 4,
    secenek: secim('Medium', ['Hava', 'Taut rope']),
    ciz(S, t, p) {
      const hava = p.tur === 'Hava', sol = 53, sag = S.w - 17, y = 106;
      const faz = u => tau * (1.6 * u - t / 4);
      let svg = S.t(16, 25, hava ? 'Compression and rarefaction in air' : 'Transverse wave on a taut rope', { c: 'b' }) +
        S.ok([ [sol, 47], [sag, 47]], { renk: 'muted', w: 1.4 });
      if (hava) {
        const diyafram = 37 + 7 * Math.sin(faz(0));
        svg += yol(S, 'M5 90H16L34 68V144L16 122H5Z', 'basic-soft', 'basic') +
          yol(S, `M34 68Q${diyafram + 19} 106 34 144L${diyafram - 12} 113V99Z`, 'basic', 'basic');
        for (let j = -2; j <= 2; j++) {
          for (let i = 0; i <= 30; i++) {
            const u = i / 30, x = sol + u * (sag - sol) + (sag - sol) * .062 * Math.sin(faz(u));
            if (x < 45 || x > S.w - 5) continue;
            const secili = !j && i === 15;
            svg += S.daire(x, y + j * 12, secili ? 5 : 2, {
              renk: secili ? 'clin' : 'basic', dolgu: secili ? 'clin' : 'basic', w: 1 });
          }
        }
      } else {
        const ip = ornekle(100, u => [sol + u * (sag - sol), y - 33 * Math.sin(faz(u))]);
        svg += S.cizgi([ [sol, y], [sag, y]], { renk: 'muted', w: 1, kesik: true }) +
          S.cizgi(ip, { renk: 'basic', w: 7 }) + S.cizgi(ip, { renk: 'basic-soft', w: 2 }) +
          S.daire(...ip[50], 6, { renk: 'paper', dolgu: 'clin' });
      }
      const x = (sol + sag) / 2;
      return svg + S.ok(hava ? [ [x - 22, 164], [x + 22, 164]] : [ [x, 151], [x, 177]], { renk: 'clin', cift: true }) +
        S.t(x, 200, hava ? 'Movement of the marked particle' : 'Movement of the mark on the rope', orta);
    },
    metin: p => p.tur === 'Hava' ? 'As the particle oscillates to and fro, the compression travels to the right. [[K6 s. 76–79]]' :
      'The mark on the rope oscillates perpendicular to the direction in which the wave travels. [[K6 s. 77]]',
  });

  VIZ.fk05a_ses = el => SEKIL.grafik(el, {
    ...olcu(230), baslik: 'Frequency and wavelength in the same air',
    x: { min: 0, max: 340 / 440, ad: 'Distance (m)', adimlar: [0, 0.2, 0.4, 0.6] },
    y: { min: -1.4, max: 1.4, ad: 'Pressure deviation (relative)', adimlar: [0] },
    param: [{ id: 'f', ad: 'Frequency', min: 440, max: 880, adim: 1, deger: 440, birim: 'Hz' }],
    egriler: [{ f: (x, p) => Math.sin(tau * x * p.f / 340), renk: 'accent' }],
    ek(S, p, X, Y) {
      const dalgaBoyu = 340 / p.f;
      return S.ok([ [X(0), Y(-1.18)], [X(dalgaBoyu), Y(-1.18)]], { renk: 'clin', cift: true }) +
        S.t(X(dalgaBoyu / 2), Y(-1.18) - 5, 'λ', orta);
    },
    okuma: p => 'In dry air, sound travels at ≈ 340 m/s and its wavelength is ≈ ' + sayi(340 / p.f) +
      ' m, and the duration of one oscillation is ≈ ' + sayi(1000 / p.f) + ' ms olur. [[K6 s. 77–80]]',
  });

  VIZ.fk05a_periyot = el => SEKIL.grafik(el, {
    ...olcu(230), baslik: 'Variation of pressure with time at a fixed point',
    x: { min: 0, max: 2000 / 440, ad: 'Time (ms)', adimlar: [0, 1, 2, 3, 4] },
    y: { min: -1.4, max: 1.4, ad: 'Pressure deviation (relative)', adimlar: [0] },
    param: [{ id: 'f', ad: 'Frequency', min: 440, max: 880, adim: 1, deger: 440, birim: 'Hz' }],
    egriler: [{ f: (ms, p) => Math.sin(tau * ms * p.f / 1000), renk: 'basic' }],
    ek(S, p, X, Y) {
      const T = 1000 / p.f;
      return S.ok([ [X(T / 4), Y(1.12)], [X(1.25 * T), Y(1.12)]], { renk: 'clin', cift: true }) +
        S.t(X(0.75 * T), Y(1.12) - 5, 'T', orta) +
        S.ok([ [X(1.25 * T), Y(0)], [X(1.25 * T), Y(1)]], { renk: 'clin', cift: true }) +
        S.t(X(1.25 * T) + 8, Y(.45), 'A', { c: 'b' });
    },
    okuma: p => 'The interval between successive pressure peaks is approximately ' + sayi(1000 / p.f) + ' ms. [[K6 s. 77–80]]',
  });

  VIZ.fk05a_alan = el => SEKIL.sahne(el, {
    ...olcu(226), baslik: 'Propagation of an electromagnetic wave with fields oscillating in perpendicular planes', hareket: true, sure: 5,
    secenek: secim('Fields', ['Together', 'Electric', 'Magnetic']),
    ciz(S, t, p) {
      const x = u => 38 + (S.w - 78) * u;
      const y = u => 140 - 15 * u;
      let svg = S.ok([ [x(0) - 18, y(0) + 1], [S.w - 9, y(1) - 2]], { renk: 'muted' });
      for (const elektrik of [false, true]) {
        const ad = elektrik ? 'Electric' : 'Magnetic';
        if (p.tur !== 'Together' && p.tur !== ad) continue;
        const renk = elektrik ? 'basic' : 'clin';
        const uc = u => {
          const v = Math.sin(tau * (1.5 * u - t / 5 + .1));
          return [x(u) + (elektrik ? 0 : v * 26), y(u) + v * (elektrik ? -59 : 24)];
        };
        const egri = ornekle(96, uc);
        svg += S.cizgi([...egri, [x(1), y(1)], [x(0), y(0)], egri[0]], { renk, dolgu: renk + '-soft', w: .5 });
        for (let k = 0; k <= 24; k++) {
          const u = k / 24;
          svg += S.cizgi([ [x(u), y(u)], uc(u)], { renk, w: 1 });
        }
        svg += S.cizgi(egri, { renk, w: 3 });
      }
      return svg + S.t(12, 28, 'E · electric field', { c: 'b', renk: 'basic' }) +
        S.t(S.w - 12, 28, 'B · magnetic field', { a: 'end', c: 'b', renk: 'clin' }) +
        S.t(S.w - 12, 216, 'Direction of propagation →', { a: 'end' });
    },
    metin: p => (p.tur === 'Together' ? 'The two fields are perpendicular to each other and to the direction of propagation.' :
      p.tur === 'Electric' ? 'The electric field oscillates in the vertical plane.' : 'The magnetic field oscillates in the horizontal plane.') + ' [[K6 s. 80–83]]',
  });

  VIZ.fk05a_foton = el => SEKIL.sahne(el, {
    ...olcu(220), baslik: 'Propagation of light and discrete energy transfer', hareket: true, sure: 4,
    secenek: secim('Observation', ['Detection', 'Interference']),
    ciz(S, t, p) {
      const dalga = p.tur === 'Interference', sol = 48, sag = S.w - 58, y = 109;
      let svg = S.t(16, 26, dalga ? 'Light emitted from two sources' : 'Individually detected photons', { c: 'b' });
      if (dalga) {
        // Eşfazlı kaynakların cepheleri yalnız çizim alanı içinde gösterilir.
        svg += `<defs><clipPath id="fk05a-cephe"><rect x="${sol}" y="43" width="${sag - sol}" height="126"/></clipPath></defs><g clip-path="url(#fk05a-cephe)">`;
        for (const [sy, renk] of [ [83, 'basic'], [136, 'clin'] ]) {
          for (let r = 2 + (t % 1) * 35; r < S.w; r += 35) {
            svg += yol(S, `M${sol} ${sy-r}a${r} ${r} 0 0 1 0 ${2*r}`, 'none', renk, 2);
          }
        }
        return svg + '</g>' + S.daire(sol, 83, 5, { dolgu: 'basic' }) + S.daire(sol, 136, 5, { dolgu: 'clin' }) +
          S.t(S.w / 2, 199, 'Region where the wavefronts overlap', orta);
      }
      const u = (t / 2 + .45) % 1;
      svg += yol(S, `M12 95H32L46 101V117L32 123H12Z`, 'basic-soft', 'basic') +
        S.cizgi([ [sol,y], [sag,y]], { renk: 'line', kesik: true }) +
        yol(S, `M${sag} 84h17l12 8v34l-12 8h-17z`, 'clin-soft', 'clin') +
        S.cizgi([ [sag+5,90], [sag+5,128]], { renk: 'clin', w: 4 }) +
        S.daire(sol + u * (sag - sol), y, 5, { renk: 'accent', dolgu: 'accent' });
      const iz = ornekle(180, v => {
        const yas = u + 2 * v;
        const gecikme = (yas - Math.floor(yas)) * 2;
        return [sol + (sag-sol)*v, 165 - 26 * Math.max(0, 1 - gecikme * 15)];
      });
      return svg + S.t(12, 74, 'Source', { c: 'b' }) + S.t(S.w-8, 74, 'Detector', { a: 'end', c: 'b' }) +
        S.cizgi(iz, { renk: 'clin' }) + S.t(S.w/2, 199, 'Detector record · time →', orta);
    },
    metin: p => p.tur === 'Interference' ? 'Interference can be observed when the light from two sources overlaps. [[K6 s. 82]]' :
      'Each pulse shows the detection of a separate packet of energy. [[K6 s. 82]] The energy of a photon is given by the relation E = hf. [[K6 s. 82]]',
  });

  VIZ.fk05a_polarizor = el => SEKIL.cizim(el, {
    baslik: 'Overlap of crossed polarisers', giris: 'Compare the areas seen through a single filter and through two filters. [[K6 s. 83–84]]',
    gorunumler: [{ ad: 'Front view', resim: '../img/fizik/05a-polarizor.webp', en: 1024, boy: 683, noktalar: [
      { x: 280, y: 340, ad: 'First filter', metin: 'The first filter transmits only the component of the electric field along its transmission axis. [[K6 s. 83]]' },
      { x: 735, y: 340, ad: 'Second filter', metin: 'The transmission axis of the second filter is perpendicular to that of the first. [[K6 s. 83–84]]' },
      { x: 512, y: 340, ad: 'Overlap', metin: 'In this region, light meets the two filters in succession and cannot pass through crossed filters. [[K6 s. 83–84]]' },
    ] }],
  });

  VIZ.fk05a_eksen = el => SEKIL.sahne(el, {
    ...olcu(232), baslik: 'Successive polarisers and the emerging electric field', hareket: true, sure: 4,
    secenek: secim('Second filter', ['Crossed', 'Parallel']),
    ciz(S, t, p) {
      const ilk = S.w * .32, ikinci = S.w * .66, y = 117, paralel = p.tur === 'Parallel';
      let svg = S.ok([ [9,y], [S.w-6,y]], { renk: 'muted', w: 1 });
      const sinyal = (a, b) => S.cizgi(ornekle(65, u => {
        const x = a + (b - a) * u, v = 20 * Math.sin(tau * (x / (S.w * .19) - t / 4));
        return [x, y - v];
      }), { renk: 'basic', w: 2.6 });
      // Yayılma eksenine dik kesitte, gelen ışığın farklı salınım doğrultuları.
      const merkez = ilk * .44;
      for (const aci of [0, .72, 1.62, 2.4]) {
        const dx = 19 * Math.cos(aci), dy = 19 * Math.sin(aci);
        svg += S.ok([ [merkez-dx,y-dy], [merkez+dx,y+dy]], { renk: 'clin', cift: true, w: 1.3 });
      }
      svg += sinyal(ilk, ikinci);
      if (paralel) svg += sinyal(ikinci, S.w - 12);
      for (const [x, dik] of [ [ilk, true], [ikinci, paralel] ]) {
        svg += yol(S, `M${x-2} 158v16l-13 6v3h34v-4l-13-6v-16Z`, 'line', 'muted') +
          `<ellipse cx="${x}" cy="${y}" rx="17" ry="48" fill="${S.renk('basic-soft')}" stroke="${S.renk('ink')}" stroke-width="3"/>` +
          S.ok(dik ? [ [x, y+31], [x,y-31]] : [ [x-12,y+7], [x+12,y-7]], { renk: 'basic', cift: true });
      }
      return svg + S.t(merkez, 169, 'Input', orta) + S.t(ilk, 37, 'First filter', orta) + S.t(ikinci, 37, 'Second filter', orta) +
        S.t(S.w-10, 217, paralel ? 'Vertical field at the output' : 'No light at the output', { a: 'end', c: 'b' });
    },
    metin: p => (p.tur === 'Parallel' ? 'The vertical component passes through both filters.' :
      'The first filter transmits the vertical component. [[K6 s. 83–84]] When the axis of the second filter is perpendicular to it, no light passes.') + ' [[K6 s. 83–84]]',
  });

  VIZ.fk05a_girisim = el => SEKIL.grafik(el, {
    ...olcu(278), baslik: 'Sum of two waves of equal amplitude',
    x: { min: 0, max: 2, ad: 'Cycle', adimlar: [0, .5, 1, 1.5, 2] },
    y: { min: -2.4, max: 2.4, ad: 'Displacement / amplitude', adimlar: [-2,-1,0,1,2] },
    param: [{ id: 'faz', ad: 'Phase difference', min: 0, max: 180, deger: 0, adim: 1, birim: '°' }],
    egriler: [
      { f: (x, p) => Math.sin(tau*x) + Math.sin(tau*x + p.faz*Math.PI/180), renk: 'accent', w: 4 },
      { f: x => Math.sin(tau*x), renk: 'basic', w: 3 },
      { f: (x, p) => Math.sin(tau*x + p.faz*Math.PI/180), renk: 'clin', kesik: true, w: 2 },
    ],
    okuma: p => (p.faz === 0 ? 'In phase, the total amplitude doubles.' :
      p.faz === 180 ? 'Waves of equal amplitude cancel when they are in antiphase.' :
      'If you add the displacements of the two waves at each position, you find the resultant.') + ' [[K6 s. 84–85]]',
  });

  VIZ.fk05a_kulaklik = el => SEKIL.cizim(el, {
    baslik: 'Signal path of noise-cancelling headphones', giris: 'Follow the signal from the environment to the listener. [[K6 s. 85]]',
    gorunumler: [{ ad: 'Section through a single earpiece', resim: '../img/fizik/05a-kulaklik.webp', en: 1024, boy: 683, noktalar: [
      { x: 228, y: 352, ad: 'External microphone', metin: 'A small microphone on the outside of each earpiece picks up the ambient sound and passes it to the electronic circuit. [[K6 s. 85]]' },
      { x: 394, y: 355, ad: 'Electronic circuit', metin: 'The circuit inverts the signal, creating a 180° phase difference from the ambient sound. [[K6 s. 85]]' },
      { x: 659, y: 363, ad: 'Sound output to the listener', metin: 'When the counter-signal is amplified to the appropriate amplitude and delivered to the listener immediately, the ambient sound is almost completely cancelled. [[K6 s. 85]]' },
    ] }],
  });
})();
