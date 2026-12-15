(function () {
  'use strict';
  const VIZ = window.VIZ;
  /* ---------- ortak çizim yardımcıları ---------- */
  const f = (v) => (Math.round(+v * 10) / 10).toString();
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w || 1.5};opacity:${o.o ?? 1}${o.k ? ';stroke-dasharray:' + o.k : ''};stroke-linejoin:round;stroke-linecap:round"/>`;
  const elips = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w || 1.5};opacity:${o.o ?? 1}${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  /* Catmull-Rom → kübik Bezier: noktalardan yumuşak kontur */
  function egri(p, kapali) {
    const n = p.length, g = (i) => kapali ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
    let d = `M${f(p[0][0])} ${f(p[0][1])}`;
    for (let i = 0; i < (kapali ? n : n - 1); i++) {
      const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
      d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
    }
    return d + (kapali ? 'Z' : '');
  }
  /* kübik Bezier örnekleme (akış noktaları için) */
  function bez(a, b, c, d, n = 20) {
    const o = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, v = 1 - u;
      o.push([v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1]]);
    }
    return o;
  }
  const dYol = (pts) => 'M' + pts.map((q) => f(q[0]) + ' ' + f(q[1])).join('L');
  /* deterministik rastgele (ultrason beneği) */
  function rast(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  let kimlik = 0;
  /* ultrason ekranı yardımcıları: renkler kl23d.css içindeki --kl23d-us* değişkenlerinden (iki temada da koyu ekran) */
  const US = (n) => `var(--kl23d-us${n})`;
  const usYol = (d, o = {}) => `<path d="${d}" style="fill:${o.f ? US(o.f) : 'none'};stroke:${o.s ? US(o.s) : 'none'};stroke-width:${o.w || 1.5};opacity:${o.o ?? 1};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const usT = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" class="sk-t sk-k${o.b ? ' sk-b' : ''}"${o.a ? ` text-anchor="${o.a}"` : ''} style="fill:${o.renk ? `var(--${o.renk})` : US(3)};paint-order:stroke;stroke:${US(0)};stroke-width:4px">${s}</text>`;
  function benek(seed, n, w, y0, y1) {
    const r = rast(seed); let s = '';
    for (let i = 0; i < n; i++) s += `<circle cx="${f(r() * w)}" cy="${f(y0 + r() * (y1 - y0))}" r="${f(0.6 + r() * 1.3)}" style="fill:${US(2)};opacity:${f(0.08 + r() * 0.3)}"/>`;
    return s;
  }
  function cizgiler(seed, n, x0, x1, y0, y1, egim) {
    const r = rast(seed); let s = '';
    for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), L = 18 + r() * 40; s += usYol(`M${f(x)} ${f(y)}L${f(x + L)} ${f(y + L * egim)}`, { s: 2, w: 1.2, o: 0.35 }); }
    return s;
  }
  /* kırpılmış ultrason sahnesi: sahne koordinatları 640 geniş; dar ekranda ox kadar sola kaydırılır */
  function ekran(S, ox, ic, id) {
    return `<defs><clipPath id="${id}"><rect x="0" y="0" width="${S.w}" height="${S.h}" rx="10"/></clipPath></defs><g clip-path="url(#${id})"><rect x="0" y="0" width="${S.w}" height="${S.h}" style="fill:${US(0)}"/><g transform="translate(${ox} 0)">${ic}</g></g>`;
  }
  function ikili(el, a, b) {
    el.innerHTML = '<div class="kl23d-ic"></div><div class="kl23d-ic"></div>';
    const s1 = a(el.children[0]), s2 = b(el.children[1]);
    return () => { if (s1) s1(); if (s2) s2(); };
  }

  /* ---------- 1) Lumbosakral pleksus: kökten hedefe (sahne, akış) ---------- */
  VIZ.kl23d_kok = (el) => {
    const D = KL23D_DALLAR.kok;
    const SINIR = [
      { ad: ['Cutáneo lateral', 'del muslo'], kok: ['L2', 'L3'], alt: 'L2–L3', y: 92, m: false, s: 1 },
      { ad: ['Femoral'], kok: ['L2', 'L3', 'L4'], alt: 'L2–L4', y: 152, m: true, s: 0 },
      { ad: ['Obturador'], kok: ['L2', 'L3', 'L4'], alt: 'L2–L4', y: 212, m: true, s: 2 },
      { ad: ['Ciático'], kok: ['L4', 'L5', 'S1', 'S2', 'S3'], alt: 'tibial + peroneal', y: 272, m: true, s: 3 },
      { ad: ['Cutáneo posterior', 'del muslo'], kok: ['S1', 'S2', 'S3'], alt: 'S1–S3', y: 332, m: false, s: 3 }
    ];
    const LOM = ['T12', 'L1', 'L2', 'L3', 'L4', 'L5'], SAK = ['S1', 'S2', 'S3', 'S4'];
    return SEKIL.sahne(el, {
      baslik: 'Plexo lumbosacro', vb: [640, 372], vbDar: [380, 372], hareket: true, sure: 10,
      secenek: { id: 'dal', ad: 'Nervio o plexo', liste: D.map((d, i) => ({ d: String(i), ad: d[0] })) },
      ciz(S, t, p) {
        const sec = +p.dal, X0 = S.dar ? 62 : 112, xm = S.dar ? X0 + 100 : X0 + 168, xe = S.dar ? 220 : 420;
        const kokYer = {}, secKok = new Set();
        SINIR.filter((n) => n.s === sec).forEach((n) => n.kok.forEach((k) => secKok.add(k)));
        if (sec === 3) secKok.add('S4');
        let s = '';
        // psoas (lomber pleksus bunun içinde)
        s += yol(S, `M${X0 + 22} 40C${X0 + 62} 72 ${X0 + 84} 150 ${X0 + 76} 232C${X0 + 72} 282 ${X0 + 58} 318 ${X0 + 46} 342C${X0 + 40} 262 ${X0 + 32} 120 ${X0 + 22} 40Z`, { f: 'crit-soft', s: 'crit', w: 1, o: 0.55 });
        s += S.t(X0 + 34, 24, 'Psoas', { c: 'k m' });
        // omurga: lomber cisimler
        LOM.forEach((ad, i) => {
          const y = 34 + 32 * i, h = 24, on = secKok.has(ad);
          s += yol(S, `M${X0 - 20} ${y + 2}Q${X0} ${y - 2} ${X0 + 20} ${y + 2}L${X0 + 19} ${y + h - 2}Q${X0} ${y + h + 2} ${X0 - 19} ${y + h - 2}Z`, { f: on ? 'accent-soft' : 'paper', s: on ? 'accent' : 'muted', w: on ? 2 : 1.3, k: ad === 'T12' ? '4 3' : '' });
          s += yol(S, `M${X0 + 20} ${y + h / 2}L${X0 + 30} ${y + h / 2 + 3}`, { s: 'muted', w: 3 });
          s += S.t(X0, y + 17, ad, { a: 'middle', c: 'k b', renk: on ? 'accent' : 'ink' });
          kokYer[ad] = [X0 + 24, y + h + 4];
        });
        // sakrum ve ön foramenler
        s += yol(S, `M${X0 - 26} 226L${X0 + 26} 226Q${X0 + 22} 292 ${X0 + 6} 344L${X0 - 6} 344Q${X0 - 22} 292 ${X0 - 26} 226Z`, { f: 'paper', s: 'muted', w: 1.3 });
        SAK.forEach((ad, j) => {
          const y = 244 + 24 * j, on = secKok.has(ad), x = X0 + 12 - 2 * j;
          s += elips(S, x, y, 4, 3, { f: on ? 'accent' : 'muted', o: on ? 1 : 0.6 });
          s += S.t(X0 - 6, y + 5, ad, { a: 'middle', c: 'k b', renk: on ? 'accent' : 'ink' });
          kokYer[ad] = [x + 4, y];
        });
        // pleksus parantezleri
        const par = (y1, y2, x, ad, r) => S.cizgi([ [x + 6, y1], [x, y1], [x, y2], [x + 6, y2] ], { renk: r, w: 2 }) + S.t(x - 6, (y1 + y2) / 2, ad, { a: 'middle', c: 'k b', renk: r, r: -90 });
        s += par(66, 186, X0 - 30, 'Lumbar', 'basic') + par(194, 344, X0 - 30, 'Sacro', 'clin');
        // sinirler: kökler → birleşme → uç
        let akis = '';
        SINIR.forEach((n) => {
          const on = n.s === sec, r = on ? 'accent' : 'muted', w = on ? 3.4 : 1.8, o = on ? 1 : 0.5;
          const dugum = [xm, n.y];
          n.kok.forEach((k) => {
            const a = kokYer[k], pts = bez(a, [a[0] + 46, a[1] + 8], [xm - 54, n.y], dugum, 18);
            s += yol(S, dYol(pts), { s: r, w, o });
            if (on) akis += S.akis(pts.concat([ [xe, n.y] ]), t, { renk: 'accent', n: 2, hiz: 0.22, r: 3.6 });
          });
          s += yol(S, `M${xm} ${n.y}C${xm + 30} ${n.y} ${xe - 30} ${n.y} ${xe} ${n.y}`, { s: r, w: w + 0.8, o });
          // uç organ: kas iği ve/veya deri dalgası
          const gx = xe + 4;
          if (n.m) {
            s += yol(S, `M${xe} ${n.y}L${gx + 4} ${n.y - 8}`, { s: r, w: 1.6, o });
            s += yol(S, `M${gx + 2} ${n.y - 8}C${gx + 8} ${n.y - 16} ${gx + 20} ${n.y - 16} ${gx + 26} ${n.y - 8}C${gx + 20} ${n.y} ${gx + 8} ${n.y} ${gx + 2} ${n.y - 8}Z`, { f: on ? 'crit-soft' : 'paper', s: on ? 'crit' : 'muted', w: 1.4, o });
          }
          const dy = n.m ? 9 : 0;
          s += yol(S, `M${xe} ${n.y}L${gx + 2} ${n.y + dy}`, { s: r, w: 1.6, o });
          s += yol(S, `M${gx + 2} ${n.y + dy}q4 -5 8 0t8 0t8 0`, { s: on ? 'warn' : 'muted', w: 2.4, o });
          const lx = xe + 36;
          s += S.t(lx, n.y - (n.ad.length > 1 ? 8 : 0), n.ad, { c: 'k b', renk: on ? 'accent' : 'ink', lh: 16 });
          s += S.t(lx, n.y + (n.ad.length > 1 ? 24 : 16), n.alt, { c: 'k m' });
        });
        // lejant
        const lx = S.dar ? 196 : 470;
        s += yol(S, `M${lx} 22C${lx + 6} 14 ${lx + 18} 14 ${lx + 24} 22C${lx + 18} 30 ${lx + 6} 30 ${lx} 22Z`, { f: 'crit-soft', s: 'crit', w: 1.4 }) + S.t(lx + 30, 27, 'músculo', { c: 'k m' });
        s += yol(S, `M${lx + 72} 22q4 -5 8 0t8 0t8 0`, { s: 'warn', w: 2.4 }) + S.t(lx + 102, 27, 'piel', { c: 'k m' });
        return s + akis;
      },
      metin: (p) => { const d = D[+p.dal]; return '<b>' + d.slice(1, 4).join(' → ') + '.</b> ' + d[4] + (+p.dal === 0 ? ' El plexo lumbar se forma dentro del psoas a partir de las ramas anteriores de L1–L4; a veces también participa T12. [[K7 s. 1907]]' : ''); }
    });
  };

  /* ---------- 2) Uyluk kesitinde duyu alanları ve motor blok (sahne) ---------- */
  VIZ.kl23d_greft = (el) => {
    const D = KL23D_DALLAR.greft;
    const BOLGE = [
      { ad: 'Femoral', a1: 215, a2: 322, r: 'basic' },
      { ad: 'Cutáneo fem. lat.', a1: 152, a2: 215, r: 'accent' },
      { ad: 'Obturador (variable)', a1: 322, a2: 380, r: 'ok' },
      { ad: 'Cutáneo fem. post.', a1: 20, a2: 152, r: 'muted' }
    ];
    return SEKIL.sahne(el, {
      baslik: 'Áreas sensitivas en un corte transversal del muslo', vb: [640, 330], vbDar: [380, 520],
      secenek: { id: 'dal', ad: 'Zona donante', liste: D.map((d, i) => ({ d: String(i), ad: d[0] })) },
      ciz(S, t, p) {
        const sec = +p.dal, cx = S.dar ? 190 : 210, cy = S.dar ? 168 : 168, rx = S.dar ? 136 : 150, ry = S.dar ? 122 : 128;
        const RX = rx - 30, RY = ry - 30, N = (u, v) => [cx + u * RX, cy + v * RY];
        const halka = (a1, a2, r1x, r1y, r2x, r2y) => {
          const dis = [], ic = [];
          for (let a = a1; a <= a2 + 0.01; a += (a2 - a1) / 24) { const q = a * Math.PI / 180; dis.push([cx + r1x * Math.cos(q), cy + r1y * Math.sin(q)]); ic.unshift([cx + r2x * Math.cos(q), cy + r2y * Math.sin(q)]); }
          return dYol(dis.concat(ic)) + 'Z';
        };
        const yay = (a1, a2, r0x, r0y) => { const o = []; for (let a = a1; a <= a2 + 0.01; a += (a2 - a1) / 20) { const q = a * Math.PI / 180; o.push([cx + r0x * Math.cos(q), cy + r0y * Math.sin(q)]); } return dYol(o); };
        const secAd = sec === 0 ? 'Femoral' : 'Cutáneo fem. lat.';
        let s = '';
        // deri ve deri altı yağ, fasya lata
        s += elips(S, cx, cy, rx - 6, ry - 6, { f: 'warn-soft', s: 'none', o: 0.7 });
        s += elips(S, cx, cy, rx - 20, ry - 20, { f: 'paper', s: 'muted', w: 1.2, o: 0.9 });
        // dermatom halkası
        BOLGE.forEach((b) => { const on = b.ad === secAd; s += yol(S, halka(b.a1, b.a2, rx, ry, rx - 12, ry - 12), { f: b.r, s: 'paper', w: 1.2, o: on ? 1 : 0.3 }); });
        // kaslar
        const kas = (pts, on) => yol(S, egri(pts.map(([u, v]) => N(u, v)), true), { f: on ? 'basic-soft' : 'crit-soft', s: on ? 'basic' : 'crit', w: on ? 2.6 : 1.2 });
        const blok = sec === 0;
        s += kas([ [-0.95, 0.12], [-0.92, -0.38], [-0.62, -0.84], [0, -0.99], [0.4, -0.86], [0.42, -0.5], [0.22, -0.2], [0.1, -0.02], [-0.1, 0.24], [-0.45, 0.34], [-0.85, 0.36] ], blok);
        s += elips(S, ...N(-0.05, -0.68), RX * 0.22, RY * 0.2, { f: blok ? 'basic-soft' : 'crit-soft', s: blok ? 'basic' : 'crit', w: 1.2 });
        s += kas([ [0.42, -0.72], [0.62, -0.74], [0.72, -0.56], [0.6, -0.42], [0.44, -0.5] ], false);
        s += kas([ [0.24, -0.12], [0.66, -0.3], [0.9, -0.12], [0.96, 0.24], [0.74, 0.6], [0.36, 0.5], [0.18, 0.2] ], false);
        s += kas([ [-0.55, 0.48], [-0.2, 0.38], [0.28, 0.58], [0.44, 0.82], [0, 0.99], [-0.5, 0.86] ], false);
        // femur (korteks + ilik)
        s += S.daire(...N(-0.08, 0.08), 22, { dolgu: 'paper', renk: 'ink', w: 4 }) + elips(S, ...N(-0.08, 0.08), 11, 11, { f: 'warn-soft', s: 'none' });
        // damar ve sinirler
        s += elips(S, ...N(0.5, -0.3), 7, 7, { f: 'crit', s: 'paper', w: 1 }) + elips(S, ...N(0.6, -0.22), 8, 6, { f: 'basic', s: 'paper', w: 1 });
        s += elips(S, ...N(0.4, -0.36), 5, 5, { f: 'warn', s: blok ? 'accent' : 'ink', w: blok ? 3 : 1 });
        s += elips(S, ...N(-0.05, 0.66), 7, 6, { f: 'warn', s: 'ink', w: 1 });
        const lf = N(-1.1, -0.3);
        s += elips(S, lf[0], lf[1], 4, 4, { f: 'warn', s: !blok ? 'accent' : 'ink', w: !blok ? 3 : 1 });
        // etiketler
        s += S.t(...N(-0.45, -0.38), 'Cuádriceps', { a: 'middle', c: 'k b', renk: blok ? 'basic' : 'ink' });
        s += S.t(...N(-0.08, 0.52), 'Fémur', { a: 'middle', c: 'k' });
        s += S.t(...N(0.62, 0.22), 'Aductores', { a: 'middle', c: 'k' });
        s += S.t(...N(-0.3, 0.68), 'Isquiotibiales', { a: 'end', c: 'k' });
        s += S.t(cx, cy - ry - 8, 'Ant.', { a: 'middle', c: 'k m' }) + S.t(cx, cy + ry + 18, 'Post.', { a: 'middle', c: 'k m' });
        s += S.t(cx - rx - 6, cy + 5, S.dar ? 'Lat' : 'Lateral', { a: 'end', c: 'k m' }) + S.t(cx + rx + 6, cy + 5, S.dar ? 'Med.' : 'Medial', { c: 'k m' });
        // donör alanı
        const [g1, g2] = sec === 0 ? [242, 298] : [168, 204];
        s += yol(S, yay(g1, g2, rx + 7, ry + 7), { s: 'ink', w: 5, k: '7 5' });
        // lejant
        const lx = S.dar ? 24 : 412, ly = S.dar ? 340 : 54;
        BOLGE.forEach((b, i) => {
          const y = ly + 28 * i, on = b.ad === secAd;
          s += yol(S, `M${lx} ${y}L${lx + 26} ${y}`, { s: b.r, w: 9, o: on ? 1 : 0.35 }) + S.t(lx + 36, y + 5, b.ad, { c: on ? 'k b' : 'k', renk: on ? 'accent' : 'ink' });
        });
        const gy = ly + 28 * 4;
        s += yol(S, `M${lx} ${gy}L${lx + 26} ${gy}`, { s: 'ink', w: 5, k: '7 5' }) + S.t(lx + 36, gy + 5, 'Zona donante', { c: 'k' });
        s += S.rozet(lx + (S.dar ? 166 : 110), gy + 38, blok ? 'Bloqueo del cuádriceps: sin carga' : 'Sin fibras motoras: fuerza muscular conservada', { dolgu: blok ? 'crit-soft' : 'ok-soft', renk: blok ? 'crit' : 'ok' });
        return s;
      },
      metin: (p) => { const d = D[+p.dal]; return '<b>' + d.slice(1, 4).join(' → ') + '.</b> ' + d[4] + (+p.dal === 0 ? ' El nervio femoral es el único nervio motor del cuádriceps. [[K7 s. 1909]]' : ' El nervio no transporta fibras motoras. [[K7 s. 1916]]'); }
    });
  };

  /* ---------- 3) Femoral blok kesiti (GPT Image + noktalar) ---------- */
  VIZ.kl23d_kesit = (el) => SEKIL.cizim(el, {
    baslik: 'Corte del bloqueo femoral', giris: KL23D_GIRIS.kesit,
    gorunumler: [{ ad: 'Corte transversal en el pliegue inguinal', resim: '../img/klinik/23d-kesit.webp', en: 1024, boy: 342,
      noktalar: KL23D_NOKTA.kesit.map(([x, y, ad, metin]) => ({ x, y, ad, metin })).concat([
        { x: 640, y: 80, ad: 'Grasa subcutánea', metin: 'La sonda lineal se coloca sobre el pliegue inguinal; los vasos y la fascia ilíaca se ven en el corte transversal, profundos a los tejidos superficiales. [[K7 s. 1911]]' },
        { x: 420, y: 262, ad: 'Iliopsoas', metin: 'La fascia ilíaca se ve como una línea brillante en el límite superficial del músculo profundo. [[K7 s. 1916]] El nervio femoral está lateral a la arteria, profundo a esta fascia. [[K7 s. 1911]]' }
      ]) }]
  });

  /* ---------- 4) Femoral ultrason görüntüsü: sinir, artefakt, yayılım (sahne) ---------- */
  VIZ.kl23d_tani = (el) => {
    const D = KL23D_DALLAR.tani, id = 'kl23d-us' + (++kimlik), ZEMIN = benek(23, 620, 640, 14, 330);
    const LIF = cizgiler(5, 34, 0, 230, 66, 100, -0.12) + cizgiler(9, 60, 0, 600, 150, 245, 0.25);
    return SEKIL.sahne(el, {
      baslik: 'Imagen ecográfica en un bloqueo femoral', vb: [640, 330], vbDar: [400, 330], hareket: true, sure: 7,
      secenek: { id: 'dal', ad: 'Región a explorar', liste: D.map((d, i) => ({ d: String(i), ad: d[0] })) },
      param: [{ id: 'ig', ad: 'Avance de la aguja', min: 0, max: 100, adim: 5, deger: 100, birim: '%' }],
      ciz(S, t, p) {
        const sec = +p.dal, ox = S.dar ? -140 : 0, u = p.ig / 100;
        const enj = sec === 2 && u > 0.95 ? Math.min(1, t / 4) : 0;
        const kalk = (x) => 10 * enj * Math.exp(-(((x - 300) / 90) ** 2));
        const nab = 1 + 0.06 * Math.sin(t * 2 * Math.PI * 1.2);
        let s = ZEMIN;
        // deri, yağ, fasya lata
        s += usYol('M0 13C160 10 400 16 640 12', { s: 3, w: 3, o: 0.85 });
        s += usYol('M0 34C120 30 260 38 400 32S560 36 640 30', { s: 2, w: 1.2, o: 0.5 });
        s += usYol('M0 60C140 56 320 62 460 56S600 60 640 58', { s: 3, w: 2.6, o: 0.9 });
        // sartorius (lateral kama) ve iliopsoas
        s += usYol('M0 62C90 60 190 60 252 62C200 82 120 100 0 108Z', { f: 2, o: 0.28 });
        s += usYol(egri([ [0, 116], [160, 114], [262, 126], [350, 150], [430, 182], [560, 196], [640, 200], [640, 262], [0, 262] ], false), { f: 1, o: 0.7 });
        s += LIF;
        // kemik (femur başı) ve akustik gölge
        s += usYol('M200 262C300 244 420 240 560 252L560 330L200 330Z', { f: 0, o: 0.85 });
        s += usYol('M200 262C300 244 420 240 560 252', { s: 3, w: 4, o: 0.9 });
        // posterior akustik güçlenme (artefakt)
        s += `<defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${US(3)}" stop-opacity=".75"/><stop offset="1" stop-color="${US(3)}" stop-opacity="0"/></linearGradient></defs>`;
        s += `<rect x="398" y="150" width="44" height="96" rx="8" style="fill:url(#${id}g)"/>`;
        // yayılan lokal anestezik (anekoik), fasya iliaka (kalkar)
        if (enj > 0) s += elips(S, 300, 136 - 4 * enj, 22 + 52 * enj, 6 + 14 * enj, { f: US(0), o: 0.95 });
        const fasya = [];
        for (let x = 0; x <= 640; x += 20) { const yb = x < 360 ? 108 + x * 0.02 : 115 + (x - 360) * 0.7; fasya.push([x, Math.min(yb, 176) - kalk(x)]); }
        s += usYol(egri(fasya, false), { s: 3, w: 2.6, o: 0.95 });
        // femoral sinir: iğ biçimi, bal peteği
        s += usYol(egri([ [272, 134], [296, 124], [330, 122], [360, 130], [340, 145], [300, 146] ], true), { f: 2, s: 3, w: 1.6, o: 0.95 });
        const r = rast(77);
        for (let k = 0; k < 11; k++) s += elips(S, 288 + (k % 6) * 12 + r() * 3, 130 + Math.floor(k / 6) * 9 + r() * 2, 3.2, 2.4, { f: US(0), o: 0.7 });
        // arter (atımlı) ve ven
        s += S.daire(420, 128, 23 * nab, { dolgu: US(0), renk: US(3), w: 2.6 });
        s += elips(S, 510, 136, 32, 17, { f: US(0), s: US(2), w: 1.6 });
        // iğne: probun lateral kenarından düzlem içi
        const E = [-6, 34], H = [264, 130], T = [S.lerp(E[0], H[0], u), S.lerp(E[1], H[1], u)];
        if (u > 0.02) {
          s += usYol(`M${f(E[0])} ${f(E[1])}L${f(T[0])} ${f(T[1])}`, { s: 3, w: 2.6 });
          for (let k = 1; k <= 3; k++) s += usYol(`M${f(T[0] - 70)} ${f(T[1] - 24 + 9 * k)}L${f(T[0] - 14)} ${f(T[1] - 5 + 9 * k)}`, { s: 3, w: 1, o: 0.35 / k });
          s += `<circle cx="${f(T[0])}" cy="${f(T[1])}" r="3.4" style="fill:${US(3)}"/>`;
        }
        // etiketler
        s += usT(160, 86, 'Sartorio') + usT(160, 103, 'Fascia ilíaca') + usT(190, 214, 'Iliopsoas');
        s += usT(420, 92, 'Arteria', { a: 'middle' }) + usT(510, 112, 'Vena', { a: 'middle' }) + usT(470, 292, 'Hueso', { a: 'middle' });
        if (sec === 0) s += `<rect x="392" y="148" width="56" height="102" rx="10" style="fill:none;stroke:var(--accent);stroke-width:2.5;stroke-dasharray:6 5"/>` + usT(386, 236, 'Área brillante: artefacto', { a: 'end', b: 1, renk: 'accent' });
        if (sec === 1) s += elips(S, 316, 134, 56, 22, { s: 'accent', w: 2.5, k: '6 5' }) + usT(316, 180, 'Nervio femoral', { a: 'middle', b: 1, renk: 'accent' });
        if (sec === 2) s += usT(300, 186, enj > 0 ? 'Anestésico local' : 'La punta debe quedar lateral al nervio', { a: 'middle', b: 1, renk: 'accent' });
        let dis = usT(10, 318, '← Lateral') + usT(S.w - 10, 318, 'Medial →', { a: 'end' });
        return ekran(S, ox, s, id) + dis;
      },
      metin: (p) => { const d = D[+p.dal]; return '<b>' + d.slice(1, 4).join(' → ') + '.</b> ' + d[4]; }
    });
  };

  /* ---------- 5) Fasya iliaka: iki yaklaşımda prob yeri ve yayılım (sahne, hareket) ---------- */
  VIZ.kl23d_duzlem = (el) => {
    const D = KL23D_DALLAR.duzlem;
    return SEKIL.sahne(el, {
      baslik: 'Bloqueo de la fascia ilíaca: dos abordajes', vb: [640, 360], vbDar: [420, 570], hareket: true, sure: 7,
      secenek: { id: 'dal', ad: 'Abordaje', liste: D.map((d, i) => ({ d: String(i), ad: d[0] })) },
      ciz(S, t, p) {
        const sup = p.dal === '1', u = Math.min(1, t / 4.5), oy = 8;
        let s = `<g transform="translate(0 ${oy})">`;
        // pelvis kemiği (sağ yarı, önden; lateral solda)
        s += yol(S, 'M95 110C66 88 38 60 34 26C80 4 170 0 214 18C226 60 240 108 256 148C292 172 330 186 352 194C372 202 380 222 372 244C366 280 352 300 322 306C292 312 262 302 246 284C226 260 196 236 172 222C150 206 120 176 106 150C100 136 98 122 95 110Z', { f: 'bg', s: 'muted', w: 1.4 });
        s += elips(S, 312, 254, 30, 22, { f: 'paper', s: 'muted', w: 1.2 });
        s += elips(S, 178, 234, 34, 30, { f: 'paper', s: 'muted', w: 1.2, o: 0.9 });
        // iliakus ve psoas
        s += yol(S, 'M100 112C70 82 50 52 48 32C90 16 168 12 206 28C216 64 228 104 238 140L204 160C166 150 128 134 100 112Z', { f: 'crit-soft', s: 'crit', w: 1 });
        s += yol(S, 'M228 0L270 0C268 60 262 110 250 150L240 176L206 168C214 120 222 60 228 0Z', { f: 'crit-soft', s: 'crit', w: 1 });
        // fasya iliaka (kasların ön yüzü)
        s += yol(S, 'M50 30C90 14 168 10 210 24L228 0M270 0C266 70 258 120 246 168', { s: 'clin', w: 1.6, k: '5 4' });
        // yayılım (fasya altında)
        const [ex, ey, rxm, rym] = sup ? [176, 96, 116, 62] : [160, 188, 74, 38];
        if (u > 0) s += elips(S, ex, ey, rxm * (0.25 + 0.75 * u), rym * (0.25 + 0.75 * u), { f: 'accent-soft', s: 'accent', w: 1.6, k: '6 4', o: 0.85 });
        // damarlar ve sinirler
        s += yol(S, 'M262 40C256 90 252 130 238 166C234 220 232 280 232 340', { s: 'crit', w: 5 });
        s += yol(S, 'M276 60C272 110 262 150 256 172C256 230 258 290 258 340', { s: 'basic', w: 6 });
        const kap = u > 0.85;
        const sn = (d, tut, olasi) => yol(S, d, { s: kap && tut ? 'accent' : 'warn', w: kap && tut ? 4.4 : 3, k: olasi && kap ? '7 4' : '' });
        s += sn('M232 30C180 58 122 92 110 122C102 160 96 250 92 340', true);
        s += sn('M240 60C236 100 228 130 210 160C206 220 205 280 205 340', true);
        s += sn('M264 70C278 110 286 160 296 226C304 260 314 300 324 340', sup, true);
        // inguinal ligaman
        s += yol(S, 'M95 110Q220 170 350 196', { s: 'ink', w: 3.2 });
        s += S.daire(95, 110, 5, { dolgu: 'ink' }) + S.daire(350, 196, 4, { dolgu: 'ink' });
        // problar
        const prob = (x, y, a, on) => `<g transform="translate(${x} ${y}) rotate(${a})" style="opacity:${on ? 1 : 0.22}"><rect x="-36" y="-8" width="72" height="16" rx="5" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:2"/><rect x="-30" y="5" width="60" height="4" rx="2" style="fill:${S.renk('accent')}"/></g>`;
        s += prob(180, 182, 20, !sup) + prob(128, 118, -68, sup);
        s += sup ? S.ok([ [150, 178], [134, 140] ], { renk: 'ink', w: 2 }) : S.ok([ [104, 206], [148, 192] ], { renk: 'ink', w: 2 });
        // etiketler
        s += S.t(78, 104, 'EIAS', { a: 'end', c: 'k b' });
        s += S.t(300, 210, 'Lig. inguinal', { c: 'k' });
        s += S.t(130, 56, 'Ilíaco', { a: 'middle', c: 'k' }) + S.t(248, 14, 'Psoas', { c: 'k' });
        s += S.t(86, 332, 'NCFL', { a: 'end', c: 'k b', renk: 'warn' }) + S.t(199, 332, 'NF', { a: 'end', c: 'k b', renk: 'warn' }) + S.t(330, 332, 'NO', { c: 'k b', renk: 'warn' });
        s += S.t(236, 300, 'A', { c: 'k b', renk: 'crit' }) + S.t(262, 300, 'V', { c: 'k b', renk: 'basic' });
        s += '</g>';
        // yan panel / alt panel
        const px = S.dar ? 20 : 440, py = S.dar ? 380 : 40, d = D[+p.dal];
        s += S.rozet(px + 90, py, sup ? '50–60 mL, bajo la fascia' : '30–50 mL, bajo la fascia', { dolgu: 'accent-soft', renk: 'accent', w: 180 });
        const satir = sup
          ? [ ['NF', 'se bloquea', 1], ['NCFL', 'se bloquea', 1], ['NO', 'más fiable', 1], ['Rama art. de la cadera', 'posible', 1]]
          : [ ['NF', 'se bloquea', 1], ['NCFL', 'se bloquea', 1], ['NO', 'muy raramente', 0]];
        satir.forEach(([a, b, ok], i) => {
          const y = py + 36 + 26 * i;
          s += `<circle cx="${px + 6}" cy="${y - 5}" r="6" style="fill:${S.renk(kap ? (ok ? 'accent' : 'paper') : 'paper')};stroke:${S.renk(ok ? 'accent' : 'muted')};stroke-width:1.6"/>`;
          s += S.t(px + 20, y, a, { c: 'k b' }) + S.t(px + 186, y, kap ? b : '…', { a: 'end', c: 'k', renk: ok ? 'accent' : 'muted' });
        });
        const ny = py + 36 + 26 * satir.length + 14;
        s += S.t(px, ny, sup ? ['Sonda: medial a la EIAS,', 'perpendicular al ligamento, parasagital'] : ['Sonda: bajo el ligamento,', 'aguja a la altura del 1/3 lateral'], { c: 'k m', lh: 17 });
        s += S.t(px, ny + 44, ['NF nervio femoral, NCFL nervio cutáneo', 'femoral lateral, NO nervio obturador'], { c: 'k m', lh: 17 });
        return s;
      },
      metin: (p) => { const d = D[+p.dal]; return '<b>' + d.slice(1, 4).join(' → ') + '.</b> ' + d[4]; }
    });
  };

  /* ---------- 6) Suprainguinal: resim + papyon ultrasonu (cizim + sahne) ---------- */
  VIZ.kl23d_papyon = (el) => ikili(el,
    (k) => SEKIL.cizim(k, { baslik: 'Plano suprainguinal', giris: KL23D_GIRIS.papyon,
      gorunumler: [{ ad: 'Corte parasagital', resim: '../img/klinik/23d-papyon.webp', en: 1024, boy: 342,
        noktalar: KL23D_NOKTA.papyon.map(([x, y, ad, metin]) => ({ x, y, ad, metin })).concat([
          { x: 512, y: 168, ad: 'Ligamento inguinal', metin: 'La sonda se coloca sobre el ligamento, aproximadamente perpendicular a él; los dos músculos confluyen aquí. [[K7 s. 1915–1916]]' }
        ]) }] }),
    (k) => {
      const id = 'kl23d-us' + (++kimlik), ZEMIN = benek(41, 560, 640, 14, 300) + cizgiler(13, 50, 0, 600, 150, 250, -0.18);
      return SEKIL.sahne(k, {
        baslik: 'Imagen ecográfica suprainguinal', vb: [640, 300], vbDar: [400, 300],
        param: [{ id: 'v', ad: 'Volumen inyectado', min: 0, max: 60, adim: 5, deger: 55, birim: 'mL' }],
        ciz(S, t, p) {
          const ox = S.dar ? -150 : 0, L = 330 * p.v / 60, H = Math.min(24, 4 + p.v * 0.4);
          const kalk = (x) => (x <= 350 && x >= 350 - L) ? H * Math.sin(Math.PI * (350 - x) / Math.max(L, 1)) ** 0.7 : 0;
          let s = ZEMIN;
          s += usYol('M0 13C200 10 420 16 640 12', { s: 3, w: 3, o: 0.85 });
          // iç oblik (kraniyal) ve sartorius (kaudal): papyon
          s += usYol('M0 50C140 56 260 96 336 128C250 134 120 134 0 132Z', { f: 2, o: 0.34 });
          s += usYol('M336 128C420 96 540 62 640 54L640 134C520 136 400 134 336 128Z', { f: 2, o: 0.34 });
          s += usYol('M0 50C140 56 260 96 336 128C420 96 540 62 640 54', { s: 3, w: 1.8, o: 0.7 });
          s += cizgiler(3, 18, 10, 280, 70, 120, 0.12) + cizgiler(4, 18, 380, 620, 70, 120, -0.1);
          s += elips(S, 336, 128, 10, 5, { f: US(3), o: 0.9 });
          // iliakus
          s += usYol('M0 140L640 140L640 250C500 236 400 232 300 244C200 254 100 250 0 252Z', { f: 1, o: 0.55 });
          // spina iliaka anterior inferior: kemik + gölge
          s += usYol('M440 250C500 236 560 232 640 236L640 300L440 300Z', { f: 0, o: 0.85 }) + usYol('M440 250C500 236 560 232 640 236', { s: 3, w: 4 });
          // yayılım ve fasya iliaka
          const fas = []; for (let x = 0; x <= 640; x += 16) fas.push([x, 138 - kalk(x)]);
          if (p.v > 0) s += usYol(dYol(fas) + 'L640 140L0 140Z', { f: 0, o: 0.96 });
          s += usYol(dYol(fas), { s: 3, w: 2.8 });
          // derin sirkumfleks iliak arter
          s += `<circle cx="180" cy="${f(128 - kalk(180))}" r="6.5" style="fill:${US(0)};stroke:${US(3)};stroke-width:2"/>`;
          // iğne: ligaman hizasında / hemen kaudalinden
          s += usYol('M646 22L364 140', { s: 3, w: 2.6 }) + `<circle cx="364" cy="140" r="3.4" style="fill:${US(3)}"/>`;
          s += usT(90, 96, 'Oblicuo interno') + usT(470, 100, 'Sartorio', { a: 'middle' }) + usT(336, 112, 'Ligamento', { a: 'middle' });
          s += usT(180, 104, 'ACIP', { a: 'middle' }) + usT(250, 200, 'Ilíaco') + usT(500, 270, 'Hueso', { a: 'middle' });
          s += usT(470, 164, 'Fascia ilíaca', { a: 'middle' });
          if (p.v >= 10) s += usT(350 - L * 0.28, 160, 'AL', { a: 'middle', b: 1, renk: 'accent' });
          return ekran(S, ox, s, id) + usT(10, 290, '← Craneal') + usT(S.w - 10, 290, 'Caudal →', { a: 'end' });
        },
        metin: (p) => p.v === 0
          ? 'La punta de la aguja entra a la altura del ligamento o en un punto inmediatamente caudal a él y atraviesa la fascia ilíaca. [[K7 s. 1916]] Aumente el volumen y observe la distribución.'
          : `<b>${p.v} mL.</b> El líquido avanza entre la fascia ilíaca y el ilíaco en sentido craneal, hacia la cavidad pélvica. [[K7 s. 1915–1916]] ${p.v >= 50 ? 'Está dentro del intervalo de 50–60 mL que recomienda el libro. [[K7 s. 1916]]' : 'El volumen recomendado es de 50–60 mL. [[K7 s. 1916]]'}`
      });
    });

  /* ---------- 7) Lateral femoral kutanöz blok: resim + kısa eksen ultrason (cizim + sahne) ---------- */
  VIZ.kl23d_pozisyon = (el) => ikili(el,
    (k) => SEKIL.cizim(k, { baslik: 'Sonda y entrada lateral de la aguja', giris: KL23D_GIRIS.pozisyon,
      gorunumler: [{ ad: 'Sonda y aguja en la superficie', resim: '../img/klinik/23d-pozisyon2.webp', en: 1024, boy: 687,
        noktalar: KL23D_NOKTA.pozisyon.map(([x, y, ad, metin]) => ({ x, y, ad, metin })) }] }),
    (k) => {
      const id = 'kl23d-us' + (++kimlik), ZEMIN = benek(57, 520, 640, 14, 280);
      return SEKIL.sahne(k, {
        baslik: 'Nervio cutáneo femoral lateral: eje corto', vb: [640, 280], vbDar: [400, 280],
        param: [{ id: 'v', ad: 'Volumen inyectado', min: 0, max: 10, adim: 1, deger: 7, birim: 'mL' }],
        ciz(S, t, p) {
          const ox = S.dar ? -110 : 0, v = p.v;
          let s = ZEMIN;
          s += usYol('M0 13C200 10 420 16 640 12', { s: 3, w: 3, o: 0.85 });
          s += usYol('M0 50C160 46 420 52 640 48', { s: 3, w: 2.4, o: 0.85 });
          // tensor fasya lata (lateral) ve sartorius (medial); arada yağlı V aralığı
          s += usYol('M0 54C120 52 220 54 262 58C280 100 290 150 296 210L0 210Z', { f: 2, o: 0.3 });
          s += usYol('M338 56C420 52 540 50 640 52L640 140C520 150 400 168 312 210C320 150 328 100 338 56Z', { f: 2, o: 0.3 });
          s += usYol('M262 58C280 100 290 150 296 210M338 56C328 100 320 150 312 210', { s: 3, w: 2, o: 0.8 });
          s += cizgiler(21, 26, 10, 240, 70, 190, 0.1) + cizgiler(22, 22, 360, 620, 70, 130, -0.08);
          s += usYol('M0 214C200 220 420 216 640 212L640 280L0 280Z', { f: 1, o: 0.5 }) + usYol('M0 214C200 220 420 216 640 212', { s: 3, w: 2, o: 0.8 });
          s += usYol('M262 58C280 100 290 150 296 210L312 210C320 150 328 100 338 56Z', { f: 2, o: 0.5 });
          // yayılım (aralıkta, anekoik)
          if (v > 0) s += elips(S, 302, 100 + v * 1.2, 10 + 2.6 * v, 6 + 2.4 * v, { f: US(0), o: 0.95 });
          // sinir: küçük hiperekoik oval
          s += elips(S, 300, 96, 10, 7, { f: US(3), o: 0.9 }) + elips(S, 297, 95, 2, 1.6, { f: US(0) }) + elips(S, 304, 98, 2, 1.6, { f: US(0) });
          // iğne lateralden
          s += usYol('M-6 26L284 96', { s: 3, w: 2.6 }) + `<circle cx="284" cy="96" r="3.2" style="fill:${US(3)}"/>`;
          s += usT(118, 180, 'Tensor de la fascia lata') + usT(440, 104, 'Sartorio', { a: 'middle' });
          s += usT(330, 82, 'Nervio', { b: 1, renk: 'accent' });
          if (v > 0) s += usT(302, 150 + v * 2.6, `AL ${v} mL`, { a: 'middle', b: 1, renk: 'accent' });
          return ekran(S, ox, s, id) + usT(10, 270, '← Lateral') + usT(S.w - 10, 270, 'Medial →', { a: 'end' });
        },
        metin: (p) => `<b>${p.v} mL.</b> En el eje corto, el nervio está en el espacio entre el borde posterior del sartorio y el borde anterior del tensor de la fascia lata; la aguja corta de 22 G avanza hasta este espacio desde el borde lateral de la sonda. [[K7 s. 1917]] ${p.v >= 5 ? 'Está dentro del intervalo de 5–10 mL del libro.' : 'El volumen objetivo es de 5–10 mL.'} [[K7 s. 1917]]`
      });
    });

  VIZ.kl23d_fasya_prob = (el) => SEKIL.cizim(el, {
    baslik: 'Dos posiciones de la sonda para los bloqueos de la fascia ilíaca',
    giris: 'Compare la posición transversal infrainguinal con la posición parasagital-oblicua suprainguinal medial a la EIAS. [[K7 s. 1913–1916]]',
    gorunumler: [{
      ad: 'Dos posiciones de la sonda', resim: '../img/klinik/23d-fasya-prob.webp', en: 1024, boy: 687,
      noktalar: KL23D_NOKTA.fasya_prob.map(([x, y, ad, metin]) => ({ x, y, ad, metin }))
    }]
  });
})();
