(function () {
  'use strict';
  const VIZ = window.VIZ;
  const RM = window.VIZ_YARDIM.RM;
  const PI = Math.PI;
  const r1 = (v) => Math.round(v * 10) / 10;

  /* ---------- ortak çizim yardımcıları ---------- */
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  /* Catmull-Rom → kübik Bezier: yumuşak kontur */
  function egri(pts, kapali) {
    const n = pts.length, g = (i) => (kapali ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
    let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
    const son = kapali ? n : n - 1;
    for (let i = 0; i < son; i++) {
      const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
      d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${r1(p2[0])} ${r1(p2[1])}`;
    }
    return d + (kapali ? 'Z' : '');
  }
  const hale = (x) => x.replace('class="sk-t', 'stroke-linejoin="round" class="sk-t kl05b-hale');
  const harita = (ox, oy, k) => (x, y) => [ox + k * x, oy + k * y];
  const nefes = (t, T = 4) => (RM ? 0.6 : (1 - Math.cos((2 * PI * t) / T)) / 2);
  const rnd = (i) => { const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };
  function cip(S, x, y, s, on, col) {
    const w = s.length * (S.dar ? 9 : 7.8) + 18;
    return `<g style="opacity:${on ? 1 : 0.35}">${S.rozet(x, y, s, { w, dolgu: on ? col + '-soft' : 'paper', renk: on ? col : 'line' })}</g>`;
  }
  /* Seçeneğe göre kaydırıcıları göster/gizle (sahne kitinin tıklama dinleyicisinden sonra çalışır) */
  function paramGizle(el, gor) {
    const g = () => {
      const b = el.querySelector('.sk-ust [aria-pressed="true"]');
      const liste = gor[b ? b.dataset.s : ''] || [];
      el.querySelectorAll('.sk-rng').forEach((l, i) => { l.style.display = liste.includes(i) ? '' : 'none'; });
      const w = el.querySelector('.sk-param'); if (w) w.style.display = liste.length ? '' : 'none';
    };
    el.addEventListener('click', g); g();
  }

  /* ---------- akciğer konturu (önden; birim kutu: sağ akciğer x 0–90, sol akciğer 110–200, y 0–100) ---------- */
  const AKC = [[60, 3], [70, 8], [76, 22], [74, 40], [80, 58], [84, 78], [86, 92], [66, 86], [46, 83], [26, 86], [10, 95], [6, 74], [8, 50], [16, 28], [32, 12], [46, 5]];
  const TABAN = { 6: 0.7, 7: 1, 8: 1, 9: 1, 10: 0.7 };
  function akcNokta(taraf, o = {}) {
    const yuk = o.yuk || 0, c = o.c ?? 1, hx = 74, hy = 45;
    return AKC.map(([x, y], i) => {
      if (taraf === 'L' && (i === 4 || i === 5)) x -= 12; /* kalp çentiği */
      y -= yuk * (TABAN[i] || 0);
      x = hx + (x - hx) * c; y = hy + (y - hy) * c;
      return [taraf === 'L' ? 200 - x : x, y];
    });
  }
  function akciger(S, M, taraf, o = {}) {
    const pts = akcNokta(taraf, o).map((q) => M(q[0], q[1]));
    const c = o.c ?? 1, hx = 74, hy = 45, mx = (x) => (taraf === 'L' ? 200 - x : x);
    const br = (a) => a.map(([x, y]) => M(mx(hx + (x - hx) * c), hy + (y - hy) * c));
    let s = yol(S, egri(pts, true), { dolgu: o.dolgu || 'basic-soft', renk: o.renk || 'basic', w: 1.8, op: o.op });
    [[[74, 42], [56, 26], [44, 18]], [[74, 42], [52, 56], [34, 66]], [[74, 42], [66, 66], [60, 78]]].forEach((a) => {
      s += yol(S, egri(br(a), false), { renk: o.renk || 'basic', w: 1.3, op: (o.op ?? 1) * 0.45 });
    });
    return s;
  }
  function trakea(S, M) {
    const d = egri([M(100, -22), M(100, 26)], false) + egri([M(100, 26), M(92, 34), M(80, 42)], false).replace('M', ' M') + egri([M(100, 26), M(108, 34), M(120, 42)], false).replace('M', ' M');
    return yol(S, d, { renk: 'muted', w: 6 }) + yol(S, d, { renk: 'paper', w: 2.4 });
  }
  function diyafram(S, M, yR, yL, o = {}) {
    const R = akcNokta('R', { yuk: yR }), L = akcNokta('L', { yuk: yL });
    const sag = [10, 9, 8, 7, 6].map((i) => M(R[i][0], R[i][1] + 3));
    const orta = M(100, 93 - (yR + yL) * 0.35);
    const sol = [6, 7, 8, 9, 10].map((i) => M(L[i][0], L[i][1] + 3));
    return yol(S, egri([...sag, orta], false), { renk: o.rR || 'clin', w: o.w || 3.2 }) + yol(S, egri([orta, ...sol], false), { renk: o.rL || 'clin', w: o.w || 3.2 });
  }
  function kaburga(S, M) {
    let s = '';
    for (let j = 0; j < 6; j++) {
      const a = [[84, 4 + j * 15], [46, 2 + j * 16], [12, 14 + j * 16], [2, 28 + j * 14]];
      s += yol(S, egri(a.map((q) => M(q[0], q[1])), false), { renk: 'line', w: 1.6 });
      s += yol(S, egri(a.map((q) => M(200 - q[0], q[1])), false), { renk: 'line', w: 1.6 });
    }
    return s;
  }

  /* ---------- 1) Akım–hacim halkası + spirogram: Normal / KOAH / Restriktif ---------- */
  const HALKA_VERI = {
    norm: [
      { tlc: 6.0, rv: 1.2, pef: 7.6, pif: 5.0, scoop: 0.05 },
      { tlc: 6.0, rv: 1.2, pef: 7.6, pif: 5.0, scoop: 0.05 },
      { tlc: 6.0, rv: 1.2, pef: 7.6, pif: 5.0, scoop: 0.05 }
    ],
    koah: [
      { tlc: 6.5, rv: 2.0, pef: 5.6, pif: 4.5, scoop: 0.45 },
      { tlc: 7.2, rv: 2.8, pef: 4.1, pif: 4.0, scoop: 0.75 },
      { tlc: 7.8, rv: 3.6, pef: 2.8, pif: 3.5, scoop: 1.05 }
    ],
    rest: [
      { tlc: 4.7, rv: 1.0, pef: 6.4, pif: 4.2, scoop: -0.12 },
      { tlc: 3.8, rv: 0.8, pef: 5.3, pif: 3.6, scoop: -0.16 },
      { tlc: 3.0, rv: 0.6, pef: 4.2, pif: 2.9, scoop: -0.20 }
    ]
  };
  const ORAN = { norm: [0.8, 0.8, 0.8], koah: [0.62, 0.48, 0.35], rest: [0.85, 0.88, 0.9] };
  const renkTip = (tip) => (tip === 'norm' ? 'ok' : tip === 'koah' ? 'crit' : 'basic');
  function halkaNoktalariSaf(d, X, Y) {
    const pts = [], vc = d.tlc - d.rv, vPeak = d.tlc - 0.14 * vc;
    pts.push([X(d.tlc), Y(0)]);
    for (let k = 1; k <= 6; k++) {
      const u = k / 6;
      pts.push([X(d.tlc - 0.14 * vc * u), Y(d.pef * Math.sin((PI / 2) * u))]);
    }
    for (let k = 1; k <= 24; k++) {
      const u = k / 24;
      const v = vPeak - (vPeak - d.rv) * u;
      const q = d.pef * Math.pow(Math.max(0, 1 - u), Math.max(0.55, 1 + d.scoop * 2.1));
      pts.push([X(v), Y(q)]);
    }
    for (let k = 1; k <= 20; k++) {
      const u = k / 20;
      pts.push([X(d.rv + vc * u), Y(-d.pif * Math.sin(PI * u))]);
    }
    return pts;
  }
  function halkaPanel(S, p, b) {
    const { xL, xR, yT, yB } = b;
    const X = (v) => xR - (v / 8) * (xR - xL);
    const Y = (q) => yT + ((8 - q) / 14) * (yB - yT);
    const y0 = Y(0);
    let s = S.t(xL, yT - 14, 'Bucle flujo–volumen', { c: 'b' });
    [0, 2, 4, 6, 8].forEach((v) => {
      s += S.cizgi([[X(v), yT], [X(v), yB]], { renk: 'line', w: 1, soluk: true });
      s += S.t(X(v), yB + 16, String(v), { a: 'middle', c: 'k m' });
    });
    [8, 4, 0, -4].forEach((q) => {
      s += S.cizgi([[xL, Y(q)], [xR, Y(q)]], { renk: q === 0 ? 'muted' : 'line', w: q === 0 ? 1.4 : 1, soluk: q !== 0 });
      s += S.t(xL - 7, Y(q) + 5, (q > 0 ? '+' : '') + q, { a: 'end', c: 'k m' });
    });
    s += S.cizgi([[xL, yT], [xL, yB], [xR, yB]], { renk: 'ink', w: 1.8 });
    s += S.t((xL + xR) / 2, yB + 36, 'Volumen (L) · CPT a la izq., VR a la dcha.', { a: 'middle', c: 'k' });
    s += S.t(xL - 38, (yT + yB) / 2, 'Flujo (L/s)', { a: 'middle', c: 'k', r: -90 });
    s += S.t(xR - 6, yT + 14, 'Espiración (+)', { a: 'end', c: 'k m' });
    s += S.t(xR - 6, yB - 8, 'Inspiración (−)', { a: 'end', c: 'k m' });
    if (p.tip !== 'norm') s += S.cizgi(halkaNoktalariSaf(HALKA_VERI.norm[0], X, Y), { renk: 'muted', w: 2, kesik: true });
    const cur = HALKA_VERI[p.tip][p.sid - 1], col = renkTip(p.tip);
    s += S.cizgi(halkaNoktalariSaf(cur, X, Y), { renk: col, dolgu: col + '-soft', w: 2.8 });
    s += S.daire(X(cur.tlc), y0, 4.5, { dolgu: col, renk: 'paper', w: 1.5 });
    s += S.daire(X(cur.rv), y0, 4.5, { dolgu: col, renk: 'paper', w: 1.5 });
    s += hale(S.t(X(cur.tlc), y0 - 10, 'CPT', { a: 'middle', c: 'b k', renk: col }));
    s += hale(S.t(X(cur.rv), y0 + 18, 'VR', { a: 'middle', c: 'b k', renk: col }));
    if (p.tip === 'koah') {
      s += S.ok([[X(6.1), Y(-4.4)], [X(cur.tlc), Y(-4.4)]], { renk: 'warn', w: 2 });
      s += hale(S.t(X(6.1) + 4, Y(-4.4) + 18, 'hiperinsuflación', { c: 'k', renk: 'warn' }));
    } else if (p.tip === 'rest') {
      s += S.ok([[X(5.9), Y(-4.4)], [X(cur.tlc), Y(-4.4)]], { renk: 'basic', w: 2 });
      s += hale(S.t((X(5.9) + X(cur.tlc)) / 2, Y(-4.4) + 18, 'volumen ↓', { a: 'middle', c: 'k', renk: 'basic' }));
    }
    if (p.tip !== 'norm') s += S.t(xR - 6, yT + 34, '- - normal', { a: 'end', c: 'k m' });
    return s;
  }
  function spiroPanel(S, p, b) {
    const { xL, xR, yT, yB } = b;
    const X = (t) => xL + (t / 6) * (xR - xL), Y = (v) => yB - (v / 6) * (yB - yT);
    let s = S.t(xL, yT - 14, 'Volumen–tiempo (espirograma)', { c: 'b' });
    [0, 1, 2, 4, 6].forEach((t) => { s += S.cizgi([[X(t), yT], [X(t), yB]], { renk: 'line', w: 1, soluk: true }) + S.t(X(t), yB + 16, String(t), { a: 'middle', c: 'k m' }); });
    [2, 4, 6].forEach((v) => { s += S.cizgi([[xL, Y(v)], [xR, Y(v)]], { renk: 'line', w: 1, soluk: true }) + S.t(xL - 7, Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
    s += S.cizgi([[xL, yT], [xL, yB], [xR, yB]], { renk: 'ink', w: 1.8 });
    s += S.t((xL + xR) / 2, yB + 36, 'Tiempo (s)', { a: 'middle', c: 'k' });
    s += S.t(xL - 30, (yT + yB) / 2, 'Volumen (L)', { a: 'middle', c: 'k', r: -90 });
    const spiro = (fvc, oran) => { const tau = -1 / Math.log(1 - oran), pts = []; for (let k = 0; k <= 60; k++) { const t = k / 10; pts.push([X(t), Y(fvc * (1 - Math.exp(-t / tau)))]); } return pts; };
    const nd = HALKA_VERI.norm[0];
    if (p.tip !== 'norm') s += S.cizgi(spiro(nd.tlc - nd.rv, 0.8), { renk: 'muted', w: 2, kesik: true });
    const d = HALKA_VERI[p.tip][p.sid - 1], fvc = d.tlc - d.rv, oran = ORAN[p.tip][p.sid - 1], fev = fvc * oran, col = renkTip(p.tip);
    s += S.cizgi([[X(1), yB], [X(1), Y(fev)], [xL, Y(fev)]], { renk: col, w: 1.4, kesik: true });
    s += S.cizgi([[X(1), Y(fvc)], [xR, Y(fvc)]], { renk: col, w: 1.4, kesik: true });
    s += S.cizgi(spiro(fvc, oran), { renk: col, w: 2.8 });
    s += S.daire(X(1), Y(fev), 4.5, { dolgu: col, renk: 'paper', w: 1.5 });
    s += hale(S.t(X(1) + 8, Y(fev) + 18, 'VEF₁ (1 s)', { c: 'b k', renk: col }));
    s += hale(S.t(xR - 4, Y(fvc) + 20, 'CVF', { a: 'end', c: 'b k', renk: col }));
    s += S.rozet((xL + xR) / 2 + 24, yB - 22, 'VEF₁/CVF ' + (p.tip === 'koah' ? '↓' : 'normal'), { w: (p.tip === 'koah' ? 10 : 15) * (S.dar ? 9 : 7.8) + 18, dolgu: col + '-soft', renk: col });
    return s;
  }
  VIZ.kl05b_halka = (el) => SEKIL.sahne(el, {
    baslik: 'Bucle flujo–volumen y espirograma: normal, EPOC y restrictivo',
    vb: [640, 316], vbDar: [380, 590],
    secenek: { id: 'tip', ad: 'Patrón', liste: [{ d: 'norm', ad: 'Normal' }, { d: 'koah', ad: 'EPOC (obstructivo)' }, { d: 'rest', ad: 'Restrictivo' }] },
    param: [{ id: 'sid', ad: 'Gravedad (1 leve, 3 grave)', min: 1, max: 3, adim: 1, deger: 2 }],
    ciz: (S, t, p) => (S.dar
      ? halkaPanel(S, p, { xL: 58, xR: 362, yT: 34, yB: 250 }) + spiroPanel(S, p, { xL: 58, xR: 362, yT: 340, yB: 530 })
      : halkaPanel(S, p, { xL: 64, xR: 338, yT: 34, yB: 262 }) + spiroPanel(S, p, { xL: 420, xR: 628, yT: 34, yB: 262 })),
    metin: (p) => p.tip === 'norm'
      ? 'En el bucle normal se conservan los flujos espiratorio e inspiratorio, los volúmenes pulmonares (VR, CPT) y la relación VEF₁/CVF. [[K7 s. 994, 1000]]'
      : p.tip === 'koah'
        ? 'En la EPOC, la limitación del flujo espiratorio vuelve cóncava la rama espiratoria y el VEF₁ cae más que la CVF (VEF₁/CVF ↓). En el enfisema, con la pérdida del retroceso elástico y de la tracción radial, las vías aéreas pequeñas se cierran precozmente; aumentan VR, CRF, CPT y VR/CPT (en la bronquitis crónica aumenta el VR y la CPT suele ser normal). [[K7 s. 994, 996]]'
        : 'En la enfermedad restrictiva disminuyen la distensibilidad y los volúmenes pulmonares y se conservan los flujos espiratorios normales: el VEF₁ y la CVF caen juntos y la relación VEF₁/CVF permanece normal. [[K7 s. 1000]]'
  });

  /* ---------- 2) Preoperatif hazırlık: SFT eşikleri, sigara, fizyoterapi, rejyonal blok ---------- */
  function sftCiz(S, p) {
    const dar = S.dar, W = S.w, x0 = dar ? 24 : 50, x1 = dar ? 356 : 600, by = dar ? 92 : 78, bh = 30;
    const X = (v) => x0 + (v / 100) * (x1 - x0), v = p.fev;
    let s = '';
    [[0, 25, 'crit'], [25, 50, 'warn'], [50, 80, 'clin'], [80, 100, 'ok']].forEach(([a, b, c]) => { s += S.kutu(X(a), by, X(b) - X(a), bh, { dolgu: c + '-soft', renk: c, r: 0, w: 1 }); });
    s += S.t(x0, by + bh + 20, '0', { a: 'middle', c: 'k m' }) + S.t(x1, by + bh + 20, '100%', { a: 'middle', c: 'k m' });
    [25, 50, 80].forEach((k) => { s += S.cizgi([[X(k), by - 4], [X(k), by + bh + 4]], { renk: 'ink', w: 1.6 }) + S.t(X(k), by + bh + 20, k + '\x25', { a: 'middle', c: 'k b' }); });
    s += S.t((x0 + x1) / 2, by + bh + 42, 'VEF₁ (% del previsto)', { a: 'middle', c: 'k' });
    const z = v < 25 ? ['crit', 'VEF₁ < 25% (< 1 L en varones)', 'disnea con actividad mínima'] : v < 50 ? ['warn', 'VEF₁ < 50% (1,2–1,5 L)', 'disnea de esfuerzo · mayor riesgo'] : v <= 80 ? ['clin', 'VEF₁ 50–80%', 'sobre el umbral de riesgo alto'] : ['ok', 'VEF₁ > 80%', 'broncodilatador de acción corta (exacerbación)'];
    const lx = Math.max(x0 + 120, Math.min(x1 - 120, X(v)));
    s += S.t(lx, by - 34, z[1], { a: 'middle', c: 'b k', renk: z[0] }) + S.t(lx, by - 16, z[2], { a: 'middle', c: 'k' });
    s += yol(S, `M${r1(X(v))} ${by - 2}l-8 -10h16Z`, { dolgu: 'ink', renk: 'ink', w: 1 }) + S.cizgi([[X(v), by], [X(v), by + bh]], { renk: 'ink', w: 3 });
    /* akciğer: FEV₁ düştükçe hiperinflasyon (düzleşen diyafram) */
    const M = dar ? harita(W / 2 - 66, 196, 0.66) : harita(70, 200, 0.7), hip = -(100 - v) / 100 * 12;
    s += kaburga(S, M) + akciger(S, M, 'R', { yuk: hip, dolgu: z[0] + '-soft', renk: z[0] }) + akciger(S, M, 'L', { yuk: hip, dolgu: z[0] + '-soft', renk: z[0] }) + trakea(S, M) + diyafram(S, M, hip, hip);
    const cx = dar ? W / 2 : 430, cy = dar ? 296 : 186, dy = dar ? 34 : 30;
    [['Riesgo de complicaciones posop. ↑', v < 50, 'warn'], ['Hablar de ventilación posop./UCI', v < 50, 'warn'], ['Retención de CO₂ (bronquitis)', v < 25, 'crit'], ['HTP (bronquitis)', v < 25, 'crit']]
      .forEach(([a, on, c], k) => { s += cip(S, cx, cy + k * dy, a, on, c); });
    return s;
  }
  function sigaraCiz(S, p) {
    const dar = S.dar, xL = dar ? 50 : 76, xR = dar ? 360 : 610, yT = dar ? 44 : 40, yB = dar ? 390 : 236;
    const X = (d) => xL + Math.sqrt(d / 60) * (xR - xL), Y = (v) => yB - (v / 100) * (yB - yT);
    let s = S.kutu(X(42), yT, X(56) - X(42), yB - yT, { dolgu: 'ok-soft', renk: 'ok-soft', r: 0, w: 0.5 });
    s += S.t((X(42) + X(56)) / 2, yT + 16, '6–8 sem', { a: 'middle', c: 'b k', renk: 'ok' });
    [[0, '0'], [1, '24 h'], [7, '1 sem'], [14, '2 sem'], [28, '4 sem'], [42, '6 sem'], [56, '8 sem']].forEach(([d, a]) => {
      s += S.cizgi([[X(d), yT], [X(d), yB]], { renk: 'line', w: 1, soluk: true }) + S.t(X(d), yB + 17, a, { a: 'middle', c: 'k m' });
    });
    s += S.cizgi([[xL, yT], [xL, yB], [xR, yB]], { renk: 'ink', w: 1.8 });
    s += S.t((xL + xR) / 2, yB + 38, 'Tiempo desde que dejó de fumar', { a: 'middle', c: 'k' });
    s += S.t(xL - 16, (yT + yB) / 2, 'Nivel relativo', { a: 'middle', c: 'k', r: -90 });
    const co = (d) => 100 * Math.exp(-d / 0.25), mk = (d) => 15 + 85 * Math.exp(-d / 15);
    const pts = (f) => { const a = []; for (let k = 0; k <= 120; k++) { const d = 60 * Math.pow(k / 120, 2); a.push([X(d), Y(f(d))]); } return a; };
    s += S.cizgi(pts(co), { renk: 'clin', w: 3 }) + S.cizgi(pts(mk), { renk: 'warn', w: 3 });
    s += S.t(X(1.2), Y(9), 'Carga de COHb / MetHb', { c: 'b k', renk: 'clin' });
    s += S.t(xR - 4, Y(dar ? 58 : 52), ['Moco · secreciones', 'complicación pulmonar'], { a: 'end', c: 'b k', renk: 'warn', lh: 18 });
    const g = p.gun;
    s += S.cizgi([[X(g), yT], [X(g), yB]], { renk: 'accent', w: 2 });
    s += S.daire(X(g), Y(co(g)), 5.5, { dolgu: 'clin', renk: 'paper', w: 1.6 }) + S.daire(X(g), Y(mk(g)), 5.5, { dolgu: 'warn', renk: 'paper', w: 1.6 });
    return s;
  }
  function fizyoCiz(S, t) {
    const dar = S.dar, ox = dar ? 30 : 40, oy = dar ? 8 : 26, br = nefes(t, 5);
    const q = RM ? 0.6 : Math.max(0, Math.sin((2 * PI * t) / 5));
    let s = '';
    /* teşvik spirometresi: taban, saydam silindir + piston, akım göstergesi, hortum, ağızlık */
    s += yol(S, egri([[ox + 200, oy + 242], [ox + 250, oy + 236], [ox + 262, oy + 170], [ox + 268, oy + 104]].map((a) => a), false), { renk: 'muted', w: 13 });
    s += yol(S, egri([[ox + 200, oy + 242], [ox + 250, oy + 236], [ox + 262, oy + 170], [ox + 268, oy + 104]], false), { renk: 'line', w: 9 }).replace('stroke-linecap:round', 'stroke-linecap:butt;stroke-dasharray:3 3');
    s += yol(S, `M${ox + 258} ${oy + 104}h20l-3 -26h-14Z`, { dolgu: 'line', renk: 'muted', w: 1.6 });
    s += S.kutu(ox + 16, oy + 232, 196, 26, { dolgu: 'line', renk: 'muted', r: 9 });
    s += S.kutu(ox + 36, oy + 30, 96, 204, { dolgu: 'paper', renk: 'muted', r: 14, w: 2.2 });
    for (let j = 0; j < 8; j++) s += S.cizgi([[ox + 40, oy + 52 + j * 22], [ox + (j % 2 ? 50 : 56), oy + 52 + j * 22]], { renk: 'muted', w: 1.2 });
    s += yol(S, `M${ox + 132} ${oy + 64}l9 -6v12Z`, { dolgu: 'ok', renk: 'ok', w: 1 });
    const py = oy + 214 - 150 * br;
    s += S.cizgi([[ox + 84, py + 14], [ox + 84, oy + 232]], { renk: 'muted', w: 3 });
    s += S.kutu(ox + 42, py, 84, 14, { dolgu: 'clin', renk: 'clin', r: 4 });
    s += S.kutu(ox + 150, oy + 84, 34, 150, { dolgu: 'paper', renk: 'muted', r: 12, w: 2 });
    s += S.daire(ox + 167, oy + 220 - 110 * q, 9, { dolgu: 'warn', renk: 'paper', w: 1.4 });
    s += S.t(ox + 84, oy + 22, 'volumen', { a: 'middle', c: 'k m' }) + S.t(ox + 167, oy + 76, 'flujo', { a: 'middle', c: 'k m' });
    s += S.t(ox + 114, oy + 280, 'Espirometría incentivada', { a: 'middle', c: 'b' });
    /* akciğer: derin solukla genişler, sekresyon trakeaya doğru taşınır */
    const M = dar ? harita(78, 360, 1.12) : harita(390, 74, 1.1);
    s += kaburga(S, M) + akciger(S, M, 'R', { yuk: -10 * br }) + akciger(S, M, 'L', { yuk: -10 * br }) + trakea(S, M) + diyafram(S, M, -10 * br, -10 * br);
    const yolR = [[30, 72], [52, 55], [80, 41], [100, 26], [100, -20]];
    s += S.akis(yolR.map((a) => M(a[0], a[1])), t, { renk: 'warn', n: 3, hiz: 0.12, r: 4.5 });
    s += S.akis(yolR.map((a) => M(200 - a[0], a[1])), t + 1.3, { renk: 'warn', n: 3, hiz: 0.12, r: 4.5 });
    const lx = dar ? 190 : 500, ly = dar ? 300 : 238;
    s += S.t(lx, ly, 'Inspiración profunda: el pulmón se expande', { a: 'middle', c: 'b k', renk: 'basic' });
    s += S.t(lx, ly + 20, 'Tos · percusión · drenaje postural', { a: 'middle', c: 'k' });
    s += S.t(lx, ly + 38, 'eleva las secreciones', { a: 'middle', c: 'k', renk: 'warn' });
    return s;
  }
  function rejyonalCiz(S, t) {
    const dar = S.dar, br = nefes(t, 4);
    const M = dar ? harita(50, 96, 1.4) : harita(195, 72, 1.25);
    const yR = 18, yL = 4 - 16 * br;
    let s = kaburga(S, M);
    s += akciger(S, M, 'R', { yuk: yR, dolgu: 'warn-soft', renk: 'warn' }) + akciger(S, M, 'L', { yuk: yL }) + trakea(S, M);
    s += diyafram(S, M, yR, yL, { rR: 'crit', rL: 'clin', w: 3.6 });
    const sinR = [[86, -28], [85, 0], [83, 30], [76, 56], [54, 68]].map((a) => M(a[0], a[1]));
    const sinL = [[114, -28], [115, 0], [117, 30], [124, 54], [146, 82 - yL]].map((a) => M(a[0], a[1]));
    s += yol(S, egri(sinR.slice(0, 2), false), { renk: 'warn', w: 2.4 }) + yol(S, egri(sinR.slice(1), false), { renk: 'warn', w: 2.4, kesik: true });
    s += yol(S, egri(sinL, false), { renk: 'ok', w: 2.4 });
    const bk = M(86, -20);
    s += S.daire(bk[0], bk[1], 8, { dolgu: 'crit-soft', renk: 'crit', w: 2 }) + S.cizgi([[bk[0] - 5, bk[1] - 5], [bk[0] + 5, bk[1] + 5]], { renk: 'crit', w: 2.2 }) + S.cizgi([[bk[0] + 5, bk[1] - 5], [bk[0] - 5, bk[1] + 5]], { renk: 'crit', w: 2.2 });
    if (dar) {
      s += S.t(bk[0] - 14, bk[1] - 12, 'Bloqueo interescalénico', { a: 'end', c: 'b k', renk: 'crit' });
      s += S.t(190, 290, 'Lado del bloqueo: se interrumpe la conducción del nervio frénico,', { a: 'middle', c: 'k', renk: 'crit' });
      s += S.t(190, 310, 'el hemidiafragma asciende y no desciende', { a: 'middle', c: 'k', renk: 'crit' });
      s += S.t(190, 340, 'Lado contrario: el diafragma desciende en la inspiración', { a: 'middle', c: 'k', renk: 'clin' });
    } else {
      s += S.t(bk[0] - 14, bk[1] - 4, 'Bloqueo interescalénico', { a: 'end', c: 'b k', renk: 'crit' });
      const n1 = M(84, 20), d1 = M(30, 86 - yR);
      s += S.cizgi([[176, 122], [n1[0] - 4, n1[1]]], { renk: 'muted', w: 1 }) + S.t(172, 118, ['Nervio frénico', 'sin conducción'], { a: 'end', c: 'k', lh: 17 });
      s += S.cizgi([[176, 214], [d1[0], d1[1] + 2]], { renk: 'muted', w: 1 }) + S.t(172, 210, ['Hemidiafragma', 'sube, no baja'], { a: 'end', c: 'k', renk: 'crit', lh: 17 });
      const d2 = M(170, 86 - yL);
      s += S.cizgi([[462, 214], [d2[0], d2[1] + 2]], { renk: 'muted', w: 1 }) + S.t(466, 210, ['Lado contrario:', 'baja al inspirar'], { c: 'k', renk: 'clin', lh: 17 });
      s += S.t(466, 118, ['Nervio frénico', 'íntegro'], { c: 'k', lh: 17 });
    }
    return s;
  }
  const PR_AD = { sft: 'Riesgo (PFR)', sigara: 'Dejar de fumar', fizyo: 'Fisioterapia', rejyonal: 'Bloqueo regional' };
  VIZ.kl05b_preop = (el) => {
    const temiz = SEKIL.sahne(el, {
      baslik: 'Preparación preoperatoria y límites del bloqueo regional en la EPOC',
      vb: [640, 300], vbDar: [380, 500], hareket: true,
      secenek: { id: 'g', ad: 'Paso', liste: Object.keys(PR_AD).map((d) => ({ d, ad: PR_AD[d] })) },
      param: [
        { id: 'fev', ad: 'VEF₁ (% del previsto)', min: 10, max: 100, adim: 5, deger: 40 },
        { id: 'gun', ad: 'Tiempo sin fumar', min: 0, max: 60, adim: 1, deger: 1, birim: 'días' }
      ],
      ciz: (S, t, p) => (p.g === 'sft' ? sftCiz(S, p) : p.g === 'sigara' ? sigaraCiz(S, p) : p.g === 'fizyo' ? fizyoCiz(S, t) : rejyonalCiz(S, t)),
      metin: (p) => {
        if (p.g === 'sft') {
          return p.fev < 25 ? 'El paciente con VEF₁ < 25% (< 1 L en varones) presenta disnea con actividad mínima; si predomina la bronquitis crónica, suelen coexistir retención de CO₂ e hipertensión pulmonar. La posibilidad de ventilación y cuidados intensivos posoperatorios se comenta de antemano con el paciente y el cirujano. [[K7 s. 997–998]]'
            : p.fev < 50 ? 'Un VEF₁ < 50% (1,2–1,5 L) suele acompañarse de disnea de esfuerzo; los pacientes con valores en las PFR inferiores al 50% de los previstos tienen el mayor riesgo de complicaciones pulmonares posoperatorias. [[K7 s. 997–998]] En ellos puede ser necesaria la ventilación posoperatoria durante un tiempo, sobre todo tras cirugía abdominal alta y torácica. [[K7 s. 1000]]'
              : p.fev <= 80 ? 'El VEF₁ está por encima del 50% del previsto; aun así se interroga por los cambios recientes de disnea, esputo y sibilancias, se revisan las PFR, la radiografía (bullas) y la gasometría, y se evalúa la cardiopatía asociada. [[K7 s. 997]]'
                : 'En el paciente que responde al broncodilatador y tiene un VEF₁ por encima del 80% del previsto, las exacerbaciones agudas se tratan con un broncodilatador de acción corta; a medida que empeoran el VEF₁ y los síntomas se añaden un broncodilatador de acción prolongada y un corticoide inhalado. [[K7 s. 997]]';
        }
        if (p.g === 'sigara') {
          return (p.gun < 1 ? 'La exposición aguda al humo del tabaco aporta CO, que aumenta la carboxihemoglobina, y NO y NO₂, que pueden formar metahemoglobina. ' : 'Incluso solo 24 horas de abstinencia reducen la carga de CO y NO/NO₂ y aportan un beneficio teórico en la capacidad de transporte de oxígeno de la hemoglobina. ')
            + (p.gun >= 42 ? 'Una abstinencia de al menos 6–8 semanas reduce las secreciones y las complicaciones pulmonares. ' : 'Como el tabaco aumenta la producción de moco y reduce su aclaramiento, hay que dejar de fumar al menos 6–8 semanas antes para reducir las secreciones y las complicaciones. ') + '[[K7 s. 998]]';
        }
        if (p.g === 'fizyo') return 'La espirometría incentivada, los ejercicios de respiración profunda, la tos, la percusión torácica y el drenaje postural pueden reducir las complicaciones pulmonares posoperatorias. El broncodilatador de acción prolongada y los mucolíticos se mantienen el día de la cirugía y las exacerbaciones se tratan de forma agresiva; con una preparación corta e intensiva la mejoría es más limitada que en el asma. [[K7 s. 998]]';
        return 'El bloqueo interescalénico es una opción menos atractiva en pacientes con enfermedad pulmonar porque puede paralizar el hemidiafragma ipsilateral. [[K7 s. 998–999]] La anestesia espinal o epidural alta reduce los volúmenes pulmonares, limita la actividad de los músculos respiratorios accesorios y hace que la tos sea ineficaz; la pérdida de propiocepción torácica y la posición de litotomía o de decúbito lateral pueden aumentar la disnea en el paciente despierto. [[K7 s. 998]]';
      }
    });
    paramGizle(el, { sft: [0], sigara: [1] });
    return temiz;
  };

  /* ---------- 3) Dinamik hiperinflasyon ve oto-PEEP: tek bölmeli akım–hacim modeli ---------- */
  const TAU = { koah: 2.0, tedavi: 1.1, normal: 0.5 };
  function otoModel(p) {
    const cyc = 60 / p.rr, ti = cyc / (1 + p.ie), te = cyc - ti, tau = TAU[p.d];
    const e = Math.exp(-te / tau), vt = 0.5;
    return { cyc, ti, te, tau, vt, vtr: (vt * e) / (1 - e), mv: p.rr * vt };
  }
  function otoAn(m, tc) {
    if (tc < m.ti) return { v: m.vtr + (m.vt * tc) / m.ti, q: m.vt / m.ti, insp: true };
    const v = (m.vtr + m.vt) * Math.exp(-(tc - m.ti) / m.tau);
    return { v, q: -v / m.tau, insp: false, u: (tc - m.ti) / m.te };
  }
  function otoCiz(S, t, p) {
    const m = otoModel(p), dar = S.dar, W = S.w;
    const L = dar ? { x0: 58, x1: 362, vT: 40, vB: 128, fT: 170, fB: 290 } : { x0: 66, x1: 392, vT: 40, vB: 128, fT: 170, fB: 300 };
    const Tw = 2 * m.cyc, X = (tw) => L.x0 + (tw / Tw) * (L.x1 - L.x0);
    const Yv = (v) => L.vB - (v / 1.0) * (L.vB - L.vT);
    const fz = (L.fT + L.fB) / 2, Yq = (q) => fz - (q / 1.1) * ((L.fB - L.fT) / 2);
    const hap = m.vtr > 0.03;
    let s = '';
    if (m.vtr > 0.005) s += S.kutu(L.x0, Yv(m.vtr), L.x1 - L.x0, Yv(0) - Yv(m.vtr), { dolgu: 'warn-soft', renk: 'warn-soft', r: 0, w: 0.5 });
    s += S.cizgi([[L.x0, L.vT], [L.x0, L.vB], [L.x1, L.vB]], { renk: 'ink', w: 1.5 });
    s += S.cizgi([[L.x0, L.fT], [L.x0, L.fB]], { renk: 'ink', w: 1.5 }) + S.cizgi([[L.x0, fz], [L.x1, fz]], { renk: 'muted', w: 1.2 });
    s += S.t(L.x0 - 8, L.vT + 4, 'Volumen', { a: 'end', c: 'b k', r: dar ? 0 : 0 });
    s += S.t(L.x0 - 8, fz + 5, 'Flujo', { a: 'end', c: 'b k' });
    s += S.t(L.x0 - 8, Yq(0.8) + 5, '+', { a: 'end', c: 'k m' }) + S.t(L.x0 - 8, Yq(-0.8) + 5, '−', { a: 'end', c: 'k m' });
    s += S.t(L.x1, L.vB + 16, 'nivel de CRF en reposo', { a: 'end', c: 'k m' });
    if (hap) s += S.t(L.x0 + 4, L.vB + 16, 'sombreado: volumen atrapado', { c: 'k', renk: 'warn' });
    const vp = [], qp = [];
    for (let k = 0; k <= 200; k++) { const tw = (k / 200) * Tw, a = otoAn(m, k === 200 ? m.cyc - 1e-6 : tw % m.cyc); vp.push([X(tw), Yv(a.v)]); qp.push([X(tw), Yq(a.q)]); }
    /* soluk sınırlarında akımın dikey geçişi */
    s += S.cizgi(vp, { renk: 'basic', w: 2.6 }) + S.cizgi(qp, { renk: 'clin', w: 2.6 });
    if (hap) [1, 2].forEach((k) => { s += S.daire(X(k * m.cyc), Yq(-m.vtr / m.tau), 5, { dolgu: 'crit', renk: 'paper', w: 1.4 }); });
    const tw = RM ? m.cyc * 1.55 : t % Tw, a = otoAn(m, tw % m.cyc);
    s += S.cizgi([[X(tw), L.vT - 4], [X(tw), L.fB]], { renk: 'accent', w: 1.6 });
    s += S.daire(X(tw), Yv(a.v), 4.5, { dolgu: 'basic', renk: 'paper', w: 1.3 }) + S.daire(X(tw), Yq(a.q), 4.5, { dolgu: 'clin', renk: 'paper', w: 1.3 });
    const st = hap ? (dar ? ['Nuevo ciclo antes de que el flujo llegue a cero:', 'atrapamiento aéreo → iPEEP'] : ['Nuevo ciclo antes de que el flujo llegue a cero: atrapamiento aéreo → iPEEP']) : ['Espiración completa: el flujo llega a cero'];
    s += S.t(L.x0, L.fB + 22, st, { c: 'b k', renk: hap ? 'crit' : 'ok', lh: 19 });

    /* küçük hava yolu + alveol kümesi */
    const k = dar ? 1.3 : 1.0, ax = dar ? 30 : 432, ay = dar ? 430 : 104, A = (x, y) => [ax + k * x, ay + k * y];
    const kol = TAU[p.d] > 1.5 ? 11 : TAU[p.d] > 0.8 ? 7 : 2;
    const daral = a.insp ? 0 : kol * Math.min(1, 0.3 + (1 - (a.u || 0)));
    const rAt = (x) => 18 - 6 * (x / 124) - daral * Math.exp(-Math.pow((x - 62) / 22, 2));
    const ust = [], alt = [];
    for (let x = 0; x <= 124; x += 6) { ust.push(A(x, -rAt(x))); alt.push(A(x, rAt(x))); }
    const kayip = p.d !== 'normal';
    for (let j = 0; j < 7; j++) {
      const x = 8 + j * 18;
      [[-1, -1], [1, 1]].forEach(([sy]) => {
        const p0 = A(x, sy * rAt(x)), p1 = A(x + (j % 2 ? 8 : -8), sy * (rAt(x) + 22));
        s += yol(S, `M${r1(p0[0])} ${r1(p0[1])}L${r1(p1[0])} ${r1(p1[1])}`, { renk: 'basic', w: 1.6, op: kayip ? 0.3 : 0.9, kesik: kayip });
      });
    }
    s += yol(S, egri(ust, false) + 'L' + egri([...alt].reverse(), false).slice(1) + 'Z', { dolgu: 'paper', renk: 'clin', w: 2.6 });
    [30, 62, 94].forEach((x) => {
      const w0 = p.d === 'koah' ? 4 : 2, c0 = A(x, 0), ry = (rAt(x) + 3) * k;
      s += `<ellipse cx="${r1(c0[0])}" cy="${r1(c0[1])}" rx="${r1(5 * k)}" ry="${r1(ry)}" style="fill:none;stroke:${S.renk('clin')};stroke-width:${w0};opacity:0.5"/>`;
    });
    s += S.akis([A(2, 0), A(150, 0)], t, { renk: a.insp ? 'basic' : 'warn', n: 3, hiz: a.insp ? 0.6 : 0.25, ters: !a.insp, r: 3.6 });
    const cx = 155, rr = 13 + 10 * a.v, rr0 = 13;
    const of = [[0, 0], [-1, -1], [-1, 1], [1, -1], [1, 1]];
    of.forEach(([dx, dy]) => { const c = A(cx + dx * 20, dy * 19); s += S.daire(c[0], c[1], rr * k, { dolgu: hap ? 'warn-soft' : 'basic-soft', renk: hap ? 'warn' : 'basic', w: 1.8 }); });
    of.forEach(([dx, dy]) => { const c = A(cx + dx * 20, dy * 19); s += `<circle cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r1(rr0 * k)}" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.3;stroke-dasharray:4 3"/>`; });
    const l1 = A(62, -44), l2 = A(62, 46), l3 = A(cx, -52);
    s += S.t(l1[0], l1[1], 'Vía aérea pequeña', { a: 'middle', c: 'b k' });
    s += S.t(l2[0], l2[1] + 4, ['Fibras elásticas', '(tracción radial)'], { a: 'middle', c: 'k', renk: 'basic', lh: 16 });
    s += S.t(l3[0], l3[1] - 4, 'Alvéolo (discontinua: CRF en reposo)', { a: 'middle', c: 'k' });

    /* çubuklar ve sonuç çipleri */
    const bx0 = dar ? 24 : 432, bx1 = dar ? 356 : 630, by = dar ? 542 : 196;
    const bar = (y, lab, oran, col) => S.t(bx0, y, lab, { c: 'b k' }) + S.kutu(bx0, y + 6, bx1 - bx0, 12, { dolgu: 'paper', renk: 'line', r: 6, w: 1 }) + S.kutu(bx0, y + 6, Math.max(6, (bx1 - bx0) * Math.min(1, oran)), 12, { dolgu: col, renk: col, r: 6, w: 1 });
    s += bar(by, 'Atrapamiento aéreo (iPEEP)', m.vtr / 0.45, hap ? 'warn' : 'ok');
    s += bar(by + 40, m.mv <= 5 ? 'Ventilación minuto ↓ (hipercapnia permisiva)' : 'Ventilación minuto', m.mv / 10, 'basic');
    const lit = m.vtr > 0.12, chips = [['Lesión pulmonar', 'crit'], ['Inestabilidad hemodinámica', 'crit'], ['Hipercapnia', 'warn'], ['Acidosis', 'warn']];
    if (dar) chips.forEach(([a, c], j) => { s += cip(S, W / 2, 626 + j * 32, a, lit, c); });
    else { let x = 70; chips.forEach(([a, c]) => { const w = a.length * 7.8 + 18; s += cip(S, x + w / 2, 352, a, lit, c); x += w + 14; }); s += S.t(x, 357, '← hiperinsuflación dinámica', { c: 'k m' }); }
    return s;
  }
  VIZ.kl05b_otopeep = (el) => SEKIL.sahne(el, {
    baslik: 'Hiperinsuflación dinámica y auto-PEEP (iPEEP)',
    vb: [640, 370], vbDar: [380, 740], hareket: true,
    secenek: { id: 'd', ad: 'Vía aérea', liste: [{ d: 'koah', ad: 'EPOC + broncoespasmo' }, { d: 'tedavi', ad: 'Broncoespasmo tratado' }, { d: 'normal', ad: 'Pulmón normal' }] },
    param: [
      { id: 'rr', ad: 'Frecuencia respiratoria', min: 6, max: 20, adim: 1, deger: 16, birim: '/min' },
      { id: 'ie', ad: 'Relación I:E (1:x)', min: 1, max: 4, adim: 0.5, deger: 1.5 }
    ],
    ciz: otoCiz,
    metin: (p) => {
      const m = otoModel(p), hap = m.vtr > 0.03;
      let s = hap
        ? 'Cuando el flujo espiratorio está limitado, una nueva respiración comienza antes de que el flujo llegue a cero: se producen atrapamiento aéreo, hiperinsuflación dinámica y aumento de la iPEEP, lo que puede causar lesión pulmonar, inestabilidad hemodinámica, hipercapnia y acidosis. [[K7 s. 999]]'
        : 'Cuando queda tiempo suficiente para la exhalación, el flujo llega a cero y no hay atrapamiento aéreo; reducir la frecuencia respiratoria y la relación I:E da tiempo a la exhalación. [[K7 s. 999]]';
      if (p.d === 'koah') s += ' En el enfisema, la pérdida del retroceso elástico, que mantiene la tracción radial, provoca el cierre precoz de las vías aéreas pequeñas en la espiración. [[K7 s. 996]]';
      if (p.d === 'tedavi') s += ' Los anestésicos con efecto broncodilatador corrigen solo el componente reversible; incluso con anestesia profunda puede persistir una obstrucción espiratoria marcada. [[K7 s. 999]]';
      if (m.mv <= 5) s += ' Al disminuir la ventilación minuto se acepta la hipercapnia permisiva; con una reserva cardiovascular adecuada, una PaCO₂ de hasta 70 mmHg se tolera bien a corto plazo. [[K7 s. 999]]';
      else if (hap) s += ' Cuatro medidas: frecuencia respiratoria y relación I:E ↓, hipercapnia permisiva, PEEP extrínseca baja y tratamiento agresivo del broncoespasmo. [[K7 s. 999]]';
      return s;
    }
  });

  /* ---------- 4) Akut restriktif hastalıkta akciğer koruyucu ventilasyon ---------- */
  function basincHesapla(vt, p) {
    const cEff = p.c === 'akut' ? 0.28 : 0.85;
    return p.peep + vt / cEff;
  }
  VIZ.kl05b_koruyucu = (el) => SEKIL.grafik(el, {
    baslik: 'Volumen corriente y presión de la vía aérea en la enfermedad restrictiva aguda',
    vb: [640, 320], vbDar: [380, 360],
    x: { min: 3, max: 11, ad: 'Volumen corriente (mL/kg)', adimlar: [3, 4, 6, 8, 10] },
    y: { min: 0, max: 50, ad: 'Presión vía aérea (cmH₂O)', adimlar: [0, 10, 20, 30, 40, 50] },
    secenek: { id: 'c', ad: 'Distensibilidad pulmonar', liste: [{ d: 'akut', ad: 'Restrictivo agudo (SDRA / edema)' }, { d: 'norm', ad: 'Distensibilidad normal' }] },
    param: [
      { id: 'vt', ad: 'Volumen corriente', min: 4, max: 10, adim: 0.5, deger: 5, birim: 'mL/kg' },
      { id: 'peep', ad: 'PEEP', min: 5, max: 14, adim: 1, deger: 8, birim: 'cmH₂O' }
    ],
    bolgeler: () => [{ x1: 4, x2: 6, renk: 'ok-soft', ad: 'Objetivo: 4–6 mL/kg' }],
    yatay: () => [{ y: 30, renk: 'crit', ad: 'Límite de seguridad: 30 cmH₂O' }],
    egriler: [
      { f: (x, p) => p.peep + x / 0.85, renk: 'muted', kesik: true, w: 2, ad: 'Normal', adYer: 0.9 },
      { f: (x, p) => p.peep + x / 0.28, renk: 'crit', w: 3, goster: (p) => p.c === 'akut' }
    ],
    noktalar: (p) => {
      const y = basincHesapla(p.vt, p);
      return [{ x: p.vt, y, renk: y > 30 ? 'crit' : 'ok' }];
    },
    ek: (S, p, X, Y) => {
      const y = basincHesapla(p.vt, p), col = y > 30 ? 'crit' : 'ok';
      const dy = y > 21 && y <= 30 ? 20 : -12;
      let s = S.t(X(p.vt) + 10, Y(y) + dy, `${String(Math.round(y * 10) / 10).replace('.', ',')} cmH₂O`, { c: 'b k', renk: col });
      if (p.c === 'akut') s += S.t(X(8.4), Y(44.5), 'Distensibilidad reducida', { a: 'end', c: 'b k', renk: 'crit' });
      return s;
    },
    okuma: (p) => {
      const y = basincHesapla(p.vt, p);
      const fazla = y > 30;
      const vtUyar = p.vt > 6 ? 'El volumen corriente supera el rango de 4–6 mL/kg; aumenta el riesgo de barotrauma y volutrauma.' : 'El volumen corriente está en el intervalo de 4–6 mL/kg recomendado para la protección pulmonar; para mantener la ventilación minuto, la frecuencia se eleva a 14–18 resp/min.';
      const pUyar = fazla ? ' ¡La presión de la vía aérea supera el límite de 30 cmH₂O!' : ' La presión de la vía aérea está por debajo del límite de 30 cmH₂O.';
      return `${vtUyar}${pUyar} La hipercapnia permisiva puede aumentar la resistencia vascular pulmonar y deteriorar la función del ventrículo derecho. [[K7 s. 1001]]`;
    }
  });

  /* ---------- 5) Kronik interstisyel hastalık, ECMO ve ekstrinsik kısıtlanma ---------- */
  const DAMAR = [[[-1, -0.1], [-0.5, -0.15], [0, -0.35], [0.5, -0.62]], [[-0.5, -0.15], [-0.1, 0.05], [0.4, 0.1], [0.92, 0.05]], [[-1, 0.2], [-0.4, 0.35], [0.1, 0.6], [0.35, 0.88]], [[-0.1, 0.05], [0.2, -0.15], [0.62, -0.25]], [[-0.4, 0.35], [0, 0.3], [0.52, 0.45]]];
  function doku(S, cx, cy, r, evre, id) {
    const P = (x, y) => [cx + x * r, cy + y * r];
    let s = `<clipPath id="kl05b-ild${id}"><circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}"/></clipPath><g clip-path="url(#kl05b-ild${id})">`;
    s += S.daire(cx, cy, r, { dolgu: 'basic-soft', renk: 'basic-soft', w: 0 });
    const damar = (op) => DAMAR.map((a) => yol(S, egri(a.map((q) => P(q[0], q[1])), false), { renk: 'basic', w: 2.4, op })).join('');
    if (evre === 0) {
      s += damar(0.75) + S.daire(cx, cy, r, { dolgu: 'muted', renk: 'muted', w: 0 }).replace('opacity:1', 'opacity:0.3');
    } else if (evre === 1) {
      s += damar(0.6);
      const N = 7, g = [];
      for (let i = 0; i <= N; i++) { g[i] = []; for (let j = 0; j <= N; j++) g[i][j] = P(-1 + (2 * i) / N + (rnd(i * 9 + j) - 0.5) * 0.18, -1 + (2 * j) / N + (rnd(j * 7 + i + 50) - 0.5) * 0.18); }
      let d = '';
      for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
        if (i < N) d += `M${r1(g[i][j][0])} ${r1(g[i][j][1])}L${r1(g[i + 1][j][0])} ${r1(g[i + 1][j][1])}`;
        if (j < N) d += `M${r1(g[i][j][0])} ${r1(g[i][j][1])}L${r1(g[i][j + 1][0])} ${r1(g[i][j + 1][1])}`;
      }
      s += yol(S, d, { renk: 'ink', w: 1.3, op: 0.45 });
      for (let n = 0; n < 16; n++) { const q = P(rnd(n + 3) * 1.8 - 0.9, rnd(n + 31) * 1.8 - 0.9); s += S.daire(q[0], q[1], r * 0.045, { dolgu: 'ink', renk: 'ink', w: 0 }).replace('opacity:1', 'opacity:0.6'); }
    } else {
      s += S.daire(cx, cy, r, { dolgu: 'muted', renk: 'muted', w: 0 }).replace('opacity:1', 'opacity:0.3');
      const rc = 0.14;
      for (let row = -4; row <= 4; row++) for (let col = -4; col <= 4; col++) {
        const x = col * rc * 1.9 + (row % 2 ? rc * 0.95 : 0), y = row * rc * 1.65, dd = Math.hypot(x, y);
        if (dd > 1.05 || (dd < 0.42 && rnd(row * 13 + col) > 0.35)) continue;
        const q = P(x, y);
        s += S.daire(q[0], q[1], r * rc * (0.75 + rnd(row * 5 + col + 9) * 0.3), { dolgu: 'paper', renk: 'ink', w: 2.2 });
      }
    }
    return s + `</g>` + S.daire(cx, cy, r, { dolgu: 'none', renk: 'muted', w: 2 });
  }
  function vcGosterge(S, x0, x1, y, vc) {
    const X = (v) => x0 + (v / 80) * (x1 - x0);
    let s = S.t(x0, y - 18, 'Capacidad vital (mL/kg)', { c: 'b k' });
    const dur = vc < 15 ? ['crit', 'alteración grave'] : vc > 70 ? ['ok', 'normal'] : ['warn', 'reducida'];
    s += S.t(x1, y - 18, `${vc} mL/kg: ${dur[1]}`, { a: 'end', c: 'b k', renk: dur[0] });
    [[0, 15, 'crit'], [15, 70, 'warn'], [70, 80, 'ok']].forEach(([a, b, c]) => { s += S.kutu(X(a), y, X(b) - X(a), 20, { dolgu: c + '-soft', renk: c, r: 0, w: 1 }); });
    [0, 15, 70, 80].forEach((v) => { s += S.t(X(v), y + 38, String(v), { a: 'middle', c: 'k b' }); });
    s += S.t(X(7.5), y + 15, '< 15', { a: 'middle', c: 'k', renk: 'crit' });
    s += yol(S, `M${r1(X(vc))} ${y - 1}l-8 -11h16Z`, { dolgu: 'ink', renk: 'ink', w: 1 }) + S.cizgi([[X(vc), y], [X(vc), y + 20]], { renk: 'ink', w: 3 });
    return s;
  }
  function ildCiz(S, p) {
    const ad = [['Vidrio deslustrado', 'inicial'], ['Reticulonodular', 'después'], ['Panal de abeja', 'fase terminal']];
    let s = '';
    if (S.dar) {
      [0, 1, 2].forEach((i) => {
        const cy = 74 + i * 128;
        s += doku(S, 110, cy, 56, i, i);
        s += S.t(188, cy - 4, ad[i][0], { c: 'b' }) + S.t(188, cy + 18, ad[i][1], { c: 'k m' });
        if (i < 2) s += S.ok([[110, cy + 60], [110, cy + 70]], { renk: 'muted', w: 2 });
      });
      s += vcGosterge(S, 24, 356, 430, p.vc);
    } else {
      [0, 1, 2].forEach((i) => {
        const cx = 120 + i * 200;
        s += doku(S, cx, 94, 66, i, i);
        s += S.t(cx, 184, ad[i][0], { a: 'middle', c: 'b' }) + S.t(cx, 202, ad[i][1], { a: 'middle', c: 'k m' });
        if (i < 2) s += S.ok([[cx + 76, 94], [cx + 124, 94]], { renk: 'muted', w: 2.2 });
      });
      s += vcGosterge(S, 60, 600, 244, p.vc);
    }
    return s;
  }
  function boru(S, pts, col, w) {
    const d = egri(pts, false);
    return yol(S, d, { renk: col, w }) + yol(S, d, { renk: col + '-soft', w: w - 4 });
  }
  function ecmoPanel(S, ox, oy, tip, t) {
    const L = (x, y) => [ox + x, oy + y], Ls = (a) => a.map((q) => L(q[0], q[1]));
    const va = tip === 'va';
    let s = '';
    const M = harita(ox + 135, oy + 24, 0.45);
    s += `<g style="opacity:${va ? 0.4 : 0.5}">` + akciger(S, M, 'R') + akciger(S, M, 'L') + '</g>';
    s += S.t(ox + 132, oy + 52, 'Pulmón', { a: 'end', c: 'k m' });
    s += boru(S, Ls([[130, 236], [130, 120], [150, 104]]), 'basic', 14);
    s += boru(S, Ls([[192, 92], [198, 70], [222, 62], [238, 76], [238, 236]]), 'crit', 14);
    const kalp = Ls([[-28, -18], [-6, -27], [20, -24], [32, -6], [26, 14], [10, 30], [-2, 38], [-18, 24], [-30, 4]].map((q) => [178 + q[0], 116 + q[1]]));
    s += `<g style="opacity:${va ? 0.4 : 1}">` + yol(S, egri(kalp, true), { dolgu: 'crit-soft', renk: 'crit', w: 2 }) + yol(S, egri(Ls([[180, 92], [176, 118], [172, 150]]), false), { renk: 'crit', w: 1.2, op: 0.5 }) + '</g>';
    s += S.t(ox + 178, oy + 121, 'Corazón', { a: 'middle', c: 'b k' });
    const dren = Ls([[130, 176], [130, 250], [60, 250], [60, 222]]), pk = Ls([[60, 190], [60, 172]]);
    const don = va ? Ls([[60, 110], [60, 10], [238, 10], [238, 132]]) : Ls([[60, 110], [60, 88], [124, 88], [130, 98]]);
    s += S.cizgi(dren, { renk: 'basic', w: 4 }) + S.cizgi(pk, { renk: 'basic', w: 4 }) + S.cizgi(don, { renk: 'crit', w: 4 });
    s += S.akis(dren, t, { renk: 'basic', n: 3, hiz: 0.35, r: 3.6 }) + S.akis(don, t, { renk: 'crit', n: va ? 5 : 3, hiz: va ? 0.22 : 0.35, r: 3.6 });
    const pc = L(60, 206), a0 = RM ? 0 : t * 5;
    s += S.daire(pc[0], pc[1], 16, { dolgu: 'paper', renk: 'ink', w: 2 });
    for (let j = 0; j < 3; j++) { const a = a0 + (j * 2 * PI) / 3; s += S.cizgi([pc, [pc[0] + 12 * Math.cos(a), pc[1] + 12 * Math.sin(a)]], { renk: 'muted', w: 2.4 }); }
    s += S.kutu(ox + 38, oy + 110, 44, 62, { dolgu: 'paper', renk: 'ink', r: 6, w: 2 });
    for (let j = 0; j < 8; j++) s += S.cizgi(Ls([[42, 116 + j * 7], [78, 116 + j * 7]]), { renk: j < 4 ? 'crit' : 'basic', w: 1.4, soluk: false });
    s += S.cizgi(Ls([[82, 128], [94, 128]]), { renk: 'muted', w: 3 }) + S.t(ox + 98, oy + 133, 'O₂', { c: 'k b', renk: 'muted' });
    s += S.t(ox + 30, oy + 141, 'Oxigenador', { a: 'middle', c: 'k', r: -90 });
    s += S.t(ox + 40, oy + 211, 'Bomba', { a: 'end', c: 'k' });
    s += S.t(ox + 120, oy + 228, 'Vena', { a: 'end', c: 'k', renk: 'basic' });
    s += S.t(ox + 248, oy + 206, 'Aorta', { c: 'k', renk: 'crit' });
    s += S.t(ox + 150, oy + 278, va ? 'ECMO VA' : 'ECMO VV', { a: 'middle', c: 'b', renk: va ? 'crit' : 'ok' });
    s += S.t(ox + 150, oy + 298, va ? 'retorno arterial: derivación cardiopulmonar' : 'función cardiaca conservada: retorno venoso', { a: 'middle', c: 'k' });
    return s;
  }
  function ekstHucre(S, cx, oy, k, tur) {
    const M = harita(cx - 100 * k, oy, k);
    let s = kaburga(S, M);
    if (tur === 0) {
      const R0 = akcNokta('R', { yuk: 0 }), R1 = akcNokta('R', { yuk: 24 });
      const sivi = [...[6, 7, 8, 9, 10].map((i) => R1[i]), [4, 70], ...[10, 9, 8, 7, 6].map((i) => [R0[i][0], R0[i][1] + 3])];
      s += yol(S, egri(sivi.map((q) => M(q[0], q[1])), true), { dolgu: 'basic', renk: 'basic', w: 1.4, op: 0.65 });
      s += akciger(S, M, 'R', { yuk: 24 }) + akciger(S, M, 'L') + diyafram(S, M, 0, 0);
    } else if (tur === 1) {
      s += yol(S, egri(akcNokta('R').map((q) => M(q[0], q[1])), true), { dolgu: 'paper', renk: 'muted', w: 1.6, kesik: true });
      s += akciger(S, M, 'R', { c: 0.55 }) + akciger(S, M, 'L') + diyafram(S, M, 0, 0);
      const h = M(26, 30); s += S.t(h[0], h[1], 'aire', { a: 'middle', c: 'k m' });
    } else if (tur === 2) {
      s += yol(S, egri([M(-4, 104), M(40, 150), M(100, 160), M(160, 150), M(204, 104)], false) + `L${M(204, 98).join(' ')}L${M(-4, 98).join(' ')}Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.6 });
      s += akciger(S, M, 'R', { yuk: 20 }) + akciger(S, M, 'L', { yuk: 20 }) + diyafram(S, M, 20, 20);
      [50, 150].forEach((x) => { s += S.ok([M(x, 140), M(x, 104)], { renk: 'warn', w: 2.2 }); });
    } else {
      s += yol(S, egri([M(100, -16), M(90, 26), M(112, 62), M(96, 104)], false), { renk: 'muted', w: 7, op: 0.55 });
      s += akciger(S, M, 'R', { c: 0.78, yuk: 8 }) + akciger(S, M, 'L') + diyafram(S, M, 8, 0);
    }
    return s + trakea(S, M);
  }
  const EKST_AD = [['Derrame pleural', ''], ['Neumotórax', ''], ['Presión intraabdominal ↑', 'ascitis · embarazo · hemorragia · obesidad'], ['Cifoescoliosis', 'pectus excavatum']];
  function ekstCiz(S) {
    let s = '';
    EKST_AD.forEach(([a, b], i) => {
      const dar = S.dar, cx = dar ? (i % 2 ? 285 : 95) : 80 + i * 160, oy = dar ? 50 + Math.floor(i / 2) * 250 : 58, k = dar ? 0.76 : 0.64;
      s += ekstHucre(S, cx, oy, k, i);
      const ly = oy + 168 * k + (dar ? 26 : 24);
      s += S.t(cx, ly, a, { a: 'middle', c: 'b k' });
      if (b) s += S.t(cx, ly + 19, dar ? b.replace(' · hemorragia · ', ' · ') : b, { a: 'middle', c: 'k m' });
    });
    return s;
  }
  const REST_AD = { ild: 'Fibrosis intersticial', ecmo: 'ECMO (VV / VA)', ekst: 'Restricción extrínseca' };
  VIZ.kl05b_restriktif = (el) => {
    const temiz = SEKIL.sahne(el, {
      baslik: 'Enfermedad intersticial crónica, ECMO y restricción extrínseca',
      vb: [640, 312], vbDar: [380, 620], hareket: true,
      secenek: { id: 'k', ad: 'Situación clínica', liste: Object.keys(REST_AD).map((d) => ({ d, ad: REST_AD[d] })) },
      param: [{ id: 'vc', ad: 'Capacidad vital', min: 5, max: 80, adim: 1, deger: 12, birim: 'mL/kg' }],
      ciz: (S, t, p) => (p.k === 'ild' ? ildCiz(S, p)
        : p.k === 'ecmo' ? (S.dar ? ecmoPanel(S, 40, 4, 'vv', t) + ecmoPanel(S, 40, 314, 'va', t) : ecmoPanel(S, 6, 4, 'vv', t) + ecmoPanel(S, 330, 4, 'va', t))
          : ekstCiz(S)),
      metin: (p) => {
        if (p.k === 'ild') {
          return 'En la enfermedad intersticial crónica la radiografía de tórax evoluciona desde el aspecto de vidrio deslustrado hasta patrones reticulonodulares y, por último, el aspecto de panal de abeja; las PFR muestran un patrón restrictivo y la DLCO disminuye. [[K7 s. 1002]] '
            + (p.vc < 15 ? 'Una capacidad vital inferior a 15 mL/kg indica una disfunción grave (normal > 70 mL/kg). ' : 'El umbral de disfunción grave es una capacidad vital < 15 mL/kg; el valor normal es > 70 mL/kg. ') + '[[K7 s. 1002]] La CRF reducida predispone a una hipoxemia rápida tras la inducción. [[K7 s. 1003]]';
        }
        if (p.k === 'ecmo') return 'En la ECMO, tras la anticoagulación, la sangre se extrae por cánulas venosas y pasa a un oxigenador de membrana; si la función cardiaca está conservada se devuelve al sistema venoso (VV) y, si es necesario, se bombea a la circulación arterial, sin pasar por el corazón ni los pulmones (VA). Así se obtiene un soporte temporal ante la insuficiencia cardiaca y pulmonar. [[K7 s. 1003]]';
        return 'Las enfermedades restrictivas extrínsecas impiden la expansión normal del pulmón y alteran el intercambio de gases: derrame pleural, neumotórax, masa mediastínica, cifoescoliosis, pectus excavatum, enfermedades neuromusculares, aumento de la presión intraabdominal por ascitis, embarazo o hemorragia, y obesidad marcada. El manejo anestésico es similar al de las enfermedades restrictivas intrínsecas. [[K7 s. 1003]] Los derrames pleurales grandes suelen drenarse antes de la anestesia; la distensión abdominal masiva se resuelve con aspiración nasogástrica o drenaje de la ascitis. [[K7 s. 1001]]';
      }
    });
    paramGizle(el, { ild: [0] });
    return temiz;
  };
})();
