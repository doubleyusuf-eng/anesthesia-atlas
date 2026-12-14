(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const secim = (ad, liste) => ({ id: 'kip', ad, liste: liste.map(([d, ad]) => ({ d, ad })) });
  const sahne = { vb: [560, 260], vbDar: [360, 260], hareket: true };

  function parca(S, d, dolgu, kenar, w = 1.6) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linejoin="round"/>`;
  }

  // Sınırlı dalga paketi. Eş fazlı çift için iki yol aynı örnekleri kullanır.
  function foton(S, x, y, aci = 0) {
    const noktalar = Array.from({ length: 77 }, (_, i) => {
      const u = i / 76;
      return [(u - 0.5) * 72, 12 * Math.sin(Math.PI * u) ** 2 * Math.sin(8 * Math.PI * u)];
    });
    return `<g transform="translate(${x} ${y}) rotate(${aci})">`
      + S.cizgi(noktalar, { renk: 'accent', w: 2.6 })
      + S.ok([ [35, 0], [43, 0] ], { renk: 'accent' }) + '</g>';
  }

  const enerjiYuzdesi = lambda => 100 * 380 / lambda;
  VIZ.fk24_enerji = (el) => SEKIL.grafik(el, {
    vb: [580, 290], vbDar: [360, 275], baslik: 'Longitud de onda y energía relativa del fotón',
    x: { min: 380, max: 1000, ad: 'Long. de onda (nm)', adimlar: [380, 760, 1000] },
    y: { min: 0, max: 110, ad: 'Energía relativa (%)', adimlar: [0, 50, 100] },
    param: [{ id: 'lambda', ad: 'Long. de onda', min: 380, max: 1000, adim: 1, deger: 760, birim: 'nm' }],
    egriler: [{ f: enerjiYuzdesi, renk: 'clin' }],
    ek(S, p, X, Y) {
      const x = X(p.lambda), y = Y(enerjiYuzdesi(p.lambda));
      return S.cizgi([ [X(380), y], [x, y], [x, Y(0)] ], { renk: 'basic', kesik: true, w: 1.5 })
        + S.t(x + (p.lambda > 760 ? -10 : 10), y - 10, Math.round(enerjiYuzdesi(p.lambda)) + '\x25', {
          a: p.lambda > 760 ? 'end' : 'start', c: 'b', renk: 'clin'
        });
    },
    noktalar: p => [{ x: p.lambda, y: enerjiYuzdesi(p.lambda), renk: 'clin' }],
    okuma: p => 'Si la energía del fotón a 380 nm se toma como 100%, a ' + p.lambda
      + ' nm la energía relativa de transición es del ' + Math.round(enerjiYuzdesi(p.lambda)) + '%. [[K6 s. 395–396]]'
  });

  VIZ.fk24_emisyon = (el) => SEKIL.sahne(el, {
    ...sahne, sure: 6, baslik: 'Transición del electrón y emisión de fotones',
    secenek: secim('Tipo de emisión', [ ['uyarilmis', 'Estimulada'], ['tek', 'Espontánea'] ]),
    ciz(S, t, p) {
      const cift = p.kip === 'uyarilmis', x = S.w / 2;
      const sonra = t >= 2.5;
      const ilerleme = S.clamp((t - 2.5) / 3, 0, 1);
      const ust = 79, alt = 175, yon = cift ? 0 : -12;
      const yol = (x - 53) * ilerleme;
      const paketX = x + yol, paketY = ust + yol * Math.tan(yon * Math.PI / 180);
      let s = S.t(18, 29, sonra ? 'Tras el salto' : 'Antes del salto', { c: 'b' });
      for (const [y, ad, renk] of [ [ust, 'E₂', 'clin'], [alt, 'E₁', 'basic'] ]) {
        s += S.cizgi([ [x - 56, y], [x + 56, y] ], { renk, w: 3 })
          + S.t(x - 62, y + 5, ad, { a: 'end', renk, c: 'b' });
      }
      s += S.ok([ [x, ust + 13], [x, alt - 12] ], { renk: 'muted', soluk: !sonra })
        + S.daire(x, sonra ? alt : ust, 8, { renk: 'ink', dolgu: 'clin' })
        + S.t(x, 226, sonra ? 'Electrón en nivel fundamental' : 'Electrón en nivel excitado', orta);
      if (cift && !sonra) s += foton(S, S.lerp(48, x, t / 2.5), ust - 12);
      if (sonra && cift) s += foton(S, paketX, ust - 13) + foton(S, paketX, ust + 13);
      if (sonra && !cift) s += foton(S, paketX, paketY, yon);
      return s;
    },
    metin: p => p.kip === 'uyarilmis'
      ? 'El fotón incidente sigue su camino. El segundo fotón liberado en la transición estimulada lo acompaña con la misma longitud de onda, fase y dirección. [[K6 s. 397]]'
      : 'El electrón emite un solo fotón al regresar espontáneamente al nivel inferior. El dibujo muestra una de las direcciones de salida aleatorias. [[K6 s. 396]]'
  });

  VIZ.fk24_tup = (el) => SEKIL.cizim(el, {
    baslik: 'Tubo láser de gas', giris: 'Seleccione primero la conexión eléctrica y después el espejo por el que sale la luz.',
    gorunumler: [{ ad: 'Corte lateral', resim: '../img/fizik/24-gaz-lazeri.webp', en: 1024, boy: 342,
      noktalar: [
        { x: 71, y: 184, ad: 'Espejo post.', metin: 'El espejo del extremo del tubo refleja los fotones y hace que vayan y vengan por el medio activo. [[K6 s. 395]]' },
        { x: 117, y: 83, ad: 'Conexión eléctrica', metin: 'La corriente aplicada a los dos extremos del tubo excita el medio gaseoso. [[K6 s. 394–395]]' },
        { x: 409, y: 156, ad: 'Medio gaseoso activo', metin: 'Los fotones del medio excitado desencadenan nuevas emisiones y amplifican la luz. [[K6 s. 395–397]]' },
        { x: 820, y: 207, ad: 'Espejo semirreflectante', metin: 'Una parte de los fotones vuelve al tubo y otra parte atraviesa este espejo. [[K6 s. 395]]' },
        { x: 930, y: 188, ad: 'Haz de salida', metin: 'El haz estrecho y coherente que sale del tubo puede enfocarse donde se vaya a utilizar. [[K6 s. 395–398]]' }
      ] }]
  });

  // Elciğin yerel optik ekseni sağa bakar; uç (0,0) noktasındadır.
  function elcik(S, x, y, aci, olcek = 1) {
    return `<g transform="translate(${x} ${y}) rotate(${aci}) scale(${olcek})">`
      + parca(S, 'M-85 -8 Q-92 -8 -92 0 Q-92 8 -85 8 L-37 10 L-21 7 L-6 4 L0 3 V-3 L-6 -4 L-21 -7 L-37 -10 Z', 'basic-soft', 'basic')
      + parca(S, 'M-37 -10 L-31 -9 V9 L-37 10 Z M-25 -8 L-21 -7 V7 L-25 8 Z', 'basic', 'basic')
      + parca(S, 'M-80 -4 L-44 -4', 'none', 'paper', 2) + '</g>';
  }

  VIZ.fk24_atim = (el) => SEKIL.sahne(el, {
    ...sahne, sure: 8, baslik: 'Salida del láser y tejido en el foco',
    secenek: secim('Forma de salida', [ ['atim', 'Pulsada'], ['surekli', 'Continua'] ]),
    ciz(S, t, p) {
      const atim = p.kip === 'atim', faz = t === 8 ? 1 : (t / 2) % 1;
      const acik = !atim || faz < 0.35;
      const isi = acik ? 1 : 1 - (faz - 0.35) / 0.65;
      const x = S.w / 2, ust = 105;
      const yuzey = `M16 ${ust} Q${x - 60} 103 ${x - 21} 105 C${x - 10} 106 ${x - 12} 129 ${x} 129 S${x + 10} 107 ${x + 21} 105 Q${x + 60} 103 ${S.w - 16} 105`;
      const ucX = x - (127 - 50) / Math.tan(55 * Math.PI / 180);
      let s = elcik(S, ucX, 50, 55, 0.61)
        + parca(S, yuzey + ` V164 H16 Z`, 'clin-soft', 'clin')
        + parca(S, `M17 149 Q${x / 2} 139 ${x} 151 T${S.w - 17} 149 V163 H17Z`, 'accent-soft', 'none');
      for (let i = 0; i < 2; i++) {
        const gen = (atim ? 24 : 38) + 15 * isi - 8 * i;
        s += `<g opacity="${0.12 + 0.48 * isi}">`
          + parca(S, `M${x - gen} 106 Q${x} ${168 - i * 13} ${x + gen} 106 L${x + 20} 106 C${x + 10} 107 ${x + 12} 129 ${x} 129 S${x - 10} 107 ${x - 20} 106Z`, i ? 'crit' : 'warn', 'none') + '</g>';
      }
      if (acik) s += S.cizgi([ [ucX, 50], [x, 127] ], { renk: 'crit', w: 3 });
      const buhar = atim ? faz : (t % 2) / 2;
      for (const yon of [-1, 1]) {
        s += `<g opacity="${1 - buhar}" transform="translate(${x + yon * (6 + 18 * buhar)} ${100 - buhar * 32})">`
          + parca(S, 'M0 0 Q-5 -5 0 -10 T0 -19', 'none', 'muted', 2) + '</g>';
      }
      s += S.t(S.w - 17, 33, acik ? 'Haz activo' : 'Enfriamiento', { a: 'end', c: 'b' });
      const sol = 75, sag = S.w - 22, yuksek = 194, dusuk = 221;
      const iz = [ [sol, yuksek] ];
      for (let i = 0; atim && i < 4; i++) {
        const bas = sol + i * (sag - sol) / 4, adim = (sag - sol) / 4;
        iz.push([bas + adim * 0.35, yuksek], [bas + adim * 0.35, dusuk], [bas + adim, dusuk]);
        if (i < 3) iz.push([bas + adim, yuksek]);
      }
      if (!atim) iz.push([sag, yuksek]);
      const imlec = S.lerp(sol, sag, t / 8);
      return s + S.t(sol - 9, yuksek + 5, 'Enc.', { a: 'end' })
        + S.t(sol - 9, dusuk + 5, 'Apag.', { a: 'end' })
        + S.cizgi(iz, { renk: 'basic', w: 2.5 })
        + S.cizgi([ [imlec, 182], [imlec, 231] ], { renk: 'muted', kesik: true, w: 1 })
        + S.daire(imlec, acik ? yuksek : dusuk, 4, { dolgu: 'accent', renk: 'accent' })
        + S.t(sag, 249, 'Tiempo →', { a: 'end' });
    },
    metin: p => p.kip === 'atim'
      ? 'Con el haz encendido, el tejido del foco se vaporiza. Entre los pulsos, el vapor se lleva el calor y el tejido circundante se enfría. [[K6 s. 399]]'
      : 'El haz continuo genera calor ininterrumpido en el foco. A igual potencia, el daño térmico en el tejido circundante es mayor que con el láser pulsado. [[K6 s. 399]]'
  });

  function goz(S, x, y, aci) {
    return `<g transform="translate(${x} ${y}) rotate(${aci})">`
      + parca(S, 'M0 0 Q0 -14 12 -21 C31 -50 82 -37 85 -2 C88 35 37 50 12 21 Q0 14 0 0Z', 'paper', 'basic', 2.6)
      + parca(S, 'M12 -21 Q1 0 12 21 Q-7 0 12 -21Z', 'basic-soft', 'basic')
      + parca(S, 'M52 -32 C91 -23 91 22 53 33 C83 19 83 -18 52 -32Z', 'clin', 'clin')
      + parca(S, 'M21 -17 Q33 0 21 17 Q9 0 21 -17Z', 'basic-soft', 'basic')
      + parca(S, 'M13 -20 L16 -7 M13 20 L16 7', 'none', 'basic', 3) + '</g>';
  }

  VIZ.fk24_risk = (el) => SEKIL.sahne(el, {
    ...sahne, vbDar: [360, 235], sure: 4, baslik: 'Vías por las que el haz láser puede llegar al ojo',
    secenek: secim('Exposición', [ ['yansima', 'Por reflexión'], ['ana', 'Directa'] ]),
    ciz(S, t, p) {
      const yansima = p.kip === 'yansima', x = S.w / 2, mesafe = x - 99;
      const aci = yansima ? 24 : 0, y = 104, temasY = y + mesafe * Math.tan(aci * Math.PI / 180);
      const bas = [99, y], son = [S.w - 99, y];
      const yol = yansima ? [bas, [x, temasY], son] : [bas, son];
      let s = elcik(S, bas[0], y, aci) + goz(S, son[0], y, -aci);
      if (yansima) {
        s += `<g transform="translate(${x} ${temasY})">`
          + parca(S, 'M-69 0 H18 Q31 0 46 10 L69 18 L65 25 L40 17 L21 8 C-12 9 -48 19 -69 0Z', 'basic-soft', 'muted')
          + parca(S, 'M-65 1 H18', 'none', 'basic', 2.5) + '</g>'
          + S.t(x, temasY + 48, 'Cara brillante del útil', orta);
      }
      return s + S.cizgi(yol, { renk: 'crit', w: 2.5 })
        + S.akis(yol, t, { renk: 'crit', n: 3, r: 3, hiz: 0.36 })
        + S.t(16, 30, 'Pieza de mano', { c: 'b' })
        + S.t(S.w - 16, 30, 'Corte del ojo', { a: 'end', c: 'b' });
    },
    metin: p => p.kip === 'yansima'
      ? 'Un instrumento quirúrgico brillante puede reflejar el haz hacia donde está el ojo. Por ello, la superficie de los instrumentos usados con láser suele ser mate. [[K6 s. 400]]'
      : 'En la exposición directa, el haz llega al ojo sin ninguna superficie reflectante intermedia. La córnea, el cristalino y la retina están especialmente en riesgo. [[K6 s. 399–400]]'
  });
})();
