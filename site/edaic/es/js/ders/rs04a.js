(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K = (s) => ` [[K8 C2 s. ${s}]]`;
  const N = (v) => Math.round(v * 10) / 10;
  const v = (n) => `var(--rs04a-${n})`;
  const kr = (a, n, b) => `color-mix(in srgb, ${a} ${n}%, ${b})`;
  const kis = (x, a, b) => Math.max(a, Math.min(b, x));
  const gec = (a, b, x) => { const u = kis((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const ara = (a, b, u) => a + (b - a) * u;
  /* ham çizim parçaları: renkler rs04a.css değişkenlerinden */
  const yo = (d, f, c, w, ek) => `<path d="${d}" style="fill:${f || 'none'};stroke:${c || 'none'};stroke-width:${w || 1.5};stroke-linejoin:round;stroke-linecap:round;${ek || ''}"/>`;
  const el2 = (x, y, rx, ry, f, c, w, ek) => `<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(Math.max(0, rx))}" ry="${N(Math.max(0, ry))}" style="fill:${f || 'none'};stroke:${c || 'none'};stroke-width:${w || 1.5};${ek || ''}"/>`;
  const dk = (x, y, w, h, r, f, c, k, ek) => `<rect x="${N(x)}" y="${N(y)}" width="${N(Math.max(0, w))}" height="${N(Math.max(0, h))}" rx="${r}" style="fill:${f || 'none'};stroke:${c || 'none'};stroke-width:${k || 1.5};${ek || ''}"/>`;
  const gr = (x, y, ic, s = 1, sy) => `<g transform="translate(${N(x)} ${N(y)}) scale(${s} ${sy == null ? Math.abs(s) : sy})">${ic}</g>`;
  const op = (o, ic) => `<g style="opacity:${N(o * 10) / 10}">${ic}</g>`;
  const dd = (p) => 'M' + p.map((q) => N(q[0]) + ' ' + N(q[1])).join('L');
  /* yumuşak eğri: hem boru çizimi hem akış için aynı noktalar */
  const yol = (p, n = 8) => {
    const o = [];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
      for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t2 + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t3))); }
    }
    o.push(p[p.length - 1]); return o;
  };
  /* boru takımı: dallar birleşim yerinde çizgisiz kaynaşır */
  const boru = (L, kenar, ic) => L.map(([p, w]) => yo(dd(p), '', kenar, w + 3)).join('') + L.map(([p, w]) => yo(dd(p), '', ic, w)).join('') + L.map(([p, w]) => yo(dd(p), '', kr('white', 45, ic), w * 0.22, 'opacity:.55')).join('');
  const arti = (x, y, r, c) => dk(x - r, y - r * 0.34, 2 * r, r * 0.68, 1, c) + dk(x - r * 0.34, y - r, r * 0.68, 2 * r, 1, c);
  const teker = (x, t) => el2(x, -8, 8.5, 8.5, v('lastik'), v('gece'), 1) + el2(x, -8, 4.6, 4.6, v('metal'), v('metal2'), 1) + `<g transform="rotate(${N((t || 0) * 320 % 360)} ${x} -8)">${yo(`M${x - 4} -8h8M${x} -12v8`, '', v('metal2'), 1)}</g>`;
  const ambulans = (t, git) => el2(0, 1, 46, 3.5, v('gece'), '', 0, 'opacity:.18')
    + yo('M-45 -11V-46Q-45 -52 -39 -52H9Q14 -52 14 -46V-11Z', v('beyaz'), v('kenar'), 1.6)
    + yo('M14 -43H25Q30 -43 33 -37L39 -26Q45 -24 45 -18V-11H14Z', v('beyaz'), v('kenar'), 1.6)
    + yo('M18 -39H24.500Q28 -39 30 -35L34.500 -26H18Z', v('cam'), v('kenar'), 1)
    + dk(-45, -24, 59, 6, 0, v('kirmizi')) + yo('M14 -24H40L44 -18H14Z', v('kirmizi'))
    + dk(-38, -47, 16, 11, 2, v('cam'), v('kenar'), 1) + yo('M-18 -50V-12M14 -43V-12M2 -50V-12', '', v('metal2'), 1)
    + arti(-8, -37, 6.5, v('kirmizi')) + dk(40, -20, 4, 4, 1, v('sinir')) + dk(-46, -14, 93, 4, 2, v('metal2'))
    + dk(-2, -57, 13, 5, 2, git && (t * 3) % 1 < 0.5 ? v('mavi') : v('cam'), v('kenar'), 1) + teker(-27, git ? t : 0) + teker(28, git ? t : 0);
  const kazaArac = () => el2(0, 1, 36, 3, v('gece'), '', 0, 'opacity:.18') + dk(37, -74, 6, 74, 1, v('metal2'), v('kenar'), 1.2) + yo('M40 -72Q40 -80 28 -80H20', '', v('kenar'), 3)
    + yo('M-36 -10V-20Q-36 -24 -30 -25L-21 -37H4Q8 -37 11 -33L17 -25L24 -28L29 -22L26 -18L33 -15L30 -10Z', v('mavi'), v('kenar'), 1.6)
    + yo('M-26 -25L-18 -34H-6V-25Z', v('cam'), v('kenar'), 1) + yo('M-2 -34H4L11 -25H-2Z', v('cam'), v('kenar'), 1) + yo('M1 -33L4 -29L2 -27L6 -25M5 -31L9 -28', '', v('beyaz'), 1.2)
    + yo('M16 -25L20 -19L17 -15M-4 -34V-11M30 -30L34 -35M33 -26L39 -28', '', v('kenar'), 1.2) + teker(-22) + gr(20, 1, teker(0), 0.94);
  const hastane = () => {
    let p = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) if (j !== 0 || (i !== 1 && i !== 2)) p += dk(-36 + i * 19.5, -78 + j * 17, 12, 10, 1, v('cam'), v('kenar'), 0.8);
    return dk(-44, -84, 88, 84, 2, v('beyaz'), v('kenar'), 1.8) + dk(-48, -88, 96, 6, 1, v('metal'), v('kenar'), 1.2) + p + dk(-15, -106, 30, 37, 3, v('beyaz'), v('kenar'), 1.4) + arti(0, -88, 10, v('kirmizi'))
      + dk(-20, -25, 40, 25, 1, v('cam'), v('kenar'), 1.2) + yo('M0 -25V0M-10 -25V0M10 -25V0', '', v('kenar'), 1) + yo('M-30 -25H30L25 -32H-25Z', v('kirmizi'), v('kenar'), 1);
  };
  const rot = (x, y, a, ic) => `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(a)})">${ic}</g>`;
  const cz = (p, c, w, ek) => yo(dd(p), '', c, w, ek);
  const PA = 'var(--paper)';
  const rast = (i, k = 1) => { const a = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return a - Math.floor(a); };
  const gok = (w, h, n = 22) => dk(0, 0, w, h, 10, kr(v('mavi'), n, PA));
  const toprak = (d) => yo(d, v('toprak'), v('toprak2'), 1.6);
  const carpi = (x, y, r = 8) => el2(x, y, r + 4, r + 4, PA, 'var(--crit)', 2) + yo(`M${x - r * 0.6} ${y - r * 0.6}L${x + r * 0.6} ${y + r * 0.6}M${x + r * 0.6} ${y - r * 0.6}L${x - r * 0.6} ${y + r * 0.6}`, '', 'var(--crit)', 3);
  /* hekim belirteci: laringoskoplu rozet (insan figürü yerine) */
  const isaret = (x, y, s = 1) => gr(x, y, el2(0, 0, 13, 13, v('hekim'), v('beyaz'), 2) + dk(1, -9, 6, 13, 2, v('beyaz'), v('kenar'), 0.8) + yo('M4 4Q-3 9 -9 2', '', v('beyaz'), 3) + el2(-5, 4.500, 1.4, 1.4, v('sinir')), s);
  const sedye = (renk) => yo('M-17 -14L12 -3M12 -14L-17 -3', '', v('metal2'), 2.4) + el2(-17, -3, 3, 3, v('lastik'), v('metal'), 1) + el2(13, -3, 3, 3, v('lastik'), v('metal'), 1)
    + dk(-25, -19, 46, 5, 2, v('metal'), v('kenar'), 1.2) + yo('M-24 -19L-21 -31Q-20 -34 -16 -32L-8 -19Z', v('beyaz'), v('kenar'), 1.2) + yo('M-13 -20Q-9 -29 3 -28Q15 -28 21 -20Z', renk || v('cam'), v('kenar'), 1.2) + yo('M-2 -28V-20M10 -27.500V-20', '', v('gece'), 2);
  const serum = (h) => yo(`M0 0V${-h}M-8 0H8M0 ${-h}H9`, '', v('metal2'), 2.2) + yo(`M5 ${-h}H13V${-h + 13}L9 ${-h + 17}L5 ${-h + 13}Z`, v('cam'), v('kenar'), 1) + yo(`M9 ${-h + 17}V${-h + 26}Q9 ${-h + 34} 16 ${-h + 38}`, '', v('metal2'), 1);
  const ekran = (x, y, w, h, t, on) => dk(x, y, w, h, 2, v('ekran'), v('kenar'), 1.4) + (on ? cz(Array.from({ length: 25 }, (_, i) => { const u = i / 24, q = (u * 2 + t * 0.7) % 1; return [x + 2 + u * (w - 4), y + h * 0.55 - h * 0.36 * (Math.exp(-(((q - 0.5) / 0.05) ** 2)) - 0.3 * Math.exp(-(((q - 0.62) / 0.05) ** 2)))]; }), v('iz'), 1.3) : '');

  /* ================= 1 · Hastane kesiti ================= */
  const lamba = (x, y, on, h) => (on ? yo(`M${x - 13} ${y + 14}L${x - 40} ${y + h}H${x + 40}L${x + 13} ${y + 14}Z`, kr(v('sinir'), 38, 'transparent')) : '') + yo(`M${x} ${y}V${y + 5}`, '', v('metal2'), 3) + yo(`M${x - 17} ${y + 14}Q${x - 14} ${y + 3} ${x} ${y + 3}Q${x + 14} ${y + 3} ${x + 17} ${y + 14}Z`, v('metal'), v('kenar'), 1.2) + el2(x, y + 14, 13, 2.4, on ? v('sinir') : v('metal2'), v('kenar'), 0.8);
  const masa = () => dk(-4, -18, 8, 14, 1, v('metal2'), v('kenar'), 1) + dk(-16, -5, 32, 5, 2, v('metal2'), v('kenar'), 1) + dk(-40, -23, 80, 6, 2, v('metal'), v('kenar'), 1.2) + dk(-39, -29, 12, 6, 3, v('beyaz'), v('kenar'), 1)
    + yo('M-28 -22Q-26 -35 -12 -34Q2 -38 16 -32Q30 -30 38 -21L36 -10Q20 -15 2 -11Q-14 -15 -27 -11Z', v('ortu'), kr(v('ortu'), 65, 'black'), 1.2) + yo('M-14 -33Q-16 -22 -13 -13M8 -34Q11 -22 8 -12M25 -29Q28 -22 25 -13', '', kr(v('ortu'), 72, 'black'), 1);
  const makine = (t, on) => dk(-14, -40, 28, 36, 2, v('beyaz'), v('kenar'), 1.4) + yo('M-14 -16H14M-14 -10H14M-3 -19H3M-3 -13H3', '', v('kenar'), 1) + el2(-9, -2, 3, 3, v('lastik')) + el2(9, -2, 3, 3, v('lastik'))
    + dk(-12, -36, 7, 11, 1.500, v('mavi'), v('kenar'), 1) + dk(-4, -36, 7, 11, 1.500, v('sinir'), v('kenar'), 1) + dk(5, -37, 7, 16, 2, v('cam'), v('kenar'), 1) + dk(5.500, -30 + (on ? 3 * Math.sin(t * 2.4) : 4), 6, 6, 1, v('lastik')) + dk(-2, -46, 4, 6, 0, v('metal2')) + ekran(-12, -62, 25, 17, t, on)
    + yo('M-14 -26Q-28 -34 -34 -28M-14 -22Q-28 -28 -36 -25', '', v('metal2'), 2.2);
  const ventilator = (t, on) => yo('M0 -2V-22M-10 -2H10', '', v('metal2'), 3) + el2(-9, -1.500, 2.500, 2.500, v('lastik')) + el2(9, -1.500, 2.500, 2.500, v('lastik')) + dk(-13, -44, 26, 23, 3, v('beyaz'), v('kenar'), 1.4) + ekran(-10, -41, 20, 12, t, on) + el2(-6, -25, 2, 2, v('mavi')) + el2(2, -25, 2, 2, v('metal2')) + yo('M-13 -28Q-24 -34 -32 -24', '', v('cam'), 3);
  const lavabo = (x, y, su, t) => yo(`M${x - 6} ${y - 34}H${x + 4}V${y - 30}`, '', v('metal2'), 3) + (su ? yo(`M${x + 4} ${y - 29}V${y - 20}`, '', v('mavi'), 2.4) : '') + yo(`M${x - 8} ${y - 21}H${x + 14}Q${x + 13} ${y - 12} ${x + 3} ${y - 11}Q${x - 7} ${y - 12} ${x - 8} ${y - 21}Z`, v('beyaz'), v('kenar'), 1.2);
  const direk = (on) => dk(-3, -118, 6, 118, 1, v('ahsap'), v('kenar'), 1.2) + dk(-20, -110, 40, 5, 1, v('ahsap'), v('kenar'), 1.2) + [-17, 0, 17].map((x) => dk(x - 2, -117, 4, 7, 1.500, v('cam'), v('kenar'), 0.8)).join('') + dk(4, -98, 11, 19, 3, v('metal'), v('kenar'), 1.2) + (on ? el2(9.500, -88, 2.600, 2.600, v('iz')) : el2(9.500, -88, 2.600, 2.600, v('lastik')));
  const jenerator = (t, on) => gr(on ? Math.sin(t * 60) * 0.7 : 0, 0, dk(-21, -27, 42, 23, 3, v('sinir'), v('kenar'), 1.4) + yo('M-15 -22V-10M-11 -22V-10M-7 -22V-10M-3 -22V-10', '', v('kenar'), 1.6) + dk(3, -22, 14, 10, 1, v('ekran'), v('kenar'), 1) + el2(7, -17, 1.800, 1.800, on ? v('iz') : v('kirmizi')) + dk(-17, -4, 34, 4, 1, v('lastik')) + yo('M-14 -27V-34H-9', '', v('metal2'), 3.4)
    + (on ? [0, 1, 2].map((i) => { const u = (t * 0.7 + i / 3) % 1; return el2(-6 + u * 14, -35 - u * 17, 2 + u * 4, 2 + u * 3.500, kr(v('metal2'), N(60 - u * 50), 'transparent')); }).join('') : ''));
  const o2tank = () => dk(-13, -8, 5, 8, 1, v('metal2')) + dk(8, -8, 5, 8, 1, v('metal2')) + yo('M-15 -12V-72Q-15 -84 0 -84Q15 -84 15 -72V-12Q15 -4 0 -4Q-15 -4 -15 -12Z', v('beyaz'), v('kenar'), 1.6) + yo('M-9 -70V-14', '', v('cam'), 4, 'opacity:.7') + dk(-15, -50, 30, 12, 0, v('mavi'), v('kenar'), 0.8) + yo('M0 -84V-91M-5 -91H5', '', v('metal2'), 3);
  const anten = (t, on) => yo('M-9 0L0 -34L9 0M-6 -10H6M-3.500 -20H3.500M-6 -10L3.500 -20M6 -10L-3.500 -20', '', v('metal2'), 1.8) + el2(0, -35, 3, 3, on ? v('kirmizi') : v('lastik'), v('kenar'), 1) + (on ? [0, 1, 2].map((i) => { const u = (t * 0.6 + i / 3) % 1, r = 5 + u * 15; return op(1 - u, yo(`M${N(-r * 0.7)} ${N(-35 - r * 0.7)}A${N(r)} ${N(r)} 0 0 0 ${N(-r * 0.7)} ${N(-35 + r * 0.7)}M${N(r * 0.7)} ${N(-35 - r * 0.7)}A${N(r)} ${N(r)} 0 0 1 ${N(r * 0.7)} ${N(-35 + r * 0.7)}`, '', 'var(--accent)', 2)); }).join('') : '');
  const kagit = (x, y) => rot(x, y, -8, dk(-9, -12, 18, 24, 2, v('ahsap'), v('kenar'), 1.2) + dk(-7, -8, 14, 18, 1, v('beyaz'), v('kenar'), 0.6) + dk(-4, -14, 8, 5, 1, v('metal'), v('kenar'), 0.8) + yo('M-4 -3H4M-4 1H4M-4 5H1', '', v('kenar'), 1.2));

  VIZ.rs04a_hastane = (el) => SEKIL.sahne(el, {
    baslik: 'Corte del hospital y conexiones externas', vb: [640, 322], vbDar: [380, 424], hareket: true, sure: 8,
    secenek: { id: 'k', ad: '¿Qué se cortó?', liste: [['hic', 'Ninguno'], ['yol', 'Carretera'], ['elk', 'Electricidad'], ['oks', 'Oxígeno'], ['su', 'Agua'], ['ile', 'Comunicación'], ['hek', 'Faltan médicos']].map(([d, ad]) => ({ d, ad })) },
    ciz: (S, t, p) => {
      const D = S.dar, k = p.k, B = D ? { x: 8, w: 364, y: 46 } : { x: 180, w: 312, y: 50 };
      const kat = B.y + 106, zem = kat + 104, by = D ? zem + 116 : zem, X = (u) => B.x + B.w * u, sag = B.x + B.w;
      const tx = D ? 212 : 574, gx = D ? 274 : 524, px = D ? 344 : 616;
      const e = k !== 'elk' ? 'hat' : t < 4.5 ? 'jen' : 'yok', isik = e !== 'yok', O = k !== 'oks', su = k !== 'su', ile = k !== 'ile';
      let s = gok(S.w, S.h, 14) + toprak(D ? `M0 ${zem}H380V${S.h}H0Z` : `M0 ${zem}H640V${S.h}H0Z`);
      if (D) s += dk(0, zem, 380, by - zem, 0, kr(v('yaprak'), 34, PA));
      /* yol */
      const yx = D ? 150 : B.x;
      s += dk(0, by - 2, yx, 20, 0, v('asfalt')) + yo(`M6 ${by + 9}H${yx - 4}`, '', v('beyaz'), 2, 'stroke-dasharray:12 10');
      if (k === 'yol') s += yo(`M${yx - 44} ${by - 3}L${yx - 38} ${by + 8}L${yx - 42} ${by + 22}L${yx - 28} ${by + 44}L${yx - 17} ${by + 24}L${yx - 12} ${by + 10}L${yx - 8} ${by - 3}Z`, v('gece'), v('kenar'), 1.4) + yo(`M${yx - 46} ${by}L${yx - 56} ${by + 7}L${yx - 62} ${by + 4}M${yx - 8} ${by + 2}L${yx - 1} ${by + 9}`, '', v('gece'), 1.6);
      /* bina */
      s += dk(B.x, B.y, B.w, zem - B.y, 2, v('duvar'), v('kenar'), 3) + dk(B.x - 5, B.y - 6, B.w + 10, 8, 1, v('metal'), v('kenar'), 1.4) + dk(B.x, kat - 3, B.w, 6, 0, v('metal2'), v('kenar'), 1) + dk(X(0.41), kat + 3, 4, zem - kat - 3, 0, v('metal2')) + dk(X(0.58), kat + 3, 4, zem - kat - 3, 0, v('metal2'));
      s += gr(X(0.5), B.y - 18, dk(-13, -13, 26, 26, 3, v('beyaz'), v('kenar'), 1.4) + arti(0, 0, 9, v('kirmizi')));
      /* merdiven */
      const m1 = [X(0.565), kat - 2], m0 = [X(0.44), zem]; let md = `M${N(m0[0])} ${zem}`; for (let i = 0; i < 9; i++) md += `V${N(zem - (i + 1) * (zem - kat - 2) / 9)}H${N(ara(m0[0], m1[0], (i + 1) / 9))}`;
      s += dk(X(0.45), kat - 3, B.w * 0.12, 6, 0, v('duvar')) + yo(md + `V${zem}Z`, v('metal'), v('kenar'), 1.2);
      /* hatlar */
      const elk = D ? [[px, by - 112], [sag - 6, zem - 2], [sag - 6, B.y + 8], [X(0.46), B.y + 8]] : [[px, by - 112], [sag - 6, B.y + 22], [sag - 6, B.y + 8], [X(0.46), B.y + 8]];
      const jen = D ? [[gx, by - 27], [gx, zem + 22], [sag - 6, zem + 22], [sag - 6, B.y + 8], [X(0.46), B.y + 8]] : [[gx, by - 27], [gx, by - 42], [sag - 6, by - 42], [sag - 6, B.y + 8], [X(0.46), B.y + 8]];
      const elk2 = [[sag - 6, kat + 9], [X(0.24), kat + 9]];
      const o2 = D ? [[tx, by - 90], [tx, zem + 10], [sag - 16, zem + 10], [sag - 16, B.y + 22], [X(0.66), B.y + 22], [X(0.66), kat - 64]] : [[tx, by - 90], [tx, by - 98], [sag - 16, by - 98], [sag - 16, B.y + 22], [X(0.66), B.y + 22], [X(0.66), kat - 64]];
      const o2b = [[sag - 16, zem - 62], [X(0.9), zem - 62], [X(0.9), zem - 44]];
      const suy = D ? [[0, by + 34], [160, by + 34], [160, zem + 12], [B.x + 10, zem + 12], [B.x + 10, kat - 34]] : [[0, by + 42], [B.x + 10, by + 42], [B.x + 10, kat - 34]];
      const hat = (P, c, w, on) => cz(P, v('kenar'), w + 2) + cz(P, on ? c : v('metal2'), w);
      s += hat(suy, v('mavi'), 6, su) + hat(o2, v('beyaz'), 4, O) + hat(o2b, v('beyaz'), 4, O) + hat(elk, v('sinir'), 2, e === 'hat') + hat(jen, v('sinir'), 2, e === 'jen') + (e !== 'yok' ? hat(elk2, v('sinir'), 2, true) : hat(elk2, '', 2, false));
      if (e === 'hat') s += S.akis(elk, t, { renk: v('sinir'), n: 6, hiz: 0.4, r: 3 }); if (e === 'jen') s += S.akis(jen, t, { renk: v('sinir'), n: 6, hiz: 0.4, r: 3 });
      if (O) s += S.akis(o2, t, { renk: v('yaprak'), n: 7, hiz: 0.22, r: 3.2 }) + S.akis(o2b, t, { renk: v('yaprak'), n: 2, hiz: 0.6, r: 3.2 });
      if (su) s += S.akis(suy, t, { renk: v('cam'), n: 7, hiz: 0.22, r: 3 });
      /* odalar */
      s += lamba(X(0.46), B.y + 8, isik, 76) + gr(X(0.46), kat - 3, masa()) + gr(X(0.66), kat - 3, makine(t, isik)) + lavabo(B.x + 16, kat, su);
      s += lavabo(B.x + 16, zem, su) + gr(X(0.25), zem - 1, sedye(), 1.15) + gr(X(0.355), zem - 1, serum(54)) + dk(X(0.2), kat + 7, 24, 4, 2, isik ? v('sinir') : v('metal2'), v('kenar'), 0.8) + dk(X(0.7), kat + 7, 24, 4, 2, isik ? v('sinir') : v('metal2'), v('kenar'), 0.8);
      s += gr(X(0.73), zem - 1, sedye(v('ortu')), 1.25) + gr(X(0.9), zem - 1, ventilator(t, isik));
      s += gr(px, by, direk(e === 'hat')) + gr(gx, by, jenerator(t, e === 'jen')) + gr(tx, by, o2tank()) + gr(B.x + 44, B.y - 6, anten(t, ile), D ? 0.9 : 1);
      const solma = (u) => (!O || !su ? dk(X(u[0]), u[1], B.w * u[2], 98, 0, kr(PA, 58, 'transparent')) : '');
      s += solma([0.01, B.y + 4, 0.93]) + solma([0.6, kat + 5, 0.34]);
      if (e === 'yok') {
        s += dk(B.x, B.y, B.w, zem - B.y, 0, kr(v('gece'), 78, 'transparent'));
        const fx = X(0.29), fy = B.y + 60;
        s += yo(`M${N(fx + 8)} ${fy + 2}L${N(X(0.58))} ${kat - 42}L${N(X(0.42))} ${kat - 6}Z`, kr(v('sinir'), 55, 'transparent')) + `<g style="clip-path:polygon(0 0,100% 0,100% 100%,0 100%)">${gr(X(0.46), kat - 3, masa())}</g>` + yo(`M${N(fx + 8)} ${fy + 2}L${N(X(0.58))} ${kat - 42}L${N(X(0.42))} ${kat - 6}Z`, kr(v('sinir'), 22, 'transparent'))
          + rot(fx, fy, 24, dk(-22, -4, 22, 8, 2, v('metal2'), v('beyaz'), 1) + yo('M0 -4L9 -7V7L0 4Z', v('metal'), v('beyaz'), 1) + dk(-14, -6, 5, 3, 1, v('kirmizi')));
      }
      /* ambulans */
      const dur = k === 'yol' ? 54 : (D ? 96 : 122), ag = gec(0, 2.5, t);
      s += gr(ara(-50, dur, ag), by + 2, ambulans(t, true));
      /* hekimler */
      const bas = [0.76, 0.845, 0.93].map((u) => [X(u) - 4, kat - 20]);
      const indir = (a, son, b0) => S.boyunca([bas[a], [m1[0] + 6, kat - 18], [m0[0] + 10, zem - 18], son], gec(b0, b0 + 3, t));
      const g = [bas[0], bas[1], bas[2]];
      if (k === 'hek') { g[0] = indir(0, [X(0.15), zem - 44], 0.6); g[1] = S.boyunca([bas[1], [m1[0] + 6, kat - 18], [m0[0] + 16, zem - 26], [X(0.63), zem - 52]], gec(2.4, 5.4, t)); }
      s += g.map(([x, y]) => isaret(x, y)).join('');
      if (!ile) { const u = (t % 4) / 4, w = u < 0.5 ? u * 2 : 2 - u * 2, q = S.boyunca([ [X(0.3), zem - 46], [m0[0], zem - 22], [m1[0], kat - 22], [X(0.56), kat - 44]], w); s += kagit(q[0], q[1]); }
      /* kesinti işaretleri */
      if (k === 'yol') s += carpi(yx - 26, by - 18); if (k === 'elk') s += carpi(px, by - 60) + (e === 'yok' ? carpi(gx, by - 15) : '');
      if (!O) s += carpi(tx, by - 44); if (!su) s += D ? carpi(160, by + 34) : carpi(90, by + 42); if (!ile) s += carpi(B.x + 44, B.y - 30, 7);
      /* yazılar */
      s += S.t(B.x + 26, B.y + 40, 'Quirófano', { c: 'b k' }) + S.t(B.x + 28, kat + 32, 'Urgencias', { c: 'b k' }) + S.t(X(0.6), kat + 32, 'Cuidados intensivos', { c: 'b k' });
      s += D ? S.t(tx, by + 16, 'O₂', { a: 'middle', c: 'k' }) + S.t(gx, by + 16, 'Generador', { a: 'middle', c: 'k' }) + S.t(px, by + 16, 'Red', { a: 'middle', c: 'k' }) + S.t(40, by + 50, 'Agua', { c: 'k', a: 'middle' })
        : S.t(tx, by + 17, 'O₂', { a: 'middle', c: 'k' }) + S.t(gx, by + 17, 'Generador', { a: 'middle', c: 'k' }) + S.t(px, by + 17, 'Red', { a: 'middle', c: 'k' }) + S.t(30, by + 36, 'Agua', { c: 'k', a: 'middle' });
      return s + isaret(D ? 236 : 14, 16, 0.7) + S.t(D ? 250 : 28, 21, 'anestesiólogo', { c: 'k' });
    },
    metin: (p) => ({
      hic: '<b>Todas las líneas abiertas.</b> Corte una línea y observe qué se detiene en el edificio.',
      yol: '<b>Carretera cortada.</b> La ambulancia no puede acercarse; la atención prehospitalaria puede interrumpirse por completo.' + K(609),
      elk: '<b>Electricidad cortada.</b> Ni siquiera el generador de reserva es una garantía: en Joplin algunos fallaron y la cirugía y la anestesia continuaron con linternas.' + K(611),
      oks: '<b>Oxígeno cortado.</b> Si faltan agua, oxígeno, combustible o electricidad, el servicio puede detenerse aunque el edificio siga en pie.' + K(609),
      su: '<b>Agua cortada.</b> Si faltan agua, oxígeno, combustible o electricidad, el servicio puede detenerse aunque el edificio siga en pie.' + K(609),
      ile: '<b>Sin comunicación.</b> Las líneas colapsan por los daños y la sobrecarga.' + K(609) + ' En Bellevue, los estudiantes de medicina trabajaron como mensajeros.' + K(616),
      hek: '<b>Faltan médicos.</b> Si hay suficientes anestesiólogos en quirófano, los demás pueden asumir el triaje, la reanimación y los cuidados intensivos.' + K(609)
    })[p.k]
  });

  /* ================= Resimler ================= */
  const resim = (ad, baslik, giris, noktalar) => (el) => SEKIL.cizim(el, { baslik, giris, gorunumler: [{ ad: baslik, resim: `../img/resus/04a-${ad}.webp`, en: 1024, boy: 683, noktalar: noktalar.map(([x, y, a, m]) => ({ x, y, ad: a, metin: m })) }] });
  VIZ.rs04a_cadir = resim('cadir', 'Bloqueo de inyección única en un quirófano de campaña', 'Toque un número: ¿qué hizo posible operar en una tienda sin oxígeno adicional?' + K(610), [
    [460, 410, 'Bloqueo de inyección única', 'Cuando llegó el equipo con experiencia en bloqueos, se pudieron realizar unas 1000 intervenciones, incluidas grandes cirugías ortopédicas.' + K(610)],
    [812, 448, 'Pierna herida', 'Hasta la llegada del equipo, las amputaciones se hicieron con anestesia local.' + K(610)],
    [95, 366, 'Paciente despierto', 'En los primeros días no había oxígeno adicional; el equipo contribuyó también a la analgesia postoperatoria.' + K(610)],
    [518, 86, 'Quirófano improvisado', 'Las condiciones no eran estériles y los recursos anestésicos eran limitados.' + K(610)]]);
  VIZ.rs04a_tetanoz = resim('tetanoz', 'Vía aérea en el trismo', 'Mandíbulas bloqueadas. Encuentre la vía por donde pasa el aire.' + K(610), [
    [263, 367, 'Trismo', 'La apertura bucal está muy restringida; dificulta el manejo de la vía aérea.' + K(610)],
    [347, 258, 'Vía aérea nasal', 'Como la vía nasal permaneció abierta, el equipo pudo ventilar con mascarilla a pesar del trismo.' + K(610)],
    [726, 426, 'Músculos del cuello', 'Hay una rigidez cervical intensa.' + K(610) + ' La restricción de la pared torácica también dificulta la ventilación.' + K(610)],
    [191, 352, 'Mascarilla facial', 'En el primer caso, tras la inducción con sevoflurano inhalado, la rigidez muscular generalizada mejoró de forma notable.' + K(610)]]);
  VIZ.rs04a_dogaclama = resim('dogaclama', 'Torniquete improvisado y comercial', 'Compare los dos torniquetes. ¿Qué hay que comprobar en el hospital?' + K(618), [
    [210, 222, 'Tubo de goma', 'En Boston, el torniquete improvisado más frecuente fue un tubo de goma enrollado en la extremidad.' + K(618)],
    [282, 277, 'Pinza de Kelly', 'Pinza quirúrgica que sujeta el tubo. Los 27 torniquetes fueron improvisados; muchos no estaban lo bastante apretados como para detener el flujo arterial.' + K(618)],
    [728, 255, 'Torniquete comercial', 'Está diseñado para ocluir la arteria.' + K(618) + ' Los expertos han recomendado dotar de él a todo el personal de emergencias sanitarias.' + K(618) + ' Con cualquiera de los dos tipos, vuelva a comprobar que el flujo arterial se ha detenido.' + K(618)]]);

  /* ================= 3 · Ezilme ================= */
  const kaydir = (P, d) => P.map((q, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [q[0] - (b[1] - a[1]) / L * d, q[1] + (b[0] - a[0]) / L * d]; });
  const kalp = () => yo('M-6 -30Q-4 -44 -12 -50M6 -30Q8 -48 22 -44', '', v('arter2'), 10) + yo('M-6 -30Q-4 -44 -12 -50', '', v('ven'), 7) + yo('M6 -30Q8 -48 22 -44', '', v('arter'), 7)
    + yo('M-3 -30Q-28 -36 -32 -12Q-32 12 8 36Q32 16 31 -10Q28 -34 8 -32Q2 -32 -3 -30Z', v('kas'), v('kas2'), 2) + yo('M-2 -28Q-6 -2 8 35', '', v('kas2'), 2) + yo('M-2 -10Q-16 -8 -25 2M0 4Q12 2 24 -6', '', v('yag'), 2);
  const bobrek = () => yo('M10 -62Q48 -60 50 -2Q50 58 12 62Q-16 62 -18 36Q-18 22 -6 12Q0 4 -6 -8Q-20 -18 -18 -38Q-14 -62 10 -62Z', v('bob'), v('bob2'), 2.4)
    + [[-40, 14], [-20, 30], [4, 36], [26, 28], [42, 12]].map(([y, x], i) => rot(x, y, [-55, -28, 4, 32, 58][i], yo('M-13 0L8 -9Q12 0 8 9Z', v('bob2'), kr(v('bob2'), 70, 'black'), 1) + yo('M-8 0L7 -4M-8 0L8 0M-8 0L7 4', '', v('bob'), 0.8))).join('')
    + yo('M-30 12Q-8 12 -2 2Q4 -24 10 -34M-4 2Q10 2 18 0M-4 4Q2 22 10 32', '', v('yag2'), 8) + yo('M-30 12Q-8 12 -2 2Q4 -24 10 -34M-4 2Q10 2 18 0M-4 4Q2 22 10 32', '', v('yag'), 5);
  const MB = v('mb');
  VIZ.rs04a_ezilme = (el) => SEKIL.sahne(el, {
    baslik: 'Mioglobina del músculo aplastado al túbulo renal', vb: [640, 360], vbDar: [380, 574], hareket: true, sure: 10,
    secenek: { id: 'b', ad: 'Compresión', liste: [{ d: 'alt', ad: 'Bajo compresión' }, { d: 'kalk', ad: 'Compresión liberada' }] },
    ciz: (S, t, p) => {
      const D = S.dar, K1 = p.b === 'kalk', kal = K1 ? gec(0.2, 1.8, t) : 0;
      const x0 = 14, x1 = D ? 352 : 270, yT = D ? 96 : 176, yB = yT + 124, mx = (x0 + x1) / 2, gen = D ? 74 : 62;
      const cok = (x) => Math.exp(-(((x - mx) / gen) ** 4)) * ara(40, 12, kal);
      const L = []; for (let x = x0; x <= x1; x += 6) L.push(x);
      const ust = (d) => L.map((x) => [x, yT + d + cok(x) * (1 - d / 110)]), alan = (a, b) => dd(a) + 'L' + b.slice().reverse().map((q) => N(q[0]) + ' ' + N(q[1])).join('L') + 'Z';
      const alt = L.map((x) => [x, yB - 6 * Math.cos((x - mx) / 90)]);
      let s = yo(alan(ust(0), alt), v('deri'), v('deri2'), 2) + yo(alan(ust(6), alt.map((q) => [q[0], q[1] - 6])), v('yag'), v('yag2'), 1);
      /* kas demetleri: uzunlamasına lifler, enine çizgiler */
      for (let i = 0; i < 5; i++) {
        const a = ust(15 + i * 14), b = ust(27 + i * 14);
        const yir = (x) => Math.abs(x - mx - (i % 2 ? 16 : -14)) < 10 + (i * 7) % 9;
        [a.filter((q) => q[0] < mx + 60 && !yir(q[0]) && q[0] < mx + (i % 2 ? 16 : -14)), a.filter((q) => !yir(q[0]) && q[0] > mx + (i % 2 ? 16 : -14))].forEach((par, z) => {
          if (par.length < 2) return; const bb = b.filter((q) => par.some((w) => w[0] === q[0])); const son = z ? 0 : par.length - 1, yn = z ? -1 : 1;
          const uc = [0, 1, 2, 3].map((j) => [par[son][0] + yn * (j % 2 ? 2 : 9), ara(par[son][1], bb[son][1], (j + 0.5) / 4)]);
          const P = z ? [...par, ...bb.slice().reverse(), ...uc.slice().reverse()] : [...par, ...uc, ...bb.slice().reverse()];
          s += yo(dd(P) + 'Z', v('kas'), v('kas2'), 1.2) + yo(par.filter((_, j) => j % 1 === 0 && j !== son).map((q, j) => `M${N(q[0])} ${N(q[1] + 2)}V${N(q[1] + 10)}`).join(''), '', kr(v('kas2'), 55, v('kas')), 0.8);
        });
      }
      /* liften sızan miyoglobin */
      for (let i = 0; i < 22; i++) { const u = K1 ? 1 - 0.55 * gec(3, 9, t) * (i % 2) : 1; const x = mx + (rast(i) - 0.5) * 62, y = yT + 26 + cok(x) * 0.7 + rast(i, 2) * 52; if (u > 0.5) s += el2(x + Math.sin(t * 1.3 + i) * 1.5, y, 2.6, 2.6, MB, v('beyaz'), 0.6); }
      /* ven */
      const vy = yB - 20, kb = D ? [78, 300] : [338, 120], bb = D ? [216, 296] : [430, 106], nf = D ? [262, 458, 88] : [548, 244, 88];
      const ven = D ? yol([ [x0, vy], [mx, vy], [x1 - 14, vy], [366, vy + 22], [330, vy + 40], [120, vy + 34], [40, vy + 46], [kb[0] - 12, kb[1] - 46]]) : yol([ [x0, vy], [mx, vy], [x1, vy], [306, vy - 20], [304, 110], [kb[0] - 12, kb[1] - 50]]);
      const art = D ? yol([[kb[0] + 22, kb[1] - 44], [140, 256], [160, 290], [bb[0] - 22, bb[1] + 2]]) : yol([[kb[0] + 22, kb[1] - 44], [384, 72], [392, 100], [bb[0] - 22, bb[1] + 2]]);
      s += boru([[ven, 15]], kr(v('ven'), 60, 'black'), v('ven')) + boru([[art, 11]], v('arter2'), v('arter'));
      if (!K1) s += cz(ven.filter((q) => q[1] > vy - 2 && Math.abs(q[0] - mx) < gen && q[1] < vy + 2), kr(v('ven'), 45, 'black'), 8);
      s += gr(kb[0], kb[1], kalp()) + gr(bb[0], bb[1], bobrek());
      if (K1 && t > 1.8) s += S.akis(ven.slice(ven.findIndex(([x]) => x >= mx)), t, { renk: MB, n: 9, hiz: 0.16, r: 3.4 });
      if (K1 && t > 3) s += S.akis(art, t, { renk: MB, n: 4, hiz: 0.45, r: 3.2 });
      /* nefron büyüteci */
      const [nx, ny, nr] = nf, sol = K1 ? gec(5, 9, t) : 0;
      s += yo(`M${bb[0] + 34} ${bb[1] + 26}L${nx - nr * 0.62} ${ny - nr * 0.78}M${bb[0] + 42} ${bb[1] - 2}L${nx + nr * 0.3} ${ny - nr * 0.95}`, '', 'var(--muted)', 1.4, 'stroke-dasharray:4 4') + el2(nx, ny, nr, nr, kr(v('bob'), 22, PA), v('kenar'), 3);
      const tub = yol([[-30, -22], [-8, -30], [18, -42], [44, -26], [34, 0], [2, 2], [-20, 18], [-6, 42], [26, 40], [46, 62]].map(([a, b]) => [nx + a, ny + b]), 10);
      const hc = kr(v('hucre'), N(100 - 62 * sol), v('metal')), hk = kr(v('bob2'), 70, v('metal2'));
      let n = cz(tub, hk, 30) + cz(tub, hc, 27) + cz(tub, hk, 12.5) + cz(tub, sol > 0 ? kr(MB, N(45 * sol), v('idrar')) : v('idrar'), 10);
      [9.6, -9.6].forEach((d) => { const q = kaydir(tub, d); n += q.filter((_, i) => i % 4 === 2).map((z) => el2(z[0], z[1], 2.1, 2.1, kr(v('bob2'), N(90 - 60 * sol), v('metal2')))).join(''); const a = kaydir(tub, d > 0 ? 6 : -6), b = kaydir(tub, d > 0 ? 13.5 : -13.5); n += yo(a.map((z, i) => (i % 4 ? '' : `M${N(z[0])} ${N(z[1])}L${N(b[i][0])} ${N(b[i][1])}`)).join(''), '', hk, 0.8); });
      const gx = nx - 48, gy = ny - 22;
      n += yo(`M${gx - 34} ${gy + 10}Q${gx - 22} ${gy + 8} ${gx - 14} ${gy + 3}`, '', v('arter2'), 9) + yo(`M${gx - 36} ${gy - 12}Q${gx - 22} ${gy - 10} ${gx - 14} ${gy - 3}`, '', v('arter2'), 7) + yo(`M${gx - 34} ${gy + 10}Q${gx - 22} ${gy + 8} ${gx - 14} ${gy + 3}`, '', v('arter'), 6) + yo(`M${gx - 36} ${gy - 12}Q${gx - 22} ${gy - 10} ${gx - 14} ${gy - 3}`, '', v('arter'), 4)
        + el2(gx, gy, 22, 22, v('idrar'), hk, 3) + yo(`M${gx - 14} ${gy + 3}Q${gx - 8} ${gy + 18} ${gx - 2} ${gy + 8}Q${gx + 2} ${gy - 2} ${gx + 8} ${gy + 8}Q${gx + 17} ${gy + 10} ${gx + 12} ${gy - 1}Q${gx + 4} ${gy - 6} ${gx + 10} ${gy - 12}Q${gx + 2} ${gy - 20} ${gx - 2} ${gy - 8}Q${gx - 6} ${gy + 2} ${gx - 8} ${gy - 10}Q${gx - 12} ${gy - 14} ${gx - 14} ${gy - 3}`, '', v('arter2'), 6.4) + yo(`M${gx - 14} ${gy + 3}Q${gx - 8} ${gy + 18} ${gx - 2} ${gy + 8}Q${gx + 2} ${gy - 2} ${gx + 8} ${gy + 8}Q${gx + 17} ${gy + 10} ${gx + 12} ${gy - 1}Q${gx + 4} ${gy - 6} ${gx + 10} ${gy - 12}Q${gx + 2} ${gy - 20} ${gx - 2} ${gy - 8}Q${gx - 6} ${gy + 2} ${gx - 8} ${gy - 10}Q${gx - 12} ${gy - 14} ${gx - 14} ${gy - 3}`, '', v('arter'), 4);
      if (K1 && t > 4.4) n += S.akis([[gx - 34, gy + 10], [gx - 10, gy + 8], [gx + 8, gy], ...tub], t, { renk: MB, n: 12, hiz: 0.1, r: 3 });
      s += `<clipPath id="rs04a-nef"><circle cx="${nx}" cy="${ny}" r="${nr - 2}"/></clipPath><g clip-path="url(#rs04a-nef)">${n}</g>`;
      /* beton blok */
      const by = yT + ara(40, -30, kal), bw = gen + 4;
      s += yo(`M${mx - bw} ${N(by)}L${mx - bw + 5} ${N(by - 54)}L${mx - 20} ${N(by - 60)}L${mx + 12} ${N(by - 54)}L${mx + bw - 8} ${N(by - 58)}L${mx + bw} ${N(by - 4)}L${mx + 30} ${N(by + 2)}L${mx - 24} ${N(by - 1)}Z`, v('beton'), v('kenar'), 2) + yo(`M${mx - 30} ${N(by - 58)}L${mx - 22} ${N(by - 36)}L${mx - 34} ${N(by - 20)}M${mx + 24} ${N(by - 2)}L${mx + 30} ${N(by - 18)}`, '', v('kenar'), 1.4)
        + yo(`M${mx + bw - 6} ${N(by - 42)}h16M${mx + bw - 3} ${N(by - 22)}h20`, '', v('pas'), 3.4) + Array.from({ length: 16 }, (_, i) => el2(mx - bw + 14 + rast(i) * (2 * bw - 28), by - 8 - rast(i, 3) * 42, 1.4 + rast(i, 5) * 2, 1.2 + rast(i, 5) * 1.4, kr(v('beton'), 72, 'black'))).join('');
      if (!K1) s += S.ok([[mx - bw - 14, by - 50], [mx - bw - 14, by - 14]], { renk: 'crit', w: 3 }) + S.ok([[mx + bw + 24, by - 50], [mx + bw + 24, by - 14]], { renk: 'crit', w: 3 });
      /* etiketler */
      s += S.cizgi([ [x1 - 34, yT + 46], [x1 - 20, D ? yT - 10 : yT - 14]], { w: 1.4 }) + S.t(x1 + (D ? 10 : 4), D ? yT - 16 : yT - 20, 'Fibra muscular', { a: 'end', c: 'b k' }) + S.t(x0 + 8, yB + (D ? 12 : 18), 'Vena', { c: 'b k', renk: 'basic' });
      s += S.t(nx, ny + nr + 18, 'Túbulo renal', { a: 'middle', c: 'b k' }) + el2(D ? 24 : 20, D ? 440 : 24, 5, 5, MB, v('beyaz'), 1) + S.t(D ? 34 : 30, D ? 445 : 29, 'Mioglobina', { c: 'b k' });
      return s + S.t(kb[0], kb[1] + 54, 'Corazón', { a: 'middle', c: 'k' }) + S.t(bb[0] + (D ? 60 : 14), bb[1] + (D ? -36 : -70), 'Riñón', { a: D ? 'start' : 'middle', c: 'k' });
    },
    metin: (p) => (p.b === 'alt' ? '<b>Bajo compresión.</b> El aplastamiento puede causar la destrucción de las fibras musculares (rabdomiólisis). [[K7 s. 2478]]' : '<b>Compresión liberada.</b> La mioglobina liberada en la rabdomiólisis es una nefrotoxina potente y puede causar lesión renal aguda. [[K7 s. 2478]]')
  });

  /* ================= 5 · Tsunami ================= */
  const ev1 = () => dk(-26, -32, 52, 32, 1, v('duvar'), v('kenar'), 1.4) + yo('M-33 -31L0 -56L33 -31Z', v('kiremit'), v('kenar'), 1.4) + dk(-5, -20, 11, 20, 1, v('ahsap'), v('kenar'), 1) + dk(-20, -24, 10, 10, 1, v('cam'), v('kenar'), 1) + dk(11, -24, 10, 10, 1, v('cam'), v('kenar'), 1);
  const palmiye = () => yo('M-3 0Q2 -28 8 -52L12 -51Q8 -26 4 0Z', v('ahsap'), v('kenar'), 1) + [[-26, -2], [-18, -20], [6, -26], [24, -16], [28, 2]].map(([a, b]) => yo(`M10 -52Q${10 + a * 0.6} ${-60 + b * 0.8} ${10 + a} ${-50 + b * 0.5 + 8}Q${10 + a * 0.5} ${-52 + b * 0.5} 10 -52Z`, v('yaprak'), kr(v('yaprak'), 70, 'black'), 1)).join('');
  const tahta = (w = 34) => dk(-w / 2, -3, w, 6, 1, v('ahsap'), v('kenar'), 1) + yo(`M${-w / 2 + 4} 0H${w / 2 - 8}`, '', kr(v('ahsap'), 70, 'black'), 0.8);
  const yikinti = (n = 9, g = 40) => Array.from({ length: n }, (_, i) => rot((rast(i, 7) - 0.5) * 2 * g, -4 - rast(i, 8) * 12 * (1 - Math.abs(rast(i, 7) - 0.5) * 1.6), -35 + rast(i, 9) * 70, i % 3 ? tahta(20 + rast(i) * 18) : dk(-8, -5, 16, 10, 1, v('beton'), v('kenar'), 1))).join('');
  const yarimHastane = () => `<clipPath id="rs04a-yh"><path d="M-60 -120L-20 -120L-14 -70L2 -78L6 -44L24 -52L30 -24L52 -20V4H-60Z"/></clipPath><g clip-path="url(#rs04a-yh)">${hastane()}</g>` + yo('M-18 -84L-14 -70L2 -78L6 -44L24 -52L30 -24L44 -20', '', v('kenar'), 2.4) + yo('M-34 -70L-26 -52L-32 -38L-22 -22', '', v('kenar'), 1.6) + gr(32, 0, yikinti(9, 30));
  const akciger = (ic) => yo('M0 -44V-20M0 -22L-11 -10M0 -22L11 -10', '', v('kenar'), 8) + yo('M0 -44V-20M0 -22L-11 -10M0 -22L11 -10', '', v('kikirdak'), 5.4) + yo('M0 -42V-22', '', v('kenar'), 5, 'stroke-dasharray:1 3.4;opacity:.5')
    + `<clipPath id="rs04a-ak"><path d="M-6 -28Q-30 -34 -38 8Q-41 30 -34 33Q-20 23 -7 27Q-4 8 -6 -28ZM6 -28Q30 -34 38 8Q41 30 34 33Q20 23 12 24Q12 12 7 4Z"/></clipPath><path d="M-6 -28Q-30 -34 -38 8Q-41 30 -34 33Q-20 23 -7 27Q-4 8 -6 -28ZM6 -28Q30 -34 38 8Q41 30 34 33Q20 23 12 24Q12 12 7 4Z" style="fill:${v('akc')};stroke:${v('akc2')};stroke-width:1.8"/><g clip-path="url(#rs04a-ak)">${yo('M-8 -10Q-18 0 -22 18M-12 -2Q-22 -4 -28 2M8 -10Q18 0 22 18M12 -2Q22 -4 28 2', '', v('akc2'), 1.8)}${ic}</g>`;
  const kirik = () => rot(0, 0, 18, yo('M-30 -62H30V62H-30Z', v('kas')) + yo('M-22 -62Q-17 0 -22 62M22 -62Q17 0 22 62', '', v('kas2'), 2) + yo('M-8 -62Q-6 -30 -9 -6L4 4Q8 -30 7 -62Z', v('kemik'), v('kemik2'), 1.6) + yo('M2 62Q4 34 0 10L14 -2Q16 30 17 62Z', v('kemik'), v('kemik2'), 1.6) + yo('M-9 -6L-4 -3L-2 3L4 4M0 10L6 6L8 2L14 -2', '', v('kemik2'), 2) + dk(-37, -54, 9, 108, 3, v('ahsap'), v('kenar'), 1.4) + dk(27, -54, 9, 108, 3, v('ahsap'), v('kenar'), 1.4) + [-38, -14, 24].map((y) => dk(-38, y, 75, 9, 2, kr(v('beyaz'), 88, 'transparent'), v('kenar'), 1)).join(''));
  VIZ.rs04a_tsunami = (el) => SEKIL.sahne(el, {
    baslik: 'Las tres fases de un tsunami', vb: [640, 350], vbDar: [380, 430], hareket: true, sure: 8,
    secenek: { id: 'a', ad: 'Fase', liste: [{ d: '1', ad: '1 · Impacto de la ola' }, { d: '2', ad: '2 · Horas–días' }, { d: '3', ad: '3 · Periodo posterior' }] },
    ciz: (S, t, p) => {
      const D = S.dar, W = S.w, q = W / 640, X = (x) => x * q, a = +p.a, o = D ? 72 : 0, dz = 204 + o, kz = 190 + o, son = 292 + o;
      const zemin = (x) => { const u = x / q; return u < 70 ? son - 22 : u < 260 ? ara(son - 22, dz + 4, (u - 70) / 190) : u < 350 ? ara(dz + 4, kz, gec(260, 350, u)) : kz - 4 * gec(360, 620, u); };
      const xs = []; for (let x = 0; x <= W; x += 5) xs.push(x); if (xs[xs.length - 1] < W) xs.push(W);
      let s = gok(W, son, 24);
      /* yapılar */
      const R = D ? 0.78 : 1;
      if (a === 1) { const it = gec(3, 4.6, t); s += rot(X(404), zemin(X(404)), it * 12, gr(0, 0, ev1(), R)) + rot(X(350), zemin(X(350)), it * 34, gr(0, 0, palmiye(), R)) + gr(X(560), zemin(X(560)), hastane(), R); }
      if (a === 2) s += rot(X(350), zemin(X(350)), 16, gr(0, 0, palmiye(), R)) + gr(X(404), zemin(X(404)), yikinti(8, 30), R) + gr(X(560), zemin(X(560)), hastane(), R);
      if (a === 3) s += gr(X(350), zemin(X(350)), yikinti(9, 26), R) + gr(X(560), zemin(X(560)), yarimHastane(), R);
      /* deniz */
      let yuz;
      if (a === 1) {
        const xc = ara(40, 680, gec(0.6, 6.5, t)) * q, A = ara(16, D ? 66 : 74, gec(0.8, 3.4, t)), g = D ? 46 : 70;
        yuz = (x) => { const d = x - xc, h = d > 0 ? Math.exp(-((d / (g * 0.5)) ** 2)) : 0.42 + 0.58 * Math.exp(-((d / (g * 1.5)) ** 2)); return dz - A * h * (x < xc ? 1 : 1) + (x > xc + g && x / q < 300 ? Math.sin(x / 9 + t * 2) * 1.4 : 0) + Math.sin(x / 13 - t * 3) * 1.6; };
        const P = xs.map((x) => [x, Math.min(yuz(x), zemin(x))]);
        s += yo(dd(P) + xs.slice().reverse().map((x) => `L${N(x)} ${N(zemin(x))}`).join('') + 'Z', kr(v('deniz'), 82, 'transparent'), v('deniz2'), 1.8);
        const xk = xc + g * 0.1, yk = yuz(xk);
        s += yo(`M${N(xk - 34 * R)} ${N(yk + 6)}Q${N(xk - 8 * R)} ${N(yk - 14)} ${N(xk + 22 * R)} ${N(yk + 4)}Q${N(xk + 32 * R)} ${N(yk + 16)} ${N(xk + 22 * R)} ${N(yk + 24)}Q${N(xk + 20 * R)} ${N(yk + 10)} ${N(xk + 4 * R)} ${N(yk + 10)}Q${N(xk - 12 * R)} ${N(yk + 8)} ${N(xk - 34 * R)} ${N(yk + 6)}Z`, v('beyaz'), v('deniz2'), 1.2) + Array.from({ length: 12 }, (_, i) => el2(xk + (rast(i) - 0.2) * 44 * R, yk - 4 + rast(i, 2) * 30, 1.5 + rast(i, 3) * 2.4, 1.5 + rast(i, 3) * 2.4, v('beyaz'))).join('');
        if (xc / q > 330) [[-26, 10], [-64, -14], [-104, 26], [-140, 6]].forEach(([d, r], i) => { const x = xc + d * R, y = yuz(x) + 4 + Math.sin(t * 2 + i) * 2; s += rot(x, y, r + Math.sin(t * 1.6 + i) * 10, i === 1 ? gr(0, 12, kazaArac(), 0.62 * R) : tahta(30)); });
      } else {
        s += yo(dd(xs.filter((x) => x / q <= 262).map((x) => [x, Math.min(dz + Math.sin(x / 13 - t * 2) * 1.6, zemin(x) + 2)])) + xs.filter((x) => x / q <= 262).reverse().map((x) => `L${N(x)} ${N(zemin(x))}`).join('') + 'Z', kr(v('deniz'), 82, 'transparent'), v('deniz2'), 1.6);
        s += gr(X(290), zemin(X(290)) + 2, yikinti(6, 22), 0.8 * R);
      }
      /* zemin ve fay */
      s += yo(dd(xs.map((x) => [x, zemin(x)])) + `L${W} ${son}L0 ${son}Z`, v('toprak'), v('toprak2'), 2) + yo(dd(xs.filter((x) => x / q > 240 && x / q < 350).map((x) => [x, zemin(x) + 2])), '', v('kum'), 5) + yo(dd(xs.filter((x) => x / q > 352).map((x) => [x, zemin(x) + 1])), '', v('yaprak'), 4);
      const kay = a === 1 ? gec(0, 0.7, t) : 1, sal = a === 1 && t < 1.2 ? Math.sin(t * 50) * 1.5 : 0;
      s += yo(`M${N(X(44) + sal)} ${N(son - 22 - 9 * kay)}L${N(X(98))} ${N(son - 22 - 9 * kay)}L${N(X(62))} ${son}L0 ${son}V${N(son - 22 - 9 * kay)}Z`, kr(v('toprak'), 82, 'black'), v('toprak2'), 1.6) + yo(`M${N(X(100))} ${N(son - 32)}L${N(X(62))} ${son}`, '', 'var(--crit)', 3);
      s += S.t(X(D ? 112 : 104), son - 6, 'Falla', { c: 'b k' });
      /* hastalar, büyüteçler, ekip */
      if (a === 2) {
        const r = D ? 46 : 54, c1 = D ? [64, 74] : [118, 78], c2 = D ? [190, 74] : [264, 78], h1 = [X(D ? 388 : 420), zemin(X(420)) + 2], h2 = [X(D ? 470 : 486), zemin(X(486)) + 2];
        s += gr(h1[0], h1[1], sedye(), R) + gr(h2[0], h2[1], sedye(v('ortu')), R);
        s += yo(`M${c1[0] + r * 0.7} ${c1[1] + r * 0.72}L${h1[0]} ${h1[1] - 30 * R}M${c2[0] + r * 0.6} ${c2[1] + r * 0.8}L${h2[0] - 4} ${h2[1] - 32 * R}`, '', 'var(--ink)', 1.4, 'stroke-dasharray:4 4');
        s += [[c1, 'a', kirik()], [c2, 'b', gr(0, 4, akciger(dk(-44, 14 + Math.sin(t * 2) * 1.5, 88, 30, 0, kr(v('deniz'), 80, 'transparent')) + yo('M14 -14Q28 -18 32 -2Q30 8 20 4Q12 0 14 -14Z', v('kontuz'))))]].map(([c, id, ic]) => `<clipPath id="rs04a-b${id}"><circle cx="${c[0]}" cy="${c[1]}" r="${r - 1}"/></clipPath>` + el2(c[0], c[1], r, r, PA, '', 0) + `<g clip-path="url(#rs04a-b${id})">${gr(c[0], c[1], ic, r / 54)}</g>` + el2(c[0], c[1], r, r, 'none', v('kenar'), 3)).join('');
        s += S.t(c1[0], c1[1] + r + 17, 'Fractura', { a: 'middle', c: 'b k' }) + S.t(c2[0] + (D ? 4 : 0), c2[1] + r + 17, D ? 'Agua + contusión' : 'Agua de mar + contusión', { a: 'middle', c: 'b k' });
        s += [0, 1, 2].map((i) => isaret(X(560) + (D ? -22 : -30) + i * (D ? 22 : 30), zemin(X(560)) - (D ? 94 : 124), D ? 0.75 : 0.95)).join('');
      }
      if (a === 3) { s += [[388], [432], [476]].map(([x], i) => gr(X(x + (D ? i * 14 - 8 : 0)), zemin(X(x)) + 2, sedye(i % 2 ? v('ortu') : ''), R * 0.95)).join('') + isaret(X(545), zemin(X(560)) - (D ? 94 : 124), D ? 0.75 : 0.95); }
      /* Evreler hasta sayısı ya da oran göstermez. */
      const bw = W / 3;
      ['Impacto de la ola', 'Horas–días', 'Periodo posterior'].forEach((ad, i) => {
        const x = (i + 0.5) * bw, secili = i + 1 === a;
        s += dk(x - bw / 2 + 4, son + 12, bw - 8, 6, 3, secili ? 'var(--accent)' : 'var(--line)')
          + S.t(x, son + 39, ad, { a: 'middle', c: secili ? 'b k' : 'k' });
      });
      return s;
    },
    metin: (p) => ({
      1: '<b>Impacto de la ola.</b> Las muertes son súbitas: ahogamiento e impacto de escombros.' + K(611) + ' El equipo sanitario no tiene papel en esta fase.' + K(611),
      2: '<b>Horas–días.</b> Traumatismos cerrados y ahogamiento; en esta fase la atención sanitaria puede salvar vidas y extremidades.' + K(611) + ' Ante una desaturación, piense en la aspiración de agua de mar y en la contusión pulmonar.' + K(612),
      3: '<b>Periodo posterior.</b> La falta de personal e infraestructura puede dificultar la atención prolongada y la recuperación.' + K(611) + ' Se estima que el 60% del personal sanitario de Aceh murió o desapareció.' + K('612–613')
    })[p.a]
  });

  /* ================= 6 · Kasırga ================= */
  const katg = (h) => (h >= 252 ? 5 : h >= 209 ? 4 : h >= 178 ? 3 : h >= 154 ? 2 : h >= 119 ? 1 : 0);
  const KR = [kr(v('metal2'), 45, PA), 'var(--ok)', kr('var(--ok)', 35, 'var(--warn)'), 'var(--warn)', kr('var(--warn)', 45, 'var(--crit)'), 'var(--crit)'];
  const buyukAgac = (egim, dal) => {
    const c = kr(v('yaprak'), 70, 'black');
    return yo('M-7 0Q-3 -30 -4 -58H5Q4 -30 9 0Z', v('ahsap'), v('kenar'), 1.4) + `<g transform="rotate(${N(egim)} 0 -48)">` + yo('M0 -54L-20 -80M1 -50L22 -78M0 -56V-100', '', v('ahsap'), 5)
      + [[-24, -82, 20], [24, -80, dal ? 0 : 20], [-8, -104, 23], [14, -102, dal ? 12 : 19], [0, -80, 22]].filter((z) => z[2]).map(([x, y, r]) => el2(x, y, r, r * 0.86, v('yaprak'), c, 1.2)).join('') + yo('M-30 -84Q-24 -90 -18 -84M-10 -108Q-4 -114 2 -108M2 -80Q8 -86 14 -80', '', c, 1.4) + (dal ? yo('M22 -78L27 -74L24 -70', v('kemik'), v('ahsap'), 2) : '') + '</g>';
  };
  const ahsapEv = (k) => {
    if (k === 5) return gr(0, 0, yikinti(26, 92), 1.1) + gr(-10, -14, yikinti(14, 56), 1.05) + dk(34, -52, 16, 52, 0, v('kiremit'), v('kenar'), 1.4) + yo('M34 -40H50M34 -28H50M34 -16H50M42 -52V-40M42 -28V-16', '', v('kenar'), 0.9);
    let s = '';
    const siding = [], R = k >= 3;
    /* iç mekân */
    s += dk(-70, -110, 140, 110, 0, kr(v('ahsap'), 45, 'black'), v('kenar'), 1.6);
    if (k === 4) s += dk(-68, -108, 60, 50, 0, v('duvar')) + dk(-68, -53, 60, 52, 0, kr(v('ortu'), 40, v('duvar'))) + yo('M-70 -55H-6', '', v('ahsap'), 5) + gr(-40, -58, dk(-18, -11, 36, 8, 2, v('ortu'), v('kenar'), 1) + dk(-18, -15, 10, 5, 2, v('beyaz'), v('kenar'), 0.8) + yo('M-16 -3V0M16 -3V0', '', v('kenar'), 2)) + gr(-40, -2, dk(-16, -18, 32, 4, 1, v('ahsap'), v('kenar'), 1) + yo('M-12 -14V0M12 -14V0', '', v('kenar'), 2)) + yo('M-69 -110V0M-50 -110V-96M-50 -18V0', '', v('ahsap'), 4);
    const duv = k === 4 ? 'M-6 -110L0 -92L-8 -76L2 -58L-7 -40L1 -22L-6 0H70V-110Z' : 'M-70 -110H70V0H-70Z';
    for (let y = -103; y < 0; y += 8) siding.push(`M-70 ${y}H70`);
    s += `<clipPath id="rs04a-ev"><path d="${duv}"/></clipPath><g clip-path="url(#rs04a-ev)">${dk(-70, -110, 140, 110, 0, v('kaplama'))}${yo(siding.join(''), '', kr(v('kaplama'), 72, 'black'), 1)}${dk(-70, -59, 140, 6, 0, v('beyaz'), v('kenar'), 0.8)}`;
    const ac = (x, y, w, h) => yo(`M${x} ${y}h${w}l-4 ${h * 0.4}l5 ${h * 0.6}h${-w}l3 ${-h * 0.5}Z`, v('kemik'), v('kenar'), 1) + yo(`M${x + w * 0.25} ${y}v${h}M${x + w * 0.7} ${y}v${h}`, '', v('ahsap'), 3);
    if (k >= 2) s += ac(-66, -106, 34, 24) + ac(34, -50, 34, 30) + ac(28, -104, 22, 16);
    s += [[-52, -92], [-10, -92], [34, -92], [-52, -42], [34, -42]].map(([x, y]) => dk(x - 2, y - 2, 24, 28, 1, v('beyaz'), v('kenar'), 1) + dk(x, y, 20, 24, 0, k ? v('gece') : v('sinir'), v('kenar'), 0.8) + yo(`M${x + 10} ${y}v24M${x} ${y + 12}h20` + (k >= 2 ? `M${x + 3} ${y + 4}l7 8l-4 7M${x + 10} ${y + 12}l7 -6` : ''), '', v('beyaz'), 1.4)).join('') + dk(-9, -44, 20, 44, 1, v('kirmizi'), v('kenar'), 1.2) + el2(7, -21, 1.6, 1.6, v('sinir')) + '</g>';
    s += yo(duv, '', v('kenar'), 1.8);
    /* çatı */
    const cati = 'M-84 -108L-50 -156H50L84 -108Z';
    if (R) s += yo(`M-82 -110H82M-50 -154H${k === 4 ? -8 : 50}` + (k === 4 ? [[-82, -50], [-58, -30], [-34, -8]] : [[-82, -50], [-58, -32], [-32, -12], [-4, 6], [24, 22], [52, 36], [82, 50]]).map(([a, b]) => `M${a} -110L${b} -154`).join(''), '', v('ahsap'), 4.4) + (k === 4 ? yo('M30 -110L38 -126M60 -110L54 -122', '', v('ahsap'), 4.4) : '');
    const kap = k >= 3 ? (k === 3 ? 'M-84 -108L-50 -156H-18L-26 -142L-16 -130L-30 -120L-24 -108Z' : 'M-84 -108L-68 -130L-56 -124L-60 -108Z') : cati;
    let sat = ''; for (let y = -148, i = 0; y < -108; y += 9, i++) { sat += `M-90 ${y}H90`; for (let x = -88 + (i % 2) * 7; x < 90; x += 14) sat += `M${x} ${y}v9`; }
    s += `<clipPath id="rs04a-ct"><path d="${kap}"/></clipPath><g clip-path="url(#rs04a-ct)">${dk(-90, -160, 180, 56, 0, v('kiremit'))}${yo(sat, '', kr(v('kiremit'), 70, 'black'), 0.9)}${k === 1 || k === 2 ? [[-40, -139], [2, -130], [30, -148], [52, -121]].slice(0, k === 1 ? 3 : 4).map(([x, y]) => dk(x, y, k === 1 ? 14 : 24, k === 1 ? 9 : 18, 0, v('gece'), v('kenar'), 1)).join('') : ''}</g>` + yo(kap, '', v('kenar'), 1.8);
    return s;
  };
  VIZ.rs04a_ruzgar = (el) => SEKIL.sahne(el, {
    baslik: 'Daños según la velocidad del viento', vb: [640, 356], vbDar: [380, 356], hareket: true, sure: 60,
    param: [{ id: 'h', ad: 'Viento sostenido', min: 80, max: 280, adim: 1, deger: 130, birim: 'km/h' }],
    ciz: (S, t, p) => {
      const D = S.dar, W = S.w, k = katg(p.h), g = (p.h - 80) / 200, z = 244, hx = D ? 186 : 318, a1 = D ? 44 : 118, a2 = D ? 318 : 474, px = D ? 356 : 590, o = D ? 0.86 : 1;
      const sal = (f) => g * 16 + (2 + g * 5) * Math.sin(t * (2.4 + g * 3) + f);
      let s = dk(0, 0, W, z + 34, 10, kr(v('gece'), N(16 + g * 34), kr(v('mavi'), 30, PA)));
      for (let i = 0; i < 4; i++) { const x = ((i * 190 + t * (14 + g * 60)) % (W + 160)) - 80; s += yo(`M${N(x - 60)} ${26 + i * 9}q8 -18 28 -14q12 -16 34 -6q26 -8 34 12q22 2 18 12H${N(x - 64)}q-8 -2 4 -4Z`, kr(v('metal2'), N(50 + g * 30), PA), '', 0, 'opacity:.75'); }
      /* hat */
      const dev = k >= 4, dx = dev ? 74 : 0, tel = D ? [hx + 60, z - 104] : [hx + 70, z - 100];
      if (!dev) { const sv = 12 + (4 + g * 10) * Math.sin(t * 4), bx = px - 17 * o, ty = z - 118 * o; s += yo(`M${tel[0]} ${tel[1]}Q${(tel[0] + bx) / 2} ${N((tel[1] + ty) / 2 + sv + 14)} ${bx} ${ty}M${px + 17 * o} ${ty}Q${px + 40} ${ty + 12} ${W + 10} ${ty + 8}`, '', v('gece'), 1.8); }
      s += dk(0, z, W, 34, 0, v('toprak'), v('toprak2'), 1.4) + dk(0, z, W, 5, 0, v('yaprak')) + dk(0, z + 10, W, 20, 0, v('asfalt')) + yo(`M4 ${z + 20}H${W}`, '', v('beyaz'), 2, 'stroke-dasharray:14 12');
      s += k >= 4 ? rot(D ? 262 : a2, z + 4, 78, gr(0, 0, buyukAgac(4, true), o)) : gr(a2, z + 2, buyukAgac(sal(1), k >= 1), (D ? 0.62 : 1));
      s += rot(px, z + 3, dev ? -dx : 0, gr(0, 0, direk(false), o));
      if (dev) s += yo(`M${px - 104 * o} ${z - 10}q-20 22 -50 16q-24 -4 -30 6`, '', v('gece'), 1.8);
      s += gr(hx, z + 3, ahsapEv(k), o);
      s += k >= 2 ? rot(a1 - (D ? 18 : 10), z + 14, 76, gr(0, 0, buyukAgac(0, false), D ? 0.9 : 1)) : gr(a1, z + 2, buyukAgac(sal(0), false), o);
      if (k === 1) s += rot(a2 + 10, z + 8, 20, yo('M-20 0H16M-4 0L4 -9', '', v('ahsap'), 4) + el2(20, -3, 13, 8, v('yaprak'), kr(v('yaprak'), 70, 'black'), 1));
      /* uçuşan parçalar */
      for (let i = 0; i < [0, 4, 7, 10, 12, 9][k]; i++) { const u = (t * (0.28 + g * 0.2) + rast(i, 4)) % 1, x = hx - 60 * o + u * (W - hx + 90), y = z - 150 * o - 30 * Math.sin(u * 3.1) * rast(i) + u * 90 * rast(i, 2); s += rot(x, y, (u * 900 + i * 40) % 360, k === 1 || i % 2 ? dk(-5, -3.5, 10, 7, 1, v('kiremit'), v('kenar'), 0.8) : tahta(k >= 3 ? 26 : 16)); }
      /* yağmur */
      let y1 = ''; const eg = 4 + g * 26; for (let i = 0; i < (D ? 34 : 60); i++) { const u = (t * (1 + g * 1.4) + rast(i, 11)) % 1, x = rast(i, 12) * (W + 80) - 80 + u * eg * 8, y = u * (z - 4); if (x < W - 12) y1 += `M${N(x)} ${N(y)}l${N(eg * 0.62)} ${N(15 - g * 4)}`; }
      s += yo(y1, '', kr(v('cam'), 70, 'transparent'), 1.3);
      /* simgeler */
      const sim = []; if (k) sim.push(yo('M-7 2Q-11 -12 0 -13Q11 -12 7 2L4 7H-4Z', v('metal'), v('kenar'), 1.4) + yo('M-4 10H4M-3 13H3', '', v('kenar'), 2)); if (k === 3) sim.push(yo('M-12 -6H4Q10 -6 10 2V6H4V2H-12ZM-4 -6V-12M-9 -12H1', v('metal'), v('kenar'), 1.6) + yo('M7 9Q3 14 7 15Q11 14 7 9Z', v('mavi')));
      sim.forEach((ic, i) => { const x = 24 + i * 42; s += el2(x, 24, 18, 18, PA, 'var(--crit)', 2.4) + gr(x, 24, ic, 0.95) + yo(`M${x - 12} 36L${x + 12} 12`, '', 'var(--crit)', 3); });
      s += S.rozet(W - (D ? 62 : 70), 22, k ? `Categoría ${k}` : 'No es un huracán', { dolgu: 'paper', renk: k > 3 ? 'crit' : k > 1 ? 'warn' : 'ok', yazi: 'ink', w: D ? 108 : 118 });
      /* ölçek */
      const x0 = 16, sw = W - 32, sx = (h) => x0 + (h - 80) / 200 * sw, yy = z + 66, E = [80, 119, 154, 178, 209, 252, 280];
      for (let i = 0; i < 6; i++) s += dk(sx(E[i]), yy, sx(E[i + 1]) - sx(E[i]), 16, 0, i === k ? KR[i] : kr(KR[i], 45, PA), PA, 1.5) + (i ? S.t((sx(E[i]) + sx(E[i + 1])) / 2, yy - 13, String(i), { a: 'middle', c: i === k ? 'b' : 'k' }) : '');
      s += E.slice(1, 6).map((h) => S.t(sx(h), yy + 32, String(h), { a: 'middle', c: 'k m' })).join('') + yo(`M${N(sx(p.h))} ${yy - 2}V${yy + 18}`, '', 'var(--ink)', 3) + yo(`M${N(sx(p.h) - 7)} ${yy - 8}h14l-7 9Z`, 'var(--ink)', PA, 1);
      return s;
    },
    metin: (p) => ({
      0: '<b>Aún no es un huracán.</b> El umbral es un viento sostenido de 119 km/h.' + K(613),
      1: '<b>Categoría 1.</b> Sufren daños el tejado, el revestimiento y los canalones.' + K(614) + ' La electricidad puede cortarse durante unos días.' + K(614),
      2: '<b>Categoría 2.</b> Grandes daños en tejado y fachada; los árboles caídos cortan las carreteras.' + K(614) + ' La electricidad se corta casi por completo durante días o semanas.' + K(614),
      3: '<b>Categoría 3.</b> La estructura del tejado queda muy dañada o arrancada.' + K(614) + ' La electricidad <b>y el agua</b> pueden cortarse durante días o semanas.' + K(614),
      4: '<b>Categoría 4.</b> Puede derrumbarse la mayor parte del tejado o algunas paredes exteriores, caen los postes y la localidad queda aislada.' + K(614) + ' No hay electricidad durante semanas, quizá meses.' + K(614),
      5: '<b>Categoría 5.</b> La mayor parte de las viviendas se derrumba por completo.' + K(614) + ' Gran parte de la zona queda inhabitable durante semanas o meses.' + K(614)
    })[katg(p.h)]
  });

  /* ================= 7 · laktatlı Ringer ================= */
  const HF = [['30 oct–5 nov', '≈895', [70, 50, 345, 370, 60]], ['6–12 nov', '≈810', [80, 55, 320, 320, 35]], ['13–19 nov', '≈995', [90, 65, 350, 460, 30]], ['20–26 nov', '≈755', [40, 30, 280, 360, 45]], ['27 nov–3 dic', '892', [70, 35, 355, 415, 17]]];
  const DL = [['Fritch', 'mavi'], ['Werner', 'hekim'], ['Quirófano central', 'metal2'], ['Hospitalizados', 'yag2'], ['Otros, urgencias, infusión', 'yaprak']];
  const torba = (x, y, s) => gr(x, y, yo('M-9 -24H9Q12 -24 12 -20V8Q12 14 6 15H-6Q-12 14 -12 8V-20Q-12 -24 -9 -24Z', kr(v('cam'), 55, v('beyaz')), v('kenar'), 1.4) + yo('M-10 -8Q0 -11 10 -8V8Q10 12 5 13H-5Q-10 12 -10 8Z', kr(v('mavi'), 45, v('cam'))) + yo('M-3 -20H3M-4 15V20M4 15V21', '', v('kenar'), 2) + yo('M6 -2H9M6 3H9', '', v('kenar'), 1), s);
  VIZ.rs04a_ringer = (el) => SEKIL.sahne(el, {
    baslik: 'Uso semanal de lactato de Ringer', vb: [640, 396], vbDar: [380, 448],
    secenek: { id: 'g', ad: 'Mostrar', liste: [{ d: 'hep', ad: 'Todos' }, { d: '2', ad: 'Quirófano central' }, { d: '3', ad: 'Hospitalizados' }] },
    ciz: (S, t, p) => {
      const D = S.dar, sec = p.g === 'hep' ? -1 : +p.g; let s = '';
      const sira = sec < 0 ? [0, 1, 2, 3, 4] : [sec, ...[0, 1, 2, 3, 4].filter((i) => i !== sec)];
      const renk = (i) => (sec < 0 || i === sec ? v(DL[i][1]) : kr(v(DL[i][1]), 20, PA));
      const leg = D ? [[14, 20], [98, 20], [14, 40], [186, 40], [186, 20]] : [[70, 20], [142, 20], [220, 20], [390, 20], [490, 20]];
      DL.forEach(([ad], i) => { s += dk(leg[i][0], leg[i][1] - 10, 12, 12, 2, renk(i), v('kenar'), 0.8) + S.t(leg[i][0] + 17, leg[i][1] + 1, ad, { c: 'k' + (i === sec ? ' b' : '') }); });
      if (!D) {
        const x0 = 62, y0 = 336, H = 280, Y = (n) => y0 - n / 1200 * H, W = 560;
        for (let n = 0; n <= 1200; n += 200) s += `<line x1="${x0}" x2="${x0 + W}" y1="${N(Y(n))}" y2="${N(Y(n))}" class="sk-izgara"/>` + S.t(x0 - 8, Y(n) + 5, String(n), { a: 'end', c: 'k m' });
        s += yo(`M${x0} ${y0 - H}V${y0}H${x0 + W}`, '', 'var(--ink)', 1.6) + S.t(15, y0 - H / 2, 'Bolsas/semana', { a: 'middle', c: 'k', r: -90 });
        HF.forEach(([hf, top, d], j) => {
          const bx = x0 + 26 + j * 108, bw = 66; let a = 0;
          sira.forEach((i) => { s += dk(bx, Y(a + d[i]), bw, Y(a) - Y(a + d[i]), 0, renk(i), PA, 1.2); a += d[i]; });
          s += S.t(bx + bw / 2, Y(Math.max(a, 910)) - 9, top, { a: 'middle', c: 'b k' }) + S.t(bx + bw / 2, y0 + 19, hf, { a: 'middle', c: 'k' }) + (j === 3 ? S.t(bx + bw / 2, y0 + 36, 'semana festiva', { a: 'middle', c: 'k m' }) : '');
        });
        s += cz([ [x0, Y(910)], [x0 + W, Y(910)]], 'var(--crit)', 2.4) + torba(x0 + 24, Y(1085), 0.8) + S.t(x0 + 42, Y(1070), '910 distribuidas por semana', { c: 'b k', renk: 'crit' });
      } else {
        const x0 = 14, W = 342, X = (n) => x0 + n / 1200 * W, y0 = 92, adm = 62;
        for (let n = 0; n <= 1200; n += 200) s += `<line x1="${N(X(n))}" x2="${N(X(n))}" y1="${y0}" y2="${y0 + adm * 5}" class="sk-izgara"/>` + S.t(X(n), y0 + adm * 5 + 17, String(n), { a: n === 1200 ? 'end' : 'middle', c: 'k m' });
        HF.forEach(([hf, top, d], j) => {
          const y = y0 + j * adm + 24; let a = 0;
          sira.forEach((i) => { s += dk(X(a), y, X(a + d[i]) - X(a), 28, 0, renk(i), PA, 1.2); a += d[i]; });
          s += S.t(x0 + 3, y - 6, hf + (j === 3 ? ' (tatil)' : ''), { c: 'k' }) + S.t(X(Math.max(a, 920)) + 6, y + 19, top, { c: 'b k' });
        });
        s += yo(`M${x0} ${y0}V${y0 + adm * 5}H${x0 + W}`, '', 'var(--ink)', 1.6) + cz([ [X(910), y0 - 6], [X(910), y0 + adm * 5]], 'var(--crit)', 2.4) + S.t(X(910) + 30, y0 - 14, '910 distribuidas por semana', { a: 'end', c: 'b k', renk: 'crit' }) + torba(24, 72, 0.56) + S.t(x0 + W / 2, y0 + adm * 5 + 38, 'Bolsas/semana', { a: 'middle', c: 'k' });
      }
      return s;
    },
    metin: (p) => ({
      hep: '<b>Todos.</b> En la tercera semana el uso superó lo distribuido; la última semana quedó por debajo, con 892 bolsas.' + K(615),
      2: '<b>Quirófano central.</b> Representa una de las mayores proporciones del consumo total.' + K(615) + ' En quirófano, el 28 de noviembre los líquidos pasaron a administrarse con bomba de infusión.' + K('615–616'),
      3: '<b>Hospitalizados.</b> En la mayoría de las semanas, la mayor porción corresponde a las unidades de hospitalización.' + K(615)
    })[p.g]
  });

  /* ================= 8 · Triyaj ================= */
  const BM = () => yo('M-30 -8Q-34 0 -30 8Q-20 17 -4 12Q4 8 4 0Q4 -8 -4 -12Q-20 -17 -30 -8Z', v('cam'), v('kenar'), 1.6) + yo('M-24 -11Q-27 0 -24 11M-14 -13Q-16 0 -14 13', '', v('kenar'), 1) + dk(3, -4, 9, 8, 2, v('metal'), v('kenar'), 1.2) + yo('M12 -3L18 -12Q28 -14 30 0Q28 14 18 12L12 3Z', kr(v('cam'), 60, v('beyaz')), v('kenar'), 1.6) + yo('M27 -11Q33 0 27 11', '', v('mavi'), 4);
  const elmas = (S, c, hw, hh, sat, renk, soluk) => op(soluk ? 0.6 : 1, yo(`M${c[0]} ${c[1] - hh}L${c[0] + hw} ${c[1]}L${c[0]} ${c[1] + hh}L${c[0] - hw} ${c[1]}Z`, renk ? `var(--${renk}-soft)` : PA, renk ? `var(--${renk})` : 'var(--ink)', 2.2) + S.t(c[0], c[1] + 5 - (sat.length - 1) * 8, sat, { a: 'middle', c: 'b k', lh: 16 }));
  const alanC = (S, r, renk, harf, ad, soluk) => { const [x, y, w, h] = r; let per = `M${x + 4} ${y + 6}`; const n = Math.round(w / 12), d = (w - 8) / n; for (let i = 0; i < n; i++) per += `q${N(d / 2)} 5 ${N(d)} 0`;
    let kv = ''; for (let i = 0; i <= n; i++) kv += `M${N(x + 4 + i * d)} ${y + 6}V${y + h - 26 + (i % 2 ? 3 : 0)}`;
    return op(soluk ? 0.6 : 1, dk(x, y, w, h, 6, `var(--${renk}-soft)`, `var(--${renk})`, 2.4) + dk(x + 4, y + 5, w - 8, h - 30, 0, kr(`var(--${renk})`, 26, PA)) + yo(kv, '', kr(`var(--${renk})`, 48, PA), 1.2) + yo(`M${x + 2} ${y + 5}H${x + w - 2}`, '', v('metal2'), 3) + el2(x + 17, y + 22, 11, 11, `var(--${renk})`, PA, 2) + `<g class="rs04a-hrf">${S.t(x + 17, y + 27, harf, { a: 'middle', c: 'b k' })}</g>` + S.t(x + 33, y + 27, ad, { c: 'b k' })); };
  const trG = (D) => (D ? { amb: [58, 66], d1: [128, 144], d2: [128, 276], d3: [128, 412], hw: 112, hh: 50, kir: [264, 100, 108, 88], yes: [264, 232, 108, 88], sE: [264, 366, 108, 92], sH: [64, 508, 128, 84], k: 1 }
    : { amb: [60, 104], d1: [250, 84], d2: [250, 232], d3: [462, 232], hw: 104, hh: 50, kir: [478, 40, 148, 88], yes: [6, 188, 98, 88], sE: [510, 318, 122, 92], sH: [352, 318, 122, 92], k: 0 });
  const trYol = (G, D) => { const o = (r) => [r[0] + r[2] / 2 + 2, r[1] + r[3] - 4], b = [D ? G.d1[0] : G.amb[0] + 30, D ? G.amb[1] + 12 : G.d1[1] + 12], c = (d) => [d[0], d[1] + 12];
    return { kir: [b, c(G.d1), o(G.kir)], sO: [b, c(G.d1), c(G.d2), D ? [G.d2[0], 350] : [356, G.d2[1] + 12]], yes: [b, c(G.d1), c(G.d2), o(G.yes)], sE: D ? [b, c(G.d1), c(G.d2), c(G.d3), o(G.sE)] : [b, c(G.d1), c(G.d2), c(G.d3), [G.sE[0] + 62, G.d3[1] + 12], o(G.sE)], sH: [b, c(G.d1), c(G.d2), c(G.d3), ...(D ? [] : [[G.d3[0] - 24, G.d3[1] + 44]]), o(G.sH)] }; };
  const trOrtak = (S, i) => {
    const D = S.dar, G = trG(D), H = (a) => !a.includes(i);
    let s = D ? '' : dk(0, G.amb[1] + 2, 122, 7, 2, v('asfalt'));
    if (D) s += dk(0, G.amb[1] + 1, 120, 6, 2, v('asfalt'));
    s += gr(G.amb[0], G.amb[1] + 2, `<g transform="scale(-1 1)">${ambulans(0, false)}</g>`);
    const ok = (P, a, ad, y) => S.ok(P, { w: 2.4, renk: H(a) ? 'line' : 'ink' }) + (ad ? S.t(y[0], y[1], ad, { c: 'b k', a: y[2] || 'middle' }) : '');
    const { d1, d2, d3, hw, hh, kir, yes, sE, sH } = G;
    if (D) s += ok([[d1[0], G.amb[1] + 10], [d1[0], d1[1] - hh - 3]], [0, 1, 2, 3]) + ok([[d1[0] + hw, d1[1]], [kir[0] - 3, d1[1]]], [0, 3], 'Sí', [244, d1[1] - 11]) + ok([[d1[0], d1[1] + hh], [d1[0], d2[1] - hh - 3]], [1, 2, 3], 'No', [d1[0] + 8, d1[1] + hh + 20, 'start'])
      + ok([[d2[0] + hw, d2[1]], [yes[0] - 3, d2[1]]], [1, 3], 'No', [244, d2[1] - 11]) + ok([[d2[0], d2[1] + hh], [d2[0], d3[1] - 60]], [1, 2, 3], 'Sí', [d2[0] + 28, d2[1] + hh + 18, 'start']) + ok([[d3[0] + hw, d3[1]], [sE[0] - 3, d3[1]]], [2, 3], 'Sí', [244, d3[1] - 11]) + ok([[d3[0], d3[1] + 57], [d3[0], sH[1] - 3]], [2, 3], 'No', [d3[0] + 8, d3[1] + 77, 'start']);
    else s += ok([[112, d1[1]], [d1[0] - hw - 3, d1[1]]], [0, 1, 2, 3]) + ok([[d1[0] + hw, d1[1]], [kir[0] - 3, d1[1]]], [0, 3], 'Sí', [412, d1[1] - 9]) + ok([[d1[0], d1[1] + hh], [d1[0], d2[1] - hh - 3]], [1, 2, 3], 'No', [d1[0] + 8, d1[1] + hh + 28, 'start'])
      + ok([[d2[0] - hw, d2[1]], [yes[0] + yes[2] + 3, d2[1]]], [1, 3]) + S.t(125, d2[1] - 11, 'No', { a: 'middle', c: 'b k' }) + ok([[d2[0] + hw, d2[1]], [d3[0] - hw + 1, d2[1]]], [1, 2, 3]) + S.t(356, d2[1] - 34, 'Sí', { a: 'middle', c: 'b k' }) + ok([[d3[0] + hw, d3[1]], [sE[0] + 62, d3[1]], [sE[0] + 62, sE[1] - 3]], [2, 3], 'Sí', [sE[0] + 70, d3[1] + 50, 'start']) + ok([[d3[0] - 24, d3[1] + 44], [d3[0] - 24, sH[1] - 3]], [2, 3], 'No', [d3[0] - 32, d3[1] + 70, 'end']);
    s += elmas(S, d1, hw, hh, ['¿Hay riesgo vital', 'inmediato?'], '', false) + elmas(S, d2, hw, hh, ['¿Puede llegar', 'a ser urgente?'], '', H([1, 2, 3])) + elmas(S, d3, hw, 57, ['¿Se prevé', 'manejo de vía aérea', 'o sedación?'], 'warn', H([1, 2, 3]));
    s += alanC(S, kir, 'crit', 'K', 'Rojo', H([0, 3])) + alanC(S, yes, 'ok', 'Y', 'Verde', H([1, 3])) + alanC(S, sE, 'warn', 'S', 'Amarillo', H([2, 3])) + alanC(S, sH, 'warn', 'S', 'Amarillo', H([2, 3]));
    const c = [sE[0] + sE[2] / 2, sE[1] + sE[3]];
    s += op(H([2, 3]) ? 0.6 : 1, S.t(c[0], c[1] + 17, ['Anestesia o', 'UCI'], { a: 'middle', c: 'k', lh: 16 }) + S.t(sH[0] + sH[2] / 2, sH[1] + sH[3] + 17, 'Vigilancia en amarillo', { a: 'middle', c: 'k' }));
    return s;
  };
  const trHasta = (S, d, u, renk) => { const D = S.dar, G = trG(D), P = trYol(G, D)[d]; if (u <= 0) return ''; const q = S.boyunca(P, u); const var1 = u >= 0.97;
    return gr(q[0], q[1] + 2, sedye(`var(--${renk})`), 1) + (d === 'sE' && var1 ? isaret(G.sE[0] + G.sE[2] - 16, G.sE[1] + 22, 0.95) + gr(G.sE[0] + G.sE[2] - 24, G.sE[1] + 50, BM(), 0.62) : ''); };
  const tu = (t, b, e, d) => gec(b, e, Math.min(t, d));
  VIZ.rs04a_triyaj = (el) => SEKIL.adim(el, {
    baslik: 'Flujo de triaje de tres colores', vb: [640, 450], vbDar: [380, 614], hareket: true, sure: 8, ortak: trOrtak,
    adimlar: [
      { ad: 'Rojo', metin: 'El rojo indica una lesión súbita que pone en peligro la vida.' + K(616), ciz: (S, t) => trHasta(S, 'kir', tu(t, 0.4, 3.6, 6), 'crit') },
      { ad: 'Verde o amarillo', metin: 'El verde indica un paciente no urgente; el amarillo, un paciente que puede pasar a ser urgente.' + K(616), ciz: (S, t) => trHasta(S, 'yes', tu(t, 0.4, 3.6, 8), 'ok') + trHasta(S, 'sO', tu(t, 2.4, 5.6, 8), 'warn') },
      { ad: 'Médico junto al paciente amarillo', metin: 'A cada paciente de la categoría amarilla que pudiera necesitar manejo de la vía aérea o sedación se le asignó un residente de anestesiología en sus últimos años de formación o un médico en formación avanzada en cuidados intensivos.' + K(616), ciz: (S, t) => trHasta(S, 'sE', tu(t, 0.2, 4, 9), 'warn') + trHasta(S, 'sH', tu(t, 2.6, 6.4, 9), 'warn') },
      { ad: 'Tres pacientes a la vez', metin: 'Tres pacientes que llegan seguidos pasan por las mismas preguntas y se reparten en áreas distintas. El orden de las preguntas es el de este esquema; las definiciones de los colores proceden del libro.' + K(616), ciz: (S, t) => trHasta(S, 'kir', tu(t, 0.2, 3, 10), 'crit') + trHasta(S, 'yes', tu(t, 1.8, 5, 10), 'ok') + trHasta(S, 'sE', tu(t, 3.4, 7.6, 10), 'warn') }
    ]
  });

  /* ================= 9 · Mermi ================= */
  const KC = 'M8 78Q16 14 118 8Q222 2 294 44Q310 58 292 78Q246 96 204 130Q154 178 84 184Q20 182 8 132Z';
  const DM = [[[[168, 160], [152, 132], [138, 108]], 11, 1], [[[138, 108], [104, 96], [70, 98], [34, 112]], 7, 1], [[[138, 108], [124, 76], [96, 54], [62, 46]], 7, 1], [[[138, 108], [176, 88], [216, 74], [262, 60]], 7, 1], [[[104, 96], [92, 124], [74, 152]], 5, 1], [[[176, 88], [190, 108], [186, 124]], 4.5, 1], [[[150, 6], [156, 34], [148, 66], [118, 126], [100, 164]], 7, 0], [[[156, 34], [190, 44], [226, 40]], 5, 0], [[[150, 22], [116, 28], [84, 28]], 5, 0]].map(([p, w, a]) => [yol(p, 12), w, a]);
  const IZ = 92;
  const mermi = (tuf) => (tuf ? yo('M-20 -4H2Q16 -3.500 25 0Q16 3.500 2 4H-20Z', v('bakir'), v('kenar'), 1.2) + yo('M-12 -4V4', '', v('kenar'), 1) : yo('M-10 -6.500H2Q12 -6 12 0Q12 6 2 6.500H-10Z', v('bakir'), v('kenar'), 1.2) + yo('M-5 -6.500V6.500', '', v('kenar'), 1));
  const genis = (x, tuf, g) => (tuf ? g * (20 + 34 * Math.exp(-(((x - 150) / 95) ** 2)) + 5 * Math.sin(x / 7) + 4 * Math.sin(x / 3.7)) : 6 * g);
  VIZ.rs04a_mermi = (el) => SEKIL.sahne(el, {
    baslik: 'Trayectos de balas de baja y alta velocidad en el hígado', vb: [640, 300], vbDar: [380, 384], hareket: true, sure: 5, dongu: false,
    secenek: { id: 'm', ad: 'Bala', liste: [{ d: 'tab', ad: 'Pistola' }, { d: 'tuf', ad: 'Fusil de asalto' }] },
    ciz: (S, t, p) => {
      const D = S.dar, F = p.m === 'tuf', k = D ? 1.06 : 1.36, ox = D ? 26 : 34, oy = D ? 30 : 20;
      const u = F ? kis((t - 0.5) / 0.35, 0, 1) : kis((t - 0.5) / 2.4, 0, 1), bx = ara(-50, 345, u), ac = F ? gec(0.75, 1.8, t) : 1;
      const on = (x) => x < bx, ic = (q) => on(q[0]) && Math.abs(q[1] - IZ) < genis(q[0], F, ac);
      let g = `<clipPath id="rs04a-kc"><path d="${KC}"/></clipPath>`;
      g += yo(KC, v('kc'), v('kc2'), 2.6) + `<g clip-path="url(#rs04a-kc)">` + yo('M20 62Q60 22 132 20Q210 14 280 46', '', kr('white', 30, v('kc')), 9, 'opacity:.45') + Array.from({ length: 46 }, (_, i) => el2(10 + rast(i, 21) * 285, 12 + rast(i, 22) * 168, 3.4, 2.6, 'none', kr(v('kc2'), 40, v('kc')), 0.8)).join('');
      const uclar = [];
      DM.forEach(([P, w, a]) => { let par = []; const cik = () => { if (par.length > 1) g += cz(par, a ? kr(v('portal'), 60, 'black') : kr(v('ven'), 55, 'black'), w + 2.4) + cz(par, a ? v('portal') : v('ven'), w); par = []; };
        P.forEach((q, i) => { if (ic(q)) { if (par.length) uclar.push([par[par.length - 1], w]); cik(); } else { if (!par.length && i) uclar.push([q, w]); par.push(q); } }); cik(); });
      if (bx > 0) {
        const xs = []; for (let x = -4; x <= Math.min(bx, 310); x += 4) xs.push(x);
        if (xs.length > 1) {
          const zon = dd(xs.map((x) => [x, IZ - genis(x, F, ac)])) + xs.slice().reverse().map((x) => `L${N(x)} ${N(IZ + genis(x + 5, F, ac))}`).join('') + 'Z';
          g += yo(zon, F ? kr(v('kc2'), 62, 'black') : kr(v('kc2'), 50, 'black'), v('kc2'), F ? 2.6 : 1.4);
          if (F && ac > 0.3) {
            g += `<clipPath id="rs04a-zn"><path d="${zon}"/></clipPath><g clip-path="url(#rs04a-zn)">` + Array.from({ length: 34 }, (_, i) => { const x = 8 + rast(i, 31) * 285, r = 4 + rast(i, 33) * 8, y = IZ + (rast(i, 32) - 0.5) * 2 * genis(x, true, ac) * 0.92; return rot(x, y, rast(i, 34) * 180, yo(`M${N(-r)} ${N(-r * 0.3)}L${N(-r * 0.2)} ${N(-r * 0.8)}L${N(r)} ${N(-r * 0.2)}L${N(r * 0.5)} ${N(r * 0.7)}L${N(-r * 0.6)} ${N(r * 0.5)}Z`, i % 3 ? v('kc') : 'var(--crit-soft)', v('kc2'), 1)); }).join('') + '</g>';
            for (let i = 0; i < 15; i++) { const x = 18 + i * 18, y0 = genis(x, true, ac), y = i % 2 ? 1 : -1, L = ac * (12 + rast(i, 41) * 20); g += yo(`M${x} ${N(IZ + y * (y0 - 3))}l${N((rast(i, 42) - 0.5) * 12)} ${N(y * L * 0.45)}l${N((rast(i, 43) - 0.5) * 16)} ${N(y * L * 0.55)}`, '', kr(v('kc2'), 62, 'black'), 2.2); }
          }
        }
      }
      g += uclar.map(([q, w]) => el2(q[0], q[1], w * 0.62 + 1, w * 0.62 + 1, v('gece'), 'var(--crit)', 2)).join('') + '</g>' + yo(KC, '', v('kc2'), 2.6);
      if (F && t > 0.6 && t < 2.2) [0, 1, 2].forEach((i) => { const w = kis((t - 0.6 - i * 0.22) / 1, 0, 1); if (w > 0 && w < 1) g += op(1 - w, el2(152, IZ, 60 + w * 130, 14 + w * 84, 'none', 'var(--crit)', 3)); });
      const mx = u >= 1 ? 338 : bx;
      if (F && u > 0 && u < 1) g += yo(`M${N(mx - 110)} ${IZ}H${N(mx - 20)}`, '', kr(v('bakir'), 50, 'transparent'), 4);
      g += gr(mx, IZ, mermi(F), 0.82);
      let s = gr(ox + (D ? 4 : 14), oy, g, k);
      /* hız ve enerji göstergeleri */
      const V = F ? [0.94, 0.94] : [0.3, 0.22], bu = gec(0, 0.6, t);
      if (!D) { const x = 538; s += S.t(x + 34, 46, F ? 'Fusil' : 'Pistola', { a: 'middle', c: 'b' }) + gr(x + 34, 70, mermi(F), 1.7);
        V.forEach((d, i) => { const X = x + i * 54, h = 130; s += dk(X, 100, 18, h, 9, kr('var(--muted)', 20, PA), 'var(--line)', 1.2) + dk(X + 2, 100 + h - 2 - (h - 4) * d * bu, 14, (h - 4) * d * bu, 7, i ? 'var(--crit)' : 'var(--accent)'); });
        s += S.t(x + 9, 250, 'Velocidad', { a: 'middle', c: 'b k' }) + S.t(x + 63, 250, ['Energía', 'transferida'], { a: 'middle', c: 'b k', lh: 16 }) + S.t(ox + 20, 284, F ? 'Tejido aplastado y fragmentado en una zona amplia' : 'Trayecto ≈ ancho de la bala', { c: 'b k' });
      } else { s += S.t(190, 250, F ? 'Tejido aplastado y fragmentado en una zona amplia' : 'Trayecto ≈ ancho de la bala', { a: 'middle', c: 'b k' }) + gr(46, 314, mermi(F), 1.5) + S.t(46, 348, F ? 'Fusil' : 'Pistola', { a: 'middle', c: 'k' });
        V.forEach((d, i) => { const y = 296 + i * 42; s += S.t(104, y - 6, i ? 'Energía transferida' : 'Velocidad', { c: 'b k' }) + dk(104, y, 256, 14, 7, kr('var(--muted)', 20, PA), 'var(--line)', 1.2) + dk(106, y + 2, 252 * d * bu, 10, 5, i ? 'var(--crit)' : 'var(--accent)'); }); }
      return s;
    },
    metin: (p) => (p.m === 'tab' ? '<b>Pistola.</b> El trayecto de la laceración tiene aproximadamente el ancho de la bala.' + K(617) : '<b>Fusil de asalto.</b> La mayor velocidad y la mayor energía aplastan y fragmentan el tejido en una zona amplia alrededor del trayecto.' + K(617) + ' Planifique un acceso vascular adicional y pida pronto hemoderivados.' + K(617))
  });

  /* ================= 10 · Turnike ================= */
  VIZ.rs04a_turnike = (el) => SEKIL.sahne(el, {
    baslik: 'Apriete del torniquete y flujo arterial', vb: [640, 290], vbDar: [380, 300], hareket: true, sure: 40,
    param: [{ id: 's', ad: 'Apriete (esquemático)', min: 0, max: 100, adim: 5, deger: 45 }],
    ciz: (S, t, p) => {
      const D = S.dar, q = D ? 0.555 : 0.9, X = (x) => 8 + x * q, u = Math.min(1, p.s / 100), kap = p.s >= 100, ak = kap ? 0 : 1 - u * u, tX = 170, g = D ? 40 : 34;
      const eg = (P) => (x) => { let i = 0; while (i < P.length - 2 && x > P[i + 1][0]) i++; return ara(P[i][1], P[i + 1][1], gec(P[i][0], P[i + 1][0], x)); };
      const fU = eg([[0, 62], [170, 70], [330, 96], [380, 90], [440, 98], [610, 118]]), fL = eg([[0, 214], [170, 206], [330, 178], [390, 182], [460, 190], [610, 160]]);
      const pin = (x) => Math.exp(-(((x - tX) / g) ** 2)) * (3 + 17 * u);
      const ust = (x, d = 0) => fU(x) + d + pin(x) * (1 - d / 90), alt = (x, d = 0) => fL(x) - d - pin(x) * (1 - d / 90);
      const xs = []; for (let x = 0; x <= 610; x += 6) xs.push(x);
      const al = (a, b) => dd(xs.map((x) => [X(x), a(x)])) + xs.slice().reverse().map((x) => `L${N(X(x))} ${N(b(x))}`).join('') + 'Z';
      let s = yo(al((x) => ust(x), (x) => alt(x)), v('deri'), v('deri2'), 2) + yo(al((x) => ust(x, 5), (x) => alt(x, 5)), v('yag'), v('yag2'), 1) + yo(al((x) => ust(x, 15), (x) => alt(x, 15)), v('kas'), v('kas2'), 1.2);
      for (let i = 1; i < 7; i++) if (i !== 3) s += yo(dd(xs.filter((x) => x > 4 && x < 606).map((x) => [X(x), ara(ust(x, 15), alt(x, 15), i / 7)])), '', kr(v('kas2'), 45, v('kas')), 1.2);
      /* kemikler: femur, diz eklemi, tibia */
      const ky = (x) => ara(ust(x, 15), alt(x, 15), 0.34);
      const kem = (a, b, r) => { const z = []; for (let x = a; x <= b; x += 5) z.push(x); return yo(dd(z.map((x) => [X(x), ky(x) - r(x)])) + z.slice().reverse().map((x) => `L${N(X(x))} ${N(ky(x) + r(x))}`).join('') + 'Z', v('kemik'), v('kemik2'), 1.8) + yo(dd(z.filter((x) => x > a + 14 && x < b - 16).map((x) => [X(x), ky(x)])), '', kr(v('kemik2'), 45, v('kemik')), 7, 'opacity:.6'); };
      s += kem(-2, 348, (x) => 10 + 9 * gec(290, 336, x) - 4 * gec(338, 348, x)) + kem(358, 612, (x) => 16 - 7 * gec(364, 420, x) - 3 * gec(350, 356, 364 - x + 350)) + cz([ [X(348), ky(348) - 13], [X(351), ky(350)], [X(348), ky(348) + 13]], v('kikirdak'), 4) + cz([ [X(358), ky(358) - 12], [X(356), ky(356)], [X(358), ky(358) + 12]], v('kikirdak'), 4);
      /* arter */
      const ay = (x) => ara(ust(x, 15), alt(x, 15), 0.7), lu = (x) => 7.5 * (1 - u * Math.exp(-(((x - tX) / (g * 0.72)) ** 2))) * (x > tX ? 1 - 0.18 * u : 1 + 0.05 * Math.sin(t * 7)), yx = 486;
      const ax = [...xs.filter((x) => x <= yx + 70), tX].sort((a, b) => a - b), ab = (ek) => dd(ax.map((x) => [X(x), ay(x) - lu(x) - ek])) + ax.slice().reverse().map((x) => `L${N(X(x))} ${N(ay(x) + lu(x) + ek)}`).join('') + 'Z';
      s += yo(ab(3.2), v('akc'), v('arter2'), 1.6) + yo(ab(0), kap ? kr(v('arter'), 55, v('metal')) : v('arter'));
      const ayol = (a, b) => ax.filter((x) => x >= a && x <= b).map((x) => [X(x), ay(x)]), yy = [ [X(yx), ay(yx)], [X(yx + 10), alt(yx + 8, 12)], [X(yx + 12), alt(yx + 12) + 2]];
      s += S.akis(ayol(0, tX - 36), kap ? 0.3 : t, { renk: v('yag'), n: D ? 3 : 5, hiz: 0.5 * Math.max(ak, 0.15), r: 2.6 });
      /* yara */
      s += yo(`M${N(X(yx - 12))} ${N(alt(yx - 12) + 1)}L${N(X(yx + 2))} ${N(ay(yx) + 6)}L${N(X(yx + 14))} ${N(ay(yx) + 5)}L${N(X(yx + 32))} ${N(alt(yx + 32) + 1)}Z`, kr(v('kas2'), 70, 'black'), v('deri2'), 1.6);
      if (ak > 0) { s += S.akis([...ayol(tX - 30, yx), ...yy], t, { renk: v('yag'), n: Math.max(2, Math.round(ak * (D ? 8 : 12))), hiz: 0.12 + 0.3 * ak, r: 2.6 });
        const nd = Math.ceil(ak * 7); for (let i = 0; i < nd; i++) { const w = (t * 0.9 + i / nd) % 1, x = X(yx + 10) + (rast(i, 51) - 0.5) * 14, y = alt(yx + 10) + 4 + w * w * 46; s += yo(`M${N(x)} ${N(y - 6)}Q${N(x - 4.5)} ${N(y + 2)} ${N(x)} ${N(y + 4)}Q${N(x + 4.5)} ${N(y + 2)} ${N(x)} ${N(y - 6)}Z`, v('arter'), v('arter2'), 0.8); }
        s += el2(X(yx + 10), alt(yx + 10) + 54, 10 + 22 * ak, 2 + 3 * ak, v('arter'), v('arter2'), 1); }
      /* turnike: bant + çevirme çubuğu + klips */
      const b0 = X(tX) - 17, b1 = X(tX) + 17, yu = ust(tX) - 1, ya = alt(tX) + 1;
      s += yo(`M${b0} ${N(yu - 5)}Q${X(tX)} ${N(yu - 8)} ${b1} ${N(yu - 5)}V${N(yu + 5)}Q${X(tX)} ${N(yu + 2)} ${b0} ${N(yu + 5)}ZM${b0} ${N(ya - 5)}Q${X(tX)} ${N(ya - 2)} ${b1} ${N(ya - 5)}V${N(ya + 5)}Q${X(tX)} ${N(ya + 8)} ${b0} ${N(ya + 5)}Z`, v('lastik'), v('kenar'), 1.4) + yo(`M${b0 + 1} ${N(yu)}V${N(ya)}M${b1 - 1} ${N(yu)}V${N(ya)}`, '', kr(v('lastik'), 60, 'transparent'), 2, 'stroke-dasharray:3 4');
      const cy = yu - 16; s += dk(X(tX) - 11, cy + 2, 22, 10, 3, v('metal2'), v('kenar'), 1.4) + rot(X(tX), cy, (p.s * 7.2) % 180 - 14, dk(-30, -4, 60, 8, 4, v('metal'), v('kenar'), 1.6) + yo('M-22 -4V4M-17 -4V4M17 -4V4M22 -4V4', '', v('kenar'), 1)) + el2(X(tX), cy, 5, 5, v('lastik'), v('kenar'), 1.4);
      if (u > 0.15) { const b = 6 + 12 * u; s += S.ok([[b0 - 16, yu - 8 - b], [b0 - 16, yu + 2]], { renk: 'ink', w: 2.4 }) + S.ok([[b0 - 16, ya + 8 + b], [b0 - 16, ya - 2]], { renk: 'ink', w: 2.4 }); }
      /* etiketler */
      s += S.t(X(tX) + 34, 44, 'Torniquete', { c: 'b k' }) + S.t(X(250), ky(250) + 5, 'Fémur', { a: 'middle', c: 'k' }) + S.t(X(300), ay(300) + (D ? 48 : 46), 'Arteria', { a: 'middle', c: 'b k', renk: 'crit' }) + S.cizgi([ [X(300), ay(300) + 34], [X(300), ay(300) + 9]], { w: 1.4 }) + S.t(X(yx + 10), ust(yx) - 10, 'Herida', { a: 'middle', c: 'b k' });
      /* distal akım çubuğu */
      const cx = D ? 354 : 590, h = D ? 150 : 160, y0 = D ? 62 : 58;
      s += dk(cx, y0, 18, h, 9, kr('var(--muted)', 20, PA), 'var(--line)', 1.2) + (ak > 0 ? dk(cx + 2, y0 + h - 2 - (h - 4) * ak, 14, (h - 4) * ak, 7, 'var(--crit)') : '') + S.t(D ? 376 : cx + 9, y0 + h + 20, D ? ['Flujo', 'arterial', 'distal'] : ['Flujo arterial', 'distal'], { a: D ? 'end' : 'middle', c: 'b k', lh: 16 });
      return s + S.rozet(D ? 296 : 440, 24, kap ? 'Arteria ocluida' : 'Sigue sangrando', { dolgu: kap ? 'ok-soft' : 'crit-soft', renk: kap ? 'ok' : 'crit', yazi: 'ink', w: 126 });
    },
    metin: (p) => (p.s >= 100 ? '<b>Arteria ocluida.</b> Compruébelo en cada torniquete a la llegada del paciente.' + K(618) : '<b>Arteria permeable, la hemorragia continúa.</b> Así estaban muchos de los torniquetes colocados en Boston.' + K(618))
  });
})();
