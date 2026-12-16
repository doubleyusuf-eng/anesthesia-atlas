(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K = (s) => ` [[K8 C2 s. ${s}]]`;
  const N = (v) => Math.round(v * 10) / 10;
  const v = (n) => `var(--rs03-${n})`;
  const kr = (a, n, b) => `color-mix(in srgb, ${a} ${n}%, ${b})`;
  const kis = (x, a, b) => Math.max(a, Math.min(b, x));
  const gec = (a, b, x) => { const u = kis((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const ara = (a, b, u) => a + (b - a) * u;
  /* ham çizim parçaları: renkler rs03.css değişkenlerinden */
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

  /* EKG tek atım: u 0..1, mV benzeri birim */
  const gau = (u, c, w) => Math.exp(-(((u - c) / w) ** 2));
  const plato = (u, a, b, k) => 1 / (1 + Math.exp(-(u - a) / k)) - 1 / (1 + Math.exp(-(u - b) / k));
  const ekgY = (u, o = {}) => {
    const c = 0.3 + (o.pr || 0), q = o.qrs || 1, T = c + 0.24 + (o.qt || 0) + (q - 1) * 0.02;
    let y = (o.p ?? 1) * 0.14 * gau(u, 0.17, 0.026) - 0.12 * gau(u, c - 0.024 * q, 0.009 * q) + gau(u, c, 0.012 * q) - 0.26 * gau(u, c + 0.027 * q, 0.011 * q) + (o.t ?? 0.3) * gau(u, T, o.tw || 0.045) + (o.u || 0) * gau(u, T + 0.14, 0.028);
    if (o.stUp) y += o.stUp * plato(u, c + 0.02, T, 0.012);
    if (o.kepce && u > c + 0.035 && u < T) y -= 0.24 * Math.sin(Math.PI * (u - c - 0.035) / (T - c - 0.035));
    return y;
  };
  const izgara = (x, y, w, h, b) => {
    let i = '', k = '';
    for (let a = 0; a <= w + 0.1; a += b) ((Math.round(a / b) % 5) ? (i += `M${N(x + a)} ${y}v${h}`) : (k += `M${N(x + a)} ${y}v${h}`));
    for (let a = 0; a <= h + 0.1; a += b) ((Math.round(a / b) % 5) ? (i += `M${x} ${N(y + a)}h${w}`) : (k += `M${x} ${N(y + a)}h${w}`));
    return dk(x, y, w, h, 4, kr('var(--crit)', 5, 'var(--paper)'), kr('var(--crit)', 40, 'var(--paper)'), 1.2) + yo(i, '', kr('var(--crit)', 16, 'var(--paper)'), 0.6) + yo(k, '', kr('var(--crit)', 34, 'var(--paper)'), 0.9);
  };
  const orne = (x0, x1, f, ad = 1.5) => { const o = []; for (let x = x0; x <= x1; x += ad) o.push([x, f(x)]); return o; };

  /* ---------- araçlar ve yapılar (başlangıç noktası: zemin, orta) ---------- */
  const teker = (x, t) => el2(x, -8, 8.5, 8.5, v('lastik'), v('gece'), 1) + el2(x, -8, 4.6, 4.6, v('metal'), v('metal2'), 1) + `<g transform="rotate(${N((t || 0) * 320 % 360)} ${x} -8)">${yo(`M${x - 4} -8h8M${x} -12v8`, '', v('metal2'), 1)}</g>`;
  const ambulans = (t, git) => el2(0, 1, 46, 3.5, v('gece'), '', 0, 'opacity:.18')
    + yo('M-45 -11V-46Q-45 -52 -39 -52H9Q14 -52 14 -46V-11Z', v('beyaz'), v('kenar'), 1.6)
    + yo('M14 -43H25Q30 -43 33 -37L39 -26Q45 -24 45 -18V-11H14Z', v('beyaz'), v('kenar'), 1.6)
    + yo('M18 -39H24.500Q28 -39 30 -35L34.500 -26H18Z', v('cam'), v('kenar'), 1)
    + dk(-45, -24, 59, 6, 0, v('kirmizi')) + yo('M14 -24H40L44 -18H14Z', v('kirmizi'))
    + dk(-38, -47, 16, 11, 2, v('cam'), v('kenar'), 1) + yo('M-18 -50V-12M14 -43V-12M2 -50V-12', '', v('metal2'), 1)
    + arti(-8, -37, 6.5, v('kirmizi')) + dk(40, -20, 4, 4, 1, v('sinir')) + dk(-46, -14, 93, 4, 2, v('metal2'))
    + dk(-2, -57, 13, 5, 2, git && (t * 3) % 1 < 0.5 ? v('mavi') : v('cam'), v('kenar'), 1) + teker(-27, git ? t : 0) + teker(28, git ? t : 0);
  const hekimArac = (t, git) => el2(0, 1, 34, 3, v('gece'), '', 0, 'opacity:.18')
    + yo('M-34 -10V-19Q-34 -23 -29 -24L-20 -36Q-18 -38 -14 -38H8Q12 -38 15 -35L23 -25L31 -22Q35 -21 35 -16V-10Z', v('hekim'), v('kenar'), 1.6)
    + yo('M-25 -24L-17 -34H-4V-24Z', v('cam'), v('kenar'), 1) + yo('M0 -34H8Q10 -34 12 -32L19 -24H0Z', v('cam'), v('kenar'), 1)
    + dk(-34, -18, 69, 4, 0, v('beyaz')) + yo('M-2 -36V-11M-22 -24V-11', '', v('kenar'), 1) + dk(30, -20, 4, 3, 1, v('sinir'))
    + dk(-8, -43, 11, 5, 2, git && (t * 3) % 1 < 0.5 ? v('mavi') : v('cam'), v('kenar'), 1) + teker(-21, git ? t : 0) + teker(21, git ? t : 0);
  const helikopter = (t, don) => {
    const w = don ? 52 * (0.35 + 0.65 * Math.abs(Math.cos(t * 17))) : 52;
    return yo('M-14 -28L-58 -36L-64 -46H-57L-50 -39L-12 -40Z', v('kirmizi'), v('kenar'), 1.4) + `<g transform="rotate(${N(don ? t * 900 % 360 : 20)} -59 -41)">${yo('M-59 -50V-32M-68 -41H-50', '', v('kenar'), 2)}</g>`
      + yo('M-18 -14Q-24 -20 -20 -34Q-16 -44 0 -45H12Q28 -44 37 -28Q41 -20 34 -14Q28 -11 10 -11H-8Z', v('kirmizi'), v('kenar'), 1.6)
      + yo('M14 -42Q27 -40 34 -27H14Z', v('cam'), v('kenar'), 1) + dk(-5, -38, 15, 12, 2, v('cam'), v('kenar'), 1) + yo('M-19 -24H36', '', v('beyaz'), 3) + arti(-13, -33, 4.5, v('beyaz'))
      + yo('M-6 -11L-9 -2M18 -11L21 -2M-22 -2H30Q35 -2 37 -6', '', v('kenar'), 2.4) + dk(0, -53, 5, 9, 1, v('metal2'), v('kenar'), 1)
      + el2(2.5, -54, w, 2.2, don ? kr(v('metal2'), 55, 'transparent') : v('metal2'), v('kenar'), 1);
  };
  const kazaArac = () => el2(0, 1, 36, 3, v('gece'), '', 0, 'opacity:.18') + dk(37, -74, 6, 74, 1, v('metal2'), v('kenar'), 1.2) + yo('M40 -72Q40 -80 28 -80H20', '', v('kenar'), 3)
    + yo('M-36 -10V-20Q-36 -24 -30 -25L-21 -37H4Q8 -37 11 -33L17 -25L24 -28L29 -22L26 -18L33 -15L30 -10Z', v('mavi'), v('kenar'), 1.6)
    + yo('M-26 -25L-18 -34H-6V-25Z', v('cam'), v('kenar'), 1) + yo('M-2 -34H4L11 -25H-2Z', v('cam'), v('kenar'), 1) + yo('M1 -33L4 -29L2 -27L6 -25M5 -31L9 -28', '', v('beyaz'), 1.2)
    + yo('M16 -25L20 -19L17 -15M-4 -34V-11M30 -30L34 -35M33 -26L39 -28', '', v('kenar'), 1.2) + teker(-22) + gr(20, 1, teker(0), 0.94);
  const sedye = () => yo('M-17 -14L12 -3M12 -14L-17 -3', '', v('metal2'), 2.4) + el2(-17, -3, 3, 3, v('lastik'), v('metal'), 1) + el2(13, -3, 3, 3, v('lastik'), v('metal'), 1)
    + dk(-25, -19, 46, 5, 2, v('hekim'), v('kenar'), 1.2) + yo('M-24 -19L-21 -31Q-20 -34 -16 -32L-8 -19Z', v('hekim'), v('kenar'), 1.2) + yo('M-12 -20Q-8 -28 4 -27Q16 -27 21 -20Z', v('cam'), v('kenar'), 1.2) + yo('M-2 -27V-19M11 -27V-19', '', v('gece'), 2);
  const hastane = () => {
    let p = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) if (j !== 0 || (i !== 1 && i !== 2)) p += dk(-36 + i * 19.5, -78 + j * 17, 12, 10, 1, v('cam'), v('kenar'), 0.8);
    return dk(-44, -84, 88, 84, 2, v('beyaz'), v('kenar'), 1.8) + dk(-48, -88, 96, 6, 1, v('metal'), v('kenar'), 1.2) + p + dk(-15, -106, 30, 37, 3, v('beyaz'), v('kenar'), 1.4) + arti(0, -88, 10, v('kirmizi'))
      + dk(-20, -25, 40, 25, 1, v('cam'), v('kenar'), 1.2) + yo('M0 -25V0M-10 -25V0M10 -25V0', '', v('kenar'), 1) + yo('M-30 -25H30L25 -32H-25Z', v('kirmizi'), v('kenar'), 1);
  };
  const agac = () => dk(-2, -16, 4, 16, 1, v('deri2')) + yo('M0 -46C-14 -46 -16 -32 -13 -27C-18 -18 -8 -12 0 -14C10 -11 18 -19 13 -27C16 -36 11 -46 0 -46Z', v('yaprak'), kr(v('yaprak'), 70, 'black'), 1.2);
  const yolCiz = (w, z) => dk(0, z - 2, w, 22, 0, v('asfalt')) + yo(`M6 ${z + 11}H${w - 6}`, '', v('beyaz'), 2, 'stroke-dasharray:14 12') + yo(`M0 ${z - 2}H${w}`, '', v('metal'), 2);
  const canta = () => yo('M-9 -22Q-9 -29 0 -29Q9 -29 9 -22', '', v('kenar'), 2.6) + dk(-20, -23, 40, 25, 5, v('mavi'), v('kenar'), 1.6) + yo('M-20 -14H20M-12 -23V2M12 -23V2', '', v('beyaz'), 1.4) + arti(0, -6, 6, v('beyaz'));
  const stetoskop = () => yo('M-13 -30Q-17 -12 -5 -10Q7 -12 3 -30M-5 -10V-5Q-5 4 6 4Q16 4 16 -8', '', v('kenar'), 4.6) + yo('M-13 -30Q-17 -12 -5 -10Q7 -12 3 -30M-5 -10V-5Q-5 4 6 4Q16 4 16 -8', '', v('hekim'), 2.4)
    + yo('M-13 -31L-9 -34M3 -31L-1 -34', '', v('metal2'), 3) + el2(16, -13, 6.5, 6.5, v('metal'), v('kenar'), 1.6) + el2(16, -13, 3, 3, v('beyaz'), v('metal2'), 1);

  VIZ.rs03_model = (el) => SEKIL.sahne(el, {
    baslik: 'De la llamada de emergencia al hospital', vb: [640, 300], vbDar: [360, 320], hareket: true, sure: 11,
    secenek: { id: 'm', ad: 'Sistema', liste: [{ d: 'tek', ad: 'Un nivel (EE. UU.)' }, { d: 'iki', ad: 'Dos niveles (ejemplo europeo)' }, { d: 'heli', ad: 'Equipo de helicóptero' }] },
    ciz: (S, t, p) => {
      const D = S.dar, w = S.w, z = 205, s = D ? 0.82 : 1, xH = w - (D ? 46 : 80), xA = D ? 148 : 235, xB = D ? 211 : 325, xK = D ? 34 : 62, xS = D ? 92 : 152;
      let o = yo(`M0 ${z}V150Q${w * 0.2} 118 ${w * 0.42} 146T${w} 128V${z}Z`, kr(v('yaprak'), 22, 'var(--paper)')) + [0.36, 0.5, 0.62, 0.7].map((q, i) => gr(w * q, z - 2, agac(), (D ? 0.7 : 0.95) - (i % 2) * 0.15)).join('') + yolCiz(w, z);
      const don = p.m === 'iki' ? 7.6 : 6.8, hazir = p.m === 'heli' ? 4.9 : 4.4;
      const cagri = t < 1.7;
      /* arama: telefondan istasyona */
      const tx = xK + 8, ty = 40, vx = xH, vy = z - 112 * s;
      const hava = yol([[tx + 20, ty + 10], [w * 0.5, 22], [vx, vy]]);
      o += op(cagri ? 1 : 0.25, yo(dd(hava), '', 'var(--accent)', 2, 'stroke-dasharray:3 7') + (cagri ? S.akis(hava, t, { n: 3, hiz: 0.6 }) : '')) + dk(tx - 17, ty - 28, 34, 58, 6, v('gece'), v('kenar'), 1.6) + dk(tx - 13, ty - 22, 26, 42, 2, v('beyaz')) + el2(tx, ty + 25, 2.2, 2.2, v('metal')) + `<text x="${tx}" y="${ty + 5}" text-anchor="middle" style="font:700 13px system-ui,sans-serif;fill:${v('kirmizi')};stroke:none">${p.m === 'tek' ? '911' : '112'}</text>`;
      o += gr(xK, z + 2, kazaArac(), s) + (t < don ? gr(xS, z + 6, sedye(), s) + S.t(xS, z - (D ? 40 : 46), 'Paciente', { a: 'middle', c: 'b k' }) : '');
      const git = (x, t0, t1, d0, d1) => (t < don + d0 ? ara(xH, x, gec(t0, t1, t)) : ara(x, xH, gec(don + d0, don + d1, t)));
      const arac = (fn, x, t0, t1, d0, d1) => { const X = git(x, t0, t1, d0, d1), h = (t > t0 && t < t1) || (t > don + d0 && t < don + d1); return gr(X, z + 12, fn(t, h), t < don + d0 ? -s : s, s); };
      if (p.m === 'iki') o += arac(hekimArac, xB, 2.9, 5.6, 0.5, 3);
      if (p.m !== 'heli') o += arac(ambulans, xA, 1.6, 4.4, 0, 2.6);
      o += gr(xH, z + 2, hastane(), s);
      if (p.m === 'heli') {
        const ucus = yol([[xH, z - 108 * s], [ara(xA, xH, 0.6), 100], [xA + 20, 122], [xA + 10, z + 10]]), u = t < don ? gec(1.6, 4.9, t) : 1 - gec(don, don + 3.2, t), q = S.boyunca(ucus, u);
        o += gr(q[0], q[1], helikopter(t, t > 1.2 && !(t > 5.4 && t < 6.2)), t < don ? -s : s, s);
        if (t > don) { const bx = kis(q[0], 70, w - 70); o += S.rozet(bx, Math.max(16, q[1] - 78 * s), 'La reanimación continúa', { w: 142 }); }
      }
      /* hasta başındaki ekip */
      const par = t > hazir, hek = p.m === 'iki' ? t > 5.6 : p.m === 'heli' && par, y = 272;
      o += S.t(D ? 12 : 20, D ? 250 : 268, 'Junto al paciente:', { c: 'b k' });
      const x1 = D ? 40 : 190, x2 = D ? 210 : 380, yy = D ? 296 : y;
      o += op(par ? 1 : 0.22, gr(x1, yy, canta(), 1) + S.t(x1 + 30, yy - 6, 'Paramédico', { c: 'b k' }));
      if (p.m !== 'tek') o += op(hek ? 1 : 0.22, gr(x2, yy, stetoskop(), 1) + S.t(x2 + 30, yy - 6, 'Médico', { c: 'b k' }));
      return o;
    },
    metin: (p) => ({
      tek: 'En el sistema de un nivel, los paramédicos atienden a todos los pacientes.' + K(596),
      iki: 'En el sistema de dos niveles, el médico del servicio de emergencias dirige la atención del paciente que necesita soporte vital avanzado.' + K(596),
      heli: 'El equipo mixto de médico y paramédico en helicóptero es frecuente fuera de EE. UU. La reanimación va hasta el paciente y continúa durante el traslado.' + K(597)
    })[p.m]
  });

  /* ---------- nabız ---------- */
  const nabizF = (u) => gau(u, 0.2, 0.075) + 0.42 * gau(u, 0.4, 0.09) + 0.12 * gau(u, 0.56, 0.06);
  VIZ.rs03_nabiz = (el) => SEKIL.sahne(el, {
    baslik: 'Localización del pulso y presión sistólica', vb: [640, 350], vbDar: [360, 600], hareket: true,
    secenek: { id: 'k', ad: 'Traumatismo craneal', liste: [{ d: 'yok', ad: 'Sin traumatismo craneal' }, { d: 'var', ad: 'Presente o sospechado' }] },
    param: [{ id: 'b', ad: 'Presión sistólica', min: 50, max: 130, adim: 5, deger: 75, birim: 'mmHg' }],
    ciz: (S, t, p) => {
      const D = S.dar, kar = p.b >= 70 ? 1 : 0, rad = p.b >= 90 ? 1 : p.b >= 80 ? 0.4 : 0, vur = nabizF((t * 1.25) % 1);
      const arter = (pts, w, g) => op(g ? 0.45 + 0.55 * g : 0.35, boru([[pts, w * (1 + 0.3 * vur * g)]], g ? v('arter2') : v('metal2'), g ? v('arter') : v('metal')));
      /* boyun: larinks, trakea, kas, karotis */
      let a = dk(0, 0, 170, 205, 16, kr(v('deri'), 60, 'var(--paper)'), v('deri2'), 1.4);
      a += yo('M2 60Q22 120 60 204H2Z', v('kas'), v('kas2'), 1.2) + yo('M168 60Q148 120 110 204H168Z', v('kas'), v('kas2'), 1.2) + yo('M8 90Q24 140 46 202M6 130Q16 165 28 202M162 90Q146 140 124 202M164 130Q154 165 142 202', '', v('kas2'), 1, 'opacity:.6');
      a += boru([[yol([[30, 4], [34, 70], [44, 140], [52, 203]]), 12], [yol([[140, 4], [136, 70], [126, 140], [118, 203]]), 12]], kr(v('ven'), 70, 'black'), v('ven'));
      for (let i = 0; i < 7; i++) a += dk(70, 96 + i * 15.5, 30, 10.500, 5, v('kikirdak'), v('kenar'), 1.1);
      a += yo('M62 34Q60 14 66 10L73 30Q85 40 97 30L104 10Q110 14 108 34L105 66Q85 78 65 66Z', v('kikirdak'), v('kenar'), 1.4) + yo('M85 37V70', '', v('kenar'), 1.2) + yo('M69 78Q85 86 101 78L100 91Q85 96 70 91Z', v('kikirdak'), v('kenar'), 1.3);
      a += yo('M62 100Q50 112 54 138Q62 148 70 134H100Q108 148 116 138Q120 112 108 100Q100 106 98 120H72Q70 106 62 100Z', kr(v('kas2'), 60, v('akc')), v('kas2'), 1.2);
      const ka = (m) => [yol([[85 + m * 33, 203], [85 + m * 36, 130], [85 + m * 36, 66]]), yol([[85 + m * 36, 72], [85 + m * 42, 44], [85 + m * 38, 4]]), yol([[85 + m * 36, 72], [85 + m * 29, 40], [85 + m * 24, 4]])];
      [-1, 1].forEach((m) => { const L = ka(m), W = 11 * (1 + 0.3 * vur * kar); a += op(kar ? 1 : 0.4, boru([[L[0], W], [L[1], W * 0.7], [L[2], W * 0.6]], kar ? v('arter2') : v('metal2'), kar ? v('arter') : v('metal'))); });
      /* bilek: ön kol kemikleri, karpal kemikler, tendonlar, radyal arter */
      let b = dk(0, 0, 170, 205, 16, kr(v('deri'), 60, 'var(--paper)'), v('deri2'), 1.4);
      b += yo('M44 0L42 60Q40 92 30 112Q26 126 34 130Q56 122 84 130Q90 122 84 106Q70 84 66 50L64 0Z', v('kemik'), v('kemik2'), 1.4) + yo('M108 0L110 70Q108 96 100 110Q98 122 110 124Q122 128 128 114Q130 100 124 84L122 0Z', v('kemik'), v('kemik2'), 1.4);
      [[46, 146, 17, 12], [74, 144, 14, 12], [100, 144, 13, 11], [121, 142, 9, 9], [34, 171, 12, 10], [56, 173, 11, 9], [80, 174, 13, 14], [108, 172, 13, 12]].forEach((q) => { b += el2(q[0], q[1], q[2], q[3], v('kemik'), v('kemik2'), 1.3); });
      [34, 62, 88, 114].forEach((x) => { b += dk(x - 8, 190, 16, 22, 5, v('kemik'), v('kemik2'), 1.3); });
            [74, 86, 97].forEach((x, i) => { b += yo(dd(yol([[x, 0], [x + 1, 80], [x - 2 + i * 3, 150], [x - 8 + i * 9, 204]])), '', kr(v('kemik2'), 55, 'white'), 5.5, 'opacity:.85') + yo(dd(yol([[x, 0], [x + 1, 80], [x - 2 + i * 3, 150], [x - 8 + i * 9, 204]])), '', v('kemik2'), 0.8); });
      b += arter(yol([[140, 0], [136, 70], [132, 130], [124, 168], [100, 188]]), 6, rad) + arter(yol([[54, 0], [46, 60], [38, 104], [26, 132], [24, 160], [40, 186]]), 9, rad);
      const dalga = (x, y, g, r) => dk(x, y, 170, 48, 6, v('ekran'), v('kenar'), 1.2) + yo(dd(orne(x + 6, x + 164, (q) => y + 40 - 30 * g * nabizF((((q - x) / 64 - t * 1.25) % 1 + 1) % 1))), '', r, 2.2);
      const durum = (x, y, g) => S.t(x, y, g === 1 ? 'en el umbral o más' : g ? 'rango del umbral' : 'inferior al umbral', { a: 'middle', c: 'b', renk: g === 1 ? 'ok' : g ? 'warn' : 'crit' });
      const bx = D ? 188 : 206, x0 = D ? 2 : 10;
      let o = S.t(x0 + 85, 18, 'Cuello: carotídeo', { a: 'middle', c: 'b k' }) + S.t(bx + 85, 18, 'Muñeca: radial', { a: 'middle', c: 'b k' }) + '<defs><clipPath id="rs03-pan"><rect x="0" y="0" width="170" height="205" rx="16"/></clipPath></defs>' + [[x0, a], [bx, b]].map((q) => gr(q[0], 28, `<g clip-path="url(#rs03-pan)">${q[1]}</g>` + dk(0, 0, 170, 205, 16, '', v('deri2'), 1.4))).join('') + dalga(x0, 246, kar, v('arter')) + dalga(bx, 246, rad, v('arter')) + durum(x0 + 85, 316, kar) + durum(bx + 85, 316, rad);
      /* cıvalı manometre */
      const my = D ? 350 : 20, mh = D ? 190 : 262, mx = D ? 120 : 462, Y = (q) => my + mh - ((q - 40) / 100) * mh;
      if (p.k === 'var') o += dk(mx - 46, Y(90), 190, Y(40) - Y(90), 6, 'var(--crit-soft)', '', 0);
      o += dk(mx - 14, my - 10, 28, mh + 20, 6, v('metal'), v('kenar'), 1.4) + dk(mx - 5, my - 4, 10, mh + 12, 5, v('beyaz'), v('metal2'), 1) + dk(mx - 4, Y(p.b) , 8, my + mh + 8 - Y(p.b), 3, v('metal2')) + el2(mx, Y(p.b), 4, 2, v('gece')) + dk(mx - 22, my + mh + 8, 44, 20, 5, v('metal'), v('kenar'), 1.4) + dk(mx - 16, my + mh + 13, 32, 10, 3, v('metal2'));
      for (let q = 40; q <= 140; q += 10) o += yo(`M${mx - 14} ${N(Y(q))}h${q % 20 ? -5 : -10}`, '', 'var(--ink)', 1.2) + (q % 20 ? '' : S.t(mx - 28, Y(q) + 5, q, { a: 'end', c: 'k' }));
      const isa = (q, ad, r) => yo(`M${mx + 16} ${N(Y(q))}h14`, '', `var(--${r})`, 2.6) + S.t(mx + 36, Y(q) + 5, ad, { c: 'b k', renk: r });
      o += dk(mx + 17, Y(90), 9, Y(80) - Y(90), 2, v('arter'), '', 0, 'opacity:.7') + S.t(mx + 36, Y(83.500) + 5, 'radial 80–90', { c: 'b k' }) + isa(70, 'carotídeo ≥70', 'ink');
      o += yo(`M${mx + 16} ${N(Y(90))}h116`, '', p.k === 'var' ? 'var(--crit)' : 'var(--ok)', 2.6) + S.t(mx + 36, Y(90) - 7, p.k === 'var' ? 'riesgo de hipotensión' : 'objetivo 90', { c: 'b k', renk: p.k === 'var' ? 'crit' : 'ok' });
      o += S.t(mx, my + mh + 46, `${p.b} mmHg`, { a: 'middle', c: 'b', renk: 'accent' });
      if (p.k === 'var' && p.b < 90) o += S.t(mx + 26, Y(52), ['en casos graves el riesgo', 'de muerte puede duplicarse'], { c: 'b k', renk: 'crit', lh: 16 });
      return o;
    },
    metin: (p) => {
      const n = 'Los valores aproximados de K8 son al menos 70 mmHg para el pulso carotídeo y 80–90 mmHg para el radial.';
      return n + K(598) + (p.k === 'yok' ? ' Si no hay traumatismo craneal, el objetivo de presión sistólica es de 90 mmHg.' : ' Si hay un traumatismo craneal o se sospecha, evite la hipotensión. En un caso grave, descender aunque sea una vez por debajo de 90 mmHg puede duplicar la mortalidad.') + K(599);
    }
  });

  /* ---------- kal ve oyna / vur ve kaç ---------- */
  VIZ.rs03_sure = (el) => SEKIL.sahne(el, {
    baslik: 'Tiempo en la escena y de traslado', vb: [640, 360], vbDar: [360, 370], hareket: true, sure: 11,
    param: [{ id: 'n', ad: 'Tiempo de traslado (de corto a largo)', min: 1, max: 10, adim: 1, deger: 4 }],
    ciz: (S, t, p) => {
      const D = S.dar, w = S.w, s = D ? 0.62 : 0.86, x0 = 14, W = w - 28, B = W / 15.6, T = Math.min(15.6, t * 1.5);
      const xs = D ? 86 : 130, xh = ara(D ? 190 : 270, w - (D ? 34 : 54), (p.n - 1) / 9);
      const sira = (y, ad, yer, bay) => {
        const g = y + 100, u = kis((T - yer) / p.n, 0, 1), vardi = yer + p.n;
        let o = S.t(x0, y + 14, ad, { c: 'b' }) + dk(0, g - 2, w, 12, 0, v('asfalt')) + yo(`M4 ${g + 4}H${w - 4}`, '', v('beyaz'), 1.2, 'stroke-dasharray:9 9');
        const na = Math.max(0, Math.round(p.n * 0.9) - 1); for (let i = 0; i < na; i++) o += gr(ara(xs + 34, xh - 46 * s, (i + 0.8) / (na + 0.6)), g - 2, agac(), s * (i % 2 ? 0.8 : 1));
        o += gr(D ? 26 : 40, g, kazaArac(), s) + gr(xh, g, hastane(), s) + gr(ara(xs, xh - 20 * s, u), g + 7, ambulans(t, u > 0 && u < 1), s);
        const by = y + 120, X = (q) => x0 + q * B, bh = 20;
        o += dk(X(0), by, yer * B, bh, 3, 'var(--accent)') + dk(X(yer), by, p.n * B, bh, 3, 'var(--c-basic)') + dk(X(vardi), by, (15.6 - vardi) * B, bh, 3, 'var(--ok)');
        let h = ''; for (let q = X(0) + 5; q < X(bay) - 1; q += 7) h += `M${N(q)} ${by + bh}L${N(Math.min(q + 7, X(bay)))} ${by}`;
        o += yo(h, '', 'var(--paper)', 1.6, 'opacity:.75');
        const fx = X(bay), son = fx > w * 0.6;
        o += yo(`M${N(fx)} ${by - 4}V${by + 40}`, '', 'var(--crit)', 2.4) + yo(`M${N(fx)} ${by + 26}l${son ? -14 : 14} 6l${son ? 14 : -14} 7Z`, 'var(--crit)') + S.t(fx + (son ? -19 : 19), by + 38, 'inicio del manejo avanzado', { c: 'b k', a: son ? 'end' : '', renk: 'crit' });
        return o + yo(`M${N(X(T))} ${by - 5}v${bh + 10}`, '', 'var(--ink)', 2.4) + el2(X(T), by - 6, 4, 4, 'var(--ink)');
      };
      const L = [['accent', 'escena'], ['c-basic', 'traslado'], ['ok', 'centro de trauma']]; let lx = x0, l = '';
      L.forEach(([r, ad]) => { l += dk(lx, S.h - 17, 14, 11, 2, `var(--${r})`) + S.t(lx + 19, S.h - 7, ad, { c: 'k' }); lx += 38 + ad.length * 7.6; });
      return sira(0, 'Quedarse y tratar', 4, 1) + sira(D ? 170 : 165, 'Cargar y correr', 1, 1 + p.n) + l;
    },
    metin: (p) => (p.n <= 3 ? 'Si el traslado es corto, prolongar la permanencia en el lugar puede retrasar la atención definitiva. En el enfoque de traslado rápido solo se hacen intervenciones urgentes que salvan la vida.' + K('597, 603')
      : p.n >= 8 ? 'A grandes distancias, como en Australia, dar pronto el tratamiento avanzado puede salvar la vida; «cargar y correr» retrasa ese tratamiento durante todo el trayecto.' + K(597)
        : 'En el caso intermedio, las dos prioridades se equilibran según la lesión, la competencia del equipo, el tiempo de traslado, los recursos y el entorno.' + K(603))
  });

  VIZ.rs03_kanama = (el) => SEKIL.cizim(el, {
    baslik: 'El método para detener la hemorragia depende de su localización', giris: 'Pulse un número o un nombre: la localización de la hemorragia determina el método.' + K(598),
    gorunumler: [{ ad: 'Control de la hemorragia', resim: '../img/resus/03-kanama.webp', en: 1024, boy: 683, noktalar: [
      { x: 582, y: 391, ad: 'Torniquete (CAT)', metin: 'Se usa en la hemorragia de una extremidad; el más habitual es el torniquete de aplicación en combate.' + K(598) + ' Bien colocado, reduce la pérdida de sangre durante el traslado y puede detener la hemorragia.' + K(604) },
      { x: 218, y: 350, ad: 'Presión directa con gasa', metin: 'En la herida abierta y profunda se usan presión directa, taponamiento profundo y nuevos productos hemostáticos.' + K(598) },
      { x: 107, y: 282, ad: 'Balón piloto del taponamiento nasal', metin: 'En la hemorragia maxilofacial mayor se puede aplicar un taponamiento o un balón dentro de la nariz.' + K(598) },
      { x: 157, y: 326, ad: 'Collarín rígido', metin: 'Inmoviliza la mandíbula en la hemorragia maxilofacial.' + K(598) }
    ] }]
  });

  /* ---------- REBOA ---------- */
  VIZ.rs03_reboa = (el) => SEKIL.sahne(el, {
    baslik: 'REBOA: balón intraaórtico', vb: [640, 420], vbDar: [360, 640], hareket: true,
    secenek: { id: 'b', ad: 'Balón', liste: [{ d: 'inik', ad: 'Balón desinflado' }, { d: 'sisik', ad: 'Balón inflado' }] },
    ciz: (S, t, p) => {
      const D = S.dar, k = p.b === 'sisik' ? gec(0.2, 1.3, t) : 0, acik = k < 0.98;
      const ust = kr(v('arter2'), Math.round(45 * k), v('arter')), alt = kr(v('metal'), Math.round(62 * k), v('arter')), kalt = kr(v('metal2'), Math.round(60 * k), v('arter2'));
      const aortU = yol([[150, 92], [146, 62], [164, 42], [186, 58], [184, 110], [172, 160], [166, 252]]), aortA = yol([[166, 246], [165, 290], [164, 306]]);
      const iS = yol([[164, 300], [140, 326], [112, 356], [96, 412]]), iL = yol([[164, 300], [188, 326], [216, 356], [232, 412]]), icS = yol([[139, 327], [140, 346], [128, 366]]), icL = yol([[189, 327], [186, 346], [198, 368]]);
      const bob = (m, y) => yo(`M${164 + m * 62} ${y - 30}c${m * 24} -4 ${m * 32} 22 ${m * 26} 42c${m * -6} 22 ${m * -30} 22 ${m * -32} 4c${m * 0} -8 ${m * 8} -10 ${m * 6} -18c${m * -2} -8 ${m * -14} -18 0 -28Z`, kr(v('kas2'), 70, v('akc')), v('kas2'), 1.6);
      let o = yo('M34 178Q60 122 130 126Q164 148 200 126Q276 122 298 178', kr(v('kas'), 24, 'var(--paper)'), v('kas2'), 2, 'opacity:.85');
      /* pelvis kemikleri */
      const pel = (m) => yo(`M${164 + m * 26} 352C${164 + m * 40} 318 ${164 + m * 70} 300 ${164 + m * 104} 304C${164 + m * 118} 326 ${164 + m * 104} 350 ${164 + m * 88} 372C${164 + m * 92} 398 ${164 + m * 60} 416 ${164 + m * 12} 410L${164 + m * 10} 398C${164 + m * 40} 396 ${164 + m * 48} 388 ${164 + m * 46} 372Z`, v('kemik'), v('kemik2'), 1.6) + el2(164 + m * 64, 390, 11, 9, kr(v('kemik2'), 40, 'var(--paper)'), v('kemik2'), 1.2);
      o += pel(-1) + pel(1) + yo('M138 340Q164 328 190 340L180 384Q164 398 148 384Z', v('kemik'), v('kemik2'), 1.6) + yo('M154 352h3M172 352h3M155 364h3M171 364h3', '', v('kemik2'), 3);
      o += bob(-1, 212) + bob(1, 206);
      const renS = yol([[168, 196], [140, 198], [104, 206]], 5), renL = yol([[168, 194], [196, 194], [226, 200]], 5);
      const dal = [yol([[150, 50], [140, 34], [134, 4]], 5), yol([[166, 42], [168, 24], [166, 4]], 5), yol([[180, 46], [204, 32], [246, 30]], 5), yol([[143, 36], [116, 28], [76, 34]], 5)];
      o += boru([[iS, 11], [iL, 11], [icS, 7], [icL, 7], [aortA, 17]], kalt, alt);
      o += boru([[renS, 7], [renL, 7], [dal[0], 8], [dal[1], 7], [dal[2], 8], [dal[3], 8], [aortU, 18]], v('arter2'), ust);
      /* kalp */
      o += yo('M126 72Q122 46 130 30', '', kr(v('ven'), 70, 'black'), 15) + yo('M126 72Q122 46 130 30', '', v('ven'), 12);
      o += yo('M112 92Q118 70 142 78Q160 66 178 80Q204 96 198 124Q190 150 170 156Q134 156 116 128Q106 110 112 92Z', v('kas'), v('kas2'), 2) + yo('M122 96Q132 84 146 92Q150 112 160 138Q138 138 126 120Q118 108 122 96Z', kr(v('ven'), 70, v('kas')), v('kas2'), 1.2) + yo('M160 92Q176 86 186 102Q190 124 174 144Q164 120 156 102Z', v('arter'), v('kas2'), 1.2) + yo('M152 80Q146 70 148 62', '', v('arter2'), 2);
      /* kılıf, kateter, balon */
      const kat = [...iS.slice().reverse().slice(2), ...aortA.slice(0, 1), [166, 226]];
      o += yo(dd(kat), '', v('gece'), 4) + yo(dd(kat), '', v('beyaz'), 2.2) + yo('M96 404L78 436', '', v('mavi'), 0.1) + yo('M99 392L84 414', '', v('gece'), 9) + yo('M99 392L84 414', '', v('mavi'), 6);
      o += dk(166 - ara(2.6, 10, k), 238, ara(5.2, 20, k), 48, ara(2.5, 9, k), kr(v('cam'), 88, 'white'), v('mavi'), 1.6) + (k > 0.5 ? yo('M161 246v30', '', 'white', 2, 'opacity:.7') : '');
      /* akım */
      const A = (pts, n, h) => S.akis(pts, t, { renk: 'crit', n, hiz: h, r: 3 });
      o += A(aortU.slice(0, acik ? 99 : -5), 7, 0.3) + dal.map((q) => A(q, 2, 0.6)).join('') + A(renS, 2, 0.5) + A(renL, 2, 0.5);
      if (acik) {
        o += A(aortA, 2, 0.6) + A(iS, 3, 0.4) + A(iL, 3, 0.4) + A(icS, 2, 0.7) + A(icL, 2, 0.7);
        for (let i = 0; i < 11; i++) { const u = (t * 0.5 + i / 11) % 1, an = i * 2.4; o += el2(200 + Math.cos(an) * 24 * u, 372 + Math.sin(an) * 14 * u + 5 * u, 3.4 * (1 - u * 0.5), 3.4 * (1 - u * 0.5), v('arter'), '', 0, `opacity:${N(1 - u * 0.8)}`); }
      }
      o += yo('M194 364l5 4l-3 5l7 3', '', v('arter2'), 2.2);
      const et = (x, y, ad, q, a) => S.cizgi([[x + (a === 'end' ? 3 : -3), y - 4], q], { renk: 'muted', w: 1.2 }) + S.t(x, y, ad, { c: 'b k', a });
      o += et(64, 92, 'kalp', [114, 106], 'end') + et(58, 206, 'riñón', [80, 210], 'end') + et(228, 262, 'balón', [176, 262]) + et(262, 400, 'hemorragia', [210, 374]) + et(66, 402, 'vaina', [88, 408], 'end') + et(236, 86, 'aorta', [192, 92]);
      /* büyütülmüş aort kesiti */
      const zx = 0, zh = D ? 190 : 330; let z = '';
      const y0 = 26, orta = y0 + zh / 2, bw = ara(5, 48, k), bh = zh * 0.2, rx = 110;
      z += dk(zx + 50, y0, 120, zh, 4, v('arter2')) + dk(zx + 54, y0, 112, zh, 3, v('kas')) + dk(zx + 62, y0, 96, zh, 0, kr('white', 80, v('arter'))) + dk(zx + 62, y0, 96, zh / 2, 0, kr(v('arter'), Math.round(26 + 30 * k), 'white')) + dk(zx + 62, orta, 96, zh / 2, 0, kr(v('arter'), Math.round(26 * (1 - k) + 5), 'white'));
      for (let i = 0; i < 26; i++) {
        const j = i >> 1, x = zx + 70 + (acik ? (i * 37 % 9) / 8 : (j * 0.7549 + 0.1) % 1) * 80, hh = ((acik ? i * 0.381 : j * 0.5698) % 1);
        let y = acik ? y0 + 6 + ((hh + t * 0.28) % 1) * (zh - 12) : i % 2 ? y0 + 8 + ((hh * (orta - bh - y0 - 24) + 3 * Math.sin(t * 5 + i))) : i % 4 ? -1 : orta + bh + 14 + hh * (zh / 2 - bh - 22);
        if (y < 0 || (Math.abs(x - zx - rx) < bw + 6 && Math.abs(y - orta) < bh + 4) || Math.abs(x - zx - rx) < 7) continue;
        z += `<g transform="rotate(${(i * 47) % 180} ${N(x)} ${N(y)})">${el2(x, y, 6, 3.6, v('arter'), v('arter2'), 1) + el2(x, y, 2.6, 1.2, v('arter2'), '', 0, 'opacity:.45')}</g>`;
      }
      z += dk(zx + rx - 4, orta - bh - 22, 8, y0 + zh - orta + bh + 22, 4, v('beyaz'), v('gece'), 1.5) + dk(zx + rx - bw, orta - bh, bw * 2, bh * 2, Math.min(bw, 38), kr(v('cam'), 80, 'transparent'), v('mavi'), 2) + dk(zx + rx - 2, orta - bh, 4, bh * 2, 1, v('metal2'), '', 0, 'opacity:.6');
      z += S.t(rx, 16, 'Corte de la aorta', { a: 'middle', c: 'b k' });
      const sag = 180;
      z += S.t(sag, y0 + 22, ['sobre el balón:', 'hay flujo'].filter(Boolean), { c: 'b k', lh: 17, renk: 'crit' }) + S.t(sag, orta + bh + (D ? 18 : 40), ['bajo el balón:', acik ? 'sigue el flujo' : 'cesa el flujo'], { c: 'b k', lh: 17, renk: acik ? 'crit' : 'c-basic' });
      return D ? gr(14, 4, o) + gr(10, 436 , z, 0.9) : gr(14, 2, o) + gr(345, 22, z);
    },
    metin: (p) => (p.b === 'inik' ? 'La sangre sigue fluyendo hacia el foco de hemorragia pélvica grave; la mayoría de los casos de REBOA prehospitalario corresponde a este grupo.' + K(604)
      : 'En el esquema, la oclusión completa interrumpe el flujo aórtico hacia abajo. El libro pone como ejemplo la hemorragia pélvica crítica sin traumatismo torácico.' + K(598) + ' No se ha demostrado que reduzca la mortalidad.' + K(604))
  });

  /* ---------- STEMI ---------- */
  const damarK = (w, h, tip, u, t, S) => {
    const o0 = h * 0.16, ic = h - 2 * o0, mx = w / 2, my = h / 2, ac = tip === 'pci' ? u : tip === 'liz' ? u : 0;
    const pl = (m) => { const y = m < 0 ? o0 : h - o0, d = ic * (tip === 'pci' ? ara(0.4, 0.1, u) : 0.28) * -m; return yo(`M${mx - w * 0.28} ${y}C${mx - w * 0.14} ${y} ${mx - w * 0.14} ${N(y + d)} ${mx} ${N(y + d)}S${mx + w * 0.14} ${y} ${mx + w * 0.28} ${y}Z`, v('yag'), v('yag2'), 1.6) + el2(mx, y + d * 0.35, w * 0.07, Math.abs(d) * 0.22, v('yag2'), '', 0, 'opacity:.6'); };
    let s = dk(0, 0, w, h, 5, v('arter2')) + dk(0, 4, w, h - 8, 3, v('kas')) + dk(0, o0, w, ic, 0, kr(v('arter'), 22, 'white')) + pl(-1) + pl(1);
    const yy = [my - ic * 0.1, my + ic * 0.1, my];
    for (let i = 0; i < 12; i++) { let x = ((i * 0.083 + t * 0.22) % 1) * w; if (ac < 0.6 || (tip === 'pci' && t <= 4.5)) x = ((i * 0.618) % 1) * w * 0.28 + 2 * Math.sin(t * 4 + i); const y = yy[i % 3] + (Math.abs(x - mx) > w * 0.28 ? ((i * 7) % 5 - 2) * ic * 0.12 : 0); x = 7 + x * (w - 14) / w; s += el2(x, y, 5, 3.2, v('arter'), v('arter2'), 1); }
    if (tip === 'liz' || (tip === 'pci' && u < 0.25)) { const r = 1 - (tip === 'liz' ? u : 0); if (r > 0.04) s += `<g style="opacity:${N(r * 0.9 + 0.1)}">${yo(`M${mx - 30 * r} ${my}C${mx - 28 * r} ${my - ic * 0.3 * r} ${mx + 22 * r} ${my - ic * 0.28 * r} ${mx + 32 * r} ${my - 4 * r}C${mx + 26 * r} ${my + ic * 0.3 * r} ${mx - 20 * r} ${my + ic * 0.28 * r} ${mx - 30 * r} ${my}Z`, v('arter2'), v('komur'), 1.2) + yo(`M${mx - 22 * r} ${my - 4}L${mx + 20 * r} ${my + 5}M${mx - 14 * r} ${my + 7}L${mx + 12 * r} ${my - 8}`, '', v('sinir'), 1.4)}</g>`; }
    if (tip === 'pci') {
      const bh = ic * ara(0.1, 0.8, u), L = w * 0.36, bos = t > 4.5, ic2 = bos ? ic * 0.8 : bh;
      if (!bos) s += yo(`M0 ${my}H${mx + L / 2 + 14}`, '', v('gece'), 3) + dk(mx - L / 2, my - bh / 2, L, bh, Math.min(bh / 2, 12), kr(v('cam'), 70, 'transparent'), v('mavi'), 1.6);
      let z = ''; const n = 7; for (let i = 0; i < n; i++) { const a = mx - L / 2 + (i * L) / n, b = a + L / n; z += `M${N(a)} ${N(my - ic2 / 2)}L${N(b)} ${N(my)}L${N(a)} ${N(my + ic2 / 2)}M${N(b)} ${N(my - ic2 / 2)}L${N(a)} ${N(my)}L${N(b)} ${N(my + ic2 / 2)}`; }
      s += yo(z, '', v('kenar'), 1.5);
    }
    if (tip === 'liz' && u < 0.95) for (let i = 0; i < 6; i++) { const q = (t * 0.45 + i / 6) % 1; s += gr(q * (mx - 24), my + ((i % 3) - 1) * 11, yo('M0 -5C4 0 4 5 0 5S-4 0 0 -5Z', v('mavi'), 'white', 0.8)); }
    return s;
  };
  const saat = (x, y, r, t) => { const a = -Math.PI / 2 + Math.min(1.5, t * 0.5) * 2 * Math.PI, d = Math.min(1, t * 0.5); let q = ''; for (let i = 0; i < 12; i++) { const b = (i * Math.PI) / 6; q += `M${N(x + Math.cos(b) * r * 0.78)} ${N(y + Math.sin(b) * r * 0.78)}L${N(x + Math.cos(b) * r * 0.9)} ${N(y + Math.sin(b) * r * 0.9)}`; } return el2(x, y, r, r, v('beyaz'), v('kenar'), 3) + (d < 1 ? '' : el2(x, y, r * 0.72, r * 0.72, kr('var(--accent)', 25, 'transparent'))) + yo(q, '', v('kenar'), 1.8) + yo(`M${x} ${y}L${N(x + Math.cos(a) * r * 0.68)} ${N(y + Math.sin(a) * r * 0.68)}`, '', v('kirmizi'), 2.4) + yo(`M${x} ${y}L${N(x + Math.cos(-Math.PI / 2 + Math.min(1.5, t * 0.5) * Math.PI / 6) * r * 0.45)} ${N(y + Math.sin(-Math.PI / 2 + Math.min(1.5, t * 0.5) * Math.PI / 6) * r * 0.45)}`, '', v('gece'), 3.2) + el2(x, y, 3, 3, v('gece')); };
  VIZ.rs03_stemi = (el) => SEKIL.adim(el, {
    baslik: 'Decisión de reperfusión en el IAMCEST', vb: [640, 410], vbDar: [360, 540], hareket: true, oto: false,
    adimlar: [
      { ad: 'ECG en el lugar', metin: 'El ECG en el lugar respalda el diagnóstico de IAMCEST y acorta el tiempo entre el suceso y la reperfusión.' + K(600) },
      { ad: '¿90 minutos?', metin: 'Según K8, ¿puede realizarse la ICP en los 90 minutos posteriores al inicio del suceso?' + K(600) },
      { ad: 'Sí: ICP primaria', metin: 'Si puede realizarse a tiempo, se prefiere la ICP primaria.' + K(600) },
      { ad: 'No: fibrinólisis', metin: 'K8 respalda la fibrinólisis en el paciente adecuado en que no puede hacerse la ICP a tiempo, y después la ICP en las 24 horas siguientes.' + K(600) + ' La fibrinólisis prehospitalaria exige una supervisión médica estrecha.' + K(596) }
    ],
    ortak: (S, i, t) => {
      const D = S.dar, ew = D ? 340 : 270, ex = D ? 10 : 12, eh = 96, ey = 24, L = ew / 3;
      const bx = D ? 120 : 400, by = D ? 196 : 72, hw = D ? 92 : 96, hh = D ? 50 : 56, sx = D ? 290 : 580, sy = D ? 196 : 72;
      const pw = D ? 160 : 280, ph = D ? 92 : 112, p1 = D ? 10 : 14, p2 = D ? 190 : 346, py = D ? 342 : 228, yk = by + hh + 18;
      const on = (k) => i === k, g = (k) => (i === k ? 1 : i > k && !(k === 2 && i === 3) ? 0.85 : 0.28);
      const kay = on(0) ? (t * 0.55) % 1 : 0;
      let o = op(g(0), izgara(ex, ey, ew, eh, 9) + yo(dd(orne(ex, ex + ew, (x) => ey + 70 - 50 * ekgY((((x - ex) / L + kay) % 1 + 1) % 1, { stUp: 0.42, t: 0.28, tw: 0.06 }))), '', 'var(--ink)', 2.2) + S.t(ex, 16, 'Elevación del ST', { c: 'b k' }));
      o += op(g(1), S.ok(D ? [[bx, ey + eh + 3], [bx, by - hh - 3]] : [[ex + ew + 4, by], [bx - hw - 3, by]], { w: 2.4 }) + yo(`M${bx - hw} ${by}L${bx} ${by - hh}L${bx + hw} ${by}L${bx} ${by + hh}Z`, 'var(--accent-soft)', 'var(--accent)', 2.2) + S.t(bx, by - 3, ['K8 · ¿ICP', '≤ 90 min?'], { a: 'middle', c: 'b', lh: 18 }) + saat(sx, sy, D ? 34 : 40, on(1) ? t : 3));
      const c1 = p1 + pw / 2, c2 = p2 + pw / 2, dal = (cx, ad, r, k) => op(g(k), S.ok([[bx, by + hh + 2], [bx, yk], [cx, yk], [cx, py - 26]], { w: 2.6, renk: r }) + S.rozet(cx, yk + 24, ad, { renk: r, dolgu: r + '-soft' }));
      o += dal(c1, 'sí', 'ok', 2) + dal(c2, 'no', 'warn', 3);
      const u2 = on(2) ? gec(0.8, 2.8, t) : i === 3 ? gec(4, 6, t) : 0, u3 = on(3) ? gec(0.6, 4, t) : 0;
      o += op(i === 3 ? 1 : g(2), S.t(c1, py - 8, i === 3 ? 'ICP tras la lisis' : 'ICP primaria', { a: 'middle', c: 'b k' }) + gr(p1, py, damarK(pw, ph, 'pci', u2, on(2) ? t : i === 3 ? Math.max(0, t - 4) : 0, S)));
      o += op(g(3), S.t(c2, py - 8, 'Fibrinólisis', { a: 'middle', c: 'b k' }) + gr(p2, py, damarK(pw, ph, 'liz', u3, on(3) ? t : 0, S)));
      const ay = py + ph;
      o += op(g(3), S.ok(yol([[c2, ay + 5], [c2 - 30, ay + 34], [c1 + 30, ay + 34], [c1, ay + 7]], 8), { w: 2.6, renk: 'warn' }) + S.t((c1 + c2) / 2, ay + 60, 'ICP en un máximo de 24 h', { a: 'middle', c: 'b k', renk: 'warn' }));
      return o;
    }
  });

  /* ---------- tansiyon pnömotoraks ---------- */
  const havaN = Array.from({ length: 34 }, (_, i) => [204 + ((i * 0.7549) % 1) * 78, 52 + ((i * 0.5698 + 0.3) % 1) * 176]);
  VIZ.rs03_toraks = (el) => SEKIL.sahne(el, {
    baslik: 'Neumotórax a tensión y descompresión', vb: [640, 330], vbDar: [360, 580], hareket: true, sure: 12,
    secenek: { id: 'y', ad: 'Situación', liste: [{ d: 'tp', ad: 'Neumotórax a tensión' }, { d: 'igne', ad: 'Descompresión con aguja' }, { d: 'parmak', ad: 'Toracostomía digital' }] },
    ciz: (S, t, p) => {
      const D = S.dar, sol = 0.5 - 0.5 * Math.cos(t * 1.9);
      const k = p.y === 'tp' ? ara(0.5, 0.92, gec(0, 10, t)) : p.y === 'igne' ? ara(0.92, 0.38, gec(1, 5, t)) + 0.26 * gec(7, 12, t) : ara(0.92, 0.04, gec(2.5, 8, t));
      const kay = 24 * Math.max(0, k - 0.12), bukuk = p.y === 'igne' ? gec(6, 7, t) : 0, cikis = p.y === 'igne' ? t > 0.8 && t < 6.8 : p.y === 'parmak' && t > 2.5;
      const kav = 'M170 38C110 38 56 100 48 250C80 208 130 205 160 240L180 240C210 ' + N(208 + 20 * k) + ' 262 ' + N(208 + 26 * k) + ' 292 250C284 100 230 38 170 38Z';
      let o = `<defs><clipPath id="rs03-kav"><path d="${kav}"/></clipPath></defs>` + yo('M134 4C132 30 70 40 40 76C18 130 14 200 16 300H324C326 200 322 130 300 76C270 40 208 30 206 4Z', v('deri'), v('deri2'), 1.8) + yo('M146 22C120 34 68 50 48 84C28 134 26 200 28 300H312C314 200 312 134 292 84C272 50 220 34 194 22Z', v('kas'), v('kas2'), 1.2);
      o += yo('M50 262Q90 214 160 246H180Q240 220 292 262V300H50Z', kr(v('kas2'), 55, v('akc2')), v('kas2'), 1.4) + yo(kav, kr(v('cam'), 30, 'var(--paper)'), v('akc2'), 2);
      const bz = (u) => { const a = 1 - u; return [a * a * a * 170 + 3 * a * a * u * 110 + 3 * a * u * u * 56 + u * u * u * 48, a * a * a * 38 + 3 * a * a * u * 38 + 3 * a * u * u * 100 + u * u * u * 250]; };
      [0.36, 0.48, 0.6, 0.71, 0.81, 0.9, 0.98].forEach((u) => { const q = bz(u); [q[0] - 10, 350 - q[0] - 10 + 10 - 0].forEach((x, i) => { o += el2(i ? 340 - q[0] + 10 : x, q[1] + 2, 7, 10, v('kemik'), v('kemik2'), 1.6) + el2(i ? 340 - q[0] + 10 : x, q[1] + 2, 3, 5, kr(v('kas2'), 35, v('kemik'))); }); });
      let ic = havaN.slice(0, Math.round(6 + 28 * k)).map((q, i) => el2(q[0] + 3 * Math.sin(t * 2 + i), q[1] + 3 * Math.cos(t * 1.7 + i * 2), 3, 3, 'var(--c-basic)', 'white', 0.8)).join('');
      const brons = (m) => yo(`M${170 + m * 28} 138q${m * 18} 6 ${m * 34} -22M${170 + m * 40} 142q${m * 20} 10 ${m * 32} 34M${170 + m * 36} 142q${m * 6} 24 ${m * 10} 52M${170 + m * 56} 154q${m * 16} 0 ${m * 24} -8`, '', v('akc2'), 3);
      const sx = 1 - kay / 110 + 0.02 * sol;
      ic += gr(54, 0, gr(-54, 0, yo('M142 58C100 60 64 118 56 238C86 200 124 198 142 224C150 180 150 110 142 58Z', v('akc'), v('akc2'), 1.8) + yo('M66 190Q100 168 144 176M84 112Q112 128 146 122', '', v('akc2'), 1.4) + brons(-1)), sx, 1);
      const a = 1 - 0.62 * k + 0.02 * sol * (1 - k);
      ic += gr(204 - kay * 0.7, 138, gr(-204, -138, yo('M198 58C240 60 276 118 285 240C255 204 216 204 198 224C190 180 190 110 198 58Z', kr(v('akc2'), Math.round(30 * k), v('akc')), v('akc2'), 1.8) + yo('M274 186Q240 166 196 176', '', v('akc2'), 1.4) + brons(1)), N(a * 100) / 100);
      o += `<g clip-path="url(#rs03-kav)">${ic}</g>`;
      const dx = -kay;
      o += boru([[yol([[170, 2], [170 + dx * 0.4, 60], [170 + dx, 104]]), 15], [yol([[170 + dx, 100], [150 + dx * 0.8, 124], [138 + dx * 0.5, 138]]), 9], [yol([[170 + dx, 100], [192 + dx * 0.9, 124], [204 - kay * 0.7, 138]]), 9]], v('kenar'), v('kikirdak'));
      for (let y = 10; y < 96; y += 9) o += yo(`M${N(163 + dx * (y / 104) ** 1.3)} ${y}h14`, '', v('kenar'), 1.1, 'opacity:.5');
      o += gr(dx, 0, yo('M150 150Q164 136 184 146Q212 162 214 194Q212 226 188 234Q156 232 148 204Q140 174 150 150Z', v('kas2'), kr(v('kas2'), 70, 'black'), 1.8) + yo('M166 150Q176 186 196 228M160 176Q176 180 190 170', '', v('arter'), 2) + yo('M164 146Q160 128 170 120Q182 118 184 132L182 148', v('arter'), v('arter2'), 1.4));
      /* girişim: ana çizim */
      if (p.y === 'igne') o += yo('M336 128L' + (bukuk > 0.5 ? '306 130Q296 134 292 126L276 138' : '276 134'), '', v('gece'), 4.4) + yo('M336 128L' + (bukuk > 0.5 ? '306 130Q296 134 292 126L276 138' : '276 134'), '', v('metal'), 2.4) + dk(326, 121, 16, 13, 3, v('mavi'), v('gece'), 1.2);
      if (p.y === 'parmak' && t > 3.4) o += dk(277, 127, 42, 18, 2, kr(v('cam'), 30, 'var(--paper)'), v('kas2'), 1.4) + S.akis([[268, 136], [338, 136]], t, { renk: 'basic', n: 4, hiz: 0.55, r: 3 });
      else if (p.y === 'parmak') o += yo('M284 136H340', '', v('gece'), 17) + yo('M284 136H340', '', v('cam'), 14) + yo('M303 130q3 6 0 12M306 130q3 6 0 12M328 130q3 6 0 12', '', v('kenar'), 1);
      o += S.ok([[170, 270], [170 + dx * 1.6 - 1, 270]], { renk: kay > 4 ? 'crit' : 'muted', w: 2.4, soluk: kay <= 4 }) + S.t(170, 291, kay > 4 ? 'mediastino desplazado' : 'mediastino central', { a: 'middle', c: 'b k' });
      /* göğüs duvarı büyütmesi */
      const ly = ara(94, 22, k) + 3 * sol * (1 - k); let z = `<defs><clipPath id="rs03-buy"><rect x="0" y="0" width="280" height="200" rx="12"/></clipPath></defs><g clip-path="url(#rs03-buy)">`;
      z += dk(0, 0, 280, 200, 0, 'var(--paper)') + dk(0, 0, 104, 200, 0, kr(v('cam'), 35, 'var(--paper)')) + yo(`M0 0H${N(ly - 6)}Q${N(ly + 8)} 100 ${N(ly - 6)} 200H0Z`, v('akc'), v('akc2'), 2.4);
      for (let i = 0; i < 22; i++) { const x = (i * 29) % 90 + 4, y = (i * 47) % 190 + 6; if (x < ly - 10) z += el2(x, y, 5.5, 5, kr('white', 35, v('akc')), v('akc2'), 0.9); else if (x < 98) z += ''; }
      for (let i = 0; i < 30; i++) { const x = 34 + ((i * 0.7549) % 1) * 62, y = 8 + ((i * 0.5698 + 0.2) % 1) * 184; if (x < ly + 8) continue; if (x < 98) z += el2(x + 2 * Math.sin(t * 2 + i), y + 2 * Math.cos(t * 2 + i), 3.4, 3.4, 'var(--c-basic)', 'white', 0.9); }
      z += dk(100, 0, 6, 200, 0, v('akc2')) + dk(106, 0, 62, 200, 0, v('kas')); let lf = ''; for (let i = -4; i < 24; i++) lf += `M107 ${i * 10}L136 ${i * 10 + 22}M138 ${i * 10 + 22}L167 ${i * 10}`; z += yo(lf, '', v('kas2'), 1.1, 'opacity:.6');
      z += dk(168, 0, 42, 200, 0, v('yag')); for (let i = 0; i < 14; i++) z += el2(178 + (i % 2) * 20, 8 + i * 14.5, 10.5, 9, '', v('yag2'), 1.2);
      z += dk(210, 0, 12, 200, 0, v('dermis')) + dk(222, 0, 5, 200, 0, v('deri2'));
      [26, 176].forEach((y) => { z += el2(137, y, 22, 34, v('kemik'), v('kemik2'), 2.2) + el2(137, y, 14, 25, kr(v('kas2'), 32, v('kemik')), v('kemik2'), 1, 'stroke-dasharray:3 3'); });
      z += el2(124, 63, 4.5, 4.5, v('ven'), v('gece'), 1) + el2(134, 66, 4, 4, v('arter'), v('arter2'), 1) + el2(143, 64, 3.5, 3.5, v('sinir'), v('yag2'), 1);
      const cy = 108, hv = (pts, n) => S.akis(pts, t, { renk: 'basic', n, hiz: 0.55, r: 3.4 });
      if (p.y === 'igne') {
        const yb = ara(cy, cy + 20, bukuk), kt = yol([[268, cy], [200, cy], [160, cy + 4 * bukuk], [140, yb], [118, cy - 8 * bukuk], [78, cy + 6 * bukuk]], 6);
        z += yo(dd(kt), '', v('gece'), 9) + yo(dd(kt), '', v('beyaz'), 6) + dk(236, cy - 11, 32, 22, 4, v('mavi'), v('gece'), 1.6) + dk(266, cy - 6, 14, 12, 2, v('beyaz'), v('gece'), 1.4) + (cikis ? hv(kt.slice().reverse(), 6) : '');
      }
      if (p.y === 'parmak') {
        const ck = gec(2.5, 4.2, t), x = ara(78, 250, ck);
        z += yo(`M96 ${cy - 23}Q160 ${cy - 17} 230 ${cy - 24}V${cy + 24}Q160 ${cy + 17} 96 ${cy + 23}Z`, kr(v('cam'), 35, 'var(--paper)'), v('kas2'), 1.6);
        if (ck > 0.2) z += hv([[90, cy - 8], [278, cy - 8]], 6) + hv([[80, cy + 8], [278, cy + 8]], 5);
        if (x < 246) z += yo(`M300 ${cy - 17}H${N(x + 18)}Q${N(x)} ${cy - 16} ${N(x)} ${cy}Q${N(x)} ${cy + 16} ${N(x + 18)} ${cy + 17}H300Z`, v('cam'), v('gece'), 2) + yo(`M${N(x + 52)} ${cy - 15}q5 15 0 30M${N(x + 58)} ${cy - 15}q5 15 0 30M${N(x + 118)} ${cy - 15}q5 15 0 30`, '', v('kenar'), 1.3) + yo(`M${N(x + 8)} ${cy - 10}Q${N(x + 18)} ${cy - 13} ${N(x + 34)} ${cy - 12}`, '', 'white', 2.4, 'opacity:.8');
      }
      z += '</g>' + dk(0, 0, 280, 200, 12, '', v('kenar'), 1.6);
      z += [['pulmón', 40, 'middle'], ['costilla', 137, 'middle'], ['piel', 219, 'middle']].map((q) => S.t(q[1], 218, q[0], { a: q[2], c: 'b k' })).join('') + S.t(140, -9, 'Corte de la pared torácica', { a: 'middle', c: 'b k' });
      return D ? gr(10, 2, o) + gr(34, 336, z) : gr(4, 12, o) + gr(352, 44, z);
    },
    metin: (p) => ({
      tp: 'El esquema ilustra la acumulación progresiva de aire en el espacio pleural, la compresión del pulmón y el desplazamiento del mediastino al lado contrario. Es una causa mortal reversible; trátela retrasando lo mínimo posible el traslado.' + K(598),
      igne: 'Ante la sospecha, se realiza descompresión con aguja en el lugar; el aire sale por el catéter.' + K(600) + ' El esquema muestra una posible recurrencia. Con la toracostomía digital se intenta reducir el riesgo de recurrencia durante el traslado.' + K(598),
      parmak: 'El aire sale libremente por la amplia abertura. El objetivo es una descompresión más fiable y menos recurrencias durante el traslado. No todos los equipos pueden realizar esta intervención.' + K('598, 600')
    })[p.y]
  });

  VIZ.rs03_boyun = (el) => SEKIL.cizim(el, {
    baslik: 'Protección de la columna durante el traslado', giris: 'Pulse un número o un nombre: ¿qué cae en desuso y qué lo sustituye?' + K(601),
    gorunumler: [{ ad: 'Protección de la columna', resim: '../img/resus/03-boyun.webp', en: 1024, boy: 683, noktalar: [
      { x: 659, y: 323, ad: 'Colchón de vacío (ejemplo)', metin: 'El libro menciona el colchón de aire para el traslado. Aquí se muestra como ejemplo un colchón de vacío.' + K(601) },
      { x: 155, y: 221, ad: 'Collarín tipo Philadelphia', metin: 'Según el tiempo de traslado, puede aplicarse pronto sobre un colchón de aire; el tipo Aspen también es una opción.' + K(601) },
      { x: 129, y: 541, ad: 'Collarín blando', metin: 'Basta para avisar al hospital de una posible lesión cervical; es adecuado en el anciano de piel sensible y en traslados largos.' + K(601) },
      { x: 639, y: 534, ad: 'Tabla espinal rígida', metin: 'Está cayendo en desuso en todo el mundo; si se usa, el tiempo se mantiene lo más corto posible.' + K(601) }
    ] }]
  });

  /* ---------- cilt kesiti (toksidrom ve yanık) ---------- */
  const deriK = (W, o = {}) => {
    /* y: 0 yüzey, 14 epidermis, 14–92 dermis, 92–134 yağ */
    const kz = o.kizar || 0, dal = []; for (let x = 0; x <= W; x += 4) dal.push([x, 18 + 4.500 * Math.sin(x / 7)]);
    let s = dk(0, 92, W, 44, 0, v('yag')); for (let i = 0; i < W / 19; i++) s += el2(10 + i * 19.5, 105 + (i % 2) * 5, 10.5, 10, v('yag'), v('yag2'), 1.1) + el2(2 + i * 19.5, 124 - (i % 2) * 3, 10.5, 10, v('yag'), v('yag2'), 1.1);
    s += dk(0, 6, W, 88, 0, kr(v('kirmizi'), Math.round(26 * kz), v('dermis'))) + yo(Array.from({ length: Math.floor(W / 26) }, (_, i) => `M${8 + i * 26} ${44 + (i % 3) * 14}q8 5 17 -1`).join(''), '', v('deri2'), 1.3, 'opacity:.5');
    s += boru([[yol([[0, 84], [W * 0.3, 80], [W * 0.65, 86], [W, 82]]), 4 + 3 * kz]], v('arter2'), v('arter'));
    for (let x = 24; x < W; x += 44) s += yo(`M${x - 3} 82Q${x - 8} 44 ${x - 3} 30Q${x} 24 ${x + 3} 30Q${x + 8} 44 ${x + 3} 82`, '', v('arter'), 1.8 + 2.6 * kz);
    s += yo(dd(dal) + `L${W} 0L0 0Z`, kr(v('kirmizi'), Math.round(38 * kz), v('deri')), v('deri2'), 1.2) + dk(0, -3, W, 6, 2, kr(v('deri2'), 55, v('deri')), v('deri2'), 0.8);
    (o.bez || []).forEach((x) => {
      const d = yol([[x, 0], [x + 3, 12], [x - 3, 24], [x, 40], [x, 60]], 5), c = o.ter ? v('ven') : v('deri2');
      s += yo(dd(d), '', c, 4) + yo(dd(d), '', o.ter ? v('cam') : v('deri'), 2) + yo(`M${x} 58C${x - 16} 60 ${x - 16} 72 ${x} 70C${x + 16} 68 ${x + 15} 60 ${x + 2} 63C${x - 10} 66 ${x - 10} 78 ${x + 4} 77C${x + 14} 76 ${x + 12} 70 ${x + 4} 71`, '', c, 5) + yo(`M${x} 58C${x - 16} 60 ${x - 16} 72 ${x} 70C${x + 16} 68 ${x + 15} 60 ${x + 2} 63C${x - 10} 66 ${x - 10} 78 ${x + 4} 77C${x + 14} 76 ${x + 12} 70 ${x + 4} 71`, '', o.ter ? v('cam') : v('deri'), 2.6);
      if (o.ter) { const u = (o.t * 0.35 + x * 0.013) % 1, r = 4 + 8 * u; s += yo(`M${x - r} -3C${x - r} ${N(-3 - r * 1.2)} ${x + r} ${N(-3 - r * 1.2)} ${x + r} -3Z`, v('cam'), v('ven'), 1.2) + el2(x - r * 0.35, -3 - r * 0.5, r * 0.18, r * 0.18, 'white') + S2(d, o.t); }
    });
    if (o.kuru) for (let x = 14; x < W - 8; x += 27) s += yo(`M${x - 5} -4L${x} 6L${x - 2} 11L${x + 1} 15L${x + 1} 8L${x + 5} -4Z`, v('komur'), '', 0, 'opacity:.65') + yo(`M${x + 8} -3q5 -6 11 -2`, '', v('deri2'), 1.8);
    return s;
  };
  const S2 = (d, t) => { let s = ''; for (let i = 0; i < 3; i++) { const q = d[Math.round((1 - ((t * 0.6 + i / 3) % 1)) * (d.length - 1))]; s += el2(q[0], q[1], 1.8, 1.8, 'white'); } return s; };

  /* ---------- toksidrom ---------- */
  /* pupil: -1 dar 0 olağan 1 geniş null listelenmez; yönler aynı biçimde */
  const TOX = {
    op: { ad: 'Opioide', pu: -1, ci: '', kh: -1, kb: -1, so: -1, si: -1, ss: 'coma', m: 'Pupila pequeña (excepto petidina), coma; disminuyen la frecuencia respiratoria, la frecuencia cardiaca, la presión arterial y la temperatura. La pista distintiva es la respiración lenta.' },
    ko: { ad: 'Organofosforado / colinérgico', pu: -1, ci: 't', kh: -1, kb: null, so: null, si: null, ss: 'convulsión', m: 'Pupila pequeña y bradicardia. La sudoración y las convulsiones corresponden al organofosforado, y la respiración rápida, a los gases nerviosos. La taquipnea no se generaliza a todos los organofosforados.' },
    an: { ad: 'Anticolinérgico', pu: 1, ci: 'k', kh: 1, kb: 1, so: null, si: 1, ss: null, m: 'Pupila dilatada, taquicardia, hipertensión, hipertermia. La piel está seca y enrojecida; esa es la diferencia con el simpaticomimético.' },
    se: { ad: 'Simpaticomimético', pu: 1, ci: 't', kh: 1, kb: 1, so: null, si: 1, ss: 'convulsión', m: 'Pupila dilatada, taquicardia, hipertensión, hipertermia y convulsiones. La piel está sudorosa; esa es la diferencia con el anticolinérgico.' },
    sh: { ad: 'Sedante-hipnótico', pu: null, ci: '', kh: null, kb: -1, so: -1, si: -1, ss: 'coma', m: 'Coma, respiración lenta, hipotensión e hipotermia. No se enumera ningún signo pupilar. Con los barbitúricos pueden verse vesículas.' },
    tr: { ad: 'Tricíclico', pu: null, ci: '', kh: 1, kb: -1, so: null, si: 1, ss: 'coma, convulsión', m: 'Coma, convulsiones y taquicardia; la hipotensión y la hipertermia se enumeran para los antidepresivos. En el ECG puede ensancharse el QRS.' },
    sa: { ad: 'Salicilato', pu: null, ci: 't', kh: null, kb: null, so: 1, si: 1, ss: 'convulsión', m: 'Sudoración, respiración rápida, hipertermia y convulsiones. No se enumera ningún signo para la pupila, la frecuencia cardiaca ni la presión arterial.' }
  };
  const goz = (pu, t) => {
    const r = pu === -1 ? 7 : pu === 1 ? 31 : 17, R = 40, titre = r + 0.6 * Math.sin(t * 1.5), kap = 'M18 82Q70 22 142 24Q216 28 262 88Q212 132 140 132Q68 130 18 82Z';
    let i = ''; for (let a = 0; a < 48; a++) { const q = (a * Math.PI) / 24, b = titre + 2, c = R - 3 - (a % 3) * 2; i += `M${N(140 + Math.cos(q) * b)} ${N(78 + Math.sin(q) * b)}L${N(140 + Math.cos(q + 0.05) * c)} ${N(78 + Math.sin(q + 0.05) * c)}`; }
    let k = ''; for (let a = 0; a < 17; a++) { const u = 0.1 + a * 0.05, x = 18 + 244 * u, y = 84 - 61 * Math.sin(Math.PI * Math.min(1, u * 0.98)) ** 0.75, e = (u - 0.48) * 26; k += `M${N(x)} ${N(y)}q${N(e * 0.4)} -9 ${N(e)} -15`; }
    return `<defs><clipPath id="rs03-goz"><path d="${kap}"/></clipPath></defs>` + dk(0, 0, 280, 156, 14, v('deri'), v('deri2'), 1.4) + yo('M22 62Q72 4 144 8Q220 12 260 66', '', v('deri2'), 2.4, 'opacity:.7') + yo('M40 124Q140 168 244 120', '', v('deri2'), 1.6, 'opacity:.5')
      + yo(kap, v('beyaz'), v('deri2'), 2) + `<g clip-path="url(#rs03-goz)">` + el2(20, 86, 15, 13, v('dermis')) + yo('M34 86q22 -3 34 5M228 92q-16 2 -30 -5M236 80q-14 -6 -26 -3', '', v('arter'), 0.9, 'opacity:.6') + el2(140, 78, R, R, v('iris'), v('iris2'), 3.4) + yo(i, '', v('iris2'), 1.3, 'opacity:.6') + el2(140, 78, titre + 3, titre + 3, kr(v('sinir'), 35, v('iris'))) + el2(140, 78, titre, titre, 'black') + el2(128, 64, 7, 5, 'white', '', 0, 'opacity:.92') + el2(152, 91, 3, 2.4, 'white', '', 0, 'opacity:.6') + yo('M14 82Q70 22 142 24Q216 28 266 88', '', 'black', 9, 'opacity:.16') + '</g>' + yo('M18 82Q70 22 142 24Q216 28 262 88', '', v('komur'), 3) + yo(k, '', v('komur'), 1.9);
  };
  VIZ.rs03_toks = (el) => SEKIL.sahne(el, {
    baslik: 'Pupila, piel y constantes vitales en los toxidromes', vb: [640, 420], vbDar: [360, 770], hareket: true,
    secenek: { id: 's', ad: 'Toxidrome', liste: Object.keys(TOX).map((d) => ({ d, ad: TOX[d].ad })) },
    ciz: (S, t, p) => {
      const D = S.dar, T = TOX[p.s], yon = (q) => (q == null ? '–' : q > 0 ? '↑' : '↓'), rk = (q) => (q == null ? 'metal' : q > 0 ? 'kirmizi' : 'iz2');
      const pa = T.pu === -1 ? 'pequeña (miosis)' : T.pu === 1 ? 'dilatada (midriasis)' : 'sin hallazgo descrito', ca = p.s === 'sh' ? 'vesículas con barbitúricos' : { '': 'sin hallazgo descrito', t: 'sudorosa', k: 'seca y enrojecida' }[T.ci];
      let o = S.t(0, 16, 'Pupila: ' + pa, { c: 'b k' }) + gr(0, 26, op(T.pu == null ? 0.5 : 1, goz(T.pu, t)));
      const c = `<defs><clipPath id="rs03-cilt"><rect x="0" y="-32" width="280" height="168" rx="12"/></clipPath></defs><g clip-path="url(#rs03-cilt)">` + dk(0, -32, 280, 40, 0, kr(v('cam'), 18, 'var(--paper)')) + deriK(280, { t, ter: T.ci === 't', kuru: T.ci === 'k', kizar: T.ci === 'k' ? 0.75 + 0.25 * Math.sin(t * 3) : 0, bez: [62, 142, 222] }) + (p.s === 'sh' ? yo('M110 1Q130 -31 150 1Z', v('yag'), v('deri2'), 2) : '') + '</g>' + dk(0, -32, 280, 168, 12, '', v('deri2'), 1.4);
      o += S.t(0, 206, 'Piel: ' + ca, { c: 'b k' }) + gr(0, 248, op(T.ci || p.s === 'sh' ? 1 : 0.5, c));
      /* monitör */
      const W = D ? 340 : 320, sa = 62; let m = dk(0, 0, W, 362, 14, v('metal'), v('kenar'), 2) + dk(9, 9, W - 18, 320, 6, v('ekran'), v('gece'), 2) + [0, 1, 2, 3].map((i) => el2(W / 2 - 45 + i * 30, 346, 7, 7, i ? v('metal2') : v('iz'), v('kenar'), 1.2)).join('');
      const x0 = 100, x1 = W - 56, sat = (i, ad, q, iz) => { const y = 14 + i * sa; return (i ? yo(`M18 ${y}H${W - 18}`, '', v('kenar'), 1) : '') + S.t(19, y + 37, ad, { c: 'b k' }) + op(q == null ? 0.35 : 1, iz(y)) + `<text x="${W - 34}" y="${y + 41}" text-anchor="middle" style="font:700 27px system-ui,sans-serif;fill:${v(rk(q))};stroke:none">${i === 4 ? '' : yon(q)}</text>`; };
      const per = (q, n) => (q == null ? n : q > 0 ? n * 0.55 : n * 1.75), kal = (x, n) => (((x - x0 - t * 48) % n) + n) % n, lk = per(T.kh, 76), ls = per(T.so, 62), kb = T.kb == null ? 0.7 : T.kb > 0 ? 1.1 : 0.36;
      m += `<g class="rs03-ek">`;
      m += sat(0, 'FC', T.kh, (y) => yo(dd(orne(x0, x1, (x) => y + 44 - 30 * ekgY(kal(x, lk) / Math.min(lk, 62), { t: 0.22, qrs: T.ad === 'Tricíclico' ? 2.4 : 1.2 }), 0.5)), '', v('iz'), 1.9));
      m += sat(1, ['PA'], T.kb, (y) => yo(dd(orne(x0, x1, (x) => y + 52 - (T.kb > 0 ? 8 : 0) - 34 * kb * nabizF(kal(x, lk) / Math.min(lk, 56)), 1)), '', v('arter'), 2.2));
      m += sat(2, 'Respiración', T.so, (y) => yo(dd(orne(x0, x1, (x) => { const u = kal(x, ls) / Math.min(ls, 62); return y + 50 - 33 * plato(u, 0.35, 0.8, 0.022) * (0.88 + 0.25 * (u - 0.35)); }, 0.8)), '', v('sinir'), 2));
      m += sat(3, 'Temperatura', T.si, (y) => { const d = T.si == null ? 0.5 : T.si > 0 ? 0.9 : 0.16, r = T.si > 0 ? v('kirmizi') : T.si < 0 ? v('iz2') : v('metal2'), L = x1 - x0 - 24; let k = ''; for (let i = 0; i <= 10; i++) k += `M${N(x0 + 22 + (L * i) / 10)} ${y + 15}v${i % 5 ? 5 : 9}`; return dk(x0 + 10, y + 26, L + 14, 12, 6, v('beyaz'), v('metal2'), 1.2) + dk(x0 + 10, y + 29, 12 + L * d, 6, 3, r) + el2(x0 + 8, y + 32, 10, 10, r, v('metal2'), 1.4) + yo(k, '', v('metal'), 1.2); });
      m += sat(4, 'Consciencia', T.ss ? -1 : null, (y) => S.t(x0 + 4, y + 37, T.ss || 'sin hallazgo descrito', { c: 'b' }));
      m += '</g>';
      return D ? gr(40, 2, o) + gr(10, 402, m) : gr(6, 4, o) + gr(314, 22, m);
    },
    metin: (p) => `<b>${TOX[p.s].ad}.</b> ${TOX[p.s].m}` + K(606)
  });

  /* ---------- zehirlenmede EKG ---------- */
  const EK = {
    p: { ad: 'Sin P', o: { p: 0 }, a: 0.1, b: 0.24, e: 'P', m: 'Si falta la onda P, piense en digoxina y colinérgicos.' },
    pr: { ad: 'PR largo', o: { pr: 0.12 }, a: 0.12, b: 0.4, e: 'PR', m: 'Si el PR está prolongado, piense en antagonistas del calcio, β-bloqueantes y magnesio.' },
    qrs: { ad: 'QRS ancho', o: { qrs: 2.7 }, a: 0.215, b: 0.395, e: 'QRS', m: 'Si el QRS está prolongado, piense en antidepresivos tricíclicos, antiarrítmicos de clase 1 (lidocaína), cocaína y antihistamínicos.' },
    st: { ad: 'ST en cubeta', o: { kepce: 1, t: 0.2 }, a: 0.335, b: 0.53, e: 'ST', m: 'El ST en cubeta sugiere digoxina.' },
    qt: { ad: 'QT largo', o: { qt: 0.16 }, a: 0.27, b: 0.79, e: 'QT', m: 'Muchas sustancias alargan el QT; piense sobre todo en metadona y antipsicóticos.' },
    ts: { ad: 'T picuda', o: { t: 0.8, tw: 0.026 }, a: 0.48, b: 0.6, e: 'T', m: 'La T picuda sugiere una acidosis que causa hiperpotasemia.' },
    ty: { ad: 'T plana', o: { t: 0.05 }, a: 0.45, b: 0.64, e: 'T', m: 'La T plana sugiere litio.' },
    u: { ad: 'Onda U', o: { u: 0.15 }, a: 0.62, b: 0.74, e: 'U', m: 'Si hay onda U, piense en litio, cafeína, teofilina y salbutamol.' }
  };
  VIZ.rs03_ekg = (el) => SEKIL.sahne(el, {
    baslik: 'Cambios del ECG en la sobredosis', vb: [640, 310], vbDar: [360, 310],
    secenek: { id: 'e', ad: 'Cambio del ECG', liste: Object.keys(EK).map((d) => ({ d, ad: EK[d].ad })) },
    ciz: (S, t, p) => {
      const E = EK[p.e], D = S.dar, x0 = 10, W = S.w - 20, n = D ? 1 : 2, L = W / n, y0 = 10, H = 250, tb = 188, g = 130;
      const iz = (o) => dd(orne(x0, x0 + W, (x) => tb - g * ekgY(((x - x0) / L) % 1, o), 0.8));
      let s = izgara(x0, y0, W, H, 10);
      for (let i = 0; i < n; i++) { const a = x0 + (i + E.a) * L, b = x0 + (i + E.b) * L, m = (a + b) / 2; s += dk(a, y0, b - a, H, 0, 'var(--accent)', '', 0, 'opacity:.17') + yo(`M${N(a)} 228v12M${N(b)} 228v12`, '', 'var(--accent)', 2) + (b - a > 40 ? S.ok([[a + 2, 234], [b - 2, 234]], { renk: 'accent', w: 2, cift: true }) : yo(`M${N(a)} 234H${N(b)}`, '', 'var(--accent)', 2)) + S.t(m, 34, E.e, { a: 'middle', c: 'b', renk: 'accent' }); }
      s += yo(iz({}), '', 'var(--muted)', 2, 'stroke-dasharray:5 5') + yo(iz(E.o), '', 'var(--crit)', 3);
      return s + yo('M14 285h30', '', 'var(--muted)', 2, 'stroke-dasharray:5 5') + S.t(51, 290, 'normal iz', { c: 'k' }) + yo('M146 285h30', '', 'var(--crit)', 3) + S.t(183, 290, E.ad, { c: 'b k', renk: 'crit' });
    },
    metin: (p) => EK[p.e].m + K(606)
  });

  /* ---------- yanık merkezine sevk ---------- */
  const SIRA = []; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) SIRA.push([i, j, (i - 4.4) ** 2 + (j - 4.6) ** 2 + ((i * 7 + j * 13) % 5) * 0.5]);
  SIRA.sort((a, b) => a[2] - b[2]);
  const YN = {
    govde: ['Solo el tronco, espesor parcial', 'La quemadura de espesor parcial es roja, con ampollas y muy dolorosa.'],
    ozel: ['Zona especial', 'Si afecta a la cara, la mano, el pie, la región genital, el periné o una articulación grande, el paciente va al centro de quemados aunque el área sea pequeña.'],
    uc: ['Tercer grado', 'La quemadura de espesor total es blanquecina, carbonizada o translúcida, y no se siente el pinchazo. Se deriva al paciente a un centro de quemados a cualquier edad.'],
    elek: ['Eléctrica', 'Toda quemadura eléctrica, incluida la causada por un rayo, requiere derivación a un centro de quemados independientemente de su extensión.'],
    kimya: ['Química', 'Toda quemadura química requiere derivación a un centro de quemados independientemente de su extensión.'],
    inh: ['Inhalación', 'La lesión por inhalación es motivo de derivación aunque la quemadura cutánea sea pequeña.']
  };
  const el4 = () => { /* el ayası */
    const P = [['M64 98L34 60', 21], ['M78 70L66 22', 18], ['M96 66L94 8', 19], ['M114 70L122 16', 18], ['M130 82L148 40', 15]], a = 'M58 92Q70 62 98 62Q136 64 138 90Q138 118 122 138V160H78V138Q62 124 58 92Z';
    return P.map((q) => yo(q[0], '', v('deri2'), q[1] + 3)).join('') + yo(a, v('deri'), v('deri2'), 2) + P.map((q) => yo(q[0], '', v('deri'), q[1])).join('') + yo(a, v('deri')) + yo('M72 88Q84 96 78 132M76 84Q104 92 128 82M82 102Q108 106 130 96M60 47l9 -2M88 34h12M88 50h12M112 46l12 2M70 48l12 -3M134 58l10 4M46 76l8 -9', '', v('deri2'), 1.5, 'opacity:.75');
  };
  VIZ.rs03_yanik = (el) => SEKIL.sahne(el, {
    baslik: 'Decisión de derivar a un centro de quemados', vb: [640, 400], vbDar: [360, 640], hareket: true,
    secenek: { id: 'y', ad: 'Tipo de quemadura', liste: Object.keys(YN).map((d) => ({ d, ad: YN[d][0] })) },
    param: [{ id: 'a', ad: 'Superficie de piel quemada (ejemplo)', min: 1, max: 30, adim: 1, deger: 6, birim: '% SCTQ' }],
    ciz: (S, t, p) => {
      const D = S.dar, sevk = p.y !== 'govde' || p.a > 10;
      /* vücut yüzeyi: 100 kare */
      const ox = 4, a = 20.5, b = 8, h = 9.6, kare = ([i, j]) => { const x = ox + j * a + (9 - i) * b, y = 26 + i * h; return `M${N(x + b)} ${N(y)}h${a}l${-b} ${h}h${-a}Z`; };
      let o = S.t(0, 14, 'Superficie corporal: un cuadrado = 1%', { c: 'b k' }) + yo(SIRA.slice(p.a).map(kare).join(''), v('deri'), v('deri2'), 0.9) + yo(SIRA.slice(0, p.a).map(kare).join(''), v('kirmizi'), v('arter2'), 1) + yo(`M${ox} ${26 + 10 * h}h${10 * a}l${10 * b} ${-10 * h}v6l${-10 * b} ${10 * h}h${-10 * a}Z`, v('deri2'), v('deri2'), 1);
      /* tutulan doku */
      const W = 290, clip = `<defs><clipPath id="rs03-yan"><rect x="0" y="-62" width="${W}" height="198" rx="12"/></clipPath></defs>`;
      let z = '';
      if (p.y === 'inh') {
        const is = (n) => Array.from({ length: n }, (_, i) => el2(119 + ((i * 0.7549) % 1) * 52, -56 + ((i * 0.5698) % 1) * 118, 2.4 + (i % 3), 2 + (i % 2), v('komur'), '', 0, 'opacity:.8')).join('');
        const tr = [[yol([[145, -62], [145, 0], [145, 56]]), 64], [yol([[145, 50], [112, 82], [70, 112], [30, 138]]), 42], [yol([[145, 50], [178, 82], [220, 112], [262, 138]]), 42]];
        z = dk(0, -62, W, 198, 0, kr(v('akc'), 45, 'var(--paper)')) + tr.map((q) => yo(dd(q[0]), '', v('kenar'), q[1] + 12)).join('') + tr.map((q) => yo(dd(q[0]), '', v('kikirdak'), q[1] + 8)).join('') + tr.map((q) => yo(dd(q[0]), '', kr(v('kirmizi'), 50, v('dermis')), q[1])).join('');
        for (let y = -54; y < 40; y += 15) z += yo(`M113 ${y}h-7M177 ${y}h7`, '', v('kenar'), 4);
        z += `<g style="opacity:.9">${is(20)}</g>`;
        [tr[1][0], tr[2][0]].forEach((q, k) => { const yy = [[145 + (k ? 8 : -8), -62], [145 + (k ? 8 : -8), 30], ...q.slice(6)]; for (let i = 0; i < 6; i++) { const u = (t * 0.22 + i / 6) % 1, c = S.boyunca(yy, u); z += el2(c[0] + 6 * Math.sin(t * 2 + i * 2), c[1], 9 + 5 * u, 7 + 4 * u, v('komur'), '', 0, `opacity:${N(0.42 * (1 - u * 0.6))}`); } });
      } else if (p.y === 'ozel') {
        z = dk(0, -62, W, 198, 0, kr(v('cam'), 14, 'var(--paper)')) + gr(8, -44, el4()) + gr(8, -44, yo('M76 98Q84 78 106 82Q126 86 122 106Q116 124 96 122Q78 118 76 98Z', v('kirmizi'), v('arter2'), 1.4, 'opacity:.85') + el2(92, 98, 9, 6, kr(v('yag'), 60, 'white'), v('yag2'), 1.2) + el2(108, 106, 7, 5, kr(v('yag'), 60, 'white'), v('yag2'), 1.2) + yo('M94 26V44', '', v('kirmizi'), 14, 'opacity:.8') + el2(94, 34, 5, 7, kr(v('yag'), 60, 'white'), v('yag2'), 1.1));
        z += S.t(180, -34, ['cara', 'manos', 'pies', 'región genital', 'periné', 'articulación grande'], { c: 'b k', lh: 27 });
      } else {
        z = dk(0, -62, W, 70, 0, kr(v('cam'), 14, 'var(--paper)')) + deriK(W, { bez: p.y === 'govde' ? [40, 252] : [34], kizar: 0.1 });
        if (p.y === 'govde') z += yo('M62 -3Q76 4 84 44Q146 66 206 44Q216 8 230 -3Z', v('kirmizi'), v('arter2'), 1.4, 'opacity:.62') + [[104, 26, 18], [152, 34, 25], [198, 20, 14]].map(([x, rx, ry]) => yo(`M${x - rx} 2C${x - rx} ${-ry * 1.5} ${x + rx} ${-ry * 1.5} ${x + rx} 2Q${x} 12 ${x - rx} 2Z`, kr(v('yag'), 55, 'white'), v('kirmizi'), 2.4) + yo(`M${x - rx * 0.6} ${-ry * 0.55}Q${x - rx * 0.4} ${-ry * 0.95} ${x} ${-ry}`, '', 'white', 2.6)).join('');
        if (p.y === 'uc') z += yo('M54 -4Q72 40 88 96Q150 122 210 98Q226 40 240 -4Z', v('beyaz'), v('kemik2'), 2) + yo('M54 -5Q80 -9 100 -5T150 -7T200 -5T240 -4Q226 10 204 13Q180 7 154 16Q120 9 96 15Q68 10 54 -5Z', v('komur'), 'black', 1.4) + yo('M98 10L106 34L100 50M152 14L148 44L156 66M204 11L198 36', '', v('komur'), 2.4) + yo('M92 70q24 10 44 2M150 86q22 8 40 -2M88 52q10 8 20 4M170 52q14 8 28 0', '', v('kemik2'), 1.6);
        if (p.y === 'elek') z += yo('M134 -4L158 -4L152 30L160 62L148 92L156 136H126L134 94L128 60L138 30Z', v('komur'), v('kirmizi'), 4, 'opacity:.88') + yo('M142 8L148 40L138 70L146 100L140 134', '', v('sinir'), 2.4, `opacity:${(t * 4) % 1 < 0.5 ? 1 : 0.35}`) + yo('M290 -60Q220 -60 178 -38', '', v('lastik'), 13) + yo('M178 -38L160 -24', '', v('hekim'), 5) + yo('M176 -42L158 -27M180 -34L163 -20', '', v('hekim'), 2) + ((t * 5) % 1 < 0.65 ? yo('M157 -23L147 -18L154 -14L143 -4', '', v('sinir'), 3.4) + yo('M157 -22L164 -12L158 -9L165 -3', '', v('sinir'), 2.2) : '');
        if (p.y === 'kimya') { z += yo('M92 -3Q100 34 120 26Q130 52 152 44Q172 58 182 28Q200 26 206 -3Z', kr(v('yag2'), 55, v('kirmizi')), v('arter2'), 2) + yo('M96 -3Q104 22 120 15Q134 36 152 30Q170 40 180 16Q194 14 202 -3Z', kr(v('yaprak'), 60, 'white'), v('yaprak'), 1.4, 'opacity:.85') + [0, 1, 2, 3].map((i) => { const u = (t * 0.5 + i / 4) % 1; return el2(118 + i * 20, 14 - 26 * u, 2 + 3 * u, 2 + 3 * u, '', v('yaprak'), 1.4, `opacity:${N(1 - u)}`); }).join('') + gr(188, -42, yo('M-22 -20L10 -20L18 -10L34 -10V8L18 8L10 18L-22 18Z', kr(v('cam'), 70, 'transparent'), v('kenar'), 2) + yo('M-20 -2H18L34 4V7L18 7L10 17H-20Z', v('yaprak')) , -1, 1) + [0, 1].map((i) => { const u = (t * 0.9 + i / 2) % 1; return gr(150, -36 + 34 * u, yo('M0 -7C5 0 5 6 0 6S-5 0 0 -7Z', v('yaprak'), 'white', 1)); }).join(''); }
      }
      o += gr(0, 218, clip + `<g clip-path="url(#rs03-yan)">${z}</g>` + dk(0, -62, W, 198, 12, '', v('kenar'), 1.4));
      o += S.t(0, 150, { govde: 'Corte de piel: espesor parcial', ozel: 'Zonas sin umbral de superficie', uc: 'Corte de piel: espesor total', elek: 'Trayecto profundo de la corriente', kimya: 'Corte de piel: erosión química', inh: 'Hollín en la tráquea y los bronquios' }[p.y], { c: 'b k' });
      /* alan sütunu ve yol ayrımı */
      const ch = D ? 190 : 300, cy = 30, Y = (q) => cy + ch - (q / 30) * ch; let r = S.t(16, 14, '% SCTQ', { a: 'middle', c: 'b k' });
      r += dk(2, cy, 28, ch, 4, 'var(--paper)', 'var(--ink)', 1.6) + dk(4, Y(p.a), 24, cy + ch - Y(p.a), 2, sevk ? v('kirmizi') : v('hekim')); for (let q = 0; q <= 30; q += 10) r += yo(`M30 ${N(Y(q))}h7`, '', 'var(--ink)', 1.6) + S.t(41, Y(q) + 5, q, { c: q === 10 ? 'b k' : 'k' });
      if (p.y === 'govde') r += yo(`M-4 ${N(Y(10))}H37`, '', 'var(--crit)', 3);
      const gx = D ? 178 : 160, yv = D ? 112 : 138, ya = D ? 218 : 320, xk = gx + 64, kav = [gx - (D ? 92 : 76), (yv + ya) / 2], ust = yol([kav, [gx - 50, (yv + ya) / 2], [gx - 30, yv + 8], [xk - 44, yv + 2]]), alt = yol([kav, [gx - 50, (yv + ya) / 2], [gx - 30, ya - 2], [xk - 44, ya + 2]]);
      const yl = (q, on) => yo(dd(q), '', on ? v('asfalt') : kr(v('asfalt'), 35, 'var(--paper)'), 20) + yo(dd(q), '', v('beyaz'), 1.6, 'stroke-dasharray:8 8');
      r += (sevk ? yl(alt, 0) + yl(ust, 1) : yl(ust, 0) + yl(alt, 1));
      const hs = D ? 0.78 : 1;
      r += op(sevk ? 1 : 0.35, gr(xk, yv + 10, hastane(), hs) + gr(xk + 30 * hs, yv + 10 - 93 * hs, yo('M0 -2C-13 -8 -9 -20 -3 -27C-3 -20 3 -20 2 -32C13 -24 14 -8 0 -2Z', v('hekim'), v('kirmizi'), 1.8) + yo('M1 -4C-5 -7 -3 -13 1 -17C5 -12 6 -7 1 -4Z', v('sinir')), 0.9)) + op(sevk ? 0.35 : 1, gr(xk, ya + 10, hastane(), hs * 0.72));
      r += S.t(xk, yv + 28, 'centro de quemados', { a: 'middle', c: 'b k', renk: sevk ? 'crit' : 'muted' }) + S.t(xk, ya + 28, 'otros criterios', { a: 'middle', c: 'b k', renk: sevk ? 'muted' : 'ink' });
      const q = S.boyunca(sevk ? ust : alt, kis((t % 5) / 3.4, 0, 0.93)); r += gr(q[0], q[1] + 8, ambulans(t, true), D ? 0.52 : 0.62);
      return D ? gr(34, 2, o) + gr(20, 378, r) : gr(6, 4, o) + gr(340, 14, r);
    },
    metin: (p) => (p.y === 'govde' ? `${YN.govde[1]} Según K8, área ${p.a}%: ${p.a > 10 ? 'al superar el 10%, se deriva al centro de quemados.' : 'no se cumple el criterio de área (umbral: más del 10%).'}` : YN[p.y][1]) + K(607) + (p.y === 'govde' && p.a <= 10 ? ' Valore además, por separado, el efecto de la enfermedad asociada, la prioridad del traumatismo, los recursos de atención pediátrica y la necesidad de apoyo especial.' + K(607) : '')
  });

  VIZ.rs03_pay = (el) => SEKIL.cizim(el, {
    baslik: 'Porcentajes de la superficie corporal total', giris: 'Pulse un número: compare el porcentaje del adulto y del niño.' + K(607),
    gorunumler: [
      { ad: 'Adulto', resim: '../img/resus/03-pay.webp', en: 1024, boy: 683, kirp: [0, 0, 560, 683], noktalar: [
        { x: 158, y: 74, ad: 'Cabeza: 9', metin: 'En el adulto, la cabeza es el 9% de la superficie; en el niño, esta proporción es el doble.' + K(607) },
        { x: 76, y: 263, ad: 'Cada brazo: 9', metin: 'En el adulto, cada brazo es el 9%.' + K(607) },
        { x: 158, y: 208, ad: 'Tronco anterior: 18', metin: 'En el adulto, la cara anterior del tronco es el 18%.' + K(607) },
        { x: 411, y: 210, ad: 'Tronco posterior: 18', metin: 'En el adulto, la cara posterior del tronco es el 18%.' + K(607) },
        { x: 158, y: 352, ad: 'Periné: 1', metin: 'El periné es el 1%; el área es pequeña, pero su afectación por sí sola es criterio de derivación.' + K(607) },
        { x: 111, y: 499, ad: 'Cada pierna: 18', metin: 'En el adulto, cada pierna es el 18%.' + K(607) }
      ] },
      { ad: 'Niño', resim: '../img/resus/03-pay.webp', en: 1024, boy: 683, kirp: [560, 222, 464, 461], noktalar: [
        { x: 683, y: 293, ad: 'Cabeza: 18', metin: 'En el niño, la cabeza es el 18%, el doble de la proporción del adulto.' + K(607) },
        { x: 630, y: 420, ad: 'Cada brazo: 10', metin: 'En esta figura, en el niño se anota el 10% para cada brazo.' + K(607) },
        { x: 683, y: 401, ad: 'Tronco anterior: 16', metin: 'En el niño, la cara anterior del tronco es el 16%.' + K(607) },
        { x: 892, y: 401, ad: 'Tronco posterior: 16', metin: 'En el niño, la cara posterior del tronco es el 16%.' + K(607) },
        { x: 683, y: 486, ad: 'Periné: 1', metin: 'El periné es el 1% también en el niño.' + K(607) },
        { x: 655, y: 560, ad: 'Cada pierna: 14', metin: 'En el niño, cada pierna es el 14%; es menor que en el adulto.' + K(607) }
      ] }
    ]
  });
})();
