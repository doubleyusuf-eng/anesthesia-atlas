/* yb07b: SAK, İSK, status, GBS/MG, SSS enfeksiyonu ve beyin ölümü şekilleri (tarif: docs/tasarim/yb07b.md) */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K = (s) => `[[K8 C2 s. ${s}]]`;
  const f = (v) => (Math.round(+v * 10) / 10).toString();
  const { lerp, clamp } = window.SEKIL.yardim(false);
  const bol = (v, a, b) => clamp((v - a) / (b - a), 0, 1);

  /* ---------- geometri yardımcıları ---------- */
  const yol = (d, cls, st) => `<path d="${d}" class="yb07b-${cls}"${st ? ` style="${st}"` : ''}/>`;
  const G = (x, y, ic, s, r) => `<g transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${s && s !== 1 ? ` scale(${(+s).toFixed(3)})` : ''}">${ic}</g>`;
  const Y = (ic) => `<g class="yb07b-y">${ic}</g>`;
  const cember = (x, y, r, cls, st) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(0, r))}" class="yb07b-${cls}"${st ? ` style="${st}"` : ''}/>`;
  const elips = (x, y, a, b, cls, st, r) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(Math.max(0, a))}" ry="${f(Math.max(0, b))}" class="yb07b-${cls}"${st ? ` style="${st}"` : ''}${r ? ` transform="rotate(${f(r)} ${f(x)} ${f(y)})"` : ''}/>`;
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
    const z = { kitle: 0, kay: 0, tent: 0, inis: 0, bos: 0, kap: 0, su: 0, vent: 1, v4: 1, v4x: 0, kan: 0, renk: [], ...o }, an = JSON.stringify(z);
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
      const parca = (i, j) => yol(dd([...b.slice(i, j), ...a.slice(i, j).reverse()], true), 'kemik');
      if (yan < 0 && z.kap) {
        s += parca(0, 11) + parca(31, n);
        s += G(-34 * z.kap, -22 * z.kap, parca(11, 31));
      } else s += parca(0, n);
      s += yol(dd([[yan * 15, 112], [yan * 24, 122], [yan * 21, 168], [yan * 13, 168], [yan * 14, 130]], true), 'kemik');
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
    const v4 = z.v4 * (1 - 0.45 * C), VC = z.kan ? 'kan' : 'vent';
    s += yol(dd([[kx(-2), -4], [kx(16), 16], [kx(34) * 0.7, 38]]), 'bosc', `stroke-width:${f(Math.max(1, 3.4 * (1 - 0.8 * B)))}`);
    s += yol(egri([[z.v4x, 36], [8 * v4 + z.v4x, 48], [z.v4x, 64], [-8 * v4 + z.v4x, 48]], true), VC);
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
      s += `<g>${yol(dd([...d1.pts, ...m], true), 'gri', cls ? `fill:color-mix(in srgb,var(--${cls === 'soluk' ? 'c-clin' : 'crit'}) ${cls === 'soluk' ? 48 : 58}%,var(--paper))` : '')}`;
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
    s += yol(egri([[-34 + 12 * A, -50], [-14 + 18 * A, -44], [8 + 16 * A, -42 + 2 * A], [34 + 9 * A, -50]]), 'ak', 'fill:none;stroke:color-mix(in srgb,var(--yb07b-doku) 15%,var(--paper));stroke-width:8');
    // yan ventriküller, Monro, üçüncü ventrikül
    const V = [[4, -35], [18, -42], [35, -47], [42, -40], [32, -33], [18, -29], [7, -27]];
    const vS = [-1, 1].map((yan) => { const k = z.vent * (1 - 0.2 * z.bos) * (yan < 0 ? 1 - 0.55 * A : 1 + 0.3 * A * (z.kitle ? 1 : 0)); const mx = 20, my = -36; return ayna(V.map((q) => [mx + (q[0] - mx) * lerp(1, k, 0.5), my + (q[1] - my) * k]), yan).map((q) => [q[0] + A * (yan < 0 ? 17 : 13), q[1] + 1]); });
    const x3 = 17 * A, w3 = Math.max(0.8, 2.8 * (1 - 0.65 * Math.max(A, B)) * z.vent);
    [0, 1].forEach((k) => { const yan = k ? 1 : -1, mw = yan < 0 ? Math.max(0.6, 3 * (1 - 0.85 * A)) : 2.6; s += yol(dd([[vS[k][6][0], vS[k][6][1] - 2], [x3 + yan, -22]]), 'bosc', `stroke-width:${f(mw)};stroke:color-mix(in srgb,var(--c-basic) 75%,var(--paper))`); });
    s += yol(egri([[x3, -26], [x3 + w3, -16], [lerp(x3, kx(-4), 0.6), -3], [x3 - w3, -16]], true), VC);
    vS.forEach((p) => { s += yol(egri(p, true), VC); });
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
  function boyuna(x, y, w, r, t, o = {}) { // boyuna kesit; r yarıçap ya da (u)=>yarıçap
    const rf = typeof r === 'function' ? r : () => r, d = o.duvar || 7, N = 30, u = [...Array(N + 1).keys()].map((i) => i / N);
    const ust = (e) => u.map((k) => [x + k * w, y - rf(k) - e]), alt = (e) => u.map((k) => [x + k * w, y + rf(k) + e]).reverse();
    let s = yol(dd([...ust(d), ...alt(d)], true), o.ven ? 'venb' : 'duvar') + yol(dd([...ust(0), ...alt(0)], true), 'lumen', o.ven ? 'fill:color-mix(in srgb,var(--c-clin) 20%,var(--paper))' : '');
    if (!o.ven) for (let k = 0; k < w / 14; k++) { const q = (k + 0.5) / (w / 14), R = rf(q) + d / 2; s += elips(x + q * w, y - R, 4, 1.4, 'duz') + elips(x + q * w, y + R, 4, 1.4, 'duz'); }
    const n = o.n || 8;
    for (let i = 0; i < n; i++) { const q = (((t || 0) * (o.hiz ?? 0.25) + i / n) % 1 + 1) % 1; s += eri(x + 6 + q * (w - 12), y + (rf(q) - 5) * 0.8 * Math.sin(i * 2.3 + 1) * (rf(q) > 5 ? 1 : 0), Math.min(5, rf(q) * 0.6), i * 31); }
    return s;
  }
  const iris = (x, y, r, pr) => cember(x, y, r, 'iris') + [...Array(18).keys()].map((i) => { const a = (i / 18) * 2 * Math.PI; return yol(dd([[x + (pr + 1) * Math.cos(a), y + (pr + 1) * Math.sin(a)], [x + (r - 1.5) * Math.cos(a), y + (r - 1.5) * Math.sin(a)]]), 'ince', 'stroke:color-mix(in srgb,var(--c-basic) 45%,black);opacity:.55;stroke-width:.8'); }).join('') + cember(x, y, pr, 'pupil') + cember(x - r * 0.28, y - r * 0.3, r * 0.13, 'pupil', 'fill:white');
  /* göz: ac = kapak açıklığı 0–1 */
  function goz(x, y, w, ac, pr) {
    const h = w * 0.36, u = [[-w, 0], [-w * 0.5, -h * 0.85 * ac + h * 0.18 * (1 - ac)], [0, -h * ac + h * 0.3 * (1 - ac)], [w * 0.5, -h * 0.85 * ac + h * 0.18 * (1 - ac)], [w, 0]], a = [[w, 0], [w * 0.5, h * 0.62], [0, h * 0.8], [-w * 0.5, h * 0.62], [-w, 0]];
    const id = `yb07b-g${Math.round(x)}-${Math.round(y)}-${Math.round(w)}`;
    const acik = dd([...ornek(u), ...ornek(a)], true), tam = dd([...ornek([[-w, 0], [-w * 0.55, -h * 0.95], [0, -h * 1.3], [w * 0.55, -h * 0.95], [w, 0]]), ...ornek(a)], true);
    let s = yol(tam, 'deri') + `<clipPath id="${id}"><path d="${acik}"/></clipPath><g clip-path="url(#${id})">${yol(tam, 'sklera')}${iris(0, -h * 0.1, h * 0.84, pr || h * 0.32)}</g>` + yol(acik, 'ince', 'stroke:var(--ink);stroke-width:2');
    for (let i = 0; i < 9; i++) { const q = ornek(u, 4)[3 + i] || [0, 0], e = ac > 0.2 ? -1 : 0.9; s += yol(dd([q, [q[0] * 1.07, q[1] + e * 7]]), 'ince', 'stroke:var(--ink);stroke-width:1.5'); }
    return G(x, y, s);
  }
  const akcigerSekli = (yan, g = 1) => egri(ayna([[9, -30], [20, -46], [36, -40], [49, -8], [54, 28 * g], [46, 41 * g], [26, 33 * g], [12, 37 * g], [13, 12], [8, -8]], yan), true);

  const kutuR = (x, y, w, h, cls, st, r = 4) => `<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0, w))}" height="${f(Math.max(0, h))}" rx="${r}" class="yb07b-${cls}"${st ? ` style="${st}"` : ''}/>`;
  const dizi = (n) => [...Array(n).keys()];
  const yumusak = (u) => { const v = clamp(u, 0, 1); return v * v * (3 - 2 * v); };
  const gs = (x, m, w, a) => a * Math.exp(-(((x - m) / w) ** 2));
  const soluk = (on, ic) => `<g style="opacity:${on ? 1 : 0.26}">${ic}</g>`;
  /* örneklenmiş noktalardan doğrusal ara değer */
  const ara = (p, x) => { if (x <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (x <= p[i][0]) return lerp(p[i - 1][1], p[i][1], (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0] || 1)); return p[p.length - 1][1]; };

  /* ---------- çok seçenekli sahne: birden çok seçenek grubu + anahtar + kaydırıcı ----------
     p._d: son seçimden beri geçen süre (sn) */
  function cok(el, cfg) {
    const { ticker, RM } = window.VIZ_YARDIM, p = {};
    const seg = cfg.seg || [], anah = cfg.anah || [], par = cfg.param || [];
    seg.forEach((s) => { p[s.id] = s.deger || s.liste[0].d; }); anah.forEach((a) => { p[a.id] = !!a.deger; }); par.forEach((k) => { p[k.id] = k.deger; });
    const bic = (k) => (k.yaz ? k.yaz(p[k.id]) : (+p[k.id]).toFixed(k.adim < 1 ? 1 : 0) + (k.birim ? ' ' + k.birim : ''));
    el.classList.add('sk', 'yb07b-s');
    el.innerHTML = `<div class="sk-ust">${seg.map((s, i) => `<div class="yb07b-gr" data-gr="${i}"><span>${s.ad}</span><div class="seg" role="group" aria-label="${s.ad}">${s.liste.map((o) => `<button type="button" data-id="${s.id}" data-v="${o.d}">${o.ad}</button>`).join('')}</div></div>`).join('')}${anah.length ? `<div class="yb07b-gr" data-an><span>${cfg.anahAd || 'Situation'}</span><div class="seg" role="group" aria-label="${cfg.anahAd || 'Situation'}">${anah.map((a) => `<button type="button" data-an="${a.id}">${a.ad}</button>`).join('')}</div></div>` : ''}</div><div class="sk-svgw"></div><div class="sk-alt">${par.length ? `<div class="sk-param">${par.map((k) => `<label class="sk-rng" data-pr="${k.id}"><span>${k.ad}: <b data-o="${k.id}"></b></span><input type="range" min="${k.min}" max="${k.max}" step="${k.adim}" value="${k.deger}" data-k="${k.id}" aria-label="${k.ad}"></label>`).join('')}</div>` : ''}${cfg.hareket && !RM ? '<div class="btn-row"><button type="button" class="btn ghost sk-oyn" aria-pressed="true">❚❚ Pause</button></div>' : ''}</div>`;
    const viz = el.closest('.viz'), cap = viz && viz.querySelector('.viz-cap'), kutu = el.querySelector('.sk-svgw');
    let t = 0, oyn = !!cfg.hareket && !RM, son = null;
    p._d = RM ? 99 : 0;
    const draw = () => {
      const dar = el.clientWidth > 0 && el.clientWidth < 560, V = dar ? cfg.vbDar : cfg.vb, S = SEKIL.yardim(dar);
      S.w = V[0]; S.h = V[1];
      kutu.innerHTML = `<svg viewBox="0 0 ${V[0]} ${V[1]}" class="sk-svg" role="img" aria-label="${cfg.baslik}">${cfg.ciz(S, RM ? 99 : t, p)}</svg>`;
      const m = cfg.metin(p, t); if (cap && m !== son) { son = m; cap.innerHTML = window.REF ? window.REF(m) : m; }
    };
    const esle = () => {
      if (cfg.duzelt) cfg.duzelt(p);
      el.querySelectorAll('[data-id]').forEach((b) => b.setAttribute('aria-pressed', p[b.dataset.id] === b.dataset.v));
      el.querySelectorAll('button[data-an]').forEach((b) => b.setAttribute('aria-pressed', p[b.dataset.an]));
      seg.forEach((s, i) => { if (s.goster) el.querySelector(`[data-gr="${i}"]`).hidden = !s.goster(p); });
      anah.forEach((a) => { if (a.goster) el.querySelector(`button[data-an="${a.id}"]`).hidden = !a.goster(p); });
      par.forEach((k) => { el.querySelector(`[data-o="${k.id}"]`).textContent = bic(k); const g = el.querySelector(`[data-k="${k.id}"]`); if (+g.value !== p[k.id]) g.value = p[k.id]; if (k.goster) el.querySelector(`[data-pr="${k.id}"]`).hidden = !k.goster(p); });
      draw();
    };
    const sec = () => { p._d = RM || !cfg.hareket ? 99 : 0; esle(); };
    el.addEventListener('input', (e) => { const k = e.target.dataset.k; if (k) { p[k] = +e.target.value; p._k = k; esle(); } });
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.id) { p[b.dataset.id] = b.dataset.v; sec(); }
      else if (b.dataset.an) { p[b.dataset.an] = !p[b.dataset.an]; sec(); }
      else if (b.classList.contains('sk-oyn')) { oyn = !oyn; b.setAttribute('aria-pressed', oyn); b.textContent = oyn ? '❚❚ Pause' : '▶ Play'; }
    });
    /* şekil içi dokunma: her karede yeniden çizildiği için click değil pointerdown */
    kutu.addEventListener('pointerdown', (e) => { const z = e.target.closest('[data-z]'); if (!z) return; z.dataset.z.split(';').forEach((q) => { const [a, b] = q.split(':'); p[a] = b; }); sec(); });
    const dur = cfg.hareket && !RM ? ticker(el, (dt) => { if (oyn) { t += dt; p._d += dt; draw(); } }) : () => {};
    const ro = window.ResizeObserver ? new ResizeObserver(() => { const d = el.clientWidth < 560; if (d !== ro.dar) { ro.dar = d; draw(); } }) : null;
    if (ro) { ro.dar = el.clientWidth < 560; ro.observe(el); }
    if (!cfg.hareket) p._d = 99;
    esle();
    return () => { dur(); if (ro) ro.disconnect(); };
  }

  /* ---------- eksen boyunca kalınlığı değişen boru ---------- */
  function boru(p, rf, cls, st, e = 0) {
    const s = ornek(p, 10), n = s.length - 1, A = [], B = [];
    s.forEach((q, i) => { const a = s[Math.max(0, i - 1)], b = s[Math.min(n, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / h, ny = (a[0] - b[0]) / h, r = (typeof rf === 'function' ? rf(i / n) : rf) + e; A.push([q[0] + nx * r, q[1] + ny * r]); B.push([q[0] - nx * r, q[1] - ny * r]); });
    return yol(dd([...A, ...B.reverse()], true), cls, st);
  }

  /* ---------- aksiyel beyin kesiti (merkez 0,0; ±136 × ±182) ---------- */
  const KAFA = [[0, -172], [58, -160], [106, -112], [128, -40], [126, 40], [104, 112], [58, 158], [0, 172]];
  const YARIM = [[8, -156], [52, -146], [95, -103], [115, -38], [114, 38], [94, 102], [52, 144], [8, 156]];
  let aksBellek = null;
  function aksiyel() {
    if (aksBellek) return aksBellek;
    const halka = (r) => { const q = KAFA.map((z) => [z[0] * r, z[1] * r]); return egri([...q, ...ayna(q.slice(1, -1), -1).reverse()], true); };
    let g = yol(halka(1.065), 'deri') + yol(halka(1.02), 'kemik') + yol(halka(0.935), 'bos');
    [-1, 1].forEach((y) => {
      const q = girus(ayna(YARIM, y), 17, 4.5, [y * 50, 0]);
      g += yol(dd([...q.pts, [3 * y, 150], [3 * y, -150]], true), 'gri') + yol(dd([...girus(ayna(YARIM, y), 17, 9, [y * 50, 0], 10).pts, [8 * y, 142], [8 * y, -142]], true), 'ak');
      q.vadi.forEach((z, i) => { g += yol(dd([[z[0], z[1]], [z[0] - z[2] * (i % 2 ? 22 : 14) + z[3] * 2, z[1] - z[3] * (i % 2 ? 22 : 14)]]), 'bosc', 'stroke-width:2.6'); });
      g += yol(egri(ayna([[112, -30], [92, -34], [80, -18], [70, 4]], y)), 'bosc', 'stroke-width:4');
      g += elips(y * 44, -22, 10, 22, 'kok', '', y * -22) + elips(y * 22, 10, 13, 17, 'kok', '', y * 14);
      g += yol(egri(ayna([[5, -20], [10, -50], [24, -72], [32, -66], [25, -44], [13, -18]], y), true), 'vent') + yol(egri(ayna([[14, 40], [30, 54], [38, 84], [30, 92], [22, 66]], y), true), 'vent');
    });
    g += yol(dd([[0, -158], [0, -78]]), 'dura', 'stroke-width:2.6') + yol(dd([[0, 92], [0, 158]]), 'dura', 'stroke-width:2.6') + yol(egri([[0, -12], [2, 2], [0, 18], [-2, 2]], true), 'vent');
    return (aksBellek = g);
  }
  /* orta serebral arter alanı: cek 0–1 çekirdek oranı; kurtuldu: penumbra reperfüze */
  const ALAN = [[50, -12], [76, -76], [104, -74], [121, -34], [121, 28], [104, 76], [74, 52]];
  const HEMI = dd([...girus(YARIM, 17, 4.5, [50, 0]).pts, [3, 150], [3, -150]], true);
  function infarkt(id, o) {
    const c = [84, 2], k = Math.sqrt(o.cek), ck = ALAN.map((q) => [lerp(c[0], q[0], k), lerp(c[1], q[1], k)]);
    return `<clipPath id="${id}"><path d="${HEMI}"/></clipPath><g clip-path="url(#${id})">${yol(egri(ALAN, true), 'pen', `fill:var(--${o.kurtuldu ? 'ok' : 'warn'});opacity:${o.pen ?? 0.72}`)}${yol(egri(ck, true), 'kitle', 'opacity:.94')}</g>`;
  }
  const MCA = [[[4, 22], [26, 14], [46, 4], [64, -6]], [[64, -6], [84, -24], [98, -52]], [[64, -6], [88, -2], [112, 6]], [[64, -6], [80, 20], [96, 54]]];

  /* ---------- cihaz simgeleri (merkez 0,0) ---------- */
  const IK = {
    siringa: (r = 'accent') => `${yol('M-32 0H-50M-50 -9V9', 'ince', 'stroke:var(--ink);stroke-width:3')}${kutuR(-32, -9, 52, 18, 'cam', '', 3)}${kutuR(-16, -7.5, 35, 15, 'duz', `fill:var(--${r});opacity:.7`, 2)}${kutuR(-19, -7.5, 4, 15, 'duz', 'fill:var(--ink);opacity:1', 1)}${dizi(4).map((i) => yol(`M${-6 + i * 7} -8V-3`, 'ince', 'stroke:var(--ink)')).join('')}${yol('M20 -4H25V4H20ZM25 0H44', 'device')}`,
    torba: (r = 'c-basic', u = 0.7) => `${yol('M0 -42V-34', 'ince', 'stroke:var(--ink);stroke-width:2.5')}${yol('M-17 -34H17Q22 -34 22 -28V12Q22 22 7 25H-7Q-22 22 -22 12V-28Q-22 -34 -17 -34Z', 'cam')}${yol(`M-19.500 ${f(20 - 48 * u)}H19.500V11Q19 19 6 22H-6Q-19 19 -19.500 11Z`, 'duz', `fill:var(--${r});opacity:.5`)}${kutuR(-5, 25, 10, 14, 'cam', '', 3)}${yol('M0 39V52', 'ince', 'stroke:var(--ink);stroke-width:2')}`,
    tup: () => { const q = [[-36, 18], [-24, -18], [8, -26], [30, 0], [34, 34]]; return `${elips(33, 20, 12, 9, 'device', 'fill:var(--c-basic-soft)')}${boru(q, 5.5, 'cam', 'stroke-width:1.6')}${yol(egri(q), 'ince', 'stroke:var(--c-basic);stroke-width:1.4')}${kutuR(-46, 16, 20, 13, 'device', '', 3)}`; },
    maske: () => `${yol('M-26 16Q-32 -14 -8 -27Q0 -31 8 -27Q32 -14 26 16Q0 34 -26 16Z', 'cam')}${yol('M-26 16Q0 34 26 16Q28 23 22 27Q0 41 -22 27Q-28 23 -26 16Z', 'duz', 'fill:var(--c-basic);opacity:.55')}${kutuR(-8, -15, 16, 16, 'device', '', 4)}${boru([[0, -8], [14, -26], [34, -30], [50, -20]], 4.5, 'device')}`,
    pompa: (r = 'c-clin') => `${kutuR(-32, -22, 64, 44, 'device', '', 7)}${kutuR(-26, -17, 34, 18, 'ekran', 'stroke-width:1', 3)}${yol('M-22 -7L-14 -12L-6 -7L2 -12', 'ince', `stroke:var(--${r});stroke-width:2`)}${[14, 24].map((x) => cember(x, -8, 3.5, 'cam')).join('')}${kutuR(-24, 6, 40, 9, 'cam', '', 2)}${kutuR(-14, 7, 29, 7, 'duz', `fill:var(--${r});opacity:.7`, 1)}${yol('M16 10.500H40', 'ince', 'stroke:var(--ink);stroke-width:2')}`,
    kan: () => `${kutuR(-9, -22, 18, 52, 'cam', '', 8)}${yol('M-7 -2H7V22Q6 28 0 28Q-6 28 -7 22Z', 'duz', 'fill:var(--crit);opacity:.85')}${kutuR(-11, -32, 22, 13, 'device', 'fill:var(--warn)', 3)}`,
    prob: () => `${yol(egri([[-26, -34], [-34, -20], [-20, -6], [-12, -16]]), 'ince', 'stroke:var(--ink);stroke-width:4')}${yol('M-18 -24L-4 -32Q4 -34 8 -26L14 -8L-4 2L-14 -10Z', 'device')}${yol('M-4 2L14 -8L40 26Q22 42 -2 36Z', 'duz', 'fill:var(--c-basic);opacity:.35')}${yol('M4 10Q12 4 18 10Q24 18 14 28Q2 20 4 10Z', 'lumen')}`,
    bt: () => `${kutuR(-46, -44, 92, 84, 'device', '', 20)}${cember(0, -6, 25, 'cam')}${cember(0, -6, 31, 'ince', 'stroke:var(--accent);stroke-width:2;stroke-dasharray:6 5')}${yol('M-13 8H13L16 14H-16Z', 'device', 'fill:var(--c-basic-soft)')}${kutuR(-8, 14, 16, 30, 'device', '', 2)}${yol('M-28 40H28V46H-28Z', 'device')}${cember(0, -8, 10, 'kemik')}${cember(0, -8, 7, 'gri')}`,
    termo: (u = 0.4) => `${yol('M-6 -32Q-6 -38 0 -38Q6 -38 6 -32V12A12 12 0 1 1 -6 12Z', 'cam')}${cember(0, 22, 8, 'duz', 'fill:var(--crit);opacity:1')}${yol(`M0 22V${f(14 - 44 * u)}`, 'ince', 'stroke:var(--crit);stroke-width:5;stroke-linecap:round')}${dizi(5).map((i) => yol(`M8 ${-28 + i * 9}H14`, 'ince', 'stroke:var(--ink)')).join('')}`,
    ekran: (iz, r = 'ok') => `${kutuR(-38, -28, 76, 52, 'ekran', '', 6)}${yol(iz, 'ince', `stroke:var(--${r});stroke-width:2.4;stroke-linejoin:round`)}${yol('M-8 24L-12 34H12L8 24Z', 'device')}`,
    beyin: (() => { const p = [[-34, 4], [-37, -10], [-25, -27], [0, -34], [24, -28], [38, -8], [33, 8], [14, 12], [-10, 10], [-24, 14]], q = girus([...p, p[0]], 17, 3.2, [0, -8]); return `${yol('M2 6Q8 18 5 38H16Q16 18 18 8Z', 'kok')}${elips(23, 17, 15, 9, 'kok')}${dizi(3).map((i) => yol(`M${11 + i * 2} ${13 + i * 4}Q23 ${18 + i * 4} ${36 - i * 2} ${12 + i * 4}`, 'folya')).join('')}${yol(dd(q.pts, true), 'gri')}${q.vadi.map((v, i) => yol(egri([[v[0], v[1]], [v[0] - v[2] * 7 + v[3] * 4, v[1] - v[3] * 7 - v[2] * 4], [v[0] - v[2] * (i % 2 ? 17 : 11), v[1] - v[3] * (i % 2 ? 17 : 11)]]), 'folya', 'stroke-width:1.6')).join('')}${yol(egri([[-20, 8], [-6, -2], [10, -6], [20, -12]]), 'folya', 'stroke-width:2.4')}`; })(),
    kalp: `${yol('M-6 -18Q-10 -38 4 -42Q20 -44 22 -26', 'ince', 'stroke:var(--crit);stroke-width:9;stroke-linecap:round')}${yol('M-18 -14V-38', 'ince', 'stroke:var(--c-clin);stroke-width:8;stroke-linecap:round')}${yol('M0 -16Q4 -30 18 -30', 'ince', 'stroke:var(--c-clin);stroke-width:8;stroke-linecap:round')}${yol('M-24 -14Q-12 -24 2 -18Q18 -24 27 -10Q36 8 22 30Q16 40 8 36Q-16 28 -26 8Q-30 -4 -24 -14Z', 'duvar')}${yol('M6 -16Q12 6 14 34M8 -4Q18 2 26 0M10 10Q2 16 -6 14', 'ince', 'stroke:color-mix(in srgb,var(--crit) 60%,var(--ink));stroke-width:2')}`,
    belge: `${yol('M-24 -34H12L26 -20V34H-24Z', 'device', 'fill:var(--paper)')}${yol('M12 -34V-20H26', 'device')}${dizi(4).map((i) => yol(`M-16 ${-18 + i * 9}H${i === 3 ? 0 : 16}`, 'ince', 'stroke:var(--muted);stroke-width:2.4')).join('')}${cember(12, 21, 8, 'ince', 'stroke:var(--crit);stroke-width:2.4')}${yol('M-16 26Q-11 15 -8 24T0 22', 'ince', 'stroke:var(--c-basic);stroke-width:2')}`,
    kesi: `${yol('M-36 8Q0 -10 36 8V34H-36Z', 'deri')}${yol('M-22 12Q0 1 22 12Q0 22 -22 12Z', 'kan')}${dizi(4).map((i) => yol(`M${-14 + i * 9} 5L${-12 + i * 9} 19`, 'ince', 'stroke:color-mix(in srgb,var(--crit) 30%,var(--paper));stroke-width:1.4')).join('')}${yol('M8 8L18 -8L24 -4Q18 8 8 8Z', 'cam')}${yol('M18 -8L38 -36L43 -32L24 -4Z', 'device')}`,
    kap: `${kutuR(-34, -8, 68, 42, 'device', 'fill:var(--c-basic-soft)', 5)}${kutuR(-38, -18, 76, 13, 'device', '', 4)}${yol('M-16 -18V-30H16V-18', 'ince', 'stroke:var(--ink);stroke-width:4;stroke-linejoin:round')}${yol('M-8 2Q6 -4 10 8Q13 22 0 28Q-8 28 -6 20Q0 14 -5 10Q-12 6 -8 2Z', 'kan')}${yol('M-4 15Q-16 16 -18 30', 'ince', 'stroke:var(--warn);stroke-width:3')}`,
    bileklik: (r) => `${kutuR(-15, -6, 30, 12, 'device', 'fill:var(--paper)', 6)}${kutuR(-8, -4, 12, 8, 'duz', `fill:var(--${r});opacity:.9`, 2)}${cember(10, 0, 2, 'pupil', 'fill:var(--ink)')}`,
    damlalik: (t, hizli) => `${kutuR(-16, -50, 32, 46, 'cam', '', 7)}${yol('M-14 -18H14V-10Q14 -6 9 -6H-9Q-14 -6 -14 -10Z', 'duz', 'fill:var(--c-basic);opacity:.6')}${hizli ? cember(0, lerp(-46, -20, (t * 1.1) % 1), 3.4, 'vent') : ''}${yol('M0 -4V10', 'ince', 'stroke:var(--ink);stroke-width:2')}${yol('M-20 10H20V52Q20 58 14 58H-14Q-20 58 -20 52Z', 'cam')}${yol('M-18 34H18V51Q18 56 13 56H-13Q-18 56 -18 51Z', 'duz', 'fill:var(--c-basic);opacity:.55')}`
  };
  const isaret = (S, x, y, tip) => { const r = { evet: 'ok', belki: 'warn', hayir: 'crit' }[tip]; return S.daire(x, y, 9, { dolgu: r, renk: 'paper', w: 2 }) + yol(tip === 'evet' ? `M${x - 4} ${y}L${x - 1} ${y + 4}L${x + 5} ${y - 4}` : tip === 'hayir' ? `M${x - 4} ${y - 4}L${x + 4} ${y + 4}M${x + 4} ${y - 4}L${x - 4} ${y + 4}` : `M${x - 5} ${y}H${x + 5}`, 'ince', 'stroke:var(--paper);stroke-width:2.4;stroke-linecap:round'); };

  /* ========== 1. SAK zaman çizgisi ========== */
  VIZ.yb07b_zaman = (el) => {
    const EG = {
      rb: ornek([[0, 0.7], [0.3, 0.95], [0.7, 0.93], [1.2, 0.5], [2, 0.22], [3.5, 0.17], [7, 0.17], [14, 0.16], [28, 0.13]], 10),
      eb: ornek([[0, 0.1], [0.5, 0.58], [1.3, 0.62], [2.2, 0.36], [3, 0]], 10),
      gs: ornek([[3, 0], [3.15, 0.04], [4, 0.36], [5, 0.74], [6, 0.82], [7, 0.75], [10, 0.5], [14, 0.28], [21, 0.1], [28, 0.02]], 10)
    };
    const RN = { rb: 'crit', eb: 'warn', gs: 'clin' };
    return cok(el, { baslik: 'Timing of risks and treatments in the days after subarachnoid haemorrhage', vb: [720, 440], vbDar: [360, 478],
      param: [{ id: 'g', ad: 'Day after the bleed', min: 0, max: 28, adim: 0.5, deger: 5.5 }],
      ciz: (S, t, p) => {
        const x0 = 26, W = S.w - x0 - 14, orta = 0.6, X = (g) => x0 + W * (g <= 7 ? (g / 7) * orta : orta + ((g - 7) / 21) * (1 - orta)), yb = 232, Yy = (u) => yb - u * 194;
        let s = '';
        dizi(8).forEach((g) => { s += `<line x1="${f(X(g))}" x2="${f(X(g))}" y1="26" y2="${yb}" class="sk-izgara"/>`; });
        [14, 21, 28].forEach((g) => { s += `<line x1="${f(X(g))}" x2="${f(X(g))}" y1="26" y2="${yb}" class="sk-izgara"/>`; });
        ['rb', 'gs', 'eb'].forEach((k) => { const q = EG[k].map((z) => [X(z[0]), Yy(Math.max(0, z[1]))]); s += `<path d="${dd([[q[0][0], yb], ...q, [q[q.length - 1][0], yb]], true)}" style="fill:${S.renk(RN[k])};opacity:.24"/>` + S.cizgi(q, { renk: RN[k], w: 3 }); });
        s += S.cizgi([[x0, 22], [x0, yb], [x0 + W, yb]], { w: 1.8, renk: 'muted' }) + `<path d="M${f(X(7) + 5)} ${yb - 7}l5 14M${f(X(7) + 11)} ${yb - 7}l5 14" style="stroke:var(--ink);stroke-width:2"/>`;
        [0, 1, 2, 3, 4, 5, 6, 7, 14, 21, 28].forEach((g) => { s += S.t(X(g), yb + 18, String(g), { a: g === 28 ? 'end' : 'middle', c: 'k m' }); });
        const gx = X(p.g); s += S.cizgi([[gx, 22], [gx, yb + 184]], { renk: 'ink', w: 2, kesik: true });
        s += S.t(14, 130, 'Risk (qualitative)', { a: 'middle', c: 'k', r: -90 });
        s += S.t(X(0.95) + 8, 40, S.dar ? ['Rebleeding', 'first 24 h 4–15%'] : 'Rebleeding: first 24 h 4–15%', { c: 'b k', renk: 'crit' }) + S.t(x0 + W, Yy(0.17) - 10 - (S.dar ? 34 : 24), S.dar ? '' : 'then 1–2% per day', { a: 'end', c: 'b k', renk: 'crit' });
        if (S.dar) s += S.t(x0 + W, Yy(0.34), ['then', '1–2% per day'], { a: 'end', c: 'b k', renk: 'crit' });
        s += S.t(X(1.9), Yy(0.52), S.dar ? ['Early', 'injury'] : ['Early brain injury', 'first 72 h'], { c: 'b k', renk: 'warn' }) + S.t(X(7) + 6, Yy(0.82), S.dar ? ['DCI peak', 'days 5–7'] : 'Delayed cerebral ischaemia: peak on days 5–7', { c: 'b k', renk: 'clin' });
        // tedavi ve olay çubukları
        const B = [['Ideally secure within 24 h', 0, 1, 'ok'], ['K8: if delayed, antifibrinolytic therapy for &lt;72 h', 0, 3, 'warn', 1], ['Late hydrocephalus: days 3–21', 3, 21, 'basic'], ['Nimodipine: 21 days', 0, 21, 'accent']];
        B.forEach((b, i) => { const y = yb + 44 + i * 40, on = p.g >= b[1] && (b[4] ? p.g < b[2] : p.g <= b[2]); s += soluk(on, `<rect x="${f(X(b[1]))}" y="${y + 6}" width="${f(X(b[2]) - X(b[1]))}" height="11" rx="5.500" style="fill:${b[4] ? 'none' : S.renk(b[3])};stroke:${S.renk(b[3])};stroke-width:2${b[4] ? ';stroke-dasharray:6 4' : ''}"/>`) + S.t(X(b[1]) + 2, y, b[0], { c: on ? 'b k' : 'k m' }); });
        
        Object.keys(EG).forEach((k) => { const e = EG[k]; if (p.g >= e[0][0] && p.g <= e[e.length - 1][0]) s += S.daire(gx, Yy(Math.max(0, ara(e, p.g))), 6.5, { dolgu: RN[k], renk: 'paper', w: 2 }); });
        return s + S.t(x0 + W, S.h - 6, 'Day (scale compressed after day 7)', { a: 'end', c: 'k' });
      },
      metin: (p) => { const g = p.g, a = String(g); return g <= 1 ? `<b>Day ${a}: rebleeding.</b> The risk is highest in the first 24 hours (4–15%). In K8 the systolic target before securing is &lt;140 mmHg. ${K('1123–1124')}`
        : g < 3 ? `<b>Day ${a}: early brain injury.</b> Blood pressure and oxygenation are critical in the first 72 hours. While the aneurysm remains unsecured, the risk of rebleeding persists. ${K(1123)}`
          : g < 5 ? `<b>Day ${a}: DCI may begin.</b> In about one third of patients, symptoms begin on days 3–5. ${K(1124)}`
            : g <= 7 ? `<b>Day ${a}: DCI peak.</b> Monitor with serial examinations and transcranial Doppler; nimodipine continues. ${K(1124)}`
              : g <= 21 ? `<b>Day ${a}: DCI risk is falling.</b> Complete the 21-day course of nimodipine. Hydrocephalus can still appear late, up to day 21. ${K('1123–1124')}`
                : `<b>Day ${a}: nimodipine completed.</b> DCI declines over 2–4 weeks. In an unsecured aneurysm, the rebleeding risk after the first 6 months is 2–4% per year. ${K('1123–1124')}`; } });
  };

  /* ========== 2. Anevrizma (resim) ========== */
  VIZ.yb07b_anevrizma = (el) => SEKIL.cizim(el, { baslik: 'Clipped and coiled aneurysms', giris: `Surgical clip on the left, endovascular coil on the right. Touch a number or a name. ${K(1123)}`,
    gorunumler: [{ ad: 'Clip and coil', resim: '../img/yogun/07b-anevrizma.webp', en: 1024, boy: 683, noktalar: [
      { x: 250, y: 128, ad: 'Aneurysm sac', metin: `A ruptured aneurysm is secured as early as possible, ideally within the first 24 hours; the choice of method should not cause delay. ${K(1123)}` },
      { x: 251, y: 185, ad: 'Aneurysm clip', metin: `A surgical method: the clip closes the neck from the outside. Some aneurysms are better suited to clipping. ${K(1123)}` },
      { x: 769, y: 125, ad: 'Coil mass', metin: `An endovascular method: fine wires fill the sac from the inside. If location, size and morphology are suitable, it is the first recommended treatment. ${K(1123)}` },
      { x: 759, y: 440, ad: 'Microcatheter', metin: `The diagram shows the catheter that carries the coil through the vessel to the sac. ${K(1123)}` },
      { x: 250, y: 415, ad: 'Parent vessel', metin: `With both methods the aim is to exclude the sac from the circulation while leaving the parent vessel open. ${K(1123)}` }
    ] }] });

  /* ========== 3. Akut hidrosefali ========== */
  VIZ.yb07b_hidro = (el) => cok(el, { baslik: 'CSF pathway on a coronal brain section, obstruction and ventriculostomy', vb: [720, 372], vbDar: [360, 640], hareket: true,
    seg: [{ id: 's', ad: 'CSF pathway', deger: 't', liste: [{ d: 'n', ad: 'Normal' }, { d: 't', ad: 'Outflow blocked' }, { d: 'e', ad: 'Absorption impaired' }] }],
    anahAd: 'Intervention', anah: [{ id: 'v', ad: 'Ventriculostomy' }],
    ciz: (S, t, p) => {
      const cx = 158, cy = 168, bz = p.s !== 'n', hd = bz ? (p.v ? lerp(1, 0.16, yumusak(p._d / 3)) : yumusak(p._d / 3)) : 0;
      const v = +(1 + 1.05 * hd).toFixed(2), o = { vent: v, su: +(0.7 * hd).toFixed(2), v4: p.s === 'e' ? +(1 + 0.8 * hd).toFixed(2) : 1 };
      let a = G(cx, cy, beyin(o));
      const ust = IC.map((q) => [q[0] * 0.975, q[1] * 0.975]).reverse();
      const ic = [[26, -40], [6, -30], [0, -16], [0, 8]], cikis = [[0, 8], [0, 46], [0, 72], [10, 108]];
      const kay = (q, y = 1) => q.map((z) => [cx + z[0] * y, cy + z[1]]);
      const ak = (q, o2) => S.akis(q, t, { renk: 'basic', r: 3.4, ...o2 });
      if (p.s === 't') { a += ak(kay(ic), { n: 3, hiz: 0.12 }) + G(cx, cy + 10, yol(egri([[-5, -7], [5, -8], [6, 2], [4, 10], [-4, 10], [-6, 1]], true), 'kan'));
        dizi(Math.round(12 * hd)).forEach((i) => { const y = i % 2 ? 1 : -1; a += cember(cx + y * (12 + (i * 5) % 24) + 1.5 * Math.sin(t * 2 + i), cy - 36 + ((i * 7) % 15) - 6 + 1.5 * Math.cos(t * 1.7 + i), 3, 'vent', 'stroke:var(--paper)'); });
      } else { const h = p.s === 'e' ? 0.07 : 0.2; a += ak(kay([...ic, ...cikis.slice(1)]), { n: 5, hiz: h }) + [-1, 1].map((y) => ak(kay([[10, 108], ...ust], y), { n: 8, hiz: h * 0.7 })).join(''); }
      if (p.v && bz) {
        a += yol(egri(kay([[21, -38], [34, -78], [46, -128], [58, -152], [120, -150], [168, -110], [173, -20], [173, 36]])), 'ince', 'stroke:var(--ink);stroke-width:7') + yol(egri(kay([[21, -38], [34, -78], [46, -128], [58, -152], [120, -150], [168, -110], [173, -20], [173, 36]])), 'ince', 'stroke:var(--paper);stroke-width:4.2');
        a += S.akis(ornek(kay([[21, -38], [34, -78], [46, -128], [58, -152], [120, -150], [168, -110], [173, -20], [173, 36]]), 5), t, { renk: 'basic', n: 6, r: 2.8, hiz: 0.16 }) + G(cx + 173, cy + 88, IK.damlalik(t, true), 1) + S.t(cx + 148, cy + 168, 'Drip chamber', { a: 'middle', c: 'b k' });
      }
      const et = (x, y, ad, hx, hy, e) => S.cizgi([[e ? x - 24 : x + 24, y - 12], [cx + hx, cy + hy]], { w: 1.2 }) + S.daire(cx + hx, cy + hy, 2.4, { dolgu: 'ink', renk: 'paper', w: 1 }) + S.t(x, y, ad, { c: 'b k', a: e ? 'end' : undefined });
      a += et(4, 304, '4th ventricle', -3, 50) + et(4, 332, 'Subarachnoid space', -15, 110) + S.t(6, 16, 'Lateral ventricle', { c: 'b k' }) + S.cizgi([[52, 20], [cx - 24, cy - 40]], { w: 1.2 });
      if (p.s === 't') a += S.cizgi([[226, 336], [cx + 6, cy + 12]], { w: 1.2, renk: 'crit' }) + S.t(200, 352, 'Clot', { c: 'b k', renk: 'crit' });
      // araknoid granülasyon yakın planı
      const kp = p.s === 'e';
      let b = S.t(180, 20, 'Arachnoid granulation, close-up', { a: 'middle', c: 'b' });
      b += kutuR(16, 34, 328, 34, 'kemik', '', 3) + yol('M16 68H344V104H16Z', 'venb', 'fill:color-mix(in srgb,var(--c-clin) 42%,var(--paper));stroke:none');
      b += yol('M16 104H60Q66 104 68 98Q74 78 92 80Q108 82 108 98Q110 104 118 104H146Q152 104 154 94Q160 74 180 74Q202 74 206 94Q208 104 214 104H246Q252 104 254 98Q258 82 272 82Q288 84 290 98Q292 104 300 104H344V168H16Z', 'bos');
      b += yol('M16 104H60Q66 104 68 98Q74 78 92 80Q108 82 108 98Q110 104 118 104H146Q152 104 154 94Q160 74 180 74Q202 74 206 94Q208 104 214 104H246Q252 104 254 98Q258 82 272 82Q288 84 290 98Q292 104 300 104H344', 'ince', 'stroke:color-mix(in srgb,var(--warn) 60%,var(--ink));stroke-width:3.5');
      [30, 126, 222, 320].forEach((x, i) => { b += yol(`M${x} 106Q${x + (i % 2 ? 8 : -6)} 136 ${x + 4} 168`, 'ince', 'stroke:color-mix(in srgb,var(--warn) 55%,var(--paper));stroke-width:2'); });
      const gq = girus([[16, 172], [98, 168], [180, 172], [262, 168], [344, 172]], 5, 7, [180, 400]); b += yol(dd([...gq.pts, [344, 226], [16, 226]], true), 'gri') + yol('M16 196Q90 186 180 198T344 194V226H16Z', 'ak');
      b += S.akis([[336, 86], [24, 86]], t, { renk: 'clin', n: 5, r: 4, hiz: 0.12 });
      [[90, 92], [180, 88], [272, 94]].forEach((g, i) => {
        if (!kp) b += S.akis([[g[0] - 30, 150], [g[0] - 6, 128], [g[0], g[1]], [g[0] - 8, 74]], t + i, { renk: 'basic', n: p.s === 't' ? 1 : 4, r: 3.6, hiz: p.s === 't' ? 0.08 : 0.3 });
        else { dizi(8).forEach((k) => { b += eri(g[0] - 17 + (k % 4) * 11, 98 + Math.floor(k / 4) * 9 - (k % 4 === 1 || k % 4 === 2 ? 7 : 0), 5.5, k * 40); }); b += S.akis([[g[0] - 34, 154], [g[0] - 14, 134], [g[0] + 12, 126], [g[0] + 34, 150], [g[0] - 34, 154]], t + i, { renk: 'basic', n: 5, r: 3.6, hiz: 0.08 }); }
      });
      b += Y(S.t(24, 56, 'Skull', { c: 'k' })) + S.t(340, 124, 'Venous sinus ↑', { a: 'end', c: 'b k', renk: 'clin' }) + S.t(20, 146, 'BOS', { c: 'b k', renk: 'basic' }) + S.t(336, 216, 'Brain', { a: 'end', c: 'b k' });
      b += S.t(180, 250, { n: 'CSF enters the sinus', t: 'Less CSF reaches the granulation', e: 'Blood products block absorption' }[p.s], { a: 'middle', c: 'b k', renk: p.s === 'e' ? 'crit' : 'ink' });
      return iki(S, 374, a, S.dar ? b : G(0, 44, b));
    },
    metin: (p) => ({ n: `<b>Normal flow.</b> CSF passes from the ventricles to the subarachnoid space, and from there through the arachnoid granulations into the venous circulation.`, t: `<b>Outflow blocked.</b> Blood obstructs the CSF pathway; CSF accumulates behind it and the ventricles enlarge.`, e: `<b>Absorption impaired.</b> Blood products impair absorption at the arachnoid granulations; CSF circulates but cannot drain away adequately.` })[p.s] + (p.v && p.s !== 'n' ? ' Ventriculostomy drains CSF externally and shrinks the ventricles; the drain is removed once the need for drainage has ended and ICP is stable.' : p.v ? ' There is no hydrocephalus in the diagram and no drain is shown.' : p.s !== 'n' ? ' Acute hydrocephalus occurs in 25–30% of patients with SAH; urgent ventriculostomy can be life-saving.' : '') + ' ' + K(1123) });

  /* ========== 4. EKG ve kalp ========== */
  VIZ.yb07b_kalp = (el) => {
    const D = { tas: { rr: 0.52, T: [0.42, 0.035, 7] }, siv: { T: [0.46, 0.028, 27] }, neg: { T: [0.47, 0.05, -13] }, qt: { rr: 1.02, T: [0.68, 0.065, 9] }, cok: { st: -9, T: [0.52, 0.04, 5] }, yuk: { st: 15, T: [0.47, 0.06, 13] } };
    const ekg = (x, k) => { const d = D[k], rr = d.rr || 0.85, u = ((x % rr) + rr) % rr, sg = (z) => 1 / (1 + Math.exp(-z)); return gs(u, 0.1, 0.026, 5) + gs(u, 0.222, 0.008, -4) + gs(u, 0.243, 0.011, 42) + gs(u, 0.266, 0.009, -9) + gs(u, ...d.T) + (d.st || 0) * sg((u - 0.285) / 0.006) * sg(((d.st > 0 ? 0.5 : 0.46) - u) / 0.02); };
    const gerek = (p) => ['qt', 'cok', 'yuk'].includes(p.e);
    return cok(el, { baslik: 'ECG trace, left ventricular contraction and the troponin–echo pathway', vb: [720, 420], vbDar: [360, 620], hareket: true,
      seg: [{ id: 'e', ad: 'ECG', deger: 'qt', liste: [{ d: 'tas', ad: 'Sinus tachycardia' }, { d: 'siv', ad: 'Peaked T' }, { d: 'neg', ad: 'Inverted T' }, { d: 'qt', ad: 'Long QT' }, { d: 'cok', ad: 'ST depression' }, { d: 'yuk', ad: 'ST elevation' }] }, { id: 'k', ad: 'Contraction', liste: [{ d: 'n', ad: 'Normal' }, { d: 's', ad: 'Stunned' }] }],
      anahAd: 'Finding', anah: [{ id: 'tr', ad: 'Troponin raised', goster: gerek }, { id: 'hb', ad: 'Haemodynamic instability' }],
      ciz: (S, t, p) => {
        const W = S.w - 16, g = gerek(p), eko = p.hb || (g && p.tr);
        let s = `<rect x="8" y="6" width="${W}" height="140" rx="4" class="yb07b-kagit"/>`;
        for (let i = 1; i < W / 7; i++) s += `<path d="M${8 + i * 7} 6V146" class="yb07b-izg${i % 5 ? '' : ' k'}"/>`; for (let i = 1; i < 20; i++) s += `<path d="M8 ${6 + i * 7}H${8 + W}" class="yb07b-izg${i % 5 ? '' : ' k'}"/>`;
        const pps = 210, x0 = t * 0.3, rr = D[p.e].rr || 0.85;
        s += S.cizgi(dizi(Math.floor(W / 1.4)).map((i) => [10 + i * 1.4, 88 - 1.25 * ekg(x0 + (i * 1.4) / pps, p.e)]), { w: 2.2 });
        if (p.e === 'qt') { const n = Math.ceil((x0 + 0.1) / rr), a = 10 + (n * rr + 0.215 - x0) * pps, b = a + 0.58 * pps; if (b < S.w - 12) s += S.cizgi([[a, 108], [a, 116], [b, 116], [b, 108]], { renk: 'crit', w: 2.4 }) + S.t((a + b) / 2, 134, 'QT prolonged', { a: 'middle', c: 'b k', renk: 'crit' }); }
        // sol ventrikül uzun eksen
        const c = Math.max(0, Math.sin(((x0 - 0.25) / rr) * 2 * Math.PI)) ** 0.8, st = p.k === 's';
        const yarim = (u) => (st ? [[25, 0], [32, 30], [40, 66], [34, 98]] : [[25, 0], [33, 30], [34, 62], [24, 92]]).map((q, i) => [q[0] * (1 - u * (st ? [0.5, 0.34, 0.06, 0.03][i] : [0.26, 0.4, 0.42, 0.44][i])), q[1]]);
        const ap = (u) => (st ? 116 - u : 112 - 9 * u), kap = (u, e) => { const q = yarim(u).map((z) => [z[0] + e, z[1]]); return egri([...ayna(q, -1), [0, ap(u) + e * 0.9], ...q.slice().reverse()]); };
        let h = yol('M22 -8Q20 -42 40 -58L62 -46Q46 -30 46 0Z', 'duvar') + yol('M28 -8Q27 -38 44 -50L56 -44Q42 -28 41 0Z', 'lumen') + yol('M-36 -4Q-52 -46 -18 -54Q18 -56 18 -18L18 0Z', 'duvar') + yol('M-28 -4Q-42 -40 -16 -45Q10 -46 10 -18L10 -2Z', 'lumen');
        h += yol(kap(c * 0.25, 14) + 'Z', 'duvar') + yol(kap(c, 0) + 'Z', 'lumen') + yol(c > 0.1 ? 'M-24 0Q-10 8 -5 4M14 0Q4 8 -5 4' : 'M-24 0Q-18 16 -14 22M14 0Q10 16 6 20', 'ince', 'stroke:var(--ink);stroke-width:2.4');
        if (st) h += `<path d="${egri([...ayna(yarim(0).slice(2), -1).map((q) => [q[0] - 22, q[1]]), [0, 142], ...yarim(0).slice(2).map((q) => [q[0] + 22, q[1]]).reverse()])}" style="fill:none;stroke:var(--warn);stroke-width:4;stroke-dasharray:7 5"/>`;
        let a = G(S.dar ? 96 : 110, 222, h, 1) + S.t(S.dar ? 168 : 190, 182, 'Left ventricle', { c: 'b k' }) + S.t(S.dar ? 168 : 190, st ? 292 : 270, st ? ['apex and mid-ventricle', 'hypokinetic; the base contracts'] : ['the whole wall', 'contracts evenly'], { c: 'k', renk: st ? 'warn' : 'ink' });
        // karar yolu
        const u = (S.dar ? [58, 180, 302] : [60, 180, 300]), yy = S.dar ? 70 : 62;
        const ok = (i, on, cr) => S.ok([[u[i] + 42, yy], [u[i + 1] - 42, yy]], { renk: on ? 'crit' : 'muted', w: on ? 3.5 : 2, soluk: !on });
        let b = ok(0, g) + ok(1, g && p.tr);
        b += G(u[0], yy, `${kutuR(-34, -26, 68, 52, 'kagit', 'stroke-width:2')}${S.cizgi(dizi(60).map((i) => [-30 + i, 10 - 0.6 * ekg(i / 60 * 0.8, p.e)]), { w: 2 })}`) + S.t(u[0], yy + 56, 'ECG', { a: 'middle', c: 'b k' });
        b += soluk(g, G(u[1], yy, IK.kan(), 1.15)) + S.t(u[1], yy + 56, 'Troponin', { a: 'middle', c: g ? 'b k' : 'k m' }) + soluk(eko, G(u[2], yy, IK.prob(), 1.05)) + S.t(u[2], yy + 56, 'Echo', { a: 'middle', c: eko ? 'b k' : 'k m' });
        if (g && p.tr) b += S.t(u[1] + 26, yy - 22, '↑', { c: 'b', renk: 'crit' });
        if (p.hb) b += S.ok([[u[0], yy + 96], [u[2], yy + 96], [u[2], yy + 66]], { renk: 'crit', w: 3 }) + S.t(u[0] - 30, yy + 90, 'Haemodynamic instability', { c: 'b k', renk: 'crit' });
        return s + a + (S.dar ? G(0, 388, b) : G(360, 190, b));
      },
      metin: (p) => { const g = gerek(p); return ({ tas: '<b>Sinus tachycardia.</b>', siv: '<b>Peaked T.</b> In the diagram the T wave is narrow and tall.', neg: '<b>Inverted T.</b>', qt: '<b>Long QT.</b> If the QTc is prolonged, check troponin.', cok: '<b>ST depression.</b> With an ST change, check troponin.', yuk: '<b>ST elevation.</b> With an ST change, check troponin.' })[p.e] + (g ? (p.tr ? ' Troponin raised: the next step is echocardiography.' : ' If it is raised, perform echocardiography; troponin is raised in about 30% of patients.') : ' ECG changes are common in SAH and transient; they do not appear to predict outcome.') + (p.hb ? ' Haemodynamic instability requires echocardiography irrespective of the ECG.' : '') + (p.k === 's' ? ' Stunned myocardium resembles takotsubo and is reversible.' : '') + ' ' + K('1123–1124'); } });
  };

  /* ========== 5. Vazospazm ve tedavisi ========== */
  VIZ.yb07b_damar = (el) => cok(el, { baslik: 'Narrowed cerebral arterial tree and the effects of treatments', vb: [720, 350], vbDar: [360, 330], hareket: true,
    seg: [{ id: 's', ad: 'Situation', liste: [{ d: 'v', ad: 'Vasospasm' }, { d: 'p', ad: 'Vasopressor + euvolaemia' }, { d: 'b', ad: 'Balloon angioplasty' }, { d: 'i', ad: 'Intra-arterial nicardipine/verapamil' }] }, { id: 'z', ad: 'Time', goster: (p) => p.s === 'i', liste: [{ d: '0', ad: 'Now' }, { d: '24', ad: 'After 24 hours' }] }],
    ciz: (S, t, p) => {
      const q = S.dar ? 0.6 : 1, W = S.w, d = p._d, cy = S.dar ? 160 : 172;
      const R = (p.s === 'b' ? lerp(12, 29, yumusak((d - 1) / 1.6)) : 12) * q, gec = p.s === 'i' && p.z === '24';
      const r = (p.s === 'i' ? (gec ? lerp(10, 4.6, yumusak(d / 2)) : lerp(4.6, 10, yumusak((d - 0.6) / 2))) : 4.6) * q;
      const RN = 29 * q, rN = 11 * q, w = 8 * q, w2 = 5 * q;
      const ana = [[-10, cy + 8], [W * 0.14, cy + 2], [W * 0.3, cy - 4], [W * 0.43, cy]], ust = [[W * 0.41, cy - 4], [W * 0.5, cy - 44 * q], [W * 0.6, cy - 84 * q], [W * 0.74, cy - 92 * q]], alt = [[W * 0.41, cy + 4], [W * 0.5, cy + 46 * q], [W * 0.6, cy + 82 * q], [W * 0.74, cy + 88 * q]];
      const akim = { v: 0.14, p: 0.36, b: lerp(0.14, 0.3, yumusak((d - 1) / 1.6)), i: lerp(0.14, 0.4, (r / q - 4.6) / 5.4) }[p.s], per = clamp((akim - 0.14) / 0.24, 0, 1);
      const daral = (u) => lerp(RN, R, yumusak(bol(u, 0.1, 0.34))), dal = (u) => lerp(Math.min(R, rN + 2), r, yumusak(u / 0.3));
      // distal doku
      const dk = [[W * 0.7, cy - 148 * q], [W * 0.86, cy - 150 * q], [W * 0.965, cy - 84 * q], [W * 0.975, cy], [W * 0.965, cy + 84 * q], [W * 0.86, cy + 150 * q], [W * 0.7, cy + 146 * q]];
      const ren = (a, b) => `fill:color-mix(in srgb,color-mix(in srgb,var(--yb07b-doku) ${Math.round(lerp(a, b, per))}%,var(--c-clin) ${Math.round(lerp(26, 4, per))}%),var(--paper) ${Math.round(lerp(62, 45, per))}%)`;
      const g1 = girus(dk, 8, 9 * q, [W * 0.7, cy]), g2 = girus(dk, 8, 17 * q, [W * 0.7, cy], 13 * q);
      let s = yol(dd(g1.pts, true), 'gri', ren(10, 46)) + yol(dd(g2.pts, true), 'ak', ren(3, 16)) + g1.vadi.map((v) => yol(dd([[v[0], v[1]], [v[0] - v[2] * 22 * q, v[1] - v[3] * 22 * q]]), 'bosc', 'stroke-width:3')).join('');
      // ince uç dallar
      const uc = [[ust, [[W * 0.83, cy - 118 * q], [W * 0.87, cy - 78 * q], [W * 0.84, cy - 42 * q]]], [alt, [[W * 0.84, cy + 40 * q], [W * 0.87, cy + 76 * q], [W * 0.83, cy + 116 * q]]]];
      uc.forEach(([a, b]) => b.forEach((e) => { const z = a[3]; s += yol(egri([z, [lerp(z[0], e[0], 0.55), lerp(z[1], e[1], 0.35)], e]), 'ince', `stroke:color-mix(in srgb,var(--crit) ${Math.round(lerp(45, 90, per))}%,var(--paper));stroke-width:${f(lerp(1.5, 3.4, per) * (S.dar ? 0.8 : 1))}`); }));
      // normal çap izi + duvar + lümen
      [[ana, RN], [ust, rN], [alt, rN]].forEach(([y, b]) => { s += boru(y, b, 'ince', 'stroke-dasharray:5 5;stroke-width:1.4', w); });
      s += boru(ust, dal, 'duvar', '', w2) + boru(alt, dal, 'duvar', '', w2) + boru(ana, daral, 'duvar', '', w) + boru(ust, dal, 'lumen', 'stroke:none') + boru(alt, dal, 'lumen', 'stroke:none') + boru(ana, daral, 'lumen', 'stroke:none');
      const akan = (y, n, h, rr, f0) => { const o2 = ornek(y, 8); return dizi(n).map((i) => { const u = (t * h + i / n + f0) % 1, z = S.boyunca(o2, u); return eri(z[0], z[1] + Math.sin(i * 2.3) * rr(u) * 0.5, clamp(rr(u) * 0.42, 2.6, 7 * q), i * 37); }).join(''); };
      s += akan(ana, p.s === 'v' ? 8 : 12, akim, daral, 0) + akan(ust, 6, akim, dal, 0.1) + akan(alt, 6, akim, dal, 0.4);
      // giriş basıncı
      const bw = p.s === 'p' ? 13 : 5; s += S.ok([[8, cy + 64 * q], [(p.s === 'p' ? 96 : 54) * (S.dar ? 0.8 : 1), cy + 62 * q]], { renk: 'crit', w: bw * q }) + (p.s === 'p' ? `<path d="M${f(96 * (S.dar ? 0.8 : 1) + 12)} ${f(cy + 62 * q)}l-18 -15v30z" style="fill:var(--crit)"/>` : '') + S.t(8, cy + 94 * q + (S.dar ? 10 : 0), p.s === 'p' ? 'Inlet pressure ↑' : 'Inlet pressure', { c: 'b k', renk: 'crit' });
      // kateterler
      if (p.s === 'b') { const gir = d < 3.8 ? 1 : 1 - yumusak((d - 3.8) / 1.4), ux = lerp(-40, W * 0.3, gir), sis = yumusak((d - 1) / 1.6) * (1 - yumusak((d - 2.9) / 0.8));
        if (gir > 0.02) s += S.cizgi([[-10, cy + 6], [ux, cy - 3]], { w: 5 * q }) + elips(ux - 20 * q, cy - 2, 52 * q, lerp(4, 27, sis) * q, 'cam', 'fill:color-mix(in srgb,var(--accent) 45%,var(--paper));stroke:var(--accent);opacity:.88') + S.cizgi([[ux + 30 * q, cy - 3], [ux + 46 * q, cy - 3]], { w: 2.4 * q }); }
      if (p.s === 'i' && !gec) { s += S.cizgi([[-10, cy + 6], [W * 0.33, cy - 3]], { w: 5.5 * q, renk: 'ink' }) + S.cizgi([[-10, cy + 6], [W * 0.325, cy - 3]], { w: 2.4 * q, renk: 'accent' }); [ust, alt].forEach((y, k) => { s += S.akis(ornek([[W * 0.34, cy - 3], ...y.slice(1)], 6), t + k * 0.3, { renk: 'accent', n: 6, r: 3.4, hiz: 0.3 }); }); }
      const ust1 = p.s === 'b' ? 'widened by the balloon' : 'narrowed', ust2 = p.s === 'i' ? (gec ? 'narrowed again' : 'widened') : 'narrowed';
      s += S.t(W * (S.dar ? 0.02 : 0.1), cy - 60 * q - (S.dar ? 8 : 6), S.dar ? ['Large artery', ust1] : `Large artery: ${ust1}`, { c: 'b k', renk: p.s === 'b' ? 'ok' : 'crit' }) + S.t(W * (S.dar ? 0.36 : 0.43), cy - (S.dar ? 82 : 112), S.dar ? ['Small branches', ust2] : `Small branches: ${ust2}`, { c: 'b k', renk: p.s === 'i' && !gec ? 'ok' : 'crit' });
      s += S.t(W * 0.99, 18, per > 0.5 ? 'Distal flow increased' : 'Distal flow low', { a: 'end', c: 'b k', renk: per > 0.5 ? 'ok' : 'clin' });
      return s + yol(`M10 ${S.h - 12}H42`, 'ince', 'stroke-dasharray:5 5;stroke-width:1.6') + S.t(50, S.h - 7, 'normal vessel calibre', { c: 'k m' });
    },
    metin: (p) => ({ v: `<b>Vasospasm.</b> It is seen on angiography in 70%, but only 30–40% are symptomatic. Some patients with delayed cerebral ischaemia have no vasospasm at all.`, p: `<b>Vasopressor + euvolaemia.</b> The aim is to raise arterial pressure and so increase perfusion. In the drawing the calibre is held constant.`, b: `<b>Balloon angioplasty.</b> It is effective in large arteries; fine branches the balloon cannot reach stay narrowed.`, i: p.z === '24' ? `<b>After 24 hours.</b> The effect of the intra-arterial drug lasts less than 24 hours; the vessel can narrow again.` : `<b>Intra-arterial nicardipine or verapamil.</b> It can reach small vessels the balloon cannot enter, but its effect lasts less than 24 hours.` })[p.s] + ' ' + K(1124) });

  /* ========== 6. Hiponatremi algoritması (Şekil 84.7) ========== */
  VIZ.yb07b_na = (el) => {
    const A = {
      d: { ad: 'Low', ol: 'na', ust: ['Adrenal', 'insufficiency,', 'CSW'], alt: ['Diarrhoea'] },
      n: { ad: 'Normal', ol: 'osm', ust: ['SIADH, CSW', '(compensated)'], alt: ['Psychogenic', 'polydipsia'] },
      y: { ad: 'High', ol: 'na', ust: ['Renal', 'failure'], alt: ['Heart failure,', 'cirrhosis'] }
    };
    const deger = (p) => (A[p.h].ol === 'na' ? p.na : p.osm), esik = (p) => (A[p.h].ol === 'na' ? 20 : 100), yon = (p) => { const v = deger(p), e = esik(p); return v > e ? 'ust' : v < e ? 'alt' : null; };
    return cok(el, { baslik: 'Differential diagnosis of hyponatraemia by extracellular volume and urine values', vb: [720, 416], vbDar: [360, 760],
      seg: [{ id: 'h', ad: 'Volume', liste: [{ d: 'd', ad: 'Low' }, { d: 'n', ad: 'Normal' }, { d: 'y', ad: 'High' }] }],
      param: [{ id: 'na', ad: 'Urine sodium', min: 0, max: 100, adim: 5, deger: 60, goster: (p) => p.h !== 'n' }, { id: 'osm', ad: 'Urine osmolality', min: 0, max: 600, adim: 20, deger: 320, goster: (p) => p.h === 'n' }],
      ciz: (S, t, p) => {
        const X = { d: 62, n: 180, y: 298 }, yn = yon(p), ac = (on) => ({ renk: on ? 'accent' : 'muted', w: on ? 3.6 : 1.6, soluk: !on });
        let a = S.rozet(180, 18, 'Serum Na⁺ &lt;135 mEq/L', { w: 190 }) + S.t(180, 54, 'Extracellular volume?', { a: 'middle', c: 'b k' });
        ['d', 'n', 'y'].sort((q) => (q === p.h ? 1 : -1)).forEach((k) => { a += S.ok([[180, 62], [180, 74], [X[k], 74], [X[k], 92]], ac(k === p.h)); });
        ['d', 'n', 'y'].forEach((k) => {
          const x = X[k], on = k === p.h, d = A[k], [rx, ry] = { d: [33, 8], n: [28, 22], y: [36, 33] }[k];
          // damar enine kesiti: kollabe / yuvarlak / gergin
          let g = elips(x, 136, rx + 5, ry + 5, 'venb') + elips(x, 136, rx, ry, 'lumen', 'fill:color-mix(in srgb,var(--c-clin) 24%,var(--paper))');
          dizi({ d: 3, n: 6, y: 11 }[k]).forEach((i) => { const q = i * 2.4, rr = Math.sqrt((i + 0.5) / { d: 3, n: 6, y: 11 }[k]) * 0.72; g += eri(x + rx * rr * Math.cos(q), 136 + ry * rr * Math.sin(q), k === 'd' ? 5 : 5.6, i * 30); });
          a += soluk(on, g) + S.t(x, 194, d.ad, { a: 'middle', c: on ? 'b' : 'k m' });
          [['ust', '&gt;', 246], ['alt', '&lt;', 338]].forEach(([w, im, y]) => {
            const s = on && yn === w;
            a += soluk(s || !on ? s : 0, '') + S.cizgi([[x - 50, w === 'ust' ? 204 : 204], [x - 50, y + 14]], { ...ac(s), w: s ? 3.4 : 1.4 }) + S.ok([[x - 50, y + 14], [x - 38, y + 14]], ac(s));
            a += `<g style="opacity:${s ? 1 : on ? 0.62 : 0.5}">${S.t(x - 32, y, `${im}${d.ol === 'na' ? 20 : 100}`, { c: 'b k', renk: s ? 'accent' : 'muted' })}${S.t(x - 32, y + 18, d[w], { c: s ? 'b k' : 'k' })}</g>`;
          });
          a += S.cizgi([[x - 50, 204], [x, 204]], { ...ac(on), w: on ? 3 : 1.4 });
        });
        a += S.t(180, 404, 'Thresholds: urine sodium 20, osmolality 100', { a: 'middle', c: 'k m' });
        // idrar kabı
        const osm = A[p.h].ol === 'osm', v = deger(p), mx = osm ? 600 : 100, e = esik(p), yy = (q) => 262 - (q / mx) * 168;
        let b = S.t(130, 22, osm ? 'Urine osmolality' : 'Urine sodium', { a: 'middle', c: 'b' }) + yol('M56 66H204V70L196 264Q195 278 180 278H80Q65 278 64 264L56 70Z', 'cam') + kutuR(50, 52, 160, 15, 'device', 'fill:var(--warn)', 4);
        const gy = (y) => [64 - (264 - y) / 194 * 8 + 3, 196 + (264 - y) / 194 * 8 - 3];
        const [l, r] = gy(yy(v)); b += yol(`M${f(l)} ${f(yy(v))}Q130 ${f(yy(v) + 6)} ${f(r)} ${f(yy(v))}L193 264Q192 275 180 275H80Q68 275 67 264Z`, 'duz', `fill:color-mix(in srgb,var(--warn) ${Math.round(30 + 45 * v / mx)}%,var(--paper));opacity:.85`);
        const n = Math.round((v / mx) * 34); dizi(n).forEach((i) => { const ym = 268, yx = yy(v) + 12; b += cember(76 + ((i * 47) % 108), lerp(ym, Math.min(ym, yx), ((i * 29) % 34) / 34), 3.4, 'duz', `fill:var(--${osm ? 'c-clin' : 'c-basic'});opacity:.95`); });
        const ad = osm ? ['0', '200', '400', '600'] : ['0', '50', '100']; ad.forEach((z) => { const y = yy(+z); b += S.cizgi([[206, y], [214, y]], { w: 1.4, renk: 'muted' }) + S.t(219, y + 5, z, { c: 'k m' }); });
        b += S.cizgi([[44, yy(e)], [216, yy(e)]], { renk: 'crit', w: 2.4, kesik: true }) + S.t(40, yy(e) + 5, String(e), { a: 'end', c: 'b k', renk: 'crit' }) + S.daire(206, yy(v), 6, { dolgu: 'accent', renk: 'paper', w: 2 });
        b += Y(S.rozet(130, 300, osm ? 'points: solute' : 'points: Na⁺', { dolgu: 'chip', renk: 'line', w: 150 }));
        // sonuç ve tedavi
        const ty = p.h === 'd' && yn === 'ust' ? 'saline' : null;
        if (!yn) b += S.t(250, 120, ['At threshold:', 'figure does', 'not define', 'this value'], { c: 'b k', renk: 'warn' });
        else b += S.t(250, 84, A[p.h][yn], { c: 'b', renk: 'accent', lh: 19 });
        if (ty === 'saline') b += G(300, 196, IK.torba('c-basic', 0.8), 1.1) + S.t(300, 272, ['CSW: isotonic or', 'hypertonic saline'], { a: 'middle', c: 'b k' });
        return iki(S, 424, a, S.dar ? b : G(0, 40, b));
      },
      metin: (p) => { const y = yon(p), h = { d: 'Volume low', n: 'Volume normal', y: 'Volume high' }[p.h], o = p.h === 'n' ? 'urine osmolality' : 'urine sodium', e = esik(p); if (!y) return `<b>${h}, ${o} exactly ${e}.</b> At the threshold; the figure does not define this value. ${K(1125)}`;
        return `<b>${h}, ${o} ${y === 'ust' ? '&gt;' : '&lt;'}${e}: ${{ dust: 'adrenal insufficiency or CSW', dalt: 'diarrhoea', nust: 'SIADH or compensated CSW', nalt: 'psychogenic polydipsia', yust: 'renal failure', yalt: 'heart failure or cirrhosis' }[p.h + y]}.</b> ${p.h === 'd' && y === 'ust' ? 'In CSW, sodium and volume are replaced with isotonic or hypertonic saline; if diuresis upsets the balance, consider fludrocortisone.' : p.h === 'n' && y === 'ust' ? 'First distinguish compensated CSW from SIADH. In SAH, maintain euvolaemia.' : ''} ${K('1124–1125')}`; } });
  };

  /* ========== 7. Penumbra ========== */
  VIZ.yb07b_penumbra = (el) => {
    const cek = (p) => 1 - Math.exp(-p.h / (p.k === 'i' ? 13 : 4.2));
    const KOL = [[[18, -132], [52, -124], [82, -96], [98, -62]], [[20, -118], [48, -92], [72, -68]], [[18, 132], [54, 122], [84, 94], [100, 66]], [[20, 112], [46, 86], [74, 48]]];
    return cok(el, { baslik: 'Hours, core and penumbra in middle cerebral artery occlusion', vb: [720, 400], vbDar: [360, 750], hareket: true,
      seg: [{ id: 'k', ad: 'Collaterals', liste: [{ d: 'z', ad: 'Poor' }, { d: 'i', ad: 'Good' }] }], anahAd: 'Treatment', anah: [{ id: 'r', ad: 'Reperfusion' }],
      param: [{ id: 'h', ad: 'Hours since onset', min: 0, max: 12, adim: 0.5, deger: 3, birim: 'h' }],
      ciz: (S, t, p) => {
        const c = cek(p), iyi = p.k === 'i', u = p.r ? yumusak(p._d / 1.6) : 0;
        let g = aksiyel() + infarkt('yb07b-pen', { cek: c, kurtuldu: p.r, pen: p.r ? lerp(0.72, 0.5, u) : 0.72 });
        KOL.forEach((q) => { g += yol(egri(q), 'ince', `stroke:var(--crit);stroke-width:${iyi ? 3.2 : 1.3};opacity:${iyi ? 1 : 0.6}`) + S.akis(ornek(q, 6), t, { renk: 'crit', n: iyi ? 4 : 1, r: iyi ? 3.2 : 2.2, hiz: iyi ? 0.3 : 0.12 }); });
        g += yol(egri(ayna([[4, 22], [26, 14], [46, 4], [64, -6], [84, -24], [98, -52]], -1)), 'ince', 'stroke:var(--crit);stroke-width:5') + S.akis(ornek(ayna(MCA[0], -1), 5), t, { renk: 'crit', n: 3, r: 3, hiz: 0.5 });
        MCA.forEach((q, i) => { g += yol(egri(q), 'ince', `stroke:${p.r || !i ? 'var(--crit)' : 'color-mix(in srgb,var(--crit) 35%,var(--paper))'};stroke-width:${i ? 3 : 5.5};stroke-linecap:round`); if (p.r) g += S.akis(ornek(q, 5), t, { renk: 'crit', n: 3, r: 2.8, hiz: 0.5 }); });
        if (!p.r) g += yol(egri([[36, 4], [50, -4], [58, 0], [56, 9], [42, 14]], true), 'kan', 'stroke-width:2;stroke:var(--paper)');
        let a = G(180, 190, g) + S.t(6, 16, 'Clot', { c: 'b k' }) + (p.r ? '' : S.cizgi([[40, 18], [227, 195]], { w: 1.2 })) + S.t(354, 16, p.r ? 'Tissue saved' : 'Penumbra', { a: 'end', c: 'b k', renk: p.r ? 'ok' : 'warn' }) + S.cizgi([[322, 22], [270, 190 + lerp(2, -76, (1 + Math.sqrt(c)) / 2)]], { w: 1.2 }) + S.t(354, 376, c ? 'Core' : '', { a: 'end', c: 'b k', renk: 'crit' }) + (c ? S.cizgi([[322, 362], [264, 192]], { w: 1.2 }) : '') + S.t(6, 376, 'Collaterals', { c: 'b k' }) + S.cizgi([[70, 368], [230, 312]], { w: 1.2 });
        if (p.r) a = a.replace(S.t(6, 16, 'Clot', { c: 'b k' }), S.t(6, 16, 'Vessel open', { c: 'b k', renk: 'ok' }));
        // damar boyuna kesiti
        let b = S.t(180, 22, p.r ? 'Middle cerebral artery: flow restored' : 'Middle cerebral artery: clot has stopped flow', { a: 'middle', c: 'b k' });
        b += boyuna(16, 72, 328, 24, p.r ? t : 0, { hiz: 0.25, n: 12 });
        if (!p.r) { b += kutuR(206, 50, 136, 44, 'lumen', 'stroke:none', 0) + yol(egri([[150, 49], [178, 48], [208, 52], [222, 66], [214, 84], [186, 95], [154, 95], [142, 76]], true), 'kan') + dizi(16).map((i) => yol(`M${150 + (i * 23) % 62} ${54 + (i * 13) % 34}q8 ${i % 2 ? 9 : -8} 17 2`, 'ince', 'stroke:color-mix(in srgb,var(--warn) 60%,var(--paper));stroke-width:1.2')).join('') + dizi(7).map((i) => eri(26 + i * 16, 62 + (i % 3) * 10, 5.5, i * 40)).join(''); }
        // doku oranları
        const al = c, y0 = 136; b += S.t(16, y0 - 6, 'Area under threat', { c: 'k' }) + `<rect x="16" y="${y0}" width="328" height="20" rx="5" style="fill:${S.renk(p.r ? 'ok' : 'warn')};opacity:.8"/>` + kutuR(16, y0, 328 * al, 20, 'kitle', 'stroke:none', 5) + S.t(16, y0 + 38, 'core', { c: 'b k', renk: 'crit' }) + S.t(344, y0 + 38, p.r ? 'salvaged penumbra' : 'penumbra', { a: 'end', c: 'b k', renk: p.r ? 'ok' : 'warn' });
        // saat çizgisi
        const X = (h) => 22 + h * 26, yl = 316;
        const PN = [['IV thrombolysis', 0, 4.5, 'ok', 214], ['Thrombectomy, large vessel', 0, 6, 'accent', 250]];
        PN.forEach((q) => { b += soluk(p.h <= q[2], `<rect x="${X(q[1])}" y="${q[4] + 6}" width="${(q[2] - q[1]) * 26}" height="12" rx="6" style="fill:${S.renk(q[3])}"/>`); });
        b += S.cizgi([[X(p.h), 220], [X(p.h), yl]], { w: 2.2 }) + PN.map((q) => S.t(X(q[1]), q[4], q[0], { c: 'b k' })).join('');
        b += `<rect x="${X(6)}" y="256" width="${6 * 26}" height="12" rx="6" style="fill:none;stroke:${S.renk('accent')};stroke-width:2;stroke-dasharray:6 4;opacity:${p.h > 6 ? 1 : 0.5}"/>` + S.t(344, 288, 'selected by perfusion imaging', { a: 'end', c: 'k' });
        b += S.cizgi([[X(0), yl], [X(12), yl]], { w: 2, renk: 'muted' }); [0, 4.5, 6, 12].forEach((h) => { b += S.cizgi([[X(h), yl - 5], [X(h), yl + 5]], { w: 1.6, renk: 'muted' }) + S.t(X(h), yl + 22, String(h), { a: 'middle', c: 'k m' }); });
        b += S.daire(X(p.h), yl, 7, { dolgu: 'ink', renk: 'paper', w: 2 }) + S.t(344, yl + 38, 'h', { a: 'end', c: 'k' });
        return iki(S, 388, a, b);
      },
      metin: (p) => `<b>Hour ${String(p.h)}, ${p.k === 'i' ? 'good' : 'poor'} collaterals.</b> ${p.r ? 'Vessel opened: the diagram assumes the remaining penumbra is saved.' : p.k === 'i' ? 'Collaterals and residual flow keep the penumbra alive for longer.' : 'The core grows quickly and salvageable tissue shrinks.'} ${p.h <= 4.5 ? 'In a suitable patient, the windows are open for intravenous thrombolysis (first 4.5 hours) and, for large vessel occlusion, thrombectomy (first 6 hours).' : p.h <= 6 ? 'The standard 4.5-hour window in K8 has passed; for large vessel occlusion the thrombectomy window remains open until hour 6.' : 'Thrombectomy after six hours is effective in a patient selected by perfusion imaging.'} ${K(1125)}` });
  };

  /* ========== 8. İnmede kan basıncı ========== */
  VIZ.yb07b_kb = (el) => {
    const L = { y: [220, 120], o: [185, 110], s: [180, 105] };
    const hal = (p) => ((p.d === 's' ? p.sis >= 180 || p.dia >= 105 : p.sis > L[p.d][0] || p.dia > L[p.d][1]) ? 'yuk' : p.sis < 100 && p.dia < 70 ? 'dus' : p.sis < 100 || p.dia < 70 ? 'single' : 'uy');
    return cok(el, { baslik: 'Arterial pressure trace in stroke and thresholds for each clinical scenario', vb: [720, 400], vbDar: [360, 738], hareket: true,
      seg: [{ id: 'd', ad: 'Situation', deger: 'o', liste: [{ d: 'y', ad: 'No thrombolysis' }, { d: 'o', ad: 'Before thrombolysis' }, { d: 's', ad: 'Next 24 hours' }] }],
      param: [{ id: 'sis', ad: 'Systolic', min: 80, max: 240, adim: 5, deger: 195, birim: 'mmHg' }, { id: 'dia', ad: 'Diastolic', min: 50, max: 140, adim: 5, deger: 100, birim: 'mmHg' }],
      duzelt: (p) => { if (p.dia > p.sis - 20) { if (p._k === 'dia') p.sis = Math.min(240, p.dia + 20); else p.dia = Math.max(50, p.sis - 20); } },
      ciz: (S, t, p) => {
        const [us, ud] = L[p.d], h = hal(p), W = S.dar ? 360 : 440, x0 = 42, x1 = W - 8, Yy = (v) => 372 - (v - 40) / 210 * 356;
        let s = `<rect x="${x0}" y="${f(Yy(us))}" width="${x1 - x0}" height="${f(Yy(100) - Yy(us))}" style="fill:var(--ok-soft);opacity:.65"/>`;
        [60, 100, 140, 180, 220].forEach((v) => { s += `<line x1="${x0}" x2="${x1}" y1="${f(Yy(v))}" y2="${f(Yy(v))}" class="sk-izgara"/>` + S.t(x0 - 6, Yy(v) + 5, String(v), { a: 'end', c: 'k m' }); });
        s += S.cizgi([[x0, 12], [x0, 374], [x1, 374]], { w: 1.8, renk: 'muted' }) + S.t(x0 + 6, 14, 'mmHg', { c: 'k' });
        const dal = (x) => { const u = ((x % 1) + 1) % 1, y = u < 0.16 ? yumusak(u / 0.16) : u < 0.38 ? lerp(1, 0.46, yumusak((u - 0.16) / 0.22)) : 0.46 * Math.exp(-(u - 0.38) / 0.26) * (1 - (u - 0.38) / 0.62) + 0.1 * Math.sin(clamp((u - 0.38) / 0.14, 0, 1) * Math.PI); return y; };
        const rk = h === 'uy' ? 'ok' : 'crit';
        s += S.cizgi(dizi(201).map((i) => [x0 + 2 + (i / 200) * (x1 - x0 - 120), Yy(p.dia + (p.sis - p.dia) * dal(i / 200 * 2.6 + t * 0.35))]), { renk: rk, w: 3 });
        const cz = (v, ad, r, y, ks) => S.cizgi([[x0, Yy(v)], [x1, Yy(v)]], { renk: r, w: 2, kesik: ks }) + S.t(x1 - 4, Yy(v) + y, ad, { a: 'end', c: 'b k', renk: r });
        s += cz(us, `systolic ${p.d === 'o' ? '≤' : p.d === 's' ? '&lt;' : 'upper '}${us}`, 'crit', -6) + cz(ud, `diastolic ${p.d === 'o' ? '≤' : p.d === 's' ? '&lt;' : 'upper '}${ud}`, 'crit', -6, true) + cz(100, 'systolic 100', 'clin', 16) + cz(70, 'diastolic 70', 'clin', 16, true);
        if (p.d === 'y' && h === 'yuk' && p.sis > us) s += S.cizgi([[x0, Yy(p.sis * 0.85)], [x1, Yy(p.sis * 0.85)]], { renk: 'accent', w: 2.6, kesik: true }) + S.t(x0 + 8, Yy(p.sis * 0.85) + 16, `−15%: ${Math.round(p.sis * 0.85)}`, { c: 'b k', renk: 'accent' }) + S.ok([[x0 + 120, Yy(p.sis)], [x0 + 120, Yy(p.sis * 0.85)]], { renk: 'accent', w: 3 });
        // beyin
        const kan = p.d === 's' && h === 'yuk', dus = h === 'dus'; let g = aksiyel() + infarkt('yb07b-kbp', { cek: dus ? 0.82 : 0.4, pen: dus ? 0.3 : 0.75 });
        MCA.forEach((q, i) => { g += yol(egri(q), 'ince', `stroke:var(--crit);stroke-width:${i ? (dus ? 1.6 : 3.2) : 5}`) + (p.d === 's' ? S.akis(ornek(q, 5), t, { renk: 'crit', n: 3, r: 3, hiz: dus ? 0.15 : kan ? 0.8 : 0.45 }) : ''); });
        if (p.d !== 's') g += yol(egri([[38, 4], [50, -3], [57, 1], [55, 9], [42, 13]], true), 'kan', 'stroke:var(--paper);stroke-width:2');
        if (kan) g += yol(egri([[74, -26], [92, -30], [102, -10], [98, 14], [82, 20], [70, 4]], true), 'kan', `stroke:var(--paper);stroke-width:2;opacity:${f(0.8 + 0.2 * Math.sin(t * 4))}`);
        const b = G(140, 152, g, 0.72) + S.t(140, 304, h === 'single' ? ['Assess perfusion'] : dus ? ['Penumbra at risk'] : kan ? ['Risk of haemorrhagic transformation'] : h === 'yuk' && p.d === 'o' ? ['Too high for thrombolysis'] : h === 'yuk' ? ['−15% in a selected case'] : p.d === 'y' ? ['Avoid aggressive lowering:', 'the penumbra is pressure-dependent'] : ['Within the limit'], { a: 'middle', c: 'b', renk: h === 'uy' ? 'ok' : 'crit' }) + S.t(140, 346, `${p.sis}/${p.dia} mmHg`, { a: 'middle', c: 'b' });
        return s + (S.dar ? G(40, 382, b, 0.98) : G(440, 14, b));
      },
      metin: (p) => { const h = hal(p); return `<b>${p.sis}/${p.dia} mmHg, ${{ y: 'no thrombolysis', o: 'before thrombolysis', s: '24 hours after thrombolysis' }[p.d]}.</b> ` + (h === 'single' ? 'Only one component is low. K8 reports an association between an initial pressure below 100/70 mmHg and a poor outcome. Assess perfusion and the causes of hypotension.' : h === 'dus' ? 'A pressure below 100/70 mmHg is associated with deterioration and increased mortality. Treat aggressively; look for hypovolaemia, bleeding, low cardiac output, myocardial infarction and arrhythmia.' : p.d === 'y' ? (h === 'yuk' ? '220/120 mmHg exceeded: in certain clinical situations the pressure is lowered carefully by 15%. If the systolic value exceeds 220, the dashed line shows an example calculation.' : 'Avoid aggressive blood pressure reduction in the acute phase because it reduces penumbral perfusion.') : p.d === 'o' ? (h === 'yuk' ? 'Before thrombolysis the pressure must be brought down to 185/110 mmHg or below.' : 'The pressure is within the limit for thrombolysis (≤185/110 mmHg).') : h === 'yuk' ? 'It must be kept below 180/105 mmHg for at least 24 hours; high pressure increases the risk of haemorrhagic transformation.' : 'The pressure is within target (&lt;180/105 mmHg, for at least 24 hours).') + ' ' + K(1125); } });
  };

  /* ========== 9. Hematom yeri ========== */
  VIZ.yb07b_hematom = (el) => {
    const D = {
      l: { c: [74, -74], r: [27, 22], g: ['hayir', null, null, null], not: ['Consider amyloid angiopathy'] },
      s: { c: [50, 58], r: [22, 17], g: ['belki', 'belki', 'belki', null], not: ['Brainstem compression is visible'] },
      o: { c: [0, 2], r: [11, 13], g: ['belki', 'belki', 'belki', null], not: ['The aqueduct may become obstructed and the ventricle may enlarge'] },
      v: { c: null, g: [null, null, null, 'belki'], not: ['Blood inside the ventricle'] }
    };
    return cok(el, { baslik: 'Site of the bleed on a coronal section and possible interventions', vb: [720, 372], vbDar: [360, 690], hareket: true,
      seg: [{ id: 'y', ad: 'Site', deger: 's', liste: [{ d: 'l', ad: 'Lobar' }, { d: 's', ad: 'Cerebellar' }, { d: 'o', ad: 'Midbrain' }, { d: 'v', ad: 'Intraventricular' }] }, { id: 'b', ad: 'Bleeding', deger: 'b', liste: [{ d: 'd', ad: 'Stopped' }, { d: 'b', ad: 'Expanding' }] }],
      ciz: (S, t, p) => {
        const d = D[p.y], u = p.b === 'b' ? yumusak(p._d / 5) : 0, k = lerp(0.62, 1.22, u), r2 = (v) => +v.toFixed(2);
        const o = p.y === 'l' ? { su: r2(0.5 * u) } : p.y === 's' ? { vent: r2(1 + 0.8 * u), v4: r2(lerp(0.7, 0.25, u)), v4x: r2(-1 - 5 * u) } : p.y === 'o' ? { vent: r2(1.15 + 0.85 * u), su: r2(0.5 * u) } : { vent: r2(1.15 + 0.8 * u), v4: r2(1 + 0.5 * u), kan: 1 };
        const cx = 180, cy = 168; let g = beyin(o);
        if (d.c) {
          const pt = (e, q) => dizi(16).map((i) => { const a = (i / 16) * 2 * Math.PI, z = 1 + 0.13 * Math.sin(i * 2.4) + 0.07 * Math.cos(i * 4.1); return [d.c[0] + d.r[0] * e * z * Math.cos(a) + q, d.c[1] + d.r[1] * e * z * Math.sin(a)]; });
          g += yol(egri(pt(k * 1.22, 0), true), 'bos', 'fill:var(--c-basic);opacity:.32') + yol(egri(pt(k, 0), true), 'kitle', 'stroke-width:2') + yol(egri(pt(k * 0.66, 2), true), 'kan', 'stroke:none;opacity:.55') + yol(egri(pt(k * 0.32, -2), true), 'kitle', 'stroke:none;fill:color-mix(in srgb,var(--crit) 40%,black);opacity:.7');
          if (p.b === 'b') g += dizi(5).map((i) => { const a = i * 1.26 + 0.4, q = (t * 0.6 + i / 5) % 1; return eri(d.c[0] + Math.cos(a) * d.r[0] * k * q, d.c[1] + Math.sin(a) * d.r[1] * k * q, 4, i * 50); }).join('');
        }
        const it = (a1, b1) => S.ok([[cx + a1[0], cy + a1[1]], [cx + b1[0], cy + b1[1]]], { renk: 'crit', w: 4 });
        let a = G(cx, cy, g);
        if (u > 0.35) a += p.y === 'l' ? it([44, -66], [20, -60]) : p.y === 's' ? it([26, 50], [7, 48]) : p.y === 'o' ? it([0, 18], [0, 36]) : '';
        const ok2 = (x, y, ad, hx, hy, e) => S.cizgi([[e ? x - 26 : x + 26, y - 13], [cx + hx, cy + hy]], { w: 1.2 }) + S.t(x, y, ad, { a: e ? 'end' : undefined, c: 'b k' });
        a += S.t(180, 360, d.not, { a: 'middle', c: 'b k', renk: 'crit' });
        if (p.y === 's' || p.y === 'o') a += ok2(4, 300, 'Brainstem', -10, 40) + ok2(356, 300, p.y === 's' ? '4th ventricle' : 'Aqueduct', p.y === 's' ? o.v4x : 0, p.y === 's' ? 48 : 18, 1);
        if (p.y === 'o' || p.y === 'v' || (p.y === 's' && u > 0.3)) a += S.t(4, 18, p.y === 'v' ? 'Blood in ventricle' : 'Enlarging ventricle', { c: 'b k' }) + S.cizgi([[48, 24], [cx - 28, cy - 42]], { w: 1.2 });
        // girişim araçları
        const T = [[p.y === 'o' ? 'Decompression' : 'Haematoma evacuation', G(0, 0, `${yol('M-44 24Q0 -6 44 24L40 34Q0 8 -40 34Z', 'kemik')}${elips(0, 34, 22, 12, 'kan')}${boru([[2, 30], [20, -4], [44, -34]], 4.5, 'cam')}${yol('M2 28L20 -4', 'ince', 'stroke:var(--crit);stroke-width:4')}`), { hayir: 'no benefit shown', evet: 'may be indicated', belki: p.y === 'o' ? 'consider early' : 'may be indicated' }],
          ['Ventriculostomy', G(0, -2, IK.damlalik(t, !!d.g[1]), 0.78), { evet: 'consider early', belki: 'consider' }], ['Intubation', G(0, 2, IK.tup(), 0.98), { belki: 'may be needed early' }], ['Intraventricular lysis', G(0, 0, IK.siringa('crit'), 1, -24), { belki: 'mortality ↓, function unchanged' }]];
        let b = S.t(180, 22, 'Which intervention at this site?', { a: 'middle', c: 'b' });
        T.forEach((q, i) => { const x = 94 + (i % 2) * 172, y = 84 + Math.floor(i / 2) * 156, n = d.g[i]; b += soluk(!!n, G(x, y, q[1])) + S.t(x, y + 62, q[0], { a: 'middle', c: n ? 'b k' : 'k m' }) + (n ? isaret(S, x + 58, y - 36, n) + S.t(x, y + 79, q[2][n], { a: 'middle', c: 'k', renk: { evet: 'ok', belki: 'warn', hayir: 'crit' }[n] }) : ''); });
        return iki(S, 366, a, b);
      },
      metin: (p) => ({ l: `<b>Lobar.</b> Consider amyloid angiopathy. In the large trials in K8, evacuating the haematoma showed no benefit. ${K('1126–1127')}`, s: `<b>Cerebellar.</b> The fourth ventricle and brainstem are under compression. In acute deterioration, brainstem compression or obstructive hydrocephalus, evacuation may be indicated; consider early ventriculostomy and intubation. ${K('1126–1127')}`, o: `<b>Midbrain.</b> In the diagram the aqueduct is obstructed and the lateral ventricles are enlarged. Consider early decompression and ventriculostomy; early intubation may be needed. ${K(1126)}`, v: `<b>Intraventricular.</b> Intraventricular thrombolysis reduced mortality but did not change functional outcome. ${K(1127)}` })[p.y] + (p.b === 'b' ? ` To stop expansion, blood pressure is controlled and coagulopathy is corrected rapidly. ${K(1126)}` : '') });
  };

  /* ========== 10. Status epileptikus ========== */
  VIZ.yb07b_status = (el) => {
    const KN = ['Fp1–F7', 'F7–T3', 'T3–T5', 'T5–O1', 'Fp2–F8', 'F8–T4', 'T4–T6', 'T6–O2'];
    const faz = (d) => (d < 5 ? 0 : d <= 10 ? 1 : d <= 40 ? 2 : 3);
    const nob = (x, c) => { const u = ((x * 2.6 + c * 0.02) % 1 + 1) % 1, g = 0.8 + 0.2 * Math.sin(x * 1.3 + c); return g * (u < 0.09 ? 11 * u / 0.09 : u < 0.2 ? 11 - 15 * (u - 0.09) / 0.11 : -4 - 5 * Math.sin((u - 0.2) / 0.8 * Math.PI)) + 1.2 * gur(x * 14 + c); };
    const yavas = (x, c) => 2.2 * Math.sin(x * 4 + c * 0.7) + 0.9 * gur(x * 6 + c);
    return cok(el, { baslik: 'EEG, muscle activity and treatment by the minute in status epilepticus', vb: [720, 456], vbDar: [360, 480], hareket: true,
      seg: [{ id: 'g', ad: 'Muscle relaxant', liste: [{ d: 'y', ad: 'None' }, { d: 'v', ad: 'Given' }] }, { id: 'e', ad: 'EEG response', goster: (p) => p.dk > 40, liste: [{ d: 's', ad: 'Seizure continuing' }, { d: 'd', ad: 'Seizure stopped' }] }],
      param: [{ id: 'dk', ad: 'Minutes', min: 0, max: 60, adim: 1, deger: 7, birim: 'min' }],
      ciz: (S, t, p) => {
        const W = S.w - 16, f0 = faz(p.dk), durdu = p.dk > 40 && p.e === 'd', x0 = 8 + (S.dar ? 56 : 70), ww = S.w - 14 - x0, N = S.dar ? 220 : 460, sn = S.dar ? 4 : 8;
        let s = `<rect x="8" y="6" width="${W}" height="282" rx="6" class="yb07b-cihaz" style="fill:var(--paper);stroke:var(--line)"/>`;
        for (let i = 0; i <= sn; i++) s += `<line x1="${f(x0 + i / sn * ww)}" x2="${f(x0 + i / sn * ww)}" y1="8" y2="286" class="sk-izgara"/>`;
        KN.forEach((k, c) => { const y = 24 + c * 26 + (c > 3 ? 6 : 0); s += S.t(14, y + 4, k, { c: 'k m' }) + S.cizgi(dizi(N + 1).map((i) => [x0 + i / N * ww, y - (durdu ? yavas : nob)(t * 0.7 + i / N * sn, c)]), { renk: durdu ? 'ok' : 'crit', w: 1.5 }); });
        s += S.cizgi([[12, 242], [S.w - 12, 242]], { renk: 'line', w: 1.5 }) + S.t(14, 267, 'Muscle EMG', { c: 'b k' });
        const emg = (x) => { if (p.g === 'v') return 0.25 * Math.sin(x * 50); if (durdu) return 0.7 * gur(x * 40); const u = ((x * 2.6) % 1 + 1) % 1, z = Math.exp(-(((u - 0.18) / 0.15) ** 2)); return z * 17 * Math.sin(x * 190) * (0.7 + 0.3 * Math.sin(x * 41)); };
        s += S.cizgi(dizi(N * 2 + 1).map((i) => [x0 + i / (N * 2) * ww, 264 - emg(t * 0.7 + i / (N * 2) * sn)]), { renk: p.g === 'v' ? 'muted' : 'ink', w: 1.2 });
        if (p.g === 'v' && !durdu) s += Y(S.rozet(x0 + ww / 2, 264, S.dar ? 'muscle silent, seizure in the brain' : 'muscle silent, seizure continuing in the brain', { dolgu: 'crit-soft', renk: 'crit' }));
        // tedavi çizgisi: dört eşit bölme (şematik ölçek)
        const bw = W / 4, y0 = 324, gx = 8 + (f0 + 0.5) * bw;
        const F = [['0–5 min', 'Stabilise', IK.maske()], ['5–10 min', S.dar ? ['Benzo-', 'diazepin'] : 'Benzodiazepine', IK.siringa('accent')], [S.dar ? 'if it continues' : 'If the seizure continues', S.dar ? ['Loading', 'dose'] : 'Loading dose', IK.torba('c-clin', 0.75)], ['&gt;40 min', S.dar ? ['Third', 'line'] : 'Third line', G(-26, 4, IK.tup(), 0.8) + G(32, 2, IK.pompa(), 0.8)]];
        F.forEach((q, i) => { const x = 8 + i * bw, on = i === f0; s += `<rect x="${f(x + 2)}" y="${y0 - 7}" width="${f(bw - 4)}" height="14" rx="4" style="fill:${S.renk(i < f0 ? 'basic-soft' : on ? ['basic', 'accent', 'clin', 'crit'][i] : 'chip')}"/>` + S.t(x + bw / 2, y0 - 16, q[0], { a: 'middle', c: on ? 'b k' : 'k m' }) + soluk(i <= f0, G(x + bw / 2, y0 + 56, q[2], S.dar ? 0.74 : 0.95)) + S.t(x + bw / 2, y0 + 120, q[1], { a: 'middle', c: on ? 'b k' : 'k m' }); });
        return s + `<path d="M${f(gx)} ${y0 + 6}l-8 14h16z" style="fill:var(--ink);stroke:var(--paper);stroke-width:1.5"/>`;
      },
      metin: (p) => { const i = faz(p.dk); return [`<b>First 5 minutes: stabilisation.</b> Rapid neurological assessment, airway, breathing and circulation.`, `<b>Minutes 5–10: emergency treatment.</b> Midazolam, lorazepam or diazepam. A seizure lasting more than five minutes is unlikely to stop on its own.`, `<b>Continuing despite a benzodiazepine: loading dose.</b> Fosphenytoin, valproic acid or levetiracetam; if these are unavailable, phenobarbital.`, p.e === 'd' ? `<b>After 40 minutes, seizure stopped.</b> The sample EEG shows slow, low-amplitude activity. Maintain continuous EEG monitoring.` : `<b>After 40 minutes: third phase.</b> Repeat second-line treatment or use anaesthetic doses of thiopental, midazolam, pentobarbital or propofol. Intubation and mechanical ventilation are usually required.`][i] + (p.g === 'v' && !(p.dk > 40 && p.e === 'd') ? ' A muscle relaxant stops the movement, not the seizure; a continuing seizure is seen only on continuous EEG.' : '') + ' ' + K(1127); } });
  };

  /* ========== 11. Zorlu vital kapasite ========== */
  VIZ.yb07b_vk = (el) => {
    const oran = (p) => p.fvk / p.kg;
    return cok(el, { baslik: 'Forced vital capacity, lung movement and thresholds', vb: [720, 400], vbDar: [360, 790], hareket: true,
      seg: [{ id: 'h', ad: 'Disease', liste: [{ d: 'g', ad: 'GBS' }, { d: 'm', ad: 'MG' }] }],
      param: [{ id: 'kg', ad: 'Weight', min: 40, max: 120, adim: 1, deger: 70, birim: 'kg' }, { id: 'fvk', ad: 'Measured FVC', min: 300, max: 5000, adim: 50, deger: 1250, birim: 'mL' }],
      ciz: (S, t, p) => {
        const v = oran(p), n = clamp(v / 70, 0, 1), gm = p.h === 'g', rk = gm ? (v < 15 ? 'crit' : v < 20 ? 'warn' : 'ok') : v <= 15 ? 'crit' : 'ok';
        // manevra: derin soluk, sonra zorlu ekspirasyon
        const u = (t % 6) / 6, dol = u < 0.36 ? yumusak(u / 0.36) : u < 0.42 ? 1 : Math.exp(-(u - 0.42) / 0.075), e = dol * Math.sqrt(n), kx = 1 + 0.15 * e, ky = 1 + 0.24 * e;
        const cx = 112, top = 84, dy = 160 + 50 * e;
        let a = yol(`M${cx - 92 - 10 * e} 210Q${cx - 100 - 10 * e} 110 ${cx - 54} 66M${cx + 92 + 10 * e} 210Q${cx + 100 + 10 * e} 110 ${cx + 54} 66`, 'ince', 'stroke:color-mix(in srgb,var(--warn) 55%,var(--ink));stroke-width:3.5;stroke-linecap:round');
        for (let i = 0; i < 5; i++) a += [-1, 1].map((y) => yol(`M${f(cx + y * 8)} ${84 + i * 24}Q${f(cx + y * (64 + 8 * e))} ${68 + i * 24} ${f(cx + y * (88 + 10 * e + i))} ${102 + i * 23}`, 'ince', 'stroke:color-mix(in srgb,var(--warn) 26%,var(--paper));stroke-width:6;stroke-linecap:round')).join('');
        const akc = (y) => `<g transform="translate(${cx} ${top}) scale(${f(kx * 100) / 100} ${f(ky * 100) / 100})">${yol(egri(ayna([[10, -8], [26, -26], [44, -14], [62, 26], [71, 76], [62, 92], [34, 82], [y > 0 ? 24 : 14, 86], [y > 0 ? 26 : 13, 50], [10, 22]], y), true), 'akc')}${[[[10, 16], [30, 34], [50, 70]], [[10, 16], [34, 18], [48, 8]], [[22, 28], [30, 52], [32, 72]]].map((q, i) => yol(egri(ayna(q, y)), 'ince', `stroke:color-mix(in srgb,var(--c-basic) 60%,var(--paper));stroke-width:${i ? 3 : 4}`)).join('')}</g>`;
        a += akc(1) + akc(-1) + boru([[cx, 22], [cx, 56], [cx, 92]], 7, 'cam') + dizi(6).map((i) => yol(`M${cx - 7} ${32 + i * 10}Q${cx} ${35 + i * 10} ${cx + 7} ${32 + i * 10}`, 'ince', 'stroke:var(--c-basic)')).join('') + yol(egri([[cx, 88], [cx - 18, 100]]), 'ince', 'stroke:var(--c-basic);stroke-width:7') + yol(egri([[cx, 88], [cx + 18, 100]]), 'ince', 'stroke:var(--c-basic);stroke-width:7');
        a += yol(`M${f(cx - 98 - 8 * e)} 214Q${f(cx - 72)} ${f(dy - 10)} ${cx - 34} ${f(dy)}Q${cx} ${f(dy + 14)} ${cx + 34} ${f(dy)}Q${f(cx + 72)} ${f(dy - 10)} ${f(cx + 98 + 8 * e)} 214`, 'ince', 'stroke:var(--crit);stroke-width:9;stroke-linecap:round;opacity:.85') + S.t(cx, 244, 'Diaphragm', { a: 'middle', c: 'b k', renk: 'crit' });
        // ağızlık, hortum, türbin spirometre
        a += boru([[cx, 22], [cx + 8, 10], [cx + 40, 12], [cx + 92, 30], [cx + 138, 34]], 6, 'device') + kutuR(cx + 128, 16, 84, 64, 'device', '', 10) + kutuR(cx + 136, 24, 68, 32, 'ekran', 'stroke-width:1', 4) + Y(S.t(cx + 170, 46, String(p.fvk), { a: 'middle', c: 'b', renk: 'ok' })) + Y(S.t(cx + 170, 73, 'mL', { a: 'middle', c: 'k' }));
        // hacim–zaman eğrisi
        const bx = 226, by = 226, bw = 126, hh = 108, ex = 1 - dol, son = u >= 0.42 ? clamp((u - 0.42) / 0.58, 0, 1) : u < 0.05 ? 1 : 0, ye = (z) => by - hh * clamp(p.fvk / 5000, 0.04, 1) * (1 - Math.exp(-z * 7.7));
        a += S.cizgi([[bx, by - hh - 8], [bx, by], [bx + bw, by]], { w: 1.8, renk: 'muted' }) + S.cizgi(dizi(50).map((i) => [bx + i / 49 * bw, ye(i / 49)]), { renk: rk, w: 1.4, soluk: true }) + (son ? S.cizgi(dizi(50).map((i) => [bx + i / 49 * bw * son, ye(i / 49 * son)]), { renk: rk, w: 3 }) : '') + S.t(bx + bw, by + 18, 'time', { a: 'end', c: 'k m' }) + S.t(bx + 5, by - hh - 2, 'exhaled volume', { c: 'k m' }) + S.t(bx + bw, Math.max(by - hh + 22, ye(1) - 8), 'FVC', { a: 'end', c: 'b k', renk: rk });
        // PaCO2 eğilimi
        const px = 30, pw = 312, py = 360, co = (z) => 76 * (0.2 + 0.72 * (Math.exp(7 * (z - 1)))), z = 1 - n;
        if (gm) a += S.cizgi([[px, 278], [px, py], [px + pw, py]], { w: 1.8, renk: 'muted' }) + S.cizgi(dizi(60).map((i) => [px + i / 59 * pw, py - co(i / 59)]), { renk: 'clin', w: 3 }) + S.daire(px + z * pw, py - co(z), 7, { dolgu: rk, renk: 'paper', w: 2 }) + S.t(px + 8, 288, 'PaCO₂ (qualitative): hypercapnia is a late sign', { c: 'b k', renk: 'clin' }) + S.ok([[px + 84, py + 16], [px + pw - 6, py + 16]], { renk: 'muted', w: 2 }) + S.t(px, py + 21, 'FVC falls', { c: 'k' });
        // ölçek
        const X0 = 96, gw = 44, Yy = (q) => 356 - (q / 70) * 318, bant = gm ? [[0, 15, 'crit'], [15, 20, 'warn'], [20, 70, 'ok']] : [[0, 15, 'crit'], [15, 70, 'ok']];
        let b = S.t(X0 + gw / 2, 22, 'FVC (mL/kg)', { a: 'middle', c: 'b' }) + bant.map((q) => `<rect x="${X0}" y="${f(Yy(q[1]))}" width="${gw}" height="${f(Yy(q[0]) - Yy(q[1]))}" style="fill:${S.renk(q[2])};opacity:.42"/>`).join('') + kutuR(X0, Yy(70), gw, Yy(0) - Yy(70), 'ince', 'stroke:var(--ink);stroke-width:1.6', 4);
        (gm ? [0, 15, 20, 40, 60, 70] : [0, 15, 40, 60, 70]).forEach((q) => { b += S.cizgi([[X0 - 6, Yy(q)], [X0, Yy(q)]], { w: 1.4 }) + S.t(X0 - 10, Yy(q) + 5, String(q), { a: 'end', c: q === 15 || q === 20 ? 'b k' : 'k m' }); });
        const yv = Yy(Math.min(70, v)); b += kutuR(X0 + 3, yv, gw - 6, Yy(0) - yv, 'duz', `fill:${S.renk(rk)};opacity:.85`, 2) + `<path d="M${X0 + gw + 2} ${f(yv)}l15 -9v18z" style="fill:var(--ink)"/>` + `<g class="yb07b-buyuk">${S.t(X0 + gw + 24, yv + (yv > 320 ? 4 : 10), f(v), { renk: rk })}</g>`;
        const ye2 = 60; b += S.t(232, ye2, v > 70 ? ['above', 'the scale'] : '', { c: 'k' });
        if (gm) b += S.t(236, Yy(20) - 44 < yv && yv < Yy(20) + 10 ? Yy(20) - 66 : Yy(20) - 20, ['&lt;20: close', 'observation'], { c: 'b k', renk: 'warn' });
        b += S.t(236, Yy(15) + 18, gm ? ['&lt;15: intubation', 'indicator'] : ['15: intubation', 'trigger'], { c: 'b k', renk: 'crit' });
        if (gm ? v < 15 : v <= 15) b += G(272, 344, IK.tup(), 0.95);
        return iki(S, 400, a, b);
      },
      metin: (p) => { const v = oran(p), y = f(v); return `<b>${y} mL/kg</b> (calculation: ${p.fvk} mL ÷ ${p.kg} kg; the book does not state which weight to use). ` + (p.h === 'g' ? (v < 15 ? `In GBS, a value below 15 mL/kg, together with a maximal inspiratory pressure whose absolute value falls below 30 cmH₂O, fatigue and loss of airway control, is a sensitive indicator of a possible need for intubation. ${K(1128)}` : v < 20 ? `In GBS, a value below 20 mL/kg requires close observation. ${K(1128)}` : `It is not in the &lt;20 mL/kg range given for close observation in GBS; continue serial measurements and do not wait for hypercapnia. ${K(1128)}`) : v <= 15 ? `In myasthenia gravis, a fall to 15 mL/kg should prompt consideration of intubation. ${K(1129)}` : `In myasthenia gravis it is above the 15 mL/kg trigger; because weakness fluctuates, repeat the measurement. ${K('1128–1129')}`); } });
  };

  /* ========== 12. GBS seyri ========== */
  VIZ.yb07b_gbs = (el) => {
    const E = { t: [[0, 0], [1.5, 0], [1.6, 0.06], [2.1, 0.5], [2.9, 0.78], [4, 0.95], [5, 0.97], [6, 0.94], [7.2, 0.74], [8.6, 0.5], [10, 0.34]], h: [[0, 0], [1.5, 0], [1.55, 0.15], [1.75, 0.72], [1.92, 0.98], [2.6, 0.98], [4.4, 0.97], [5.8, 0.9], [7.2, 0.74], [8.6, 0.56], [10, 0.42]] };
    return cok(el, { baslik: 'Course of weakness over weeks in Guillain–Barré syndrome', vb: [720, 416], vbDar: [360, 770], hareket: true,
      seg: [{ id: 's', ad: 'Course', liste: [{ d: 't', ad: 'Typical' }, { d: 'h', ad: 'Rapid (5%)' }] }],
      param: [{ id: 'w', ad: 'Week after infection', min: 0, max: 10, adim: 0.1, deger: 2.4 }],
      ciz: (S, t, p) => {
        const X = (w) => 30 + w * 31.5, Yy = (v) => 296 - v * 232, e = E[p.s], g = clamp(ara(e, p.w), 0, 1), hz = p.s === 'h';
        let a = `<rect x="${X(1)}" y="40" width="31.500" height="256" style="fill:var(--c-basic-soft)"/>` + (hz ? `<rect x="${f(X(1.5))}" y="40" width="${f(31.5 * 3 / 7)}" height="256" style="fill:var(--crit-soft)"/>` : `<rect x="${X(3.5)}" y="40" width="63" height="256" style="fill:var(--warn-soft)"/>`);
        dizi(11).forEach((w) => { a += `<line x1="${X(w)}" x2="${X(w)}" y1="40" y2="296" class="sk-izgara"/>` + S.t(X(w), 314, String(w), { a: 'middle', c: 'k m' }); });
        const pt = e.map((q) => [X(q[0]), Yy(q[1])]); a += `<path d="${dd([[X(0), 296], ...pt, [X(10), 296]], true)}" style="fill:${S.renk(hz ? 'crit' : 'clin')};opacity:.2"/>` + S.cizgi(E[hz ? 't' : 'h'].map((q) => [X(q[0]), Yy(q[1])]), { w: 1.6, renk: 'muted', kesik: true, soluk: true }) + S.cizgi(pt, { renk: hz ? 'crit' : 'clin', w: 3.6 });
        a += S.cizgi([[30, 36], [30, 296], [348, 296]], { w: 1.8, renk: 'muted' }) + S.t(16, 170, 'Weakness (qualitative)', { a: 'middle', c: 'k', r: -90 }) + S.t(188, 334, 'Week after infection', { a: 'middle', c: 'k' });
        a += S.t(X(1), 18, ['Onset', '1–2 weeks later'], { c: 'b k', renk: 'basic', lh: 15 }) + (hz ? S.t(X(4.4), 18, ['Peak weakness: first', '72 h after symptom onset'], { c: 'b k', renk: 'crit', lh: 15 }) : S.t(X(4.6), 18, ['Peak: from symptom', 'onset, 2–4 weeks'], { c: 'b k', renk: 'warn', lh: 15 }));
        a += S.t(X(5.2), 84, 'plateau', { a: 'middle', c: 'k' }) + S.t(X(8.1), hz ? 118 : 126, 'slow recovery', { a: 'middle', c: 'b k', renk: 'ok' });
        a += S.cizgi([[X(p.w), 40], [X(p.w), 296]], { w: 2, kesik: true }) + S.daire(X(p.w), Yy(g), 7.5, { dolgu: hz ? 'crit' : 'clin', renk: 'paper', w: 2.4 });
        // yeni noktalar: spinal kord ve kökler; tutulum aşağıdan yukarı
        const ust = lerp(336, 60, g), cx = 96, rk = (y) => (y > ust ? 'crit' : 'ok');
        let b = '';
        dizi(13).forEach((i) => { const y = 36 + i * 24; b += [-1, 1].map((q) => yol(egri([[cx + q * 24, y], [cx + q * 38, y - 3], [cx + q * 46, y + 7], [cx + q * 40, y + 17], [cx + q * 25, y + 15]], true), 'kemik')).join(''); });
        b += yol(egri([[cx - 21, 30], [cx - 22, 160], [cx - 21, 344], [cx + 21, 344], [cx + 22, 160], [cx + 21, 30]], true), 'bos');
        const kord = [[12, 28], [17, 70], [17, 96], [11, 130], [11, 190], [16, 222], [13, 246], [3, 270]];
        dizi(13).forEach((i) => { const y0 = 40 + i * 18, y = 44 + i * 24, z = Math.min(y0, 262); [-1, 1].forEach((q) => { const pq = [[cx + q * 7, z], [cx + q * 17, lerp(z, y, 0.75)], [cx + q * 34, y + 2], [cx + q * 62, y + 12 + i], [cx + q * 78, y + 22 + i * 1.4]]; const on = y > ust; b += yol(egri(pq), 'ince', `stroke:${on ? 'var(--crit)' : 'color-mix(in srgb,var(--warn) 80%,var(--ink))'};stroke-width:${on ? 3.8 : 3};stroke-linecap:round`) + (on ? '' : S.akis(ornek(pq, 4), t + i * 0.13, { renk: 'ok', n: 1, r: 2.4, hiz: 0.6 })); }); });
        b += yol(egri([...kord, ...ayna(kord, -1).reverse()].map((q) => [cx + q[0], q[1]]), true), 'nerve') + yol(`M${cx} 32V258`, 'ince', 'stroke:color-mix(in srgb,var(--warn) 70%,var(--ink));stroke-width:1.4');
        [['Arm', 96], ['Trunk', 180], ['Leg', 290]].forEach((q) => { b += S.t(186, q[1] + 10, q[0], { c: 'b k', renk: rk(q[1]) }); });
        b += S.ok([[232, 318], [232, 64]], { renk: 'crit', w: 3.4 }) + S.t(248, 190, 'ascends', { a: 'middle', c: 'b k', renk: 'crit', r: -90 });
        // miyelinli akson yakın planı
        const kb = g, ax = 306; b += yol(`M${ax - 5} 34H${ax + 5}V344H${ax - 5}Z`, 'nerve');
        dizi(5).forEach((i) => { const y = 42 + i * 60, z = clamp(kb * 1.6 - ((i * 3) % 5) * 0.16, 0, 1), w = lerp(17, 6, z); if (z < 0.96) b += [-1, 1].map((q) => yol(egri([[ax + q * 6, y], [ax + q * w, y + 7], [ax + q * w, y + 25 + 3 * z * Math.sin(i * 2)], [ax + q * (w - 3 * z), y + 34], [ax + q * w, y + 43], [ax + q * 6, y + 50]], true), 'myelin')).join(''); if (z > 0.35) dizi(4).forEach((k) => { b += cember(ax + (k % 2 ? 1 : -1) * (17 + (k * 5) % 12), y + 8 + k * 11, 3, 'myelin'); }); });
        b += S.akis([[ax, 36], [ax, 342]], t, { renk: 'accent', n: 2, r: 4.5, hiz: lerp(0.8, 0.08, g) }) + S.t(ax, 362, g > 0.5 ? ['loss of myelin,', 'slow conduction'] : ['faster', 'conduction'], { a: 'middle', c: 'k' });
        if (g > 0.9) b += S.t(8, 388, 'AIDP: respiratory failure in 20–30%', { c: 'b k', renk: 'crit' });
        return iki(S, 352, a, S.t(cx, 14, 'Spinal cord and roots', { a: 'middle', c: 'b k' }) + S.t(ax, 14, 'Motor axon', { a: 'middle', c: 'b k' }) + G(0, 14, b));
      },
      metin: (p) => { const w = p.w, a = String(f(w)), h = p.s === 'h'; return `<b>Week ${a}.</b> ` + (w < 1 ? 'Infection has occurred, no symptoms yet. Symptoms begin 1–2 weeks after exposure.' : w < 1.5 ? 'The interval when symptoms begin: 1–2 weeks after exposure.' : h ? (w <= 2 ? 'In about 5% of patients weakness is most severe in the first 72 hours of symptoms; monitor breathing closely.' : w < 6 ? 'The plateau phase.' : 'Recovery is slow.') : w < 3.5 ? 'The weakness is symmetrical and ascending.' : w <= 5.5 ? 'Peak 2–4 weeks after symptom onset. Respiratory failure develops in 20–30% of patients with AIDP.' : w < 6.5 ? 'The plateau phase.' : 'Recovery begins after the plateau.') + ` In the drawing, symptom onset is placed at week 1.5. ${K(1128)}`; } });
  };

  /* ========== 13. Myastenik kavşak ========== */
  VIZ.yb07b_mg = (el) => {
    const Yk = (x, y, r, s = 1) => G(x, y, yol('M0 0V-11M0 -11L-8 -20M0 -11L8 -20', 'ince', 'stroke:var(--c-clin);stroke-width:3.6;stroke-linecap:round') + yol('M-11 -17L-5 -11M11 -17L5 -11', 'ince', 'stroke:var(--c-clin);stroke-width:2.4;stroke-linecap:round'), s, r);
    const guc = (p) => { const d = p._d; return { y: 0.34, a: lerp(0.34, 0.64, yumusak(d / 2)), i: lerp(0.34, 0.86, yumusak(d / 3)), k: d < 3 ? lerp(0.34, 0.18, yumusak(d / 2)) : lerp(0.18, 0.8, yumusak((d - 3) / 4)) }[p.t]; };
    return cok(el, { baslik: 'Antibody, treatment and contraction at the neuromuscular junction', vb: [720, 400], vbDar: [360, 756], hareket: true,
      seg: [{ id: 'a', ad: 'Antibody', liste: [{ d: 'r', ad: 'AChR' }, { d: 'm', ad: 'MuSK' }, { d: 'l', ad: 'LRP4' }] }, { id: 't', ad: 'Treatment', liste: [{ d: 'y', ad: 'None' }, { d: 'a', ad: 'Acetylcholinesterase inhibitor' }, { d: 'i', ad: 'IVIG / plasmapheresis' }, { d: 'k', ad: 'Corticosteroid alone' }] }],
      ciz: (S, t, p) => {
        const g = guc(p), sk = 2.4, u = (t % sk) / sk, azal = p.t === 'i' ? yumusak(p._d / 3) : p.t === 'k' ? yumusak((p._d - 3) / 4) : 0;
        // sinir ucu
        let a = yol('M150 0Q152 34 108 52Q42 74 40 112Q40 142 84 146H276Q320 142 320 112Q318 74 252 52Q208 34 210 0Z', 'nerve');
        [[104, 88], [256, 88]].forEach((q) => { a += elips(q[0], q[1], 19, 10, 'cek', 'fill:color-mix(in srgb,var(--c-clin) 30%,var(--paper))', q[0] < 180 ? -20 : 20) + yol(`M${q[0] - 11} ${q[1]}l5 -5l5 8l5 -8l5 6`, 'ince', 'stroke:var(--c-clin);stroke-width:1.6'); });
        const ves = [[78, 120], [108, 124], [140, 108], [140, 130], [172, 122], [180, 98], [204, 130], [224, 110], [250, 126], [282, 120], [160, 76], [200, 74]];
        ves.forEach((q, i) => { a += cember(q[0], q[1], 9, 'cam', 'fill:color-mix(in srgb,var(--ok) 14%,var(--paper));stroke:color-mix(in srgb,var(--warn) 70%,var(--ink))') + dizi(4).map((k) => cember(q[0] + (k % 2 ? 3 : -3), q[1] + (k > 1 ? 3 : -3), 2, 'duz', 'fill:var(--ok);opacity:1')).join(''); });
        // kas zarı: katlantılar
        const tp = [62, 121, 180, 239, 298], yt = 208; let m = `M0 ${yt + 4}H32`; tp.forEach((x) => { m += `Q${x - 26} ${yt - 6} ${x - 16} ${yt - 6}H${x + 16}Q${x + 26} ${yt - 6} ${x + 24} ${yt + 20}Q${x + 22} ${yt + 62} ${x + 29.5} ${yt + 64}Q${x + 37} ${yt + 62} ${x + 35} ${yt + 20}Q${x + 33} ${yt} ${x + 35} ${yt - 4}`; });
        m = `M0 ${yt - 4}H22` + tp.map((x, i) => `${i ? '' : `Q36 ${yt - 6} 46 ${yt - 6}`}H${x + 16}${i < 4 ? `Q${x + 26} ${yt - 4} ${x + 25} ${yt + 20}Q${x + 22} ${yt + 60} ${x + 29.5} ${yt + 62}Q${x + 37} ${yt + 60} ${x + 34} ${yt + 20}Q${x + 33} ${yt - 4} ${x + 43} ${yt - 6}` : ''}`).join('') + `H338Q344 ${yt - 5} 360 ${yt - 4}V330H0Z`;
        a += yol(m, 'zar'); dizi(3).forEach((i) => { a += yol(`M0 ${292 + i * 14}H360`, 'ince', 'stroke:color-mix(in srgb,var(--crit) 40%,var(--paper));stroke-width:3;stroke-dasharray:22 5'); });
        // proteinler
        const rec = [48, 76, 135, 166, 194, 253, 284, 312], blok = Math.round(5 * (1 - azal)), acikN = u > 0.22 && u < 0.6;
        const bl = p.a === 'r' ? rec.filter((x, i) => [0, 2, 3, 5, 7].indexOf(i) >= 0 && [0, 2, 3, 5, 7].indexOf(i) < blok) : [];
        rec.forEach((x) => { const ac = acikN && !bl.includes(x); a += yol(`M${x - 8} ${yt - 18}Q${x - 2} ${yt - 10} ${x - (ac ? 4 : 1.5)} ${yt + 10}H${x - 8}Q${x - 11} ${yt - 6} ${x - 8} ${yt - 18}ZM${x + 8} ${yt - 18}Q${x + 2} ${yt - 10} ${x + (ac ? 4 : 1.5)} ${yt + 10}H${x + 8}Q${x + 11} ${yt - 6} ${x + 8} ${yt - 18}Z`, 'duz', `fill:var(--${ac ? 'ok' : 'c-basic'});opacity:1;stroke:var(--ink);stroke-width:1`); if (bl.includes(x)) a += Yk(x, yt - 17, 180); });
        const musk = [107, 225], lrp = [62, 298];
        musk.forEach((x) => { a += yol(`M${x} ${yt + 12}V${yt - 14}`, 'ince', 'stroke:var(--accent);stroke-width:5') + [0, 1, 2].map((i) => cember(x, yt - 14 - i * 8, 4.5, 'duz', 'fill:var(--accent);opacity:1;stroke:var(--ink);stroke-width:1')).join(''); if (p.a === 'm' && azal < 0.6) a += Yk(x, yt - 32, 180, 0.95); });
        lrp.forEach((x) => { a += yol(`M${x} ${yt + 10}V${yt - 10}Q${x + 9} ${yt - 20} ${x - 1} ${yt - 28}Q${x - 8} ${yt - 34} ${x + 2} ${yt - 40}`, 'ince', 'stroke:var(--warn);stroke-width:5;stroke-linecap:round'); if (p.a === 'l' && azal < 0.6) a += Yk(x, yt - 38, 180, 0.95); });
        // asetilkolinesteraz
        [121, 239].forEach((x) => { a += `<g style="opacity:${p.t === 'a' ? 0.45 : 1}">${yol(`M${x} ${yt - 8}V${yt - 22}`, 'ince', 'stroke:var(--crit);stroke-width:3')}${yol(`M${x + 8} ${yt - 33}A9 9 0 1 0 ${x + 8} ${yt - 23}L${x + 1} ${yt - 28}Z`, 'duz', 'fill:var(--crit);opacity:1;stroke:var(--ink);stroke-width:1')}</g>`; if (p.t === 'a') a += yol(`M${x - 8} ${yt - 37}L${x + 8} ${yt - 19}`, 'ince', 'stroke:var(--ink);stroke-width:3'); });
        // asetilkolin molekülleri
        const om = p.t === 'a' ? 0.98 : 0.62; if (u < om) dizi(26).forEach((i) => { const x0 = 78 + (i * 61) % 206, v = clamp((u - (i % 5) * 0.012) / 0.2, 0, 1), x = x0 + 7 * Math.sin(i * 2 + t * 5), y = 148 + 38 * yumusak(v) + 4 * Math.sin(t * 7 + i); if ((p.t === 'a' ? i : i * (u > 0.4 ? 1.9 : 1)) < 26) a += cember(x, y, 3.2, 'duz', 'fill:var(--ok);opacity:1;stroke:var(--paper);stroke-width:.8'); });
        a += S.t(180, 26, 'Nerve terminal', { a: 'middle', c: 'b k' }) + S.t(6, 166, 'Acetylcholine', { c: 'b k', renk: 'ok' }) + Y(S.t(180, 322, '')) + S.t(354, 318, 'Muscle fibre', { a: 'end', c: 'b k' });
        // lejant
        const ly = 352; a += [[8, 'basic', 'AChR', p.a === 'r'], [84, 'accent', 'MuSK', p.a === 'm'], [162, 'warn', 'LRP4', p.a === 'l'], [236, 'crit', 'Cholinesterase', p.t === 'a']].map((q) => S.daire(q[0] + 6, ly, 6, { dolgu: q[1], renk: 'ink', w: 1 }) + S.t(q[0] + 16, ly + 5, q[2], { c: q[3] ? 'b k' : 'k' })).join('') + Yk(16, ly + 36, 0, 0.8) + S.t(30, ly + 33, 'antibody', { c: 'k' });
        // kas lifi kasılması
        const kas = Math.exp(-(((u - 0.42) / 0.14) ** 2)), k = kas * g, bo = 1 - 0.27 * k, sh = 296 * bo, yk = 34 + 14 * k, sx = 32;
        let b = S.t(180, 20, 'Muscle fibre', { a: 'middle', c: 'b' }) + yol(`M${sx - 22} ${100 - 12}L${sx} ${100 - yk}V${100 + yk}L${sx - 22} 112Z`, 'device', 'fill:color-mix(in srgb,var(--muted) 12%,var(--paper))') + kutuR(sx, 100 - yk, sh, 2 * yk, 'muscle', '', 12);
        dizi(17).forEach((i) => { const x = sx + (i + 1) / 18 * sh; b += yol(`M${f(x)} ${f(100 - yk + 4)}V${f(100 + yk - 4)}`, 'ince', `stroke:color-mix(in srgb,var(--crit) ${i % 2 ? 85 : 45}%,var(--ink));stroke-width:${i % 2 ? f(6 * bo * bo) : 1.6};opacity:${i % 2 ? 0.55 : 0.9}`); });
        b += yol(`M${f(sx + sh)} ${100 - yk}L${f(sx + sh + 22)} 90V110L${f(sx + sh)} ${100 + yk}Z`, 'device', 'fill:color-mix(in srgb,var(--muted) 12%,var(--paper))') + (k > 0.1 ? S.ok([[sx + sh + 24, 154], [sx + sh - 14 - 30 * k, 154]], { renk: 'crit', w: 3 }) : '');
        // kuvvet izi
        const by = 326, X = (z) => 20 + z * 326, N = 5, G1 = (z) => { const q = p._d - (1 - z) * N * sk + 0; return guc({ t: p.t, _d: Math.max(0, q) }); };
        b += S.cizgi([[20, 186], [20, by], [348, by]], { w: 1.8, renk: 'muted' }) + S.cizgi([[20, by - 118], [348, by - 118]], { renk: 'ok', w: 1.6, kesik: true }) + S.t(346, by - 124, 'normal contraction', { a: 'end', c: 'k', renk: 'ok' }) + S.t(26, 188, 'Contraction strength (qualitative)', { c: 'b k' });
        b += S.cizgi(dizi(261).map((i) => { const z = i / 260, tt = t - (1 - z) * N * sk, q = (((tt % sk) + sk) % sk) / sk; return [X(z), by - 118 * Math.exp(-(((q - 0.42) / 0.14) ** 2)) * G1(z)]; }), { renk: 'accent', w: 2.8 });
        b += S.t(184, by + 24, { y: 'The antibody weakens transmission', a: 'Acetylcholine stays longer in the cleft', i: 'Improvement is temporary', k: p._d < 3.2 ? 'Weakness may increase at first' : 'Then long-term control' }[p.t], { a: 'middle', c: 'b k', renk: p.t === 'k' && p._d < 3.2 ? 'crit' : p.t === 'y' ? 'crit' : 'ok' });
        return iki(S, 398, a, b);
      },
      metin: (p) => `<b>Target ${{ r: 'muscle nicotinic acetylcholine receptor (AChR)', m: 'muscle-specific tyrosine kinase (MuSK)', l: 'LRP4' }[p.a]}.</b> ${p.a === 'r' ? 'In most patients the antibody is directed against this receptor.' : 'In a proportion of patients the antibody is directed against this protein.'} ${K(1128)} ` + { y: 'Without treatment, transmission is weak and the contraction small.', a: 'An acetylcholinesterase inhibitor reduces the breakdown of acetylcholine and relieves symptoms. Weigh the benefit against cholinergic adverse effects.', i: 'If symptoms are severe, start IVIG or plasmapheresis promptly to prevent a crisis. The benefit is temporary.', k: 'A corticosteroid provides long-term control but may initially worsen weakness if given alone. For this reason it is given together with, or immediately after, IVIG or plasmapheresis.' }[p.t] + (p.t === 'y' ? '' : ' ' + K(1129)) });
  };

  /* ========== 14. Lomber ponksiyon mu, BT mi? ========== */
  VIZ.yb07b_lp = (el) => {
    const R = [['a', 'Known mass'], ['b', 'History of stroke / focal infection'], ['c', 'Recent seizure'], ['d', 'Immunosuppression'], ['e', 'Papilloedema'], ['f', 'Reduced consciousness'], ['g', 'Focal deficit']];
    const var_ = (p) => R.filter((r) => p[r[0]]);
    return cok(el, { baslik: 'Order of lumbar puncture, CT and antibiotics when meningitis is suspected', vb: [720, 440], vbDar: [360, 770], hareket: true,
      anahAd: 'Which findings are present?', anah: R.map((r) => ({ id: r[0], ad: r[1] })),
      ciz: (S, t, p) => {
        const bt = var_(p).length > 0, ig = bt ? 0 : yumusak(p._d / 2), ak = !bt && p._d > 2;
        // sagittal lomber kesit, yatay: kraniyal solda, sırt üstte
        let a = yol('M0 36Q180 22 360 40V60H0Z', 'deri') + yol('M0 58H360V100H0Z', 'myelin', 'stroke:none;fill:color-mix(in srgb,var(--warn) 20%,var(--paper))');
        const vx = [-18, 56, 130, 204, 278, 352];
        a += yol('M0 226H360V312Q180 322 0 312Z', 'akc', 'stroke:none;opacity:.45');
        vx.forEach((x, i) => { a += yol(egri([[x + 4, 226], [x + 30, 231], [x + 58, 226], [x + 60, 256], [x + 57, 290], [x + 30, 285], [x + 5, 290], [x + 2, 256]], true), 'kemik') + dizi(12).map((k) => cember(x + 12 + (k * 17) % 40, 238 + (k * 13) % 42, 1.6, 'ince', 'stroke:color-mix(in srgb,var(--muted) 55%,var(--paper))')).join('') + yol(egri([[x + 62, 228], [x + 72, 228], [x + 75, 257], [x + 72, 288], [x + 62, 288], [x + 59, 258]], true), 'cek', 'fill:color-mix(in srgb,var(--c-basic) 22%,var(--paper));stroke:color-mix(in srgb,var(--c-basic) 55%,var(--ink))'); a += yol(egri([[x + 8, 162], [x + 2, 120], [x + 12, 84], [x + 34, 82], [x + 44, 112], [x + 40, 162], [x + 24, 166]], true), 'kemik'); });
        a += yol('M0 168H360V176H0Z', 'myelin', 'fill:color-mix(in srgb,var(--warn) 50%,var(--paper))') + yol('M0 176H360V218H0Z', 'bos') + yol('M0 176H360M0 218H360', 'dura', 'stroke-width:2.4;stroke:color-mix(in srgb,var(--c-clin) 60%,var(--ink))') + yol('M0 218H360V226H0Z', 'myelin', 'stroke:none');
        a += dizi(7).map((i) => yol(egri([[70 + i * 4, 191 + i * 2], [140, 184 + i * 5 + 1.6 * Math.sin(t + i)], [240, 183 + i * 5 + 2 * Math.sin(t * 1.1 + i)], [360, 182 + i * 5.2]]), 'ince', 'stroke:color-mix(in srgb,var(--warn) 78%,var(--ink));stroke-width:1.9')).join('') + yol('M0 184Q40 182 66 187Q92 192 106 197Q92 202 66 207Q40 212 0 210Z', 'nerve');
        // iğne
        const x0 = 192, yu = lerp(44, 196, ig); a += `<g>${yol(`M${x0 + 1} ${f(yu)}L${x0 - 2} ${f(yu - 5)}V${f(yu - 128)}H${x0 + 2}V${f(yu - 4)}Z`, 'device')}${kutuR(x0 - 8, yu - 144, 16, 17, 'device', 'fill:var(--accent)', 3)}</g>`;
        if (ak) a += S.akis([[x0, 196], [x0, 70]], t, { renk: 'basic', n: 5, r: 3, hiz: 0.5 });
        a = `<svg x="0" y="0" width="360" height="316" viewBox="0 -14 360 330">${a}</svg>`;
        a += S.t(8, 250, '') + S.t(6, 158, 'Conus', { c: 'b k' }) + S.t(354, 160, 'Cauda equina', { a: 'end', c: 'b k' }) + S.t(268, 220, 'BOS', { c: 'b k', renk: 'basic' }) + S.t(354, 20, bt ? 'Needle waiting' : ak ? 'Reached the CSF' : 'Needle advancing', { a: 'end', c: 'b k', renk: bt ? 'crit' : 'ok' });
        // sağ: BOS tüpleri + manometre ya da BT
        let b = S.t(180, 20, bt ? 'CT first' : 'Lumbar puncture', { a: 'middle', c: 'b', renk: bt ? 'crit' : 'ok' });
        if (bt) { b += G(104, 150, `${kutuR(-86, -92, 172, 176, 'device', '', 40)}${cember(0, -14, 56, 'cam')}${cember(0, -14, 66, 'ince', 'stroke:var(--line);stroke-width:8')}${G(66 * Math.cos(t * 2), -14 + 66 * Math.sin(t * 2), kutuR(-9, -9, 18, 18, 'duz', 'fill:var(--accent);opacity:1', 4))}${yol('M-34 20H34L42 34H-42Z', 'device', 'fill:var(--c-basic-soft)')}${kutuR(-18, 34, 36, 62, 'device', '', 3)}${kutuR(-30, -82, 60, 9, 'ekran', 'stroke-width:1', 3)}`) + kutuR(212, 50, 136, 168, 'ekran', '', 8) + `<g opacity=".92">${G(280, 134, aksiyel(), 0.43)}</g>`;
          b += S.t(180, 264, 'Postpone the puncture to avoid herniation', { a: 'middle', c: 'b k', renk: 'crit' });
        } else {
          b += G(44, 0, `${yol('M0 250V60', 'ince', 'stroke:var(--ink);stroke-width:13')}${yol('M0 250V60', 'ince', 'stroke:var(--paper);stroke-width:10')}${ak ? yol(`M0 250V${f(lerp(250, 130, yumusak((p._d - 2) / 2.5)) + 3 * Math.sin(t * 2.2))}`, 'ince', 'stroke:var(--c-basic);stroke-width:8') : ''}${dizi(9).map((i) => yol(`M8 ${70 + i * 20}H${i % 2 ? 13 : 17}`, 'ince', 'stroke:var(--ink)')).join('')}${kutuR(-11, 248, 22, 12, 'device', 'fill:var(--accent)', 3)}`) + S.t(70, 74, ['Opening', 'pressure'], { c: 'b k' });
          ['cells', 'protein', 'glucose', 'gram', 'culture'].forEach((ad, i) => { const x = 122 + i * 52, d = ak ? clamp((p._d - 2.4 - i * 0.9) / 0.9, 0, 1) : 0, y0 = 118; b += kutuR(x - 12, y0, 24, 100, 'cam', '', 11) + (d > 0.02 ? yol(`M${x - 10} ${f(y0 + 96 - 56 * d)}H${x + 10}V${y0 + 88}Q${x + 10} ${y0 + 98} ${x} ${y0 + 98}Q${x - 10} ${y0 + 98} ${x - 10} ${y0 + 88}Z`, 'duz', 'fill:var(--c-basic);opacity:.5') : '') + kutuR(x - 14, y0 - 10, 28, 13, 'device', i > 2 ? 'fill:var(--warn)' : 'fill:var(--c-basic-soft)', 3) + S.t(x, y0 + 120, ad, { a: 'middle', c: 'k' }); if (d > 0 && d < 1) b += cember(x, lerp(y0 - 34, y0 + 92 - 56 * d, (t * 2) % 1), 3.4, 'vent'); });
        }
        // ortak antibiyotik şeridi
        const W = S.dar ? 360 : 720, gy = S.dar ? 648 : 372, gec = p._d;
        const xs = S.dar ? [44, 170, 298] : [120, 360, 600]; let c = `<rect x="4" y="${gy - 56}" width="${W - 8}" height="${S.dar ? 176 : 120}" rx="12" style="fill:var(--accent-soft);opacity:.7"/>`;
        c += S.t(W / 2, gy - 36, S.dar ? 'In both cases, start antibiotics without delay' : `In both cases, start antibiotics without delay${bt ? ' and continue them during CT' : ''}`, { a: 'middle', c: 'b' });
        c += G(xs[0], gy + 10, kutuR(-14, -14, 28, 40, 'cam', '', 7) + kutuR(-11, 6, 22, 17, 'duz', 'fill:var(--crit);opacity:.75', 4) + kutuR(-6, -30, 12, 17, 'device', '', 2), 1) + S.t(xs[0], gy + 48, S.dar ? ['Urgent sample', 'for Gram stain', 'and culture'] : 'Urgent sample for Gram stain and culture', { a: 'middle', c: 'b k' });
        c += G(xs[1], gy + 4, IK.siringa('accent'), 0.95) + S.t(xs[1], gy + 48, 'Vancomycin', { a: 'middle', c: 'b k' }) + G(xs[2], gy + 4, IK.siringa('clin'), 0.95) + S.t(xs[2], gy + 48, S.dar ? ['Ceftriaxone', 'or', 'cefotaxime'] : 'Ceftriaxone or cefotaxime', { a: 'middle', c: 'b k' });
        c += S.ok([[xs[0] + 24, gy + 4], [xs[1] - 56, gy + 4]], { renk: 'accent', w: 3.4 }) + S.t((xs[1] + xs[2]) / 2 + (S.dar ? -2 : 0), gy + 9, '+', { a: 'middle', c: 'b' });
        return iki(S, 322, a, b) + c;
      },
      metin: (p) => { const v = var_(p); return (v.length ? `<b>CT first (${v.map((r) => r[1].toLocaleLowerCase('en')).join(', ')}).</b> Postpone lumbar puncture until after CT to avoid herniation; do not postpone the antibiotic.` : `<b>No reason to defer lumbar puncture.</b> Take CSF for cells, protein, glucose, Gram stain and culture; measure the opening pressure if possible.`) + ` Delay antibiotics only long enough to collect a sample for urgent Gram staining and culture. If the Gram stain does not show the organism, K8 gives vancomycin plus either ceftriaxone or cefotaxime as an example regimen for community-acquired meningitis. Treatment is adapted to the patient and the likely organism. ${K(1129)}`; } });
  };

  /* ========== 15. Kraniyotomi sonrası ========== */
  VIZ.yb07b_postop = (el) => {
    const KA = ornek([[0, 0.34], [0.5, 0.5], [1, 0.46], [1.5, 0.28], [2, 0.12], [2.6, 0.05], [3, 0.03], [4, 0.01]], 10), VT = ornek([[0.8, 0], [1.5, 0.08], [2, 0.26], [2.5, 0.5], [3, 0.62], [3.3, 0.5], [3.7, 0.26], [4, 0.14]], 10);
    const yuk = (p) => p.sis > 160 || p.oab > 110;
    const zaman = (u) => (u < 0.03 ? 'end of surgery' : u < 1 ? `${Math.max(5, Math.round(u * 12) * 5)} min` : u < 2 ? `${Math.round(lerp(1, 24, u - 1))} h` : u < 3 ? `Day ${String(f(lerp(1, 3, u - 2)))}` : `Day ${Math.round(lerp(3, 30, u - 3))}`);
    return cok(el, { baslik: 'Timing of bleeding and venous thromboembolism after craniotomy', vb: [720, 400], vbDar: [360, 752],
      seg: [{ id: 'h', ad: 'Patient', liste: [{ d: 'u', ad: 'Awake, extubated' }, { d: 's', ad: 'Extubation delayed' }] }],
      param: [{ id: 'z', ad: 'Time', min: 0, max: 4, adim: 0.05, deger: 1.25, yaz: zaman }, { id: 'sis', ad: 'Systolic', min: 100, max: 200, adim: 5, deger: 140, birim: 'mmHg' }, { id: 'oab', ad: 'Mean', min: 60, max: 140, adim: 5, deger: 95, birim: 'mmHg' }],
      duzelt: (p) => { if (p.oab > p.sis - 15) { if (p._k === 'oab') p.sis = Math.min(200, p.oab + 15); else p.oab = p.sis - 15; } },
      ciz: (S, t, p) => {
        const X = (u) => 30 + u * 78, Yy = (v) => 292 - v * 246, ek = yuk(p) ? 1.85 : 1, bt = p.h === 's' && p.z >= 1;
        let a = ''; ['0', '1 hour', '24 hours', 'Day 3', 'Day 30'].forEach((q, i) => { a += `<line x1="${X(i)}" x2="${X(i)}" y1="30" y2="292" class="sk-izgara"/>` + S.t(X(i), 311, q, { a: i === 4 ? 'end' : 'middle', c: 'k m' }); });
        const alan = (e, k, r) => { const q = e.map((z) => [X(z[0]), Yy(Math.max(0, z[1]) * k)]); return `<path d="${dd([[q[0][0], 292], ...q, [q[q.length - 1][0], 292]], true)}" style="fill:${S.renk(r)};opacity:.24"/>` + S.cizgi(q, { renk: r, w: 3.4 }); };
        if (ek > 1) a += S.cizgi(KA.map((z) => [X(z[0]), Yy(z[1])]), { renk: 'crit', w: 1.6, kesik: true });
        a += alan(VT, 1, 'clin') + alan(KA, ek, 'crit') + S.cizgi([[30, 26], [30, 292], [346, 292]], { w: 1.8, renk: 'muted' }) + S.t(15, 165, 'Risk (qualitative)', { a: 'middle', c: 'k', r: -90 });
        a += S.t(X(0.16), 20, ek > 1 ? 'Bleeding: high pressure, risk rises' : 'Bleeding 0.5%: most in the first 24 h', { c: 'b k', renk: 'crit' }) + S.t(X(4), Yy(0.62) - 28, ['VTE: 3% within 30 days', 'peak on day 3'], { a: 'end', c: 'b k', renk: 'clin' });
        a += S.ok([[X(1), 346], [X(1), 318]], { renk: 'accent', w: 2.4 }) + S.t(X(1) - 48, 364, ['1 h: CT if unable', 'to extubate'], { c: 'b k', renk: bt ? 'crit' : 'accent' }) + S.ok([[X(2), 346], [X(2), 318]], { renk: 'accent', w: 2.4 }) + S.t(X(2) + 22, 364, ['Day 1: in most patients', 'heparin can be started'], { c: 'b k', renk: p.z >= 2 ? 'ok' : 'accent' });
        a += S.cizgi([[X(p.z), 30], [X(p.z), 292]], { w: 2, kesik: true }) + S.daire(X(p.z), Yy(ara(KA, p.z) * ek), 7, { dolgu: 'crit', renk: 'paper', w: 2.2 }) + (p.z > 0.8 ? S.daire(X(p.z), Yy(Math.max(0, ara(VT, p.z))), 7, { dolgu: 'clin', renk: 'paper', w: 2.2 }) : '');
        // ameliyat yatağı
        const r = +(clamp(ara(KA, p.z) * ek, 0.06, 1)).toFixed(2) * (ek > 1 ? 0.75 : 0.28), o = { kitle: +r.toFixed(2), kay: +(bol(r, 0.4, 1) * 0.6).toFixed(2), su: 0.2 };
        let b = G(148, 160, beyin(o), 0.94);
        // kraniyotomi flebi: plak ve vidalar
        b += G(148, 160, yol(egri([[-131, -58], [-118, -98], [-84, -124]]), 'ince', 'stroke:var(--ink);stroke-width:2.4;stroke-dasharray:3 5') + [[-134, -50], [-74, -130]].map((q, i) => G(q[0], q[1], kutuR(-11, -3.5, 22, 7, 'device', 'fill:var(--c-basic-soft)', 3) + cember(-6, 0, 2, 'pupil', 'fill:var(--ink)') + cember(6, 0, 2, 'pupil', 'fill:var(--ink)'), 1, i ? -28 : -72)).join(''), 0.94);
        b += S.t(6, 18, 'Operating table', { c: 'b k' }) + S.cizgi([[52, 24], [84, 98]], { w: 1.2 }) + S.t(148, 346, ek > 1 ? 'Bleeding risk rises' : 'Pressure threshold not exceeded', { a: 'middle', c: 'b k', renk: ek > 1 ? 'crit' : 'ok' });
        b += soluk(p.h === 's', G(316, 74, IK.tup(), 0.82)) + S.t(316, 122, p.h === 's' ? 'Tube in place' : 'Extubated', { a: 'middle', c: 'b k' }) + soluk(bt, G(312, 196, IK.bt(), 0.86)) + S.t(312, 256, bt ? 'CT at once' : p.h === 'u' ? ['Routine CT', 'not needed'] : ['Plan', 'extubation'], { a: 'middle', c: 'b k', renk: bt ? 'crit' : 'ink' });
        return iki(S, 394, a, b);
      },
      metin: (p) => `<b>${zaman(p.z).replace(/^a/, 'A')}.</b> ` + (yuk(p) ? `${p.sis > 160 ? `Systolic ${p.sis}` : `Mean ${p.oab}`} mmHg: a systolic pressure above 160 mmHg or a mean pressure above 110 mmHg is associated with bleeding. ` : '') + (p.h === 's' && p.z >= 1 ? 'The patient could not be extubated as planned within 1 hour. Obtain an immediate CT scan.' : p.h === 'u' ? 'With early extubation and close neurological monitoring, routine CT is not needed.' : 'You are within the first hour for planned extubation.') + (p.z >= 2 ? ' Prophylactic heparin can be started 1 day after surgery in most patients; venous thromboembolism peaks on day 3.' : ' Most bleeds occur in the first 24 hours.') + ' ' + K(1130) });
  };

  /* ========== 16. Beyin ölümü kapıları ========== */
  VIZ.yb07b_bo = (el) => {
    const karar = (p) => (!p.a ? 1 : !p.b ? 2 : !p.c ? 3 : p.m !== 'y' ? 4 : p.n !== 't' ? 5 : 6);
    const EV = { 1: ['Look for the cause,', 'no declaration'], 2: ['Correct first'], 3: ['Correct, then', 'examine'], 4: ['Brain death', 'criteria not met'] };
    return cok(el, { baslik: 'Five successive gates in the brain death decision', vb: [720, 420], vbDar: [360, 800], hareket: true,
      anahAd: 'Prerequisite met?', anah: [{ id: 'a', ad: 'Cause clear, irreversible', deger: true }, { id: 'b', ad: 'Oxygenation, perfusion adequate', deger: true }, { id: 'c', ad: 'Confounders corrected' }],
      seg: [{ id: 'm', ad: 'Examination', goster: (p) => karar(p) > 3, liste: [{ d: 'y', ad: 'No response' }, { d: 'v', ad: 'Response present' }, { d: 'e', ad: 'Not completed' }] }, { id: 'n', ad: 'Apnoea test', goster: (p) => karar(p) > 4, liste: [{ d: 't', ad: 'Completed, no breathing' }, { d: 's', ad: 'Breathing seen' }, { d: 'e', ad: 'Not completed' }] }],
      ciz: (S, t, p) => {
        const k = karar(p), dar = S.dar, N = 5;
        const ap = p.n === 's' && k === 5 ? 0.1 * Math.max(0, Math.sin(t * 2)) : 0;
        const RS = [
          G(0, 0, IK.beyin, 1.05) + yol(egri([[-18, -14], [-4, -20], [8, -10], [2, 2], [-14, 0]], true), 'kan'),
          IK.ekran(S.d(dizi(60).map((i) => { const u = ((i / 60 * 3 + t * 0.6) % 1 + 1) % 1; return [-34 + i * 1.15, -2 - (p.b ? 1 : 0.35) * (gs(u, 0.4, 0.04, 18) - gs(u, 0.5, 0.03, 4) + gs(u, 0.72, 0.07, 5))]; })), p.b ? 'ok' : 'crit'),
          G(-34, 0, IK.termo(p.c ? 0.72 : 0.2), 0.9) + G(0, 0, IK.kan(), 0.85) + G(34, 0, IK.torba('c-clin', p.c ? 0.08 : 0.7), 0.72),
          goz(8, 4, 36, 1, p.m === 'v' && k >= 4 ? lerp(8, 3.4, 0.5 + 0.5 * Math.sin(t * 2)) : 8) + G(-46, -24, yol('M6 4L44 20L40 34L-2 12Z', 'duz', 'fill:var(--warn);opacity:.4') + G(0, 6, kutuR(-26, -6, 28, 12, 'device', '', 3) + kutuR(0, -8, 7, 16, 'device', 'fill:var(--warn)', 2), 1, 26)),
          `${[-1, 1].map((y) => `<g transform="scale(${f((0.62 + ap) * 100) / 100} ${f((0.62 + ap) * 100) / 100})">${yol(akcigerSekli(y), 'akc')}</g>`).join('')}${boru([[0, -40], [0, -26], [0, -10]], 3.5, 'cam')}${boru([[0, -40], [14, -46], [24, -42]], 3.5, 'device')}${kutuR(46, -42, 22, 26, 'device', '', 4)}${yol('M28 -46L40 -34M40 -46L28 -34', 'ince', 'stroke:var(--crit);stroke-width:3')}`
        ];
        const SR = [['Are the cause and irrever-', 'sibility clear?'], ['Are oxygenation and per-', 'fusion adequate?'], ['Have confounders', 'been corrected?'], ['Examination complete and', 'no response?'], ['Apnoea test complete,', 'no breathing?']];
        const en = k === 5 ? (p.n === 's' ? ['Brain death', 'criteria not met'] : ['Ancillary test, institutional', 'protocol']) : k === 4 && p.m === 'e' ? ['Ancillary test, institutional', 'protocol'] : EV[k];
        let s = '';
        const xy = (i) => (dar ? [56, 62 + i * 136] : [74 + i * 143, 64]), kp = (i) => (dar ? [250, 62 + i * 136] : [74 + i * 143, 222]);
        dizi(N).forEach((i) => {
          const [x, y] = xy(i), [qx, qy] = kp(i), n = i + 1, gec = k > n, bura = k === n, r = gec ? 'ok' : bura ? 'crit' : 'muted';
          s += soluk(gec || bura, G(x + (dar ? [0, 0, 0, 18, -6] : [0, 0, -10, 10, -14])[i], y, RS[i], dar ? 0.98 : 1.12));
          s += S.t(dar ? 128 : x, dar ? y - 30 : 134, dar ? SR[i].join(' ').replace('irrever- ', 'irreversible').replace('per- ', 'per') : SR[i], dar ? { c: gec || bura ? 'b k' : 'k m' } : { a: 'middle', c: gec || bura ? 'b k' : 'k m' });
          const h = dar ? 20 : 28, w = dar ? 32 : 38, dx = dar ? 160 : qx, dy = dar ? y + 8 : qy;
          if (n < 5) s += dar ? S.ok([[dx, dy + h], [dx, y + 136 + 8 - h - 14]], { renk: gec ? 'ok' : 'muted', w: gec ? 4 : 2, soluk: !gec }).replace(/$/, '') : S.ok([[dx + w, dy], [dx + 143 - w - 2, dy]], { renk: gec ? 'ok' : 'muted', w: gec ? 4 : 2, soluk: !gec });
          if (bura) s += dar ? S.ok([[dx + w, dy], [dx + w + 28, dy]], { renk: 'crit', w: 4 }) : S.ok([[dx, dy + h], [dx, dy + h + 34]], { renk: 'crit', w: 4 });
          s += `<path d="M${dx - w} ${dy}L${dx} ${dy - h}L${dx + w} ${dy}L${dx} ${dy + h}Z" style="fill:${S.renk(gec ? 'ok-soft' : bura ? 'crit-soft' : 'paper')};stroke:${S.renk(r)};stroke-width:2.6"/>` + Y(S.t(dx, dy + 5, gec ? 'yes' : bura ? 'no' : String(n), { a: 'middle', c: 'b k', renk: r }));
          if (bura) s += dar ? S.t(dx + w + 34, dy + (en.length > 1 ? -3 : 5), en, { c: 'b k', renk: 'crit' }) : S.t(clamp(dx, 64, 656), dy + h + 54, en, { a: 'middle', c: 'b', renk: 'crit' });
        });
        // apne testinde PaCO2
        if (k >= 5) { const [x, y] = dar ? [26, 62 + 4 * 136 + 58] : [646, 372], u = p.n === 'e' ? 0.35 : yumusak(p._d / 5); s += G(x, y, S.cizgi([[0, 0], [0, 44], [92, 44]], { w: 1.8, renk: 'muted' }) + S.cizgi(dizi(30).map((i) => [2 + i / 29 * 88 * u, 40 - 34 * (i / 29 * u)]), { renk: 'clin', w: 3.4 }), dar ? 0.9 : 0.72) + (dar ? S.t(x + 90, y + 18, p.n === 'e' ? 'Test not completed' : 'The PaCO₂ rise is assessed', { c: 'b k', renk: 'clin' }) : S.t(x + 33, y - 8, 'PaCO₂ ↑', { c: 'b k', renk: 'clin', a: 'middle' })); }
        // sonuç
        const on = k === 6, [bx, by] = dar ? [180, 766] : [340, 366];
        if (dar) s += S.rozet(bx, by, 'Declaration: per institutional protocol', { w: 270, dolgu: on ? 'ok-soft' : 'chip', renk: on ? 'ok' : 'line' });
        else s += S.rozet(bx, by, 'Declaration: per institutional protocol', { w: 280, dolgu: on ? 'ok-soft' : 'chip', renk: on ? 'ok' : 'line' }) + (on ? S.ok([[646, 250], [646, 296], [340, 296], [340, 348]], { renk: 'ok', w: 4 }) : '');
        return s;
      },
      metin: (p) => ({ 1: '<b>You stopped at gate 1.</b> Do not declare brain death until the cause of irreversible neurological loss is known. Investigate the cause.', 2: '<b>You stopped at gate 2.</b> Correct systemic oxygenation and perfusion before the examination.', 3: '<b>You stopped at gate 3.</b> Hypothermia, metabolic or endocrine disorders, and the continuing effects of sedatives and neuromuscular blockers can confound the examination; correct these first.', 4: p.m === 'e' ? '<b>Examination not completed.</b> An ancillary test is required according to institutional protocol.' : '<b>Gate 4: response present.</b> Brain death criteria are not met.', 5: p.n === 's' ? '<b>Gate 5: breathing seen.</b> There is a respiratory response to hypercapnia; brain death criteria are not met.' : '<b>Gate 5: test not completed.</b> For any test that cannot be completed safely or to the satisfaction of the responsible physician, an ancillary test is performed according to standard policy.', 6: '<b>All five gates passed.</b> The apnoea test was performed in the presence of the responsible physician and an adequate rise in PaCO₂ was confirmed. The declaration is made according to institutional protocol.' })[karar(p)] + ' ' + K(1130) });
  };

  /* ========== 17. Beyin sapı refleksleri (resim) ========== */
  VIZ.yb07b_refleks = (el) => SEKIL.cizim(el, { baslik: 'Structures stimulated in the brain death examination', giris: `The eye and ear are added to the midline section. Touch a point to see the response. ${K(1130)}`,
    gorunumler: [{ ad: 'Schematic sagittal section', resim: '../img/yogun/07b-refleks.webp', en: 1024, boy: 1024, noktalar: [
      { x: 267, y: 313, ad: 'Eye: light', metin: `The pupillary response to light is sought. ${K(1130)}` },
      { x: 214, y: 314, ad: 'Cornea', metin: `The blink response to touch is sought. ${K(1130)}` },
      { x: 206, y: 218, ad: 'Above the brow: pain', metin: `The response to a painful stimulus is sought. ${K(1130)}` },
      { x: 482, y: 355, ad: 'Ear', metin: `Eye movement is sought when the head position is changed and during caloric stimulation of the ear. ${K(1130)}` },
      { x: 507, y: 571, ad: 'Pharynx', metin: `The gag reflex is sought on stimulation. ${K(1130)}` },
      { x: 458, y: 933, ad: 'Suction catheter in the trachea', metin: `The cough reflex is sought on stimulating the trachea. ${K(1130)}` },
      { x: 593, y: 348, ad: 'Brainstem', metin: `The respiratory response to hypercapnia is sought with the apnoea test; an adequate rise in PaCO₂ is confirmed. ${K(1130)}` }
    ] }] });

  /* ========== 18. Organ bağışı yolu (Şekil 84.8) ========== */
  VIZ.yb07b_yolak = (el) => {
    const BS = ['Potential', 'Eligible', 'Actual', 'Utilised'];
    const TN = { dcd: ['A person whose circulation and breathing have ceased and in whom resuscitation will not be attempted or continued; or a person whose circulation and breathing are expected to cease within a time frame suitable for organ recovery.', 'A medically suitable person legally declared dead on the basis of irreversible absence of circulation and breathing, within a time frame suitable for organ recovery.'], dbd: ['A person suspected of meeting brain death criteria.', 'A medically suitable person legally declared dead on neurological criteria.'] };
    const OR = ['An eligible donor for whom consent has been obtained in whom an incision has been made for transplantation or at least one organ has been recovered.', 'An actual donor from whom at least one organ has been transplanted.'];
    const KY = { s: ['System', 'failure to identify or report; unconfirmed or incomplete brain death diagnosis; circulatory death not declared in time; logistic problems such as absence of a team; no suitable recipient', [0, 1]], o: ['Donor/organ', 'positive serology or neoplasia; haemodynamic instability or unexpected arrest; anatomical, histological or functional abnormality of the organ; damage during recovery; inadequate perfusion or thrombosis', [0, 2]], i: ['Consent', 'the person\'s wish not to be a donor; relatives\' refusal of consent; refusal by the judicial authority', [1]] };
    return cok(el, { baslik: 'DCD and DBD pathways from possible donor to utilised donor', vb: [720, 490], vbDar: [360, 570], hareket: true,
      seg: [{ id: 'y', ad: 'Pathway', deger: 'dbd', liste: [{ d: 'dcd', ad: 'DCD' }, { d: 'dbd', ad: 'DBD' }] }, { id: 'b', ad: 'Step', liste: BS.map((a, i) => ({ d: String(i), ad: a })) }, { id: 'k', ad: 'Reason for loss', liste: [{ d: 's', ad: 'System' }, { d: 'o', ad: 'Donor/organ' }, { d: 'i', ad: 'Consent' }] }],
      ciz: (S, t, p) => {
        const dar = S.dar, lx = dar ? { dcd: 92, dbd: 268 } : { dcd: 190, dbd: 530 }, y0 = dar ? 148 : 142, ad = dar ? 104 : 92, kn = KY[p.k], mx = S.w / 2;
        let s = '';
        ['dcd', 'dbd'].forEach((k) => {
          const x = lx[k], on = p.y === k, r = k === 'dcd' ? 'crit' : 'clin', yz = k === 'dcd' ? -1 : 1, son = y0 + 3 * ad;
          const yol1 = [[mx, 30], [mx, 44], [x, 60], [x, son]], o1 = ornek(yol1, 8);
          s += yol(dd(o1), 'ince', `stroke:color-mix(in srgb,${S.renk(r)} 22%,var(--paper));stroke-width:${dar ? 30 : 40};stroke-linejoin:round;stroke-linecap:round`) + yol(dd(o1), 'ince', `stroke:${S.renk(r)};stroke-width:1.6;stroke-dasharray:3 7`);
          // yan çıkışlar: seçilen nedenin olası çıkış yerleri
          [0, 1, 2].forEach((i) => { const yy = y0 + (i + 0.5) * ad, ya = kn[2].includes(i), ex = x + yz * (dar ? 78 : 150); s += S.ok([[x + yz * (dar ? 14 : 20), yy - 8], [x + yz * (dar ? 46 : 90), yy - 2], [ex, yy + 14]], { renk: ya ? 'warn' : 'muted', w: ya ? 4 : 1.6, soluk: !ya, kesik: !ya }); if (ya) { const u = (t * 0.45 + i * 0.3) % 1; s += G(lerp(x, ex, u), yy - 6 + 20 * u, IK.bileklik('warn'), dar ? 0.8 : 1); if (!dar) s += S.t(ex + yz * 4, yy + 36, kn[0], { a: 'middle', c: 'b k', renk: 'warn' }); } });
          // ilerleyen hasta bileklikleri
          dizi(4).forEach((i) => { const z = S.boyunca(o1, (t * 0.07 + i / 4) % 1); s += G(z[0], z[1], IK.bileklik(r === 'crit' ? 'crit' : 'c-clin'), dar ? 0.85 : 1.05); });
          const IC1 = [k === 'dcd' ? IK.ekran(`M-34 -2H${f(-34 + 68 * ((t * 0.4) % 1))}`, 'crit') : IK.beyin, IK.belge, IK.kesi, IK.kap];
          BS.forEach((a, i) => { const y = y0 + i * ad, sc = on && p.b === String(i), R1 = dar ? 31 : 36; s += `<g class="yb07b-dug" data-z="y:${k};b:${i}">${S.daire(x, y, R1, { dolgu: sc ? (r + '-soft') : 'paper', renk: sc ? r : 'line', w: sc ? 4 : 2 })}${G(x, y, IC1[i], dar ? 0.58 : 0.7)}</g>`; if (!dar) s += S.t(x - yz * 48, y + 5, a, { a: yz > 0 ? 'end' : undefined, c: sc ? 'b' : 'k' }); });
          s += dar ? S.t(x + yz * 24, 46, k === 'dcd' ? 'DCD' : 'DBD', { a: k === 'dcd' ? 'end' : undefined, c: 'b', renk: r }) : S.t(x + yz * 34, 46, k === 'dcd' ? 'Circulatory death (DCD)' : 'Brain death (DBD)', { a: k === 'dcd' ? 'end' : undefined, c: 'b', renk: r });
        });
        if (dar) BS.forEach((a, i) => { s += S.t(mx, y0 + i * ad + 5, a, { a: 'middle', c: p.b === String(i) ? 'b k' : 'k' }); });
        return s + S.rozet(mx, 20, 'Possible donor', { w: 130 }) + S.t(mx, S.h - (dar ? 30 : 12), dar ? ['Dead donor rule: organ recovery', 'takes place after death'] : 'Dead donor rule: on these pathways organs are recovered only after death', { a: 'middle', c: 'b k' });
      },
      metin: (p) => `<b>${BS[p.b]} ${p.y === 'dcd' ? 'DCD' : 'DBD'} donor.</b> ${+p.b < 2 ? TN[p.y][p.b] : OR[p.b - 2]} <b>Loss, ${KY[p.k][0].toLocaleLowerCase('en')}:</b> ${KY[p.k][1]}. The position of the exit arrow is schematic; on these pathways organs are recovered only after death, and organ recovery must not cause death. ${K(1131)}` });
  };
})();
