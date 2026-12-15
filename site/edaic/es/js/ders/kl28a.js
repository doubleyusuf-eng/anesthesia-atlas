(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.d || 'none')};stroke:${S.renk(o.c || 'ink')};stroke-width:${o.w ?? 1.8};opacity:${o.op ?? 1}${o.k ? ';stroke-dasharray:5 4' : ''}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const G = (x, y, ic, s) => `<g transform="translate(${x} ${y})${s && s !== 1 ? ` scale(${s})` : ''}">${ic}</g>`;
  const nok = (S, x, y, r, renk, o = {}) => `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="${r}" style="fill:${S.renk(renk)};stroke:${S.renk(o.c || 'paper')};stroke-width:${o.w ?? 1.2};opacity:${o.op ?? 1}"/>`;
  // İki panelli yerleşim: geniş ekranda yan yana (640), dar ekranda alt alta (360).
  const iki = (S, H, a, b) => S.dar ? G(25, 0, a) + G(25, H + 14, b) : G(6, 0, a) + G(324, 0, b);
  const ikiVb = (H) => ({ vb: [640, H], vbDar: [360, 2 * H + 14] });
  const d = (pts) => 'M' + pts.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L');
  const dalga = (x0, x1, fy, adim = 3) => { const o = []; for (let x = x0; x <= x1; x += adim) o.push([x, fy(x)]); return o; };
  const blob = (cx, cy, rx, ry) => `M${cx - rx} ${cy}C${cx - rx} ${cy - ry * 1.1} ${cx - rx * 0.2} ${cy - ry} ${cx + rx * 0.2} ${cy - ry * 0.95}C${cx + rx * 0.9} ${cy - ry * 0.9} ${cx + rx} ${cy - ry * 0.4} ${cx + rx} ${cy + ry * 0.1}C${cx + rx} ${cy + ry * 0.8} ${cx + rx * 0.4} ${cy + ry} ${cx - rx * 0.1} ${cy + ry}C${cx - rx * 0.7} ${cy + ry} ${cx - rx} ${cy + ry * 0.6} ${cx - rx} ${cy}Z`;
  // Ayçiçeği dağılımı: bir bölmenin içindeki moleküller
  const icindeki = (S, cx, cy, rx, ry, n, renk, t = 0) => {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = i * 2.39996 + t * 0.6, r = Math.sqrt((i + 0.5) / Math.max(n, 1)) * 0.72;
      s += nok(S, cx + rx * r * Math.cos(a), cy + ry * r * Math.sin(a), 4, renk);
    }
    return s;
  };
  // İki duvarlı boru (damar, hortum): dış çizgi + iç dolgu
  const boru = (S, pts, dis, ic, w) => P(S, d(pts), { c: dis, w }) + P(S, d(pts), { c: ic, w: w - 5 });
  const siringa = (S, x, y, len, dolu, renk = 'accent-soft') => // şırınga: gövde, ilaç, piston, iğne
    P(S, `M${x} ${y - 10}H${x + len}V${y + 10}H${x}Z`, { d: 'paper', c: 'ink', w: 1.6 })
    + P(S, `M${x + len * (1 - dolu)} ${y - 8}H${x + len - 1}V${y + 8}H${x + len * (1 - dolu)}Z`, { d: renk, c: 'none' })
    + P(S, `M${x + len * (1 - dolu) - 3} ${y - 9}V${y + 9}M${x + len * (1 - dolu) - 3} ${y}H${x - 34}M${x - 34} ${y - 11}V${y + 11}`, { c: 'muted', w: 3 })
    + P(S, `M${x} ${y - 15}V${y + 15}`, { c: 'ink', w: 2.4 })
    + [0.2, 0.4, 0.6, 0.8].map((u) => P(S, `M${x + len * u} ${y - 10}V${y - 4}`, { c: 'muted', w: 1 })).join('')
    + P(S, `M${x + len} ${y - 5}H${x + len + 12}V${y + 5}H${x + len}Z`, { d: 'line', c: 'ink', w: 1.2 })
    + P(S, `M${x + len + 12} ${y}H${x + len + 38}`, { c: 'muted', w: 1.2 });

  /* ---------- 1) Derlenme yolu: fazlar boyunca bakım yoğunluğu ---------- */
  const ikon = {
    ah: (S, c) => P(S, 'M-30 -66H2V-56', { c, w: 2.4 }) + P(S, 'M-16 -45L-28 -24H34L22 -45Z', { d: 'warn-soft', c: 'none', op: 0.55 })
      + P(S, 'M-20 -45Q3 -62 26 -45Z', { d: 'warn-soft', c }) + P(S, 'M-32 -24H36V-17H-32Z', { d: 'basic-soft', c })
      + P(S, 'M-3 -17V-5H8V-17', { d: 'paper', c }) + P(S, 'M-18 -5H24V-1H-18Z', { d: 'line', c }),
    f1: (S, c) => P(S, 'M-26 -2V-40', { c, w: 2 }) + P(S, 'M-39 -60H-13V-40H-39Z', { d: 'paper', c })
      + P(S, 'M-37 -49h5l2 -6 2 10 2 -4h5l2 -3 2 6h3', { c: 'ok', w: 1.4 })
      + P(S, 'M-14 -26Q-14 -32 -8 -32H32Q37 -32 37 -27V-22H-14Z', { d: 'basic-soft', c })
      + P(S, 'M-12 -32Q-9 -41 4 -38Q9 -34 5 -32Z', { d: 'paper', c, w: 1.4 })
      + P(S, 'M-11 -22V-8M33 -22V-8M-15 -8H38', { c, w: 2 }) + nok(S, -10, -4, 4, 'paper', { c, w: 1.6 }) + nok(S, 32, -4, 4, 'paper', { c, w: 1.6 }),
    f2: (S, c) => P(S, 'M-20 -22L-31 -54Q-29 -59 -23 -57L-10 -26Z', { d: 'basic-soft', c })
      + P(S, 'M-21 -28H14Q19 -28 19 -24V-20H-21Z', { d: 'basic-soft', c }) + P(S, 'M16 -27L35 -17L32 -11L14 -20Z', { d: 'basic-soft', c })
      + P(S, 'M-15 -37H9', { c, w: 3 }) + P(S, 'M-2 -20V-4M-17 -3H14', { c, w: 3 }),
    ev: (S, c) => P(S, 'M-22 -2V-32L0 -52L22 -32V-2Z', { d: 'paper', c }) + P(S, 'M-26 -29L0 -55L26 -29', { c, w: 2.6 })
      + P(S, 'M-6 -2V-19H5V-2', { d: 'basic-soft', c, w: 1.4 }) + P(S, 'M9 -27h8v8h-8z', { d: 'basic-soft', c, w: 1.4 })
  };
  VIZ.kl28a_yol = (el) => SEKIL.sahne(el, {
    baslik: 'Intensidad de la atención a lo largo de las fases de recuperación', vb: [640, 300], vbDar: [360, 336], hareket: true, sure: 10,
    secenek: { id: 'yol', ad: 'Flujo', liste: [{ d: 'olagan', ad: 'Flujo habitual' }, { d: 'hizli', ad: 'Flujo acelerado' }] },
    ciz(S, t, p) {
      const X = S.dar ? [8, 84, 198, 300, 352] : [20, 140, 350, 540, 625];
      const hz = p.yol === 'hizli', ax = S.dar ? 290 : 266;
      const L = [148, 166, ax - 62, ax - 22];
      const pts = hz ? [[X[0], L[0]], [X[1], L[0]], [X[1], L[2]], [X[3], L[2]], [X[3], L[3]], [X[4], L[3]]]
        : [[X[0], L[0]], [X[1], L[0]], [X[1], L[1]], [X[2], L[1]], [X[2], L[2]], [X[3], L[2]], [X[3], L[3]], [X[4], L[3]]];
      const u = (t % 10) / 10, im = S.boyunca(pts, u);
      const seg = X.findIndex((x, i) => i < 4 && im[0] >= x && im[0] < X[i + 1]);
      const ad = S.dar ? ['Cirugía', 'Fase 1', 'Fase 2', 'Casa'] : ['Quirófano', 'Fase 1 · URPA', 'Fase 2', 'Casa'];
      let s = '';
      for (let i = 0; i < 4; i++) {
        const cx = (X[i] + X[i + 1]) / 2, atla = hz && i === 1, on = i === seg && !atla;
        s += P(S, `M${X[i]} 128H${X[i + 1]}V${ax}H${X[i]}Z`, { d: on ? 'accent-soft' : (i % 2 ? 'paper' : 'line'), c: 'none', op: on ? 0.55 : 0.25 });
        s += `<g style="opacity:${atla ? 0.28 : 1}">${G(cx, 100, ikon[['ah', 'f1', 'f2', 'ev'][i]](S, on ? 'accent' : 'ink'), S.dar && i === 3 ? 0.72 : (S.dar ? 0.82 : 1))}</g>`;
        s += S.t(cx, 121, ad[i], { a: 'middle', c: on ? 'b a' : 'b' });
      }
      if (hz) s += P(S, `M${X[1] + 8} 56L${X[2] - 8} 96M${X[1] + 8} 96L${X[2] - 8} 56`, { c: 'accent', w: 2.2 }) + S.t((X[1] + X[2]) / 2, L[0] + 2, 'se omite', { a: 'middle', c: 'b a' });
      s += P(S, d([...pts, [X[4], ax], [X[0], ax]]) + 'Z', { d: 'accent-soft', c: 'none', op: 0.6 });
      s += S.cizgi(pts, { renk: 'accent', w: 3 });
      s += S.cizgi([[X[0], ax], [X[4], ax]], { renk: 'muted', w: 1.4 });
      if (!hz) ['ECG', 'SpO₂', 'PANI'].forEach((m, i) => { s += S.rozet((X[1] + X[2]) / 2, L[1] + 26 + 25 * i, m, { dolgu: 'paper', renk: 'accent' }); });
      s += S.rozet((X[2] + X[3]) / 2, L[2] + 26, S.dar ? 'Baja' : 'Vigilancia menos intensa', { dolgu: 'paper', renk: 'basic' });
      s += S.t(X[0] + 4, ax - (S.dar ? 30 : 12), S.dar ? ['↑ Nivel', 'de cuidados'] : '↑ Nivel de cuidados', { c: 'k m' });
      const sinir = hz ? [[X[1], 'Directo a fase 2'], [X[3], 'Alta a casa']] : [[X[2], 'Criterios de alta'], [X[3], 'Alta a casa']];
      sinir.forEach(([x, m]) => { s += P(S, `M${x} ${ax - 5}V${ax + 5}`, { c: 'muted', w: 1.6 }) + S.t(x, ax + 21, m, { a: 'middle', c: 'k m' }); });
      return s + nok(S, im[0], im[1], 8, 'accent', { w: 2.5 }) + nok(S, im[0], im[1], 3, 'paper', { c: 'paper' });
    },
    metin: (p) => p.yol === 'hizli'
      ? '<b>Flujo acelerado.</b> En el paciente ambulatorio seleccionado, la primera fase puede omitirse con seguridad; el paciente pasa directamente a la segunda fase, de menor intensidad, y permanece allí hasta que está listo para irse a casa. [[K7 s. 2422]]'
      : '<b>Flujo habitual.</b> La fase 1 comienza con la salida de la anestesia y termina cuando se cumplen los criterios estándar de alta de la URPA; en esta fase se vigilan en todo paciente la SpO₂, el ECG y la presión arterial mediante medición automática no invasiva. [[K7 s. 2422]] [[K7 s. 2424]] La fase 2 requiere cuidados menos intensivos y termina cuando el paciente está en condiciones de irse a casa. [[K7 s. 2422]]'
  });

  /* ---------- 2) Uyanma hızı: beyin düzeyinin düşüş eğrisi ---------- */
  const uyanma = (p, ref) => {
    const v = ref ? 1 : p.v / 100, c = ref ? 1 : p.c, s = ref ? 1 : p.s;
    if (p.ajan === 'iv') { const b = Math.min(0.6, 0.05 + 0.06 * (s - 1)); return (t) => (1 - b) * Math.exp(-t / 3) + b * Math.exp(-t / 60); }
    const b = Math.min(0.6, 0.05 * s * (0.6 + 0.4 * c)), t1 = 4 * c / v, t2 = 40 * c / v;
    return (t) => (1 - b) * Math.exp(-t / t1) + b * Math.exp(-t / t2);
  };
  const ESIK = 0.3, gecis = (F) => { for (let x = 0; x <= 60; x += 0.25) if (F(x) <= ESIK) return x; return null; };
  VIZ.kl28a_hiz = (el) => SEKIL.sahne(el, {
    baslik: 'Concentración cerebral del anestésico y despertar tras suspenderlo', ...ikiVb(272), hareket: true, sure: 8,
    secenek: { id: 'ajan', ad: 'Agente', liste: [{ d: 'inh', ad: 'Agente inhalatorio' }, { d: 'iv', ad: 'Agente intravenoso' }] },
    param: [{ id: 'v', ad: 'Ventilación alveolar (inhalatorio)', min: 50, max: 150, adim: 10, deger: 100, birim: '%' },
      { id: 'c', ad: 'Solubilidad en sangre (1 baja–3 alta)', min: 1, max: 3, adim: 1, deger: 1 },
      { id: 's', ad: 'Duración de la anestesia / dosis total', min: 1, max: 8, adim: 1, deger: 2, birim: 'unidades' }],
    ciz(S, t, p) {
      const F = uyanma(p), R = uyanma(p, true), tc = gecis(F), tr = gecis(R), tt = (t % 8) / 8 * 60;
      const x0 = 46, x1 = 300, y0 = 26, y1 = 212, X = (x) => x0 + x / 60 * (x1 - x0), Y = (v) => y1 - v * (y1 - y0), ty = Y(ESIK);
      let a = P(S, `M${x0} ${ty}H${x1}V${y1}H${x0}Z`, { d: 'ok-soft', c: 'none', op: 0.55 })
        + S.cizgi([[x0, y0 - 6], [x0, y1], [x1, y1]], { renk: 'muted', w: 1.4 })
        + S.t(x0 - 6, y0 + 5, '100', { a: 'end', c: 'k m' }) + S.t(x0 - 6, y1 + 4, '0', { a: 'end', c: 'k m' })
        + S.t(16, (y0 + y1) / 2, 'Nivel cerebral (%)', { a: 'middle', c: 'k m', r: -90 })
        + S.t((x0 + x1) / 2, y1 + 24, 'Tiempo desde la suspensión →', { a: 'middle', c: 'k m' })
        + S.cizgi([[x0, ty], [x1, ty]], { renk: 'ok', w: 1.6, kesik: true }) + S.t(x1 - 2, ty + 18, 'umbral de despertar', { a: 'end', c: 'k b', renk: 'ok' })
        + S.cizgi(dalga(0, 60, R, 0.5).map(([x, v]) => [X(x), Y(v)]), { renk: 'muted', w: 1.8, kesik: true })
        + S.cizgi(dalga(0, 60, F, 0.5).map(([x, v]) => [X(x), Y(v)]), { renk: 'accent', w: 3 });
      if (tc != null) a += S.cizgi([[X(tc), ty], [X(tc), y1]], { renk: 'accent', w: 1.6, kesik: true }) + nok(S, X(tc), ty, 5, 'accent');
      const oran = tc == null ? 'el despertar excede el gráfico' : `despertar: ×${(tc / tr).toFixed(1).replace('.', ',')} lo habitual`;
      a += S.t(x1, 46, oran, { a: 'end', c: 'b a' }) + S.cizgi([[x1 - 120, 66], [x1 - 96, 66]], { renk: 'muted', w: 1.8, kesik: true }) + S.t(x1 - 90, 71, 'habitual', { c: 'k m' });
      a += nok(S, X(tt), Y(F(tt)), 6, 'accent', { w: 2 });
      // Bölme şeması: moleküller zamanla bölmeler arasında yer değiştirir
      const Fn = F(tt), v = p.v / 100;
      let b = '';
      if (p.ajan === 'inh') {
        const tub = [[256, 176], [200, 206], [120, 206], [78, 172]], hava = [[78, 98], [78, 56], [78, 18]];
        const doku = Math.round(2 + 14 * Math.min(1, (p.s * (0.6 + 0.4 * p.c)) / 9));
        b += boru(S, tub, 'clin', 'clin-soft', 15) + boru(S, hava, 'basic', 'paper', 13)
          + P(S, 'M52 108C28 104 26 140 44 150C34 172 64 186 80 172C96 190 124 174 112 152C134 140 122 106 98 110C96 92 60 90 52 108Z', { d: 'basic-soft', c: 'basic', w: 2 })
          + P(S, blob(246, 116, 54, 44), { d: 'warn-soft', c: 'warn', w: 2 })
          + icindeki(S, 80, 140, 34, 28, Math.max(1, Math.round(Fn * 9)), 'accent', t)
          + icindeki(S, 246, 116, 50, 40, doku, 'accent', t * 0.3)
          + S.akis(tub, t, { renk: 'accent', n: 2 + p.c, hiz: 0.18 / p.c })
          + S.akis(hava, t, { renk: 'accent', n: 3, hiz: 0.25 * v })
          + S.t(6, 206, 'Alvéolo', { c: 'b' }) + S.t(160, 236, `Sangre (solubilidad ${p.c})`, { a: 'middle', c: 'k' })
          + S.t(246, 62, 'Depósito tisular', { a: 'middle', c: 'b' }) + S.t(96, 30, `Espiración · V̇A ${p.v}%`, { c: 'k' });
      } else {
        const tub = [[30, 150], [290, 150]], rd = [[92, 96], [104, 150], [210, 150], [228, 96]], el2 = [[150, 150], [158, 190]];
        const kas = Math.round(3 + 13 * Math.min(1, (p.s - 1) / 6)), geri = p.s >= 5;
        b += boru(S, tub, 'clin', 'clin-soft', 15)
          + P(S, blob(82, 70, 54, 38), { d: 'basic-soft', c: 'basic', w: 2 }) + P(S, blob(236, 70, 58, 40), { d: 'warn-soft', c: 'warn', w: 2 })
          + P(S, blob(160, 212, 70, 30), { d: 'clin-soft', c: 'clin', w: 2 })
          + icindeki(S, 82, 70, 48, 32, Math.max(1, Math.round(Fn * 10)), 'accent', t)
          + icindeki(S, 236, 70, 52, 34, kas, 'accent', t * 0.3)
          + S.akis(rd, t, { renk: 'accent', n: 4, hiz: 0.35 })
          + S.akis(el2, t, { renk: 'accent', n: 2, hiz: 0.15 })
          + (geri ? S.akis([[246, 106], [246, 150], [150, 150]], t, { renk: 'warn', n: 3, hiz: 0.2 }) + S.t(300, 130, 'fármaco acumulado', { a: 'end', c: 'k b', renk: 'warn' }) : '')
          + S.t(82, 20, 'Cerebro', { a: 'middle', c: 'b' }) + S.t(236, 20, 'Músculo · grasa', { a: 'middle', c: 'b' })
          + S.t(160, 130, 'redistribución →', { a: 'middle', c: 'k' })
          + S.t(160, 217, 'Hígado · riñón', { a: 'middle', c: 'b' }) + S.t(160, 262, 'metabolismo y eliminación', { a: 'middle', c: 'k m' });
      }
      return iki(S, 272, a, b);
    },
    metin: (p) => p.ajan === 'iv'
      ? '<b>Agente intravenoso.</b> Con la mayoría de los agentes intravenosos, la redistribución determina la recuperación inicial. A medida que aumenta la dosis total, el fármaco se acumula; el fin del efecto depende cada vez más del metabolismo y la eliminación, y el despertar se prolonga. Este es el fundamento de la semivida sensible al contexto. [[K7 s. 2426]] Los controles deslizantes de ventilación y solubilidad modifican solo la curva inhalatoria.'
      : '<b>Agente inhalatorio.</b> La velocidad del despertar es directamente proporcional a la ventilación alveolar e inversamente proporcional a la solubilidad del agente en sangre; la hipoventilación retrasa el despertar. Cuanto más se prolonga la anestesia, más importa la cantidad total captada por los tejidos, que depende de la solubilidad, de la concentración media y del tiempo de exposición. [[K7 s. 2426]]'
  });

  /* ---------- 3) Erken bulgu: mekanizma ve sonuç ---------- */
  const arter = (u) => { u = ((u % 1) + 1) % 1; if (u < 0.12) return Math.sin(u / 0.12 * Math.PI / 2); if (u < 0.36) return 1 - 0.55 * (u - 0.12) / 0.24; if (u < 0.42) return 0.45 + 0.08 * Math.sin((u - 0.36) / 0.06 * Math.PI); return 0.45 * (1 - (u - 0.42) / 0.58); };
  const kapno = (u) => { u = ((u % 1) + 1) % 1; if (u < 0.35) return 0; if (u < 0.42) return (u - 0.35) / 0.07 * 0.85; if (u < 0.92) return 0.85 + 0.15 * (u - 0.42) / 0.5; return 1 - (u - 0.92) / 0.08; };
  VIZ.kl28a_bulgu = (el) => SEKIL.sahne(el, {
    baslik: 'Mecanismo del hallazgo precoz en la URPA', ...ikiVb(262), hareket: true, sure: 60,
    secenek: { id: 'b', ad: 'Hallazgo', liste: [{ d: 'hv', ad: 'Hipoventilación' }, { d: 'hx', ad: 'Hipoxemia' }, { d: 'ht', ad: 'Hipotensión' }] },
    param: [{ id: 'k', ad: 'Grado de alteración', min: 0, max: 100, adim: 5, deger: 45, birim: '%' }],
    ciz(S, t, p) {
      const k = p.k / 100, kay = t * 40;
      let a = '', b = '';
      if (p.b === 'hv') {
        const Tp = 62 / (1 - 0.5 * k), Am = 34 * (1 - 0.65 * k), Hp = 40 + 44 * k;
        a = S.t(6, 16, 'Mov. respiratorio', { c: 'b' })
          + S.cizgi(dalga(10, 300, (x) => 92 - Am * 0.5 * (1 - Math.cos(2 * Math.PI * (x + kay) / Tp))), { renk: 'basic', w: 2.6 })
          + S.cizgi(dalga(10, 300, (x) => 92 - 34 * 0.5 * (1 - Math.cos(2 * Math.PI * (x + kay) / 62))), { renk: 'muted', w: 1.2, kesik: true })
          + S.t(300, 112, 'VT ↓ · FR ↓', { a: 'end', c: 'k m' })
          + S.t(6, 140, 'Capnograma (EtCO₂)', { c: 'b' })
          + S.cizgi([[10, 236 - 40], [300, 236 - 40]], { renk: 'muted', w: 1.2, kesik: true }) + S.t(300, 140, 'discontinua: habitual', { a: 'end', c: 'k m' })
          + S.cizgi(dalga(10, 300, (x) => 236 - Hp * kapno((x + kay) / Tp), 2), { renk: 'warn', w: 2.6 })
          + S.t(300, 248 - Hp - 18, k > 0.15 ? 'EtCO₂ ↑' : '', { a: 'end', c: 'k b', renk: 'warn' });
        const ang = Math.PI * (0.12 + 0.8 * k), cx = 155, cy = 104, r = 72, yay = (u0, u1) => `M${cx + r * Math.cos(Math.PI * u0)} ${cy - r * Math.sin(Math.PI * u0)}A${r} ${r} 0 0 0 ${cx + r * Math.cos(Math.PI * u1)} ${cy - r * Math.sin(Math.PI * u1)}`;
        const ph = 262 - 200 * k, acil = ph < 92;
        b = P(S, yay(0, 0.4), { c: 'ok', w: 14, op: 0.7 }) + P(S, yay(0.4, 0.74), { c: 'warn', w: 14, op: 0.7 }) + P(S, yay(0.74, 1), { c: 'crit', w: 14, op: 0.7 })
          + P(S, `M${cx} ${cy}L${cx + (r - 14) * Math.cos(ang)} ${cy - (r - 14) * Math.sin(ang)}`, { c: 'ink', w: 3.5 }) + nok(S, cx, cy, 7, 'ink')
          + S.t(cx, cy + 26, 'Impulso respiratorio', { a: 'middle', c: 'b' })
          + S.t(cx, cy + 46, k > 0.5 ? 'fármaco residual + apnea del sueño' : 'anestésico / analgésico residual', { a: 'middle', c: 'k m' })
          + S.t(30, 180, 'pH arterial', { c: 'b' }) + P(S, 'M30 196H290', { c: 'line', w: 12 }) + P(S, 'M92 196H30', { c: 'crit', w: 12, op: 0.55 })
          + P(S, 'M92 186V206', { c: 'crit', w: 2 }) + S.t(92, 224, '7,15', { a: 'middle', c: 'k b', renk: 'crit' })
          + S.t(290, 224, 'acidosis ←', { a: 'end', c: 'k m' })
          + P(S, `M${ph} 184L${ph - 7} 174H${ph + 7}Z`, { d: acil ? 'crit' : 'ink', c: 'none' })
          + (acil ? S.rozet(155, 248, 'Soporte ventilatorio + circulatorio', { dolgu: 'crit-soft', renk: 'crit' }) : '');
      } else if (p.b === 'hx') {
        const CC = 128, FRC = 86 + 92 * k, tv = 44, tp = 70;
        const iz = dalga(40, 300, (x) => FRC - tv * 0.5 * (1 - Math.cos(2 * Math.PI * (x + kay) / tp)), 2);
        a = S.t(16, 128, 'Volumen pulmonar', { a: 'middle', c: 'k m', r: -90 }) + S.cizgi([[30, 20], [30, 240]], { renk: 'muted', w: 1.4 })
          + P(S, d([...iz.map(([x, y]) => [x, Math.max(y, CC)]), [300, CC], [40, CC]]) + 'Z', { d: 'crit-soft', c: 'none', op: 0.9 })
          + S.cizgi([[36, CC], [300, CC]], { renk: 'crit', w: 2, kesik: true }) + S.t(300, CC - 8, 'CC', { a: 'end', c: 'k b', renk: 'crit' }) + S.t(40, 16, 'CC = capacidad de cierre', { c: 'k b', renk: 'crit' })
          + S.cizgi([[36, FRC], [300, FRC]], { renk: 'basic', w: 1.6, kesik: true }) + S.t(300, FRC + 18, 'CRF', { a: 'end', c: 'k b', renk: 'basic' })
          + S.cizgi(iz, { renk: 'accent', w: 2.6 })
          + (FRC > CC ? S.t(170, 246, 'las vías aéreas se cierran al final de la espiración', { a: 'middle', c: 'k b', renk: 'crit' }) : S.t(170, 246, 'CRF por encima de la capacidad de cierre', { a: 'middle', c: 'k m' }));
        const cf = S.clamp((FRC - CC) / tv, 0, 1), rR = 36 * (1 - 0.5 * cf);
        const cap = [[20, 216], [300, 216]], n = 8;
        let kan = '';
        for (let i = 0; i < n; i++) {
          const q = S.boyunca(cap, (t * 0.12 + i / n) % 1), cift = i % 2 === 0;
          const ox = cift ? q[0] > 104 : (q[0] > 228 && cf < 0.5);
          kan += nok(S, q[0], q[1], 4.5, ox ? 'crit' : 'basic');
        }
        b = boru(S, [[155, 8], [155, 52]], 'basic', 'paper', 16)
          + boru(S, [[155, 50], [118, 74], [96, 98]], 'basic', 'paper', 14)
          + P(S, `M155 50L${190 + 4 * cf} 74L214 98`, { c: 'basic', w: 14 - 9 * cf }) + P(S, `M155 50L${190 + 4 * cf} 74L214 98`, { c: 'paper', w: Math.max(0.5, 9 - 9 * cf) })
          + P(S, blob(90, 142, 40, 40), { d: 'basic-soft', c: 'basic', w: 2 })
          + P(S, blob(220, 142, rR, rR), { d: cf > 0.5 ? 'crit-soft' : 'basic-soft', c: cf > 0.5 ? 'crit' : 'basic', w: 2 })
          + boru(S, cap, 'clin', 'clin-soft', 16) + kan
          + S.t(90, 146, 'abiertas', { a: 'middle', c: 'k b' }) + S.t(220, 146, cf > 0.5 ? 'cerradas' : 'abiertas', { a: 'middle', c: 'k b', renk: cf > 0.5 ? 'crit' : 'ink' })
          + S.t(155, 250, `Shunt intrapulmonar ${cf > 0.5 ? '↑' : ''}`, { a: 'middle', c: 'b', renk: cf > 0.5 ? 'crit' : 'ink' });
      } else {
        const Ap = 74 * (1 - 0.5 * k), dy = 186 + 26 * k, ref = (x) => 186 - 74 * arter((x + kay) / 76);
        a = S.t(6, 18, 'Presión arterial', { c: 'b' })
          + S.cizgi(dalga(10, 300, ref, 2), { renk: 'muted', w: 1.2, kesik: true }) + S.t(300, 102, 'habitual', { a: 'end', c: 'k m' })
          + S.cizgi(dalga(10, 300, (x) => dy - Ap * arter((x + kay) / 76), 2), { renk: 'crit', w: 2.8 })
          + S.t(155, 246, k > 0.3 ? 'causa más común: hipovolemia' : 'volumen circulante adecuado', { a: 'middle', c: 'k b', renk: k > 0.3 ? 'crit' : 'ink' });
        const lum = 30 * (1 - 0.55 * k), sag = 18 * k, yc = 150;
        const ust = `M20 ${yc - lum}Q155 ${yc - lum + sag} 290 ${yc - lum}`, alt = `M20 ${yc + lum}Q155 ${yc + lum - sag} 290 ${yc + lum}`;
        let damla = '';
        for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; if (k > 0.1) damla += P(S, `M196 ${yc + lum + 6 + u * 60}q-5 8 0 11q5 -3 0 -11z`, { d: 'crit', c: 'none', op: Math.min(1, k * 2) * (1 - u * 0.5) }); }
        const dr = (t * (1.2 - k)) % 1;
        b = P(S, `${ust}L290 ${yc + lum}Q155 ${yc + lum - sag} 20 ${yc + lum}Z`, { d: 'crit-soft', c: 'none' })
          + P(S, ust, { c: 'clin', w: 5 }) + P(S, alt, { c: 'clin', w: 5 })
          + S.akis([[24, yc], [286, yc]], t, { renk: 'crit', n: Math.round(9 - 5 * k), hiz: 0.15 })
          + P(S, 'M58 14H98Q104 14 104 20V60Q104 70 94 72H62Q52 70 52 60V20Q52 14 58 14Z', { d: 'paper', c: 'muted' })
          + P(S, `M54 ${30 + 28 * k}H102V60Q102 68 94 70H62Q54 68 54 60Z`, { d: 'basic-soft', c: 'none' })
          + P(S, 'M78 72V80M72 80H84V96H72Z', { d: 'paper', c: 'muted', w: 1.4 })
          + (k < 0.95 ? nok(S, 78, 82 + dr * 12, 2.5, 'basic', { c: 'basic' }) : '')
          + P(S, `M78 96V${yc - lum - 2}`, { c: 'muted', w: 2 }) + S.t(112, 40, 'Reposición de líquidos', { c: 'k' }) + S.t(112, 58, k > 0.5 ? 'insuficiente' : 'adecuada', { c: 'k b', renk: k > 0.5 ? 'crit' : 'ok' })
          + damla + S.t(208, yc + lum + 40, 'Hemorragia', { c: 'k b', renk: 'crit' })
          + P(S, `M262 ${yc + lum}V${yc + lum + 40}Q262 ${yc + lum + 52} 274 ${yc + lum + 52}H284`, { c: 'muted', w: 3 })
          + P(S, `M284 ${yc + lum + 40}H306V${yc + lum + 84}H284Z`, { d: 'paper', c: 'muted', w: 1.4 })
          + P(S, `M285 ${yc + lum + 83 - 40 * k}H305V${yc + lum + 83}H285Z`, { d: 'crit-soft', c: 'none' })
          + S.t(250, yc + lum + 70, 'drenaje', { a: 'end', c: 'k' }) + S.t(155, yc + 5, 'volumen circulante', { a: 'middle', c: 'k b' });
      }
      return iki(S, 262, a, b);
    },
    metin: (p) => ({
      hv: '<b>Hipoventilación.</b> La causa más frecuente es el efecto residual de anestésicos y analgésicos sobre el impulso respiratorio; la apnea obstructiva del sueño preexistente suele agravar el cuadro. Si se acompaña de embotamiento de la conciencia, depresión circulatoria y un pH arterial inferior a 7,15, se apoyan de inmediato la ventilación y la circulación. [[K7 s. 2421]]',
      hx: '<b>Hipoxemia.</b> Tras la anestesia general, el mecanismo más frecuente es la disminución de la capacidad residual funcional (CRF) respecto a la capacidad de cierre; los alvéolos situados tras las vías aéreas que se cierran al final de la espiración siguen perfundidos y el cortocircuito intrapulmonar aumenta. [[K7 s. 2421]]',
      ht: '<b>Hipotensión.</b> En la URPA, la causa más frecuente es la hipovolemia: se investigan la hemorragia persistente, la pérdida de líquido por la herida o una reposición que no compensa las pérdidas. [[K7 s. 2421]]'
    })[p.b]
  });

  const RMh = () => !!(window.VIZ_YARDIM && window.VIZ_YARDIM.RM);
  /* ---------- 4) Gecikmiş uyanma: ayırt edici inceleme ---------- */
  const NAL = [10, 16, 22, 28], NE = 0.35;
  const opioid = (k) => {
    const D = 0.55 + 0.45 * k, E = (x) => D * Math.exp(-x / 70), ver = [];
    const N = (x) => ver.reduce((s, b) => s + (x >= b ? 0.22 * Math.exp(-(x - b) / 14) : 0), 0);
    NAL.forEach((b) => { if (E(b) - N(b) > 0.3) ver.push(b); });
    return { ver, net: (x) => Math.max(0, E(x) - N(x)) };
  };
  VIZ.kl28a_tani = (el) => SEKIL.sahne(el, {
    baslik: 'Hallazgo diferencial en el despertar retrasado', ...ikiVb(262), hareket: true, sure: 8,
    secenek: { id: 'n', ad: 'Causa', liste: [{ d: 'ilac', ad: 'Efecto farmacológico' }, { d: 'blok', ad: 'Bloqueo residual' }, { d: 'isi', ad: 'Hipotermia' }, { d: 'met', ad: 'Metabólica' }] },
    param: [{ id: 'k', ad: 'Grado de alteración', min: 0, max: 100, adim: 5, deger: 70, birim: '%' }],
    ciz(S, t, p) {
      const k = p.k / 100;
      let a = '', b = '';
      if (p.n === 'ilac') {
        const O = opioid(k), x0 = 40, x1 = 300, y0 = 24, y1 = 196, X = (x) => x0 + x / 100 * (x1 - x0), Y = (v) => y1 - v * (y1 - y0) / 1.0;
        const tt = (t % 8) / 8 * 100, iz = dalga(0, 100, O.net, 0.5);
        const son = O.ver.length ? O.ver[O.ver.length - 1] : 0, ren = iz.some(([x, v]) => x > son + 8 && v > NE);
        a = P(S, `M${x0} ${y0}H${x1}V${Y(NE)}H${x0}Z`, { d: 'crit-soft', c: 'none', op: 0.6 }) + S.t(x1 - 4, y0 + 18, 'depresión respiratoria', { a: 'end', c: 'k b', renk: 'crit' })
          + S.cizgi([[x0, y0 - 4], [x0, y1], [x1, y1]], { renk: 'muted', w: 1.4 }) + S.t(16, (y0 + y1) / 2, 'Efecto opioide', { a: 'middle', c: 'k m', r: -90 })
          + S.cizgi(iz.map(([x, v]) => [X(x), Y(v)]), { renk: 'accent', w: 3 }) + S.t((x0 + x1) / 2, 248, 'Tiempo →', { a: 'middle', c: 'k m' })
          + O.ver.map((x) => P(S, `M${X(x)} ${y1 + 4}l-6 12h12z`, { d: 'basic', c: 'none' })).join('')
          + S.t(X(O.ver[0] || 10) - 6, y1 + 34, `${O.ver.length} × 80 µg de naloxona`, { c: 'k b', renk: 'basic' })
          + (ren ? S.t(X(62), Y(NE) - 10, 'renarcotización', { a: 'middle', c: 'k b', renk: 'crit' }) : '')
          + nok(S, X(tt), Y(O.net(tt)), 6, 'accent', { w: 2 });
        const verilen = O.ver.filter((x) => x <= tt).length;
        b = S.t(4, 20, 'Naloxona · incrementos de 80 µg', { c: 'b' }) + siringa(S, 70, 48, 150, 1 - verilen / 5, 'basic-soft') + S.t(300, 82, 'opioide', { a: 'end', c: 'k m' })
          + S.t(4, 108, 'Flumazenilo · incrementos de 0,2 mg', { c: 'b' }) + siringa(S, 70, 136, 150, 0.8) + S.t(300, 170, 'benzodiazepina', { a: 'end', c: 'k m' })
          + S.t(4, 196, 'Fisostigmina · 1–2 mg', { c: 'b' }) + siringa(S, 70, 224, 150, 0.6, 'warn-soft') + S.t(300, 258, 'otros agentes (parcial)', { a: 'end', c: 'k m' });
      } else if (p.n === 'blok') {
        const kalan = k < 0.7 ? 4 : k < 0.8 ? 3 : k < 0.9 ? 2 : k < 0.97 ? 1 : 0, r = Math.max(0.05, 1 - k), T1 = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.45;
        const hb = (i) => (i < kalan ? T1 * Math.pow(r, i / 3) : 0) * 140, faz = (t % 4) / 0.5;
        a = P(S, 'M72 30H238Q252 30 252 44V150Q252 164 238 164H72Q58 164 58 150V44Q58 30 72 30Z', { d: 'paper', c: 'ink', w: 2 })
          + P(S, 'M80 46H230V102H80Z', { d: 'line', c: 'muted', w: 1.2, op: 0.7 })
          + [0, 1, 2, 3].map((i) => P(S, `M${102 + 34 * i} 96V${96 - hb(i) * 0.3}`, { c: 'accent', w: 12 })).join('')
          + nok(S, 110, 134, 15, 'line', { c: 'ink', w: 1.8 }) + P(S, 'M110 134L118 124', { c: 'ink', w: 2.4 })
          + P(S, 'M180 126H226V142H180Z', { d: 'accent-soft', c: 'accent', w: 1.4 })
          + P(S, 'M120 164C120 200 80 196 84 232', { c: 'ink', w: 2.4 }) + P(S, 'M190 164C190 204 150 196 150 232', { c: 'crit', w: 2.4 })
          + nok(S, 84, 238, 12, 'paper', { c: 'ink', w: 2 }) + nok(S, 84, 238, 5, 'line', { c: 'none' }) + nok(S, 150, 238, 12, 'paper', { c: 'crit', w: 2 }) + nok(S, 150, 238, 5, 'line', { c: 'none' })
          + S.t(176, 238, 'electrodos', { c: 'k m' }) + S.t(155, 18, 'Neuroestimulador', { a: 'middle', c: 'b' });
        b = S.t(6, 18, 'Respuesta al tren de cuatro (TOF)', { c: 'b' }) + S.cizgi([[40, 186], [290, 186]], { renk: 'muted', w: 1.4 })
          + [0, 1, 2, 3].map((i) => (faz >= i || RMh() ? P(S, `M${61 + 60 * i} 186V${186 - Math.max(2, hb(i))}H${87 + 60 * i}V186Z`, { d: i < kalan ? 'accent' : 'line', c: 'none' }) : '') + S.t(74 + 60 * i, 206, `T${i + 1}`, { a: 'middle', c: 'k b' })).join('')
          + S.t(300, 40, kalan === 4 ? `T4/T1 ≈ ${(hb(3) / hb(0)).toFixed(2).replace('.', ',')}` : `Respuestas: ${kalan}/4`, { a: 'end', c: 'b a' })
          + S.t(6, 234, 'VT espontáneo', { c: 'k' }) + P(S, 'M150 230H290', { c: 'line', w: 10 }) + P(S, `M150 230H${150 + 140 * (1 - 0.85 * k)}`, { c: k > 0.5 ? 'crit' : 'ok', w: 10 });
      } else if (p.n === 'isi') {
        const T = 37 - 7 * k, ty = (v) => 206 - (v - 30) / 7 * 168, alt = T < 33;
        a = P(S, 'M72 206V34Q72 24 80 24Q88 24 88 34V206', { d: 'paper', c: 'ink', w: 2 }) + nok(S, 80, 220, 18, 'crit-soft', { c: 'ink', w: 2 })
          + P(S, `M76 220V${ty(T)}H84V220`, { d: 'crit', c: 'none' }) + nok(S, 80, 220, 13, 'crit', { c: 'none' })
          + [30, 31, 32, 33, 34, 35, 36, 37].map((v) => P(S, `M88 ${ty(v)}h${v % 1 ? 4 : 8}`, { c: 'ink', w: 1.2 }) + S.t(102, ty(v) + 5, String(v), { c: 'k m' })).join('')
          + S.cizgi([[60, ty(33)], [300, ty(33)]], { renk: 'crit', w: 2, kesik: true }) + S.t(300, ty(33) - 8, '33 °C', { a: 'end', c: 'k b', renk: 'crit' })
          + S.t(300, 40, `Central ${T.toFixed(1).replace('.', ',')} °C`, { a: 'end', c: 'b a' })
          + (alt ? S.t(300, ty(33) + 26, ['efecto anestésico +', 'depresores del SNC ↑'], { a: 'end', c: 'k b', renk: 'crit' }) : S.t(300, ty(33) + 26, 'sobre el umbral', { a: 'end', c: 'k m' }));
        const hortum = [[108, 196], [140, 196], [150, 160], [168, 128]];
        b = P(S, 'M20 158H100Q108 158 108 166V236Q108 244 100 244H20Q12 244 12 236V166Q12 158 20 158Z', { d: 'line', c: 'ink', w: 2 })
          + [0, 1, 2, 3, 4].map((i) => P(S, `M26 ${172 + 9 * i}H70`, { c: 'muted', w: 2 })).join('') + nok(S, 88, 204, 9, 'paper', { c: 'ink', w: 1.6 })
          + boru(S, hortum, 'muted', 'paper', 16) + [0.2, 0.4, 0.6, 0.8].map((u) => { const q = S.boyunca(hortum, u); return nok(S, q[0], q[1], 7.5, 'none', { c: 'muted', w: 1 }); }).join('')
          + P(S, 'M130 64Q215 50 300 64V122Q215 136 130 122Z', { d: 'warn-soft', c: 'warn', w: 2 })
          + [158, 186, 214, 242, 270].map((x) => P(S, `M${x} 60V126`, { c: 'warn', w: 1.2, op: 0.7 })).join('')
          + S.akis(hortum, t, { renk: 'warn', n: 4, hiz: 0.5 })
          + [150, 200, 250].map((x, i) => { const u = (t * 0.5 + i / 3) % 1; return P(S, `M${x} ${150 + u * 10}q6 -6 0 -12q-6 -6 0 -12`, { c: 'warn', w: 1.6, op: 1 - u }); }).join('')
          + S.t(215, 40, 'Manta de aire caliente', { a: 'middle', c: 'b' }) + S.t(60, 150, 'Soplador', { a: 'middle', c: 'k b' })
          + S.t(300, 230, 'calentamiento más eficaz', { a: 'end', c: 'k b', renk: 'ok' });
      } else {
        const sat = [['Glucosa', 'iki'], ['Na⁺', 'dus'], ['Ca²⁺', 'yuk'], ['Mg²⁺', 'yuk']], yon = Math.sin(t * 0.8) > 0 ? -1 : 1;
        a = S.t(110, 18, 'baja', { c: 'k m' }) + S.t(205, 18, 'normal', { a: 'middle', c: 'k b', renk: 'ok' }) + S.t(300, 18, 'alta', { a: 'end', c: 'k m' }) + sat.map(([ad, tur], i) => {
          const y = 52 + 56 * i, m = 205 + (tur === 'dus' ? -1 : tur === 'yuk' ? 1 : yon) * 84 * k;
          return S.t(6, y + 5, ad, { c: 'b' }) + P(S, `M110 ${y}H300`, { c: 'line', w: 12 }) + P(S, `M175 ${y}H235`, { c: 'ok', w: 12, op: 0.55 })
            + (tur !== 'yuk' ? P(S, `M110 ${y}H150`, { c: 'crit', w: 12, op: 0.5 }) : '') + (tur !== 'dus' ? P(S, `M260 ${y}H300`, { c: 'crit', w: 12, op: 0.5 }) : '')
            + P(S, `M${m} ${y - 9}l-7 -11h14z`, { d: 'ink', c: 'none' });
        }).join('');
        b = S.t(6, 18, 'Descartar rápido: hipoxemia, hipercapnia', { c: 'b' })
          + S.t(6, 54, 'SpO₂', { c: 'k b' }) + S.cizgi(dalga(80, 300, (x) => 60 - 22 * arter((x + t * 40) / 60), 2), { renk: 'basic', w: 2.2 })
          + S.t(6, 120, 'EtCO₂', { c: 'k b' }) + S.cizgi(dalga(80, 300, (x) => 134 - 34 * kapno((x + t * 40) / 90), 2), { renk: 'warn', w: 2.2 })
          + S.t(6, 196, 'Gasometría', { c: 'k b' }) + siringa(S, 120, 210, 110, 0.55, 'crit-soft')
          + S.t(300, 250, 'electrolitos y glucosa: laboratorio', { a: 'end', c: 'k m' });
      }
      return iki(S, 262, a, b);
    },
    metin: (p) => ({
      ilac: '<b>El efecto farmacológico residual</b> es la causa más frecuente de despertar retrasado; pueden contribuir una sobredosis absoluta o relativa, la falta de sueño o el consumo de alcohol o sedantes. En el adulto, la naloxona se administra en incrementos de 80 µg y el flumazenilo, en incrementos de 0,2 mg; la fisostigmina (1–2 mg) revierte parcialmente el efecto de algunos otros agentes. [[K7 s. 2427]] Muchos opioides tienen una acción más larga que la naloxona; la depresión respiratoria puede reaparecer. [[K7 s. 2421]]',
      blok: '<b>Bloqueo neuromuscular residual.</b> En el paciente con ventilación mecánica que responde poco y cuyo volumen corriente espontáneo es insuficiente, se descarta con un neuroestimulador un bloqueo persistente. [[K7 s. 2427]]',
      isi: '<b>Hipotermia.</b> Si la temperatura central es inferior a 33 °C, la hipotermia ejerce por sí misma un efecto anestésico y aumenta en gran medida el efecto de los depresores del sistema nervioso central. El dispositivo más eficaz para elevar la temperatura corporal es el calentador por aire forzado. [[K7 s. 2427]]',
      met: '<b>Causa metabólica.</b> La hipoxemia y la hipercapnia se descartan rápidamente mediante pulsioximetría, capnografía y/o gasometría. La hipercalcemia, la hipermagnesemia, la hiponatremia, la hipoglucemia y la hiperglucemia son menos frecuentes y requieren una medición de laboratorio. [[K7 s. 2427]]'
    })[p.n]
  });

  /* ---------- 5) Nakil: güzergâh ve SpO₂ ---------- */
  const sedye = (S, x, y, a, ek) => `<g transform="translate(${S.f(x)} ${S.f(y)}) rotate(${S.f(a)})">`
    + P(S, 'M-18 -8H16Q20 -8 20 -4V4Q20 8 16 8H-18Q-21 8 -21 4V-4Q-21 -8 -18 -8Z', { d: 'basic-soft', c: 'ink', w: 1.6 })
    + P(S, 'M8 -6H17V6H8Z', { d: 'paper', c: 'ink', w: 1 }) + (ek || '') + '</g>';
  VIZ.kl28a_nakil = (el) => SEKIL.sahne(el, {
    baslik: 'Traslado del quirófano a la URPA y SpO₂', ...ikiVb(258), hareket: true, sure: 8,
    secenek: { id: 'h', ad: 'Hasta', liste: [{ d: 'oda', ad: 'Aire ambiente' }, { d: 'o2', ad: 'O₂ extra' }, { d: 'ins', ad: 'Inestable · intubado' }] },
    param: [{ id: 'g', ad: 'Trayecto (1 sala contigua · 3 con ascensor)', min: 1, max: 3, adim: 1, deger: 2 }],
    ciz(S, t, p) {
      const u = (t % 8) / 8, g = p.g;
      const oda = (x, y, w, h, kapi) => P(S, kapi === 'sag' ? `M${x + w} ${y + 40}V${y}H${x}V${y + h}H${x + w}V${y + 74}` : `M${x} ${y + 40}V${y}H${x + w}V${y + h}H${x}V${y + 74}`, { c: 'ink', w: 3 });
      let a = oda(8, 40, 84, 120, 'sag') + S.t(50, 120, 'Quiróf.', { a: 'middle', c: 'b' }), yol;
      if (g === 1) { a += oda(132, 40, 84, 120, 'sol') + S.t(174, 120, 'URPA', { a: 'middle', c: 'b' }) + P(S, 'M92 80H132M92 114H132', { c: 'muted', w: 2 }); yol = [[50, 97], [174, 97]]; }
      else if (g === 2) { a += oda(218, 40, 84, 120, 'sol') + S.t(260, 120, 'URPA', { a: 'middle', c: 'b' }) + P(S, 'M92 80H218M92 114H218', { c: 'muted', w: 2 }); yol = [[50, 97], [260, 97]]; }
      else {
        a += P(S, 'M92 80H232V182M92 114H198V182', { c: 'muted', w: 2 }) + P(S, 'M196 184H234V222H196Z', { d: 'line', c: 'ink', w: 2 }) + P(S, 'M196 184L234 222M234 184L196 222', { c: 'ink', w: 1 })
          + S.t(190, 206, 'ascensor', { a: 'end', c: 'k m' }) + P(S, 'M244 168H302V246H244', { c: 'ink', w: 3, k: true }) + S.t(273, 160, 'URPA', { a: 'middle', c: 'b' }) + S.t(273, 252 - 6, 'otra planta', { a: 'middle', c: 'k m' });
        yol = [[50, 97], [215, 97], [215, 203], [273, 203]];
      }
      const q = S.boyunca(yol, u), q2 = S.boyunca(yol, Math.min(1, u + 0.02)), aci = Math.atan2(q2[1] - q[1], q2[0] - q[0]) * 180 / Math.PI;
      const ek = p.h === 'ins' ? P(S, 'M-16 -20H-2V-11H-16Z', { d: 'paper', c: 'ok', w: 1.4 }) + P(S, 'M-14 -15h3l1 -3 2 5 1 -2h3', { c: 'ok', w: 1 }) + P(S, 'M2 -18H14', { c: 'basic', w: 5 }) : (p.h === 'o2' ? P(S, 'M-6 -16H12', { c: 'basic', w: 5 }) : '');
      a += S.cizgi(yol, { renk: 'accent', w: 1.6, kesik: true }) + sedye(S, q[0], q[1], aci, ek)
        + S.t(155, 22, p.h === 'ins' ? 'monitor portátil + O₂ + equipo de vía aérea' : p.h === 'o2' ? 'Botella O₂ · máscara/cánula' : 'solo aire ambiente', { a: 'middle', c: 'k b', renk: p.h === 'oda' ? 'crit' : 'basic' });
      if (p.h === 'ins') a += S.rozet(g === 3 ? 215 : 155, g === 3 ? 238 : 190, 'el tubo puede desplazarse', { dolgu: 'warn-soft', renk: 'warn' });
      const x0 = 46, x1 = 300, Y = (v) => 210 - (v - 80) / 20 * 180, dip = [9, 10, 11][g - 1];
      const sp = (x) => p.h === 'oda' ? 97 - dip * Math.exp(-Math.pow((x - 0.55) / 0.18, 2)) + 0.6 * Math.sin(x * 40) : 98.4 + 0.4 * Math.sin(x * 37);
      const iz = dalga(0, u, sp, 0.005).map(([x, v]) => [x0 + x * (x1 - x0), Y(v)]);
      let b = P(S, `M${x0} ${Y(90)}H${x1}V${Y(80)}H${x0}Z`, { d: 'crit-soft', c: 'none', op: 0.6 })
        + S.cizgi([[x0, Y(100) - 4], [x0, Y(80)], [x1, Y(80)]], { renk: 'muted', w: 1.4 })
        + [80, 90, 100].map((v) => S.t(x0 - 6, Y(v) + 5, String(v), { a: 'end', c: 'k m' })).join('')
        + S.cizgi([[x0, Y(90)], [x1, Y(90)]], { renk: 'crit', w: 1.6, kesik: true }) + S.t(x1, Y(90) + 18, 'SpO₂ <90', { a: 'end', c: 'k b', renk: 'crit' })
        + S.t(16, Y(90), 'SpO₂ (%)', { a: 'middle', c: 'k m', r: -90 }) + S.t(x0, 236, 'Quiróf.', { c: 'k m' }) + S.t(x1, 236, 'URPA', { a: 'end', c: 'k m' })
        + S.t((x0 + x1) / 2, 236, 'traslado →', { a: 'middle', c: 'k m' });
      if (iz.length > 1) b += S.cizgi(iz, { renk: p.h === 'oda' ? 'crit' : 'basic', w: 2.6 }) + nok(S, iz[iz.length - 1][0], iz[iz.length - 1][1], 5, p.h === 'oda' ? 'crit' : 'basic');
      if (p.h === 'oda') b += S.t(x0 + 6, 20, 'con aire ambiente, el 30–50% de los pacientes presenta SpO₂ <90 (trazado de ejemplo)', { c: 'k b', renk: 'crit' });
      return iki(S, 258, a, b);
    },
    metin: (p) => ({
      oda: '<b>Aire ambiente.</b> En el 30–50% de los pacientes que parecen normales en otros aspectos puede aparecer hipoxemia transitoria (SpO₂ &lt;90%) durante el traslado; por ello se recomienda oxígeno suplementario para todos los pacientes trasladados, sobre todo si la URPA no está justo al lado del quirófano. [[K7 s. 2428]]',
      o2: '<b>Oxígeno suplementario.</b> El personal de anestesia cualificado acompaña al paciente durante el traslado; el oxígeno se administra con cánula nasal o mascarilla y la SpO₂ se vigila con pulsioxímetro. [[K7 s. 2423]] [[K7 s. 2428]]',
      ins: '<b>El paciente inestable</b> permanece intubado; se traslada con monitor portátil (ECG, SpO₂, presión arterial) y fármacos de urgencia. Como el tubo puede desplazarse en cualquier traslado, sobre todo si el trayecto es largo o hay ascensor, también se lleva el material de vía aérea. [[K7 s. 2428]]'
    })[p.h]
  });

  /* ---------- 6) Resimli şekiller (GPT Image) ---------- */
  VIZ.kl28a_yatak = el => SEKIL.cizim(el, {
    baslik:'Monitorización y material de intervención en una cama de URPA',
    giris:'Alrededor de la cama debe garantizarse el acceso al paciente, al monitor y a los equipos de infusión. [[K7 s. 2424]]',
    gorunumler:[{
      ad:'Cabecera', resim:'../img/klinik/28a-yatak.webp', en:1024, boy:683,
      noktalar:[
        {x:107,y:100,ad:'Monitor del paciente',metin:'En la primera fase se vigilan en todo paciente el ECG, la SpO₂ y la presión arterial mediante medición automática no invasiva. [[K7 s. 2424]]'},
        {x:455,y:94,ad:'Oxígeno',metin:'Cada cama debe tener al menos una toma de oxígeno. [[K7 s. 2424]]'},
        {x:662,y:159,ad:'Sistema de aspiración',metin:'Cada cama debe tener al menos una toma de aspiración. [[K7 s. 2424]]'},
        {x:779,y:109,ad:'Toma eléctrica',metin:'De las numerosas tomas eléctricas, al menos una debe estar conectada al suministro eléctrico de emergencia. [[K7 s. 2424]]'},
        {x:919,y:205,ad:'Bomba de infusión',metin:'En la URPA debe haber bombas de infusión, que deben revisarse con regularidad. [[K7 s. 2425]]'}
      ]
    }]
  });
  VIZ.kl28a_pozisyon = el => SEKIL.cizim(el, {
    baslik:'Posiciones de traslado: cabeza abajo, respaldo elevado y lateral',
    giris:'Los pacientes con hipovolemia, disfunción pulmonar o riesgo de sangrado hacia la vía aérea superior pueden beneficiarse de distintas posiciones durante el traslado. [[K7 s. 2428]]',
    gorunumler:[{
      ad:'Camilla de traslado', resim:'../img/klinik/28a-pozisyon.webp', en:1024, boy:1121,
      noktalar:[
        {x:218,y:180,ad:'Cabeza abajo · Trendelenburg',metin:'Esta posición, con la cabeza más baja que los pies, es útil en el manejo de la hipovolemia. [[K7 s. 2428]]'},
        {x:254,y:527,ad:'Respaldo elevado',metin:'En la disfunción pulmonar subyacente es útil trasladar al paciente con el respaldo elevado. [[K7 s. 2428]]'},
        {x:327,y:850,ad:'Lateral · decúbito lateral',metin:'Si el riesgo de vómito o de hemorragia de la vía aérea superior es alto, el decúbito lateral facilita el drenaje y ayuda a prevenir la obstrucción. [[K7 s. 2428]]'}
      ]
    }]
  });

  VIZ.kl28a_uyanma = el => SEKIL.cizim(el, {
    baslik: 'Puntos de control a pie de cama en el despertar retrasado',
    giris: 'Ante un volumen corriente espontáneo insuficiente en el ventilador, evalúe el bloqueo neuromuscular con el neuroestimulador, la hipotermia (<33 °C) con la manta de aire caliente y el intercambio de gases con el monitor. [[K7 s. 2427]]',
    gorunumler: [{
      ad: 'Organización de la URPA', resim: '../img/klinik/28a-uyanma.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 358, y: 260, ad: '1. Tubo endotraqueal / ventilador', metin: 'Si el volumen corriente espontáneo es pequeño, se investigan el bloqueo neuromuscular residual, el efecto de opioides/sedantes y el intercambio de gases (hipoxemia, hipercapnia). [[K7 s. 2427]]' },
        { x: 556, y: 398, ad: '2. Neuroestimulador + electrodos en la muñeca', metin: 'En el paciente con ventilación mecánica que responde poco se usa el neuroestimulador para descartar un bloqueo neuromuscular residual. [[K7 s. 2427]]' },
        { x: 620, y: 340, ad: '3. Manta de aire caliente', metin: 'Una temperatura central <33 °C ejerce por sí misma un efecto anestésico; el dispositivo más eficaz para elevar la temperatura corporal es el calentador por aire forzado. [[K7 s. 2427]]' },
        { x: 920, y: 560, ad: '4. Unidad sopladora', metin: 'El calentador por aire forzado es el dispositivo más eficaz para elevar la temperatura corporal. [[K7 s. 2427]]' },
        { x: 748, y: 178, ad: '5. Monitor (SpO₂, capnografía)', metin: 'La hipoxemia y la hipercapnia se investigan con pulsioximetría, capnografía y/o gasometría. [[K7 s. 2427]]' }
      ]
    }]
  });

  VIZ.kl28a_nakiltum = el => SEKIL.cizim(el, {
    baslik: 'Traslado del quirófano a la URPA de un paciente inestable e intubado',
    giris: 'El paciente intubado se traslada con monitor portátil de ECG, SpO₂ y PA, oxígeno suplementario, fármacos de urgencia y equipo de vía aérea; lo acompaña personal de anestesia cualificado. [[K7 s. 2427–2428]]',
    gorunumler: [{
      ad: 'Camilla de traslado y equipamiento', resim: '../img/klinik/28a-nakil.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 340, y: 224, ad: '1. Tubo endotraqueal (riesgo de desplazamiento)', metin: 'El traslado del paciente intubado conlleva siempre el riesgo de desplazamiento accidental del tubo. [[K7 s. 2428]]' },
        { x: 242, y: 172, ad: '2. Bolsa autohinchable', metin: 'En el paciente inestable intubado se mantienen una ventilación y una oxigenación adecuadas durante todo el traslado. [[K7 s. 2428]]' },
        { x: 495, y: 495, ad: '3. Botella de oxígeno', metin: 'En el 30–50% de los pacientes normales trasladados con aire ambiente puede aparecer una SpO₂ <90%; se recomienda oxígeno suplementario. [[K7 s. 2428]]' },
        { x: 862, y: 342, ad: '4. Monitor portátil (ECG, SpO₂, PA)', metin: 'Para mantener la monitorización, que se ve limitada durante el traslado, se necesitan un electrocardiógrafo, un pulsioxímetro y un monitor de presión arterial, todos portátiles. [[K7 s. 2427–2428]]' },
        { x: 612, y: 360, ad: '5. Equipo de vía aérea', metin: 'Ante la posibilidad de que se salga el tubo, el equipo de vía aérea adecuado se lleva en la camilla junto con el paciente. [[K7 s. 2428]]' },
        { x: 702, y: 366, ad: '6. Medicación urgente', metin: 'Incluso en un traslado corto, los fármacos de reanimación y de intervención urgente deben estar al alcance inmediato. [[K7 s. 2427–2428]]' },
        { x: 960, y: 295, ad: '7. Ascensor', metin: 'El equipo de vía aérea y el oxígeno deben estar listos para su uso, especialmente si el trayecto es largo o incluye un ascensor. [[K7 s. 2428]]' }
      ]
    }]
  });
})();
