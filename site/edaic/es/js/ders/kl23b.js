(function () {
  'use strict';
  const VIZ = window.VIZ;
  const O = () => window.KL23B_OKUMA || (typeof KL23B_OKUMA !== 'undefined' ? KL23B_OKUMA : {});

  /* ---------- ortak çizim yardımcıları ---------- */
  const f = (v) => (Math.round(+v * 10) / 10).toString();
  const C = (n) => `var(--kl23b-${n})`;                 /* derse özgü renkler (kl23b.css, iki tema) */
  const US = (n) => `var(--kl23b-us${n})`;              /* ultrason ekranı: iki temada da koyu */
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w || 1.5};opacity:${o.o ?? 1}${o.k ? ';stroke-dasharray:' + o.k : ''};stroke-linejoin:round;stroke-linecap:round"/>`;
  const elips = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}"${o.r ? ` transform="rotate(${o.r} ${f(cx)} ${f(cy)})"` : ''} style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w || 1.5};opacity:${o.o ?? 1}${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const dYol = (pts) => 'M' + pts.map((q) => f(q[0]) + ' ' + f(q[1])).join('L');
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
  function bez(a, b, c, d, n = 20) {
    const o = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, v = 1 - u;
      o.push([v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1]]);
    }
    return o;
  }
  /* kapalı, hafif düzensiz organik kontur (kas, damar kesiti) */
  function blob(cx, cy, rx, ry, seed, j = 0.06, n = 12) {
    const r = rast(seed), p = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, k = 1 + (r() - 0.5) * 2 * j; p.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
    return egri(p, true);
  }
  function rast(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  /* yazıya zemin rengiyle hale (çizginin üstünde okunur) */
  const hale = (svg, zemin = 'var(--paper)', w = 4) => `<g style="stroke:${zemin};stroke-width:${w}px;stroke-linejoin:round;paint-order:stroke">${svg}</g>`;
  const hap = (S, x, y, s, o = {}) => {
    const w = String(s).length * (S.dar ? 8.6 : 7.4) + 18;
    return `<rect x="${f(x - w / 2)}" y="${f(y - 13)}" width="${f(w)}" height="26" rx="13" style="fill:${S.renk(o.dolgu || 'paper')};stroke:${S.renk(o.renk || 'clin')};stroke-width:1.4;opacity:.95"/>` + S.t(x, y + 5, s, { a: 'middle', c: 'b k', renk: o.yazi || 'ink' });
  };
  let kimlik = 0;

  /* ================= 1) Brakiyal pleksus haritası (dallar + secim ortak) =================
     u: proksimal → distal (0 kök, 1 terminal sinir), v: sefalik → kaudal. Geniş ekranda soldan sağa,
     dar ekranda yukarıdan aşağıya akar. */
  const NK = {
    C5: [0, 0], C6: [0, 0.2], C7: [0, 0.42], C8: [0, 0.64], T1: [0, 0.84],
    TU: [0.2, 0.1], TM: [0.2, 0.42], TL: [0.2, 0.74], TUe: [0.38, 0.1], TMe: [0.38, 0.42], TLe: [0.38, 0.74],
    CL: [0.6, 0.3], CP: [0.6, 0.5], CM: [0.6, 0.68], CLe: [0.78, 0.36], CPe: [0.78, 0.5], CMe: [0.78, 0.62],
    MJ: [0.88, 0.5], MC: [1, 0.04], AX: [1, 0.27], MED: [1, 0.5], RAD: [1, 0.73], ULN: [1, 0.96]
  };
  /* [kimlik, başlangıç, bitiş, kord üyeliği, arterin arkasında mı, kalınlık] */
  const SEG = [
    ['r5', 'C5', 'TU', 'LP', 0, 4], ['r6', 'C6', 'TU', 'LP', 0, 4], ['r7', 'C7', 'TM', 'LP', 0, 4], ['r8', 'C8', 'TL', 'MP', 0, 4], ['t1', 'T1', 'TL', 'MP', 0, 4],
    ['tu', 'TU', 'TUe', 'LP', 0, 6.5], ['tm', 'TM', 'TMe', 'LP', 0, 6], ['tl', 'TL', 'TLe', 'MP', 0, 6.5],
    ['dua', 'TUe', 'CL', 'L', 0, 4.5], ['dma', 'TMe', 'CL', 'L', 0, 4.5], ['dla', 'TLe', 'CM', 'M', 0, 4.5],
    ['dup', 'TUe', 'CP', 'P', 1, 4.5], ['dmp', 'TMe', 'CP', 'P', 1, 4.5], ['dlp', 'TLe', 'CP', 'P', 1, 4.5],
    ['cl', 'CL', 'CLe', 'L', 0, 7], ['cp', 'CP', 'CPe', 'P', 1, 7], ['cm', 'CM', 'CMe', 'M', 0, 7],
    ['mc', 'CLe', 'MC', 'L', 0, 4.5], ['mlat', 'CLe', 'MJ', 'L', 0, 4.5], ['mmed', 'CMe', 'MJ', 'M', 0, 4.5], ['med', 'MJ', 'MED', 'LM', 0, 5.5],
    ['ax', 'CPe', 'AX', 'P', 1, 4.5], ['rad', 'CPe', 'RAD', 'P', 1, 5.5], ['uln', 'CMe', 'ULN', 'M', 0, 5]
  ];
  const SEGI = Object.fromEntries(SEG.map((s) => [s[0], s]));
  const uvNok = (id) => {
    const s = SEGI[id], a = NK[s[1]], b = NK[s[2]], m = a[0] + (b[0] - a[0]) / 2;
    return bez(a, [m, a[1]], [m, b[1]], b, 22);
  };
  const UV = Object.fromEntries(SEG.map((s) => [s[0], uvNok(s[0])]));
  const vAt = (id, u) => { const p = UV[id]; let b = p[0]; p.forEach((q) => { if (Math.abs(q[0] - u) < Math.abs(b[0] - u)) b = q; }); return b[1]; };
  const harita = (dar) => dar ? ([u, v]) => [95 + v * 270, 70 + u * 400] : ([u, v]) => [70 + u * 420, 62 + v * 190];
  const DAL = [
    ['mc', 'MC', 'Musculocutáneo', ['Musculo-', 'cutáneo'], 0], ['ax', 'AX', 'Axilar', ['Axilar'], 1], ['med', 'MED', 'Mediano', ['Mediano'], 0],
    ['rad', 'RAD', 'Radial', ['Radial'], 1], ['uln', 'ULN', 'Cubital', ['Cubital'], 0]
  ];
  const BANT = [
    { ad: 'Escalenos', u: [0.06, 0.24], renk: C('kas'), o: 0.45 },
    { ad: '1.ª costilla', u: [0.34, 0.4], renk: C('kemik'), o: 0.9 },
    { ad: 'Clavícula', u: [0.45, 0.53], renk: C('kemik'), o: 0.55 }
  ];
  const BLOK = [
    { ad: 'Interescalénico', u: 0.12, v: 0.25, ru: 0.075, rv: 0.33 },
    { ad: 'Supraclavicular', u: 0.4, v: 0.45, ru: 0.065, rv: 0.42 },
    { ad: 'Infraclavicular', u: 0.68, v: 0.5, ru: 0.07, rv: 0.22 },
    { ad: 'Axilar', u: 0.94, v: 0.62, ru: 0.06, rv: 0.4 }
  ];
  function bulut(S, M, u, v, ru, rv, o = {}) {
    const [x, y] = M([u, v]);
    const rx = S.dar ? rv * 270 : ru * 420, ry = S.dar ? ru * 400 : rv * 190;
    return `<path d="${blob(x, y, rx, ry, o.seed || 7, 0.08, 10)}" style="fill:${S.renk(o.f || 'clin-soft')};stroke:${S.renk(o.s || 'clin')};stroke-width:1.6;opacity:${o.o ?? 0.75}${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  }
  /* sinir tüpü: hale + kenar + dolgu */
  function sinir(S, pts, w, o = {}) {
    const d = dYol(pts);
    let s = '';
    if (!o.arka) s += `<path d="${d}" style="fill:none;stroke:var(--paper);stroke-width:${w + 7};stroke-linecap:round;stroke-linejoin:round"/>`;
    s += `<path d="${d}" style="fill:none;stroke:${o.kenar || C('sinir-k')};stroke-width:${w + 2.6};stroke-linecap:round;stroke-linejoin:round;opacity:${o.o ?? 1}"/>`;
    s += `<path d="${d}" style="fill:none;stroke:${o.renk || C('sinir')};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round;opacity:${o.o ?? 1}"/>`;
    return s;
  }
  /* pleksusun tamamı; o.vurgu: 'L'|'M'|'P'|null, o.soluk: hepsini soldur, o.etiket: bant/bölge yazıları */
  function pleksus(S, t, o = {}) {
    const M = harita(S.dar), dar = S.dar;
    const P = (id) => UV[id].map(M);
    let s = '';
    /* anatomik işaretler: skalen kaslar, ilk kaburga, klavikula (bant), pektoralis minör (kesik çizgi) */
    BANT.forEach((b, k) => {
      const a = M([b.u[0], dar ? -0.1 : -0.12]), z = M([b.u[1], dar ? 1.0 : 1.08]);
      const x = Math.min(a[0], z[0]), y = Math.min(a[1], z[1]), w = Math.abs(z[0] - a[0]), h = Math.abs(z[1] - a[1]);
      s += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(Math.min(w, h) / 2)}" style="fill:${b.renk};stroke:${k ? C('kemik-k') : C('kas-k')};stroke-width:1.2;opacity:${b.o}"/>`;
    });
    const pk = [M([0.78, dar ? -0.1 : -0.12]), M([0.78, dar ? 1.0 : 1.08])];
    s += S.cizgi(pk, { renk: 'muted', w: 1.5, kesik: true });
    const vurgu = o.vurgu;
    const stil = (sg) => {
      if (o.soluk) return { o: 0.4 };
      if (!vurgu) return {};
      return sg[3].includes(vurgu) ? { renk: S.renk('clin'), kenar: S.renk('ink'), ek: 1.2 } : { o: 0.32 };
    };
    /* arkadaki yapılar → arter → öndeki yapılar */
    SEG.filter((sg) => sg[4]).forEach((sg) => { const st = stil(sg); s += sinir(S, P(sg[0]), sg[5] + (st.ek || 0), { arka: 1, renk: st.renk, kenar: st.kenar, o: (st.o ?? 1) * 0.75 }); });
    const art = [M([0.5, 0.5]), M([0.965, 0.5])];
    s += S.cizgi(art, { renk: 'crit', w: 19 }) + S.cizgi(art, { renk: 'crit-soft', w: 13 });
    if (vurgu === 'P') s += S.cizgi(UV.cp.map(M), { renk: 'clin', w: 3, kesik: true });
    if (t != null && !o.soluk) s += S.akis(art, t, { renk: 'crit', n: 5, hiz: 0.25, r: 3 });
    SEG.filter((sg) => !sg[4]).forEach((sg) => { const st = stil(sg); s += sinir(S, P(sg[0]), sg[5] + (st.ek || 0), { renk: st.renk, kenar: st.kenar, o: st.o }); });
    /* yazılar */
    const am = M([dar ? 0.66 : 0.56, 0.5]);
    s += hale(S.t(am[0] + (dar ? 5 : 0), am[1] + (dar ? 0 : 5), 'Arteria axilar', { a: 'middle', c: 'b k', renk: 'crit', r: dar ? 90 : 0 }));
    ['C5', 'C6', 'C7', 'C8', 'T1'].forEach((k) => { const q = M(NK[k]); s += dar ? S.t(q[0], q[1] - 14, k, { a: 'middle', c: 'b' }) : S.t(q[0] - 10, q[1] + 5, k, { a: 'end', c: 'b' }); });
    DAL.forEach(([id, uc, ad, iki, sira]) => {
      const q = M(NK[uc]), rk = (o.dalRenk && o.dalRenk[id]) || (vurgu && SEGI[id][3].includes(vurgu) ? 'clin' : 'ink');
      s += dar ? hale(S.t(q[0], q[1] + (sira ? 46 : 22), iki, { a: 'middle', c: 'b k', renk: rk })) : S.t(q[0] + 9, q[1] + 5, ad, { c: 'b k', renk: rk });
    });
    if (o.bolgeAd) {
      const Z = [['Raíces', 'Raíz', 0.1], ['Troncos', 'Tronco', 0.29], ['Divisiones', 'División', 0.49], ['Fascículos', 'Fascículo', 0.69], ['Ramas', 'Rama', 0.9]];
      Z.forEach(([g, d, u]) => { const q = M([u, 0]); s += dar ? S.t(4, q[1] + 5, d, { c: 'b k' }) : S.t(q[0], 290, g, { a: 'middle', c: 'b k' }); });
      if (dar) {
        s += S.t(4, 140, 'Escalenos', { c: 'k m' }) + hale(S.t(378, M([0.37, 0])[1] + 5, '1.ª costilla', { a: 'end', c: 'k m' })) +
          hale(S.t(378, M([0.49, 0])[1] + 5, 'Clavícula', { a: 'end', c: 'k m' })) + S.t(4, M([0.78, 0])[1] - 4, ['Pectoral', 'menor (borde)'], { c: 'k m' });
      } else {
        s += S.t(M([0.15, 0])[0], 310, 'Escalenos', { a: 'middle', c: 'k m' }) + S.t(M([0.37, 0])[0], 310, '1.ª costilla', { a: 'middle', c: 'k m' }) +
          S.t(M([0.49, 0])[0], 326, 'Clavícula', { a: 'middle', c: 'k m' }) + S.t(M([0.78, 0])[0], 310, 'Borde del pectoral menor', { a: 'middle', c: 'k m' });
      }
    }
    return s;
  }
  const AKIS = { L: [['dua', 'cl', 'mc'], ['dma', 'cl', 'mlat', 'med']], M: [['dla', 'cm', 'uln'], ['dla', 'cm', 'mmed', 'med']], P: [['dup', 'cp', 'ax'], ['dlp', 'cp', 'rad']] };

  VIZ.kl23b_dallar = (el) => SEKIL.sahne(el, {
    baslik: 'Plexo braquial: de la raíz al nervio terminal', vb: [640, 334], vbDar: [380, 545], hareket: true, sure: 12,
    secenek: { id: 'k', ad: 'Fascículo o nivel del bloqueo', liste: [{ d: 'L', ad: 'Fascículo lateral' }, { d: 'M', ad: 'Fascículo medial' }, { d: 'P', ad: 'Fascículo posterior' }, { d: 'B', ad: 'Niveles del bloqueo' }] },
    ciz(S, t, p) {
      const blok = p.k === 'B', M = harita(S.dar);
      let s = pleksus(S, t, { vurgu: blok ? null : p.k, soluk: blok, bolgeAd: true });
      if (blok) {
        BLOK.forEach((b, i) => { s += bulut(S, M, b.u, b.v, b.ru, b.rv, { seed: 11 + i, o: 0.55 + 0.12 * Math.sin(t * 2 + i) }); });
        BLOK.forEach((b, i) => {
          const q = M([b.u, b.v]);
          if (S.dar) s += hap(S, q[0], q[1], b.ad);
          else { const y = i % 2 ? 44 : 17; s += S.cizgi([[q[0], y + 13], [q[0], q[1]]], { renk: 'clin', w: 1.2, kesik: true }) + hap(S, q[0], y, b.ad); }
        });
      } else {
        AKIS[p.k].forEach((ch, j) => { const pts = [].concat(...ch.map((id) => UV[id])).map(M); s += S.akis(pts, t + j * 0.7, { renk: 'ink', n: 5, hiz: 0.12, r: 3.6 }); });
      }
      return s;
    },
    metin: (p) => O().dallar[{ L: 0, M: 1, P: 2, B: 3 }[p.k]]
  });

  /* ================= 2) Blok seçimi: aynı harita üzerinde kapsam ve korunabilen dallar ================= */
  const EK = {
    c34: { uv: [[0, -0.07], [0.12, -0.1], [0.27, -0.12]], g: 'Supraclavicular C3–C4', d: ['C3–C4', 'supra-', 'clavicular'] },
    t2: { uv: [[0, 0.93], [0.2, 0.97], [0.45, 0.99]], g: 'Intercostobraquial T2', d: ['T2', 'Intercostobraquial'] },
    ssk: { uv: [[0.28, 0.1], [0.37, 0.0], [0.46, -0.12]], g: 'Supraescapular', d: ['Supraescapular'] },
    mbc: { uv: [[0.76, 0.62], [0.87, 0.84], [0.97, 1.02]], g: 'Cutáneo medial del brazo', d: ['Cutáneo', 'medial'] }
  };
  function ekSinir(S, M, id, renk) {
    const e = EK[id], pts = bez(e.uv[0], e.uv[1], e.uv[1], e.uv[2], 16).map(M), q = pts[pts.length - 1];
    let s = sinir(S, pts, 3, { renk: S.renk(renk + '-soft'), kenar: S.renk(renk) }) + S.cizgi(pts, { renk, w: 2, kesik: true });
    if (S.dar) {
      const sag = q[0] > 300;
      s += hale(S.t(sag ? 378 : q[0], q[1] + 18, e.d, { a: sag ? 'end' : 'middle', c: 'b k', renk, lh: 16 }));
    } else {
      const sol = id === 'mbc';
      s += hale(S.t(q[0] + (sol ? -16 : 8), q[1] + (sol ? 3 : 5), e.g, { a: sol ? 'end' : 'start', c: 'b k', renk }));
    }
    return s;
  }
  const korunan = (S, M, ids, renk) => ids.map((id) => S.cizgi(UV[id].map(M), { renk, w: 3, kesik: true })).join('');
  VIZ.kl23b_secim = (el) => SEKIL.sahne(el, {
    baslik: 'Nivel del plexo según el campo quirúrgico y nervios que pueden respetarse', vb: [640, 300], vbDar: [380, 545], hareket: true, sure: 12,
    secenek: { id: 's', ad: 'Campo quirúrgico u objetivo', liste: [{ d: '0', ad: 'Hombro' }, { d: '1', ad: 'Codo' }, { d: '2', ad: 'Catéter' }, { d: '3', ad: 'Antebrazo (lat.)' }] },
    ciz(S, t, p) {
      const M = harita(S.dar), k = +p.s, nb = 0.6 + 0.1 * Math.sin(t * 2.2);
      const dalRenk = [{ uln: 'crit' }, { uln: 'warn' }, {}, { mc: 'warn', ax: 'crit' }][k];
      let s = pleksus(S, null, { dalRenk, bolgeAd: false });
      const b = BLOK[k];
      if (k === 3) {
        ['med', 'rad', 'uln'].forEach((id, i) => { s += bulut(S, M, 0.94, vAt(id, 0.94), 0.035, 0.07, { seed: 30 + i, o: nb }); });
        s += bulut(S, M, 0.94, vAt('mc', 0.94), 0.035, 0.07, { seed: 41, f: 'warn-soft', s: 'warn', k: '5 4', o: nb });
      } else if (k === 2) {
        s += bulut(S, M, 0.68, 0.53, 0.06, 0.13, { seed: 22, o: nb });
      } else {
        s += bulut(S, M, b.u, b.v, b.ru, b.rv, { seed: 11 + k, o: nb });
      }
      if (k === 0) s += korunan(S, M, ['r8', 't1', 'tl', 'uln'], 'crit') + ekSinir(S, M, 'c34', 'warn') + ekSinir(S, M, 't2', 'warn');
      if (k === 1) s += korunan(S, M, ['uln'], 'warn') + ekSinir(S, M, 'ssk', 'warn');
      if (k === 2) {
        const a = S.dar ? M([0.62, 1.0]) : M([0.7, -0.16]), z = M([0.68, 0.535]);
        const kat = [a, [S.lerp(a[0], z[0], 0.5) + (S.dar ? 0 : -6), S.lerp(a[1], z[1], 0.5)], z];
        s += S.cizgi(kat, { renk: 'ink', w: 3.2 }) + S.daire(z[0], z[1], 4, { dolgu: 'ink', renk: 'paper', w: 1.5 }) + S.akis(kat, t, { renk: 'clin', n: 3, hiz: 0.3, r: 3 });
        s += hale(S.t(a[0] + (S.dar ? 12 : 10), a[1] + (S.dar ? -12 : 14), 'Catéter', { a: S.dar ? 'end' : 'start', c: 'b k' }));
        s += ekSinir(S, M, 't2', 'warn');
      }
      if (k === 3) s += korunan(S, M, ['ax'], 'crit') + korunan(S, M, ['mc'], 'warn') + ekSinir(S, M, 'mbc', 'crit');
      const q = M(k === 2 ? [0.68, 0.53] : k === 3 ? [0.94, 0.4] : [b.u, b.v]);
      s += S.dar ? hap(S, q[0] + (k === 3 ? -60 : 0), q[1] + (k === 2 ? -40 : 0), b.ad) : hap(S, q[0], 284, b.ad) + S.cizgi([[q[0], 271], [q[0], q[1] + 20]], { renk: 'clin', w: 1.2, kesik: true });
      return s;
    },
    metin: (p) => O().secim[+p.s]
  });

  /* ================= ultrason ekranı ortakları ================= */
  const usT = (x, y, s, o = {}) => hale(`<text x="${f(x)}" y="${f(y)}" class="sk-t sk-k${o.b === false ? '' : ' sk-b'}"${o.a ? ` text-anchor="${o.a}"` : ''} style="fill:${o.renk ? `var(--${o.renk})` : US(3)}">${s}</text>`, US(0), 4);
  const usYol = (d, o = {}) => `<path d="${d}" style="fill:${o.f ? US(o.f) : 'none'};stroke:${o.s ? US(o.s) : 'none'};stroke-width:${o.w || 1.5};opacity:${o.o ?? 1};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  function benek(seed, n, x0, x1, y0, y1, op = 0.3) {
    const r = rast(seed); let s = '';
    for (let i = 0; i < n; i++) s += `<circle cx="${f(x0 + r() * (x1 - x0))}" cy="${f(y0 + r() * (y1 - y0))}" r="${f(0.6 + r() * 1.3)}" style="fill:${US(2)};opacity:${f(0.06 + r() * op)}"/>`;
    return s;
  }
  function lif(seed, n, cx, cy, rx, ry, egim) {
    const r = rast(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, q = Math.sqrt(r()) * 0.8, x = cx + Math.cos(a) * rx * q, y = cy + Math.sin(a) * ry * q, L = 10 + r() * 22;
      s += usYol(`M${f(x - L / 2)} ${f(y - L / 2 * egim)}L${f(x + L / 2)} ${f(y + L / 2 * egim)}`, { s: 2, w: 1.1, o: 0.4 });
    }
    return s;
  }
  /* ekran: 640 genişlikte çizilir; dar ekranda ox kadar sola kaydırılıp kırpılır */
  function ekran(S, ox, h, ic, id) {
    return `<defs><clipPath id="${id}"><rect x="0" y="0" width="${S.w}" height="${h}" rx="10"/></clipPath></defs><g clip-path="url(#${id})"><rect x="0" y="0" width="${S.w}" height="${h}" style="fill:${US(0)}"/><g transform="translate(${ox} 0)">${ic}</g></g>`;
  }
  const yon = (S, y) => S.t(6, y, '◀ Medial', { c: 'k m' }) + S.t(S.w - 6, y, 'Lateral ▶', { a: 'end', c: 'k m' });
  const yildiz = (x, y, r) => { let d = ''; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; d += `M${f(x - Math.cos(a) * r)} ${f(y - Math.sin(a) * r)}L${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}`; } return d; };

  /* ================= 3) İnterskalen kısa eksen ultrason görünümü ================= */
  VIZ.kl23b_halkalar = (el) => {
    const id = 'kl23b-us' + (++kimlik);
    let zemin = null;
    const ZEMIN = () => zemin || (zemin =
      `<rect x="0" y="10" width="640" height="290" style="fill:${US(1)};opacity:.32"/>` + benek(101, 520, 0, 640, 10, 300) +
      usYol('M0 9 C160 7 480 11 640 8', { s: 3, w: 2.2, o: 0.85 }) +
      usYol('M110 24 C200 13 330 16 395 40 C330 63 205 72 110 64 C96 50 98 34 110 24Z', { f: 1, s: 2, w: 1.6, o: 0.95 }) + lif(102, 26, 250, 42, 120, 14, 0.08) +
      usYol(blob(275, 178, 40, 50, 5, 0.05), { f: 1, s: 2, w: 1.6, o: 0.95 }) + lif(103, 18, 275, 178, 34, 44, 1.6) +
      usYol(blob(455, 165, 86, 58, 6, 0.05), { f: 1, s: 2, w: 1.6, o: 0.95 }) + lif(104, 30, 455, 165, 76, 50, 0.9) +
      usYol(blob(205, 100, 34, 18, 8, 0.04), { f: 0, s: 2, w: 1.6 }) + benek(105, 120, 0, 640, 240, 300, 0.2));
    return SEKIL.sahne(el, {
      baslik: 'Bloqueo interescalénico: vista ecográfica en eje corto', vb: [640, 326], vbDar: [380, 326], hareket: true, sure: 8, dongu: false,
      secenek: { id: 's', ad: 'Posible correspondencia de los tres anillos', liste: [{ d: '0', ad: 'C5–C6–C7' }, { d: '1', ad: 'C5 + radículas de C6' }, { d: '2', ad: 'Troncos' }] },
      ciz(S, t, p) {
        const ox = S.dar ? -140 : 0, a = clamp(t / 3, 0, 1), la = clamp((t - 3.3) / 2.2, 0, 1);
        const atim = 1 + 0.05 * Math.sin(t * Math.PI * 2.4);
        const N0 = [660, 168], T = [366, 113], uc = [S.lerp(N0[0], T[0], a), S.lerp(N0[1], T[1], a)];
        const R = [[345, 92 - 5 * la, 15], [354, 136 + 3 * la, 15], [362, 179 + 2 * la, 14]];
        const ad = [['C5', 'C6', 'C7'], ['C5', 'C6 A', 'C6 B'], ['Tronco superior', 'Tronco medio', 'Tronco inferior']][+p.s];
        let ic = ZEMIN();
        ic += usYol(`M${f(165 - 28 * atim)} 165a${f(28 * atim)} ${f(28 * atim)} 0 1 0 ${f(56 * atim)} 0a${f(28 * atim)} ${f(28 * atim)} 0 1 0 ${f(-56 * atim)} 0`, { f: 0, s: 3, w: 2.4 });
        if (la > 0) ic += `<ellipse cx="352" cy="114" rx="${f(10 + 18 * la)}" ry="${f(5 + 10 * la)}" style="fill:${US(0)};stroke:${US(2)};stroke-width:1.2;opacity:.95"/>`;
        R.forEach(([x, y, r]) => { ic += `<circle cx="${x}" cy="${f(y)}" r="${r}" style="fill:${US(0)};stroke:${US(3)};stroke-width:2.6"/>` + `<circle cx="${x}" cy="${f(y)}" r="${r - 6}" style="fill:${US(1)};opacity:.35"/>`; });
        if (la < 0.4) ic += `<path d="${yildiz(352, 114, 6)}" style="stroke:var(--accent);stroke-width:2.4;stroke-linecap:round"/>`;
        ic += usYol(dYol([N0, uc]), { s: 3, w: 3 }) + `<circle cx="${f(uc[0])}" cy="${f(uc[1])}" r="3.4" style="fill:${US(3)}"/>`;
        ic += usT(250, 46, 'Esternocleidomastoideo', { a: 'middle' }) + usT(205, 104, 'VYI', { a: 'middle' }) + usT(165, 170, 'Carótida', { a: 'middle' }) +
          usT(275, 250, 'Esc. anterior', { a: 'middle' }) + usT(470, 242, 'Esc. medio', { a: 'middle' });
        R.forEach(([x, y, r], i) => { ic += usT(x + r + 7, y + (i ? 10 : -4), ad[i], { renk: 'accent' }); });
        ic += usT(330, 128, '✱ objetivo', { a: 'end', renk: 'accent', b: false });
        if (a < 1) ic += usT(590, 138, 'Aguja', { a: 'middle', b: false });
        return ekran(S, ox, 300, ic, id) + yon(S, 318);
      },
      metin: (p) => O().halkalar[+p.s]
    });
  };

  /* ================= 4) İnterskalen hacim ↔ frenik sinir ↔ hemidiyafram ================= */
  function kesit(S, V, g) {
    const kas = (cx, cy, rx, ry, sd) => `<path d="${blob(cx, cy, rx, ry, sd, 0.05)}" style="fill:${C('kas')};stroke:${C('kas-k')};stroke-width:1.6"/>` +
      Array.from({ length: 6 }, (_, i) => { const yy = cy - ry * 0.7 + i * ry * 0.28; const w = rx * Math.sqrt(Math.max(0, 1 - ((yy - cy) / ry) ** 2)) * 0.8; return `<path d="M${f(cx - w)} ${f(yy)}Q${f(cx)} ${f(yy - 4)} ${f(cx + w)} ${f(yy)}" style="fill:none;stroke:${C('kas-k')};stroke-width:.8;opacity:.45"/>`; }).join('');
    const sn = (x, y, r) => `<circle cx="${x}" cy="${f(y)}" r="${r}" style="fill:${C('sinir')};stroke:${C('sinir-k')};stroke-width:1.6"/>` +
      [[-0.35, -0.3], [0.35, -0.25], [0, 0.35]].map(([a, b]) => `<circle cx="${f(x + a * r)}" cy="${f(y + b * r)}" r="${f(r * 0.3)}" style="fill:none;stroke:${C('sinir-k')};stroke-width:.9;opacity:.7"/>`).join('');
    const rx = (24 + 3.5 * (V - 5)) * g, ry = (15 + 1.5 * (V - 5)) * g;
    const temas = clamp((212 - rx - 147) / -26, 0, 1);
    let s = `<rect x="0" y="0" width="380" height="270" rx="12" style="fill:${C('yag')};stroke:var(--line);stroke-width:1.2"/>`;
    s += `<path d="M0 20 C120 14 260 22 380 16" style="fill:none;stroke:${C('kas-k')};stroke-width:2"/>`;
    s += `<path d="M12 44 C80 32 170 34 214 46 C176 70 80 76 14 70 C6 60 6 52 12 44Z" style="fill:${C('kas')};stroke:${C('kas-k')};stroke-width:1.6"/>`;
    s += kas(150, 172, 44, 62, 21) + kas(306, 176, 66, 72, 22);
    s += `<path d="${blob(70, 98, 26, 15, 23, 0.04)}" style="fill:${C('ven')};stroke:${C('ven-k')};stroke-width:1.4"/>` + S.daire(52, 152, 21, { dolgu: 'crit', renk: 'crit', w: 1.4 });
    if (g > 0) s += `<ellipse cx="212" cy="126" rx="${f(rx)}" ry="${f(ry)}" transform="rotate(-8 212 126)" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.6;stroke-dasharray:5 4;opacity:.85"/>`;
    s += sn(222, 105, 15) + sn(230, 148, 15) + sn(236, 192, 14);
    s += `<circle cx="140" cy="104" r="${f(7 + 3 * temas)}" style="fill:${temas > 0 ? 'var(--crit-soft)' : C('sinir')};stroke:${temas > 0 ? 'var(--crit)' : C('sinir-k')};stroke-width:${f(1.6 + temas * 1.4)}"/>`;
    s += S.t(112, 62, 'Esternocleidomastoideo', { a: 'middle', c: 'k' }) + hale(S.t(70, 102, 'VYI', { a: 'middle', c: 'b k' }), C('ven')) +
      S.t(52, 186, 'Carótida', { a: 'middle', c: 'k' }) + S.t(150, 254, 'Esc. anterior', { a: 'middle', c: 'k' }) + S.t(306, 262, 'Esc. medio', { a: 'middle', c: 'k' }) +
      hale(S.t(256, 109, 'C5', { c: 'b k' })) + hale(S.t(264, 152, 'C6', { c: 'b k' })) + hale(S.t(268, 196, 'C7', { c: 'b k' })) +
      hale(S.t(124, 90, 'Nervio frénico', { a: 'start', c: 'b k', renk: temas > 0 ? 'crit' : 'ink' }), C('yag'));
    return { s, temas };
  }
  function diyafram(S, V, temas) {
    const el = 38 * temas, w = 230;
    const kubbe = (x0, x1, tepe) => `M${x0} 186 Q${f((x0 + x1) / 2)} ${f(2 * tepe - 186)} ${x1} 186`;
    /* akciğer: dış yan konveks, iç yan düz, taban kubbeyi izler (ic: sağdaki akciğer, aynalı) */
    const akc = (x0, x1, tepe, ic) => { const d = ic ? -1 : 1, dis = ic ? x1 : x0, icx = ic ? x0 : x1; return `M${dis} 184 Q${f((x0 + x1) / 2)} ${f(2 * tepe - 186)} ${icx} 180 C${f(icx + 3 * d)} 130 ${f(icx - 4 * d)} 70 ${f(icx - 22 * d)} 36 C${f(icx - 36 * d)} 18 ${f(dis + 34 * d)} 20 ${f(dis + 16 * d)} 58 C${f(dis + 2 * d)} 100 ${f(dis - 4 * d)} 150 ${dis} 184Z`; };
    let s = S.t(w / 2, 12, 'Hemidiafragma', { a: 'middle', c: 'b k' });
    s += `<path d="${akc(14, 104, 140 - el, 0)}" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.4"/>` +
      `<path d="${akc(126, 216, 140, 1)}" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.4"/>`;
    if (el > 1) s += `<path d="${kubbe(14, 104, 140)}" style="fill:none;stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4"/>`;
    s += `<path d="${kubbe(8, 110, 140 - el)}" style="fill:none;stroke:${el > 1 ? 'var(--crit)' : C('kas-k')};stroke-width:5;stroke-linecap:round"/>` +
      `<path d="${kubbe(120, 222, 140)}" style="fill:none;stroke:${C('kas-k')};stroke-width:5;stroke-linecap:round"/>`;
    s += S.t(59, 206, 'Lado bloqueado', { a: 'middle', c: 'b k', renk: el > 1 ? 'crit' : 'ink' }) + S.t(171, 206, 'Lado opuesto', { a: 'middle', c: 'k m' });
    /* hacim ölçeği: 5–30 mL; 10 mL analjezi, 20–30 mL cerrahi anestezi */
    const X = (v) => 10 + (v - 5) / 25 * 210, y1 = 236;
    s += `<rect x="${f(X(20))}" y="${y1 - 7}" width="${f(X(30) - X(20))}" height="14" rx="7" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')}"/>` +
      `<rect x="10" y="${y1 - 3}" width="210" height="6" rx="3" style="fill:var(--line)"/>` +
      S.cizgi([[X(10), y1 - 9], [X(10), y1 + 9]], { renk: 'ok', w: 3 }) +
      `<path d="M${f(X(V))} ${y1 - 9}l-6 -9h12z" style="fill:var(--ink)"/>` +
      S.t(X(10), y1 + 24, '10 mL', { a: 'middle', c: 'b k', renk: 'ok' }) + S.t(X(25), y1 + 24, '20–30 mL', { a: 'middle', c: 'b k', renk: 'clin' });
    return s;
  }
  VIZ.kl23b_yayilim = (el) => SEKIL.sahne(el, {
    baslik: 'Volumen interescalénico, nervio frénico y hemidiafragma', vb: [640, 300], vbDar: [380, 560], hareket: true, sure: 4, dongu: false,
    param: [{ id: 'v', ad: 'Volumen inyectado', min: 5, max: 30, adim: 1, deger: 10, birim: 'mL' }],
    ciz(S, t, p) {
      const g = 0.25 + 0.75 * clamp(t / 2.5, 0, 1), k = kesit(S, p.v, g);
      const d = diyafram(S, p.v, k.temas);
      return S.dar ? `<g>${k.s}</g><g transform="translate(75 286)">${d}</g>` : `<g transform="translate(4 15)">${k.s}</g><g transform="translate(402 18)">${d}</g>`;
    },
    metin: (p) => O().yayilim[p.v >= 15 ? 1 : 0]
  });

  /* ================= 5) Supraklaviküler kısa eksen: arter, kaburga, plevra, divizyonlar, köşe cebi ================= */
  VIZ.kl23b_pencere = (el) => {
    const id = 'kl23b-us' + (++kimlik);
    let zemin = null;
    const RIB = 'M250 214 Q335 194 428 210';
    const ZEMIN = () => zemin || (zemin =
      `<rect x="0" y="10" width="640" height="290" style="fill:${US(1)};opacity:.3"/>` + benek(201, 480, 0, 640, 10, 230) +
      usYol('M0 9 C160 7 480 11 640 8', { s: 3, w: 2.2, o: 0.85 }) + usYol('M0 30 C200 26 440 34 640 28', { s: 2, w: 1.4, o: 0.6 }) +
      /* kaburganın akustik gölgesi */
      `<path d="M252 214 Q335 194 426 210 L440 300 L238 300Z" style="fill:${US(0)}"/>` +
      /* plevra altı akciğer: A çizgileri */
      `<path d="M0 238 Q130 228 252 216 L238 300 L0 300Z" style="fill:${US(1)};opacity:.45"/>` +
      [0, 1].map((k) => usYol(`M10 ${264 + k * 26} Q130 ${254 + k * 26} 236 ${244 + k * 26}`, { s: 2, w: 1.6, o: 0.35 - k * 0.12 })).join('') +
      benek(202, 120, 440, 640, 210, 300, 0.25));
    const DIV = [[384, 110, 'basic'], [408, 102, 'basic'], [390, 134, 'accent'], [416, 128, 'accent'], [362, 166, 'clin'], [388, 162, 'clin']];
    const ciz = (S, i, t) => {
      const ox = S.dar ? -150 : 0, atim = 1 + 0.05 * Math.sin(t * Math.PI * 2.4);
      const a = i === 2 ? clamp(t / 3, 0, 1) : 0, la = i === 2 ? clamp((t - 3.2) / 2.2, 0, 1) : 0;
      let ic = ZEMIN();
      /* plevra: solunumla kayan parlak çizgi */
      const kay = Math.sin(t * 1.6) * 6;
      ic += usYol('M0 238 Q130 228 252 216', { s: 3, w: 3, o: 0.9 });
      for (let k = 0; k < 9; k++) { const x = ((k * 28 + kay * 2 + 400) % 250); ic += `<circle cx="${f(x)}" cy="${f(238 - x * 0.088)}" r="1.8" style="fill:${US(3)};opacity:.8"/>`; }
      ic += usYol(RIB, { s: 3, w: 4.5 });
      ic += usYol(`M${f(300 - 30 * atim)} 165a${f(30 * atim)} ${f(30 * atim)} 0 1 0 ${f(60 * atim)} 0a${f(30 * atim)} ${f(30 * atim)} 0 1 0 ${f(-60 * atim)} 0`, { f: 0, s: 3, w: 2.6 });
      if (i === 2) {
        ic += `<circle cx="350" cy="191" r="${f(10 + 1.5 * Math.sin(t * 3))}" style="fill:none;stroke:var(--accent);stroke-width:2;stroke-dasharray:4 3"/>`;
        if (la > 0) ic += `<ellipse cx="352" cy="192" rx="${f(8 + 20 * la)}" ry="${f(4 + 9 * la)}" style="fill:${US(0)};stroke:${US(2)};stroke-width:1.2"/>`;
      }
      if (i >= 1) DIV.forEach(([x, y, r], k) => { const yy = y - (k >= 4 ? 6 * la : 3 * la); ic += `<circle cx="${x}" cy="${f(yy)}" r="11.5" style="fill:${US(0)};stroke:${S.renk(r)};stroke-width:2.8${k % 2 ? ';stroke-dasharray:4 2.5' : ''}"/>`; });
      if (i === 2) {
        const N0 = [660, 150], T = [350, 193], uc = [S.lerp(N0[0], T[0], a), S.lerp(N0[1], T[1], a)];
        ic += usYol(dYol([N0, uc]), { s: 3, w: 3 }) + `<circle cx="${f(uc[0])}" cy="${f(uc[1])}" r="3.4" style="fill:${US(3)}"/>`;
        ic += usYol('M350 200 L350 236', { s: 3, w: 1.2, o: 0.8 }) + usT(350, 252, 'Bolsillo en ángulo', { a: 'middle', renk: 'accent' });
      }
      ic += usT(296, 120, 'Arteria subclavia', { a: 'middle' }) + usT(436, 216, '1.ª costilla') + usT(200, 214, 'Pleura', { a: 'middle' });
      if (i === 0) ic += usT(250, 284, 'Pulmón (se desliza al respirar)', { a: 'middle', b: false });
      if (i >= 1) ic += usT(436, 98, 'Divisiones');
      let s = ekran(S, ox, 300, ic, id) + yon(S, 318);
      if (i >= 1) {
        const L = [['basic', 'Tronco superior'], ['accent', 'Tronco medio'], ['clin', 'Tronco inferior']];
        const xs = S.dar ? [8, 132, 256] : [150, 290, 430];
        L.forEach(([r, ad], k) => { s += `<circle cx="${xs[k] + 8}" cy="338" r="7" style="fill:none;stroke:${S.renk(r)};stroke-width:2.8"/>` + S.t(xs[k] + 20, 343, ad, { c: 'k' }); });
      }
      return s;
    };
    return SEKIL.adim(el, {
      baslik: 'Bloqueo supraclavicular: vista ecográfica en eje corto', vb: [640, 352], vbDar: [380, 352], hareket: true, oto: false,
      ortak: (S, i, t) => ciz(S, i, t),
      adimlar: ['Arteria y costilla', 'Plexo', 'Bolsillo en ángulo'].map((ad, i) => ({ ad, metin: O().pencere[i] }))
    });
  };

  /* ================= 6–8) GPT Image resimleri + numaralı noktalar ================= */
  function resim(el, id, dosya, baslik, en, boy, ad, noktalar) {
    return SEKIL.cizim(el, { baslik, giris: O()[id][0],
      gorunumler: [{ ad, resim: dosya, en, boy,
        noktalar: noktalar.map(([x, y, ad], i) => ({ x, y, ad, metin: O()[id][i] })) }] });
  }
  VIZ.kl23b_kose = (el) => resim(el, 'kose', '../img/klinik/23b-kose.webp', 'Dirección de la aguja en el abordaje supraclavicular', 1024, 525, 'Corte en color', [
    [440, 400, 'Primera costilla'], [571, 240, 'Arteria subclavia'], [421, 213, 'Divisiones del plexo'], [410, 281, 'Aguja en plano']
  ]);
  VIZ.kl23b_kordlar = (el) => resim(el, 'kordlar', '../img/klinik/23b-kordlar.webp', 'Relación de los fascículos con la arteria axilar', 1024, 512, 'Corte parasagital', [
    [466, 263, 'Arteria axilar'], [784, 279, 'Vena axilar'], [352, 272, 'Fascículo lateral'], [586, 275, 'Fascículo medial'], [468, 365, 'Fascículo posterior']
  ]);
  VIZ.kl23b_pozisyon = (el) => resim(el, 'pozisyon', '../img/klinik/23b-pozisyon.webp', 'Posición del brazo derecho para el bloqueo axilar', 1024, 683, 'Vista superior', [
    [608, 143, 'Giro de cabeza'], [245, 353, 'Brazo en abducción'], [354, 386, 'Axila derecha']
  ]);

  VIZ.kl23b_interskalen_poz = (el) => SEKIL.cizim(el, {
    baslik: 'Posición del paciente para el bloqueo interescalénico, referencias anatómicas superficiales y colocación de la sonda y la aguja',
    giris: 'Examine el borde posterior del esternocleidomastoideo a nivel del cricoides (C6), la vena yugular externa, la sonda lineal y la inserción de la aguja en plano desde el lado posterolateral. [[K7 s. 1878–1880]]',
    gorunumler: [{
      ad: 'Colocación del paciente y de la sonda', resim: '../img/klinik/23b-interskalen-poz.webp', en: 1024, boy: 687, kirp: [99, 0, 791, 687],
      noktalar: [
        { x: 472, y: 232, ad: '1. Nivel del cartílago cricoides (C6)', metin: 'El plexo pasa entre los músculos escalenos anterior y medio a nivel del cartílago cricoides (C6); el surco interescalénico se palpa a este nivel. [[K7 s. 1878–1879]]' },
        { x: 450, y: 325, ad: '2. Músculo esternocleidomastoideo', metin: 'Pedir al paciente que levante y gire la cabeza contra resistencia hace más evidente la anatomía; en la ecografía el músculo se adelgaza en superficie hacia su borde posterior. [[K7 s. 1878–1879]]' },
        { x: 452, y: 365, ad: '3. Surco interescalénico', metin: 'Por el surco entre los músculos escalenos anterior y medio pasan las raíces C5–C7 (rara vez los troncos). [[K7 s. 1878–1879]]' },
        { x: 494, y: 385, ad: '4. Vena yugular externa', metin: 'La vena yugular externa suele cruzar el surco a nivel del cricoides; debe reconocerse antes de la entrada de la aguja. [[K7 s. 1878]]' },
        { x: 546, y: 260, ad: '5. Sonda lineal (eje corto, perpendicular a los músculos)', metin: 'Al colocar la sonda lineal de alta frecuencia perpendicular al trayecto de los músculos escalenos, se visualizan en eje corto el plexo y los dos músculos. [[K7 s. 1879]]' },
        { x: 424, y: 412, ad: '6. Entrada de la aguja (posterolateral, en plano)', metin: 'Por lo general, con la técnica en plano se introduce la aguja justo por el lado posterolateral de la sonda y se avanza en dirección anteromedial, en paralelo al haz de ultrasonidos. [[K7 s. 1880]]' },
        { x: 260, y: 260, ad: '7. Cabeza girada al lado contrario ≤ 30°', metin: 'El paciente se coloca en decúbito supino y la cabeza se gira hacia el lado contrario, como máximo 30°, para palpar el surco. [[K7 s. 1878]]' }
      ]
    }]
  });
})();
