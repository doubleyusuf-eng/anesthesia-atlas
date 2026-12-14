(function () {
  'use strict';
  const VIZ = window.VIZ;
  const RM = window.VIZ_YARDIM.RM;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 2};stroke-linejoin:round;stroke-linecap:round${o.op != null ? ';opacity:' + o.op : ''}${o.kesik ? ';stroke-dasharray:' + o.kesik : ''}"/>`;
  const boru = (S, d, dis, ic, w) => P(S, d, { renk: dis, w }) + P(S, d, { renk: ic, w: w - 4 });
  const damar = (S, d, c, w) => boru(S, d, c, c + '-soft', w);
  const kemik = (S, d, w = 12) => boru(S, d, 'muted', 'paper', w);
  const elips = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
  const no = (S, x, y, n, on) => S.daire(x, y, 10, { dolgu: on === false ? 'muted' : 'accent', renk: 'paper', w: 2 }) + S.t(x, y + 5, String(n), { a: 'middle', c: 'b k', renk: 'paper' });
  const ust = (S, x, y, yazi, o = {}) => S.t(x, y, yazi, Object.assign({ c: 'k' }, o));
  /* yelpaze: (x,y) tepeden yon (derece, 0 = sağa, 90 = aşağı) yönünde, yarım açı */
  function yelpazeD(x, y, R, yon, yarim, r0 = 0) {
    const a0 = (yon - yarim) * PI / 180, a1 = (yon + yarim) * PI / 180, f = (v) => Math.round(v * 10) / 10;
    if (!r0) return `M${f(x)} ${f(y)}L${f(x + R * cos(a0))} ${f(y + R * sin(a0))}A${R} ${R} 0 0 1 ${f(x + R * cos(a1))} ${f(y + R * sin(a1))}Z`;
    return `M${f(x + r0 * cos(a0))} ${f(y + r0 * sin(a0))}L${f(x + R * cos(a0))} ${f(y + R * sin(a0))}A${R} ${R} 0 0 1 ${f(x + R * cos(a1))} ${f(y + R * sin(a1))}L${f(x + r0 * cos(a1))} ${f(y + r0 * sin(a1))}A${r0} ${r0} 0 0 0 ${f(x + r0 * cos(a0))} ${f(y + r0 * sin(a0))}Z`;
  }
  const yelpaze = (S, x, y, R, yon, yarim, o = {}) => P(S, yelpazeD(x, y, R, yon, yarim), { dolgu: o.dolgu || 'accent', renk: o.renk || 'accent', w: 1.2, op: o.op ?? 0.22 });
  /* ekran: ekokardiyografi görüntüsü (koyu yelpaze, parlak duvarlar); tepe (x,y), derinlik R */
  const EKO = (S, x, y, R, ic) => P(S, yelpazeD(x, y, R, 90, 40), { dolgu: 'ink', renk: 'line', w: 1.5, op: 0.88 }) + `<g transform="translate(${x},${y}) scale(${R / 170})">${ic}</g>`;
  const dv = (S, d, w = 4) => P(S, d, { renk: 'paper', w });
  const ek = (S, x, y, yazi) => S.t(x, y, yazi, { a: 'middle', c: 'b k', renk: 'accent' });

  /* ---------- 1) hazırlık ---------- */
  const HZ_AD = ['Valoración', 'Premedicación', 'Equipos', 'Antes del primer corte'];
  const HZ_METIN = [
    'El paciente de cirugía cardiaca presenta, por definición, una cardiopatía avanzada; la suficiencia de la función cardiaca se valora con la capacidad de ejercicio, la fracción de eyección, las estenosis coronarias, la motilidad parietal, las presiones telediastólicas, el gasto cardiaco y los datos valvulares, y se revisan también la función pulmonar, neurológica y renal. [[K7 s. 822]]',
    'Antes se daba diazepam oral 5–10 mg solo o con morfina IM 5–10 mg o hidromorfona 1–2 mg; hoy la mayoría de los pacientes recibe en la unidad una dosis pequeña de midazolam IV, y no se dan fármacos de acción prolongada como el lorazepam para favorecer la recuperación acelerada. [[K7 s. 823]]',
    'Antes de que llegue el paciente se comprueban el aparato de anestesia, los monitores, las bombas de infusión y el calentador de sangre, y se tienen a mano los fármacos anestésicos y vasoactivos. [[K7 s. 823]]',
    'Antes de empezar deben estar listas una infusión de vasoconstrictor y otra de vasodilatador; si hay una esternotomía previa, el ventrículo derecho o los injertos pueden estar adheridos al esternón, por lo que la sangre debe estar lista para transfundirse de inmediato. [[K7 s. 823–824]]'
  ];
  function kalpOn(S) {
    let s = damar(S, 'M150 96 C142 60 146 34 172 24 C196 16 222 24 232 44 C238 58 240 72 240 86', 'crit', 22);
    s += damar(S, 'M100 80 L100 4', 'basic', 20) + damar(S, 'M98 200 L98 250', 'basic', 20);
    s += P(S, 'M95 70 C70 88 62 140 82 182 C104 226 168 262 214 262 C236 240 262 196 262 150 C262 112 244 86 214 78 C196 74 176 80 160 86 C140 72 116 66 95 70 Z', { dolgu: 'crit-soft', renk: 'crit', w: 2 });
    s += P(S, 'M96 76 C70 96 66 150 90 186', { renk: 'crit', w: 1.2, op: 0.5 });
    s += damar(S, 'M152 100 C146 74 150 50 166 36', 'crit', 20);
    s += damar(S, 'M192 96 C198 72 214 60 238 58 L262 54', 'basic', 18);
    s += P(S, 'M146 98 C118 112 108 160 122 214', { renk: 'crit', w: 3 });
    s += P(S, 'M196 94 C206 140 214 196 226 250', { renk: 'crit', w: 3 });
    s += S.daire(205, 148, 6, { dolgu: 'paper', renk: 'warn', w: 2.5 });
    s += P(S, 'M248 196 C240 214 232 228 222 240', { renk: 'warn', w: 3, kesik: '4 3' });
    return s;
  }
  function hzLejant(S, x, y, sat, dy) {
    let s = '';
    sat.forEach(([n, yazi], k) => {
      const yy = y + k * dy;
      s += n ? no(S, x + 10, yy - 5, n) : S.daire(x + 10, yy - 5, 4, { dolgu: 'muted', renk: 'muted' });
      s += S.t(x + 28, yy, yazi, { c: n ? 'k' : 'k m' });
    });
    return s;
  }
  function hz0(S) {
    const dar = S.dar;
    let s = `<g transform="translate(${dar ? 40 : 30},${dar ? 6 : 14})">` + kalpOn(S);
    s += no(S, 232, 160, 1) + no(S, 226, 130, 2) + S.cizgi([[216, 136], [210, 145]], { renk: 'accent', w: 1.2 }) + no(S, 250, 226, 3) + no(S, 130, 92, 4);
    s += '</g>';
    return s + hzLejant(S, dar ? 10 : 340, dar ? 300 : 70, [[1, 'FE · presión telediastólica · GC'], [2, 'Estenosis coronaria: lugar y gravedad'], [3, 'Motilidad parietal regional'], [4, 'Área valvular y gradiente'], [0, 'Capacidad de ejercicio'], [0, 'Pulmonar · neurológica · renal']], dar ? 30 : 34);
  }
  function hap(S, x, y, renk) { return `<g transform="rotate(-30 ${x} ${y})">${P(S, `M${x - 14} ${y - 6}h28a6 6 0 0 1 0 12h-28a6 6 0 0 1 0 -12Z`, { dolgu: renk + '-soft', renk, w: 1.6 })}${P(S, `M${x} ${y - 6}v12`, { renk, w: 1.2 })}</g>`; }
  function siringa(S, x, y, renk, uz = 46) {
    return P(S, `M${x - uz / 2} ${y - 6}h${uz * 0.7}v12h${-uz * 0.7}Z`, { dolgu: renk + '-soft', renk, w: 1.6 })
      + P(S, `M${x - uz / 2 - 8} ${y}h8M${x - uz / 2 - 9} ${y - 7}v14`, { renk, w: 2 }) + P(S, `M${x + uz * 0.2} ${y}h${uz * 0.3}`, { renk: 'muted', w: 1.4 });
  }
  function hz1(S, t) {
    const dar = S.dar, U = [0.125, 0.375, 0.625, 0.875];
    const X = (u) => (dar ? 0 : 120 + u * 500), Y = (u) => (dar ? 60 + u * 400 : 0);
    const nok = (u, lane) => (dar ? [[175, 295][lane], Y(u)] : [X(u), [118, 222][lane]]);
    let s = '';
    ['Planta', 'Unidad quirúrgica', 'Operación', 'Recuperación'].forEach((ad, k) => {
      s += dar ? S.t(10, Y(U[k]) + 5, ad, { c: 'b k' }) + S.cizgi([[10, Y(k / 4)], [370, Y(k / 4)]], { renk: 'line', w: 1, kesik: true })
        : S.t(X(U[k]), 34, ad, { a: 'middle', c: 'b k' }) + S.cizgi([[X(k / 4), 46], [X(k / 4), 280]], { renk: 'line', w: 1, kesik: true });
    });
    s += dar ? S.t(175, 30, 'Antes', { a: 'middle', c: 'b', renk: 'muted' }) + S.t(295, 30, 'Hoy', { a: 'middle', c: 'b', renk: 'accent' })
      : S.t(14, 123, 'Antes', { c: 'b', renk: 'muted' }) + S.t(14, 227, 'Hoy', { c: 'b', renk: 'accent' });
    const bant = (u1, u2, lane, renk, kalin) => {
      if (dar) { const x = [175, 295][lane] + 34; return P(S, `M${x - kalin / 2} ${Y(u1)}h${kalin}V${Y(u2)}h${-kalin}Z`, { dolgu: renk + '-soft', renk, w: 1.2 }); }
      const y = [118, 222][lane] + 38; return P(S, `M${X(u1)} ${y - kalin / 2}H${X(u2)}v${kalin}H${X(u1)}Z`, { dolgu: renk + '-soft', renk, w: 1.2 });
    };
    s += bant(0.12, 0.98, 0, 'warn', 14) + bant(0.36, 0.62, 1, 'accent', 8);
    let [x, y] = nok(U[0], 0);
    s += hap(S, x - 18, y - 6, 'muted') + siringa(S, x + 18, y - 4, 'muted', 40) + S.t(x, y + 24, 'diazepam · opioide IM', { a: 'middle', c: 'k m' });
    [x, y] = nok(U[0], 1);
    s += hap(S, x, y - 4, 'crit') + P(S, `M${x - 14} ${y - 18}l28 28M${x + 14} ${y - 18}l-28 28`, { renk: 'crit', w: 2.5 }) + S.t(x, y + 24, 'sin lorazepam', { a: 'middle', c: 'k', renk: 'crit' });
    [x, y] = nok(U[1], 1);
    s += siringa(S, x, y - 4, 'accent', 34) + S.t(x, y + 24, 'midazolam IV en dosis bajas', { a: 'middle', c: 'k', renk: 'accent' });
    [x, y] = nok(U[3], 1); s += S.rozet(x, y, 'recuperación rápida', { dolgu: 'ok-soft', renk: 'ok' });
    const u = RM ? 0.5 : (t % 8) / 8;
    s += dar ? S.cizgi([[60, Y(u)], [370, Y(u)]], { renk: 'accent', w: 1.5, soluk: true }) : S.cizgi([[X(u), 46], [X(u), 280]], { renk: 'accent', w: 1.5, soluk: true });
    return s;
  }
  /* cihazlar: her biri 150×180 yerel çerçevede */
  function cAnestezi(S, t) {
    const h = 28 + 10 * sin(t * 2);
    let s = P(S, 'M20 30h110v10H20Z', { dolgu: 'chip', renk: 'muted', w: 1.4 }) + P(S, 'M30 40h90v120H30Z', { dolgu: 'chip', renk: 'muted', w: 1.6 });
    [40, 52, 64].forEach((x, k) => { s += P(S, `M${x} 50h8v42h-8Z`, { dolgu: 'paper', renk: 'line', w: 1.2 }) + S.daire(x + 4, 86 - 18 * (0.5 + 0.5 * sin(t + k)), 3, { dolgu: 'basic', renk: 'basic', w: 1 }); });
    s += P(S, 'M84 52h28v38H84Z', { dolgu: 'accent-soft', renk: 'accent', w: 1.4 }) + S.daire(98, 64, 6, { dolgu: 'paper', renk: 'accent', w: 1.4 });
    s += P(S, 'M40 102h38v50H40Z', { dolgu: 'paper', renk: 'line', w: 1.2, op: 0.9 });
    s += P(S, `M43 150v${-h}h32v${h}Z`, { dolgu: 'basic-soft', renk: 'basic', w: 1.2 });
    for (let k = 1; k < 4; k++) s += P(S, `M43 ${150 - h * k / 4}h32`, { renk: 'basic', w: 1 });
    s += P(S, 'M90 104h22v18H90Z', { dolgu: 'paper', renk: 'line', w: 1.2 }) + S.daire(42, 168, 7, { dolgu: 'muted', renk: 'muted' }) + S.daire(108, 168, 7, { dolgu: 'muted', renk: 'muted' });
    return s;
  }
  function iz(S, x0, x1, y, amp, renk, f, t) {
    const q = []; for (let x = x0; x <= x1; x += 2) q.push([x, y - amp * f(((x - x0) / 36 - t * 1.4) % 1 + 1)]);
    return S.cizgi(q, { renk, w: 1.6 });
  }
  const ekgF = (u) => { const p = u % 1; return p > 0.3 && p < 0.34 ? 1 - Math.abs(p - 0.32) * 50 : p > 0.5 && p < 0.62 ? 0.25 * sin((p - 0.5) / 0.12 * PI) : 0; };
  const artF = (u) => { const p = u % 1; return (p < 0.12 ? p / 0.12 : 0.25 + 0.75 * Math.exp(-(p - 0.12) * 4.5) + (p > 0.32 && p < 0.42 ? 0.1 * sin((p - 0.32) / 0.1 * PI) : 0)) - 0.3; };
  function cMonitor(S, t) {
    let s = P(S, 'M8 30h134v92H8Z', { dolgu: 'chip', renk: 'muted', w: 1.6 }) + P(S, 'M16 38h118v76H16Z', { dolgu: 'ink', renk: 'line', w: 1, op: 0.9 });
    s += iz(S, 20, 128, 60, 16, 'ok', ekgF, t) + iz(S, 20, 128, 88, 14, 'crit', artF, t) + iz(S, 20, 128, 106, 5, 'basic', (u) => 0.5 * sin(u * 2 * PI), t);
    return s + P(S, 'M75 122v28M45 152h60', { renk: 'muted', w: 4 });
  }
  function pompa(S, x, y, w, renk, u) {
    const bx = x + 12, bw = w - 60, dol = bw * (0.35 + 0.6 * u);
    let s = P(S, `M${x} ${y}h${w}v36h${-w}Z`, { dolgu: 'chip', renk: 'muted', w: 1.4 });
    s += P(S, `M${bx} ${y + 10}h${bw}v16h${-bw}Z`, { dolgu: 'paper', renk: 'line', w: 1.2 }) + P(S, `M${bx + bw - dol} ${y + 12}h${dol}v12h${-dol}Z`, { dolgu: renk + '-soft', renk, w: 0 });
    s += P(S, `M${bx + bw - dol} ${y + 10}v16M${bx + bw - dol} ${y + 18}H${bx - 8}M${bx - 8} ${y + 9}v18`, { renk: 'ink', w: 2 });
    return s + P(S, `M${x + w - 42} ${y + 9}h30v12h-30Z`, { dolgu: 'ok-soft', renk: 'ok', w: 1 }) + P(S, `M${x + w - 6} ${y + 18}h10`, { renk, w: 2.5 });
  }
  function cPompalar(S, t) {
    let s = '';
    ['crit', 'basic', 'clin'].forEach((r, k) => { s += pompa(S, 8, 26 + k * 46, 130, r, 1 - ((t * 0.05 + k * 0.3) % 1)); });
    return s + P(S, 'M73 164v12M40 176h66', { renk: 'muted', w: 3 });
  }
  function cIsitici(S, t) {
    let s = P(S, 'M30 6v170M22 6h16', { renk: 'muted', w: 3 });
    s += P(S, 'M14 18h32v6c4 0 6 4 6 8v40c0 8-6 12-14 12h-16c-8 0-14-4-14-12v-40c0-4 2-8 6-8Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.6 });
    const hat = [[30, 84], [30, 104], [64, 112]];
    s += S.cizgi(hat, { renk: 'crit', w: 2.5 }) + P(S, 'M64 92h74v62H64Z', { dolgu: 'chip', renk: 'muted', w: 1.6 });
    s += P(S, 'M72 104h56c6 0 6 10 0 10H74c-6 0-6 10 0 10h54c6 0 6 10 0 10H72', { renk: 'crit', w: 2 });
    s += S.cizgi([[128, 134], [146, 134], [146, 176]], { renk: 'crit', w: 2.5 }) + S.t(101, 150, '°C', { a: 'middle', c: 'k b', renk: 'ok' });
    return s + S.akis([[30, 84], [30, 104], [64, 112]], t, { renk: 'crit', n: 2, r: 2.5, hiz: 0.3 }) + S.akis([[128, 134], [146, 134], [146, 176]], t, { renk: 'crit', n: 2, r: 2.5, hiz: 0.3 });
  }
  function hz2(S, t) {
    const dar = S.dar, C = [[cAnestezi, ['Equipo anestésico']], [cMonitor, ['Monitores']], [cPompalar, ['Bombas', 'de infusión']], [cIsitici, ['Calentador de sangre']]];
    let s = '';
    C.forEach(([fn, ad], k) => {
      const x = dar ? 14 + (k % 2) * 186 : 6 + k * 158, y = dar ? 8 + Math.floor(k / 2) * 230 : 20;
      s += `<g transform="translate(${x},${y})">` + fn(S, t) + '</g>';
      s += S.t(x + 75, y + 202, ad, { a: 'middle', c: 'b k', lh: 16 });
      const on = RM || (t % 6) > 0.5 + k * 0.9;
      if (on) s += S.rozet(x + 138, y + 18, '✓', { dolgu: 'ok-soft', renk: 'ok' });
    });
    return s + (dar ? '' : S.t(320, 285, 'Fármacos anestésicos y vasoactivos a mano', { a: 'middle', c: 'k m' }));
  }
  function hz3(S, t) {
    const dar = S.dar;
    let s = `<g transform="translate(${dar ? 20 : 14},${dar ? 6 : 20})">`;
    s += S.t(0, 16, 'Vasoconstrictor', { c: 'b k', renk: 'crit' }) + pompa(S, 0, 24, 170, 'crit', 0.7) + S.t(0, 86, 'Vasodilatador', { c: 'b k', renk: 'basic' }) + pompa(S, 0, 94, 170, 'basic', 0.7);
    const h1 = [[174, 42], [226, 42], [246, 80]], h2 = [[174, 112], [226, 112], [246, 84]], h3 = [[246, 82], [310, 82]];
    s += S.cizgi(h1, { renk: 'crit', w: 2.5 }) + S.cizgi(h2, { renk: 'basic', w: 2.5 }) + S.cizgi(h3, { renk: 'ink', w: 3 });
    s += S.akis(h1, t, { renk: 'crit', n: 2, r: 3, hiz: 0.3 }) + S.akis(h2, t, { renk: 'basic', n: 2, r: 3, hiz: 0.3 });
    s += S.t(250, 106, ['Catéter', 'central'], { c: 'k m', lh: 15 }) + '</g>';
    s += `<g transform="translate(${dar ? 30 : 350},${dar ? 190 : 34})">`;
    s += P(S, 'M10 22C60 14 200 14 270 22v18C200 34 60 34 10 40Z', { dolgu: 'paper', renk: 'muted', w: 2 });
    [60, 120, 180, 240].forEach((x) => { s += P(S, `M${x - 5} 25l10 10M${x + 5} 25l-10 10`, { renk: 'ink', w: 1.6 }); });
    s += P(S, 'M30 56C90 40 200 40 250 52C236 112 160 140 80 132C40 120 24 86 30 56Z', { dolgu: 'crit-soft', renk: 'crit', w: 2.5 });
    for (let x = 50; x <= 230; x += 18) s += P(S, `M${x} 38l4 6l-4 6l4 6`, { renk: 'warn', w: 1.8 });
    s += P(S, 'M120 48C150 60 176 80 190 112', { renk: 'crit', w: 4 });
    s += S.t(140, 10, 'Esternón (alambres previos)', { a: 'middle', c: 'k' }) + S.t(100, 100, 'VD', { a: 'middle', c: 'k' }) + S.t(196, 128, 'Injerto', { c: 'k', renk: 'crit' });
    s += S.t(258, 52, 'adherencia', { c: 'k b', renk: 'warn' });
    s += P(S, 'M226 150h24v6c3 0 5 3 5 6v34c0 6-5 10-11 10h-12c-6 0-11-4-11-10v-34c0-3 2-6 5-6Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.6 });
    s += S.t(208, 186, 'sangre lista', { a: 'end', c: 'b k', renk: 'crit' });
    return s + '</g>';
  }
  VIZ.kl04b_hazirlik = (el) => SEKIL.adim(el, {
    baslik: 'Cuatro pasos antes de entrar en el quirófano', vb: [640, 300], vbDar: [380, 480], oto: false, hareket: true,
    adimlar: HZ_AD.map((ad, i) => ({ ad, metin: HZ_METIN[i], ciz: (S, t) => [hz0, hz1, hz2, hz3][i](S, t) }))
  });

  /* ---------- 2) kateter yeri ---------- */
  const YOL = {
    rij: ['VYI dcha.', 'Como la vena yugular interna derecha ofrece un trayecto recto hacia la aurícula derecha, se prefiere para la canulación central intraoperatoria; al menos dos vías de ≥16 G, una de ellas en una vena central grande. [[K7 s. 823]][[K7 s. 825]]'],
    lij: ['VYI izq. / VYE', 'Los catéteres colocados por las venas yugulares interna y externa izquierdas avanzan con más dificultad hacia la vena cava superior que los de la yugular interna derecha. [[K7 s. 825]]'],
    ster: ['Separación esternal', 'Tras la separación esternal la arteria subclavia puede quedar comprimida entre la clavícula y la primera costilla, y el valor radial se lee falsamente bajo. [[K7 s. 824]]'],
    isin: ['Recalentamiento tras la CEC', 'Justo después de la CEC, durante el recalentamiento, la apertura de cortocircuitos arteriovenosos en la mano puede hacer que el valor radial sea falsamente bajo. [[K7 s. 824]]'],
    brak: ['Incisión braquial previa', 'La arteria radial del lado con una incisión previa para acceder a la arteria braquial no se usa, porque se asocia con más frecuencia a trombosis y deformación de la onda. [[K7 s. 824]]'],
    greft: ['Injerto radial', 'La arteria radial que se va a extraer como conducto de derivación coronaria no puede usarse para monitorizar la presión. [[K7 s. 824]]'],
    alt: ['Otras arterias', 'También pueden usarse las arterias braquial, femoral y axilar; como respaldo se dispone de un manguito de presión manual o automático. La cánula arterial se coloca en todos los pacientes antes de la inducción o justo después. [[K7 s. 824]]']
  };
  const ART = 'M238 134 C240 112 252 96 272 90 C292 86 304 96 310 120 C316 160 320 210 324 250 C327 280 332 300 338 326';
  function yolCiz(S, t, p) {
    const y = p.y, dar = S.dar;
    let s = `<g transform="translate(${dar ? -18 : 40},0)">`;
    s += damar(S, 'M262 170 L262 345', 'crit', 16);
    s += P(S, 'M110 205 C96 230 100 290 140 318 C176 340 232 336 258 300 C276 272 268 222 240 204 C206 186 140 186 110 205 Z', { dolgu: 'crit-soft', renk: 'crit', w: 2 });
    s += P(S, elips(140, 238, 34, 28), { dolgu: 'basic-soft', renk: 'basic', w: 1.6, op: 0.9 });
    s += damar(S, 'M196 206 C190 170 200 140 226 132 C246 128 262 142 262 172', 'crit', 18);
    s += damar(S, ART, 'crit', 12);
    s += damar(S, 'M150 0 C152 40 156 80 160 112', 'basic', 14) + damar(S, 'M30 112 C80 106 130 106 160 114', 'basic', 13);
    s += damar(S, 'M232 0 C230 40 228 70 228 96', 'basic', 12) + damar(S, 'M330 112 C300 104 262 98 228 98 C206 100 184 110 162 128', 'basic', 13);
    s += damar(S, 'M160 112 C162 140 164 170 160 216', 'basic', 18);
    s += kemik(S, 'M20 72 C60 66 100 74 140 70 C160 68 172 66 178 64', 13) + kemik(S, 'M206 64 C216 66 236 70 270 72 C300 74 330 68 360 72', 13);
    s += kemik(S, 'M206 106 C230 96 262 94 300 104 C320 110 336 122 344 138', 10);
    s += P(S, 'M178 54h28v130h-28Z', { dolgu: 'paper', renk: 'muted', w: 2, op: 0.85 });
    s += ust(S, 146, 18, 'VYI dcha.', { a: 'end' }) + ust(S, 240, 18, 'VYI izq.') + ust(S, 20, 62, 'Clavícula', { renk: 'muted' });
    s += ust(S, 150, 160, 'VCS', { a: 'end' }) + ust(S, 140, 244, 'AD', { a: 'middle', c: 'b k' }) + ust(S, 350, 146, ['1.ª', 'costilla'], { renk: 'muted', lh: 14 });
    s += ust(S, 192, 120, 'Esternón', { a: 'middle', r: -90, renk: 'muted' });
    const yer = { aks: [298, 92, 'Axilar'], bra: [318, 200, 'Braquial'], rad: [336, 318, 'Radial'], fem: [262, 340, 'Femoral ↓'] };
    Object.keys(yer).forEach((k) => {
      const [x, yy, ad] = yer[k], alt = y === 'alt' && k !== 'rad', rad = k === 'rad';
      s += S.daire(x, yy, alt ? 7 : 5, { dolgu: alt ? 'ok' : rad ? 'paper' : 'paper', renk: alt ? 'ok' : rad ? 'crit' : 'muted', w: alt ? 2.5 : 2 });
      s += ust(S, x + (k === 'fem' ? -10 : 10), yy + 5, ad, { a: k === 'fem' ? 'end' : 'start', c: alt ? 'b k' : 'k', renk: alt ? 'ok' : rad ? 'crit' : 'muted' });
    });
    if (y === 'rij') s += S.ok([[150, 0], [152, 40], [156, 80], [160, 114], [162, 170], [158, 226]], { renk: 'accent', w: 4 }) + S.rozet(80, 150, 'vía recta', { dolgu: 'accent-soft', renk: 'accent' });
    if (y === 'lij') s += S.ok([[232, 0], [229, 60], [227, 98], [200, 102], [176, 114], [162, 132], [160, 200]], { renk: 'warn', w: 4 }) + S.daire(170, 120, 14, { dolgu: 'none', renk: 'warn', w: 2.5 }) + S.rozet(80, 150, 'paso difícil', { dolgu: 'warn-soft', renk: 'warn' });
    if (y === 'ster') {
      s += P(S, 'M176 44v-10h-34v20M208 44v-10h34v20', { renk: 'ink', w: 4 }) + S.ok([[170, 26], [130, 26]], { renk: 'ink', w: 2 }) + S.ok([[214, 26], [254, 26]], { renk: 'ink', w: 2 });
      s += S.daire(276, 90, 14, { dolgu: 'none', renk: 'crit', w: 3 }) + S.ok([[276, 56], [276, 74]], { renk: 'crit', w: 2.5 }) + ust(S, 284, 54, 'compresión', { c: 'b k', renk: 'crit' });
    }
    if (y === 'isin') {
      s += P(S, 'M338 326 C352 320 356 334 348 340 C340 346 330 340 338 326', { renk: 'warn', w: 3 }) + P(S, 'M350 300 C356 314 360 326 356 344', { renk: 'basic', w: 4 });
      s += S.akis([[338, 326], [352, 322], [354, 334], [348, 340]], t, { renk: 'warn', n: 3, r: 2.5, hiz: 0.5 }) + ust(S, 330, 296, 'shunt AV', { a: 'end', c: 'b k', renk: 'warn' });
    }
    if (y === 'brak') {
      s += P(S, 'M300 192 l34 16', { renk: 'crit', w: 3, kesik: '5 3' }) + ust(S, 336, 222, 'corte previo', { c: 'b k', renk: 'crit' });
      s += P(S, 'M326 300 l18 18 M344 300 l-18 18', { renk: 'crit', w: 3 });
    }
    if (y === 'greft') s += P(S, 'M324 250 C327 280 332 300 338 326', { renk: 'warn', w: 7, kesik: '6 4' }) + ust(S, 318, 268, ['Se extraerá', 'para injerto'], { a: 'end', c: 'b k', renk: 'warn', lh: 14 });
    if (y === 'alt') s += `<g transform="rotate(-84 318 160)">${P(S, 'M300 150h36v20h-36Z', { dolgu: 'ok-soft', renk: 'ok', w: 2 })}</g>` + ust(S, 300, 166, 'manguito', { a: 'end', c: 'b k', renk: 'ok' });
    s += '</g>';
    /* radial ve merkezi basınç izi */
    if (['ster', 'isin', 'brak', 'alt'].includes(y)) {
      const x0 = dar ? 20 : 470, x1 = dar ? 360 : 630, y0 = dar ? 372 : 92;
      s += P(S, `M${x0 - 8} ${y0 - 34}H${x1 + 4}V${y0 + 92}H${x0 - 8}Z`, { dolgu: 'paper', renk: 'line', w: 1.2 });
      const rA = y === 'ster' || y === 'isin' ? 0.55 : 1, damp = y === 'brak';
      s += S.t(x0, y0 - 16, 'Central (aórtica)', { c: 'k b', renk: 'ink' }) + iz(S, x0, x1, y0 + 20, 26, 'ink', artF, t);
      const f = damp ? (u) => 0.45 * sin((u % 1) * 2 * PI) * 0.6 : artF;
      s += S.t(x0, y0 + 44, y === 'alt' ? 'Braquial / femoral' : 'Radial', { c: 'k b', renk: 'crit' }) + iz(S, x0, x1, y0 + 80, 26 * rA, 'crit', f, t);
      if (rA < 1) s += S.t(x1 - 2, y0 + 44, 'falsamente baja', { a: 'end', c: 'k b', renk: 'crit' });
      if (damp) s += S.t(x1 - 2, y0 + 44, 'onda deformada', { a: 'end', c: 'k b', renk: 'crit' });
    }
    return s;
  }
  VIZ.kl04b_yol = (el) => SEKIL.sahne(el, {
    baslik: 'Elegir vía de acceso', vb: [640, 350], vbDar: [380, 470], hareket: true,
    secenek: { id: 'y', ad: 'Lugar del catéter', liste: Object.keys(YOL).map((d) => ({ d, ad: YOL[d][0] })) },
    ciz: yolCiz,
    metin: (p) => YOL[p.y][1]
  });

  /* ---------- 3) kayan PA kateteri ---------- */
  const PA_R = (x) => 22 - 19 * Math.pow(Math.max(0, Math.min(1, (x - 214) / 406)), 0.7);
  const PA_X = (r) => 214 + 406 * Math.pow(Math.max(0, Math.min(1, (22 - r) / 19)), 1 / 0.7);
  function paAgac(S) {
    const ust = [], alt = [];
    for (let x = 214; x <= 620; x += 6) { ust.push([x, 100 - PA_R(x)]); alt.push([x, 100 + PA_R(x)]); }
    let s = '';
    [[330, -1, 62], [330, 1, 58], [440, -1, 44], [440, 1, 40], [530, -1, 30], [530, 1, 28]].forEach(([x0, yon, uz]) => {
      const r0 = PA_R(x0) * 0.75, x1 = x0 + uz * 1.4, y1 = 100 + yon * uz;
      s += P(S, `M${x0 - r0} ${100 + yon * PA_R(x0) * 0.6}L${x1} ${y1 - 1.5}L${x1} ${y1 + 1.5}L${x0 + r0} ${100 + yon * PA_R(x0) * 0.6}Z`, { dolgu: 'basic-soft', renk: 'basic', w: 1.5 });
    });
    s += P(S, 'M' + ust.map((q) => q.join(' ')).join('L') + 'L' + alt.reverse().map((q) => q.join(' ')).join('L') + 'Z', { dolgu: 'basic-soft', renk: 'basic', w: 2 });
    return s;
  }
  function pakCiz(S, t, p) {
    const dar = S.dar, k = dar ? 0.56 : 1, ox = dar ? 12 : 10, oy = dar ? 20 : 30, kpb = p.d === 'kpb';
    const X = (x) => ox + x * k, Y = (y) => oy + y * k;
    const rb = 13 * Math.cbrt(p.v / 1.5), xt0 = PA_X(rb), xt = Math.min(612, kpb ? xt0 + 46 : xt0);
    let s = `<g transform="translate(${ox},${oy}) scale(${k})">`;
    s += damar(S, 'M58 -30 C60 10 62 40 66 66', 'basic', 26);
    s += P(S, 'M40 60 C10 70 8 140 40 160 C70 176 110 160 116 130 C120 96 100 62 70 56 Z', { dolgu: 'basic-soft', renk: 'basic', w: 2 });
    s += P(S, 'M116 112 C128 172 170 204 214 188 C240 172 238 124 220 96 C200 78 150 86 116 112 Z', { dolgu: 'basic-soft', renk: 'basic', w: 3 });
    s += paAgac(S);
    s += P(S, 'M114 112 l8 10 M114 130 l8 -10', { renk: 'muted', w: 2 }) + P(S, 'M212 88 l8 6 M212 112 l8 -6', { renk: 'muted', w: 2 });
    const kat = `M58 -30 C60 20 56 90 70 120 C84 160 150 180 196 150 C212 136 214 104 238 100 L${xt} 100`;
    if (kpb) s += P(S, `M58 -30 C60 20 56 90 70 120 C84 160 150 180 196 150 C212 136 214 104 238 100 L${xt - 46} 100`, { renk: 'ok', w: 3, kesik: '6 4' });
    s += P(S, kat, { renk: 'accent', w: 3.5 });
    if (kpb) s += P(S, elips(xt + 2, 100, 4, 3), { dolgu: 'accent-soft', renk: 'accent', w: 1.5 });
    else s += P(S, elips(xt + rb * 0.4, 100, rb * 1.1, rb), { dolgu: 'accent-soft', renk: 'accent', w: 2, op: 0.9 });
    s += '</g>';
    s += ust(S, X(84), Y(0), 'VCS', { c: 'k m' }) + ust(S, X(50), Y(186), dar ? 'AD' : 'AD', { a: 'middle' }) + ust(S, X(184), Y(212), dar ? 'VD' : 'VD', { a: 'middle' });
    s += ust(S, X(300), Y(60), dar ? 'AP' : 'Arteria pulmonar', { a: 'middle' }) + ust(S, X(xt), dar ? Y(100) + rb * k + 20 : Y(100) - rb * k - 8, kpb ? 'balón vacío' : 'balón ' + S.f(p.v).replace('.', ',') + ' mL', { a: 'middle', c: 'b k', renk: 'accent' });
    if (kpb) s += S.ok([[X(xt), Y(150)], [X(xt - 46), Y(150)]], { renk: 'ok', w: 2.5 }) + ust(S, X(xt - 23), Y(150) + 20, 'retirar 2–3 cm', { a: 'middle', c: 'b k', renk: 'ok' });
    let yazi, dolgu, renk;
    if (p.v < 1.5) { yazi = 'Retirar más'; dolgu = 'crit-soft'; renk = 'crit'; }
    else if (!kpb) { yazi = 'Posición aceptable'; dolgu = 'ok-soft'; renk = 'ok'; }
    else { yazi = 'Enclavamiento espontáneo: retirar e inflar despacio'; dolgu = 'warn-soft'; renk = 'warn'; }
    return s + S.rozet(S.w / 2, dar ? 196 : 262, yazi, { dolgu, renk });
  }
  VIZ.kl04b_pak = (el) => SEKIL.sahne(el, {
    baslik: 'Migración del CAP en la CEC', vb: [640, 290], vbDar: [380, 220],
    secenek: { id: 'd', ad: 'Tiempo', liste: [{ d: 'once', ad: 'Antes de la CEC' }, { d: 'kpb', ad: 'Durante la CEC' }] },
    param: [{ id: 'v', ad: 'Volumen del balón con el que se enclava', min: 0.25, max: 1.5, adim: 0.25, deger: 1.5, birim: 'mL' }],
    ciz: pakCiz,
    metin: (p) => p.v < 1.5
      ? 'Si el catéter se enclava con menos de 1,5 mL de aire, su punta ha avanzado a una rama más pequeña y distal y debe retirarse aún más; inflar el balón en un catéter enclavado espontáneamente puede romper la arteria pulmonar y causar una hemorragia mortal. [[K7 s. 825]]'
      : p.d === 'once'
        ? 'Si el balón se enclava con al menos 1,5 mL de aire, la posición es aceptable; la presión de enclavamiento refleja la presión de llenado del ventrículo izquierdo. [[K7 s. 824–825]]'
        : 'Durante la CEC el catéter migra distalmente y puede enclavarse sin inflar el balón; se retira de forma rutinaria 2–3 cm y después se infla el balón lentamente. [[K7 s. 825]]'
  });

  /* ---------- 4) sıcaklık ölçüm yeri: KPB boyunca şematik eğriler ---------- */
  const ISI = [
    ['naz', 'Nasofaringe / tímpano', 'basic', 0.045, 'Las sondas nasofaríngea y timpánica pueden dar el valor más cercano a la temperatura cerebral. [[K7 s. 826]]'],
    ['oes', 'Esófago', 'ok', 0.055, 'La temperatura esofágica representa la temperatura central. [[K7 s. 826]]'],
    ['pa', 'Arteria pulmonar', 'clin', 0.018, 'La temperatura de la arteria pulmonar estima con precisión la temperatura de la sangre; sin enfriamiento ni calentamiento activos debe ser igual a la temperatura central, y durante el enfriamiento y el calentamiento se separa de ella. [[K7 s. 826]]'],
    ['mio', 'Miocardio', 'crit', 0, 'Mientras se administra la cardioplejía, la temperatura del miocardio suele medirse directamente. [[K7 s. 826]]'],
    ['mes', 'Vejiga / recto', 'warn', 0.13, 'Durante el enfriamiento y el calentamiento, los valores de la vejiga y del recto representan la temperatura corporal media; por eso van por detrás de la temperatura central. [[K7 s. 826]]'],
    ['mesA', 'Vejiga, diuresis baja', 'warn', 0.28, 'La temperatura vesical también se usa como medida de la temperatura central, pero cuando disminuye el flujo de orina puede no seguirla bien. [[K7 s. 825–826]]']
  ];
  const FAZ = [0, 0.14, 0.42, 0.58, 0.86, 1];
  const hedef = (u) => (u < FAZ[1] || u >= FAZ[3] ? 1 : 0.08);
  const ISI_E = {};
  ISI.forEach(([id, , , tau]) => {
    if (!tau) return;
    const a = []; let v = 1;
    for (let i = 0; i <= 400; i++) { const u = i / 400; v += (hedef(u) - v) * Math.min(1, (1 / 400) / tau); a.push(v); }
    ISI_E[id] = a;
  });
  function isiCiz(S, t, p) {
    const dar = S.dar, X0 = dar ? 46 : 70, X1 = dar ? 366 : 470, Y0 = 46, Y1 = 236;
    const X = (u) => X0 + u * (X1 - X0), Y = (v) => Y1 - v * (Y1 - Y0) * 0.92;
    let s = P(S, `M${X(FAZ[1])} ${Y0 - 10}H${X(FAZ[4])}V${Y1}H${X(FAZ[1])}Z`, { dolgu: 'chip', op: 0.6, w: 0 });
    s += S.cizgi([[X0, Y0 - 16], [X0, Y1], [X1, Y1]], { renk: 'ink', w: 1.6 }) + S.t(X0 - 8, Y0, 'caliente', { a: 'end', c: 'k m' }) + S.t(X0 - 8, Y1 - 4, 'frío', { a: 'end', c: 'k m' });
    const ad = dar ? ['', 'enfriamiento', '', 'calentamiento', ''] : ['Antes de CEC', 'Enfriamiento', 'Hipotermia', 'Recalentamiento', 'Tras la CEC'];
    ad.forEach((a, k) => { if (a) s += S.t((X(FAZ[k]) + X(FAZ[k + 1])) / 2, Y1 + 20, a, { a: 'middle', c: 'k m' }); });
    s += S.t((X(FAZ[1]) + X(FAZ[4])) / 2, Y0 - 18, 'Circulación extracorpórea', { a: 'middle', c: 'b k', renk: 'muted' });
    if (p.s === 'mio') s += P(S, `M${X(0.2)} ${Y0}H${X(0.62)}V${Y1}H${X(0.2)}Z`, { dolgu: 'crit-soft', op: 0.55, w: 0 }) + S.t((X(0.2) + X(0.62)) / 2, Y0 + 18, 'cardioplejía', { a: 'middle', c: 'b k', renk: 'crit' });
    const u = RM ? 0.5 : (t % 12) / 12, iu = Math.round(u * 400);
    s += S.cizgi([[X(u), Y0 - 8], [X(u), Y1]], { renk: 'accent', w: 1.2, kesik: true });
    ISI.forEach(([id, , renk]) => {
      const a = ISI_E[id]; if (!a) return;
      const on = p.s === id || (p.s === 'mio' && id === 'pa');
      const q = a.filter((_, i) => i % 4 === 0).map((v, i) => [X(i * 4 / 400), Y(v)]);
      s += P(S, S.d(q), { renk, w: on ? 3.5 : 1.8, op: on ? 1 : 0.35, kesik: id === 'mesA' ? '6 5' : '' });
      s += S.daire(X(u), Y(a[iu]), on ? 6 : 4, { dolgu: renk, renk: 'paper', w: 1.5 });
    });
    /* lejant */
    const lx = dar ? 14 : 492, ly = dar ? 280 : 52, dy = dar ? 24 : 30;
    ISI.forEach(([id, ad2, renk], k) => {
      const on = p.s === id, x = dar ? lx + (k % 2) * 180 : lx, y = dar ? ly + Math.floor(k / 2) * dy : ly + k * dy;
      s += id === 'mio' ? P(S, `M${x} ${y - 9}h22v12h-22Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1 }) : S.cizgi([[x, y - 4], [x + 22, y - 4]], { renk, w: on ? 4 : 2.5, kesik: id === 'mesA' });
      s += S.t(x + 28, y + 1, ad2, { c: on ? 'k b' : 'k', renk: on ? 'ink' : 'muted' });
    });
    return s;
  }
  VIZ.kl04b_isi = (el) => SEKIL.sahne(el, {
    baslik: 'Elegir dónde medir la temperatura', vb: [640, 270], vbDar: [380, 360], hareket: true, sure: 12,
    secenek: { id: 's', ad: 'Lugar de medición', liste: ISI.map(([d, ad]) => ({ d, ad })) },
    ciz: isiCiz,
    metin: (p) => ISI.find((z) => z[0] === p.s)[4]
  });

  /* ---------- 5) TEE probu ---------- */
  VIZ.kl04b_prob = (el) => SEKIL.cizim(el, {
    baslik: 'Punta distal de la sonda de ETE', giris: 'Pulse un número o un nombre. [[K7 s. 830]]',
    gorunumler: [{ ad: 'Vista lateral', resim: '../img/klinik/04b-tee.webp', en: 1024, boy: 342, noktalar: [
      { x: 300, y: 250, ad: 'Cuerpo (rotación)', metin: 'El cuerpo de la sonda se gira en sentido horario o antihorario para optimizar la imagen de las estructuras. [[K7 s. 830]]' },
      { x: 790, y: 172, ad: 'Parte flexible', metin: 'Al flexionar la punta hacia delante/arriba (anteflexión) o hacia atrás (retroflexión), desde la misma posición se obtienen imágenes distintas. [[K7 s. 830]]' },
      { x: 935, y: 90, ad: 'Cara del transductor (multiplano)', metin: 'El ángulo del haz se cambia entre 0° y 180°; en la figura del libro el ángulo aparece en la esquina superior izquierda de cada imagen. [[K7 s. 830]]' },
      { x: 120, y: 252, ad: 'Posición en el esófago', metin: 'La sonda se avanza a las posiciones esofágica superior, mesoesofágica y transgástrica, y se obtienen imágenes en los planos transversal, sagital e intermedios. [[K7 s. 827]]' }
    ] }]
  });

  /* ---------- 6) düzey ve açıya göre kesit ---------- */
  const KES_D = {
    ue: ['Esófago superior', [232, 54], 196, [[232, -10], [232, 54]]],
    ume: ['Esófago medio (superior)', [232, 112], 182, [[232, -10], [232, 112]]],
    lme: ['Esófago medio (inferior)', [232, 152], 178, [[232, -10], [232, 152]]],
    tg: ['Transgástrico', [196, 282], 236, [[232, -10], [232, 228], [222, 256], [196, 282]]],
    dtg: ['Transgástrico profundo', [152, 306], 262, [[232, -10], [232, 228], [222, 256], [190, 290], [152, 306]]]
  };
  const AYRI = ['El libro no da un plano propio', 'para este ángulo'];
  function kesitBul(d, a) {
    if (d === 'ue') return { g: 'ark', ad: ['Cayado y aorta descendente'], m: 'Desde el esófago superior se ven el cayado y la aorta descendente en eje largo y en eje corto; las estructuras de la vía aérea impiden ver todo el cayado. [[K7 s. 838–839]]' };
    if (d === 'dtg') return { g: 'dop', ad: ['Doppler valvular aórtico'], m: 'El flujo a través de la válvula aórtica debe medirse con Doppler desde la vista transgástrica profunda, mirando hacia arriba; en el ejemplo del libro, en la estenosis aórtica grave la velocidad máxima es de 409 cm/s y el gradiente de 66,9 mmHg. [[K7 s. 831]][[K7 s. 833]]' };
    if (d === 'tg') {
      const m = 'Desde el nivel esofágico inferior/transgástrico se mira hacia arriba, al ventrículo izquierdo, a la altura de los músculos papilares; esta vista de eje corto incluye a la vez los territorios de las tres arterias coronarias. [[K7 s. 831]][[K7 s. 836]]';
      return a <= 20 ? { g: 'sax', ad: ['Eje corto a nivel papilar'], m } : { g: '2c', ad: ['Eje largo de dos cámaras'], m: 'Desde el nivel transgástrico se obtienen, además del eje corto a nivel de los músculos papilares, el eje largo de dos cámaras y la vista transgástrica profunda. [[K7 s. 829]]' };
    }
    if (d === 'ume') {
      if (a >= 40 && a <= 60) return { g: 'avsax', ad: ['Válvula aórtica en eje corto'], m: 'En este rango suelen verse a la vez las tres valvas de la válvula aórtica. [[K7 s. 831–832]]' };
      if (a >= 110 && a <= 130) return { g: 'avlax', ad: ['Válvula aórtica en eje largo', '/ aorta ascendente'], m: 'Se ven con claridad el tracto de salida del ventrículo izquierdo, la válvula aórtica y la aorta ascendente; la aorta ascendente se observa con anteflexión a nivel de la válvula aórtica. [[K7 s. 832]][[K7 s. 839]]' };
      return { g: 'yok', ad: AYRI, m: 'Desde este nivel se obtienen el eje corto y el eje largo de la válvula aórtica, el eje largo de la aorta ascendente y la vista bicava; el libro da para la válvula aórtica los rangos de 40–60° y 110–130°. [[K7 s. 828]][[K7 s. 831]]' };
    }
    if (a === 0) return { g: '4c', ad: ['Cuatro cámaras'], m: 'Se ven a la vez las aurículas derecha e izquierda y los ventrículos; es una de las dos vistas más usadas para la monitorización. También desde aquí se obtiene el corte de 0° de la válvula mitral. [[K7 s. 827]][[K7 s. 830]][[K7 s. 835]]' };
    if (a >= 55 && a <= 65) return { g: 'mv', ad: ['Comisural mitral'], m: 'La vista comisural, a unos 60°, es especialmente útil porque corta muchos segmentos de la válvula mitral. [[K7 s. 831]]' };
    const mit = 'Desde el esófago medio el aparato valvular mitral se explora en el intervalo de 0–180°, con y sin color; los cortes de ejemplo del libro son 0°, 71° y 142°. [[K7 s. 831]][[K7 s. 835]]';
    if (a >= 70 && a <= 75) return { g: 'mv', ad: ['Válvula mitral', '(corte de ejemplo 71°)'], m: mit };
    if (a >= 140 && a <= 145) return { g: 'mvlax', ad: ['Válvula mitral', '(corte de ejemplo 142°)'], m: mit };
    return { g: 'yok', ad: AYRI, m: 'Desde este nivel se obtienen las vistas de cuatro cámaras, dos cámaras, comisural mitral, eje largo del ventrículo izquierdo y seno coronario; la válvula mitral se explora en el intervalo de 0–180°. [[K7 s. 829]][[K7 s. 831]]' };
  }
  /* sagittal kesit (önü solda), yerel 300×330 */
  function sagittal(S, ozofagusOn) {
    let s = P(S, 'M6 250 C80 236 160 236 300 246', { renk: 'muted', w: 3 });
    s += P(S, 'M200 258 C240 252 270 272 264 300 C256 328 200 334 158 324 C118 314 110 292 128 278 C150 262 176 262 200 258 Z', { dolgu: 'chip', renk: 'muted', w: 1.8 });
    s += damar(S, 'M150 150 C140 110 140 72 160 48 C182 22 236 18 256 42 C266 56 268 80 268 110 L268 246', 'crit', 18);
    s += P(S, 'M150 104 C120 100 70 110 50 150 C34 186 40 226 62 246 C100 258 160 252 196 236 C222 222 228 190 224 160 C222 130 200 108 172 104 Z', { dolgu: 'crit-soft', renk: 'crit', w: 2 });
    s += P(S, 'M174 110 C200 112 220 130 222 156 C210 166 188 166 172 156 C164 140 164 122 174 110 Z', { dolgu: 'paper', renk: 'crit', w: 1.4 });
    s += P(S, 'M118 166 C150 160 180 172 188 196 C176 226 130 236 94 232 C82 210 92 180 118 166 Z', { dolgu: 'paper', renk: 'crit', w: 1.4 });
    s += P(S, 'M62 160 C72 140 96 128 114 132 C108 160 92 192 78 224 C60 214 52 186 62 160 Z', { dolgu: 'paper', renk: 'crit', w: 1.4 });
    s += damar(S, 'M100 134 C104 102 120 88 140 86', 'basic', 13);
    s += boru(S, 'M232 -10 L232 228 C232 246 226 256 206 266', 'muted', 'chip', 22);
    if (ozofagusOn) s += S.t(282, 178, 'Esófago', { a: 'middle', c: 'k', renk: 'muted', r: 90 });
    return s + S.t(194, 140, 'AI', { a: 'middle', c: 'k b' }) + S.t(140, 205, 'VI', { a: 'middle', c: 'k b' }) + S.t(86, 186, 'VD', { a: 'middle', c: 'k' }) + S.t(196, 302, 'Estómago', { a: 'middle', c: 'k m' }) + S.t(200, 14, 'Aorta', { a: 'middle', c: 'k', renk: 'crit' });
  }
  const prob = (S, yol, tip, yon) => S.cizgi(yol, { renk: 'ink', w: 5 }) + `<g transform="rotate(${yon} ${tip[0]} ${tip[1]})">${P(S, `M${tip[0] - 6} ${tip[1] - 7}h12a7 7 0 0 1 0 14h-12Z`, { dolgu: 'ink', renk: 'ink', w: 1 })}</g>`;
  /* eko görüntüleri: tepe (0,0), aşağı doğru derinlik 170 */
  function ekoIc(S, g, mv) {
    const E = (cx, cy, rx, ry) => dv(S, elips(cx, cy, rx, ry), 3.5);
    if (g === '4c') return E(24, 40, 26, 20) + E(-30, 46, 22, 18) + dv(S, 'M2 64 C-10 100 4 150 26 158 C52 150 60 100 46 64') + dv(S, 'M-6 64 C-30 80 -50 130 -40 150 C-24 156 -10 140 -2 110') + ek(S, 24, 45, 'AI') + ek(S, -30, 51, 'AD') + ek(S, 28, 120, 'VI') + ek(S, -32, 118, 'VD');
    if (g === 'sax') return dv(S, elips(0, 96, 56, 52), 10) + dv(S, elips(-20, 112, 8, 7), 6) + dv(S, elips(18, 114, 8, 7), 6) + ek(S, 0, 90, 'VI');
    if (g === '2c') return E(0, 34, 26, 18) + dv(S, 'M-24 56 C-30 110 -10 158 2 160 C16 158 34 110 26 56') + dv(S, 'M-20 54 l14 6 M20 54 l-14 6', 3) + ek(S, 0, 39, 'AI') + ek(S, 2, 116, 'VI');
    if (g === 'avsax') return E(0, 30, 30, 16) + E(-62, 76, 22, 18) + dv(S, elips(0, 86, 26, 26), 4) + dv(S, 'M0 86 L0 60 M0 86 L-22 99 M0 86 L22 99', 2.5) + dv(S, 'M-52 108 C-30 140 30 140 52 108', 8) + ek(S, 0, 35, 'AI') + ek(S, 0, 128, 'TSVD') + ek(S, -62, 81, 'AD');
    if (g === 'avlax') return E(-8, 30, 30, 16) + dv(S, 'M-70 150 C-60 100 -30 70 0 70 M-70 110 C-50 90 -20 92 -4 98') + dv(S, 'M0 70 L80 104 M-4 98 L76 132') + dv(S, 'M-2 72 l10 10 M-4 96 l10 -8', 2.5) + ek(S, -8, 35, 'AI') + ek(S, -50, 140, 'VI') + ek(S, 50, 112, 'Aorta');
    if (g === 'ark') return dv(S, 'M-80 52 C-30 40 30 40 80 52') + dv(S, 'M-80 92 C-30 80 30 80 80 92') + ek(S, 0, 72, 'Aorta');
    if (g === 'mv' || g === 'mvlax') {
      let s = E(0, 32, 34, 18) + dv(S, 'M-44 62 C-50 110 -20 160 0 160 C30 160 50 110 44 62') + dv(S, 'M-40 60 L-6 72 M40 60 L6 72', 3) + ek(S, 0, 37, 'AI') + ek(S, 0, 120, 'VI');
      if (g === 'mvlax') s += dv(S, 'M40 70 L90 100 M44 96 L90 126', 3) + ek(S, 76, 92, 'Aorta');
      return s;
    }
    return P(S, yelpazeD(0, 0, 150, 90, 34), { renk: 'paper', w: 1.5, kesik: '5 4', op: 0.6 }) + S.t(0, 100, '—', { a: 'middle', c: 'b', renk: 'paper' });
  }
  function dopler(S, x, y, w, h, t) {
    const b = y + 20, sk = (v) => b + (v / 500) * (h - 34);
    let s = P(S, `M${x} ${y}h${w}v${h}h${-w}Z`, { dolgu: 'ink', renk: 'line', w: 1.2, op: 0.9 }) + S.cizgi([[x, b], [x + w, b]], { renk: 'paper', w: 1 });
    [0, 200, 400].forEach((v) => { s += S.t(x + w - 4, sk(v) + 4, v ? '−' + v / 100 + ' m/s' : '0', { a: 'end', c: 'k', renk: 'paper' }); });
    const per = (w - 60) / 2, u = RM ? 0 : (t * 0.25) % 1;
    for (let k = 0; k < 2; k++) {
      const x0 = x + 10 + k * per, q = [[x0, b]];
      for (let i = 0; i <= 20; i++) { const f = i / 20; q.push([x0 + f * per * 0.55, sk(409 * Math.pow(sin(PI * Math.pow(f, 0.8)), 1.2))]); }
      q.push([x0 + per * 0.6, b]);
      s += S.cizgi(q, { renk: 'paper', dolgu: 'paper', w: 1.5 });
    }
    s += S.cizgi([[x + 6, sk(409)], [x + w - 70, sk(409)]], { renk: 'accent', w: 1.2, kesik: true }) + S.t(x + 8, sk(409) + 18, '409 cm/s → 66,9 mmHg', { c: 'k b', renk: 'accent' });
    return s + S.cizgi([[x + 10 + u * (w - 60), y + 4], [x + 10 + u * (w - 60), y + h - 4]], { renk: 'ok', w: 1.2 });
  }
  function kesitCiz(S, t, p) {
    const [dad, tip, yon, yol] = KES_D[p.d], k = kesitBul(p.d, p.a), dar = S.dar;
    let s = `<g transform="translate(${dar ? 30 : 10},${dar ? 6 : 14})">` + sagittal(S, true);
    s += yelpaze(S, tip[0], tip[1], 170, yon, 32) + prob(S, yol, tip, yon);
    s += '</g>';
    const ex = dar ? 190 : 470, ey = dar ? 352 : 24, R = dar ? 160 : 176;
    s += k.g === 'dop' ? dopler(S, ex - 140, ey + 4, 290, R - 10, t) : EKO(S, ex, ey, R, ekoIc(S, k.g));
    const ty = ey + R + 26;
    s += S.t(ex, ty, k.ad.join(' '), { a: 'middle', c: 'b', renk: k.g === 'yok' ? 'muted' : 'accent' });
    const gx = dar ? 300 : 590, gy = dar ? ty + 66 : ty + 62, r = 34;
    const pts = []; for (let i = 0; i <= 24; i++) { const an = PI * i / 24; pts.push([gx - r * cos(an), gy - r * sin(an)]); }
    s += S.cizgi(pts, { renk: 'muted', w: 2 });
    const an = p.a * PI / 180;
    s += S.cizgi([[gx, gy], [gx - (r - 4) * cos(an), gy - (r - 4) * sin(an)]], { renk: 'accent', w: 3.5 }) + S.daire(gx, gy, 4, { dolgu: 'accent', renk: 'paper' });
    s += S.t(gx, gy + 18, p.a + '°', { a: 'middle', c: 'b k' });
    s += S.t(dar ? 20 : ex - 150, gy - 6, dad, { c: 'k' }) + S.t(dar ? 20 : ex - 150, gy + 16, 'ángulo del haz ' + p.a + '°', { c: 'k m' });
    return s;
  }
  VIZ.kl04b_kesit = (el) => SEKIL.sahne(el, {
    baslik: 'Plano según nivel y ángulo', vb: [640, 340], vbDar: [380, 620], hareket: true,
    secenek: { id: 'd', ad: 'Nivel de la sonda', liste: [['ue', 'Esófago superior'], ['ume', 'Esófago medio (superior)'], ['lme', 'Esófago medio (inferior)'], ['tg', 'Transgástrico'], ['dtg', 'Transgástrico profundo']].map(([d, ad]) => ({ d, ad })) },
    param: [{ id: 'a', ad: 'Ángulo del haz', min: 0, max: 180, adim: 5, deger: 0, birim: '°' }],
    ciz: kesitCiz,
    metin: (p) => kesitBul(p.d, p.a).m
  });

  /* ---------- 7) mitral kapak: yukarıdan görünüm + dönen kesit düzlemi ---------- */
  const MIT = {
    iki: 'La valva posterior tiene tres segmentos, llamados P1, P2 y P3; la valva anterior suele dividirse en las regiones A1 y A2. La válvula mitral es adyacente a la válvula aórtica y a la arteria coronaria circunfleja izquierda. [[K7 s. 834]]',
    uc: 'La valva posterior tiene tres segmentos, llamados P1, P2 y P3; en algunas clasificaciones la valva anterior se divide en las áreas A1, A2 y A3, que corresponden a las regiones posteriores opuestas. La válvula mitral es adyacente a la válvula aórtica y a la arteria coronaria circunfleja izquierda. [[K7 s. 834]]'
  };
  function mitGeo(S) {
    const dar = S.dar, cx = dar ? 190 : 225, cy = dar ? 196 : 200, rx = dar ? 150 : 165, ry = dar ? 92 : 100;
    const yb = (x) => cy + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
    const yt = (x) => cy - 0.8 * ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
    const yc = (x) => Math.min(yb(x), cy + 12 + 24 * (1 - ((x - cx) / (0.92 * rx)) ** 2));
    return { cx, cy, rx, ry, yb, yt, yc };
  }
  function mitBolge(G, x, y, uc) {
    if (y < G.yt(x) || y > G.yb(x)) return null;
    const i = x < G.cx - G.rx / 3 ? 0 : x > G.cx + G.rx / 3 ? 2 : 1;
    if (y > G.yc(x)) return 'P' + (i + 1);
    if (uc) return 'A' + (i + 1);
    return x < G.cx ? 'A1' : 'A2';
  }
  function mitKesit(G, a, uc) {
    const ph = (a - 60) * PI / 180, px = G.cx, py = G.cy + 20, dx = cos(ph), dy = -sin(ph);
    const sira = []; let ilk = null, son = null;
    for (let u = -260; u <= 260; u += 2) {
      const x = px + u * dx, y = py + u * dy, b = mitBolge(G, x, y, uc);
      if (!b) continue;
      if (ilk === null) ilk = u; son = u;
      if (sira[sira.length - 1] !== b) sira.push(b);
    }
    return { sira, a: [px + ilk * dx, py + ilk * dy], b: [px + son * dx, py + son * dy], px, py, dx, dy };
  }
  function mitCiz(S, t, p) {
    const G = mitGeo(S), uc = p.s === 'uc', { cx, cy, rx } = G, K = mitKesit(G, p.a, uc), dar = S.dar;
    const xs = (x0, x1, f) => { const q = []; for (let k = 0; k <= 14; k++) { const x = x0 + (x1 - x0) * k / 14; q.push([x, f(x)]); } return q; };
    const poli = (q) => 'M' + q.map((z) => z[0].toFixed(1) + ' ' + z[1].toFixed(1)).join('L') + 'Z';
    let s = '';
    const avx = cx + 18, avy = G.yt(avx) - 36;
    s += P(S, elips(avx, avy, 38, 34), { dolgu: 'paper', renk: 'ink', w: 2 });
    s += P(S, `M${avx} ${avy}L${avx} ${avy - 32}M${avx} ${avy}L${avx - 29} ${avy + 17}M${avx} ${avy}L${avx + 29} ${avy + 17}`, { renk: 'ink', w: 1.6 });
    s += S.t(avx + 46, avy - 14, 'Válvula aórtica', { c: 'b k' });
    const PB = [cx - rx, cx - rx / 3, cx + rx / 3, cx + rx], AB = uc ? PB : [cx - rx, cx, cx + rx];
    for (let i = 0; i < 3; i++) {
      const ad = 'P' + (i + 1), on = K.sira.includes(ad);
      s += P(S, poli(xs(PB[i], PB[i + 1], G.yc).concat(xs(PB[i + 1], PB[i], G.yb))), { dolgu: on ? 'accent-soft' : 'clin-soft', renk: on ? 'accent' : 'clin', w: on ? 2.5 : 1.6 });
      s += S.t((PB[i] + PB[i + 1]) / 2, G.yb((PB[i] + PB[i + 1]) / 2) - 20, ad, { a: 'middle', c: 'b' });
    }
    for (let i = 0; i < AB.length - 1; i++) {
      const ad = 'A' + (i + 1), on = K.sira.includes(ad);
      s += P(S, poli(xs(AB[i], AB[i + 1], G.yt).concat(xs(AB[i + 1], AB[i], G.yc))), { dolgu: on ? 'accent-soft' : 'basic-soft', renk: on ? 'accent' : 'basic', w: on ? 2.5 : 1.6 });
      s += S.t((AB[i] + AB[i + 1]) / 2, cy - 18, ad, { a: 'middle', c: 'b' });
    }
    s += S.cizgi(xs(cx - rx * 0.97, cx + rx * 0.97, G.yc), { renk: 'ink', w: 2.5 });
    const sc = []; for (let k = 0; k <= 16; k++) { const f = PI * (1.06 - 0.42 * k / 16); sc.push([cx + 1.1 * rx * cos(f), cy + (sin(f) < 0 ? 0.88 : 1.1) * G.ry * sin(f)]); }
    s += damar(S, S.d(sc), 'crit', 9);
    s += S.t(sc[16][0] - 6, sc[16][1] + 24, 'A. circunfleja izq.', { a: 'middle', c: 'b k', renk: 'crit' });
    if (!dar) s += S.t(cx - rx - 10, cy - 30, 'anterior', { a: 'end', c: 'k m' }) + S.t(cx - rx - 10, cy + 50, 'posterior', { a: 'end', c: 'k m' });
    /* kesit düzlemi */
    s += S.cizgi([ [K.px - 250 * K.dx, K.py - 250 * K.dy], [K.px + 250 * K.dx, K.py + 250 * K.dy]], { renk: 'accent', w: 1, kesik: true, soluk: true });
    if (K.sira.length) s += S.cizgi([K.a, K.b], { renk: 'accent', w: 3.5 });
    /* yan panel */
    const gx = dar ? 76 : 540, gy = dar ? 410 : 140, r = 44;
    const pts = []; for (let i = 0; i <= 24; i++) { const an = PI * i / 24; pts.push([gx - r * cos(an), gy - r * sin(an)]); }
    s += S.cizgi(pts, { renk: 'muted', w: 2 });
    [0, 71, 142].forEach((d) => { const an = d * PI / 180; s += S.daire(gx - r * cos(an), gy - r * sin(an), 3.5, { dolgu: 'ink', renk: 'paper', w: 1 }); });
    s += S.daire(gx - r * cos(PI / 3), gy - r * sin(PI / 3), 4.5, { dolgu: 'accent', renk: 'paper', w: 1 });
    const an = p.a * PI / 180;
    s += S.cizgi([[gx, gy], [gx - (r - 6) * cos(an), gy - (r - 6) * sin(an)]], { renk: 'accent', w: 3.5 }) + S.daire(gx, gy, 4, { dolgu: 'accent', renk: 'paper' });
    s += S.t(gx, gy + 22, p.a + '°', { a: 'middle', c: 'b' });
    const tx = dar ? 150 : 440, ty = dar ? 380 : 212;
    s += S.t(tx, ty, 'Regiones cortadas', { c: 'k m' }) + S.t(tx, ty + 24, K.sira.join(' – ') || '—', { c: 'b', renk: 'accent' });
    s += S.t(tx, ty + 50, '• ejemplos del libro: 0°, 71°, 142°', { c: 'k m' }) + S.t(tx, ty + 70, '• punto resaltado: ~60° comisural', { c: 'k m' });
    return s;
  }
  VIZ.kl04b_mitral = (el) => SEKIL.sahne(el, {
    baslik: 'Regiones de la válvula mitral y plano de corte', vb: [640, 330], vbDar: [380, 480],
    secenek: { id: 's', ad: 'Clasificación', liste: [{ d: 'iki', ad: 'Valva anterior: A1–A2' }, { d: 'uc', ad: 'Valva anterior: A1–A2–A3' }] },
    param: [{ id: 'a', ad: 'Ángulo del haz mesoesofágico', min: 0, max: 180, adim: 1, deger: 60, birim: '°' }],
    ciz: mitCiz,
    metin: (p) => {
      const a = p.a;
      const ek2 = a >= 55 && a <= 65 ? ' La vista comisural, a unos 60°, es especialmente útil porque corta muchos segmentos de la válvula mitral; la ETE guía la reparación mitral y evalúa si se ha completado. [[K7 s. 831]]'
        : ' Desde el esófago medio el aparato valvular mitral se explora en el intervalo de 0–180°, con y sin color; los cortes de ejemplo del libro son 0°, 71° y 142°. [[K7 s. 831]][[K7 s. 835]]';
      return MIT[p.s] + ek2;
    }
  });

  /* ---------- 8) duvar hareketi ---------- */
  const DW_AD = ['Anterior', 'Anterolateral', 'Inferolateral', 'Inferior', 'Inferoseptal', 'Anteroseptal'];
  const DW_KOR = ['basic', 'warn', 'warn', 'ok', 'ok', 'basic'];
  const DW_EK = ' En la isquemia, la alteración regional suele verse antes que el cambio del ECG. [[K7 s. 835]]';
  const DW_M = {
    n: 'La función sistólica regional se evalúa con las alteraciones del movimiento y del engrosamiento de la pared; el movimiento disminuido es hipocinesia, la ausencia de movimiento es acinesia y el movimiento paradójico es discinesia. [[K7 s. 835]]',
    hipo: 'En la hipocinesia el movimiento de la pared está disminuido. [[K7 s. 835]]' + DW_EK,
    aki: 'En la acinesia no hay movimiento de la pared. [[K7 s. 835]]' + DW_EK,
    dis: 'En la discinesia la pared se mueve de forma paradójica. [[K7 s. 835]]' + DW_EK,
    kor: 'El ventrículo izquierdo está irrigado por la arteria descendente anterior izquierda, la circunfleja izquierda y la coronaria derecha; el eje corto a media altura de los músculos papilares incluye a la vez los territorios de las tres. El territorio clásico de la circunfleja también puede estar irrigado por la coronaria derecha o por la descendente anterior izquierda. [[K7 s. 836]]'
  };
  function sektor(S, cx, cy, ri, ro, a0, a1, o) {
    const q = [];
    for (let k = 0; k <= 6; k++) { const a = a0 + (a1 - a0) * k / 6; q.push([cx + ro * Math.cos(a), cy + ro * Math.sin(a)]); }
    for (let k = 6; k >= 0; k--) { const a = a0 + (a1 - a0) * k / 6; q.push([cx + ri * Math.cos(a), cy + ri * Math.sin(a)]); }
    q.push(q[0]);
    return S.cizgi(q, o);
  }
  function duvarCiz(S, t, p) {
    const dar = S.dar, cx = dar ? 190 : 215, cy = dar ? 100 : 160, Ri = dar ? 46 : 58, Ro = dar ? 78 : 96, kor = p.h === 'kor';
    const u = RM ? 0.4 : (t % 2) / 2, sm = (x) => (1 - Math.cos(PI * x)) / 2;
    const c = kor ? 0 : (u < 0.4 ? sm(u / 0.4) : 1 - sm((u - 0.4) / 0.6));
    let s = '';
    for (let k = 0; k < 6; k++) {
      const ac = (-90 + 60 * k) * PI / 180, a0 = ac - 27 * PI / 180, a1 = ac + 27 * PI / 180;
      const m = k === 0 ? { n: 1, hipo: 0.5, aki: 0, dis: -1, kor: 1 }[p.h] : 1;
      const ri = Ri * (1 - 0.2 * c * m), ro = Ro * (1 - 0.07 * c * m);
      const o = kor ? { dolgu: DW_KOR[k] + '-soft', renk: DW_KOR[k], w: 2 } : { dolgu: 'clin-soft', renk: k === 0 ? 'crit' : 'clin', w: k === 0 ? 3.5 : 2 };
      s += sektor(S, cx, cy, ri, ro, a0, a1, o);
      if (!dar) {
        const R = Ro + 12, lx = cx + R * Math.cos(ac), ly = cy + R * Math.sin(ac), co = Math.cos(ac);
        s += S.t(lx, ly + (Math.sin(ac) < -0.5 ? -4 : Math.sin(ac) > 0.5 ? 14 : 5), DW_AD[k], { a: co > 0.1 ? 'start' : co < -0.1 ? 'end' : 'middle', c: 'k' });
      }
    }
    const kont = []; for (let k = 0; k <= 48; k++) kont.push([cx + Ri * Math.cos(2 * PI * k / 48), cy + Ri * Math.sin(2 * PI * k / 48)]);
    if (!kor) s += S.cizgi(kont, { renk: 'muted', w: 2, kesik: true });
    const lx = dar ? 20 : 450, ly = dar ? 212 : 100, sat = 24;
    const satirlar = kor ? [['basic', 'DA (anterior, anteroseptal)'], ['warn', 'Circunfleja (anterolat., inferolat.)'], ['ok', 'Coronaria derecha (inferior, inferoseptal)']]
      : [[null, 'Línea discontinua: telediástole'], ['clin', 'Línea continua: posición actual'], ['crit', 'Borde rojo: segmento afectado']];
    satirlar.forEach(([cc, ad], k) => {
      const yy = ly + k * sat;
      s += cc === null ? S.cizgi([[lx, yy], [lx + 22, yy]], { renk: 'muted', w: 2, kesik: true }) : S.kutu(lx, yy - 8, 22, 16, { r: 3, dolgu: kor ? cc + '-soft' : 'clin-soft', renk: cc, w: cc === 'crit' ? 3 : 1.6 });
      s += S.t(lx + 30, yy + 5, ad);
    });
    return s;
  }
  VIZ.kl04b_duvar = (el) => SEKIL.sahne(el, {
    baslik: 'Motilidad parietal y territorios coronarios', vb: [640, 320], vbDar: [380, 300], hareket: true, sure: 2,
    secenek: { id: 'h', ad: 'Tipo de movimiento', liste: [['n', 'Normal'], ['hipo', 'Hipocinesia'], ['aki', 'Acinesia'], ['dis', 'Discinesia'], ['kor', 'Territorios coronarios']].map(([d, ad]) => ({ d, ad })) },
    ciz: duvarCiz, metin: (p) => DW_M[p.h]
  });

  /* ---------- 9) aort ve kalan hava: sagittal kesit + TEE görüntüsü ---------- */
  const AO = [
    ['Aorta ascendente', 'La aorta ascendente se ve en la parte superior del esófago medio, a nivel de la válvula aórtica, con anteflexión, en la vista de 110–130°; así se determina con precisión la extensión de la disección en la aorta ascendente. [[K7 s. 838–839]]'],
    ['Cayado: punto ciego', 'Las estructuras de la vía aérea impiden ver todo el cayado con ETE; en la figura, la sombra tras la tráquea muestra este punto ciego. [[K7 s. 838]]'],
    ['Aorta descendente', 'El cayado y la aorta descendente se observan desde el esófago superior en eje largo y en eje corto; las vistas del esófago superior, medio e inferior son valiosas para diagnosticar disección, aneurisma y ateroma. [[K7 s. 838–839]]'],
    ['Ateroma', 'El ateroma que protruye en la luz de la aorta ascendente aumenta el riesgo de ictus postoperatorio; puede hacerse un barrido epiaórtico para hallar un lugar de canulación sin ateroma, o cambiar el lugar de canulación. [[K7 s. 838–839]]'],
    ['Aire residual', 'En todas las intervenciones a corazón abierto entra aire en el corazón, y puede quedar en el vértice del ventrículo izquierdo incluso tras las mejores maniobras de desaireación; la ETE muestra la cantidad que queda y ayuda a decidir si hacen falta maniobras quirúrgicas adicionales para evitar la embolia cerebral o coronaria. [[K7 s. 839]]']
  ];
  const AO_TIP = [[[252, 206], 212], [[252, 62], 180], [[252, 176], 0], [[252, 206], 212], [[252, 246], 166]];
  function aortSag(S, i, t) {
    let s = boru(S, 'M252 -6 L252 330', 'muted', 'chip', 22);
    s += boru(S, 'M214 -6 L218 140 C220 160 230 176 246 188', 'muted', 'paper', 26);
    for (let y = 6; y <= 132; y += 13) s += P(S, `M${205 + y * 0.03} ${y}h${22}`, { renk: 'muted', w: 2 });
    s += P(S, 'M30 250 C40 210 90 190 150 196 C200 200 228 222 232 250 C236 290 200 330 140 330 L60 330 C36 310 26 280 30 250 Z', { dolgu: 'crit-soft', renk: 'crit', w: 2 });
    s += P(S, 'M70 262 C90 236 150 230 180 248 C196 262 190 300 160 316 C120 326 80 318 62 300 C54 284 58 272 70 262 Z', { dolgu: 'paper', renk: 'crit', w: 1.4 });
    s += damar(S, 'M140 232 C128 190 120 140 128 100 C138 60 170 32 210 28 C250 26 280 50 286 90 L286 330', 'crit', 22);
    if (i === 0) s += P(S, 'M140 226 C128 190 120 140 128 100', { renk: 'accent', w: 6 });
    if (i === 1) s += P(S, 'M136 78 C150 50 175 34 214 30', { renk: 'warn', w: 7, kesik: '7 5' });
    if (i === 2) s += P(S, 'M286 120 L286 240', { renk: 'accent', w: 6 });
    const [tip, yon] = AO_TIP[i];
    s += yelpaze(S, tip[0], tip[1], i === 1 ? 190 : 150, yon, 26);
    if (i === 1) s += P(S, yelpazeD(tip[0], tip[1], 190, yon, 26, 26), { dolgu: 'ink', op: 0.3, w: 0 });
    s += prob(S, [[252, -6], tip], tip, yon);
    if (i === 3) {
      s += P(S, 'M118 150 C112 138 116 126 122 120 C126 132 128 142 124 154 Z', { dolgu: 'warn', renk: 'warn', w: 1.5 });
      s += `<g transform="rotate(-20 92 128)">${P(S, 'M84 112h16v32h-16Z', { dolgu: 'muted', renk: 'ink', w: 1.5 })}${P(S, 'M92 112 C92 80 70 60 50 50', { renk: 'muted', w: 3 })}</g>`;
      s += P(S, yelpazeD(100, 132, 46, -4, 22), { dolgu: 'ok', renk: 'ok', w: 1, op: 0.25 });
    }
    if (i === 4) {
      [[70, 300], [80, 290], [66, 286], [90, 302], [78, 306]].forEach(([x, y], k) => { const dy = RM ? 0 : 3 * sin(t * 3 + k); s += S.daire(x, y + dy, 4 + (k % 2), { dolgu: 'paper', renk: 'ink', w: 1.4 }); });
      s += S.ok([[110, 280], [130, 230], [132, 160]], { renk: 'crit', w: 2.5 });
    }
    s += S.t(210, 14, 'Aorta', { a: 'middle', c: 'k', renk: 'crit' }) + S.t(214, 160, 'Tráquea', { a: 'middle', c: 'k', r: -90 }) + S.t(262, 304, 'Esófago', { a: 'middle', c: 'k', renk: 'muted', r: -90 });
    s += S.t(120, 286, 'VI', { a: 'middle', c: 'k b' }) + S.t(306, 200, 'Aorta descendente', { a: 'middle', c: 'k', renk: 'crit', r: 90 });
    if (i === 0 || i === 3) s += S.t(108, 120, 'Aorta ascendente', { a: 'end', c: 'k b', renk: i === 0 ? 'accent' : 'crit' });
    if (i === 1) s += S.t(130, 96, 'parte no visible', { a: 'end', c: 'k b', renk: 'warn' });
    if (i === 3) s += S.t(40, 44, 'sonda epiaórtica', { c: 'k b', renk: 'ok' }) + S.t(114, 172, 'ateroma', { a: 'end', c: 'k b', renk: 'warn' });
    if (i === 4) s += S.t(40, 322, 'vértice', { c: 'k m' }) + S.t(140, 196, ['cerebral /', 'coronaria'], { c: 'k b', renk: 'crit', lh: 15 });
    return s;
  }
  function aortEko(S, i, t) {
    if (i === 0) return dv(S, 'M-80 150 C-60 110 -30 80 -8 74 M-80 112 C-50 98 -26 98 -12 104') + dv(S, 'M-8 74 L88 40 M-12 104 L90 80') + dv(S, 'M-8 76 l12 10 M-12 102 l12 -6', 2.5) + ek(S, 50, 80, 'Aorta ascendente') + ek(S, -54, 140, 'VI');
    if (i === 1) return dv(S, 'M-60 28 C-20 22 20 22 60 28', 6) + P(S, yelpazeD(0, 0, 168, 90, 40, 34), { dolgu: 'ink', op: 0.75, w: 0 }) + dv(S, 'M-30 36 L-34 166 M0 34 L0 166 M30 36 L34 166', 1) + ek(S, 0, 90, 'sombra de aire');
    if (i === 2) return dv(S, elips(0, 46, 30, 28), 5) + dv(S, 'M-8 30 C-2 40 6 44 14 50', 2) + ek(S, 0, 51, 'Ao') + ek(S, 0, 110, 'eje corto');
    if (i === 3) return dv(S, 'M-80 54 C-30 42 30 42 80 54') + dv(S, 'M-80 94 C-30 82 30 82 80 94') + P(S, 'M-10 51 C-6 64 6 66 10 50 Z', { dolgu: 'warn', renk: 'paper', w: 2 }) + ek(S, 0, 120, 'ateroma');
    let s = dv(S, 'M-44 30 C-60 80 -40 150 0 160 C40 150 60 80 44 30');
    [[-6, 140], [6, 146], [0, 132], [12, 136], [-12, 148]].forEach(([x, y], k) => { s += S.daire(x, y + (RM ? 0 : 3 * sin(t * 3 + k)), 3.2, { dolgu: 'paper', renk: 'paper', w: 1 }); });
    return s + ek(S, 0, 60, 'VI') + ek(S, 0, 120, 'aire en el ápex');
  }
  VIZ.kl04b_aort = (el) => SEKIL.adim(el, {
    baslik: 'ETE: aorta y aire residual', vb: [640, 340], vbDar: [380, 560], oto: false, hareket: true,
    adimlar: AO.map(([ad, metin], i) => ({ ad, metin, ciz: (S, t) => {
      const dar = S.dar, ex = dar ? 190 : 500, ey = dar ? 352 : 40, R = dar ? 150 : 176;
      return `<g transform="translate(${dar ? 30 : 20},6)">` + aortSag(S, i, t) + '</g>' + EKO(S, ex, ey, R, aortEko(S, i, t)) + S.t(ex, ey + R + 22, 'Imagen de ETE (esquemática)', { a: 'middle', c: 'k m' });
    } }))
  });

  /* ---------- 10) EEG: soğuma/derinleşme + silindirli pompa artefaktı ---------- */
  const EEG_AD = ['Basal', 'Enlentecimiento', 'Salvas–supresión', 'Isoeléctrico'];
  const EEG_M = [
    'El EEG procesado por ordenador puede usarse en cirugía cardiaca para evaluar la profundidad de la anestesia. [[K7 s. 839]]',
    'A medida que avanza la hipotermia o se profundiza la anestesia, el EEG primero se enlentece. [[K7 s. 839–840]]',
    'Después aparece un patrón de salvas–supresión. [[K7 s. 840]]',
    'Por último el registro se hace isoeléctrico; así se confirma el silencio eléctrico completo conseguido con fármacos antes de la parada circulatoria, con la esperanza de proteger el cerebro. [[K7 s. 839–840]]'
  ];
  const EEG_EK = ' La bomba de rodillos puede producir un artefacto en el EEG bruto por el efecto piezoeléctrico de la compresión del tubo; el procesamiento informatizado suele distinguirlo. [[K7 s. 840]]';
  const W_POMPA = 2.2, ARC0 = 75 * PI / 180;
  function eegY(k, tau) {
    if (k === 0) return 7 * (sin(tau * 40) + 0.7 * sin(tau * 67 + 1) + 0.4 * sin(tau * 23));
    if (k === 1) return 18 * (sin(tau * 11) + 0.5 * sin(tau * 17 + 2));
    if (k === 2) { const ph = (((tau % 3) + 3) % 3) / 3, env = ph < 0.28 ? sin(PI * ph / 0.28) : 0; return 26 * env * (sin(tau * 38) + 0.6 * sin(tau * 21)) + 0.8 * sin(tau * 6); }
    return 0.6 * sin(tau * 7);
  }
  /* pompa artefaktı: silindir yarış yoluna her girdiğinde (π/ω aralıkla) iki fazlı sivri dalga */
  function artefakt(tau) {
    const T = PI / W_POMPA, ph = ((((tau - ARC0 / W_POMPA) % T) + T) % T) / T, d = 0.07;
    return ph < d ? 34 * sin(2 * PI * ph / d) * (1 - ph / d) : 0;
  }
  function silindirPompa(S, cx, cy, t, acik) {
    const r = 54, th = acik && !RM ? t * W_POMPA : 0.6;
    let s = P(S, `M${cx + 66 * cos(ARC0)} ${cy + 66 * sin(ARC0)}A66 66 0 1 1 ${cx + 66 * cos(-ARC0)} ${cy + 66 * sin(-ARC0)}`, { renk: 'muted', w: 12 });
    const tup = `M${cx + 120} ${cy + r * sin(ARC0)}L${cx + r * cos(ARC0)} ${cy + r * sin(ARC0)}A${r} ${r} 0 1 1 ${cx + r * cos(-ARC0)} ${cy + r * sin(-ARC0)}L${cx + 120} ${cy + r * sin(-ARC0)}`;
    s += boru(S, tup, 'clin', 'clin-soft', 10);
    s += `<g transform="rotate(${th * 180 / PI} ${cx} ${cy})">${P(S, `M${cx - r + 8} ${cy}H${cx + r - 8}`, { renk: 'ink', w: 8 })}${S.daire(cx - r + 6, cy, 9, { dolgu: 'paper', renk: 'ink', w: 2 })}${S.daire(cx + r - 6, cy, 9, { dolgu: 'paper', renk: 'ink', w: 2 })}</g>`;
    s += S.daire(cx, cy, 6, { dolgu: 'ink', renk: 'ink' });
    if (acik && !RM) {
      const T = PI / W_POMPA, ph = ((((t - ARC0 / W_POMPA) % T) + T) % T) / T;
      if (ph < 0.12) { const ex = cx + r * cos(ARC0), ey = cy + r * sin(ARC0) + 14; s += P(S, `M${ex} ${ey - 14}l4 9 9 -3 -5 8 7 6 -10 0 -2 10 -4 -9 -9 3 5 -8 -7 -6 10 0Z`, { dolgu: 'warn', renk: 'warn', w: 1 }); }
    }
    return s;
  }
  function eegCiz(S, t, p) {
    const W = S.w, dar = S.dar, k = p.k, acik = p.p !== 'yok';
    const px = dar ? 120 : 92, py = dar ? 92 : 112;
    let s = silindirPompa(S, px, py, t, acik) + S.t(px, py + 92, 'Bomba de rodillos', { a: 'middle', c: 'b k' }) + S.t(px, py + 110, acik ? 'en marcha' : 'apagada', { a: 'middle', c: 'k', renk: acik ? 'warn' : 'muted' });
    const x0 = dar ? 16 : 236, x1 = W - 14, cy = dar ? 286 : 106, v = 70, tt = RM ? 3 : t;
    s += P(S, `M${x0 - 6} ${cy - 66}H${x1 + 6}V${cy + 54}H${x0 - 6}Z`, { dolgu: 'paper', renk: 'line', w: 1.2 });
    s += S.t(x0, cy - 48, p.p === 'isl' ? 'EEG (procesado por ordenador)' : 'EEG bruto', { c: 'b k' }) + S.t(x1, cy - 48, EEG_AD[k], { a: 'end', c: 'b k', renk: 'accent' });
    const q = [], isaret = [];
    for (let x = x0; x <= x1; x += 1.5) {
      const tau = tt - (x1 - x) / v, a = acik ? artefakt(tau) : 0;
      q.push([x, cy - eegY(k, tau) - a]);
      if (acik && p.p === 'isl' && a > 25) isaret.push(x);
    }
    s += S.cizgi(q, { renk: 'ink', w: 1.6 });
    let son = -99;
    isaret.forEach((x) => { if (x - son > 20) { s += P(S, `M${x - 6} ${cy + 34}h12l-6 -10Z`, { dolgu: 'ok', renk: 'ok', w: 1 }); son = x; } });
    if (p.p === 'isl') s += S.t(x1, cy + 48, '▲ reconocido como artefacto de bomba', { a: 'end', c: 'k', renk: 'ok' });
    if (p.p === 'ham') s += S.t(x1, cy + 48, 'las ondas agudas no proceden del cerebro', { a: 'end', c: 'k', renk: 'warn' });
    s += S.cizgi([[x0, cy + 40], [x0 + v, cy + 40]], { renk: 'muted', w: 2 }) + S.t(x0, cy + 48 + 4, '1 s', { c: 'k m' });
    /* basamak çubuğu */
    const by = dar ? 362 : 214, bx0 = dar ? 16 : 236, bw = (x1 - bx0) / 4;
    EEG_AD.forEach((ad, j) => {
      const on = j === k, x = bx0 + j * bw;
      s += P(S, `M${x + 2} ${by}h${bw - 4}v36h${-(bw - 4)}Z`, { dolgu: on ? 'accent-soft' : j < k ? 'chip' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2 : 1.2 });
      const et = [['Basal'], ['Enlentecimiento'], ['Salvas–', 'supresión'], ['Isoeléctrico']][j], d1 = dar ? [['Bas.'], ['Lento'], ['Salv.–', 'supr.'], ['Isoel.']][j] : et;
      s += S.t(x + bw / 2, by + (d1.length > 1 ? 15 : 23), d1, { a: 'middle', c: on ? 'b k' : 'k', renk: on ? 'ink' : 'muted', lh: 14 });
    });
    s += S.ok([[bx0, by + 50], [x1, by + 50]], { renk: 'basic', w: 2 }) + S.t((bx0 + x1) / 2, by + 70, 'enfriamiento o anestesia más profunda', { a: 'middle', c: 'k', renk: 'basic' });
    return s;
  }
  VIZ.kl04b_eeg = (el) => SEKIL.sahne(el, {
    baslik: 'Enfriamiento, profundización de la anestesia y artefacto de bomba', vb: [640, 300], vbDar: [380, 450], hareket: true,
    secenek: { id: 'p', ad: 'Artefacto de bomba', liste: [{ d: 'yok', ad: 'Bomba apagada' }, { d: 'ham', ad: 'EEG bruto + bomba' }, { d: 'isl', ad: 'EEG procesado + bomba' }] },
    param: [{ id: 'k', ad: 'Enfriamiento / profundidad de la anestesia (0 basal, 3 isoeléctrico)', min: 0, max: 3, adim: 1, deger: 0 }],
    ciz: eegCiz,
    metin: (p) => EEG_M[p.k] + (p.p === 'yok' ? '' : EEG_EK) + ' La mayoría de los ictus asociados a la CEC no se anuncian con cambios del EEG. [[K7 s. 839]]'
  });
})();
