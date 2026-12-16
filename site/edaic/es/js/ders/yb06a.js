/* Yoğun bakım 06a · ECMO ilkeleri, endikasyonlar, köprü, RESP/SAVE. Tarif: docs/tasarim/yb06a.md */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K = (s) => ` [[K8 C2 s. ${s}]]`;
  const R = (c) => window.SEKIL.renk(c);
  const mix = (c, p, z = 'paper') => `color-mix(in srgb, ${R(c)} ${p}%, ${R(z)})`;
  const ISIK = 'var(--yb06a-isik)';
  const n1 = (v) => Math.round(v * 10) / 10;
  const kis = (v, a, b) => Math.max(a, Math.min(b, v));
  const ara = (a, b, u) => a + (b - a) * u;
  const tr = (v) => String(v).replace('.', ',').replace('-', '−');
  const isaret = (v) => (v > 0 ? '+' + v : tr(v));

  /* ---------- ham çizim yardımcıları (renk = CSS) ---------- */
  const yol = (d, o = {}) => `<path d="${d}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.5};opacity:${o.o ?? 1};stroke-linecap:${o.cap || 'round'};stroke-linejoin:round${o.da ? `;stroke-dasharray:${o.da}` : ''}"${o.sabit ? ' vector-effect="non-scaling-stroke"' : ''}/>`;
  const oval = (x, y, rx, ry, o = {}) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.2};opacity:${o.o ?? 1}"${o.r ? ` transform="rotate(${n1(o.r)} ${n1(x)} ${n1(y)})"` : ''}/>`;
  const dik = (x, y, w, h, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${o.r ?? 3}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.2};opacity:${o.o ?? 1}${o.da ? `;stroke-dasharray:${o.da}` : ''}"/>`;
  const dd = (pts) => 'M' + pts.map((p) => n1(p[0]) + ' ' + n1(p[1])).join('L');
  const grp = (x, y, s, ic, o = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s})" style="opacity:${o}">${ic}</g>`;
  /* yumuşak eğri: Catmull–Rom örneklemesi */
  const egri = (p, n = 9) => {
    const c = [];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)];
      for (let k = 0; k < n; k++) {
        const u = k / n, v = u * u, w = v * u;
        c.push([0, 1].map((j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * v + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * w)));
      }
    }
    c.push(p[p.length - 1]);
    return c;
  };
  /* iki kenarlı boru: duvar + (heparin astarı) + lümen + parlama */
  const boru = (pts, renk, w, o = {}) => {
    const d = dd(pts);
    return yol(d, { s: o.duvar || mix('ink', 55), w: w + (o.astar ? 6 : 4), o: o.o, cap: o.cap })
      + (o.astar ? yol(d, { s: R('ok'), w: w + 3.2, o: o.o }) : '')
      + yol(d, { s: renk, w, o: o.o, da: o.da, cap: o.cap })
      + `<g transform="translate(${n1(-w * 0.16)} ${n1(-w * 0.2)})">${yol(d, { s: ISIK, w: Math.max(1, w * 0.18), o: 0.35 * (o.o ?? 1), cap: o.cap })}</g>`;
  };
  const damar = (pts, c, w, o = {}) => boru(pts, mix(c, o.yog || 62), w, { duvar: mix(c, 85, 'ink'), o: o.o, cap: o.cap });
  /* kesik damar parçası (hasta tarafı) */
  const kesikDamar = (x, y1, y2, w, c) => damar([[x, y1], [x, y2]], c, w, { cap: 'butt' })
    + oval(x, y1, w / 2 + 2, 5, { f: mix(c, 35), s: mix(c, 85, 'ink') }) + oval(x, y2, w / 2 + 2, 5, { f: mix(c, 45, 'ink'), s: mix(c, 85, 'ink') });

  /* santrifugal pompa, önden: motor bloğu + saydam koni gövde + dönen kanatlar */
  const pompa = (x, y, r, t) => {
    let s = dik(x - r * 0.95, y + r * 0.55, r * 1.9, r * 0.95, { f: mix('ink', 38), s: mix('ink', 80), r: 6 })
      + dik(x - r * 0.55, y + r * 1.18, r * 0.5, r * 0.13, { f: R('ok'), r: 2 });
    s += oval(x, y, r + 3, r + 3, { f: mix('ink', 22), s: mix('ink', 75), w: 2 }) + oval(x, y, r - 1, r - 1, { f: mix('basic', 45), s: mix('ink', 45) });
    const a0 = (t || 0) * 5;
    for (let k = 0; k < 6; k++) {
      const a = a0 + (k * Math.PI) / 3, p = (q, e) => [x + Math.cos(a + e) * r * q, y + Math.sin(a + e) * r * q];
      const [a1, b1, c1] = [p(0.24, 0), p(0.62, 0.25), p(0.88, 0.75)];
      s += yol(`M${n1(a1[0])} ${n1(a1[1])}Q${n1(b1[0])} ${n1(b1[1])} ${n1(c1[0])} ${n1(c1[1])}`, { s: ISIK, w: r * 0.14, o: 0.9 });
    }
    return s + oval(x, y, r * 0.26, r * 0.26, { f: mix('ink', 60), s: R('paper') });
  };
  /* membran oksijenatör: baklava gövde, lif demeti */
  const oksi = (x, y, h, id, o = {}) => {
    const T = [x, y - h], Rg = [x + h, y], B = [x, y + h], L = [x - h, y], g = `yb06a-ox-${id}`;
    const al = (a, b, u) => [ara(a[0], b[0], u), ara(a[1], b[1], u)];
    let s = `<defs><linearGradient id="${g}" x1="0" y1="1" x2="0" y2="0"><stop offset="0.1" style="stop-color:${mix(o.giris || 'basic', 62)}"/><stop offset="0.9" style="stop-color:${mix('crit', 62)}"/></linearGradient></defs>`;
    [T, B].forEach((p, i) => { s += dik(p[0] - h * 0.16, p[1] - h * (i ? 0.08 : 0.16), h * 0.32, h * 0.24, { f: mix('ink', 45), s: mix('ink', 80) }); });
    s += yol(dd([T, Rg, B, L]) + 'Z', { f: `url(#${g})`, s: mix('ink', 65), w: h * 0.12 });
    const n = Math.max(6, Math.round(h / 5));
    for (let k = 1; k < n; k++) { s += yol(dd([al(L, T, k / n), al(B, Rg, k / n)]), { s: ISIK, w: 1.5, o: 0.6 }); if (k % 2) s += yol(dd([al(T, Rg, k / n), al(L, B, k / n)]), { s: R('ink'), w: 0.7, o: 0.22 }); }
    s += yol(dd([al(L, T, 0.12), al(L, T, 0.8)]), { s: ISIK, w: 2.4, o: 0.6 });
    return s;
  };
  const alyuvar = (x, y, r, rot, renk) => oval(x, y, r, r * 0.66, { f: renk, s: mix('crit', 70, 'ink'), w: 0.8, r: rot }) + oval(x, y, r * 0.45, r * 0.26, { f: ISIK, o: 0.45, r: rot });

  /* ---------- göğüs anatomisi (440 × 400 koordinat alanı, hastanın sağı = solda) ---------- */
  const AC_SAG = 'M150 60C120 30 80 60 60 120C38 185 28 260 34 322C60 308 110 300 150 318C165 290 168 240 162 200C158 150 168 90 150 60Z';
  const AC_SOL = 'M290 60C320 30 362 60 382 120C404 185 412 260 406 322C380 306 345 302 322 316C338 288 326 246 300 226C282 205 276 110 290 60Z';
  const YARIK = { sag: 'M48 170C90 212 130 262 150 314M92 212C115 201 140 198 162 202', sol: 'M393 165C366 212 346 258 334 306' };
  const akciger = (y, dolgu, cizgi, o = {}) => yol(y === 'sag' ? AC_SAG : AC_SOL, { f: dolgu, s: cizgi, w: o.w || 2, da: o.da, sabit: o.sabit }) + (o.sade ? '' : yol(YARIK[y], { s: cizgi, w: 1.3, o: 0.5 }));
  const BRONS = { sag: [[[220, 104], [185, 135], [150, 158]], [[178, 141], [140, 115], [122, 100]], [[150, 158], [105, 190], [78, 235]], [[150, 158], [132, 215], [118, 278]], [[112, 185], [80, 170]], [[134, 212], [98, 255]]], sol: [[[220, 104], [262, 140], [300, 160]], [[275, 148], [305, 115], [325, 98]], [[300, 160], [340, 190], [368, 235]], [[300, 160], [345, 225], [372, 282]], [[335, 186], [368, 170]]] };
  const bronslar = (y, c = 'muted') => BRONS[y].map((b, i) => yol(dd(egri(b, 6)), { s: mix(c, 75), w: i ? 4 : 9 }) + yol(dd(egri(b, 6)), { s: R('paper'), w: i ? 1.6 : 5.5, o: 0.85 })).join('');
  const trakea = (y0 = 0) => { let s = boru([[220, y0], [220, 104]], mix('muted', 18), 16, { duvar: mix('muted', 75) }); for (let y = y0 + 8; y < 98; y += 11) s += yol(`M211 ${y}Q220 ${y + 5} 229 ${y}`, { s: mix('muted', 70), w: 2.2 }); return s; };
  const KALP_DIS = 'M163 205C156 245 162 302 195 337C225 362 290 367 313 351C343 321 341 265 319 235C313 200 290 180 250 182C215 180 180 185 163 205Z';
  const KALP_SAG = 'M165 205C158 245 164 300 195 335C215 352 240 356 262 354L240 186C208 181 178 187 165 205Z';
  const KALP_SOL = 'M248 185C290 180 312 203 318 235C340 265 342 320 312 350C300 357 285 358 270 355Z';
  const ODA = {
    RA: ['M174 208C188 192 212 194 219 212C226 238 220 262 207 277C193 287 174 276 169 250C166 230 168 216 174 208Z', 194, 236],
    RV: ['M212 284C226 264 242 264 250 278C260 298 284 326 291 342C266 351 226 346 206 326C201 310 204 294 212 284Z', 236, 314],
    LA: ['M262 203C274 190 296 190 305 207C311 224 304 240 289 245C273 248 260 240 257 226C255 216 257 208 262 203Z', 283, 218],
    LV: ['M264 260C282 250 302 250 311 263C328 287 323 322 303 343C288 326 270 300 260 282C256 271 257 265 264 260Z', 294, 292]
  };
  /* küçük kalp–akciğer simgesi; d = {akc, sag, sol} desteklenen bölüm boyalı */
  const simge = (x, y, s, d) => {
    const c = (v) => ({ f: v ? R('accent') : mix('muted', 12), s: v ? mix('accent', 70, 'ink') : R('muted'), w: 1.3, sabit: true });
    return grp(x, y, s, yol('M220 12L220 100M220 100L165 140M220 100L280 140', { s: R('muted'), w: 2, sabit: true }) + yol(AC_SAG, c(d.akc)) + yol(AC_SOL, c(d.akc)) + yol(KALP_SAG, c(d.sag)) + yol(KALP_SOL, c(d.sol)));
  };
  /* 10 × 10 alan: dolu(i) → CSS rengi ya da null */
  const yuzluk = (x, y, h, dolu, bos) => { let s = ''; for (let i = 0; i < 100; i++) { const c = dolu(i); s += oval(x + (i % 10) * h + h / 2, y + Math.floor(i / 10) * h + h / 2, h * 0.37, h * 0.37, { f: c || mix('muted', 10), s: c ? mix('ink', 35) : R(bos || 'muted'), w: 1, o: 1 }); } return s; };

  /* ---------- çok denetimli panel (kitte tek seçenek var; burada birden çok seçim gerekir) ---------- */
  function panel(el, cfg) {
    const Y = window.VIZ_YARDIM, KN = cfg.kontrol, p = {};
    KN.forEach((k) => { p[k.id] = k.deger ?? (k.tip === 'seg' ? k.liste[0][0] : k.tip === 'chk' ? false : k.min); });
    const bic = (k) => (k.yazi ? k.yazi(p[k.id]) : tr(p[k.id]) + (k.birim ? ' ' + k.birim : ''));
    const html = (k) => k.tip === 'seg' ? `<div class="yb06a-ks" data-kk="${k.id}">${k.ad && !k.gizli ? `<span>${k.ad}</span>` : ''}<div class="seg" role="group" aria-label="${k.ad}">${k.liste.map(([d, ad]) => `<button type="button" data-k="${k.id}" data-v="${d}">${ad}</button>`).join('')}</div></div>`
      : k.tip === 'chk' ? `<label class="yb06a-chk" data-kk="${k.id}"><input type="checkbox" data-k="${k.id}"${p[k.id] ? ' checked' : ''}><span>${k.ad}</span></label>`
        : `<label class="sk-rng" data-kk="${k.id}"><span>${k.ad}: <b data-o="${k.id}"></b></span><input type="range" min="${k.min}" max="${k.max}" step="${k.adim || 1}" value="${p[k.id]}" data-k="${k.id}" aria-label="${k.ad}"></label>`;
    const ust = KN.filter((k) => k.tip === 'seg' && k.yer !== 'alt'), alt = KN.filter((k) => !ust.includes(k));
    el.classList.add('sk');
    el.innerHTML = `${ust.length ? `<div class="yb06a-ust">${ust.map(html).join('')}</div>` : ''}<div class="sk-svgw"></div>${alt.length ? `<div class="yb06a-alt">${alt.map(html).join('')}</div>` : ''}`;
    const viz = el.closest('.viz'), cap = viz && viz.querySelector('.viz-cap');
    let t = 0, son = null, sonM = null;
    const ciz = () => {
      const dar = el.clientWidth > 0 && el.clientWidth < 560, v = (dar && cfg.vbDar) || cfg.vb, S = window.SEKIL.yardim(dar);
      S.w = v[0]; S.h = v[1]; son = dar;
      el.querySelector('.sk-svgw').innerHTML = `<svg viewBox="0 0 ${v[0]} ${v[1]}" class="sk-svg" role="img" aria-label="${cfg.baslik}">${cfg.ciz(S, p, Y.RM ? cfg.sure || 99 : t)}</svg>`;
      const m = cfg.metin(p); if (cap && m !== sonM) { sonM = m; cap.innerHTML = window.REF ? window.REF(m) : m; }
    };
    const esit = () => {
      KN.forEach((k) => {
        el.querySelector(`[data-kk="${k.id}"]`).hidden = !!(k.goster && !k.goster(p));
        if (k.tip === 'seg') el.querySelectorAll(`button[data-k="${k.id}"]`).forEach((b) => b.setAttribute('aria-pressed', String(p[k.id]) === b.dataset.v));
        else if (k.tip !== 'chk') { el.querySelector(`input[data-k="${k.id}"]`).value = p[k.id]; el.querySelector(`[data-o="${k.id}"]`).textContent = bic(k); }
      });
      ciz();
    };
    const ayarla = (id, v) => { p[id] = v; if (cfg.degis) cfg.degis(p, id); t = 0; esit(); };
    el.addEventListener('click', (e) => { const b = e.target.closest('button[data-k]'); if (b) ayarla(b.dataset.k, b.dataset.v); });
    el.addEventListener('input', (e) => { const i = e.target; if (!i.dataset.k) return; ayarla(i.dataset.k, i.type === 'checkbox' ? i.checked : +i.value); });
    const dur = cfg.hareket && !Y.RM ? Y.ticker(el, (dt) => { if (t >= cfg.sure) return; t = Math.min(cfg.sure, t + dt); ciz(); }) : () => {};
    const ro = window.ResizeObserver ? new ResizeObserver(() => { const d = el.clientWidth > 0 && el.clientWidth < 560; if (d !== son) ciz(); }) : null;
    if (ro) ro.observe(el);
    esit();
    return () => { dur(); if (ro) ro.disconnect(); };
  }

  /* ========== 1 · Devre ========== */
  const gaz = (S, t, gir, cik) => S.ok(gir, { renk: 'clin', w: 3 }) + S.akis(gir, t, { renk: 'clin', n: 2, hiz: 0.6, r: 3.2 }) + S.ok(cik, { renk: 'muted', w: 3 });
  const rezervuar = (x, y, w, h, t) => {
    const s1 = y + h * 0.36, dal = [];
    for (let k = 0; k <= 12; k++) dal.push([x + 4 + ((w - 8) * k) / 12, s1 + Math.sin(k * 1.1 + t * 3) * 1.8]);
    let s = yol(dd(dal) + `L${x + w - 10} ${y + h - 4}L${x + 10} ${y + h - 4}Z`, { f: mix('basic', 62) })
      + yol(`M${x} ${y}L${x + 8} ${y + h}L${x + w - 8} ${y + h}L${x + w} ${y}`, { s: mix('ink', 70), w: 3.5 });
    s = yol(`M${x} ${y}L${x + 8} ${y + h}L${x + w - 8} ${y + h}L${x + w} ${y}Z`, { f: mix('muted', 10) }) + s;
    for (let k = 1; k < 5; k++) s += yol(`M${x + w - 9 - k} ${y + h - k * h * 0.17}h-9`, { s: R('paper'), w: 1.6 });
    return s;
  };
  const saha = (x, y, w) => dik(x - w * 0.75, y - w * 0.5, w * 1.5, w, { f: mix('clin', 30), s: mix('clin', 70), r: 5 })
    + yol(`M${x - w * 0.5} ${y}Q${x} ${y - w * 0.42} ${x + w * 0.5} ${y}Q${x} ${y + w * 0.42} ${x - w * 0.5} ${y}Z`, { f: mix('crit', 55), s: mix('crit', 70, 'ink'), w: 2 })
    + yol(`M${x - w * 0.22} ${y + 2}Q${x} ${y - 6} ${x + w * 0.24} ${y + 2}`, { s: mix('crit', 60, 'ink'), w: 2 });
  VIZ.yb06a_devre = (el) => window.SEKIL.sahne(el, {
    baslik: 'Circuitos de ECMO, de circulación extracorpórea y de pECLA sin bomba', vb: [640, 372], vbDar: [360, 540], hareket: true,
    secenek: { id: 'd', ad: 'Circuito', liste: [{ d: 'e', ad: 'ECMO' }, { d: 'k', ad: 'CEC' }, { d: 'p', ad: 'pECLA' }] },
    ciz: (S, t, p) => {
      const D = S.dar, mv = mix('basic', 78), kr = mix('crit', 78);
      const V = D ? 40 : 60, A = D ? 92 : 130, alt = D ? 400 : 290, X = D ? 268 : 480, Yo = D ? 235 : 185, h = p.d === 'p' ? (D ? 40 : 44) : (D ? 52 : 60);
      let s = S.t(V, 20, 'Vena', { a: 'middle', c: 'b k', renk: 'basic' }) + S.t(A, 20, 'Arteria', { a: 'middle', c: 'b k', renk: 'crit' })
        + kesikDamar(V, 36, alt, D ? 26 : 30, 'basic') + kesikDamar(A, 36, alt, D ? 22 : 25, 'crit');
      const g1 = [[D ? 356 : 628, Yo - h * 0.98], [X + h * 0.62, Yo - h * 0.42]], g2 = [[X + h * 0.62, Yo + h * 0.42], [D ? 352 : 622, Yo + h * 0.95]];
      const gy = S.t(D ? 356 : 634, Yo - h * 0.98 - 12, D ? 'O₂ + aire' : 'gas de barrido: O₂ + aire', { a: 'end', c: 'k', renk: 'clin' }) + S.t(D ? 356 : 634, Yo + h * 0.95 + 20, 'CO₂', { a: 'end', c: 'k m' });
      const ust = D ? 88 : 60, son = [A + (D ? 4 : 6), D ? 150 : 120];
      const don = (w) => egri([[X, Yo - h - 6], [X, ust + 30], [X - 26, ust], [X - 90, ust], [A + 70, ust], [A + 28, ust + 18], son]);
      if (p.d === 'e') {
        const px = D ? 170 : 290, py = D ? 430 : 272, r = D ? 28 : 34;
        const al = egri(D ? [[V, 220], [V, 400], [V, 450], [66, 490], [110, 490], [146, 462], [px, py]] : [[V, 150], [V, 290], [V, 318], [92, 338], [220, 338], [262, 312], [px, py]]);
        const orta = egri(D ? [[px, py - r], [px + 40, py - r], [X - 20, py - 25], [X, Yo + h + 60], [X, Yo + h + 6]] : [[px, py - r], [px + 60, py - r], [X - 50, py + 8], [X - 8, py - 2], [X, Yo + h + 6]]);
        s += boru(al.slice(0, -4), mv, 11, { astar: 1 }) + pompa(px, py, r, t) + boru(al.slice(-9), mv, 11, { astar: 1 }) + oval(px, py, 8, 8, { f: mix('ink', 65), s: R('paper') });
        s += boru(orta, mv, 11, { astar: 1 }) + boru(don(), kr, 11, { astar: 1 }) + oksi(X, Yo, h, 'e') + gaz(S, t, g1, g2) + gy;
        s += S.akis(al, t, { renk: 'basic', n: 6, hiz: 0.22, r: 3.6 }) + S.akis(orta, t, { renk: 'basic', n: 3, hiz: 0.45, r: 3.6 }) + S.akis(don(), t, { renk: 'crit', n: 6, hiz: 0.22, r: 3.6 });
        s += S.t(px + r + 8, py + r * 1.5, 'bomba centrífuga', { c: 'k' }) + S.t(X - h - 10, D ? Yo - 4 : Yo - 6, D ? ['oxigenador', 'de membrana'] : ['oxigenador', 'de membrana'], { a: 'end', c: 'k' });
        s += D ? S.t(14, 530, 'sistema cerrado · revestimiento verde: heparina', { c: 'k', renk: 'ok' }) : S.t(380, 356, 'sistema cerrado · revestimiento verde: recubrimiento de heparina', { c: 'k', renk: 'ok' });
      } else if (p.d === 'k') {
        const rx = D ? 128 : 190, ry = D ? 270 : 172, rw = D ? 68 : 84, rh = D ? 84 : 96, px = D ? 210 : 340, py = D ? 440 : 296, r = D ? 28 : 34;
        const al = egri(D ? [[V, 200], [V, 400], [V, 455], [66, 490], [100, 480], [112, 430], [112, 290], [124, 252], [142, 262], [144, 300]] : [[V, 150], [V, 290], [V, 320], [90, 342], [140, 340], [165, 305], [165, 190], [182, 152], [206, 160], [210, 196]]);
        const ic = egri(D ? [[rx + rw / 2, ry + rh], [rx + rw / 2, ry + rh + 40], [px - 30, py + 12], [px, py]] : [[rx + rw / 2, ry + rh], [rx + rw / 2, 300], [270, 326], [px - 26, 314], [px, py]]);
        const orta = egri(D ? [[px, py - r], [px + 34, py - r], [X, Yo + h + 70], [X, Yo + h + 6]] : [[px, py - r], [px + 60, py - r], [X - 20, py - 14], [X, Yo + h + 6]]);
        const sx = D ? 196 : 346, sy = D ? 150 : 128, em = egri(D ? [[sx - 8, sy + 2], [sx - 26, sy + 46], [182, 240], [178, 296]] : [[sx - 10, sy], [290, 118], [254, 138], [246, 196]]);
        s += rezervuar(rx, ry, rw, rh, t) + boru(al, mv, 17) + saha(sx, sy, D ? 44 : 56) + boru(em, mix('crit', 65), 8);
        s += boru(ic.slice(0, -5), mv, 17) + pompa(px, py, r, t) + boru(ic.slice(-9), mv, 17) + oval(px, py, 10, 10, { f: mix('ink', 65), s: R('paper') }) + boru(orta, mv, 17) + boru(don(), kr, 17) + oksi(X, Yo, h, 'k') + gaz(S, t, g1, g2) + gy;
        s += S.akis(al, t, { renk: 'basic', n: 8, hiz: 0.17, r: 4.4 }) + S.akis(ic, t, { renk: 'basic', n: 4, hiz: 0.32, r: 4.4 }) + S.akis(em, t, { renk: 'crit', n: 3, hiz: 0.4, r: 2.6 }) + S.akis(orta, t, { renk: 'basic', n: 3, hiz: 0.45, r: 4.4 }) + S.akis(don(), t, { renk: 'crit', n: 6, hiz: 0.22, r: 4.4 });
        s += S.t(D ? 168 : 282, D ? 385 : 212, D ? '' : ['reservorio', 'abierto'], { c: 'b k' }) + (D ? S.t(6, 530, 'Reservorio abierto (centro), tubo ancho', { c: 'k' }) : '') + S.t(sx - (D ? 4 : 0), sy + (D ? -30 : 46), 'campo quirúrgico', { a: 'middle', c: 'k' }) + S.t(D ? px + 6 : px, py + r * 1.5 + 20, 'bomba', { a: 'middle', c: 'k' });
      } else {
        s = S.t(V, 20, 'Aurícula izquierda', { a: 'middle', c: 'b k', renk: 'crit' }) + S.t(A + 6, 20, 'PA', { a: 'middle', c: 'b k', renk: 'basic' }) + oval(V, 247, D ? 26 : 38, 61, { f: mix('crit', 32), s: R('crit'), w: 2 }) + kesikDamar(A, 36, alt, D ? 22 : 25, 'basic');
        const gi = egri(D ? [[A, 150], [A + 34, 120], [200, 110], [X - 12, 130], [X, Yo - h - 6]] : [[A, 128], [A + 40, 92], [300, 76], [450, 88], [X, Yo - h - 6]]);
        const ck = egri(D ? [[X, Yo + h + 6], [X, 400], [230, 470], [100, 486], [V + 8, 456], [V, 400], [V, 260]] : [[X, Yo + h + 6], [X - 4, 290], [420, 334], [260, 342], [100, 340], [V, 316], [V, 290], [V, 224]]);
        s += boru(gi, mv, 9) + boru(ck, kr, 9) + oksi(X, Yo, h, 'p', { giris: 'crit' }) + gaz(S, t, g1, g2) + gy;
        s += S.akis(gi, t + 0.5 * Math.max(0, Math.sin(t * 6)) * 0.2, { renk: 'basic', n: 2, hiz: 0.14, r: 3.4 }) + S.akis(ck, t, { renk: 'crit', n: 3, hiz: 0.09, r: 3.4 });
        /* arter basınç dalgası: itici güç */
        const bx = D ? 128 : 200, by = D ? 215 : 190, gw = D ? 92 : 170, dal = [];
        for (let k = 0; k <= 80; k++) { const u = ((k / 80) * (D ? 2 : 3)) % 1; dal.push([bx + (gw * k) / 80, by - 34 * (u < 0.16 ? u / 0.16 : u < 0.42 ? 1 - (u - 0.16) * 1.7 : u < 0.5 ? 0.6 + Math.sin(((u - 0.42) / 0.08) * Math.PI) * 0.08 : 0.6 * (1 - (u - 0.5) / 0.5))]); }
        s += S.cizgi(dal, { renk: 'crit', w: 2.4 }) + S.t(bx, by + 24, D ? ['fuerza impulsora:', 'presión arterial'] : 'fuerza impulsora: presión arterial', { c: 'b k' }) + S.t(D ? X : X - h - 10, D ? Yo + h + 44 : Yo + 48, D ? '' : ['membrana', 'pequeña'], { a: 'end', c: 'k' }) + S.t(D ? 14 : 200, D ? 530 : 290, 'sin bomba · flujo bajo · solo soporte respiratorio', { c: 'k m' });
      }
      return s;
    },
    metin: (p) => ({
      e: 'La ECMO es cerrada: la sangre pasa de la cánula a la bomba centrífuga, al oxigenador y al paciente sin pasar por un reservorio. El tubo es estrecho y corto, y una parte o toda la superficie tiene recubrimiento de heparina. Está diseñada para días–semanas. Aquí el retorno se muestra en la arteria; en la VV está en el lado venoso.' + K('1134–1135'),
      k: 'La CEC es abierta: la sangre venosa y la aspirada del campo quirúrgico se recogen en el reservorio y luego pasan a la bomba. El tubo es más ancho y largo, y el volumen de cebado del circuito es mayor. Está diseñada para horas.' + K('1135'),
      p: 'La pECLA no tiene bomba: en el puente al trasplante mostrado, la sangre pasa por la propia presión arterial del paciente desde la arteria pulmonar (AP) al oxigenador y de allí a la aurícula izquierda. Sostiene solo la respiración; el flujo es bajo y la capacidad, sobre todo de oxigenación, es limitada.' + K('1135')
    })[p.d]
  });

  /* ========== 2 · Yatak başı (GPT Image) ========== */
  VIZ.yb06a_yatakbasi = (el) => window.SEKIL.cizim(el, {
    baslik: 'Circuito de ECMO a pie de cama', giris: 'Siga los números en orden: la sangre va del paciente a la bomba, al oxigenador y de nuevo al paciente. No busque un reservorio; el sistema es cerrado.' + K('1134–1135'),
    gorunumler: [{ ad: 'Pie de cama', resim: '../img/yogun/06a-yatakbasi.webp', en: 1024, boy: 683, noktalar: [
      { x: 505, y: 440, ad: 'Línea de drenaje', metin: 'Lleva la sangre oscura, pobre en oxígeno, de una vena de gran calibre a la bomba.' + K('1134') },
      { x: 796, y: 436, ad: 'Bomba centrífuga', metin: 'Impulsa la sangre; el flujo es no pulsátil.' + K('1134') },
      { x: 795, y: 278, ad: 'Oxigenador de membrana', metin: 'La membrana separa la sangre del gas de barrido. Aquí se añade oxígeno a la sangre y se elimina dióxido de carbono.' + K('1134–1135') },
      { x: 867, y: 175, ad: 'Línea de gas de barrido', metin: 'Lleva la mezcla de oxígeno y aire al oxigenador.' + K('1135') },
      { x: 483, y: 337, ad: 'Línea de retorno', metin: 'Devuelve al paciente la sangre oxigenada, de color rojo claro. El lugar de retorno determina qué órgano se sostiene.' + K('1134') }
    ] }]
  });

  /* ========== 3 · VV, VA, V-PA ========== */
  VIZ.yb06a_yol = (el) => window.SEKIL.sahne(el, {
    baslik: 'Recorrido de la sangre y órgano que recibe soporte en la ECMO VV, VA y V-PA', vb: [640, 480], vbDar: [360, 640], hareket: true,
    secenek: { id: 'y', ad: 'Configuración', liste: [{ d: 'vv', ad: 'VV' }, { d: 'va', ad: 'VA' }, { d: 'vpa', ad: 'V-PA' }] },
    ciz: (S, t, p) => {
      const D = S.dar, o = D ? 0.8 : 1, ox = D ? -4 : 0, oy = 36, B = (x, y) => [ox + x * o, oy + y * o], y = p.y;
      const dst = { vv: { akc: 1 }, va: { akc: 1, sag: 1, sol: 1 }, vpa: { akc: 1, sag: 1 } }[y];
      const karis = `color-mix(in srgb, ${R('crit')} 62%, ${R('basic')})`;
      const cSag = y === 'vv' ? `color-mix(in srgb, ${karis} 70%, ${R('paper')})` : mix('basic', 30), cPA = y === 'vv' ? `color-mix(in srgb, ${karis} 70%, ${R('paper')})` : y === 'va' ? mix('basic', 30) : mix('crit', 72), cSol = y === 'va' ? mix('crit', 28) : mix('crit', 72);
      const atim = Math.max(0, Math.sin(t * 5.2)), gS = { vv: 0.1, va: 0.025, vpa: 0.025 }[y], gL = { vv: 0.1, va: 0.03, vpa: 0.1 }[y];
      const dv = mix('ink', 55), acF = mix('crit', 17), acS = R('accent');
      let g = boru([[303, 100], [306, 250], [306, 400]], mix('crit', 72), 20, { duvar: mix('crit', 80, 'ink') });
      g += yol(AC_SAG + AC_SOL, { s: mix('accent', 34), w: 13 });
      g += akciger('sag', acF, acS, { w: 3 }) + akciger('sol', acF, acS, { w: 3 });
      [[[112, 235], [165, 226], [268, 222]], [[360, 225], [330, 214], [296, 214]]].forEach((v) => { g += boru(egri(v), cSol, 9, { duvar: mix('crit', 80, 'ink') }); });
      const paR = egri([[262, 152], [210, 156], [150, 166], [108, 178]]), paL = egri([[262, 152], [300, 150], [342, 164], [366, 182]]), gvd = egri([[238, 284], [250, 240], [261, 190], [262, 152]]), dP = y === 'vv' || y === 'vpa' ? mix('crit', 70, 'ink') : mix('basic', 80, 'ink');
      g += boru(paR, cPA, 14, { duvar: dP });
      g += yol(KALP_DIS, { f: `color-mix(in srgb, ${R('crit')} 26%, ${R('paper')})`, s: mix('crit', 55, 'ink'), w: 2 });
      const oda = (k, c, gen, d) => { const [pd, cx, cy] = ODA[k], z = 1 - gen * ((k[1] === 'A') ? 1 - atim : atim); return `<g transform="translate(${cx} ${cy}) scale(${z.toFixed(3)}) translate(${-cx} ${-cy})">${yol(pd, { f: c, s: d ? R('accent') : R('ink'), w: d ? 3.5 : 2, da: d ? '' : '5 4' })}</g>`; };
      g += oda('LA', cSol, gL, dst.sol) + oda('LV', cSol, gL, dst.sol);
      g += boru([[182, 400], [182, 268]], mix('basic', 62), 20, { duvar: mix('basic', 80, 'ink') }) + boru([[190, 4], [190, 208]], mix('basic', 62), 18, { duvar: mix('basic', 80, 'ink') });
      g += oda('RA', cSag, gS, dst.sag) + oda('RV', cSag, gS, dst.sag);
      const ark = egri([[276, 266], [246, 226], [225, 170], [226, 104], [262, 72], [298, 92], [303, 130]]);
      g += boru(ark, mix('crit', y === 'va' ? 72 : 72), 19, { duvar: mix('crit', 80, 'ink') }) + boru(paL, cPA, 14, { duvar: dP }) + boru(gvd, cPA, 15, { duvar: dP });
      let s = grp(ox, oy, o, g);
      /* devre */
      const P = D ? [80, 478] : [510, 372], r = D ? 27 : 32, X = D ? 225 : 545, Yo = D ? 482 : 200, h = D ? 44 : 54, mv = mix('basic', 80), kr = mix('crit', 80), w = D ? 8 : 10;
      const al = egri(D ? [B(182, 330), B(182, 400), [B(182, 0)[0], 392], [118, 425], [92, 452], P] : [[182, 366], [182, 430], [204, 462], [300, 464], [440, 462], [490, 430], P]);
      const orta = egri(D ? [[P[0], P[1] + r], [P[0] + 45, P[1] + r + 18], [X - 30, Yo + h + 24], [X, Yo + h + 6]] : [[P[0], P[1] - r], [P[0] + 30, P[1] - r - 2], [X - 2, 300], [X, Yo + h + 6]]);
      const uc = { vv: [B(190, -10), B(190, 60), B(190, 170), B(194, 226)], va: [B(262, -10), B(262, 20), B(262, 70)], vpa: [B(334, -8), B(322, 60), B(296, 124), B(264, 168)] }[y];
      const yu = 14, don = egri((D ? [[X, Yo - h - 6], [X + 14, 410], [330, 398], [350, 372], [350, 120], [348, 40], [330, yu], [uc[0][0] + 22, yu]] : [[X, Yo - h - 6], [X, 70], [X - 8, 30], [X - 40, yu], [uc[0][0] + 24, yu]]).concat([[uc[0][0], uc[0][1] + 4]], uc.slice(1)));
      s += boru(al.slice(0, -4), mv, w) + boru(orta, mv, w) + pompa(P[0], P[1], r, t) + boru(al.slice(-8), mv, w) + oval(P[0], P[1], 8, 8, { f: mix('ink', 65), s: R('paper') }) + boru(don, kr, w) + oksi(X, Yo, h, 'y');
      const gx = D ? 340 : 632;
      s += gaz(S, t, [[gx, Yo - h * 0.8], [X + h * 0.62, Yo - h * 0.42]], [[X + h * 0.62, Yo + h * 0.42], [gx, Yo + h * 0.8]]) + S.t(D ? 356 : 636, Yo - h * 0.8 - 10, 'O₂ + aire', { a: 'end', c: 'k', renk: 'clin' }) + S.t(D ? 356 : 636, Yo + h * 0.8 + 20, 'CO₂', { a: 'end', c: 'k m' });
      /* kan akışı */
      const ak = (pts, c, n, hz) => S.akis(pts, t, { renk: c, n, hiz: hz, r: D ? 3 : 3.8 });
      const b = (a) => egri(a.map((q) => B(q[0], q[1])));
      s += ak(al, 'basic', 6, 0.2) + ak(orta, 'basic', 2, 0.5) + ak(don, 'crit', D ? 12 : 9, 0.13);
      const sagY = b([[194, 232], [202, 264], [222, 296], [238, 284], [252, 236], [262, 152], [300, 150], [366, 182]]), paY = b([[262, 160], [300, 150], [342, 164], [366, 182]]), paS = b([[262, 152], [210, 156], [150, 166], [108, 178]]);
      const solY = b([[360, 225], [330, 214], [284, 216], [284, 250], [296, 296], [276, 266], [246, 226], [225, 170], [226, 104], [262, 72], [298, 92], [304, 160], [306, 400]]);
      if (y === 'vv') s += ak(sagY, 'crit', 5, 0.28) + ak(paS, 'crit', 2, 0.5);
      if (y === 'vpa') s += ak(paY, 'crit', 2, 0.6) + ak(paS, 'crit', 3, 0.5);
      if (y !== 'va') s += ak(solY, 'crit', 8, 0.18); else s += ak(b([[262, 72], [298, 92], [304, 160], [306, 400]]), 'crit', 5, 0.3);
      /* etiketler */
      const e = (x, yy, m, c) => { const q = B(x, yy); return `<g style="paint-order:stroke;stroke:${R('paper')};stroke-width:3.5px;stroke-linejoin:round">${S.t(q[0], q[1], m, { a: 'middle', c: c || 'b k' })}</g>`; };
      s += e(195, 250, 'AD') + e(228, 316, 'VD') + e(284, 223, 'AI') + e(296, 305, 'VI') + e(D ? 117 : 122, 34, 'VCS') + e(D ? 112 : 116, 388, 'VCI') + e(342, 388, 'Aorta') + e(95, 130, 'Pulmón') + e(350, 130, 'Pulmón') + e(D ? 130 : 128, 160, 'PA');
      const ly = D ? 590 : 440, lx = D ? 14 : 14;
      s += D ? dik(lx, ly - 13, 24, 16, { f: R('paper'), s: R('accent'), w: 4 }) + S.t(lx + 34, ly, 'lo asume el circuito', { c: 'k' }) + dik(lx, ly + 13, 24, 16, { f: R('paper'), s: R('ink'), w: 2, da: '5 4' }) + S.t(lx + 34, ly + 26, 'el corazón debe latir por sí solo', { c: 'k' })
        : `<g transform="translate(8 0)">${dik(lx, 452, 22, 14, { f: R('paper'), s: R('accent'), w: 4 })}${S.t(lx + 30, 464, 'lo asume el circuito', { c: 'k' })}${dik(lx, 428, 22, 14, { f: R('paper'), s: R('ink'), w: 2, da: '5 4' })}${S.t(lx + 30, 440, 'late por sí solo', { c: 'k' })}</g>`;
      return s;
    },
    metin: (p) => ({
      vv: '<b>VV:</b> la sangre oxigenada vuelve al corazón derecho y pasa por el pulmón y el corazón izquierdo con el latido del propio paciente. Solo se sostiene el pulmón; ambos ventrículos deben funcionar adecuadamente.',
      va: '<b>VA:</b> la sangre se extrae antes de entrar en el corazón derecho y se devuelve al sistema arterial. Se sostienen el pulmón y la circulación, es decir, ambos ventrículos.',
      vpa: '<b>V-PA:</b> la sangre oxigenada vuelve a la arteria pulmonar. Se sostienen el corazón derecho y el pulmón; el ventrículo izquierdo sigue bombeando la sangre a la aorta.'
    })[p.y] + ' (A aurícula, V ventrículo, PA arteria pulmonar.)' + K('1134') + (p.y === 'va' ? K('1138') : '')
  });

  /* ========== 4 · Oksijenatör ========== */
  VIZ.yb06a_oksijenator = (el) => window.SEKIL.sahne(el, {
    baslik: 'Contacto entre el gas y la sangre en los oxigenadores de burbujas y de membrana', vb: [640, 340], vbDar: [360, 420], hareket: true,
    secenek: { id: 'o', ad: 'Oxigenador', liste: [{ d: 'k', ad: 'De burbujas' }, { d: 'm', ad: 'De membrana' }] },
    ciz: (S, t, p) => {
      const D = S.dar, W = S.w, kan = (u) => `color-mix(in srgb, ${R('crit')} ${Math.round(kis(u, 0, 1) * 100)}%, ${R('basic')})`;
      let s = '';
      if (p.o === 'k') {
        const x = D ? 70 : 210, w = D ? 190 : 220, y = 44, h = D ? 290 : 250, g = 'yb06a-kab';
        s += `<defs><linearGradient id="${g}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" style="stop-color:${mix('basic', 50)}"/><stop offset="1" style="stop-color:${mix('crit', 50)}"/></linearGradient></defs>`;
        s += boru(egri([[x - (D ? 62 : 110), y + h - 46], [x - 30, y + h - 46], [x + 8, y + h - 46]]), mix('basic', 78), 15) + boru(egri([[x + w - 8, y + 52], [x + w + 30, y + 52], [x + w + (D ? 92 : 110), y + 52]]), mix('crit', 78), 15);
        s += dik(x, y, w, h, { f: mix('muted', 8), s: mix('ink', 60), w: 4, r: 16 }) + dik(x + 4, y + 26, w - 8, h - 30, { f: `url(#${g})`, r: 12 });
        s += boru([[x + w / 2, S.h - 6], [x + w / 2, y + h - 14]], mix('clin', 40), 10) + dik(x + 26, y + h - 20, w - 52, 9, { f: mix('ink', 55), s: mix('ink', 80), r: 4 });
        const N = D ? 22 : 26;
        for (let k = 0; k < N; k++) {
          const u = (t * (0.13 + (k % 5) * 0.018) + k * 0.381) % 1, r = 5 + (k % 4) * 2.4 + u * 3, bx = x + 26 + ((k * 47) % (w - 52)) + Math.sin(t * 2 + k) * 5, by = y + h - 26 - u * (h - 62);
          s += oval(bx, by, r, r, { f: ISIK, s: mix('clin', 70), w: 1.6, o: 0.72 }) + oval(bx - r * 0.3, by - r * 0.35, r * 0.25, r * 0.2, { f: ISIK });
        }
        for (let k = 0; k < 13; k++) {
          const u = (t * 0.07 + k * 0.271) % 1, cx = x + 20 + ((k * 71 + 30) % (w - 40)), cy = y + h - 34 - u * (h - 74), kir = k % 2 === 0 && u > 0.42, c = kan(u);
          if (!kir) s += alyuvar(cx, cy, 8.5, k * 40 + t * 20, c);
          else { const a = Math.min(1, (u - 0.42) * 5); for (let j = 0; j < 4; j++) s += yol(`M${n1(cx + Math.cos(j * 1.6 + k) * 10 * a)} ${n1(cy + Math.sin(j * 1.6 + k) * 8 * a)}l6 -2l1 5l-5 2z`, { f: c, s: mix('crit', 60, 'ink'), w: 0.8, o: 1 - a * 0.35 }); }
        }
        for (let k = 0; k < 8; k++) { const u = (t * 0.06 + k * 0.137) % 1; s += oval(x + 18 + ((k * 59) % (w - 36)), y + h - 34 - u * (h - 74), 3.4, 2.4, { f: R('accent'), s: mix('accent', 60, 'ink'), w: 0.7, o: k % 2 && u > 0.5 ? 0.3 : 1 }); }
        s += S.t(D ? 4 : x - 110, y + h - 62, 'sangre venosa', { c: 'k', renk: 'basic' }) + S.t(D ? 356 : x + w + 112, y + 36, D ? 'salida' : 'salida arterial', { a: 'end', c: 'k', renk: 'crit' }) + S.t(x + w / 2 + 14, S.h - 10, 'oxígeno', { c: 'k', renk: 'clin' });
        s += D ? S.t(180, 28, 'contacto directo gas-sangre', { a: 'middle', c: 'b k' }) : S.t(18, 90, ['Contacto', 'directo gas-sangre'], { c: 'b k' }) + S.t(x + w + 24, 180, ['Se dañan', 'los hematíes y', 'las plaquetas'], { c: 'k' }) + S.t(x + w + 24, 262, ['coagulopatía', 'con uso prolongado'], { c: 'b k', renk: 'crit' });
        if (D) s += S.t(4, S.h - 10, 'coagulopatía', { c: 'b k', renk: 'crit' });
      } else {
        const x = D ? 10 : 60, w = W - 2 * x, y1 = D ? 70 : 54, hk = D ? 120 : 110, ym = y1 + hk, hm = 24, y2 = ym + hm, hg = D ? 100 : 84, g = 'yb06a-mem';
        s += `<defs><linearGradient id="${g}"><stop offset="0" style="stop-color:${mix('basic', 42)}"/><stop offset="1" style="stop-color:${mix('crit', 42)}"/></linearGradient></defs>`;
        s += dik(x, y1, w, hk, { f: `url(#${g})`, r: 0 }) + yol(`M${x} ${y1}H${x + w}`, { s: mix('ink', 60), w: 5 }) + dik(x, y2, w, hg, { f: mix('clin', 14), r: 0 }) + yol(`M${x} ${y2 + hg}H${x + w}`, { s: mix('ink', 60), w: 5 });
        /* gözenekli duvar */
        const n = D ? 12 : 20, ad = w / n;
        for (let k = 0; k < n; k++) s += dik(x + k * ad + 3, ym, ad - 6, hm, { f: mix('muted', 45), s: mix('ink', 55), r: 7 }) + dik(x + k * ad + 6, ym + 4, ad - 12, 4, { f: R('paper'), o: 0.4, r: 2 });
        for (let k = 0; k < (D ? 9 : 13); k++) { const u = (t * 0.07 + k / (D ? 9 : 13)) % 1; s += alyuvar(x + 10 + u * (w - 20), y1 + 22 + ((k * 37) % (hk - 46)), 10.5, k * 33 + t * 18, kan(u)); }
        for (let k = 0; k < 6; k++) { const u = (t * 0.07 + k / 6 + 0.05) % 1; s += oval(x + 10 + u * (w - 20), y1 + 14 + ((k * 53) % (hk - 28)), 4, 2.8, { f: R('accent'), s: mix('accent', 60, 'ink'), w: 0.7 }); }
        for (let k = 0; k < (D ? 6 : 9); k++) {
          const sl = Math.floor(((k * 2 + 1) * n) / (D ? 12 : 18)) * ad + x, u = (t * 0.28 + k * 0.37) % 1, v = (t * 0.24 + k * 0.53 + 0.4) % 1, sl2 = kis(sl + ad, x + ad, x + w - ad);
          s += oval(sl, ara(y2 + hg - 16, ym - 34, u), 5, 5, { f: R('crit'), s: R('paper') }) + oval(sl2, ara(ym - 40, y2 + hg - 16, v), 5, 5, { f: R('muted'), s: R('paper') });
        }
        s += S.t(x + 4, y1 - 12, 'Sangre →', { c: 'b k', renk: 'basic' }) + S.t(x + w - 4, y1 - 12, 'sangre oxigenada', { a: 'end', c: 'k', renk: 'crit' }) + S.t(x + 4, y2 + hg + 24, '← Gas de barrido', { c: 'b k', renk: 'clin' });
        const ly = D ? y2 + hg + 50 : y2 + hg + 24, lx = D ? 14 : 300;
        s += oval(lx, ly - 5, 5, 5, { f: R('crit') }) + S.t(lx + 10, ly, 'O₂ → sangre', { c: 'k' }) + oval(lx + 100, ly - 5, 5, 5, { f: R('muted') }) + S.t(lx + 110, ly, 'CO₂ → gas', { c: 'k' });
        s += D ? S.t(14, ly + 28, 'menos daño sanguíneo · apta para uso prolongado', { c: 'b k', renk: 'ok' }) : S.t(x + w, ly, 'apta para uso prolongado', { a: 'end', c: 'b k', renk: 'ok' });
        s += D ? S.t(14, 24, 'Una membrana semipermeable los separa', { c: 'b k' }) : S.t(320, 24, 'Una membrana semipermeable separa la sangre del gas', { a: 'middle', c: 'b k' });
      }
      return s;
    },
    metin: (p) => p.o === 'k' ? 'El oxígeno pasa en burbujas por el depósito de sangre. Como el gas contacta directamente con la sangre, se dañan los elementos formes; el uso prolongado se asocia a coagulopatía.' + K('1135') : 'Una membrana semipermeable separa el gas respiratorio de la sangre: el oxígeno pasa a la sangre y el dióxido de carbono al gas. Al reducirse el daño sanguíneo, el soporte prolongado fue posible.' + K('1135')
  });

  /* ========== 5 · ELSO kaydı ========== */
  const MRK = [83, 86, 95, 111, 111, 112, 115, 112, 115, 111, 114, 115, 119, 117, 117, 129, 131, 134, 149, 163, 182, 201, 243, 272, 310, 334, 354, 379];
  const OLG = [1644, 1775, 1933, 1910, 1579, 1576, 1556, 1743, 1720, 1721, 1659, 1655, 1900, 1974, 1907, 2183, 2346, 2564, 2802, 3261, 3443, 4015, 5092, 6124, 7644, 8800, 9960, 10038];
  const DAG = { 1990: [82, 6, 1.5, 0, 5, 5.5], 1995: [65, 12, 4, 2, 10, 7], 2000: [52, 11.5, 6, 3.5, 14.5, 12.5], 2005: [36, 15.5, 7.5, 8.5, 17, 15.5], 2010: [30, 13.5, 17.5, 14, 14, 11], 2015: [12, 8.5, 31, 32.5, 7, 9] };
  const binlik = (v) => (v >= 10000 ? String(v).replace(/(\d{3})$/, '.$1') : String(v));
  VIZ.yb06a_kayit = (el) => panel(el, {
    baslik: 'Centros, casos y grupos de pacientes en el registro de la ELSO por año', vb: [640, 400], vbDar: [360, 440],
    kontrol: [
      { tip: 'seg', id: 'g', ad: 'Vista', gizli: 1, liste: [['a', 'Casos y centros'], ['b', 'Grupos de pacientes']] },
      { tip: 'rng', id: 'y', ad: 'Año', min: 1990, max: 2017, deger: 2009, goster: (p) => p.g === 'a' },
      { tip: 'rng', id: 'z', ad: 'Año', min: 1990, max: 2015, adim: 5, deger: 2015, goster: (p) => p.g === 'b' }
    ],
    ciz: (S, p) => {
      const D = S.dar, l = D ? 54 : 62, r = D ? 8 : 14, W = S.w - l - r;
      let s = '';
      if (p.g === 'a') {
        const ad = W / 28, X = (i) => l + ad * (i + 0.5), sec = p.y - 1990;
        const pan = (y0, h, mx, adm, baslik) => { let q = S.t(l, y0 - 10, baslik, { c: 'b k' }); adm.forEach((v) => { const yy = y0 + h - (h * v) / mx; q += `<line x1="${l}" x2="${l + W}" y1="${n1(yy)}" y2="${n1(yy)}" class="sk-izgara"/>` + S.t(l - 8, yy + 5, v >= 1000 ? binlik(v).replace(/^(\d)(\d{3})$/, '$1$2') : v, { a: 'end', c: 'k m' }); }); return q; };
        const h1 = D ? 130 : 118, y1 = D ? 40 : 36, h2 = D ? 150 : 140, y2 = y1 + h1 + 52;
        s += dik(X(sec) - ad / 2, y1 - 2, ad, y2 + h2 - y1 + 2, { f: mix('accent', 22), r: 2 });
        s += pan(y1, h1, 400, [0, 200, 400], 'N.º de centros notificantes') + pan(y2, h2, 12000, [0, 4000, 8000, 12000], 'Casos anuales de ECMO');
        MRK.forEach((v, i) => { const h = (h1 * v) / 400; s += dik(X(i) - ad * 0.34, y1 + h1 - h, ad * 0.68, h, { f: i === sec ? R('accent') : mix('basic', i === 20 ? 35 : 65), r: 1.5 }); });
        const pt = OLG.map((v, i) => [X(i), y2 + h2 - (h2 * v) / 12000]);
        s += yol(dd(pt) + `L${X(27)} ${y2 + h2}L${X(0)} ${y2 + h2}Z`, { f: mix('crit', 18) }) + S.cizgi(pt, { renk: 'crit', w: 3 }) + S.daire(pt[25][0], pt[25][1], 4, { renk: 'crit' });
        s += S.daire(pt[sec][0], pt[sec][1], 6.5, { dolgu: 'accent', renk: 'paper', w: 2 });
        const a = sec > 20 ? 'end' : 'start', k = sec > 20 ? -10 : 10, my = y1 + h1 - (h1 * MRK[sec]) / 400;
        s += `<g style="paint-order:stroke;stroke:${R('paper')};stroke-width:4px;stroke-linejoin:round">` + S.t(X(sec) + k, Math.max(y1 + 14, my - 8), (sec === 20 ? '≈' : '') + MRK[sec], { a, c: 'b' }) + S.t(X(sec) + k, pt[sec][1] - 12, (sec === 25 ? '≈' : '') + binlik(OLG[sec]), { a, c: 'b' }) + '</g>';
        (D ? [1990, 2000, 2010, 2017] : [1990, 1995, 2000, 2005, 2010, 2017]).forEach((v) => { s += S.t(X(v - 1990), y2 + h2 + 20, v, { a: v === 2017 ? 'end' : v === 1990 ? 'start' : 'middle', c: 'k m' }); });
      } else {
        const Y0 = D ? 20 : 20, H = D ? 270 : 300, yl = Object.keys(DAG), bw = D ? 36 : 62, GW = D ? W : W - 168, ad = GW / 6;
        const C = [mix('basic', 55), mix('basic', 28), R('accent'), mix('accent', 55), mix('muted', 22), mix('muted', 45)], AD = ['Respiratorio neonatal', 'Respiratorio pediátrico', 'Respiratorio del adulto', 'Cardiaco del adulto', 'Cardiaco pediátrico', 'Cardiaco neonatal'];
        [0, 25, 50, 75, 100].forEach((v) => { const yy = Y0 + H - (H * v) / 100; s += `<line x1="${l}" x2="${l + GW}" y1="${yy}" y2="${yy}" class="sk-izgara"/>` + S.t(l - 8, yy + 5, v + '\x25', { a: 'end', c: 'k m' }); });
        yl.forEach((y, i) => {
          const x = l + ad * (i + 0.5) - bw / 2, on = +y === p.z; let alt = 0;
          DAG[y].forEach((v, k) => { if (v) s += dik(x, Y0 + H - (H * (alt + v)) / 100 + 0.8, bw, (H * v) / 100 - 1.6, { f: C[k], r: 1.5, o: on ? 1 : 0.5 }); alt += v; });
          if (on) s += dik(x - 4, Y0 - 3, bw + 8, H + 6, { s: R('ink'), w: 2, r: 4 });
          const er = DAG[y][0] + DAG[y][1], to = DAG[y][2] + DAG[y][3];
          if (on && to > 8) s += dik(x + 2, Y0 + H - (H * (er + to / 2)) / 100 - 12, bw - 4, 23, { f: R('paper'), r: 5, o: 0.92 }) + S.t(x + bw / 2, Y0 + H - (H * (er + to / 2)) / 100 + 5, Math.round(to) + '\x25', { a: 'middle', c: 'b k' });
          s += S.t(x + bw / 2, Y0 + H + 22, y, { a: 'middle', c: on ? 'b k' : 'k m' });
        });
        AD.forEach((a, k) => { const x = D ? (k % 2 ? 182 : 4) : l + GW + 18, y = D ? Y0 + H + 54 + Math.floor(k / 2) * 27 : Y0 + H - 22 - k * 42; s += dik(x, y - 12, 15, 15, { f: C[k], s: mix('ink', 35), r: 3 }) + S.t(x + 21, y, D ? a.replace('Neonato', 'Neon.') : a, { c: k === 2 || k === 3 ? 'b k' : 'k' }); });
      }
      return s;
    },
    metin: (p) => {
      if (p.g === 'a') { const i = p.y - 1990; return `<b>${p.y}:</b> ${i === 20 ? '≈' : ''}${MRK[i]} centros, ${i === 25 ? '≈' : ''}${binlik(OLG[i])} casos. Después de 2009 aumentan tanto el número de centros como el de casos. El número de centros de 2010 y el de casos de 2015 se leyeron del gráfico porque la impresión de la tabla es incoherente.` + K('1135'); }
      const d = DAG[p.z]; return `<b>${p.z}:</b> respiratorio del adulto aproximadamente ${tr(d[2])}%, cardiaco del adulto aproximadamente ${tr(d[3])}%; respiratorio neonatal aproximadamente ${tr(d[0])}%. La proporción de neonatos disminuye y la de adultos aumenta.` + K('1138');
    }
  });

  /* ========== 6 · VV eşikleri ========== */
  VIZ.yb06a_esik = (el) => {
    const G = [['fi', 'FiO₂', 21, 100, 90, (v) => v + '\x25'], ['pe', 'PEEP', 5, 24, 15, (v) => v + ' cmH₂O'], ['co', 'PaCO₂', 40, 120, 80, (v) => v + ' mmHg'], ['pl', 'Meseta', 15, 45, 30, (v) => v + ' cmH₂O']];
    const hal = (p) => {
      const L = [['Refractaria', 'hipoxemia', p.fi > 90 && p.pe > 15 && p.hip], ['Refractaria', 'hipercapnia', p.co > 80 && p.as], ['Lesiva', 'presión', p.pl > 30 && p.kor]].map((x) => ({ ad: [x[1], x[0].toLowerCase()], v: x[2] ? (x[1] !== 'hipoxemia' || p.pr ? 2 : 1) : 0 }));
      const en = Math.max(...L.map((x) => x.v));
      return { L, en, son: p.ka ? ['La VV sola no basta', 'crit'] : !en ? ['Criterio de ejemplo no cumplido', 'muted'] : en === 1 ? ['Primero, tratamiento menos invasivo', 'warn'] : ['Se considera ECMO VV', 'accent'] };
    };
    const LEKE = [[112, 285, 42, 24], [80, 262, 28, 30], [124, 235, 26, 28], [362, 284, 30, 22], [378, 250, 22, 30], [344, 255, 18, 22], [90, 205, 24, 20], [352, 200, 24, 20], [120, 165, 22, 18], [330, 150, 20, 18]];
    return panel(el, {
      baslik: 'Indicadores del ventilador y umbrales de ECMO VV', vb: [640, 424], vbDar: [360, 670],
      kontrol: [
        { tip: 'rng', id: 'fi', ad: 'FiO₂', min: 21, max: 100, deger: 80, yazi: (v) => v + '\x25' }, { tip: 'rng', id: 'pe', ad: 'PEEP', min: 5, max: 24, deger: 12, birim: 'cmH₂O' },
        { tip: 'rng', id: 'co', ad: 'PaCO₂', min: 40, max: 120, deger: 55, birim: 'mmHg' }, { tip: 'rng', id: 'pl', ad: 'Presión meseta', min: 15, max: 45, deger: 34, birim: 'cmH₂O' },
        { tip: 'chk', id: 'hip', ad: 'La hipoxemia persiste' }, { tip: 'chk', id: 'pr', ad: 'Se probaron la ventilación en decúbito prono y otros tratamientos' }, { tip: 'chk', id: 'as', ad: 'Hipercapnia refractaria y acidosis presente' }, { tip: 'chk', id: 'kor', ad: 'Se aplica volumen corriente protector' }, { tip: 'chk', id: 'ka', ad: 'Hay insuficiencia cardiaca derecha/izquierda' }
      ],
      ciz: (S, p) => {
        const D = S.dar, H = hal(p), vx = D ? 8 : 296, vy = D ? 212 : 14, vw = D ? 344 : 336, vh = D ? 232 : 282;
        const ls = D ? 0.54 : 0.66, lx = D ? 8 : -4, ly = D ? 22 : 50, ag = [lx + 220 * ls, ly];
        let g = trakea(4) + `<defs><clipPath id="yb06a-ak"><path d="${AC_SAG}"/><path d="${AC_SOL}"/></clipPath></defs>` + akciger('sag', mix('crit', 20), mix('crit', 55, 'ink')) + akciger('sol', mix('crit', 20), mix('crit', 55, 'ink')) + bronslar('sag') + bronslar('sol');
        g += `<filter id="yb06a-bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter><g clip-path="url(#yb06a-ak)"><g filter="url(#yb06a-bl)">${LEKE.map((q, i) => { const a = 0.8 - i * 0.045; return oval(q[0], q[1], q[2] * (0.6 + a * 0.6), q[3] * (0.6 + a * 0.6), { f: mix('muted', 80, 'ink'), o: a * 0.72 }); }).join('')}</g></g>` + yol(AC_SAG, { s: mix('crit', 55, 'ink'), w: 2.4 }) + yol(AC_SOL, { s: mix('crit', 55, 'ink'), w: 2.4 });
        const hort = egri(D ? [[ag[0], 60], [ag[0], 22], [160, 10], [300, 14], [326, 60], [326, vy + 6]] : [[ag[0], 92], [ag[0], 44], [ag[0] + 22, 22], [220, 22], [262, 40], [vx + 4, 52]]);
        let s = grp(lx, ly, ls, g) + boru(hort, mix('clin', 35), D ? 9 : 11, { duvar: mix('muted', 85) });
        for (let k = 8; k < hort.length - 2; k += 2) s += oval(hort[k][0], hort[k][1], 1.6, 1.6, { f: mix('muted', 80) });
        s += S.t(D ? 250 : 8, D ? 120 : 290, D ? ['pulmón', 'afectado'] : 'pulmón afectado (esquema)', { c: 'k m' });
        s += dik(vx, vy, vw, vh, { f: mix('muted', 26), s: mix('ink', 60), w: 2.5, r: 16 }) + dik(vx + 10, vy + 10, vw - 20, vh - 20, { f: R('paper'), s: mix('ink', 40), r: 9 });
        const aw = (vw - 24) / 4, by = vy + 48, bh = vh - 100;
        G.forEach(([id, ad, mn, mx, es, yz], i) => {
          const cx = vx + 12 + aw * (i + 0.5), v = p[id], u = (v - mn) / (mx - mn), ue = (es - mn) / (mx - mn), as = v > es, bw = 22, ye = by + bh - bh * ue;
          s += S.t(cx, vy + 34, ad, { a: 'middle', c: 'b k' }) + dik(cx - bw / 2 - 3, by - 3, bw + 6, bh + 6, { f: mix('ink', 14), s: mix('ink', 45), r: 8 }) + dik(cx - bw / 2, by + bh - bh * u, bw, bh * u, { f: as ? R('crit') : mix('basic', 78), r: 5 });
          for (let k = 1; k < 10; k++) s += yol(`M${n1(cx - bw / 2)} ${n1(by + (bh * k) / 10)}h${k % 5 ? 5 : 9}`, { s: R('paper'), w: 1.2 });
          s += yol(`M${n1(cx - bw / 2 - 7)} ${n1(ye)}H${n1(cx + bw / 2 + 7)}`, { s: R('ink'), w: 2.6 }) + S.t(cx + bw / 2 + 4, ye - 6, '>' + es, { c: 'k' }) + S.t(cx, by + bh + 26, yz(v), { a: 'middle', c: as ? 'b k' : 'k', renk: as ? 'crit' : 'ink' });
        });
        H.L.forEach((q, i) => {
          const x = D ? 34 : 34 + i * 214, y = D ? 474 + i * 48 : 340, c = ['muted', 'warn', 'crit'][q.v];
          if (q.v) s += oval(x, y, 24, 24, { f: R(c), o: 0.2 });
          s += oval(x, y, 15, 15, { f: q.v ? R(c) : mix('muted', 22), s: mix('ink', 65), w: 3 }) + oval(x - 5, y - 5, 4.5, 3, { f: R('paper'), o: 0.75 }) + S.t(x + 30, D ? y + 5 : y - 3, D ? q.ad.join(' ') : q.ad, { c: q.v ? 'b k' : 'k m' });
        });
        return s + S.t(S.w / 2, S.h - (D ? 20 : 14), H.son[0], { a: 'middle', c: 'b', renk: H.son[1] });
      },
      metin: (p) => {
        const H = hal(p);
        const son = p.ka ? 'La VV sostiene solo la respiración. En la insuficiencia cardiaca derecha o izquierda se necesita otra configuración.' : !H.en ? 'No se cumplen los criterios de ejemplo del cuadro. La FiO₂ y la PEEP por sí solas no indican hipoxemia. Valore la acidosis y la presión meseta en el contexto de la ventilación protectora.' : H.en === 1 ? 'En el ejemplo de hipoxemia, esta debe persistir pese a los tratamientos menos invasivos.' : 'En este caso se puede considerar la ECMO VV. La presión meseta es relevante si es alta pese a un volumen corriente protector.';
        return son + K('1136');
      }
    });
  };

  /* ========== 7 · Kanıt ========== */
  VIZ.yb06a_kanit = (el) => {
    const C = {
      c: { o: 'SUPERVIVENCIA SEGÚN K8', sol: ['Tratamiento estándar', 43], sag: ['ECMO', 63], r: 'ok' },
      a: { o: 'SUPERVIVENCIA A 30 DÍAS SEGÚN K8', sol: null, sag: ['ECMO', 79], r: 'ok' },
      e: { o: 'MORTALIDAD A 60 DÍAS', sol: ['Convencional', 46], sag: ['ECMO', 35], r: 'crit' }
    };
    return panel(el, {
      baslik: 'Resultados de CESAR, ANZ ECMO y EOLIA, en cuadrículas de cien puntos', vb: [640, 350], vbDar: [360, 330],
      kontrol: [{ tip: 'seg', id: 'c', ad: 'Estudio', gizli: 1, deger: 'e', liste: [['c', 'CESAR'], ['a', 'ANZ ECMO'], ['e', 'EOLIA']] }, { tip: 'chk', id: 'x', ad: 'Mostrar el cruce de grupos', goster: (p) => p.c === 'e' }],
      ciz: (S, p) => {
        const D = S.dar, q = C[p.c], h = D ? 15.5 : 22, b = h * 10, x1 = D ? 8 : 30, x2 = S.w - x1 - b, y = D ? 96 : 88, rk = R(q.r), cap = p.c === 'e' && p.x;
        let s = S.t(S.w / 2, 24, q.o, { a: 'middle', c: 'b', renk: q.r });
        const bas = (x, a) => S.t(x, y - 14, a[0], { c: 'k' }) + S.t(x + b, y - 14, a[1] + '\x25', { a: 'end', c: 'b', renk: q.r });
        if (q.sol) {
          /* çapraz geçenler sağdaki 28 nokta: 16’sı (%57) ölen */
          const gec = (i) => cap && i % 10 >= 7 && !(i === 97 || i === 98);
          let kx = 0, ky = 0; const dolu = [];
          for (let i = 0; i < 100; i++) { if (!cap) dolu.push(i < q.sol[1]); else if (gec(i)) dolu.push(kx++ < 16); else dolu.push(ky++ < 30); }
          if (cap) { const c7 = x1 + h * 7, c9 = x1 + h * 9, c10 = x1 + b + 3, ya = y + h * 9; s += yol(`M${c7} ${y - 3}H${c10}V${y + b + 3}H${c9}V${ya}H${c7}Z`, { f: mix('accent', 26), s: R('accent'), w: 2 }); }
          s += yuzluk(x1, y, h, (i) => (dolu[i] ? rk : null)) + bas(x1, q.sol);
          if (cap) { const a = x1 + b + 8; s += S.ok([[a, y + b * 0.5], [x2 - 6, y + b * 0.5]], { renk: 'accent', w: 4 }) + (D ? S.t(180, y + b + 26, 'El 28% pasó a ECMO. Su mortalidad fue del 57%', { a: 'middle', c: 'b k' }) : S.t((a + x2) / 2, y + b * 0.5 - 14, '28% pasó', { a: 'middle', c: 'b k' }) + S.t((a + x2) / 2, y + b * 0.5 + 24, ['En este grupo', 'mortalidad del 57%'], { a: 'middle', c: 'k' })); }
        } else s += dik(x1, y, b, b, { f: mix('muted', 7), s: R('muted'), w: 1.6, da: '6 5', r: 10 }) + S.t(x1 + b / 2, y + b / 2, ['Sin grupo', 'de control'], { a: 'middle', c: 'b k m' });
        s += yuzluk(x2, y, h, (i) => (i < q.sag[1] ? rk : null)) + bas(x2, q.sag);
        if (!cap || !D) s += S.t(S.w / 2, y + b + 28, p.c === 'e' ? (D ? 'lleno: fallecido · vacío: vivo · P = 0,09' : 'punto lleno: fallecido · punto vacío: vivo · cada punto 1% · P = 0,09') : D ? 'lleno: vivo · cada punto 1%' : 'punto lleno: vivo · punto vacío: fallecido · cada punto 1%', { a: 'middle', c: 'k m' });
        return s;
      },
      metin: (p) => (p.c === 'c' ? '<b>CESAR:</b> el libro da una supervivencia del 63% en el grupo de ECMO y del 43% en el estándar. El traslado a un centro especializado también formó parte del tratamiento; hubo limitaciones metodológicas y estadísticas. Para el resultado publicado, véase la nota del Atlas más abajo.' : p.c === 'a' ? '<b>ANZ ECMO:</b> el libro recoge una supervivencia a 30 días del 79% en la serie de SDRA asociado a H1N1. Al no haber grupo de comparación, no demuestra por sí solo el efecto de la ECMO.' : p.x ? '<b>EOLIA, cruce de grupos:</b> el 28% del grupo control recibió ECMO y su mortalidad fue del 57%. Estos cruces dificultan la lectura de la diferencia entre ambos grupos.' : '<b>EOLIA:</b> la mortalidad fue del 35% con ECMO y del 46% con el tratamiento convencional; la diferencia no fue estadísticamente significativa (P = 0,09).') + K('1136')
    });
  };

  /* ========== 8 · Akciğer nakli ========== */
  VIZ.yb06a_nakil = (el) => {
    const evre = (z) => (z < 50 ? 'o' : z < 65 ? 's' : 'n');
    const islev = (z) => (z < 35 ? ara(74, 50, z / 35) : z < 42 ? ara(50, 16, (z - 35) / 7) : z < 63 ? 16 : z < 74 ? ara(16, 34, (z - 63) / 11) : ara(34, 86, 1 - Math.pow(1 - (z - 74) / 26, 2)));
    const KIST = [[58, 290], [78, 296], [98, 288], [52, 262], [72, 268], [92, 262], [112, 282], [60, 236], [130, 290], [384, 290], [364, 292], [390, 262], [370, 266], [350, 282], [384, 236], [360, 240], [340, 262], [66, 210], [378, 210]];
    return panel(el, {
      baslik: 'ECMO antes, durante y después del trasplante pulmonar', vb: [640, 440], vbDar: [360, 470],
      kontrol: [{ tip: 'seg', id: 'e', ad: 'Fase', gizli: 1, liste: [['o', 'Antes'], ['s', 'Durante'], ['n', 'Después']] }, { tip: 'rng', id: 'z', ad: 'Avance en el tiempo', min: 0, max: 100, deger: 46, yazi: (z) => (z < 35 ? 'pérdida gradual durante años' : z < 42 ? 'colapso súbito' : z < 50 ? 'espera con ECMO' : z < 65 ? 'cirugía de trasplante' : z < 82 ? 'disfunción del injerto' : 'recuperación') }],
      degis: (p, id) => { if (id === 'e') p.z = { o: 46, s: 57, n: 72 }[p.e]; else p.e = evre(p.z); },
      ciz: (S, p) => {
        const D = S.dar, z = p.z, e = evre(z), ls = D ? 0.6 : 0.68, lx = D ? 4 : 158, ly = 4;
        const kz = e === 'o' ? z / 50 : 0, kuc = 1 - 0.2 * Math.min(1, z / 42), od = e === 'n' ? kis(1 - (z - 65) / 26, 0, 1) : 0;
        const acF = e === 'n' ? `color-mix(in srgb, ${R('crit')} ${Math.round(26 - od * 6)}%, ${R('paper')})` : `color-mix(in srgb, ${R('muted')} ${Math.round(24 + kz * 20)}%, ${R('paper')})`, acS = e === 'n' ? mix('crit', 60, 'ink') : mix('muted', 70, 'ink');
        const organ = (y, o, kol) => { const cx = y === 'sag' ? 150 : 296, cy = 190; const sx = kol ? 0.42 : o, sy = kol ? 0.5 : o;
          let g = akciger(y, kol ? mix('crit', 62) : acF, acS) + (kol ? '' : bronslar(y));
          if (e !== 'n' && !kol) g += `<g clip-path="url(#yb06a-nk)">${KIST.map((q, i) => ((y === 'sag') === (q[0] < 220) && i / KIST.length < 0.25 + (e === 's' ? 1 : kz) ? oval(q[0], q[1], 9 - (i % 3), 8 - (i % 2), { f: R('paper'), s: acS, w: 2.4 }) : '')).join('')}</g>`;
          if (od > 0) g += `<g clip-path="url(#yb06a-nk)">${[...Array(26)].map((_, i) => { const qx = (y === 'sag' ? 48 : 300) + ((i * 0.7549) % 1) * 100, qy = 110 + ((i * 0.5698) % 1) * 190; return oval(qx, qy, 8 + (i % 3) * 3, 7 + (i % 4) * 2, { f: mix('basic', 60), o: od * 0.5 }); }).join('')}</g>`;
          return `<g transform="translate(${cx} ${cy}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-cx} ${-cy})">${g}</g>`; };
        let g = `<defs><clipPath id="yb06a-nk"><path d="${AC_SAG}"/><path d="${AC_SOL}"/></clipPath></defs>` + trakea(4) + boru(egri([[220, 100], [192, 132], [168, 146]]), mix('muted', 18), 10, { duvar: mix('muted', 75) }) + boru(egri([[220, 100], [250, 132], [282, 148]]), mix('muted', 18), 10, { duvar: mix('muted', 75) });
        g += organ('sag', e === 'o' ? kuc : e === 's' ? 0.8 : 1, e === 's') + organ('sol', e === 'n' ? 1 : e === 'o' ? kuc : 0.8, false);
        const kb = e === 's' ? 'translate(176 270) scale(0.78 1.03) translate(-176 -270)' : 'translate(0 0)';
        g += `<g transform="${kb}">${boru(egri([[246, 220], [228, 160], [236, 124], [262, 116], [288, 136]]), mix('crit', 70), 16, { duvar: mix('crit', 80, 'ink') })}${boru(egri([[232, 250], [258, 200], [258, 168], [286, 160]]), mix('basic', 62), 13, { duvar: mix('basic', 80, 'ink') })}${yol(KALP_DIS, { f: mix('crit', 48), s: mix('crit', 70, 'ink'), w: 2.4 })}${yol('M252 196C246 240 262 300 300 344M264 238C282 244 300 258 314 282M236 250C222 270 212 296 208 324', { s: mix('crit', 75, 'ink'), w: 3, o: 0.75 })}${yol('M182 214C176 240 178 268 186 292', { s: R('paper'), w: 5, o: 0.35 })}</g>`;
        if (e === 's') g += boru(egri([[420, 30], [372, 120], [332, 214], [310, 262]]), mix('muted', 40), 16, { duvar: mix('ink', 70) }) + oval(304, 276, 19, 46, { f: mix('muted', 35), s: mix('ink', 70), w: 3, r: 14 }) + oval(299, 268, 4, 28, { f: R('paper'), o: 0.6, r: 14 });
        let s = grp(lx, ly, ls, g);
        const N = (x, y) => [lx + x * ls, ly + y * ls], ec = z >= 42 && z < 82;
        if (ec) { /* küçük devre */
          const px = D ? 300 : 560, oy = D ? 60 : 78, kk = D ? 24 : 32, a = N(190, 235), v = e === 's' || e === 'n' ? N(e === 's' ? 223 : 236, 122) : N(190, 214);
          const cek = egri([a, [a[0], a[1] + 14], [a[0] + 60, D ? 232 : 244], [px - 40, D ? 228 : 240], [px, D ? 190 : 206]]), ver = egri([[px, oy - kk - 4], [px - 6, 14], [px - 40, 8], [v[0] + 40, 8], [v[0] + 4, 26], v]);
          s += boru(cek, mix('basic', 78), 7) + boru([[px, D ? 175 : 190], [px, oy + kk + 6]], mix('basic', 78), 7) + boru(ver, mix('crit', 78), 7) + pompa(px, D ? 172 : 188, D ? 18 : 22, 0.3) + oksi(px, oy, kk, 'n');
        }
        const et = (x, y, m, o) => S.t(x, y, m, o);
        if (D) s += et(356, 252, e === 'o' ? (ec ? 'Ejemplo: ECMO VV' : z < 35 ? '' : 'el ventilador no basta') : e === 's' ? 'ECMO VA' : ec ? 'Soporte con ECMO' : '', { a: 'end', c: 'b k', renk: 'accent' }) + '';
        else {
          s += et(10, 40, e === 'o' ? ['Enfermedad', 'pulmonar crónica'] : e === 's' ? ['Ventilación', 'unipulmonar:', 'otro colapsado'] : od > 0.02 ? ['Injerto nuevo:', 'pérdida de función del injerto'] : ['Mejora la función', 'del injerto'], { c: 'b k' });
          if (e === 's') s += et(10, 120, ['Puede haber', 'compresión quirúrgica'], { c: 'k' }) + et(10, 180, ['Presión vascular', 'pulmonar alta ↑'], { c: 'k', renk: 'basic' });
          if (ec) s += et(632, 270, e === 'o' ? 'Ejemplo: ECMO VV' : e === 's' ? 'ECMO VA' : 'Soporte con ECMO', { a: 'end', c: 'b k', renk: 'accent' });
        }
        /* işlev eğrisi */
        const x0 = D ? 14 : 44, gw = S.w - x0 - 12, y0 = D ? 262 : 286, gh = D ? 150 : 108, X = (q) => x0 + (gw * q) / 100, Y = (q) => y0 + gh - (gh * q) / 100;
        [[0, 50, 'Antes'], [50, 65, D ? 'Trasplante' : 'Durante'], [65, 100, 'Después']].forEach(([a, b, m], i) => { const on = 'osn'[i] === e; s += dik(X(a) + 1, y0, X(b) - X(a) - 2, gh, { f: on ? mix('accent', 18) : mix('muted', 7), r: 4 }) + S.t((X(a) + X(b)) / 2, y0 + gh + 20, m, { a: 'middle', c: on ? 'b k' : 'k m' }); });
        s += dik(X(42), y0 + gh - 7, X(82) - X(42), 7, { f: R('accent'), r: 3 }) + S.t(X(70), y0 + gh - 12, 'ECMO', { c: 'b k', renk: 'accent' });
        const pt = []; for (let q = 0; q <= 100; q++) pt.push([X(q), Y(islev(q))]);
        s += S.cizgi(pt, { renk: 'muted', w: 2.4 }) + S.cizgi(pt.slice(0, z + 1).concat(z ? [] : [pt[0]]), { renk: 'crit', w: 3.6 }) + S.daire(pt[z][0], pt[z][1], 7, { dolgu: 'accent', renk: 'paper', w: 2 });
        s += D ? S.t(x0 + 2, y0 - 8, 'Función respiratoria (esquema)', { c: 'k' }) : S.t(22, y0 + gh / 2, 'Función respiratoria', { a: 'middle', c: 'k', r: -90 });
        return s;
      },
      metin: (p) => (p.e === 'o' ? '<b>Antes:</b> tras años de deterioro lento puede sobrevenir un colapso súbito que ni la ventilación mecánica logra compensar. La ECMO VV, VA o V-PA puede prolongar la vida hasta el trasplante; el soporte a veces dura meses.' : p.e === 's' ? '<b>Durante:</b> generalmente se elige la VA. La manipulación quirúrgica puede comprimir el corazón; la ventilación unipulmonar y la presión alta de los vasos pulmonares también requieren soporte.' : '<b>Después:</b> en la disfunción primaria del injerto (DPI) se inicia o se mantiene soporte para los pulmones nuevos, el corazón derecho, el izquierdo o una combinación de ellos.') + K('1137')
    });
  };

  /* ========== 9 · Karar algoritması ========== */
  VIZ.yb06a_karar = (el) => panel(el, {
    baslik: 'Algoritmo de cuatro preguntas para elegir la ECMO y el soporte mecánico', vb: [640, 634], vbDar: [360, 920],
    kontrol: [
      { tip: 'seg', id: 'a', ad: '1. ¿Es posible la recuperación o un tratamiento definitivo?', liste: [['e', 'Sí'], ['b', 'Se desconoce, urgente'], ['h', 'No']] },
      { tip: 'seg', id: 'b', ad: '2. ¿Se ha colapsado la circulación y no hay tiempo?', deger: 'h', liste: [['e', 'Sí'], ['h', 'No']], goster: (p) => p.a !== 'h' },
      { tip: 'seg', id: 'c', ad: '3. ¿Es suficiente la función cardiaca?', deger: 'h', liste: [['e', 'Sí, solo falla el pulmón'], ['h', 'No']], goster: (p) => p.a !== 'h' && p.b === 'h' },
      { tip: 'seg', id: 'd', ad: '4. ¿Qué ventrículo falla?', deger: 'c', liste: [['a', 'Corazón derecho + pulmón'], ['b', 'Solo el corazón izquierdo'], ['c', 'Corazón izquierdo y derecho y/o pulmón']], goster: (p) => p.a !== 'h' && p.b === 'h' && p.c === 'h' }
    ],
    ciz: (S, p) => {
      const D = S.dar, q2 = p.a !== 'h', q3 = q2 && p.b === 'h', q4 = q3 && p.c === 'h';
      const cx = D ? 104 : 132, dw = D ? 100 : 122, dh = D ? 60 : 47, ys = D ? [66, 222, 378, 534] : [56, 176, 296, 416], bx = D ? 222 : 404, bw = D ? 132 : 230, bh = D ? 104 : 66;
      const op = (on) => (on ? 1 : 0.38), gr = (on, ic) => `<g style="opacity:${op(on)}">${ic}</g>`;
      const soru = (i, yz, on) => gr(on, yol(`M${cx} ${ys[i] - dh}L${cx + dw} ${ys[i]}L${cx} ${ys[i] + dh}L${cx - dw} ${ys[i]}Z`, { f: on ? mix('accent', 22) : R('paper'), s: on ? R('accent') : R('muted'), w: on ? 3 : 1.6 }) + S.t(cx, ys[i] + 5 - (yz.length - 1) * 8.5, yz, { a: 'middle', c: 'b k' }));
      const ok = (pts, on, yz, yx, yy, a) => gr(on, S.ok(pts, { renk: on ? 'accent' : 'muted', w: on ? 3.6 : 1.8 }) + (yz ? S.t(yx, yy, yz, { c: on ? 'b k' : 'k', a }) : ''));
      const son = (x, y, w, h, yz, d, on, r) => gr(on, dik(x, y - h / 2, w, h, { f: on ? mix(r || 'ok', 16) : R('paper'), s: on ? R(r || 'ok') : R('muted'), w: on ? 3 : 1.6, r: 12 }) + (d ? simge(D && w < 140 ? x + w / 2 - 26 : x + 8, D && w < 140 ? y - h / 2 + 5 : y - 25, D && w < 140 ? 0.12 : 0.13, d) : '')
        + (D && w < 140 ? S.t(x + w / 2, d ? y + h / 2 - 12 - (yz.length - 1) * 18 : y + 5 - (yz.length - 1) * 9, yz, { a: 'middle', c: 'b k', lh: 18 }) : S.t(d ? x + 72 : x + w / 2, y + 5 - (yz.length - 1) * 8.5, yz, { a: d ? 'start' : 'middle', c: 'b k' })));
      const TUM = { akc: 1, sag: 1, sol: 1 };
      let s = '';
      s += ok([[cx + dw, ys[0]], [bx - 3, ys[0]]], p.a === 'h', D ? '' : 'no', cx + dw + 12, ys[0] - 9) + ok([[cx, ys[0] + dh], [cx, ys[1] - dh - 2]], q2, p.a === 'b' ? 'puente a la decisión' : 'sí', cx + 10, ys[0] + dh + (D ? 24 : 20));
      s += ok([[cx + dw, ys[1]], [bx - 3, ys[1]]], q2 && p.b === 'e', D ? '' : 'sí', cx + dw + 12, ys[1] - 9) + ok([[cx, ys[1] + dh], [cx, ys[2] - dh - 2]], q3, 'no', cx + 10, ys[1] + dh + (D ? 24 : 20));
      s += ok([[cx + dw, ys[2]], [bx - 3, ys[2]]], q3 && p.c === 'e', D ? '' : 'sí', cx + dw + 12, ys[2] - 9) + ok([[cx, ys[2] + dh], [cx, ys[3] - dh - 2]], q4, 'no', cx + 10, ys[2] + dh + (D ? 24 : 20));
      if (D) s += S.t(206, ys[0] - 24, 'no', { c: 'k m', a: 'middle' }) + S.t(202, ys[1] - 30, 'sí', { c: 'k m', a: 'middle' }) + S.t(202, ys[2] - 30, 'sí', { c: 'k m', a: 'middle' });
      const dg = q2 && p.b === 'e';
      s += gr(dg, S.cizgi([[bx + bw / 2, ys[1] + bh / 2 + 2], [bx + bw / 2, ys[2] - bh / 2 - 9]], { renk: 'muted', w: 1.8, kesik: true }) + S.ok([[bx + bw / 2, ys[2] - bh / 2 - 12], [bx + bw / 2, ys[2] - bh / 2 - 3]], { renk: 'muted', w: 1.8 }) + S.t(bx + bw / 2 + 8, (ys[1] + ys[2]) / 2 + 5, 'si es apto', { c: 'k m' }));
      s += son(bx, ys[0], bw, D ? 56 : 48, ['No se inicia'], null, p.a === 'h', 'crit') + son(bx, ys[1], bw, bh, D ? ['ECMO VA', 'periférica'] : ['ECMO VA periférica,', 'a pie de cama'], TUM, dg) + son(bx, ys[2], bw, bh, ['ECMO VV'], { akc: 1 }, q3 && p.c === 'e');
      s += soru(0, ['¿Recuperación', 'o tratamiento', 'definitivo viables?'], true) + soru(1, ['¿Circulación colapsada,', 'sin tiempo?'], q2) + soru(2, ['¿Función', 'cardiaca adecuada?'], q3) + soru(3, ['¿Qué ventrículo', 'falla?'], q4);
      const DL = [['a', D ? ['corazón derecho', '+ pulmón'] : 'corazón derecho + pulmón', ['ECMO V-PA'], { akc: 1, sag: 1 }], ['b', D ? ['solo', 'corazón izquierdo'] : 'solo el corazón izquierdo', ['DAVI percutáneo'], { sol: 1 }], ['c', D ? ['VI + VD', 'y/o pulmón'] : ['VI + VD', 'y/o pulmón'], ['ECMO VA'], TUM]];
      const sec = (k) => q4 && p.d === k, sira = DL.map((d, i) => [d, i]).sort((m, n) => sec(m[0][0]) - sec(n[0][0]));
      sira.forEach(([[k, yz, ad, d], i]) => {
        const on = sec(k);
        if (D) { const y = 660 + i * 92, b2 = 172; s += ok([[cx, ys[3] + dh], [cx, ys[3] + dh + 14], [8, ys[3] + dh + 14], [8, y]], on).replace(/<path d="[^"]*Z"[^>]*>/, '') + ok([[148, y], [S.w - b2 - 9, y]], on) + gr(on, S.t(18, y - 2, yz, { c: on ? 'b k' : 'k' })) + son(S.w - b2 - 4, y, b2 + 2, 70, ad.map((m) => m).join(' ').length > 10 ? ['DAVI', 'percutáneo'] : ad, d, on); }
        else { const y = ys[3] + i * 76; s += ok(i ? [[cx, ys[3] + dh], [cx, y], [bx - 3, y]] : [[cx + dw, y], [bx - 3, y]], on, yz, i ? cx + 14 : cx + dw + 6, i === 2 ? y - 26 : y - 9) + son(bx, y, bw, 64, ad, d, on); }
      });
      return s + S.t(D ? 8 : 632, S.h - 8, 'en color: órgano con soporte', { a: D ? 'start' : 'end', c: 'k m' });
    },
    metin: (p) => {
      if (p.a === 'h') return 'No se recomienda iniciar la ECMO si no hay posibilidad de recuperación, de dispositivo definitivo ni de trasplante.' + K('1137') + K('1139');
      const on = p.a === 'b' ? '<b>Puente a la decisión:</b> la candidatura no pudo valorarse en la urgencia; se inicia el soporte mientras se decide. ' : '', ek = p.a === 'b' ? K('1139') : '';
      if (p.b === 'e') return on + '<b>La ECMO VA periférica</b> puede instaurarse a pie de cama sin esperar a las pruebas de imagen. Una vez estabilizado el paciente, se puede cambiar a otra configuración, como la VV.' + ek + K('1137–1138');
      if (p.c === 'e') return on + '<b>ECMO VV:</b> sostiene solo la respiración; la función cardiaca debe ser suficiente.' + ek + K('1136');
      return on + ({ a: '<b>ECMO V-PA:</b> sostiene el corazón derecho y el pulmón; la función del corazón izquierdo debe ser adecuada.' + ek + K('1134'), b: '<b>DAVI percutáneo:</b> sostiene solo el ventrículo izquierdo; puede ser adecuado si el corazón derecho y el pulmón funcionan adecuadamente.' + ek + K('1138'), c: '<b>ECMO VA:</b> es la mejor opción cuando a la insuficiencia del ventrículo izquierdo se suma insuficiencia del corazón derecho y/o del pulmón.' + ek + K('1138') })[p.d];
    }
  });

  /* ========== 10 · Perkütan LVAD (GPT Image) ========== */
  VIZ.yb06a_lvad = (el) => window.SEKIL.cizim(el, {
    baslik: 'DAVI percutáneo de corta duración en un corte del corazón', giris: 'El dispositivo tipo Impella de la imagen sostiene solo el ventrículo izquierdo y lo descarga.' + K('1138'),
    gorunumler: [{ ad: 'Vista frontal', resim: '../img/yogun/06a-lvad.webp', en: 1024, boy: 1280, noktalar: [
      { x: 654, y: 933, ad: 'Extremo de entrada: VI', metin: 'La descarga (descompresión) del ventrículo izquierdo es una ventaja importante del dispositivo.' + K('1138') },
      { x: 520, y: 602, ad: 'Salida: aorta ascendente', metin: 'La marca señala la ventana de salida en el dibujo. Este dispositivo sostiene solo el ventrículo izquierdo.' + K('1138') },
      { x: 551, y: 700, ad: 'Catéter que atraviesa la válvula aórtica', metin: 'En el dibujo, siga el punto donde el catéter cruza la válvula. El libro destaca la capacidad de este dispositivo de descargar el ventrículo izquierdo.' + K('1138') },
      { x: 81, y: 379, ad: 'Acceso axilar/subclavio', metin: 'Con este acceso el paciente puede moverse en cierta medida; las cánulas femorales de la VA lo impiden.' + K('1138') },
      { x: 452, y: 966, ad: 'Ventrículo derecho: sin soporte', metin: 'Si además fallan el corazón derecho o el pulmón, el soporte más adecuado es la ECMO VA.' + K('1138') }
    ] }]
  });

  /* ========== 11 · Sağkalım ========== */
  const SAG = {
    y: { ad: 'Neonato', p: [30934, 25990, 84, 22662, 73], k: [7794, 5063, 64, 3281, 42], e: [1718, 1140, 66, 708, 41] },
    c: { ad: 'Niño', p: [8820, 5953, 67, 5131, 58], k: [10462, 7177, 68, 5447, 52], e: [3946, 2262, 57, 1675, 42] },
    a: { ad: 'Adulto', p: [16337, 10857, 66, 9649, 59], k: [15942, 8865, 55, 6747, 42], e: [4952, 1896, 38, 1443, 29] }
  };
  const NAD = { p: 'pulmonar', k: 'cardiaco', e: 'RCPE' };
  const bin = (v) => (v >= 10000 ? String(v).replace(/(\d{3})$/, '.$1') : String(v).replace(/^(\d)(\d{3})$/, '$1.$2'));
  VIZ.yb06a_sagkalim = (el) => panel(el, {
    baslik: 'Proporción de pacientes que inician la ECMO, sobreviven a su retirada y reciben el alta', vb: [640, 360], vbDar: [360, 414],
    kontrol: [{ tip: 'seg', id: 'y', ad: 'Edad', deger: 'a', liste: [['y', 'Neonato'], ['c', 'Niño'], ['a', 'Adulto']] }, { tip: 'seg', id: 'n', ad: 'Causa', deger: 'k', liste: [['p', 'Pulmonar'], ['k', 'Cardiaco'], ['e', 'RCPE']] }],
    ciz: (S, p) => {
      const D = S.dar, v = SAG[p.y][p.n], x = D ? [46, 180, 314] : [90, 320, 550], H = D ? 230 : 210, y0 = D ? 80 : 66, yb = y0 + H, Y = (q) => yb - (H * q) / 100, bw = D ? 42 : 46, q = [100, v[2], v[4]];
      let s = '';
      [0, 50, 100].forEach((a) => { s += `<line x1="${x[0] - bw / 2}" x2="${x[2] + bw / 2}" y1="${Y(a)}" y2="${Y(a)}" class="sk-izgara"/>`; });
      for (let i = 0; i < 2; i++) {
        const a = x[i] + bw / 2, b = x[i + 1] - bw / 2, m = (a + b) / 2;
        s += yol(`M${a} ${Y(q[i])}C${m} ${Y(q[i])} ${m} ${Y(q[i])} ${b} ${Y(q[i])}L${b} ${Y(q[i + 1])}C${m} ${Y(q[i + 1])} ${m} ${Y(q[i])} ${a} ${Y(q[i])}Z`, { f: mix('crit', 24) });
        s += yol(`M${a} ${yb}L${a} ${Y(q[i])}C${m} ${Y(q[i])} ${m} ${Y(q[i + 1])} ${b} ${Y(q[i + 1])}L${b} ${yb}Z`, { f: mix('ok', 34) });
      }
      if (p.y === 'a') ['p', 'k', 'e'].forEach((n) => { if (n === p.n) return; const w = SAG.a[n]; s += S.cizgi([[x[0] + bw / 2, Y(100)], [x[1], Y(w[2])], [x[2], Y(w[4])]], { renk: 'ink', w: 1.5, kesik: true }) + `<g style="paint-order:stroke;stroke:${R('paper')};stroke-width:4px">${S.t(x[2] - bw / 2 - 4, Y(w[4]) - 6, NAD[n], { a: 'end', c: 'k' })}</g>`; });
      q.forEach((a, i) => { s += dik(x[i] - bw / 2, Y(a), bw, yb - Y(a), { f: R(i ? 'ok' : 'muted'), r: 3 }); if (i) s += dik(x[i] - bw / 2, Y(q[i - 1]), bw, Y(a) - Y(q[i - 1]) - 1.5, { f: mix('crit', 45), r: 3 }); });
      const bas = D ? [['Inicio'], ['Salen vivos', 'de la ECMO'], ['Alta /', 'traslado']] : [['Inicio de ECMO'], ['Salen vivos de la ECMO'], ['Alta / traslado']];
      const say = [v[0], v[1], v[3]];
      q.forEach((a, i) => { s += S.t(x[i], D ? y0 - 44 + (bas[i].length < 2 ? 18 : 0) : y0 - 34, bas[i], { a: 'middle', c: 'k' }) + S.t(x[i], i ? Math.min(yb - 10, Y(a) + 24) : Y(a) + 24, a + '\x25', { a: 'middle', c: 'b', renk: 'paper' }) + S.t(x[i], yb + 24, bin(say[i]), { a: 'middle', c: 'b k' }); });
      s += S.t(S.w / 2, yb + (D ? 54 : 52), `${SAG[p.y].ad} · ${NAD[p.n]} · número de pacientes`, { a: 'middle', c: 'k m' });
      if (p.n === 'e') { const zx = D ? 30 : 34, zy = D ? yb + 78 : yb + 44; s += oval(zx, zy, 17, 17, { f: R('paper'), s: R('crit'), w: 3 }) + yol(`M${zx} ${zy}L${zx} ${zy - 11}M${zx} ${zy}L${zx + 8} ${zy + 5}`, { s: R('crit'), w: 2.6 }) + yol(`M${zx - 4} ${zy - 21}h8`, { s: R('crit'), w: 4 }) + (D ? S.t(zx + 26, zy + 5, 'El tiempo RCP → ECMO es determinante', { c: 'b k', renk: 'crit' }) : S.t(zx + 26, zy + 5, 'Tiempo RCP → ECMO', { c: 'b k', renk: 'crit' })); }
      return s;
    },
    metin: (p) => { const v = SAG[p.y][p.n]; return `<b>${SAG[p.y].ad}, ${NAD[p.n]}:</b> en ${bin(v[0])} casos, la proporción de pacientes que salieron vivos de la ECMO fue del ${v[2]}% y la de alta o traslado, del ${v[4]}%. Considerando todos los grupos juntos, las proporciones fueron del 68% y del 56%.` + K('1136') + (p.n === 'e' ? ' En la parada intrahospitalaria, el tiempo desde el inicio de la RCP hasta el inicio de la ECMO es un determinante importante del resultado.' + K('1137–1138') : ''); }
  });

  /* ========== 12 · Köprü ========== */
  const yatak = (x, y) => { /* yandan yatak: örtü ve yastık, kişi çizilmez */
    let s = yol(`M${x + 34} ${y - 4}V${y - 70}h-10`, { s: mix('ink', 55), w: 2.5 }) + dik(x + 18, y - 68, 10, 17, { f: mix('basic', 35), s: mix('ink', 50), r: 3 });
    s += dik(x - 36, y - 22, 72, 6, { f: mix('ink', 50), r: 2 }) + dik(x - 34, y - 31, 68, 10, { f: R('paper'), s: mix('ink', 55), r: 4 });
    s += yol(`M${x - 18} ${y - 30}C${x - 14} ${y - 46} ${x + 4} ${y - 45} ${x + 14} ${y - 41}C${x + 26} ${y - 40} ${x + 32} ${y - 36} ${x + 34} ${y - 30}L${x + 34} ${y - 22}L${x - 18} ${y - 22}Z`, { f: mix('clin', 48), s: mix('clin', 80, 'ink'), w: 1.4 }) + dik(x - 34, y - 39, 17, 10, { f: R('paper'), s: mix('ink', 45), r: 5 });
    s += yol(`M${x - 37} ${y - 16}V${y - 46}M${x + 37} ${y - 16}V${y - 36}M${x - 26} ${y - 16}L${x + 22} ${y - 7}M${x + 26} ${y - 16}L${x - 22} ${y - 7}`, { s: mix('ink', 60), w: 3 });
    return s + [-27, 27].map((d) => oval(x + d, y - 4, 4.5, 4.5, { f: mix('ink', 80), s: R('paper') })).join('');
  };
  VIZ.yb06a_kopru = (el) => panel(el, {
    baslik: 'La ECMO como puente: a la decisión, a la recuperación, al tratamiento avanzado o a ninguna parte', vb: [640, 340], vbDar: [360, 340], hareket: true, sure: 9,
    kontrol: [
      { tip: 'seg', id: 'k', ad: 'Puente', gizli: 1, liste: [['k', 'A la decisión'], ['i', 'A la recuperación'], ['t', 'Al tratamiento avanzado'], ['h', 'A ninguna parte']] },
      { tip: 'seg', id: 's', ad: 'Valoración terminada. Resultado:', yer: 'alt', deger: '', liste: [['i', 'El órgano puede recuperarse'], ['t', 'Candidato a dispositivo o trasplante'], ['h', 'No se espera ninguno de los dos']], goster: (p) => p.k === 'k' }
    ],
    degis: (p, id) => { if (id === 's') { p.k = p.s; p.s = ''; } },
    ciz: (S, p, t) => {
      const D = S.dar, W = S.w, k = p.k, a = W * 0.2, b = W * 0.79, dy = 168, su = 246, m = (a + b) / 2, u = kis(t / 5.5, 0, 1), y2 = u * u * (3 - 2 * u);
      const hed = k === 'k' ? m - W * 0.06 : k === 'h' ? m - W * 0.1 : W * 0.885, bx = ara(W * 0.11, hed, y2);
      const bop = k === 'i' ? 1 - 0.75 * kis((t - 6) / 2, 0, 1) : 1, g = 'yb06a-su', bit = k === 'h' ? m + W * 0.04 : b;
      let s = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${mix('basic', 45)}"/><stop offset="1" style="stop-color:${mix('basic', 70, 'ink')}"/></linearGradient></defs>`;
      s += dik(0, su, W, S.h - su, { f: `url(#${g})`, r: 0 });
      for (let i = 0; i < 12; i++) { const wx = ((i * 97 + t * 9) % (W + 60)) - 30, wy = su + 12 + ((i * 29) % (S.h - su - 24)); s += yol(`M${n1(wx)} ${wy}q8 -5 16 0t16 0`, { s: R('paper'), w: 1.8, o: 0.4 }); }
      const kiyi = (x1, x2, ters) => yol(`M${x1} ${dy + 4}L${x2} ${dy + 4}C${x2 + ters * 10} ${dy + 30} ${x2 + ters * 2} ${dy + 60} ${x2 + ters * 18} ${S.h}L${x1} ${S.h}Z`, { f: `color-mix(in srgb, ${R('accent')} 42%, ${R('muted')})`, s: mix('ink', 45) }) + yol(`M${x1} ${dy + 4}L${x2} ${dy + 4}C${x2 + ters * 4} ${dy + 12} ${x2 + ters * 3} ${dy + 18} ${x2 + ters * 3} ${dy + 20}L${x1} ${dy + 18}Z`, { f: mix('ok', 60) }) + [0.3, 0.6].map((q) => yol(`M${ara(x1, x2, q)} ${dy + 50 + q * 60}q10 -6 20 1`, { s: mix('ink', 40), w: 2, o: 0.5 })).join('');
      s += kiyi(0, a, 1) + (k === 'h' ? '' : kiyi(W, b, -1));
      /* köprü: iki kan hortumu taşıyıcı, ayakta oksijenatör */
      let kp = '';
      const kemer = (x1, x2) => egri([[x1, su - 8], [ara(x1, x2, 0.22), dy + 34], [(x1 + x2) / 2, dy + 22], [ara(x1, x2, 0.78), dy + 34], [x2, su - 8]]);
      const km = [kemer(a - 4, m)].concat(k === 'h' ? [] : [kemer(m, b + 4)]);
      kp += yol(`M${m - 13} ${su - 14}L${m - 18} ${S.h}L${m + 18} ${S.h}L${m + 13} ${su - 14}Z`, { f: mix('muted', 50), s: mix('ink', 60), w: 2 });
      km.forEach((c, j) => { for (let i = 5; i < c.length - 3; i += 6) kp += yol(`M${n1(c[i][0])} ${n1(c[i][1])}V${dy}`, { s: mix('ink', 50), w: 2.4 }); kp += boru(c, mix(j ? 'crit' : 'basic', 78), 8); });
      kp += dik(a - 12, dy - 1, bit - a + (k === 'h' ? 0 : 24) + (k === 'h' ? 8 : 0), 10, { f: mix('muted', 45), s: mix('ink', 65), w: 1.6, r: 2 });
      for (let x = a; x < bit - 4; x += 15) kp += yol(`M${n1(x)} ${dy}v8`, { s: mix('ink', 55), w: 1.3 });
      if (k === 'h') kp += yol(`M${bit + 8} ${dy - 3}l-7 5l6 4l-8 6l14 2v-18z`, { f: R('paper') }) + yol(`M${bit + 1} ${dy + 14}l5 12l6 -3z`, { f: mix('muted', 50), s: mix('ink', 60) });
      kp += oksi(m, su - 22, D ? 20 : 25, 'b');
      s += `<g style="opacity:${bop}">${kp}</g>`;
      /* karşı kıyı */
      const hx = W * 0.885;
      if (k === 'k') {
        s += yol(`M${hx} ${dy + 4}V${dy - 112}`, { s: mix('accent', 55, 'ink'), w: 6 });
        const tab = (y, yz, r) => { const w = D ? 98 : 112, x = D ? W - w - 3 : hx - w / 2 - 2; return dik(x, y, w, 27, { f: mix(r, 26), s: R(r), w: 2, r: 5 }) + S.t(x + w / 2, y + 18, yz, { a: 'middle', c: 'b k' }); };
        s += tab(dy - 116, 'recuperación', 'ok') + tab(dy - 80, 'tratamiento avanzado', 'accent') + S.t(hed, dy - 92, D ? 'valoración' : 'valoración en curso', { a: 'middle', c: 'k m' });
      } else if (k === 'i') {
        s += simge(hx - (D ? 36 : 44), 4, D ? 0.17 : 0.2, {}) + grp(hx - (D ? 36 : 44), 4, D ? 0.17 : 0.2, yol(AC_SAG, { f: mix('crit', 30), s: R('crit'), w: 8 }) + yol(AC_SOL, { f: mix('crit', 30), s: R('crit'), w: 8 }) + yol(KALP_DIS, { f: R('crit'), s: mix('crit', 70, 'ink'), w: 6 })) + S.t(D ? W - 70 : hx - 60, D ? 22 : 40, D ? '' : ['corazón y', 'pulmón propios'], { a: 'end', c: 'b k', renk: 'ok' });
      } else if (k === 't') {
        const vx = D ? W - 92 : hx - 70, vy = D ? 58 : 68; /* VAD: disk pompa + çıkış grefti + denetleyici; organ nakil kutusu */
        s += boru(egri([[vx - 4, vy + 14], [vx - 4, vy - 16], [vx + 14, vy - 30], [vx + 24, vy - 22]]), mix('paper', 70, 'muted'), 8) + oval(vx, vy + 20, 17, 13, { f: mix('muted', 45), s: mix('ink', 70), w: 2.4 }) + oval(vx, vy + 18, 10, 7, { f: mix('muted', 20), s: mix('ink', 50) }) + yol(`M${vx + 15} ${vy + 26}q14 10 4 26`, { s: mix('ink', 75), w: 2.5 }) + dik(vx + 5, vy + 50, 24, 15, { f: mix('ink', 60), s: mix('ink', 85), r: 3 }) + dik(vx + 9, vy + 54, 10, 5, { f: R('ok'), r: 1 });
        const kx = D ? W - 50 : hx - 4, ky = D ? 46 : 54; s += dik(kx, ky + 10, 46, 38, { f: mix('basic', 45), s: mix('basic', 80, 'ink'), w: 2, r: 5 }) + dik(kx - 3, ky + 2, 52, 11, { f: R('paper'), s: mix('basic', 80, 'ink'), w: 2, r: 4 }) + yol(`M${kx + 10} ${ky + 2}q13 -15 26 0`, { s: mix('ink', 60), w: 3 }) + grp(kx - 14, ky - 8, 0.15, yol(KALP_DIS, { f: R('crit'), s: R('paper'), w: 12 }));
        s += S.t(D ? W - 4 : hx - 12, D ? 22 : 18, D ? 'DAV / trasplante' : 'DAV o trasplante', { a: D ? 'end' : 'middle', c: 'b k', renk: 'accent' });
      } else s += S.t(W - 8, dy - 40, ['sin otra', 'orilla'], { a: 'end', c: 'b k', renk: 'crit' });
      s += yatak(bx, dy - 1) + S.t(6, D ? dy - 108 : dy - 84, D ? ['Fallo', 'grave'] : 'Fallo grave', { c: 'k' });
      const ey = S.h - 12; s += `<g style="paint-order:stroke;stroke:${R('paper')};stroke-width:4px;stroke-linejoin:round">${S.t(m, ey, 'puente = ECMO', { a: 'middle', c: 'b k' })}</g>`;
      return s;
    },
    metin: (p) => ({
      k: '<b>Puente a la decisión:</b> se inicia con urgencia sin valorar la posibilidad de recuperación ni la candidatura a un tratamiento avanzado. Al terminar la valoración, el puente cambia de nombre; elija un resultado más abajo.',
      i: '<b>Puente a la recuperación:</b> se cree que el órgano que falla puede salvarse. El paciente cruza con su propio corazón y pulmón, y el soporte termina.',
      t: '<b>Puente al tratamiento avanzado a largo plazo:</b> se inicia una vez aceptada la idoneidad para un dispositivo de asistencia ventricular (DAV) o para trasplante.',
      h: '<b>Puente a ninguna parte:</b> durante el soporte iniciado como puente a la decisión, la recuperación y el tratamiento avanzado parecen improbables. La decisión de retirar el soporte puede ser devastadora; por eso el destino se discute pronto.'
    })[p.k] + K('1139')
  });

  /* ========== 13–14 · RESP ve SAVE ========== */
  function skor(el, c) {
    /* c: {ad, kont, pay:(p)=>[[ad,puan]], sabit, bant:[[alt,üst,sınıf,sağkalım]], uc:[min,max], eks:[a,b], isaret:[...], src, not} */
    const top = (p) => c.pay(p).reduce((a, x) => a + x[1], 0), bul = (n) => c.bant.find((b) => n > b[0] && n < b[1]);
    const RK = { I: 'ok', II: 'clin', III: 'accent', IV: 'warn', V: 'crit' };
    return panel(el, {
      baslik: c.ad + ' · calculadora de puntuación', vb: [640, 300], vbDar: [360, 470], kontrol: c.kont,
      ciz: (S, p) => {
        const D = S.dar, n = top(p), [, , sn, sg] = bul(n), gx = D ? 14 : 18, gw = D ? 332 : 408, [e1, e2] = c.eks, X = (v) => gx + (gw * (v - e1)) / (e2 - e1), by = D ? 92 : 96, bh = 34;
        let s = '';
        c.bant.forEach(([a, b, k, q]) => { const x1 = X(Math.max(a, c.uc[0] - 0.5)), x2 = X(Math.min(b, c.uc[1] + 0.5)), on = k === sn; s += dik(x1 + 1, by, x2 - x1 - 2, bh, { f: mix(RK[k], on ? 78 : 26), s: on ? R('ink') : 'none', w: 2, r: 4 }) + S.t((x1 + x2) / 2, by + 22, k, { a: 'middle', c: 'b k', renk: on ? 'paper' : 'ink' }); });
        /* ibre */
        const nx = X(n); s += yol(`M${n1(nx)} ${by - 3}l-8 -13h16z`, { f: R('ink') });
        const ry = by - 46, rx = kis(nx, gx + 24, gx + gw - 24); s += dik(rx - 24, ry, 48, 28, { f: R('ink'), r: 8 }) + S.t(rx, ry + 20, tr(n), { a: 'middle', c: 'b', renk: 'paper' });
        c.isaret.forEach((v) => { s += yol(`M${n1(X(v))} ${by + bh + 2}v6`, { s: R('muted'), w: 1.5 }) + S.t(X(v), by + bh + 24, tr(v), { a: 'middle', c: 'k m' }); });
        /* katkılar: artılar sağa, eksiler sola yığılır */
        const ky = by + bh + (D ? 64 : 62), kh = 26; let art = 0, eks = 0;
        c.pay(p).forEach(([, v]) => {
          if (!v) return; const a = v > 0 ? art : eks + v, w = Math.abs(v); if (v > 0) art += v; else eks += v;
          s += dik(X(a) + 0.8, ky, X(a + w) - X(a) - 1.6, kh, { f: mix(v > 0 ? 'ok' : 'crit', 75), r: 3 }); if (X(a + w) - X(a) > (D ? 25 : 20)) s += S.t(X(a + w / 2), ky + 18, isaret(v), { a: 'middle', c: 'b k', renk: 'paper' });
        });
        s += yol(`M${n1(X(0))} ${ky - 8}V${ky + kh + 8}`, { s: R('ink'), w: 2.4 }) + S.t(X(0) - 8, ky + kh + 24, '← reduce', { a: 'end', c: 'k', renk: 'crit' }) + S.t(X(0) + 8, ky + kh + 24, D ? 'aumenta →' : 'aumenta →', { c: 'k', renk: 'ok' });
        /* sağkalım alanı */
        const h = D ? 15 : 17, ax = D ? 14 : 456, ay = D ? 284 : 82;
        s += yuzluk(ax, ay, h, (i) => (i < sg ? R(RK[sn]) : null));
        s += D ? S.t(184, 318, 'Supervivencia hospitalaria', { c: 'k' }) + S.t(184, 346, sg + '\x25', { c: 'b', renk: RK[sn] }) + S.t(184, 378, 'Clase de riesgo ' + sn, { c: 'b k' }) + S.t(184, 402, 'cada punto 1%', { c: 'k m' })
          : S.t(ax, 30, 'Supervivencia hospitalaria', { c: 'k' }) + S.t(ax, 58, `${sg}% · clase ${sn}`, { c: 'b', renk: RK[sn] }) + S.t(ax, ay + h * 10 + 22, 'cada punto 1%', { c: 'k m' });
        return s;
      },
      metin: (p) => { const n = top(p), b = bul(n), L = c.pay(p).filter((x) => x[1]).map((x) => `${x[0]} ${isaret(x[1])}`); return `<b>${c.ad} ${tr(n)} → clase ${b[2]}, supervivencia hospitalaria ${b[3]}%.</b> ${L.length ? 'Contribuciones: ' + L.join(', ') + '. ' : 'No hay contribuciones distintas de cero. '}${c.not || ''}` + c.src; }
    });
  }
  const sg = (id, ad, liste, deger) => ({ tip: 'seg', id, ad, liste, deger, yer: 'alt' });
  const ch = (id, ad, deger) => ({ tip: 'chk', id, ad, deger: !!deger });
  VIZ.yb06a_resp = (el) => {
    const PU = { ya: { a: 0, b: -2, c: -3 }, mv: { a: 3, b: 1, c: 0 }, ta: { as: 11, ap: 5, vi: 3, ba: 3, tr: 3, di: 1, kr: 0 } };
    const TA = { as: 'asma', ap: 'neumonía por aspiración', vi: 'neumonía viral', ba: 'neumonía bacteriana', tr: 'traumatismo y quemadura', di: 'otro diagnóstico respiratorio agudo', kr: 'no respiratorio/crónico' };
    const CK = [['im', 'Inmunodeficiencia', -2], ['ms', 'Disfunción del SNC', -7], ['en', 'Infección aguda no pulmonar', -3], ['nm', 'Bloqueante neuromuscular', 1], ['no', 'Óxido nítrico', -1], ['bi', 'Infusión de bicarbonato', -2], ['ar', 'Parada cardiaca', -2], ['co', 'PaCO₂ ≥75 mmHg', -1], ['pi', 'Presión inspiratoria pico ≥42 cmH₂O', -1]];
    return skor(el, {
      ad: 'RESP', uc: [-22, 15], eks: [-22.5, 15.5], isaret: [-22, -10, 0, 10, 15], src: K('1140'),
      bant: [[-99, -5.5, 'V', 18], [-5.5, -1.5, 'IV', 33], [-1.5, 2.5, 'III', 57], [2.5, 5.5, 'II', 76], [5.5, 99, 'I', 92]],
      kont: [sg('ya', 'Edad', [['a', '18–49'], ['b', '50–59'], ['c', '≥60']]), sg('mv', 'Ventilación mecánica previa a la ECMO', [['a', '<48 h'], ['b', '48 h–7 días'], ['c', '>7 días']], 'b'), sg('ta', 'Diagnóstico respiratorio agudo (una sola opción)', [['as', 'Asma'], ['ap', 'Neumonía por aspiración'], ['vi', 'Neumonía viral'], ['ba', 'Neumonía bacteriana'], ['tr', 'Traumatismo/quemadura'], ['di', 'Otro agudo'], ['kr', 'No respiratorio/crónico']], 'vi')].concat(CK.map(([id, ad]) => ch(id, ad, id === 'nm' || id === 'co'))),
      pay: (p) => [['edad', PU.ya[p.ya]], ['duración de la ventilación', PU.mv[p.mv]], [TA[p.ta], PU.ta[p.ta]]].concat(CK.map(([id, ad, v]) => [ad.replace(/^(İ|N|A|B|K|T)(?=[a-zçğıöşü])/, (m) => m.toLocaleLowerCase('es')), p[id] ? v : 0]))
    });
  };
  VIZ.yb06a_save = (el) => {
    const PU = { ya: { a: 7, b: 4, c: 3, d: 0 }, ki: { a: 1, b: 2, c: 0 }, et: { a: 0, b: -2, c: -4 } };
    const CK = [['mi', 'Miocarditis', 3], ['vt', 'TV/FV refractaria', 2], ['na', 'Tras trasplante de corazón o pulmón', 3], ['kh', 'Cardiopatía congénita', -3], ['dt', 'Otro diagnóstico', 0], ['kc', 'Insuficiencia hepática', -3], ['ms', 'Disfunción del SNC', -3], ['ab', 'Insuficiencia renal aguda', -3], ['kb', 'Insuficiencia renal crónica', -6], ['pi', 'Presión inspiratoria pico ≤20 cmH₂O', 3], ['ar', 'Parada cardiaca previa a la ECMO', -2], ['di', 'Presión diastólica ≥40 mmHg', 3], ['nb', 'Presión de pulso ≤20 mmHg', -2], ['hc', 'HCO₃⁻ ≤15 mmol/L', -3]];
    return skor(el, {
      ad: 'SAVE', uc: [-35, 17], eks: [-35.5, 23.5], isaret: [-35, -20, -10, 0, 10, 17], src: K('1141'),
      bant: [[-99, -9.5, 'V', 18], [-9.5, -4.5, 'IV', 30], [-4.5, 0.5, 'III', 42], [0.5, 5.5, 'II', 58], [5.5, 99, 'I', 75]],
      not: '65 kg corresponde al grupo de 65–89 kg (nota del Atlas). Para las presiones y el bicarbonato, use los peores valores de las 6 h previas a la canulación, como indica el libro. ',
      kont: [sg('ya', 'Edad', [['a', '18–38'], ['b', '39–52'], ['c', '53–62'], ['d', '≥63']], 'b'), sg('ki', 'Peso (kg)', [['a', '<65'], ['b', '65–89'], ['c', '≥90']], 'b'), sg('et', 'Intubación previa a la ECMO (h)', [['a', '≤10'], ['b', '11–29'], ['c', '≥30']])].concat(CK.map(([id, ad]) => ch(id, ad, id === 'mi'))),
      pay: (p) => [['constante', -6], ['edad', PU.ya[p.ya]], ['peso', PU.ki[p.ki]], ['intubación', PU.et[p.et]]].concat(CK.map(([id, ad, v]) => [ad.replace(/^(M|R|K|A|T|D|N)(?=[a-zçğıöşü])/, (m) => m.toLocaleLowerCase('es')), p[id] ? v : 0]))
    });
  };
})();
