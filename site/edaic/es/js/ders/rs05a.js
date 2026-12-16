(function () {
  'use strict';
  const VIZ = window.VIZ;
  const { ticker, RM } = window.VIZ_YARDIM;
  const K = (s) => ` [[K8 C2 s. ${s}]]`;
  const N = (x) => Math.round(x * 10) / 10;
  const v = (n) => `var(--rs05a-${n})`;
  const kr = (a, n, b) => `color-mix(in srgb, ${a} ${n}%, ${b})`;
  const kis = (x, a, b) => Math.max(a, Math.min(b, x));
  const gec = (a, b, x) => { const u = kis((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const gau = (u, c, w) => Math.exp(-(((u - c) / w) ** 2));
  const bs = (t, f = 1.83) => 0.5 - 0.5 * Math.cos(2 * Math.PI * f * t);
  /* ham çizim parçaları */
  const yo = (d, f, c, w, ek) => `<path d="${d}" style="fill:${f || 'none'};stroke:${c || 'none'};stroke-width:${w || 1.5};stroke-linejoin:round;stroke-linecap:round;${ek || ''}"/>`;
  const el2 = (x, y, rx, ry, f, c, w, ek) => `<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(Math.max(0, rx))}" ry="${N(Math.max(0, ry))}" style="fill:${f || 'none'};stroke:${c || 'none'};stroke-width:${w || 1.5};${ek || ''}"/>`;
  const dk = (x, y, w, h, r, f, c, k, ek) => `<rect x="${N(x)}" y="${N(y)}" width="${N(Math.max(0, w))}" height="${N(Math.max(0, h))}" rx="${r}" style="fill:${f || 'none'};stroke:${c || 'none'};stroke-width:${k || 1.5};${ek || ''}"/>`;
  const gr = (x, y, ic, s = 1, sy) => `<g transform="translate(${N(x)} ${N(y)}) scale(${Math.round(s * 1000) / 1000} ${Math.round((sy == null ? Math.abs(s) : sy) * 1000) / 1000})">${ic}</g>`;
  const op = (o, ic) => `<g style="opacity:${Math.round(o * 100) / 100}">${ic}</g>`;
  const dd = (p) => 'M' + p.map((q) => N(q[0]) + ' ' + N(q[1])).join('L');
  const yz = (x, y, s, b, c, a = 'middle', w = 800) => `<text x="${N(x)}" y="${N(y)}" text-anchor="${a}" style="font:${w} ${b}px system-ui,sans-serif;fill:${c};font-variant-numeric:tabular-nums">${s}</text>`;
  const yol = (p, n = 8) => {
    const o = [];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
      for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t2 + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t3))); }
    }
    o.push(p[p.length - 1]); return o;
  };
  const boru = (L, kenar, ic) => L.map(([p, w]) => yo(dd(p), '', kenar, w + 3)).join('') + L.map(([p, w]) => yo(dd(p), '', ic, w)).join('') + L.map(([p, w]) => yo(dd(p), '', kr('white', 45, ic), w * 0.22, 'opacity:.55')).join('');
  const orne = (x0, x1, f, ad = 1.5) => { const o = []; for (let x = x0; x <= x1 + 0.01; x += ad) o.push([x, f(x)]); return o; };
  /* bası oku: ucu (x, y) noktasında */
  const bok = (x, y, c = 'var(--ink)', k = 1) => yo(`M${N(x - 5 * k)} ${N(y - 38 * k)}H${N(x + 5 * k)}V${N(y - 16 * k)}H${N(x + 13 * k)}L${N(x)} ${N(y)}L${N(x - 13 * k)} ${N(y - 16 * k)}H${N(x - 5 * k)}Z`, c, 'var(--paper)', 1.5);
  const art = v('arter'), art2 = v('arter2'), ven = v('ven'), ven2 = v('ven2');
  const tarama = (id) => `<defs><pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" style="fill:var(--crit-soft)"/><path d="M0 0V7" style="stroke:var(--crit);stroke-width:1.4;opacity:.55"/></pattern></defs>`;

  /* ---------- organlar ---------- */
  /* dört odacıklı kalp kesiti, merkez 0,0, ≈ 106×112; b: bası (0 gevşek, 1 sıkışık); o.kas, o.sub */
  const kalp = (b = 0, o = {}) => {
    const kas = o.kas || v('kas'), q = 1 - 0.34 * b;
    const oda = (cx, cy, d, f, c) => `<g transform="translate(${cx} ${cy}) scale(${N(q * 100) / 100}) translate(${-cx} ${-cy})">${yo(d, f, c, 1.3)}</g>`;
    const kapak = (x1, y1, x2, y2) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + (b > 0.4 ? 4 : 12), ac = b > 0.4 ? 0.6 : 5.5; return yo(`M${x1} ${y1}Q${N((x1 + mx) / 2 - ac * 0.4)} ${N(my)} ${N(mx - ac)} ${N(my)}M${x2} ${y2}Q${N((x2 + mx) / 2 + ac * 0.4)} ${N(my)} ${N(mx + ac)} ${N(my)}`, '', v('beyaz'), 3) + yo(`M${x1} ${y1}Q${N((x1 + mx) / 2 - ac * 0.4)} ${N(my)} ${N(mx - ac)} ${N(my)}M${x2} ${y2}Q${N((x2 + mx) / 2 + ac * 0.4)} ${N(my)} ${N(mx + ac)} ${N(my)}`, '', v('kenar'), 1); };
    return yo('M-34 -40C-54 -32 -58 -4 -48 14C-42 36 -10 60 26 64C48 60 59 32 54 4C54 -20 48 -38 28 -44C10 -50 -14 -50 -34 -40Z', kas, v('kas2'), 1.8)
      + oda(-29, -15, 'M-33 -33C-47 -25 -50 -6 -43 5C-34 9 -20 7 -13 1C-9 -14 -11 -28 -17 -35Z', ven, ven2)
      + oda(22, -21, 'M2 -37C-3 -26 -2 -12 4 -5C16 1 32 -1 41 -8C44 -20 40 -34 28 -38Z', art, art2)
      + oda(-16, 27, 'M-42 12C-37 27 -14 45 10 52C6 36 -2 18 -9 7C-20 12 -32 15 -42 12Z', ven, ven2)
      + (o.sub ? yo('M5 5C8 24 16 43 25 53C38 46 43 26 40 1C30 8 16 9 5 5Z', '', o.sub, 8) : '')
      + oda(25, 25, 'M6 5C8 23 16 42 25 51C37 45 42 26 39 2C30 8 16 9 6 5Z', art, art2)
      + kapak(-41, 7, -12, 4) + kapak(6, 0, 40, -3)
      + yo('M-44 -26Q-50 -8 -44 8M44 -24Q50 0 46 20', '', kr('white', 40, kas), 2, 'opacity:.5');
  };
  const beyin = (f = v('beyin')) => yo('M6 12Q9 24 8 34H18Q18 24 22 12Z', kr(f, 80, v('beyin2')), v('beyin2'), 1.2) + el2(22, 14, 14, 9, kr(f, 70, v('beyin2')), v('beyin2'), 1.3) + yo('M11 13Q22 9 34 13M11 17Q22 14 34 17', '', v('beyin2'), 0.9)
    + yo('M-38 4C-46 -12 -32 -30 -12 -31C4 -38 28 -32 35 -16C44 -6 38 10 24 11C10 16 -2 12 -12 17C-26 20 -36 14 -38 4Z', f, v('beyin2'), 1.8)
    + yo('M-30 -8Q-22 -18 -18 -8T-8 -10M-14 -26Q-6 -20 -8 -12Q-2 -4 6 -8M4 -31Q4 -22 12 -20Q10 -10 18 -6M22 -26Q20 -16 30 -12M-30 6Q-16 -2 -4 4T18 2M-22 12Q-12 6 -4 10', '', v('beyin2'), 1.3);
  /* akciğer: ayna=1 resmin solundaki, -1 sağındaki */
  const akciger = (b = 1, f = v('akc')) => `<g transform="scale(${N(b * 100) / 100} ${N((0.6 + 0.4 * b) * 100) / 100})">` + yo('M-4 -62C-26 -66 -54 -14 -56 50C-46 66 -20 58 -3 46C2 18 2 -8 4 -28C6 -46 4 -58 -4 -62Z', f, v('akc2'), 1.8) + yo('M-3 4Q-26 16 -55 10M-12 -10Q-30 -30 -34 -34M-6 -14Q-22 -14 -40 -8M-6 10Q-24 28 -38 46M-4 14Q-14 34 -14 48', '', kr(v('akc2'), 60, f), 1.3) + '</g>';

  /* göğsün enine kesiti, sternum üstte; d: çökme (1 cm = 7 birim); ≈ 226×152 */
  const gogus = (d, o = {}) => {
    const T = -75 + d, dis = (s, t) => `M${-112 * s} 6C${-113 * s} -42 ${-84 * s} ${-70 * s} ${-46 * s} ${N(-74 * s + d * 0.28)}C-26 ${N(t - d * 0.3)} -18 ${N(t)} 0 ${N(t)}C18 ${N(t)} 26 ${N(t - d * 0.3)} ${46 * s} ${N(-74 * s + d * 0.28)}C${84 * s} ${-70 * s} ${113 * s} -42 ${112 * s} 6C${110 * s} 52 ${70 * s} ${75 * s} 0 ${75 * s}C${-70 * s} ${75 * s} ${-110 * s} 52 ${-112 * s} 6Z`;
    const akc = (m) => yo(`M${m * 92} 6C${m * 94} -32 ${m * 70} -55 ${m * 44} ${N(-57 + d * 0.3)}C${m * 30} ${N(-54 + d * 0.7)} ${m * (34 + d * 0.16)} -12 ${m * (33 + d * 0.16)} 8C${m * 32} 28 ${m * 34} 46 ${m * 48} 53C${m * 78} 50 ${m * 92} 34 ${m * 92} 6Z`, v('akc'), v('akc2'), 1.4) + yo(`M${m * 44} -4Q${m * 60} -20 ${m * 72} -24M${m * 44} 4Q${m * 64} 6 ${m * 82} 2M${m * 44} 12Q${m * 60} 28 ${m * 70} 36`, '', kr(v('akc2'), 55, v('akc')), 1.4);
    const kab = `M-97 6C-98 -36 -73 -60 -44 ${N(-62 + d * 0.3)}L-16 ${N(T + 9)}M97 6C98 -36 73 -60 44 ${N(-62 + d * 0.3)}L16 ${N(T + 9)}M-97 6C-96 42 -60 62 -22 50M97 6C96 42 60 62 22 50`;
    const ust = T + 15, alt = 26, sy = (alt - ust) / 86, cy = (alt + ust) / 2;
    const at = o.at || 0;
    const kk = el2(0, 0, 38, 42, v('kas'), v('kas2'), 1.6) + yo('M-30 -20C-18 -40 18 -40 26 -24C12 -24 -10 -14 -22 6C-32 2 -34 -10 -30 -20Z', ven, ven2, 1.2) + el2(9, 8, 17 - 4 * at, 20 - 5 * at, art, art2, 1.2);
    return yo(dis(1, T), v('deri'), v('deri2'), 1.8) + yo(dis(0.955, T + 4), v('yag')) + yo(dis(0.92, T + 7), v('kas')) + yo('M-94 6C-96 -34 -71 -58 -44 ' + N(-59 + d * 0.3) + `L0 ${N(T + 13)}L44 ${N(-59 + d * 0.3)}C71 -58 96 -34 94 6C92 40 60 60 0 58C-60 60 -92 40 -94 6Z`, kr(v('akc2'), 55, v('deri')))
      + akc(-1) + akc(1) + yo(kab, '', v('kemik2'), 8) + yo(kab, '', v('kemik'), 5.5, 'stroke-dasharray:24 9')
      + yo('M-24 48L-34 62L-12 58L0 74L12 58L34 62L24 48Z', v('kemik'), v('kemik2'), 1.4) + el2(0, 41, 21, 14, v('kemik'), v('kemik2'), 1.4) + el2(0, 59, 6, 4.5, v('yag'), v('kemik2'), 1.2)
      + gr(6 + d * 0.06, cy, kk, 1 + d * 0.004, sy) + el2(24, 33, 6.5, 6.5, art, art2, 1.3) + el2(-4, 25, 5, 3, v('mide'), v('mide2'), 1)
      + dk(-19, T + 4, 38, 10, 4, v('kemik'), v('kemik2'), 1.5);
  };
  /* mekanik bası cihazı: gogus ile aynı koordinat */
  const cihaz = (d) => {
    const T = -75 + d;
    return yo('M-128 74H128Q134 74 134 80V84Q134 90 128 90H-128Q-134 90 -134 84V80Q-134 74 -128 74Z', v('koyu'), v('kenar'), 1.6)
      + yo('M-126 78C-134 -10 -120 -92 -40 -122M126 78C134 -10 120 -92 40 -122', '', v('kenar'), 17) + yo('M-126 78C-134 -10 -120 -92 -40 -122M126 78C134 -10 120 -92 40 -122', '', v('metal'), 13)
      + dk(-10, -116, 20, T - 12 + 116, 2, v('metal2'), v('kenar'), 1.4) + yo(`M-4 -106V${N(T - 14)}`, '', v('beyaz'), 2, 'opacity:.7') + yo(`M-14 ${N(T - 16)}H14L24 ${N(T)}Q0 ${N(T + 5)} -24 ${N(T)}Z`, v('koyu'), v('kenar'), 1.4)
      + dk(-44, -168, 88, 56, 12, v('beyaz'), v('kenar'), 1.8) + dk(-44, -130, 88, 8, 0, v('metal2')) + dk(-26, -160, 34, 18, 3, v('ekran')) + yo('M-22 -150L-18 -156L-14 -147L-10 -156L-6 -147L-2 -153L3 -150', '', v('iz'), 1.4) + el2(24, -151, 6, 6, 'var(--ok)', v('kenar'), 1.2);
  };

  /* ---------- 1 · dolaşım ve basınç farkı ---------- */
  const fark = (m) => (m >= 5 ? 0 : (1 - m / 5) ** 1.7);
  VIZ.rs05a_akim = (el) => SEKIL.sahne(el, {
    baslik: 'Presión en la aorta y el corazón derecho tras la parada', vb: [640, 350], vbDar: [360, 630], hareket: true,
    secenek: { id: 'k', ad: 'Situación', liste: [{ d: 'yok', ad: 'Sin RCP' }, { d: 'kpr', ad: 'RCP eficaz' }, { d: 'hava', ad: 'RCP + hiperventilación' }] },
    param: [{ id: 's', ad: 'Tras la parada', min: 0, max: 8, adim: 0.5, deger: 1, birim: 'min' }],
    ciz: (S, t, p) => {
      const D = S.dar, kpr = p.k !== 'yok', hv = p.k === 'hava', F = fark(p.s), b = kpr ? bs(t) : 0;
      const hiz = kpr ? (hv ? 0.05 : 0.16) : 0.5 * F, aW = kpr ? (hv ? 11 : 12.5) + 2 * b : 9 + 6 * F, vW = kpr ? 14 : 19 - 8 * F;
      const sis = hv ? 0.5 + 0.5 * Math.sin(t * 4.2) : kpr ? 0.08 : 0, ak = hv ? 1 + 0.14 * sis : 0.94, tv = hv ? 5 + 2 * (1 - sis) : vW;
      const aort = yol([[154, 158], [150, 122], [172, 100], [204, 108], [219, 140], [221, 220], [214, 272], [180, 302]]), kar = yol([[177, 101], [180, 82], [170, 62]]);
      const svc = yol([[132, 60], [120, 84], [112, 118], [113, 162]]), ivc1 = yol([[120, 303], [92, 284], [88, 244]]), ivc2 = yol([[88, 248], [92, 222], [110, 198]]), kor = yol([[160, 150], [190, 156], [201, 184], [196, 214], [180, 236]]);
      let o = '';
      o += yo('M70 112C44 130 34 190 36 258Q96 238 150 244Q206 238 264 258C266 190 256 130 230 112', kr(v('deri'), 26, 'var(--paper)'), v('deri2'), 1.4, 'opacity:.8') + yo('M36 258Q96 232 150 242Q206 232 264 258', '', v('kas2'), 3);
      o += gr(92, 186, akciger(ak), 1.02) + gr(208, 186, akciger(ak), -1.02, 1.02);
      const kilcal = [0, 8, 16, 24].map((q) => yo(`M184 ${N(298 + q * 0.5)}Q150 ${N(292 + q * 1.7)} 116 ${N(299 + q * 0.5)}`, '', q < 12 ? art2 : ven2, 2.2)).join('');
      o += kilcal + boru([[ivc1, vW], [svc, (vW + tv) / 2], [ivc2, tv]], ven2, ven) + boru([[kar, aW * 0.55], [aort, aW]], art2, art);
      o += gr(148, 34, beyin(F < 0.02 && !kpr ? kr(v('beyin'), 45, v('metal')) : v('beyin')), 0.95);
      o += gr(150, 192, kalp(b), 0.92) + boru([[kor, 4.5]], art2, art);
      const ak2 = (pts, r, n, c, q = 1) => hiz ? S.akis(pts, t, { n, hiz: hiz * q, r, renk: c }) : '';
      o += op(hiz ? 1 : 0.55, ak2(aort, 3.2, 8, v('beyaz')) + ak2(kar, 2.4, 3, v('beyaz'), 2) + ak2(kor, 2, 4, v('beyaz'), 1.5) + ak2(svc, 3, 4, v('beyaz'), 1.4) + ak2(ivc1, 3.2, 3, v('beyaz'), 1.6) + ak2(ivc2, 2.6, 2, v('beyaz'), 2));
      if (kpr) o += bok(128, 166 + 8 * b, 'var(--ink)', 0.8);
      o += S.t(234, 96, 'Aorta', { c: 'b k' }) + S.t(242, 254, 'Coronaria', { c: 'b k' }) + S.cizgi([[200, 214], [234, 248]], { renk: 'muted', w: 1.2 }) + S.t(196, 42, 'Cerebro', { c: 'b k' }) + S.t(6, 300, ['Venas', 'sistémicas'], { c: 'b k', lh: 15 });
      if (hv) o += S.rozet(64, 330, 'Retorno venoso ↓', { dolgu: 'warn-soft', renk: 'warn', w: 112 });
      if (kpr) o += S.rozet(hv ? 214 : 150, 334, hv ? 'GC ↓' : 'GC: 25–30% del normal', { dolgu: hv ? 'crit-soft' : 'ok-soft', renk: hv ? 'crit' : 'ok', w: hv ? 70 : 178 });
      else if (!F) o += S.rozet(150, 334, 'Flujo detenido', { dolgu: 'crit-soft', renk: 'crit', w: 96 });
      let s = gr(D ? 30 : 4, 0, o);
      /* basınç eğrileri */
      const gx = D ? 34 : 344, gy = D ? 384 : 34, gw = D ? 312 : 282, gh = D ? 190 : 258, X = (m) => gx + m / 9 * gw, Y = (u) => gy + gh - u * gh;
      const A0 = (m) => 0.24 + 0.66 * fark(m), V0 = (m) => 0.24 - 0.17 * fark(m);
      const pul = (m) => bs(m - p.s, 3), yer = (m) => gec(p.s, p.s + 0.35, m);
      const A = (m) => (kpr && m > p.s ? A0(m) + ((hv ? 0.33 + 0.12 * pul(m) : 0.46 + 0.22 * pul(m)) - A0(m)) * yer(m) : A0(m)), R = (m) => (kpr && m > p.s ? V0(m) + ((hv ? 0.21 + 0.17 * pul(m) : 0.1 + 0.24 * pul(m)) - V0(m)) * yer(m) : V0(m));
      const aP = orne(0, 9, A, 0.04).map((q) => [X(q[0]), Y(q[1])]), vP = orne(0, 9, R, 0.04).map((q) => [X(q[0]), Y(q[1])]);
      s += yo(dd(aP.concat(vP.slice().reverse())) + 'Z', 'var(--accent-soft)', '', 1);
      [0, 2, 4, 6, 8].forEach((m) => { s += yo(`M${N(X(m))} ${gy}v${gh}`, '', 'var(--line)', 1) + S.t(X(m), gy + gh + 17, String(m), { a: 'middle', c: 'k m' }); });
      s += yo(`M${gx} ${gy}v${gh}h${gw}`, '', 'var(--ink)', 1.6) + S.t(gx + gw / 2, gy + gh + 37, 'Tras la parada (min)', { a: 'middle', c: 'k' }) + S.t(gx - 12, gy + gh / 2, 'Presión', { a: 'middle', c: 'k', r: -90 });
      if (!kpr) s += S.cizgi([ [X(5), gy + 34], [X(5), gy + gh]], { renk: 'crit', w: 1.8, kesik: true }) + S.t(X(5) + 6, gy + 46, ['≈5 min: cesa el flujo', 'coronario y cerebral'], { c: 'b k', renk: 'crit', lh: 16 });
      s += S.cizgi(aP, { renk: art, w: 2.8 }) + S.cizgi(vP, { renk: ven, w: 2.8 }) + S.cizgi([ [X(p.s), gy], [X(p.s), gy + gh]], { renk: 'ink', w: 1.6 });
      s += S.daire(X(p.s), Y(A0(p.s)), 5, { dolgu: art, renk: 'paper' }) + S.daire(X(p.s), Y(V0(p.s)), 5, { dolgu: ven, renk: 'paper' });
      s += S.t(X(kpr ? 5.6 : 2.2), Y(kpr ? 0.76 : 0.62), 'Aorta', { c: 'b k', renk: art }) + S.t(X(5.6), kpr ? Y(0.025) : Y(0.24) + 20, 'Corazón derecho', { c: 'b k', renk: ven });
      if (!kpr && p.s > 0.4 && p.s < 4) s += S.ok([ [X(p.s), Y(V0(p.s)) - 6], [X(p.s), Y(A0(p.s)) + 6]], { cift: true, renk: 'accent', w: 2.4 });
      if (kpr) s += S.t(Math.min(X(p.s) + 8, gx + gw - 92), gy + 46, 'Inicio de la RCP', { c: 'b k', renk: 'ok' });
      return s;
    },
    metin: (p) => p.k === 'kpr' ? 'Al comprimir el tórax, se comprime el corazón; las válvulas tricúspide y mitral se cierran y la sangre se eyecta hacia las arterias. En la relajación, el corazón se vuelve a llenar. Se restablece el gradiente entre la aorta y el corazón derecho; en las mejores condiciones, el gasto es del 25–30% del normal.' + K(1154)
      : p.k === 'hava' ? 'La hiperventilación eleva la presión intratorácica. Llega menos sangre al corazón y, aunque continúen las compresiones, la perfusión coronaria y cerebral disminuye.' + K(1154)
        : p.s < 5 ? 'El corazón se ha detenido, pero la presión aórtica sigue siendo mayor que la del corazón derecho. La sangre fluye hasta que desaparece este gradiente; mientras el lado arterial se vacía, las venas se dilatan.' + K(1154)
          : 'Las presiones se han igualado. En una parada sin compresiones, hacia el minuto 5 se detiene el flujo sanguíneo coronario y cerebral.' + K(1154)
  });

  /* ---------- 2 · verilen bası sayısı ---------- */
  VIZ.rs05a_sayac = (el) => SEKIL.sahne(el, {
    baslik: 'Compresiones en dos minutos', vb: [640, 350], vbDar: [360, 510], hareket: true, sure: 24,
    param: [{ id: 'h', ad: 'Frecuencia', min: 80, max: 160, adim: 5, deger: 110, birim: '/min' }, { id: 'f', ad: 'Fracción de compresión', min: 40, max: 95, adim: 5, deger: 80, birim: '%' }, { id: 'd', ad: 'Profundidad', min: 3, max: 7, adim: 0.5, deger: 5, birim: 'cm' }],
    ciz: (S, t, p) => {
      const D = S.dar, x0 = D ? 14 : 22, w = S.w - 2 * x0, y0 = 30, h = 50, fr = p.f / 100, X = (s) => x0 + s / 120 * w;
      const sn = Math.min(119.9, t * 5), bol = 24, bas = (sn % bol) < bol * fr;
      let o = tarama('rs05a-tr1') + dk(x0, y0, w, h, 4, 'var(--ok-soft)') + S.t(x0, 20, 'Dos minutos: compresiones e interrupciones', { c: 'b k' });
      let c = ''; const toplam = Math.round(p.h * p.f / 50);
      for (let k = 0; k < 5; k++) { const adet = Math.round((k + 1) * toplam / 5) - Math.round(k * toplam / 5); for (let i = 0; i < adet; i++) c += `M${N(X(k * bol + (i + 0.5) * bol * fr / adet))} ${y0 + 5}v${h - 10}`; o += dk(X(k * bol + bol * fr), y0, w * 0.2 * (1 - fr), h, 0, 'url(#rs05a-tr1)'); }
      o += yo(c, '', 'var(--ok)', D ? 0.7 : 1) + yo(`M${x0} ${y0}h${w}v${h}h${-w}Z`, '', 'var(--ink)', 1.2);
      [0, 30, 60, 90, 120].forEach((s) => { o += S.t(X(s), y0 + h + 17, s === 120 ? '120 s' : String(s), { a: s === 0 ? '' : s === 120 ? 'end' : 'middle', c: 'k m' }); });
      o += S.cizgi([ [X(sn), y0 - 5], [X(sn), y0 + h + 5]], { renk: 'accent', w: 3 });
      /* göğüs */
      const s = D ? 0.98 : 1.2, cx = D ? 124 : 160, cy = D ? 222 : 226, b = bas ? bs(t, p.h / 60) : 0, d = p.d * 7 * b, y = cy + (-75 + d) * s, cm = 7 * s, r0 = cy - 75 * s, rx = cx + 128 * s;
      o += gr(cx, cy, gogus(d), s) + bok(cx, y - 2, bas ? 'var(--ink)' : 'var(--muted)');
      o += dk(rx, r0 + 5 * cm, 26, cm, 0, 'var(--ok-soft)', 'var(--ok)', 1.2) + yo(`M${rx} ${N(r0)}V${N(r0 + 7.4 * cm)}`, '', 'var(--ink)', 1.8);
      for (let k = 0; k <= 7; k++) o += yo(`M${rx} ${N(r0 + k * cm)}h${k % 5 ? 7 : 13}`, '', 'var(--ink)', 1.2);
      o += S.t(rx + 18, r0 + 5, '0', { c: 'k m' }) + S.t(rx + 32, r0 + 5.9 * cm, '5–6 cm', { c: 'b k', renk: 'ok' });
      o += S.cizgi([ [cx + 20 * s, y + 4], [rx - 3, y]], { renk: 'accent', w: 1.4, kesik: true }) + yo(`M${rx - 11} ${N(y - 6)}L${rx - 1} ${N(y)}L${rx - 11} ${N(y + 6)}Z`, 'var(--accent)');
      o += S.t(cx, cy + 75 * s + 18, bas ? 'Comprimiendo' : 'Compresión detenida', { a: 'middle', c: 'b k', renk: bas ? 'ok' : 'crit' });
      const n = toplam, nx = D ? 94 : 520, ny = D ? 400 : 178;
      o += S.t(nx, ny - 48 + (D ? 12 : 0), 'Compresiones', { a: 'middle', c: 'b' }) + yz(nx, ny + (D ? 10 : 8), n, D ? 48 : 60, 'var(--accent)') + S.t(nx, ny + 34, `${p.h} × ${String(fr).replace('.', ',')} × 2`, { a: 'middle', c: 'k m' });
      const hr = p.h > 140 ? 'crit' : p.h > 120 || p.h < 100 ? 'warn' : 'ok', dr = p.d > 6 ? 'crit' : p.d < 5 ? 'warn' : 'ok', qx = D ? 262 : 520, qy = D ? 386 : 250;
      o += S.rozet(qx, qy, p.h > 120 ? 'Frecuencia excesiva' : p.h < 100 ? 'Frecuencia baja' : 'Frecuencia en rango', { renk: hr, dolgu: hr + '-soft', w: 150 }) + S.rozet(qx, qy + 34, p.d > 6 ? 'Muy profunda' : p.d < 5 ? 'Poca profundidad' : 'Profundidad en rango', { renk: dr, dolgu: dr + '-soft', w: 150 });
      return o;
    },
    metin: (p) => {
      const n = Math.round(p.h * p.f / 50), L = [`En dos minutos se dieron ${n} compresiones; este número disminuye cuando baja la frecuencia o la fracción.` + K(1157)];
      if (p.h > 140) L.push('En un gran estudio de registro, las frecuencias superiores a 140/min se acompañaban de una profundidad insuficiente.' + K(1157)); else if (p.h > 120 || p.h < 100) L.push('La frecuencia recomendada es de 100–120/min.' + K(1157));
      if (p.d < 5) L.push('Las compresiones son superficiales: la profundidad debe ser de al menos 5 cm.' + K(1157)); else if (p.d > 6) L.push('La profundidad no debe superar los 6 cm.' + K(1157));
      L.push('Mantenga las interrupciones por debajo de 10 segundos.' + K(1156));
      return L.join(' ');
    }
  });

  /* ---------- 3 · tek şok / ardışık şok ---------- */
  const simsek = (x, y, s) => gr(x, y, yo('M4 -22L-11 3H-2L-6 22L12 -5H3L9 -22Z', 'var(--warn)', v('ekran'), 1.4), s);
  VIZ.rs05a_sok = (el) => SEKIL.sahne(el, {
    baslik: 'ECG y presión arterial tras la descarga', vb: [640, 320], vbDar: [360, 340], hareket: true, sure: 12,
    secenek: { id: 'k', ad: 'Estrategia', liste: [{ d: 'tek', ad: 'Descarga única, comprima ya' }, { d: 'uc', ad: 'Tres descargas apiladas' }] },
    ciz: (S, t, p) => {
      const D = S.dar, tek = p.k === 'tek', x0 = D ? 10 : 20, pw = S.w - 2 * x0 - 8, X = (s) => x0 + 4 + s / 12 * pw, e0 = 88, b0 = 222;
      const sok = tek ? [2.6] : [2.6, 4.6, 6.6], son = sok[sok.length - 1];
      const faz = tek ? [[0, 2.3, 'Compresión', 'ok'], [2.3, 2.9, '', 'crit'], [2.9, 7.8, '2 min de RCP', 'ok'], [7.8, 9.5, '¿Ritmo?', 'warn'], [9.5, 12, D ? 'Pulso' : 'Circulación espontánea', 'accent']] : [[0, 2.3, 'Compresión', 'ok'], [2.3, 6.9, 'Sin compresiones', 'crit'], [6.9, 12, '2 min de RCP', 'ok']];
      const basi = (s) => faz.some((f) => f[3] === 'ok' && s >= f[0] && s < f[1]);
      const ekg = (s) => {
        let y = basi(s) ? 3 * Math.sin(s * 11.5) : 0;
        if (s < son) y += 20 * Math.sin(s * 24 + 2 * Math.sin(s * 3.1)) * (0.65 + 0.35 * Math.sin(s * 2.3)) + 8 * Math.sin(s * 41 + 1);
        else if (tek && s > 8.1) { const u = ((s - 8.1) / 0.85) % 1; y += 42 * gau(u, 0.3, 0.022) - 9 * gau(u, 0.36, 0.02) + 11 * gau(u, 0.62, 0.07) + 5 * gau(u, 0.13, 0.035); }
        else [1.5, 3.6].forEach((q) => { y += 22 * gau(s - son, q, 0.1) - 12 * gau(s - son, q + 0.24, 0.12); });
        return e0 - y;
      };
      const bsn = (s) => {
        if (basi(s)) return b0 - 8 - 42 * bs(s, 1.8) ** 1.4;
        if (tek && s > 9.2) { const u = ((s - 8.1) / 0.85 + 0.62) % 1; return b0 - 22 - 48 * gau(u, 0.2, 0.1) - 18 * gau(u, 0.5, 0.11) - (u > 0.6 ? 6 * (1 - u) : 0); }
        return b0 - 8 * Math.max(0, 1 - (s > 2.3 ? (s - 2.3) : 1) * 1.5);
      };
      let o = tarama('rs05a-tr2') + dk(2, 2, S.w - 4, 262, 14, v('koyu'), v('kenar'), 2) + dk(x0 - 6, 12, S.w - 2 * x0 + 12, 242, 6, v('ekran'));
      let g = ''; for (let k = 0; k <= 12; k++) g += `M${N(X(k))} 14V252`; [50, 88, 126, 160, 190, 222].forEach((q) => { g += `M${x0 - 6} ${q}H${S.w - x0 + 6}`; });
      o += yo(g, '', v('cizgi'), 0.6, 'opacity:.6');
      faz.forEach((f) => { if (f[3] === 'crit') o += dk(X(f[0]), 142, X(f[1]) - X(f[0]), 88, 0, 'url(#rs05a-tr2)', '', 1, 'opacity:.38'); });
      const ciz = (f, a, b, c, q) => op(q, yo(dd(orne(a, b, f, 0.025).map((r) => [X(r[0]), r[1]])), '', c, 2.2));
      o += ciz(ekg, 0, 12, v('iz'), 0.28) + ciz(bsn, 0, 12, v('iz2'), 0.28);
      if (t > 0.05) o += ciz(ekg, 0, t, v('iz'), 1) + ciz(bsn, 0, t, v('iz2'), 1);
      o += yo(`M${N(X(t))} 16V250`, '', v('beyaz'), 1.4, 'opacity:.7');
      o += `<g class="rs05a-ek">${S.t(x0, 30, 'ECG', { c: 'b k', renk: v('iz') })}${S.t(x0, 154, 'Presión arterial', { c: 'b k', renk: v('iz2') })}${S.t(X(1.15), 48, 'FV', { a: 'middle', c: 'b k' })}${S.t(X(son + (tek ? 2.8 : 2.9)), 48, D ? 'AESP' : 'Asistolia / AESP', { a: 'middle', c: 'b k' })}${tek ? S.t(X(10.4), D ? 38 : 32, 'Organizado', { a: 'middle', c: 'b k' }) : ''}</g>`;
      sok.forEach((s, i) => { o += op(t >= s - 0.1 ? 1 : 0.4, simsek(X(s), 32, Math.abs(t - s) < 0.25 ? 1.35 : 0.85)); if (Math.abs(t - s) < 0.12) o += dk(x0 - 6, 12, S.w - 2 * x0 + 12, 242, 6, v('beyaz'), '', 0, 'opacity:.25'); });
      faz.forEach((f) => { const a = X(f[0]), w = X(f[1]) - a, on = t >= f[0]; o += op(on ? 1 : 0.4, dk(a + 1, 274, w - 2, 28, 5, f[3] === 'crit' ? 'url(#rs05a-tr2)' : `var(--${f[3]}-soft)`, `var(--${f[3]})`, 1.4) + (f[2] ? S.t(a + w / 2, 293, f[2], { a: 'middle', c: 'b k' }) : '')); });
      return o;
    },
    metin: (p) => p.k === 'tek' ? 'La FV ha cesado, pero el corazón no ha vuelto a bombear de inmediato: por lo común sigue un breve periodo de asistolia o de actividad eléctrica sin pulso. Las compresiones inmediatas cubren ese intervalo; el ritmo se comprueba a los 2 minutos.' + K(1158)
      : 'Cuando se interrumpen las compresiones para el análisis y las descargas mientras persiste la FV, desaparecen las ondas de presión debidas a la compresión. Con la estrategia de descarga única, la supervivencia a 1 año y la recurrencia de la FV no difirieron. Las descargas apiladas solo se consideran en cirugía cardiaca o en el laboratorio de hemodinámica, en un paciente con monitorización invasiva y parches colocados.' + K(1158)
  });

  /* ---------- 4 · monitörde üç durum ---------- */
  VIZ.rs05a_izlem = (el) => SEKIL.sahne(el, {
    baslik: 'Capnograma y presión arterial durante la RCP', vb: [640, 320], vbDar: [360, 520], hareket: true, sure: 24,
    secenek: { id: 'k', ad: 'Situación', liste: [{ d: 'z', ad: 'Comp. débil' }, { d: 'i', ad: 'Comp. eficaz' }, { d: 'd', ad: 'Vuelve la circulación' }] },
    ciz: (S, t, p) => {
      const D = S.dar, dn = p.k === 'd', T0 = 18, px = D ? 40 : 52, pw = D ? 206 : 262, sure = 12, tt = t + 12;
      const et = (s) => (p.k === 'z' ? 8 : dn && Math.floor(s / 6) * 6 >= T0 ? 42 : 18);
      const basVar = (s) => !dn || s < T0 + 4;
      const cap = (s) => { if (s < 0) return 0; const u = (s % 6) / 6, E = et(s), q = gec(0.2, 0.25, u) * (1 - gec(0.7, 0.73, u)); return q * (E * (0.9 + 0.1 * kis((u - 0.25) / 0.45, 0, 1)) + (basVar(s) ? E * 0.05 * Math.sin(s * 11.5) : 0)); };
      const abp = (s) => {
        const k = p.k === 'z' ? [14, 34] : [26, 64], a = k[0] + (k[1] - k[0]) * bs(s, 1.83) ** 1.5;
        if (!dn || s < T0) return a;
        const u = ((s - T0) * 1.6) % 1, n = 48 + 32 * gau(u, 0.2, 0.09) + 13 * gau(u, 0.46, 0.09) + 6 * (1 - u);
        return basVar(s) ? n + (a - k[0]) * 0.1 : n;
      };
      const W = D ? 356 : 426, cy = (m) => 138 - m / 45 * 104, ay = (m) => 278 - m / 90 * 112, X = (s) => px + (s - (tt - sure)) / sure * pw;
      let o = dk(2, 2, W, 306, 16, v('koyu'), v('kenar'), 2) + dk(12, 12, W - 20, 280, 6, v('ekran')) + el2(W - 16, 300, 3, 3, 'var(--ok)');
      let g = '', e = '';
      [0, 10, 20, 40].forEach((m) => { g += `M${px} ${N(cy(m))}h${pw}`; e += S.t(px - 6, cy(m) + 4, String(m), { a: 'end', c: 'k' }); });
      [0, 20, 40, 80].forEach((m) => { g += `M${px} ${N(ay(m))}h${pw}`; e += S.t(px - 6, ay(m) + 4, String(m), { a: 'end', c: 'k' }); });
      o += yo(g, '', v('cizgi'), 0.8) + yo(`M${px} ${N(cy(10))}h${pw}M${px} ${N(ay(20))}h${pw}`, '', v('beyaz'), 1.4, 'stroke-dasharray:6 5;opacity:.8');
      const cp = orne(tt - sure, tt, cap, 0.03).map((q) => [X(q[0]), cy(q[1])]), ap = orne(tt - sure, tt, abp, 0.025).map((q) => [X(q[0]), ay(q[1])]);
      o += yo(dd(cp) + `L${px + pw} ${N(cy(0))}L${px} ${N(cy(0))}Z`, kr(v('iz3'), 25, 'transparent')) + yo(dd(cp), '', v('iz3'), 2.4) + yo(dd(ap), '', v('iz2'), 2.2);
      const don = dn && tt > T0 + 1.6, E = p.k === 'z' ? 8 : don ? 42 : 18, dia = p.k === 'z' ? 14 : dn && tt >= T0 ? 48 : 26, nx = (px + pw + W - 8) / 2, k1 = p.k === 'z' ? 'oklch(0.72 0.19 25)' : v('iz3'), k2 = p.k === 'z' ? 'oklch(0.72 0.19 25)' : v('iz2');
      o += `<g class="rs05a-ek">${e}${S.t(px, 30, 'CO₂ (mmHg)', { c: 'b k', renk: v('iz3') })}${S.t(px, 160, 'Arterial (mmHg)', { c: 'b k', renk: v('iz2') })}${S.t(nx, 46, 'PETCO₂', { a: 'middle', c: 'b k' })}${S.t(nx, 180, 'Diástole', { a: 'middle', c: 'b k' })}${S.t(nx, 118, 'ejemplo', { a: 'middle', c: 'k' })}${S.t(nx, 252, 'ejemplo', { a: 'middle', c: 'k' })}</g>` + yz(nx, 94, E, 44, k1) + yz(nx, 228, dia, 44, k2);
      /* göğüs */
      const bv = basVar(tt), s = D ? 0.82 : 0.82, cx = D ? 112 : 534, gy = D ? 434 : 176, d = bv ? (p.k === 'z' ? 3 : 5.5) * 7 * bs(tt) : 0, at = dn && tt > T0 ? gau(((tt - T0) * 1.6) % 1, 0.15, 0.14) : 0;
      o += gr(cx, gy, gogus(d, { at }), s) + (bv ? bok(cx, gy + (-75 + d) * s - 2, p.k === 'z' ? 'var(--crit)' : 'var(--ink)') : '');
      const rx = D ? 288 : 534, ry = D ? 434 : 276;
      o += p.k === 'z' ? S.rozet(rx, ry, 'Comprima mejor', { dolgu: 'crit-soft', renk: 'crit', w: 118 }) : don ? S.rozet(rx, ry, '¿RCE? Palpe el pulso', { dolgu: 'ok-soft', renk: 'ok', w: 134 }) : S.rozet(rx, ry, 'Siga comprimiendo', { dolgu: 'ok-soft', renk: 'ok', w: 118 });
      return o;
    },
    metin: (p, t) => ({
      z: 'La PETCO₂ está por debajo de 10 mmHg y la presión arterial en la fase de relajación, por debajo de 20 mmHg. Ambas indican que debe corregir la calidad de las compresiones.' + K(1160),
      i: 'Ambas mediciones superan el límite. Se leen de forma continua y no hace falta interrumpir las compresiones.' + K(1158) + K(1160),
      d: t < 6 ? 'Las compresiones continúan. ¿Qué trazado cambiará primero?' + K(1158) : t <= 7.6 ? 'La presión arterial ha subido. Observe el capnograma.' + K(1158) : 'Ha aparecido una onda espontánea en la línea arterial. La PETCO₂ ha subido de repente. Que se mantenga alta sugiere RCE (por lo común ≥40 mmHg).' + K(1160) + ' El aumento brusco de la PETCO₂ es un indicador sensible de la recuperación de la circulación espontánea (RCE).' + K(1158)
    })[p.k]
  });

  /* ---------- 5 · tüpün yeri ve kapnogram ---------- */
  VIZ.rs05a_tup = (el) => SEKIL.sahne(el, {
    baslik: 'Posición del tubo y capnograma', vb: [640, 350], vbDar: [360, 580], hareket: true, sure: 14,
    secenek: { id: 'k', ad: 'Situación', liste: [{ d: 'n', ad: 'Tráquea, con flujo' }, { d: 'o', ad: 'Esófago, tras usar mascarilla' }, { d: 'p', ad: 'Tráquea, embolia / bajo gasto' }, { d: 'b', ad: 'Tráquea, obstrucción grave' }] },
    ciz: (S, t, p) => {
      const D = S.dar, T = 2, k = p.k, oz = k === 'o', u = (t / T) % 1, sol = Math.floor(t / T), ins = u < 0.35, dol = ins ? gec(0, 0.35, u) : 1 - gec(0.35, 0.85, u), eks = kis((u - 0.35) / 0.6, 0, 1);
      const sn = oz ? [1, 0.45, 0.16, 0, 0, 0, 0][sol] || 0 : 1;
      const ak = oz ? 0.92 : k === 'b' ? 1.02 + 0.04 * dol : 0.92 + 0.12 * dol;
      let o = yo('M96 92C62 112 34 190 36 272Q60 250 110 246Q160 236 214 246Q268 250 292 272C294 190 264 112 232 92', kr(v('deri'), 24, 'var(--paper)'), v('deri2'), 1.4);
      o += gr(104, 178, akciger(ak), 1.15) + gr(224, 178, akciger(ak), -1.15, 1.15);
      /* pulmoner arter */
      const pa = [yol([[170, 226], [164, 206], [146, 190], [112, 182], [78, 196]]), yol([[170, 226], [172, 204], [196, 188], [224, 182], [254, 198]]), yol([[112, 182], [92, 166], [80, 140]]), yol([[222, 182], [240, 166], [250, 142]])];
      o += boru([[pa[2], 6], [pa[3], 6], [pa[0], 11], [pa[1], 11]], ven2, ven);
      const pe = k === 'p', hz = pe ? 0.07 : 0.42;
      pa.forEach((q, i) => { o += S.akis(q, t, { n: pe ? 1 : i < 2 ? 6 : 3, hiz: hz, r: 2.8, renk: v('beyaz') }); });
      if (pe) o += yo('M128 182C138 176 148 186 160 196C168 204 176 200 186 188C194 180 206 178 208 184C208 192 194 196 186 204C178 214 162 216 154 208C146 200 132 196 128 190Z', v('pihti'), kr(v('pihti'), 60, 'black'), 1.5) + yo('M140 186Q152 194 164 206M184 200Q194 190 202 186', '', v('arter2'), 1.6);
      /* özofagus + mide */
      const ozf = yol([[191, 6], [190, 60], [186, 130], [186, 200], [196, 248], [212, 268]]), mG = 1 + (oz ? 0.1 * dol + 0.04 : 0);
      o += boru([[ozf, oz ? 13 : 8]], v('mide2'), v('mide'));
      o += yo('M36 272Q60 250 110 246Q160 236 214 246Q268 250 292 272', '', v('kas2'), 4);
      o += gr(232, 296, yo('M-24 -30C-14 -34 -4 -46 14 -44C40 -42 48 -18 38 4C28 30 -8 42 -40 36C-52 34 -50 22 -40 22C-18 24 -10 14 -10 2C-10 -10 -16 -18 -24 -30Z', v('mide'), v('mide2'), 2) + yo('M12 -32Q26 -14 14 8M24 -28Q36 -10 22 12M-2 12Q-14 26 -32 28', '', v('mide2'), 1.4, 'opacity:.6'), mG);
      /* bronş ağacı */
      const dar = k === 'b', br = [yol([[158, 128], [140, 148], [112, 160], [86, 152]]), yol([[158, 128], [178, 148], [214, 160], [240, 152]]), yol([[118, 159], [98, 180], [86, 212]]), yol([[208, 159], [232, 182], [242, 212]]), yol([[140, 148], [122, 130], [106, 112]]), yol([[178, 148], [204, 130], [220, 114]])], tr = [[158, 6], [158, 130]];
      o += boru([[tr, 22], [br[0], 13], [br[1], 13], [br[2], 9], [br[3], 9], [br[4], 8], [br[5], 8]], v('kenar'), v('kikirdak'));
      if (dar) o += br.map((q, i) => yo(dd(q), '', v('kas'), i < 2 ? 13 : 9) + yo(dd(q), '', v('kikirdak'), i < 2 ? 4 : 2.4)).join('') + [br[0], br[1]].map((q) => { const z = S.boyunca(q, 0.6); return el2(z[0], z[1], 5, 4, v('yag'), v('kemik2'), 1); }).join('');
      for (let i = 0; i < 8; i++) o += yo(`M149 ${18 + i * 14}Q158 ${23 + i * 14} 167 ${18 + i * 14}`, '', kr(v('kenar'), 45, v('kikirdak')), 3);
      /* tüp */
      const tp = oz ? yol([[176, 0], [184, 24], [190, 60], [187, 118]]) : yol([[172, 0], [163, 22], [159, 54], [158, 100]]), q2 = tp[tp.length - 4];
      o += el2(q2[0], q2[1] + 2, oz ? 9.5 : 10.5, 13, v('iz3'), v('kenar'), 1.4) + yo(dd(tp), '', v('kenar'), 10) + yo(dd(tp), '', v('beyaz'), 7.4) + yo(dd(tp), '', v('cam'), 3.2);
      /* CO2 noktaları */
      const nok = (pts, n, r = 3.6) => { let s = ''; for (let i = 0; i < n; i++) { const q = eks * 1.5 - i / n * 0.5; if (q > 0.02 && q < 1) { const z = S.boyunca(pts, q); s += el2(z[0], z[1], r, r, v('iz3'), v('kenar'), 1); } } return s; };
      const cik = (q) => q.slice().reverse().concat([[158, 100]], tp.slice().reverse());
      if (!oz && !ins) { const m = { n: 7, p: 0, b: 0 }[k]; o += br.slice(0, pe ? 1 : 4).map((q, i) => (i < 2 ? nok(cik(q), m) : nok(q.slice().reverse().concat((i === 2 ? br[0] : br[1]).slice(0, 14).reverse(), [[158, 100]], tp.slice().reverse()), m))).join(''); }
      if (oz) { const n = Math.round(9 * sn); for (let i = 0; i < n; i++) o += el2(236 + 22 * Math.sin(i * 2.3), 290 + 18 * Math.cos(i * 3.1), 3.6, 3.6, v('iz3'), v('kenar'), 1); if (!ins) o += nok(ozf.slice().reverse().slice(0, 30).concat(tp.slice().reverse()), Math.round(6 * sn)); }
      /* bağlantı ve örnek hattı */
      o += S.t(138, 46, 'Tráquea', { a: 'end', c: 'b k' }) + S.t(204, 46, 'Esófago', { c: 'b k' }) + S.t(268, 334, 'Estómago', { c: 'b k', a: 'middle' });
      if (pe) o += S.t(100, 240, 'Coágulo', { a: 'middle', c: 'b k', renk: 'crit' }) + S.cizgi([[114, 230], [146, 204]], { renk: 'crit', w: 1.5 });
      if (dar) o += S.t(84, 250, 'Bronquio estrecho', { a: 'middle', c: 'b k', renk: 'crit' }) + S.cizgi([[96, 237], [112, 172]], { renk: 'crit', w: 1.5 });
      let s = gr(D ? 16 : 6, 4, o);
      /* kapnograf */
      const bx = D ? 4 : 344, by = D ? 358 : 62, bw = D ? 352 : 290, bh = 170, gx = bx + 34, gw = bw - 50, g0 = by + bh - 30, X = (z) => gx + z / 14 * gw;
      const dal = (z) => { const w = (z / T) % 1, n = Math.floor(z / T), A = oz ? [0.62, 0.3, 0.1, 0, 0, 0, 0][n] || 0 : { n: 1, p: 0, b: 0 }[k]; const yuk = dar ? gec(0.36, 0.94, w) : gec(0.38, 0.46, w) * (0.93 + 0.07 * kis((w - 0.46) / 0.44, 0, 1)); return A * yuk * (1 - gec(0.95, 0.99, w)); };
      const hat = D ? [[190, 6], [345, 6], [345, by]] : [[182, 6], [440, 6], [440, by]];
      s += S.cizgi(hat, { renk: v('kenar'), w: 4 }) + S.cizgi(hat, { renk: v('cam'), w: 2 });
      s += dk(bx, by, bw, bh, 12, v('koyu'), v('kenar'), 2) + dk(bx + 8, by + 8, bw - 16, bh - 16, 5, v('ekran')) + yo(`M${gx} ${by + 34}V${g0}H${gx + gw}`, '', v('sonuk'), 1.2);
      const P = (b) => orne(0, b, dal, 0.02).map((z) => [X(z[0]), g0 - z[1] * 88]);
      s += op(0.3, yo(dd(P(14)), '', v('iz3'), 2.2)) + (t > 0.05 ? yo(dd(P(t)), '', v('iz3'), 2.8) : '') + yo(`M${N(X(t))} ${by + 30}V${g0}`, '', v('beyaz'), 1, 'opacity:.5');
      s += `<g class="rs05a-ek">${S.t(gx, by + 25, 'CO₂', { c: 'b k', renk: v('iz3') })}${S.t(gx + gw, by + bh - 13, 'tiempo', { c: 'k', a: 'end' })}</g>`;
      const rz = { n: ['Tubo en su sitio, con onda', 'ok'], o: ['Falso positivo', 'crit'], p: ['Falso negativo', 'warn'], b: ['Falso negativo', 'warn'] }[k];
      return s + S.rozet(bx + bw / 2, by + bh + 22, rz[0], { dolgu: rz[1] + '-soft', renk: rz[1], w: 190 });
    },
    metin: (p) => ({
      n: 'En cada ventilación, el CO₂ procedente del pulmón dibuja una onda cuadrada. La capnografía continua con onda es la forma más fiable de confirmar la posición del tubo.' + K(1159),
      o: 'Si la ventilación con bolsa y mascarilla ha insuflado en el estómago gas con CO₂, la onda puede verse en las primeras ventilaciones y luego desaparece. El tubo está en el esófago.' + K(1159),
      p: 'El tubo está en la tráquea, pero si no llega sangre al pulmón, tampoco hay CO₂ que eliminar. La embolia pulmonar y el bajo gasto pueden causar un falso negativo.' + K(1159),
      b: 'El tubo está en la tráquea; en la enfermedad obstructiva grave puede no verse CO₂ porque el gas no puede salir.' + K(1159)
    })[p.k]
  });

  /* ---------- 6 · adrenalin ---------- */
  /* arteriyol enine kesiti: r lümen yarıçapı */
  const arteriyol = (r, t, n) => {
    const R = 60, m = r + (R - r) * 0.82; let o = el2(0, 0, R, R, v('soluk'), v('deri2'), 1.6) + el2(0, 0, m, m, v('kas'), v('kas2'), 1.4);
    for (let h = 0; h < 3; h++) { const q = r + 5 + (m - r - 7) * (h + 0.5) / 3; for (let i = 0; i < 11; i++) { const a = (i + h * 0.5) / 11 * 360; o += `<g transform="rotate(${N(a)})">${el2(q, 0, 2.2, 5.6, v('kas2'), '', 0)}</g>`; } }
    o += el2(0, 0, r + 3, r + 3, v('akc'), v('kas2'), 1) + el2(0, 0, r, r, kr(art, 55, 'white'), art2, 1.2);
    for (let i = 0; i < n; i++) { const a = i * 2.4 + t * 0.5, q = r * 0.78 * Math.sqrt((i + 0.4) / n); o += el2(q * Math.cos(a), q * Math.sin(a), 4.6, 3.6, art, art2, 0.9) + el2(q * Math.cos(a), q * Math.sin(a), 1.8, 1.3, art2); }
    return o;
  };
  VIZ.rs05a_adrenalin = (el) => SEKIL.sahne(el, {
    baslik: 'Efectos de la adrenalina durante la RCP', vb: [640, 360], vbDar: [360, 560], hareket: true,
    secenek: { id: 'k', ad: 'Efecto', liste: [{ d: 'b', ad: 'Solo compresión' }, { d: 'a', ad: '+ efecto α' }, { d: 'g', ad: '+ efecto β' }] },
    ciz: (S, t, p) => {
      const D = S.dar, al = p.k !== 'b', be = p.k === 'g', b = bs(t), hz = al ? 0.42 : 0.16, nn = al ? 6 : 3;
      const aort = yol([[150, 186], [146, 138], [172, 112], [210, 124], [226, 166], [228, 250], [226, 326]]), k1 = yol([[180, 113], [184, 90], [172, 70]]), k2 = yol([[160, 117], [156, 94], [152, 74]]);
      const kor = yol([[156, 174], [192, 178], [212, 212], [208, 252], [188, 284]]), kor2 = yol([[146, 178], [112, 180], [94, 208], [98, 240], [116, 262]]);
      const W = al ? 17 : 12;
      let o = boru([[k1, W * 0.5], [k2, W * 0.45], [aort, W + 3 * b]], art2, art) + gr(160, 40, beyin(al ? v('beyin') : kr(v('beyin'), 60, v('metal'))), 1.08);
      o += gr(150, 226, kalp(b, { kas: be ? 'oklch(0.60 0.21 28)' : v('kas'), sub: be ? v('soluk') : null }), 1.22) + boru([[kor, al ? 6 : 3.6], [kor2, al ? 5.5 : 3.2]], art2, art);
      [[k1, 2.6], [k2, 2.4], [kor, 2], [kor2, 2]].forEach(([q, r]) => { o += S.akis(q, t, { n: nn, hiz: hz, r, renk: v('beyaz') }); });
      o += S.akis(aort.slice(0, 26), t, { n: nn, hiz: hz, r: 3.4, renk: v('beyaz') }) + S.akis(aort.slice(24), t, { n: al ? 1 : 4, hiz: al ? 0.08 : 0.2, r: 3.4, renk: v('beyaz') });
      o += bok(122, 186 + 8 * b, 'var(--ink)', 0.9) + S.t(216, 46, 'Cerebro', { c: 'b k' }) + S.t(78, 178, 'Coronaria', { a: 'end', c: 'b k' }) + S.t(240, 130, 'Aorta', { c: 'b k' });
      let s = gr(D ? 0 : 0, 0, o, D ? 0.93 : 1);
      /* aort basınç sütunu */
      const px = D ? 304 : 300, y1 = D ? 64 : 84, yh = D ? 190 : 206, u = (al ? 0.64 : 0.3) + 0.12 * b, yy = y1 + yh - u * yh;
      s += dk(px, y1, 26, yh, 13, 'var(--paper)', v('kenar'), 1.8) + `<clipPath id="rs05a-kl"><rect x="${px + 3}" y="${y1 + 3}" width="20" height="${yh - 6}" rx="10"/></clipPath>` + `<g clip-path="url(#rs05a-kl)">${dk(px, yy, 26, yh, 0, art)}${dk(px + 6, yy, 4, yh, 0, 'white', '', 0, 'opacity:.35')}</g>`;
      s += S.t(px + 13, y1 - 26, ['Presión', 'aórtica'], { a: 'middle', c: 'b k', lh: 15 });
      if (al) s += S.ok([[px + 38, y1 + yh * 0.68], [px + 38, y1 + yh * 0.34]], { renk: 'ok', w: 4 });
      /* arteriyol */
      const ax = D ? 92 : 412, ay = D ? 436 : 190, as = D ? 1.1 : 0.98, r = al ? 13 : 33;
      s += S.cizgi(D ? [[212, 300], [140, 384]] : [[234, 320], [296, 334], [366, 234]], { renk: 'muted', w: 1.4, kesik: true }) + gr(ax, ay, arteriyol(r, t, al ? 3 : 14), as) + S.t(ax, ay - 60 * as - 12, 'Arteriola periférica', { a: 'middle', c: 'b k' });
      if (al) [0, 1, 2, 3].forEach((i) => { const a = i * Math.PI / 2 + Math.PI / 4, c = Math.cos(a), q = Math.sin(a); s += S.ok([[ax + c * 54 * as, ay + q * 54 * as], [ax + c * 24 * as, ay + q * 24 * as]], { renk: 'ink', w: 3 }); });
      s += S.rozet(ax, ay + 60 * as + 20, al ? 'α: se contrae' : 'Abierta', { w: 92, dolgu: al ? 'accent-soft' : 'chip', renk: al ? 'accent' : 'line' });
      /* sol ventrikül kısa eksen */
      const lx = D ? 264 : 562, ly = ay, ls = D ? 1.02 : 0.98;
      let q = el2(0, 0, 62, 60, be ? 'oklch(0.60 0.21 28)' : v('kas'), v('kas2'), 2) + yo('M-40 -42Q-52 0 -38 40M40 -42Q53 0 38 40M-30 -48Q0 -60 30 -48M-30 48Q0 60 30 48', '', v('kas2'), 1.2, 'opacity:.5') + el2(0, 0, 33 - 5 * b, 32 - 5 * b, be ? v('soluk') : kr(v('kas'), 72, 'white'), v('kas2'), 1.2) + el2(0, 0, 22 - 6 * b, 21 - 6 * b, art, art2, 1.4);
      [25, 95, 155, 215, 275, 335].forEach((a) => { q += `<g transform="rotate(${a})">${boru([[[[64, 0], [be ? 44 : 34, 2]], al && !be ? 4.4 : 2.8]], art2, art)}${boru([[[[48, 1], [be ? 42 : 36, 9]], 1.6]], art2, art)}</g>`; });
      s += gr(lx, ly, q, ls) + S.t(lx, ly - 62 * ls - 12, 'Corte del VI', { a: 'middle', c: 'b k' });
      if (be) s += S.rozet(lx, ly + 62 * ls + 18, '¿Trabajo cardiaco ↑?', { dolgu: 'warn-soft', renk: 'warn', w: 138 }) + S.rozet(lx, ly + 62 * ls + 46, '¿Flujo subendocárdico ↓?', { dolgu: 'warn-soft', renk: 'warn', w: 160 });
      return s;
    },
    metin: (p) => ({
      b: 'Incluso con compresiones eficaces, el gasto es como máximo del 25–30% del normal. El dibujo es esquemático; elija el efecto α para compararlo.' + K(1154),
      a: 'El efecto α-adrenérgico eleva la presión de perfusión coronaria y cerebral durante la RCP. De aquí procede sobre todo el beneficio de la adrenalina.' + K(1160),
      g: 'El efecto β es controvertido: puede aumentar el trabajo del miocardio y reducir la perfusión subendocárdica (anillo tenue).' + K(1160)
    })[p.k]
  });

  /* ---------- 8 · mekanik bası kurulumu ---------- */
  VIZ.rs05a_mekanik = (el) => SEKIL.sahne(el, {
    baslik: 'Compresiones perdidas mientras se coloca el dispositivo mecánico', vb: [640, 390], vbDar: [360, 560], hareket: true, sure: 15,
    param: [{ id: 'k', ad: 'Tiempo de colocación', min: 5, max: 60, adim: 1, deger: 36, birim: 's' }],
    ciz: (S, t, p) => {
      const D = S.dar, sn = Math.min(300, t * 20), x0 = D ? 14 : 190, w = D ? 332 : 432, X = (s) => x0 + s / 300 * w, hh = 46, e1 = D ? 148 : 66, e2 = D ? 366 : 214;
      const bosE = (s) => (s >= 120 && s < 129) || (s >= 240 && s < 249), bosC = (s) => s >= 60 && s < 60 + p.k;
      const serit = (y, cih) => {
        let a = '', c = '', o = dk(x0, y, w, hh, 4, 'var(--paper)'), i = 0;
        for (let s = 1; s < 299; s += D ? 2.6 : 2.1, i++) {
          if (cih ? bosC(s) : bosE(s)) continue;
          const el3 = !cih || s < 60, yor = ((s + 120) % 120) / 120, u = el3 ? 0.94 - 0.24 * yor - 0.14 * Math.abs(Math.sin(i * 7.3)) : 0.94, q = `M${N(X(s))} ${y + hh - 2}v${N(-(hh - 4) * u)}`;
          if (el3) a += q; else c += q;
        }
        o += yo(a, '', 'var(--c-basic)', 1.3) + yo(c, '', 'var(--accent)', 1.3);
        if (cih) o += dk(X(60), y, X(60 + p.k) - X(60), hh, 0, 'url(#rs05a-tr3)', 'var(--crit)', 1.4); else [120, 240].forEach((s) => { o += dk(X(s), y, X(s + 9) - X(s), hh, 0, 'var(--crit-soft)'); });
        o += yo(`M${x0} ${y}h${w}v${hh}h${-w}Z`, '', 'var(--ink)', 1.2) + S.cizgi([ [X(sn), y - 4], [X(sn), y + hh + 4]], { renk: 'ink', w: 2.4 });
        for (let m = 0; m <= 5; m++) o += S.t(X(m * 60), y + hh + 16, m === 5 ? '5 min' : String(m), { a: m === 5 ? 'end' : m ? 'middle' : '', c: 'k m' });
        return o;
      };
      let o = tarama('rs05a-tr3'); const s = D ? 0.5 : 0.56, gx = D ? 246 : 84, g1 = D ? 88 : 92, g2 = D ? 308 : 254;
      const d1 = bosE(sn) ? 0 : 36 * bs(t) * (1 - 0.25 * (sn % 120) / 120), c2 = sn >= 60 + p.k, d2 = bosC(sn) ? 0 : 36 * bs(t);
      o += gr(gx, g1, gogus(d1), s) + bok(gx, g1 + (-75 + d1) * s - 2, bosE(sn) ? 'var(--muted)' : 'var(--ink)', 0.85);
      o += gr(gx, g2, gogus(d2) + op(c2 ? 1 : bosC(sn) ? 0.35 + 0.65 * (sn - 60) / p.k : 0.18, cihaz(c2 ? d2 : 0)), s);
      o += S.t(x0, e1 - 12, 'Compresión manual', { c: 'b' }) + S.t(x0, e2 - 12, 'Manual → dispositivo', { c: 'b' }) + serit(e1, false) + serit(e2, true);
      if (bosC(sn)) o += S.rozet(gx, g2 + 62, 'Montaje sin compresión', { dolgu: 'crit-soft', renk: 'crit', w: 148 });
      /* kayıp ölçeği */
      const a = Math.round(p.k * 100 / 60), b = Math.round(p.k * 2), y = D ? 500 : 336, kx = D ? 20 : 190, kw = D ? 320 : 250, zamanX = (q) => kx + q / 60 * kw;
      o += dk(kx, y, kw, 12, 6, 'var(--ok-soft)', 'var(--line)', 1.2) + dk(zamanX(10), y, kw - (zamanX(10) - kx), 12, 6, 'var(--crit-soft)') + dk(kx, y, zamanX(p.k) - kx, 12, 6, `var(--${p.k < 10 ? 'ok' : 'crit'})`);
      o += S.cizgi([[zamanX(10), y - 5], [zamanX(10), y + 18]], { w: 1.8 }) + S.t(zamanX(10) - 6, y + 32, 'límite 10 s', { c: 'k', a: D ? 'middle' : 'middle' }) + S.cizgi([[zamanX(36), y - 5], [zamanX(36), y + 18]], { w: 1.8 }) + S.t(zamanX(36), y + 32, 'media 36 s', { c: 'k', a: 'middle' });
      o += D ? S.t(14, 468, 'Compresiones perdidas', { c: 'b' }) + yz(340, 478, `${a}–${b}`, 34, 'var(--crit)', 'end') : S.t(542, 322, 'Compresiones perdidas', { a: 'middle', c: 'b' }) + yz(542, 362, `${a}–${b}`, 38, 'var(--crit)');
      return o;
    },
    metin: (p) => { const a = Math.round(p.k * 100 / 60), b = Math.round(p.k * 2); return `Si la colocación dura ${p.k} segundos, a una frecuencia de 100–120/min se pierden ${a}–${b} compresiones (cálculo del Atlas). En el estudio, el tiempo medio de colocación fue de 36 segundos.` + K(1162) + ' El límite de interrupción, en cambio, es inferior a 10 segundos.' + K(1156) + ' El dispositivo no modificó la supervivencia hasta los 6 meses ni el resultado neurológico.' + K(1162) + ' Los intervalos de relevo de la compresión manual son esquemáticos.'; }
  });

  /* ---------- karar ağacı: okur yanıtladıkça yol boyanır ---------- */
  function agac(el, cfg) {
    el.classList.add('sk');
    el.innerHTML = '<div class="rs05a-pan"></div><div class="rs05a-soru"></div><div class="rs05a-akis"></div>';
    const q = (s) => el.querySelector(s), viz = el.closest('.viz'), cap = viz && viz.querySelector('.viz-cap');
    const G = cfg.d; let c = [], t = 0, dar = null;
    const yuru = () => { const L = []; let id = cfg.bas, i = 0; for (;;) { const n = G[id]; L.push(id); if (n.dal) { if (i >= c.length) return { L, soru: id }; id = n.dal[c[i++]].git; } else if (n.sonra) id = n.sonra; else return { L, soru: null }; } };
    const RK = { is: ['accent-soft', 'accent'], karar: ['warn-soft', 'warn'], yap: ['ok-soft', 'ok'], yapma: ['crit-soft', 'crit'], son: ['chip', 'ink'] };
    const dugum = (S, n, x, y, w, h, s, on, sor) => {
      const r = RK[n.tip], f = on ? `var(--${r[0]})` : 'var(--paper)', k = on ? `var(--${r[1]})` : kr('var(--muted)', 60, 'var(--paper)'), lw = sor ? 3.4 : on ? 2 : 1.2;
      const g = n.tip === 'karar' ? yo(`M${x - w / 2} ${N(y + h / 2)}L${x} ${y}L${x + w / 2} ${N(y + h / 2)}L${x} ${y + h}Z`, f, k, lw) : dk(x - w / 2, y, w, h, n.tip === 'son' ? 16 : 8, f, k, lw);
      const bas = n.tip === 'karar' ? s.length : 1;
      return g + `<g class="rs05a-ic">${s.map((z, i) => S.t(x, y + h / 2 + 5 + (i - (s.length - 1) / 2) * 16, z, { a: 'middle', c: (i < bas ? 'b ' : '') + 'k', renk: on ? 'ink' : 'muted' })).join('')}</g>`;
    };
    const S0 = () => { const d = el.clientWidth > 0 && el.clientWidth < 560, S = SEKIL.yardim(d); return S; };
    const svg = (w, h, ic, ad) => `<svg viewBox="0 0 ${w} ${h}" class="sk-svg" role="img" aria-label="${ad}">${ic}</svg>`;
    const pan = () => { const S = S0(), V = S.dar ? cfg.panDar : cfg.pan; S.w = V[0]; S.h = V[1]; q('.rs05a-pan').innerHTML = svg(V[0], V[1], cfg.cihaz(S, RM ? 0.3 : t, c, yuru().L), cfg.baslik + ', dispositivo'); };
    const akis = () => {
      const S = S0(), Y = yuru(), on = new Set(Y.L); let o = '';
      const kenar = (id, n, i) => { const k = Y.L.indexOf(id); if (k < 0) return false; if (!n.dal) return true; const s = Y.L.slice(0, k).filter((z) => G[z].dal).length; return c[s] === i; };
      if (S.dar) {
        let y = 6;
        Y.L.forEach((id, j) => {
          const n = G[id], s = n.sd || n.s, h = n.tip === 'karar' ? s.length * 18 + 46 : s.length * 16 + 18, w = n.tip === 'karar' ? 300 : 344;
          o += dugum(S, n, 180, y, w, h, s, true, id === Y.soru); y += h;
          if (j < Y.L.length - 1) { const k = n.dal ? n.dal[c[Y.L.slice(0, j).filter((z) => G[z].dal).length]] : null; o += S.ok([[180, y], [180, y + 28]], { renk: 'accent', w: 2.4 }) + (k ? S.t(192, y + 18, k.ad, { c: 'b k', renk: 'accent' }) : ''); y += 30; }
        });
        q('.rs05a-akis').innerHTML = svg(360, y + 8, o, cfg.baslik); return;
      }
      const ok = [], et = [];
      Object.entries(G).forEach(([id, n]) => (n.dal || (n.yol ? [n] : [])).forEach((k, i) => { const a = kenar(id, n, i); ok.push([a, S.ok(k.yol, { renk: a ? 'accent' : 'muted', w: a ? 3 : 1.2 })]); if (k.et) et.push(S.t(k.et[0], k.et[1], k.ad, { a: k.et[2] || '', c: 'b k', renk: a ? 'accent' : 'muted' })); }));
      o += ok.sort((a, b) => a[0] - b[0]).map((z) => z[1]).join('') + Object.entries(G).map(([id, n]) => dugum(S, n, ...n.k, n.s, on.has(id), id === Y.soru)).join('') + et.join('');
      q('.rs05a-akis').innerHTML = svg(640, cfg.boy, o, cfg.baslik);
    };
    const hepsi = () => {
      const Y = yuru(), n = Y.soru && G[Y.soru];
      q('.rs05a-soru').innerHTML = `<b aria-live="polite">${n ? n.soru : 'Recorrido completado.'}</b>` + (n ? n.dal.map((d, i) => `<button type="button" class="btn" data-c="${i}">${d.ad}</button>`).join('') : '') + (c.length ? '<button type="button" class="btn ghost" data-geri="1">← Atrás</button><button type="button" class="btn ghost" data-bas="1">↺ Reiniciar</button>' : '');
      pan(); akis(); const m = cfg.metin(c, Y); if (cap) cap.innerHTML = window.REF ? window.REF(m) : m;
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.c) c.push(+b.dataset.c); else if (b.dataset.geri) c.pop(); else if (b.dataset.bas) c = []; hepsi(); });
    const dur = RM ? () => {} : ticker(el, (dt) => { t += dt; pan(); });
    const ro = window.ResizeObserver ? new ResizeObserver(() => { const d = S0().dar; if (d !== dar) { dar = d; hepsi(); } }) : null;
    if (ro) ro.observe(el);
    dar = S0().dar; hepsi();
    return () => { dur(); if (ro) ro.disconnect(); };
  }
  const parla = (on, x, y, w, h, t) => (on ? dk(x, y, w, h, 12, kr('var(--accent)', 16, 'transparent'), 'var(--accent)', 2.4 + 1.2 * Math.sin(t * 5)) : '');
  const pil = (x, y, dolu) => dk(x - 8, y - 33, 16, 6, 2, v('metal2'), v('kenar'), 1.2) + dk(x - 19, y - 28, 38, 56, 6, v('koyu'), v('kenar'), 1.8) + [0, 1, 2, 3].map((i) => dk(x - 11, y + 14 - i * 11, 22, 8, 1.5, i < dolu ? v('iz') : v('cizgi'))).join('');
  const yasak = (x, y, r) => el2(x, y, r, r, '', 'var(--crit)', 7) + yo(`M${N(x - r * 0.7)} ${N(y - r * 0.7)}L${N(x + r * 0.7)} ${N(y + r * 0.7)}`, '', 'var(--crit)', 7);

  /* ---------- 10 · LVAD ---------- */
  VIZ.rs05a_lvad = (el) => agac(el, {
    baslik: 'Paciente sin respuesta con DAVI', pan: [640, 206], panDar: [360, 330], boy: 590, bas: 'A',
    d: {
      A: { tip: 'is', k: [320, 10, 264, 66], s: ['Evalúe la perfusión', 'color de la piel, temperatura, relleno capilar', 'apoye la ventilación si es necesario'], sonra: 'D1', yol: [[320, 76], [320, 100]] },
      D1: { tip: 'karar', soru: '¿Es adecuada la perfusión?', k: [320, 102, 180, 80], s: ['¿Perfusión', 'adecuada?'], dal: [{ ad: 'Sí', git: 'N', yol: [[230, 142], [190, 142]], et: [210, 134, 'middle'] }, { ad: 'No', git: 'B', yol: [[410, 142], [450, 142]], et: [430, 134, 'middle'] }] },
      N: { tip: 'is', k: [98, 108, 180, 68], s: ['Busque una causa ajena al DAVI', 'hipoxia, glucemia,', 'sobredosis, ictus'], sonra: 'SON', yol: [[60, 176], [60, 548], [133, 548]] },
      B: { tip: 'is', k: [542, 114, 180, 56], s: ['Compruebe el DAVI', 'alarmas, sonido de la bomba'], sonra: 'D2', yol: [[542, 170], [542, 201]] },
      D2: { tip: 'karar', soru: '¿Funciona el DAVI?', k: [542, 203, 180, 76], s: ['¿Funciona', 'el DAVI?'], dal: [{ ad: 'Sí', git: 'D3', yol: [[452, 241], [430, 241]], et: [441, 230, 'middle'] }, { ad: 'No', git: 'C', yol: [[542, 279], [542, 310]], et: [552, 300] }] },
      D3: { tip: 'karar', soru: '¿Presión arterial media >50 mmHg y/o PETCO₂ >20 mmHg?', k: [320, 191, 216, 100], s: ['¿PAM >50 y/o', 'PETCO₂ >20', 'mmHg?*'], dal: [{ ad: 'Sí', git: 'YAPMA', yol: [[212, 241], [190, 241], [190, 418]], et: [182, 330, 'end'] }, { ad: 'No', git: 'YAP', yol: [[320, 291], [320, 418]], et: [330, 345] }] },
      C: { tip: 'is', k: [542, 312, 186, 66], s: ['Intente reiniciarlo', '¿Líneas y alimentación conectadas?', '¿Cambiar el controlador?'], sonra: 'D4', yol: [[542, 378], [542, 402]] },
      D4: { tip: 'karar', soru: '¿Ha vuelto a funcionar el DAVI?', k: [542, 404, 180, 76], s: ['¿Ha vuelto', 'a funcionar?'], dal: [{ ad: 'Sí', git: 'SON', yol: [[542, 480], [542, 518]], et: [552, 503] }, { ad: 'No', git: 'YAP', yol: [[452, 442], [417, 442]], et: [434, 432, 'middle'] }] },
      YAPMA: { tip: 'yapma', k: [190, 420, 130, 44], s: ['NO comprimir'], sonra: 'SON', yol: [[190, 464], [190, 518]] },
      YAP: { tip: 'yap', k: [345, 420, 140, 44], s: ['Comprimir el tórax'], sonra: 'SON', yol: [[345, 464], [345, 518]] },
      SON: { tip: 'son', k: [350, 520, 430, 58], s: ['Siga el protocolo local de SEM y SVA', 'Avise al centro de DAV y/o solicite asesoramiento médico; traslado'], sd: ['Siga el protocolo local de SEM y SVA', 'Avise al centro de DAV y/o', 'solicite asesoramiento médico; traslado'] }
    },
    cihaz: (S, t, c, L) => {
      const D = S.dar, bil = c[0] !== 1 || c.length < 2, dur = c[0] === 1 && c[1] === 1 && c[2] !== 0, bak = c[0] === 1 && c.length === 1, yen = c[0] === 1 && c[1] === 1 && c.length === 2;
      const yap = L.includes('YAP'), yapma = L.includes('YAPMA') || L.includes('N'), hy = D ? 78 : 88, kx = D ? 246 : 292, ky = D ? 92 : 96, p1 = D ? [326, 46] : [394, 56], p2 = D ? [326, 136] : [394, 142];
      /* kalp, aort, greft, pompa */
      const aort = yol([[84, hy - 30], [82, hy - 58], [104, hy - 70], [128, hy - 58], [134, hy - 30]]), gre = yol([[142, hy + 62], [164, hy + 44], [168, hy - 8], [140, hy - 74], [92, hy - 66]].map((q, i) => (i === 3 ? [146, hy - 52] : i === 4 ? [90, hy - 44] : q)));
      let o = boru([[aort, 17]], art2, art) + gr(86, hy, kalp(0), 0.92) + parla(bak, 92, hy + 36, 66, 58, t);
      o += boru([[gre, 10]], v('metal2'), v('beyaz')) + (dur ? '' : S.akis(gre, t, { n: 7, hiz: 0.35, r: 3, renk: 'crit' }));
      const aci = dur ? 20 : (t * (bil ? 420 : 700)) % 360;
      o += yo(`M104 ${hy + 46}L116 ${hy + 40}L124 ${hy + 56}L110 ${hy + 62}Z`, v('metal2'), v('kenar'), 1.4) + el2(124, hy + 66, 21, 19, v('metal'), v('kenar'), 2) + el2(124, hy + 66, 14.5, 13, v('koyu'), v('metal2'), 1.4) + `<g transform="rotate(${N(aci)} 124 ${hy + 66})">${[0, 120, 240].map((a) => `<g transform="rotate(${a} 124 ${hy + 66})">${yo(`M124 ${hy + 66}Q132 ${hy + 60} 130 ${hy + 54}Q121 ${hy + 54} 124 ${hy + 66}Z`, v('metal'), v('beyaz'), 0.8)}</g>`).join('')}</g>` + el2(124, hy + 66, 2.6, 2.6, v('beyaz'));
      if (!dur) [0, 1].forEach((i) => { o += yo(`M${150 + i * 7} ${hy + 62 - i * 4}Q${156 + i * 8} ${hy + 72} ${150 + i * 7} ${hy + 82 + i * 4}`, '', 'var(--accent)', 2, bak || bil ? 'opacity:.8' : 'opacity:.5'); });
      /* kablo, kontrolör, piller */
      const kab = yol([[128, hy + 85], [160, hy + 102], [kx - 46, ky + 62], [kx, ky + 40]]);
      o += yo(dd(kab), '', v('kenar'), 6) + yo(dd(kab), '', v('metal'), 3.2);
      [p1, p2].forEach((q) => { const a = yol([[kx + 26, ky], [(kx + q[0]) / 2 + 8, ky], [q[0] - 26, q[1]], [q[0] - 18, q[1]]]); o += yo(dd(a), '', v('koyu'), 5) + yo(dd(a), '', v('metal2'), 2); });
      o += parla(bak || yen, kx - 34, ky - 46, 68, 92, t) + dk(kx - 27, ky - 39, 54, 78, 9, v('koyu'), v('kenar'), 2) + dk(kx - 20, ky - 31, 40, 24, 3, v('ekran'), v('metal2'), 1.2) + yz(kx, ky - 14, dur ? '!' : '●', dur ? 19 : 13, dur ? 'oklch(0.72 0.19 25)' : v('iz')) + [0, 1, 2].map((i) => el2(kx - 13 + i * 13, ky + 6, 4, 4, dur && (t * 2) % 1 < 0.5 ? 'var(--crit)' : i ? v('cizgi') : v('iz'), v('metal2'), 1)).join('') + dk(kx - 15, ky + 18, 30, 9, 4, v('metal2'));
      o += parla(yen, p1[0] - 25, p1[1] - 40, 50, 74, t) + parla(yen, p2[0] - 25, p2[1] - 40, 50, 74, t) + pil(p1[0], p1[1], 4) + pil(p2[0], p2[1], 3);
      o += S.t(D ? 24 : 16, hy + 84, 'Bomba', { c: 'b k' }) + S.cizgi([[D ? 68 : 62, hy + 79], [102, hy + 70]], { renk: 'muted', w: 1.2 }) + S.t(kx, ky - 50, 'Controlador', { a: 'middle', c: 'b k' }) + S.t(D ? 326 : 424, D ? 188 : 102, 'Baterías', { a: D ? 'middle' : '', c: 'b k' }) + S.t(178, hy + 2, 'Injerto', { c: 'b k' });
      if (dur) o += S.rozet(D ? 188 : 196, hy + 88, 'Detenida', { dolgu: 'crit-soft', renk: 'crit', w: 64 });
      /* göğüs */
      const gx = D ? 180 : 548, gy = D ? 268 : 112, s = D ? 0.64 : 0.7, d = yap ? 38 * bs(t) : 0;
      o += gr(gx, gy, gogus(d), s) + (yap ? bok(gx, gy + (-75 + d) * s - 2, 'var(--ok)', 0.95) : '') + (yapma ? yasak(gx, gy, 42) : '');
      o += D ? S.t(gx + 84, gy + 4, yap ? 'Comprimir' : yapma ? 'No comprimir' : '¿Comprimir?', { c: 'b', renk: yap ? 'ok' : yapma ? 'crit' : 'muted' }) : S.t(gx, gy + 76, yap ? 'Comprimir' : yapma ? 'No comprimir' : '¿Comprimir?', { a: 'middle', c: 'b', renk: yap ? 'ok' : yapma ? 'crit' : 'muted' });
      return o;
    },
    metin: (c, Y) => {
      const L = Y.L, dip = ' *El umbral de PETCO₂ solo es válido con tubo endotraqueal o traqueostomía; con un dispositivo supraglótico el valor puede resultar falsamente alto.' + K(1162);
      if (Y.soru === 'D1') return 'Si es necesario, apoye la ventilación y compruebe el color y la temperatura de la piel y el relleno capilar. Responda a las preguntas; el camino se resalta.' + K(1162);
      if (Y.soru === 'D2') return 'La perfusión es insuficiente. Mire y escuche las alarmas del controlador; busque el sonido de la bomba en el tórax.' + K(1162);
      if (Y.soru === 'D3') return 'La bomba funciona. En el esquema de 2017, la decisión de comprimir se basa en la presión arterial media (PAM) y la PETCO₂.' + K(1162) + dip;
      if (Y.soru === 'D4') return 'La bomba se ha detenido. Compruebe que las líneas y la fuente de alimentación estén conectadas; considere cambiar el controlador del sistema.' + K(1162);
      if (L.includes('YAPMA')) return 'La bomba funciona; la presión y/o la PETCO₂ superan el umbral. No dé compresiones torácicas; siga el protocolo y avise al centro de DAV.' + K(1162) + dip;
      if (L.includes('YAP')) return (c[1] === 0 ? 'Aunque la bomba funcione, las mediciones no superan el umbral: dé compresiones torácicas.' : 'La bomba no volvió a funcionar: dé compresiones torácicas.') + ' Siga el protocolo y avise al centro de DAV.' + K(1162);
      if (L.includes('N')) return 'Si la perfusión es suficiente, busque la causa de la alteración de la conciencia fuera del DAVI: hipoxia, glucemia, sobredosis, ictus.' + K(1162);
      return 'La bomba ha vuelto a funcionar. Continúe con el protocolo local de los servicios de emergencias médicas (SEM) y de soporte vital cardiaco avanzado (SVA), y avise al centro de DAV.' + K(1162);
    }
  });

  /* ---------- 11 · total yapay kalp ---------- */
  const DON = (id, y, git, ad) => ({ tip: 'karar', soru: ad, k: [520, y, 172, 52], s: ['¿Ha vuelto el pulso?'], dal: [{ ad: 'Sí', git: 'V1', yol: [[434, y + 26], [392, y + 26], [392, 120], [292, 120]], et: [414, y + 18, 'middle'] }, { ad: 'No', git, yol: [[520, y + 52], [520, y + 74]], et: [530, y + 68] }] });
  VIZ.rs05a_tyk = (el) => agac(el, {
    baslik: 'Paciente con corazón artificial total', pan: [640, 200], panDar: [360, 330], boy: 732, bas: 'D0',
    d: {
      D0: { tip: 'karar', soru: '¿Hay pulso?', k: [320, 10, 190, 60], s: ['¿Hay pulso?'], dal: [{ ad: 'Sí', git: 'V1', yol: [[225, 40], [165, 40], [165, 94]], et: [196, 32, 'middle'] }, { ad: 'No', git: 'T1', yol: [[415, 40], [520, 40], [520, 94]], et: [462, 32, 'middle'] }] },
      V1: { tip: 'is', k: [165, 96, 250, 48], s: ['Vigile la respiración', 'apoye la ventilación si es necesario'], sonra: 'V2', yol: [[165, 144], [165, 170]] },
      V2: { tip: 'is', k: [165, 172, 250, 66], s: ['Si no responde, busque una causa no cardiaca', 'hipoglucemia, ictus,', 'hipoxia, sobredosis'], sonra: 'K4', yol: [[165, 238], [165, 262]] },
      K4: { tip: 'karar', soru: '¿Cuál es la presión arterial sistólica (PAS) en mmHg?', k: [165, 264, 200, 60], s: ['¿Presión sistólica?'], dal: [{ ad: '≥150 mmHg', git: 'L1', yol: [[165, 324], [165, 344], [92, 344], [92, 370]], et: [84, 362, 'end'] }, { ad: '90 ≤ PAS &lt; 150', git: 'NAK', yol: [[165, 324], [165, 344], [214, 344], [214, 638]], et: [213, 362, 'middle'] }, { ad: '&lt;90', git: 'L3', yol: [[165, 324], [165, 344], [316, 344], [316, 370]], et: [324, 362] }] },
      L1: { tip: 'is', k: [96, 372, 182, 106], s: ['Mantenga la PAS ≥90; considere:', 'nitroglicerina sublingual', 'furosemida 40 mg IV', 'ayudar al paciente a', 'tomar su propia hidralazina'], sd: ['Mantenga la presión sistólica ≥90 mmHg; considere:', 'nitroglicerina sublingual', 'furosemida 40 mg IV', 'ayudar al paciente a tomar su propia hidralazina'], sonra: 'NAK', yol: [[92, 478], [92, 638]] },
      L3: { tip: 'is', k: [310, 372, 136, 50], s: ['Suero fisiológico', 'bolo, 1 L como máximo'], sonra: 'NAK', yol: [[316, 422], [316, 638]] },
      T1: { tip: 'is', k: [520, 96, 226, 66], s: ['Compruebe los circuitos del CAT', 'Si la familia tiene los datos,', 'llame al coordinador o médico del centro de CAT'], sonra: 'K1', yol: [[520, 162], [520, 182]] },
      K1: DON('K1', 184, 'T2', '¿Ha vuelto el pulso tras revisar los circuitos?'),
      T2: { tip: 'is', k: [520, 260, 226, 48], s: ['Compruebe la posición y la carga de las baterías', 'cámbielas si es necesario'], sonra: 'K2', yol: [[520, 308], [520, 328]] },
      K2: DON('K2', 330, 'T3', '¿Ha vuelto el pulso tras revisar las baterías?'),
      T3: { tip: 'is', k: [520, 406, 226, 36], s: ['Use la consola de reserva si la hay'], sonra: 'K3', yol: [[520, 442], [520, 462]] },
      K3: DON('K3', 464, 'T4', '¿Ha vuelto el pulso con la consola de reserva?'),
      T4: { tip: 'is', k: [520, 540, 226, 66], s: ['Bolo de suero fisiológico, 1 L como máximo', 'vigile la respiración; apoye', 'la ventilación si es necesario'], sonra: 'NAK', yol: [[520, 606], [520, 638]] },
      NAK: { tip: 'yapma', k: [320, 640, 624, 84], s: ['Inicie el traslado al hospital. NO USE:', 'compresiones torácicas (manuales o mecánicas) · ECG, desfibrilación, marcapasos, DEA', 'vasopresor (adrenalina o vasopresina)', 'antiarrítmico (lidocaína, amiodarona)'], sd: ['Inicie el traslado al hospital. NO USE:', 'compresiones torácicas (manuales o mecánicas)', 'ECG, desfibrilación, marcapasos, DEA', 'vasopresor (adrenalina o vasopresina)', 'antiarrítmico (lidocaína, amiodarona)'] }
    },
    cihaz: (S, t, c, L) => {
      const D = S.dar, Y = L[L.length - 1], var1 = L.includes('V1'), cal = var1, hat = Y === 'K1', pl = Y === 'K2', yd = Y === 'K3', hx = D ? 92 : 108, hy = D ? 92 : 100, yedek = L.includes('K3'), b = cal ? bs(t, 1.6) : 0;
      const sx = D ? 254 : 324, sy = D ? 128 : 116, qx = D ? 92 : 500, qy = D ? 262 : 116;
      /* büyük damarlar ve kulakçık kafları */
      let o = boru([[yol([[hx - 4, hy - 20], [hx - 10, hy - 62], [hx + 12, hy - 80], [hx + 44, hy - 70], [hx + 52, hy - 44]]), 17]], art2, art) + boru([[yol([[hx - 22, hy - 16], [hx - 2, hy - 50], [hx + 26, hy - 54], [hx + 58, hy - 34]]), 14], [yol([[hx - 56, hy - 80], [hx - 58, hy - 40]]), 14]], ven2, ven);
      o += yo(`M${hx - 74} ${hy - 18}Q${hx - 72} ${hy - 46} ${hx - 48} ${hy - 44}Q${hx - 26} ${hy - 42} ${hx - 22} ${hy - 18}Z`, ven, ven2, 1.6) + yo(`M${hx + 16} ${hy - 18}Q${hx + 20} ${hy - 42} ${hx + 44} ${hy - 40}Q${hx + 66} ${hy - 38} ${hx + 68} ${hy - 18}Z`, art, art2, 1.6);
      const dx = yedek ? qx : sx, dy = yedek ? qy : sy;
      const gaz1 = yol([[hx - 36, hy + 48], [hx - 30, hy + 76], [(hx + dx) / 2 - (yedek && D ? 40 : 0), hy + (D ? 66 : 84)], [dx - 34, dy + 26]]), gaz2 = yol([[hx + 36, hy + 46], [hx + 44, hy + 66], [(hx + dx) / 2 + 14, hy + (D ? 48 : 64)], [dx - 34, dy + 12]]);
      o += [gaz1, gaz2].map((q) => yo(dd(q), '', hat ? 'var(--accent)' : v('kenar'), hat ? 11 : 9) + yo(dd(q), '', v('beyaz'), 6)).join('');
      if (cal) o += [gaz1, gaz2].map((hat) => { return S.akis(hat.slice().reverse(), b, { n: 4, hiz: 0.2, r: 2.6, renk: 'accent' }); }).join('');
      /* sert ventriküller: zar alttan havayla yukarı itilir */
      const vent = (m, f, k) => { const z = 22 - 34 * b; return gr(hx + m * 40, hy + 12, yo('M-34 -24Q-40 14 -22 34Q0 44 22 34Q40 14 34 -24Z', kr(v('cam'), 55, 'var(--paper)'), v('kenar'), 2.4) + yo(`M-31 -22Q-34 ${N(z - 6)} -30 ${N(Math.min(z, 12))}Q0 ${N(z + 12)} 30 ${N(Math.min(z, 12))}Q34 ${N(z - 6)} 31 -22Z`, f, k, 1.4) + yo(`M-30 ${N(Math.min(z, 12))}Q0 ${N(z + 12)} 30 ${N(Math.min(z, 12))}`, '', v('beyaz'), 3) + dk(-36, -30, 72, 9, 3, v('metal'), v('kenar'), 1.6) + [-17, 17].map((x, i) => el2(x, -26, 12, 3.6, v('koyu'), v('metal2'), 1.2) + `<g transform="rotate(${(i ? b > 0.5 : b <= 0.5) && cal ? 32 : 0} ${x} -26)">${yo(`M${x - 10} -26H${x + 10}`, '', v('beyaz'), 3)}</g>`).join('') + yo('M-26 -10Q-28 10 -16 26', '', 'white', 3, 'opacity:.6')); };
      o += vent(-1, ven, ven2) + vent(1, art, art2);
      /* sürücü */
      const surucu = (x, y, on, pk, ad, iki) => { const nab = on ? orne(x - 34, x + 12, (a) => y - 26 - 11 * Math.max(0, Math.sin((a - x) * 0.28 - t * 9)), 1.5) : [ [x - 34, y - 24], [x + 12, y - 24]]; return yo(`M${x - 26} ${y - 50}Q${x - 26} ${y - 66} ${x} ${y - 66}Q${x + 26} ${y - 66} ${x + 26} ${y - 50}`, '', v('kenar'), 6) + dk(x - 52, y - 50, 104, 98, 10, v('metal'), v('kenar'), 2.2) + dk(x - 42, y - 42, 62, 30, 4, v('ekran'), v('metal2'), 1.2) + yo(dd(nab), '', on ? v('iz') : 'oklch(0.72 0.19 25)', 2) + el2(x + 36, y - 34, 6, 6, on ? 'var(--ok)' : 'var(--crit)', v('kenar'), 1.2) + el2(x + 36, y - 17, 5, 5, v('koyu'), v('metal2'), 1.2) + (pk ? dk(x - 46, y - 6, 92, 50, 8, 'var(--accent-soft)', 'var(--accent)', 2.6) : '') + [-22, 22].map((m) => dk(x + m - 19, y, 38, 40, 4, v('koyu'), v('kenar'), 1.4) + [0, 1, 2].map((i) => dk(x + m - 12, y + 28 - i * 11, 24, 7, 1.5, i < iki ? v('iz') : v('cizgi'))).join('')).join('') + S.t(x, y + 66, ad, { a: 'middle', c: 'b k' }); };
      o += surucu(sx, sy, cal && !yedek, pl, 'Consola portátil', pl ? 1 : 3) + op(yd || (yedek && cal) ? 1 : 0.4, parla(yd, qx - 62, qy - 74, 124, 148, t) + surucu(qx, qy, yedek && cal, false, 'Consola de reserva', 3));
      o += S.rozet(D ? 252 : 556, D ? 16 : 18, 'No use ECG/telemetría', { dolgu: 'crit-soft', renk: 'crit', w: D ? 178 : 164 });
      if (D) o += S.rozet(264, 256, cal ? 'Hay pulso' : c.length ? 'No hay pulso' : '¿Pulso?', { dolgu: cal ? 'ok-soft' : 'warn-soft', renk: cal ? 'ok' : 'warn', w: 92 }); else o += S.rozet(208, 22, cal ? 'Hay pulso' : c.length ? 'No hay pulso' : '¿Pulso?', { dolgu: cal ? 'ok-soft' : 'warn-soft', renk: cal ? 'ok' : 'warn', w: 86 });
      return o;
    },
    metin: (c, Y) => {
      const L = Y.L, son = ' Durante el traslado no use compresiones, ECG/desfibrilación, vasopresores ni antiarrítmicos.' + K(1163);
      if (Y.soru === 'D0') return 'En el corazón artificial total (CAT), la primera decisión depende de la presencia o ausencia de pulso, no del ECG. Los ventrículos mecánicos rígidos no se comprimen desde fuera.' + K(1161) + K(1163);
      if (Y.soru === 'K1') return 'Compruebe los circuitos que van de la consola al corazón. Si la familia tiene los datos de contacto, llame al coordinador o al médico del centro de CAT.' + K(1163);
      if (Y.soru === 'K2') return 'Compruebe la posición y la carga de las baterías y cámbielas si es necesario.' + K(1163);
      if (Y.soru === 'K3') return 'Si dispone de una consola de reserva, pase a utilizarla.' + K(1163);
      if (Y.soru === 'K4') return 'Hay pulso. Vigile la respiración; si el paciente no responde, considere hipoglucemia, ictus, hipoxia y sobredosis. Después mida la presión arterial sistólica.' + K(1163);
      if (L.includes('T4')) return 'El dispositivo no funcionó. El bolo de suero fisiológico es de 1 L como máximo; vigile la respiración y apoye la ventilación si es necesario.' + K(1163) + son;
      if (L.includes('L1')) return 'Mantenga la presión sistólica en 90 mmHg o más y considere nitroglicerina sublingual, furosemida 40 mg IV y ayudar al paciente a tomar su propia hidralazina.' + K(1163) + son;
      if (L.includes('L3')) return 'Si la presión sistólica es inferior a 90 mmHg, administre un bolo de suero fisiológico, 1 L como máximo.' + K(1163) + son;
      return 'Si la presión sistólica es de al menos 90 pero inferior a 150 mmHg, no hay un paso farmacológico adicional; inicie el traslado.' + K(1163) + son;
    }
  });

  /* ---------- 13 · akımsız ve düşük akımlı süre ---------- */
  VIZ.rs05a_sure = (el) => SEKIL.grafik(el, {
    baslik: 'Tiempos sin flujo y de flujo bajo', vb: [640, 350], vbDar: [360, 380],
    x: { min: -4, max: 90, ad: 'Tras el colapso (min)', adimlar: [0, 15, 30, 45, 60, 75, 90] }, y: { min: 0, max: 118, ad: 'Flujo circulatorio (% del normal)', adimlar: [0, 100] },
    param: [{ id: 'k', ad: 'Inicio de la RCP', min: 0, max: 10, adim: 1, deger: 3, birim: 'min' }, { id: 'e', ad: 'Inicio de la ECMO', min: 20, max: 90, adim: 1, deger: 50, birim: 'min' }],
    bolgeler: (p) => [{ x1: 0, x2: p.k, renk: 'crit-soft' }, { x1: p.k, x2: p.e, renk: 'warn-soft' }, { x1: p.e, x2: 90, renk: 'ok-soft' }],
    egriler: [],
    ek: (S, p, X, Y) => {
      let o = dk(X(p.k), Y(30), X(p.e) - X(p.k), Y(25) - Y(30), 0, 'var(--warn)', '', 0, 'opacity:.45');
      const a = orne(-4, 0, () => 100, 0.5), b = p.k > 0 ? orne(0.1, p.k, (x) => 100 * fark(x), 0.1) : [], c = orne(p.k, p.e, (x) => 27.5 + 2.3 * Math.sin((x - p.k) * 4), 0.15);
      o += S.cizgi(a.concat(b, c).map((q) => [X(q[0]), Y(q[1])]), { renk: 'accent', w: 3 }) + (p.e < 89.5 ? S.cizgi([ [X(p.e), Y(27.5)], [X(Math.min(90, p.e + 0.8)), Y(82)], [X(90), Y(82)]], { renk: 'ok', w: 3, kesik: true }) : S.cizgi([ [X(90), Y(27.5)], [X(90), Y(82)]], { renk: 'ok', w: 3, kesik: true }));
      const bant = (x1, x2, y, c) => (X(x2) - X(x1) > 22 ? S.ok([ [X(x1) + 2, Y(y)], [X(x2) - 2, Y(y)]], { cift: true, renk: c, w: 2 }) : S.cizgi([ [X(x1), Y(y)], [X(x2), Y(y)]], { renk: c, w: 4 }));
      o += S.t(X(0) + 4, Y(107), `Tiempo sin flujo ${p.k} min`, { c: 'b k', renk: 'crit' }) + bant(0, p.k, 94, 'crit') + bant(p.k, p.e, 46, 'warn') + S.t(Math.max(X(p.k) + 6, (X(p.k) + X(p.e)) / 2 - 70), Y(50), `Tiempo de flujo bajo ${p.e - p.k} min`, { c: 'b k' });
      o += S.t(X(p.k) + 6, Y(13), '25–30%', { c: 'b k' });
      o += p.e < (S.dar ? 68 : 60) ? S.t(X(p.e) + 10, Y(86), S.dar ? 'ECMO' : 'Flujo de ECMO (esquemático)', { c: 'b k', renk: 'ok' }) : S.t(X(p.e) - 8, Y(86), 'ECMO', { a: 'end', c: 'b k', renk: 'ok' });
      return o;
    },
    okuma: (p) => `Tiempo sin flujo, ${p.k} min; tiempo de flujo bajo, ${p.e - p.k} min. En las mejores condiciones, el gasto cardiaco durante la RCP es del 25–30% del normal.` + K(1154) + ' En el paciente con RCP extracorpórea, un periodo breve de bajo flujo se asocia con un mejor resultado.' + K('1181–1182') + ' Durante la preparación, la compresión mecánica es una opción razonable.' + K(1162)
  });

  /* ---------- 7, 9, 12 · resimler ---------- */
  const resim = (ad, baslik, giris, nok) => (el) => SEKIL.cizim(el, { baslik, giris, gorunumler: [{ ad: baslik, resim: `../img/resus/05a-${ad}.webp`, en: 1024, boy: 683, noktalar: nok.map(([x, y, a, m]) => ({ x, y, ad: a, metin: m })) }] });
  VIZ.rs05a_tee = resim('tee', 'ETE durante las compresiones torácicas', 'La sonda está en el esófago y las manos sobre el esternón. Toque un número o un nombre.' + K(1163), [
    [558, 470, 'Sonda de ETE', 'Está en el esófago, justo detrás del corazón; muestra el corazón sin interrupción mientras se comprime.' + K(1163)],
    [747, 412, 'Corazón', 'Con la ETE se evalúan la contractilidad, la función valvular y la calidad de las compresiones.' + K(1163)],
    [676, 171, 'Manos que comprimen', 'La ETE se ve menos afectada por el movimiento del tórax, la posición del cuerpo y el aire subcutáneo.' + K(1163)],
    [247, 425, 'Tubo traqueal', 'Está en la tráquea; la capnografía continua con onda confirma su posición.' + K(1159)]
  ]);
  VIZ.rs05a_lvadresim = resim('lvad', 'Partes del DAVI', 'Encuentre qué parte debe mirar en un paciente que no responde. Toque un número o un nombre.' + K(1162), [
    [610, 335, 'Bomba', 'En el dibujo está en el ápex del ventrículo izquierdo. Como produce un flujo continuo, puede no palparse pulso.' + K(1161) + ' Escuche el sonido de la bomba.' + K(1162)],
    [554, 207, 'Injerto de salida', 'Lleva la sangre desde la bomba hasta la aorta. [[K7 s. 878–879]]'],
    [374, 501, 'Cable', 'Conecta la bomba con el controlador externo; compruebe que la conexión esté en su sitio.' + K(1162)],
    [503, 587, 'Controlador', 'Mire y escuche las alarmas; cambie el controlador si es necesario.' + K(1162)],
    [692, 521, 'Baterías', 'Compruebe que la fuente de alimentación esté conectada.' + K(1162)]
  ]);
  VIZ.rs05a_ekprresim = resim('ekpr', 'Canulación de ECMO durante las compresiones', 'Ejemplo de canulación femoral en un maniquí de entrenamiento. Toque un número o un nombre.' + K(1146) + K(1181), [
    [357, 271, 'Dispositivo de compresión mecánica', 'Es una opción razonable durante la preparación de la RCPE.' + K(1162)],
    [496, 522, 'Cánula venosa', 'Se avanza desde la vena femoral hasta la unión de la vena cava inferior con la aurícula derecha.' + K(1146)],
    [770, 161, 'Bomba centrífuga', 'La bomba envía la sangre oscura al oxigenador.' + K(1145) + ' La ECMO sostiene la circulación en la parada que no responde a la RCP convencional.' + K(1181)],
    [916, 172, 'Oxigenador', 'La línea de color rojo brillante que sale del oxigenador va a la cánula de la arteria femoral.' + K(1145)],
    [628, 450, 'Cánula arterial', 'La arteria femoral suele ser la primera opción; la punta de la cánula queda en la arteria ilíaca común.' + K(1146)],
    [171, 132, 'Tubo traqueal', 'Con una ventilación y una producción de CO₂ constantes, el CO₂ al final de la espiración refleja durante las compresiones el flujo sanguíneo pulmonar y el gasto cardiaco.' + K(1158)]
  ]);
})();
