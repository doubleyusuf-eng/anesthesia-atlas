(function () {
  'use strict';
  const VIZ = window.VIZ;
  const { ticker, RM } = window.VIZ_YARDIM;
  const K = (s) => `[[K8 C2 s. ${s}]]`;
  const f = (v) => (Math.round(+v * 10) / 10).toString();
  const vir = (v, n = 1) => (+v).toFixed(n).replace('.', ',');
  const { lerp, clamp, boyunca } = window.SEKIL.yardim(false);
  const yum = (v, a, b) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

  /* ---------- renk ve geometri ---------- */
  const R = (ad) => `var(--${{ basic: 'c-basic', clin: 'c-clin' }[ad] || ad})`;
  const M = (a, n, b = 'var(--paper)') => `color-mix(in srgb,${a} ${f(n)}%,${b})`;
  const KAN = M(R('crit'), 68), KANK = M(R('crit'), 72, 'black'), VEN = M(R('basic'), 58), VENK = M(R('basic'), 74, 'black');
  const HIGH = 'color-mix(in srgb,white 34%,transparent)';
  const DOKU = M(R('crit'), 52, R('warn'));
  const CIZGI = M(R('crit'), 45, 'var(--ink)');
  const KEMIK = M(R('warn'), 24, M('var(--muted)', 16)), KEMIKK = M(R('warn'), 34, 'var(--muted)');
  const GOVDE = M('var(--muted)', 22), KOYU = M('var(--muted)', 55);
  const EKR = 'color-mix(in srgb,var(--c-basic) 13%,black)', EKY = (ad) => M(R(ad), 58, 'white'), BEYAZ = M('white', 88, 'black');
  const SAFRA = M(R('ok'), 62, R('warn')), SU = M(R('basic'), 30);

  const P = (d, dolgu = 'none', ciz = 'none', w = 1.4, x = '') => `<path d="${d}" style="fill:${dolgu};stroke:${ciz};stroke-width:${w};${x}"/>`;
  const C = (x, y, r, dolgu, ciz = 'none', w = 1.2, st = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(0, r))}" style="fill:${dolgu};stroke:${ciz};stroke-width:${w};${st}"/>`;
  const E = (x, y, a, b, dolgu, ciz = 'none', w = 1.2, r = 0, st = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(Math.max(0, a))}" ry="${f(Math.max(0, b))}" style="fill:${dolgu};stroke:${ciz};stroke-width:${w};${st}"${r ? ` transform="rotate(${f(r)} ${f(x)} ${f(y)})"` : ''}/>`;
  const Q = (x, y, w, h, r, dolgu, ciz = 'none', sw = 1.4, st = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0, w))}" height="${f(Math.max(0, h))}" rx="${r}" style="fill:${dolgu};stroke:${ciz};stroke-width:${sw};${st}"/>`;
  const G = (x, y, ic, s = 1, r = 0, op = 1) => `<g transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${s !== 1 ? ` scale(${(+s).toFixed(3)})` : ''}"${op < 1 ? ` opacity="${op.toFixed(2)}"` : ''}>${ic}</g>`;
  const Y = (ic) => `<g class="yb08-y">${ic}</g>`;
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
  const dd = (p, kapali) => 'M' + p.map((q) => f(q[0]) + ' ' + f(q[1])).join('L') + (kapali ? 'Z' : '');
  const egri = (p, kapali) => dd(ornek(p, 8, kapali), kapali);
  /* iki kenarlı boru: koyu kenar, açık gövde, ışık çizgisi */
  const boru = (p, w, dolgu, kenar, uc = 'butt') => {
    const d = Array.isArray(p) ? egri(p) : p, c = `stroke-linecap:${uc}`;
    return P(d, 'none', kenar, w + 2.6, c) + P(d, 'none', dolgu, w, c) + P(d, 'none', HIGH, Math.max(1, w * 0.22), c);
  };
  const akar = (p, t, o = {}) => {
    const q = ornek(p, 8), n = o.n || 5; let s = '';
    for (let k = 0; k < n; k++) {
      const u = RM ? (k + 0.5) / n : (((t * (o.hiz || 0.3) + k / n) % 1) + 1) % 1, c = boyunca(q, u);
      s += E(c[0], c[1], o.r || 4, (o.r || 4) * (o.yassi || 0.78), o.renk || KAN, o.kenar || KANK, 0.8);
    }
    return s;
  };
  const yay = (x, y, r, a, b) => `M${f(x + r * Math.cos(a))} ${f(y + r * Math.sin(a))}A${f(r)} ${f(r)} 0 ${b - a > Math.PI ? 1 : 0} 1 ${f(x + r * Math.cos(b))} ${f(y + r * Math.sin(b))}`;
  const damla = (x, y, r, dolgu, ciz = 'none') => P(`M${f(x)} ${f(y - r * 1.7)}C${f(x + r * 0.4)} ${f(y - r * 0.8)} ${f(x + r)} ${f(y - r * 0.3)} ${f(x + r)} ${f(y + r * 0.2)}A${f(r)} ${f(r)} 0 0 1 ${f(x - r)} ${f(y + r * 0.2)}C${f(x - r)} ${f(y - r * 0.3)} ${f(x - r * 0.4)} ${f(y - r * 0.8)} ${f(x)} ${f(y - r * 1.7)}Z`, dolgu, ciz, 0.8);

  /* ---------- organlar (merkez 0,0; boy ≈ 100) ---------- */
  const BOB = 'M4 -52C30 -54 42 -32 34 -16C28 -6 27 6 33 16C42 34 30 54 4 52C-26 50 -40 26 -40 0C-40 -28 -24 -50 4 -52Z';
  function bobrek(o = {}) {
    const d = o.renk || DOKU;
    if (!o.kesit) return boru([[26, -8], [48, -10], [62, -10]], 7, KAN, KANK) + boru([[27, 2], [48, 3], [62, 3]], 9, VEN, VENK) + boru([[24, 14], [40, 24], [42, 52], [40, 74]], 5, M(R('warn'), 38), KEMIKK) + P(BOB, d, CIZGI, 1.8) + P('M-28 -24C-22 -38 -10 -45 4 -45', 'none', HIGH, 5);
    let s = P(BOB, d, CIZGI, 2) + P('M4 -44C24 -46 33 -30 27 -16C20 -6 20 6 26 16C33 30 24 45 4 44C-20 42 -32 22 -32 0C-32 -24 -18 -42 4 -44Z', M(d, 55), 'none');
    for (let k = 0; k < 8; k++) {
      const a = (92 + k * 25.2) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), tx = -Math.sin(a), ty = Math.cos(a);
      const bx = 4 + ca * 31, by = sa * 40, ux = 6 + ca * 14, uy = sa * 19;
      s += P(`M${f(bx + tx * 8)} ${f(by + ty * 8)}Q${f(bx + ca * 4)} ${f(by + sa * 4)} ${f(bx - tx * 8)} ${f(by - ty * 8)}L${f(ux)} ${f(uy)}Z`, M(d, 78, R('crit')), CIZGI, 0.9);
    }
    const su = o.idrar ? M(R('warn'), 62) : M(R('warn'), 24);
    for (let k = 0; k < 8; k++) { const a = (92 + k * 25.2) * Math.PI / 180; s += P(`M${f(6 + Math.cos(a) * 13)} ${f(Math.sin(a) * 18)}Q${f(8 + Math.cos(a) * 5)} ${f(Math.sin(a) * 8)} 14 2`, 'none', su, 4.5); }
    s += P('M8 -12C18 -10 30 -2 38 8C44 18 44 40 43 78L36 78C36 46 36 28 28 20C20 16 12 14 8 12Z', su, KEMIKK, 1.2);
    return s;
  }
  const LUR = ['M-6 -64C-22 -62 -36 -40 -42 -8C-28 -4 -14 -2 -3 -2C4 -8 4 -20 4 -34C4 -52 2 -64 -6 -64Z',
    'M-42 -8C-28 -4 -14 -2 -3 -2C3 10 5 30 2 50C-14 42 -32 28 -45 14C-44 4 -43 -2 -42 -8Z',
    'M-45 14C-32 28 -14 42 2 50C1 56 -4 59 -8 57C-22 50 -38 56 -50 66C-51 48 -49 30 -45 14Z'];
  const LUL = ['M6 -64C22 -62 36 -40 42 -8C44 2 45 8 46 16C38 28 30 38 18 47C13 42 20 30 10 18C-2 10 -4 -6 -4 -30C-4 -50 -2 -64 6 -64Z',
    'M46 16C38 28 30 38 18 47C14 50 12 54 10 58C22 50 38 56 50 66C51 48 49 30 46 16Z'];
  const AKC = M(R('crit'), 30), AKCK = M(R('crit'), 55, 'var(--ink)');
  function akciger(yan, o = {}) {
    const L = yan === 'sag' ? LUR : LUL, m = yan === 'sag' ? -1 : 1;
    let s = L.map((d, k) => (o.yok && o.yok.includes(k) ? (o.iz ? P(d, 'none', 'var(--muted)', 1.4, 'stroke-dasharray:5 4') : '') : P(d, o.vurgu === k ? M(R('accent'), 55) : o.renk || AKC, AKCK, o.vurgu === k ? 2.2 : 1.3))).join('');
    const dal = [[[2 * m, -4], [16 * m, -22], [20 * m, -42]], [[2 * m, -4], [22 * m, -8], [33 * m, -12]], [[2 * m, -4], [16 * m, 14], [36 * m, 40]], [[16 * m, 14], [20 * m, 30], [22 * m, 42]], [[16 * m, -22], [28 * m, -26], [32 * m, -30]], [[22 * m, 20], [34 * m, 20], [40 * m, 22]]];
    if (!o.dalsiz) s += dal.map((p, i) => P(egri(p), 'none', M('var(--paper)', 80, AKCK), i < 3 ? 2.6 : 1.5, 'opacity:.75')).join('');
    return s;
  }
  const KLP = 'M-8 -30C-30 -32 -44 -12 -40 12C-37 32 -14 42 8 50C28 56 44 48 42 28C40 6 28 -20 14 -30Z';
  function kalp(o = {}) {
    const d = o.renk || M(R('crit'), 58);
    return boru([[-24, -20], [-25, -40], [-25, -58]], 11, VEN, VENK) + boru([[-6, -24], [-8, -48], [6, -62], [24, -56], [28, -40]], 13, KAN, KANK) + boru([[10, -22], [8, -40], [-6, -50]], 12, VEN, VENK)
      + P(KLP, d, CIZGI, 2) + P('M-40 4C-42 -18 -28 -32 -12 -30C-22 -18 -26 -2 -24 14C-30 16 -38 14 -40 4Z', M(d, 74), CIZGI, 1.1)
      + P('M12 -28C20 -8 28 18 33 46', 'none', KANK, 2.4) + P('M18 -10C8 0 2 10 0 24M25 14C34 18 38 24 40 30M22 4C14 14 12 24 12 34', 'none', KANK, 1.3) + P('M-22 22C-12 30 0 34 10 38', 'none', HIGH, 4);
  }
  const KCG = 'M-72 2C-74 -26 -44 -42 -8 -42C28 -42 58 -40 76 -28C72 -8 40 12 12 24C-14 36 -44 46 -58 38C-68 30 -71 16 -72 2Z';
  const karac = (o = {}) => E(6, 28, 8, 15, SAFRA, M(SAFRA, 70, 'black'), 1.2, 18) + P(KCG, o.renk || M(R('crit'), 62, R('warn')), CIZGI, 1.8) + P('M22 -41C18 -20 14 2 12 22', 'none', M(R('warn'), 45), 2.2) + P('M-58 -8C-54 -26 -34 -34 -12 -35', 'none', HIGH, 5);

  /* iki ayrı ayarlı görünüm arasında geçen sarmalayıcı */
  function gorunum(el, liste) {
    el.innerHTML = `<div class="seg yb08-gor" role="group" aria-label="Vista">${liste.map((v, i) => `<button type="button" data-v="${i}" aria-pressed="${i === 0}">${v.ad}</button>`).join('')}</div><div class="yb08-ic"></div>`;
    let dur = () => {};
    const ac = (i) => { dur(); const b = document.createElement('div'); el.querySelector('.yb08-ic').replaceChildren(b); dur = window.SEKIL.sahne(b, liste[i].cfg) || (() => {}); };
    el.querySelector('.yb08-gor').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b) return; el.querySelectorAll('[data-v]').forEach((z) => z.setAttribute('aria-pressed', z === b)); ac(+b.dataset.v); });
    ac(0);
    return () => dur();
  }
  const ara = (v, x) => { if (x <= v[0][0]) return v[0][1]; for (let i = 1; i < v.length; i++) if (x <= v[i][0]) return lerp(v[i - 1][1], v[i][1], (x - v[i - 1][0]) / (v[i][0] - v[i - 1][0])); return v[v.length - 1][1]; };
  const bin = (v) => `${Math.round(v * 10) * 100}`.replace(/\B(?=(\d{3})+$)/g, '.');

  /* ================= 1. Donör havuzu ================= */
  const LIS = [[1991, 23.198], [1993, 33], [1995, 44], [1997, 56], [1999, 70], [2001, 80], [2003, 84], [2005, 91], [2007, 98], [2009, 105], [2011, 113], [2013, 122], [2015, 119.362]];
  const NAK = [[1991, 15.756], [1995, 19], [1999, 22], [2003, 25], [2006, 29], [2010, 28.5], [2013, 29], [2015, 33.612]];
  const DON = [[1991, 6.953], [1995, 9], [2000, 12], [2005, 14.5], [2010, 14.5], [2013, 14.3], [2015, 15.947]];
  const DY = [2005, 2006, 2008, 2010, 2012, 2014, 2015, 2016], dv = (a) => DY.map((y, i) => [y, a[i]]);
  const TOP = dv([7.6, 8.05, 8, 7.95, 8.15, 8.6, 9.1, 10]), BOD = dv([7.05, 7.4, 7.15, 7, 7.05, 7.3, 7.6, 8.3]), KOD = dv([0.55, 0.65, 0.85, 0.95, 1.1, 1.3, 1.5, 1.7]);
  const eksen = (S, x0, x1, ymax, xt, yt) => {
    const l = 52, r = 14, u = 24, b = S.h - 44, X = (v) => l + (v - x0) / (x1 - x0) * (S.w - l - r), Yy = (v) => b - v / ymax * (b - u);
    let s = yt.map((v) => `<line x1="${l}" x2="${S.w - r}" y1="${f(Yy(v))}" y2="${f(Yy(v))}" class="sk-izgara"/>` + S.t(l - 7, Yy(v) + 5, v, { a: 'end', c: 'k m' })).join('');
    s += xt.map((v) => S.t(X(v), b + 18, v, { a: v === x1 ? 'end' : 'middle', c: 'k m' })).join('') + P(`M${l} ${u}V${b}H${S.w - r}`, 'none', 'var(--ink)', 1.6);
    s += S.t(16, (u + b) / 2, 'Miles', { a: 'middle', c: 'k m', r: -90 }) + S.t((l + S.w) / 2, S.h - 6, 'Año', { a: 'middle', c: 'k m' });
    return { s, X, Y: Yy, b, u };
  };
  VIZ.yb08_havuz = (el) => gorunum(el, [
    { ad: 'Brecha (1991–2015)', cfg: { baslik: 'Pacientes en lista de espera, trasplantes y donantes', vb: [640, 340], vbDar: [360, 360],
      param: [{ id: 'y', ad: 'Año', min: 1991, max: 2015, adim: 1, deger: 2013 }],
      ciz: (S, t, p) => {
        const A = eksen(S, 1991, 2015, 140, S.dar ? [1991, 2000, 2010, 2015] : [1991, 1995, 2000, 2005, 2010, 2015], [0, 20, 40, 60, 80, 100, 120, 140]), px = (v) => v.map(([x, y]) => [A.X(x), A.Y(y)]);
        const l = ara(LIS, p.y), n = ara(NAK, p.y), d = ara(DON, p.y), x = A.X(p.y);
        let s = A.s + P(dd(px(LIS).concat(px(NAK).reverse()), true), M(R('crit'), 18), 'none');
        s += P(dd(px(NAK).concat([[A.X(2015), A.b], [A.X(1991), A.b]]), true), M(R('accent'), 22), 'none');
        s += S.cizgi(px(LIS), { renk: 'crit', w: 3.4 }) + S.cizgi(px(NAK), { renk: 'accent', w: 3.4 }) + S.cizgi(px(DON), { renk: 'ok', w: 3.4 });
        s += S.t(A.X(2001.6), A.Y(52), 'Brecha', { a: 'middle', c: 'b', renk: 'crit' });
        s += S.t(A.X(1996.4), A.Y(S.dar ? 66 : 64), 'En espera', { a: 'end', c: 'b k', renk: 'crit' }) + S.t(A.X(1997.5), A.Y(26), 'Trasplantes', { a: 'middle', c: 'b k', renk: 'accent-ink' }) + S.t(A.X(1997.5), A.Y(3), 'Donantes', { a: 'middle', c: 'b k', renk: 'ok' });
        s += P(`M${f(A.X(2013))} ${f(A.Y(122) - 8)}l-5 -9h10Z`, R('ok'));
        s += S.cizgi([[x, A.u], [x, A.b]], { renk: 'ink', w: 1.4, kesik: true }) + S.ok([[x, A.Y(n) - 4], [x, A.Y(l) + 5]], { renk: 'crit', w: 2.6, cift: true });
        s += S.t(A.X(1991) + 7, A.Y(23.2) - 12, '23.198', { c: 'k' }) + S.t(A.X(2015) - 4, A.Y(119.4) + 24, '119.362', { a: 'end', c: 'k' }) + S.t(A.X(2015) - 4, A.Y(33.6) - 9, '33.612', { a: 'end', c: 'k' }) + S.t(A.X(2015) - 4, A.Y(15.9) + 18, '15.947', { a: 'end', c: 'k' });
        return s + [[l, 'crit'], [n, 'accent'], [d, 'ok']].map(([v, r]) => C(x, A.Y(v), 5.5, R(r), 'var(--paper)', 2)).join('');
      },
      metin: (p) => { const l = ara(LIS, p.y), n = ara(NAK, p.y), d = ara(DON, p.y), kesin = p.y === 1991 || p.y === 2015;
        return `<b>${p.y}.</b> ${kesin ? 'Valores indicados en el libro' : 'Lectura aproximada'}: ${kesin ? (p.y === 1991 ? '23.198' : '119.362') : bin(Math.round(l))} en espera, ${kesin ? (p.y === 1991 ? '15.756' : '33.612') : bin(Math.round(n))} trasplantes, ${kesin ? (p.y === 1991 ? '6.953' : '15.947') : bin(Math.round(d))} donantes. Por cada trasplante hay en lista unas <b>${vir(l / n)}</b> personas.${p.y >= 2013 ? ' En el periodo 2013–2015 la brecha se estrechó.' : ''} ${K(434)}`; } } },
    { ad: 'Tipo de donante fallecido', cfg: { baslik: 'Donantes en muerte encefálica y tras muerte circulatoria, 2005–2016', vb: [640, 340], vbDar: [360, 360],
      param: [{ id: 'y', ad: 'Año', min: 2005, max: 2016, adim: 1, deger: 2016 }],
      ciz: (S, t, p) => {
        const A = eksen(S, 2005, 2016, 10, S.dar ? [2005, 2010, 2016] : [2005, 2008, 2010, 2012, 2014, 2016], [0, 2, 4, 6, 8, 10]), px = (v) => v.map(([x, y]) => [A.X(x), A.Y(y)]), x = A.X(p.y);
        const al = (v, r) => P(dd(px(v).concat([[A.X(2016), A.b], [A.X(2005), A.b]]), true), r, 'none');
        let s = A.s + al(BOD, M(R('basic'), 18)) + al(KOD, M(R('crit'), 34));
        s += S.cizgi(px(TOP), { renk: 'ink', w: 3 }) + S.cizgi(px(BOD), { renk: 'basic', w: 3.4 }) + S.cizgi(px(KOD), { renk: 'crit', w: 3.4 });
        s += S.t(A.X(2009), A.Y(8.5), 'Total', { a: 'middle', c: 'b k' }) + S.t(A.X(2009), A.Y(6.2), 'Muerte encefálica (DME)', { a: 'middle', c: 'b k', renk: 'basic' }) + S.t(A.X(2009), A.Y(1.5), 'Muerte circulatoria (DMC)', { a: 'middle', c: 'b k', renk: 'crit' });
        s += S.cizgi([[x, A.u], [x, A.b]], { renk: 'ink', w: 1.4, kesik: true });
        return s + [[TOP, 'ink'], [BOD, 'basic'], [KOD, 'crit']].map(([v, r]) => C(x, A.Y(ara(v, p.y)), 5.5, R(r), 'var(--paper)', 2)).join('');
      },
      metin: (p) => `<b>${p.y}, lectura aproximada.</b> Total ${bin(ara(TOP, p.y))}; muerte encefálica ${bin(ara(BOD, p.y))}, muerte circulatoria ${bin(ara(KOD, p.y))}. ${K(436)} ${p.y === 2016 ? `En 2016, más del <b>17%</b> de los donantes fallecidos fueron donantes tras muerte circulatoria. ${K(435)}` : 'En el periodo del gráfico, el número de donantes tras muerte circulatoria aumentó en general. ' + K(436)}` } }
  ]);

  /* ================= 2. İki faz ================= */
  const svr = (z) => (z < 30 ? lerp(0.42, 0.95, yum(z, 8, 30)) : lerp(0.95, 0.1, yum(z, 38, 64)));
  const map = (z, h) => { const b = z < 30 ? lerp(0.45, 0.9, yum(z, 9, 32)) : lerp(0.9, 0.14, yum(z, 40, 66)); return h ? b + 0.2 * yum(z, 62, 78) : b; };
  function kafa(z) {
    const o = yum(z, 2, 42), h = yum(z, 44, 64), doku = M(M(R('crit'), 34), 100 - o * 62, M(R('basic'), 24, 'var(--muted)')), kn = M(doku, 70, 'var(--ink)');
    let s = P('M40 140C26 84 58 20 136 18C214 16 250 74 240 124C234 156 200 184 158 190L116 192L110 152L98 150L72 146Z', M(R('basic'), 22), 'none');
    /* omurga kanalı */
    s += [0, 1, 2].map((k) => Q(80, 202 + k * 27, 30, 21, 5, KEMIK, KEMIKK) + P(`M162 ${206 + k * 27}C176 ${203 + k * 27} 190 ${208 + k * 27} 204 ${214 + k * 27}C196 ${222 + k * 27} 176 ${222 + k * 27} 162 ${220 + k * 27}Z`, KEMIK, KEMIKK)).join('');
    s += Q(114, 188, 44, 92, 4, M(R('basic'), 22), 'none');
    /* beyincik, beyin sapı, omurilik */
    const bsap = 'M118 112C112 124 116 132 110 142C104 154 110 166 119 170C123 182 124 194 124 206L124 278L142 278L142 206C143 188 146 176 150 164C154 146 152 126 148 112Z';
    const om = M(doku, 100 - h * 62);
    s += G(0, h * 13, P(egri([[158, 142], [176, 132], [206, 134], [222, 146], [212, 164], [188, 175], [164, 178], [152, 162]], true), doku, kn, 1.4) + P('M160 158C176 154 194 152 212 150M176 154C186 146 196 142 206 142M180 154C192 162 200 162 208 160', 'none', kn, 1.2) + E(152, 180 + h * 8, 9, 13, doku, kn, 1.2, 8));
    s += G(0, h * 12, P(bsap, om, kn, 1.4) + P('M111 146C118 150 124 152 134 152M112 158C120 160 126 162 134 162', 'none', kn, 1));
    /* beyin yarımküresi (orta hat yüzü) */
    const b = [[60, 120], [56, 92], [76, 60], [118, 40], [168, 42], [208, 66], [222, 100], [210, 124], [186, 130], [158, 120], [128, 126], [96, 131]];
    let g = P(egri(b, true), doku, kn, 1.8);
    g += [[70, 70, 84, 84], [92, 52, 98, 72], [118, 42, 116, 62], [142, 40, 144, 62], [168, 43, 162, 66], [190, 54, 180, 74], [207, 68, 190, 84], [219, 88, 198, 98], [220, 112, 200, 112], [57, 94, 76, 98]].map(([a, c, e, i], k) => P(`M${a} ${c}Q${f((a + e) / 2 + (k % 2 ? 6 : -6))} ${f((c + i) / 2)} ${e} ${i}`, 'none', kn, f(2.6 - o * 1.7))).join('');
    g += P('M88 104C92 78 152 68 180 98', 'none', M('var(--paper)', 74, doku), 9) + P('M96 108C108 88 148 84 168 102C150 108 118 112 96 108Z', M(R('basic'), 40), kn, 1, `opacity:${f(1 - o * 0.7)}`) + E(136, 112, 16, 9, M(doku, 74, 'var(--muted)'), kn, 1);
    s += `<g transform="translate(138 92) scale(${(1 + o * 0.055).toFixed(3)}) translate(-138 -92)">${g}</g>`;
    /* kemik */
    const kb = 'M40 140C26 84 58 20 136 18C214 16 250 74 240 124C234 156 200 184 160 191', tb = 'M40 140L72 146C84 148 92 144 98 151C101 158 108 157 110 152C112 166 113 178 114 191';
    s += P(kb, 'none', KEMIKK, 13.5) + P(tb, 'none', KEMIKK, 11) + P(kb, 'none', KEMIK, 10.5) + P(tb, 'none', KEMIK, 8);
    if (h > 0.05) s += P('M186 190L186 212M180 205L186 213L192 205', 'none', R('crit'), 3, `opacity:${f(h)}`);
    if (o > 0.1 && z < 50) s += [[92, 84, 74, 74], [138, 66, 138, 48], [184, 84, 202, 74]].map(([a, c, e, i]) => P(`M${a} ${c}L${e} ${i}`, 'none', R('crit'), 3, `opacity:${f(o)}`) + C(e, i, 4, R('crit'), 'none', 1, `opacity:${f(o)}`)).join('');
    return s;
  }
  function arteriyol(a, t, hiz, n, w = 250) {
    const r = lerp(5, 33, a), kal = lerp(17, 7, a), KAS = M(R('crit'), 42, R('warn')), kk = M(KAS, 60, 'var(--ink)');
    let s = Q(0, -r - kal, w, kal, 4, KAS, kk) + Q(0, r, w, kal, 4, KAS, kk) + Q(0, -r, w, 2 * r, 0, M(R('crit'), 14), 'none');
    for (let x = 12; x < w - 4; x += 21) s += E(x, -r - kal / 2, 8.5, kal * 0.3, M(KAS, 66), kk, 0.8) + E(x, r + kal / 2, 8.5, kal * 0.3, M(KAS, 66), kk, 0.8) + E(x, -r - kal / 2, 3, 1.6, kk) + E(x, r + kal / 2, 3, 1.6, kk);
    s += P(`M0 ${f(-r)}H${w}M0 ${f(r)}H${w}`, 'none', M(R('warn'), 70), 2);
    for (let k = 0; k < n; k++) { const u = RM ? (k + 0.5) / n : (t * hiz + k / n) % 1; s += E(u * w, Math.sin(k * 2.4) * (r - 5) * 0.8, Math.min(6, r + 1), Math.min(4.4, r * 0.75), KAN, KANK, 0.8); }
    const R0 = r + kal; s += G(w + 52, 0, C(0, 0, R0, KAS, kk, 1.4) + [...Array(12)].map((_, k) => { const q = k * Math.PI / 6; return E(Math.cos(q) * (r + kal / 2), Math.sin(q) * (r + kal / 2), 3, Math.max(3, r * 0.22), M(KAS, 66), kk, 0.7, k * 30); }).join('') + C(0, 0, r, KAN, M(R('warn'), 70), 2) + E(-r * 0.3, -r * 0.35, r * 0.3, r * 0.18, HIGH));
    return s;
  }
  VIZ.yb08_faz = (el) => window.SEKIL.sahne(el, {
    baslik: 'Respuesta circulatoria bifásica en la muerte encefálica', vb: [640, 480], vbDar: [360, 730], hareket: true,
    secenek: { id: 'h', ad: 'Volumen', liste: [{ d: 'yok', ad: 'Sin tratar' }, { d: 'var', ad: 'Con volumen' }] },
    param: [{ id: 'z', ad: 'Tiempo (sin escala)', min: 0, max: 100, adim: 1, deger: 30 }],
    ciz: (S, t, p) => {
      const z = p.z, v = p.h === 'var', a = clamp(1 - svr(z) * 1.06, 0, 1), m = map(z, v), hz = lerp(1.1, 2.5, yum(z, 10, 28)) - yum(z, 45, 64) * 1.3, gc = lerp(0.03, 0.12, yum(z, 10, 28)) - yum(z, 45, 64) * (v ? 0.06 : 0.08);
      const vur = 1 + Math.sin((RM ? 0.2 : t) * hz * 6.28) * gc, dol = v && z > 60 ? 16 : Math.round(lerp(6, 10, a));
      let s = S.dar ? G(60, 2, kafa(z), 0.96) : G(8, 4, kafa(z), 0.98);
      s += G(S.dar ? 12 : 290, S.dar ? 336 : 70, arteriyol(a, t, lerp(0.3, 0.07, a), dol, S.dar ? 232 : 240), 1);
      s += S.t(S.dar ? 12 : 290, S.dar ? 290 : 16, z < 15 ? 'Arteriola' : a < 0.35 ? 'Arteriola: contraída' : a > 0.7 ? 'Arteriola: relajada' : 'Arteriola', { c: 'b k' });
      s += G(S.dar ? 70 : 350, S.dar ? 450 : 205, kalp(), vur * 0.92) + S.t(S.dar ? 130 : 412, S.dar ? 446 : 196, z < 12 ? 'Corazón' : z < 48 ? ['Taquicardia', 'y carga alta'] : ['GC', v && z > 62 ? 'se recupera algo' : 'cae'], { c: 'b k' });
      /* eğri */
      const x0 = 34, x1 = S.w - 12, y0 = S.h - 30, y1 = S.dar ? 540 : 316, X = (q) => lerp(x0, x1, q / 100), Yy = (q) => lerp(y0, y1, q);
      s += Q(X(15), y1 - 8, X(45) - X(15), y0 - y1 + 8, 0, M(R('crit'), 14)) + Q(X(60), y1 - 8, X(100) - X(60), y0 - y1 + 8, 0, M(R('clin'), 14));
      s += S.t(X(30), y1 - 14, 'Fase 1 · tormenta', { a: 'middle', c: 'b k', renk: 'crit' }) + S.t(X(80), y1 - 14, 'Fase 2 · vasoplejía', { a: 'middle', c: 'b k', renk: 'clin' });
      s += P(`M${x0} ${y1 - 8}V${y0}H${x1}`, 'none', 'var(--ink)', 1.6) + S.t(16, (y0 + y1) / 2, 'Nivel', { a: 'middle', c: 'k m', r: -90 }) + S.t((x0 + x1) / 2, S.h - 8, 'Tiempo', { a: 'middle', c: 'k m' });
      const cz = (fn) => [...Array(101)].map((_, k) => [X(k), Yy(fn(k))]);
      if (v) s += S.cizgi(cz((k) => map(k, false)), { renk: 'crit', w: 1.6, kesik: true });
      s += S.cizgi(cz(svr), { renk: 'accent', w: 3.2 }) + S.cizgi(cz((k) => map(k, v)), { renk: 'crit', w: 3.2 });
      s += S.t(X(99), Yy(0.62), 'Resist. vascular', { a: 'end', c: 'b k', renk: 'accent-ink' }) + S.t(X(99), Yy(0.46), 'Presión arterial', { a: 'end', c: 'b k', renk: 'crit' });
      return s + S.cizgi([[X(z), y1 - 8], [X(z), y0]], { renk: 'ink', w: 1.4, kesik: true }) + C(X(z), Yy(svr(z)), 5.5, R('accent'), 'var(--paper)', 2) + C(X(z), Yy(m), 5.5, R('crit'), 'var(--paper)', 2);
    },
    metin: (p) => (p.z < 15 ? `<b>La presión intracraneal aumenta.</b> La primera fase se asocia a la isquemia de regiones cerebrales y al aumento de la presión intracraneal. ${K(435)}`
      : p.z < 45 ? `<b>Tormenta de catecolaminas.</b> Vasoconstricción intensa, taquicardia e isquemia visceral; puede haber lesión miocárdica aguda. Frecuencia de hipertensión: 80–90%. ${K('434–435')}`
        : p.z < 60 ? `<b>Transición.</b> La herniación cerebral y la isquemia medular interrumpen la actividad simpática eferente. ${K(435)}`
          : p.h === 'var' ? `<b>Vasoplejía, con volumen.</b> El lecho vascular se llena y la presión sube en parte. Un volumen intravascular adecuado es probablemente el tratamiento más eficaz de la vasoplejía. ${K(437)}`
            : `<b>Vasoplejía.</b> Caen el tono simpático y el GC; el cuadro es profundo y sostenido. Frecuencia de hipotensión: 80–90%. Pruebe la opción «Con volumen». ${K('434–435')}`)
  });

  /* ================= 3. Organ haritası (resim) ================= */
  VIZ.yb08_harita = (el) => window.SEKIL.cizim(el, { baslik: 'Efectos de la muerte encefálica en los órganos del donante',
    giris: `Toque un órgano: se explica la huella que deja en él la muerte encefálica. ${K('434–435')}`,
    gorunumler: [{ ad: 'Órganos', resim: '../img/yogun/08-donor-harita.webp', en: 1024, boy: 1536, noktalar: [
      { x: 755, y: 131, ad: 'Hipotálamo', metin: `Se pierde el control de la temperatura: primero puede haber hiperpirexia y después llega la hipotermia. ${K(435)}` },
      { x: 800, y: 351, ad: 'Neurohipófisis', metin: `La deficiencia de hormona antidiurética puede causar diabetes insípida central. La frecuencia es del 45–80% en la tabla y de hasta el 90% en el texto. ${K('434–435')}` },
      { x: 707, y: 350, ad: 'Adenohipófisis', metin: `Pueden disminuir los niveles de ACTH, TSH y hormona del crecimiento, así como los de las hormonas tiroideas; el cuadro tiroideo puede parecerse al síndrome del enfermo eutiroideo. ${K(435)}` },
      { x: 575, y: 817, ad: 'Corazón', metin: `La tormenta puede lesionar el miocardio; en el 40% de los donantes considerados para donación cardiaca se observa disfunción en la ecocardiografía. ${K(435)}` },
      { x: 382, y: 688, ad: 'Pulmón', metin: `La sangre se desplaza a la circulación pulmonar y hay fuga capilar e infiltración de neutrófilos; frecuencia de edema pulmonar: 10–20%. ${K('434–435')}` },
      { x: 510, y: 1224, ad: 'Lecho vascular', metin: `A la vasoconstricción intensa le sigue una vasodilatación periférica intensa (vasoplejía). ${K(435)}` },
      { x: 546, y: 1040, ad: 'Páncreas', metin: `Baja la insulina y aumenta la resistencia a la insulina: la hiperglucemia es frecuente. ${K('434–435')}` },
      { x: 655, y: 1115, ad: 'Riñón', metin: `La diabetes insípida y la hipovolemia reducen la perfusión; si no se corrigen, la viabilidad del injerto está amenazada. ${K(435)}` },
      { x: 367, y: 940, ad: 'Hígado', metin: `Un sodio del donante &gt;155 mmol/L se asocia a mal resultado del trasplante hepático. ${K(438)}` },
      { x: 295, y: 87, ad: 'Tejido cerebral', metin: `Cuando se lesiona, puede liberar tromboplastina tisular a la circulación; frecuencia de coagulación intravascular diseminada: 30–55%. ${K('434–435')}` }
    ] }] });

  /* ================= 4. Sıvı dengesi ================= */
  const DES = { yok: 0, dop: 9, vaz: 9, nor: 9 };
  const oabS = (p) => (p.h < 50 ? lerp(42, 80, p.h / 50) : lerp(80, 88, (p.h - 50) / 50)) + DES[p.d];
  function alveol(su, t) {
    const A = [[-38, -34, 32], [22, -46, 33], [58, 2, 31], [24, 46, 33], [-36, 38, 33], [-70, 4, 28]], hava = M(R('basic'), 7), dv = M(R('crit'), 38);
    let s = boru([[-6, -130], [-8, -96], [0, -60], [0, -10]], 20, M(R('warn'), 16), KEMIKK);
    s += A.map(([x, y, r]) => C(x, y, r + 9, 'none', KANK, 8.5) + C(x, y, r + 9, 'none', KAN, 6)).join('') + A.map(([x, y, r]) => C(x, y, r + 3, dv, CIZGI, 1.2)).join('') + C(0, 0, 41, hava) + A.map(([x, y, r]) => C(x, y, r, hava)).join('');
    A.forEach(([x, y, r], k) => { if (su > 0.02) { const h = 2 * r * su * 0.72; s += `<clipPath id="yb08-sv-${k}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#yb08-sv-${k})">${Q(x - r, y + r - h, 2 * r, h, 0, M(R('basic'), 46))}${P(`M${x - r} ${f(y + r - h)}q${f(r / 2)} ${f(Math.sin(t * 1.6 + k) * 3)} ${r} 0t${r} 0`, 'none', R('basic'), 1.8)}</g>`; } });
    A.forEach(([x, y, r], k) => { const q = k * 1.05 + (RM ? 0.5 : t * 0.5); for (let j = 0; j < 3; j++) { const w = q + j * 2.1, ex = x + Math.cos(w) * (r + 9), ey = y + Math.sin(w) * (r + 9); if (Math.hypot(ex, ey) > 44 && A.every(([a, b, c], i) => i === k || Math.hypot(ex - a, ey - b) > c + 5)) s += E(ex, ey, 3.6, 2.6, M(R('crit'), 88), KANK, 0.6, w * 57 + 90); }
      if (su > 0.02) { const u = RM ? 0.5 : (t * 0.45 + k * 0.29) % 1, w = k * 1.7; s += C(x + Math.cos(w) * lerp(r + 6, r * 0.5, u), y + Math.sin(w) * lerp(r + 6, r * 0.5, u), 3.2, R('basic')); } });
    return s;
  }
  VIZ.yb08_sivi = (el) => window.SEKIL.sahne(el, {
    baslik: 'Efecto del volumen intravascular en el riñón y el pulmón', vb: [640, 400], vbDar: [360, 690], hareket: true,
    secenek: { id: 'd', ad: 'Apoyo extra', liste: [{ d: 'yok', ad: 'Sin apoyo' }, { d: 'dop', ad: 'Dopamina' }, { d: 'vaz', ad: 'Vasopresina' }, { d: 'nor', ad: 'Noradrenalina a dosis altas' }] },
    param: [{ id: 'h', ad: 'Volumen intravascular (escaso → excesivo)', min: 0, max: 100, adim: 1, deger: 12 }],
    ciz: (S, t, p) => {
      const h = p.h, o = oabS(p), per = clamp((o - 50) / 30, 0, 1), su = yum(h, 68, 100), w = lerp(10, 24, yum(h, 0, 70)) - DES[p.d] * 0.35, dk = M(DOKU, lerp(34, 100, per), 'var(--muted)');
      const bx = S.dar ? 88 : 130, by = S.dar ? 150 : 170, ax = S.dar ? 215 : 490, ay = S.dar ? 560 : 170;
      const yB = S.dar ? [[342, -8], [324, 52], [236, 132], [bx + 42, by - 12]] : [[320, 20], [318, 90], [250, 140], [bx + 48, by - 14]], yA = S.dar ? [[342, -8], [345, 180], [345, 380], [ax + 78, ay - 60]] : [[320, 20], [322, 90], [370, 120], [ax - 92, ay - 18]];
      let s = boru(yA, w, KAN, KANK) + boru(yB, w, KAN, KANK) + akar(yB, t, { n: Math.round(lerp(3, 11, per)), hiz: lerp(0.1, 0.34, per), r: Math.min(5, w * 0.3), renk: M(R('crit'), 90) }) + akar(yA, t, { n: 9, hiz: 0.26, r: Math.min(5, w * 0.3), renk: M(R('crit'), 90) });
      s += G(bx, by, bobrek({ kesit: true, renk: dk, idrar: per > 0.5 }), 1.75);
      /* idrar torbası */
      const ux = bx + 69, uy = by + 138, dv = per > 0.4 ? clamp((per - 0.4) * 1.5, 0, 1) : 0;
      s += Q(ux - 30, uy + 26, 60, 46, 8, M('var(--muted)', 10), KOYU, 1.6) + (dv ? Q(ux - 28, uy + 70 - 36 * dv, 56, 36 * dv, 6, M(R('warn'), 58)) : '') + P(`M${ux - 30} ${uy + 40}h8M${ux - 30} ${uy + 50}h8M${ux - 30} ${uy + 60}h8`, 'none', KOYU, 1.2);
      if (dv) s += damla(ux, uy + (RM ? 12 : ((t * lerp(0.5, 1.4, dv)) % 1) * 26), 4, M(R('warn'), 80), KEMIKK);
      s += G(ax, ay, alveol(su, t), S.dar ? 1.0 : 1.1);
      s += S.t(S.dar ? 12 : 60, S.dar ? 40 : 52, h < 30 ? 'Riñón: flujo escaso' : 'Riñón: flujo aumentado', { c: 'b', renk: h < 30 ? 'crit' : 'ok' });
      s += S.t(S.dar ? 12 : 628, S.dar ? 440 : 30, h > 68 ? 'Pulmón: riesgo de edema' : 'Pulmón', { c: 'b', a: S.dar ? undefined : 'end', renk: h > 68 ? 'crit' : 'ok' });
      /* OAB göstergesi */
      const gx = S.dar ? 262 : 320, gy = S.dar ? 360 : 340, r = S.dar ? 60 : 76, an = (v) => Math.PI + clamp((v - 30) / 100, 0, 1) * Math.PI, u = an(o), ic = o >= 60 && o <= 100;
      s += P(`M${gx - r - 16} ${gy + 14}A${r + 16} ${r + 16} 0 0 1 ${gx + r + 16} ${gy + 14}Z`, 'var(--paper)', KOYU, 2.2) + P(yay(gx, gy, r, an(30), an(130)), 'none', M('var(--muted)', 24), 13, 'stroke-linecap:butt') + P(yay(gx, gy, r, an(60), an(100)), 'none', R('ok'), 13, 'stroke-linecap:butt');
      s += P(`M${f(gx + Math.cos(u + 1.57) * 5)} ${f(gy + Math.sin(u + 1.57) * 5)}L${f(gx + Math.cos(u) * (r + 2))} ${f(gy + Math.sin(u) * (r + 2))}L${f(gx - Math.cos(u + 1.57) * 5)} ${f(gy - Math.sin(u + 1.57) * 5)}Z`, ic ? 'var(--ink)' : R('crit')) + C(gx, gy, 8, 'var(--ink)');
      const et = (v) => [gx + Math.cos(an(v)) * (r - 19), gy + Math.sin(an(v)) * (r - 19) + 5];
      s += S.t(...et(60), '60', { a: 'middle', c: 'b k' }) + S.t(...et(100), '100', { a: 'middle', c: 'b k' }) + S.t(gx, gy + 36, 'PAM (mmHg)', { a: 'middle', c: 'b k' });
      return s;
    },
    metin: (p) => `${p.h < 30 ? `<b>Poco volumen.</b> La hipotensión y la perfusión insuficiente alteran el órgano. ${K(437)}` : p.h <= 68 ? `<b>Normovolemia.</b> Riñón perfundido, pulmón seco: este es el objetivo, con el menor apoyo vasoactivo posible. ${K('437–438')}` : `<b>Exceso de líquido.</b> Puede alterarse la función del injerto pulmonar. La restricción de líquidos aumenta el número de pulmones aptos. ${K(438)}`} ${{ yok: 'El objetivo de PAM es 60–100 mmHg. ' + K(437), dop: `En el K8, la <b>dopamina</b> figura como el fármaco más usado cuando el líquido no basta. ${K(437)}`, vaz: `La <b>vasopresina</b> reduce la necesidad de catecolaminas y trata también la diabetes insípida. ${K(437)}`, nor: `La <b>noradrenalina a dosis altas</b> se asocia a disfunción del injerto cardiaco y a mayor mortalidad del receptor. ${K(438)}` }[p.d]}`
  });

  /* ================= monitör parçaları ================= */
  const dalga = (u) => { u = ((u % 1) + 1) % 1; return (u < 0.14 ? Math.sin(u / 0.14 * 1.571) : Math.pow(1 - (u - 0.14) / 0.86, 1.7)) + 0.1 * Math.exp(-(((u - 0.46) / 0.05) ** 2)); };
  const ekran = (x, y, w, h) => Q(x, y, w, h, 14, M('var(--muted)', 34), KOYU, 2) + Q(x + 9, y + 9, w - 18, h - 18, 7, EKR, 'black', 1.2);

  /* ================= 5. Yönetim hedefleri ================= */
  const GOS = [
    { id: 'oab', ad: 'PAM', b: 'mmHg', a: 30, u: 140, v: 50, adim: 1, h: { 6: [60, 999, '≥60'], 8: [60, 120, '60–120'], 10: [60, 100, '60–100'] } },
    { id: 'cvp', ad: 'PVC', b: 'mmHg', a: 0, u: 20, v: 3, adim: 1, h: { 6: [-9, 10, '≤10'], 8: [4, 12, '4–12'], 10: [4, 10, '4–10'] } },
    { id: 'na', ad: 'Sodio', b: 'mmol/L', a: 120, u: 180, v: 162, adim: 1, h: { 6: [0, 155, '≤155'], 8: [0, 155, '≤155'], 10: [135, 160, '135–160'] } },
    { id: 'ph', ad: 'pH arterial', b: '', a: 7.1, u: 7.6, v: 7.32, adim: 0.01, n: 2, h: { 6: [7.25, 7.5, '7,25–7,50'], 8: [7.3, 7.5, '7,30–7,50'], 10: [7.3, 7.45, '7,30–7,45'] } },
    { id: 'glu', ad: 'Glucosa', b: 'mg/dL', a: 60, u: 300, v: 210, adim: 1, h: { 8: [0, 150, '≤150'], 10: [0, 149.9, '&lt;150'] } },
    { id: 'idr', ad: 'Diuresis', b: 'mL/kg/h', a: 0, u: 6, v: 4.5, adim: 0.1, n: 1, h: { 8: [0.5, 3, '0,5–3,0'], 10: [1, 3, '1–3'] } }
  ];
  const tut = (g, p) => { const h = g.h[p.s]; return h ? p[g.id] >= h[0] - 1e-9 && p[g.id] <= h[1] + 1e-9 : null; };
  VIZ.yb08_hedef = (el) => window.SEKIL.sahne(el, {
    baslik: 'Monitor de los objetivos de manejo del donante', vb: [640, 450], vbDar: [360, 620], hareket: true,
    secenek: { id: 's', ad: 'Grupo de OMD', liste: [{ d: '6', ad: 'Seis OMD' }, { d: '8', ad: 'Ocho OMD' }, { d: '10', ad: 'Diez OMD' }] },
    param: GOS.map((g) => ({ id: g.id, ad: g.ad, min: g.a, max: g.u, adim: g.adim, deger: g.v, birim: g.b, ondalik: g.n || 0 })),
    ciz: (S, t, p) => {
      const W = S.w, H = S.h, sut = S.dar ? 2 : 3, kw = (W - 36) / sut, ky = 98, kh = S.dar ? 144 : 138, ok = tut(GOS[0], p);
      let s = ekran(4, 4, W - 8, H - 42) + Q(W / 2 - 46, H - 38, 92, 12, 3, M('var(--muted)', 34), KOYU), y = '';
      /* arter izi */
      const top = 82, amp = clamp((p.oab - 18) / 122, 0.08, 1) * 50, pts = []; for (let x = 24; x <= W - 24; x += 2) pts.push([x, top - amp * 0.35 - dalga((x - 24) / 62 - (RM ? 0 : t * 1.15)) * amp * 0.62]);
      s += P(dd(pts), 'none', EKY(ok ? 'ok' : 'crit'), 2.4);
      GOS.forEach((g, k) => {
        const cx = 18 + kw * (k % sut) + kw / 2, cy = ky + kh * Math.floor(k / sut) + 88, r = 54, h = g.h[p.s], i = tut(g, p), an = (v) => Math.PI + clamp((v - g.a) / (g.u - g.a), 0, 1) * Math.PI, u = an(p[g.id]);
        s += P(`M${f(cx - kw / 2 + 6)} ${f(cy - 92)}H${f(cx + kw / 2 - 6)}`, 'none', M('white', 18, 'black'), 1);
        s += P(yay(cx, cy, r, Math.PI, 2 * Math.PI), 'none', M('white', 24, 'black'), 11, 'stroke-linecap:butt');
        if (h) s += P(yay(cx, cy, r, an(Math.max(g.a, h[0])), an(Math.min(g.u, h[1]))), 'none', EKY('ok'), 11, 'stroke-linecap:butt');
        s += P(`M${f(cx + Math.cos(u) * 34)} ${f(cy + Math.sin(u) * 34)}L${f(cx + Math.cos(u) * 63)} ${f(cy + Math.sin(u) * 63)}`, 'none', i === false ? EKY('crit') : i ? 'white' : M('white', 45, 'black'), 5);
        y += S.t(cx - kw / 2 + 10, cy - 74, g.ad, { c: 'b k' }) + `<g class="yb08-buyuk"${i === false ? ` style="--yb08-r:${EKY('crit')}"` : ''}>${S.t(cx, cy - 2, vir(p[g.id], g.n || 0), { a: 'middle', c: 'b' })}</g>` + `<g class="yb08-hdf">${S.t(cx, cy + 22, h ? h[2] + (S.dar ? '' : ' ' + g.b) : 'No incluido', { a: 'middle', c: 'k' })}</g>`;
      });
      const li = GOS.filter((g) => g.h[p.s]), n = li.filter((g) => tut(g, p)).length, bw = (W - 24) / li.length;
      s += li.map((g, k) => Q(12 + k * bw + 2, H - 18, bw - 4, 14, 7, k < n ? R('ok') : M('var(--muted)', 18), k < n ? 'none' : KOYU, 1)).join('');
      return s + Y(y);
    },
    metin: (p) => { const li = GOS.filter((g) => g.h[p.s]), dis = li.filter((g) => !tut(g, p));
      return `<b>De los ${li.length} objetivos mostrados, se cumplen ${li.length - dis.length}.</b> ${dis.length ? 'Fuera de rango: ' + dis.map((g) => g.ad.replace(/^Arter /, '')).join(', ') + '. ' : 'Todos los valores del monitor están dentro de los objetivos. '}${p.s === '6' ? 'El criterio sérico alternativo para la PVC no se evalúa aquí. ' : ''}Los demás objetivos del conjunto, como el vasopresor y la oxigenación, están en la tabla inferior. En un estudio, la tasa de cumplimiento de los objetivos en el momento del consentimiento fue del 15%. ${K(439)}`; }
  });

  /* ================= 6. Kardiyak ölüm sonrası bağış ================= */
  const DK = { k: { adim: [[0, ['Tubo retirado,', 'soporte retirado']], [22, ['Hipotensión,', 'hipoxemia']], [48, ['Se detiene', 'la circulación']], [68, ['Muerte', 'declarada']], [86, ['Lavado', 'frío']]], sic: [22, 86], dur: 48 },
    s: { adim: [[0, ['Parada', 'inesperada']], [20, ['Compresión', 'torácica']], [48, ['Finaliza la', 'reanimación']], [68, ['Muerte', 'declarada']], [92, ['Lavado', 'frío']]], sic: [0, 92], dur: 48 } };
  function kapi(a) {
    const ac = a * 46;
    let s = Q(0, 0, 150, 130, 4, M('var(--muted)', 34), KOYU, 2) + Q(9, 9, 132, 121, 0, M(R('basic'), 12), 'none');
    /* içeride: ameliyat lambası, buzlu taşıma kabı */
    s += P('M75 9V26', 'none', KOYU, 4) + P('M50 40C52 24 98 24 100 40Z', M('var(--muted)', 44), KOYU, 1.6) + E(75, 40, 25, 5, M(R('warn'), 40), KOYU, 1) + G(75, 100, buzKab(null), 0.62);
    const kn = (x, w) => Q(x, 9, w, 121, 0, M(R('clin'), 30), KOYU, 1.6) + (w > 26 ? Q(x + w / 2 - 11, 28, 22, 34, 4, M(R('basic'), 34), KOYU, 1.4) + Q(x + w / 2 - 14, 78, 28, 5, 2, KOYU) : '');
    return s + kn(9, 66 - ac) + kn(75 + ac, 66 - ac) + Q(54, -14, 42, 10, 5, a > 0.5 ? R('ok') : R('crit'), KOYU, 1);
  }
  function buzKab(org) {
    const kup = (x, y, r, c) => `<g transform="translate(${x} ${y}) rotate(${r})">${Q(-9, -9, 18, 18, 4, M(R('basic'), c), M(R('basic'), 60), 1)}${P('M-5 -5L0 -5', 'none', 'white', 2, 'opacity:.7')}</g>`;
    let s = P('M-62 -28L62 -28L54 38L-54 38Z', M(R('basic'), 46), VENK, 2);
    s += [[-44, -18, 12, 20], [-24, -22, 40, 26], [-4, -18, 8, 18], [16, -22, 55, 24], [36, -18, 20, 20], [50, -20, 70, 26], [-40, 2, 34, 22], [-20, 4, 10, 18], [4, 0, 50, 24], [24, 4, 16, 18], [42, 0, 38, 22], [-34, 22, 8, 20], [-12, 22, 44, 24], [12, 22, 18, 20], [34, 22, 60, 18]].map((k) => kup(...k)).join('');
    if (org) s += org;
    return s + P('M-62 -28L62 -28L54 38L-54 38Z', 'none', VENK, 3) + P('M-56 4L56 4L54 38L-54 38Z', M(R('basic'), 46), 'none', 1, 'opacity:.55') + Q(-67, -33, 134, 9, 4, M(R('basic'), 58), VENK, 1.4);
  }
  VIZ.yb08_dcd = (el) => window.SEKIL.sahne(el, {
    baslik: 'Cronología de la donación tras la muerte circulatoria', vb: [640, 420], vbDar: [360, 640], hareket: true,
    secenek: { id: 'k', ad: 'Tipo', liste: [{ d: 'k', ad: 'Controlada (ejemplo 3)' }, { d: 's', ad: 'No controlada (ejemplo 2)' }] },
    param: [{ id: 'z', ad: 'Etapa del proceso', min: 0, max: 100, adim: 1, deger: 30, birim: '%' }],
    ciz: (S, t, p) => {
      const D = DK[p.k], z = p.z, kt = p.k === 'k';
      const gen = (q) => (kt ? (q < 6 ? 1 : lerp(1, 0, yum(q, 8, D.dur))) : q < 20 ? 0 : q < D.dur ? 0.36 : 0);
      const mw = S.dar ? 348 : 420;
      let s = ekran(6, 6, mw, 162), a = [], o = [];
      for (let x = 26; x <= mw - 92; x += 2) { const u = (x - 26) / (mw - 118), q = clamp(z - (1 - u) * 9, -20, 100), g = gen(q); a.push([x, 88 - g * (kt || q < 20 ? dalga(u * 6 - (RM ? 0 : t * 1.1)) : Math.abs(Math.sin((u * 7 - (RM ? 0 : t * 1.8)) * Math.PI))) * 52]); o.push([x, 146 - (88 - a[a.length - 1][1]) * 0.5]); }
      s += P(dd(a), 'none', EKY('crit'), 2.6) + P(dd(o), 'none', EKY('basic'), 2.4);
      const g = gen(z), yaz = g === 0 ? 'plano' : kt ? (g > 0.85 ? '' : 'cae') : 'comp.';
      s += Y(`<g style="--yb08-r:${EKY('crit')}" class="yb08-renk">${S.t(mw - 84, 58, ['Arterial', yaz], { c: 'b k' })}</g><g style="--yb08-r:${EKY('basic')}" class="yb08-renk">${S.t(mw - 84, 126, ['Onda de pulso', yaz === 'comp.' ? 'débil' : yaz], { c: 'b k' })}</g>`);
      const nk = yum(z, 69, 76), kx = S.dar ? 196 : 466, ky = S.dar ? 206 : 34;
      s += G(kx, ky, kapi(nk)) + (S.dar ? S.t(12, 250, ['Equipo de trasplante', nk > 0.5 ? 'ya dentro' : 'fuera de la puerta'], { c: 'b', renk: nk > 0.5 ? 'ok' : 'crit', lh: 21 }) : S.t(kx + 75, 192, nk > 0.5 ? 'Equipo de trasplante dentro' : 'Equipo de trasplante fuera', { a: 'middle', c: 'b k', renk: nk > 0.5 ? 'ok' : 'crit' }));
      /* zaman çizgisi: geniş ekranda yatay, dar ekranda dikey */
      const sicR = M(R('crit'), 62, R('warn')), sol = [0, 68], sag = [69, 100];
      if (!S.dar) {
        const X = (q) => 130 + q / 100 * 492, yb = (q, y, h, r, ops) => Q(X(q[0]), y, X(q[1]) - X(q[0]), h, 6, r, 'none', 1, ops || '');
        s += D.adim.map(([q, ad]) => P(`M${X(q)} 252V388`, 'none', 'var(--line)', 1.2, 'stroke-dasharray:3 4') + S.t(X(q) + (q === 0 ? 0 : q > 80 ? 14 : 0), 222, ad, { a: q === 0 ? 'start' : 'middle', c: z >= q ? 'b k' : 'k m', lh: 16 })).join('');
        s += P(`M${X(0)} 252H${X(100)}`, 'none', KOYU, 5) + P(`M${X(0)} 252H${X(z)}`, 'none', R('accent'), 5) + D.adim.map(([q]) => C(X(q), 252, 6, z >= q ? R('accent') : 'var(--paper)', KOYU, 2)).join('');
        s += Q(X(48), 244, X(68) - X(48), 16, 8, M(R('accent'), z >= 48 ? 72 : 26), R('accent'), 1.6) + saat(X(58), 252, clamp((z - 48) / 20, 0, 1), 15);
        s += S.t(X(58), 282, '2–5 min', { a: 'middle', c: 'b k' });
        [['Equipo asistencial', 310], ['Equipo de trasplante', 340], ['Isquemia caliente', 370]].forEach(([ad, y]) => { s += S.t(122, y + 5, ad, { a: 'end', c: 'b k' }); });
        s += yb(sol, 300, 18, M(R('basic'), 60)) + yb(sag, 330, 18, M(R('ok'), 62)) + yb(D.sic, 360, 18, sicR) + yb([D.sic[1], 100], 360, 18, M(R('basic'), 46));
        s += S.t(X(34), 408, kt ? 'La retirada del soporte está planificada' : 'El tiempo es claramente más largo', { a: 'middle', c: 'k m' });
        s += P(`M${X(z)} 240V384`, 'none', 'var(--ink)', 2) + P(`M${X(z)} 244l-6 -10h12Z`, 'var(--ink)');
      } else {
        const Yy = (q) => 372 + q / 100 * 250, yb = (q, x, r) => Q(x, Yy(q[0]), 20, Yy(q[1]) - Yy(q[0]), 6, r);
        s += S.t(22, 352, 'Atención', { a: 'middle', c: 'k' }) + S.t(72, 352, 'Trasplantes', { a: 'middle', c: 'k' }) + S.t(126, 352, 'Isq. fría', { a: 'middle', c: 'k' });
        s += yb(sol, 12, M(R('basic'), 60)) + yb(sag, 62, M(R('ok'), 62)) + yb(D.sic, 114, sicR) + yb([D.sic[1], 100], 114, M(R('basic'), 46));
        s += P(`M176 ${Yy(0)}V${Yy(100)}`, 'none', KOYU, 5) + P(`M176 ${Yy(0)}V${Yy(z)}`, 'none', R('accent'), 5) + D.adim.map(([q, ad]) => C(176, Yy(q), 6, z >= q ? R('accent') : 'var(--paper)', KOYU, 2) + S.t(196, Yy(q) + 5, ad.join(' '), { c: z >= q ? 'b k' : 'k m' })).join('');
        s += saat(176, Yy(58), clamp((z - 48) / 20, 0, 1), 13) + S.t(196, Yy(58) + 5, 'Espera 2–5 min', { c: 'b k', renk: 'accent-ink' });
        s += P(`M4 ${Yy(z)}H168`, 'none', 'var(--ink)', 2);
      }
      return s;
    },
    metin: (p) => { const z = p.z, kt = p.k === 'k', D = DK[p.k];
      const bas = kt ? (z < 22 ? `<b>Se retira el soporte.</b> Se retira el tubo traqueal; la decisión es independiente del trasplante y se mantienen los fármacos de confort. ${K('435–436, 439')}` : z < 48 ? `<b>Hipotensión e hipoxemia.</b> Los órganos entran en isquemia en un medio tibio. ${K(436)}` : '')
        : (z < 20 ? `<b>Parada inesperada.</b> La retirada del soporte no está planificada; la isquemia caliente comienza de inmediato. ${K(435)}` : z < 48 ? `<b>Reanimación fallida (ejemplo de categoría 2).</b> La isquemia caliente se prolonga de forma notable respecto al grupo controlado. ${K('435–436')}` : '');
      return bas || (z < 68 ? `<b>Espera.</b> Entre la parada de la circulación y la declaración de la muerte se suele esperar 2–5 minutos. La declaración la hace un médico ajeno al trasplante. ${K(436)}` : z < D.sic[1] ? `<b>Muerte declarada.</b> La extracción ya puede comenzar; el equipo de trasplante no interviene en el manejo del paciente antes de este momento. ${K('436, 439')}` : `<b>Lavado frío.</b> Termina la isquemia caliente y comienza la isquemia fría. ${K('439, 444')}`); }
  });
  function saat(x, y, u, r) {
    const a = -Math.PI / 2 + u * Math.PI * 1.99;
    return C(x, y, r, 'var(--paper)', 'var(--ink)', 2) + (u > 0.01 ? P(`M${x} ${y}L${x} ${y - r + 3}` + yay(x, y, r - 3, -Math.PI / 2, a).replace(/^M[^A]+/, '') + 'Z', R('accent')) : '') + P(`M${x} ${y}L${f(x + Math.cos(a) * (r - 4))} ${f(y + Math.sin(a) * (r - 4))}`, 'none', 'var(--ink)', 2);
  }

  /* ================= 7. Wisconsin puanı ================= */
  const WIS = [
    { id: 'sol', ad: 'Resp. espontánea a los 10 min', s: [['Presente', 0], ['Ausente', 9]] },
    { id: 'ss', ad: 'FR a los 10 min (/min)', s: [['&gt;12', 1], ['&lt;12', 3]], sl: 1 },
    { id: 'tv', ad: 'Volumen corriente al min 10 (mL)', s: [['&gt;200', 1], ['&lt;200', 3]], sl: 1 },
    { id: 'nif', ad: 'Fuerza inspiratoria negativa al min 10 (absoluta) (cmH₂O)', s: [['&gt;20', 1], ['&lt;20', 3]], sl: 1 },
    { id: 'spo', ad: 'Saturación de O₂ al min 10', s: [['&gt;90%', 1], ['80–90%', 2], ['&lt;80%', 3]] },
    { id: 'vki', ad: 'IMC (kg/m²)', s: [['&lt;25', 1], ['25–29', 2], ['≥30', 3]] },
    { id: 'vp', ad: 'N.º de vasopresores', s: [['Ausente', 1], ['1', 2], ['≥2', 3]] },
    { id: 'yas', ad: 'Edad (años)', s: [['0–30', 1], ['31–50', 2], ['&gt;50', 3]] },
    { id: 'hy', ad: 'Vía aérea', s: [['Traqueostomía', 1], ['Tubo endotraqueal', 3]] }
  ];
  VIZ.yb08_wisconsin = (el) => {
    const p = { sol: 0, ss: 0, tv: 1, nif: 1, spo: 1, vki: 1, vp: 1, yas: 1, hy: 1 }; let t = 0;
    const yz = () => WIS.reduce((a, w) => a + (w.sl && p.sol ? 0 : w.s[p[w.id]][1]), 0);
    el.classList.add('sk');
    el.innerHTML = `<div class="yb08-wi"><div class="sk-svgw"></div><div class="yb08-wi-k">${WIS.map((w) => `<div class="yb08-wi-s" data-w="${w.id}"><span>${w.ad}</span><div class="seg" role="group" aria-label="${w.ad}">${w.s.map(([a], i) => `<button type="button" data-i="${i}">${a}</button>`).join('')}</div></div>`).join('')}</div></div>`;
    const cap = el.closest('.viz') && el.closest('.viz').querySelector('.viz-cap');
    const pompa = (k, on) => Q(-34, k * 27 - 11, 68, 22, 5, on ? GOVDE : M('var(--muted)', 8), KOYU, 1.4, on ? '' : 'opacity:.45') + (on ? Q(-28, k * 27 - 5, 34, 10, 3, M(R('basic'), 16), KOYU, 1) + Q(-28, k * 27 - 5, 20 - ((t * 1.2) % 8), 10, 3, M(R('clin'), 55)) + P(`M${f(-8 - ((t * 1.2) % 8))} ${k * 27}H18`, 'none', KOYU, 2.4) + C(26, k * 27, 3.5, R('ok')) : '');
    const ciz = () => {
      const D = el.clientWidth > 0 && el.clientWidth < 560, S = window.SEKIL.yardim(D), n = yz(), yok = p.sol === 1, hz = p.ss ? 0.16 : 0.34, gn = yok ? 0 : (p.tv ? 0.045 : 0.13) * (p.nif ? 0.8 : 1), nef = yok ? 0 : Math.max(0, Math.sin((RM ? 0.25 : t * hz) * 6.28)) * gn;
      const rk = [AKC, M(M(R('crit'), 30), 55, M(R('basic'), 34)), M(R('basic'), 42, 'var(--muted)')][p.spo], cx = 150;
      let s = '';
      /* soluk borusu ve bronşlar */
      s += P(`M${cx} 18V120`, 'none', KEMIKK, 25, 'stroke-linecap:butt') + P(`M${cx} 18V120`, 'none', M(R('basic'), 10), 20, 'stroke-linecap:butt') + [...Array(9)].map((_, k) => P(`M${cx - 11} ${24 + k * 11}q11 6 22 0`, 'none', KEMIKK, 4) + P(`M${cx - 11} ${24 + k * 11}q11 6 22 0`, 'none', KEMIK, 2.2)).join('');
      s += boru([[cx, 116], [cx - 18, 134], [cx - 36, 146]], 12, M(R('basic'), 10), KEMIKK) + boru([[cx, 116], [cx + 20, 132], [cx + 40, 148]], 11, M(R('basic'), 10), KEMIKK);
      if (p.hy) s += P(`M${cx} 4V84`, 'none', KOYU, 10, 'stroke-dasharray:9 6;stroke-linecap:butt') + S.t(cx + 22, 30, ['Se retira el', 'tubo endotraqueal'], { c: 'k' });
      else s += P(`M${cx + 46} 52C${cx + 18} 50 ${cx + 2} 58 ${cx + 1} 96`, 'none', KOYU, 12, 'stroke-linecap:butt') + P(`M${cx + 46} 52C${cx + 18} 50 ${cx + 2} 58 ${cx + 1} 96`, 'none', 'var(--paper)', 8.5, 'stroke-linecap:butt') + Q(cx + 24, 34, 6, 36, 3, KEMIK, KEMIKK) + S.t(cx + 54, 50, ['Cánula de', 'traqueostomía'], { c: 'k' });
      s += G(cx - 40, 160, akciger('sag', { renk: rk }), 1.25 * (1 + nef)) + G(cx + 42, 160, akciger('sol', { renk: rk }), 1.25 * (1 + nef));
      const dy = 238 + nef * 130; s += P(`M${cx - 116} ${f(dy + 26)}C${cx - 90} ${f(dy - 12)} ${cx - 34} ${f(dy - 16)} ${cx} ${f(dy + 4)}C${cx + 34} ${f(dy - 12)} ${cx + 92} ${f(dy - 10)} ${cx + 116} ${f(dy + 26)}`, 'none', CIZGI, 9) + P(`M${cx - 116} ${f(dy + 26)}C${cx - 90} ${f(dy - 12)} ${cx - 34} ${f(dy - 16)} ${cx} ${f(dy + 4)}C${cx + 34} ${f(dy - 12)} ${cx + 92} ${f(dy - 10)} ${cx + 116} ${f(dy + 26)}`, 'none', M(R('crit'), 48), 6);
      s += S.t(cx, 292, yok ? 'Sin respiración: diafragma inmóvil' : 'Diafragma', { a: 'middle', c: yok ? 'b k' : 'k m', renk: yok ? 'crit' : undefined });
      s += G(D ? 316 : 330, D ? 130 : 206, pompa(0, p.vp > 0) + pompa(1, p.vp > 1)) + S.t(D ? 354 : 330, D ? 194 : 262, D ? ['Vasopresor', ['Ninguno', '1', '≥2'][p.vp]] : p.vp ? (p.vp > 1 ? 'Al menos 2 vasopresores' : '1 vasopresor') : 'Sin vasopresor', { a: D ? 'end' : 'middle', c: 'k m' });
      /* kadran 8–24 */
      const gx = D ? 180 : 500, gy = D ? 444 : 190, r = 104, an = (v) => Math.PI + (v - 8) / 16 * Math.PI, dl = (a, b, c) => P(yay(gx, gy, r, an(a), an(b)), 'none', c, 26, 'stroke-linecap:butt');
      s += dl(8, 12.5, M(R('ok'), n <= 12 ? 78 : 30)) + dl(12.5, 18.5, M(R('warn'), n > 12 && n < 19 ? 78 : 30)) + dl(18.5, 24, M(R('crit'), n > 18 ? 78 : 30));
      for (let v = 8; v <= 24; v++) s += P(`M${f(gx + Math.cos(an(v)) * (r - 13))} ${f(gy + Math.sin(an(v)) * (r - 13))}L${f(gx + Math.cos(an(v)) * (r - 6))} ${f(gy + Math.sin(an(v)) * (r - 6))}`, 'none', 'var(--ink)', 1.2);
      const u = an(n); s += P(`M${f(gx - Math.sin(u) * 6)} ${f(gy + Math.cos(u) * 6)}L${f(gx + Math.cos(u) * (r + 10))} ${f(gy + Math.sin(u) * (r + 10))}L${f(gx + Math.sin(u) * 6)} ${f(gy - Math.cos(u) * 6)}Z`, 'var(--ink)') + C(gx, gy, 10, 'var(--ink)');
      [8, 12, 18, 24].forEach((v) => { s += S.t(gx + Math.cos(an(v)) * (r - 30), gy + Math.sin(an(v)) * (r - 30) + (v % 24 === 0 || v === 8 ? -2 : 5), v, { a: 'middle', c: 'k' }); });
      s += `<g class="yb08-puan">${S.t(gx, gy + 54, n, { a: 'middle', c: 'b', renk: n < 13 ? 'ok' : n < 19 ? 'warn' : 'crit' })}</g>` + S.t(gx, gy + 78, n < 13 ? 'Puede seguir respirando' : n < 19 ? 'Prob. intermedia' : 'Parada inminente', { a: 'middle', c: 'b' });
      el.querySelector('.sk-svgw').innerHTML = `<svg viewBox="${D ? '0 0 360 530' : '20 0 600 300'}" class="sk-svg" role="img" aria-label="Movimiento respiratorio e indicador de puntuación de Wisconsin: ${n}">${s}</svg>`;
    };
    const esle = () => {
      el.querySelectorAll('.yb08-wi-s').forEach((d) => { const w = WIS.find((q) => q.id === d.dataset.w), kap = !!(w.sl && p.sol); d.classList.toggle('kapali', kap); d.querySelectorAll('button').forEach((b, i) => { b.disabled = kap; b.setAttribute('aria-pressed', !kap && p[w.id] === i); }); });
      const n = yz(), m = `<b>Puntuación ${n} / 24.</b> ${n < 13 ? '8–12: alta probabilidad de seguir respirando tras retirar el soporte; los órganos pueden perder su idoneidad.' : n < 19 ? '13–18: probabilidad intermedia de seguir respirando.' : '19–24: baja probabilidad de seguir respirando; la apnea y la parada cardiaca son inminentes.'} Una puntuación alta indica que la probabilidad de respirar es <b>baja</b>. ${K(436)}`;
      if (cap) cap.innerHTML = window.REF ? window.REF(m) : m;
      ciz();
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('.yb08-wi-s button'); if (!b) return; p[b.closest('.yb08-wi-s').dataset.w] = +b.dataset.i; esle(); });
    esle();
    const ro = window.ResizeObserver ? new ResizeObserver(() => ciz()) : null; if (ro) ro.observe(el);
    const dur = RM ? () => {} : ticker(el, (dt) => { t += dt; ciz(); });
    return () => { dur(); if (ro) ro.disconnect(); };
  };

  /* ================= 8. Alım ameliyatı (resim) ================= */
  VIZ.yb08_alim = (el) => window.SEKIL.cizim(el, { baslik: 'Campo quirúrgico en la cirugía de extracción de órganos',
    giris: `La cabeza está a la izquierda y el lado derecho del paciente en la parte inferior del esquema. Toque un número. ${K('439–440')}`,
    gorunumler: [{ ad: 'Campo quirúrgico', resim: '../img/yogun/08-alim.webp', en: 1024, boy: 683, noktalar: [
      { x: 244, y: 225, ad: 'Esternotomía e incisión media', metin: `El campo quirúrgico se abre mediante laparotomía media prolongada con esternotomía. ${K(439)}` },
      { x: 776, y: 369, ad: 'Cánula de lavado aórtica', metin: `Los órganos se lavan con la solución fría de preservación administrada por esta cánula. Al iniciarse la perfusión fría pueden suspenderse la ventilación y la atención anestésica. ${K('439–440')}` },
      { x: 497, y: 368, ad: 'Pinzamiento aórtico', metin: `Antes del pinzamiento por lo general se administra heparina. Durante el pinzamiento, para lograr una distribución uniforme puede usarse fentolamina o, en la extracción pulmonar, alprostadilo. ${K(440)}` },
      { x: 283, y: 376, ad: 'Corazón', metin: `Es el órgano más sensible a la isquemia y se extrae primero. ${K(439)}` },
      { x: 228, y: 282, ad: 'Pulmón', metin: `Si se va a extraer, se ventila bien antes del pinzamiento aórtico. ${K(440)}` },
      { x: 49, y: 493, ad: 'Catéter venoso central', metin: `Si se va a extraer el corazón o el pulmón, el catéter venoso central y/o el de arteria pulmonar se retiran antes del pinzamiento aórtico. ${K(440)}` },
      { x: 477, y: 471, ad: 'Hígado', metin: `Se extrae con sus vasos, después del corazón y antes del riñón. ${K(439)}` },
      { x: 604, y: 278, ad: 'Riñón', metin: `Es el más resistente a la isquemia; se extrae el último. ${K(439)}` },
      { x: 774, y: 446, ad: 'Hielo', metin: `Se aplica hielo en el campo quirúrgico; los órganos se enfrían también desde fuera. ${K(439)}` }
    ] }] });

  /* ================= 9. Böbrek vericisi (tek resim, iki bölüm) ================= */
  VIZ.yb08_bobrek = (el) => window.SEKIL.cizim(el, { baslik: 'Donante renal vivo: vasos y posición',
    giris: `En la vista de los vasos, la derecha del paciente queda a la izquierda. En la vista de posición, el lado izquierdo está arriba. Toque un número. ${K(440)}`,
    gorunumler: [
      { ad: 'Vasos', resim: '../img/yogun/08-bobrek.webp', en: 1024, boy: 1536, kirp: [0, 0, 1024, 800], noktalar: [
        { x: 554, y: 275, ad: 'V. renal izq.', metin: `Es larga. Por sus vasos más largos y el abordaje quirúrgico más fácil, suele preferirse el riñón izquierdo. ${K(440)}` },
        { x: 385, y: 331, ad: 'V. renal dcha.', metin: `Es corta; compárela con la vena renal izquierda. ${K(440)}` },
        { x: 460, y: 282, ad: 'A. renal dcha.', metin: `Rodea por detrás la vena cava inferior para llegar al riñón derecho. ${K(440)}` },
        { x: 788, y: 245, ad: 'Riñón izq.', metin: `Es el riñón que se prefiere por lo general; también puede usarse el derecho. ${K(440)}` },
        { x: 655, y: 178, ad: 'V. suprarrenal izq.', metin: `En la nefrectomía izquierda se secciona al preparar la vena renal. ${K(440)}` },
        { x: 665, y: 448, ad: 'Uréter', metin: `Se diseca junto con la arteria y la vena renales. ${K(440)}` },
        { x: 216, y: 309, ad: 'Hígado y duodeno adyacentes', metin: `En la nefrectomía derecha hay que movilizar el duodeno y separar el riñón del hígado. ${K(440)}` }
      ] },
      { ad: 'Posición', resim: '../img/yogun/08-bobrek.webp', en: 1024, boy: 1536, kirp: [0, 800, 1024, 736], noktalar: [
        { x: 277, y: 1092, ad: 'Decúbito lateral', metin: `El paciente se coloca de lado, con el riñón que se va a extraer en la parte superior. ${K(440)}` },
        { x: 367, y: 1226, ad: 'Flexión de la mesa', metin: `Se flexiona la mesa para elevar el lecho renal. ${K(440)}` },
        { x: 436, y: 1007, ad: 'Puertos laparoscópicos', metin: `Una presión intraabdominal alta reduce el retorno venoso; una presión de insuflación baja puede evitar la compresión de la vena renal y del parénquima. ${K(441)}` },
        { x: 461, y: 1168, ad: 'Pequeña incisión de extracción', metin: `Tras pinzar los vasos, el riñón se extrae por aquí, con ayuda de la mano o sin ella. ${K(440)}` },
        { x: 857, y: 1124, ad: 'Compresión neumática intermitente', metin: `Como el riesgo de tromboembolia es moderado, se recomienda hasta la movilización, junto con heparina profiláctica. ${K(441)}` }
      ] }
    ] });

  /* ================= 10. Karaciğer segmentleri ================= */
  const SEG = {
    7: ['M22 128C18 80 60 32 132 22C126 56 122 90 120 124C86 130 54 130 22 128Z', 76, 88, 'VII'], 6: ['M22 128C54 130 86 130 120 124C114 164 110 200 108 236C70 240 36 220 28 190C24 170 22 150 22 128Z', 68, 184, 'VI'],
    8: ['M132 22C165 14 200 15 228 22C224 54 220 88 216 118C184 124 152 126 120 124C122 90 126 56 132 22Z', 172, 78, 'VIII'], 5: ['M120 124C152 126 184 124 216 118C212 146 208 174 206 200C180 214 140 232 108 236C110 200 114 164 120 124Z', 160, 184, 'V'],
    4: ['M228 22C250 25 270 32 288 40C284 80 280 120 276 160C255 174 230 188 206 200C208 174 212 146 216 118C220 88 224 54 228 22Z', 248, 78, 'IV'],
    2: ['M288 40C330 46 380 44 412 62C410 72 404 80 396 88C360 92 320 96 282 100C284 80 286 60 288 40Z', 346, 73, 'II'], 3: ['M282 100C320 96 360 92 396 88C370 118 320 146 276 160C278 140 280 120 282 100Z', 322, 121, 'III']
  };
  const GRF = { lat: [2, 3], sol: [2, 3, 4], sag: [5, 6, 7, 8] };
  const KCR = M(R('crit'), 60, R('warn'));
  VIZ.yb08_karaciger = (el) => window.SEKIL.sahne(el, {
    baslik: 'Segmentos extraídos en el donante hepático vivo', vb: [640, 370], vbDar: [360, 350],
    secenek: { id: 'r', ad: 'Resección', liste: [{ d: 'lat', ad: 'Lateral izquierda' }, { d: 'sol', ad: 'Hepatectomía izquierda' }, { d: 'sag', ad: 'Hepatectomía derecha' }] },
    param: [{ id: 'h', ad: 'Tras la operación', min: 0, max: 3, adim: 0.5, deger: 0, birim: 'semanas' }],
    ciz: (S, t, p) => {
      const al = GRF[p.r], sag = p.r === 'sag', b = yum(p.h, 0, 2.5), olc = 1 + b * { lat: 0.07, sol: 0.12, sag: 0.4 }[p.r], px = sag ? 206 : p.r === 'sol' ? 206 : 276, k = S.dar ? 0.63 : 1;
      const grf = (n) => al.includes(n), parca = (n) => P(SEG[n][0], grf(n) ? M(R('accent'), 62) : M(KCR, 72), grf(n) ? 'var(--ink)' : CIZGI, grf(n) ? 2 : 1.5);
      const no = (n) => `<g class="${S.dar ? 'yb08-seg' : ''}">${Y(S.t(SEG[n][1], SEG[n][2] + 6, SEG[n][3], { a: 'middle', c: 'b' }))}</g>`;
      const sagD = boru([[216, 34], [160, 44], [128, 90], [114, 196]], 9, VEN, VENK) + boru([[222, 148], [180, 140], [146, 138], [84, 146]], 10, M(R('clin'), 58), M(R('clin'), 72, 'black')) + boru([[150, 138], [140, 110], [150, 70]], 6, M(R('clin'), 58), M(R('clin'), 72, 'black')) + boru([[222, 156], [176, 152], [130, 160]], 3, KAN, KANK) + boru([[220, 140], [184, 130], [150, 128]], 3, SAFRA, M(SAFRA, 70, 'black'));
      const solD = boru([[252, 32], [282, 46], [300, 74], [330, 92]], 8, VEN, VENK) + boru([[238, 148], [262, 130], [284, 122], [330, 108]], 8, M(R('clin'), 58), M(R('clin'), 72, 'black')) + boru([[240, 158], [268, 142], [300, 132]], 3, KAN, KANK) + boru([[238, 140], [260, 118], [296, 104]], 3, SAFRA, M(SAFRA, 70, 'black'));
      const ortV = boru([[236, 30], [234, 70], [224, 120], [212, 176]], 8, VEN, VENK);
      const segs = [7, 6, 8, 5, 4, 2, 3], sagG = segs.filter((n) => n > 4), solG = segs.filter((n) => n < 5);
      const kalan = segs.filter((n) => !grf(n)), giden = segs.filter(grf);
      const dam = `<g opacity=".86">`, kD = dam + (sag ? '' : sagD) + (p.r === 'lat' ? boru([[238, 148], [254, 134], [266, 130]], 8, M(R('clin'), 58), M(R('clin'), 72, 'black')) : '') + (sag ? solD : '') + ortV + '</g>', gD = dam + (sag ? sagD : p.r === 'lat' ? boru([[290, 62], [306, 76], [334, 92]], 8, VEN, VENK) + boru([[282, 122], [304, 116], [332, 108]], 8, M(R('clin'), 58), M(R('clin'), 72, 'black')) : solD) + '</g>';
      const kay = sag ? (S.dar ? -84 : -92) : 96;
      const don = `<g transform="translate(${px} 118) scale(${olc.toFixed(3)}) translate(${-px} -118)">${kalan.map(parca).join('')}${E(234, 112, 13, 20, 'none', 'var(--ink)', 1.4, 0, 'stroke-dasharray:4 3')}${kD}${kalan.map(no).join('')}${Y(S.t(239, 118, 'I', { a: 'middle', c: 'b' }))}</g>`;
      const ik = boru([[244, 236], [243, 120], [243, -6]], 22, VEN, VENK);
      const kok = boru([[222, 252], [224, 190], [230, 150]], 13, M(R('clin'), 58), M(R('clin'), 72, 'black')) + boru([[238, 252], [236, 200], [232, 158]], 5, KAN, KANK) + boru([[208, 252], [212, 196], [222, 142]], 5, SAFRA, M(SAFRA, 70, 'black'));
      const bx = G(kay, S.dar ? 10 : 6, giden.map(parca).join('') + gD + giden.map(no).join(''));
      let s = G(S.dar ? (sag ? 46 : 14) : (sag ? 118 : 96), S.dar ? 70 : 56, ik + kok + don + bx, k);
      const bas = sag ? { x: S.dar ? 8 : 24, a: undefined } : { x: S.w - 8, a: 'end' };
      s += S.t(bas.x, S.dar ? 22 : 26, 'Injerto: ' + al.map((n) => SEG[n][3]).join(', '), { c: 'b', a: bas.a, renk: 'accent-ink' }) + S.t(bas.x, S.dar ? 43 : 47, 'Receptor: ' + { lat: 'niño', sol: 'niño o receptor pequeño', sag: 'adulto' }[p.r], { c: 'k', a: bas.a });
      /* damar lejantı */
      const lj = [['Venas hepáticas, vena cava', VEN], ['Vena porta', M(R('clin'), 58)], ['Arteria hepática', KAN], ['Vía biliar', SAFRA]], lx = S.dar ? [8, 200, 8, 200] : [24, 226, 336, 456];
      s += lj.map(([ad, r], i) => { const y = S.dar ? 312 + Math.floor(i / 2) * 24 : 356; return P(`M${lx[i]} ${y - 5}h18`, 'none', r, 7) + S.t(lx[i] + 26, y, S.dar && i === 0 ? 'Vena hepática y cava' : ad, { c: 'k' }); }).join('');
      return s;
    },
    metin: (p) => `${{ lat: `<b>Segmentectomía lateral izquierda (II, III):</b> para un receptor pediátrico. ${K(441)}`, sol: `<b>Hepatectomía izquierda (II, III, IV):</b> para un receptor pediátrico o pequeño; técnicamente más fácil y más corta. ${K('441–442')}`, sag: `<b>Hepatectomía derecha (V–VIII):</b> de adulto a adulto. Injerto de 500–1000 g; al donante le queda alrededor de un tercio; más difícil y más arriesgada. ${K(442)}` }[p.r]} ${p.h === 0 ? 'Avance semana a semana: el hígado restante crece.' : p.h < 2 ? 'El hígado restante se está regenerando.' : `El hígado del donante recupera su tamaño anterior en 2–3 semanas. ${K(441)}`} El segmento I, detrás, se muestra con línea discontinua. El crecimiento es esquemático. ${K(442)}`
  });

  /* ================= 11. Canlı akciğer vericisi ================= */
  const TRA = (w = 1) => P('M0 -112V-40', 'none', KEMIKK, 17 * w, 'stroke-linecap:butt') + boru([[0, -46], [-12, -30], [-30, -16]], 9, M(R('basic'), 10), KEMIKK) + boru([[0, -46], [14, -28], [32, -14]], 8, M(R('basic'), 10), KEMIKK) + P('M0 -112V-40', 'none', M(R('basic'), 10), 13 * w, 'stroke-linecap:butt') + [...Array(6)].map((_, k) => P(`M-7 ${-108 + k * 11}q7 5 14 0`, 'none', KEMIKK, 2.6)).join('');
  function verici(o) { return TRA() + G(-34, -2, akciger('sag', o.sag || {}), 1) + G(36, -2, akciger('sol', o.sol || {}), 1); }
  const lobCiz = (yan, x, y, s, bag) => G(x, y, (yan === 'sag' ? P(LUR[2], M(R('accent'), 60), 'var(--ink)', 2) + (bag ? '' : '') : P(LUL[1], M(R('accent'), 60), 'var(--ink)', 2)) + P(egri(yan === 'sag' ? [[-10, 46], [-26, 42], [-40, 44]] : [[24, 48], [34, 42], [44, 46]]), 'none', M('var(--paper)', 80, AKCK), 2.4), s);
  function yakin(S, adim, t) {
    const W = S.w, cx = W / 2, y0 = 0, sc = S.dar ? 1.28 : 1.62, oy = S.dar ? 196 : 216, hava = adim === 4 ? (RM ? 1 : yum(Math.sin(t * 1.5), -0.8, 0.8)) : 0.75;
    const son = adim === 5 ? 1 - 0.42 * (RM ? 1 : yum(t, 0.3, 2.8)) : adim >= 2 && adim < 4 ? 0.82 : 1 + (hava - 0.75) * 0.1, ayr = adim === 5 ? (RM ? 1 : yum(t, 3, 5)) : 0;
    const sol = 1 + 0.05 * Math.sin(RM ? 0 : t * 1.5), dam = adim >= 3 ? (RM ? 1 : adim > 3 ? 1 : yum(t, 0.3, 3)) : 0;
    let g = G(36, -2, akciger('sol'), sol) + G(-34, -2, akciger('sag', { vurgu: 2, yok: ayr > 0.02 ? [2] : [], iz: true, renk: adim === 5 || (adim > 1 && adim < 4) ? M(R('crit'), 42) : AKC }), son);
    if (ayr > 0.02) g += lobCiz('sag', -34 - ayr * 34, -2 + ayr * 20, son, false);
    g += TRA(1.35);
    /* pulmoner arter: sağ alt loba giden dal */
    const pw = lerp(5, 12, dam), py = [[6, 20], [-8, 8], [-30, 8], [-48, 30]].map(([x, y]) => [x, y + 2]);
    if (!ayr) g += boru(py, pw, VEN, VENK) + akar(py, t, { n: Math.round(lerp(3, 7, dam)), hiz: 0.3, r: pw * 0.26, renk: M(R('basic'), 88), kenar: VENK }); else g += boru([[6, 22], [-8, 10], [-22, 9]], pw, VEN, VENK) + P('M-24 2v15M-28 2v15', 'none', 'var(--ink)', 2.4) + boru([[6, 42], [-8, 33], [-22, 31]], pw * 0.8, KAN, KANK) + P('M-24 25v13M-28 25v13', 'none', 'var(--ink)', 2.4) + boru([[-27, -20], [-33, -10], [-37, 1]], 7, M(R('basic'), 10), KEMIKK) + P('M-43 0l11 4M-44 4l11 4', 'none', 'var(--ink)', 2.2);
    /* tüpler */
    const tup = (d, w) => P(d, 'none', 'var(--ink)', w + 1.8, 'stroke-linecap:butt') + P(d, 'none', M(R('clin'), 26), w, 'stroke-linecap:butt') + P(d, 'none', 'white', w * 0.24, 'stroke-linecap:butt;opacity:.6');
    const kaf = (x, y, a, b, c, r = 0) => E(x, y, a, b, M(R(c), 46), R(c), 1.3, r, 'fill-opacity:.82');
    if (adim <= 1) g += kaf(0, -80, 8.4, 11, 'accent') + tup('M0 -140V-58', 7) + P(`M0 -140V${-50}Q${f(Math.sin(RM ? 1 : t) * -6)} -42 ${f(Math.sin(RM ? 1 : t) * -16)} ${f(-34 + Math.abs(Math.sin(RM ? 1 : t)) * 6)}`, 'none', 'black', 2.8) + C(Math.sin(RM ? 1 : t) * -16, -34 + Math.abs(Math.sin(RM ? 1 : t)) * 6, 2.6, R('warn'), 'black', 0.6);
    else g += kaf(0, -82, 8.4, 9, 'accent') + tup('M-2.8 -140V-60', 5) + kaf(18, -27, 5, 8, 'basic', -48) + tup('M3 -140V-58Q4 -44 24 -22', 4.6);
    let s = G(cx + (S.dar ? 4 : 0), oy + y0, g, sc);
    if (adim === 4) s += saat(S.dar ? 46 : 96, 60, RM ? 0.7 : (t * 0.12) % 1, 22) + S.t(S.dar ? 46 : 96, 104, '5–10 min', { a: 'middle', c: 'b k' }) + G(S.dar ? 316 : 540, 64, Q(-12, -34, 24, 48, 4, M(R('basic'), 10), 'var(--ink)') + Q(-10, -10, 20, 22, 2, M(R('crit'), 40)) + Q(-5, -42, 10, 9, 2, KOYU) + P('M0 14V40', 'none', KOYU, 2)) + S.t(S.dar ? 352 : 540, 124, S.dar ? ['Heparina', 'y esteroide'] : 'Heparina + esteroide', { a: S.dar ? 'end' : 'middle', c: 'b k' });
    const et = [null, ['Fibrobroncoscopio', 'pasa por un tubo de luz única'], ['Luz bronquial a la izquierda;', 'pueden aislarse ambos pulmones'], ['Se dilata la', 'arteria pulmonar'], null, ['Muñones: bronquio,', 'arteria y vena']][adim];
    if (et) s += S.dar ? S.t(10, 344, et.join(' '), { c: 'b k' }) : S.t(20, 40, et, { c: 'b k' });
    return s + S.t(S.dar ? 10 : 20, S.dar ? 366 : 336, 'Dcho.', { c: 'k m' }) + S.t(W - (S.dar ? 10 : 20), S.dar ? 366 : 336, 'Izq.', { c: 'k m', a: 'end' });
  }
  const AKM = { 0: `<b>Dos donantes, un receptor.</b> El lóbulo inferior derecho del donante 1 y el lóbulo inferior izquierdo del donante 2 sustituyen los dos pulmones del receptor. Las tres inducciones anestésicas exigen coordinar los tiempos. ${K(443)}`,
    1: `<b>Tubo de luz única.</b> Tras la inducción y antes de la incisión se evalúa con fibrobroncoscopia. ${K('443–444')}`, 2: `<b>Tubo de doble luz izquierdo.</b> Cuando se decide continuar, se cambia el tubo; tras colocar al paciente se vuelve a confirmar su posición con fibrobroncoscopio. ${K(444)}`,
    3: `<b>Prostaglandina E1.</b> La infusión dilata los vasos pulmonares; se titula evitando la hipotensión. ${K(444)}`, 4: `<b>Nueva ventilación.</b> Al terminar la movilización, el pulmón se ventila durante 5–10 minutos y se administran heparina y esteroide. ${K(444)}`, 5: `<b>Desinflado y separación del lóbulo.</b> Para una anastomosis satisfactoria se necesitan muñones suficientes de bronquio, arteria y vena. ${K('443–444')}` };
  VIZ.yb08_akciger = (el) => window.SEKIL.sahne(el, {
    baslik: 'Trasplante lobar pulmonar de donante vivo', vb: [640, 350], vbDar: [360, 380], hareket: true,
    secenek: { id: 'a', ad: 'Paso', liste: ['Tres operaciones', '1 · Broncoscopia', '2 · Tubo de doble luz', '3 · PGE1', '4 · Ventilación', '5 · Se separa el lóbulo'].map((ad, i) => ({ d: String(i), ad })) },
    ciz: (S, t, p) => {
      if (p.a !== '0') return yakin(S, +p.a, t);
      const dg = RM ? 99 : t % 9, u = yum(dg, 1, 4.6), D = S.dar, k = D ? 0.72 : 1, v1 = D ? [86, 108] : [112, 178], v2 = D ? [272, 108] : [528, 178], al = D ? [180, 290] : [320, 214], ak = D ? 0.86 : 1.16;
      const yer = (v, yan) => { const a = yan === 'sag' ? -34 : 36; return [lerp(v[0] + a * k, al[0] + a * ak * 0.86, u), lerp(v[1] - 2 * k, al[1] - 22 * ak, u) - Math.sin(u * Math.PI) * (D ? 0 : 46), lerp(k, ak * 1.28, u)]; };
      let s = G(...v1, verici({ sag: { yok: [2], iz: true } }), k) + G(...v2, verici({ sol: { yok: [1], iz: true } }), k);
      s += G(...al, TRA() + [...LUR].map((d) => G(-34, -2, P(d, M('var(--muted)', 7), 'var(--muted)', 1.3, 'stroke-dasharray:5 4'))).join('') + [...LUL].map((d) => G(36, -2, P(d, M('var(--muted)', 7), 'var(--muted)', 1.3, 'stroke-dasharray:5 4'))).join(''), ak);
      const A = yer(v1, 'sag'), B = yer(v2, 'sol');
      if (u > 0.96) { const q = (p0) => p0.map(([x, y]) => [al[0] + x * ak, al[1] + y * ak]); s += boru(q([[-26, -18], [-36, 4], [-48, 28]]), 7, M(R('basic'), 10), KEMIKK) + boru(q([[-6, 4], [-26, 14], [-44, 36]]), 6, VEN, VENK) + boru(q([[-6, 16], [-24, 26], [-42, 44]]), 5, KAN, KANK) + boru(q([[28, -16], [44, 4], [62, 28]]), 7, M(R('basic'), 10), KEMIKK) + boru(q([[6, 4], [34, 14], [56, 36]]), 6, VEN, VENK) + boru(q([[6, 16], [34, 28], [56, 44]]), 5, KAN, KANK); }
      s += lobCiz('sag', A[0], A[1], A[2]) + lobCiz('sol', B[0], B[1], B[2]);
      return s + S.t(v1[0], D ? 18 : 48, 'Donante 1', { a: 'middle', c: 'b' }) + S.t(v2[0], D ? 18 : 48, 'Donante 2', { a: 'middle', c: 'b' }) + S.t(al[0] + (D ? 22 : 0), D ? 206 : 62, 'Receptor', { a: D ? 'start' : 'middle', c: 'b' }) + S.t(v1[0] - (D ? 78 : 0), D ? 182 : 272, 'Lób. inf. dcho.', { a: D ? 'start' : 'middle', c: 'k', renk: 'accent-ink' }) + S.t(v2[0] + (D ? 78 : 0), D ? 182 : 272, 'Lób. inf. izq.', { a: D ? 'end' : 'middle', c: 'k', renk: 'accent-ink' });
    },
    metin: (p) => AKM[p.a]
  });

  /* ================= 12. İskemi–reperfüzyon: hücre ================= */
  VIZ.yb08_hucre = (el) => window.SEKIL.sahne(el, {
    baslik: 'La célula en la isquemia y la reperfusión', vb: [640, 420], vbDar: [360, 470], hareket: true,
    secenek: { id: 'd', ad: 'Estado', liste: [{ d: 'n', ad: 'Normal' }, { d: 'i', ad: 'Isquemia caliente' }, { d: 's', ad: 'Isquemia fría (4 °C)' }, { d: 'r', ad: 'Reperfusión' }] },
    ciz: (S, t, p) => {
      const D = S.dar, W = S.w, is = p.d === 'i' || p.d === 's', tt = RM ? 99 : t, hz = p.d === 'i' ? 0.16 : 0.035, h = p.d === 'n' ? 0 : is ? clamp(tt * hz, 0, 0.96) : 1, atp = p.d === 'r' ? 0.12 : 1 - h, ak = !is, rp = p.d === 'r', z = rp ? yum(tt, 1, 7) : 0;
      const kH = D ? 96 : 100, acik = 3 + h * 13; let s = '';
      /* kapiller */
      s += Q(0, 18, W, kH, 0, M(R('crit'), 12)) + P(`M0 18H${W}`, 'none', CIZGI, 5);
      const en = D ? 90 : 107;
      for (let x = -en / 2; x < W; x += en) s += P(`M${f(x + acik / 2)} ${kH + 18}C${f(x + en * 0.25)} ${kH + 8} ${f(x + en * 0.75)} ${kH + 8} ${f(x + en - acik / 2)} ${kH + 18}C${f(x + en * 0.8)} ${kH + 32} ${f(x + en * 0.2)} ${kH + 32} ${f(x + acik / 2)} ${kH + 18}Z`, M(R('crit'), 34), CIZGI, 1.4) + E(x + en / 2, kH + 20, 14, 5, M(R('crit'), 62), CIZGI, 1);
      for (let k = 0; k < (D ? 8 : 13); k++) { const u = ((k * 0.381) % 1 + (ak && !RM ? t * (rp ? 0.11 : 0.14) : 0)) % 1, y = 34 + (k * 37 % 62); s += E(u * (W + 30) - 15, y, 12, 8, is ? M(R('basic'), 44, M(R('crit'), 50)) : KAN, KANK, 1) + E(u * (W + 30) - 15, y, 5.5, 3.2, M(is ? R('basic') : R('crit'), 46), 'none'); }
      s += S.t(10, 34, is ? 'Cesó el flujo sanguíneo' : 'Capilar', { c: 'b k' });
      /* hücre */
      const cx = W / 2, cy = D ? 310 : 284, a = (D ? 148 : 232) * (1 + h * 0.09), b = (D ? 108 : 104) * (1 + h * 0.17), pts = [], zar = M(R('warn'), 78, 'var(--ink)'), ic = M(R('warn'), lerp(26, 14, h));
      for (let k = 0; k < 96; k++) { const q = k / 96 * 6.283, w = 1 + 0.018 * Math.sin(q * 7 + 1) * (1 - h * 0.6); pts.push([cx + Math.sign(Math.cos(q)) * Math.pow(Math.abs(Math.cos(q)), 0.8) * a * w, cy + Math.sign(Math.sin(q)) * Math.pow(Math.abs(Math.sin(q)), 0.8) * b * w]); }
      s += P(dd(pts, true), ic, 'none');
      const dz = z > 0.05 ? `;stroke-dasharray:${f(lerp(80, 26, z))} ${f(lerp(2, 16, z))}` : '';
      s += P(dd(pts, true), 'none', zar, 8, dz.slice(1)) + P(dd(pts, true), 'none', ic, 3, dz.slice(1));
      /* çekirdek */
      const nx = cx + (D ? 44 : 60), ny = cy + (D ? 34 : 8), nr = lerp(D ? 32 : 38, 24, z); s += C(nx, ny, nr, M(R('basic'), 34), VENK, 2) + (z > 0.4 ? [[-8, -6, 9], [8, 4, 8], [-5, 10, 6]].map(([x, y, r]) => C(nx + x, ny + y, r, VENK)).join('') : C(nx + 7, ny - 5, 8, VENK) + P(`M${nx - 20} ${ny + 4}q8 -8 14 2t14 4`, 'none', VEN, 2.4));
      /* mitokondri */
      const mit = (x, y, r, o) => G(x, y, E(0, 0, 34 * (1 + h * 0.12), 16 * (1 + h * 0.3), M(R('clin'), lerp(56, 26, o)), M(R('clin'), 78, 'var(--ink)'), 2) + P(`M-24 -2${[...Array(5)].map((_, k) => `q4 ${f((k % 2 ? 1 : -1) * lerp(13, 5, o))} 9 0`).join('')}`, 'none', M(R('clin'), 78, 'var(--ink)'), f(lerp(2.2, 1.1, o))), 1, r);
      s += mit(cx - (D ? 74 : 110), cy + (D ? 30 : 34), -14, 1 - atp) + mit(cx - (D ? 12 : 20), cy + (D ? 72 : 58), 10, 1 - atp);
      /* ATP */
      const AT = D ? [[-100, 0], [-60, -8], [-20, 8], [-108, 58], [-50, 62], [-30, 40], [6, 40], [8, -6], [-82, 72], [36, 84], [-4, 22], [90, 70]] : [[-170, 0], [-140, -20], [-90, -14], [-50, 4], [-180, 34], [-60, 50], [-30, 24], [10, 20], [-150, 62], [40, 70], [100, 56], [150, 40]];
      AT.forEach(([x, y], k) => { if (k < Math.round(AT.length * atp)) { const w = RM ? 0 : Math.sin(t * 1.8 + k) * 3; s += P(`M${f(cx + x)} ${f(cy + y + w - 8)}l3 5 6 1 -4 4 1 6 -6 -3 -6 3 1 -6 -4 -4 6 -1Z`, R('accent'), 'var(--ink)', 0.8); } });
      /* pompa (üst zar) ve Na kanalı */
      const px = cx - (D ? 62 : 110), ky = cx + (D ? 92 : 150), yz = (x) => { let en2 = 1e9, yy = cy - b; pts.forEach((q) => { if (q[1] < cy && Math.abs(q[0] - x) < en2) { en2 = Math.abs(q[0] - x); yy = q[1]; } }); return yy; }, py = yz(px), qy = yz(ky), cal = atp > 0.3;
      const don = cal && !RM ? Math.sin(t * 2.4) * 7 : 0, pr = cal ? R('ok') : M('var(--muted)', 60);
      s += G(px, py, P(`M-20 -19C-24 -6 -24 8 -18 20L-3 20L${f(-4 + don)} 0L-3 -19Z`, M(pr, 62), pr, 2) + P(`M20 -19C24 -6 24 8 18 20L3 20L${f(4 + don)} 0L3 -19Z`, M(pr, 62), pr, 2) + (cal ? '' : P('M-12 -12L12 12M12 -12L-12 12', 'none', R('crit'), 4)));
      s += G(ky, qy, E(-9, 0, 7, 18, M(R('basic'), 50), VENK, 1.6) + E(9, 0, 7, 18, M(R('basic'), 50), VENK, 1.6));
      const iyon = (x, y, r, ad) => C(x, y, 8.5, M(R(r), 78), 'var(--paper)', 1.4) + Y(`<g class="yb08-iyon">${S.t(x, y + 4, ad, { a: 'middle', c: 'b' })}</g>`);
      const u1 = RM ? 0.6 : (t * 0.55) % 1;
      if (cal) s += iyon(px - 7, lerp(py + 34, py - 32, u1), 'basic', 'Na') + iyon(px + 12, lerp(py - 32, py + 36, (u1 + 0.5) % 1), 'clin', 'K');
      const nn = Math.round(lerp(1, 5, h)); for (let k = 0; k < nn; k++) { const u = RM ? (k + 0.5) / nn : (t * (is || rp ? 0.35 : 0.14) + k / nn) % 1; s += iyon(ky + Math.sin(k * 3) * 3 + (u > 0.6 ? (u - 0.6) * (k % 2 ? -60 : 30) : 0), lerp(qy - 30, qy + 56, u), 'basic', 'Na'); }
      if (h > 0.15) for (let k = 0; k < 6; k++) { const u = RM ? 0.5 : (t * 0.25 + k / 6) % 1, yn = k % 2 ? 1 : -1; s += damla(cx + yn * lerp(a + (D ? 14 : 34), a - 30, u), cy - 40 + k * 18, 5, M(R('basic'), 62), VENK); }
      /* geçirgenlik sızıntısı */
      if (h > 0.35) for (let k = 0; k < 4; k++) { const x = en / 2 + en * Math.round((k + 0.4) * (W / en) / 4); if (x < W) s += C(x, kH + 14 + (RM ? 14 : (t * 12 + k * 7) % 30), 3, M(R('warn'), 72)); }
      /* reperfüzyon: nötrofil, antikor */
      if (rp) { for (let k = 0; k < 3; k++) { const u = clamp(z * 1.6 - k * 0.2, 0, 1), x = cx + (D ? [-120, 8, 128] : [-210, 0, 240])[k], y = lerp(60, kH + (D ? 46 : 42), u); s += G(x, y, C(0, 0, 16, M(R('ok'), 30), M(R('ok'), 78, 'var(--ink)'), 1.8) + C(-6, -3, 5.5, M(R('ok'), 78, 'var(--ink)')) + C(4, -6, 5, M(R('ok'), 78, 'var(--ink)')) + C(4, 5, 5.5, M(R('ok'), 78, 'var(--ink)')) + P('M-4 -5L4 -5L4 4', 'none', M(R('ok'), 78, 'var(--ink)'), 2.4)); }
        [[-0.55, -1], [0.18, -1], [0.62, 1]].forEach(([q, yn], k) => { const x = cx + q * a, y = cy + yn * b * 1.02 + yn * lerp(30, 6, z); s += G(x, y, P('M0 -14V0M0 0L-9 11M0 0L9 11M-12 8L-4 14M12 8L4 14', 'none', R('crit'), 3.4), 1, yn > 0 ? 180 : 0, z); }); }
      s += S.t(px, py + (D ? 48 : 52), cal ? 'La bomba funciona' : 'Bomba parada', { a: 'middle', c: 'b k', renk: cal ? 'ok' : 'crit' });
      const by = S.h - 8; s += S.t(10, by, `ATP`, { c: 'b k' }) + Q(46, by - 12, D ? 90 : 150, 13, 6, M('var(--muted)', 14), KOYU, 1) + Q(46, by - 12, (D ? 90 : 150) * atp, 13, 6, R('accent'));
      if (p.d === 's') s += S.t(W - 10, by, '4 °C: se ralentiza, no se detiene', { a: 'end', c: 'b k', renk: 'basic' });
      return s;
    },
    metin: (p) => ({ n: `<b>Normal.</b> El oxígeno llega a la mitocondria y se produce ATP; la bomba Na⁺/K⁺ expulsa sodio e introduce potasio. ${K(444)}`, i: `<b>Isquemia caliente.</b> Se agotan el ATP y el glucógeno, la bomba se detiene y entran sodio y agua: la célula se hincha. Disminuyen el AMPc y la actividad de la adenilato ciclasa, y aumenta la permeabilidad vascular. ${K(444)}`, s: `<b>Isquemia fría.</b> El frío frena el metabolismo, pero no lo detiene: el mismo deterioro llega más tarde. Los metabolitos y el calcio intracelular limitan el tiempo de almacenamiento. ${K(444)}`, r: `<b>Reperfusión.</b> La sangre vuelve; entran en juego la muerte por necrosis, apoptosis y autofagia, el complemento, los anticuerpos naturales y la inmunidad innata y adquirida. ${K(444)}` }[p.d])
  });

  /* ================= 13. Organ koruma ================= */
  const ORG = [['Pulmón', 4, (r) => G(-22, 2, akciger('sag', { renk: r(AKC) }), 0.6) + G(22, 2, akciger('sol', { renk: r(AKC) }), 0.6)], ['Corazón', 6, (r) => G(0, 4, kalp({ renk: r(M(R('crit'), 58)) }), 0.68)], ['Hígado', 12, (r) => G(0, 0, karac({ renk: r(M(R('crit'), 62, R('warn'))) }), 0.66)], ['Riñón', 24, (r) => G(-6, -2, bobrek({ renk: r(DOKU) }), 0.62)]];
  const term = (S, x, y, h, a, b, r) => { const Y0 = (v) => y + h - (v / 40) * h; return Q(x - 8, y - 8, 16, h + 14, 8, 'var(--paper)', 'var(--ink)', 1.6) + C(x, y + h + 12, 13, r, 'var(--ink)', 1.6) + Q(x - 4, Y0(b), 8, h + 10 - (Y0(b) - y), 3, r) + (a == null ? '' : Q(x + 9, Y0(b), 5, Y0(a) - Y0(b), 2, r)); };
  const YOL = { 1: ['yik', 'sts', 'sts'], 2: ['yik', 'sts', 'mak'], 3: ['yik', 'hip', 'sts'], 4: ['yik', 'hip', 'mak'], 5: ['bol', 'sts', 'isi'], 6: ['bol', 'nor', 'mak'] };
  const YAD = { yik: 'Lavado frío', sts: 'Frío estático', mak: 'Perfusión con máquina', hip: 'Máquina hipotérmica', nor: 'Máquina normotérmica', bol: 'Perfusión regional', isi: 'Recalentamiento controlado' };
  function makine(t, r, rk, o2) {
    const hat1 = [[-64, 34], [-64, 58], [-20, 60], [-6, 60]], hat2 = [[26, 60], [66, 60], [68, 28], [68, -6], [50, -18], [36, -18]], don = RM ? 0 : t * 90;
    let s = boru([[-34, 18], [-64, 22], [-64, 58], [-20, 60], [0, 60]], 6, r, rk) + boru([[10, 60], [66, 60], [68, 20], [60, -18], [34, -18]], 6, r, rk);
    s += akar(hat1, t, { n: 3, hiz: 0.35, r: 2.6, renk: 'white', kenar: rk }) + akar(hat2, t, { n: 5, hiz: 0.25, r: 2.6, renk: 'white', kenar: rk });
    s += P('M-50 -34L38 -34L32 30L-44 30Z', M(R('basic'), 8), KOYU, 2) + P('M-48 8L36 8L32 30L-44 30Z', M(r, 45), 'none') + G(-8, -4, bobrek({ renk: o2 ? DOKU : M(DOKU, 66) }), 0.44) + P('M-54 -36H42', 'none', KOYU, 5);
    s += C(4, 60, 18, GOVDE, 'var(--ink)', 1.8) + G(4, 60, P('M-11 0H11', 'none', KOYU, 5) + C(-11, 0, 4.5, 'var(--ink)') + C(11, 0, 4.5, 'var(--ink)'), 1, don);
    s += Q(56, 2, 25, 38, 5, M(o2 ? R('crit') : R('basic'), 24), 'var(--ink)', 1.6) + P('M62 8V34M68 8V34M74 8V34', 'none', o2 ? R('crit') : VEN, 1.8);
    if (o2) s += P('M96 12L84 16', 'none', R('ok'), 4) + [0, 1, 2].map((k) => C(lerp(104, 86, RM ? k / 3 : (t * 0.6 + k / 3) % 1), 12 + k * 2, 3, R('ok'))).join('');
    return s;
  }
  function asama(S, ad, t) {
    if (ad === 'yik') return P('M-6 -70H6', 'none', KOYU, 4) + P('M-20 -66H20L17 -26C10 -18 -10 -18 -17 -26Z', M(R('basic'), 12), KOYU, 1.8) + P('M-18.5 -50H18.5L17 -26C10 -18 -10 -18 -17 -26Z', M(R('basic'), 42), 'none') + boru([[0, -20], [0, 0], [44, 2], [46, 22], [26, 26]], 5, M(R('basic'), 34), VENK) + akar([[0, -20], [0, 0], [44, 2], [46, 22], [26, 26]], t, { n: 5, hiz: 0.4, r: 2.4, renk: 'white', kenar: VENK }) + G(-4, 34, bobrek({ renk: M(DOKU, 62) }), 0.6);
    if (ad === 'sts') return G(0, 14, buzKab(G(-4, -12, bobrek({ renk: M(DOKU, 62, M(R('basic'), 40)) }), 0.6)), 1.05);
    if (ad === 'bol') { const hat = [[-4, 46], [-4, 66], [40, 68], [56, 50], [56, -40], [30, -50], [4, -46]]; return boru(hat, 6, KAN, KANK) + akar(hat, t, { n: 7, hiz: 0.2, r: 2.6, renk: 'white', kenar: KANK }) + boru([[-14, -66], [-14, 0], [-14, 66]], 13, KAN, KANK) + P('M-30 -56L2 -56M-30 -50L2 -50', 'none', 'var(--ink)', 3) + G(-46, 2, `<g transform="scale(1 1)">${bobrek()}</g>`, 0.42) + G(20, 2, `<g transform="scale(-1 1)">${bobrek()}</g>`, 0.42) + C(56, 18, 15, GOVDE, 'var(--ink)', 1.8) + G(56, 18, P('M-9 0H9', 'none', KOYU, 4) + C(-9, 0, 4, 'var(--ink)') + C(9, 0, 4, 'var(--ink)'), 1, RM ? 0 : t * 90) + Q(45, -30, 22, 28, 4, M(R('crit'), 24), 'var(--ink)') + P('M51 -26V-6M56 -26V-6M61 -26V-6', 'none', R('crit'), 1.6); }
    if (ad === 'isi') { const u = RM ? 1 : (t % 6) / 6; return makine(t, M(R('crit'), u * 100, R('basic')), VENK, u > 0.6); }
    return ad === 'nor' ? makine(t, KAN, KANK, true) : ad === 'hip' ? makine(t, VEN, VENK, false) : makine(t, M(R('clin'), 55), M(R('clin'), 72, 'black'), false);
  }
  const KPK = { sts: `El almacenamiento estático en frío es a 4 °C. ${K(444)}`, hip: `La perfusión hipotérmica se realiza a 4–10 °C. ${K(444)}`, nor: `La perfusión normotérmica es a 35–37 °C; debe añadirse oxígeno. ${K('444–445')}` };
  VIZ.yb08_koruma = (el) => gorunum(el, [
    { ad: 'Duración', cfg: { baslik: 'Límites de isquemia fría de los órganos', vb: [640, 380], vbDar: [360, 520],
      param: [{ id: 's', ad: 'Tiempo en isquemia fría', min: 0, max: 30, adim: 1, deger: 5, birim: 'horas' }],
      ciz: (S, t, p) => {
        const D = S.dar; let s = '';
        ORG.forEach(([ad, sn, c], k) => { const x = D ? 94 + (k % 2) * 172 : 84 + k * 157, y = D ? 70 + Math.floor(k / 2) * 138 : 74, g = p.s > sn, so = (r) => (g ? M(r, 26, 'var(--muted)') : r);
          s += G(x, y, buzKab(G(0, -16, c(so))), D ? 1.1 : 1.08) + S.t(x, y + 62, ad, { a: 'middle', c: 'b k', renk: g ? 'crit' : 'ok' }); });
        const x0 = D ? 84 : 92, x1 = S.w - 16, X = (v) => lerp(x0, x1, v / 30), y0 = D ? 312 : 182, dy = D ? 40 : 38;
        [0, 6, 12, 18, 24, 30].forEach((v) => { s += `<line x1="${f(X(v))}" x2="${f(X(v))}" y1="${y0 - 8}" y2="${y0 + dy * 4 - 6}" class="sk-izgara"/>` + S.t(X(v), y0 + dy * 4 + 12, v, { a: 'middle', c: 'k m' }); });
        ORG.forEach(([ad, sn], k) => { const y = y0 + k * dy, g = p.s > sn; s += S.t(x0 - 8, y + 15, ad, { a: 'end', c: 'b k' }) + Q(X(0), y, X(sn) - X(0), 22, 5, M(R('basic'), 26), M(R('basic'), 60), 1.2) + Q(X(0), y, X(Math.min(p.s, sn)) - X(0), 22, 5, g ? M(R('crit'), 58) : M(R('ok'), 62)) + (g ? Q(X(sn), y + 7, X(p.s) - X(sn), 8, 2, M(R('crit'), 34)) : '') + (g && X(p.s) < X(sn) + 48 ? (sn > 11 ? S.t(X(sn) - 6, y + 16, sn + ' sa', { a: 'end', c: 'b k' }) : S.t(X(p.s) + 8, y + 16, sn + ' sa', { c: 'b k' })) : S.t(X(sn) + 8, y + 16, sn + ' sa', { c: 'b k' })); });
        s += S.cizgi([[X(p.s), y0 - 12], [X(p.s), y0 + dy * 4 - 6]], { renk: 'ink', w: 2 }) + P(`M${f(X(p.s))} ${y0 - 8}l-6 -10h12Z`, 'var(--ink)');
        return s + S.t((x0 + x1) / 2, S.h - 10, 'Isquemia fría (horas)', { a: 'middle', c: 'k m' });
      },
      metin: (p) => { const ic = ORG.filter((o) => p.s <= o[1]).map((o) => o[0].toLowerCase()), d = ORG.filter((o) => p.s > o[1]).map((o) => o[0].toLowerCase()); return `<b>Hora ${p.s}.</b> ${ic.length ? 'Dentro del límite generalmente aceptado: ' + ic.join(', ') + '.' : 'Se superó el límite de los cuatro órganos.'} ${d.length && ic.length ? 'Superan el límite: ' + d.join(', ') + '.' : ''} Límites: riñón 24, hígado 12, corazón 6, pulmón 4 horas. ${K(444)}`; } } },
    { ad: 'Vías de perfusión', cfg: { baslik: 'Combinaciones de técnicas en la obtención, el almacenamiento y el trasplante', vb: [640, 300], vbDar: [360, 610], hareket: true,
      secenek: { id: 'y', ad: 'Ruta', liste: [1, 2, 3, 4, 5, 6].map((n) => ({ d: String(n), ad: n + '.ª ruta' })) },
      ciz: (S, t, p) => {
        const D = S.dar, yl = YOL[p.y], ev = ['Obtención', 'Almacenamiento', 'Trasplante'], ak = RM ? -1 : Math.floor(t / 3) % 3; let s = '';
        yl.forEach((ad, k) => { const x = D ? 128 : 92 + k * 186, y = D ? 106 + k * 196 : 142, on = ak < 0 || ak === k;
          s += S.t(D ? 8 : x, D ? y - 84 : 22, ev[k], { a: D ? 'start' : 'middle', c: 'k m' }) + G(x, y, asama(S, ad, t), D ? 1 : 1, 0, on ? 1 : 0.62) + (D ? S.t(232, y - 84, YAD[ad], { a: 'middle', c: 'b k', renk: on ? 'accent-ink' : 'ink' }) : S.t(x, 254, YAD[ad], { a: 'middle', c: 'b k', renk: on ? 'accent-ink' : 'ink' }));
          if (k < 2) s += D ? '' : S.ok([[x + 84, 36], [x + 104, 36]], { renk: 'accent', w: 3 }); });
        const d = yl[1], tr = d === 'nor' ? [35, 37, KAN] : d === 'hip' ? [4, 10, VEN] : [null, 4, VEN], tx = D ? 270 : 566, ty = D ? 264 : 70, th = D ? 100 : 130, Yv = (v) => ty + th - v / 40 * th;
        s += term(S, tx, ty, th, ...tr);
        [[35, 37, '35–37'], [12, 30, '12–30'], [4, 10, '4–10']].forEach(([a, b, yz]) => { const on = (d === 'nor' && a === 35) || (d === 'hip' && a === 4); s += P(`M${tx + 17} ${f(Yv(b))}V${f(Yv(a))}`, 'none', on ? 'var(--ink)' : KOYU, on ? 4 : 2) + S.t(tx + 24, (Yv(a) + Yv(b)) / 2 + 5, yz, { c: on ? 'b k' : 'k m' }); });
        return s + S.t(tx + (D ? 12 : 14), ty - 18, d === 'sts' ? '4 °C' : 'Almac. °C', { a: 'middle', c: 'b k' });
      },
      metin: (p) => `<b>Ruta ${p.y}:</b> ${YOL[p.y].map((a) => YAD[a].toLocaleLowerCase('es')).join(' → ')}. ${K(445)} ${KPK[YOL[p.y][1]]} El intervalo medio del termómetro (12–30 °C) es subnormotérmico. ${K(444)}` } }
  ]);
})();
