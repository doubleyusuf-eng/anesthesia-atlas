(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const kucuk = { a: 'middle', c: 'k' };
  const fmt = (v) => v.toLocaleString('es-ES', { maximumFractionDigits: 3 });
  const sec = (id, ad, list) => ({ id, ad, liste: list.map(([d, l]) => ({ d, ad: l })) });

  const wire = (S, pts) => S.cizgi(pts, { renk: 'muted', w: 2.6 });
  const node = (S, x, y) => S.daire(x, y, 4, { dolgu: 'ink', renk: 'ink' });
  const label = (S, x, y, str, renk = 'ink') => S.t(x, y, str, { ...kucuk, c: 'b k', renk });
  function resistor(S, x, y, angle = 0, color = 'basic') {
    return `<g transform="translate(${x} ${y}) rotate(${angle})">
      <path d="M-30 0H30" stroke="var(--muted)" stroke-width="3"/>
      <path d="M-22 -6 Q-21 -10 -16 -9 L-11 -7 H11 L16 -9 Q22 -10 22 -5 V5 Q22 10 16 9 L11 7 H-11 L-16 9 Q-22 10 -22 5Z"
        fill="${S.renk(color + '-soft')}" stroke="${S.renk(color)}" stroke-width="2"/>
      <path d="M-16 -7V7 M16 -7V7" stroke="${S.renk(color)}" stroke-width="3"/>
      <path d="M-10 -3H10" stroke="var(--paper)" stroke-width="2"/></g>`;
  }
  function cell(S, x, y) {
    return `<g transform="translate(${x} ${y})">
      <path d="M0 -30V-5 M0 5V30" stroke="var(--muted)" stroke-width="3"/>
      <path d="M-16 -5H16 M-8 5H8" stroke="var(--accent)" stroke-width="3"/></g>`
      + label(S, x - 17, y - 15, '+', 'accent') + label(S, x - 17, y + 23, '−');
  }
  function dial(S, x, y, fraction, reading, color = 'accent', readOffset = 0) {
    const angle = Math.max(-1, Math.min(1, fraction)) * Math.PI / 3;
    let svg = S.daire(x, y, 35, { renk: color, dolgu: 'paper', w: 2.4 });
    for (let k = -3; k <= 3; k++) {
      const a = k * Math.PI / 9;
      const tick = (r) => [x + Math.sin(a) * r, y + 5 - Math.cos(a) * r];
      svg += S.cizgi([tick(24), tick(29)], { renk: k === 0 ? color : 'muted', w: 1.5 });
    }
    return svg + S.cizgi([ [x, y + 5], [x + 24 * Math.sin(angle), y + 5 - 24 * Math.cos(angle)] ], { renk: color, w: 2.8 })
      + S.daire(x, y + 5, 2.6, { dolgu: color, renk: color }) + label(S, x, y + 23, 'V')
      + label(S, x + readOffset, y + 55, reading, color);
  }
  function stream(S, path, t, milliamps, color = 'accent') {
    // Her noktaya aynı şematik yük karşılık gelir. Geçiş sıklığı kol akımıyla orantılıdır.
    const length = path.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - path[i][0], p[1] - path[i][1]), 0);
    const n = Math.max(1, Math.round(length / 49));
    return S.akis(path, t, { renk: color, n, hiz: milliamps / (15 * n), r: 3.8 });
  }

  // İki gerilim aynı sıfırdan ve aynı ölçekle okunur.
  function voltages(S, y, rows, maximum, reference) {
    const left = S.dar ? 72 : 132, right = S.w - left;
    const voltageX = value => left + (right - left) * value / maximum;
    let svg = '';
    rows.forEach(([name, value, color], i) => {
      const cy = y + i * 27, x = voltageX(value);
      svg += S.cizgi([ [left, cy], [right, cy] ], { renk: 'muted', w: 1 })
        + S.cizgi([ [left, cy], [x, cy] ], { renk: color, w: 6 })
        + S.daire(x, cy, 4, { renk: color, dolgu: 'paper', w: 2 })
        + S.t(left - 10, cy + 5, name, { a: 'end', c: 'b k' })
        + S.t(right + 9, cy + 5, fmt(value) + ' V', { c: 'b k', renk: color });
    });
    if (reference !== undefined) {
      const x = voltageX(reference);
      svg += S.cizgi([ [x, y - 10], [x, y + 37] ], { renk: 'muted', kesik: true });
    }
    return svg;
  }

  // 1) Geleneksel akım (I), elektron akışı ve alternatif akım (AC)
  VIZ.fk18_akim = (el) => SEKIL.sahne(el, {
    baslik: 'Sentido convencional de la corriente, flujo de electrones y corriente alterna',
    vb: [640, 260], vbDar: [360, 280], hareket: true,
    secenek: sec('kip', 'Corriente', [
      ['geleneksel', 'CC convencional (I)'],
      ['elektron', 'Flujo de electrones (CC)'],
      ['ac', 'Corriente alterna (CA)'],
    ]),
    ciz(S, t, { kip }) {
      const x1 = S.dar ? 70 : 96, x2 = S.w - (S.dar ? 70 : 96), ym = 128;
      const yuk = S.dar ? 66 : 74;
      const pilX = x1 - 36, dirX = x2 + 36;
      const bat = kip === 'ac'
        ? S.daire(pilX, ym, 25, { renk: 'basic', dolgu: 'basic-soft' }) + label(S, pilX, ym + 5, '∿', 'basic')
        : cell(S, pilX, ym);
      const load = resistor(S, dirX, ym, 90);
      const ust = [ [pilX, ym - (kip === 'ac' ? 25 : 30)], [pilX, yuk], [dirX, yuk], [dirX, ym - 30]];
      const alt = [ [dirX, ym + 30], [dirX, ym + 68], [pilX, ym + 68], [pilX, ym + (kip === 'ac' ? 25 : 30)]];
      let s = wire(S, ust) + wire(S, alt) + bat + load;

      const cx = S.w / 2;
      if (kip === 'geleneksel') {
        s += S.akis(ust, t, { renk: 'accent', n: 5, hiz: 0.32 })
          + S.akis(alt, t, { renk: 'accent', n: 5, hiz: 0.32 })
          + S.ok([ [cx - 42, yuk - 16], [cx + 42, yuk - 16]], { renk: 'accent', w: 2.5 })
          + S.t(cx, yuk - 24, 'Corriente convencional (I): + → −', { ...kucuk, renk: 'accent' })
          + S.t(cx, ym + 104, '1 A = 1 C de carga / 1 s', kucuk);
      } else if (kip === 'elektron') {
        s += S.akis(ust, t, { renk: 'clin', n: 5, hiz: 0.32, ters: true })
          + S.akis(alt, t, { renk: 'clin', n: 5, hiz: 0.32, ters: true })
          + S.ok([ [cx + 42, yuk - 16], [cx - 42, yuk - 16]], { renk: 'clin', w: 2.5 })
          + S.t(cx, yuk - 24, 'Flujo de electrones (e⁻): − → +', { ...kucuk, renk: 'clin' })
          + S.t(cx, ym + 104, 'Carga del e⁻ = −1,602 × 10⁻¹⁹ C', kucuk);
      } else {
        const faz = Math.sin(t * 2.4);
        const ters = Math.cos(t * 2.4) < 0;
        const okX1 = cx - 42, okX2 = cx + 42;
        s += S.akis(ust, 1 + faz, { renk: 'basic', n: 5, hiz: 0.15 })
          + S.akis(alt, 1 + faz, { renk: 'basic', n: 5, hiz: 0.15 })
          + S.ok(ters ? [ [okX2, yuk - 16], [okX1, yuk - 16]] : [ [okX1, yuk - 16], [okX2, yuk - 16]], { renk: 'basic', w: 2.5 })
          + S.t(S.w / 2, yuk - 24, 'El sentido se invierte con regularidad (CA)', { ...kucuk, renk: 'basic' })
          + S.t(S.w / 2, ym + 104, 'Ejemplo: red eléctrica', kucuk);
      }
      return s;
    },
    metin: ({ kip }) => ({
      geleneksel: 'En los esquemas de circuitos, la flecha I se dibuja por convención del polo positivo al negativo. [[K6 s. 303]]',
      elektron: 'En los metales, los electrones de carga negativa fluyen en el circuito externo del polo negativo de la pila al positivo. [[K6 s. 303]]',
      ac: 'En la corriente alterna, el flujo de carga invierte su sentido a intervalos regulares. [[K6 s. 303–304]]',
    })[kip],
  });

  // 2) Ohm yasası: V, I, R ilişkisi (çözümlü örnek 6 V / 240 Ω = 25 mA varsayılan)
  VIZ.fk18_ohm = (el) => SEKIL.grafik(el, {
    baslik: 'Ley de Ohm: corriente al variar la diferencia de potencial y la resistencia',
    vb: [640, 310], vbDar: [380, 310],
    x: { min: 0, max: 24, ad: 'Dif. de potencial V (V)', adimlar: [0, 6, 12, 18, 24] },
    y: { min: 0, max: 200, ad: 'Corriente I (mA)', adimlar: [0, 50, 100, 150, 200] },
    param: [
      { id: 'v', ad: 'Tensión V', min: 1, max: 24, adim: 1, deger: 6, birim: 'V' },
      { id: 'r', ad: 'Resistencia R', min: 120, max: 480, adim: 120, deger: 240, birim: 'Ω' },
    ],
    egriler: [{ f: (x, p) => (x / p.r) * 1000, renk: 'accent' }],
    noktalar: ({ v, r }) => [{ x: v, y: (v / r) * 1000 }],
    dikey: ({ v }) => [{ x: v }],
    yatay: ({ v, r }) => [{ y: (v / r) * 1000 }],
    okuma: ({ v, r }) => {
      const iMa = (v / r) * 1000;
      return `Para <i>V</i> = ${v} V y <i>R</i> = ${r} Ω, <i>I</i> = <b>${iMa.toLocaleString('es-ES', { maximumFractionDigits: 1 })} mA</b> (${(v / r).toLocaleString('es-ES', { maximumFractionDigits: 4 })} A). [[K6 s. 305]] Cálculo de ejemplo: 25 mA para 6 V y 240 Ω. [[K6 s. 305–306]]`;
    },
  });

  // 3) Enerji bantları ve yarı iletken sıcaklıkla iletimi
  VIZ.fk18_bant = (el) => SEKIL.sahne(el, {
    baslik: 'Bandas de energía en un conductor, un aislante y un semiconductor',
    hareket: true, vb: [640, 270], vbDar: [360, 280],
    secenek: sec('kip', 'Material', [
      ['iletken', 'Conductor (metal)'],
      ['yalitkan', 'Aislante'],
      ['saf', 'Semiconductor puro'],
      ['katkili', 'Semiconductor dopado'],
    ]),
    ciz(S, t, { kip }) {
      const cx = S.w / 2;
      if (kip === 'iletken' || kip === 'yalitkan') {
        const free = kip === 'iletken';
        let svg = '';
        for (let row = 0; row < 3; row++) {
          const y = 64 + row * 59;
          for (let col = -2; col <= 2; col++) {
            const x = cx + col * 54;
            svg += S.daire(x, y, 13, { dolgu: 'basic-soft', renk: 'basic' })
              + label(S, x, y + 5, '+', 'basic');
            if (!free) svg += S.daire(x + 11, y - 8, 4, { renk: 'clin', dolgu: 'clin' });
          }
          if (free) svg += S.akis([ [cx - 135, y + 20], [cx + 135, y + 20] ], t + row, { renk: 'clin', n: 5, hiz: 0.18 });
        }
        return svg + label(S, cx, 245, free ? 'Movimiento libre por la red' : 'Electrones ligados al átomo');
      }
      const doped = kip === 'katkili';
      const left = cx - 101, right = cx + 85, low = 196, high = doped ? 134 : 62;
      let svg = S.ok([ [left - 26, 221], [left - 26, 38] ], { renk: 'muted' })
        + label(S, left - 15, 25, 'Energía');
      for (const [y, name, color] of [ [62, 'Banda de conducción', 'accent'], [low, 'Banda de valencia', 'basic']]) {
        for (const offset of [0, 5, 10]) svg += S.cizgi([ [left, y + offset], [right, y + offset] ], { renk: color, w: 2 });
        svg += label(S, cx + 28, y - 9, name, color);
      }
      if (doped) svg += S.cizgi([ [left, high], [right, high] ], { renk: 'clin', kesik: true })
        + label(S, cx + 32, high - 10, 'Nivel de conducción más bajo', 'clin');
      const path = [ [left + 20, low], [left + 20, high], [right, high] ];
      const p = S.boyunca(path, Math.min(1, (t % 4) / 3));
      return svg + S.ok([ [left + 20, low - 9], [left + 20, high + 8] ], { renk: 'muted' })
        + S.daire(p[0], p[1], 6, { dolgu: 'clin', renk: 'paper' })
        + label(S, cx, 245, 'El electrón gana energía');
    },
    metin: ({ kip }) => ({
      iletken: 'En el metal, los electrones libres transportan la carga. [[K6 s. 303]] La vibración atómica, que aumenta con el calentamiento, dificulta el movimiento de los electrones. [[K6 s. 308]]',
      yalitkan: 'En el aislante, los electrones fuertemente ligados no pueden moverse ni participar en la corriente. [[K6 s. 306]]',
      saf: 'En el silicio puro, el electrón necesita ganar energía para alcanzar la banda de conducción de alta energía. [[K6 s. 307–308]]',
      katkili: 'El dopaje proporciona niveles de conducción accesibles con menos energía. [[K6 s. 308]]',
    })[kip],
  });

  // 4) Kirchhoff yasaları
  VIZ.fk18_kirchhoff = (el) => SEKIL.sahne(el, {
    baslik: 'Reglas de Kirchhoff de la corriente (1.ª ley) y de la tensión (2.ª ley)',
    hareket: true, vb: [640, 260], vbDar: [360, 270],
    secenek: sec('yasa', 'Ley', [
      ['birinci', '1.ª ley (nudo · corriente)'],
      ['ikinci', '2.ª ley (malla · tensión)'],
    ]),
    ciz(S, t, { yasa }) {
      const cx = S.w / 2, cy = 128;
      if (yasa === 'birinci') {
        const dx = S.dar ? 115 : 182;
        let svg = '';
        for (const [side, dy, name, rate] of [
          [-1, -68, '+I₁', 10], [-1, 0, '+I₂', 10], [-1, 68, '+I₃', 10],
          [1, -46, '−I₄', 15], [1, 46, '−I₅', 15]
        ]) {
          const end = [cx + side * dx, cy + dy];
          const path = side < 0 ? [end, [cx, cy]] : [ [cx, cy], end ];
          const color = side < 0 ? 'accent' : 'clin';
          svg += wire(S, path) + stream(S, path, t, rate, color)
            + S.ok([S.boyunca(path, 0.48), S.boyunca(path, 0.62)], { renk: color, w: 2.5 })
            + label(S, end[0], end[1] - 10, name, color);
        }
        return svg + node(S, cx, cy) + label(S, cx, 245, 'I₁ + I₂ + I₃ − I₄ − I₅ = 0');
      }
      const l = S.dar ? 64 : 130, r = S.w - l, top = 52, base = 198;
      const path = [ [l, cy - 30], [l, top], [r, top], [r, base], [l, base], [l, cy + 30] ];
      return wire(S, path) + stream(S, path, t, 25)
        + cell(S, l, cy) + resistor(S, cx, top) + resistor(S, r, cy, 90) + resistor(S, cx, base)
        + label(S, cx, top - 18, '−V₁') + label(S, r + 31, cy + 4, '−V₂') + label(S, cx, base - 20, '−V₃')
        + label(S, l - 30, cy + 4, '+V') + label(S, l - 16, top, 'A') + label(S, l - 16, base + 6, 'D')
        + S.ok([ [cx - 26, 104], [cx + 26, 104] ], { renk: 'accent' })
        + label(S, cx, 245, '+V − V₁ − V₂ − V₃ = 0');
    },
    metin: ({ yasa }) => yasa === 'birinci'
      ? '1.ª ley de Kirchhoff: la suma de las corrientes que entran en un nudo es igual a la suma de las que salen (suma algebraica = 0). [[K6 s. 308–309]]'
      : '2.ª ley de Kirchhoff: en un circuito cerrado, la ganancia de tensión de la pila es igual a la suma de las caídas de tensión en las resistencias (∑V = 0). [[K6 s. 309–310]]',
  });

  // 5) Güç P = I²R ve enerji E = P·t
  VIZ.fk18_guc = (el) => SEKIL.grafik(el, {
    baslik: 'Potencia eléctrica y energía disipada (P = I²·R)',
    vb: [640, 300], vbDar: [380, 300],
    x: { min: 0, max: 50, ad: 'Corriente (mA)', adimlar: [0, 25, 50] },
    y: { min: 0, max: 600, ad: 'Potencia (mW)', adimlar: [0, 150, 300, 450, 600] },
    param: [
      { id: 'i', ad: 'Corriente', min: 0, max: 50, adim: 1, deger: 25, birim: 'mA' },
      { id: 'r', ad: 'Resistencia', min: 120, max: 240, adim: 120, deger: 240, birim: 'Ω' },
    ],
    egriler: [{ f: (x, p) => x ** 2 * p.r / 1000, renk: 'clin' }],
    noktalar: ({ i, r }) => [{ x: i, y: i ** 2 * r / 1000 }],
    okuma: ({ i, r }) => {
      const guc = (i / 1000) ** 2 * r;
      return `La tensión en la resistencia es de ${fmt(i * r / 1000)} V, la potencia disipada de ${guc.toLocaleString('es-ES', { maximumSignificantDigits: 4 })} W y la energía transferida en una hora de ${fmt(guc * 3600)} J. [[K6 s. 310–311]]`;
    },
  });

  // 6) Seri ve paralel dirençler
  VIZ.fk18_direnc = (el) => SEKIL.sahne(el, {
    baslik: 'Resistencias en serie y en paralelo',
    hareket: true, vb: [640, 352], vbDar: [360, 352],
    secenek: sec('kip', 'Circuito', [
      ['seri', 'En serie'],
      ['paralel', 'En paralelo'],
    ]),
    param: [
      { id: 'r1', ad: 'R₁', min: 120, max: 480, adim: 120, deger: 240, birim: 'Ω' },
      { id: 'r2', ad: 'R₂', min: 120, max: 480, adim: 120, deger: 240, birim: 'Ω' },
    ],
    ciz(S, t, { kip, r1, r2 }) {
      const l = S.dar ? 40 : 98, r = S.w - l, cx = S.w / 2, y = 130;
      const series = kip === 'seri', top = 59, lower = 167, base = 218;
      const left = [l + 40, top], right = [r - 34, top];
      const feed = [ [l, y - 30], [l, top], left ];
      const upper = [left, right];
      const back = [right, [r, top], [r, base], [l, base], [l, y + 30]];
      const branch = [left, [left[0], lower], [right[0], lower], right];
      const rt = series ? r1 + r2 : r1 * r2 / (r1 + r2);
      const total = 6000 / rt, i1 = series ? total : 6000 / r1;
      let svg = wire(S, feed) + wire(S, upper) + wire(S, back) + cell(S, l, y)
        + stream(S, feed, t, total) + stream(S, back, t, total) + stream(S, upper, t, i1)
        + label(S, l + 30, y + 6, '6 V');
      if (series) {
        const dx = S.dar ? 48 : 85;
        svg += resistor(S, cx - dx, top) + resistor(S, cx + dx, top, 0, 'clin')
          + label(S, cx - dx, top - 18, 'R₁ · ' + r1 + ' Ω') + label(S, cx + dx, top - 18, 'R₂ · ' + r2 + ' Ω')
          + label(S, cx, y + 5, 'I₁ = I₂ = ' + fmt(total) + ' mA');
      } else {
        svg += wire(S, branch) + stream(S, branch, t, 6000 / r2, 'clin')
          + resistor(S, cx, top) + resistor(S, cx, lower, 0, 'clin')
          + label(S, cx, top - 18, 'R₁ · ' + r1 + ' Ω') + label(S, cx, lower - 18, 'R₂ · ' + r2 + ' Ω')
          + label(S, cx, top + 30, fmt(i1) + ' mA', 'accent') + label(S, cx, lower + 30, fmt(6000 / r2) + ' mA', 'clin')
          + node(S, ...left) + node(S, ...right);
      }
      return svg + label(S, cx, 251, 'Rₜ = ' + fmt(rt) + ' Ω')
        + voltages(S, 285, [
          ['V₁', series ? total * r1 / 1000 : besleme, 'basic'],
          ['V₂', series ? total * r2 / 1000 : besleme, 'clin']
        ], besleme);
    },
    metin: ({ kip, r1, r2 }) => {
      if (kip === 'seri') return `En serie, la misma corriente pasa por cada resistencia y la resistencia total (${r1 + r2} Ω) es siempre mayor que la mayor de ellas. [[K6 s. 311]]`;
      return `En paralelo, la resistencia total (${((r1 * r2) / (r1 + r2)).toLocaleString('es-ES', { maximumFractionDigits: 1 })} Ω) es siempre menor incluso que la menor de ellas. [[K6 s. 311]]`;
    },
  });

  // K6'nın 6 V ve 240 Ω örneğinden türetilen bölücü.
  const besleme = 6, direnc = 240;
  const bol = (ust, alt) => besleme * alt / (ust + alt);
  function yukluCikis(kip, rl) {
    const alt = kip === 'acik' ? direnc : direnc * rl / (direnc + rl);
    return bol(direnc, alt);
  }

  VIZ.fk18_bolucu = (el) => SEKIL.sahne(el, {
    baslik: 'Efecto del instrumento de medida en la salida del divisor', hareket: true, vb: [640, 376], vbDar: [360, 376],
    secenek: sec('kip', 'Medidor', [ ['bagli', 'Con medidor'], ['acik', 'Salida abierta']]),
    param: [{ id: 'rl', ad: 'R del medidor', min: 240, max: 2400, adim: 240, deger: 240, birim: 'Ω' }],
    ciz(S, t, { kip, rl }) {
      const cx = S.w / 2, x = cx - 50, meter = cx + 93, battery = cx - 135;
      const b = 140, base = 272, out = yukluCikis(kip, rl), connected = kip === 'bagli';
      const upper = [ [battery, b - 30], [battery, 35], [x, 35], [x, b] ];
      const lower = [ [x, b], [x, base] ];
      const back = [ [x, base], [battery, base], [battery, b + 30] ];
      const total = (besleme - out) * 1000 / direnc;
      const contact = meter - 13;
      const arm = [ [x, b], [meter, b], [meter, base], [x, base] ];
      let svg = wire(S, upper) + wire(S, lower) + wire(S, back)
        + stream(S, upper, t, total) + stream(S, lower, t, out * 1000 / direnc) + stream(S, back, t, total)
        + cell(S, battery, b) + label(S, battery + 24, b - 57, '6 V')
        + resistor(S, x, 83, 90) + resistor(S, x, 207, 90)
        + label(S, x + 40, 87, 'R₁') + label(S, x + 40, 212, 'R₂')
        + wire(S, [ [x, b], [contact - 34, b] ]) + wire(S, [ [contact, b], [meter, b], [meter, base], [x, base] ])
        + wire(S, [ [contact - 34, b], [contact, connected ? b : b - 16] ])
        + node(S, contact - 34, b) + node(S, contact, b);
      if (connected) svg += stream(S, arm, t, out * 1000 / rl, 'clin');
      return svg + node(S, x, b) + node(S, x, base)
        + label(S, x - 16, b - 9, 'B') + label(S, x, base + 25, '0 V')
        + dial(S, meter, 201, connected ? out / 3 * 2 - 1 : -1, connected ? fmt(out) + ' V' : 'Descon.', 'clin', -31)
        + label(S, meter, b - 36, 'Rama de medida', 'clin')
        + voltages(S, 316, [
          ['Sin carga', besleme / 2, 'basic'], ['Salida B', out, 'clin']
        ], besleme / 2, besleme / 2);
    },
    metin: ({ kip, rl }) => kip === 'acik'
      ? 'Con el medidor desconectado (ejemplo: 6 V, R₁ = R₂ = 240 Ω), las dos resistencias iguales se reparten por igual la tensión de la fuente y la tensión del punto B es de 3 V. [[K6 s. 311–312]]'
      : `Al conectar la resistencia del medidor, de ${rl} Ω, en paralelo con R₂, la salida baja de 3 V a ${fmt(yukluCikis(kip, rl))} V. [[K6 s. 311–312]]`,
  });

  VIZ.fk18_wheatstone = (el) => SEKIL.sahne(el, {
    baslik: 'El método de cero en el puente de Wheatstone', hareket: true, vb: [640, 402], vbDar: [360, 402],
    param: [
      { id: 'rtr', ad: 'R del transductor', min: 120, max: 480, adim: 2, deger: 240, birim: 'Ω' },
      { id: 'rvar', ad: 'Potenciómetro', min: 60, max: 240, adim: 1, deger: 60, birim: 'Ω' },
    ],
    ciz(S, t, { rtr, rvar }) {
      const cx = S.w / 2, dx = S.dar ? 102 : 145;
      const top = [cx, 46], a = [cx - dx, 160], b = [cx + dx, 160], bottom = [cx, 274];
      const va = bol(120, rvar), vb = bol(240, rtr), diff = va - vb;
      const left = [top, a, bottom], right = [top, b, bottom];
      let svg = wire(S, left) + wire(S, right) + wire(S, [a, b])
        + stream(S, left, t, 6000 / (120 + rvar)) + stream(S, right, t, 6000 / (240 + rtr), 'clin')
        + wire(S, [ [cx, 30], top ]) + wire(S, [bottom, [cx, 288] ])
        + label(S, cx, 21, '+6 V') + label(S, cx, 310, '0 V');
      const tilt = Math.atan2(114, dx) * 180 / Math.PI;
      for (const [sign, mid, angle, name, color] of [
        [-1, 103, -tilt, 'R₁', 'basic'], [1, 103, tilt, 'R₂', 'basic'],
        [-1, 217, tilt, 'Rvar', 'accent'], [1, 217, -tilt, 'Rtrans', 'clin']
      ]) {
        const x = cx + sign * dx / 2;
        svg += resistor(S, x, mid, angle, color) + label(S, x + sign * 45, mid + 4, name, color);
        if (name === 'Rvar') svg += S.ok([ [x - 13, mid + 22], [x + 12, mid - 18] ], { renk: 'accent' });
      }
      return svg + node(S, ...a) + node(S, ...b) + node(S, ...top) + node(S, ...bottom)
        + label(S, a[0] - 18, a[1] + 5, 'A') + label(S, b[0] + 18, b[1] + 5, 'B')
        + dial(S, cx, 160, diff / 2, (diff > 0 ? '+' : '') + fmt(diff) + ' V', diff === 0 ? 'ok' : 'accent')
        + label(S, cx, 108, 'A − B')
        + voltages(S, 342, [
          ['A', va, 'accent'], ['B', vb, 'clin']
        ], besleme, vb);
    },
    metin: ({ rtr, rvar }) => {
      const va = bol(120, rvar), vb = bol(240, rtr);
      return `El punto A está a ${fmt(va)} V y el punto B a ${fmt(vb)} V. [[K6 s. 312–313]] ` +
        (rtr === 2 * rvar
          ? `No hay corriente entre A y B y la resistencia desconocida se lee como 2 × ${rvar} Ω = ${rtr} Ω. [[K6 s. 313–314]]`
          : 'Ajuste el potenciómetro hasta que las dos lecturas sean iguales. [[K6 s. 313]]');
    },
  });
})();
