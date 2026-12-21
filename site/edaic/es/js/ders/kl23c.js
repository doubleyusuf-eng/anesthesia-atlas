(function () {
  'use strict';
  const VIZ = window.VIZ;
  const RM = window.VIZ_YARDIM && window.VIZ_YARDIM.RM;

  /* ---------- ortak çizim yardımcıları (ilk VIZ satırından önce) ---------- */
  const f = (v) => (Math.round(v * 10) / 10).toString();
  const gri = (o) => `rgba(237,231,214,${o})`;
  const ac = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const lerp = (a, b, u) => a + (b - a) * u;
  const col = (S, r) => (!r || r === 'none' ? 'none' : r.includes('(') ? r : S.renk(r));
  const P = (S, d, fill, stroke, w = 1.6, ek = '') => `<path d="${d}" style="fill:${col(S, fill)};stroke:${col(S, stroke)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const E = (S, x, y, rx, ry, fill, stroke, w = 1.5, ek = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" style="fill:${col(S, fill)};stroke:${col(S, stroke)};stroke-width:${w}${ek}"/>`;
  /* Catmull-Rom → kübik Bezier: noktalardan yumuşak kontur */
  function egri(pts, kapali) {
    const n = pts.length, g = (i) => (kapali ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < (kapali ? n : n - 1); i++) {
      const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
      d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
    }
    return d + (kapali ? 'Z' : '');
  }
  const yaziEkran = (S, x, y, s, a) => S.t(x, y, s, { a, c: 'k b', renk: 'var(--screen-ink)' });

  /* Etiketler: geniş ekranda sağ sütun + kılavuz çizgisi, dar ekranda numara + alt lejant */
  function etiket(S, it, o) {
    let s = '';
    if (!S.dar) {
      const sira = it.slice().sort((a, b) => a.p[1] - b.p[1]);
      sira.forEach((x, k) => {
        const ly = o.y + k * o.ara;
        s += S.cizgi([x.p, [o.x - 26, ly - 5], [o.x - 6, ly - 5]], { renk: x.renk || 'accent', w: 1.2 })
          + `<circle cx="${f(x.p[0])}" cy="${f(x.p[1])}" r="3.2" style="fill:${col(S, x.renk || 'accent')};stroke:${col(S, 'paper')};stroke-width:1.2"/>`
          + S.t(o.x, ly, x.ad, { c: 'k b', renk: x.renk });
      });
      return s;
    }
    const cw = (S.w - 16) / 2;
    it.forEach((x, k) => {
      s += `<circle cx="${f(x.p[0])}" cy="${f(x.p[1])}" r="10" style="fill:${col(S, x.renk || 'accent')};stroke:${col(S, 'paper')};stroke-width:1.6"/>`
        + S.t(x.p[0], x.p[1] + 5, String(k + 1), { a: 'middle', c: 'b k', renk: 'paper' });
      const lx = 8 + (k % 2) * cw, ly = o.ly + Math.floor(k / 2) * 24;
      s += `<circle cx="${f(lx + 9)}" cy="${f(ly - 5)}" r="9" style="fill:${col(S, x.renk || 'accent')}"/>`
        + S.t(lx + 9, ly, String(k + 1), { a: 'middle', c: 'b k', renk: 'paper' })
        + S.t(lx + 24, ly, x.ad, { c: 'k', renk: x.renk });
    });
    return s;
  }

  /* Ultrason ekranı: kırpma, kas lifi deseni ve benek gürültüsü */
  function ekran(S, id, L, ic) {
    const { x0, y0, W, H } = L;
    return `<defs><clipPath id="kl23c-${id}-k"><rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="6"/></clipPath>`
      + `<pattern id="kl23c-${id}-p1" patternUnits="userSpaceOnUse" width="16" height="7" patternTransform="rotate(-7)"><path d="M0 3.5H11" style="stroke:${gri(0.34)};stroke-width:1.4"/></pattern>`
      + `<pattern id="kl23c-${id}-p2" patternUnits="userSpaceOnUse" width="13" height="8" patternTransform="rotate(12)"><path d="M0 4H8" style="stroke:${gri(0.3)};stroke-width:1.3"/></pattern>`
      + `<filter id="kl23c-${id}-g" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 0.93 0 0 0 0 0.91 0 0 0 0 0.84 1.6 0 0 0 -0.55"/></filter></defs>`
      + `<g clip-path="url(#kl23c-${id}-k)"><rect x="${x0}" y="${y0}" width="${W}" height="${H}" style="fill:var(--screen)"/>`
      + `<rect x="${x0}" y="${y0}" width="${W}" height="${H * 0.045}" style="fill:${gri(0.55)}"/><rect x="${x0}" y="${y0 + H * 0.045}" width="${W}" height="${H * 0.06}" style="fill:${gri(0.24)}"/>`
      + ic + `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" filter="url(#kl23c-${id}-g)" style="opacity:.5"/></g>`
      + `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="6" style="fill:none;stroke:var(--screen-line);stroke-width:1.5"/>`;
  }
  const prob = (S, cx, y) => P(S, `M${f(cx - 40)} ${f(y - 3)}L${f(cx - 34)} ${f(y - 24)}Q${f(cx)} ${f(y - 34)} ${f(cx + 34)} ${f(y - 24)}L${f(cx + 40)} ${f(y - 3)}Z`, 'chip', 'muted', 1.4)
    + P(S, `M${f(cx - 40)} ${f(y - 3)}H${f(cx + 40)}`, 'none', 'ink', 3);
  const kas = (S, d, id, k) => P(S, d, gri(0.17), gri(0.5), 1.3) + P(S, d, `url(#kl23c-${id}-p${k})`, 'none', 0);
  function sinir(S, x, y, rx, ry, o = {}) {
    let s = E(S, x, y, rx, ry, gri(0.14), gri(0.88), 2.2);
    if (!o.bos) {
      const n = rx > 9 ? 6 : 3;
      for (let k = 0; k < n; k++) {
        const a = (k / n) * 6.283 + 0.4, r = n > 3 ? 0.5 : 0.42;
        s += E(S, x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r, rx * 0.2, ry * 0.2, 'var(--screen)', gri(0.62), 1);
      }
      if (n > 3) s += E(S, x, y, rx * 0.18, ry * 0.18, 'var(--screen)', gri(0.62), 1);
    }
    return s;
  }
  const tendon = (S, x, y, rx, ry, op) => `<g style="opacity:${f(op)}">${E(S, x, y, rx, ry, gri(0.62), gri(0.92), 1.6)}${[-0.4, 0, 0.4].map((d) => P(S, `M${f(x - rx * 0.6)} ${f(y + d * ry)}H${f(x + rx * 0.6)}`, 'none', gri(0.95), 1.1)).join('')}</g>`;
  const arter = (S, x, y, r, t) => { const rr = r * (1 + (RM ? 0 : 0.07 * Math.max(0, Math.sin(t * 7.5)))); return E(S, x, y, rr, rr, 'var(--screen)', gri(0.82), 2.4); };
  function kemik(S, X, Y, pts, alt = 1.05) {
    const d = egri(pts.map(([u, v]) => [X(u), Y(v)]), false);
    const a = pts[0], b = pts[pts.length - 1];
    return P(S, `${d}L${f(X(b[0]))} ${f(Y(alt))}L${f(X(a[0]))} ${f(Y(alt))}Z`, 'var(--screen)', 'none', 0) + P(S, d, 'none', gri(0.96), 3.6);
  }
  const igne = (S, a, b, u) => { const q = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; return u > 0 ? P(S, `M${f(a[0])} ${f(a[1])}L${f(q[0])} ${f(q[1])}`, 'none', gri(0.97), 2.6) : ''; };
  const la = (S, x, y, rx, ry, u) => (u > 0 ? E(S, x, y, rx * u, ry * u, 'var(--screen)', gri(0.42), 1.2, ';opacity:.95') : '');
  const usYerlesim = (S) => (S.dar ? { x0: 8, y0: 50, W: 344, H: 236 } : { x0: 12, y0: 52, W: 404, H: 262 });
  const kenar = (S, L, sol, sag) => yaziEkran(S, L.x0 + 2, L.y0 - 10, sol, 'start').replace('var(--screen-ink)', 'var(--muted)') + yaziEkran(S, L.x0 + L.W - 2, L.y0 - 10, sag, 'end').replace('var(--screen-ink)', 'var(--muted)');
  const metinAl = (id, ad) => (KL23C_YOLLAR[id].find((s) => s.ad === ad) || KL23C_YOLLAR[id][0]).metin;

  /* ---------- kesit yardımcıları (doku desenleri, kas, kemik, damar, sinir, tendon) ---------- */
  const desen = (S, id) => `<defs><pattern id="${id}-y" patternUnits="userSpaceOnUse" width="9" height="9"><circle cx="4.5" cy="4.5" r="3.1" style="fill:none;stroke:${col(S, 'warn')};stroke-width:.7;opacity:.4"/></pattern>`
    + `<pattern id="${id}-k" patternUnits="userSpaceOnUse" width="6" height="6"><circle cx="3" cy="3" r="1" style="fill:${col(S, 'crit')};opacity:.38"/></pattern>`
    + `<pattern id="${id}-i" patternUnits="userSpaceOnUse" width="5" height="5"><circle cx="2.5" cy="2.5" r=".9" style="fill:${col(S, 'warn')};opacity:.55"/></pattern></defs>`;
  /* kapalı kontur; k ile merkeze (o) doğru ölçeklenir */
  const kapali = (M, pts, k = 1, o = [0, 0]) => egri(pts.map(([u, v]) => M(o[0] + (u - o[0]) * k, o[1] + (v - o[1]) * k)), true);
  const kasK = (S, d, id) => P(S, d, 'crit-soft', 'crit', 1, ';opacity:.9') + P(S, d, `url(#${id}-k)`, 'none', 0);
  function kemikK(S, M, pts, id) {
    const o = [pts.reduce((a, q) => a + q[0], 0) / pts.length, pts.reduce((a, q) => a + q[1], 0) / pts.length];
    return P(S, kapali(M, pts), 'paper', 'ink', 1.4) + P(S, kapali(M, pts, 0.62, o), 'warn-soft', 'none', 0) + P(S, kapali(M, pts, 0.62, o), `url(#${id}-i)`, 'none', 0);
  }
  const arterK = (S, x, y, r, nab) => { const rr = r * (1 + 0.07 * (nab || 0)); return E(S, x, y, rr, rr, 'crit', 'crit', 1) + E(S, x, y, rr * 0.6, rr * 0.6, 'crit-soft', 'none', 0); };
  const venK = (S, x, y, rx, ry) => E(S, x, y, rx, ry, 'basic-soft', 'basic', 1.3);
  function sinirK(S, x, y, r, blok) {
    const d = blok ? 'ok' : 'warn';
    let s = E(S, x, y, r, r * 0.88, `${d}-soft`, d, 1.6);
    const n = r > 8 ? 5 : 3;
    for (let k = 0; k < n; k++) { const a = (k / n) * 6.283 + 0.5; s += E(S, x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.4, r * 0.24, r * 0.22, d, 'none', 0, ';opacity:.5'); }
    return s;
  }
  const tendonK = (S, x, y, rx, ry) => E(S, x, y, rx, ry, 'paper', 'muted', 1.1) + E(S, x - rx * 0.15, y - ry * 0.15, rx * 0.55, ry * 0.45, 'line', 'none', 0, ';opacity:.35');
  const hale = (S, x, y, r, nab) => E(S, x, y, r + 4 + 3 * nab, r + 4 + 3 * nab, 'none', 'crit', 1.6, `;opacity:${f(0.45 + 0.4 * nab)}`);
  const igneCiz = (S, a, b) => (Math.hypot(b[0] - a[0], b[1] - a[1]) < 3 ? '' : P(S, `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`, 'none', 'ink', 2) + E(S, a[0], a[1], 4, 4, 'chip', 'muted', 1.2));

  /* Parmak tabanı enine kesiti: dorsal yüz üstte, dört dijital sinir (K7 Şekil 46–34) */
  function parmakKesit(S, id, cx, cy, w, h, lu, ig, kucuk, nab) {
    const M = (u, v) => [cx + u * w / 2, cy + v * h / 2], q = Math.min(w, h) / 2;
    const DIS = [[0, -1], [0.62, -0.92], [0.95, -0.5], [1, 0.1], [0.86, 0.66], [0.45, 0.96], [0, 1], [-0.45, 0.96], [-0.86, 0.66], [-1, 0.1], [-0.95, -0.5], [-0.62, -0.92]];
    let s = P(S, kapali(M, DIS), 'warn-soft', 'muted', kucuk ? 1.2 : 1.8) + P(S, kapali(M, DIS), `url(#${id}-y)`, 'none', 0);
    s += P(S, egri([M(-0.55, -0.58), M(0, -0.72), M(0.55, -0.58)], false), 'none', 'muted', kucuk ? 2.2 : 5, ';opacity:.75');
    s += kemikK(S, M, [[-0.5, -0.44], [0, -0.56], [0.5, -0.44], [0.56, -0.08], [0.36, 0.14], [0, 0.18], [-0.36, 0.14], [-0.56, -0.08]], id);
    s += E(S, ...M(0, 0.52), w / 2 * 0.44, h / 2 * 0.25, 'paper', 'muted', 1, ';stroke-dasharray:3 2;opacity:.8');
    s += tendonK(S, ...M(0, 0.56), w / 2 * 0.2, h / 2 * 0.12) + tendonK(S, ...M(-0.27, 0.46), w / 2 * 0.1, h / 2 * 0.09) + tendonK(S, ...M(0.27, 0.46), w / 2 * 0.1, h / 2 * 0.09);
    [-1, 1].forEach((a) => { if (lu > 0) s += E(S, ...M(a * 0.72, 0), w / 2 * 0.2 * lu + 1, h / 2 * 0.66 * lu + 1, 'ok-soft', 'ok', 1.2, `;opacity:${f(0.3 + 0.5 * lu)}`); });
    const blok = lu > 0.8;
    const pd = [M(-0.68, -0.6), M(0.68, -0.6)], pa = [M(-0.74, 0.3), M(0.74, 0.3)], pn = [M(-0.7, 0.56), M(0.7, 0.56)];
    pa.forEach((z) => { s += arterK(S, z[0], z[1], q * 0.07, nab); });
    pd.forEach((z) => { s += (blok ? '' : hale(S, z[0], z[1], q * 0.07, nab)) + sinirK(S, z[0], z[1], q * 0.075, blok); });
    pn.forEach((z) => { s += (blok ? '' : hale(S, z[0], z[1], q * 0.1, nab)) + sinirK(S, z[0], z[1], q * 0.1, blok); });
    [-1, 1].forEach((a) => { if (ig > 0) s += igneCiz(S, M(a * 1.4, 0), M(a * lerp(1.4, 0.8, ig), 0)); });
    return { s, pd, pa, pn, kemik: M(0, -0.22), tendon: M(0, 0.56), eks: M(0, -0.72), igne: M(-1.25, 0) };
  }

  /* ---------- 1) Supraskapüler sinir: iki ultrason penceresi (Şekil 46–22/46–23) ---------- */
  VIZ.kl23c_omuz = (el) => SEKIL.sahne(el, {
    baslik: 'Ventanas ecográficas anterior y posterior del nervio supraescapular', vb: [640, 330], vbDar: [360, 400], hareket: true, sure: 8,
    secenek: { id: 'y', ad: 'Ventana ecográfica', liste: KL23C_YOLLAR.omuz.map((s) => ({ d: s.ad, ad: s.ad })) },
    ciz(S, t, p) {
      const L = usYerlesim(S), X = (u) => L.x0 + u * L.W, Y = (v) => L.y0 + v * L.H;
      const ig = ac(t, 0.6, 3), lu = ac(t, 3.4, 6.4);
      let c = '', it;
      if (p.y === 'Anterior') {
        c += kas(S, egri([[X(-0.05), Y(0.6)], [X(0.22), Y(0.56)], [X(0.46), Y(0.63)], [X(0.55), Y(0.82)], [X(0.5), Y(1.05)], [X(-0.05), Y(1.05)]], true), 'omuz', 2);
        c += kas(S, egri([[X(0.12), Y(0.24)], [X(0.55), Y(0.22)], [X(1.06), Y(0.27)], [X(1.06), Y(0.37)], [X(0.55), Y(0.32)], [X(0.12), Y(0.33)]], true), 'omuz', 1);
        c += la(S, X(0.645), Y(0.45), L.W * 0.085, L.W * 0.06, lu);
        [[0.3, 0.46, 0.042], [0.39, 0.51, 0.036], [0.3, 0.56, 0.036]].forEach(([u, v, r]) => { c += sinir(S, X(u), Y(v), r * L.W, r * L.W * 0.82); });
        c += sinir(S, X(0.645), Y(0.45), L.W * 0.03, L.W * 0.025);
        c += igne(S, [X(1.03), Y(0.12)], [X(0.685), Y(0.43)], ig);
        it = [{ p: [X(0.8), Y(0.31)], ad: 'Músculo omohioideo' }, { p: [X(0.645), Y(0.45)], ad: 'Nervio supraescapular', renk: 'clin' },
          { p: [X(0.3), Y(0.46)], ad: 'Tronco superior (plexo)' }, { p: [X(0.22), Y(0.8)], ad: 'Escaleno medio' }];
      } else {
        c += kas(S, egri([[X(-0.05), Y(0.11)], [X(0.5), Y(0.12)], [X(1.05), Y(0.11)], [X(1.05), Y(0.25)], [X(0.5), Y(0.27)], [X(-0.05), Y(0.25)]], true), 'omuz', 1);
        c += kas(S, egri([[X(-0.05), Y(0.3)], [X(0.5), Y(0.31)], [X(1.05), Y(0.3)], [X(1.05), Y(0.6)], [X(0.8), Y(0.69)], [X(0.55), Y(0.76)], [X(0.4), Y(0.75)], [X(0.18), Y(0.64)], [X(-0.05), Y(0.6)]], true), 'omuz', 2);
        c += kemik(S, X, Y, [[-0.05, 0.6], [0.2, 0.66], [0.42, 0.785], [0.6, 0.79], [0.82, 0.7], [1.05, 0.61]]);
        c += la(S, X(0.53), Y(0.735), L.W * 0.11, L.W * 0.045, lu);
        c += arter(S, X(0.465), Y(0.745), L.W * 0.02, t);
        c += sinir(S, X(0.56), Y(0.745), L.W * 0.027, L.W * 0.02);
        c += igne(S, [X(1.03), Y(0.15)], [X(0.6), Y(0.72)], ig);
        it = [{ p: [X(0.3), Y(0.18)], ad: 'Capa muscular superficial' }, { p: [X(0.62), Y(0.45)], ad: 'Músculo supraespinoso' },
          { p: [X(0.465), Y(0.745)], ad: 'Arteria supraescapular', renk: 'crit' }, { p: [X(0.56), Y(0.745)], ad: 'Nervio supraescapular', renk: 'clin' },
          { p: [X(0.2), Y(0.665)], ad: 'Suelo de la fosa supraespinosa' }];
      }
      if (lu > 0.3) c += S.rozet(X(0.82), Y(0.92), 'AL 5–10 mL', { dolgu: 'accent-soft', renk: 'accent' });
      let s = `<path d="M${f(X(0.5))} ${f(L.y0 - 34)}C${f(X(0.5))} ${f(L.y0 - 46)} ${f(X(0.5) + 50)} ${f(L.y0 - 40)} ${f(X(0.5) + 70)} ${f(L.y0 - 48)}" style="fill:none;stroke:var(--muted);stroke-width:3"/>` + prob(S, X(0.5), L.y0) + kenar(S, L, 'Medial', 'Lateral') + ekran(S, 'omuz', L, c);
      s += etiket(S, it, S.dar ? { ly: L.y0 + L.H + 30 } : { x: 446, y: L.y0 + 22, ara: 50 });
      return s;
    },
    metin: (p) => metinAl('omuz', p.y) + ' En ambas ventanas, 5–10 mL de anestésico local deberían bastar para bloquear el nervio. [[K7 s. 1893]]'
  });

  /* ---------- 2) Önkolda kısa eksen ultrason (Şekil 46–26, 46–29, 46–32) ---------- */
  VIZ.kl23c_onkol = (el) => SEKIL.sahne(el, {
    baslik: 'Imagen ecográfica en eje corto de los nervios mediano, cubital y radial en el antebrazo', vb: [640, 330], vbDar: [360, 420], hareket: true, sure: 8,
    secenek: { id: 's', ad: 'Nervio', liste: KL23C_YOLLAR.onkol.map((s) => ({ d: s.ad, ad: s.ad })) },
    param: [{ id: 'pr', ad: 'Mover la sonda proximalmente', min: 0, max: 100, adim: 5, deger: 40, birim: '%' }],
    ciz(S, t, p) {
      const L = usYerlesim(S), X = (u) => L.x0 + u * L.W, Y = (v) => L.y0 + v * L.H, r = p.pr / 100;
      const ig = ac(t, 0.6, 3), lu = ac(t, 3.4, 6.4);
      let c = '', it, not = '';
      if (p.s === 'Mediano') {
        c += kas(S, egri([[X(-0.05), Y(0.12)], [X(0.5), Y(0.11)], [X(1.05), Y(0.13)], [X(1.05), Y(0.4)], [X(0.6), Y(0.4)], [X(0.5), Y(0.37)], [X(0.4), Y(0.4)], [X(-0.05), Y(0.4)]], true), 'onkol', 1);
        c += kas(S, egri([[X(-0.05), Y(0.52)], [X(0.4), Y(0.52)], [X(0.5), Y(0.55)], [X(0.6), Y(0.52)], [X(1.05), Y(0.52)], [X(1.05), Y(0.79)], [X(0.5), Y(0.83)], [X(-0.05), Y(0.79)]], true), 'onkol', 2);
        c += kemik(S, X, Y, [[0.02, 0.92], [0.12, 0.86], [0.24, 0.85], [0.34, 0.9]]) + kemik(S, X, Y, [[0.68, 0.91], [0.77, 0.86], [0.88, 0.86], [0.97, 0.92]]);
        c += P(S, `M${f(X(0.34))} ${f(Y(0.9))}L${f(X(0.68))} ${f(Y(0.91))}`, 'none', gri(0.55), 1.2);
        c += tendon(S, X(0.27), Y(0.3), L.W * 0.042, L.W * 0.028, 1 - r * 0.92) + tendon(S, X(0.74), Y(0.31), L.W * 0.04, L.W * 0.027, 1 - r * 0.92);
        c += la(S, X(0.5), Y(0.46), L.W * 0.1, L.W * 0.065, lu);
        c += sinir(S, X(0.5), Y(0.46), L.W * 0.042, L.W * 0.03);
        c += igne(S, [X(1.03), Y(0.2)], [X(0.55), Y(0.45)], ig);
        it = [{ p: [X(0.88), Y(0.22)], ad: 'Flexor superficial' }, { p: [X(0.5), Y(0.46)], ad: 'Nervio mediano', renk: 'clin' }, { p: [X(0.2), Y(0.68)], ad: 'Flexor profundo' }, { p: [X(0.18), Y(0.86)], ad: 'Radio' }, { p: [X(0.82), Y(0.86)], ad: 'Cúbito' }];
        if (r < 0.7) it.splice(1, 0, { p: [X(0.27), Y(0.3)], ad: 'Tendón (parece un nervio)', renk: 'warn' });
        not = r < 0.7 ? 'Distal: el tendón imita al nervio' : 'Tendón integrado en el músculo · nervio visible';
      } else if (p.s === 'Cubital') {
        const d = r * 0.17, ux = 0.5, nx = ux + 0.034 + 0.036 + d, guv = r >= 0.55;
        c += kas(S, egri([[X(-0.05), Y(0.12)], [X(0.4), Y(0.12)], [X(0.43), Y(0.5)], [X(0.3), Y(0.72)], [X(-0.05), Y(0.72)]], true), 'onkol', 1);
        c += kas(S, egri([[X(0.76), Y(0.12)], [X(1.05), Y(0.12)], [X(1.05), Y(0.55)], [X(0.88), Y(0.5)], [X(0.78), Y(0.3)]], true), 'onkol', 2);
        c += kemik(S, X, Y, [[0.6, 0.9], [0.7, 0.82], [0.82, 0.81], [0.95, 0.88]]);
        if (guv) c += la(S, X(nx), Y(0.42), L.W * 0.07, L.W * 0.055, lu);
        c += arter(S, X(ux), Y(0.41), L.W * 0.034, t) + sinir(S, X(nx), Y(0.42), L.W * 0.036, L.W * 0.028);
        if (!guv) c += E(S, X((ux + nx) / 2), Y(0.415), L.W * (0.1 + d / 2), L.W * 0.065, 'none', 'crit', 2, ';stroke-dasharray:6 4');
        c += igne(S, [X(1.03), Y(0.16)], [X(nx + 0.035), Y(0.405)], guv ? ig : 0);
        it = [{ p: [X(0.2), Y(0.35)], ad: 'Flexores de los dedos' }, { p: [X(ux), Y(0.41)], ad: 'Arteria cubital', renk: 'crit' }, { p: [X(nx), Y(0.42)], ad: 'Nervio cubital', renk: 'clin' }, { p: [X(0.92), Y(0.3)], ad: 'Flexor cubital del carpo' }, { p: [X(0.76), Y(0.82)], ad: 'Cúbito' }];
        not = guv ? 'Separado de la arteria · nivel de inyección' : 'Junto a la arteria · seguir hacia proximal';
      } else {
        const cm = 5 - r * 5, tek = cm < 1.5, ay = tek ? 0 : cm <= 3.5 ? 0.05 : 0.05 + (cm - 3.5) * 0.05;
        c += kas(S, egri([[X(-0.05), Y(0.1)], [X(0.6), Y(0.1)], [X(0.86), Y(0.2)], [X(0.78), Y(0.4)], [X(0.45), Y(0.43)], [X(-0.05), Y(0.4)]], true), 'onkol', 1);
        c += P(S, egri([[X(-0.05), Y(0.4)], [X(0.45), Y(0.435)], [X(0.78), Y(0.4)], [X(0.9), Y(0.22)]], false), 'none', gri(0.85), 2.2);
        c += kas(S, egri([[X(-0.05), Y(0.56)], [X(0.5), Y(0.55)], [X(1.05), Y(0.5)], [X(1.05), Y(0.78)], [X(0.5), Y(0.8)], [X(-0.05), Y(0.78)]], true), 'onkol', 2);
        c += kemik(S, X, Y, [[0.18, 0.93], [0.32, 0.86], [0.55, 0.85], [0.72, 0.92]]);
        c += la(S, X(0.45), Y(0.5), L.W * 0.1, L.W * 0.05, lu);
        c += tek ? sinir(S, X(0.45), Y(0.5), L.W * 0.05, L.W * 0.028)
          : sinir(S, X(0.45 - ay / 2 - 0.012), Y(0.5), L.W * 0.022, L.W * 0.022, { bos: true }) + sinir(S, X(0.45 + ay / 2 + 0.012), Y(0.5), L.W * 0.022, L.W * 0.022, { bos: true });
        c += igne(S, [X(0.02), Y(0.06)], [X(0.4), Y(0.48)], ig);
        it = [{ p: [X(0.3), Y(0.25)], ad: 'Braquiorradial' }, { p: [X(0.72), Y(0.4)], ad: 'Fascia del braquiorradial' }, { p: [X(0.45), Y(0.5)], ad: tek ? 'Nervio radial' : 'Ramas del nervio radial', renk: 'clin' }, { p: [X(0.45), Y(0.86)], ad: 'Radio' }];
        not = `A ${S.f(cm).replace('.', ',')} cm distal al epicóndilo lateral${!tek && cm <= 3 && cm >= 2 ? ' · «ojos de serpiente»' : ''}`;
      }
      if (lu > 0.3 && !(p.s === 'Cubital' && r < 0.55)) c += S.rozet(X(0.84), Y(0.08) + 16, 'AL 4–8 mL', { dolgu: 'accent-soft', renk: 'accent' });
      c += yaziEkran(S, X(0.5), Y(0.97), not, 'middle');
      let s = `<path d="M${f(X(0.5))} ${f(L.y0 - 34)}C${f(X(0.5))} ${f(L.y0 - 46)} ${f(X(0.5) + 50)} ${f(L.y0 - 40)} ${f(X(0.5) + 70)} ${f(L.y0 - 48)}" style="fill:none;stroke:var(--muted);stroke-width:3"/>` + prob(S, X(0.5), L.y0) + kenar(S, L, 'Radial', 'Cubital') + ekran(S, 'onkol', L, c);
      s += etiket(S, it, S.dar ? { ly: L.y0 + L.H + 30 } : { x: 446, y: L.y0 + 22, ara: 46 });
      return s;
    },
    metin(p) {
      const r = p.pr / 100;
      let ek = '';
      if (p.s === 'Mediano') ek = r < 0.7 ? 'A este nivel los tendones pueden imitar al nervio; deslice la sonda hacia proximal. [[K7 s. 1896]]' : 'Una aguja corta de 22 G avanza desde el lado cubital hacia el radial y se inyectan 4–8 mL alrededor del nervio. [[K7 s. 1896]]';
      else if (p.s === 'Cubital') ek = r < 0.55 ? 'El nervio sigue adyacente a la arteria: no inyecte a este nivel. [[K7 s. 1899]]' : 'El nervio se ha separado de la arteria; la aguja avanza desde el lado cubital hacia el radial y se inyectan 4–8 mL alrededor del nervio. [[K7 s. 1899]]';
      else ek = 'La aguja avanza desde delante de la sonda hacia atrás y, tras atravesar la fascia del braquiorradial, se inyectan 4–8 mL. [[K7 s. 1902]]';
      return metinAl('onkol', p.s) + ' ' + ek;
    }
  });

  /* ---------- 3) Proksimal kol kesiti: aksiller bloğun kapsadığı ve kaçırdığı sinirler (Şekil 46–21, 46–33–46–36) ---------- */
  VIZ.kl23c_tamamlama = (el) => SEKIL.sahne(el, {
    baslik: 'Corte transversal del brazo proximal: bloqueo axilar y nervios sin bloquear', vb: [640, 350], vbDar: [360, 440], hareket: true, sure: 9,
    secenek: { id: 'a', ad: 'Zona que sigue sensible', liste: KL23C_YOLLAR.tamamlama.map((s) => ({ d: s.ad, ad: s.ad })) },
    ciz(S, t, p) {
      const D = S.dar, cx = D ? 178 : 200, cy = D ? 160 : 176, rx = D ? 158 : 172, ry = D ? 124 : 138;
      const M = (u, v) => [cx + u * rx, cy + v * ry], id = 'kl23c-tm';
      const kacan = { 'Antebrazo lateral': 'mk', 'Un dedo': 'dij', 'Cara medial del brazo': 'icb' }[p.a];
      const lz = ac(t, 0.4, 2.8), kurt = ac(t, 4.4, 7), nab = RM ? 0 : 0.5 + 0.5 * Math.sin(t * 5);
      let s = desen(S, id);
      const DIS = [[0, -1], [0.45, -0.93], [0.82, -0.64], [1, -0.12], [0.94, 0.42], [0.62, 0.86], [0.1, 1], [-0.42, 0.93], [-0.82, 0.6], [-1, 0.05], [-0.87, -0.52], [-0.46, -0.9]];
      s += P(S, kapali(M, DIS), 'warn-soft', 'muted', 1.8) + P(S, kapali(M, DIS), `url(#${id}-y)`, 'none', 0);
      s += P(S, kapali(M, DIS, 0.87), 'paper', 'line', 1.2, ';opacity:.6');
      const KAS = {
        del: [[-0.5, -0.7], [-0.74, -0.46], [-0.84, 0.0], [-0.74, 0.44], [-0.52, 0.6], [-0.56, 0.26], [-0.58, -0.12], [-0.44, -0.46]],
        bic: [[-0.4, -0.76], [-0.06, -0.84], [0.18, -0.74], [0.14, -0.44], [-0.1, -0.36], [-0.36, -0.46]],
        kb: [[0.24, -0.72], [0.46, -0.66], [0.5, -0.44], [0.36, -0.28], [0.2, -0.34], [0.18, -0.54]],
        tri: [[-0.46, 0.24], [-0.2, 0.26], [0.16, 0.26], [0.4, 0.34], [0.44, 0.58], [0.26, 0.76], [-0.06, 0.82], [-0.38, 0.68]]
      };
      Object.values(KAS).forEach((pts) => { s += kasK(S, kapali(M, pts), id); });
      s += kemikK(S, M, [[-0.3, -0.3], [-0.1, -0.22], [-0.06, 0.04], [-0.22, 0.18], [-0.44, 0.1], [-0.48, -0.16]], id);
      // perivasküler lokal anestezik (aksiller blok); tek parmak seçeneğinde yayılım eksik
      const bl = kacan === 'dij' ? { c: [0.67, 0.07], r: [0.19, 0.21] } : { c: [0.62, 0.02], r: [0.25, 0.3] };
      if (lz > 0) s += E(S, ...M(bl.c[0], bl.c[1]), rx * bl.r[0] * (0.3 + 0.7 * lz), ry * bl.r[1] * (0.3 + 0.7 * lz), 'accent-soft', 'accent', 1.3, `;opacity:${f(0.35 + 0.5 * lz)}${kacan === 'dij' ? ';stroke-dasharray:5 3' : ''}`);
      const N = { m: [0.5, -0.14, 0.055], u: [0.76, -0.04, 0.05], r: [0.56, 0.17, 0.055], mk: [0.34, -0.5, 0.045], icb: [0.85, 0.4, 0.035] };
      const ic = (k) => ((N[k][0] - bl.c[0]) / bl.r[0]) ** 2 + ((N[k][1] - bl.c[1]) / bl.r[1]) ** 2 < 1;
      const kurtulan = { mk: 'mk', icb: 'icb', dij: 'm' }[kacan];
      const blok = (k) => (lz > 0.9 && ic(k)) || (k === kurtulan && kurt > 0.8 && kacan !== 'dij');
      const acik = (k) => k === kurtulan && !blok(k) && !(kacan === 'dij' && kurt > 0.8);
      s += venK(S, ...M(0.74, 0.17), rx * 0.085, ry * 0.065) + arterK(S, ...M(0.62, 0.02), rx * 0.072, nab);
      Object.keys(N).forEach((k) => { const [u, v, r] = N[k], z = M(u, v); s += (acik(k) ? hale(S, z[0], z[1], r * rx, nab) : '') + sinirK(S, z[0], z[1], r * rx, blok(k)); });
      if (kacan === 'icb') s += P(S, egri([M(0.85, 0.4), M(0.94, 0.3), M(0.98, 0.12)], false), 'none', blok('icb') ? 'ok' : 'warn', 1.6) + P(S, egri([M(0.85, 0.4), M(0.84, 0.56), M(0.74, 0.7)], false), 'none', blok('icb') ? 'ok' : 'warn', 1.6);
      // aksiller blok iğnesi, ardından kurtarma
      const giris = M(0.6, -1.2);
      if (kurt <= 0 || kacan !== 'mk') { if (lz > 0 && kurt < 1) s += igneCiz(S, giris, M(0.6, lerp(-1.2, -0.12, Math.min(1, lz * 1.4)))); }
      else s += igneCiz(S, giris, M(lerp(0.58, 0.39, kurt), lerp(-0.8, -0.5, kurt)));
      let doz = '';
      if (kurt > 0) {
        if (kacan === 'mk') { s += E(S, ...M(0.34, -0.5), rx * 0.045 * (1 + 1.5 * kurt), ry * 0.06 * (1 + 1.4 * kurt), 'ok-soft', 'ok', 1.3, `;opacity:${f(0.3 + 0.5 * kurt)}`); doz = '4–8 mL'; }
        if (kacan === 'icb') { s += `<path d="${egri([11, 0, 1, 2, 3, 4, 5].map((k) => M(DIS[k][0] * 0.935, DIS[k][1] * 0.935)), false)}" pathLength="1" style="fill:none;stroke:${col(S, 'ok')};stroke-width:7;stroke-linecap:round;opacity:.55;stroke-dasharray:${f(kurt)} 1"/>`; doz = '5 mL en toda la línea'; }
        if (kacan === 'dij') doz = '2–3 mL por ambos lados';
      }
      // parmak tabanı iç resmi
      let pk = null;
      if (kacan === 'dij') {
        const [px, py, pw, ph] = D ? [298, 40, 66, 44] : [556, 300, 84, 58];
        pk = parmakKesit(S, id, px, py, pw, ph, kurt, kurt, true, nab);
        s += pk.s + S.t(px, D ? 74 : py - ph / 2 - 8, D ? '' : 'Base del dedo', { a: 'middle', c: 'k b' });
      }
      if (doz) s += S.rozet(D ? 74 : 320, D ? 22 : 334, doz, { dolgu: 'ok-soft', renk: 'ok' });
      // yön ve kas adları
      s += S.t(cx, cy - ry - 8, 'Ant.', { a: 'middle', c: 'k m' }) + S.t(cx, cy + ry + 16, 'Post.', { a: 'middle', c: 'k m' });
      s += S.t(...M(-1, 0.92), 'Lateral', { c: 'k m' }) + S.t(...M(1, 0.92), 'Medial', { a: 'end', c: 'k m' });
      if (!D) s += S.t(...M(-0.12, -0.58), 'Bíceps', { a: 'middle', c: 'k m' }) + S.t(...M(0.0, 0.56), 'Tríceps', { a: 'middle', c: 'k m' }) + S.t(...M(-0.68, 0.08), 'Deltoides', { a: 'middle', c: 'k m', r: -80 });
      const rn = (k) => (blok(k) ? 'ok' : acik(k) ? 'crit' : 'warn');
      let it = [{ p: M(0.62, 0.02), ad: 'Arteria axilar', renk: 'crit' }, { p: M(0.5, -0.14), ad: 'Nervio mediano', renk: rn('m') }, { p: M(0.76, -0.04), ad: 'Nervio cubital', renk: rn('u') },
        { p: M(0.56, 0.17), ad: 'Nervio radial', renk: rn('r') }, { p: M(0.34, -0.5), ad: 'Nervio musculocutáneo', renk: rn('mk') }, { p: M(0.85, 0.4), ad: 'Nervio intercostobraquial', renk: rn('icb') },
        { p: M(0.24, -0.64), ad: 'Coracobraquial' }, { p: M(-0.27, -0.05), ad: 'Húmero' }];
      if (D) it = it.map((x) => ({ ...x, ad: x.ad.replace(' sinir', '').replace('Intercostobraquial', 'Intercostobr.').replace('Musculocutáneo', 'Musculocut.') }));
      s += etiket(S, it, D ? { ly: 330 } : { x: 446, y: 24, ara: 31 });
      return s;
    },
    metin: (p, t) => metinAl('tamamlama', p.a) + (t >= 4.4 || RM ? ' ' + { 'Antebrazo lateral': 'Tras el bloqueo axilar, la aguja se dirige hacia lateral y se inyectan 4–8 mL alrededor del nervio, entre las cabezas del coracobraquial. [[K7 s. 1903]]', 'Un dedo': 'Con una aguja fina se entra por los lados medial y lateral de la base del dedo y se inyectan 2–3 mL. [[K7 s. 1904]]', 'Cara medial del brazo': 'Se realiza un bloqueo de campo con 5 mL a lo largo de una línea que va desde la prominencia deltoidea hacia atrás, hasta la parte más posterior de la cara medial del brazo. [[K7 s. 1905]]' }[p.a] : '')
  });

  /* ---------- 4) Distal önkol (bilek proksimali) ve parmak tabanı enine kesiti (Şekil 46–25, 46–28, 46–31, 46–34) ---------- */
  VIZ.kl23c_kurtarma = (el) => SEKIL.sahne(el, {
    baslik: 'Nervio diana según la zona quirúrgica de la mano: corte del antebrazo distal y de la base del dedo', vb: [640, 320], vbDar: [360, 420], hareket: true, sure: 7,
    secenek: { id: 'b', ad: 'Zona quirúrgica de la mano', liste: KL23C_YOLLAR.kurtarma.map((s) => ({ d: s.ad, ad: s.ad })) },
    ciz(S, t, p) {
      const B = S.dar ? { x: 16, y: 34, w: 322, h: 226 } : { x: 22, y: 30, w: 400, h: 258 };
      const M = (u, v) => [B.x + (u + 1) / 2 * B.w, B.y + (v + 1) / 2 * B.h], id = 'kl23c-kr';
      const lu = ac(t, 1.6, 4.2), ig = ac(t, 0.3, 1.8), nab = RM ? 0 : 0.5 + 0.5 * Math.sin(t * 5);
      let s = desen(S, id), it;
      if (p.b !== 'Un dedo') {
        const DIS = [[-0.2, -0.95], [0.3, -0.97], [0.75, -0.82], [0.98, -0.35], [0.98, 0.25], [0.8, 0.7], [0.35, 0.95], [-0.25, 0.97], [-0.72, 0.78], [-0.97, 0.3], [-0.98, -0.3], [-0.7, -0.8]];
        s += P(S, kapali(M, DIS), 'warn-soft', 'muted', 1.8) + P(S, kapali(M, DIS), `url(#${id}-y)`, 'none', 0);
        s += P(S, kapali(M, DIS, 0.88), 'paper', 'line', 1.1, ';opacity:.6');
        // kemikler ve pronator kuadratus
        s += kemikK(S, M, [[-0.74, 0.02], [-0.42, -0.04], [-0.05, 0.0], [0.12, 0.18], [0.04, 0.44], [-0.12, 0.54], [-0.28, 0.62], [-0.46, 0.56], [-0.64, 0.48], [-0.78, 0.28]], id);
        s += kemikK(S, M, [[0.42, 0.24], [0.62, 0.2], [0.74, 0.34], [0.7, 0.54], [0.52, 0.6], [0.4, 0.46]], id);
        s += kasK(S, kapali(M, [[-0.58, -0.16], [-0.1, -0.15], [0.36, -0.06], [0.64, 0.1], [0.6, 0.16], [0.3, 0.06], [-0.1, -0.06], [-0.56, -0.08]]), id);
        // fleksör tendonları (FDP derin, FDS yüzeyel), FPL, FKR, PL, FKU
        [[-0.2, -0.28], [0.0, -0.3], [0.18, -0.28], [0.34, -0.24]].forEach(([u, v]) => { s += tendonK(S, ...M(u, v), B.w / 2 * 0.085, B.h / 2 * 0.07); });
        [[-0.14, -0.46], [0.06, -0.5], [0.24, -0.46], [0.38, -0.4]].forEach(([u, v]) => { s += tendonK(S, ...M(u, v), B.w / 2 * 0.08, B.h / 2 * 0.065); });
        s += tendonK(S, ...M(-0.42, -0.3), B.w / 2 * 0.09, B.h / 2 * 0.075) + tendonK(S, ...M(-0.5, -0.6), B.w / 2 * 0.075, B.h / 2 * 0.07);
        s += tendonK(S, ...M(0.02, -0.83), B.w / 2 * 0.1, B.h / 2 * 0.04) + tendonK(S, ...M(0.8, -0.48), B.w / 2 * 0.1, B.h / 2 * 0.09);
        // ekstansör tendonları (dorsal)
        [[-0.86, 0.12], [-0.6, 0.64], [-0.46, 0.72], [-0.16, 0.78], [0.0, 0.8], [0.1, 0.81], [0.2, 0.8], [0.3, 0.78], [0.46, 0.72], [0.7, 0.64]].forEach(([u, v]) => { s += tendonK(S, ...M(u, v), B.w / 2 * 0.05, B.h / 2 * 0.045); });
        // damarlar ve sinirler
        const Nn = { 'Palma': [0.0, -0.66, 0.085], 'Lado cubital': [0.62, -0.6, 0.065], 'Dorso de la mano': [-0.88, -0.06, 0.045] };
        s += arterK(S, ...M(0.47, -0.6), B.w / 2 * 0.06, nab) + arterK(S, ...M(-0.68, -0.5), B.w / 2 * 0.055, nab);
        const hedef = Nn[p.b], hz = M(hedef[0], hedef[1]);
        if (p.b === 'Dorso de la mano') {
          if (lu > 0) s += `<path d="${egri([[-0.98, -0.2], [-0.97, 0.3], [-0.72, 0.78], [-0.4, 0.94]].map(([u, v]) => M(u * 0.94, v * 0.94)), false)}" pathLength="1" style="fill:none;stroke:${col(S, 'ok')};stroke-width:9;stroke-linecap:round;opacity:.5;stroke-dasharray:${f(lu)} 1"/>`;
        } else if (lu > 0) s += E(S, hz[0], hz[1], B.w / 2 * hedef[2] * (1 + 1.3 * lu), B.h / 2 * hedef[2] * (1 + 1.1 * lu), 'ok-soft', 'ok', 1.3, `;opacity:${f(0.3 + 0.5 * lu)}`);
        Object.keys(Nn).forEach((k) => { const [u, v, r] = Nn[k], z = M(u, v), sec = k === p.b, bl = sec && lu > 0.8; s += (sec && !bl ? hale(S, z[0], z[1], B.w / 2 * r, nab) : '') + sinirK(S, z[0], z[1], B.w / 2 * r, bl); });
        const giris = { 'Palma': [1.0, -1.12], 'Lado cubital': [1.0, -1.12], 'Dorso de la mano': [-1.08, 0.7] }[p.b], uc = { 'Palma': [0.12, -0.68], 'Lado cubital': [0.72, -0.66], 'Dorso de la mano': [-0.9, 0.12] }[p.b];
        if (ig > 0) s += igneCiz(S, M(...giris), M(lerp(giris[0], uc[0], ig), lerp(giris[1], uc[1], ig)));
        if (lu > 0.3) s += S.rozet(...(S.dar ? [B.x + B.w / 2, B.y + B.h + 20] : [M(0.55, 1.1)[0], M(0, 1.1)[1]]), p.b === 'Dorso de la mano' ? 'Bloqueo de campo subcutáneo' : 'AL 4–8 mL', { dolgu: 'ok-soft', renk: 'ok' });
        s += S.t(...M(0, -1.06), 'Palmar (ant.)', { a: 'middle', c: 'k m' }) + S.t(...M(-1.03, 0.02), 'R', { a: 'end', c: 'k b m' }) + S.t(...M(1.06, 0.02), 'U', { a: 'middle', c: 'k b m' });
        if (!S.dar) s += S.t(...M(-0.55, 1.1), 'Dorsal (post.)', { a: 'middle', c: 'k m' });
        const rn = (k, v) => (p.b === k ? (lu > 0.8 ? 'ok' : 'crit') : v);
        it = [{ p: M(0.1, -0.83), ad: 'Tendón del palmar largo' }, { p: M(-0.03, -0.64), ad: 'Nervio mediano', renk: rn('Palma', 'warn') },
          { p: M(0.47, -0.6), ad: 'Arteria cubital', renk: 'crit' }, { p: M(0.62, -0.6), ad: 'Nervio cubital', renk: rn('Lado cubital', 'warn') },
          { p: M(0.8, -0.48), ad: 'Tendón del FCC' }, { p: M(-0.68, -0.5), ad: 'Arteria radial', renk: 'crit' },
          { p: M(-0.88, -0.06), ad: 'Rama radial superficial', renk: rn('Dorso de la mano', 'warn') }, { p: M(0.0, -0.3), ad: 'Tendones flexores' },
          { p: M(-0.36, 0.26), ad: 'Radio' }, { p: M(0.57, 0.4), ad: 'Cúbito' }];
      } else {
        const cx = M(0, 0)[0], cy = M(0, 0)[1], w = B.w * 0.56, h = B.h * 0.8;
        const pk = parmakKesit(S, id, cx, cy, w, h, lu, ig, false, nab);
        s += pk.s;
        if (lu > 0.3) s += S.rozet(cx, cy + h / 2 + 18, '2–3 mL · medial + lateral', { dolgu: 'ok-soft', renk: 'ok' });
        s += S.t(cx, cy - h / 2 - 8, 'Dorsal', { a: 'middle', c: 'k m' });
        const rn = lu > 0.8 ? 'ok' : 'crit';
        it = [{ p: pk.pd[0], ad: 'Nervios digitales dorsales', renk: rn }, { p: pk.pn[0], ad: 'Nervios digitales palmares', renk: rn }, { p: pk.pa[1], ad: 'Arteria digital palmar', renk: 'crit' },
          { p: pk.kemik, ad: 'Falange proximal' }, { p: pk.tendon, ad: 'Tendones flexores (vaina)' }, { p: pk.eks, ad: 'Aparato extensor' }, { p: pk.igne, ad: 'Aguja · por el lado' }];
      }
      s += etiket(S, it, S.dar ? { ly: B.y + B.h + 46 } : { x: 456, y: B.y + 6, ara: p.b === 'Un dedo' ? 38 : 27 });
      return s;
    },
    metin: (p) => metinAl('kurtarma', p.b)
  });

  /* ---------- 5) IVRA hazırlığı: ekstremitenin boyuna şeması, venöz yatak, Esmarch, çift manşet, kanül (Şekil 46–37) ---------- */
  VIZ.kl23c_hazirlik = (el) => SEKIL.adim(el, {
    baslik: 'Lecho venoso en la preparación de la ARIV: vaciado, manguito y lidocaína', vb: [640, 300], vbDar: [360, 340], hareket: true, oto: false,
    adimlar: KL23C_YOLLAR.hazirlik.map((s) => ({ ad: s.ad, metin: s.metin })),
    ortak(S, i, t) {
      const dar = S.dar, xP = dar ? 18 : 34, xD = S.w - (dar ? 92 : 100), yc = dar ? 176 : 160;
      const r0 = dar ? 34 : 44, r1 = dar ? 24 : 30, L = (u) => lerp(xP, xD, u), R = (x) => lerp(r0, r1, (x - xP) / (xD - xP));
      const c1 = L(0.14), c2 = L(0.3), cw = dar ? 28 : 40;
      const yuk = i === 0 ? ac(t, 0.3, 3) : 1;
      const band = i === 1 ? ac(t, 0.3, 4) : i === 2 ? 1 - ac(t, 2.2, 4.2) : 0;
      const bandUc = lerp(xD + 14, c2 + cw / 2 + 6, i === 1 ? band : 1);
      const pm = i === 2 ? ac(t, 0.2, 1.6) : i === 3 ? 1 : 0;
      const lid = i === 3 ? ac(t, 0.4, 4.6) : 0, kat = i === 3 ? 1 - ac(t, 5.4, 6.4) : 1;
      const kan = i === 0 ? 1 - 0.45 * yuk : i === 1 ? 0.55 : 0;
      let s = `<g transform="rotate(${f(i === 0 ? -6 * yuk : 0)} ${f(xP)} ${f(yc)})">`;
      // ekstremite zarfı (şematik boyuna görünüm, proksimal ucu kesit)
      s += P(S, `M${f(xP)} ${f(yc - r0)}L${f(xD)} ${f(yc - r1)}Q${f(xD + r1 * 1.1)} ${f(yc)} ${f(xD)} ${f(yc + r1)}L${f(xP)} ${f(yc + r0)}Z`, 'warn-soft', 'line', 1.4, ';opacity:.75');
      s += E(S, xP, yc, 7, r0, 'crit-soft', 'line', 1.2);
      // venler: duvar + lümen + kapakçıklar
      const ana = [[L(0.86), yc + 2], [L(0.66), yc + 6], [L(0.44), yc - 3], [L(0.22), yc + 2], [xP + 6, yc]];
      const dal = [[[xD - 2, yc - r1 * 0.6], [L(0.94), yc - r1 * 0.42], [L(0.86), yc + 2]], [[xD + 4, yc + 2], [L(0.94), yc + 3], [L(0.86), yc + 2]], [[xD - 2, yc + r1 * 0.62], [L(0.94), yc + r1 * 0.4], [L(0.86), yc + 2]],
        [[L(0.62), yc + R(L(0.62)) * 0.72], [L(0.54), yc + R(L(0.54)) * 0.36], [L(0.44), yc - 3]], [[L(0.7), yc - R(L(0.7)) * 0.7], [L(0.6), yc - R(L(0.6)) * 0.34], [L(0.5), yc - 2]]];
      const tum = [ana].concat(dal);
      tum.forEach((pts) => { s += P(S, egri(pts, false), 'none', 'basic', 9, ';opacity:.7'); });
      tum.forEach((pts) => { s += P(S, egri(pts, false), 'none', 'paper', 5.4); if (kan > 0) s += P(S, egri(pts, false), 'none', 'crit', 5.4, `;opacity:${f(kan)}`); });
      [0.3, 0.52, 0.76].forEach((u) => { const x = L(u), y = yc + (u < 0.4 ? 0 : u < 0.6 ? -1 : 4); s += P(S, `M${f(x + 5)} ${f(y - 3)}L${f(x - 2)} ${f(y)}L${f(x + 5)} ${f(y + 3)}`, 'none', 'basic', 1.4); });
      if (i === 1) {
        const sik = Math.max(bandUc, c2 + cw / 2);
        s = `<defs><clipPath id="kl23c-hz-b"><rect x="${f(sik)}" y="0" width="${f(S.w)}" height="${S.h}"/></clipPath></defs>` + s;
        tum.forEach((pts) => { s += `<g clip-path="url(#kl23c-hz-b)">${P(S, egri(pts, false), 'none', 'paper', 5.4)}</g>`; });
      }
      if (lid > 0) {
        const sinir = lerp(xD + 4, c1 + cw / 2, lid);
        s = `<defs><clipPath id="kl23c-hz-l"><rect x="${f(sinir)}" y="0" width="${f(S.w)}" height="${S.h}"/></clipPath></defs>` + s;
        tum.forEach((pts) => { s += `<g clip-path="url(#kl23c-hz-l)">${P(S, egri(pts, false), 'none', 'accent', 5.4)}</g>`; });
      }
      if (i === 0 && !RM) s += S.akis(ana.slice(1), t, { renk: 'crit', n: 4, hiz: 0.3, r: 2.6 });
      // pnömatik manşetler: sargı, hortum, manometre
      const manset = (x, sis, koyu, ad) => {
        const rr = R(x) + 6 + 5 * sis, gy = dar ? 34 : 38;
        let m = `<rect x="${f(x - cw / 2)}" y="${f(yc - rr)}" width="${cw}" height="${f(2 * rr)}" rx="${f(cw * 0.32)}" style="fill:${col(S, koyu ? 'basic' : 'basic-soft')};stroke:${col(S, 'basic')};stroke-width:1.5;opacity:${koyu ? f(0.6 + 0.35 * sis) : '.92'}"/>`;
        m += P(S, `M${f(x - cw / 2 + 4)} ${f(yc - rr + 7)}V${f(yc + rr - 7)}M${f(x + cw / 2 - 4)} ${f(yc - rr + 7)}V${f(yc + rr - 7)}`, 'none', 'paper', 1, ';stroke-dasharray:3 3;opacity:.7');
        m += P(S, `M${f(x)} ${f(yc - rr)}C${f(x)} ${f(yc - rr - 22)} ${f(x)} ${f(gy + 34)} ${f(x)} ${f(gy + 13)}`, 'none', 'basic', 2.4);
        const a = -2.5 + 2.3 * sis;
        m += E(S, x, gy, 13, 13, 'paper', 'ink', 1.4);
        for (let k = 0; k < 5; k++) { const b = -2.7 + k * 0.78; m += P(S, `M${f(x + 9.5 * Math.cos(b))} ${f(gy + 9.5 * Math.sin(b))}L${f(x + 12 * Math.cos(b))} ${f(gy + 12 * Math.sin(b))}`, 'none', 'muted', 1); }
        m += P(S, `M${f(x)} ${f(gy)}L${f(x + 9 * Math.cos(a))} ${f(gy + 9 * Math.sin(a))}`, 'none', sis > 0.5 ? 'crit' : 'ink', 1.8) + E(S, x, gy, 2, 2, 'ink', 'none', 0);
        return m + S.t(x, yc + rr + 17, ad, { a: 'middle', c: 'k b', renk: 'basic' });
      };
      s += manset(c1, pm, true, dar ? 'Prox.' : pm > 0.5 ? 'Proximal · inflado' : 'Proximal') + manset(c2, 0, false, 'Distal');
      // Esmarch bandajı: distalden proksimale üst üste binen sargılar
      if (band > 0) {
        const x1 = i === 1 ? bandUc : lerp(c2 + cw / 2 + 6, xD + 14, 1 - band), x2 = xD + 14;
        const ust = (x) => yc - R(Math.min(x, xD)) - 5, alt = (x) => yc + R(Math.min(x, xD)) + 5;
        let sar = P(S, `M${f(x1)} ${f(ust(x1))}L${f(x2)} ${f(ust(x2))}L${f(x2)} ${f(alt(x2))}L${f(x1)} ${f(alt(x1))}Z`, 'warn-soft', 'warn', 1.4, ';opacity:.92');
        for (let x = x2 - 4; x > x1 + 12; x -= 15) sar += P(S, `M${f(x)} ${f(ust(x))}Q${f(x - 4)} ${f(yc)} ${f(x - 12)} ${f(alt(x - 12))}`, 'none', 'warn', 1.8, ';opacity:.75');
        if (i === 1 && band < 1) sar += E(S, x1, yc, 7, R(x1) + 9, 'warn', 'warn', 1, ';opacity:.85') + E(S, x1 + 2, yc, 3, R(x1) * 0.5, 'warn-soft', 'none', 0);
        s += sar + S.t((x1 + x2) / 2, ust((x1 + x2) / 2) - 10, 'Venda de Esmarch', { a: 'middle', c: 'k b', renk: 'warn' });
        if (i === 1) s += S.ok([[x2 - 4, yc + r1 + 30], [Math.max(x1 + 4, x2 - 90), yc + r1 + 30]], { renk: 'warn', w: 2 });
      }
      // el sırtındaki kanül ve enjektör
      const hb = xD + 22;
      s += `<g style="opacity:${f(kat)}">` + P(S, `M${f(xD - 14)} ${f(yc + 2)}L${f(hb)} ${f(yc + 2)}`, 'none', 'clin', 2.4)
        + P(S, `M${f(hb)} ${f(yc - 8)}L${f(hb + 6)} ${f(yc + 2)}L${f(hb)} ${f(yc + 12)}Z`, 'clin-soft', 'clin', 1.2)
        + `<rect x="${f(hb + 4)}" y="${f(yc - 3)}" width="14" height="10" rx="2" style="fill:${col(S, 'clin')}"/>`;
      if (i === 3) {
        const bx = hb + 18, bw = dar ? 30 : 36, sv = bw * (1 - lid);
        s += `<rect x="${f(bx)}" y="${f(yc - 6)}" width="${bw}" height="16" rx="2" style="fill:${col(S, 'paper')};stroke:${col(S, 'muted')};stroke-width:1.2"/>`
          + (sv > 0.5 ? `<rect x="${f(bx + 1)}" y="${f(yc - 5)}" width="${f(sv)}" height="14" style="fill:${col(S, 'accent')};opacity:.7"/>` : '')
          + P(S, `M${f(bx + 1 + sv)} ${f(yc - 5)}V${f(yc + 9)}M${f(bx + 1 + sv)} ${f(yc + 2)}H${f(bx + sv + 13)}M${f(bx + sv + 13)} ${f(yc - 6)}V${f(yc + 10)}`, 'none', 'ink', 2);
      }
      s += '</g></g>';
      s += S.ok([[xP + 10, yc + (dar ? 92 : 100)], [xP - 6, yc + (dar ? 92 : 100)]], { renk: 'muted', w: 2 }) + S.t(xP + 14, yc + (dar ? 97 : 105), 'Al corazón', { c: 'k m' });
      s += S.t(S.w - 6, yc - r1 - (dar ? 34 : 30), dar ? ['Cánula IV', '(dorso de la mano)'] : 'Cánula IV · dorso de la mano', { a: 'end', c: 'k b', renk: 'clin' });
      if (i === 3) s += S.rozet(L(0.62), yc + (dar ? 90 : 96), lid < 1 ? 'Lidocaína al 0,5% · 2–3 min' : 'Se retira la cánula', { dolgu: 'accent-soft', renk: 'accent' });
      if (i === 0) s += S.t(L(0.62), yc + (dar ? 96 : 100), 'Elevar: vaciado pasivo', { a: 'middle', c: 'k b', renk: 'crit' });
      if (i === 2 && band < 0.2) s += S.t(L(0.62), yc + (dar ? 96 : 100), 'Lecho venoso vacío', { a: 'middle', c: 'k b', renk: 'basic' });
      return s;
    }
  });

  /* ---------- 6) Turnike zaman çizelgesi (K7 s. 1907 sayılarıyla) ---------- */
  VIZ.kl23c_zaman = (el) => SEKIL.sahne(el, {
    baslik: 'Cronología de los dos manguitos, de la inyección al desinflado', vb: [640, 300], vbDar: [360, 330],
    param: [{ id: 'ag', ad: 'Inicio del dolor por el torniquete', min: 20, max: 30, adim: 1, deger: 25, birim: 'min' },
      { id: 'bt', ad: 'Fin de la cirugía', min: 5, max: 60, adim: 1, deger: 40, birim: 'min' }],
    ciz(S, t, p) {
      const x0 = S.dar ? 70 : 110, x1 = S.w - 16, X = (m) => x0 + (m / 60) * (x1 - x0);
      const yA = 58, yP = S.dar ? 140 : 130, yD = S.dar ? 210 : 190, bh = 30, yE = S.dar ? 262 : 236;
      const R = Math.max(p.bt, 20), deg = R > p.ag, bitP = deg ? p.ag + 1 : R;
      let s = '';
      const bant = (a, b, renk, ad, sat) => `<rect x="${f(X(a))}" y="${yA}" width="${f(X(b) - X(a))}" height="${f(yE - yA)}" style="fill:${col(S, renk)};opacity:.75"/>` + S.t((X(a) + X(b)) / 2, yA - 8 - (sat || 0) * 18, ad, { a: 'middle', c: 'k b' });
      s += bant(5, 10, 'ok-soft', S.dar ? 'Anestesia' : 'Anestesia 5–10', 1) + bant(20, 30, 'warn-soft', S.dar ? 'Dolor' : 'Dolor 20–30', 0);
      [15, 20].forEach((m) => { s += S.cizgi([[X(m), yA], [X(m), yE]], { renk: 'crit', w: 1.4, kesik: true }); });
      s += S.t(X(17.5), yE + 40, S.dar ? 'mín. 15–20' : 'Mín. 15–20 min inflado', { a: 'middle', c: 'k b', renk: 'crit' });
      for (let m = 0; m <= 60; m += 10) s += `<line x1="${f(X(m))}" x2="${f(X(m))}" y1="${yE}" y2="${yE + 5}" class="sk-eksen"/>` + S.t(X(m), yE + 20, String(m), { a: 'middle', c: 'k m' });
      s += `<path d="M${x0} ${yE}H${x1}" class="sk-eksen"/>` + S.t(x0 - 8, yE + 20, 'min', { a: 'end', c: 'k m' });
      const serit = (y, a, b, inis) => {
        if (b <= a) return '';
        let d = `M${f(X(a))} ${y}H${f(X(b))}`;
        d += inis ? `L${f(X(Math.min(60, b + 3)))} ${y + bh}` : `V${y + bh}`;
        d += `H${f(X(a))}Z`;
        return P(S, d, 'clin-soft', 'clin', 1.6);
      };
      s += S.t(x0 - 10, yP + 20, S.dar ? 'Prox.' : 'Proximal', { a: 'end', c: 'b k' }) + S.t(x0 - 10, yD + 20, 'Distal', { a: 'end', c: 'b k' });
      s += `<rect x="${x0}" y="${yP}" width="${f(x1 - x0)}" height="${bh}" rx="4" style="fill:none;stroke:${col(S, 'line')};stroke-dasharray:4 4"/>` + `<rect x="${x0}" y="${yD}" width="${f(x1 - x0)}" height="${bh}" rx="4" style="fill:none;stroke:${col(S, 'line')};stroke-dasharray:4 4"/>`;
      s += serit(yP, 0, bitP, !deg);
      if (deg) {
        s += serit(yD, p.ag, Math.min(R, 60), true);
        s += `<rect x="${f(X(p.ag + 15))}" y="${yD - 6}" width="${f(X(p.ag + 20) - X(p.ag + 15))}" height="${bh + 12}" style="fill:${col(S, 'warn')};opacity:.28"/>`;
        s += S.t(Math.min(X(Math.max(p.ag + 15, R)) + 5, x1 - (S.dar ? 44 : 100)), yD - 8, S.dar ? '+15–20' : 'Tolerancia extra 15–20', { a: 'start', c: 'k b', renk: 'warn' });
        s += S.ok([[X(p.ag), yP + bh + 2], [X(p.ag), yD - 2]], { renk: 'clin', w: 2 });
      }
      s += S.cizgi([[X(R), yA + 6], [X(R), yE]], { renk: 'ink', w: 2 }) + S.rozet(Math.min(X(R), x1 - 40), yA + 18, R > p.bt ? 'Esperar → desinflar' : 'Desinflar despacio', { dolgu: 'paper', renk: 'ink' });
      if (p.bt < R) s += S.cizgi([[X(p.bt), yA + 30], [X(p.bt), yE]], { renk: 'muted', w: 1.4, kesik: true }) + S.t(X(p.bt) + 4, yE - 6, 'Cirugía terminada', { c: 'k m' });
      return s;
    },
    metin(p) {
      const Z = KL23C_YOLLAR.zaman, R = Math.max(p.bt, 20);
      if (p.bt < 20) return Z[3].metin;
      if (R <= p.ag) return Z[0].metin + ' La cirugía terminó antes del inicio habitual del dolor por el torniquete; el manguito se desinfla despacio. [[K7 s. 1907]]';
      let m = Z[1].metin + ' ' + Z[2].metin;
      if (R > p.ag + 20) m += ' La cirugía termina después del periodo adicional de tolerancia que suele permitir el manguito distal; la ARIV está indicada en procedimientos relativamente cortos (45–60 min). [[K7 s. 1906]] [[K7 s. 1907]]';
      return m;
    }
  });

  /* ---------- 7–9) GPT Image resimleri + numaralı noktalar ---------- */
  VIZ.kl23c_parmak = (el) => SEKIL.cizim(el, { baslik: KL23C_RESIM.parmak.baslik, giris: KL23C_RESIM.parmak.giris,
    gorunumler: [{ ad: KL23C_RESIM.parmak.baslik, resim: '../img/klinik/23c-parmak.webp', en: 1024, boy: 820, noktalar: KL23C_RESIM.parmak.noktalar }] });
  VIZ.kl23c_pozisyon = (el) => SEKIL.cizim(el, { baslik: KL23C_RESIM.pozisyon.baslik, giris: KL23C_RESIM.pozisyon.giris,
    gorunumler: [{ ad: KL23C_RESIM.pozisyon.baslik, resim: '../img/klinik/23c-pozisyon.webp', en: 1024, boy: 512, kirp: [66, 0, 892, 512], noktalar: KL23C_RESIM.pozisyon.noktalar }] });
  VIZ.kl23c_bier = (el) => SEKIL.cizim(el, { baslik: KL23C_RESIM.bier.baslik, giris: KL23C_RESIM.bier.giris,
    gorunumler: [{ ad: KL23C_RESIM.bier.baslik, resim: '../img/klinik/23c-bier.webp', en: 1024, boy: 410, noktalar: KL23C_RESIM.bier.noktalar }] });

  VIZ.kl23c_duyu = (el) => SEKIL.cizim(el, {
    baslik: 'Territorios sensitivos de los nervios terminales de la mano (palma y dorso)',
    giris: 'Compare en las dos caras de la mano derecha la distribución sensitiva del mediano (amarillo), el cubital (azul) y el radial superficial (verde). [[K7 s. 1895]] [[K7 s. 1899–1903]]',
    gorunumler: [{
      ad: 'Palma y dorso', resim: '../img/klinik/23c-el-duyu.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 195, y: 340, ad: 'Mediano · palma', metin: 'Abarca la parte lateral de la palma, los tres primeros dedos y la cara palmar de la mitad radial del cuarto dedo. [[K7 s. 1895]]' },
        { x: 750, y: 610, ad: 'Mediano · dorso de las puntas de los dedos', metin: 'Se extiende a los extremos distales dorsales de los dedos segundo y tercero y de la mitad radial del cuarto. [[K7 s. 1895]]' },
        { x: 345, y: 360, ad: 'Cubital · palma', metin: 'Abarca la parte medial de la palma, el quinto dedo y la mitad cubital del cuarto dedo. [[K7 s. 1899]]' },
        { x: 648, y: 340, ad: 'Cubital · dorso de la mano', metin: 'Inerva el lado cubital del dorso de la mano y la cara dorsal del quinto dedo y de la mitad cubital del cuarto. [[K7 s. 1899]]' },
        { x: 790, y: 320, ad: 'Rama radial superficial · dorso de la mano', metin: 'Abarca el lado radial del dorso de la mano y la porción proximal de la cara dorsal de 3,5 dedos. [[K7 s. 1900]]' },
        { x: 800, y: 395, ad: 'Zona del bloqueo de campo subcutáneo', metin: 'Alternativa al bloqueo del nervio radial: puede hacerse un bloqueo de campo subcutáneo en el dorso de la mano, proximal a la base del pulgar y del índice. [[K7 s. 1902–1903]]' }
      ]
    }]
  });
})();
