(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K = (s) => `[[K8 C2 s. ${s}]]`;
  const f = (v) => (Math.round(+v * 10) / 10).toString();
  const { lerp, clamp } = window.SEKIL.yardim(false);
  const bol = (v, a, b) => clamp((v - a) / (b - a), 0, 1);

  /* ---------- geometri yardımcıları ---------- */
  const yol = (d, cls, st) => `<path d="${d}" class="yb07a-${cls}"${st ? ` style="${st}"` : ''}/>`;
  const G = (x, y, ic, s, r) => `<g transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${s && s !== 1 ? ` scale(${(+s).toFixed(3)})` : ''}">${ic}</g>`;
  const Y = (ic) => `<g class="yb07a-y">${ic}</g>`;
  const cember = (x, y, r, cls, st) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(0, r))}" class="yb07a-${cls}"${st ? ` style="${st}"` : ''}/>`;
  const elips = (x, y, a, b, cls, st, r) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(Math.max(0, a))}" ry="${f(Math.max(0, b))}" class="yb07a-${cls}"${st ? ` style="${st}"` : ''}${r ? ` transform="rotate(${f(r)} ${f(x)} ${f(y)})"` : ''}/>`;
  const dd = (p, kapali) => 'M' + p.map((q) => f(q[0]) + ' ' + f(q[1])).join('L') + (kapali ? 'Z' : '');
  /* Catmull–Rom örnekleme */
  const ornek = (p, n = 8, kapali = false) => {
    const o = [], N = p.length, al = (i) => (kapali ? p[(i + N) % N] : p[clamp(i, 0, N - 1)]);
    for (let i = 0; i < (kapali ? N : N - 1); i++) {
      const a = al(i - 1), b = al(i), c = al(i + 1), d = al(i + 2);
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3)));
      }
    }
    if (!kapali) o.push(p[N - 1]);
    return o;
  };
  const egri = (p, kapali) => dd(ornek(p, 8, kapali), kapali);
  /* kıvrımlı yüzey: dışa bombeli giruslar, içe giren sulkuslar */
  function girus(p, n, amp, ic, ice = 0) {
    const s = ornek(p, 14), L = [0];
    for (let i = 1; i < s.length; i++) L.push(L[i - 1] + Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]));
    const T = L[L.length - 1], vadi = []; let son = 0;
    const pts = s.map((q, i) => {
      const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)];
      let nx = b[1] - a[1], ny = a[0] - b[0]; const h = Math.hypot(nx, ny) || 1; nx /= h; ny /= h;
      if ((q[0] - ic[0]) * nx + (q[1] - ic[1]) * ny < 0) { nx = -nx; ny = -ny; }
      const u = (L[i] / T) * n, e = amp * (Math.sqrt(Math.abs(Math.sin(Math.PI * u))) - 0.75) - ice;
      if (Math.floor(u) > son && u < n - 0.4) { son = Math.floor(u); vadi.push([q[0] + nx * e, q[1] + ny * e, nx, ny]); }
      return [q[0] + nx * e, q[1] + ny * e];
    });
    return { pts, vadi };
  }
  const ayna = (p, s) => p.map((q) => [q[0] * s, q[1]]);
  const gur = (x) => (Math.sin(x * 1.7) + Math.sin(x * 2.9 + 1) + Math.sin(x * 4.3 + 2)) / 3;

  /* iki panel: geniş ekranda yan yana, dar ekranda alt alta */
  const iki = (S, hA, a, b) => a + (S.dar ? G(0, hA, b) : G(360, 0, b));

  /* ---------- koronal baş kesiti (merkez x=0; y −143…170) ----------
     o: kitle 0–1, kay (lateral), tent, inis, bos (sulkus/ventrikül boşalması), kap (kraniyektomi), su (beyin hacmi), renk: [sol, sağ] 'soluk'|'dolgun', vent */
  const bellek = new Map();
  const IC = [[0, -130], [45, -126], [86, -106], [113, -68], [120, -20], [112, 26], [92, 62], [62, 92], [34, 106], [16, 112]];
  const DIS = [[0, -143], [49, -139], [95, -117], [125, -75], [133, -20], [124, 32], [102, 72], [70, 103], [40, 118], [24, 124]];
  function beyin(o = {}) {
    const z = { kitle: 0, kay: 0, tent: 0, inis: 0, bos: 0, kap: 0, su: 0, vent: 1, renk: [], ...o }, an = JSON.stringify(z);
    if (bellek.has(an)) return bellek.get(an);
    let s = '';
    const ic = ornek(IC, 8), dis = ornek(DIS, 8);
    // deri
    s += yol(dd([...ayna(dis.filter((q) => q[1] < 100), -1).reverse().map((q) => [q[0] * 1.065, q[1] * 1.055 - 1]), ...dis.filter((q) => q[1] < 100).map((q) => [q[0] * 1.065, q[1] * 1.055 - 1])], true), 'deri');
    // BOS zemini + spinal kanal
    s += yol(dd([...ic, [14, 130], [13, 168], [-13, 168], [-14, 130], ...ayna(ic, -1).reverse()], true), 'bos');
    // kemik
    [-1, 1].forEach((yan) => {
      const a = ayna(ic, yan), b = ayna(dis, yan), n = a.length;
      const parca = (i, j) => yol(dd([...b.slice(i, j), ...a.slice(i, j).reverse()], true), 'hueso');
      if (yan < 0 && z.kap) {
        s += parca(0, 11) + parca(31, n);
        s += G(-34 * z.kap, -22 * z.kap, parca(11, 31));
      } else s += parca(0, n);
      s += yol(dd([[yan * 15, 112], [yan * 24, 122], [yan * 21, 168], [yan * 13, 168], [yan * 14, 130]], true), 'hueso');
    });
    const A = z.kay, B = z.tent, C = z.inis;
    // serebellum
    [-1, 1].forEach((yan) => {
      const t = C * 34;
      const p = [[20, 20], [50, 28], [82, 44], [79, 70], [52, 89], [30, 98], [lerp(21, 13, C), lerp(98, 104, C) + t * 0.55], [lerp(15, 10, C), lerp(88, 100, C) + t], [18, 60]];
      const q = ornek(ayna(p, yan), 6, true);
      s += yol(dd(q, true), 'kok');
      for (let k = 1; k <= 5; k++) s += yol(dd(q.map((v) => [lerp(v[0], yan * 22, k * 0.16), lerp(v[1], 58, k * 0.16)]), true), 'folya');
    });
    // beyin sapı
    const kx = (y) => 9 * B * Math.exp(-(((y - 2) / 34) ** 2)), ky = 7 * B + 6 * C;
    const sap = [[17, -10], [lerp(19, 15, B), 8], [25, 28], [23, 46], [14, 66], [11, 90], [8, 112], [7, 168]];
    const sagS = ornek(sap, 8).map((q) => [q[0] + kx(q[1]), q[1] < 160 ? q[1] + ky * 0.6 : q[1]]);
    const solS = ornek(ayna(sap, -1), 8).map((q) => [q[0] + kx(q[1]) * 1.25, q[1] < 160 ? q[1] + ky * 0.6 : q[1]]);
    s += yol(dd([...sagS, ...solS.reverse()], true), 'kok');
    // dördüncü ventrikül + kanal
    const v4 = 1 - 0.45 * C;
    s += yol(dd([[kx(-2), -4], [kx(16), 16], [kx(34) * 0.7, 38]]), 'bosc', `stroke-width:${f(Math.max(1, 3.4 * (1 - 0.8 * B)))}`);
    s += yol(egri([[0, 36], [8 * v4, 48], [0, 64], [-8 * v4, 48]], true), 'vent');
    s += yol(dd([[0, 64], [0, 110]]), 'bosc', 'stroke-width:1.6');
    // hemisferler
    [-1, 1].forEach((yan) => {
      const sol = yan < 0, kr = sol ? z.kap * 11 : 0, si = z.su * 3 + z.bos * 2.5;
      const dk = [[5, -117], [40, -119 - kr * 0.4], [78 + kr * 0.8, -99 - kr], [103 + kr, -62 - kr * 0.3], [110 + kr * 0.3, -20], [101, 14], [73, 18], [46, 8]];
      const unk = sol ? [lerp(30, 12, B) - A * 2, lerp(4, 27, B)] : [30 + 4 * A, 4];
      const mx = sol ? -A * 20 : A * 20 + 5; // orta hat yüzeyinin yeri (yan işaretiyle)
      const med = [unk, [sol ? lerp(26, 14, B) : 28 + 5 * A, -8], [12 + (sol ? -A * 16 : A * 16), -14], [5 + mx * (sol ? 1 : 0.8), -20], [5 + mx * (sol ? 1 : 0.8), -38], [5, -50], [5, -84], [5, -117]];
      const mrk = [yan * 48, -46], cls = z.renk[sol ? 0 : 1];
      const d1 = girus(ayna(dk, yan).map((q) => [q[0] + (Math.abs(q[0]) > 60 ? yan * si * 0.6 : 0), q[1]]), 11, 6 + 2 * (1 - z.bos), mrk);
      const m = ornek(ayna(med, yan), 6);
      s += `<g>${yol(dd([...d1.pts, ...m], true), 'gris', cls ? `fill:color-mix(in srgb,var(--${cls === 'soluk' ? 'c-clin' : 'crit'}) ${cls === 'soluk' ? 48 : 58}%,var(--paper))` : '')}`;
      const d2 = girus(ayna(dk, yan), 11, 13, mrk, 8);
      const mi = m.slice(3, -2).map((q) => [q[0] + yan * 7, q[1] + (q[1] > -20 ? -6 : 0)]);
      s += yol(dd([...d2.pts, ...mi], true), 'ak', cls ? `fill:color-mix(in srgb,var(--${cls === 'soluk' ? 'c-clin' : 'crit'}) ${cls === 'soluk' ? 22 : 24}%,var(--paper))` : '');
      d1.vadi.forEach((v) => { s += yol(dd([[v[0], v[1]], [v[0] - v[2] * 7 + v[3] * 1.5, v[1] - v[3] * 7], [v[0] - v[2] * 13, v[1] - v[3] * 13]]), 'bosc', `stroke-width:${f(lerp(3, 1.1, Math.max(z.bos, z.su)))}`); });
      // Sylvius yarığı, çekirdekler
      s += yol(egri(ayna([[108, -20], [88, -25], [72, -22], [62, -9]], yan)), 'bosc', `stroke-width:${f(lerp(4, 1.6, Math.max(z.bos, z.su)))}`);
      const cx = sol ? A * 15 : A * 15;
      s += elips(yan * 47 + cx * 0.5, -20, 9, 14, 'kok', '', yan * -22) + elips(yan * 18 + cx, -20, 10, 8.5, 'kok');
      s += '</g>';
    });
    // korpus kallozum
    s += yol(egri([[-34 + 12 * A, -50], [-14 + 18 * A, -44], [8 + 16 * A, -42 + 2 * A], [34 + 9 * A, -50]]), 'ak', 'fill:none;stroke:color-mix(in srgb,var(--yb07a-doku) 15%,var(--paper));stroke-width:8');
    // yan ventriküller, Monro, üçüncü ventrikül
    const V = [[4, -35], [18, -42], [35, -47], [42, -40], [32, -33], [18, -29], [7, -27]];
    const vS = [-1, 1].map((yan) => { const k = z.vent * (1 - 0.2 * z.bos) * (yan < 0 ? 1 - 0.55 * A : 1 + 0.3 * A * (z.kitle ? 1 : 0)); const mx = 20, my = -36; return ayna(V.map((q) => [mx + (q[0] - mx) * lerp(1, k, 0.5), my + (q[1] - my) * k]), yan).map((q) => [q[0] + A * (yan < 0 ? 17 : 13), q[1] + 1]); });
    const x3 = 17 * A, w3 = Math.max(0.8, 2.8 * (1 - 0.65 * Math.max(A, B)) * Math.min(1, z.vent));
    [0, 1].forEach((k) => { const yan = k ? 1 : -1, mw = yan < 0 ? Math.max(0.6, 3 * (1 - 0.85 * A)) : 2.6; s += yol(dd([[vS[k][6][0], vS[k][6][1] - 2], [x3 + yan, -22]]), 'bosc', `stroke-width:${f(mw)};stroke:color-mix(in srgb,var(--c-basic) 75%,var(--paper))`); });
    s += yol(egri([[x3, -26], [x3 + w3, -16], [lerp(x3, kx(-4), 0.6), -3], [x3 - w3, -16]], true), 'vent');
    vS.forEach((p) => { s += yol(egri(p, true), 'vent'); });
    // falks, tentorium, sagital sinüs, köprü venler
    s += yol(dd([[0, -129], [0, -50]]), 'dura', 'stroke-width:3');
    [-1, 1].forEach((yan) => { s += yol(egri(ayna([[113, 28], [84, 31], [52, 22], [24, 12]], yan)), 'dura', 'stroke-width:3'); });
    [-1, 1].forEach((yan) => { s += yol(egri([[yan * 31, -114], [yan * 20, -126], [yan * 5, -126]]), 'ven', `stroke-width:${f(yan < 0 ? lerp(4, 1.2, Math.max(A, z.su)) : 4)}`); });
    s += yol('M-8 -131L8 -131L0 -119Z', 'venb');
    // kitle
    if (z.kitle > 0.01) {
      const r = 6 + 29 * z.kitle, p = []; for (let i = 0; i < 12; i++) { const q = (i / 12) * 2 * Math.PI, e = r * (1 + 0.1 * Math.sin(i * 2.4)); p.push([-67 + 9 * A + e * 1.05 * Math.cos(q), -60 + e * 0.95 * Math.sin(q)]); }
      s += yol(egri(p, true), 'kitle') + yol(egri(p.map((q) => [lerp(q[0], -67 + 9 * A, 0.45), lerp(q[1], -62, 0.45)]), true), 'kitle', 'opacity:.55;stroke:none;fill:color-mix(in srgb,var(--crit) 40%,var(--ink))');
    }
    if (bellek.size > 300) bellek.clear();
    bellek.set(an, s);
    return s;
  }

  /* ---------- damar ---------- */
  const eri = (x, y, r = 5, a = 0) => elips(x, y, r, r * 0.62, 'eri', '', a) + elips(x, y, r * 0.5, r * 0.24, 'eri', 'stroke:none;fill:color-mix(in srgb,var(--crit) 60%,var(--paper))', a);
  function enine(x, y, r, w = 8, t = 0) { // arteriyol enine kesiti, r = lümen yarıçapı
    const W = w * Math.sqrt(22 / Math.max(8, r)), n = 26, p = [];
    for (let i = 0; i < 52; i++) { const a = (i / 52) * 2 * Math.PI, e = r - Math.max(0, (20 - r) * 0.16) * (1 + Math.sin((i / 52) * 2 * Math.PI * 13)); p.push([x + e * Math.cos(a), y + e * Math.sin(a)]); }
    let s = cember(x, y, r + W + 2.5, 'duvar', 'opacity:.35') + cember(x, y, r + W, 'duvar');
    for (let i = 0; i < n; i++) { const a = (i / n) * 360; s += elips(x + (r + W / 2) * Math.cos((a * Math.PI) / 180), y + (r + W / 2) * Math.sin((a * Math.PI) / 180), 3.4, 1.2, 'duz', '', a + 90); }
    s += yol(dd(p, true), 'lumen');
    const m = r > 17 ? 6 : r > 11 ? 4 : 2;
    for (let i = 0; i < m; i++) { const a = i * 2.4 + t * 0.35; s += eri(x + r * 0.55 * Math.cos(a) * (i ? 1 : 0.1), y + r * 0.55 * Math.sin(a) * (i ? 1 : 0.1), Math.min(5, r * 0.3), i * 47); }
    return s;
  }
  function boyuna(x, y, w, r, t, o = {}) { // boyuna kesit; r yarıçap ya da (u)=>yarıçap
    const rf = typeof r === 'function' ? r : () => r, d = o.duvar || 7, N = 30, u = [...Array(N + 1).keys()].map((i) => i / N);
    const ust = (e) => u.map((k) => [x + k * w, y - rf(k) - e]), alt = (e) => u.map((k) => [x + k * w, y + rf(k) + e]).reverse();
    let s = yol(dd([...ust(d), ...alt(d)], true), o.ven ? 'venb' : 'duvar') + yol(dd([...ust(0), ...alt(0)], true), 'lumen', o.ven ? 'fill:color-mix(in srgb,var(--c-clin) 20%,var(--paper))' : '');
    if (!o.ven) for (let k = 0; k < w / 14; k++) { const q = (k + 0.5) / (w / 14), R = rf(q) + d / 2; s += elips(x + q * w, y - R, 4, 1.4, 'duz') + elips(x + q * w, y + R, 4, 1.4, 'duz'); }
    const n = o.n || 8;
    for (let i = 0; i < n; i++) { const q = (((t || 0) * (o.hiz ?? 0.25) + i / n) % 1 + 1) % 1; s += eri(x + 6 + q * (w - 12), y + (rf(q) - 5) * 0.8 * Math.sin(i * 2.3 + 1) * (rf(q) > 5 ? 1 : 0), Math.min(5, rf(q) * 0.6), i * 31); }
    return s;
  }
  const iris = (x, y, r, pr) => cember(x, y, r, 'iris') + [...Array(18).keys()].map((i) => { const a = (i / 18) * 2 * Math.PI; return yol(dd([[x + (pr + 1) * Math.cos(a), y + (pr + 1) * Math.sin(a)], [x + (r - 1.5) * Math.cos(a), y + (r - 1.5) * Math.sin(a)]]), 'fina', 'stroke:color-mix(in srgb,var(--c-basic) 45%,black);opacity:.55;stroke-width:.8'); }).join('') + cember(x, y, pr, 'pupil') + cember(x - r * 0.28, y - r * 0.3, r * 0.13, 'pupil', 'fill:white');
  /* göz: ac = kapak açıklığı 0–1 */
  function goz(x, y, w, ac, pr) {
    const h = w * 0.36, u = [[-w, 0], [-w * 0.5, -h * 0.85 * ac + h * 0.18 * (1 - ac)], [0, -h * ac + h * 0.3 * (1 - ac)], [w * 0.5, -h * 0.85 * ac + h * 0.18 * (1 - ac)], [w, 0]], a = [[w, 0], [w * 0.5, h * 0.62], [0, h * 0.8], [-w * 0.5, h * 0.62], [-w, 0]];
    const id = `yb07a-g${Math.round(x)}-${Math.round(y)}-${Math.round(w)}`;
    const acik = dd([...ornek(u), ...ornek(a)], true), tam = dd([...ornek([[-w, 0], [-w * 0.55, -h * 0.95], [0, -h * 1.3], [w * 0.55, -h * 0.95], [w, 0]]), ...ornek(a)], true);
    let s = yol(tam, 'deri') + `<clipPath id="${id}"><path d="${acik}"/></clipPath><g clip-path="url(#${id})">${yol(tam, 'sklera')}${iris(0, -h * 0.1, h * 0.84, pr || h * 0.32)}</g>` + yol(acik, 'fina', 'stroke:var(--ink);stroke-width:2');
    for (let i = 0; i < 9; i++) { const q = ornek(u, 4)[3 + i] || [0, 0], e = ac > 0.2 ? -1 : 0.9; s += yol(dd([q, [q[0] * 1.07, q[1] + e * 7]]), 'fina', 'stroke:var(--ink);stroke-width:1.5'); }
    return G(x, y, s);
  }
  const akcigerSekli = (yan, g = 1) => egri(ayna([[9, -30], [20, -46], [36, -40], [49, -8], [54, 28 * g], [46, 41 * g], [26, 33 * g], [12, 37 * g], [13, 12], [8, -8]], yan), true);

  /* yatay ölçek: normal bant + işaret */
  function olcek(S, x, y, w, o) {
    const X = (v) => x + (clamp(v, o.min, o.max) - o.min) / (o.max - o.min) * w;
    let s = `<rect x="${x}" y="${y}" width="${w}" height="16" rx="8" class="yb07a-yuva"/>`;
    (o.bant || []).forEach((b) => { s += `<rect x="${f(X(b[0]))}" y="${y + 1}" width="${f(X(b[1]) - X(b[0]))}" height="14" rx="3" style="fill:${S.renk(b[2])};opacity:${b[3] || 0.55}"/>`; });
    (o.isaret || []).forEach((v) => { s += S.cizgi([[X(v), y + 16], [X(v), y + 21]], { w: 1.2, renk: 'muted' }) + S.t(X(v), y + 34, String(v), { a: 'middle', c: 'k m' }); });
    if (o.deger != null) { const q = X(o.deger); s += `<path d="M${f(q)} ${y + 12}L${f(q - 7)} ${y - 5}L${f(q + 7)} ${y - 5}Z" style="fill:${S.renk(o.renk || 'ink')};stroke:var(--paper);stroke-width:1.5"/>`; }
    return s;
  }
  /* dikey manometre */
  function manometre(S, x, y, h, u, o) {
    const g = 26, yy = y + h - 4 - u * (h - 10);
    return `<rect x="${x}" y="${y}" width="${g}" height="${h}" rx="12" class="yb07a-cam"/><path d="M${x + 4} ${f(yy)}Q${x + g / 2} ${f(yy + 4)} ${x + g - 4} ${f(yy)}V${y + h - 10}Q${x + g - 4} ${y + h - 4} ${x + g / 2} ${y + h - 4}Q${x + 4} ${y + h - 4} ${x + 4} ${y + h - 10}Z" style="fill:${S.renk(o.renk)};opacity:.75"/>`
      + [...Array(7).keys()].map((i) => S.cizgi([[x + g - 8, y + 14 + i * (h - 28) / 6], [x + g - 2, y + 14 + i * (h - 28) / 6]], { w: 1, renk: 'muted' })).join('') + S.t(x + g / 2, y + h + 18, o.ad, { a: 'middle', c: 'b k' });
  }

  /* ========== 1. Herniasyon ========== */
  VIZ.yb07a_herni = (el) => {
    const fP = (x) => 0.05 + 0.92 * (Math.exp(4.3 * x) - 1) / (Math.exp(4.3) - 1);
    return SEKIL.sahne(el, { baslik: 'Masa en crecimiento en un corte coronal de la cabeza y curva de elastancia intracraneal', vb: [720, 360], vbDar: [360, 710], hareket: true,
      param: [{ id: 'v', ad: 'Volumen de la masa (relativo)', min: 0, max: 100, adim: 1, deger: 25 }],
      ciz: (S, t, p) => {
        const v = p.v, o = { kitle: +(v / 100).toFixed(2), bos: +bol(v, 0, 35).toFixed(2), kay: +bol(v, 30, 62).toFixed(2), tent: +bol(v, 58, 85).toFixed(2), inis: +bol(v, 82, 100).toFixed(2) };
        const cx = 180, cy = 162, et = (x, y, ad, hx, hy, a) => S.cizgi([[a ? x - 22 : x + 22, y + (y < 100 ? 5 : -14)], [cx + hx, cy + hy]], { w: 1.2, renk: 'ink' }) + S.daire(cx + hx, cy + hy, 2.4, { dolgu: 'ink', renk: 'paper', w: 1 }) + S.t(x, y, ad, { c: 'b k', a: a ? 'end' : undefined });
        let a = G(cx, cy, beyin(o));
        if (v < 62) a += S.akis([[cx + 17 * o.kay, cy - 20], [cx, cy + 10], [cx, cy + 48], [cx + 1, cy + 100], [cx + 11, cy + 118], [cx + 11, cy + 164]], t, { renk: 'basic', n: 7, r: 3, hiz: 0.22 * (1 - o.kay * 0.8) + 0.03 });
        if (o.kay > 0.2) a += S.ok([[cx - 30, cy - 82], [cx - 8, cy - 43], [cx + 22 + 6 * o.kay, cy - 38]], { renk: 'crit', w: 3 });
        if (o.tent > 0.2) a += S.ok([[cx - 42, cy - 6], [cx - 25, cy + 4], [cx - 13, cy + 30]], { renk: 'crit', w: 3 });
        if (o.inis > 0.2) a += S.ok([[cx - 34, cy + 76], [cx - 16, cy + 98], [cx - 11, cy + 138]], { renk: 'crit', w: 3 });
        a += et(4, 16, 'Hoz del cerebro', 0, -100) + et(356, 16, 'Agujero de Monro', 5 + 16 * o.kay, -26, 1) + et(4, 272, 'Tentorio', -78, 31) + et(356, 272, '4.º ventrículo', 2, 50, 1) + et(4, 320, 'Agujero magno', -15, 113) + (v > 4 ? S.t(cx - 67 + 9 * o.kay, cy - 54, 'Masa', { a: 'middle', c: 'b k' }) : '');
        // eğri
        const X = (u) => 46 + u * 290, Yy = (u) => 220 - u * 186, pts = [...Array(61).keys()].map((i) => [X(i / 60), Yy(fP(i / 60))]);
        let b = S.cizgi([[46, 22], [46, 220], [342, 220]], { w: 1.8, renk: 'muted' });
        [[0.12, 0.3, 'ΔV₁', 'ΔP₁', 'ok'], [0.76, 0.94, 'ΔV₂', 'ΔP₂', 'crit']].forEach((q) => {
          b += `<path d="${dd([[X(q[0]), 220], [X(q[0]), Yy(fP(q[0]))], ...pts.filter((r) => r[0] > X(q[0]) && r[0] < X(q[1])), [X(q[1]), Yy(fP(q[1]))], [X(q[1]), 220]], true)}" style="fill:${S.renk(q[4] + '-soft')}"/>`;
          [0, 1].forEach((i) => { b += S.cizgi([[46, Yy(fP(q[i]))], [X(q[i]), Yy(fP(q[i]))]], { renk: q[4], w: 1.2, kesik: true }); });
          b += S.cizgi([[42, Yy(fP(q[0]))], [42, Yy(fP(q[1]))]], { renk: q[4], w: 5 }) + S.t(36, (Yy(fP(q[0])) + Yy(fP(q[1]))) / 2 + (q[4] === 'ok' ? -2 : 5), q[3], { a: 'end', c: 'b k', renk: q[4] });
          b += S.cizgi([[X(q[0]), 220], [X(q[1]), 220]], { renk: q[4], w: 5 }) + S.t((X(q[0]) + X(q[1])) / 2, 238, q[2], { a: 'middle', c: 'b k', renk: q[4] });
        });
        b += S.cizgi(pts, { renk: 'accent', w: 3.5 }) + S.daire(X(v / 100), Yy(fP(v / 100)), 8, { dolgu: 'accent', renk: 'paper', w: 2.5 });
        b += S.t(54, 18, 'Presión intracraneal', { c: 'k' }) + S.t(340, 258, 'Volumen intracraneal', { a: 'end', c: 'k' });
        const p1 = lerp(lerp(7, 15.5, o.tent), 15.5, o.inis), p2 = lerp(7, 15.5, o.inis);
        b += iris(130, 306, 21, p1) + iris(250, 306, 21, p2) + S.t(130, 346, 'Lado de la masa', { a: 'middle', c: 'k' }) + S.t(250, 346, 'Pupila contralateral', { a: 'middle', c: 'k' });
        return iki(S, 345, a, b);
      },
      metin: (p) => (p.v < 35 ? `<b>Compensación.</b> El desplazamiento del LCR hacia el canal espinal compensa un pequeño aumento de volumen; la presión sube poco (ΔV₁ → ΔP₁). ${K(1112)}`
        : p.v < 60 ? `<b>Desplazamiento lateral.</b> El tejido es empujado bajo la hoz hacia el lado contrario, el agujero de Monro puede obstruirse y la salida de LCR se altera. En las venas puente comprimidas el flujo disminuye; el aumento de presión se hace mayor y más prolongado. ${K(1112)}`
          : p.v < 85 ? `<b>Herniación tentorial.</b> El tercer ventrículo y el acueducto se obstruyen y el mesencéfalo se comprime: dilatación pupilar unilateral, parálisis del mismo lado que la masa (Kernohan) o del lado contrario, anomalía respiratoria. ${K(1112)}`
            : `<b>Descenso cerebeloso.</b> El tronco encefálico se comprime en el agujero magno: ambas pupilas fijas, taquicardia o bradicardia, hipertensión sistémica. El mismo aumento de volumen (ΔV₂) produce ahora un aumento muy grande de la presión (ΔP₂). ${K(1112)}`) });
  };

  /* ========== 2. SKA eğrileri ========== */
  VIZ.yb07a_ska = (el) => {
    const N = { o2: [[12, 90], [25, 72], [38, 60], [50, 54], [60, 52], [90, 51], [130, 51]], co2: [[10, 23], [25, 31], [40, 50], [50, 70], [60, 88], [68, 95], [78, 98]], oab: [[10, 12], [30, 31], [45, 47], [56, 50], [100, 50], [144, 50], [156, 55], [174, 80], [190, 108]] };
    const ad = { o2: 'PaO₂', co2: 'PaCO₂', oab: 'PAM' }, rk = { o2: 'basic', co2: 'crit', oab: 'ok' };
    const hz = {}; Object.keys(N).forEach((k) => { hz[k] = ornek(N[k], 12); });
    const F = (k, x) => { const p = hz[k]; if (x < p[0][0] || x > p[p.length - 1][0]) return NaN; for (let i = 1; i < p.length; i++) if (x <= p[i][0]) return lerp(p[i - 1][1], p[i][1], (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0] || 1)); return p[p.length - 1][1]; };
    const kel = (p) => clamp(p.b, N[p.s][0][0], N[p.s][N[p.s].length - 1][0]);
    const cap = (p) => { const x = kel(p); if (p.s === 'oab') return x < 50 ? 25 : x <= 150 ? lerp(25, 11, (x - 50) / 100) : lerp(11, 23, (x - 150) / 40); return clamp(16 * (F(p.s, x) / 50) ** 0.75, 9, 26); };
    const egriler = [];
    ['o2', 'co2', 'oab'].forEach((k) => { egriler.push({ f: (x) => F(k, x), renk: rk[k], w: 1.6, kesik: true, goster: (p) => p.s !== k }, { f: (x) => F(k, x), renk: rk[k], w: 4.5, goster: (p) => p.s === k }); });
    return SEKIL.grafik(el, { baslik: 'Flujo sanguíneo cerebral según la PaO₂, la PaCO₂ y la presión arterial media', vb: [640, 420], vbDar: [380, 440],
      x: { min: 0, max: 200, ad: 'Presión (mmHg)', adimlar: [0, 50, 100, 150, 200] }, y: { min: 0, max: 200, ad: 'FSC (mL/100 g/min)', adimlar: [0, 20, 40, 60, 80, 100, 120, 140] },
      secenek: { id: 's', ad: 'Variable', liste: [{ d: 'o2', ad: 'PaO₂' }, { d: 'co2', ad: 'PaCO₂' }, { d: 'oab', ad: 'PAM' }] },
      param: [{ id: 'b', ad: 'Valor', min: 10, max: 190, adim: 1, deger: 60, birim: 'mmHg' }], egriler,
      noktalar: (p) => [{ x: kel(p), y: F(p.s, kel(p)), renk: rk[p.s] }],
      ek: (S, p, X, Yy) => {
        const r = cap(p), y = Yy(171), hiz = F(p.s, kel(p)) / 50;
        return enine(X(28), y, r) + boyuna(X(62), y, X(196) - X(62), r, 1.3, { n: Math.round(4 + 4 * hiz) }) + S.ok([[X(112), y], [X(112) + 16 + 26 * hiz, y]], { w: 3.5, renk: 'ink' })
          + S.t(X(28), Yy(82), 'PaO₂', { c: 'b', renk: 'basic' }) + S.t(X(82), Yy(98), 'PaCO₂', { c: 'b', renk: 'crit' }) + S.t(X(183), Yy(112), 'PAM', { c: 'b', a: 'end', renk: 'ok' });
      },
      okuma: (p) => { const x = kel(p), v = Math.round(F(p.s, x)), bas = `<b>${ad[p.s]} ${x} mmHg → FSC aprox. ${v} mL/100 g/min.</b> `;
        const sinir = x !== p.b ? `El valor seleccionado está fuera del gráfico. El extremo más cercano es ${x} mmHg. ` : '';
        return bas + sinir + (p.s === 'o2' ? `Cuando baja la PaO₂, la arteriola se dilata y el flujo aumenta; con una PaO₂ suficiente la curva es casi plana. ${K('1112–1113')}` : p.s === 'co2' ? `Cuando sube la PaCO₂, la arteriola se dilata y el flujo aumenta; cuando baja, la arteriola se contrae. ${K('1112–1113')}` : `En la figura, la meseta de autorregulación abarca aproximadamente 50–150 mmHg: al subir la presión la arteriola se contrae y el flujo se mantiene constante. Fuera de la meseta, el flujo sigue a la presión. ${K('1112–1113')}`); } });
  };

  /* ========== 3. Kısır döngüler ========== */
  VIZ.yb07a_dongu = (el) => {
    const gosterge = (S, u) => { const a = lerp(-120, 120, u) * Math.PI / 180, yay = (a1, a2) => [...Array(13).keys()].map((i) => { const q = lerp(a1, a2, i / 12) * Math.PI / 180; return [21 * Math.sin(q), -21 * Math.cos(q)]; });
      return cember(0, 0, 29, 'dispositivo') + S.cizgi(yay(-120, 20), { renk: 'ok', w: 5 }) + S.cizgi(yay(20, 70), { renk: 'warn', w: 5 }) + S.cizgi(yay(70, 120), { renk: 'crit', w: 5 }) + S.cizgi([[0, 0], [19 * Math.sin(a), -19 * Math.cos(a)]], { w: 3 }) + S.daire(0, 0, 3.5, { dolgu: 'ink' }); };
    const ikon = {
      bilinc: (S, u) => goz(0, 2, 26, lerp(1, 0.12, u), 4),
      yol: (S, u, t, kir) => { // faringeal hava yolu: önde dil, arkada farinks duvarı
        const d = lerp(2, 12, kir ? 0.15 : u);
        return yol(egri([[-27, -16], [-12, -22], [0 + d * 0.5, -12], [1 + d, 4], [-5, 17], [-24, 20]], true), 'akc') + yol(egri([[17, -28], [15, -8], [16, 10], [13, 28]]), 'fina', 'stroke:color-mix(in srgb,var(--crit) 60%,var(--ink));stroke-width:6')
          + (kir ? yol(egri([[-30, -24], [-6, -26], [8, -14], [9, 8], [7, 29]]), 'fina', 'stroke:var(--c-basic);stroke-width:7') + yol(egri([[-30, -24], [-6, -26], [8, -14], [9, 8], [7, 29]]), 'fina', 'stroke:var(--paper);stroke-width:3.4') : S.akis([[8 + d * 0.3, -30], [9 + d * 0.4, 0], [7, 28]], t, { renk: 'basic', n: u > 0.8 ? 1 : 3, r: 2.4, hiz: lerp(0.8, 0.1, u) })); },
      akc: (S, u, t) => { const g = 1 + 0.06 * Math.sin(t * lerp(2.2, 0.8, u)); return G(0, 3, yol('M-3 -58V-30L-12 -20M3 -58V-30L12 -20', 'fina', 'stroke:var(--ink);stroke-width:3;fill:none') + yol(akcigerSekli(-1, g), 'akc', `fill:color-mix(in srgb,var(--${u > 0.5 ? 'c-clin' : 'crit'}) 34%,var(--paper))`) + yol(akcigerSekli(1, g), 'akc', `fill:color-mix(in srgb,var(--${u > 0.5 ? 'c-clin' : 'crit'}) 34%,var(--paper))`), 0.54); },
      dam: (S, u, t) => enine(0, 0, lerp(9, 21, u), 6, t),
      ikb: (S, u) => gosterge(S, lerp(0.3, 0.95, u)),
      spb: (S, u, t) => boyuna(-30, 0, 60, (q) => lerp(13, 13 - 9 * Math.sin(Math.PI * q), u), t, { n: Math.round(lerp(6, 3, u)), hiz: lerp(0.5, 0.12, u), duvar: 5 }),
      hipo: (S, u, t) => { const p = [...Array(61).keys()].map((i) => { const q = (i / 24 + t * 0.6) % 1, h = q < 0.15 ? q / 0.15 : Math.exp(-(q - 0.15) * 2.6) + (q > 0.4 && q < 0.5 ? 0.12 : 0); return [-27 + i * 0.9, lerp(12, 19, u) - h * lerp(28, 11, u)]; }); return `<rect x="-30" y="-24" width="60" height="48" rx="6" class="yb07a-cihaz"/>` + S.cizgi(p, { renk: 'crit', w: 2.2 }); },
      hacim: (S, u, t) => enine(-15, 0, lerp(6, 11, u), 4, t) + enine(13, -12, lerp(5, 9, u), 3.5, t) + enine(13, 14, lerp(5, 9, u), 3.5, t)
    };
    const SOL = [['bilinc', ['Conciencia ↓']], ['yol', ['Control de la', 'vía aérea ↓']], ['akc', ['PaCO₂ ↑', 'PaO₂ ↓']], ['dam', ['Arteriola', 'dilatada: VSC ↑']], ['ikb', ['PIC ↑']], ['spb', ['PPC ↓']]];
    const SOLK = [['bilinc', ['Conciencia ↓']], ['yol', ['Vía aérea', 'segura']], ['akc', ['PaCO₂ y PaO₂', 'conservadas']], ['dam', ['Arteriola', 'sin dilatación']], ['ikb', ['PIC']], ['spb', ['PPC conservada']]];
    const HEM = [['hipo', ['Hipotensión', 'sistémica']], ['dam', ['Vaso-', 'dilatación']], ['hacim', ['VSC ↑']], null, ['ikb', ['PIC ↑']], ['spb', ['PPC ↓']]];
    const HEMK = [['hipo', ['PAM', 'corregida']], ['dam', ['Arteriola', 'se contrae']], ['hacim', ['VSC normal']], null, ['ikb', ['PIC']], ['spb', ['PPC conservada']]];
    return SEKIL.sahne(el, { baslik: 'Círculos viciosos respiratorio y hemodinámico', vb: [720, 425], vbDar: [360, 475], hareket: true, sure: 24,
      secenek: { id: 's', ad: 'Ciclo', liste: [{ d: 's', ad: 'Respiratorio' }, { d: 'sk', ad: 'Vía aérea segura' }, { d: 'h', ad: 'Hemodinámico' }, { d: 'hk', ad: 'Presión corregida' }] },
      ciz: (S, t, p) => {
        const sol = p.s[0] === 's', kir = p.s.length > 1, L = sol ? (kir ? SOLK : SOL) : (kir ? HEMK : HEM);
        const u = kir ? clamp(0.8 - t / 4, 0, 0.8) : clamp(0.25 + t / 20, 0, 1);
        const P = S.dar ? [[180, 44], [292, 128], [292, 292], [180, 380], [68, 292], [68, 128]] : [[360, 46], [592, 122], [592, 282], [360, 345], [128, 282], [128, 122]];
        const C = S.dar ? [180, 224] : [360, 200], sira = [0, 1, 2, 3, 4, 5].filter((i) => L[i]);
        let s = G(C[0], C[1] + 2, beyin({ su: kir ? 0 : +(Math.round(u * 5) / 5).toFixed(1) }), S.dar ? 0.36 : 0.42);
        s += cember(C[0], C[1] - 3, 34, 'yuva', 'fill:var(--paper)') + enine(C[0], C[1] - 3, lerp(10, 23, u), 6, t);
        const ok = (i, j, o = {}) => { const a = P[i], b = P[j], mx = (a[0] + b[0]) / 2 + ((a[0] + b[0]) / 2 - C[0]) * 0.12, my = (a[1] + b[1]) / 2 + ((a[1] + b[1]) / 2 - C[1]) * 0.12, q = ornek([a, [mx, my], b], 14), L0 = q.length; const yy = S.dar && Math.abs(a[0] - b[0]) < 5 ? q.slice(Math.floor(L0 * (b[1] > a[1] ? 0.49 : 0.26)), Math.floor(L0 * (b[1] > a[1] ? 0.76 : 0.6))) : q.slice(Math.floor(L0 * (Math.abs(a[0] - b[0]) < 5 ? (b[1] > a[1] ? 0.52 : 0.28) : (S.dar ? 0.36 : 0.22))), Math.floor(L0 * (Math.abs(a[0] - b[0]) < 5 ? (b[1] > a[1] ? 0.74 : 0.5) : (S.dar ? 0.66 : 0.8)))); return yy.length > 1 ? S.ok(yy, { w: 3, renk: kir ? 'muted' : 'crit', soluk: kir, ...o }) + (kir ? '' : S.akis(yy, t, { renk: 'crit', n: 1, r: 4, hiz: 0.5 })) : ''; };
        if (sol) sira.forEach((i, k) => { if (!kir || k < 5) s += ok(i, sira[(k + 1) % 6]); });
        else {
          s += ok(0, 1) + ok(1, 2) + ok(4, 5);
          const a = P[2], b = P[4], q = ornek([[a[0] - 30, a[1] + 36], [C[0], (S.dar ? 400 : 345)], [b[0] + 30, b[1] + 48]], 12); s += S.ok(q, { w: 3, renk: kir ? 'muted' : 'crit', soluk: kir }) + (kir ? '' : S.akis(q, t, { renk: 'crit', n: 1, r: 4, hiz: 0.3 }));
          const g = [[P[5][0] + 38, P[5][1] - 4], [P[1][0] - 38, P[1][1] - 4]], g2 = S.dar ? [g[0], [g[0][0] + 26, g[0][1] + 6], [g[1][0] - 26, g[1][1] + 6], g[1]] : g; if (!kir) s += S.ok(g2, { w: 3, renk: kir ? 'muted' : 'crit', soluk: kir });
        }
        const et = kir ? -1 : sira[Math.floor(t / 1.2) % sira.length];
        sira.forEach((i) => { const uu = kir && L[i][0] === 'bilinc' ? 0.8 : u; s += G(P[i][0], P[i][1], cember(0, 0, 37, 'yuva', `fill:var(--paper);stroke:var(--${kir ? 'ok' : i === et ? 'crit' : 'line'});stroke-width:${i === et ? 3.5 : 2}`) + ikon[L[i][0]](S, uu, t, kir)) + S.t(P[i][0], P[i][1] + 53, !S.dar && i === 0 ? [L[i][1].join(' ')] : L[i][1], { a: 'middle', c: 'b k', lh: 15 }); });
        return s;
      },
      metin: (p) => ({ s: `<b>Círculo respiratorio.</b> La pérdida de conciencia altera el control de la vía aérea. La PaCO₂ sube y la PaO₂ baja; las arteriolas se dilatan, el VSC y la PIC aumentan, la PPC cae y la conciencia empeora aún más. ${K('1113–1114')}`,
        sk: `<b>Círculo roto.</b> Si se evitan la pérdida de la vía aérea, la hipoxia y la hipercapnia, no se desencadenan la dilatación arteriolar ni el aumento de la PIC. ${K(1113)}`,
        h: `<b>Círculo hemodinámico.</b> La hipotensión sistémica reduce la PPC; las arteriolas se dilatan para mantener el flujo, el VSC y la PIC aumentan y la PPC vuelve a caer. ${K('1113–1114')}`,
        hk: `<b>Círculo roto.</b> Cuando se mantienen el gasto cardiaco y la PPC, disminuye la necesidad de vasodilatación; el aumento del VSC y de la PIC no continúa. ${K(1113)}` })[p.s] });
  };

  /* ========== 4. Kan–beyin bariyeri ========== */
  VIZ.yb07a_kbb = (el) => {
    const SV = { ns: ['NaCl al 0,9%', 285], rl: ['lactato de Ringer', 257], je: ['Gelatina 4%', 271], al: ['Albúmina 4%', 266], ma: ['Manitol', null] };
    const noron = (x, y, k) => G(x, y, yol(egri([[-17, -6], [-30, -15], [-13, -13], [-4, -27], [2, -14], [20, -18], [14, -4], [32, 6], [12, 8], [4, 22], [-4, 10], [-24, 14]], true), 'hucre') + cember(0, -2, 5.5, 'cek'), k);
    const endo = (x, y, w, ust) => yol(`M${f(x)} ${f(y - 4)}Q${f(x + w * 0.3)} ${f(y - 5)} ${f(x + w * 0.5)} ${f(y - (ust ? 10 : 5))}Q${f(x + w * 0.7)} ${f(y - 5)} ${f(x + w)} ${f(y - 4)}L${f(x + w)} ${f(y + 4)}Q${f(x + w * 0.7)} ${f(y + 5)} ${f(x + w * 0.5)} ${f(y + (ust ? 5 : 10))}Q${f(x + w * 0.3)} ${f(y + 5)} ${f(x)} ${f(y + 4)}Z`, 'endo') + elips(x + w / 2, y + (ust ? -2 : 2), w * 0.16, 3.6, 'cek');
    const damla = (S, x, y, r, cls = 'vent') => yol(`M${f(x)} ${f(y - r * 1.5)}Q${f(x + r * 1.3)} ${f(y + r * 0.2)} ${f(x)} ${f(y + r)}Q${f(x - r * 1.3)} ${f(y + r * 0.2)} ${f(x)} ${f(y - r * 1.5)}Z`, cls);
    return SEKIL.sahne(el, { baslik: 'Paso de agua, iones y proteínas a través de los capilares del cerebro y del cuerpo', vb: [720, 492], vbDar: [360, 492], hareket: true,
      secenek: { id: 's', ad: 'Líquido administrado', liste: Object.keys(SV).map((k) => ({ d: k, ad: SV[k][0] })) },
      ciz: (S, t, p) => {
        const W = S.w, o = SV[p.s][1], yon = o == null ? -1 : o < 280 ? 1 : 0, g = o == null ? 0.8 : yon ? clamp((288 - o) / 31, 0.4, 1) : 0, ilerle = clamp(t / 4, 0, 1);
        const bx = 24, bw = W - 48, X = (v) => bx + (v - 250) / 50 * bw;
        let s = S.t(bx, 13, 'Osmolalidad medida (mOsm/kg)', { c: 'k' }) + olcek(S, bx, 46, bw, { min: 250, max: 300, bant: [[280, 300, 'ok', 0.5]], isaret: [250, 260, 270, 280, 300], deger: o == null ? null : o, renk: yon ? 'crit' : 'ok' });
        s += S.cizgi([[X(288), 43], [X(288), 65]], { w: 2.5, renk: 'ok' }) + S.t(X(289), 95, 'plasma 288', { a: 'middle', c: 'k', renk: 'ok' });
        if (o == null) s += S.ok([[X(289), 36], [W - 8, 36]], { w: 3, renk: 'clin' }) + S.t(X(287), 39, '↑ osmolalidad plasmática', { a: 'end', c: 'b k', renk: 'clin' });
        else s += S.t(clamp(X(o), 50, W - 40), 37, String(o), { a: 'middle', c: 'b', renk: yon ? 'crit' : 'ok' });
        const kap = (y0, beyinMi) => {
          const n = Math.round(W / 60), w = W / n, ys = y0 + 66, ya = y0 + 132, bos = beyinMi ? 0 : 9;
          let q = `<rect x="0" y="${y0 + 8}" width="${W}" height="182" rx="10" style="fill:${beyinMi ? 'color-mix(in srgb,var(--warn) 9%,var(--paper))' : 'color-mix(in srgb,var(--c-basic) 9%,var(--paper))'}"/><rect x="0" y="${ys}" width="${W}" height="${ya - ys}" style="fill:color-mix(in srgb,var(--crit) 15%,var(--paper))"/>`;
          const sis = beyinMi ? 1 + 0.3 * yon * g * ilerle : 1;
          if (beyinMi) for (let i = 0; i < n; i++) { q += noron(i * w + w * 0.5, y0 + 36, 0.82 * sis) + noron(i * w + w * 0.5, y0 + 166, 0.72 * sis); }
          else for (let i = 0; i < n; i++) q += yol(egri([[i * w + 4, y0 + 34], [i * w + w * 0.3, y0 + 24], [i * w + w * 0.6, y0 + 38], [i * w + w, y0 + 28]]), 'fina', 'stroke-width:2;opacity:.55') + yol(egri([[i * w + 2, y0 + 168], [i * w + w * 0.4, y0 + 158], [i * w + w * 0.7, y0 + 174], [i * w + w, y0 + 162]]), 'fina', 'stroke-width:2;opacity:.55');
          for (let i = 0; i < n; i++) { q += endo(i * w + bos / 2, ys, w - bos, true) + endo(i * w + bos / 2, ya, w - bos, false); if (beyinMi && i) q += [ys, ya].map((yy) => `<rect x="${f(i * w - 3)}" y="${yy - 6}" width="6" height="12" rx="1.5" style="fill:var(--ink)"/>`).join(''); }
          // protein ve iyonlar
          for (let i = 0; i < n; i++) { const x = ((i / n + t * 0.035) % 1) * W, y = ys + 33 + 10 * Math.sin(i * 2.1 + t * 0.6); q += yol(egri([[x - 10, y - 3], [x - 3, y - 9], [x + 6, y - 6], [x + 11, y + 1], [x + 4, y + 8], [x - 6, y + 6]], true), 'cek'); }
          for (let i = 0; i < n * 3; i++) {
            let x = ((i / (n * 3) + t * 0.05) % 1) * W, y = ys + 33 + 20 * Math.sin(t * 1.5 + i * 1.9);
            if (!beyinMi && i % 3 === 0) { const gx = (1 + (i / 3) % (n - 1)) * w, u = (t * 0.28 + i * 0.21) % 1, yn = i % 2 ? 1 : -1; x = gx + 5 * Math.sin(i) * (u < 0.3 ? 1 : 0.2); y = ys + 33 + yn * u * 74; }
            q += cember(x, y, 3.6, i % 2 ? 'vent' : 'hucre', i % 2 ? 'fill:var(--ok);stroke:var(--paper)' : 'fill:var(--warn);stroke:var(--paper)');
          }
          // su
          if (beyinMi && yon) for (let i = 0; i < n; i++) for (const yn of [-1, 1]) { const x = (i + 0.5 + (yn > 0 ? 0.2 : -0.22)) * w, u = (t * 0.45 + i * 0.37) % 1, uu = yon > 0 ? u : 1 - u, yy = yn < 0 ? ys : ya; q += S.ok(yon > 0 ? [[x, yy - yn * 18], [x, yy + yn * 24]] : [[x, yy + yn * 24], [x, yy - yn * 18]], { renk: 'basic', w: 1.6 + 1.8 * g }) + damla(S, x + 11, yy + yn * lerp(-16, 22, uu), 4); }
          return q;
        };
        s += G(0, 112, S.t(6, 2, 'Capilares cerebrales: uniones estrechas', { c: 'b' })) + G(0, 104, '<g transform="translate(0 8)">' + kap(0, true) + '</g>') + S.t(6, 318, 'Capilares del cuerpo: espacios entre células endoteliales', { c: 'b' }) + G(0, 314, kap(0, false).replace(/height="182"/, 'height="170"'));
        return s;
      },
      metin: (p) => { const o = SV[p.s][1];
        const b = p.s === 'ns' ? `<b>NaCl al 0,9%, 285 mOsm/kg.</b> Está dentro del intervalo plasmático (280–300); no se espera un desplazamiento neto de agua.` : p.s === 'ma' ? `<b>Manitol.</b> Eleva la osmolalidad plasmática y el agua pasa del tejido cerebral al vaso. Si la barrera está alterada, este beneficio cambia.` : `<b>${SV[p.s][0]}, ${o} mOsm/kg.</b> Está por debajo del intervalo plasmático; el agua entra en el cerebro según el gradiente osmolar. Una caída de solo 4–5 mOsm/kg ya aumenta el edema.`;
        return `${b} Como las uniones estrechas detienen los iones (puntos pequeños), la contribución oncótica de las proteínas en el cerebro es de solo 1 mOsm/kg. En el cuerpo los iones atraviesan los espacios entre células y las proteínas generan la fuerza osmótica. El número de partículas es cualitativo. ${K('1111, 1114–1115')}`; } });
  };

  /* ========== 5. Yatak başı (resim) ========== */
  VIZ.yb07a_yatak = (el) => SEKIL.cizim(el, { baslik: 'Cabecera de un paciente con lesión cerebral', giris: `Toque un número o un nombre. ${K('1115–1116, 1121–1122')}`,
    gorunumler: [{ ad: 'Cabecera', resim: '../img/yogun/07a-yatak.webp', en: 1024, boy: 683, noktalar: [
      { x: 159, y: 313, ad: 'Cabecera elevada', metin: `Para reducir la PIC se eleva la cabeza 30° y se evita la rotación. La elevación también puede disminuir la PAM; se monitoriza la PPC a la vez. ${K('1116, 1121')}` },
      { x: 328, y: 223, ad: 'Tubo endotraqueal', metin: `Si la GCS es 8 o menos, se necesita intubación. El objetivo de PaO₂ es superior a 80 mmHg; una PEEP de hasta 15 cmH₂O ha elevado la oxigenación tisular sin aumentar la PIC. ${K(1121)}` },
      { x: 373, y: 84, ad: 'Alimentación yeyunal transgástrica', metin: `Para reducir la neumonía asociada al ventilador se recomienda una sonda yeyunal transgástrica; empezar el primer día puede ser beneficioso. La punta de la sonda no se ve en la imagen. ${K('1115, 1122')}` },
      { x: 398, y: 271, ad: 'Sonda esofágica de temperatura', metin: `La temperatura central se monitoriza de forma continua con una sonda esofágica o vesical. El umbral de lesión térmica parece situarse en el intervalo de 39–40 °C. ${K(1115)}` },
      { x: 334, y: 285, ad: 'Parche de gel frío', metin: `Las almohadillas de gel o un dispositivo intravascular minimizan la desviación respecto a la temperatura objetivo. ${K(1115)}` },
      { x: 182, y: 221, ad: 'Transductor arterial a la altura del trago', metin: `PPC = PAM − PIC. El punto cero de la PAM es el trago de la oreja; el objetivo de PPC es de 60–70 mmHg. ${K(1116)}` },
      { x: 43, y: 142, ad: 'Cámara de drenaje ventricular', metin: `El catéter ventricular muestra la PIC global y permite el drenaje de LCR. ${K('1116, 1121')}` },
      { x: 778, y: 364, ad: 'Manguito neumático de pierna', metin: `En el TCE aislado, el 25% de los pacientes presenta trombosis venosa profunda. El momento de añadir heparina a la profilaxis mecánica se valora según el riesgo de progresión de la hemorragia. ${K(1122)}` }
    ] }] });

  /* ========== 6. GKS ========== */
  VIZ.yb07a_gks = (el) => {
    const M = ['Sin respuesta', 'Extensión anormal', 'Flexión anormal', 'Retirada al dolor', 'Localiza el dolor', 'Obedece órdenes'], V = ['Sin respuesta', 'Solo sonidos', 'Palabras inapropiadas', 'Desorientado', 'Comunicación normal'], E = ['Sin respuesta', 'Al dolor', 'A la voz', 'Espontánea'];
    const P = ['No hay movimiento en respuesta al dolor.', 'Brazos y piernas extendidos y rígidos, dedos de los pies hacia abajo, cabeza y cuello arqueados hacia atrás.', 'Brazos sobre el pecho, muñecas y dedos flexionados, puños cerrados, piernas extendidas.', 'El brazo se aleja del estímulo doloroso.', 'La mano va al punto doloroso.', 'El paciente se mueve a la orden.'];
    const wf = (g, d) => (g === 15 ? (d ? null : 1) : g >= 13 ? (d ? 3 : 2) : g >= 7 ? 4 : 5);
    return SEKIL.sahne(el, { baslik: 'Componentes de la GCS y grado WFNS', vb: [720, 400], vbDar: [360, 790],
      secenek: { id: 'd', ad: 'Déficit motor', liste: [{ d: 'y', ad: 'Sin déficit motor' }, { d: 'v', ad: 'Con déficit motor' }] },
      param: [{ id: 'm', ad: 'Motor', min: 1, max: 6, adim: 1, deger: 3 }, { id: 's', ad: 'Verbal', min: 1, max: 5, adim: 1, deger: 2 }, { id: 'g', ad: 'Ocular', min: 1, max: 4, adim: 1, deger: 2 }],
      ciz: (S, t, p) => {
        const g = p.m + p.s + p.g, d = p.d === 'v', w = wf(g, d), k = p.m - 1;
        let a = `<rect x="8" y="6" width="344" height="344" rx="12" class="yb07a-yuva" style="fill:white"/><svg x="10" y="8" width="340" height="340" viewBox="${(k % 3) * 512 + 4} ${Math.floor(k / 3) * 512 + 4} 504 504"><image href="../img/yogun/07a-postur.webp" width="1536" height="1024"/></svg>` + S.t(180, 376, `Motor ${p.m} · ${M[k]}`, { a: 'middle', c: 'b' });
        const ac = [0, 0.42, 0.8, 1][p.g - 1];
        let b = goz(88, 62, 50, ac, 6) + S.t(88, 122, [`Ocular ${p.g}`, E[p.g - 1]], { a: 'middle', c: 'b k' });
        if (p.g === 3) [1, 2, 3].forEach((i) => { b += yol(`M${f(148 + i * 6)} ${62 - i * 7}Q${f(155 + i * 9)} 62 ${f(148 + i * 6)} ${62 + i * 7}`, 'fina', 'stroke:var(--accent);stroke-width:2.5'); });
        if (p.g === 2) b += yol('M152 24L142 46L154 44L144 66', 'fina', 'stroke:var(--crit);stroke-width:3.5;stroke-linejoin:round');
        // konuşma balonu: düzenli satırdan sessizliğe
        b += yol('M196 18H336Q346 18 346 28V88Q346 98 336 98H236L214 114L219 98H206Q196 98 196 88V28Q196 18 206 18Z', 'dispositivo', 'fill:var(--paper)');
        if (p.s >= 3) { const L = p.s === 5 ? [[210, 120], [210, 110], [210, 62]] : p.s === 4 ? [[210, 34, 40, 250, 22, -6, 278, 50], [210, 26, 6, 242, 52], [222, 30, -5, 262, 40]] : [[212, 22], [262, 16], [236, 30]];
          L.forEach((q, i) => { const y = 38 + i * 19; if (p.s === 5) b += S.cizgi([[q[0], y], [q[0] + q[1], y]], { w: 5, renk: 'basic' }); else if (p.s === 4) [[0, 34, -3], [42, 24, 5], [74, 40, -4]].forEach((z, j) => { b += S.cizgi([[210 + z[0] + i * 4, y + z[2] * (i % 2 ? -1 : 1)], [210 + z[0] + z[1] + i * 2, y - z[2] * (j % 2 ? 1 : -1)]], { w: 5, renk: 'warn' }); }); else b += S.cizgi([[q[0], y], [q[0] + q[1], y]], { w: 5, renk: 'crit' }); }); }
        else if (p.s === 2) b += S.cizgi([...Array(50).keys()].map((i) => [212 + i * 2.5, 58 + 14 * Math.sin(i * 0.55) * Math.sin(i / 49 * Math.PI)]), { w: 3, renk: 'crit' });
        b += S.t(270, 130, [`Verbal ${p.s}`, V[p.s - 1]], { a: 'middle', c: 'b k' });
        b += olcek(S, 16, 200, 328, { min: 2, max: 15.5, bant: [[2, 8.5, 'crit'], [8.5, 12.5, 'warn'], [12.5, 15.5, 'ok']], isaret: [3, 8, 9, 12, 13, 15], deger: g });
        b += `<g class="yb07a-buyuk">${S.t(16, 188, String(g), { renk: g <= 8 ? 'crit' : g <= 12 ? 'warn' : 'ok' })}</g>` + S.t(56, 186, 'GCS total', { c: 'k' });
        b += S.t(91, 254, 'grave', { a: 'middle', c: 'b k', renk: 'crit' }) + S.t(221, 254, 'moderado', { a: 'middle', c: 'b k', renk: 'warn' }) + S.t(308, 254, 'leve', { a: 'middle', c: 'b k', renk: 'ok' });
        // WFNS kademeleri
        for (let i = 1; i <= 5; i++) { const on = i === w; b += `<rect x="${16 + (i - 1) * 40}" y="${354 - i * 13}" width="36" height="${12 + i * 13}" rx="4" style="fill:${S.renk(on ? (i > 3 ? 'crit' : i > 1 ? 'warn' : 'ok') : 'chip')};stroke:${S.renk(on ? 'ink' : 'line')};stroke-width:1.5"/>` + Y(S.t(34 + (i - 1) * 40, 360, String(i), { a: 'middle', c: 'b', renk: on ? 'paper' : 'muted' })); }
        b += S.t(16, 390, w ? `Grado WFNS ${w}` : 'WFNS: no hay grado definido en la tabla', { c: 'b' });
        // entübasyon tüpü
        const tb = egri([[252, 352], [262, 300], [296, 290], [322, 318], [328, 356]]);
        b += `<g style="opacity:${g <= 8 ? 1 : 0.2}">${elips(327, 340, 12, 9, 'dispositivo', 'fill:var(--c-basic-soft)')}${yol(tb, 'fina', 'stroke:var(--ink);stroke-width:11')}${yol(tb, 'fina', 'stroke:var(--paper);stroke-width:8')}${yol(tb, 'fina', 'stroke:var(--c-basic);stroke-width:1.5')}<rect x="242" y="350" width="20" height="13" rx="3" class="yb07a-cihaz"/></g>` + (g <= 8 ? S.t(348, 390, 'Intubar', { a: 'end', c: 'b', renk: 'crit' }) : '');
        return iki(S, 395, a, b);
      },
      metin: (p) => { const g = p.m + p.s + p.g, w = wf(g, p.d === 'v'); return `<b>GCS ${g} (motor ${p.m}, verbal ${p.s}, ocular ${p.g}).</b> ${P[p.m - 1]} En el traumatismo craneoencefálico se encuentra en el intervalo ${g >= 13 ? 'leve' : g >= 9 ? 'moderado' : 'grave'}.${g <= 8 ? ' Si la GCS es 8 o menos, se necesita intubación.' : ''} ${w ? `Grado WFNS ${w}.` : 'En la tabla WFNS no hay grado para la combinación de GCS 15 con déficit motor.'} ${K('1117, 1120–1121')}`; } });
  };

  /* ========== 7. Monitörler (resim) ========== */
  VIZ.yb07a_monitor = (el) => SEKIL.cizim(el, { baslik: 'Colocación de los neuromonitores', giris: `Toque un número o un nombre. ${K('1116, 1118–1119')}`,
    gorunumler: [
      { ad: 'Monitores en la cabeza', resim: '../img/yogun/07a-monitor.webp', en: 1024, boy: 1536, kirp: [0, 0, 1024, 1090], noktalar: [
        { x: 327, y: 309, ad: 'Catéter ventricular', metin: `Su punta está en el ventrículo lateral. Muestra la PIC global, es el patrón de referencia y permite drenar LCR; el riesgo de hemorragia e infección es mayor. ${K(1116)}` },
        { x: 457, y: 289, ad: 'Sonda parenquimatosa de PIC/PbtO₂', metin: `Mide solo dentro del compartimento donde se encuentra. El valor normal de la PbtO₂ es de 20–45 mmHg. ${K('1116, 1118')}` },
        { x: 563, y: 303, ad: 'Catéter de microdiálisis', metin: `Se coloca en el tejido en riesgo; el límite de su membrana semipermeable es de 20 kDa. ${K(1119)}` },
        { x: 797, y: 49, ad: 'Bomba de microdiálisis', metin: `Se hace pasar líquido en pequeños volúmenes por la línea de la sonda. ${K(1119)}` },
        { x: 65, y: 418, ad: 'Sonda de NIRS', metin: `Sobre la piel de la frente, no invasiva. El intervalo normal es del 60–75%; el umbral inferior varía según el paciente. ${K('1116, 1119')}` },
        { x: 474, y: 1040, ad: 'Catéter del bulbo yugular', metin: `Se avanza hacia arriba por la vena yugular interna. El valor normal de la SjvO₂ es del 55–75%. ${K('1116, 1118')}` },
        { x: 432, y: 399, ad: 'Ventrículo lateral', metin: `Contiene LCR y es la diana del catéter ventricular. ${K(1116)}` },
        { x: 685, y: 199, ad: 'Vial de recogida del dializado', metin: `El dializado se recoge aquí y se analiza a pie de cama. ${K(1119)}` }
      ] },
      { ad: 'Bulbo yugular', resim: '../img/yogun/07a-monitor.webp', en: 1024, boy: 1536, kirp: [335, 740, 410, 535], noktalar: [
        { x: 521, y: 836, ad: 'Punta del catéter', metin: `En la radiografía lateral debe verse por encima del borde inferior de C1. ${K(1118)}` },
        { x: 570, y: 919, ad: 'Vértebra C1', metin: `Es el punto óseo de referencia para comprobar el nivel de la punta del catéter. ${K(1118)}` },
        { x: 492, y: 848, ad: 'Bulbo a la altura del agujero yugular', metin: `Aquí la sangre venosa refleja el equilibrio global de oxígeno del cerebro. ${K(1118)}` },
        { x: 442, y: 1105, ad: 'Vena yugular interna', metin: `Es la vena en la que se introduce el catéter y por la que avanza hacia arriba. ${K(1118)}` }
      ] }
    ] });

  /* ========== 8. Basınç reaktivite indeksi ========== */
  VIZ.yb07a_prx = (el) => {
    const A = (x) => 0.75 * Math.sin(0.9 * x) + 0.45 * Math.sin(0.37 * x + 1), N = (x) => 0.7 * Math.sin(1.31 * x + 2) + 0.5 * Math.sin(0.61 * x + 4);
    const n = 20, nrm = (v) => { const m = v.reduce((a, b) => a + b, 0) / n, w = v.map((q) => q - m), h = Math.hypot(...w); return w.map((q) => q / h); };
    const a0 = nrm([...Array(n).keys()].map((i) => A(i * 1.9))); let b0 = nrm([...Array(n).keys()].map((i) => N(i * 1.9))); const ic = a0.reduce((s, q, i) => s + q * b0[i], 0); b0 = nrm(b0.map((q, i) => q - ic * a0[i]));
    const ro = (p) => Math.round(p.o * 100) / 100;
    return SEKIL.sahne(el, { baslik: 'Correlación de las ondas de presión arterial y de PIC', vb: [720, 360], vbDar: [360, 720], hareket: true,
      param: [{ id: 'o', ad: 'Coeficiente de Pearson (modelo)', min: -1, max: 1, adim: 0.05, deger: -0.8 }],
      ciz: (S, t, p) => {
        const r = ro(p), I = a0.map((q, i) => r * q + Math.sqrt(1 - r * r) * b0[i]);
        // Aynı standartlaştırılmış örnekleri hem izlerde hem saçılımda göster.
        const iz = (v, y, col, ad) => `<rect x="10" y="${y - 44}" width="340" height="88" rx="8" class="yb07a-yuva" style="fill:var(--paper)"/>` + S.cizgi(v.map((q, i) => [16 + i * 17, y + 8 - 60 * q]), { renk: col, w: 2.4 }) + S.t(18, y - 27, ad, { c: 'b k', renk: col });
        let a = iz(a0, 56, 'crit', 'Presión arterial') + iz(I, 156, 'basic', 'PIC');
        const j = (t * 2) % (n - 1), i = Math.floor(j), rr = 24 + 20 * r * lerp(a0[i], a0[i + 1], j - i);
        a += S.cizgi([[16 + 17 * j, 36], [16 + 17 * j, 198]], { renk: 'muted', kesik: true });
        a += boyuna(64, 272, 282, rr, t, { n: 9, hiz: 0.2 }) + enine(34, 272, rr * 0.6, 5, t) + S.t(180, 338, r < 0 ? 'Correlación negativa' : r > 0 ? 'Correlación positiva' : 'Sin relación lineal', { a: 'middle', c: 'b k' });
        const X = (v) => 192 + v * 270, Yy = (v) => 138 - v * 200;
        let b = S.cizgi([[44, 18], [44, 258], [340, 258]], { renk: 'muted', w: 1.8 }) + S.t(192, 278, 'Presión arterial', { a: 'middle', c: 'k' }) + S.t(28, 140, 'PIC', { a: 'middle', c: 'k', r: -90 });
        b += S.cizgi([[X(-0.4), Yy(-0.4 * r)], [X(0.4), Yy(0.4 * r)]], { renk: 'accent', w: 4 });
        a0.forEach((q, i) => { b += S.daire(X(q), Yy(I[i]), 5, { dolgu: 'basic', renk: 'paper', w: 1.2 }); });
        b += olcek(S, 24, 305, 312, { min: -1, max: 1, bant: [[-1, 0, 'ok', 0.4], [0, 1, 'crit', 0.4]], deger: r, renk: 'accent' }) + S.t(24, 340, '−1', { c: 'k', a: 'middle' }) + S.t(180, 340, '0', { c: 'k', a: 'middle' }) + S.t(336, 340, '+1', { c: 'k', a: 'middle' });
        return iki(S, 355, a, b);
      },
      metin: (p) => { const r = ro(p); return `<b>Índice del modelo: ${r.toFixed(2).replace('.', ',').replace('-', '−')}.</b> Es el coeficiente de correlación de Pearson entre la presión arterial y la PIC; varía entre −1 y +1. En este modelo ${r < 0 ? 'las presiones tienden a cambiar en sentido opuesto' : r === 0 ? 'no hay relación lineal' : 'las presiones tienden a cambiar en el mismo sentido'}. La pérdida de la autorregulación se asocia con mal resultado; el índice puede ayudar a valorar el tratamiento y el pronóstico. ${K(1118)}`; } });
  };

  /* ========== 9. Fokal ve global oksijen ========== */
  VIZ.yb07a_fokal = (el) => {
    const D = { n: [65, 30, 68], f: [62, 12, 64], g: [45, 12, 48], h: [82, 38, 72] };
    return SEKIL.sahne(el, { baslik: '¿Qué región evalúan la SjvO₂, la PbtO₂ y la NIRS?', vb: [720, 365], vbDar: [360, 660], hareket: true,
      secenek: { id: 's', ad: 'Situación', liste: [{ d: 'n', ad: 'Normal' }, { d: 'f', ad: 'Isquemia focal' }, { d: 'g', ad: 'Hipoperfusión global' }, { d: 'h', ad: 'Hiperemia' }] },
      ciz: (S, t, p) => {
        const k = p.s, d = D[k], cx = 180, cy = 178, ven = k === 'h' ? 'color-mix(in srgb,var(--c-clin) 45%,var(--crit))' : 'var(--c-clin)';
        const sinus = [-1, 1].map((y) => { const q = [[cx + y * 46, cy + 100], [cx + y * 56, cy + 122], [cx + y * 54, cy + 180]]; return yol(egri(q), 'ven', `stroke-width:${k === 'h' ? 23 : 18};stroke:var(--ink);opacity:.35`) + yol(egri(q), 'ven', `stroke-width:${k === 'h' ? 20 : 15};stroke:${ven}`); }).join('');
        let a = sinus + G(cx, cy, beyin({ renk: k === 'g' ? ['soluk', 'soluk'] : k === 'h' ? ['dolgun', 'dolgun'] : [] }));
        if (k === 'f') a += `<defs><radialGradient id="yb07a-fok"><stop offset="0" style="stop-color:var(--c-clin);stop-opacity:.85"/><stop offset=".7" style="stop-color:var(--c-clin);stop-opacity:.6"/><stop offset="1" style="stop-color:var(--c-clin);stop-opacity:0"/></radialGradient></defs><ellipse cx="${cx - 70}" cy="${cy - 66}" rx="36" ry="32" fill="url(#yb07a-fok)"/>`;
        // kortikal damarlar
        [-1, 1].forEach((y) => { const w = k === 'h' ? 6 : k === 'g' ? 1.6 : y < 0 && k === 'f' ? 1.4 : 3.2; [[[112, -22], [88, -24], [74, -44], [78, -76]], [[88, -24], [64, -18], [50, -34]], [[12, -64], [24, -84], [42, -98]]].forEach((q, i) => { const r = ornek(ayna(q, y).map((z) => [cx + z[0], cy + z[1]])); a += S.cizgi(r, { renk: 'crit', w: w * (i ? 0.75 : 1) }); if (i === 0) a += S.akis(r, t, { renk: 'crit', n: k === 'h' ? 5 : 2, r: 2.6, hiz: k === 'h' ? 0.7 : k === 'g' || (k === 'f' && y < 0) ? 0.12 : 0.4 }); }); });
        // PbtO₂ probu
        a += S.cizgi([[cx - 112, cy - 142], [cx - 74, cy - 70]], { w: 5, renk: 'ink' }) + S.cizgi([[cx - 112, cy - 142], [cx - 74, cy - 70]], { w: 2.4, renk: 'paper' }) + G(cx - 99, cy - 118, '<rect x="-8" y="-9" width="16" height="20" rx="3" class="yb07a-cihaz"/>', 1, -28) + S.daire(cx - 73, cy - 68, 5, { dolgu: 'accent', renk: 'paper' });
        // NIRS pedi ve ışık yolu
        const ped = (y) => G(cx + y * 79, cy - 134, '<rect x="-24" y="-7" width="48" height="12" rx="5" class="yb07a-cihaz" style="fill:var(--ink)"/><rect x="-18" y="1" width="7" height="5" rx="1" style="fill:var(--crit)"/><rect x="11" y="1" width="7" height="5" rx="1" style="fill:var(--ok)"/><path d="M-14 6Q0 88 14 6" style="fill:none;stroke:var(--crit);stroke-width:3;stroke-dasharray:3 4"/><path d="M-14 6Q-6 40 4 6" style="fill:none;stroke:var(--crit);stroke-width:2;stroke-dasharray:2 3"/>', 1, y * 33);
        a += ped(1);
        // juguler kateter
        a += yol(egri([[cx + 54, cy + 180], [cx + 56, cy + 124], [cx + 47, cy + 104]]), 'fina', 'stroke:var(--ink);stroke-width:5') + yol(egri([[cx + 54, cy + 180], [cx + 56, cy + 124], [cx + 47, cy + 104]]), 'fina', 'stroke:var(--accent);stroke-width:2.6') + S.daire(cx + 47, cy + 104, 4.5, { dolgu: 'accent', renk: 'paper' });
        a += S.t(4, 20, 'PbtO₂', { c: 'b' }) + S.t(356, 22, 'NIRS', { c: 'b', a: 'end' }) + S.t(cx + 76, cy + 152, ['SjvO₂', 'bulbo yugular'], { c: 'b k', lh: 16 });
        const gst = (y, ad, v, o, birim) => S.t(16, y, ad, { c: 'b' }) + `<g class="yb07a-buyuk">${S.t(344, y + 2, birim === '%' ? v + '\x25' : String(v), { a: 'end', renk: o.degisken ? 'warn' : o.kotu ? 'crit' : 'ok' })}</g>` + olcek(S, 16, y + 18, 328, { ...o, deger: v }) + (birim !== '%' ? S.t(130, y, 'mmHg', { c: 'k m' }) : '');
        const b = gst(34, 'SjvO₂ (global)', d[0], { min: 30, max: 100, bant: [[30, 50, 'crit', 0.4], [55, 75, 'ok'], [75, 100, 'warn', 0.45]], isaret: [50, 55, 75], kotu: d[0] < 50 || d[0] > 75 }, '%')
          + gst(138, 'PbtO₂ (local)', d[1], { min: 0, max: 60, bant: [[0, 10, 'crit', 0.65], [10, 20, 'crit', 0.35], [20, 45, 'ok']], isaret: [10, 15, 20, 45], kotu: d[1] < 20 }, '')
          + gst(242, 'NIRS (frente)', d[2], { min: 30, max: 100, bant: [[60, 75, 'ok']], isaret: [60, 75], kotu: false, degisken: d[2] < 60 }, '%');
        return iki(S, 365, a, b);
      },
      metin: (p) => ({ n: `<b>Normal.</b> Las tres mediciones están en el intervalo normal: SjvO₂ 55–75%, PbtO₂ 20–45 mmHg, NIRS 60–75%.`, f: `<b>Isquemia focal.</b> En este ejemplo solo la sonda de PbtO₂ situada en el foco registra un valor en el intervalo de isquemia. La SjvO₂ es una media global y puede pasar por alto el cambio; la sensibilidad de la NIRS a la hipoperfusión cerebral aislada es baja.`, g: `<b>Hipoperfusión global.</b> En este ejemplo, con hipoperfusión sistémica, los tres valores descienden juntos. En este caso la NIRS es un muy buen monitor de tendencia.`, h: `<b>Hiperemia.</b> El aporte supera al consumo y la SjvO₂ sube por encima del 75%. Un valor alto también puede verse en el ictus.` })[p.s] + ` Las lecturas de los indicadores son ejemplos. El umbral inferior de la NIRS varía según la persona. ${K('1118–1119')}` });
  };

  /* ========== 10. Mikrodiyaliz ========== */
  VIZ.yb07a_diyaliz = (el) => {
    // laktat, piruvat, glukoz, gliserol, glutamat: 0 düşük, 1 normal, 2 yüksek
    const D = { n: [1, 1, 1, 1, 1], s: [1, 0, 0, 1, 1], m: [2, 1, 1, 1, 1], e: [1, 1, 1, 1, 2], z: [1, 1, 1, 2, 1] };
    const AD = ['Lactato', 'Piruvato', 'Glucosa', 'Glicerol', 'Glutamato'], R = ['crit', 'ok', 'warn', 'clin', 'accent'];
    const tane = (S, i, x, y, k = 1) => { const st = `fill:${S.renk(R[i])};stroke:var(--paper);stroke-width:1`; const c = (n, r, a0 = 0) => dd([...Array(n).keys()].map((j) => [x + r * k * Math.cos(a0 + j / n * 2 * Math.PI), y + r * k * Math.sin(a0 + j / n * 2 * Math.PI)]), true); return i === 2 ? `<path d="${c(6, 6)}" style="${st}"/>` : i === 0 ? `<path d="${c(3, 6.5, -Math.PI / 2)}" style="${st}"/>` : i === 1 ? `<circle cx="${f(x)}" cy="${f(y)}" r="${4.6 * k}" style="${st}"/>` : i === 3 ? `<path d="${c(4, 6)}" style="${st}"/>` : `<rect x="${f(x - 4.5 * k)}" y="${f(y - 4.5 * k)}" width="${9 * k}" height="${9 * k}" rx="1.5" style="${st}"/>`; };
    return SEKIL.sahne(el, { baslik: 'Sonda de microdiálisis, célula y capilar', vb: [720, 400], vbDar: [360, 795], hareket: true,
      secenek: { id: 's', ad: 'Patrón', liste: [{ d: 'n', ad: 'Normal' }, { d: 's', ad: 'Sustrato reducido' }, { d: 'm', ad: 'Mitocondria alterada' }, { d: 'e', ad: 'Excitotoxicidad' }, { d: 'z', ad: 'Daño de membrana' }] },
      param: [{ id: 'k', ad: 'Límite membrana', min: 20, max: 100, adim: 80, deger: 20, birim: 'kDa' }],
      ciz: (S, t, p) => {
        const d = D[p.s], px = 180, y1 = 120, y2 = 330;
        let a = '<rect x="4" y="46" width="352" height="342" rx="12" style="fill:color-mix(in srgb,var(--yb07a-doku) 9%,var(--paper))"/>';
        // kapiller (sol)
        const r = p.s === 's' ? 8 : 18;
        a += G(40, 60, G(0, 0, boyuna(0, 0, 296, (u) => (p.s === 's' ? lerp(18, r, Math.sin(Math.PI * u)) : r), t, { n: p.s === 's' ? 5 : 10, hiz: p.s === 's' ? 0.06 : 0.2, duvar: 4 }), 1, 90));
        // nöron (sağ): gövde, çekirdek, mitokondri
        const nor = [[258, 150], [280, 116], [292, 148], [322, 140], [342, 168], [330, 206], [345, 250], [316, 244], [300, 288], [288, 246], [258, 240], [266, 200], [246, 182]];
        a += yol(egri(nor, true), 'hucre', p.s === 'z' ? 'stroke-dasharray:14 9;stroke-width:3;stroke:var(--c-clin)' : 'stroke-width:2.4') + cember(290, 172, 14, 'cek') + cember(293, 170, 4, 'pupil', 'fill:var(--ink);opacity:.6');
        const mk = p.s === 'm'; a += G(302, 216, yol(egri([[-27, 0], [-18, -13], [6, -14], [26, -5], [24, 9], [2, 14], [-20, 11]], true), 'músculo', mk ? 'fill:var(--chip);stroke:var(--muted);stroke-dasharray:4 3' : 'fill:color-mix(in srgb,var(--ok) 40%,var(--paper));stroke:var(--ok)') + [-16, -6, 4, 14].map((x) => yol(`M${x} -10Q${x + 5} -2 ${x} 4`, 'fina', `stroke:var(--${mk ? 'muted' : 'ok'});stroke-width:2`)).join('') + (mk ? S.cizgi([[-14, -14], [14, 14]], { renk: 'crit', w: 3 }) : ''), 1, -8);
        // prob: dış kılıf, membran, iç tüp
        a += `<rect x="${px - 24}" y="4" width="48" height="${y1 - 4}" class="yb07a-cihaz"/><path d="M${px - 24} ${y1}V${y2 - 22}Q${px - 24} ${y2} ${px} ${y2}Q${px + 24} ${y2} ${px + 24} ${y2 - 22}V${y1}Z" style="fill:color-mix(in srgb,var(--c-basic) 18%,var(--paper))"/>`;
        a += `<path d="M${px - 24} ${y1}V${y2 - 22}Q${px - 24} ${y2} ${px} ${y2}Q${px + 24} ${y2} ${px + 24} ${y2 - 22}V${y1}" style="fill:none;stroke:var(--ink);stroke-width:4.5;stroke-dasharray:${p.k === 20 ? '9 5' : '7 12'}"/>`;
        a += `<rect x="${px - 8}" y="4" width="16" height="${y2 - 40}" style="fill:color-mix(in srgb,var(--c-basic) 40%,var(--paper));stroke:var(--c-basic);stroke-width:1.5"/>`;
        a += S.akis([[px, 10], [px, y2 - 32]], t, { renk: 'basic', n: 5, r: 3, hiz: 0.25 }) + [-1, 1].map((q) => S.akis([[px + q * 10, y2 - 14], [px + q * 16, y2 - 40], [px + q * 16, 10]], t, { renk: 'accent', n: 5, r: 2.8, hiz: 0.22 })).join('');
        a += S.ok([[px - 44, 10], [px - 44, 38]], { renk: 'basic', w: 2.5 }) + S.t(px - 52, 28, 'Líquido de perfusión', { c: 'b k', a: 'end' }) + S.ok([[px + 44, 38], [px + 44, 10]], { renk: 'accent', w: 2.5 }) + S.t(px + 52, 28, 'Dializado', { c: 'b k' });
        // küçük moleküller gradiyent boyunca proba girer
        d.forEach((v, i) => { const n = [1, 3, 7][v]; for (let j = 0; j < n; j++) { const sag = (j + i) % 2 ? 1 : -1, u = (t * 0.16 + j / n + i * 0.17) % 1, y0 = 140 + ((j * 53 + i * 37) % 160), x0 = px + sag * (sag < 0 ? 108 : 66), x = lerp(x0, px + sag * 16, Math.min(1, u * 1.5)), y = u < 0.66 ? y0 + 5 * Math.sin(t + j) : lerp(y0, 60, (u - 0.66) / 0.34); a += tane(S, i, x, y, 0.95); } });
        // büyük moleküller
        for (let j = 0; j < 4; j++) { const sag = j % 2 ? 1 : -1, u = (t * 0.14 + j * 0.27) % 1, y = 170 + j * 38, gec = p.k === 100; const x = gec ? px + sag * lerp(80, 13, Math.min(1, u * 1.4)) : px + sag * (36 + 40 * Math.abs(Math.cos(u * Math.PI))), yy = gec && u > 0.7 ? lerp(y, 80, (u - 0.7) / 0.3) : y; a += yol(egri([[x - 11, yy - 2], [x - 4, yy - 10], [x + 7, yy - 7], [x + 11, yy + 2], [x + 3, yy + 10], [x - 8, yy + 7]], true), 'cek', 'opacity:.92'); }
        a += S.t(40, 382, 'Capilar', { a: 'middle', c: 'b k' }) + S.t(px, 356, [`Membrana ${p.k} kDa`], { a: 'middle', c: 'b k' }) + S.t(304, 312, p.k === 100 ? ['Pasan S100B y', 'citocinas'] : ['La proteína grande', 'no pasa'], { a: 'middle', c: 'k' });
        a += S.t(300, 104, 'Neurona', { a: 'middle', c: 'b k' });
        // sütunlar
        let b = S.cizgi([[14, 190], [346, 190]], { renk: 'muted', w: 1.6 }) + `<rect x="14" y="92" width="332" height="22" style="fill:var(--ok-soft)"/>` + S.t(346, 86, 'normal', { a: 'end', c: 'k m' });
        d.forEach((v, i) => { const h = [36, 87, 152][v], x = 24 + i * 66; b += `<rect x="${x}" y="${190 - h}" width="42" height="${h}" rx="5" style="fill:${S.renk(R[i])};opacity:.82"/>` + (v !== 1 ? S.t(x + 21, 190 - h - 6, v ? '↑' : '↓', { a: 'middle', c: 'b' }) : '') + tane(S, i, x + 21, 204, 1) + S.t(x + 21, 226, AD[i], { a: 'middle', c: 'k' }); });
        // laktat/piruvat terazisi
        const eg = (d[0] - d[1]) * 8, T = (x) => [180 + x * Math.cos(eg * Math.PI / 180), 278 - x * Math.sin(eg * Math.PI / 180)], L = T(-92), P = T(92);
        b += yol('M174 368L178 276H182L186 368Z', 'dispositivo') + `<rect x="146" y="366" width="68" height="8" rx="3" class="yb07a-cihaz"/>`;
        // laktat kefesi ağırlaşınca iner
        const l2 = [L[0], 556 - L[1]], p2 = [P[0], 556 - P[1]], Lq = eg ? [L[0], 278 + 92 * Math.sin(eg * Math.PI / 180)] : l2, Pq = eg ? [P[0], 278 - 92 * Math.sin(eg * Math.PI / 180)] : p2;
        b += S.cizgi([Lq, Pq], { w: 5 }) + S.daire(180, 278, 6, { dolgu: 'accent' });
        [[Lq, 0, d[0]], [Pq, 1, d[1]]].forEach(([q, i, v]) => { b += S.cizgi([[q[0] - 34, q[1] + 46], [q[0], q[1]], [q[0] + 34, q[1] + 46]], { w: 1.3, renk: 'muted' }) + yol(`M${f(q[0] - 38)} ${f(q[1] + 46)}Q${f(q[0])} ${f(q[1] + 66)} ${f(q[0] + 38)} ${f(q[1] + 46)}Z`, 'dispositivo'); const n = [1, 3, 6][v]; for (let j = 0; j < n; j++) b += tane(S, i, q[0] - 20 + (j % 4) * 13 + (j > 3 ? 7 : 0), q[1] + 40 - (j > 3 ? 11 : 0)); });
        b += S.t(180, 392, d[0] > d[1] ? 'Lactato/piruvato ↑' : 'Lactato/piruvato equilibrado', { a: 'middle', c: 'b', renk: d[0] > d[1] ? 'crit' : 'ok' });
        return iki(S, 395, a, b);
      },
      metin: (p) => ({ n: `<b>Normal.</b> Las moléculas pequeñas atraviesan la membrana hacia el dializado a favor de sus gradientes.`, s: `<b>Aporte de sustrato reducido.</b> El cociente lactato/piruvato está alto y el piruvato y la glucosa bajos: reducción grave del sustrato energético; se asocia con mal resultado.`, m: `<b>Causa no isquémica.</b> El cociente lactato/piruvato está alto, pero el piruvato y la glucosa son normales. La disfunción mitocondrial es una de las causas posibles.`, e: `<b>Excitotoxicidad.</b> Un aumento del glutamato indica lesión excitotóxica.`, z: `<b>Daño de membrana.</b> Un aumento del glicerol indica destrucción de la membrana neuronal.` })[p.s] + (p.k === 100 ? ' Una sonda con límite de 100 kDa capta también S100B y citocinas.' : ' El límite de 20 kDa deja fuera las proteínas grandes.') + ' ' + K(1119) });
  };

  /* ========== 11. EEG ve N20 ========== */
  VIZ.yb07a_eeg = (el) => {
    const EL = [[-18, -78], [18, -78], [-58, -46], [-31, -42], [0, -40], [31, -42], [58, -46], [-72, 0], [-37, 0], [0, 0], [37, 0], [72, 0], [-58, 46], [-31, 42], [0, 40], [31, 42], [58, 46], [-18, 78], [18, 78]];
    const uy = (x) => ((x % 5) + 5) % 5; // son uyarandan bu yana geçen süre
    const F = {
      r: (x, k) => { const u = uy(x), a = Math.exp(-u / 1.6); return lerp(13 * Math.sin(x * 5 + k) + 5 * gur(x * 3 + k * 2), 5 * Math.sin(x * 15 + k) + 4 * gur(x * 7 + k), clamp(a * 1.4, 0, 1) * clamp(u * 5, 0, 1) * clamp((5 - u) * 2, 0, 1)); },
      b: (x, k) => { const u = ((x % 4) + 4) % 4; return u < 1.1 ? Math.sin(u / 1.1 * Math.PI) * (19 * gur(x * 9 + k) + 9 * Math.sin(x * 21 + k)) : 0.6 * gur(x * 5 + k); },
      a: (x, k) => 9 * Math.sin(x * 14 + k * 0.3),
      d: (x, k) => 4.5 * Math.sin(x * 2.1 + k * 0.6) + 1.2 * gur(x * 2 + k),
      n: (x, k) => { const u = ((x * 1.9 + k * 0.03) % 1 + 1) % 1; return u < 0.1 ? 24 * (u / 0.1) : u < 0.2 ? 24 * (1 - (u - 0.1) / 0.1) - 8 * (u - 0.1) / 0.1 : -8 * Math.sin((u - 0.2) / 0.8 * Math.PI) - 8 * (1 - (u - 0.2) / 0.8) * 0.8; }
    };
    return SEKIL.sahne(el, { baslik: 'Patrones de EEG y respuesta N20', vb: [720, 330], vbDar: [360, 590], hareket: true,
      secenek: { id: 's', ad: 'Patrón', liste: [{ d: 'r', ad: 'EEG reactivo' }, { d: 'b', ad: 'Brote-supresión' }, { d: 'a', ad: 'Coma alfa' }, { d: 'd', ad: 'Delta de bajo voltaje' }, { d: 'n', ad: 'Crisis no convulsiva' }, { d: 'u', ad: 'Respuesta N20' }] },
      ciz: (S, t, p) => {
        const k = p.s, KN = [2, 6, 12, 16], cx = 180, cy = 130, R = 104;
        // üstten beyin yüzeyi + elektrotlar
        let a = yol(`M${cx - 13} ${cy - R + 2}Q${cx} ${cy - R - 20} ${cx + 13} ${cy - R + 2}`, 'deri') + cember(cx, cy, R, 'deri');
        [-1, 1].forEach((y) => { const q = girus(ayna([[4, -86], [34, -84], [66, -56], [80, -10], [74, 38], [44, 78], [4, 88]], y), 12, 6, [y * 34, 0]); a += G(cx, cy, yol(dd(q.pts, true), 'gris') + q.vadi.map((v, i) => yol(egri([[v[0], v[1]], [v[0] - v[2] * 14 + v[3] * 6, v[1] - v[3] * 14 - v[2] * 6], [v[0] - v[2] * 30, v[1] - v[3] * 30], [v[0] - v[2] * 40 - v[3] * 8, v[1] - v[3] * 40 + v[2] * 8]].slice(0, i % 2 ? 4 : 3)), 'folya', 'stroke-width:2')).join('')); });
        const tst = (y) => `<path d="${egri([[cx + y * 8, cy - 6], [cx + y * 36, cy + 2], [cx + y * 66, cy + 16]])}" style="fill:none;stroke:var(--accent);stroke-width:11;opacity:.75;stroke-linecap:round"/>`;
        if (k === 'u') a += tst(-1) + tst(1);
        EL.forEach((e, i) => { const on = k !== 'u' && KN.includes(i), o2 = k === 'u' && (i === 8 || i === 10), gl = k === 'n' ? 0.5 + 0.5 * Math.sin(t * 12) : 0; a += S.daire(cx + e[0] * 1.15, cy + e[1] * 1.15, on || o2 ? 8 : 5, { dolgu: on ? (k === 'n' && gl > 0.5 ? 'crit' : 'accent') : o2 ? 'accent' : 'paper', renk: 'ink', w: 1.3 }); if (on) a += Y(S.t(cx + e[0] * 1.15, cy + e[1] * 1.15 + 4.5, String(KN.indexOf(i) + 1), { a: 'middle', c: 'b k', renk: 'paper' })); });
        if (k === 'u') {
          [-1, 1].forEach((y) => { const q = ornek([[cx + y * 150, 252], [cx + y * 118, 250], [cx + y * 40, 246], [cx - y * 8, 226], [cx - y * 30, cy + 30], [cx - y * 36, cy + 4]], 10); a += S.cizgi(q, { renk: y < 0 ? 'crit' : 'basic', w: 3 }) + S.akis(q, t, { renk: y < 0 ? 'crit' : 'basic', n: 1, r: 5, hiz: 0.5 }) + G(cx + y * 154, 252, '<rect x="-17" y="-11" width="34" height="22" rx="6" class="yb07a-cihaz"/><path d="M-3 -8L-8 1H0L-4 9L8 -2H1L5 -8Z" style="fill:var(--warn)"/>'); });
          a += S.t(180, 292, 'Estimulación del nervio mediano (ambas muñecas)', { a: 'middle', c: 'b k' });
        } else a += S.t(180, 262, 'Disposición de electrodos 10/20, vista desde arriba', { a: 'middle', c: 'k m' });
        const SN = { r: ['ok', 'Indicador de buen resultado'], b: ['crit', 'Indicador de mal resultado'], a: ['crit', 'Indicador de mal resultado'], d: ['crit', 'Indicador de mal resultado'], n: ['warn', 'Se busca con EEG continuo'], u: ['clin', '¿Hay respuesta?'] }[k];
        let b = `<rect x="8" y="34" width="344" height="288" rx="10" class="yb07a-cihaz" style="fill:var(--paper);stroke:var(--line)"/>` + Y(S.rozet(180, 17, SN[1], { dolgu: SN[0] + '-soft', renk: SN[0] }));
        for (let i = 1; i < 12; i++) b += `<line x1="${8 + i * 28.7}" x2="${8 + i * 28.7}" y1="34" y2="322" class="sk-izgara"/>`;
        if (k !== 'u') {
          const W = 7.5, xs = (x) => 34 + (x - (t - W)) / W * 312;
          if (k === 'r' || k === 'a') for (let m = Math.floor((t - W) / 5); m <= t / 5; m++) { const x = xs(m * 5); if (x > 36 && x < 345) b += S.cizgi([[x, 54], [x, 318]], { renk: 'warn', w: 2, kesik: true }) + S.t(clamp(x, 60, 318), 50, 'estímulo', { a: 'middle', c: 'b k', renk: 'warn' }); }
          for (let c = 0; c < 4; c++) { const y0 = 92 + c * 62; b += S.t(22, y0 + 5, String(c + 1), { a: 'middle', c: 'b k', renk: 'accent' }) + S.cizgi([...Array(261).keys()].map((i) => { const x = t - W + i / 260 * W; return [34 + i * 1.2, y0 - F[k](x + 40, c * 1.7)]; }), { w: 1.7, renk: k === 'n' ? 'crit' : 'ink' }); }
        } else {
          const iz = (y0, var_, ad) => { const q = [...Array(151).keys()].map((i) => { const x = i / 150, n20 = var_ ? -34 * Math.exp(-(((x - 0.36) / 0.035) ** 2)) + 24 * Math.exp(-(((x - 0.48) / 0.05) ** 2)) : 0; return [26 + x * 310, y0 + n20 + 1.4 * gur(x * 40 + y0)]; }); const u = clamp((t % 3) / 2, 0, 1), m = Math.max(2, Math.round(u * 151)); return S.cizgi(q, { w: 1.2, renk: 'muted' }) + S.cizgi(q.slice(0, m), { w: 2.6, renk: var_ ? 'ok' : 'crit' }) + S.cizgi([[40, y0 - 26], [40, y0 + 22]], { renk: 'warn', w: 2, kesik: true }) + S.t(344, y0 - 20, ad, { a: 'end', c: 'b k', renk: var_ ? 'ok' : 'crit' }) + (var_ ? S.t(138, y0 - 40, 'N20', { a: 'middle', c: 'b k' }) : ''); };
          b += iz(100, true, 'Corteza izq.: presente') + iz(158, true, 'Corteza dcha.: presente') + S.cizgi([[20, 188], [340, 188]], { renk: 'line', w: 1.5 }) + iz(236, false, 'Corteza izq.: ausente') + iz(290, false, 'Corteza dcha.: ausente');
        }
        return iki(S, 264, S.dar ? G(18, 0, a, 0.9) : a, b);
      },
      metin: (p) => ({ r: `<b>EEG reactivo.</b> La frecuencia y la amplitud cambian con el estímulo. Tras una lesión anóxica, una reactividad persistente del EEG indica buen resultado.`, b: `<b>Brote-supresión.</b> Hay intervalos planos entre brotes de gran amplitud. Tras una lesión anóxica indica mal resultado.`, a: `<b>Coma alfa.</b> La actividad alfa uniforme no cambia con el estímulo. Tras una lesión anóxica indica mal resultado.`, d: `<b>Delta de bajo voltaje.</b> Las ondas lentas de baja amplitud indican mal resultado tras una lesión anóxica.`, n: `<b>Crisis no convulsiva.</b> Con el paciente inmóvil, la descarga rítmica persiste en el EEG. Es frecuente en el paciente inconsciente; para detectarla se necesita un EEG continuo.`, u: `<b>N20.</b> Es la respuesta de la corteza somatosensorial a la estimulación del nervio mediano. Si no hay alteración periférica ni cervical, su ausencia bilateral es, según Miller, el indicador más fiable de que no habrá despertar en el coma anóxico.` })[p.s] + ` La escala de tiempo es esquemática. ${K(1119)}` });
  };

  /* ========== 12. Marshall ========== */
  VIZ.yb07a_marshall = (el) => {
    // kay: şift (mm, örnek), sis: sisterna açıklığı, v: yüksek dansiteli lezyon hacmi (örnek), u: ventrikül
    const D = { 1: [0, 1, 0, 'Lesión difusa I', 'No hay patología intracraneal visible.'], 2: [3, 0.9, 6, 'Lesión difusa II', 'Las cisternas están abiertas y el desplazamiento de la línea media es de 0–5 mm. Puede haber pequeñas densidades lesionales, pero no hay lesión de densidad alta o mixta mayor de 25 mL.'], 3: [3, 0.08, 6, 'Lesión difusa III', 'Las cisternas están comprimidas o ausentes; el desplazamiento es de 0–5 mm y no hay lesión mayor de 25 mL.'], 4: [8, 0.08, 8, 'Lesión difusa IV', 'El desplazamiento de la línea media es mayor de 5 mm; no hay lesión mayor de 25 mL.'], 5: [2, 0.6, null, 'V: masa evacuada', 'Cualquier lesión evacuada quirúrgicamente entra en esta categoría.'], 6: [7, 0.2, 38, 'VI: masa no evacuada', 'Hay una lesión de densidad alta o mixta mayor de 25 mL y no se ha evacuado.'] };
    return SEKIL.sahne(el, { baslik: 'Categorías de TC de Marshall', vb: [720, 400], vbDar: [360, 766],
      secenek: { id: 's', ad: 'Categoría', liste: ['I', 'II', 'III', 'IV', 'V', 'VI'].map((a, i) => ({ d: String(i + 1), ad: a })) },
      ciz: (S, t, p) => {
        const [mm, sis, v] = D[p.s], cx = 180, cy = 196, sh = mm * 2.6;
        const kafa = (r) => [[0, -172], [58, -160], [106, -112], [128, -40], [126, 40], [104, 112], [58, 158], [0, 172]].map((q) => [q[0] * r, q[1] * r]);
        const halka = (r) => { const q = kafa(r); return egri([...q, ...ayna(q.slice(1, -1), -1).reverse()], true); };
        let a = '<rect x="4" y="4" width="352" height="386" rx="12" class="yb07a-bt0"/>';
        let g = `<path d="${halka(1.06)}" style="fill:var(--bt1)"/><path d="${halka(1.02)}" class="yb07a-bt4"/><path d="${halka(0.93)}" class="yb07a-bt1"/>`;
        const at = p.s === '3' || p.s === '4' ? 0.2 : 1;
        [-1, 1].forEach((y) => {
          const ix = (yy) => 3 * y + sh * Math.exp(-((yy / 70) ** 2));
          const dk = [[8, -156], [52, -146], [95, -103], [115, -38], [114, 38], [94, 102], [52, 144], [8, 156]], q = girus(ayna(dk, y), 17, 3.5 * at + 1, [y * 50, 0]), med = [];
          for (let i = 10; i >= -10; i--) med.push([ix(i * 15), i * 15]);
          g += yol(dd([...q.pts, ...med], true), 'bt3') + yol(dd([...girus(ayna(dk, y), 17, 8, [y * 50, 0], 9).pts, ...med.map((m) => [m[0] + y * 5, m[1]])], true), 'bt2');
          q.vadi.forEach((z, i) => { g += yol(dd([[z[0], z[1]], [z[0] - z[2] * (i % 2 ? 22 : 15) + z[3] * 2, z[1] - z[3] * (i % 2 ? 22 : 15)]]), 'btc', `stroke-width:${f(3.2 * at)}`); });
          // Sylvius + bazal ganglion
          g += yol(egri(ayna([[113, -30], [92, -34], [80, -18], [70, 4]], y)), 'btc', `stroke-width:${f(0.8 + 4 * at)}`);
          g += elips(y * 44 + sh * 0.7, -22, 10, 22, 'bt3', '', y * -22) + elips(y * 22 + sh * 0.9, 8, 13, 17, 'bt3', '', y * 14);
          // frontal boynuz
          const kk = y < 0 && v > 5 ? 0.6 : 1, ks = (mm > 5 ? 0.75 : 1) * (p.s === '3' ? 0.65 : 1);
          const fb = [[5, -20], [10, -50], [24, -72], [32, -66], [25, -44], [13, -18]].map((z) => [z[0] * (y < 0 ? kk * ks : ks), z[1]]);
          g += yol(egri(ayna(fb, y).map((z) => [z[0] + sh * 0.95, z[1]]), true), 'bt1');
        });
        // falks ve orta hat
        g += yol(dd([[0, -156], [0, -78]]), 'bth', 'stroke-width:2') + yol(dd([[0, 92], [0, 156]]), 'bth', 'stroke-width:2');
        g += yol(egri([[sh, -12], [sh + 1.6, 2], [sh, 16], [sh - 1.6, 2]], true), 'bt1');
        // bazal sisterna: beş köşeli yıldız
        const ys = []; for (let i = 0; i < 10; i++) { const q = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 11 : 30; ys.push([sh * 0.5 + r * Math.cos(q) * Math.max(0.25, sis), 62 + r * Math.sin(q) * Math.max(0.25, sis)]); }
        g += yol(dd(ys, true), 'bt1', sis < 0.3 ? 'fill:var(--bt2);stroke:var(--bt3);stroke-width:1.2' : 'stroke-width:3;stroke-linejoin:round') + elips(sh * 0.5, 64, 9.5, 8, 'bt2');
        // lezyonlar
        if (p.s === '2' || p.s === '3' || p.s === '4') g += yol(egri([[-72, -82], [-60, -90], [-51, -80], [-54, -68], [-67, -66]], true), 'bt5') + cember(62, -96, 4, 'bt5');
        if (p.s === '6') g += yol(egri([[-114, -44], [-100, -80], [-70, -78], [-48, -48], [-46, -8], [-66, 26], [-96, 30], [-114, 2]], true), 'bt4', 'opacity:.95') + yol(egri([[-88, -44], [-70, -42], [-66, -18], [-82, -8], [-94, -24]], true), 'bt5', 'opacity:.6');
        if (p.s === '5') { g += `<path d="M-133 -54L-110 -50L-113 38L-134 36Z" style="fill:var(--bt1)"/>` + yol(egri([[-120, -38], [-84, -42], [-70, -10], [-86, 20], [-120, 28]], true), 'bt1') + yol(egri([[-139, -56], [-145, -10], [-140, 40]]), 'bth', 'stroke-width:2;stroke-dasharray:7 6'); }
        a += G(cx, cy, g, 1);
        a += `<line x1="${cx}" x2="${cx}" y1="14" y2="384" style="stroke:var(--warn);stroke-width:1.6;stroke-dasharray:6 5"/>`;
        // ölçütler
        const sy = (q, u, cls) => yol(dd([...Array(10).keys()].map((i) => { const z = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 14 : 34) * u; return [q + r * Math.cos(z), 62 + r * Math.sin(z)]; }), true), cls, 'stroke-width:2.5');
        let b = S.t(16, 22, 'Cisterna basal', { c: 'b' }) + (p.s === '4' || p.s === '5' || p.s === '6' ? S.t(130, 68, 'no es un criterio', { c: 'k m' }) + `<g opacity=".3">${sy(62, 1, 'vent')}</g>` : sy(62, Math.max(0.28, sis), 'vent') + `<g opacity=".5">${yol(dd([...Array(10).keys()].map((i) => { const z = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 14 : 34; return [62 + r * Math.cos(z), 62 + r * Math.sin(z)]; }), true), 'fina', 'stroke-dasharray:4 3')}</g>` + S.t(130, 68, sis > 0.5 ? 'abierta' : 'comprimida o ausente', { c: 'b', renk: sis > 0.5 ? 'ok' : 'crit' }));
        b += S.t(16, 128, 'Desviación de la línea media (mm)', { c: 'b' });
        const X = (q) => 24 + q * 31; b += `<rect x="14" y="152" width="332" height="38" rx="5" class="yb07a-cihaz" style="fill:color-mix(in srgb,var(--warn) 16%,var(--paper))"/>`;
        for (let i = 0; i <= 20; i++) b += S.cizgi([[X(i / 2), 153], [X(i / 2), i % 2 ? 159 : 165]], { w: 1.2 }); [0, 5, 10].forEach((q) => { b += Y(S.t(X(q), 183, String(q), { a: 'middle', c: 'b k' })); });
        b += S.cizgi([[X(5), 142], [X(5), 168]], { renk: 'crit', w: 2.5 }) + (p.s === '1' || p.s === '5' || p.s === '6' ? '' : `<path d="M${f(X(mm))} 154L${f(X(mm) - 8)} 138H${f(X(mm) + 8)}Z" style="fill:${S.renk(mm > 5 ? 'crit' : 'ok')}"/>`);
        // hacim kabı
        const dol = v == null ? 0 : v, hh = (q) => 356 - q * 2.6;
        b += S.t(16, 232, 'Lesión de densidad alta o mixta', { c: 'b' }) + `<path d="M30 248V350Q30 360 40 360H92Q102 360 102 350V248" class="yb07a-cam"/>` + (dol ? `<path d="M33 ${f(hh(dol))}H99V350Q99 357 92 357H40Q33 357 33 350Z" style="fill:var(--crit);opacity:.75"/>` : '') + S.cizgi([[24, hh(25)], [112, hh(25)]], { renk: 'crit', w: 2.5, kesik: true }) + S.t(120, hh(25) + 5, '25 mL', { c: 'b', renk: 'crit' });
        b += S.t(120, 330, v == null ? 'evacuada quirúrgicamente' : v > 25 ? '>25 mL, no evacuada' : v ? 'foco pequeño' : 'ninguna', { c: 'b k', renk: v > 25 ? 'crit' : 'ink' });
        return iki(S, 396, a, S.dar ? b : G(0, 14, b));
      },
      metin: (p) => { const d = D[p.s]; return `<b>${d[3]}.</b> ${d[4]} El desplazamiento y el volumen del dibujo son ejemplos. ${K(1120)}`; } });
  };

  /* ========== 13. İKB basamakları ========== */
  VIZ.yb07a_basamak = (el) => {
    // [beyin, arter kanı, venöz kan, BOS, İKB, OAB] göreli
    const D = { b: [1, 1, 1, 1, 0.82, 0.72], a: [1, 1, 1, 1, 0.6, 0.62], d: [1, 1, 1, 0.45, 0.5, 0.72], h: [1, 0.45, 1, 1, 0.55, 0.72], m: [0.86, 1, 1, 1, 0.5, 0.72], s: [1, 1, 1, 1, 0.52, 0.55], k: [1, 1, 1, 1, 0.34, 0.72] };
    return SEKIL.sahne(el, { baslik: 'Compartimentos diana del tratamiento de la PIC', vb: [720, 400], vbDar: [360, 745], hareket: true, sure: 60,
      secenek: { id: 's', ad: 'Intervención', liste: [{ d: 'b', ad: 'Basal' }, { d: 'a', ad: 'Cabeza 30°' }, { d: 'd', ad: 'Drenaje de LCR' }, { d: 'h', ad: 'Hiperventilación' }, { d: 'm', ad: 'Osmoterapia' }, { d: 's', ad: 'Sedación profunda' }, { d: 'k', ad: 'Craniectomía' }] },
      ciz: (S, t, p) => {
        const k = p.s, u = k === 'b' ? 1 : clamp(t / 2.5, 0, 1), d = D.b.map((v, i) => lerp(v, D[k][i], u)), uu = +(Math.round(u * 10) / 10).toFixed(1), cx = 190, cy = 168;
        let a = G(cx, cy, beyin({ kitle: 0.35, kay: 0.2, su: k === 'm' ? +(1 - uu).toFixed(1) : 1, bos: 0.6, vent: k === 'd' ? +lerp(1.25, 0.55, uu).toFixed(2) : 1.25, kap: k === 'k' ? uu : 0 }));
        const ra = lerp(5.5, k === 'h' ? 2 : 5.5, u);
        [-1, 1].forEach((y) => { [[[112, -22], [88, -24], [74, -42], [80, -74]], [[88, -24], [66, -16], [52, -30]]].forEach((q) => { const r = ornek(ayna(q, y).map((z) => [cx + z[0], cy + z[1]])); a += S.cizgi(r, { renk: 'crit', w: ra }); }); });
        if (k === 'd') { const q = [[cx + 36, cy - 41], [cx + 62, cy - 92], [cx + 78, cy - 140], [cx + 120, cy - 158], [346, 40], [346, 250]]; a += S.cizgi(q, { w: 6 }) + S.cizgi(q, { w: 3, renk: 'basic' }) + S.akis(q, t, { renk: 'paper', n: 5, r: 2.2, hiz: 0.2 }); }
        if (k === 'k') a += S.t(6, 24, 'Colgajo óseo', { c: 'b k' });
        const nk = { b: 'Cerebro hinchado, masa y cráneo rígido', a: 'Pueden bajar PIC y PAM', d: 'El ventrículo se reduce', h: 'Las arteriolas se contraen', m: 'El agua pasa del tejido al vaso', s: 'Barbitúrico: posible ↓ de PAM', k: 'El cráneo ya no es una caja cerrada' }[k];
        a += S.t(180, 366, nk, { a: 'middle', c: 'b' });
        // hacimler kabı
        const AD = ['Tejido cerebral', 'Sangre arterial', 'Sangre venosa', 'LCR'], H = [96, 22, 30, 26], C = ['warn', 'crit', 'clin', 'basic']; let y = 220;
        let b = `<path d="M14 18V214Q14 226 26 226H88Q100 226 100 214V18" class="yb07a-cam"/>`;
        d.slice(0, 4).forEach((v, i) => { const h = H[i] * v; y -= h; b += `<rect x="17" y="${f(y)}" width="80" height="${f(Math.max(1, h - 1.5))}" rx="3" style="fill:${S.renk(C[i])};opacity:${i ? 0.8 : 0.45}"/>` + S.t(107, y + h / 2 + 5, AD[i], { c: Math.abs(D[k][i] - 1) > 0.07 ? 'b k' : 'k m' }); });
        b += S.cizgi([[6, 46], [100, 46]], { w: 1.6, kesik: true, renk: 'muted' });
        if (y > 50) b += S.ok([[58, 28], [58, y - 3]], { renk: 'ok', w: 3 });
        b += manometre(S, 222, 18, 190, d[4], { renk: d[4] > 0.66 ? 'crit' : 'ok', ad: 'PIC (mmHg)' }) + manometre(S, 304, 18, 190, d[5], { renk: 'accent', ad: 'PAM' });
        const y22 = 18 + 190 - 4 - 0.66 * 180; b += S.cizgi([[214, y22], [256, y22]], { renk: 'crit', w: 2.5 }) + S.t(260, y22 + 5, '22', { c: 'b k', renk: 'crit' });
        // mekanizma şeridi
        let m = '<rect x="6" y="246" width="348" height="146" rx="12" class="yb07a-yuva"/>';
        if (k === 'a' || k === 'b') { const ac = k === 'a' ? -30 * u : 0; // yatak: sırtlık 30°
          m += `<rect x="150" y="334" width="170" height="13" rx="5" class="yb07a-cihaz"/><rect x="150" y="322" width="170" height="13" rx="6" class="yb07a-cihaz" style="fill:var(--c-basic-soft)"/>` + G(152, 340, '<rect x="-120" y="-6" width="122" height="13" rx="5" class="yb07a-cihaz"/><rect x="-120" y="-18" width="122" height="13" rx="6" class="yb07a-cihaz" style="fill:var(--c-basic-soft)"/><rect x="-116" y="-31" width="40" height="14" rx="7" class="yb07a-cihaz" style="fill:var(--paper)"/>', 1, -ac) + [180, 296].map((x) => `<rect x="${x - 4}" y="347" width="8" height="20" class="yb07a-cihaz"/>${cember(x, 373, 8, 'dispositivo')}`).join('') + '<rect x="172" y="360" width="134" height="6" rx="2" class="yb07a-cihaz"/><path d="M318 296V338" style="stroke:var(--ink);stroke-width:4"/>';
          if (k === 'a') m += `<path d="M92 340A60 60 0 0 1 100 310" style="fill:none;stroke:var(--accent);stroke-width:3"/>` + S.t(84, 372, '30°', { c: 'b', a: 'middle', renk: 'accent' }) + S.cizgi([[40, 340], [146, 340]], { renk: 'muted', w: 1.2, kesik: true }); else m += S.t(180, 278, 'Cama plana', { a: 'middle', c: 'k m' }); }
        if (k === 'd') { const q = (t * 0.9) % 1; m += S.cizgi([ [S.dar ? 180 : 346 - 360, S.dar ? 246 : 250], [180, S.dar ? 250 : 262], [180, 268]], { w: 4, renk: 'basic' }) + '<path d="M152 268H208V312Q208 320 200 320H186V332H174V320H160Q152 320 152 312Z" class="yb07a-cam"/><path d="M155 302H205V312Q205 317 200 317H160Q155 317 155 312Z" class="yb07a-vent" style="stroke:none"/><path d="M148 338H212Q220 338 220 346V374Q220 384 210 384H150Q140 384 140 374V346Q140 338 148 338Z" class="yb07a-cam"/>' + `<path d="M143 ${f(372 - 16 * u)}H217V374Q217 381 210 381H150Q143 381 143 374Z" class="yb07a-vent" style="stroke:none"/>` + yol(`M180 ${f(272 + q * 24)}q5 8 0 11q-5 -3 0 -11Z`, 'vent') + S.t(230, 302, 'Cámara de goteo', { c: 'k' }) + S.t(230, 366, 'Bolsa de recogida', { c: 'k' }); }
        if (k === 'h') m += enine(70, 312, lerp(26, 12, u), 8, t) + S.t(80, 372, 'PaCO₂ 30–35 mmHg', { a: 'middle', c: 'b k' }) + S.ok([[134, 312], [218, 312]], { renk: 'crit', w: lerp(12, 3, u) }) + S.t(176, 290, 'Aporte de O₂', { a: 'middle', c: 'b k' }) + G(286, 312, yol(egri([[-34, -8], [-48, -24], [-22, -22], [-6, -42], [4, -22], [36, -26], [24, -6], [50, 10], [20, 14], [6, 38], [-6, 16], [-40, 22]], true), 'hucre', u > 0.6 ? 'fill:color-mix(in srgb,var(--c-clin) 34%,var(--paper))' : '') + cember(0, -2, 9, 'cek')) + S.t(176, 340, 'Medida temporal', { a: 'middle', c: 'k', renk: 'crit' });
        if (k === 'm') { m += boyuna(16, 342, 328, 20, t, { n: 10, hiz: 0.15 }); for (let i = 0; i < 7; i++) m += yol(dd([[40 + i * 44, 334 + 10 * Math.sin(i * 2)], [47 + i * 44, 341 + 10 * Math.sin(i * 2)], [40 + i * 44, 348 + 10 * Math.sin(i * 2)], [33 + i * 44, 341 + 10 * Math.sin(i * 2)]], true), 'cek', 'fill:var(--accent)'); [60, 140, 220, 300].forEach((x) => { m += S.ok([[x, 284], [x, 328]], { renk: 'basic', w: 5 }); }); m += S.t(180, 272, 'Agua tisular', { a: 'middle', c: 'b k' }) + S.t(180, 386, 'Agente osmótico en el vaso', { a: 'middle', c: 'k' }); }
        if (k === 's') { m += S.cizgi([...Array(321).keys()].map((i) => { const x = i / 20 + t * 1.3, w = lerp(1, (((x * 0.5) % 2) + 2) % 2 < 0.5 ? 0.7 : 0.06, u); return [20 + i, 318 - w * (24 * gur(x * 3) + 9 * Math.sin(x * 11))]; }), { w: 2, renk: 'ink' }) + S.t(20, 270, 'EEG', { c: 'b k' }) + S.t(340, 378, 'Barbitúrico: con monitorización del EEG', { a: 'end', c: 'k' }); }
        if (k === 'k') m += G(180, 324, `<path d="M-110 34Q-88 -44 0 -48Q88 -44 110 34" style="fill:none;stroke:var(--muted);stroke-width:14"/><path d="M-58 -22Q0 -48 58 -22" style="fill:none;stroke:var(--chip);stroke-width:18"/>` + `<path d="${egri([[-94, 40], [-76, -8], [-44, -24 - 12 * u], [0, -32 - 22 * u], [44, -24 - 12 * u], [76, -8], [94, 40]])}Z" class="yb07a-gri"/>` + S.ok([[0, 10], [0, -34 - 14 * u]], { renk: 'ok', w: 4 }));
        return iki(S, 350, S.dar ? G(0, -14, a) : a, b + m);
      },
      metin: (p) => ({ b: `<b>Basal.</b> Si la PIC es superior a 22 mmHg, la mortalidad aumenta y se necesita tratamiento. Junto con la PIC se monitorizan también la PAM y la PPC. ${K('1112, 1121')}`, a: `<b>Cabeza a 30°, sin rotación.</b> La PIC baja; pero la PAM también puede disminuir y la PPC puede caer. ${K('1116, 1121')}`, d: `<b>Drenaje de LCR.</b> Si aún se identifican los ventrículos, se drena LCR. ${K('1116, 1121')}`, h: `<b>Hiperventilación.</b> Las arteriolas se contraen y el VSC y la PIC disminuyen; el aporte de oxígeno también puede quedar por debajo del consumo. PaCO₂ de 30–35 mmHg, solo si la PIC supera 20–25 mmHg y durante poco tiempo. ${K(1121)}`, m: `<b>Manitol o suero salino hipertónico.</b> La osmolalidad plasmática sube y el agua pasa del tejido cerebral al vaso. ${K('1114, 1121')}`, s: `<b>Sedación profunda y barbitúricos.</b> El propofol o los barbitúricos reducen la PIC; los barbitúricos exigen monitorización del EEG. Vigile que no caiga la PAM y, con ella, la PPC. ${K('1116, 1121')}`, k: `<b>Craniectomía descompresiva.</b> Reduce la PIC en los estudios que recoge Miller, pero aumenta el número de pacientes que viven en estado vegetativo o con lesión grave. ${K(1121)}` })[p.s] });
  };

  /* ========== 14. Sistolik basınç sınırı ========== */
  VIZ.yb07a_sistolik = (el) => {
    const sn = (x) => (x < 50 || x > 70 ? 110 : x === 70 ? null : 100);
    const uygun = (p) => sn(p.y) === 100 ? p.s > 100 : p.y !== 70 && p.s >= 110;
    return SEKIL.grafik(el, { baslik: 'Límite inferior de la presión arterial sistólica según la edad', vb: [640, 380], vbDar: [380, 420],
      x: { min: 15, max: 90, ad: 'Edad (años)', adimlar: [15, 30, 50, 70, 90] }, y: { min: 80, max: 150, ad: 'Presión sistólica (mmHg)', adimlar: [80, 90, 100, 110, 120, 135, 150] },
      param: [{ id: 'y', ad: 'Edad', min: 15, max: 90, adim: 1, deger: 60, birim: 'años' }, { id: 's', ad: 'Presión sistólica medida', min: 80, max: 150, adim: 1, deger: 96, birim: 'mmHg' }],
      egriler: [],
      yatay: () => [{ y: 90, ad: 'indicador de mal resultado: <90', renk: 'crit' }, { y: 135, ad: 'Posible objetivo en Miller', renk: 'ok' }],
      ek: (S, p, X, Yy) => {
        const x = X(p.y), y = Yy(p.s);
        let s = '';
        for (const [ilk, son, alt] of [[15, 49, 110], [50, 69, 100], [71, 90, 110]]) {
          s += `<rect x="${X(ilk)}" y="${Yy(alt)}" width="${X(son)-X(ilk)}" height="${Yy(80)-Yy(alt)}" style="fill:var(--crit);opacity:.14"/>`;
          s += S.cizgi([[X(ilk), Yy(alt)], [X(son), Yy(alt)]], { renk: 'crit', w: 4 });
        }
        s += S.t(X(32), Yy(110) - 10, '≥110', { a: 'middle', c: 'b', renk: 'crit' }) + S.t(X(60), Yy(100) - 10, '>100', { a: 'middle', c: 'b', renk: 'crit' }) + S.t(X(81), Yy(110) - 10, '≥110', { a: 'middle', c: 'b', renk: 'crit' });
        if (p.y !== 70 && !uygun(p) && y - Yy(sn(p.y)) > 12) s += S.ok([[x, y], [x, Yy(sn(p.y)) + 4]], { renk: 'crit', w: 3 });
        return s;
      },
      noktalar: (p) => [{ x: p.y, y: p.s, renk: p.y === 70 ? 'muted' : uygun(p) ? 'ok' : 'crit' }],
      okuma: (p) => { const h = p.y < 50 ? '110 mmHg o más para 15–49 años' : p.y < 70 ? 'más de 100 mmHg para 50–69 años' : p.y === 70 ? null : '110 mmHg o más para mayores de 70 años';
        const yeter = uygun(p);
        return (h ? `<b>${p.y} años, ${p.s} mmHg: ${yeter ? 'cumple el límite inferior del libro' : 'no cumple el límite inferior del libro'}.</b> Recomendación: ${h}.` : `<b>70 años.</b> Los intervalos del libro son 50–69 años y mayores de 70; no se indica el límite para exactamente 70 años.`) + ` La relación entre la presión y el resultado tiene forma de U aplanada; no se indica un umbral brusco. ${K(1121)}`; } });
  };

  /* ========== 15. Spinal kord düzeyi ========== */
  VIZ.yb07a_spinal = (el) => {
    const yv = (d) => { const n = +d.slice(1); return d[0] === 'C' ? 34 + n * 10.5 : d[0] === 'T' ? 110 + n * 13.2 : 272 + n * 15.5; };
    // [SKM, skalen, diyafragma, interkostal, karın, sempatik etki]
    const D = { C2: [1, 0, 0, 0, 0, 1], C4: [1, 0.5, 0.35, 0, 0, 1], C6: [1, 1, 1, 0, 0, 1], T4: [1, 1, 1, 0.35, 0, 1], T8: [1, 1, 1, 0.7, 0.35, 0], T12: [1, 1, 1, 1, 0.85, 0] };
    return SEKIL.sahne(el, { baslik: 'Nivel de la lesión medular y músculos respiratorios', vb: [720, 420], vbDar: [360, 832], hareket: true,
      secenek: { id: 's', ad: 'Nivel de la lesión', liste: Object.keys(D).map((d) => ({ d, ad: d })) },
      ciz: (S, t, p) => {
        const d = D[p.s], yl = yv(p.s) + 5, cx = 180, sol = Math.max(0, Math.sin(t * 1.5)), dy = 17 * sol * d[2], ge = 1 + sol * (0.055 * d[3] - (d[2] > 0.3 && d[3] < 0.2 ? 0.045 : 0)), yz = d[2] || d[3] ? 1 : 0.2;
        const canli = (u) => (u > 0.05 ? 'músculo' : 'felc'), sin = (pts, ok, w = 2.4) => S.cizgi(pts, { renk: ok ? 'accent' : 'muted', w, kesik: !ok }) + (ok ? S.akis(pts, t, { renk: 'accent', n: 1, r: 3, hiz: 0.7 }) : '');
        let a = '';
        // akciğerler
        [-1, 1].forEach((y) => { const x = (v) => cx + y * v * ge; a += yol(egri([[x(14), 134], [x(28), 118], [x(48), 124], [x(72), 168], [x(84), 226 + dy], [x(66), 222 + dy], [x(44), 214 + dy], [x(20), 222 + dy], [x(y > 0 ? 26 : 16), 190], [x(13), 160]], true), 'akc'); });
        // kalp
        const at = d[5] ? 1.6 : 0.85, kf = ((t % at) / at), ks = 1 + 0.09 * Math.max(0, Math.sin(Math.min(1, kf * 3) * Math.PI));
        a += G(cx + 12, 196 + dy * 0.5, yol(egri([[-16, -20], [0, -27], [18, -18], [29, 4], [21, 22], [4, 21], [-14, 8]], true), 'músculo') + yol(egri([[2, -22], [8, 0], [22, 16]]), 'fina', 'stroke:var(--warn);stroke-width:2') + yol('M-6 -24Q-8 -42 8 -42Q20 -40 18 -30', 'fina', 'stroke:var(--crit);stroke-width:7'), ks);
        // diyafragma
        const dp = [[cx - 90 * ge, 262], [cx - 78 * ge, 240 + dy * 0.7], [cx - 46, 222 + dy], [cx - 14, 236 + dy * 0.8], [cx + 10, 236 + dy * 0.8], [cx + 44, 226 + dy], [cx + 78 * ge, 242 + dy * 0.7], [cx + 90 * ge, 262]], dq = ornek(dp);
        a += yol(dd([...dq, ...dq.slice().reverse().map((q) => [q[0], q[1] + 8])], true), canli(d[2]), d[2] < 1 && d[2] > 0.05 ? 'opacity:.65' : '');
        // karın kasları
        [-1, 1].forEach((y) => { const ks2 = 1 - 0.05 * (1 - sol) * d[4]; a += yol(egri([[cx + y * 16, 274], [cx + y * 78 * ks2, 270], [cx + y * 70 * ks2, 320], [cx + y * 58 * ks2, 372], [cx + y * 24, 392], [cx + y * 14, 330]], true), canli(d[4]), `opacity:${d[4] > 0.05 ? 0.55 + 0.4 * d[4] : 0.5}`); for (let i = 0; i < 5; i++) a += yol(egri([[cx + y * 20, 296 + i * 19], [cx + y * 42, 288 + i * 18], [cx + y * (68 - i * 2) * ks2, 290 + i * 14]]), 'fina', 'stroke:var(--paper);opacity:.6;stroke-width:1.5'); });
        // omurga
        const om = []; for (let i = 1; i <= 7; i++) om.push(['C' + i, 9, 7.5]); for (let i = 1; i <= 12; i++) om.push(['T' + i, 10, 10]); for (let i = 1; i <= 5; i++) om.push(['L' + i, 13, 12]);
        // kaburgalar (arka→ön yay) ve interkostal kas
        const GW = [42, 58, 70, 78, 84, 88, 91, 92, 91, 86];
        GW.forEach((w, i) => { const y0 = yv('T' + (i + 1)), kk = d[3] >= 1 || (d[3] > 0 && y0 < yl); [-1, 1].forEach((y) => { const kb = (o) => ornek([[cx + y * 9, y0 + o], [cx + y * w * 0.62 * ge, y0 - 5 + o], [cx + y * w * ge, y0 + 12 + o - 4 * sol * (kk ? 1 : 0)], [cx + y * w * 0.86 * ge, y0 + 28 + o]], 6); if (i < 9) a += S.cizgi(kb(6.6), { renk: kk ? 'crit' : 'muted', w: 4, soluk: !kk }); a += yol(dd(kb(0)), 'fina', 'stroke:var(--muted);stroke-width:5.6') + yol(dd(kb(0)), 'fina', 'stroke:color-mix(in srgb,var(--warn) 14%,var(--paper));stroke-width:3.6'); }); });
        a += yol(dd([[cx, 64 - 28], [cx, 390]]), 'fina', 'stroke:color-mix(in srgb,var(--warn) 50%,var(--paper));stroke-width:5');
        om.forEach(([ad, w, h]) => { const y0 = yv(ad); a += yol(`M${cx - w} ${f(y0 - h / 2 + 1)}Q${cx} ${f(y0 - h / 2 + 2.5)} ${cx + w} ${f(y0 - h / 2 + 1)}L${cx + w - 1.5} ${f(y0)}L${cx + w} ${f(y0 + h / 2 - 1)}Q${cx} ${f(y0 + h / 2 - 2.5)} ${cx - w} ${f(y0 + h / 2 - 1)}L${cx - w + 1.5} ${f(y0)}Z`, y0 > yl + 1 ? 'felc' : 'hueso') + elips(cx, y0, 2.4, 2.2, 'duz', 'opacity:.35'); });
        a += yol(`M${cx - 18} 362L${cx + 18} 362L${cx + 11} 388L${cx} 404L${cx - 11} 388Z`, 'felc');
        // klavikula + sternokleidomastoid + skalen
        [-1, 1].forEach((y) => {
          a += yol(egri([[cx + y * 6, 124], [cx + y * 30, 118], [cx + y * 58, 124], [cx + y * 82, 114]]), 'fina', 'stroke:var(--muted);stroke-width:7') + yol(egri([[cx + y * 6, 124], [cx + y * 30, 118], [cx + y * 58, 124], [cx + y * 82, 114]]), 'fina', 'stroke:color-mix(in srgb,var(--warn) 14%,var(--paper));stroke-width:4.6');
          a += yol(egri([[cx + y * 12, yv('C3')], [cx + y * 16, yv('C5')], [cx + y * 44, 116], [cx + y * 32, 119], [cx + y * 12, yv('C6')]], true), canli(d[1]), d[1] === 0.5 ? 'opacity:.6' : '');
          a += yol(egri([[cx + y * 42, 20], [cx + y * 52, 24], [cx + y * 34, 76], [cx + y * 12, 122], [cx + y * 4, 120], [cx + y * 24, 72]], true), 'músculo') + elips(cx + y * 47, 18, 9, 7, 'hueso');
        });
        // sinirler
        const fr = (y) => ornek([[cx + y * 9, yv('C4')], [cx + y * 24, yv('C6')], [cx + y * 26, 140], [cx + y * (y > 0 ? 46 : 26), 190], [cx + y * 44, 224 + dy]], 8);
        a += sin(fr(-1), d[2] > 0.1) + sin(fr(1), d[2] > 0.1) + sin(ornek([[cx - 8, 20], [cx - 22, 30], [cx - 34, 56]]), true);
        // lezyon
        a += yol(`M${cx - 30} ${f(yl - 3)}L${cx - 14} ${f(yl + 4)}L${cx - 4} ${f(yl - 5)}L${cx + 6} ${f(yl + 5)}L${cx + 16} ${f(yl - 4)}L${cx + 30} ${f(yl + 3)}`, 'fina', 'stroke:var(--crit);stroke-width:5;stroke-linejoin:round') + S.t(cx + 36, yl + 5, p.s, { c: 'b', renk: 'crit' });
        const et = (x, y, ad, hx, hy, u) => S.cizgi([[x < 180 ? x + 62 : x - 70, y - 4], [hx, hy]], { w: 1.2, renk: 'ink' }) + S.t(x, y, ad, { c: 'b k', a: x < 180 ? undefined : 'end', renk: u > 0.05 ? 'ink' : 'muted', lh: 15 });
        a += et(4, 30, ['Esternocleido-', 'mastoideo (XI)'], cx - 40, 46, 1) + et(356, 66, ['Escalenos', '(plexo cervical)'], cx + 26, 100, d[1]) + et(4, 190, ['Intercostales', '(torácicos)'], cx - 82, 190, d[3]) + et(356, 278, ['Diafragma', '(C3–C5)'], cx + 72, 246 + dy * 0.7, d[2]) + et(4, 336, ['Músculos', 'abdominales'], cx - 62, 334, d[4]);
        // sağ panel
        const ekg = [...Array(301).keys()].map((i) => { const x = (((t - 5 + i / 60) % at) + at) % at, q = (c, w, h) => h * Math.exp(-(((x - c) / w) ** 2)); return [20 + i * 1.07, 66 - q(0.1, 0.03, 5) + q(0.19, 0.012, 5) - q(0.22, 0.014, 34) + q(0.26, 0.013, 8) - q(0.46, 0.05, 8)]; });
        let b = `<rect x="10" y="6" width="340" height="88" rx="8" class="yb07a-cihaz" style="fill:var(--paper);stroke:var(--line)"/>` + S.cizgi(ekg, { renk: 'ok', w: 2 }) + S.t(340, 26, d[5] ? 'posible bradicardia' : 'ritmo de ejemplo', { a: 'end', c: 'b k', renk: d[5] ? 'crit' : 'ok' });
        b += boyuna(12, 146, 336, d[5] ? 30 : 18, t, { n: d[5] ? 7 : 10, hiz: d[5] ? 0.08 : 0.25 }) + S.t(180, 206, d[5] ? 'Vasodilatación por pérdida del tono simpático' : 'Tono vascular (ejemplo)', { a: 'middle', c: 'b k' });
        b += S.t(16, 238, 'PAM en Miller (mmHg), primeros 7 días', { c: 'b' }) + olcek(S, 16, 252, 328, { min: 50, max: 110, bant: [[85, 90, 'accent', 0.7]], isaret: [85, 90] });
        // solunum izi
        b += `<rect x="10" y="304" width="340" height="106" rx="8" class="yb07a-cihaz" style="fill:var(--paper);stroke:var(--line)"/>` + S.t(20, 322, 'Volumen respiratorio (esquemático)', { c: 'k' });
        const gv = p.s === 'C2' ? 0.05 : p.s === 'C4' ? 0.28 : p.s === 'C6' ? 0.55 : p.s === 'T4' ? 0.7 : p.s === 'T8' ? 0.88 : 1;
        b += S.cizgi([...Array(161).keys()].map((i) => [20 + i * 2, 398 - 62 * gv * Math.max(0, Math.sin((t - 8 + i / 20) * 1.5))]), { renk: gv < 0.4 ? 'crit' : 'basic', w: 2.8 });
        return iki(S, 415, a, b);
      },
      metin: (p) => 'Modelo de lesión completa. ' + ({ C2: `<b>C2.</b> Las raíces del nervio frénico (C3–C5) están por debajo de la lesión; el diafragma y los músculos intercostales y abdominales no funcionan. El esternocleidomastoideo puede no estabilizar la pared torácica.`, C4: `<b>C4.</b> Se afecta una parte de las raíces frénicas y el diafragma se debilita; los músculos intercostales y abdominales no funcionan.`, C6: `<b>C6.</b> El diafragma funciona, pero los músculos intercostales y abdominales no lo apoyan. Puede haber insuficiencia respiratoria incluso con una lesión por debajo de C5.`, T4: `<b>T4.</b> Se conservan los intercostales superiores; se pierde el apoyo de los intercostales inferiores y de los músculos abdominales.`, T8: `<b>T8.</b> Se conservan el diafragma y la mayoría de los intercostales; disminuye el apoyo de los músculos abdominales.`, T12: `<b>T12.</b> Los músculos respiratorios se conservan en gran parte.` })[p.s] + (D[p.s][5] ? ' Miller da un riesgo del 85% de inestabilidad cardiovascular grave en las lesiones por encima de T7.' : '') + ` El objetivo de PAM de 7 días de Miller refleja el enfoque antiguo. Los trazados de la función muscular, el ritmo y el volumen son representativos. ${K(1122)}` });
  };
})();
