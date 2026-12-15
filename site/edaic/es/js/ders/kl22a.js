(() => {
  'use strict';
  const VIZ = window.VIZ;
  const D = new Proxy({}, { get: (_, k) => KL22A_SEKIL[k] });   // veri dosyası şekil çağrılınca okunur
  const v = (ad) => `var(--k22-${ad})`;
  const r1 = (n) => Math.round(n * 10) / 10;
  const ns = (p) => `${r1(p[0])} ${r1(p[1])}`;
  const yumus = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  const duz = (pts, kapali = true) => 'M' + pts.map(ns).join('L') + (kapali ? 'Z' : '');
  /* noktalardan geçen yumuşak eğri (Catmull-Rom) */
  function yum(pts, kapali = true) {
    const n = pts.length;
    const g = (i) => (kapali ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
    let d = 'M' + ns(pts[0]);
    for (let i = 0; i < (kapali ? n : n - 1); i++) {
      const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
      d += `C${ns([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${ns([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${ns(c)}`;
    }
    return kapali ? d + 'Z' : d;
  }
  const yol = (S, d, dolgu, cizgi, w = 1.4, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(cizgi || 'none')};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const op = (x) => `;opacity:${Math.round(x * 100) / 100}`;
  const elips = (S, c, rx, ry, dolgu, cizgi, o = 1, w = 1.2) =>
    `<ellipse cx="${r1(c[0])}" cy="${r1(c[1])}" rx="${r1(Math.max(rx, 0.1))}" ry="${r1(Math.max(ry, 0.1))}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(cizgi || 'none')};stroke-width:${w}${op(o)}"/>`;
  /* u–v (derinlik–kraniokaudal) koordinatında elips; döndürülmüş yerleşimde de çalışır */
  function elipsUV(S, m, u, w, ru, rw, dolgu, cizgi, o) {
    const c = m(u, w), a = m(u + ru, w), b = m(u, w + rw);
    return elips(S, c, Math.abs(a[0] - c[0]) + Math.abs(b[0] - c[0]), Math.abs(a[1] - c[1]) + Math.abs(b[1] - c[1]), dolgu, cizgi, o);
  }

  /* ---------- Lomber orta hat sagittal kesiti ----------
     u: derinlik (0 = omur gövdesinin önü, 1 = cilt), w: kraniokaudal (0 üst, 1 alt).
     Katmanlar [[K7 s. 1793–1794]]: cilt, cilt altı, supraspinöz bağ, interspinöz bağ, ligamentum flavum,
     epidural yağ, dura–araknoid, BOS ve kauda ekuina, arka longitudinal bağ, gövde ve disk. */
  function kesit(S, m) {
    const M = (pts) => pts.map(([u, w]) => m(u, w));
    const R = (u1, w1, u2, w2) => duz(M([ [u1, w1], [u2, w1], [u2, w2], [u1, w2] ]));
    const dik = (u, renk, k) => yol(S, duz(M([ [u, 0], [u, 1] ]), false), 'none', renk, k);
    let g = yol(S, R(0.6, 0, 0.88, 1), v('bag'))
      + yol(S, R(0.88, 0, 0.91, 1), v('bagk'), v('bagc'), 1)
      + yol(S, R(0.91, 0, 0.97, 1), v('yag2'))
      + yol(S, R(0.97, 0, 1, 1), v('cilt'), v('ciltc'), 1.2)
      + yol(S, R(0.53, 0, 0.6, 1), v('yag'))
      + yol(S, R(0.262, 0, 0.3, 1), v('yag'))
      + yol(S, R(0.3, 0, 0.53, 1), v('bos'));
    for (const k of [0.345, 0.385, 0.425, 0.465, 0.505]) {
      const pts = [];
      for (let j = 0; j <= 12; j++) { const w = j / 12; pts.push([k + 0.007 * Math.sin(w * 7 + k * 40), w]); }
      g += yol(S, yum(M(pts), false), 'none', v('sinir'), 2.2);
    }
    g += dik(0.3, v('dura'), 2.6) + dik(0.53, v('dura'), 2.6) + dik(0.262, v('bagc'), 1.6)
      + yol(S, R(0.575, 0, 0.605, 1), v('flavum'), v('flavumc'), 1);
    const kemik = (pts) => yol(S, yum(M(pts)), v('kemik'), v('kemikc'), 1.6);
    /* lamina + baltaya benzeyen lomber spinöz çıkıntı */
    g += kemik([ [0.6, 0], [0.675, 0], [0.7, 0.05], [0.84, 0.04], [0.884, 0.1], [0.884, 0.3], [0.85, 0.355], [0.72, 0.34], [0.665, 0.4], [0.6, 0.4] ])
      + kemik([ [0.6, 0.6], [0.665, 0.6], [0.72, 0.655], [0.85, 0.64], [0.884, 0.7], [0.884, 0.92], [0.85, 0.965], [0.7, 0.955], [0.675, 1], [0.6, 1] ]);
    const govde = (w1, w2) => yol(S, R(0.02, w1, 0.258, w2), v('kemik'), v('kemikc'), 1.8)
      + yol(S, R(0.045, w1 + 0.03, 0.233, w2 - 0.03), v('sung'));
    g += govde(0, 0.41) + govde(0.59, 1) + yol(S, R(0.03, 0.43, 0.25, 0.57), v('disk'), v('diskc'), 1.2)
      + elipsUV(S, m, 0.14, 0.5, 0.06, 0.045, v('nuk'), 'none', 1);
    return g;
  }
  /* yerel eksende çizim: taban noktası, dışa bakan birim yön */
  const eksen = (taban, yon) => (a, b) => [taban[0] + yon[0] * a - yon[1] * b, taban[1] + yon[1] * a + yon[0] * b];
  /* enjektör: piston 0 (boş) … 1 (dolu); pompa: true ise sürücülü şırınga pompası */
  function enjektor(S, taban, yon, o = {}) {
    const L = eksen(taban, yon), boy = o.boy || 38, en = o.en || 14, k = 10;
    const st = k + boy * o.piston;
    let g = '';
    if (o.pompa) g += yol(S, duz([L(k - 4, en / 2 + 2), L(k + boy * 1.95, en / 2 + 2), L(k + boy * 1.95, en / 2 + 14), L(k - 4, en / 2 + 14)]), 'accent-soft', 'muted', 1.2)
      + yol(S, duz([L(k + 4, en / 2 + 5), L(k + 18, en / 2 + 5), L(k + 18, en / 2 + 11), L(k + 4, en / 2 + 11)]), 'accent', 'none');
    g += yol(S, duz([L(0, -2.5), L(k, -4), L(k, 4), L(0, 2.5)]), 'muted', 'ink', 1)
      + yol(S, duz([L(k, -en / 2), L(st, -en / 2), L(st, en / 2), L(k, en / 2)]), o.sivi || 'clin-soft')
      + yol(S, duz([L(k, -en / 2), L(k + boy, -en / 2), L(k + boy, en / 2), L(k, en / 2)]), 'none', 'ink', 1.4)
      + yol(S, duz([L(k + boy, -en / 2 - 6), L(k + boy, en / 2 + 6)], false), 'none', 'ink', 2.4);
    for (let j = 1; j < 5; j++) g += yol(S, duz([L(k + (boy * j) / 5, -en / 2), L(k + (boy * j) / 5, -en / 2 + 4)], false), 'none', 'muted', 1);
    const uc = st + 5 + boy * 0.85;
    g += yol(S, duz([L(st, -en / 2 + 1), L(st + 5, -en / 2 + 1), L(st + 5, en / 2 - 1), L(st, en / 2 - 1)]), 'ink', 'ink', 1)
      + yol(S, duz([L(st + 5, 0), L(uc, 0)], false), 'none', 'ink', 3)
      + yol(S, duz([L(uc, -en / 2 - 1), L(uc, en / 2 + 1)], false), 'none', 'ink', 3.4);
    if (o.pompa) g += yol(S, duz([L(uc + 2, -en / 2 - 2), L(uc + 9, -en / 2 - 2), L(uc + 9, en / 2 + 3), L(uc + 2, en / 2 + 3)]), 'muted', 'ink', 1);
    return g;
  }

  /* ---------- 1) Uygulama biçimi: kesit + zaman şeridi [[K7 s. 1784–1786]] ---------- */
  VIZ.kl22a_teknik = (el) => SEKIL.sahne(el, {
    baslik: 'Modo de admin.', vb: [560, 262], vbDar: [360, 400], hareket: true, sure: 9,
    secenek: { id: 's', ad: 'Administración', liste: D.teknik.map(([ad], i) => ({ d: String(i), ad })) },
    metin: (p) => D.teknik[+p.s][1],
    ciz: (S, t, p) => {
      const i = +p.s, dar = S.dar;
      const X = dar ? 8 : 12, Y = 34, W = dar ? 226 : 250, H = dar ? 170 : 200;
      const m = (u, w) => [X + u * W, Y + w * H];
      const anlar = i === 0 ? [0.8] : i === 1 ? [0.8, 3.8, 6.8] : [], sure = 0.7;
      let doz = 0, akiyor = i === 2;
      anlar.forEach((a) => { if (t >= a) { const z = t - a; doz += z < sure ? z / sure : Math.exp(-(z - sure) / 2.6); if (z < sure) akiyor = true; } });
      if (i === 2) doz = 0.75 * yumus(t / 1.6);
      const cik = m(1, 0.5), tb = [cik[0] + 6, cik[1]];
      let g = kesit(S, m);
      if (i === 0) {
        const z = Math.max(0, t - 0.8);
        if (t > 0.8) g += elipsUV(S, m, 0.415, 0.5, 0.085, 0.07 + 0.3 * yumus(z / 3.5), 'clin-soft', 'clin', Math.min(1, 0.35 + doz * 0.6));
        const yolI = [m(0.42, 0.5), tb];
        g += yol(S, duz(yolI, false), 'none', v('celik'), 3.4) + yol(S, duz(yolI, false), 'none', 'paper', 1);
        if (akiyor) g += S.akis([...yolI].reverse(), t, { renk: 'clin', n: 5, hiz: 1.2, r: 2.6 });
      } else {
        g += elipsUV(S, m, 0.553, 0.27, 0.02, 0.05 + 0.17 * doz, 'clin-soft', 'clin', 0.35 + 0.6 * Math.min(1, doz));
        const kat = [m(0.553, 0.2), m(0.553, 0.5), cik, tb];
        g += yol(S, duz(kat, false), 'none', 'clin', 2.4);
        if (akiyor) g += S.akis([...kat].reverse(), t, { renk: 'clin', n: i === 2 ? 6 : 5, hiz: i === 2 ? 0.25 : 1.1, r: 2.6 });
      }
      const piston = i === 0 ? 0.9 - 0.65 * yumus((t - 0.8) / sure)
        : i === 1 ? 0.9 - anlar.reduce((s, a) => s + 0.2 * yumus((t - a) / sure), 0) : 0.9 - 0.6 * Math.min(t / 9, 1);
      g += enjektor(S, tb, [1, 0], { piston, pompa: i === 2, boy: dar ? 40 : 34, en: 13 });
      g += S.t(tb[0] + 34, tb[1] + (i === 2 ? 46 : 30), i === 2 ? 'Bomba' : 'Jeringa', { a: 'middle', c: 'k b' });
      if (i > 0) g += S.t(tb[0] + 34, tb[1] - 22, 'Catéter', { a: 'middle', c: 'k', renk: 'clin' });
      for (const [u, ad, a] of [ [0.14, 'Cuerpo', 'middle'], [0.415, 'LCR', 'middle'], [0.535, 'Epidural', 'start'], [0.985, 'Piel', 'middle'] ]) {
        if (dar && ad === 'Piel') continue;
        const q = m(u, 0);
        g += yol(S, duz([ [q[0], Y - 6], q ], false), 'none', 'muted', 1) + S.t(a === 'start' ? q[0] - 6 : q[0], Y - 10, ad, { a, c: 'k m' });
      }
      /* zaman şeridi: ilaç verilişi */
      const [a0, a1, b0, b1] = dar ? [44, 345, 268, 366] : [372, 545, 62, 232];
      const tx = (z) => a0 + ((a1 - a0) * z) / 9;
      const hiz = (z) => (i === 2 ? (z >= 0.3 ? 0.45 : 0) : anlar.some((a) => z >= a && z < a + sure) ? 1 : 0);
      const pts = [];
      for (let z = 0; z <= 9.001; z += 0.05) pts.push([tx(z), b1 - (b1 - b0 - 16) * hiz(z)]);
      g += S.ok([ [a0, b1], [a1 + 8, b1] ], { renk: 'muted', w: 1.4 }) + S.ok([ [a0, b1], [a0, b0 - 4] ], { renk: 'muted', w: 1.4 })
        + S.t(a0 + 8, b0 + 6, 'Adm. del fármaco', { c: 'k m' }) + S.t(a1 + 6, b1 + 20, 'Tiempo', { a: 'end', c: 'k m' })
        + yol(S, duz(pts, false), 'none', 'clin', 2.6)
        + yol(S, duz([ [tx(Math.min(t, 9)), b0], [tx(Math.min(t, 9)), b1] ], false), 'none', 'accent', 1.4, ';stroke-dasharray:4 4');
      return g;
    }
  });

  /* ---------- 2) Olası sonuçlar: blok yok / blok karşılaştırması [[K7 s. 1787]] ---------- */
  const SONUC_ALT = [
    ['Resp. superficial por dolor', 'Resp. profunda'],
    ['Hipercoagulabilidad', 'Flujo tisular ↑'],
    ['Opioide: peristaltismo débil', 'Peristaltismo fuerte']
  ];
  function akciger(S, x, y, w, h, blok, t) {
    const cx = x + w / 2, L = Math.min(w * 0.62, h * 0.56), tepe = y + 44;
    const per = blok ? 3.6 : 2.0, gen = blok ? 0.1 : 0.03;
    const sc = 1 + gen * (0.5 - 0.5 * Math.cos((2 * Math.PI * t) / per));
    const sol = [ [-0.1, 0], [-0.22, 0.14], [-0.32, 0.42], [-0.37, 0.74], [-0.31, 0.88], [-0.16, 0.8], [-0.06, 0.74], [-0.05, 0.42], [-0.06, 0.16] ];
    const P = (pts, yon) => pts.map(([a, b]) => [cx + yon * a * L, tepe + b * L]);
    let g = `<g transform="translate(${r1(cx)} ${r1(tepe)}) scale(${Math.round((1 + 0.4 * (sc - 1)) * 1000) / 1000} ${Math.round(sc * 1000) / 1000}) translate(${r1(-cx)} ${r1(-tepe)})">`;
    g += yol(S, yum(P(sol, 1)), v('akc'), v('akcc'), 1.8) + yol(S, yum(P(sol, -1)), v('akc'), v('akcc'), 1.8);
    if (!blok) for (const yon of [1, -1]) g += yol(S, yum(P([ [-0.33, 0.7], [-0.2, 0.66], [-0.1, 0.72], [-0.17, 0.83], [-0.3, 0.86] ], yon)), v('atel'), 'none');
    g += yol(S, `M${r1(cx - 0.42 * L)} ${r1(tepe + 0.93 * L)}Q${r1(cx)} ${r1(tepe + 0.62 * L)} ${r1(cx + 0.42 * L)} ${r1(tepe + 0.93 * L)}`, 'none', v('akcc'), 3);
    g += '</g>';
    g += yol(S, duz([ [cx, tepe - 22], [cx, tepe + 0.12 * L] ], false), 'none', v('akcc'), 7) + yol(S, duz([ [cx, tepe - 22], [cx, tepe + 0.12 * L] ], false), 'none', 'paper', 3)
      + yol(S, duz([ [cx - 0.12 * L, tepe + 0.28 * L], [cx, tepe + 0.12 * L], [cx + 0.12 * L, tepe + 0.28 * L] ], false), 'none', v('akcc'), 4);
    if (!blok) g += S.kutu(x + 14, tepe - 12, 12, 12, { dolgu: v('atel'), renk: 'none', r: 3 }) + S.t(x + 32, tepe - 1, 'Atelectasia', { c: 'k b', renk: 'crit' });
    /* hacim izi */
    const iz = [], y0 = y + h - 46, A = (blok ? 13 : 4);
    for (let j = 0; j <= 60; j++) { const tt = t - 4 + (4 * j) / 60; iz.push([x + 24 + ((w - 48) * j) / 60, y0 - A * (0.5 - 0.5 * Math.cos((2 * Math.PI * tt) / per))]); }
    g += yol(S, duz(iz, false), 'none', blok ? 'clin' : 'muted', 2);
    return g;
  }
  function damarCiz(S, x, y, w, h, blok, t) {
    const cy = y + h / 2 - 10, x0 = x + 18, x1 = x + w - 18, r = Math.min(26, h * 0.13), cx = (x0 + x1) / 2;
    let g = yol(S, duz([ [x0, cy - r], [x1, cy - r], [x1, cy + r], [x0, cy + r] ]), v('kan'))
      + yol(S, duz([ [x0, cy - r], [x1, cy - r] ], false), 'none', v('arterc'), 3) + yol(S, duz([ [x0, cy + r], [x1, cy + r] ], false), 'none', v('arterc'), 3);
    g += yol(S, `M${r1(cx - 8)} ${r1(cy - r)}Q${r1(cx + 4)} ${r1(cy - r * 0.35)} ${r1(cx + 20)} ${r1(cy - 4)}`, 'none', v('arterc'), 2.4)
      + yol(S, `M${r1(cx - 8)} ${r1(cy + r)}Q${r1(cx + 4)} ${r1(cy + r * 0.35)} ${r1(cx + 20)} ${r1(cy + 4)}`, 'none', v('arterc'), 2.4);
    const hiz = blok ? 0.22 : 0.07, n = 10;
    for (let k = 0; k < n; k++) {
      const u = (t * hiz + k / n) % 1, xx = x0 + 6 + u * (x1 - x0 - 12);
      const sik = 1 - 0.75 * Math.exp(-(((xx - cx - 6) / 18) ** 2));
      g += elips(S, [xx, cy + ((k % 3) - 1) * r * 0.5 * sik], 5, 3.4, 'crit', 'none', 0.9);
    }
    if (!blok) {
      const b = 3 + 7 * yumus(t / 5);
      for (const s of [-1, 1]) {
        const c = [cx + 16, cy + s * (r - b * 0.6 - 2)];
        g += elips(S, c, b * 1.3, b * 0.75, v('pihti'), 'none', 0.95);
        g += yol(S, duz([ [c[0] - b, c[1] - s * 2], [c[0] + b, c[1] + s * 2] ], false), 'none', 'paper', 1) + yol(S, duz([ [c[0] - b, c[1] + s * 2], [c[0] + b * 0.8, c[1] - s * 2] ], false), 'none', 'paper', 1);
      }
      g += S.ok([ [cx + 48, cy - r - 18], [cx + 24, cy - r + 4] ], { renk: 'crit', w: 1.6 }) + S.t(cx + 52, cy - r - 20, 'Coágulo', { c: 'k b', renk: 'crit' });
    }
    g += S.ok([ [x0 + 4, cy + r + 20], [x0 + 60, cy + r + 20] ], { renk: 'muted', w: 1.6 }) + S.t(x0 + 66, cy + r + 25, 'Flujo venoso', { c: 'k m' });
    return g;
  }
  function bagirsak(S, x, y, w, h, blok, t) {
    const x0 = x + 18, x1 = x + w - 18, L = x1 - x0, cy = y + h / 2 - 12, r0 = Math.min(26, h * 0.13);
    const a = blok ? 0.55 : 0.14, hiz = blok ? 0.28 : 0.1;
    const c = x0 - 30 + (((t * hiz) % 1) * (L + 60));
    const orta = (xx) => cy + 9 * Math.sin(((xx - x0) / L) * Math.PI * 2);
    const rr = (xx) => r0 * (1 - a * Math.exp(-(((xx - c) / 22) ** 2)));
    const ust = [], alt = [], ic1 = [], ic2 = [];
    for (let j = 0; j <= 40; j++) { const xx = x0 + (L * j) / 40; ust.push([xx, orta(xx) - rr(xx)]); alt.push([xx, orta(xx) + rr(xx)]); ic1.push([xx, orta(xx) - rr(xx) + 5]); ic2.push([xx, orta(xx) + rr(xx) - 5]); }
    let g = yol(S, duz([...ust, ...alt.reverse()]), v('barsak'));
    g += yol(S, duz(ic1, false), 'none', v('barsakc'), 1, ';stroke-dasharray:2 3') + yol(S, duz(ic2, false), 'none', v('barsakc'), 1, ';stroke-dasharray:2 3')
      + yol(S, duz(ust, false), 'none', v('barsakc'), 3) + yol(S, duz(alt, false), 'none', v('barsakc'), 3);
    for (let k = 0; k < 5; k++) {
      const xx = blok ? x0 + (((t * hiz + k / 5) % 1) * L) : x0 + ((k + 0.5) / 5) * L + 3 * Math.sin(t * 1.3 + k);
      g += elips(S, [xx, orta(xx)], 8, Math.max(3, rr(xx) * 0.45), v('icerik'), 'none', 0.85);
    }
    g += S.ok([ [x0 + 4, cy + r0 + 26], [x0 + 60, cy + r0 + 26] ], { renk: 'muted', w: 1.6 }) + S.t(x0 + 66, cy + r0 + 31, 'Onda peristáltica', { c: 'k m' });
    return g;
  }
  VIZ.kl22a_sonuc = (el) => SEKIL.sahne(el, {
    baslik: 'Posibles resultados', vb: [560, 270], vbDar: [360, 500], hareket: true,
    secenek: { id: 's', ad: 'Órgano', liste: D.sonuc.map(([ad], i) => ({ d: String(i), ad })) },
    metin: (p) => D.sonuc[+p.s][1],
    ciz: (S, t, p) => {
      const i = +p.s, dar = S.dar;
      const kutular = dar ? [ [10, 8, 340, 238], [10, 254, 340, 238] ] : [ [8, 8, 268, 254], [284, 8, 268, 254] ];
      return kutular.map(([x, y, w, h], j) => {
        const blok = j === 1;
        return S.kutu(x, y, w, h, { dolgu: 'none', renk: blok ? 'clin' : 'line', r: 10 })
          + S.t(x + w / 2, y + 22, blok ? 'Bloqueo neuroaxial' : 'Sin bloqueo', { a: 'middle', c: 'b', renk: blok ? 'clin' : 'muted' })
          + [akciger, damarCiz, bagirsak][i](S, x, y + 10, w, h - 10, blok, t)
          + S.t(x + w / 2, y + h - 12, SONUC_ALT[i][j], { a: 'middle', c: 'k b' });
      }).join('');
    }
  });

  /* ---------- 3) Miyokard O₂ dengesi: arter basıncı izi + terazi [[K7 s. 1787–1788]] ---------- */
  let KALP_ = null;
  const kalpDurum = () => KALP_ || (KALP_ = [
    { ad: 'Objetivo', sys: 0.7, dia: 0.42, hz: 1.2, sun: 3, tuk: 3, roz: 'PA —  FC —', metin: 'La técnica ideal no reduce la presión de perfusión miocárdica con hipotensión ni aumenta el consumo de oxígeno del miocardio con hipertensión y taquicardia. [[K7 s. 1787]]' },
    { ad: D.kalp[0][0], sys: 0.5, dia: 0.27, hz: 0.8, sun: 2, tuk: 3, roz: 'PA ↓  FC ↓', metin: D.kalp[0][1] + ' La hipotensión reduce la presión de perfusión miocárdica. [[K7 s. 1787]]' },
    { ad: D.kalp[1][0], sys: 0.5, dia: 0.28, hz: 1.2, sun: 2, tuk: 3, roz: 'PA ↓', metin: D.kalp[1][1] },
    { ad: D.kalp[2][0], sys: 0.9, dia: 0.56, hz: 1.75, sun: 3, tuk: 4, roz: 'PA ↑  FC ↑', metin: D.kalp[2][1] + ' La hipertensión y la taquicardia aumentan el consumo de oxígeno del miocardio. [[K7 s. 1787]]' }
  ]);
  const dalga = (ph) => (ph < 0.1 ? Math.sin((ph / 0.1) * Math.PI / 2) : ph < 0.33 ? 1 - ((ph - 0.1) / 0.23) * 0.45
    : ph < 0.37 ? 0.55 - ((ph - 0.33) / 0.04) * 0.08 : ph < 0.42 ? 0.47 + ((ph - 0.37) / 0.05) * 0.08 : 0.55 * Math.exp(-(ph - 0.42) * 3.2));
  VIZ.kl22a_kalp = (el) => SEKIL.sahne(el, {
    baslik: 'Balance miocárdico de O₂', vb: [560, 270], vbDar: [360, 470], hareket: true,
    secenek: { id: 's', ad: 'Situación', liste: kalpDurum().map((k, i) => ({ d: String(i), ad: k.ad })) },
    metin: (p) => kalpDurum()[+p.s].metin,
    ciz: (S, t, p) => {
      const KALP = kalpDurum(), K = KALP[+p.s], N = KALP[0], dar = S.dar;
      const [a0, a1, b0, b1] = dar ? [40, 345, 46, 196] : [44, 296, 46, 226];
      const Yp = (z) => b1 - z * (b1 - b0);
      let g = S.ok([ [a0, b1], [a1 + 8, b1] ], { renk: 'muted', w: 1.4 }) + S.ok([ [a0, b1], [a0, b0 - 10] ], { renk: 'muted', w: 1.4 })
        + S.t(a0 - 10, (b0 + b1) / 2, 'Presión arterial', { a: 'middle', c: 'k m', r: -90 }) + S.t(a1 + 6, b1 + 20, 'Tiempo', { a: 'end', c: 'k m' });
      for (const z of [N.sys, N.dia]) g += yol(S, duz([ [a0, Yp(z)], [a1, Yp(z)] ], false), 'none', 'muted', 1, ';stroke-dasharray:5 5');
      g += S.t(a1, Yp(N.sys) - 6, 'basal', { a: 'end', c: 'k m' });
      const pts = [];
      for (let j = 0; j <= 200; j++) { const tt = t - 4 + (4 * j) / 200, ph = (((tt * K.hz) % 1) + 1) % 1; pts.push([a0 + ((a1 - a0) * j) / 200, Yp(K.dia + (K.sys - K.dia) * dalga(ph))]); }
      g += yol(S, duz(pts, false), 'none', 'crit', 2.6) + S.rozet(dar ? 270 : a1 - 52, b0 - 18, K.roz, { dolgu: 'paper', renk: 'crit' });
      /* terazi */
      const [px, py, kol] = dar ? [180, 268, 112] : [436, 92, 78];
      const hedef = Math.max(-1, Math.min(1, (K.tuk - K.sun) * 0.5)) * 0.24;
      const th = hedef * (1 - Math.exp(-2.5 * t) * Math.cos(6 * t));
      const uc = (s) => [px + s * kol * Math.cos(th), py + s * kol * Math.sin(th)];
      g += yol(S, duz([ [px, py], [px - 26, py + (dar ? 150 : 150)], [px + 26, py + 150] ]), 'line', 'muted', 1.4)
        + yol(S, duz([uc(-1), uc(1)], false), 'none', 'ink', 4) + S.daire(px, py, 5, { dolgu: 'ink', renk: 'ink' });
      for (const [s, n, renk, ad1, ad2] of [ [-1, K.sun, 'basic', 'Aporte de O₂', 'presión de perfusión'], [1, K.tuk, 'clin', 'Consumo de O₂', 'PA y FC'] ]) {
        const [ex, ey] = uc(s), ty = ey + 58, gen = dar ? 44 : 38;
        g += yol(S, duz([ [ex, ey], [ex - gen, ty], [ex + gen, ty], [ex, ey] ], false), 'none', 'muted', 1);
        g += yol(S, `M${r1(ex - gen - 4)} ${r1(ty)}Q${r1(ex)} ${r1(ty + 18)} ${r1(ex + gen + 4)} ${r1(ty)}Z`, 'paper', 'ink', 1.6);
        for (let k = 0; k < n; k++) g += S.kutu(ex - 21 + (k % 3) * 14 - (n > 3 && k === 3 ? -14 : 0), ty - 12 - Math.floor(k / 3) * 12, 13, 11, { dolgu: renk + '-soft', renk, r: 2, w: 1.2 });
        g += S.t(ex, ty + 36, ad1, { a: 'middle', c: 'k b', renk }) + S.t(ex, ty + 54, ad2, { a: 'middle', c: 'k m' });
      }
      return g;
    }
  });

  /* ---------- 4–5) Resimler: lomber omur ve sakrum ---------- */
  VIZ.kl22a_kemik = (el) => SEKIL.cizim(el, {
    baslik: 'Vértebra lumbar, vista superior',
    giris: 'Siga el anillo óseo desde el cuerpo, delante, hasta la apófisis espinosa de la línea media. [[K7 s. 1792]]',
    gorunumler: [{ ad: 'Superior', resim: '../img/klinik/22a-lomber.webp', en: 1024, boy: 1024,
      noktalar: [ [510, 220], [312, 458], [905, 585], [713, 586], [614, 684], [510, 899], [510, 496] ]
        .map(([x, y], i) => ({ x, y, ad: D.kemik[i][0], metin: D.kemik[i][1] })) }]
  });
  VIZ.kl22a_sakrum = (el) => SEKIL.cizim(el, {
    baslik: 'Sacro, vista posterior',
    giris: 'Distinga el agujero posterior del hiato sacro de la línea media. [[K7 s. 1792–1793]]',
    gorunumler: [{ ad: 'Posterior', resim: '../img/klinik/22a-sakrum.webp', en: 1024, boy: 936,
      noktalar: [ [271, 317], [644, 397], [508, 838] ].map(([x, y], i) => ({ x, y, ad: D.sakrum[i][0], metin: D.sakrum[i][1] })) }]
  });

  /* ---------- 6) Orta hat yolu: iğne, direnç kaybı, BOS [[K7 s. 1785]] [[K7 s. 1793–1794]] ---------- */
  const KATLAR = [
    { ad: 'Cuerpo vertebral', u: 0.14 }, { ad: 'LCR + cauda', u: 0.42 }, { ad: 'Dura–aracnoides', u: 0.53 }, { ad: 'Epidural', u: 0.555 },
    { ad: 'L. amarillo', u: 0.59 }, { ad: 'Interespinoso', u: 0.75 }, { ad: 'Supraespinoso', u: 0.895 }, { ad: 'Piel', u: 0.985 }
  ];
  const direnc = (u) => (u > 0.97 ? 0.35 : u > 0.91 ? 0.15 : u > 0.88 ? 0.55 : u > 0.605 ? 0.62 : u > 0.575 ? 1 : u > 0.535 ? 0.07 : u > 0.525 ? 0.3 : 0.05);
  VIZ.kl22a_katman = (el) => SEKIL.adim(el, {
    baslik: 'Orden de las capas en la línea media posterior', vb: [560, 300], vbDar: [360, 500], hareket: true, oto: false,
    adimlar: D.katman.map(([ad, metin]) => ({ ad, metin })),
    ortak(S, i, t) {
      const dar = S.dar;
      const [X, Y, W, H] = dar ? [10, 90, 196, 400] : [10, 40, 380, 200];
      const m = dar ? (u, w) => [X + w * W, Y + (1 - u) * H] : (u, w) => [X + u * W, Y + w * H];
      const hedef = [0.59, 0.556, 0.45], bas = [0.93, 0.59, 0.556][i];
      const uc = S.lerp(bas, hedef[i], yumus(Math.min(t, 2.2) / 2.2));
      const yon = dar ? [0, -1] : [1, 0], deri = m(1, 0.5), hub = [deri[0] + yon[0] * 8, deri[1] + yon[1] * 8];
      let g = kesit(S, m);
      const lor = i >= 1 && uc < 0.575;
      if (i === 1 && lor) g += elipsUV(S, m, 0.552, 0.5, 0.016, 0.05 + 0.1 * yumus((t - 1.6) / 1.2), v('bos'), v('dura'), 0.9);
      g += yol(S, duz([m(uc, 0.5), hub], false), 'none', v('celik'), 3.4) + yol(S, duz([m(uc, 0.5), hub], false), 'none', 'paper', 1);
      if (i < 2) {
        const sek = i === 0 && uc > 0.575 ? 0.025 * Math.abs(Math.sin(t * 8)) : 0;
        const piston = i === 0 ? 0.78 - sek : 0.78 - 0.3 * yumus((t - 1.6) / 1.2);
        g += enjektor(S, hub, yon, { piston, sivi: v('bos'), boy: dar ? 34 : 48, en: dar ? 13 : 15 });
      } else {
        const L = eksen(hub, yon);
        g += yol(S, duz([L(0, -5), L(10, -6), L(10, 6), L(0, 5)]), 'muted', 'ink', 1);
        if (uc < 0.5) for (let k = 0; k < 3; k++) {
          const u = (t * 0.6 + k / 3) % 1, q = S.boyunca([L(10, 0), L(20, 0), [L(20, 0)[0] + (dar ? 22 : 0), L(20, 0)[1] + (dar ? 0 : 26)]], u);
          g += yol(S, `M${r1(q[0])} ${r1(q[1] - 5)}Q${r1(q[0] + 4)} ${r1(q[1] + 1)} ${r1(q[0])} ${r1(q[1] + 3)}Q${r1(q[0] - 4)} ${r1(q[1] + 1)} ${r1(q[0])} ${r1(q[1] - 5)}Z`, v('bos'), v('dura'), 1.2);
        }
      }
      /* etiketler */
      const aktif = [ [6, 5, 4], [3], [2, 1] ][i];
      const etk = (j, x, y, a) => S.t(x, y, KATLAR[j].ad, { a, c: aktif.includes(j) ? 'k b' : 'k m', renk: aktif.includes(j) ? 'clin' : undefined });
      if (!dar) {
        for (const [j, lx] of [ [0, 63], [2, 166], [4, 262], [6, 352] ]) { const q = m(KATLAR[j].u, 0); g += yol(S, duz([ [lx, Y - 10], [q[0], Y + 2] ], false), 'none', 'muted', 1) + etk(j, lx, Y - 14, 'middle'); }
        for (const [j, lx] of [ [1, 150], [3, 226], [7, 384] ]) { const q = m(KATLAR[j].u, 1); g += yol(S, duz([ [q[0], Y + H - 2], [lx, Y + H + 10] ], false), 'none', 'muted', 1) + etk(j, lx, Y + H + 24, 'middle'); }
        const q = m(0.745, 0.45); g += etk(5, q[0], q[1], 'middle');
        /* direnç–derinlik izi */
        const [g0, g1, h0, h1] = [410, 548, 196, 266];
        const dx = (u) => g0 + ((1 - u) / 0.55) * (g1 - g0);
        g += S.ok([ [g0, h1], [g1 + 6, h1] ], { renk: 'muted', w: 1.2 }) + S.ok([ [g0, h1], [g0, h0 - 6] ], { renk: 'muted', w: 1.2 })
          + S.t(g0 + 6, h0 + 2, 'Resistencia', { c: 'k m' }) + S.t(g1 + 6, h1 + 18, 'Profundidad', { a: 'end', c: 'k m' });
        const iz = [];
        for (let u = 1; u >= uc - 1e-6; u -= 0.004) iz.push([dx(u), h1 - (h1 - h0 - 8) * direnc(u)]);
        if (iz.length > 1) g += yol(S, duz(iz, false), 'none', 'clin', 2.2);
        if (lor) g += S.rozet(g0 + 56, h0 - 20, 'Pérdida de resist.', { dolgu: 'clin-soft', renk: 'clin' });
      } else {
        const sira = KATLAR.map((k, j) => ({ j, y: m(k.u, 1)[1] })).sort((a, b) => a.y - b.y);
        for (let k = 1; k < sira.length; k++) sira[k].ly = Math.max(sira[k].y, (sira[k - 1].ly ?? sira[k - 1].y) + 22);
        sira[0].ly = sira[0].y;
        for (const s of sira) g += yol(S, duz([ [X + W + 2, s.y], [X + W + 12, s.ly] ], false), 'none', 'muted', 1) + etk(s.j, X + W + 16, s.ly + 5, 'start');
        if (lor) g += S.rozet(290, 40, 'Pérdida de resist.', { dolgu: 'clin-soft', renk: 'clin' });
      }
      return g;
    }
  });

  /* ---------- 7) Konus ve dural kese: sagittal lomber–sakral kesit [[K7 s. 1797–1798]] ---------- */
  VIZ.kl22a_yas = (el) => {
    let onceki = '0', son = '0';
    const KON = [0.1325, 0.3225], KES = [0.669, 0.735], LP = [0.19, 0.38];
    return SEKIL.sahne(el, {
      baslik: 'Límites inferiores de la médula espinal y del saco dural', vb: [560, 450], vbDar: [360, 480], hareket: true,
      secenek: { id: 'y', ad: 'Edad', liste: D.yas.map(([ad], i) => ({ d: String(i), ad })) },
      metin: (p) => D.yas[+p.y][1],
      ciz: (S, t, p) => {
        if (p.y !== son) { onceki = son; son = p.y; }
        const k = yumus(t / 1.4), dar = S.dar, c = +son;
        const kon = S.lerp(KON[+onceki], KON[c], k), kes = S.lerp(KES[+onceki], KES[c], k), lp = S.lerp(LP[+onceki], LP[c], k);
        const [X0, Y0, Lh] = dar ? [64, 30, 420] : [150, 30, 400];
        const sak = (s) => (s - 0.57) / 0.41;
        const ofs = (s) => (s < 0.57 ? -16 * Math.sin((Math.PI * s) / 0.57) : 60 * sak(s) - 22 * sak(s) ** 2);
        const P = (s, d) => [X0 + d + ofs(s), Y0 + s * Lh];
        const bd = (s) => (s < 0.57 ? 56 : 56 * (1 - 0.62 * sak(s)));
        const cf = (s) => (s < 0.57 ? 60 : bd(s) + 4), cb = (s) => (s < 0.57 ? 100 : cf(s) + 36 - 20 * sak(s)), cm = (s) => (cf(s) + cb(s)) / 2;
        const ser = (a, b, f, n = 24) => { const o = []; for (let j = 0; j <= n; j++) { const s = a + ((b - a) * j) / n; o.push(f(s)); } return o; };
        let g = '';
        /* kanal (epidural yağ) */
        g += yol(S, duz([...ser(0, 0.84, (s) => P(s, cf(s))), ...ser(0.84, 0, (s) => P(s, cb(s)))]), v('yag'));
        /* gövdeler, diskler, arka elemanlar */
        const ADLAR = ['T12', 'L1', 'L2', 'L3', 'L4', 'L5'];
        ADLAR.forEach((ad, j) => {
          const s1 = j * 0.095, s2 = s1 + 0.075;
          g += yol(S, duz([P(s1 + 0.008, 0), P(s1, 6), P(s1, 50), P(s1 + 0.008, 56), P(s2 - 0.008, 56), P(s2, 50), P(s2, 6), P(s2 - 0.008, 0)]), v('kemik'), v('kemikc'), 1.6);
          const s3 = j < 5 ? s2 + 0.095 - 0.075 : 0.57;
          g += yol(S, duz([P(s2 + 0.003, 3), P(s2 + 0.003, 53), P(s3 - 0.003, 53), P(s3 - 0.003, 3)]), v('disk'), v('diskc'), 1);
          g += yol(S, yum([P(s1 + 0.01, 102), P(s1 + 0.02, 132), P(s1 + 0.055, 140), P(s2 + 0.03, 136), P(s2 + 0.025, 102)]), v('kemik'), v('kemikc'), 1.4);
          const q = P((s1 + s2) / 2, -8);
          g += S.t(q[0], q[1] + 5, ad, { a: 'end', c: 'k' + (ad === ['L1', 'L3'][c] ? ' b' : ' m'), renk: ad === ['L1', 'L3'][c] ? 'clin' : undefined });
        });
        g += yol(S, duz([...ser(0.57, 0.9, (s) => P(s, 0)), ...ser(0.9, 0.57, (s) => P(s, bd(s)))]), v('kemik'), v('kemikc'), 1.6);
        g += yol(S, duz([...ser(0.57, 0.8, (s) => P(s, cb(s))), ...ser(0.8, 0.57, (s) => P(s, cb(s) + 11))]), v('kemik'), v('kemikc'), 1.4);
        ['S1', 'S2', 'S3', 'S4', 'S5'].forEach((ad, j) => {
          const s1 = 0.57 + j * 0.066;
          if (j) g += yol(S, duz([P(s1, 4), P(s1, bd(s1) - 4)], false), 'none', v('kemikc'), 1, ';stroke-dasharray:3 3');
          const q = P(s1 + 0.033, -8), b = ad === ['S2', 'S3'][c];
          g += S.t(q[0], q[1] + 5, ad, { a: 'end', c: 'k' + (b ? ' b' : ' m'), renk: b ? 'basic' : undefined });
        });
        for (const [a, b] of [ [0.905, 0.93], [0.936, 0.955], [0.96, 0.975] ]) g += yol(S, yum([P(a, 8), P(a, 26), P(b, 22), P(b, 10)]), v('kemik'), v('kemikc'), 1.2);
        /* dural kese ve BOS */
        g += yol(S, yum([...ser(0, kes - 0.03, (s) => P(s, cf(s) + 3), 30), P(kes, cm(kes)), ...ser(kes - 0.03, 0, (s) => P(s, cb(s) - 3), 30)]), v('bos'), v('dura'), 2.2);
        /* kauda ekuina, omurilik, filum terminale */
        for (let j = 0; j < 6; j++) {
          const o = j - 2.5;
          g += yol(S, yum([P(kon - 0.01, cm(kon) + o * 1.5), P((kon + kes) / 2, cm((kon + kes) / 2) + o * 4), P(kes - 0.035, cm(kes - 0.035) + o * 2.2)], false), 'none', v('sinir'), 1.4);
        }
        const hw = (s) => (s < kon - 0.05 ? 11 : (11 * (kon - s)) / 0.05);
        g += yol(S, duz([...ser(0, kon, (s) => P(s, cm(s) - hw(s)), 30), ...ser(kon, 0, (s) => P(s, cm(s) + hw(s)), 30)]), v('ilik'), v('ilikc'), 1.6);
        g += yol(S, yum([P(kon, cm(kon)), P(kes, cm(kes)), P(0.86, cm(0.86) - 2), P(0.95, 30)], false), 'none', v('ilikc'), 1.4);
        /* işaretler: sağ sütun */
        const Rx = dar ? 236 : 360;
        const isaret = (s, d, yazi, renk, dy = 0) => { const q = P(s, d); return yol(S, duz([q, [Rx - 6, q[1] + dy]], false), 'none', renk, 1.4, ';stroke-dasharray:4 3') + S.daire(q[0], q[1], 4, { dolgu: renk, renk }) + S.t(Rx, q[1] + dy + 5, yazi, { c: 'k b', renk }); };
        g += isaret(kon, cm(kon), `Cono · ${['L1', 'L3'][c]}`, 'clin');
        g += isaret(kes, cm(kes), `${dar ? 'Saco' : 'Fin del saco dural'} · ${['S2', 'S3'][c]}`, 'basic');
        /* lomber ponksiyon bölgesi ve kaudal giriş */
        const bx = (s) => P(s, 150)[0];
        g += yol(S, duz([P(lp, 146), [bx(lp) + 6, P(lp, 146)[1]], [bx(0.55) + 6, P(0.55, 146)[1]], P(0.55, 146)], false), 'none', 'ok', 2.2);
        const lpm = P((lp + 0.55) / 2, 164);
        g += S.t(Math.max(lpm[0] + 2, dar ? 200 : lpm[0] + 2), lpm[1] + 5, dar ? 'PL' : 'Punción lumbar', { c: 'k b', renk: 'ok' });
        const hi = P(0.82, cb(0.82) + 2), dis = P(0.88, cb(0.88) + 46);
        g += S.ok([dis, hi], { renk: 'clin', w: 2 }) + S.t(dis[0] + 6, dis[1] + 14, dar ? 'Caudal' : 'Acceso caudal (hiato)', { c: 'k b', renk: 'clin' });
        const o1 = P(0, 28), o2 = P(0, 120);
        g += S.t(o1[0], Y0 - 12, 'Ant.', { a: 'middle', c: 'k m' }) + S.t(o2[0], Y0 - 12, 'Post.', { a: 'middle', c: 'k m' });
        return g;
      }
    });
  };

  /* ---------- 8) Spinal arterler: önden görünüm + enine kesit [[K7 s. 1799–1800]] ---------- */
  VIZ.kl22a_damar = (el) => SEKIL.sahne(el, {
    baslik: 'Origen de las arterias espinales y su territorio', vb: [620, 330], vbDar: [360, 600], hareket: true,
    secenek: { id: 's', ad: 'Circulación', liste: D.damar.map(([ad], i) => ({ d: String(i), ad })) },
    metin: (p) => D.damar[+p.s][1] + (+p.s === 2 ? ' La arteria de Adamkiewicz, la rama radicular más grande, nace de la aorta e irriga la parte anterior de los dos tercios inferiores. [[K7 s. 1799]]' : ''),
    ciz: (S, t, p) => {
      const i = +p.s, dar = S.dar;
      const cx = dar ? 168 : 150, yT = 40, yB = 300, ax = cx + 92;
      const sec = (j) => i === j;
      const hat = (pts, j, w, ek = '') => yol(S, yum(pts, false), 'none', v('arter'), sec(j) ? w + 0.8 : w, (sec(j) ? '' : ';opacity:.35') + ek);
      const akis = (pts, j, ters) => (sec(j) ? S.akis(pts, t, { renk: 'paper', n: 4, hiz: 0.35, r: 2, ters }) : '');
      const hw = (y) => (y > yB - 30 ? 15 * Math.max(0, (yB - y) / 30) : 14 + 3 * Math.exp(-(((y - 95) / 30) ** 2)) + 3 * Math.exp(-(((y - 245) / 22) ** 2)));
      const kord = (y1, y2) => { const sol = [], sag = []; for (let j = 0; j <= 40; j++) { const y = y1 + ((y2 - y1) * j) / 40; sol.push([cx - hw(y), y]); sag.push([cx + hw(y), y]); } return duz([...sol, ...sag.reverse()]); };
      let g = yol(S, kord(yT, yB), v('ilik'), v('ilikc'), 1.6);
      const y13 = yT + (yB - yT) / 3;
      if (i === 2) g += yol(S, kord(y13, yB), 'clin-soft', 'none', 1, ';opacity:.85');
      /* vertebral arterler ve ön spinal arter */
      const vaL = [ [cx - 50, 108], [cx - 46, 70], [cx - 30, 38], [cx - 10, 22], [cx, 16] ], vaR = vaL.map(([x, y]) => [2 * cx - x, y]);
      g += yol(S, `M${cx - 14} ${yT + 2}L${cx - 24} 6L${cx + 24} 6L${cx + 14} ${yT + 2}Z`, v('ilik'), v('ilikc'), 1.4) + hat([ [cx, 16], [cx, 2] ], 0, 3.4);
      const asa = [ [cx, 54], [cx + 1.5, 120], [cx - 1.5, 200], [cx, yB - 6] ];
      g += hat(vaL, 0, 3.4) + hat(vaR, 0, 3.4) + hat([ [cx - 30, 38], [cx - 10, 46], [cx, 56] ], 0, 2) + hat([ [cx + 30, 38], [cx + 10, 46], [cx, 56] ], 0, 2) + hat(asa, 0, 2.6);
      g += akis(vaL, 0) + akis(vaR, 0) + akis(asa, 0);
      /* arka spinal arterler (kordun arkasında; kesik çizgi) ve PICA */
      for (const s of [-1, 1]) {
        const pica = [ [cx + s * 42, 60], [cx + s * 62, 54], [cx + s * 78, 60] ];
        const psa = [ [cx + s * 42, 60], [cx + s * 9, 70], [cx + s * 8, 160], [cx + s * 9, yB - 30] ];
        g += hat(pica, 1, 2) + hat(psa, 1, 1.8, ';stroke-dasharray:5 4') + akis(psa, 1);
      }
      /* aorta ve radiküler dallar */
      g += yol(S, `M${ax} ${yB + 10}L${ax} 74Q${ax} 56 ${ax + 12} 56Q${ax + 24} 56 ${ax + 24} 74L${ax + 24} ${yB + 10}`, v('kan'), v('arterc'), sec(2) ? 2.4 : 1.4, sec(2) ? '' : ';opacity:.5');
      for (const y of [110, 150, 238, 272]) {
        const r = [ [ax, y + 6], [ax - 34, y + 2], [cx + 30, y - 4], [cx + 10, y - 10], [cx + 2, y - 4] ];
        g += hat(r, 2, 1.4) + akis(r, 2);
      }
      const adk = [ [ax, 212], [ax - 30, 206], [cx + 36, 190], [cx + 16, 168], [cx + 6, 166], [cx + 1, 178] ];
      g += hat(adk, 2, 3.2) + akis(adk, 2);
      /* etiketler */
      const L = (x, y, s, j, a = 'end') => S.t(x, y, s, { a, c: 'k' + (sec(j) ? ' b' : ' m'), renk: sec(j) ? (j === 1 ? 'basic' : 'clin') : undefined });
      const ok = (y, x2, j) => yol(S, duz([ [cx - 22, y - 5], [x2, y - 5] ], false), 'none', 'muted', 1, sec(j) ? '' : ';opacity:.6');
      g += L(cx - 56, 124, 'a. vertebral', 0) + L(cx - 26, 156, 'a. espinal post.', 1) + ok(156, cx - 9, 1) + L(cx - 26, 262, 'a. espinal ant.', 0) + ok(262, cx - 1, 0)
        + L(cx - 26, 210, 'Adamkiewicz', 2) + L(ax + 12, 48, 'Aorta', 2, 'middle') + L(cx - 84, 64, 'PICA', 1);
      if (i === 2) g += yol(S, duz([ [cx - 22, y13], [cx - 30, y13], [cx - 30, yB], [cx - 22, yB] ], false), 'none', 'clin', 1.4) ;
      /* enine kesit (ön aşağıda) */
      const [ox, oy, rx, ry] = dar ? [180, 468, 92, 64] : [500, 168, 88, 64];
      const yb = oy - ry / 3, ov = [];
      for (let j = 0; j < 72; j++) { const a = (j / 72) * Math.PI * 2; ov.push([ox + rx * Math.cos(a), oy + ry * Math.sin(a)]); }
      for (const s of [-1, 1]) {
        g += yol(S, duz([ [ox + s * rx * 0.55, oy - ry * 0.8], [ox + s * rx * 0.95, oy - ry * 1.25] ], false), 'none', v('sinir'), 5)
          + yol(S, duz([ [ox + s * rx * 0.6, oy + ry * 0.75], [ox + s * rx * 0.95, oy + ry * 1.2] ], false), 'none', v('sinir'), 5);
      }
      g += yol(S, duz(ov), v('ilik'), v('ilikc'), 1.6);
      const on = duz(ov.map(([x, y]) => [x, Math.max(y, yb)])), arka = duz(ov.map(([x, y]) => [x, Math.min(y, yb)]));
      g += yol(S, on, 'clin-soft', 'none', 1, `;opacity:${i === 1 ? 0.25 : 0.9}`) + yol(S, arka, 'basic-soft', 'none', 1, `;opacity:${i === 0 ? 0.25 : 0.9}`);
      const GM = [ [0, -0.1], [-0.1, -0.16], [-0.24, -0.48], [-0.32, -0.66], [-0.38, -0.58], [-0.26, -0.14], [-0.36, 0.02], [-0.52, 0.18], [-0.54, 0.42], [-0.36, 0.54], [-0.16, 0.38], [0, 0.26] ];
      const gm = [...GM, ...GM.slice(1, -1).reverse().map(([a, b]) => [-a, b])].map(([a, b]) => [ox + a * rx, oy + b * ry]);
      g += yol(S, yum(gm), v('gri'), 'none', 1, ';opacity:.85') + S.daire(ox, oy + 6, 2.4, { dolgu: 'ink', renk: 'ink' });
      g += yol(S, duz([ [ox - rx, yb], [ox + rx, yb] ], false), 'none', 'muted', 1.2, ';stroke-dasharray:5 4');
      g += yol(S, duz([ [ox - 4, oy + ry + 1], [ox, oy + ry - 14], [ox + 4, oy + ry + 1] ], false), 'paper', v('ilikc'), 1.2);
      g += S.daire(ox, oy + ry - 2, sec(0) ? 7 : 6, { dolgu: v('arter'), renk: v('arterc'), w: 1.2 });
      for (const s of [-1, 1]) g += S.daire(ox + s * rx * 0.34, oy - ry * 0.95, sec(1) ? 5.5 : 4.5, { dolgu: v('arter'), renk: v('arterc'), w: 1.2 });
      if (i === 2) for (const s of [-1, 1]) g += S.ok([ [ox + s * (rx + 30), oy + ry + 22], [ox + s * 10, oy + ry + 4] ], { renk: 'clin', w: 1.8 });
      g += S.t(ox, oy - ry * 1.3 - 8, 'a. espinal post. (par)', { a: 'middle', c: 'k' + (sec(1) ? ' b' : ' m'), renk: sec(1) ? 'basic' : undefined })
        + S.t(ox, oy + ry + (i === 2 ? 44 : 26), i === 2 ? 'Aporte radicular' : 'a. espinal ant. (única)', { a: 'middle', c: 'k' + (i !== 1 ? ' b' : ' m'), renk: i !== 1 ? 'clin' : undefined })
        + S.t(ox - rx - 10, oy - ry * 0.55, '1/3 post.', { a: 'end', c: 'k b', renk: 'basic' })
        + S.t(ox - rx - 10, oy + ry * 0.35, '2/3 ant.', { a: 'end', c: 'k b', renk: 'clin' });
      return g;
    }
  });

  VIZ.kl22a_katman_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Anatomía sagital de la línea media en L3–L4 y capas atravesadas por la aguja epidural de Tuohy',
    giris: 'Examine todos los ligamentos que se atraviesan desde el tejido subcutáneo hasta el espacio epidural. Identifique también las estructuras óseas y el saco dural. [[K7 s. 1785]] [[K7 s. 1793–1794]]',
    gorunumler: [{
      ad: 'Corte medio en L3–L4', resim: '../img/klinik/22a-ortahat.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 190, y: 220, ad: '1. Cuerpo vertebral', metin: 'Es la gran parte anterior cilíndrica de la vértebra; forma la pared anterior del canal vertebral. [[K7 s. 1792]]' },
        { x: 190, y: 342, ad: '2. Disco intervertebral', metin: 'Une los cuerpos de las vértebras vecinas; por detrás de él se sitúa el ligamento longitudinal posterior. [[K7 s. 1792–1793]]' },
        { x: 354, y: 485, ad: '3. Saco dural / LCR', metin: 'En el abordaje raquídeo, la aguja atraviesa el espacio epidural, perfora la duramadre y la aracnoides y se obtiene un flujo libre de LCR. [[K7 s. 1785]]' },
        { x: 388, y: 220, ad: '4. Cauda equina', metin: 'Como en el adulto la médula espinal termina en L1, a nivel de L3–L4 las raíces nerviosas de la cauda equina discurren dentro del saco dural. [[K7 s. 1797–1798]]' },
        { x: 438, y: 255, ad: '5. Espacio epidural', metin: 'Es el espacio potencial de límites relativamente definidos entre la duramadre y el ligamento amarillo; en el canal también hay tejido adiposo y el plexo venoso. [[K7 s. 1794]]' },
        { x: 535, y: 330, ad: '6. Ligamento amarillo', metin: 'Es uno de los tres ligamentos dorsales que atraviesa la aguja en la línea media; al atravesarlo en el abordaje epidural se produce una pérdida brusca de resistencia. [[K7 s. 1793]] [[K7 s. 1785]]' },
        { x: 590, y: 385, ad: '7. Lig. interespinoso', metin: 'Se sitúa entre las apófisis espinosas vecinas y es uno de los ligamentos dorsales que estabilizan la columna. [[K7 s. 1793]]' },
        { x: 662, y: 395, ad: '8. Lig. supraespinoso', metin: 'Contribuye a la estabilidad de la parte posterior; es uno de los tres ligamentos dorsales que atraviesa la aguja en la línea media. [[K7 s. 1793]]' },
        { x: 595, y: 215, ad: '9. Apófisis espinosa', metin: 'En el abordaje por la línea media se avanza por la abertura entre dos apófisis espinosas vecinas. [[K7 s. 1793]]' },
        { x: 452, y: 342, ad: '10. Punta de la Tuohy', metin: 'En el abordaje epidural, la aguja atraviesa el ligamento amarillo y entra en el espacio epidural; en el raquídeo atraviesa el espacio epidural y perfora la duramadre y la aracnoides. [[K7 s. 1785]]' },
        { x: 860, y: 352, ad: '11. Jeringa de pérdida de resistencia', metin: 'Cuando la aguja atraviesa el ligamento amarillo, la resistencia a la inyección del aire o del suero salino de la jeringa se pierde de forma brusca. [[K7 s. 1785]]' }
      ]
    }]
  });
})();
