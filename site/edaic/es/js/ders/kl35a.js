/* Klinik 35a: perioperatif TÖE, kantitatif ölçümler, FoCUS pencereleri. Tarifler: docs/tasarim/kl35a.md */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const { ticker, RM } = window.VIZ_YARDIM;
  const K = (s) => `[[K8 C1 s. ${s}]]`;

  /* ---------- çizim parçaları ---------- */
  const f = (v) => Math.round(v * 10) / 10;
  const n = (v, d = 0) => (+v).toFixed(d).replace('.', ',');
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const bump = (x, m, w) => Math.exp(-(((x - m) / w) ** 2));
  const rnd = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const c = (r) => (r && /^(color-mix|url)/.test(r) ? r : SEKIL.renk(r));
  const mix = (a, k, b = 'paper') => `color-mix(in srgb, ${c(a)} ${f(k)}%, ${c(b)})`;
  const P = (d, dolgu, cizgi, w, op, ek) => `<path d="${d}" style="fill:${c(dolgu)};stroke:${c(cizgi)};stroke-width:${w || 0};opacity:${op == null ? 1 : Math.round(op * 100) / 100};stroke-linejoin:round;stroke-linecap:round;${ek || ''}"/>`;
  const EL = (x, y, rx, ry, dolgu, cizgi, w, op) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(Math.max(0, rx))}" ry="${f(Math.max(0, ry))}" style="fill:${c(dolgu)};stroke:${c(cizgi)};stroke-width:${w || 0};opacity:${op == null ? 1 : Math.round(op * 100) / 100}"/>`;
  const D = (x, y, r, dolgu, cizgi, w, op) => EL(x, y, r, r, dolgu, cizgi, w, op);
  const DK = (x, y, w, h, r, dolgu, cizgi, sw, op) => `<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0, w))}" height="${f(Math.max(0, h))}" rx="${r}" style="fill:${c(dolgu)};stroke:${c(cizgi)};stroke-width:${sw || 0};opacity:${op == null ? 1 : op}"/>`;
  const G = (x, y, ic, r, s) => `<g transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${s && s !== 1 ? ` scale(${s})` : ''}">${ic}</g>`;
  const yolD = (pts, kapali) => 'M' + pts.map((q) => f(q[0]) + ' ' + f(q[1])).join('L') + (kapali ? 'Z' : '');
  const T = (S, x, y, s, o = {}) => S.t(x, y, s, { lh: 16, ...o, c: 'k h ' + (o.c || '') });
  const TE = (S, x, y, s, o = {}) => S.t(x, y, s, { a: 'middle', lh: 16, ...o, c: 'k e' });
  /* kumpas: iki ucu çentikli ölçü çizgisi */
  const kumpas = (a, b, renk, w = 2) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [-(b[1] - a[1]) / L * 5, (b[0] - a[0]) / L * 5];
    return P(`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}M${f(a[0] - u[0])} ${f(a[1] - u[1])}l${f(2 * u[0])} ${f(2 * u[1])}M${f(b[0] - u[0])} ${f(b[1] - u[1])}l${f(2 * u[0])} ${f(2 * u[1])}`, 'none', renk, w);
  };
  const cubuk = (x, y, w, h, renk) => DK(x, y, w, h, 3, mix(renk, 62), renk, 1.3);

  /* koyu ekran üstünde iki temada da okunan açık ton */
  const PAR = (z) => mix(z, 58, '#ffffff');

  /* ---------- ekokardiyografi ekranı ---------- */
  const EZ = 'var(--kl35a-zemin)', EDO = 'var(--kl35a-doku)', EKA = 'var(--kl35a-kas)', EB = 'var(--kl35a-bos)', EP = 'var(--kl35a-parlak)', EY = 'var(--kl35a-yazi)', ESC = 'var(--kl35a-ekran)';
  const BENEK = (() => {
    let s = '';
    for (let i = 0; i < 46; i++) s += `<ellipse cx="${f(rnd(i) * 34)}" cy="${f(rnd(i + 60) * 34)}" rx="${f(0.7 + rnd(i + 120) * 1.5)}" ry="${f(0.4 + rnd(i + 9) * 0.5)}" style="fill:${i % 3 ? '#fff' : '#000'};opacity:${f(0.1 + rnd(i + 31) * 0.3)}"/>`;
    return s;
  })();
  const SEKD = 'M-7 3L-153 128A200 200 0 0 0 153 128L7 3Q0 -2 -7 3Z';
  const sektor = (S, id, cx, cy, s, ic, etk, o = {}) => {
    const kim = `kl35a-c-${id}`, pat = `kl35a-b-${id}`;
    let g = `<defs><clipPath id="${kim}"><path d="${SEKD}"/></clipPath><pattern id="${pat}" width="34" height="34" patternUnits="userSpaceOnUse">${BENEK}</pattern></defs>`;
    g += P(SEKD, EZ, null) + `<g clip-path="url(#${kim})">${P(SEKD, EDO, null)}${P(SEKD, `url(#${pat})`, null)}${ic(`url(#${pat})`)}</g>` + P(SEKD, 'none', mix('muted', 70), 1.3);
    for (let k = 1; k < 5; k++) { const r = k * 40; g += D(Math.sin(0.873) * r + 5, Math.cos(0.873) * r - 4, 1.4, 'muted'); }
    g += DK(-15, -9, 30, 8, 3, mix('ink', 70), 'ink', 1);
    let y = G(cx, cy, g, 0, s);
    (etk || []).forEach((q) => { y += TE(S, cx + q[0] * s, cy + q[1] * s + 5, q[2].replace(/^RV$/, 'VD'), { a: q[3] || 'middle' }); });
    return y + (o.ust || '');
  };
  /* boşluklar: [yol, duvar kalınlığı]; önce bütün kas, sonra boşluklar (duvarlar birleşir) */
  const odalar = (L, pat) => L.map((q) => P(q[0], EKA, EKA, q[1] * 2) + P(q[0], 'none', pat, q[1] * 2, 0.9)).join('') + L.map((q) => P(q[0], EB, EP, 1.1)).join('');
  /* iki yaprakçıklı kapak: a–b anulus uçları, yon açılma tarafı, ac 0 kapalı – 1 açık */
  const kapak = (a, b, yon, ac, renk, w) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m = [-t[1] * yon, t[0] * yon];
    const uc = (k, i) => { const e = (i ? 1 : 0), d = L * ((0.5 - 0.36 * ac)), z = L * (0.14 + 0.42 * ac); return [a[0] + t[0] * (e ? L - d : d) + m[0] * z, a[1] + t[1] * (e ? L - d : d) + m[1] * z]; };
    const y = (p, q) => { const o = [(p[0] + q[0]) / 2 + m[0] * L * (0.1 - 0.05 * ac), (p[1] + q[1]) / 2 + m[1] * L * (0.1 - 0.05 * ac)]; return P(`M${f(p[0])} ${f(p[1])}Q${f(o[0])} ${f(o[1])} ${f(q[0])} ${f(q[1])}`, 'none', renk || EP, w || 2.4); };
    return y(a, uc(0, 0)) + y(b, uc(0, 1));
  };
  const don = (t, per = 1.2) => {
    const u = (t / per) % 1;
    return { u, mv: cl(bump(u, 0.56, 0.11) + 0.8 * bump(u, 0.88, 0.07), 0, 1), av: bump(u, 0.22, 0.14), s: bump(u, 0.3, 0.16) };
  };
  /* dört boşluk: TÖE yönü (atriyumlar üstte). kay: lateral triküspit anulusun apekse kayması */
  const dort = (pat, h, kay = 0) => {
    const k = h.s * 6, dx = kay * 95 / 102;
    return odalar([
      ['M-28 30C-20 18 40 18 52 34C62 52 56 76 44 84L-14 88C-32 74 -36 46 -28 30Z', 4],
      [`M-38 46C-54 42 -84 58 -88 80C-88 94 ${f(-80 + dx)} ${f(102 + kay)} ${f(-74 + dx)} ${f(104 + kay)}L-24 97C-30 80 -36 62 -38 46Z`, 3],
      [`M${f(-8 + k)} 98L${f(52 - k)} 92C${f(72 - k)} 112 ${f(70 - k)} 150 ${f(44 - k / 2)} ${f(180 - k / 2)}C34 ${f(187 - k / 2)} 26 ${f(184 - k / 2)} ${f(19 + k / 2)} 172C${f(5 + k)} 146 ${f(-5 + k)} 120 ${f(-8 + k)} 98Z`, 10],
      [`M${f(-72 + dx + k / 2)} ${f(113 + kay)}L-22 106C-17 128 -6 148 4 166C-12 170 -42 160 -57 144C-67 134 ${f(-73 + dx + k / 2)} ${f(126 + kay)} ${f(-72 + dx + k / 2)} ${f(113 + kay)}Z`, 5],
    ], pat) + P(`M-31 34L-20 92`, 'none', EKA, 4) + kapak([-10, 94], [49, 88], 1, h.mv) + kapak([-75 + dx, 108 + kay], [-23, 101], 1, h.mv);
  };
  const E4 = [[10, 56, 'AI'], [-62, 78, 'AD'], [32, 138, 'VI'], [-42, 130, 'RV']];
  /* kısa eksen: LV halkası + RV hilali (RV solda). d: septum düzleşmesi 0–1 */
  const halka = (cx, cy, r, d, kat = 1) => { const a = []; for (let i = 0; i < 64; i++) { const q = (i / 64) * 6.2832; let x = Math.cos(q) * r; if (x < 0) x *= 1 - 0.8 * d; a.push([cx + x * kat, cy + Math.sin(q) * r]); } return yolD(a, true); };
  const kisa = (cx, cy, R, o) => {
    const r = R - o.duvar, g = o.rv || 1, w = o.rvDuvar || 5;
    const R1 = EL(cx - R * (0.62 + 0.28 * (g - 1)), cy + 2, R * 0.98 * g, R * (0.94 + 0.12 * (g - 1)), o.bos2 || o.bos, o.kas, w * 2);
    const sv = halka(cx, cy, R, o.d || 0), bo = halka(cx, cy, r, o.d || 0);
    return R1 + (o.pat ? EL(cx - R * (0.62 + 0.28 * (g - 1)), cy + 2, R * 0.98 * g, R * 0.94, 'none', o.pat, w * 2) : '') + EL(cx - R * (0.62 + 0.28 * (g - 1)), cy + 2, R * 0.98 * g - w, R * (0.94 + 0.12 * (g - 1)) - w, o.bos2 || o.bos, o.ciz, 1.1)
      + P(sv, o.kas, o.ciz, 1.1) + (o.pat ? P(sv, o.pat, null) : '') + P(bo, o.bos, o.ciz, 1.3);
  };
  const papiller = (cx, cy, r, a, kas, ciz) => { const x = cx + Math.cos(a) * r * 0.74, y = cy + Math.sin(a) * r * 0.74; return G(x, y, EL(0, 0, r * 0.34, r * 0.24, kas, ciz, 1), (a * 180) / Math.PI); };
  const ekoKisa = (pat, h, cx, cy, R, a1 = -2.2, a2 = 0.75) => { const du = 14 + 8 * h.s, r = R - du; return kisa(cx, cy, R, { duvar: du, rv: 1 - 0.08 * h.s, kas: EKA, bos: EB, ciz: EP, pat }) + papiller(cx, cy, r, a1, EKA, EP) + papiller(cx, cy, r, a2, EKA, EP); };
  /* üç yaprakçıklı aort kapağı, kısa eksen */
  const uclu = (x, y, r, ac) => {
    let s = D(x, y, r + 5, EKA) + D(x, y, r, EB, EP, 1.8);
    const g = ac * r * 0.62;
    for (let i = 0; i < 3; i++) {
      const a = -0.52 + i * 2.094, b = a + 2.094, m = (a + b) / 2, p = (q, z) => `${f(x + Math.cos(q) * z)} ${f(y + Math.sin(q) * z)}`;
      s += P(`M${p(a, r)}L${p(a, r * 0.3 + g)}Q${p(m, g * 0.95)} ${p(b, r * 0.3 + g)}L${p(b, r)}`, 'none', EP, 2.2);
    }
    return s;
  };

  const KES = {
    me4c: { ic: (q, h) => dort(q, h), e: E4 },
    me2c: {
      ic: (q, h) => odalar([['M-40 34C-28 16 34 16 48 36C56 56 50 76 40 86L-34 88C-46 74 -48 50 -40 34Z', 4], ['M47 44C62 38 80 50 84 64C78 76 64 74 50 66Z', 3],
        [`M${f(-36 + h.s * 6)} 99L${f(40 - h.s * 6)} 97C${f(57 - h.s * 8)} 120 ${f(48 - h.s * 8)} 158 20 ${f(184 - h.s * 4)}C8 192 -6 190 -16 ${f(180 - h.s * 4)}C${f(-38 + h.s * 8)} 156 ${f(-46 + h.s * 8)} 126 ${f(-36 + h.s * 6)} 99Z`, 11]], q)
        + D(-56, 92, 7, EB, EP, 1.1) + kapak([-35, 93], [40, 91], 1, h.mv),
      e: [[2, 56, 'AI'], [86, 46, 'OAI', 'start'], [4, 142, 'VI'], [-70, 78, 'SC', 'end']],
    },
    melax: {
      ic: (q, h) => odalar([['M-44 36C-30 16 22 16 38 34C44 48 38 62 24 72L-50 84C-58 66 -56 48 -44 36Z', 4],
        ['M26 80C42 66 66 48 96 40L116 74C92 80 70 92 52 106Z', 4], ['M56 122C72 110 96 102 112 112C114 130 82 150 48 152C42 142 48 130 56 122Z', 4],
        [`M${f(-52 + h.s * 6)} 97L4 87L26 81L51 105C${f(40 - h.s * 6)} 132 10 162 -28 ${f(180 - h.s * 4)}C-46 184 ${f(-64 + h.s * 6)} 168 ${f(-68 + h.s * 8)} 144C${f(-70 + h.s * 8)} 124 -62 108 ${f(-52 + h.s * 6)} 97Z`, 10]], q)
        + P('M27 81L51 105', 'none', EB, 6) + kapak([27, 80], [52, 105], -1, h.av) + kapak([-50, 91], [8, 80], 1, h.mv),
      e: [[-8, 50, 'AI'], [-26, 132, 'VI'], [78, 76, 'Ao'], [78, 130, 'TSVD']],
    },
    aolax: {
      ic: () => P('M-150 124C-70 92 40 78 160 84L160 138C50 128 -60 142 -150 176Z', EB, EP, 5) + P('M-150 124C-70 92 40 78 160 84M160 138C50 128 -60 142 -150 176', 'none', EKA, 3) + D(-6, 56, 21, EKA) + D(-6, 56, 17, EB, EP, 1.8),
      e: [[-6, 56, 'APD'], [10, 112, 'Aorta ascendente']],
    },
    aosax: {
      ic: () => P('M92 172C84 130 84 104 64 80C40 58 -20 46 -86 62L-84 84C-34 74 6 76 26 88C40 98 46 120 46 176Z', EB, EKA, 7) + P('M92 172C84 130 84 104 64 80C40 58 -20 46 -86 62L-84 84C-34 74 6 76 26 88C40 98 46 120 46 176Z', EB, EP, 1.4)
        + P('M64 80C74 72 92 68 120 74L124 94C104 90 90 94 80 104Z', EB, EP, 1.4) + D(-8, 126, 37, EKA) + D(-8, 126, 32, EB, EP, 1.8) + EL(-66, 108, 15, 18, EB, EP, 2),
      e: [[-8, 126, 'Ao'], [-66, 108, 'VCS'], [68, 132, 'AP'], [-24, 66, 'APD']],
    },
    avsax: {
      ic: (q, h) => odalar([['M-46 40C-24 18 36 18 60 38C66 48 60 56 46 60C26 50 -12 50 -34 66C-46 62 -52 50 -46 40Z', 4], ['M-58 58C-84 66 -104 90 -100 112C-88 130 -56 124 -38 108C-42 92 -44 76 -40 68Z', 4],
        ['M-44 132C-20 150 30 154 62 130L74 92C88 92 98 96 104 104C100 140 70 178 14 182C-28 180 -50 160 -54 142Z', 5]], q) + uclu(8, 94, 30, h.av) + kapak([64, 124], [101, 120], -1, h.av),
      e: [[8, 40, 'AI'], [-74, 98, 'AD'], [12, 166, 'TSVD'], [88, 94, 'VP']],
    },
    rvio: {
      ic: (q, h) => odalar([['M-42 34C-22 18 40 18 60 38C62 52 50 60 36 64C20 56 -6 56 -24 66C-40 60 -50 46 -42 34Z', 4], ['M-54 46C-78 54 -96 72 -96 92L-40 104C-30 94 -32 78 -32 70Z', 4],
        ['M-92 106L-42 114C-20 134 24 138 52 116L88 120C84 154 46 184 -4 184C-50 180 -86 146 -92 106Z', 5], ['M54 106L90 110C100 96 112 84 124 80L108 56C84 62 62 82 54 106Z', 4]], q)
        + uclu(10, 92, 24, h.av) + kapak([-94, 98], [-41, 109], 1, h.mv) + kapak([53, 111], [89, 115], -1, h.av),
      e: [[8, 42, 'AI'], [-64, 80, 'AD'], [-18, 158, 'RV'], [84, 88, 'AP']],
    },
    bikaval: {
      ic: (q) => odalar([['M-50 26C-20 12 40 12 62 32C64 48 42 60 4 62C-32 62 -54 46 -50 26Z', 4], ['M-160 92C-120 92 -84 84 -60 74C-20 78 24 78 58 70C90 66 120 62 160 58L160 88C124 90 96 94 78 100C92 110 94 128 80 136C64 138 54 128 48 124C8 146 -42 144 -66 118C-92 116 -120 122 -160 126Z', 4]], q)
        + P('M-54 69C-20 72 24 72 58 65', 'none', EP, 2.4) + P('M-66 118Q-56 104 -44 108', 'none', EP, 1.8),
      e: [[4, 40, 'AI'], [0, 106, 'AD'], [-112, 106, 'VCI'], [104, 80, 'VCS'], [72, 152, 'Orejuela de la AD']],
    },
    tgsax: { ic: (q, h) => ekoKisa(q, h, 22, 100, 64), e: [[24, 102, 'VI'], [-64, 102, 'RV']] },
    dasax: { ic: () => D(0, 56, 38, EKA) + D(0, 56, 33, EB, EP, 2) + P('M-40 92C-24 106 24 106 40 92', 'none', EP, 1.4, 0.6), e: [[0, 56, 'Aorta descendente'], [0, 140, 'Tórax izquierdo']] },
    dalax: { ic: () => P('M-160 30H160V86H-160Z', EB, null) + P('M-160 30H160M-160 86H160', 'none', EKA, 8) + P('M-160 33H160M-160 83H160', 'none', EP, 1.6), e: [[0, 58, 'Aorta descendente'], [0, 142, 'Tórax izquierdo']] },
    plax: {
      ic: (q, h) => odalar([['M-70 48C-36 30 36 28 84 46C60 60 -20 62 -66 70Z', 4], ['M12 84C34 74 64 66 116 66L120 98C80 98 44 102 14 108Z', 4], ['M15 116C42 106 84 104 100 116C104 138 82 160 50 162C28 162 12 156 6 150Z', 4],
        [`M${f(-88 + h.s * 5)} 98C-60 ${f(80 + h.s * 5)} -20 ${f(82 + h.s * 3)} 10 85L12 110L2 147C-30 ${f(156 - h.s * 6)} -66 ${f(150 - h.s * 6)} -88 ${f(134 - h.s * 4)}C-102 122 -100 108 ${f(-88 + h.s * 5)} 98Z`, 10]], q)
        + P('M11 88L12 108M12 114L3 146', 'none', EB, 7) + kapak([12, 85], [13, 108], -1, h.av) + kapak([13, 113], [3, 147], 1, h.mv) + D(18, 182, 14, EKA) + D(18, 182, 10, EB, EP, 1.4),
      e: [[4, 46, 'TSVD'], [-44, 118, 'VI'], [78, 84, 'Ao'], [56, 136, 'AI'], [40, 184, 'Aorta descendente', 'start']],
    },
    psax: { ic: (q, h) => G(16, 106, ekoKisa(q, h, 0, 0, 60, -0.05, 1.78), 38), e: [[16, 108, 'VI'], [-54, 52, 'RV'], [-26, 80, 'SIV']] },
    a4c: { ic: (q, h) => `<g transform="matrix(1 0 0 -1 -20 212)">${dort(q, h)}</g>`, e: E4.map((z) => [z[0] - 20, 212 - z[1], z[2]]) },
    s4c: {
      ic: (q, h) => P('M-160 0H160V60C100 44 40 34 -20 40C-70 46 -110 70 -160 120Z', mix(EKA, 62, EDO), null) + P('M-160 0H160V60C100 44 40 34 -20 40C-70 46 -110 70 -160 120Z', q, null) + P('M-62 30Q-40 22 -24 34M30 20Q44 26 60 22', 'none', EB, 5)
        + `<g transform="matrix(0 0.9 0.9 0 -92 120)">${dort(q, h)}</g>`,
      e: [[-22, 22, 'Hígado'], [-92 + 0.9 * 78, 120 - 0.9 * 62, 'AD', 'end'], [-92 + 0.9 * 128, 120 - 0.9 * 42, 'RV'], [-92 + 0.9 * 56, 120 + 9, 'AI'], [-92 + 0.9 * 138, 120 + 0.9 * 30, 'VI']],
    },
    sivc: {
      ic: (q, h) => P(SEKD, mix(EKA, 55, EDO), null) + P(SEKD, q, null) + P('M-46 60Q-60 88 -40 112M-96 96Q-70 100 -52 116', 'none', EB, 7)
        + P(`M-160 ${f(120 + h.s * 5)}C-90 ${f(112 + h.s * 5)} -20 ${f(108 + h.s * 5)} 40 104C62 84 120 80 150 100C160 130 150 168 110 176C76 178 58 162 44 148C-20 ${f(152 - h.s * 5)} -90 ${f(156 - h.s * 5)} -160 ${f(166 - h.s * 5)}Z`, EB, EP, 2.6)
        + kumpas([-14, 111 + h.s * 4], [-14, 151 - h.s * 4], EY, 2.6),
      e: [[-30, 46, 'Hígado'], [-64, 140, 'VCI'], [94, 132, 'AD']],
    },
  };
  const kesit = (S, id, ad, x, y, s, t, sabit) => sektor(S, id, x, y, s, (q) => KES[ad].ic(q, ad === 'sivc' ? { s: (1 - Math.cos(t * 1.5)) / 2 } : don(sabit ? 0.56 * 1.2 : t)), KES[ad].e);

  /* EKG: faz 0 = QRS */
  const ekgY = (u) => -bump(u, 0.03, 0.008) + 0.25 * bump(u, 0.052, 0.008) + 0.12 * bump(u, 0.012, 0.007) - 0.24 * bump(u, 0.34, 0.045) - 0.13 * bump(u, 0.88, 0.025);
  const egri = (x0, x1, fn, adim = 1.5) => { const a = []; for (let x = x0; x <= x1 + 0.01; x += adim) a.push([x, fn(x)]); return a; };

  /* ---------- çok denetimli panel ----------
     sec: [{id, ad, liste | (p)=>liste, kutu:true (açılır liste; [ad, öğe, grup]), goster}] liste öğesi [d, ad, grup?]
     param: [{id, ad, min, max, adim, ond, birim, goster}]; dugme: [{ad, is:(p)=>void}] ya da [{ad, ac:'id'}] */
  function panel(el, cfg) {
    const p = { ...cfg.p };
    el.classList.add('sk', 'kl35a-p');
    el.innerHTML = '<div class="sk-ust"></div><div class="sk-svgw"></div><div class="sk-alt"></div>';
    const q = (s) => el.querySelector(s), viz = el.closest('.viz'), cap = viz && viz.querySelector('.viz-cap');
    const sec = cfg.sec || [], par = cfg.param || [], dug = cfg.dugme || [];
    const liste = (s) => (typeof s.liste === 'function' ? s.liste(p) : s.liste);
    const opt = (s) => { const L = liste(s), gr = [...new Set(L.map((o) => o[2] || ''))]; return gr.map((g) => { const ic = L.filter((o) => (o[2] || '') === g).map((o) => `<option value="${o[0]}">${o[1]}</option>`).join(''); return g ? `<optgroup label="${g}">${ic}</optgroup>` : ic; }).join(''); };
    q('.sk-ust').innerHTML = sec.map((s, i) => (s.kutu ? `<label class="kl35a-sec" data-g="${i}"><span>${s.ad}</span><select data-id="${s.id}">${opt(s)}</select></label>`
      : `<div class="seg" role="group" aria-label="${s.ad}" data-g="${i}">${liste(s).map((o) => `<button type="button" data-id="${s.id}" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>`)).join('');
    let t = cfg.t0 || 0, oyn = !!cfg.hareket && !RM;
    q('.sk-alt').innerHTML = (par.length || cfg.zaman ? `<div class="sk-param">${par.map((k, i) => `<label class="sk-rng" data-k="${i}"><span>${k.ad}: <b></b></span><input type="range" min="${k.min}" max="${k.max}" step="${k.adim}" data-p="${k.id}" aria-label="${k.ad}"></label>`).join('')}${cfg.zaman ? `<label class="sk-rng"><span>${cfg.zaman}</span><input type="range" min="0" max="100" step="1" data-z="1" aria-label="${cfg.zaman}"></label>` : ''}</div>` : '')
      + (dug.length || oyn ? `<div class="btn-row">${dug.map((d, i) => `<button type="button" class="btn ghost" data-d="${i}">${d.ad}</button>`).join('')}${oyn ? '<button type="button" class="btn ghost" data-o="1"></button>' : ''}</div>` : '');
    const son = {};
    const esle = () => {
      sec.forEach((s, i) => {
        const g = el.querySelector(`[data-g="${i}"]`); g.hidden = s.goster ? !s.goster(p) : false;
        if (s.kutu) { const z = g.querySelector('select'); if (typeof s.liste === 'function') { const h = opt(s); if (h !== son[s.id]) { son[s.id] = h; z.innerHTML = h; } } z.value = p[s.id]; } else g.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(p[s.id]) === b.dataset.v));
      });
      par.forEach((k, i) => { const g = el.querySelector(`[data-k="${i}"]`); g.hidden = k.goster ? !k.goster(p) : false; const v = p[k.id], o = k.ond || 0; g.querySelector('b').textContent = n(v, Math.abs(v - +v.toFixed(o)) > 1e-6 ? o + 1 : o) + (k.birim ? ' ' + k.birim : ''); const r = g.querySelector('input'); if (document.activeElement !== r || +r.value !== v) r.value = v; });
      dug.forEach((d, i) => { const b = el.querySelector(`[data-d="${i}"]`); b.hidden = d.goster ? !d.goster(p) : false; if (d.ac) b.setAttribute('aria-pressed', !!p[d.ac]); });
      const b = q('[data-o]'); if (b) b.textContent = oyn ? '❚❚ Pausar' : '▶ Reproducir';
    };
    let sonM = null, dar = null;
    const ciz = () => {
      const g = el.clientWidth; dar = g > 0 && g < 560;
      const V = (dar && cfg.vbDar) || cfg.vb, S = SEKIL.yardim(dar); S.w = V[0]; S.h = V[1]; S.oyn = oyn;
      q('.sk-svgw').innerHTML = `<svg viewBox="0 0 ${V[0]} ${V[1]}" class="sk-svg" role="img" aria-label="${cfg.baslik}">${cfg.ciz(S, t, p)}</svg>`;
      const z = q('[data-z]'); if (z && oyn) z.value = ((t % cfg.sure) / cfg.sure) * 100;
      const m = cfg.metin(p); if (m !== sonM && cap) { sonM = m; cap.innerHTML = window.REF ? window.REF(m) : m; }
    };
    const degis = (id) => { if (cfg.duzelt) cfg.duzelt(p, id); esle(); ciz(); if (cfg.sonra) cfg.sonra(p, id); };
    el.addEventListener('input', (e) => {
      const x = e.target;
      if (x.dataset.p) { p[x.dataset.p] = +x.value; degis(x.dataset.p); } else if (x.dataset.z) { oyn = false; t = (+x.value / 100) * cfg.sure * 0.9999; esle(); ciz(); }
    });
    el.addEventListener('change', (e) => { if (e.target.matches('select')) { p[e.target.dataset.id] = e.target.value; degis(e.target.dataset.id); } });
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.dataset.v != null) { p[b.dataset.id] = b.dataset.v; degis(b.dataset.id); }
      else if (b.dataset.d != null) { const d = dug[+b.dataset.d]; if (d.ac) p[d.ac] = !p[d.ac]; else d.is(p); degis(d.ac || 'dugme'); }
      else if (b.dataset.o) { oyn = !oyn; esle(); }
    });
    /* pointerdown: hareketli çizimde öğe her karede yenilenir, click kaybolur */
    el.addEventListener('pointerdown', (e) => { const s = e.target.closest && e.target.closest('[data-seg]'); if (s && cfg.bas) { cfg.bas(p, s.getAttribute('data-seg')); degis('seg'); } });
    const dur = cfg.hareket && !RM ? ticker(el, (dt) => { if (!oyn) return; t += dt; ciz(); }) : () => {};
    const ro = window.ResizeObserver ? new ResizeObserver(() => { const g = el.clientWidth; if ((g > 0 && g < 560) !== dar) ciz(); }) : null;
    if (ro) ro.observe(el);
    esle(); ciz();
    return { temizle: () => { dur(); if (ro) ro.disconnect(); }, ayar: (o) => { Object.assign(p, o); degis('dis'); }, yaz: () => { sonM = null; ciz(); }, p };
  }
  /* görünüm değiştirici: aynı bileşende etkileşimli çizim ve numaralı resim */
  function gecis(el, G2) {
    el.innerHTML = `<div class="seg kl35a-gec" role="group" aria-label="Vista">${G2.map((g, i) => `<button type="button" data-gor="${i}">${g.ad}</button>`).join('')}</div><div class="kl35a-kutu"></div>`;
    let bit = () => {};
    const kur = (i) => {
      bit(); const k = document.createElement('div'); el.querySelector('.kl35a-kutu').replaceChildren(k);
      el.querySelectorAll('[data-gor]').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
      const r = G2[i].kur(k); bit = typeof r === 'function' ? r : r.temizle;
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-gor]'); if (b) kur(+b.dataset.gor); });
    kur(0);
    return () => bit();
  }

  /* ---------- 1) probun yolu ---------- */
  const KES_G = 'Contraindicación absoluta', GOR_G = 'Contraindicación relativa';
  /* [id, ad, grup, yoldaki yer [x,y]] */
  const YOL = [
    ['divertikul', 'Divertículo esofágico', 0, [120, 84]],
    ['laceración', 'Laceración esofágica', 0, [131, 246]],
    ['darlik', 'Estenosis esofágica', 0, [122, 190]],
    ['tumor', 'Tumor esofágico', 0, [121, 165]],
    ['hemorragia', 'Hemorragia digestiva alta activa', 0, [170, 300]],
    ['ozofajektomi', 'Antecedente de esofaguectomía', 0, [122, 150]],
    ['perforada', 'Víscera perforada', 0, [190, 320]],
    ['varis', 'Varices esofágicas', 1, [130, 244]],
    ['barrett', 'Esófago de Barrett', 1, [131, 250]],
    ['ozofajit', 'Esofagitis', 1, [126, 225]],
    ['hiatus', 'Hernia de hiato sintomática', 1, [136, 256]],
    ['ulser', 'Úlcera péptica activa', 1, [112, 338]],
    ['yakin', 'Hemorragia digestiva alta reciente', 1, [160, 318]],
    ['cirugía', 'Antecedente de cirugía digestiva alta', 1, [134, 262]],
    ['radyo', 'Antecedente de radioterapia de cuello y tórax', 1, [121, 130]],
    ['disfagia', 'Antecedente de disfagia', 1, [121, 108]],
    ['cervical', 'Inestabilidad atlantoaxoidea o artritis cervical grave', 1, [120, 56]],
    ['koag', 'Coagulopatía o trombocitopenia', 1, [121, 120]],
  ];
  const yolUst = (p, t) => {
    let s = '';
    for (let i = 0; i < 17; i++) { const y = 26 + i * 19, w = i < 5 ? 13 : 17; s += P(`M${120 - w} ${y}Q120 ${y + 3} ${120 + w} ${y}Q${120 + w - 4} ${y + 7} ${120 + w} ${y + 14}Q120 ${y + 11} ${120 - w} ${y + 14}Q${120 - w + 4} ${y + 7} ${120 - w} ${y}Z`, mix('warn', p.l === 'cervical' && i < 4 ? 60 : 12), mix('muted', p.l === 'cervical' && i < 4 ? 90 : 45), 1); }
    s += P('M106 100C84 96 70 116 64 146C58 178 78 206 108 226C138 244 186 250 204 226C216 206 194 160 170 132C154 110 130 100 106 100Z', mix('crit', 24), mix('crit', 45), 1.4, 0.75) + P('M112 100C110 78 128 66 146 72C160 78 162 94 154 112', 'none', mix('crit', 45), 11, 0.6) + P('M112 100C110 78 128 66 146 72C160 78 162 94 154 112', 'none', mix('crit', 18), 8, 0.8);
    /* farinks + özofagus + mide + duodenum */
    const OZ = 'M100 14C102 34 112 40 113 56C114 110 114 170 118 220C120 240 126 256 130 270L145 264C138 250 134 236 132 220C128 170 128 110 128 56C129 40 138 34 140 14Z';
    const MI = 'M130 268C136 276 146 274 150 264C156 240 206 238 216 268C226 308 196 346 156 354C138 358 120 352 104 346C92 342 84 350 84 366L68 366C66 340 84 324 108 330C126 336 142 330 148 316C152 302 140 292 130 284Z';
    s += P(MI, mix('crit', 20), mix('crit', 60), 2) + P('M164 262C176 268 190 284 188 304M180 256C196 266 204 286 200 306M170 276C176 292 168 320 152 334', 'none', mix('crit', 42), 1.5) + P(OZ, mix('crit', 24), mix('crit', 62), 2);
    s += P('M16 290Q72 236 122 264M148 258Q190 206 236 268', 'none', mix('crit', 55, 'ink'), 5, 0.75);
    const L = YOL.find((z) => z[0] === p.l), r = 9 + 2 * Math.sin(t * 3);
    /* prob */
    const hy = Math.max(44, L[3][1] - (L[2] ? 6 : 26)), px = (y) => 120.5 + Math.max(0, y - 190) * 0.13;
    const uc = L[3][1] > 280 ? [[120, -4], [120.5, 110], [123, 200], [134, 262], [150, 284]] : egri(0, 1, (u) => u, 0.1).map((z) => { const y = -4 + z[0] * (hy + 4); return [px(y), y]; });
    s += P(yolD(uc), 'none', mix('ink', 85), 6) + P(yolD(uc), 'none', mix('ink', 45), 1.2) + D(uc[uc.length - 1][0], uc[uc.length - 1][1], 4.6, mix('ink', 90), 'paper', 1);
    return s + D(L[3][0], L[3][1], r, 'none', L[2] ? 'warn' : 'crit', 3);
  };
  /* büyüteç: boyuna kesit (±150). Her lezyon kendi biçimiyle */
  const yolBuyut = (p, t) => {
    const L = p.l, kes = YOL.find((z) => z[0] === L)[2] === 0, mide = ['hemorragia', 'ulser', 'yakin', 'perforada', 'ozofajektomi'].includes(L);
    const taban = mide ? 74 : 44, g = (y, yan) => {
      if (L === 'darlik') return taban - 36 * bump(y, 34, 26);
      if (L === 'radyo') return 25 + 2 * Math.sin(y * 0.06);
      if (L === 'hiatus') return 40 + (y > -10 ? 58 * Math.max(0, Math.sin(cl((y + 10) / 92, 0, 1) * 3.1416)) ** 0.7 : 0) - (y > 70 ? 14 : 0) + (y > 98 ? (y - 98) * 1.3 : 0);
      if (L === 'cirugía') return taban - 10 * bump(y, 20, 9);
      if (mide) return taban + 6 * Math.sin(y * 0.11 + yan);
      return taban + 1.5 * Math.sin(y * 0.05 + yan);
    };
    const kal = L === 'radyo' ? 42 : 24, ys = []; for (let y = -156; y <= 156; y += 4) ys.push(y);
    const ic = (yan) => ys.map((y) => [yan * g(y, yan), y]), dis = (yan) => ys.map((y) => [yan * (g(y, yan) + kal), y]);
    let s = DK(-156, -156, 312, 312, 0, mix('basic', 12), null);
    if (L === 'cervical') {
      for (let i = 0; i < 4; i++) { const y = -128 + i * 66, k = i === 0 ? 22 : i === 1 ? 2 : 6; s += DK(62 - k, y, 92, 48, 11, mix('warn', 24), mix('warn', 70, 'ink'), 2) + (i ? P(`M66 ${y - 2}l-9 -5M66 ${y + 48}l-11 5`, 'none', mix('warn', 80, 'ink'), 5) : '') + (i < 3 ? EL(104, y + 57, 38, 6, mix('basic', 40), mix('basic', 60), 1) : ''); }
      s += P('M36 -104h-22M36 -104l8 -7M36 -104l8 7', 'none', 'crit', 3);
    }
    const kay = L === 'cervical' ? -44 : 0; let d = '';
    [-1, 1].forEach((yan) => {
      const A = ic(yan), B = dis(yan);
      d += P(yolD([...A, ...B.slice().reverse()], true), mix(L === 'radyo' ? 'muted' : 'crit', 46), mix('crit', 65, 'ink'), 1.2) + P(yolD(ys.map((y, i) => [yan * (g(y, yan) + kal * 0.62), y])), 'none', mix('crit', 70, 'ink'), 1, 0.5, 'stroke-dasharray:9 4') + P(yolD(A), 'none', mix('crit', 24), 7) + P(yolD(A), 'none', mix('crit', 62), 1.2);
    });
    d = P(yolD([...ic(-1), ...ic(1).reverse()], true), mix('crit', 9), null) + d;
    if (mide) for (let i = 0; i < 5; i++) d += P(`M${f(-72)} ${-120 + i * 58}q16 8 10 26M72 ${-96 + i * 58}q-18 6 -10 26`, 'none', mix('crit', 48), 5, 0.8);
    const kan = (x, y, k, boy) => { let z = ''; for (let i = 0; i < k; i++) { const u = (t * 0.5 + i / k) % 1; z += EL(x + Math.sin(i * 2.1) * 8 * u, y + u * boy, 4.5, 6.5, 'crit', null, 0, 1 - u * 0.6); } return z; };
    if (L === 'divertikul') d += P('M38 4C70 -8 128 4 132 46C134 88 84 96 66 70C56 56 52 42 38 36Z', mix('crit', 9), mix('crit', 46), 15) + P('M38 4C70 -8 128 4 132 46C134 88 84 96 66 70C56 56 52 42 38 36Z', mix('crit', 9), mix('crit', 62), 1.2) + P('M26 5H48V35H26Z', mix('crit', 9), null) + EL(96, 66, 22, 9, mix('warn', 55), mix('warn', 70, 'ink'), 1);
    if (L === 'laceración') d += P('M42 -10L62 0L50 14L68 28L52 44L63 60L43 76Z', mix('crit', 80, 'ink'), 'crit', 2) + P('M46 0L54 12L47 26L57 40L47 58', 'none', mix('crit', 35), 2) + kan(44, 44, 5, 90);
    if (L === 'tumor') d += P('M46 -22C22 -30 8 -12 -6 0C-22 12 -14 30 -20 44C-18 66 10 70 22 82C34 90 44 88 48 84Z', mix('warn', 48, 'crit'), mix('crit', 70, 'ink'), 2) + [[14, 10], [-4, 32], [24, 44], [10, 62], [32, 4], [30, 70]].map((z, i) => D(z[0], z[1], 8 + (i % 3) * 2, mix('warn', 60, 'crit'), mix('crit', 60, 'ink'), 1.2, 0.8)).join('') + P('M2 18q8 4 12 -2M20 30q8 8 14 0M6 48q8 2 12 8', 'none', 'crit', 1.8);
    if (L === 'hemorragia') d += P('M74 -10C50 0 48 40 72 56C82 40 84 8 74 -10Z', mix('crit', 70, 'ink'), 'crit', 2) + kan(58, 22, 9, 110) + P('M-70 122Q0 108 72 124V156H-70Z', 'crit', null, 0, 0.75);
    if (L === 'ozofajektomi') d += P('M-74 -46Q0 -34 74 -46', 'none', mix('crit', 60), 10) + egri(-70, 70, () => -42, 14).map((z) => P(`M${f(z[0])} -50v17`, 'none', 'basic', 3)).join('');
    if (L === 'perforada') d += P('M66 0L78 7L90 1L112 9L101 20L111 34L106 48L90 42L64 46L72 31L61 18Z', mix('basic', 12), 'crit', 2.4) + [0, 1, 2, 3, 4].map((i) => { const u = (t * 0.35 + i / 5) % 1; return D(60 + u * 84, 24 + Math.sin(i * 2) * 8 - u * 26, 3 + (i % 3) * 2, mix('basic', 25), 'basic', 1.2, 1 - u * 0.5); }).join('');
    if (L === 'varis') [[-38, 1], [38, -1], [-12, 1]].forEach((z, i) => { const yol = 'M' + egri(0, 170, (v) => v, 6).map((v) => `${f(z[0] * (i === 2 ? 1 : 0.82) + z[1] * (9 * Math.sin(v[0] * 0.085 + i * 1.7)))} ${f(-18 + v[0])}`).join('L'), ac = i === 2 ? 0.55 : 1; d += P(yol, 'none', mix('basic', 88, 'ink'), 17 + Math.sin(t * 2 + i), ac) + P(yol, 'none', mix('basic', 66), 12, ac) + P(yol, 'none', mix('basic', 30), 3, ac * 0.8); });
    if (L === 'barrett') d += [-1, 1].map((y) => P(`M${46 * y} 18L${36 * y} 30L${45 * y} 44L${34 * y} 60L${42 * y} 74V156H${56 * y}V18Z`, mix('warn', 62, 'crit'), mix('crit', 70, 'ink'), 1.2) + [56, 80, 104, 128].map((v) => P(`M${43 * y} ${v}q${-9 * y} 5 0 12`, 'none', mix('crit', 80, 'ink'), 2)).join('')).join('') + P('M-44 18Q0 32 44 18', 'none', mix('warn', 70), 1.6, 0.8, 'stroke-dasharray:4 4');
    if (L === 'ozofajit') d += [[-40, -10], [41, 8], [-41, 42], [40, 56], [-40, 92], [41, 104]].map((z) => EL(z[0], z[1], 7, 17, 'crit', mix('crit', 70, 'ink'), 1.2, 0.85) + EL(z[0], z[1], 2.6, 10, mix('warn', 45), null)).join('');
    if (L === 'hiatus') d += P('M-156 88Q-100 70 -50 88M50 88Q100 70 156 88', 'none', mix('crit', 70, 'ink'), 13) + P('M-60 20q20 14 10 44M60 14q-22 16 -8 46M-26 60q8 14 -2 26M26 56q-8 16 2 30', 'none', mix('crit', 50), 4);
    if (L === 'ulser') d += P('M84 -4C60 -2 58 14 74 20C78 30 78 38 74 46C58 52 60 66 84 68Z', mix('warn', 42), mix('crit', 75, 'ink'), 2.4) + EL(80, 32, 8, 18, mix('warn', 75), null) + P('M70 0q-10 10 2 18M70 64q-10 -8 2 -16', 'none', 'crit', 4);
    if (L === 'yakin') d += P('M82 0C64 4 62 56 82 64Z', mix('warn', 42), mix('crit', 75, 'ink'), 2) + P('M80 8C54 6 42 24 50 38C56 56 70 58 82 54Z', mix('crit', 55, 'ink'), mix('crit', 40, 'ink'), 2) + P('M58 22q8 8 4 18M68 18q4 12 2 26', 'none', mix('crit', 75), 1.6);
    if (L === 'cirugía') d += egri(-5, 5, (v) => v, 1).map((z) => P(`M${f(z[0] * 11 - 5)} 12l10 16M${f(z[0] * 11 + 5)} 12l-10 16`, 'none', 'basic', 2)).join('') + P('M-60 20H60', 'none', mix('crit', 60), 2, 0.8);
    if (L === 'disfagia') d += EL(0, 66 + 4 * Math.sin(t * 2), 34, 24, mix('warn', 60), mix('warn', 75, 'ink'), 2) + P('M-18 60q10 -8 18 0t18 0M-10 74q10 6 22 0', 'none', mix('warn', 80, 'ink'), 1.8);
    if (L === 'koag') d += P('M44 -30C40 0 40 30 44 70', 'none', 'crit', 7) + kan(38, 10, 8, 120) + [[-34, 20], [-30, 70], [-38, 48], [-28, 100], [-36, -20]].map((z) => D(z[0], z[1], 3, 'crit')).join('');
    /* prob */
    const by = L === 'darlik' ? 2 : kes ? -44 : L === 'disfagia' ? 4 : 30 + 10 * Math.sin(t * 0.9), w = L === 'varis' || L === 'radyo' ? 15 : 17;
    d += DK(-w * 0.72, -170, w * 1.44, 170 + by - 40, 4, mix('ink', 78), 'ink', 1) + egri(0, 20, (v) => v, 1).filter((z) => -150 + z[0] * 14 < by - 46).map((z) => P(`M${f(-w * 0.72)} ${-150 + z[0] * 14}h${f(w * 1.44)}`, 'none', mix('ink', 45), 1, 0.7)).join('')
      + P(`M${-w} ${f(by - 46)}Q${-w} ${f(by - 54)} ${f(-w * 0.72)} ${f(by - 58)}H${f(w * 0.72)}Q${w} ${f(by - 54)} ${w} ${f(by - 46)}V${f(by - 8)}Q${w} ${f(by)} 0 ${f(by)}Q${-w} ${f(by)} ${-w} ${f(by - 8)}Z`, mix('ink', 88), 'ink', 1) + DK(-w + 3, by - 44, w * 0.9, 30, 4, mix('basic', 55), mix('basic', 80), 1);
    if (kes) d += P(`M-30 ${f(by + 12)}H30`, 'none', 'paper', 11) + P(`M-30 ${f(by + 12)}H30`, 'none', 'crit', 7);
    return s + (kay ? `<g transform="translate(${kay} 0)">${d}</g>` : d);
  };
  VIZ.kl35a_yol = (el) => panel(el, {
    baslik: 'Trayecto de la sonda de ETE y contraindicaciones', vb: [640, 384], vbDar: [360, 300], hareket: true, p: { l: 'varis' },
    sec: [{ id: 'l', ad: '¿Qué hay en el trayecto?', kutu: true, liste: [...YOL.filter((z) => z[2]), ...YOL.filter((z) => !z[2])].map((z) => [z[0], z[1], z[2] ? GOR_G : KES_G]) }],
    dugme: [-1, 1].map((y) => ({ ad: y < 0 ? '← Hallazgo anterior' : 'Hallazgo siguiente →', is: (p) => { const i = YOL.findIndex((z) => z[0] === p.l); p.l = YOL[(i + y + YOL.length) % YOL.length][0]; } })),
    ciz: (S, t, p) => {
      const L = YOL.find((z) => z[0] === p.l), r = L[2] ? 'warn' : 'crit', s0 = S.dar ? 0.68 : 1, [mx, my, mr] = S.dar ? [252, 122, 104] : [446, 178, 158], q = [(S.dar ? 0 : 14) + L[3][0] * s0, 4 + L[3][1] * s0];
      let s = `<defs><clipPath id="kl35a-c-yol"><circle cx="0" cy="0" r="148"/></clipPath></defs>` + G(S.dar ? 0 : 14, 4, yolUst(p, t), 0, s0);
      s += P(`M${f(q[0])} ${f(q[1] - 9)}L${f(mx - mr * 0.45)} ${f(my - mr * 0.9)}M${f(q[0])} ${f(q[1] + 9)}L${f(mx - mr * 0.45)} ${f(my + mr * 0.9)}`, 'none', r, 1.3, 0.7, 'stroke-dasharray:5 4');
      s += G(mx, my, `<g clip-path="url(#kl35a-c-yol)">${yolBuyut(p, t)}</g>` + D(0, 0, 148, 'none', r, 5), 0, mr / 150);
      if (!S.dar) s += T(S, 176, 30, 'Esófago') + P('M172 30L146 50', 'none', 'muted', 1.2) + T(S, 218, 186, 'Corazón', { c: 'm' }) + T(S, 246, 276, 'Diafragma', { c: 'm' }) + T(S, 214, 350, 'Estómago');
      return s + S.rozet(mx, S.dar ? 262 : 362, L[2] ? 'Relativa: se sopesa la relación beneficio-riesgo' : 'Absoluta: no se avanza la sonda', { dolgu: r + '-soft', renk: r, w: S.dar ? 208 : 250 });
    },
    metin: (p) => { const L = YOL.find((z) => z[0] === p.l); return `<b>${L[1]}.</b> Contraindicación ${L[2] ? 'Relativa' : 'Absoluta'} ${K(1242)}. El corte ampliado es un ejemplo esquemático.`; },
  }).temizle;

  /* ---------- 2) on bir görüntü ---------- */
  /* [ad, düzey, açı alt, üst, manevra, kesit, prob konumu, demet yönü] */
  const ONBIR = [
    ['ME cuatro cámaras', 'esófago medio', 0, 10, 'avance, retroflexión si hace falta', 'me4c', 'ME', 168, 'dos aurículas, dos ventrículos, septos, válvulas mitral y tricúspide'],
    ['ME dos cámaras', 'esófago medio', 80, 100, 'sin maniobra adicional', 'me2c', 'ME', 168, 'aurícula izquierda y su orejuela (OI), seno coronario (SC), ventrículo izquierdo, válvula mitral'],
    ['ME eje largo', 'esófago medio', 120, 140, 'sin maniobra adicional', 'melax', 'ME', 168, 'aurícula izquierda, ventrículo izquierdo, TSVI, TSVD, válvulas mitral y aórtica, aorta ascendente proximal'],
    ['Aorta ascendente, eje largo', 'esófago superior', 90, 110, 'retire la sonda', 'aolax', 'UE', 180, 'aorta ascendente media y arteria pulmonar derecha (APD)'],
    ['Aorta ascendente, eje corto', 'esófago superior', 0, 30, 'gire en sentido horario', 'aosax', 'UE', 180, 'aorta ascendente, arteria pulmonar principal y su bifurcación, vena cava superior'],
    ['ME válvula aórtica, eje corto', 'esófago medio', 25, 45, 'gire en sentido antihorario, avance, anteflexione', 'avsax', 'ME', 176, 'válvula aórtica, aurículas, parte superior del septo interauricular, TSVD, válvula pulmonar (VP)'],
    ['ME entrada–salida del ventrículo derecho', 'esófago medio', 50, 70, 'gire en sentido horario, avance', 'rvio', 'ME', 172, 'válvula tricúspide, TSVD, válvula pulmonar, válvula aórtica, aurículas'],
    ['ME bicava', 'esófago medio', 90, 110, 'gire en sentido horario', 'bikaval', 'ME', 180, 'las dos venas cavas, aurícula derecha y su orejuela, septo interauricular, aurícula izquierda'],
    ['TG eje corto a nivel mediopapilar', 'transgástrico', 0, 20, 'avance, anteflexión si hace falta', 'tgsax', 'TG', 228, 'nivel medio de ambos ventrículos y músculos papilares'],
    ['Aorta descendente, eje corto', 'del transgástrico al esófago medio', 0, 10, 'flexión neutra', 'dasax', 'INEN', 0, 'aorta descendente y tórax izquierdo'],
    ['Aorta descendente, eje largo', 'del transgástrico al esófago medio', 90, 100, 'flexión neutra', 'dalax', 'INEN', 0, 'aorta descendente y tórax izquierdo'],
  ];
  const PROB = { UE: [[118, -6], [118, 30], [118, 62], [118, 88]], ME: [[118, -6], [118, 50], [118, 105], [118, 150]], TG: [[118, -6], [118, 120], [121, 232], [96, 244]], DTG: [[118, -6], [118, 130], [122, 276], [72, 270]], INEN: [[118, -6], [118, 60], [118, 125], [118, 178]] };
  const egim = (a) => `M${a[0].join(' ')}L${a[1].map(f).join(' ')}Q${f(a[2][0])} ${f(a[2][1])} ${a[3].map(f).join(' ')}`;
  const toeHarita = (S, st, son) => {
    let s = '';
    for (let i = 0; i < 13; i++) s += DK(166, 4 + i * 24, 23, 19, 5, mix('warn', 13), mix('muted', 50), 1);
    s += P('M72 124C70 84 84 44 116 40C142 38 149 58 149 84V312', 'none', mix('crit', 66), 19) + P('M72 124C70 84 84 44 116 40C142 38 149 58 149 84V312', 'none', mix('crit', 26), 14);
    s += P('M110 118C96 108 70 114 54 128C28 148 12 182 22 204C36 222 76 214 98 198C112 186 116 160 110 118Z', mix('crit', 38), mix('crit', 70, 'ink'), 1.6)
      + EL(92, 142, 18, 22, mix('crit', 16), mix('crit', 60), 1.2) + P('M78 160C60 154 38 172 34 196C50 204 78 196 90 184C92 174 88 166 78 160Z', mix('crit', 16), mix('crit', 60), 1.2);
    s += P('M0 214C36 204 84 212 110 222M128 222C150 222 168 230 194 242', 'none', mix('crit', 60, 'ink'), 5, 0.8);
    s += P('M110 -4V214C108 228 92 224 76 224C48 222 28 238 32 262C38 292 82 304 112 296C130 288 132 256 127 218V-4Z', mix('crit', 18), mix('crit', 55), 1.6);
    const b = (st.b * Math.PI) / 180, u = st.p[3], k = (a, r) => `${f(u[0] + Math.cos(a) * r)} ${f(u[1] + Math.sin(a) * r)}`;
    s += P(`M${k(b, 0)}L${k(b - 0.42, 82)}A82 82 0 0 1 ${k(b + 0.42, 82)}Z`, 'basic', 'basic', 1.2, 0.3);
    if (son) s += P(egim(PROB.DTG), 'none', mix('muted', 60), 6, 0.45, 'stroke-dasharray:6 6');
    s += P(egim(st.p), 'none', mix('ink', 88), 7.5) + P(egim(st.p), 'none', mix('ink', 40), 1.2) + D(u[0], u[1], 5.4, mix('basic', 60), 'ink', 1.6);
    return s;
  };
  const onbirCiz = (el) => {
    const st = { p: PROB.ME.map((q) => q.slice()), b: 168, a: 5 };
    return panel(el, {
      baslik: 'Las once vistas básicas de ETE', vb: [640, 336], vbDar: [360, 584], hareket: true, p: { i: '0' }, t0: 0.5,
      sec: [{ id: 'i', ad: 'Orden de las vistas', liste: ONBIR.map((q, i) => [String(i), String(i + 1)]) }],
      dugme: [{ ad: '← Anterior', is: (p) => { p.i = String((+p.i + 10) % 11); } }, { ad: 'Siguiente →', is: (p) => { p.i = String((+p.i + 1) % 11); } }],
      ciz: (S, t, p) => {
        const q = ONBIR[+p.i], h = PROB[q[6]], a = (q[2] + q[3]) / 2, k = S.oyn ? 0.12 : 1;
        st.p.forEach((z, i) => { z[0] += (h[i][0] - z[0]) * k; z[1] += (h[i][1] - z[1]) * k; }); st.b += (q[7] - st.b) * k; st.a += (a - st.a) * k;
        const [dx, dy] = S.dar ? [276, 150] : [262, 168], R = 46, yy = (d, r) => { const z = Math.PI - (d * Math.PI) / 180; return `${f(dx + Math.cos(z) * r)} ${f(dy - Math.sin(z) * r)}`; };
        let s = G(2, 8, toeHarita(S, st, true)) + T(S, 4, 106, 'Superior', { c: 'm' }) + P('M36 101H108', 'none', 'muted', 1, 0.5, 'stroke-dasharray:3 4') + T(S, 4, 250, 'TG', { c: 'm' }) + T(S, 4, 296, 'DTG', { c: 'm' }) + T(S, 94, 154, 'AI', { a: 'middle' }) + T(S, 60, 194, 'VI', { a: 'middle' }) + T(S, 62, 270, 'Estómago', { a: 'middle', c: 'm' });
        s += P(`M${yy(0, R)}A${R} ${R} 0 0 1 ${yy(180, R)}`, 'none', mix('muted', 45), 9) + P(`M${yy(q[2], R)}A${R} ${R} 0 0 1 ${yy(q[3], R)}`, 'none', 'accent', 10);
        for (let z = 0; z <= 180; z += 30) s += P(`M${yy(z, R - 8)}L${yy(z, R + 7)}`, 'none', 'paper', 1.4);
        s += P(`M${yy(st.a, 4)}L${yy(st.a, R - 3)}`, 'none', 'ink', 3.4) + D(dx, dy, 5, 'ink') + T(S, dx - R, dy + 20, '0°', { a: 'middle', c: 'm' }) + T(S, dx + R, dy + 20, '180°', { a: 'middle', c: 'm' }) + S.t(dx, dy + 44, `${q[2]}–${q[3]}°`, { a: 'middle', c: 'b' });
        const [sx, sy, ss] = S.dar ? [180, 376, 1] : [478, 60, 1.08];
        s += S.t(sx, sy - 20, `${+p.i + 1}. ${q[0]}`, { a: 'middle', c: 'b' }) + kesit(S, 'onbir', q[5], sx, sy, ss, t);
        return s;
      },
      metin: (p) => { const q = ONBIR[+p.i]; return `<b>${+p.i + 1}. ${q[0]}.</b> Nivel: ${q[1]}; ángulo ${q[2]}–${q[3]}°; en la serie de 28 vistas, para pasar desde el corte anterior: ${q[4]}. En el corte: ${q[8]} ${K(1244)}. La línea discontinua es la posición transgástrica profunda (DTG), que no se usa en el conjunto de 11 ${K('1243–1244')}.`; },
    });
  };
  VIZ.kl35a_onbir = (el) => gecis(el, [{ ad: 'Vistas', kur: onbirCiz }, {
    ad: 'Niveles de la sonda', kur: (k) => SEKIL.cizim(k, {
      baslik: 'Los cuatro niveles de la sonda de ETE', giris: `Toque un número: la misma sonda en cuatro niveles. ${K(1243)}`,
      gorunumler: [{ ad: 'Corte lateral', resim: '../img/klinik/35a-toe-duzeyler.webp', en: 1024, boy: 1536, noktalar: [
        { x: 594, y: 281, ad: 'Esófago superior (UE)', metin: `Nivel del cayado aórtico. Desde aquí se ven la aorta ascendente, la arteria pulmonar, las venas pulmonares y el cayado ${K('1243–1244')}.` },
        { x: 582, y: 629, ad: 'Esófago medio (ME)', metin: `La sonda queda justo detrás de la aurícula izquierda. La mayoría de las 11 vistas básicas se obtienen desde este nivel ${K('1243–1244')}.` },
        { x: 466, y: 1058, ad: 'Transgástrico (TG)', metin: `La punta está en el estómago. El eje corto a nivel mediopapilar se obtiene con un ángulo de 0–20° ${K(1244)}.` },
        { x: 372, y: 1188, ad: 'Transgástrico profundo (DTG)', metin: `La sonda se ha avanzado más. La vista TG profunda de cinco cámaras se obtiene a 0–20°; la integral velocidad–tiempo del tracto de salida del ventrículo izquierdo (VTI del TSVI) se mide desde el TG profundo ${K(1244)} ${K(1253)}.` },
        { x: 493, y: 606, ad: 'Aurícula izquierda', metin: `En la vista ME cuatro cámaras aparece arriba por estar cerca de la sonda ${K(1248)}.` },
        { x: 724, y: 820, ad: 'Aorta descendente', metin: `Eje corto 0–10°, eje largo 90–100°; se observa al retirar la sonda del transgástrico al esófago medio ${K(1244)}.` },
      ] }],
    }),
  }]);

  /* ---------- 3) TTE pencereleri ---------- */
  const PEN = {
    plax: ['PLAX', 'Paraesternal eje largo', 0, 'melax', 'ME LAX', `La sonda está a la izquierda del esternón, en el 3.º–5.º espacio intercostal. Arriba el TSVD, luego el ventrículo izquierdo, las válvulas aórtica y mitral, la aurícula izquierda y, abajo, la aorta descendente ${K(1246)}.`],
    psax: ['PSAX', 'Paraesternal eje corto', 0, 'tgsax', 'TG eje corto a nivel mediopapilar', `La misma ventana, con el haz rotado. El ventrículo derecho es la media luna cercana a la sonda y el izquierdo el anillo redondo ${K(1246)}.`],
    a4c: ['A4C', 'Apical cuatro cámaras', 1, 'me4c', 'ME cuatro cámaras', `Sonda cerca del punto de máximo impulso, por lo general en el 5.º espacio intercostal ${K(1246)}. El vértice está arriba y las aurículas abajo; en la ETE es justo al revés ${K('1247–1248')}.`],
    s4c: ['S4C', 'Subcostal cuatro cámaras', 2, null, null, `Sonda justo debajo del apéndice xifoides ${K(1246)}. El haz atraviesa el hígado y el ventrículo derecho queda cerca de la sonda. Puede obtenerse mientras continúan las compresiones torácicas ${K(1247)}.`],
    sivc: ['SIVC', 'Subcostal vena cava inferior', 2, null, null, `La VCI desemboca en la aurícula derecha a través del hígado; se miden su diámetro y su colapsabilidad (calibre amarillo) ${K(1247)} ${K(1254)}.`],
  };
  VIZ.kl35a_pencere = (el) => {
    el.innerHTML = '<div class="kl35a-iki"><div></div><div></div></div>';
    const [A, B] = el.firstChild.children;
    const t1 = SEKIL.cizim(A, { baslik: 'Posiciones de la sonda de ETT', giris: `Elija una de las tres posiciones de la sonda. ${K(1246)}`, gorunumler: [{ ad: 'De frente', resim: '../img/klinik/35a-tte-pencereler.webp', en: 1024, boy: 1024, noktalar: [
      { x: 619, y: 329, ad: 'Ventana paraesternal', metin: `A la izquierda del esternón, 3.º–5.º espacio intercostal: PLAX y PSAX ${K(1246)}.` },
      { x: 780, y: 548, ad: 'Ventana apical', metin: `Cerca del punto de máximo impulso, por lo general 5.º espacio intercostal: A4C ${K(1246)}.` },
      { x: 512, y: 712, ad: 'Ventana subcostal', metin: `Justo debajo del xifoides, en la línea media o algo a la derecha: S4C y SIVC ${K(1246)}.` },
      { x: 507, y: 613, ad: 'Apéndice xifoides', metin: `Referencia ósea de la ventana subcostal ${K(1246)}.` },
      { x: 712, y: 553, ad: 'Vértice del corazón', metin: `Estructura más cercana a la sonda en la vista apical; aparece en la parte superior de la pantalla ${K(1247)}.` },
      { x: 506, y: 341, ad: 'Esternón', metin: `La sonda paraesternal se coloca justo a su izquierda ${K(1246)}.` },
    ] }] });
    const isaret = (g) => { const b = A.querySelectorAll('.sk-cz-l button')[g]; if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); };
    let ic = false;
    const R = panel(B, {
      baslik: 'Corte de ETT y su equivalente en ETE', vb: [400, 432], hareket: true, p: { g: 'plax', yon: false },
      sec: [{ id: 'g', ad: 'Vista', liste: Object.entries(PEN).map(([k, v]) => [k, v[0]]) }],
      dugme: [{ ad: '¿Qué hay arriba?', ac: 'yon' }],
      sonra: (p, id) => { if (id === 'g') { ic = true; isaret(PEN[p.g][2]); ic = false; R.yaz(); } },
      ciz: (S, t, p) => {
        const q = PEN[p.g], y = p.yon;
        let s = S.t(200, 15, q[1], { a: 'middle', c: 'b' }) + kesit(S, 'tte', p.g, 200, 36, 1.14, t);
        if (q[3]) s += kesit(S, 'ttes', q[3], 270, 296, 0.64, t) + T(S, 4, 310, 'Equivalente en ETE', { c: 'b' }) + T(S, 4, 330, q[4].startsWith('TG') ? ['TG mediopapilar', 'eje corto'] : q[4]); else s += T(S, 200, 330, 'No se indica un equivalente en ETE para este corte.', { a: 'middle', c: 'm' });
        if (y) {
          const on = ['plax', 'psax'].includes(p.g) ? 'Anterior' : p.g === 'a4c' ? 'Vértice' : 'Hígado', ar = ['plax', 'psax'].includes(p.g) ? 'Posterior' : p.g === 'a4c' ? 'Aurículas' : 'Corazón';
          s += S.ok([[22, 62], [22, 150]], { renk: 'accent', w: 4 }) + T(S, 4, 52, 'Cerca de la sonda: ' + on.toLocaleLowerCase('es'), { c: 'b' }) + T(S, 4, 168, ar, { c: 'b' });
          if (q[3]) s += S.ok([[34, 364], [34, 410]], { renk: 'clin', w: 4 }) + T(S, 48, 378, q[3] === 'tgsax' ? 'Estruct. inf.' : 'Estruct. post.') + T(S, 48, 400, q[3] === 'tgsax' ? 'duvar' : 'arriba', {});
        }
        return s;
      },
      metin: (p) => `<b>${PEN[p.g][1]} (${PEN[p.g][0]}).</b> ${PEN[p.g][5]}${p.yon ? ` <b>Orientación:</b> las estructuras cercanas a la sonda están en la parte superior de la pantalla ${K('1246–1247')}.` : ''}`,
    });
    A.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (!b || ic || A.querySelector('.sk-cz-sina[aria-pressed="true"]')) return; const k = +b.dataset.p, g = ['plax', 'a4c', 's4c'][k]; if (g && PEN[R.p.g][2] !== k) { const m = el.closest('.viz').querySelector('.viz-cap').innerHTML; R.ayar({ g }); el.closest('.viz').querySelector('.viz-cap').innerHTML = m; } });
    ic = true; isaret(0); ic = false; R.yaz();
    return () => { t1(); R.temizle(); };
  };

  /* ---------- 4) segmentler ---------- */
  const ART = { R: ['CD', 'basic'], L: ['DA', 'ok'], C: ['Cx', 'crit'] };
  const artAd = (a) => a.split('').map((z) => ART[z][0]).join(' o ');
  const GOR = {
    me4c: { ad: 'ME 4C', sol: 'Inferoseptal', sag: 'Anterolateral', seg: [['Inferoseptal basal', 'R'], ['Inferoseptal medio', 'RL'], ['Septal apical', 'L'], ['Vértice (segmento 17)', 'L'], ['Lateral apical', 'LC'], ['Anterolateral medio', 'LC'], ['Anterolateral basal', 'LC']], rv: 1 },
    me2c: { ad: 'ME 2C', sol: 'Inferior', sag: 'Anterior', seg: [['Inferior basal', 'R'], ['Inferior medio', 'R'], ['Inferior apical', 'L'], ['Vértice (segmento 17)', 'L'], ['Anterior apical', 'L'], ['Anterior medio', 'L'], ['Anterior basal', 'L']] },
    melax: { ad: 'ME LAX', sol: 'Inferolateral', sag: 'Anteroseptal', seg: [['Inferolateral basal', 'RC'], ['Inferolateral medio', 'RC'], ['Región apical, lado inferolateral', 'L'], ['Vértice (segmento 17)', 'L'], ['Región apical, lado anteroseptal', 'L'], ['Anteroseptal medio', 'L'], ['Anteroseptal basal', 'L']], rv: 2 },
    tgb: { ad: 'TG basal', sax: 1, seg: [['Inferior basal', 'R'], ['Inferolateral basal', 'RC'], ['Anterolateral basal', 'LC'], ['Anterior basal', 'L'], ['Anteroseptal basal', 'L'], ['Inferoseptal basal', 'R']] },
    tgo: { ad: 'TG medio', sax: 1, pap: 1, seg: [['Inferior medio', 'R'], ['Inferolateral medio', 'RC'], ['Anterolateral medio', 'LC'], ['Anterior medio', 'L'], ['Anteroseptal medio', 'L'], ['Inferoseptal medio', 'RL']] },
    tga: { ad: 'TG apical', sax: 1, seg: [['Inferior apical', 'L'], ['Lateral apical', 'LC'], ['Anterior apical', 'L'], ['Septal apical', 'L']] },
  };
  const HAR = { nor: ['Normal', 10, 0, 'se engrosa claramente en la sístole'], hipo: ['Hipocinético', 3.5, 0, 'engrosamiento reducido'], aki: ['Acinético', 0.3, 0, 'se engrosa muy poco o nada'], dis: ['Discinético', -6, 8, 'se adelgaza en la sístole y se abomba hacia fuera'] };
  /* uzun eksen ventrikül: eşit yay uzunluklu U eğrisi */
  const UEG = (() => { const A = 80, B = 206, a = []; let L = 0; for (let i = 0; i <= 240; i++) { const q = Math.PI * (1 - i / 240), x = A * Math.cos(q), y = B * Math.sin(q) ** 0.9; if (i) L += Math.hypot(x - a[i - 1].x, y - a[i - 1].y); const m = Math.hypot(Math.cos(q) / A, Math.sin(q) / B); a.push({ x, y, L, nx: Math.cos(q) / A / m, ny: Math.sin(q) / B / m }); } return (u) => { const h = cl(u, 0, 1) * L; let i = a.findIndex((z) => z.L >= h); if (i < 0) i = 240; return a[i]; }; })();
  const USIN = [0, 0.17, 0.34, 0.46, 0.54, 0.66, 0.83, 1];
  const segCiz = (S, p, sis, cx, cy, k) => {
    const V = GOR[p.g], m = V.seg.length, w0 = p.g === 'tga' ? 22 : 18;
    const hal = (i) => (i === +p.s ? HAR[p.h] : HAR.nor);
    const sinir = (i) => (V.sax ? i / m : USIN[i]);
    const deg = (u, j) => { let t1 = 0, w = 0; for (let i = 0; i < m; i++) { const a = sinir(i), b = sinir(i + 1), o = (a + b) / 2, yar = (b - a) / 2; let d = Math.abs(u - o); if (V.sax) d = Math.min(d, 1 - d); const g = 1 / (1 + Math.exp((d - yar) / 0.012)); t1 += g * hal(i)[j]; w += g; } return t1 / (w || 1); };
    const nok = (u) => {
      const th = w0 + sis * deg(u, 1), dk = sis * deg(u, 2) - sis * 3 * (1 - Math.min(1, deg(u, 2) / 4));
      let x, y, a, b; if (V.sax) { const R = p.g === 'tga' ? 74 : p.g === 'tgb' ? 100 : 94, q = -Math.PI / 2 - Math.PI / m + u * 2 * Math.PI; a = Math.cos(q); b = Math.sin(q); x = a * R; y = b * R; } else { const z = UEG(u); x = z.x; y = z.y; a = z.nx; b = z.ny; }
      return [[cx + (x + a * dk) * k, cy + (y + b * dk) * k], [cx + (x + a * (dk - th)) * k, cy + (y + b * (dk - th)) * k]];
    };
    let s = '<defs>' + [['RL'], ['RC'], ['LC']].map(([z]) => `<pattern id="kl35a-t-${z}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" style="fill:${mix(ART[z[0]][1], 62)}"/><rect width="6" height="12" style="fill:${mix(ART[z[1]][1], 62)}"/></pattern>`).join('') + '</defs>';
    let sec = '';
    /* sağ ventrikül (RCA) ve atriyumlar */
    if (V.sax) { const R = p.g === 'tga' ? 74 : 98; s += EL(cx - R * 0.74 * k, cy + 2, R * (p.g === 'tga' ? 0.66 : 0.92) * k, R * 0.8 * k, mix('basic', 12), mix('basic', 66), 11 * k) + T(S, cx - R * 1.28 * k, cy + 5, 'VD', { a: 'middle', c: 'b' }); }
    else {
      s += P(`M${f(cx - 76 * k)} ${f(cy - 6)}C${f(cx - 92 * k)} ${f(cy - 88 * k)} ${f(cx + 92 * k)} ${f(cy - 88 * k)} ${f(cx + 76 * k)} ${f(cy - 6)}`, mix('crit', 9), mix('muted', 70), 3) + T(S, cx, cy - 34 * k, 'AI', { a: 'middle', c: 'b' });
      if (V.rv === 1) s += P(`M${f(cx - 84 * k)} ${f(cy + 8)}L${f(cx - 152 * k)} ${f(cy + 4)}C${f(cx - 160 * k)} ${f(cy + 70 * k)} ${f(cx - 110 * k)} ${f(cy + 142 * k)} ${f(cx - 52 * k)} ${f(cy + 172 * k)}`, mix('basic', 10), mix('basic', 66), 9 * k) + P(`M${f(cx - 92 * k)} ${f(cy - 6)}C${f(cx - 104 * k)} ${f(cy - 66 * k)} ${f(cx - 168 * k)} ${f(cy - 56 * k)} ${f(cx - 156 * k)} ${f(cy - 4)}`, mix('crit', 9), mix('muted', 70), 3) + T(S, cx - 112 * k, cy + 62 * k, 'VD', { a: 'middle', c: 'b' }) + T(S, cx - 126 * k, cy - 22 * k, 'AD', { a: 'middle', c: 'b' });
      if (V.rv === 2) s += P(`M${f(cx + 84 * k)} ${f(cy + 14)}C${f(cx + 150 * k)} ${f(cy + 8)} ${f(cx + 148 * k)} ${f(cy + 110 * k)} ${f(cx + 72 * k)} ${f(cy + 120 * k)}`, mix('basic', 10), mix('basic', 66), 9 * k) + T(S, cx + 108 * k, cy + 62 * k, 'VD', { a: 'middle', c: 'b' });
    }
    const bos = [];
    for (let i = 0; i < m; i++) {
      const a = sinir(i), b = sinir(i + 1), A = [], B = []; for (let j = 0; j <= 14; j++) { const z = nok(a + ((b - a) * j) / 14); A.push(z[0]); B.push(z[1]); bos.push(z[1]); }
      const ar = V.seg[i][1], on = i === +p.s, d = yolD([...A, ...B.reverse()], true);
      const y = `<g data-seg="${i}">${P(d, ar.length > 1 ? `url(#kl35a-t-${ar})` : mix(ART[ar][1], 62), on ? 'ink' : 'paper', on ? 3.4 : 1.6)}</g>`; if (on) sec = y; else s += y;
    }
    s += P(yolD(bos, V.sax), mix('crit', 7), null);
    if (V.pap) { const r = 72 * k; s += papiller(cx, cy, r - sis * 8 * k, -2.1, mix('basic', 40), mix('basic', 70)) + papiller(cx, cy, r - sis * 8 * k, 0.6, mix('crit', 40), mix('crit', 70)); }
    if (!V.sax) s += kapak([cx - 64 * k, cy], [cx + 64 * k, cy], 1, (1 - sis) * 0.8, mix('ink', 70), 3);
    return s + sec + T(S, cx, cy + (V.sax ? 5 : 88 * k), 'VI', { a: 'middle', c: 'b' });
  };
  const segmentCiz = (el) => panel(el, {
    baslik: 'Segmentos del ventrículo izquierdo y territorios coronarios', vb: [640, 336], vbDar: [360, 500], hareket: true, sure: 2, p: { g: 'tgo', h: 'hipo', s: '0' },
    sec: [{ id: 'g', ad: 'Vista', liste: Object.entries(GOR).map(([k, v]) => [k, v.ad]) }, { id: 'h', ad: 'Movimiento', liste: Object.entries(HAR).map(([k, v]) => [k, v[0]]) }, { id: 's', ad: 'Segmento', kutu: true, liste: (p) => GOR[p.g].seg.map((z, i) => [String(i), z[0]]) }],
    duzelt: (p, id) => { if (id === 'g') p.s = '0'; }, bas: (p, s) => { p.s = s; },
    ciz: (S, t, p) => {
      const V = GOR[p.g], sis = bump((t / 1.5) % 1, 0.32, 0.17), [cx, cy, k] = S.dar ? (V.sax ? [206, 150, 1.12] : [V.rv === 2 ? 150 : 206, 76, 0.94]) : V.sax ? [232, 168, 1.28] : [V.rv === 2 ? 170 : 232, 84, 1.06];
      let s = segCiz(S, p, sis, cx, cy, k);
      if (!V.sax) s += T(S, S.dar ? 2 : cx - 96 * k, cy + (S.dar ? 206 : 150) * k, V.sol, S.dar ? {} : { a: 'end' }) + T(S, S.dar ? 358 : cx + 88 * k, cy + (S.dar ? 206 : 150) * k, V.sag, S.dar ? { a: 'end' } : {});
      else s += T(S, S.dar ? 356 : 396, cy - 108 * k, 'Arriba: inferior', { a: 'end', c: 'm' }) + T(S, S.dar ? 356 : 396, cy + 118 * k, 'Abajo: anterior', { a: 'end', c: 'm' });
      /* açıklama + M-mod benzeri duvar izi */
      const [x0, y0] = S.dar ? [14, 322] : [432, 22];
      ['R', 'L', 'C'].forEach((z, i) => { const on = V.seg[+p.s][1].includes(z), xx = S.dar ? x0 + i * 112 : x0, yy = S.dar ? y0 : y0 + i * 25; s += DK(xx, yy, 26, 14, 3, mix(ART[z][1], 62), on ? 'ink' : 'paper', on ? 2.4 : 1) + T(S, xx + 34, yy + 12, z === 'C' ? (S.dar ? 'Cx' : 'Cx (circunfleja)') : ART[z][0], { c: on ? 'b' : 'm' }); });
      const X = S.dar ? 14 : 432, Y = S.dar ? 372 : 140, W = S.dar ? 332 : 196, H = S.dar ? 108 : 150, fa = (x) => bump(((x - X) / W) * 2 % 1, 0.32, 0.17), h = HAR[p.h], w0 = H * 0.26;
      s += T(S, X, Y - 10, 'Trazo de la pared en el tiempo', { c: 'b' }) + DK(X, Y, W, H, 6, ESC, 'line', 1);
      const ust = egri(X, X + W, (x) => Y + H * 0.62 + (h[2] - 3) * fa(x), 3), alt = egri(X, X + W, (x) => Y + H * 0.62 - w0 + (h[2] - 3) * fa(x) - h[1] * 2 * fa(x), 3), nal = egri(X, X + W, (x) => Y + H * 0.62 - w0 - 3 * fa(x) - 20 * fa(x), 3);
      s += P(yolD([...ust, ...alt.slice().reverse()], true), EKA, EP, 1.4) + P(yolD(nal), 'none', EY, 1.6, 0.9, 'stroke-dasharray:5 4') + TE(S, X + 8, Y + 18, 'Cavidad', { a: 'start' }) + TE(S, X + 8, Y + H - 10, 'Epicardio', { a: 'start' });
      const xt = X + (((t / 1.5) % 2) / 2) * W; return s + P(`M${f(xt)} ${Y}V${Y + H}`, 'none', PAR('accent'), 1.6);
    },
    metin: (p) => { const z = GOR[p.g].seg[+p.s], h = HAR[p.h]; return `<b>${z[0]}:</b> típicamente irrigado por ${artAd(z[1])} ${K('1245–1248')}. <b>${h[0]}:</b> ${h[3]} ${K(1246)}. La línea discontinua es el engrosamiento normal. Los dos colores indican los dos posibles territorios de irrigación ${K(1248)}.`; },
  });
  VIZ.kl35a_segment = (el) => gecis(el, [{ ad: 'Segmentos', kur: segmentCiz }, {
    ad: 'Arterias coronarias', kur: (k) => SEKIL.cizim(k, {
      baslik: 'Arterias coronarias, cara anterior del corazón', giris: `Los colores son los del esquema de segmentos: CD azul, DA verde, circunfleja rosa. ${K(1248)}`,
      gorunumler: [{ ad: 'De frente', resim: '../img/klinik/35a-koroner-alan.webp', en: 1024, boy: 1024, noktalar: [
        { x: 208, y: 531, ad: 'Arteria coronaria derecha (CD)', metin: `Irriga el ventrículo derecho y los segmentos inferior basal, inferoseptal basal e inferior medio ${K(1245)}.` },
        { x: 568, y: 558, ad: 'Arteria descendente anterior izquierda (DA)', metin: `Irriga los segmentos anterior y anteroseptal y el vértice ${K(1245)}.` },
        { x: 701, y: 408, ad: 'Arteria circunfleja (Cx)', metin: `Irriga los segmentos laterales; puede compartir el segmento anterolateral con la DA y el inferolateral con la CD ${K('1245–1246')}.` },
        { x: 718, y: 986, ad: 'Vértice', metin: `Típicamente es el territorio de la DA; es el segmento 17 y es difícil de identificar porque en la ETE se ve acortado ${K(1245)}.` },
      ] }],
    }),
  }]);

  /* ---------- 5) D biçimli septum ---------- */
  const SEP = {
    nor: ['Normal', () => 0, 1, 5, 'el septo se abomba hacia el ventrículo derecho durante todo el ciclo; el ventrículo izquierdo permanece redondo'],
    hac: ['Sobrecarga de volumen', (u) => 0.95 * cl(bump(u, 0.76, 0.15) * 1.15, 0, 1), 1.34, 6, 'el ventrículo derecho se dilata; el septo se aplana sobre todo en la diástole media–tardía y recupera su curvatura en la sístole'],
    bas: ['Sobrecarga de presión', (u) => 0.58 + 0.42 * bump(u, 0.42, 0.09), 1.24, 6, 'el septo se aplana durante todo el ciclo, con el máximo al final de la sístole'],
  };
  const EVR = [[0, 0.34, 'Sístole'], [0.34, 0.46, 'Telesístole'], [0.46, 0.62, 'Diástole temprana'], [0.62, 1, 'Diástole media–tardía']];
  VIZ.kl35a_septum = (el) => panel(el, {
    baslik: 'Septo según la carga del VD', vb: [640, 340], vbDar: [360, 520], hareket: true, sure: 3.6, zaman: 'Fase del ciclo', t0: 2.7, p: { d: 'hac' },
    sec: [{ id: 'd', ad: 'Carga', liste: Object.entries(SEP).map(([k, v]) => [k, v[0]]) }],
    ciz: (S, t, p) => {
      const q = SEP[p.d], u = (t % 3.6) / 3.6, sis = bump(u, 0.3, 0.16), d = q[1](u), [cx, cy, R] = S.dar ? [214, 146, 88] : [226, 160, 104];
      const kas = mix('crit', 52), o = { duvar: R * 0.25 + 8 * sis, d, rv: q[2] * (1 - 0.08 * sis), rvDuvar: q[3] * (S.dar ? 0.85 : 1) + 2 * sis, kas, bos: mix('crit', 12), bos2: mix('basic', 20), ciz: mix('crit', 72, 'ink') };
      let s = kisa(cx, cy, R - 3 * sis, o) + papiller(cx, cy, R - o.duvar, -2.0 + 0.5 * d, kas, o.ciz) + papiller(cx, cy, R - o.duvar, 0.7, kas, o.ciz);
      const xs = cx - (R - 3 * sis) * (1 - 0.8 * d); s += P(`M${f(xs - 4)} ${cy - R * 0.62}V${cy + R * 0.62}`, 'none', 'accent', 2.4, d > 0.5 ? 0.9 : 0, 'stroke-dasharray:6 5');
      s += T(S, cx + 14, cy + 5, 'VI', { a: 'middle', c: 'b' }) + T(S, cx - R * (1.12 + 0.3 * (q[2] - 1)), cy + 5, 'VD', { a: 'middle', c: 'b' }) + S.rozet(cx + (S.dar ? 60 : 30), cy + R + (S.dar ? 22 : 24), d > 0.5 ? 'Forma de D' : 'Redonda', { dolgu: d > 0.5 ? 'crit-soft' : 'ok-soft', renk: d > 0.5 ? 'crit' : 'ok' });
      /* basınç çizgileri + evre şeridi */
      const [X, Y, W, H] = S.dar ? [14, 296, 332, 132] : [404, 46, 222, 170];
      const rvT = { nor: 0.26, hac: 0.36, bas: 0.8 }[p.d], rvD = { nor: 0.05, hac: 0.15, bas: 0.1 }[p.d], kare = (z, a, b) => 1 / (1 + Math.exp(-(z - a) / 0.016)) - 1 / (1 + Math.exp(-(z - b) / 0.02));
      const lv = (z) => 0.08 + 0.84 * kare(z, 0.05, 0.4) * (0.82 + 0.18 * Math.sin(cl(z / 0.42, 0, 1) * 3.14)), rv = (z) => rvD + (p.d === 'hac' ? 0.08 * bump(z, 0.78, 0.16) : 0) + rvT * kare(z, 0.06, p.d === 'bas' ? 0.45 : 0.41) * (0.82 + 0.18 * Math.sin(cl(z / 0.46, 0, 1) * 3.14));
      const yx = (z) => Y + H - z * H, ad = EVR.find((e) => u < e[1]) || EVR[3];
      s += DK(X + ad[0] * W, Y, (ad[1] - ad[0]) * W, H, 0, 'accent-soft', null) + P(`M${X} ${Y}V${Y + H}H${X + W}`, 'none', 'ink', 1.5) + P(yolD(egri(0, 1, lv, 0.01).map((z) => [X + z[0] * W, yx(z[1])])), 'none', 'crit', 3) + P(yolD(egri(0, 1, rv, 0.01).map((z) => [X + z[0] * W, yx(z[1])])), 'none', 'basic', 3);
      s += P(`M${f(X + u * W)} ${Y}V${Y + H}`, 'none', 'accent', 2) + T(S, X + W, Y + 22, 'Presión del VI', { a: 'end', renk: 'crit', c: 'b' }) + T(S, X + W, Y + 42, 'Presión del VD', { a: 'end', renk: 'basic', c: 'b' }) + T(S, X, Y - 10, 'Presión (esquemática)', { c: 'm' });
      EVR.forEach((e) => { const on = e === ad; s += DK(X + e[0] * W + 1, Y + H + 8, (e[1] - e[0]) * W - 2, 12, 3, on ? 'accent' : 'line', null); });
      return s + S.t(X + W / 2, Y + H + 44, ad[2], { a: 'middle', c: 'b' });
    },
    metin: (p) => `<b>${SEP[p.d][0]}.</b> ${SEP[p.d][4].charAt(0).toLocaleUpperCase('es') + SEP[p.d][4].slice(1)} ${K(1247)}. Pause y elija usted mismo la fase con «Fase del ciclo».`,
  }).temizle;

  /* ---------- 6) TAPSE ---------- */
  VIZ.kl35a_tapse = (el) => panel(el, {
    baslik: 'Medición de la TAPSE', vb: [640, 344], vbDar: [360, 566], hareket: true, t0: 0.4, p: { m: 22, eg: false },
    param: [{ id: 'm', ad: 'TAPSE', min: 5, max: 30, adim: 1, birim: 'mm' }], dugme: [{ ad: 'Inclinar cursor', ac: 'eg' }],
    ciz: (S, t, p) => {
      const per = 1.6, yuk = (z) => { const u = ((z % per) + per) % per / per; return 0.5 * (1 - Math.cos(Math.PI * cl(u / 0.36, 0, 1))) * (1 - cl((u - 0.4) / 0.22, 0, 1) ** 1.3) + 0 * u; }, dus = p.m < 17, r = dus ? 'crit' : 'ok';
      const [sx, sy, ss] = S.dar ? [180, 22, 1.08] : [160, 30, 1.2], kay = p.m * 0.62 * 102 / Math.hypot(95, 102) * yuk(t), h = { mv: yuk(t) < 0.12 ? 0.8 : 0, s: yuk(t), av: 0 };
      const an = [-95 + kay * 95 / 102, 104 - kay], A = [sx + an[0] * ss, sy + an[1] * ss], u0 = p.eg ? [-95, 20] : [0, 2], ta = p.eg ? [-95, 164] : [-143, 2 + 143 * 102 / 95];
      let s = sektor(S, 'tapse', sx, sy, ss, (q) => `<g transform="matrix(1 0 0 -1 -20 212)">${dort(q, h, kay)}</g>`, E4.map((z) => [z[0] - 20, 212 - z[1] + (z[2] === 'RV' ? -12 : 0), z[2]]));
      s += P(`M${f(sx + u0[0] * ss)} ${f(sy + u0[1] * ss)}L${f(sx + ta[0] * ss)} ${f(sy + ta[1] * ss)}`, 'none', PAR(p.eg ? 'warn' : 'accent'), 2.6, 1, 'stroke-dasharray:7 5') + D(A[0], A[1], 7, r, 'paper', 2);
      /* M-mod */
      const [X, Y, W, H] = S.dar ? [34, 294, 312, 236] : [372, 40, 254, 264], mm = H / 46, taban = Y + H * 0.82, ol = p.eg ? 102 / Math.hypot(95, 102) : 1, y = (x, k) => taban - p.m * mm * k * yuk(((x - X) / W) * per * 2.2);
      s += DK(X, Y, W, H, 6, ESC, 'line', 1);
      for (let i = 0; i < 150; i++) { const x = X + 4 + rnd(i) * (W - 8), b = rnd(i + 300) * 26 - 13; s += P(`M${f(x)} ${f(cl(y(x, ol) + b, Y + 3, Y + H - 3))}h${f(3 + rnd(i + 5) * 6)}`, 'none', EKA, 1.6, 0.22 + rnd(i + 8) * 0.3); }
      for (let i = 0; i < 70; i++) s += P(`M${f(X + 4 + rnd(i + 40) * (W - 14))} ${f(Y + 8 + rnd(i + 90) * H * 0.2)}h6`, 'none', EKA, 1.4, 0.25);
      if (p.eg) s += P(yolD(egri(X + 2, X + W - 2, (x) => y(x, 1), 2)), 'none', EP, 1.6, 0.7, 'stroke-dasharray:4 5');
      s += P(yolD(egri(X + 2, X + W - 2, (x) => y(x, ol), 2)), 'none', PAR(r), 4.4) + P(`M${X} ${f(taban)}H${X + W}`, 'none', EP, 1, 0.6) + P(`M${X} ${f(taban - 17 * mm)}H${X + W}`, 'none', EY, 1.8, 1, 'stroke-dasharray:8 5') + TE(S, X + W - 6, taban - 17 * mm - 7, '17 mm', { a: 'end' });
      const xk = X + (0.38 / 2.2) * W; s += kumpas([xk, taban], [xk, taban - p.m * mm * ol], EP, 2.2) + TE(S, xk + 9, taban - p.m * mm * ol * 0.4, p.eg ? 'se ve más corto' : p.m + ' mm', { a: 'start' });
      const xt = X + ((t % (per * 2.2)) / (per * 2.2)) * W;
      return s + P(`M${f(xt)} ${Y}V${Y + H}`, 'none', PAR('accent'), 1.5) + T(S, X, Y - 10, 'Modo M: recorrido del anillo', { c: 'b' }) + T(S, X + W / 2, Y + H + 20, 'Tiempo', { a: 'middle', c: 'm' }) + (S.dar ? '' : T(S, 160, 318, 'A4C: vértice arriba, del lado de la sonda', { a: 'middle', c: 'm' }));
    },
    metin: (p) => `<b>Recorrido real del anillo: ${p.m} mm.</b> ${p.m < 17 ? 'Por debajo del umbral (17 mm): compatible con disfunción sistólica del ventrículo derecho' : 'No está por debajo del umbral de 17 mm'} ${K(1251)}. ${p.eg ? `En el esquema, el cursor oblicuo da un trazo más corto. En la ETE, la alineación paralela es difícil en el corte ME 4C ${K(1251)}.` : `El cursor se mantiene paralelo al movimiento del anillo ${K(1251)}.`}`,
  }).temizle;

  /* ---------- 7) yetersizlik jeti ---------- */
  const JP = {
    kon: ['Convergencia de flujo', `La sangre se acelera al acercarse al orificio; el radio (r) de las superficies hemisféricas se usa para calcular el área PISA ${K('1247–1249')} ${K(1252)}.`],
    ven: ['Vena contracta', `Parte más estrecha del chorro; su anchura es una medida semicuantitativa ${K(1249)} ${K(1252)}.`],
    jet: ['Área del chorro', `Es la parte más llamativa, pero no permite valorar la gravedad de forma fiable; su tamaño depende de factores técnicos y hemodinámicos ${K(1249)}.`],
  };
  VIZ.kl35a_jet = (el) => panel(el, {
    baslik: 'Partes del chorro de insuficiencia mitral', vb: [640, 420], vbDar: [360, 420], hareket: true, p: { k: 'ven', y: 'san', ga: false },
    sec: [{ id: 'k', ad: 'Parte del chorro', liste: Object.entries(JP).map(([k, v]) => [k, v[0]]) }, { id: 'y', ad: 'Dirección del chorro', liste: [['san', 'Central'], ['eks', 'Excéntrico']] }],
    dugme: [{ ad: 'Bajo anestesia general', ac: 'ga' }],
    ciz: (S, t, p) => {
      const cx = S.w / 2, g = S.dar ? 150 : 196, cy = 250, e = p.y === 'eks', b = p.ga ? 0.66 : 1, vw = p.ga ? 8 : 13, on = (k) => (p.k === k ? 1 : 0.5), kas = mix('crit', 50), hat = mix('crit', 72, 'ink');
      /* kalp duvarları: LA üstte ince, LV altta kalın */
      let s = P(`M${cx - g} ${cy - 6}C${cx - g - 22} ${cy - 120} ${cx - g * 0.8} 12 ${cx - 40} 12H${cx + 40}C${cx + g * 0.8} 12 ${cx + g + 22} ${cy - 120} ${cx + g} ${cy - 6}L${cx + g} ${cy + 6}C${cx + g + 10} ${cy + 80} ${cx + g * 0.86} 408 ${cx + g * 0.7} 408H${cx - g * 0.7}C${cx - g * 0.86} 408 ${cx - g - 10} ${cy + 80} ${cx - g} ${cy + 6}Z`, mix('crit', 9), hat, 1.6)
        + P(`M${cx - g} ${cy - 6}C${cx - g - 22} ${cy - 120} ${cx - g * 0.8} 12 ${cx - 40} 12H${cx + 40}C${cx + g * 0.8} 12 ${cx + g + 22} ${cy - 120} ${cx + g} ${cy - 6}`, 'none', kas, 12) + P(`M${cx - g * 0.7} 408C${cx - g * 0.86} 408 ${cx - g - 10} ${cy + 80} ${cx - g} ${cy + 8}M${cx + g * 0.7} 408C${cx + g * 0.86} 408 ${cx + g + 10} ${cy + 80} ${cx + g} ${cy + 8}`, 'none', kas, 26);
      s += D(cx - g, cy, 13, mix('warn', 38), hat, 1.4) + D(cx + g, cy, 13, mix('warn', 38), hat, 1.4);
      const ox = cx + (e ? 8 : 0), oy = cy + (e ? -4 : 14);
      /* konverjans kabukları (LV tarafı) */
      const rr = [58, 42, 27].map((z) => z * (p.ga ? 0.72 : 1)), rk = ['basic', 'ok', 'warn'];
      rr.forEach((r, i) => { s += P(`M${f(ox - r)} ${oy + 6}A${f(r)} ${f(r)} 0 0 0 ${f(ox + r)} ${oy + 6}Z`, mix(rk[i], 58), mix(rk[i], 85), 1.4, p.k === 'kon' ? 0.95 : 0.5); });
      /* jet: mozaik yelpaze */
      const bx = e ? cx - g + 26 : cx, L = 196 * b, yer = (u, v) => { /* u 0–1 uzaklık, v −1..1 en */
        if (!e) return [cx + v * (vw / 2 + u * 84 * b * Math.sqrt(1 - u ** 5)), oy - 8 - u * L];
        const q = u * 1.0, mx = (1 - q) ** 2 * ox + 2 * q * (1 - q) * (cx - g * 0.82) + q * q * (cx - g * 0.62), my = (1 - q) ** 2 * (oy - 8) + 2 * q * (1 - q) * (cy - 60) + q * q * (cy - 60 - 150 * b), en = vw / 2 + Math.sin(Math.min(1, q * 1.15) * 2.4) * 26 * b * Math.sqrt(1 - Math.min(1, u) ** 8);
        return [mx + v * en * 0.9, my + v * en * 0.45]; };
      const ke = []; for (let i = 0; i <= 24; i++) ke.push(yer(i / 24, -1)); for (let i = 24; i >= 0; i--) ke.push(yer(i / 24, 1));
      s += P(yolD(ke, true), mix('basic', 60), mix('basic', 80), 1.4, on('jet'));
      const ren = ['basic', 'warn', 'crit', 'ok', 'accent', 'basic']; let moz = '';
      for (let i = 0; i < 150; i++) { const u = (rnd(i) * 0.96 + t * 0.35 * (0.7 + rnd(i + 3) * 0.6)) % 0.97, v = (rnd(i + 200) * 2 - 1) * 0.86, q = yer(u, v), z = 3.2 + rnd(i + 70) * 5 * (0.45 + u); moz += EL(q[0], q[1], z, z * 0.75, mix(ren[i % 6], 78), null); }
      s += `<g style="opacity:${on('jet')}">${moz}</g>`;
      /* deliğe hızlanan kan */
      for (let i = 0; i < 26; i++) { const a = 0.25 + rnd(i) * 2.64, u = (t * 0.28 + rnd(i + 50)) % 1, r = 118 * (1 - u) ** 0.42; if (r > 9) s += D(ox + Math.cos(a) * r, oy + 8 + Math.sin(a) * r * 0.92, 3, 'ink', 'paper', 0.8, 0.75); }
      /* yaprakçıklar */
      const yap = (d) => P(d, 'none', hat, 13) + P(d, 'none', mix('warn', 30), 9.5), h = vw / 2 + 5;
      s += e ? yap(`M${cx - g + 8} ${cy}C${cx - 110} ${cy + 22} ${cx - 50} ${cy + 22} ${f(ox - h)} ${cy + 6}`) + yap(`M${cx + g - 8} ${cy}C${cx + 120} ${cy - 10} ${cx + 70} ${cy - 46} ${f(ox + h + 4)} ${cy - 20}`)
        : yap(`M${cx - g + 8} ${cy}C${cx - 120} ${cy + 8} ${cx - 54} ${cy + 34} ${f(cx - h)} ${cy + 14}`) + yap(`M${cx + g - 8} ${cy}C${cx + 120} ${cy + 8} ${cx + 54} ${cy + 34} ${f(cx + h)} ${cy + 14}`);
      [-1, 1].forEach((y) => { s += P(`M${f(cx + y * g * 0.72)} 404C${f(cx + y * g * 0.6)} 370 ${f(cx + y * g * 0.5)} 350 ${f(cx + y * g * 0.42)} 346`, 'none', kas, 20) + P(`M${f(cx + y * g * 0.42)} 342L${f(cx + y * 46)} ${cy + (e && y > 0 ? -24 : 28)}M${f(cx + y * g * 0.46)} 344L${f(cx + y * 84)} ${cy + (e && y > 0 ? -26 : 24)}`, 'none', mix('muted', 80), 1.6, e && y > 0 ? 0.35 : 0.8); });
      /* vurgu ölçüleri */
      if (p.k === 'kon') s += P(`M${ox} ${oy + 6}L${f(ox + rr[0] * 0.8)} ${f(oy + 6 + rr[0] * 0.6)}`, 'none', 'ink', 2.6) + S.t(ox + rr[0] * 0.8 + 6, oy + 18 + rr[0] * 0.6, 'r', { c: 'b h' });
      if (p.k === 'ven') s += kumpas([ox - vw / 2, oy - 8], [ox + vw / 2, oy - 8], 'ink', 3) + P(`M${ox + vw / 2 + 8} ${oy - 8}L${cx + g * 0.42} ${oy - 74}`, 'none', 'ink', 1.4) + T(S, cx + g * 0.42, oy - 80, 'Punto más estrecho', { a: 'middle', c: 'b' });
      if (p.k === 'jet') s += P(yolD(ke, true), 'none', 'ink', 2.6, 1, 'stroke-dasharray:7 5');
      return s + T(S, cx + g * 0.66, 70, 'AI', { a: 'middle', c: 'b' }) + T(S, cx, 396, 'VI', { a: 'middle', c: 'b' });
    },
    metin: (p) => `<b>${JP[p.k][0]}.</b> ${JP[p.k][1]} ${p.y === 'eks' ? `En este ejemplo el chorro se dirige hacia la pared. El chorro excéntrico suele deberse a una alteración estructural ${K(1249)}.` : `El chorro central puede ser secundario: los velos no llegan a unirse en el centro ${K(1249)}.`}${p.ga ? ` <b>Anestesia general:</b> la precarga, la poscarga y la contractilidad disminuyen, y la regurgitación puede parecer más leve de lo que es ${K(1249)}.` : ''}`,
  }).temizle;

  /* ---------- 8) EF ---------- */
  const EFS = { e: [52, 72, 41], k: [54, 74, 41] };
  const efDer = (v, c2) => { const z = EFS[c2], r = Math.round(v); return r > z[1] ? ['por encima del rango normal de la tabla', 'basic'] : r >= z[0] ? ['normal', 'ok'] : r >= 41 ? ['alteración leve', 'accent'] : r >= 30 ? ['alteración moderada', 'warn'] : ['alteración grave', 'crit']; };
  const diskler = (cx, y0, V, renk, isik) => {
    const k = Math.cbrt(V / 250), L = 208 * k, R = 62 * k, h = L / 20, r = (z) => R * Math.sqrt(Math.max(0.02, 1 - z ** 2.6)) * (0.86 + 0.14 * Math.sin(Math.min(1, z * 2.4) * 1.57)); let s = '';
    const dis = []; for (let i = 0; i <= 20; i++) dis.push([r(i / 20) + 13, y0 + i * h]); const D1 = [...dis.map((q) => [cx + q[0], q[1]]), [cx, y0 + L + 15], ...dis.slice().reverse().map((q) => [cx - q[0], q[1]])];
    s += P(yolD(D1, true), mix('crit', 40), mix('crit', 70, 'ink'), 1.4);
    for (let i = 19; i >= 0; i--) { const q = r((i + 0.5) / 20), y = y0 + i * h, e = q * 0.2, on = i === isik; s += P(`M${f(cx - q)} ${f(y)}V${f(y + h)}A${f(q)} ${f(e)} 0 0 0 ${f(cx + q)} ${f(y + h)}V${f(y)}Z`, mix(on ? 'accent' : renk, 62), mix(renk, 85, 'ink'), 0.9) + EL(cx, y, q, e, mix(on ? 'accent' : renk, 34), mix(renk, 85, 'ink'), 0.9); }
    return { s, L };
  };
  VIZ.kl35a_ef = (el) => panel(el, {
    baslik: 'Pila de discos de Simpson y FE', vb: [640, 400], vbDar: [360, 420], hareket: true, p: { d: 120, s: 50, c: 'e' },
    sec: [{ id: 'c', ad: 'Sexo', liste: [['e', 'Hombre'], ['k', 'Mujer']] }],
    param: [{ id: 'd', ad: 'Volumen telediastólico (VTD)', min: 50, max: 250, adim: 0.1, birim: 'mL' }, { id: 's', ad: 'Volumen telesistólico (VTS)', min: 15, max: 200, adim: 0.1, birim: 'mL' }],
    dugme: [{ ad: 'Ejemplo 3D del libro', is: (p) => { p.d = 88.6; p.s = 63.7; } }],
    duzelt: (p, id) => { if (p.s > p.d - 5) { if (id === 'd') p.s = p.d - 5; else p.s = Math.min(p.s, p.d - 5); } },
    ciz: (S, t, p) => {
      const ef = ((p.d - p.s) / p.d) * 100, g = efDer(ef, p.c), i = Math.floor(t * 5) % 24, [x1, x2] = S.dar ? [94, 266] : [190, 440], y0 = 46;
      const A = diskler(x1, y0, p.d, 'basic', i), B = diskler(x2, y0, p.s, 'clin', i), m = (x1 + x2) / 2;
      let s = A.s + B.s + S.t(x1, 22, S.dar ? 'Telediástole' : `Telediástole · ${n(p.d, p.d % 1 ? 1 : 0)} mL`, { a: 'middle', c: 'b' }) + S.t(x2, 22, S.dar ? 'Telesístole' : `Telesístole · ${n(p.s, p.s % 1 ? 1 : 0)} mL`, { a: 'middle', c: 'b' });
      s += S.ok([[m - 18, 120], [m + 18, 120]], { renk: 'accent', w: 4 });
      if (!S.dar) s += T(S, m, 148, `VS ${n(p.d - p.s, (p.d - p.s) % 1 ? 1 : 0)} mL`, { a: 'middle', c: 'b' }) + T(S, 560, 120, ['20 discos,', 'base → vértice'], { a: 'middle', c: 'm' });
      const X = S.dar ? 18 : 60, W = S.dar ? 324 : 520, Y = S.dar ? 322 : 326, x = (v) => X + (cl(v, 0, 100) / 100) * W, z = EFS[p.c];
      [[0, 30, 'crit', 'Grave'], [30, 41, 'warn', 'Moderada'], [41, z[0], 'accent', 'Leve'], [z[0], z[1], 'ok', 'Normal']].forEach((q) => { s += DK(x(q[0]), Y, x(q[1]) - x(q[0]), 24, 0, mix(q[2], 45), 'paper', 1.6) + T(S, (x(q[0]) + x(q[1])) / 2, Y + 17, q[3], { a: 'middle', c: 'b' }); });
      s += DK(x(z[1]), Y, x(80) - x(z[1]), 24, 0, 'chip', 'paper', 1.6);
      [0, 30, 41, z[0], z[1]].forEach((v) => { s += T(S, x(v), Y + 44, v, { a: 'middle', c: 'm' }); });
      return s + P(`M${f(x(Math.round(ef)))} ${Y + 2}l-9 -15h18Z`, g[1], 'paper', 1.4) + S.t(cl(x(ef), X + 34, X + W - 34), Y - 20, `FE ${n(ef, 1)}%`, { a: 'middle', c: 'b h' }) + T(S, X + W / 2, Y + 66, 'Fracción de eyección (%)', { a: 'middle', c: 'm' });
    },
    metin: (p) => { const ef = ((p.d - p.s) / p.d) * 100, k = p.d === 88.6 && p.s === 63.7, b = (v) => n(v, Math.abs(v % 1) > 0.01 ? 1 : 0); return `FE = (${b(p.d)} − ${b(p.s)}) / ${b(p.d)} = <b>${n(ef, 1)}%</b>; volumen sistólico ${b(p.d - p.s)} mL. Grado redondeado al porcentaje entero (sexo: ${p.c === 'e' ? 'Hombre' : 'Mujer'}): <b>${efDer(ef, p.c)[0]}</b> ${K(1249)}.${k ? ` Ejemplo de medición 3D del libro ${K(1250)}.` : ' Cada disco contribuye al volumen con su propia área de sección.'}`; },
  }).temizle;

  /* ---------- 9) diyastol ---------- */
  /* E, A, yavaşlama, e′ (cm/s; yalnız çizim), a′, LA basıncı 0–1, LA büyüklüğü */
  const DIY = {
    nor: { ad: 'Normal', E: 1, A: 0.77, dt: 0.15, e: 13, a: 8, L: 0.2, b: 1, m: 'E es mayor que A; la mayor parte del llenado ocurre en la diástole temprana, por relajación y succión. En este ejemplo, e′ lateral ≥ 10 cm/s' },
    boz: { ad: 'Relajación alterada', E: 0.6, A: 0.86, dt: 0.25, e: 6, a: 10, L: 0.35, b: 1.06, m: 'El llenado temprano disminuye y la contracción auricular lo compensa: E menor que A y desaceleración prolongada. e′ baja' },
    pso: { ad: 'Pseudonormal', E: 1, A: 0.77, dt: 0.15, e: 6, a: 7, L: 0.7, b: 1.14, m: 'La presión de la aurícula izquierda aumenta y con ello vuelve a elevarse la onda E: el flujo mitral parece normal, pero e′ sigue baja' },
    kis: { ad: 'Restrictivo', E: 1.28, A: 0.53, dt: 0.075, e: 5, a: 5, L: 1, b: 1.22, m: 'La presión de la aurícula izquierda es muy alta: E:A supera 2 y la desaceleración se acorta. e′ es baja' },
  };
  const dE = (q, u) => { const tp = 0.53; return q.E * (u < tp ? cl((u - 0.46) / 0.07, 0, 1) : cl(1 - (u - tp) / q.dt, 0, 1)); }, dA = (q, u) => q.A * bump(u, 0.91, 0.032);
  VIZ.kl35a_diyastol = (el) => panel(el, {
    baslik: 'Fases diastólicas', vb: [640, 400], vbDar: [360, 640], hareket: true, t0: 0.9, p: { d: 'nor', n: false },
    sec: [{ id: 'd', ad: 'Fase', liste: Object.entries(DIY).map(([k, v]) => [k, v.ad]) }],
    dugme: [{ ad: 'Superponer lo normal', ac: 'n', goster: (p) => p.d !== 'nor' }],
    ciz: (S, t, p) => {
      const q = DIY[p.d], N = DIY.nor, per = 1.5, u = (t / per) % 1, X = S.dar ? 10 : 14, W = S.dar ? 340 : 366, fz = (x) => (((x - X) / W) * 2) % 1;
      /* a) mitral PWD, TÖE yönü: taban çizgisinin altında */
      const Y1 = 26, H1 = 142, b1 = Y1 + 24, yE = (z) => (x) => b1 + (dE(z, fz(x)) + dA(z, fz(x))) * 76;
      let s = T(S, X, Y1 - 9, 'Flujo de entrada mitral (DP)', { c: 'b' }) + DK(X, Y1, W, H1, 6, ESC, 'line', 1);
      const z1 = egri(X, X + W, yE(q), 1.5), zarf = [[X, b1], ...z1, [X + W, b1]];
      s += P(yolD(zarf, true), mix(EKA, 60, ESC), null) + P(yolD(z1), 'none', EP, 2.4) + P(`M${X} ${b1}H${X + W}`, 'none', EY, 1.2, 0.8);
      /* b) doku Doppleri */
      const Y2 = S.dar ? 206 : 206, H2 = 128, b2 = Y2 + 82, k2 = 4.9, yT = (z) => (x) => { const v = fz(x); return b2 + (8 * bump(v, 0.2, 0.09) - z.e * bump(v, 0.53, 0.035) - z.a * bump(v, 0.91, 0.032)) * k2; };
      s += T(S, X, Y2 - 9, 'Velocidad del anillo lateral (Doppler tisular)', { c: 'b' }) + DK(X, Y2, W, H2, 6, ESC, 'line', 1);
      const z2 = egri(X, X + W, yT(q), 1.5); s += P(yolD([[X, b2], ...z2, [X + W, b2]], true), mix(EKA, 60, ESC), null) + P(yolD(z2), 'none', EP, 2.4) + P(`M${X} ${b2}H${X + W}`, 'none', EY, 1.2, 0.8) + P(`M${X} ${f(b2 - 10 * k2)}H${X + W}`, 'none', PAR('warn'), 2, 1, 'stroke-dasharray:7 5') + TE(S, X + 6, b2 - 10 * k2 - 6, '10 cm/s', { a: 'start' });
      if (p.n && p.d !== 'nor') s += P(yolD(egri(X, X + W, yE(N), 1.5)), 'none', PAR('ok'), 2.4, 1, 'stroke-dasharray:5 4') + P(yolD(egri(X, X + W, yT(N), 1.5)), 'none', PAR('ok'), 2.4, 1, 'stroke-dasharray:5 4');
      s += TE(S, X + W * 0.265, b1 + q.E * 76 + 16, 'E') + TE(S, X + W * 0.455, b1 + q.A * 76 + 16, 'A') + TE(S, X + W * 0.1, b2 + 8 * k2 - 8 + 8, 's′') + TE(S, X + W * 0.305, b2 - Math.max(q.e * k2 - 12, 18), 'e′') + TE(S, X + W * 0.476, b2 - 22, 'a′', { a: 'start' });
      /* EKG */
      const Y3 = Y2 + H2 + 34; s += P(yolD(egri(X, X + W, (x) => Y3 + 18 + ekgY(fz(x)) * 30, 1)), 'none', 'ok', 2);
      const xt = X + ((((t / per) % 2) / 2) * W); s += P(`M${f(xt)} ${Y1}V${Y3 + 24}`, 'none', 'accent', 1.6, 0.9);
      /* c) LA → LV */
      const ol = S.dar ? 0.6 : 1, gx = S.dar ? 120 : 510, gy = S.dar ? 408 : 12, e0 = dE(q, u), a0 = dA(q, u), ac = cl((e0 + a0) * 1.1, 0, 1), sis = bump(u, 0.25, 0.15), B = q.b - 0.07 * cl(a0, 0, 1);
      let h = P(`M-74 150C-110 190 -92 300 -20 352Q0 364 20 352C92 300 110 190 74 150Z`, mix('crit', 52), mix('crit', 74, 'ink'), 1.6);
      h += P(`M${f(-50 + 10 * sis)} 152C${f(-80 + 22 * sis)} 196 ${f(-66 + 22 * sis)} 286 -12 ${f(328 - 10 * sis)}Q0 336 12 ${f(328 - 10 * sis)}C${f(66 - 22 * sis)} 286 ${f(80 - 22 * sis)} 196 ${f(50 - 10 * sis)} 152Z`, mix('crit', 13), mix('crit', 70, 'ink'), 1.4);
      const la = `M-50 148C${f(-112 * B)} ${f(136)} ${f(-104 * B)} ${f(80 - 62 * B)} 0 ${f(80 - 62 * B)}C${f(104 * B)} ${f(80 - 62 * B)} ${f(112 * B)} 136 50 148Z`;
      h += P(la, mix('crit', 12 + 62 * q.L), mix('crit', 56), 8) + kapak([-50, 150], [50, 150], 1, ac, mix('ink', 78), 5);
      for (let i = 0; i < 26; i++) { const z = (t / per * 3 + rnd(i)) % 1, al = ac > 0.12; if (al) h += D((rnd(i + 30) - 0.5) * (30 + 46 * Math.abs(z - 0.35)), 96 + z * 190, 3.4, mix('crit', 80), 'paper', 1, 0.9); }
      s += G(gx, gy, h, 0, ol) + T(S, gx, gy + 84 * ol, 'AI', { a: 'middle', c: 'b' }) + T(S, gx, gy + (S.dar ? 250 : 262) * ol, 'VI', { a: 'middle', c: 'b' });
      /* LA basınç göstergesi */
      const px = S.dar ? 266 : 618, py = S.dar ? 430 : 40, ph = S.dar ? 150 : 110; s += DK(px - 7, py, 14, ph, 7, 'chip', 'line', 1.2) + DK(px - 7, py + ph * (1 - q.L * 0.94), 14, ph * q.L * 0.94, 7, mix('crit', 45 + 45 * q.L), 'crit', 1);
      return s + (S.dar ? T(S, px + 14, py + 20, ['Presión', 'de la AI']) : T(S, 634, py - 12, 'Presión de la AI', { a: 'end' }));
    },
    metin: (p) => `<b>${DIY[p.d].ad}.</b> ${DIY[p.d].m} ${K('1250–1252')}. ${p.d === 'pso' ? 'Compare con «Superponer lo normal»: el trazo mitral se solapa, e′ no.' : p.d === 'nor' ? 'Con una relación E:e′ media &lt; 8, la presión de llenado suele ser normal y con una relación &gt; 14 suele ser elevada.' : 'La línea discontinua naranja es 10 cm/s para e′ lateral.'} ${K(1252)} Las ondas y el indicador de presión son esquemáticos.`,
  }).temizle;

  /* ---------- 10) kalp debisi ---------- */
  const silindir = (x, y, L, r, renk, op, kesik) => { const e = Math.max(3, r * 0.32); return P(`M${f(x)} ${f(y - r)}H${f(x + L)}A${f(e)} ${f(r)} 0 0 1 ${f(x + L)} ${f(y + r)}H${f(x)}A${f(e)} ${f(r)} 0 0 1 ${f(x)} ${f(y - r)}Z`, kesik ? 'none' : mix(renk, 62), mix(renk, 85, 'ink'), 1.5, op, kesik ? 'stroke-dasharray:6 4' : '') + (kesik ? '' : P(`M${f(x + 4)} ${f(y - r * 0.55)}H${f(x + L - 2)}`, 'none', mix(renk, 25), Math.max(2, r * 0.16), op * 0.8) + EL(x + L, y, e, r, mix(renk, 36), mix(renk, 85, 'ink'), 1.4, op)); };
  const dbH = (p) => { const a = 3.14 * (p.d / 2) ** 2; return { a, sv: a * p.v, co: (a * p.v * p.h) / 1000 }; };
  VIZ.kl35a_debi = (el) => panel(el, {
    baslik: 'Volumen sistólico: cilindro de sangre', vb: [640, 388], vbDar: [360, 520], hareket: true, p: { g: 'sil', d: 2.1, v: 17.6, h: 76, y: false },
    sec: [{ id: 'g', ad: 'Vista', liste: [['sil', 'Cilindro de sangre'], ['sur', 'Continuidad']] }],
    param: [{ id: 'd', ad: 'Diámetro del TSVI', min: 1.6, max: 2.6, adim: 0.1, ond: 1, birim: 'cm' }, { id: 'v', ad: 'VTI del TSVI', min: 8, max: 28, adim: 0.2, ond: 1, birim: 'cm' }, { id: 'h', ad: 'Frecuencia cardiaca', min: 40, max: 130, adim: 1, birim: '/min' }].map((k) => ({ ...k, goster: (p) => p.g === 'sil' })),
    dugme: [{ ad: 'Medir el diámetro 0,2 cm de más', ac: 'y', goster: (p) => p.g === 'sil' }, { ad: 'Ejemplo del libro', is: (p) => { p.d = 2.1; p.v = 17.6; p.h = 76; p.y = false; }, goster: (p) => p.g === 'sil' }],
    ciz: (S, t, p) => {
      if (p.g === 'sur') {
        const w = S.w, o = S.dar ? 170 : 180, R = S.dar ? 62 : 74, r = R * 0.5, xb = w * 0.46, xs = w * 0.56, d = (y) => `M-10 ${o + y * R}H${xb}C${xb + 24} ${o + y * R} ${xs - 18} ${o + y * r} ${xs} ${o + y * r}H${w + 10}`;
        const L1 = w * 0.16, L2 = L1 * 4, u = (t * 0.3) % 1; let s = P(`${d(-1)}L${w + 10} ${o + r}H${xs}C${xs - 18} ${o + r} ${xb + 24} ${o + R} ${xb} ${o + R}H-10Z`, mix('crit', 10), null) + P(d(-1) + d(1), 'none', mix('crit', 70, 'ink'), 18) + P(d(-1) + d(1), 'none', mix('crit', 45), 14);
        /* hacim korunur: yol integrali ile geçiş */
        const V0 = u * (xb * 0.95 + L1 * 2.2), on = V0 + L1 * 0.6, ar = on - L1, r0 = R - 11, r1 = r - 11, oran = (r0 / r1) ** 2, X2 = (v) => (v <= xb ? v : xb + (v - xb) * oran);
        s += `<defs><clipPath id="kl35a-c-sur"><path d="M-10 ${o - r0}H${xb}C${xb + 24} ${o - r0} ${xs - 18} ${o - r1} ${xs} ${o - r1}H${w + 10}V${o + r1}H${xs}C${xs - 18} ${o + r1} ${xb + 24} ${o + r0} ${xb} ${o + r0}H-10Z"/></clipPath></defs><g clip-path="url(#kl35a-c-sur)">${DK(X2(ar), o - R, X2(on) - X2(ar), 2 * R, 5, mix('crit', 66), mix('crit', 80, 'ink'), 1.6)}${P(`M${f(X2(ar) + 6)} ${o - r1 * 0.5}H${f(X2(on) - 6)}`, 'none', mix('crit', 25), 4, 0.8)}</g>`;
        const a1 = w * 0.1; s += kumpas([a1, o - r0], [a1, o + r0], 'ink', 2.2) + kumpas([w * 0.9, o - r1], [w * 0.9, o + r1], 'ink', 2.2) + T(S, a1 + 10, o + 5, 'AST₁', { c: 'b' }) + T(S, w * 0.9 - 10, o + 5, 'AST₂', { a: 'end', c: 'b' });
        const yb = o + R + 48; s += silindir(16, yb + 20, L1 * 0.9, S.dar ? 26 : 32, 'crit', 1) + T(S, 16, yb + 72, 'Ancho, corto: VTI₁') + silindir(w * 0.46, yb + 20, L1 * 2.9, S.dar ? 14.5 : 17.8, 'crit', 1) + T(S, w * 0.46, yb + 72, 'Estrecho, largo: VTI₂') + S.t(w * 0.365, yb + 26, '=', { a: 'middle', c: 'b' });
        return s + S.t(w / 2, 40, 'AST₁ × VTI₁ = AST₂ × VTI₂', { a: 'middle', c: 'b' });
      }
      const H = dbH(p), tur = 60 / p.h, u = (t % tur) / tur, nd = { d: p.d + 0.2, v: p.v }, kas = mix('crit', 50), hat = mix('crit', 74, 'ink');
      /* LVOT–aort kökü kesiti */
      const sc = S.dar ? 22 : 30, r = (p.d / 2) * sc, gx = S.dar ? 82 : 128, gy = 112, av = bump(u, 0.22, 0.14), x0 = -80, x1 = S.dar ? 92 : 134;
      let g = P(`M${x0} ${-r - 10}C-50 ${-r - 4} -40 ${-r} -24 ${-r}H4C18 ${-r - 2} 22 ${-r - 20} 42 ${-r - 18}C60 ${-r - 14} 66 ${-r - 4} ${x1} ${-r - 4}V${r + 4}C66 ${r + 4} 60 ${r + 14} 42 ${r + 18}C22 ${r + 20} 18 ${r + 2} 4 ${r}H-24C-40 ${r} -50 ${r + 10} ${x0} ${r + 26}Z`, mix('crit', 11), hat, 1.4);
      g += P(`M${x0} ${-r - 24}C-50 ${-r - 18} -40 ${-r - 13} 2 ${-r - 13}`, 'none', kas, 26) + P(`M4 ${-r - 4}C18 ${-r - 6} 22 ${-r - 24} 42 ${-r - 22}C60 ${-r - 18} 66 ${-r - 8} ${x1} ${-r - 8}M4 ${r + 4}C18 ${r + 6} 22 ${r + 24} 42 ${r + 22}C60 ${r + 18} 66 ${r + 8} ${x1} ${r + 8}`, 'none', mix('crit', 62), 8);
      g += P(`M6 ${r + 2}C-18 ${r + 4} -44 ${r + 16} ${x0 + 6} ${r + 30}`, 'none', hat, 8) + P(`M6 ${r + 2}C-18 ${r + 4} -44 ${r + 16} ${x0 + 6} ${r + 30}`, 'none', mix('warn', 30), 5) + kapak([8, -r], [8, r], -1, av, mix('ink', 75), 4);
      for (let i = 0; i < 12; i++) { const z = (u * 1.4 + rnd(i)) % 1; if (u < 0.42) g += D(x0 + 8 + z * (x1 - x0 - 16), (rnd(i + 9) - 0.5) * r * 1.3, 3, 'crit', 'paper', 0.8, 0.85); }
      g += kumpas([-8, -r], [-8, r], 'accent', 3);
      let s = G(gx, gy, g) + T(S, gx - 8, gy - r - 34, 'Diámetro del TSVI', { a: 'middle', c: 'b' }) + T(S, gx + (S.dar ? 66 : 92), gy + 5, 'Aórtica', { a: 'middle', c: 'b' }) + T(S, gx - 54, gy + 5, 'VI', { a: 'middle', c: 'b' });
      /* PWD zarfı: alan = VTI */
      const [X, Y, W, HH] = S.dar ? [186, 30, 168, 168] : [306, 30, 322, 172], sn = W / (S.dar ? 1.5 : 2.6), b = Y + 24, et = 0.3 * Math.min(1, tur / 0.62), tepe = (p.v / 28) * (0.3 / et) * 100, zf = (x) => { const z = ((x - X) / sn + 100 * tur - 0.12) % tur; return z < et ? Math.sin((z / et) ** 0.8 * 3.1416) : 0; };
      const zy = egri(X, X + W, (x) => Math.min(Y + HH - 3, b + zf(x) * tepe), 1.2);
      s += DK(X, Y, W, HH, 6, ESC, 'line', 1) + P(yolD([[X, b], ...zy, [X + W, b]], true), mix(PAR('accent'), 50, ESC), null) + P(yolD(zy), 'none', EP, 2.2) + P(`M${X} ${b}H${X + W}`, 'none', EY, 1.2) + T(S, X, Y - 9, S.dar ? 'DP: área = VTI' : 'Flujo en el TSVI (DP, TG profundo): el área sombreada = VTI', { c: 'b' });
      const xt = X + (t % (W / sn)) * sn; s += P(`M${f(xt)} ${Y}V${Y + HH}`, 'none', PAR('accent'), 1.4, 0.8);
      /* ölçekli silindir */
      const cm = S.dar ? 10.4 : 18, cx = S.dar ? 20 : 44, cy = S.dar ? 290 : 282, iler = cl(u / 0.4, 0, 1), L = p.v * cm;
      s += T(S, cx - 6, cy - 46, 'Sangre que pasa en un latido (a escala)', { c: 'b' }) + silindir(cx, cy, Math.max(4, L * iler), (p.d / 2) * cm, 'crit', 1) + P(`M${cx} ${cy - 32}v64M${f(cx + L)} ${cy - 32}v64`, 'none', 'muted', 1.2, 0.7, 'stroke-dasharray:4 4');
      if (p.y) s += silindir(cx, cy, L, (nd.d / 2) * cm, 'warn', 1, true);
      s += kumpas([cx, cy + 42], [cx + L, cy + 42], 'ink', 1.8) + T(S, cx + L / 2, cy + 62, `VTI ${n(p.v, 1)} cm`, { a: 'middle' });
      const ry = S.dar ? 388 : 372, bilgi = [['AST', n(H.a, 2) + ' cm²'], ['VS', n(H.sv, 0) + ' mL'], ['GC', n(H.co, 1) + ' L/min']];
      bilgi.forEach((q, i) => { const x = S.dar ? 62 + i * 118 : 130 + i * 190; s += S.dar ? T(S, x, ry, q[0], { a: 'middle', c: 'm' }) + S.t(x, ry + 22, q[1], { a: 'middle', c: 'b' }) : T(S, x - 6, ry, q[0], { a: 'end', c: 'm' }) + S.t(x + 4, ry, q[1], { c: 'b' }); });
      if (p.y) s += T(S, S.dar ? 180 : 330, S.dar ? 450 : cy - 46, `+0,2 cm → VS ${n(3.14 * (nd.d / 2) ** 2 * p.v, 0)} mL`, { renk: 'warn', c: 'b', a: S.dar ? 'middle' : undefined });
      return s;
    },
    metin: (p) => { if (p.g === 'sur') return `<b>Continuidad.</b> Cuando el mismo volumen pasa por un orificio estrecho, el cilindro se adelgaza y se alarga; se miden tres valores y el cuarto se calcula ${K('1253–1254')}. El dibujo es esquemático.`; const H = dbH(p), y = 3.14 * ((p.d + 0.2) / 2) ** 2 * p.v; return `AST = 3,14 × (${n(p.d, 1)}/2)² = <b>${n(H.a, 2)} cm²</b>; VS = ${n(H.a, 2)} × ${n(p.v, 1)} = <b>${n(H.sv, 0)} mL</b>; GC = <b>${n(H.co, 1)} L/min</b> ${K(1253)}. ${p.y ? `Solo un error de 0,2 cm en el diámetro eleva el volumen sistólico a ${n(y, 0)} mL (${n((y / H.sv - 1) * 100, 0)}% más); el VS es proporcional al cuadrado del diámetro ${K(1253)}.` : `El diámetro y la VTI deben medirse en el mismo sitio ${K(1253)}.`}`; },
  }).temizle;

  /* ---------- 11) Bernoulli ---------- */
  const asDer = (v) => { const r = v; return r >= 4 ? ['grave', 'crit'] : r >= 3 ? ['moderada', 'warn'] : r > 2.9 ? ['sin definir en la tabla entre 2,9 y 3,0', 'muted'] : r >= 2.6 ? ['leve', 'accent'] : ['por debajo del rango leve de la tabla', 'ok']; };
  VIZ.kl35a_bernoulli = (el) => panel(el, {
    baslik: 'Ecuación de Bernoulli y estenosis aórtica', vb: [640, 420], vbDar: [360, 610], hareket: true, p: { b: 4.52, a: 1, k: true },
    param: [{ id: 'b', ad: 'Velocidad máxima valvular (V₂)', min: 1, max: 6, adim: 0.02, ond: 2, birim: 'm/s' }, { id: 'a', ad: 'Velocidad prevalvular (V₁)', min: 0.5, max: 2.5, adim: 0.1, ond: 1, birim: 'm/s' }],
    dugme: [{ ad: 'Paciente del libro', is: (p) => { p.b = 4.52; p.a = 1; p.k = true; } }],
    duzelt: (p, id) => { if (id !== 'dugme') p.k = false; if (p.a > p.b - 0.1) { if (id === 'b') p.a = Math.max(0.5, +(p.b - 0.1).toFixed(1)); else p.a = Math.max(0.5, Math.floor((p.b - 0.1) * 10) / 10); } },
    ciz: (S, t, p) => {
      const ba = 4 * p.b ** 2, ta = 4 * (p.b ** 2 - p.a ** 2), g = asDer(p.b), hat = mix('crit', 74, 'ink');
      /* darlaşan kapak: akım soldan sağa */
      const ox = S.dar ? 168 : 138, oy = 116, r = 50, d = cl(46 * Math.sqrt(p.a / p.b) * 0.9, 9, 42), kal = cl((p.b - 1.4) * 3.2, 3, 15), w = S.dar ? 168 : 134;
      let s = P(`M${ox - w} ${oy - r - 6}C${ox - 60} ${oy - r - 4} ${ox - 30} ${oy - r} ${ox} ${oy - r}C${ox + 20} ${oy - r - 24} ${ox + 60} ${oy - r - 22} ${ox + 76} ${oy - r - 4}H${ox + w}V${oy + r + 4}H${ox + 76}C${ox + 60} ${oy + r + 22} ${ox + 20} ${oy + r + 24} ${ox} ${oy + r}C${ox - 30} ${oy + r} ${ox - 60} ${oy + r + 4} ${ox - w} ${oy + r + 6}Z`, mix('crit', 10), hat, 1.4);
      [-1, 1].forEach((y) => {
        s += P(`M${ox - w} ${oy + y * (r + 18)}C${ox - 60} ${oy + y * (r + 15)} ${ox - 30} ${oy + y * (r + 12)} ${ox - 2} ${oy + y * (r + 11)}`, 'none', mix('crit', 50), 23) + P(`M${ox} ${oy + y * (r + 5)}C${ox + 20} ${oy + y * (r + 29)} ${ox + 60} ${oy + y * (r + 27)} ${ox + 76} ${oy + y * (r + 9)}H${ox + w}`, 'none', mix('crit', 62), 9);
        const L = `M${ox} ${oy + y * r}C${ox + 14} ${oy + y * (r - 4)} ${ox + 26} ${f(oy + y * (d + 12))} ${ox + 34} ${f(oy + y * (d / 2 + kal / 2))}`; s += P(L, 'none', hat, kal + 5) + P(L, 'none', mix('warn', 34), kal + 2);
        if (p.b > 2.6) [[0.35, 5], [0.62, 6], [0.95, 7]].forEach((q, i) => { s += D(ox + 6 + q[0] * 26, oy + y * (r - q[0] * (r - d / 2 - 5)), cl((p.b - 2.2) * q[1] * 0.42, 1.5, 8.5), mix('warn', 14 + i * 4), mix('warn', 70, 'ink'), 1.2); });
      });
      for (let i = 0; i < 22; i++) { const u0 = (t * (0.1 + p.b * 0.05) + rnd(i)) % 1, v = rnd(i + 40) - 0.5, x = u0 < 0.5 ? -w + 8 + (w + 22) * (u0 / 0.5) ** 1.6 : 30 + (w - 40) * ((u0 - 0.5) / 0.5) ** 0.8, en = x < 0 ? 78 - (78 - d * 1.25) * cl((x + 40) / 60, 0, 1) : x < 34 ? d * 1.1 - 3 : d + (x - 34) * 0.42; s += P(`M${f(ox + x)} ${f(oy + v * en)}h${f(-(x > -20 && x < 70 ? 4 + p.b * 3 : 5))}`, 'none', 'crit', 4, 0.8); }
      s += T(S, ox - w + (S.dar ? 14 : 10), oy + 5, `V₁ ${n(p.a, 1)}`, { c: 'b' }) + T(S, ox + w - 8, oy + 5, `V₂ ${n(p.b, 2)}`, { c: 'b', a: 'end' }) + T(S, ox - w + 6, 22, 'VI') + T(S, ox + w - 8, 22, 'Aórtica', { a: 'end' });
      /* CWD zarfı */
      const [X, Y, W, H] = S.dar ? [44, 226, 304, 176] : [332, 30, 296, 190], y = (v) => Y + 14 + (v / 6.3) * (H - 18), tur = p.k ? 60 / 53 : 0.95, sn = W / 2.5, et = 0.36, bi = (x, V, us) => { const z = ((x - X) / sn + 100 * tur - 0.14) % tur; return z < et ? V * Math.sin((z / et) * Math.PI) ** us : 0; };
      s += DK(X, Y, W, H, 6, ESC, 'line', 1) + T(S, X, Y - 9, S.dar ? 'Doppler continuo (DC), m/s' : 'Doppler continuo (DC, TG profundo), m/s', { c: 'b' });
      [2, 4, 6].forEach((v) => { s += P(`M${X} ${f(y(v))}H${X + W}`, 'none', EKA, 1, v === 4 ? 0.9 : 0.4, v === 4 ? 'stroke-dasharray:6 4' : '') + T(S, X - 8, y(v) + 5, v, { a: 'end', c: 'm' }); });
      const z2 = egri(X, X + W, (x) => y(bi(x, p.b, p.k ? 0.46 : 0.72)), 1.3), z1 = egri(X, X + W, (x) => y(bi(x, p.a, 0.8)), 1.3);
      s += P(yolD([[X, y(0)], ...z2, [X + W, y(0)]], true), mix(EKA, 58, ESC), null) + P(yolD(z2), 'none', PAR(g[1]), 3) + P(yolD([[X, y(0)], ...z1, [X + W, y(0)]], true), mix(EP, 75, ESC), null) + P(`M${X} ${f(y(0))}H${X + W}`, 'none', EY, 1.3) + TE(S, X + W - 6, y(4) - 6, 'grave: 4 o más', { a: 'end' });
      const xt = X + (t % 2.5) * sn; s += P(`M${f(xt)} ${Y}V${Y + H}`, 'none', PAR('accent'), 1.4, 0.8);
      /* parabol: gradyent = 4V² */
      const [PX, PY, PW, PH] = S.dar ? [44, 444, 180, 124] : [332, 260, 296, 116], px = (v) => PX + (v / 6) * PW, py = (q) => PY + PH - (q / 150) * PH;
      s += P(`M${PX} ${PY}V${PY + PH}H${PX + PW}`, 'none', 'ink', 1.5) + [50, 100, 150].map((v) => P(`M${PX} ${f(py(v))}H${PX + PW}`, 'none', 'line', 1) + T(S, PX - 6, py(v) + 5, v, { a: 'end', c: 'm' })).join('') + [2, 4, 6].map((v) => T(S, px(v), PY + PH + 17, v, { a: 'middle', c: 'm' })).join('')
        + P(yolD(egri(0, 6, (v) => 4 * v * v, 0.1).map((q) => [px(q[0]), py(q[1])])), 'none', 'basic', 3) + P(`M${f(px(p.b))} ${PY + PH}V${f(py(ba))}H${PX}`, 'none', g[1], 1.5, 1, 'stroke-dasharray:4 4') + D(px(p.b), py(ba), 6.5, g[1], 'paper', 2) + T(S, PX + 8, PY + (S.dar ? 6 : 8), S.dar ? '4V²' : 'ΔP = 4V² (mmHg)', { c: 'b' }) + T(S, PX + PW / 2, PY + PH + 35, 'V₂ (m/s)', { a: 'middle', c: 'm' });
      /* basit–tam sütunları */
      const [BX, BY, BH] = S.dar ? [244, 560, 108] : [40, 372, 130]; [['Simple', ba, g[1]], ['Completa', ta, 'basic'], ...(p.k ? [['Medio', 53, 'clin']] : [])].forEach((q, i) => { const bw = S.dar ? 26 : 40, x = BX + i * (S.dar ? 40 : 84), h = (q[1] / 150) * BH; s += cubuk(x, BY - h, bw, h, q[2]) + T(S, x + bw / 2, BY - h - 7, n(q[1], 0), { a: 'middle', c: 'b' }) + (S.dar ? T(S, x + bw / 2, BY + 17, q[0].length > 5 ? 'Med.' : q[0], { a: 'middle', c: 'm' }) : T(S, x + bw / 2, BY + 18, q[0], { a: 'middle', c: 'm' })); });
      s += P(`M${BX - 8} ${BY}h${S.dar ? 124 : 226}`, 'none', 'ink', 1.4) + (S.dar ? '' : T(S, BX - 8, 406, 'Gradiente (mmHg)', { c: 'm' }));
      return s;
    },
    metin: (p) => { const ba = 4 * p.b ** 2, ta = 4 * (p.b ** 2 - p.a ** 2), g = asDer(p.b); return `Simple: 4 × ${n(p.b, 2)}² = <b>${n(ba, 0)} mmHg</b>; ecuación completa: <b>${n(ta, 0)} mmHg</b> ${K(1254)}. Estenosis según la velocidad máxima: <b>${g[0]}</b> ${K(1252)}. ${p.a > 1.5 ? `<b>V₁ superó 1,5 m/s:</b> debe tenerse en cuenta ${K(1254)}.` : p.k ? `Paciente del libro: velocidad máxima 452 cm/s, gradiente máximo 82, gradiente medio 53 mmHg, frecuencia cardiaca 53 lpm ${K(1254)}; V₁ y la forma de la envolvente son representativas.` : `Si V₁ es muy pequeña respecto a V₂, puede usarse la ecuación simple ${K(1254)}.`}`; },
  }).temizle;

  /* ---------- 12) VKİ → RAP → PASP ---------- */
  const baH = (p) => {
    const ci = ((p.x - p.m) / p.x) * 100, dar = p.x <= 2.1 + 1e-9, es = Math.abs(ci - 50) < 0.05, cok = ci > 50;
    const r = es ? null : dar && cok ? [3, '0–5', 'normal'] : !dar && !cok ? [15, '10–20', 'alta'] : [8, '5–10', 'moderada'];
    const g = 4 * p.v ** 2; if (es) return { ci, es, r, g }; return { ci, es, r, g, pasp: g + r[0], m: 0.61 * (g + r[0]) + 2 };
  };
  VIZ.kl35a_basinc = (el) => panel(el, {
    baslik: 'Del diámetro de la VCI a la presión de la arteria pulmonar', vb: [640, 420], vbDar: [360, 660], hareket: true, p: { x: 1.8, m: 0.7, v: 2.13 },
    param: [{ id: 'x', ad: 'VCI diámetro máximo (espiración)', min: 1, max: 3, adim: 0.1, ond: 1, birim: 'cm' }, { id: 'm', ad: 'VCI diámetro mínimo (inspiración)', min: 0.2, max: 3, adim: 0.1, ond: 1, birim: 'cm' }, { id: 'v', ad: 'Vel. máx. del chorro de IT', min: 1, max: 5, adim: 0.01, ond: 2, birim: 'm/s' }],
    duzelt: (p, id) => { if (p.m > p.x) { if (id === 'm') p.m = p.x; else p.m = p.x; } },
    ciz: (S, t, p) => {
      const H = baH(p), kas = mix('crit', 50), hat = mix('crit', 74, 'ink'), sol = 0.5 - 0.5 * Math.cos(t * 1.5), dd = p.x - (p.x - p.m) * sol, sc = 25;
      /* A: karaciğer içinde VKİ → sağ atriyum */
      const W = S.dar ? 352 : 300, cy = 126, a = (z) => (z / 2) * sc, rB = a(dd), rH = a(p.x) * 0.5 + rB * 0.5;
      let s = `<defs><clipPath id="kl35a-c-vki"><rect x="4" y="26" width="${W - 8}" height="184" rx="12"/></clipPath></defs><g clip-path="url(#kl35a-c-vki)">` + DK(4, 26, W - 8, 184, 0, mix('basic', 10), null);
      s += P(`M-10 20H${W * 0.72}C${W * 0.76} 60 ${W * 0.7} 90 ${W * 0.64} 100L${W * 0.62} 154C${W * 0.6} 190 ${W * 0.4} 222 -10 220Z`, 'var(--kl35a-karaciger)', hat, 1.6);
      s += P(`M${W * 0.18} 40Q${W * 0.3} 70 ${W * 0.5} ${cy - 12}M${W * 0.4} 34Q${W * 0.46} 66 ${W * 0.54} ${cy - 12}`, 'none', mix('basic', 62), 11) + P(`M${W * 0.18} 40Q${W * 0.3} 70 ${W * 0.5} ${cy - 12}`, 'none', mix('basic', 45), 6);
      const ra = `C${W * 0.7} ${cy - 62} ${W * 0.98} ${cy - 58} ${W * 0.95} ${cy + 8}C${W * 0.94} ${cy + 64} ${W * 0.72} ${cy + 62} ${W * 0.64}`;
      const vk = `M-10 ${f(cy - rH)}C${W * 0.16} ${f(cy - rH)} ${W * 0.2} ${f(cy - rB)} ${W * 0.34} ${f(cy - rB)}S${W * 0.54} ${f(cy - rH)} ${W * 0.62} ${f(cy - rH)}${ra} ${f(cy + rH)}C${W * 0.54} ${f(cy + rH)} ${W * 0.48} ${f(cy + rB)} ${W * 0.34} ${f(cy + rB)}S${W * 0.16} ${f(cy + rH)} -10 ${f(cy + rH)}Z`;
      s += P(vk, mix('basic', 42), mix('basic', 85, 'ink'), 5) + S.akis([[0, cy], [W * 0.34, cy], [W * 0.62, cy], [W * 0.8, cy + 6]], t, { renk: 'basic', n: 6, hiz: 0.25, r: 3 }) + '</g>' + DK(4, 26, W - 8, 184, 12, 'none', 'line', 1.4);
      s += P(`M${W * 0.34 - 16} ${f(cy - a(p.x))}h32M${W * 0.34 - 16} ${f(cy + a(p.x))}h32`, 'none', 'paper', 2, 0.9, 'stroke-dasharray:4 3') + kumpas([W * 0.34, cy - rB], [W * 0.34, cy + rB], 'accent', 3) + T(S, 8, 18, Math.sin(t * 1.5) >= 0 ? 'Inspiración' : 'Espiración', { c: 'b' }) + T(S, W - 8, 18, 'VCI → aurícula derecha', { a: 'end' }) + T(S, W * 0.34 + 10, cy - a(p.x) - 8, `${n(dd, 1)} cm`, { c: 'b' }) + T(S, W * 0.82, cy + 8, 'AD', { a: 'middle', c: 'b' }) + T(S, 16, 200, 'Hígado') ;
      /* B: RA–RV–pulmoner arter + jet */
      const bx = S.dar ? 4 : 316, by = S.dar ? 226 : 10, sis = bump((t / 1.1) % 1, 0.3, 0.2), j = (0.4 + p.v / 7) * sis;
      let h = P('M8 78C2 40 30 18 62 24C82 28 88 50 88 72L84 128C70 150 22 148 12 118Z', mix('basic', 14 + (H.r ? H.r[0] : 0) * 2.4), kas, 9) + P('M100 74C112 60 122 50 124 36V-2H162V40C176 70 190 110 178 158C168 186 116 178 102 152C94 138 96 100 100 74Z', mix('basic', 30), kas, 13)
        + P('M124 34V-2H162V36', 'none', mix('basic', 62), 9) + P('M124 36V-2H162V38Z', mix('basic', 30), null) + P('M88 72L100 76M84 130L100 136', 'none', kas, 10) + P('M86 78H104V130H86Z', mix('basic', 24), null) + kapak([97, 74], [95, 134], -1, (1 - sis) * 0.9, mix('ink', 78), 4) + kapak([126, 34], [160, 36], -1, sis, mix('ink', 78), 3.4);
      if (sis > 0.15) { h += P(`M96 102C${f(80 - 10 * j)} ${f(92 - 16 * j)} ${f(60 - 34 * j)} ${f(84 - 16 * j)} ${f(56 - 40 * j)} 96C${f(54 - 40 * j)} ${f(112 + 8 * j)} ${f(74 - 14 * j)} ${f(114 + 12 * j)} 96 106Z`, mix('warn', 70), 'crit', 1.6, 0.9); for (let i = 0; i < 12; i++) h += D(92 - ((rnd(i) + t) % 1) * 60 * j, 104 + (rnd(i + 20) - 0.5) * 24 * ((rnd(i) + t) % 1), 3, ['basic', 'crit', 'accent'][i % 3]); }
      s += G(bx, by + 14, h, 0, S.dar ? 0.98 : 1.1); const q = S.dar ? 0.98 : 1.1; s += T(S, bx + 32 * q, by + 60 * q + 14, 'AD', { a: 'middle', c: 'b' }) + T(S, bx + 146 * q, by + 124 * q + 14, 'VD', { a: 'middle', c: 'b' }) + T(S, bx + 170 * q, by + 28, 'Arteria', {}) + T(S, bx + 170 * q, by + 44, 'pulmonar', {});
      const [X, Y, w, hh] = S.dar ? [236, 284, 118, 128] : [526, 78, 106, 132], yv = (v) => Y + hh - 12 - (v / 5.4) * (hh - 16), zf = egri(X, X + w, (x) => yv(p.v * Math.max(0, Math.sin((((x - X) / w) * 2 % 1) / 0.62 * 3.1416)) ** 0.75 * ((((x - X) / w) * 2) % 1 < 0.62 ? 1 : 0)), 1.2);
      s += DK(X, Y, w, hh, 6, ESC, 'line', 1) + P(yolD([[X, yv(0)], ...zf, [X + w, yv(0)]], true), mix(EKA, 58, ESC), null) + P(yolD(zf), 'none', PAR('crit'), 2.4) + P(`M${X} ${f(yv(0))}H${X + w}`, 'none', EY, 1.2) + T(S, X, Y + hh + 18, `V = ${n(p.v, 2)} m/s`, { c: 'b' });
      /* C: basınç merdiveni */
      if (H.es) return s + T(S, S.w / 2, S.dar ? 506 : 312, ['El colapso de la VCI es justo del 50%.', 'La tabla no da una PAD para este valor.', 'No se pueden calcular la PSAP ni la PAPm.'], { a: 'middle', c: 'b', lh: 22 });
      const LX = S.dar ? 14 : 30, LW = S.dar ? 332 : 586, Ly = S.dar ? 486 : 286, x = (v) => LX + (v / 120) * LW, pk = 'basic';
      s += DK(x(0), Ly, x(H.r[0]) - x(0), 34, 3, mix('basic', 60), 'basic', 1.4) + DK(x(H.r[0]), Ly, x(H.pasp) - x(H.r[0]), 34, 3, mix('clin', 52), 'clin', 1.4);
      s += T(S, x(0), Ly - 28, `PAD ${H.r[0]}`, { c: 'b', renk: 'basic' }) + T(S, x(0) + 62, Ly - 28, `+ 4V² ${n(H.g, 0)}`, { c: 'b', renk: 'clin' }) + T(S, x(0) + 150, Ly - 28, `= PSAP ${n(H.pasp, 0)} mmHg`, { c: 'b' });
      s += DK(x(0), Ly + 50, x(H.m) - x(0), 20, 3, mix(pk, 52), pk, 1.4) + T(S, Math.min(Math.max(x(H.m), x(25)) + 8, LX + LW - 130), Ly + 65, `PAPm ${n(H.m, 1)} mmHg`, { c: 'b' });
      s += P(`M${f(x(38))} ${Ly - 8}V${Ly + 38}`, 'none', 'crit', 2.4, 1, 'stroke-dasharray:6 4') + P(`M${f(x(25))} ${Ly + 44}V${Ly + 76}`, 'none', 'crit', 2.4, 1, 'stroke-dasharray:6 4') + P(`M${x(0)} ${Ly + 84}H${x(120)}`, 'none', 'ink', 1.5);
      [0, 30, 60, 90, 120].forEach((v) => { s += P(`M${f(x(v))} ${Ly + 84}v6`, 'none', 'ink', 1.4) + T(S, x(v), Ly + 106, v, { a: v === 120 ? 'end' : 'middle', c: 'm' }); });
      return s + (S.dar ? S.rozet(180, 636, 'Solo con respiración espontánea', { dolgu: 'warn-soft', renk: 'warn', w: 210 }) : S.rozet(528, Ly - 32, 'Solo con respiración espontánea', { dolgu: 'warn-soft', renk: 'warn', w: 190 }));
    },
    metin: (p) => { const H = baH(p); if (H.es) return `Cuando el colapso es justo del 50%, la Tabla 37.6 no da un valor de PAD ${K(1254)}. El gradiente del chorro es ${n(H.g, 1)} mmHg ${K(1255)}.`; return `cVCI = (${n(p.x, 1)} − ${n(p.m, 1)}) / ${n(p.x, 1)} × 100 ≈ <b>${n(H.ci, 1)}%</b> → PAD <b>${H.r[0]} (${H.r[1]}) mmHg</b>, ${H.r[2]} ${K(1254)}. PSAP = 4 × ${n(p.v, 2)}² + ${H.r[0]} ≈ <b>${n(H.pasp, 0)} mmHg</b>; es válida si no hay obstrucción del tracto de salida del VD ni estenosis pulmonar ${K('1254–1255')}. PAPm = 0,61 × PSAP + 2 ≈ <b>${n(H.m, 1)} mmHg</b> (estimación) ${K(1254)}.`; },
  }).temizle;
})();
