(function () {
  'use strict';
  const VIZ = window.VIZ;
  const tau = 2 * Math.PI;
  const secim = (ad, adlar) => ({ id: 'tur', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const olcu = h => ({ vb: [600, h], vbDar: [350, h] });
  const orta = { a: 'middle', c: 'b' };
  const sayi = n => n.toLocaleString('es-ES', { maximumFractionDigits: 3 });

  const ornekle = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const yol = (S, d, dolgu, renk, w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linejoin="round"/>`;

  VIZ.fk05a_titresim = el => SEKIL.sahne(el, {
    ...olcu(208), baslik: 'Onda que avanza hacia la derecha en el aire y en una cuerda', hareket: true, sure: 4,
    secenek: secim('Medio', ['Aire', 'Cuerda tensa']),
    ciz(S, t, p) {
      const hava = p.tur === 'Aire', sol = 53, sag = S.w - 17, y = 106;
      const faz = u => tau * (1.6 * u - t / 4);
      let svg = S.t(16, 25, hava ? 'Compresión y rarefacción en el aire' : 'Onda transversal en cuerda tensa', { c: 'b' }) +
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
        S.t(x, 200, hava ? 'Movimiento de la partícula marcada' : 'Mov. de la marca en la cuerda', orta);
    },
    metin: p => p.tur === 'Aire' ? 'Mientras la partícula oscila hacia delante y hacia atrás, la compresión avanza hacia la derecha. [[K6 s. 76–79]]' :
      'La marca de la cuerda oscila perpendicularmente a la dirección de avance de la onda. [[K6 s. 77]]',
  });

  VIZ.fk05a_ses = el => SEKIL.grafik(el, {
    ...olcu(230), baslik: 'Frecuencia y longitud de onda en el mismo aire',
    x: { min: 0, max: 340 / 440, ad: 'Distancia (m)', adimlar: [0, 0.2, 0.4, 0.6] },
    y: { min: -1.4, max: 1.4, ad: 'Desviación de presión (rel.)', adimlar: [0] },
    param: [{ id: 'f', ad: 'Frecuencia', min: 440, max: 880, adim: 1, deger: 440, birim: 'Hz' }],
    egriler: [{ f: (x, p) => Math.sin(tau * x * p.f / 340), renk: 'accent' }],
    ek(S, p, X, Y) {
      const dalgaBoyu = 340 / p.f;
      return S.ok([ [X(0), Y(-1.18)], [X(dalgaBoyu), Y(-1.18)]], { renk: 'clin', cift: true }) +
        S.t(X(dalgaBoyu / 2), Y(-1.18) - 5, 'λ', orta);
    },
    okuma: p => 'En aire seco, con velocidad ≈ 340 m/s, la longitud de onda es ≈ ' + sayi(340 / p.f) +
      ' m y la duración de una oscilación es ≈ ' + sayi(1000 / p.f) + ' ms. [[K6 s. 77–80]]',
  });

  VIZ.fk05a_periyot = el => SEKIL.grafik(el, {
    ...olcu(230), baslik: 'Variación de la presión con el tiempo en un punto fijo',
    x: { min: 0, max: 2000 / 440, ad: 'Tiempo (ms)', adimlar: [0, 1, 2, 3, 4] },
    y: { min: -1.4, max: 1.4, ad: 'Desviación de presión (rel.)', adimlar: [0] },
    param: [{ id: 'f', ad: 'Frecuencia', min: 440, max: 880, adim: 1, deger: 440, birim: 'Hz' }],
    egriler: [{ f: (ms, p) => Math.sin(tau * ms * p.f / 1000), renk: 'basic' }],
    ek(S, p, X, Y) {
      const T = 1000 / p.f;
      return S.ok([ [X(T / 4), Y(1.12)], [X(1.25 * T), Y(1.12)]], { renk: 'clin', cift: true }) +
        S.t(X(0.75 * T), Y(1.12) - 5, 'T', orta) +
        S.ok([ [X(1.25 * T), Y(0)], [X(1.25 * T), Y(1)]], { renk: 'clin', cift: true }) +
        S.t(X(1.25 * T) + 8, Y(.45), 'A', { c: 'b' });
    },
    okuma: p => 'Entre dos crestas de presión consecutivas transcurren aproximadamente ' + sayi(1000 / p.f) + ' ms. [[K6 s. 77–80]]',
  });

  VIZ.fk05a_alan = el => SEKIL.sahne(el, {
    ...olcu(226), baslik: 'Onda electromagnética que avanza en planos perpendiculares', hareket: true, sure: 5,
    secenek: secim('Campos', ['Juntos', 'Eléctrico', 'Magnético']),
    ciz(S, t, p) {
      const x = u => 38 + (S.w - 78) * u;
      const y = u => 140 - 15 * u;
      let svg = S.ok([ [x(0) - 18, y(0) + 1], [S.w - 9, y(1) - 2]], { renk: 'muted' });
      for (const elektrik of [false, true]) {
        const ad = elektrik ? 'Eléctrico' : 'Magnético';
        if (p.tur !== 'Juntos' && p.tur !== ad) continue;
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
      return svg + S.t(12, 28, 'E · campo eléctrico', { c: 'b', renk: 'basic' }) +
        S.t(S.w - 12, 28, 'B · campo magnético', { a: 'end', c: 'b', renk: 'clin' }) +
        S.t(S.w - 12, 216, 'Propagación →', { a: 'end' });
    },
    metin: p => (p.tur === 'Juntos' ? 'Los dos campos son perpendiculares entre sí y a la dirección de propagación.' :
      p.tur === 'Eléctrico' ? 'El campo eléctrico oscila en el plano vertical.' : 'El campo magnético oscila en el plano horizontal.') + ' [[K6 s. 80–83]]',
  });

  VIZ.fk05a_foton = el => SEKIL.sahne(el, {
    ...olcu(220), baslik: 'Propagación de la luz y transferencia discreta de energía', hareket: true, sure: 4,
    secenek: secim('Observación', ['Detección', 'Interferencia']),
    ciz(S, t, p) {
      const dalga = p.tur === 'Interferencia', sol = 48, sag = S.w - 58, y = 109;
      let svg = S.t(16, 26, dalga ? 'Luz de dos fuentes' : 'Fotones detectados uno a uno', { c: 'b' });
      if (dalga) {
        // Eşfazlı kaynakların cepheleri yalnız çizim alanı içinde gösterilir.
        svg += `<defs><clipPath id="fk05a-cephe"><rect x="${sol}" y="43" width="${sag - sol}" height="126"/></clipPath></defs><g clip-path="url(#fk05a-cephe)">`;
        for (const [sy, renk] of [ [83, 'basic'], [136, 'clin'] ]) {
          for (let r = 2 + (t % 1) * 35; r < S.w; r += 35) {
            svg += yol(S, `M${sol} ${sy-r}a${r} ${r} 0 0 1 0 ${2*r}`, 'none', renk, 2);
          }
        }
        return svg + '</g>' + S.daire(sol, 83, 5, { dolgu: 'basic' }) + S.daire(sol, 136, 5, { dolgu: 'clin' }) +
          S.t(S.w / 2, 199, 'Región donde se superponen los frentes de onda', orta);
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
      return svg + S.t(12, 74, 'Fuente', { c: 'b' }) + S.t(S.w-8, 74, 'Detector', { a: 'end', c: 'b' }) +
        S.cizgi(iz, { renk: 'clin' }) + S.t(S.w/2, 199, 'Registro del detector · tiempo →', orta);
    },
    metin: p => p.tur === 'Interferencia' ? 'Cuando se superpone la luz de dos fuentes, puede observarse interferencia. [[K6 s. 82]]' :
      'Cada pulso indica la detección de un paquete de energía independiente. [[K6 s. 82]] La energía de un fotón viene dada por la relación E = hf. [[K6 s. 82]]',
  });

  VIZ.fk05a_polarizor = el => SEKIL.cizim(el, {
    baslik: 'Región común de polarizadores cruzados', giris: 'Compare las regiones vistas a través de un solo filtro y de los dos filtros. [[K6 s. 83–84]]',
    gorunumler: [{ ad: 'De frente', resim: '../img/fizik/05a-polarizor.webp', en: 1024, boy: 683, noktalar: [
      { x: 280, y: 340, ad: 'Primer filtro', metin: 'El primer filtro solo deja pasar la componente del campo eléctrico paralela a su eje de transmisión. [[K6 s. 83]]' },
      { x: 735, y: 340, ad: 'Segundo filtro', metin: 'La dirección de transmisión del segundo filtro es perpendicular a la del primero. [[K6 s. 83–84]]' },
      { x: 512, y: 340, ad: 'Región común', metin: 'En esta región, la luz se encuentra sucesivamente con los dos filtros y no puede atravesarlos si están cruzados. [[K6 s. 83–84]]' },
    ] }],
  });

  VIZ.fk05a_eksen = el => SEKIL.sahne(el, {
    ...olcu(232), baslik: 'Polarizadores sucesivos y campo eléctrico de salida', hareket: true, sure: 4,
    secenek: secim('Segundo filtro', ['Cruzados', 'Paralelos']),
    ciz(S, t, p) {
      const ilk = S.w * .32, ikinci = S.w * .66, y = 117, paralel = p.tur === 'Paralelos';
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
      return svg + S.t(merkez, 169, 'Entrada', orta) + S.t(ilk, 37, 'Primer filtro', orta) + S.t(ikinci, 37, 'Segundo filtro', orta) +
        S.t(S.w-10, 217, paralel ? 'Salida: campo vertical' : 'Sin luz a la salida', { a: 'end', c: 'b' });
    },
    metin: p => (p.tur === 'Paralelos' ? 'La componente vertical atraviesa los dos filtros.' :
      'El primer filtro deja pasar la componente vertical. [[K6 s. 83–84]] Cuando el eje del segundo filtro es perpendicular a ella, la luz no pasa.') + ' [[K6 s. 83–84]]',
  });

  VIZ.fk05a_girisim = el => SEKIL.grafik(el, {
    ...olcu(278), baslik: 'Suma de dos ondas de igual amplitud',
    x: { min: 0, max: 2, ad: 'Ciclo', adimlar: [0, .5, 1, 1.5, 2] },
    y: { min: -2.4, max: 2.4, ad: 'Desv. / amplitud', adimlar: [-2,-1,0,1,2] },
    param: [{ id: 'faz', ad: 'Desfase', min: 0, max: 180, deger: 0, adim: 1, birim: '°' }],
    egriler: [
      { f: (x, p) => Math.sin(tau*x) + Math.sin(tau*x + p.faz*Math.PI/180), renk: 'accent', w: 4 },
      { f: x => Math.sin(tau*x), renk: 'basic', w: 3 },
      { f: (x, p) => Math.sin(tau*x + p.faz*Math.PI/180), renk: 'clin', kesik: true, w: 2 },
    ],
    okuma: p => (p.faz === 0 ? 'En fase, la amplitud total se duplica.' :
      p.faz === 180 ? 'En oposición de fase, las amplitudes iguales se anulan.' :
      'Si suma los desplazamientos de las dos ondas en cada posición, obtiene la onda resultante.') + ' [[K6 s. 84–85]]',
  });

  VIZ.fk05a_kulaklik = el => SEKIL.cizim(el, {
    baslik: 'Recorrido de la señal de los auriculares con cancelación de ruido', giris: 'Siga la señal desde el ambiente hasta el oyente. [[K6 s. 85]]',
    gorunumler: [{ ad: 'Sección de un auricular', resim: '../img/fizik/05a-kulaklik.webp', en: 1024, boy: 683, noktalar: [
      { x: 228, y: 352, ad: 'Mic. externo', metin: 'Un pequeño micrófono situado fuera de cada auricular capta el sonido ambiental y lo transmite al circuito electrónico. [[K6 s. 85]]' },
      { x: 394, y: 355, ad: 'Circuito electrónico', metin: 'El circuito invierte la señal y crea una diferencia de fase de 180° con el sonido ambiental. [[K6 s. 85]]' },
      { x: 659, y: 363, ad: 'Salida de sonido al oyente', metin: 'Cuando la señal en oposición de fase se amplifica hasta alcanzar la amplitud adecuada y se reproduce de inmediato para el oyente, el sonido ambiental se anula casi por completo. [[K6 s. 85]]' },
    ] }],
  });
})();
