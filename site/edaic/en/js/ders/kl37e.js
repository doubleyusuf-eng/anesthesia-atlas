/* Ders 37e: kapalı kalp ameliyatları, kateterizasyon, erişkin KKH, EP ve MRG
   Kalp sahneleri aynı koronal kesiti (kalp()) kullanır: hastanın sağı resmin solundadır. Sayısı kaynakta olmayan akım ve basınçlar görelidir. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const N = (v) => (Math.round(v * 10) / 10).toString();

  /* ---------- renk ve doku ---------- */
  const kan = (u) => `color-mix(in srgb, var(--crit) ${Math.round(Math.max(0, Math.min(1, u)) * 100)}%, var(--c-basic))`;
  const ac = (c, y) => `color-mix(in srgb, ${c} ${Math.round(y)}%, var(--paper))`;
  const koyu = (c, y = 62) => `color-mix(in srgb, ${c} ${y}%, var(--ink))`;
  const KAS = 'color-mix(in srgb, var(--crit) 34%, var(--chip))';
  const KASK = 'color-mix(in srgb, var(--crit) 42%, var(--muted))';
  const ORTU = 'color-mix(in srgb, var(--crit) 12%, var(--chip))';
  const yol = (d, o = {}) => `<path d="${d}" style="fill:${o.dolgu || 'none'};stroke:${o.renk || 'none'};stroke-width:${o.w || 2};stroke-linecap:${o.uc || 'round'};stroke-linejoin:round${o.op != null ? `;opacity:${N(o.op * 10) / 10}` : ''}${o.kesik ? `;stroke-dasharray:${o.kesik}` : ''}"/>`;
  const g = (x, y, k, ic) => `<g transform="translate(${N(x)} ${N(y)}) scale(${Math.round(k * 1000) / 1000})">${ic}</g>`;

  /* yumuşak eğri: denetim noktalarından sık nokta dizisi (Catmull–Rom) */
  const bellek = new Map();
  const egri = (P) => {
    const key = P.join(';'); if (bellek.has(key)) return bellek.get(key);
    const s = [];
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c;
      for (let k = 0; k < 8; k++) {
        const u = k / 8, h = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u);
        s.push([h(0), h(1)]);
      }
    }
    s.push(P[P.length - 1]);
    if (bellek.size > 600) bellek.clear();
    bellek.set(key, s); return s;
  };
  /* damar: iki kenarlı boru + parlama */
  const boru = (S, P, w, u, o = {}) => {
    const d = S.d(o.duz ? P : egri(P)), c = o.renk || kan(u);
    return yol(d, { renk: o.duvar || koyu(c), w: w + (o.et || 5), uc: 'butt' }) + yol(d, { renk: o.ici || ac(c, 84), w, uc: 'butt' })
      + (w > 5 ? `<g transform="translate(${N(-w * 0.2)} ${N(-w * 0.16)})">${yol(d, { renk: 'var(--paper)', w: w * 0.18, uc: 'butt', op: 0.35 })}</g>` : '');
  };
  /* genişliği değişen damar: wf(0…1) → çap */
  const boruD = (S, P, wf, u, o = {}) => {
    const p = egri(P), n = p.length - 1, A = [], B = [], c = o.renk || kan(u);
    p.forEach((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = wf(i / n) / 2; A.push([q[0] + (dy / l) * w, q[1] - (dx / l) * w]); B.push([q[0] - (dy / l) * w, q[1] + (dx / l) * w]); });
    return yol(S.d([...A, ...[...B].reverse()]) + 'Z', { dolgu: ac(c, o.yog || 84) }) + yol(S.d(A), { renk: koyu(c), w: 2.6, uc: 'butt' }) + yol(S.d(B), { renk: koyu(c), w: 2.6, uc: 'butt' });
  };
  /* akım yönü: boru içinde ilerleyen ok uçları */
  const akim = (S, P, t, o = {}) => {
    const p = o.duz ? P : egri(P), n = o.n || 4, r = o.r || 5; let s = '';
    if (o.q != null && o.q < 0.04) return '';
    for (let k = 0; k < n; k++) {
      const u = 0.03 + 0.94 * ((((t || 0) * (o.hiz || 0.3) + k / n) % 1 + 1) % 1);
      const a = S.boyunca(p, u), b = S.boyunca(p, Math.min(1, u + 0.02)), e = S.boyunca(p, Math.max(0, u - 0.02));
      const q = (Math.atan2(b[1] - e[1], b[0] - e[0]) * 180) / Math.PI;
      s += `<path d="M${-r * 0.7} ${-r}L${r * 0.6} 0L${-r * 0.7} ${r}" transform="translate(${N(a[0])} ${N(a[1])}) rotate(${Math.round(q)})" style="fill:none;stroke:${o.renk || 'var(--paper)'};stroke-width:${N(r * 0.55)};stroke-linecap:round;stroke-linejoin:round;opacity:${o.op || 0.95}"/>`;
    }
    return s;
  };
  /* kılavuz çizgili etiket */
  const et = (S, x, y, tx, ty, yazi, o = {}) => yol(`M${N(x)} ${N(y)}L${N(tx)} ${N(ty)}`, { renk: 'var(--ink)', w: 1.2, op: 0.7 }) + `<circle cx="${N(x)}" cy="${N(y)}" r="2.6" style="fill:var(--ink)"/>`
    + S.t(tx + (o.a === 'end' ? -5 : o.a === 'middle' ? 0 : 5), ty + (o.a === 'middle' ? (o.alt ? 15 : -5) : 5), yazi, { c: 'b k', a: o.a, renk: o.renk });

  /* ---------- kalp: dört odacıklı koronal kesit, 340 × 380 birim ---------- */
  const Y = {
    svc: [[56, -14], [56, 60], [60, 135]], ivc: [[20, 366], [20, 300], [21, 240], [48, 192]],
    rarv: [[74, 160], [100, 205], [106, 262]], lalv: [[232, 160], [218, 205], [212, 268]],
    pa: [[104, 230], [98, 190], [104, 158], [124, 137], [152, 116], [186, 94]],
    lpa: [[180, 97], [205, 86], [240, 84], [290, 95], [334, 100]], rpa: [[190, 93], [150, 90], [100, 94], [50, 98], [-14, 104]],
    duk: [[194, 88], [216, 64], [248, 52], [296, 62]],
    ao: [[206, 230], [210, 190], [204, 160], [184, 138], [150, 116], [128, 92], [122, 62], [138, 30], [175, 14]],
    ark: [[160, 19], [188, 12], [225, 13], [275, 30], [303, 70], [306, 120]], inen: [[306, 112], [306, 240], [306, 366]],
    paT: [[206, 230], [208, 190], [202, 158], [193, 126], [187, 94]], neo: [[104, 230], [97, 190], [98, 158], [112, 128], [121, 92], [122, 62], [138, 30], [175, 14]], cao: [[206, 205], [208, 190], [200, 160], [172, 138], [121, 112]],
    pv1: [[334, 146], [290, 148], [250, 150]], pv2: [[334, 180], [290, 179], [250, 174]], pv3: [[-14, 152], [60, 154], [170, 158]],
    fo: [[108, 166], [147, 166], [188, 166]], cor1: [[200, 202], [160, 210], [108, 214], [54, 222], [46, 258]], cor2: [[210, 202], [166, 224], [162, 272], [186, 334]], cor3: [[212, 202], [248, 211], [274, 236], [266, 280]]
  };
  const RVD = 'M64 216 L140 216 C146 250 152 290 168 322 C118 312 70 276 64 216 Z';
  const LVD = 'M172 216 L254 216 C262 262 240 304 204 328 C180 304 170 262 172 216 Z';
  const RAD = 'M40 122 C22 140 20 190 42 205 L138 205 C142 180 142 145 138 128 C110 114 62 110 40 122 Z';
  const LAD = 'M156 128 C151 146 151 180 156 205 L260 205 C280 190 280 142 262 126 C235 114 180 114 156 128 Z';
  const olc = (d, cx, cy, kx, ky) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => `${N(cx + (x - cx) * kx)} ${N(cy + (y - cy) * ky)}`);
  const atim = (t) => Math.max(0, Math.sin((t || 0) * 6.2));

  /* o: rv,lv (boşluk ölçeği) hr,hl (duvar) ra,la (atriyum ölçeği) u:{ra,rv,pa,la,lv,ao,inen,sv} pv,av (0 kapalı … 1 açık)
     fo (−1 sol→sağ, 0 kapalı, 1 sağ→sol) asd, vsd (0…1), vsdYon, yama, duk (0…1), dukYon (1 PA→aorta, −1 tersi, 0 akımsız), aoW, paW, ebstein, koroner, gerilim, evre */
  function kalp(S, t, o) {
    const u = Object.assign({ sv: 0, ra: 0, rv: 0, pa: 0, la: 1, lv: 1, ao: 1 }, o.u); if (u.inen == null) u.inen = u.ao;
    const b = atim(t), bz = o.evre, sis = 1 - 0.06 * b;
    const hr = o.hr || 8, hl = o.hl || 15, rvk = (o.rv || 1) * sis, lvk = (o.lv || 1) * sis, aoW = o.aoW || 24, paW = o.paW || 24;
    const rv = olc(RVD, 140, 216, rvk, rvk > 1 ? 1 + (rvk - 1) * 0.5 : rvk), lv = olc(LVD, 172, 216, lvk, lvk > 1 ? 1 + (lvk - 1) * 0.5 : lvk);
    const rvD = rvk < 0.8 ? olc(RVD, 140, 216, 0.8, 0.84) : rv, lvD = lvk < 0.75 ? olc(LVD, 172, 216, 0.74, 0.84) : lv;
    const ra = olc(RAD, 138, 205, o.ra || 1, 1 + ((o.ra || 1) - 1) * 0.35), la = olc(LAD, 156, 205, o.la || 1, o.la || 1);
    const pv = o.pv ?? 1, av = o.av ?? 1, YA = o.tga ? Y.neo : Y.ao, YP = o.tga ? Y.paT : Y.pa, qv = o.qv ?? 1; let s = '';
    // arkadaki damarlar
    s += boru(S, Y.pv3, 13, u.pven ?? 1) + boru(S, Y.pv1, 13, u.pven ?? 1) + boru(S, Y.pv2, 13, u.pven ?? 1);
    s += (o.rpaF ? boruD(S, Y.rpa, o.rpaF, u.pa) : boru(S, Y.rpa, o.paDal || 16, u.pa)) + (o.lpaF ? boruD(S, Y.lpa, o.lpaF, u.pa) : boru(S, Y.lpa, o.paDal || 16, u.pa));
    if (bz !== 'fontan') s += boru(S, Y.ivc, 20, u.sv);
    // miyokard: boşluk yollarının kalın konturu
    s += yol(rvD, { renk: KASK, w: hr * 2 + 4, dolgu: KASK }) + yol(lvD, { renk: KASK, w: hl * 2 + 4, dolgu: KASK }) + yol('M140 216 L172 216 L196 318 L168 318 Z', { renk: KASK, w: 10, dolgu: KASK });
    s += yol(rvD, { renk: KAS, w: hr * 2, dolgu: KAS }) + yol(lvD, { renk: o.gerilim ? `color-mix(in srgb, var(--warn) ${Math.round(75 * o.gerilim)}%, var(--chip))` : KAS, w: hl * 2, dolgu: KAS }) + yol('M140 216 L172 216 L196 314 L168 316 Z', { renk: KAS, w: 7, dolgu: KAS });
    // atriyumlar ve septum
    s += yol(ra, { renk: KASK, w: 9 }) + yol(la, { renk: KASK, w: 9 }) + yol('M147 124 L147 208', { renk: KAS, w: 17, uc: 'butt' });
    s += yol(ra, { dolgu: ac(kan(u.ra), 80) }) + yol(la, { dolgu: ac(kan(u.la), 80) });
    s += yol(rv, { dolgu: ac(kan(u.rv), 80) }) + yol(lv, { dolgu: ac(kan(u.lv), 80) });
    // trabeküller ve papiller kaslar
    if (rvk > 0.6) s += yol(`M${N(140 - 52 * rvk)} ${N(216 + 46 * rvk)} l14 -8 M${N(140 - 34 * rvk)} ${N(216 + 72 * rvk)} l12 -14 M${N(140 - 8 * rvk)} ${N(216 + 90 * rvk)} l-4 -18`, { renk: KAS, w: 5 });
    if (lvk > 0.6) s += yol(`M${N(172 + 64 * lvk)} ${N(216 + 72 * lvk)} l-12 -16 M${N(172 + 14 * lvk)} ${N(216 + 74 * lvk)} l8 -16`, { renk: KAS, w: 6 });
    // AV kapaklar
    const kap = (x1, x2, uu, acik, yy) => acik ? yol(`M${x1} 198 H${x2} V222 H${x1} Z`, { dolgu: ac(kan(uu), 80) }) + yol(`M${x1 - 1} 209 q4 ${10 - 5 * b} ${N((x2 - x1) * (0.2 + 0.26 * b))} ${N(16 - 8 * b)} M${x2 + 1} 209 q-4 ${10 - 5 * b} ${N(-(x2 - x1) * (0.2 + 0.26 * b))} ${N(16 - 8 * b)}`, { renk: 'var(--ink)', w: 2.4 }) : yol(`M${x1 - 2} 209 H${x2 + 2}`, { renk: KASK, w: 12 });
    if (o.ebstein) s += yol('M82 198 H128 V226 H82 Z', { dolgu: ac(kan(u.ra), 80) }) + yol(`M70 244 q12 18 30 ${N(18 - 6 * b)} M142 238 q-8 22 -28 ${N(26 - 8 * b)}`, { renk: 'var(--ink)', w: 3 });
    else s += kap(82, 120, u.ra, o.tv !== 0);
    s += kap(198, 236, u.la, o.mv !== 0);
    // foramen ovale / atriyal defekt
    if (o.asd) s += yol('M137 142 H157 V192 H137 Z', { dolgu: ac(kan(o.asd < 0 ? u.la : u.ra), 80) });
    else if (o.fo != null) {
      const f = Math.abs(o.fo || 0);
      s += yol('M137 156 H156 V177 H137 Z', { dolgu: ac(kan((o.fo || 0) < 0 ? u.la : u.ra), 80) }) + yol(`M157 179 L${N(157 + 18 * f)} ${N(153 + 5 * f)}`, { renk: 'var(--ink)', w: 3.4 });
    }
    // VSD
    if (o.vsd) s += yol('M134 234 H180 V256 H134 Z', { dolgu: ac(kan(o.vsdYon > 0 ? u.rv : u.lv), 80) });
    if (o.yama) s += yol('M130 232 H157 V258 H136 Z', { dolgu: ac(kan(u.rv), 80) }) + yol('M157 229 V261', { renk: 'var(--accent)', w: 11 }) + yol('M152 233 l10 4 M152 241 l10 4 M152 249 l10 4', { renk: 'var(--paper)', w: 1.6 });
    // inen aorta, ark, çıkan aorta
    const tik = (x, y, c) => yol(`M${x - 14} ${y - 4} q14 10 28 0`, { renk: KASK, w: 8 });
    s += boru(S, Y.inen, 24, u.inen);
    if (bz && bz !== 'dogus') {
      s += boru(S, [[146, 30], [138, 8], [120, -14]], 11, u.ao) + boru(S, [[188, 16], [188, -14]], 9, u.ao) + boru(S, [[226, 16], [232, -14]], 9, u.ao);
      s += boru(S, Y.cao, 8, u.ao) + tik(206, 210) + boru(S, Y.ark, 27, u.ao) + boru(S, Y.neo, 30, u.ao) + yol('M139 112 L140 70 M165 33 L262 40', { renk: 'var(--paper)', w: 1.6, kesik: '3 4' });
    } else {
      s += boru(S, [[146, 26], [138, 6], [126, -14]], 11, u.ao) + boru(S, [[188, 14], [188, -14]], 9, u.ao) + boru(S, [[226, 14], [232, -14]], 9, u.ao);
      s += boru(S, Y.ark, aoW < 18 ? 20 : 24, u.ao) + boru(S, YA, aoW, u.ao);
      if (o.tga) s += yol('M86 206 L90 192 M110 206 L108 192', { renk: 'var(--ink)', w: 2.4 });
      else if (av === 0) s += tik(206, 214); else s += yol(`M${N(206 - aoW / 2)} 206 L${N(206 - aoW * (0.46 - 0.4 * (1 - av)))} 192 M${N(206 + aoW / 2)} 206 L${N(206 + aoW * (0.46 - 0.4 * (1 - av)))} 192`, { renk: 'var(--ink)', w: av < 1 ? 5 : 2.4 });
      s += (o.paF ? boruD(S, YP, o.paF, u.pa) : boru(S, YP, pv < 1 && pv > 0 ? paW * 0.7 : paW, u.pa)) + (o.tga ? yol('M196 206 L198 192 M220 206 L218 192', { renk: 'var(--ink)', w: 2.4 }) : pv === 0 ? tik(103, 214) : yol(`M${N(101 - paW / 2)} 206 L${N(101 - paW * (0.46 - 0.4 * (1 - pv)))} 190 M${N(101 + paW / 2)} 206 L${N(101 + paW * (0.46 - 0.4 * (1 - pv)))} 190`, { renk: 'var(--ink)', w: pv < 1 ? 5 : 2.4 }));
    }
    // duktus
    if (o.duk != null) s += boru(S, Y.duk, 3 + 13 * o.duk, o.dukYon < 0 ? u.ao : u.pa, { duvar: 'var(--accent)', et: 7 }) + (o.dukYon ? akim(S, o.dukYon < 0 ? [...Y.duk].reverse() : Y.duk, t, { n: 3, r: 2 + 3.4 * o.duk * (o.dukQ ?? 1), hiz: 0.5 * (o.dukQ ?? 1) }) : '');
    // evreli cerrahi bağlantılar
    if (bz === 'norwood') s += boru(S, [[135, 2], [104, 22], [92, 56], [90, 92]], 9, u.ao, { duvar: 'var(--accent)', et: 7 }) + akim(S, [[135, 2], [104, 22], [92, 56], [90, 92]], t, { n: 3, r: 3.4, hiz: 0.4 });
    if (bz === 'glenn' || bz === 'fontan') s += yol('M42 119 Q56 113 72 115', { renk: KASK, w: 8 }) + boru(S, [[56, -14], [56, 40], [57, 100]], 20, u.sv, { duvar: 'var(--accent)', et: 7 }) + akim(S, [[56, -14], [56, 40], [57, 100]], t, { n: 2, r: 1.5 + 3.5 * qv, hiz: 0.1 + 0.2 * qv });
    else s += boru(S, Y.svc, 20, u.sv) + akim(S, Y.svc, t, { n: 3 });
    if (bz === 'fontan') {
      const F = [[10, 366], [4, 290], [-2, 210], [2, 150], [34, 102]];
      s += boru(S, F, 19, u.sv, { duvar: 'var(--accent)', et: 7 }) + akim(S, F, t, { n: 5, r: 1.5 + 3.5 * qv, hiz: 0.06 + 0.2 * qv });
    } else s += akim(S, Y.ivc, t, { n: 3 });
    // koronerler
    if (o.koroner !== 0 && (o.koroner != null || (bz && bz !== 'dogus'))) [Y.cor1, Y.cor2, Y.cor3].forEach((c) => { s += yol(S.d(egri(c)), { renk: koyu(kan(u.ao), 70), w: 5, op: 0.25 + 0.75 * (o.koroner ?? 1) }) + yol(S.d(egri(c)), { renk: ac(kan(u.ao), 88), w: 1 + 2.4 * (o.koroner ?? 1), op: 0.25 + 0.75 * (o.koroner ?? 1) }); });
    // kalp içi ve büyük damar akımı
    if (o.tv !== 0 && (pv !== 0 || bz === 'fontan')) s += akim(S, Y.rarv, t, { n: 2 });
    if (o.mv !== 0) s += akim(S, Y.lalv, t, { n: 2 });
    const qp = o.qp ?? 1, qs = o.qs ?? 1;
    if (bz && bz !== 'dogus') s += akim(S, Y.neo, t, { n: 4, r: 1.6 + 3.4 * qs }) + akim(S, [...Y.cao].reverse(), t, { n: 2, r: 2.4 }) + akim(S, Y.ark, t, { n: 3 });
    else {
      if (pv > 0) s += akim(S, YP, t, { n: 3, r: 2 + 2.5 * Math.min(1.3, qp) });
      if (av > 0) s += akim(S, YA, t, { n: 4, r: aoW < 18 ? 3 : 1.6 + 3.4 * qs }) + akim(S, Y.ark, t, { n: 3, r: 1.6 + 3.4 * qs });
      else if (o.retro) s += akim(S, [[298, 64], [275, 30], [225, 13], [188, 12], [160, 19]], t, { n: 3, r: 2 + 2.5 * qs }) + akim(S, [...Y.ao.slice(1)].reverse(), t, { n: 3, r: 1.5 + 1.5 * qs, hiz: 0.25 });
    }
    // Norwood ve kavopulmoner bağlantılarda kan sağ daldan her iki akciğere dağılır.
    const giris = { norwood: [90, 94], glenn: [56, 98], fontan: [45, 99] }[bz];
    const sola = giris ? [giris, ...Y.rpa.filter(([x]) => x > giris[0]).reverse(), ...Y.lpa.slice(1)] : Y.lpa;
    const saga = giris ? [giris, ...Y.rpa.filter(([x]) => x < giris[0])] : Y.rpa;
    s += akim(S, Y.inen, t, { n: 4, r: 2 + 3 * qs, q: qs }) + akim(S, sola, t, { n: giris ? 5 : 2, r: 1.5 + 3 * qp, q: qp }) + akim(S, saga, t, { n: giris ? 2 : 3, r: 1.5 + 3 * qp, q: qp });
    if ((o.asd && o.asdOk !== false) || (o.fo && Math.abs(o.fo) > 0.15)) { const y = (o.asd || o.fo) < 0 ? [...Y.fo].reverse() : Y.fo; s += akim(S, y, t, { n: 3, r: o.asd ? 5 : 2.5 + 2.5 * Math.abs(o.fo), hiz: 0.5 }); }
    if (o.vsd && !o.yama) { const v = [[196, 245], [157, 245], [118, 245]]; s += akim(S, o.vsdYon > 0 ? v.reverse() : v, t, { n: 3, r: 6, hiz: 0.55 }); }
    if (o.ebstein) s += akim(S, [[112, 285], [104, 240], [84, 180], [66, 150]], t, { n: 3, r: 5, renk: 'var(--accent-soft)', hiz: 0.45 });
    return s;
  }
  const HY = (ox, oy, k) => (x, y) => [ox + x * k, oy + y * k];

  /* ---------- organlar ---------- */
  // akciğer çifti, 210 × 150 birim; q: kan akımı 0…1, u: damar rengi
  const akciger = (S, x, y, k, u, q, o = {}) => {
    const sag = 'M82 16 C60 4 26 42 14 96 C8 124 10 142 22 144 C42 140 66 134 92 132 C98 104 96 52 92 26 C90 18 88 18 82 16 Z';
    const sol = 'M128 16 C150 4 184 42 196 96 C202 124 200 142 188 144 C168 140 150 136 128 134 C120 126 134 112 124 98 C114 86 116 50 118 26 C120 18 122 18 128 16 Z';
    const dam = 'M96 60 C84 62 70 58 56 48 M96 62 C80 72 60 78 36 82 M96 64 C82 84 62 100 34 118 M84 80 C78 98 72 112 70 124 M66 56 C60 48 62 40 66 32 M114 60 C126 62 140 58 154 48 M114 62 C130 72 150 78 174 82 M114 64 C128 84 148 100 176 118 M126 80 C136 98 142 112 146 124 M144 56 C150 48 148 40 144 32';
    return g(x, y, k, yol('M105 -6 V34 M105 34 L92 54 M105 34 L118 54', { renk: 'var(--muted)', w: 11 }) + yol('M105 -6 V34 M105 34 L92 54 M105 34 L118 54', { renk: 'var(--chip)', w: 7 })
      + [sag, sol].map((d) => yol(d, { dolgu: `color-mix(in srgb, ${kan(u)} ${Math.round(10 + 22 * q)}%, var(--chip))`, renk: KASK, w: 2.2 })).join('')
      + yol('M24 84 C44 92 70 80 93 64 M54 134 C50 112 40 98 22 92 M186 78 C168 92 142 104 126 106', { renk: KASK, w: 1.3, op: 0.55 })
      + yol(dam, { renk: koyu(kan(u), 80), w: 1 + 4.2 * q, op: 0.3 + 0.7 * q }) + (o.ek || ''));
  };
  // kılcal yatak: x1 → x2; u1 giriş rengi, u2 çıkış rengi
  const yatak = (S, x1, x2, y, h, u1, u2, q, t, etiketsiz) => {
    const m = (x1 + x2) / 2; let s = `<ellipse cx="${N(m)}" cy="${N(y)}" rx="${N(Math.abs(x2 - x1) * 0.46)}" ry="${N(h * 0.72)}" style="fill:${ORTU};stroke:${KASK};stroke-width:1.6"/>`;
    [-1, -0.5, 0, 0.5, 1].forEach((f, i) => {
      const P = egri([[x1, y], [S.lerp(x1, x2, 0.25), y + f * h * 0.42], [m, y + f * h * 0.56 + (i % 2 ? 3 : -3)], [S.lerp(x1, x2, 0.75), y + f * h * 0.42], [x2, y]]);
      const o = Math.floor(P.length / 2), w = 1.2 + 4.4 * q;
      s += yol(S.d(P.slice(0, o + 1)), { renk: kan(u1), w, op: 0.35 + 0.6 * q }) + yol(S.d(P.slice(o)), { renk: kan(u2), w, op: 0.35 + 0.6 * q });
    });
    return s + akim(S, [[x1, y], [m, y], [x2, y]], t, { n: 3, r: 1.5 + 2 * q, q, hiz: 0.25 });
  };
  // arteriyol enine kesiti: kalınlık k (0…1), lümen rengi u
  const arteriyol = (S, x, y, R, k, u) => {
    const ic = R * (0.82 - 0.56 * k); let s = `<circle cx="${N(x)}" cy="${N(y)}" r="${N(R)}" style="fill:${KAS};stroke:${KASK};stroke-width:2.4"/>`;
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, r = (R + ic) / 2; s += `<ellipse cx="${N(x + r * Math.cos(a))}" cy="${N(y + r * Math.sin(a))}" rx="${N(R * 0.17)}" ry="${N(Math.max(1, (R - ic) * 0.2))}" transform="rotate(${Math.round((a * 180) / Math.PI + 90)} ${N(x + r * Math.cos(a))} ${N(y + r * Math.sin(a))})" style="fill:${KASK};opacity:.75"/>`; }
    let d = ''; for (let i = 0; i <= 36; i++) { const a = (i * Math.PI) / 18, r = ic * (1 + 0.07 * Math.cos(a * 9)); d += (i ? 'L' : 'M') + N(x + r * Math.cos(a)) + ' ' + N(y + r * Math.sin(a)); }
    return s + yol(d + 'Z', { dolgu: u == null ? 'var(--paper)' : ac(kan(u), 84), renk: u == null ? KASK : koyu(kan(u)), w: 1.8 });
  };
  // cam ölçer sütunu (0…1)
  const olcer = (S, x, y, w, h, v, c) => {
    const H = (h - 8) * v;
    return `<rect x="${N(x)}" y="${N(y)}" width="${w}" height="${h}" rx="${w / 2}" style="fill:var(--chip);stroke:var(--muted);stroke-width:1.6"/>` + (v > 0.01 ? `<rect x="${N(x + 4)}" y="${N(y + h - 4 - H)}" width="${w - 8}" height="${N(H)}" rx="${Math.min((w - 8) / 2, H / 2)}" style="fill:${c}"/>` : '')
      + yol(`M${N(x + w * 0.3)} ${N(y + 12)} V${N(y + h - 12)}`, { renk: 'var(--paper)', w: 2.4, op: 0.4 }) + [0.25, 0.5, 0.75].map((f) => yol(`M${N(x + w + 2)} ${N(y + h * f)} h5`, { renk: 'var(--muted)', w: 1.4 })).join('');
  };
  // rulo pompa başlığı
  const pompa = (x, y, r, t, c) => {
    const a = ((t || 0) * 160) % 360;
    return `<circle cx="${x}" cy="${y}" r="${r + 7}" style="fill:var(--chip);stroke:var(--muted);stroke-width:2.4"/>` + yol(`M${x - r} ${y} A${r} ${r} 0 0 0 ${x + r} ${y}`, { renk: koyu(c), w: 12, uc: 'butt' }) + yol(`M${x - r} ${y} A${r} ${r} 0 0 0 ${x + r} ${y}`, { renk: c, w: 8, uc: 'butt' })
      + `<g transform="rotate(${Math.round(-a)} ${x} ${y})"><rect x="${x - r + 4}" y="${y - 5}" width="${2 * r - 8}" height="10" rx="5" style="fill:var(--muted)"/><circle cx="${x - r + 5}" cy="${y}" r="7" style="fill:var(--paper);stroke:var(--ink);stroke-width:2"/><circle cx="${x + r - 5}" cy="${y}" r="7" style="fill:var(--paper);stroke:var(--ink);stroke-width:2"/></g><circle cx="${x}" cy="${y}" r="5" style="fill:var(--ink)"/>`;
  };

  /* sahne + ikinci düğme takımı: değer p.ek içinde gelir */
  function sahne2(el, cfg, ek) {
    let v = ek.liste[0][0], kutu = null;
    const gor = (p) => { if (kutu) kutu.hidden = ek.goster ? !ek.goster(p) : false; };
    const son = SEKIL.sahne(el, { ...cfg, ciz: (S, t, p) => { p.ek = v; gor(p); return cfg.ciz(S, t, p); }, metin: (p, t) => { p.ek = v; return cfg.metin(p, t); } });
    kutu = document.createElement('div'); kutu.className = 'seg kl37e-ek'; kutu.setAttribute('role', 'group'); kutu.setAttribute('aria-label', ek.ad);
    kutu.innerHTML = ek.liste.map(([d, ad], i) => `<button type="button" data-x="${d}" aria-pressed="${i === 0}">${ad}</button>`).join('');
    el.querySelector('.sk-ust').appendChild(kutu);
    if (ek.goster) kutu.hidden = !ek.goster({ [cfg.secenek.id]: cfg.secenek.liste[0].d });
    kutu.addEventListener('click', (e) => { const b = e.target.closest('[data-x]'); if (!b) return; v = b.dataset.x; kutu.querySelectorAll('button').forEach((z) => z.setAttribute('aria-pressed', z === b)); const a = el.querySelector('[data-s][aria-pressed="true"]'); if (a) a.click(); });
    return son;
  }
  /* ---------- bu derse özgü yardımcılar ---------- */
  const CIHAZ = 'var(--accent)', UYARI = 'var(--warn)', METAL = 'color-mix(in srgb, var(--muted) 55%, var(--paper))';
  const sinir = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const yum2 = (a, b, v) => { const u = sinir((v - a) / (b - a)); return u * u * (3 - 2 * u); };
  const ara = (T, x) => { for (let i = 1; i < T.length; i++) if (x <= T[i][0]) return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * yum2(T[i - 1][0], T[i][0], x); return T[T.length - 1][1]; };
  const goster = (el, id, on) => { const i = el.querySelector(`[data-k="${id}"]`), l = i && i.closest('.sk-rng'); if (l) l.style.display = on ? '' : 'none'; };
  /* kalp yerleşimi: geniş ekranda solda, dar ekranda üstte */
  const kur = (S) => { const k = S.dar ? 0.76 : 0.9, ox = S.dar ? 42 : 22, oy = 16; return { k, ox, oy, H: HY(ox, oy, k), koy: (ic) => g(ox, oy, k, ic) }; };
  const panel = (S, ic, py = 322) => (S.dar ? `<g transform="translate(-335 ${py})">${ic}</g>` : ic);
  const oda = (S, H, l = ['RA', 'LA', 'RV', 'LV']) => { const p = [[52, 178], [254, 190], [93, 264], [214, 286]]; return l.map((a, i) => (a ? S.t(...H(...p[i]), a, { a: 'middle', c: 'b k' }) : '')).join(''); };
  const cubuk = (S, x, y, ad, v, c, w = 200, vurgu) => S.t(x, y - 8, ad, { c: 'b k', renk: vurgu }) + `<rect x="${x}" y="${y}" width="${w}" height="14" rx="7" style="fill:var(--chip);stroke:var(--muted);stroke-width:1"/><rect x="${x}" y="${y}" width="${N(Math.max(6, w * sinir(v)))}" height="14" rx="7" style="fill:${c}"/>`;
  /* zaman izi: iki atım, imleç t ile kayar; fn(faz) 0…1 */
  const iz = (S, x, y, w, h, ad, fn, t, c, o = {}) => {
    const T = o.T || 1.0134, n = o.n || 2, P = []; for (let i = 0; i <= 120; i++) P.push([x + 6 + ((w - 12) * i) / 120, y + h - 6 - (h - 12) * fn(((i / 120) * n) % 1)]);
    const f = ((t || 0) / T) % n, im = [x + 6 + ((w - 12) * f) / n, y + h - 6 - (h - 12) * fn(f % 1)];
    return S.t(x, y - 8, ad, { c: 'b k' }) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:var(--chip);stroke:var(--muted);stroke-width:1"/>` + (o.alt || '') + yol(S.d(P), { renk: c, w: 3 }) + `<circle cx="${N(im[0])}" cy="${N(im[1])}" r="4.5" style="fill:${c};stroke:var(--paper);stroke-width:1.6"/>`;
  };
  const basinc = (d, s) => (f) => { const b = s - (s - d) * 0.35; return f < 0.22 ? d + (s - d) * Math.sin((Math.PI / 2) * (f / 0.22)) : f < 0.42 ? s - (s - d) * 0.35 * Math.pow((f - 0.22) / 0.2, 1.5) : d + (b - d) * Math.pow(1 - (f - 0.42) / 0.58, 1.3) + 0.08 * (s - d) * Math.exp(-(((f - 0.48) / 0.03) ** 2)); };
  /* yolun u0–u1 arası */
  const parca = (S, P, u0, u1) => { const p = egri(P), s = []; const n = 40; for (let i = 0; i <= n; i++) s.push(S.boyunca(p, u0 + ((u1 - u0) * i) / n)); return s; };
  const kateter = (S, P, u, w = 5, c = CIHAZ) => { if (u <= 0.005) return ''; const p = S.d(parca(S, P, 0, u)); return yol(p, { renk: koyu(c, 45), w: w + 2.6 }) + yol(p, { renk: c, w }) + yol(p, { renk: 'var(--paper)', w: w * 0.25, op: 0.6 }); };
  /* damar klempi: damar x ekseninde, çeneler y boyunca */
  const klemp = (x, y, a, k = 1) => `<g transform="translate(${N(x)} ${N(y)}) rotate(${a}) scale(${k})">` + [['var(--ink)', 7], [METAL, 4.4]].map(([c, w]) => yol('M-4 -20 L-3 21 L-12 52 M4 -20 L3 21 L12 52', { renk: c, w })).join('') + '<circle cx="-15" cy="60" r="8" style="fill:none;stroke:var(--ink);stroke-width:5"/><circle cx="15" cy="60" r="8" style="fill:none;stroke:var(--ink);stroke-width:5"/>' + `<circle cx="-15" cy="60" r="8" style="fill:none;stroke:${METAL};stroke-width:2.6"/><circle cx="15" cy="60" r="8" style="fill:none;stroke:${METAL};stroke-width:2.6"/><circle cx="0" cy="26" r="3.4" style="fill:var(--ink)"/></g>`;
  const hale = (x, y, r, t, c = UYARI) => `<circle cx="${N(x)}" cy="${N(y)}" r="${N(r + 3 * Math.sin((t || 0) * 4))}" style="fill:none;stroke:${c};stroke-width:4;opacity:.9"/>`;
  /* sahne + aç/kapa düğmeleri; p.k = {ad: 0|1} */
  function anahtarli(el, cfg, liste) {
    const k = {}; liste.forEach(([d]) => { k[d] = 0; });
    const son = SEKIL.sahne(el, { ...cfg, secenek: { id: 'x', ad: 'x', liste: [{ d: 'x', ad: 'x' }] }, ciz: (S, t, p) => { p.k = k; return cfg.ciz(S, t, p); }, metin: (p, t) => { p.k = k; return cfg.metin(p, t); } });
    const gizli = el.querySelector('.seg'); gizli.style.display = 'none';
    const kutu = document.createElement('div'); kutu.className = 'seg kl37e-ek'; kutu.setAttribute('role', 'group'); kutu.setAttribute('aria-label', cfg.baslik);
    kutu.innerHTML = liste.map(([d, ad]) => `<button type="button" data-x="${d}" aria-pressed="false">${ad}</button>`).join('');
    el.querySelector('.sk-ust').appendChild(kutu);
    kutu.addEventListener('click', (e) => { const b = e.target.closest('[data-x]'); if (!b) return; k[b.dataset.x] = k[b.dataset.x] ? 0 : 1; b.setAttribute('aria-pressed', !!k[b.dataset.x]); gizli.querySelector('button').click(); });
    return son;
  }

  /* ---------- 1. PDA ---------- */
  VIZ.kl37e_pda = (el) => SEKIL.sahne(el, {
    baslik: 'Ductus arteriosus flow, aortic pressure and coronary filling', vb: [640, 372], vbDar: [360, 614], hareket: true,
    secenek: { id: 'd', ad: 'Condition', liste: [{ d: 'b', ad: 'Large PDA' }, { d: 'l', ad: 'After ligation' }, { d: 'k', ad: 'Duct closed (comparison)' }] },
    param: [{ id: 'pvr', ad: 'PVR (relative; 0 low, 100 high)', min: 0, max: 100, adim: 5, deger: 10 }],
    ciz: (S, t, p) => {
      goster(el, 'pvr', p.d === 'b');
      const b = p.d === 'b', q = b ? 1 - 0.0075 * p.pvr : 0, f = ((t || 0) / 1.0134) % 1, diy = f >= 0.42, dia = b ? 0.45 - 0.33 * q : p.d === 'l' ? 0.56 : 0.45, sis = p.d === 'l' ? 0.97 : 0.88;
      const { H, koy } = kur(S), kor = b ? 0.75 - 0.5 * q : 1;
      let ic = kalp(S, t, { u: { pa: 0.5 * q }, lv: 1 + 0.16 * q, la: 1 + 0.12 * q, hl: 15, koroner: kor, duk: p.d === 'k' ? null : b ? 1 : 0.5, dukQ: q, dukYon: b ? -1 : 0, qp: 0.75 + 0.75 * q, qs: 1 - 0.4 * q });
      [Y.cor2, Y.cor3].forEach((c) => { ic += akim(S, c, t, { n: 3, r: diy ? 0.8 + 2.8 * kor : 1, hiz: 0.35 }); });
      if (p.d === 'l') ic += `<g transform="translate(244 53) rotate(-8)"><rect x="-5" y="-15" width="10" height="30" rx="4" style="fill:${CIHAZ};stroke:var(--ink);stroke-width:1.8"/>${yol('M0 -11 V11', { renk: 'var(--paper)', w: 1.6 })}</g>` + yol('M232 238 L214 206 M214 218 L214 206 L225 211', { renk: UYARI, w: 5 });
      if (p.d === 'k') ic += yol('M196 88 C214 70 232 56 294 60', { renk: koyu('var(--muted)'), w: 3, kesik: '2 5', op: 0.7 });
      let s = koy(ic) + oda(S, H);
      s += S.dar ? et(S, ...H(250, 54), 318, 20, 'Duct', { a: 'middle' }) : et(S, ...H(262, 54), 336, 26, 'Duct');
      s += S.dar ? S.t(328, 246, 'Coronary', { a: 'middle', c: 'b k' }) + et(S, ...H(268, 255), 300, 241, '') : et(S, ...H(270, 252), 336, 246, 'Coronary');
      const A = akciger(S, 418, 14, 0.86, 0.5 * q, 0.45 + 0.55 * q) + S.t(508, 156, 'Pulmonary blood flow', { a: 'middle', c: 'b k' });
      const yy = 200, hh = 104, dY = (v) => yy + hh - 6 - (hh - 12) * v;
      const alt = yol(`M402 ${N(dY(0.45))} H626`, { renk: 'var(--muted)', w: 1.4, kesik: '4 4' });
      s += panel(S, A + iz(S, 396, yy, 236, hh, 'Aortic pressure (schematic)', basinc(dia, sis), t, 'var(--crit)', { alt }) + S.t(514, 326, diy ? 'Diastole' : 'Systole', { a: 'middle', c: 'b k', renk: diy ? 'basic' : 'crit' }) + S.t(514, 346, 'Dashed line: diastolic pressure without a PDA', { a: 'middle', c: 'k m' }), 270);
      return s;
    },
    metin: (p) => p.d === 'b' ? `<b>Large PDA.</b> With low PVR, left-to-right flow through the duct increases; diastolic run-off can impair coronary perfusion. ${K8(939)}`
      : p.d === 'l' ? `<b>After ligation.</b> The run-off pathway is closed. If there was previous dysfunction, the left ventricle may show signs of an acute increase in afterload; the ventilation requirement of a premature infant may also increase. ${K8(939)}`
        : `<b>Comparison.</b> Duct closed: no flow between the aorta and the pulmonary artery, and diastolic pressure is preserved. ${K8(939)}`
  });

  /* ---------- 2. Torakotomiden duktus (resim) ---------- */
  VIZ.kl37e_pdayer = (el) => SEKIL.cizim(el, {
    baslik: 'Structures around the ductus arteriosus at left thoracotomy',
    giris: `Touch a number or a name. The head is at the top and the patient’s back is on the right. ${K8(939)}`,
    gorunumler: [{ ad: 'Left thoracotomy', resim: '../img/klinik/37e-pda-torakotomi.webp', en: 1024, boy: 1024, noktalar: [
      { x: 516, y: 393, ad: 'Ductus arteriosus', metin: `The structure to be ligated. Inadvertent injury causes massive bleeding. ${K8(939)}` },
      { x: 646, y: 620, ad: 'Descending aorta', metin: `May be ligated by mistake. A pulse oximeter on the lower limb can alert the team to this. ${K8(939)}` },
      { x: 304, y: 503, ad: 'Left pulmonary artery', metin: `May be ligated if mistaken for the ductus. ${K8(939)}` },
      { x: 452, y: 374, ad: 'Recurrent laryngeal nerve', metin: `May be damaged during ligation. ${K8(939)}` },
      { x: 397, y: 260, ad: 'Vagus nerve', metin: `The yellow trunk crossing the arch in the drawing. Miller lists recurrent laryngeal nerve injury among the complications of ligation. ${K8(939)}` }
    ] }]
  });

  /* ---------- 3. Koarktasyon: klemp süresi ---------- */
  const KOL = { i: [[0, 100], [3, 100], [3.6, 122], [7, 122], [7.5, 85], [8.2, 100], [9.2, 126], [10, 130]], v: [[0, 100], [3, 100], [3.5, 122], [4.3, 100], [7, 100], [7.5, 78], [8.2, 98], [9.2, 126], [10, 130]], h: [[0, 100], [3, 100], [3.6, 122], [7, 122], [7.5, 55], [8.4, 72], [9.4, 118], [10, 126]] };
  const BACAK = { i: [[0, 65], [3, 65], [3.6, 25], [7, 25], [7.6, 72], [8.2, 94], [9.2, 120], [10, 124]], v: [[0, 65], [3, 65], [3.5, 25], [4.3, 12], [7, 12], [7.6, 66], [8.2, 92], [9.2, 120], [10, 124]], h: [[0, 65], [3, 65], [3.6, 25], [7, 25], [7.6, 44], [8.4, 66], [9.4, 112], [10, 120]] };
  VIZ.kl37e_koark = (el) => SEKIL.sahne(el, {
    baslik: 'Upper and lower limb pressure in coarctation repair', vb: [640, 372], vbDar: [360, 612], hareket: true,
    secenek: { id: 'y', ad: 'Approach', liste: [{ d: 'i', ad: 'Allow the rise' }, { d: 'v', ad: 'Lower with a vasodilator' }, { d: 'h', ad: 'Release without fluids' }] },
    param: [{ id: 'z', ad: 'Course of the operation (schematic time)', min: 0, max: 10, adim: 0.1, deger: 4.8 }],
    ciz: (S, t, p) => {
      const kol = ara(KOL[p.y], p.z), bac = ara(BACAK[p.y], p.z), kl = p.z >= 3 && p.z < 7, son = p.z >= 7, isk = kl && bac < 20;
      const AP = [[46, 214], [44, 150], [52, 92], [84, 54], [122, 56], [148, 92], [154, 140], [155, 220], [155, 352]];
      const renkP = (v) => `color-mix(in srgb, var(--crit) ${Math.round(30 + 0.5 * v)}%, color-mix(in srgb, var(--c-basic) 14%, var(--chip)))`;
      const ust = AP.slice(0, 7), altP = AP.slice(6), dar = son ? 1 : 0.22;
      const wu = 20 + 7 * (kol / 125), wl = 15 + 10 * (bac / 125);
      let a = '';
      // omurilik ve segmental arterler
      const oc = isk ? UYARI : 'color-mix(in srgb, var(--warn) 18%, var(--paper))';
      a += [210, 244, 278, 312, 346].map((y) => yol(`M148 ${y} C130 ${y - 2} 116 ${y - 8} 102 ${y - 8}`, { renk: renkP(bac), w: 2 + 3 * (bac / 100) }) + yol(`M76 ${y - 8} C62 ${y - 6} 56 ${y} 48 ${y + 8}`, { renk: koyu('var(--muted)', 70), w: 2.4 })).join('');
      a += `<rect x="78" y="188" width="24" height="174" rx="12" style="fill:${oc};stroke:${isk ? koyu(UYARI) : 'var(--muted)'};stroke-width:2"/>` + yol('M90 196 V354', { renk: isk ? 'var(--paper)' : 'var(--muted)', w: 1.6, op: 0.8 });
      // dallar, ark, inen aort
      [[[62, 76], [46, 40], [40, 4]], [[92, 52], [90, 28], [90, 2]], [[124, 58], [136, 30], [142, 2]]].forEach((b, i) => { a += boru(S, b, 11 - i, 1, { renk: renkP(kol) }) + akim(S, b, t, { n: 2, r: 1.6 + 2 * kol / 125 }); });
      a += boruD(S, altP, (u) => wl * (u < 0.16 ? S.lerp(son ? 1 : dar, 1, yum2(0, 0.16, u)) : 1), 1, { renk: renkP(bac), yog: 100 }) + boruD(S, ust, (u) => wu * (u > 0.86 ? S.lerp(1, son ? 0.92 : dar, yum2(0.86, 1, u)) : 1), 1, { renk: renkP(kol), yog: 100 });
      a += akim(S, kl ? ust.slice(0, 6) : ust, t, { n: 5, r: 4.6 }) + (kl ? akim(S, altP.slice(1), t, { n: 3, r: 1 + 0.08 * bac, hiz: 0.08, op: 0.7 }) : akim(S, altP, t, { n: 4, r: 1.8 + 0.025 * bac }));
      if (son) a += yol('M141 141 h28 M144 136 l-3 10 M150 136 l-3 10 M156 136 l-3 10 M162 136 l-3 10 M168 136 l-3 10', { renk: 'var(--ink)', w: 1.8 });
      if (kl) a += klemp(151, 112, -84, 0.82) + klemp(155, 176, -90, 0.82);
      const A = S.dar ? HY(64, 8, 0.72) : HY(6, 8, 1); let s = g(...A(0, 0), S.dar ? 0.72 : 1, a);
      s += S.t(...A(S.dar ? 14 : 34, 276), 'Spinal cord', { a: S.dar ? 'end' : 'middle', c: 'b k', renk: isk ? 'warn' : 'ink', r: S.dar ? 0 : -90 });
      s += son ? S.t(...A(180, 146), 'Repair', { c: 'b k' }) : kl ? '' : S.t(...A(172, 144), 'Stenosis', { c: 'b k' });
      // grafik
      const gx = S.dar ? 46 : 292, gy = S.dar ? 312 : 22, gw = S.dar ? 302 : 336, gh = S.dar ? 228 : 290, X = (v) => gx + (gw * v) / 10, Yy = (v) => gy + gh - (gh * v) / 150;
      s += `<rect x="${N(X(3))}" y="${gy}" width="${N(X(7) - X(3))}" height="${gh}" style="fill:var(--chip);opacity:.75"/>`;
      s += S.cizgi([[X(p.z), gy], [X(p.z), gy + gh]], { renk: 'accent', w: 2 });
      [0, 50, 100, 125].forEach((v) => { s += `<line x1="${gx}" x2="${gx + gw}" y1="${N(Yy(v))}" y2="${N(Yy(v))}" class="sk-izgara"/>` + S.t(gx - 6, Yy(v) + 5, String(v), { a: 'end', c: 'k m' }); });
      s += `<rect x="${N(X(3))}" y="${N(Yy(125))}" width="${N(X(7) - X(3))}" height="${N(Yy(120) - Yy(125))}" style="fill:var(--ok);opacity:.55"/>` + S.t(X(5), Yy(125) - 7, '20–25% rise', { a: 'middle', c: 'b k', renk: 'ok' });
      s += `<path d="M${gx} ${gy}V${gy + gh}H${gx + gw}" class="sk-eksen"/>` + S.t(gx + gw / 2, gy + gh + 40, 'Course of the operation (schematic)', { a: 'middle', c: 'k' }) + S.t(gx - (S.dar ? 35 : 38), gy + gh / 2, '% of initial arm pressure', { a: 'middle', c: 'k', r: -90 });
      s += yol(`M${N(X(6.5))} ${gy + gh} V${N(Yy(40))}`, { renk: 'var(--c-basic)', w: 2, kesik: '4 4' }) + S.t(X(6.4), Yy(44), p.y === 'h' ? 'No fluids' : '10–20 mL/kg', { a: 'end', c: 'b k', renk: 'basic' });
      s += S.t(X(5), gy + gh + 19, 'Clamp on', { a: 'middle', c: 'b k' }) + S.t(X(8.5), gy + gh + 19, 'Released', { a: 'middle', c: 'b k' }) + S.t(X(1.5), gy + gh + 19, 'Before', { a: 'middle', c: 'b k' });
      const cz = (T) => { const P = []; for (let i = 0; i <= 120; i++) P.push([X(i / 12), Yy(ara(T, i / 12))]); return P; };
      s += S.cizgi(cz(KOL[p.y]), { renk: 'crit', w: 3.4 }) + S.cizgi(cz(BACAK[p.y]), { renk: 'basic', w: 3.4 }) + S.t(X(0.2), Yy(107), 'Right arm', { c: 'b k', renk: 'crit' }) + S.t(X(0.2), Yy(72), 'Leg', { c: 'b k', renk: 'basic' });
      s += S.daire(X(p.z), Yy(kol), 6.5, { dolgu: 'crit', renk: 'paper', w: 2 }) + S.daire(X(p.z), Yy(bac), 6.5, { dolgu: 'basic', renk: 'paper', w: 2 });
      return s;
    },
    metin: (p) => {
      const z = p.z;
      if (z < 3) return `<b>Before the clamp.</b> Pressure is high above the stenosis and low below it. The arterial catheter is in the right upper limb. ${K8(939)}`;
      if (z < 6.4) return p.y === 'v' && z >= 3.6 ? `<b>Vasodilator given.</b> Proximal pressure fell, but distal perfusion also decreased: spinal cord ischaemia may increase. ${K8(939)}` : `<b>Clamp on.</b> A rise of 20–25% above baseline in proximal pressure is generally allowed; lowering it may endanger distal perfusion and the spinal cord. ${K8(939)}`;
      if (z < 7) return p.y === 'h' ? `<b>Fluids omitted.</b> Normally, 10–20 mL/kg of crystalloid is given just before the clamp is released. ${K8(939)}` : `<b>Time to give fluids.</b> 10–20 mL/kg of crystalloid is given just before the clamp is released. ${K8(939)}`;
      if (z < 8.2) return (p.y === 'h' ? '<b>Clamp released without fluids.</b> The model shows a larger drop in pressure. ' : '<b>Clamp released.</b> ') + `Reduce the anaesthetic dose and give more fluid until the pressure rises. ${K8(939)}`;
      if (ara(KOL[p.y], z) <= 100) return `<b>Pressure recovering.</b> Additional fluid may be needed until the pressure rises. ${K8(939)}`;
      return `<b>Rebound hypertension.</b> Baroreceptor activity is increased; treatment is usually needed. Esmolol or labetalol reduces wall tension most effectively. ${K8(939)}`;
    }
  });

  /* ---------- 4. Onarım teknikleri (resim) ---------- */
  VIZ.kl37e_onarim = (el) => {
    const r = { resim: '../img/klinik/37e-koarktasyon-onarim.webp', en: 1024, boy: 683 };
    return SEKIL.cizim(el, {
      baslik: 'Three repair techniques in aortic coarctation',
      giris: `Choose a technique, then touch a number. ${K8(939)}`,
      gorunumler: [
        { ...r, ad: 'End-to-end anastomosis', kirp: [0, 0, 341, 683], noktalar: [
          { x: 239, y: 256, ad: 'End-to-end suture line', metin: `The narrow segment is excised and the two aortic ends are joined directly. ${K8(939)}` },
          { x: 247, y: 103, ad: 'Left subclavian artery', metin: `Stays in place with this technique. The arterial catheter is again recommended for the right upper limb. ${K8(939)}` },
          { x: 247, y: 517, ad: 'Descending aorta', metin: `The stenosis is near the duct. Perfusion of this segment decreases during the clamp. ${K8(939)}` }] },
        { ...r, ad: 'Patch aortoplasty', kirp: [341, 0, 342, 683], noktalar: [
          { x: 590, y: 284, ad: 'Patch', metin: `The aorta is opened along the stenosis and widened with a sutured patch. ${K8(939)}` },
          { x: 589, y: 103, ad: 'Left subclavian artery', metin: `Stays in place with this technique. ${K8(939)}` },
          { x: 590, y: 517, ad: 'Descending aorta', metin: `Distal perfusion decreases during the clamp; there is a risk of spinal cord ischaemia. ${K8(939)}` }] },
        { ...r, ad: 'Subclavian flap aortoplasty', kirp: [683, 0, 341, 683], noktalar: [
          { x: 932, y: 282, ad: 'Subclavian flap aortoplasty', metin: `The wall of the subclavian artery is used as a patch over the stenosis. ${K8(939)}` },
          { x: 953, y: 99, ad: 'Divided left subclavian artery', metin: `The vessel is divided and used as a patch. The arterial catheter is recommended for the right upper limb. ${K8(939)}` },
          { x: 930, y: 517, ad: 'Descending aorta', metin: `Rebound hypertension is common after repair. ${K8(939)}` }] }
      ]
    });
  };

  /* ---------- 5. Blalock–Taussig şantı ---------- */
  VIZ.kl37e_bt = (el) => SEKIL.sahne(el, {
    baslik: 'Pulmonary and systemic flow in a Blalock–Taussig shunt', vb: [640, 372], vbDar: [360, 640], hareket: true,
    secenek: { id: 'd', ad: 'Stage', liste: [{ d: 'k', ad: 'Partial clamp' }, { d: 'a', ad: 'Shunt open' }, { d: 'b', ad: 'Kinking during chest closure' }] },
    param: [{ id: 'pvr', ad: 'Raise PVR (relative)', min: 0, max: 100, adim: 5, deger: 0 }],
    ciz: (S, t, p) => {
      goster(el, 'pvr', p.d === 'a');
      const ac1 = p.d === 'a', v = p.pvr / 100, qp = ac1 ? 1.15 - 0.6 * v : p.d === 'k' ? 0.24 : 0.16, qs = ac1 ? 0.45 + 0.4 * v : 0.8, sat = ac1 ? 0.8 - 0.12 * v : p.d === 'k' ? 0.34 : 0.22;
      const { H, koy } = kur(S), d = p.d === 'b';
      const G = d ? [[131, -2], [106, 4], [92, 30], [112, 48], [104, 62], [78, 66], [70, 92]] : [[131, -2], [106, 16], [84, 48], [70, 92]];
      let ic = kalp(S, t, { u: { la: 0.95, lv: 0.75, ao: sat, pa: 0.35 * sat }, pv: 0.3, rv: 0.95, hr: 14, vsd: 1, vsdYon: 1, qp: qp * 0.8, qs, paDal: 15 });
      ic += d ? boruD(S, G, (u) => 12 - 9.5 * Math.exp(-(((u - 0.42) / 0.07) ** 2)) - 7 * Math.exp(-(((u - 0.72) / 0.06) ** 2)), sat, { renk: kan(sat) }) : boru(S, G, 12, p.d === 'k' ? 0.1 : sat, { duvar: CIHAZ, et: 7, ici: p.d === 'k' ? 'var(--paper)' : undefined });
      if (d) ic += yol(S.d(egri(G)), { renk: CIHAZ, w: 1.6, kesik: '2 4' }) + hale(102, 42, 19, t);
      if (ac1) ic += akim(S, G, t, { n: 4, r: 2.4 + 2.6 * (1 - 0.6 * v), hiz: 0.5 });
      if (p.d === 'k') ic += klemp(34, 99, 10, 0.72) + klemp(92, 95, -6, 0.72);
      let s = koy(ic) + oda(S, H, ['', 'LA', 'RV', 'LV']);
      const [gx, gy] = H(...(d ? [104, 46] : [90, 40]));
      s += et(S, gx, gy, S.dar ? 300 : 336, S.dar ? 30 : 20, S.dar ? 'Shunt' : 'BT shunt', S.dar ? {} : {});
      s += S.dar ? '' : et(S, ...H(157, 245), 336, 232, 'VSD');
      let A = akciger(S, 424, 6, 0.8, sat, sinir(qp));
      const od = ac1 ? sinir((0.75 - v) / 0.75) : 0;
      for (let i = 0; i < 26; i++) { const sol = i % 2, x = (sol ? 534 : 445) + ((i * 19) % 43), y = 62 + ((i * i * 7 + i * 11) % 47); if (i < 26 * od) A += `<circle cx="${x}" cy="${N(y + 2 * Math.sin((t || 0) * 2 + i))}" r="4.6" style="fill:color-mix(in srgb, var(--c-basic) 35%, var(--paper));stroke:var(--c-basic);stroke-width:1.4"/>`; }
      if (od > 0.15) A += S.t(508, 142, 'Pulmonary oedema', { a: 'middle', c: 'b k', renk: 'warn' });
      A += cubuk(S, 400, 172, 'Pulmonary flow', qp / 1.2, kan(0.25), 224) + cubuk(S, 400, 218, 'Systemic flow', qs, 'var(--crit)', 224);
      const gen = 0.8;
      A += iz(S, 400, 264, 224, 42, 'Plethysmogram (schematic)', (f) => 0.08 + gen * (f < 0.25 ? Math.sin((Math.PI / 2) * (f / 0.25)) : Math.pow(1 - (f - 0.25) / 0.75, 1.8) + 0.12 * Math.exp(-(((f - 0.52) / 0.07) ** 2))), t, kan(sat));
      A += S.t(512, 326, ac1 ? 'SpO₂ relatively high' : 'SpO₂ fell', { a: 'middle', c: 'k', renk: ac1 ? 'ink' : 'warn' });
      if (ac1) { const on = v > 0.1 ? 1 : 0; A += [['F<tspan dy="3" font-size="11">i</tspan><tspan dy="-3">O₂ 21%</tspan>', 438, 76], ['PaCO₂ ↑', 516, 72], ['PEEP', 588, 60]].map(([a, x, w]) => `<rect x="${x - w / 2}" y="330" width="${w}" height="26" rx="13" style="fill:${on ? 'var(--accent-soft)' : 'var(--chip)'};stroke:${on ? CIHAZ : 'var(--muted)'};stroke-width:1.6"/>` + S.t(x, 348, a, { a: 'middle', c: 'b k' })).join(''); }
      return s + panel(S, A, 282);
    },
    metin: (p) => p.d === 'k' ? `<b>Distal anastomosis.</b> If flow is already critically low, a partial clamp reduces pulmonary flow and saturation. With severe desaturation and bradycardia, the procedure is done on bypass. ${K8(940)}`
      : p.d === 'b' ? `<b>Shunt kinked.</b> Severe desaturation during chest closure is usually due to kinking of the shunt or distortion of the pulmonary artery. ${K8(940)}`
        : p.pvr < 45 ? `<b>A large shunt overperfuses the lung.</b> The acute volume load can cause pulmonary oedema. Examine the effect of increasing PVR in the model. ${K8(940)}`
          : `<b>Pulmonary flow decreased.</b> Room air, a rising PaCO<sub>2</sub> and PEEP raise PVR and reduce pulmonary flow. ${K8(940)}`
  });

  /* ---------- 6. Pulmoner bant ---------- */
  VIZ.kl37e_bant = (el) => SEKIL.sahne(el, {
    baslik: 'Pulmonary artery band tightness, distal pressure and Qp/Qs', vb: [640, 372], vbDar: [360, 682], hareket: true,
    secenek: { id: 'h', ad: 'Target', liste: [{ d: 'm', ad: 'Haemodynamic target' }, { d: 'f', ad: 'Physiological target' }] },
    param: [{ id: 's', ad: 'Band tightness (relative)', min: 0, max: 100, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      const b = p.s / 100, dis = 90 - 75 * b, r = 3 - 2.4 * b, sao = S.lerp(0.92, 0.4, yum2(0.6, 1, b));
      const { H, koy } = kur(S), kal = (x) => 27 * (1 - 0.8 * b * Math.exp(-(((x - 0.64) / 0.1) ** 2)));
      let ic = kalp(S, t, { u: { la: 1, lv: 0.95, rv: 0.5, pa: 0.5, ao: sao, ra: 0.1 }, vsd: 1, vsdYon: r < 1 ? 1 : -1, lv: 1 + 0.12 * (1 - b), la: 1 + 0.12 * (1 - b), hr: 10 + 5 * b, paF: kal, qp: r / 2.4, qs: 0.5 + 0.5 * b, paDal: 14 + 6 * (1 - b) });
      const w = kal(0.5) / 2 + 4;
      ic += `<g transform="translate(130 131) rotate(-37)">${yol(`M-5 ${N(-w)} Q-9 0 -5 ${N(w)} L5 ${N(w)} Q1 0 5 ${N(-w)} Z`, { dolgu: CIHAZ, renk: 'var(--ink)', w: 1.6 })}${yol(`M0 ${N(-w)} l-5 -9 M0 ${N(-w)} l6 -8`, { renk: CIHAZ, w: 3 })}</g>`;
      let s = koy(ic) + oda(S, H, ['RA', 'LA', 'RV', 'LV']);
      s += S.dar ? et(S, ...H(130, 131), 52, 24, 'Band', { a: 'end' }) : et(S, ...H(130, 131), 338, 226, 'Band');
      const m = p.h === 'm', hed = dis >= 25 && dis <= 50, den = Math.abs(r - 1) < 0.16;
      const py = (v) => 34 + 4 + 142 * (1 - v / 100);
      let A = `<g style="opacity:${m ? 1 : 0.5}">` + S.t(500, 16, 'Pressure (relative)', { a: 'middle', c: 'b k' }) + olcer(S, 424, 34, 30, 150, 1, 'var(--crit)') + olcer(S, 534, 34, 30, 150, dis / 100, hed ? 'var(--ok)' : kan(0.45))
        + `<rect x="526" y="${N(py(50))}" width="46" height="${N(py(25) - py(50))}" rx="4" style="fill:var(--ok);opacity:.22;stroke:var(--ok);stroke-width:1.6"/>` + S.t(582, py(50) + 5, '50%', { c: 'b k', renk: 'ok' }) + S.t(582, py(25) + 5, '25%', { c: 'b k', renk: 'ok' }) + S.t(440, 203, 'Systemic', { a: 'middle', c: 'k' }) + S.t(549, 203, 'Distal PA', { a: 'middle', c: 'k' }) + '</g>';
      // terazi
      const a = sinir((r - 1) / 2, -0.3, 1) * 17, cx = 512, cy = 238, L = 74, rad = (a * Math.PI) / 180, l = [cx - L * Math.cos(rad), cy + L * Math.sin(rad)], q = [cx + L * Math.cos(rad), cy - L * Math.sin(rad)];
      const kefe = (P, R, c, ad) => yol(`M${N(P[0])} ${N(P[1])} L${N(P[0] - 24)} ${N(P[1] + 44)} M${N(P[0])} ${N(P[1])} L${N(P[0] + 24)} ${N(P[1] + 44)}`, { renk: 'var(--muted)', w: 1.8 }) + `<circle cx="${N(P[0])}" cy="${N(P[1] + 44 - R)}" r="${N(R)}" style="fill:${c};stroke:${koyu(c)};stroke-width:1.6"/>` + yol(`M${N(P[0] - 30)} ${N(P[1] + 43)} Q${N(P[0])} ${N(P[1] + 62)} ${N(P[0] + 30)} ${N(P[1] + 43)} Z`, { dolgu: METAL, renk: 'var(--ink)', w: 1.8 }) + S.t(P[0], P[1] + 72, ad, { a: 'middle', c: 'b k' });
      A += `<g style="opacity:${m ? 0.5 : 1}">` + yol(`M${cx} ${cy} V340 M${cx - 22} 342 H${cx + 22}`, { renk: 'var(--muted)', w: 6 }) + yol(`M${N(l[0])} ${N(l[1])} L${N(q[0])} ${N(q[1])}`, { renk: 'var(--ink)', w: 5 }) + `<circle cx="${cx}" cy="${cy}" r="6" style="fill:${den ? 'var(--ok)' : CIHAZ};stroke:var(--ink);stroke-width:1.6"/>` + kefe(l, 7 + 4.4 * Math.sqrt(Math.max(0.2, r)) , kan(0.45), 'Qp') + kefe(q, 11.4, 'var(--crit)', 'Qs') + '</g>';
      s += panel(S, A, 300);
      return s + (S.dar ? S.rozet(180, 664, '21% O₂ · PCO₂ 40 mm Hg', { w: 206 }) : S.rozet(176, 354, '21% O₂ · PCO₂ 40 mm Hg', { w: 192 }));
    },
    metin: (p) => {
      const dis = 90 - 0.75 * p.s, r = 3 - 0.024 * p.s;
      if (p.s > 88) return `<b>Too tight.</b> If unacceptable hypoxaemia develops, the band is loosened. ${K8(940)}`;
      if (p.h === 'f') return Math.abs(r - 1) < 0.16 ? `<b>Scale balanced.</b> Qp/Qs approached 1: the physiological target. ${K8(940)}` : `<b>Pulmonary flow predominates.</b> Tighten the band to bring Qp/Qs closer to 1. ${K8(940)}`;
      if (dis > 50) return `<b>Band loose.</b> Excessive pulmonary flow persists; distal pressure is above the target. ${K8(940)}`;
      return dis >= 25 ? `<b>Within the target range.</b> Distal pulmonary pressure is 25–50% of systemic pressure: the haemodynamic target. ${K8(940)}` : `<b>Below the target.</b> Distal pressure fell below 25%; you are approaching hypoxaemia. ${K8(940)}`;
    }
  });

  /* ---------- 7. Hava embolisi ---------- */
  VIZ.kl37e_hava = (el) => SEKIL.sahne(el, {
    baslik: 'Air entry through the sheath with spontaneous breathing', vb: [640, 388], vbDar: [360, 566], hareket: true,
    secenek: { id: 'd', ad: 'Breathing', liste: [{ d: 's', ad: 'Spontaneous breathing' }, { d: 'p', ad: 'Positive-pressure ventilation' }] },
    param: [{ id: 'd1', ad: 'Breath depth (relative)', min: 20, max: 100, adim: 5, deger: 80 }],
    ciz: (S, t, p) => {
      const sp = p.d === 's', T = 4, f = ((t || 0) / T) % 1, soluk = (x) => (x < 0.4 ? Math.sin((Math.PI * x) / 0.8) : Math.pow(1 - (x - 0.4) / 0.6, 2.2) * (x < 1 ? 1 : 0)), dr = p.d1 / 100, v = soluk(f) * dr, ins = f < 0.4;
      // göğüs: akciğerler, kalp, diyafram
      const ak = `<g transform="translate(40 14) scale(${N(14.6 + 0.9 * v) / 10} ${N(15 + 2.6 * v) / 10})">${akciger(S, 0, 0, 1, 0.2, 0.55)}</g>`, dy = 241 + 37 * v;
      let a = yol(`M30 ${N(dy + 22)} C70 ${N(dy - 22)} 130 ${N(dy - 26)} 190 ${N(dy + 4)} C250 ${N(dy - 24)} 320 ${N(dy - 18)} 366 ${N(dy + 22)} L366 ${N(dy + 34)} C320 ${N(dy - 4)} 250 ${N(dy - 10)} 190 ${N(dy + 18)} C130 ${N(dy - 12)} 70 ${N(dy - 8)} 30 ${N(dy + 34)} Z`, { dolgu: KAS, renk: KASK, w: 2 });
      // kaburga kesitleri
      for (let i = 0; i < 6; i++) a += [22 - 3 * Math.sin(i) - 5 * v * 0.6, 376 + 3 * Math.sin(i) + 5 * v * 0.6].map((x) => `<ellipse cx="${N(x)}" cy="${68 + i * 33}" rx="7" ry="11" style="fill:color-mix(in srgb, var(--warn) 18%, var(--paper));stroke:var(--muted);stroke-width:1.8"/>`).join('');
      a = ak + a;
      const kx = 138, ky = 92, kk = 0.36;
      a += g(kx, ky, kk, kalp(S, t, { qp: 0.8 }));
      const K = HY(kx, ky, kk), alt = [[40, 372], [100, 366], [138, 344], [146, 300]].concat([[20, 366], [20, 300], [21, 240], [48, 192]].map((q) => K(...q)));
      // femoral ven boyunca kılıf
      a += boru(S, [[112, 384], [140, 352], [146, 300], K(20, 366)], 13, 0);
      const kil = alt.slice(0, 7); a += yol(S.d(egri(kil)), { renk: koyu(CIHAZ, 50), w: 10 }) + yol(S.d(egri(kil)), { renk: 'color-mix(in srgb, var(--accent-soft) 70%, var(--paper))', w: 7 }) + yol(S.d(parca(S, kil, sp && ins ? 0.12 + 0.2 * v : 0.06, 1)), { renk: 'var(--c-basic)', w: 3.6 });
      a += `<g transform="translate(40 372)"><rect x="-30" y="-15" width="36" height="30" rx="7" style="fill:${METAL};stroke:var(--ink);stroke-width:2"/><circle cx="-12" cy="0" r="7" style="fill:var(--paper);stroke:var(--ink);stroke-width:2"/>${yol('M-4 -15 C0 -34 20 -30 24 -44', { renk: CIHAZ, w: 4 })}</g>`;
      const yolu = alt.concat([K(90, 178), K(100, 205), K(104, 250), K(98, 190), K(104, 158), K(124, 137), K(152, 116), K(186, 94), K(240, 84), K(320, 98), [286, 150]]);
      if (sp) for (let i = 0; i < 7; i++) { const u = (((t || 0) / T) * 0.5 + i * 0.07) % 1, q = S.boyunca(egri(yolu), Math.min(1, u * 1.15)); a += `<circle cx="${N(q[0])}" cy="${N(q[1])}" r="${N(2.4 + 2.6 * dr)}" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.6"/>`; }
      if (sp) a += hale(286, 150, 13, t);
      const kS = S.dar ? 0.86 : 1, o = S.dar ? HY(8, 4, 0.86) : HY(4, 0, 1); let s = g(...o(0, 0), kS, a);
      s += S.t(...o(180, S.dar ? 382 : 380), 'Sheath (femoral vein)', { c: 'b k' }) + (sp ? S.t(...o(76, 338), 'Hava', { c: 'b k' }) : '') + (sp ? et(S, ...o(296, 158), ...o(316, 302), S.dar ? 'Embolus' : 'Air embolism', { a: 'middle', alt: 1, renk: 'warn' }) : '');
      // intratorasik basınç izi
      const gx = S.dar ? 14 : 410, gy = S.dar ? 374 : 60, gw = S.dar ? 334 : 218, gh = 152, sf = gy + (sp ? 46 : 112);
      const fn = (x) => (sp ? -0.1 - 0.85 * soluk(x) * dr : 0.12 + 0.82 * soluk(x) * dr), olc = (z) => sf - z * 86;
      s += S.t(gx, gy - 10, 'Intrathoracic pressure (schematic)'.replace('Intra', 'Intra'), { c: 'b k' }) + `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="8" style="fill:var(--chip);stroke:var(--muted);stroke-width:1"/>` + yol(`M${gx + 4} ${sf} H${gx + gw - 4}`, { renk: 'var(--ink)', w: 1.4, kesik: '5 4' }) + S.t(gx + gw - 8, sf + (sp ? -7 : 17), 'zero', { a: 'end', c: 'k m' });
      const P = []; for (let i = 0; i <= 120; i++) P.push([gx + 6 + ((gw - 12) * i) / 120, olc(fn((i / 60) % 1))]);
      const ff = ((t || 0) / T) % 2; s += yol(S.d(P), { renk: sp ? UYARI : 'var(--c-basic)', w: 3.2 }) + `<circle cx="${N(gx + 6 + ((gw - 12) * ff) / 2)}" cy="${N(olc(fn(ff % 1)))}" r="5.5" style="fill:var(--accent);stroke:var(--paper);stroke-width:1.8"/>`;
      if (!sp) { const x = gx + 6 + (gw - 12) * 0.49; s += yol(`M${N(x)} ${gy + 34} V${N(olc(fn(0.98)) - 9)} M${N(x - 5)} ${N(olc(fn(0.98)) - 16)} L${N(x)} ${N(olc(fn(0.98)) - 8)} L${N(x + 5)} ${N(olc(fn(0.98)) - 16)}`, { renk: 'var(--ok)', w: 2.6 }) + S.t(x, gy + 24, 'measurement: expiration', { a: 'middle', c: 'b k', renk: 'ok' }); }
      s += S.t(gx + gw / 2, gy + gh + 22, ins ? 'Inspiration' : 'Expiration', { a: 'middle', c: 'b k', renk: ins ? (sp ? 'warn' : 'basic') : 'muted' });
      return s;
    },
    metin: (p) => p.d === 's' ? `<b>Spontaneous breathing.</b> As the breath deepens, intrathoracic pressure falls and air can be drawn into the vascular space through an open sheath: pulmonary or systemic embolism. ${K8(941)}`
      : `<b>Positive-pressure ventilation.</b> The risk of air embolism is reduced; the cardiologist can measure pressure during expiration. ${K8(941)}`
  });

  /* ---------- atriyum yakın kesiti, 480 × 330: septum x 226–252, açıklık gy ± gr ---------- */
  const atriyum = (S, t, o) => {
    const { gy, gr, ra, la } = o, b = atim(t), la2 = o.laG || 0; let s = '';
    s += boru(S, [[64, -14], [66, 30], [86, 70]], 38, ra) + boru(S, [[62, 344], [68, 296], [92, 256]], 40, ra) + boru(S, [[494, 70], [440, 82], [396, 96]], 22 + 8 * la2, la) + boru(S, [[494, 148], [440, 148], [396, 148]], 22 + 8 * la2, la);
    s += yol(`M60 60 C28 100 26 230 66 270 H230 V48 C180 24 100 24 60 60 Z`, { dolgu: KAS, renk: KASK, w: 16 }) + yol(`M248 48 V284 H396 C${N(436 + 14 * la2)} 240 ${N(438 + 14 * la2)} 90 398 54 C350 26 290 26 248 48 Z`, { dolgu: KAS, renk: KASK, w: 16 });
    s += yol('M250 288 H404 C408 312 404 330 396 344 H262 C252 330 248 308 250 288 Z', { dolgu: ac(kan(la), 62), renk: KASK, w: 10 }) + yol('M74 274 H224 L214 344 H92 Z', { dolgu: ac(kan(ra), 62), renk: KASK, w: 10 });
    s += yol('M60 60 C28 100 26 230 66 270 H230 V48 C180 24 100 24 60 60 Z', { dolgu: ac(kan(ra), 74) }) + yol(`M248 48 V284 H396 C${N(436 + 14 * la2)} 240 ${N(438 + 14 * la2)} 90 398 54 C350 26 290 26 248 48 Z`, { dolgu: ac(kan(la), 74) });
    s += boru(S, [[64, -14], [66, 30], [82, 64]], 38, ra, { duvar: 'none', ici: ac(kan(ra), 74) }) + boru(S, [[62, 344], [68, 296], [88, 260]], 40, ra, { duvar: 'none', ici: ac(kan(ra), 74) });
    // septum: iki kas parçası, arada açıklık
    const sep = (y1, y2, al) => (y2 - y1 < 4 ? '' : yol(al ? `M226 ${N(y1 + 9)} Q239 ${N(y1 - 5)} 252 ${N(y1 + 9)} V${y2} H226 Z` : `M226 ${y1} H252 V${N(y2 - 9)} Q239 ${N(y2 + 5)} 226 ${N(y2 - 9)} Z`, { dolgu: KAS, renk: KASK, w: 3.4 }));
    s += `<rect x="224" y="${N(gy - gr - 4)}" width="30" height="${N(2 * gr + 8)}" style="fill:${ac(kan((ra + la) / 2), 74)}"/>` + sep(26, gy - gr, 0) + sep(gy + gr, 292, 1);
    // mitral ve triküspit yaprakçıkları
    const ac2 = o.acik ? 1 : 0.15 + 0.85 * b;
    const yap = (x1, x2) => yol(`M${x1 + 4} 278 H${x2 - 4} V296 H${x1 + 4} Z`, { dolgu: ac(kan(x1 > 240 ? la : ra), 66) }) + yol(`M${x1} 286 Q${x1 + 18} ${N(286 + 20 * ac2)} ${N(S.lerp((x1 + x2) / 2 - 1, x1 + 22, ac2))} ${N(294 + 32 * ac2)} M${x2} 286 Q${x2 - 18} ${N(286 + 20 * ac2)} ${N(S.lerp((x1 + x2) / 2 + 1, x2 - 22, ac2))} ${N(294 + 32 * ac2)}`, { renk: 'var(--ink)', w: 5 });
    return s + yap(272, 384) + yap(94, 206);
  };
  const yakin = (S) => (S.dar ? { k: 0.74, H: HY(2, 12, 0.74) } : { k: 1, H: HY(8, 14, 1) });

  /* ---------- 8. ASD cihazı ---------- */
  VIZ.kl37e_asd = (el) => SEKIL.sahne(el, {
    baslik: 'Placement of a double-umbrella device in an ASD', vb: [640, 372], vbDar: [360, 420], hareket: true,
    secenek: { id: 'd', ad: 'Position', liste: [{ d: 'd', ad: 'Correct position' }, { d: 'y', ad: 'Too close to the mitral valve' }] },
    param: [{ id: 'v', ad: 'Placement', min: 0, max: 100, adim: 1, deger: 42, birim: '%' }],
    ciz: (S, t, p) => {
      const yk = p.d === 'y', v = yk ? Math.min(p.v, 50) : p.v, gy = yk ? 220 : 150, gr = 30, od = sinir((v - 25) / 25), op = sinir((v - 65) / 23), kap = op * (v > 88 ? 1 : 0.85) + (v >= 50 ? 0.15 * sinir((v - 50) / 15) : 0);
      const xd = ara([[0, 110], [25, 340], [50, 340], [65, 262], [100, 262]], v), ucx = ara([[0, 118], [25, 350], [50, 310], [65, 244], [88, 180], [100, 120]], v), xp = 216, L = 62, temas = yk && v >= 46;
      let a = atriyum(S, t, { gy, gr, ra: 0.12 + 0.25 * (1 - kap), la: 1, acik: temas });
      if (kap < 0.9) a += akim(S, [[330, gy], [240, gy], [150, gy + 14]], t, { n: 3, r: 7 * (1 - kap), hiz: 0.5 });
      const kolu = (x, yon, ac1) => { const A = [], c = KASK; let o = ''; [-1, -0.62, -0.22, 0.22, 0.62, 1].forEach((m) => { const th = ac1 * 1.53 * Math.abs(m), y = gy + Math.sign(m) * L * Math.abs(m) * Math.sin(ac1 * 1.53) + m * 5, X = x + yon * L * (0.2 + 0.8 * Math.cos(ac1 * 1.53)) * (0.75 + 0.25 * (1 - Math.abs(m))) * (1 - 0.82 * ac1); A.push([X, y]); void th; });
        o += yol(`M${N(x)} ${gy} L${A.map((q) => N(q[0]) + ' ' + N(q[1])).join(' L')} Z`, { dolgu: 'color-mix(in srgb, var(--paper) 80%, var(--accent-soft))', renk: 'var(--ink)', w: 1.6 });
        A.forEach((q) => { o += yol(`M${N(x)} ${gy} L${N(q[0])} ${N(q[1])}`, { renk: 'var(--ink)', w: 3.6 }) + yol(`M${N(x)} ${gy} L${N(q[0])} ${N(q[1])}`, { renk: CIHAZ, w: 2 }) + `<circle cx="${N(q[0])}" cy="${N(q[1])}" r="3" style="fill:${CIHAZ};stroke:var(--ink);stroke-width:1"/>`; }); void c; return o; };
      const sY = (x) => S.lerp(gy + 60, gy, yum2(90, 210, x)), hat = [[62, 344], [68, 300], [96, gy + 72], [150, sY(150)], [210, gy], [Math.max(212, ucx), gy]];
      const kisa = ucx < 212 ? [[62, 344], [68, 300], [96, gy + 72], [Math.max(104, ucx), sY(Math.max(104, ucx))]] : hat;
      if (v < 88 && v > 25) a += yol(S.d([[Math.min(ucx, xd), ucx < 212 ? sY(ucx) : gy], [op > 0 ? xp : xd, gy]]), { renk: 'var(--ink)', w: 3 });
      if (v >= 22 && od > 0) a += kolu(xd, 1, od);
      if (op > 0) a += yol(`M${xp} ${gy} H${N(xd)}`, { renk: 'var(--ink)', w: 6 }) + kolu(xp, -1, op);
      else if (od > 0) a += yol(`M${N(xd - 34)} ${gy} H${N(xd)}`, { renk: CIHAZ, w: 7 });
      const D = S.d(egri(kisa)); a += yol(D, { renk: 'var(--ink)', w: 19, uc: 'butt' }) + yol(D, { renk: 'color-mix(in srgb, var(--accent) 45%, var(--paper))', w: 15, uc: 'butt' }) + yol(D, { renk: 'var(--paper)', w: 3, op: 0.5 });
      if (temas) a += hale(344, 286, 20, t);
      const { k, H } = yakin(S); let s = g(...H(0, 0), k, a);
      s += S.t(...H(104, 110), 'Right atrium', { a: 'middle', c: 'b k' }) + S.t(...H(348, 84), 'Left atrium', { a: 'middle', c: 'b k' }) + S.t(...H(330, S.dar ? 378 : 340), 'Mitral valve', { a: 'middle', c: 'b k' }) + S.t(...H(S.dar ? 52 : 96, S.dar ? 378 : 336), 'Sheath', { c: 'b k' });
      // karşıdan görünüş: altı kollu şemsiye
      const cx = S.dar ? 64 : 562, cy = S.dar ? 356 : 120, R = S.dar ? 42 : 56, dsk = (x, y, u, ad) => { let z = ''; const n = 6, q = Array.from({ length: n }, (_, i) => [x + Math.cos((i * Math.PI) / 3 + 0.5) * R * (0.22 + 0.78 * u), y + Math.sin((i * Math.PI) / 3 + 0.5) * R * (0.22 + 0.78 * u)]); z += yol(S.d(q) + 'Z', { dolgu: 'color-mix(in srgb, var(--paper) 70%, var(--accent-soft))', renk: 'var(--ink)', w: 1.8 }); q.forEach((c) => { z += yol(`M${x} ${y} L${N(c[0])} ${N(c[1])}`, { renk: CIHAZ, w: 3 }); }); return z + `<circle cx="${x}" cy="${y}" r="6" style="fill:${METAL};stroke:var(--ink);stroke-width:1.6"/>` + S.t(x + (S.dar ? R + 8 : 0), y + (S.dar ? 5 : R + 18), ad, { a: S.dar ? 'start' : 'middle', c: 'b k' }); };
      s += dsk(cx, cy, od, 'Left disc') + (S.dar ? dsk(236, cy, op, 'Right disc') : dsk(cx, 280, op, 'Right disc'));
      return s;
    },
    metin: (p) => {
      const v = p.v;
      if (p.d === 'y' && v < 46) return `<b>Close to the mitral valve.</b> Check valve motion while the left disc is being opened. ${K8(941)}`;
      if (p.d === 'y' && v >= 46) return `<b>Risk of contact with the mitral leaflet. Do not release the device.</b> Fluoroscopy and TOE or intracardiac echo are used to detect this: the device must not obstruct mitral valve motion. ${K8(941)}`;
      const m = v <= 25 ? 'The sheath from the femoral vein crosses the ASD and sits in the left atrium, away from the mitral valve.' : v <= 50 ? 'The sheath is withdrawn; the six distal arms and the Dacron cover open in the left atrium.' : v <= 65 ? 'The sheath and device are withdrawn together; the distal arms touch the left face of the septum.' : v <= 88 ? 'The sheath is withdrawn further; the proximal arms open on the right side of the septum.' : 'Position confirmed and the device released. Flow through the defect has stopped.';
      return `<b>${v <= 25 ? 'Cross' : v <= 50 ? 'Open the left disc' : v <= 65 ? 'Pull against the septum' : v <= 88 ? 'Open the right disc' : 'Release'}.</b> ${m} ${K8(941)}`;
    }
  });

  /* ---------- 9. Musküler VSD ---------- */
  VIZ.kl37e_vsd = (el) => SEKIL.sahne(el, {
    baslik: 'Catheter closure of a muscular VSD and the mitral valve', vb: [640, 372], vbDar: [360, 602], hareket: true,
    secenek: { id: 'd', ad: 'Problem', liste: [{ d: 'k', ad: 'The sheath holds the valve open' }, { d: 'd', ad: 'Small annulus' }] },
    param: [{ id: 'v', ad: 'Progress', min: 0, max: 100, adim: 1, deger: 20, birim: '%' }],
    ciz: (S, t, p) => {
      const v = p.v, sor = v >= 75, yet = sor && p.d === 'k', dar = sor && p.d === 'd', cih = sinir((v - 90) / 10), dr = dar ? yum2(75, 86, v) : 0;
      const { H, koy } = kur(S);
      const R = [[306, 366], [306, 240], [304, 110], [275, 32], [225, 13], [175, 14], [138, 30], [122, 62], [128, 92], [150, 116], [184, 138], [204, 162], [209, 214], [214, 262], [226, 238], [218, 206], [208, 174], [160, 167], [100, 165]];
      const V = [[56, -14], [56, 60], [62, 130], [92, 160], [146, 167], [196, 172], [216, 206], [218, 250], [200, 276], [172, 281], [150, 282]];
      const ru = v < 30 ? (v / 30) * 0.88 : v < 50 ? 0.88 + 0.12 * ((v - 30) / 20) : v < 60 ? 1 - 0.1 * (v - 50) : 0, vu = v < 30 ? 0 : v < 50 ? 0.42 * ((v - 30) / 20) : v < 75 ? 0.42 + 0.36 * ((v - 50) / 25) : 0.78 + 0.22 * sinir((v - 75) / 15);
      let ic = kalp(S, t, { asd: -0.4, asdOk: false, u: { la: 1, ra: 0.12, rv: 0.2 * (1 - cih), pa: 0.2 * (1 - cih) }, lv: 1 - 0.28 * dr, la: 1 + 0.1 * (yet ? 1 : dr), qs: yet ? 0.6 : 1 - 0.72 * dr, qp: 0.8 });
      ic += yol('M146 274 L184 274 L188 292 L154 292 Z', { dolgu: ac(kan(0.85), 80) }) + (cih < 0.5 ? akim(S, [[200, 283], [168, 283], [128, 283]], t, { n: 3, r: 4.5, hiz: 0.6 }) : '');
      ic += kateter(S, R, ru, 4.6, 'var(--ok)');
      const buyuk = v >= 75; ic += kateter(S, V, cih > 0 ? 1 - 0.25 * cih : vu, buyuk ? (dar ? 15 : 12) : 4.6);
      if (cih > 0) ic += [[156, -1], [186, 1]].map(([x, y]) => `<g transform="translate(${x} 283) rotate(6)"><rect x="${y * 2 - 3}" y="${N(-19 * cih)}" width="6" height="${N(38 * cih)}" rx="3" style="fill:${CIHAZ};stroke:var(--ink);stroke-width:1.6"/></g>`).join('') + yol('M158 283 H184', { renk: 'var(--ink)', w: 5 });
      if (yet) ic += akim(S, [[212, 262], [206, 216], [196, 180], [176, 146]], t, { n: 4, r: 6.5, hiz: 0.9 }) + akim(S, [[222, 262], [232, 216], [238, 180], [250, 148]], t, { n: 4, r: 6.5, hiz: 0.9 });
      if (sor) ic += hale(217, 209, 27, t);
      let s = koy(ic) + oda(S, H);
      s += S.dar ? et(S, ...H(240, 205), 328, 196, 'Mitral', { a: 'middle', alt: 1 }) : et(S, ...H(238, 208), 336, 214, 'Mitral', {}) + et(S, ...H(168, 290), 336, 330, 'Muscular VSD');
      const kd = yet ? 0.55 : 1 - 0.75 * dr;
      let A = iz(S, 408, 36, 220, 92, 'Arterial pressure (schematic)', basinc(0.42 * kd + 0.04, 0.92 * kd + 0.04), t, 'var(--crit)') + cubuk(S, 408, 172, 'Systemic output', yet ? 0.55 : 0.95 - 0.72 * dr, 'var(--crit)', 220) + cubuk(S, 408, 222, 'Left atrial pressure', yet ? 0.8 : 0.3 + 0.6 * dr, 'var(--warn)', 220);
      A += yol('M412 268 h30', { renk: 'var(--ok)', w: 6 }) + S.t(452, 273, 'Retrograde catheter', { c: 'k' }) + yol('M412 296 h30', { renk: CIHAZ, w: 6 }) + S.t(452, 301, S.dar ? 'Jugular catheter, sheath' : 'Jugular catheter, sheath', { c: 'k' });
      return s + panel(S, A, 290);
    },
    metin: (p) => {
      const v = p.v;
      if (v < 30) return `<b>Retrograde catheter.</b> It advances from the femoral artery through the aorta and left ventricle to the left atrium. A blade atrial septostomy has been done beforehand. ${K8(942)}`;
      if (v < 50) return `<b>Rendezvous.</b> The retrograde catheter is pulled back across the septum into the right atrium and meets the catheter coming from the internal jugular route. ${K8(942)}`;
      if (v < 75) return `<b>Guidance.</b> The jugular catheter is passed through the ASD into the left atrium and through the mitral valve into the left ventricle. ${K8(942)}`;
      const s = p.d === 'k' ? '<b>Acute mitral regurgitation.</b> The large sheath prevents the valve from closing.' : '<b>Acute severe mitral stenosis.</b> Systemic output falls and severe hypotension is unavoidable; a vasoconstrictor may need to be used cautiously to maintain coronary perfusion.';
      return `${s}${v >= 90 ? ' Fluids and inotropic support may be needed after device placement.' : ''} ${K8(942)}`;
    }
  });

  /* ---------- 10. Pulmoner dal darlığı, balon ---------- */
  VIZ.kl37e_balon = (el) => sahne2(el, {
    baslik: 'Balloon angioplasty for stenosis of the left pulmonary artery branch', vb: [640, 378], vbDar: [360, 660], hareket: true,
    secenek: { id: 'd', ad: 'Shunt', liste: [{ d: 'y', ad: 'No shunt' }, { d: 'v', ad: 'VSD present' }] },
    param: [{ id: 'b', ad: 'Balloon inflation', min: 0, max: 100, adim: 1, deger: 50, birim: '%' }],
    ciz: (S, t, p) => {
      const indi = p.ek === 'i', b = indi ? 0 : p.b / 100, vsd = p.d === 'v', bel = indi ? 1 : yum2(0.6, 0.85, b), tik = yum2(0.1, 0.8, b);
      goster(el, 'b', !indi);
      const qp = indi ? 1.05 : 0.7 * (1 - 0.6 * tik), ust = indi ? 0.45 : 0.62 + 0.36 * tik, debi = indi ? 0.92 : vsd ? 0.8 - 0.25 * tik : 0.82 - 0.48 * tik, sao = vsd ? 1 - 0.55 * tik : 1;
      const { H, koy } = kur(S), lum = (u) => 22 * (1 - (1 - 0.95 * bel) * 0.74 * Math.exp(-(((u - 0.52) / 0.13) ** 2)));
      let ic = kalp(S, t, { u: { ao: sao, lv: S.lerp(1, sao, 0.5), pa: 0.04 }, rv: vsd ? 1 : 1 + 0.16 * tik, hr: 13, vsd: vsd ? 1 : 0, vsdYon: p.b >= 15 && !indi ? 1 : -1, lpaF: lum, paDal: 18, qp, qs: debi });
      const K = [[20, 366], [20, 300], [22, 238], [52, 190], [98, 206], [110, 262], [100, 200], [104, 158], [124, 137], [152, 116], [184, 96], [212, 86], [252, 85], [300, 96]];
      if (!indi) {
        ic += kateter(S, K, 1, 4.4);
        if (b > 0.03) ic += boruD(S, [[222, 85], [240, 84], [257, 85], [276, 91]], (u) => Math.min(20, 5 + 17 * b) * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0.05, u))), 0.35) * (1 - 0.5 * (1 - bel) * Math.exp(-(((u - 0.5) / 0.14) ** 2))), 1, { renk: CIHAZ, yog: 62 });
      }
      let s = koy(ic) + oda(S, H);
      s += S.dar ? et(S, ...H(244, 84), 318, 34, indi ? 'Released' : 'Stenosis', { a: 'middle' }) : et(S, ...H(244, 84), 336, 36, indi ? 'Released' : 'Stenosis');
      // büyütme: damar duvarı, balon, yırtık
      const x0 = 396, w = 236, y0 = 84, cap = (u) => 34 * (1 - (1 - 0.97 * bel) * 0.66 * Math.exp(-(((u - 0.5) / 0.15) ** 2))), N2 = 60;
      const kenar = (ek, yon) => Array.from({ length: N2 + 1 }, (_, i) => [x0 + (w * i) / N2, y0 + yon * (cap(i / N2) + ek)]);
      const bant = (a1, a2, c) => [1, -1].map((y) => yol(S.d([...kenar(a1, y), ...kenar(a2, y).reverse()]) + 'Z', { dolgu: c, renk: KASK, w: 1 })).join('');
      let A = S.t(514, 20, 'Magnified view of the stenosis', { a: 'middle', c: 'b k' }) + yol(S.d([...kenar(0, 1), ...kenar(0, -1).reverse()]) + 'Z', { dolgu: ac('var(--c-basic)', 74) });
      A += bant(0, 5, 'color-mix(in srgb, var(--warn) 30%, var(--paper))') + bant(5, 16, KAS) + bant(16, 21, 'color-mix(in srgb, var(--muted) 35%, var(--paper))');
      if (bel > 0.3) A += [[490, 1], [531, 1], [505, -1], [546, -1]].map(([x, y]) => { const e = cap((x - x0) / w); return yol(`M${x - 5} ${N(y0 + y * (e - 2))} L${x + 2} ${N(y0 + y * (e + 8))} L${x} ${N(y0 + y * (e + 15 * bel))} L${x + 8} ${N(y0 + y * (e - 2))} Z`, { dolgu: ac('var(--c-basic)', 80), renk: 'var(--warn)', w: 2 }); }).join('');
      if (!indi) {
        const bb = Array.from({ length: 41 }, (_, i) => { const u = i / 40, z = Math.min(cap(0.16 + 0.68 * u) - 0.5, 5 + 33 * b) * Math.pow(Math.sin(Math.PI * Math.min(0.985, Math.max(0.015, u))), 0.4); return [x0 + w * (0.16 + 0.68 * u), z]; });
        A += yol(S.d([...bb.map(([x, z]) => [x, y0 - z]), ...bb.map(([x, z]) => [x, y0 + z]).reverse()]) + 'Z', { dolgu: 'color-mix(in srgb, var(--accent) 42%, var(--paper))', renk: koyu(CIHAZ), w: 2.2 }) + yol(`M${x0} ${y0} H${x0 + w}`, { renk: koyu(CIHAZ, 50), w: 6, uc: 'butt' }) + yol(`M${x0} ${y0} H${x0 + w}`, { renk: 'var(--paper)', w: 2, uc: 'butt', op: 0.7 });
        A += b < 0.5 ? akim(S, [[x0, y0 + 21], [x0 + 60, y0 + 18]], t, { duz: 1, n: 2, r: 3.4 }) : '';
      } else A += akim(S, [[x0, y0], [x0 + w, y0]], t, { duz: 1, n: 5, r: 7 });
      const wa = bel >= 1 ? (indi ? 'The vessel heals with a wider diameter' : 'Waist gone; intima and media torn') : b > 0.45 ? '“Waist” in the balloon' : 'Intima, media, adventitia';
      A += S.t(514, 162, wa, { a: 'middle', c: 'b k', renk: bel >= 1 ? 'warn' : 'ink' });
      A += cubuk(S, 400, 200, 'Pulmonary flow', qp / 1.1, kan(0.15), 224) + cubuk(S, 400, 248, 'Right ventricular afterload', ust, 'var(--warn)', 224) + cubuk(S, 400, 296, 'Systemic output', debi, kan(sao), 224) + cubuk(S, 400, 344, 'Arterial saturation', sao * 0.96, kan(sao), 224);
      return s + panel(S, A, 294);
    },
    metin: (p) => {
      if (p.ek === 'i') return `<b>Balloon deflated.</b> Flow increased. The tear in the intima and media allows the vessel to heal with a wider diameter. ${K8(942)}`;
      const ek = p.b >= 85 ? ' The “waist” has disappeared: the goal is achieved.' : '';
      if (p.b < 15) return `<b>Balloon at the stenosis.</b> The middle of the balloon is placed at the narrowest point. Inflate with the slider. ${K8(942)}`;
      return (p.d === 'v' ? '<b>VSD present.</b> The increased afterload pushes blood to the left: right-to-left shunt and desaturation.' : '<b>No shunt.</b> Right ventricular afterload suddenly increases; systemic hypotension and right ventricular failure may develop.') + `${ek} ${K8(942)}`;
    }
  }, { ad: 'Balloon', liste: [['s', 'Balloon inflating'], ['i', 'Balloon deflated']] });

  /* ---------- 11. Kapak gradiyenti ---------- */
  // Örnek atımda kapak açılırken ve kapanırken basınçlar eşitlenir.
  function arterBasinc(x, p) {
    const d = p.d === 's' ? 38 : 50;
    if (x < 0.14) return d + 6 * (1 - x / 0.14);
    if (x <= 0.28) return d + (90 - d) * Math.sin((x - 0.14) * Math.PI / 0.28);
    if (x <= 0.42) return 90 - 16 * ((x - 0.28) / 0.14) ** 1.6;
    return d + 6 + (68 - d) * ((1 - x) / 0.58) ** 1.25 + 5 * Math.exp(-(((x - 0.47) / 0.02) ** 2));
  }
  VIZ.kl37e_kapak = (el) => SEKIL.grafik(el, {
    baslik: 'Ventricular–arterial pressure gradient and balloon dilatation in valvular stenosis', vb: [640, 372], vbDar: [360, 420],
    x: { min: 0, max: 1, ad: 'Time (one beat, relative)', adimlar: [] }, y: { min: 0, max: 200, ad: 'Pressure (mm Hg)', adimlar: [0, 100, 200] },
    param: [{ id: 'G', ad: 'Gradient before balloon dilatation', min: 10, max: 100, adim: 1, deger: 70, birim: 'mm Hg' }],
    secenek: { id: 'd', ad: 'Condition', liste: [{ d: 'o', ad: 'Before' }, { d: 's', ad: 'After balloon dilatation' }] },
    egriler: [
      { f: (x, p) => {
        if (x < 0.14) return 8 + (arterBasinc(0.14, p) - 8) * yum2(0.08, 0.14, x);
        if (x > 0.42) return 8 + (74 - 8) * (1 - yum2(0.42, 0.5, x));
        const fark = p.G * (p.d === 's' ? 0.25 : 1);
        return arterBasinc(x, p) + fark * Math.sin(Math.PI * (x - 0.14) / 0.28) ** 2;
      }, renk: 'accent', w: 3.4 },
      { f: arterBasinc, renk: 'crit', w: 3.4 }
    ],
    ek: (S, p, X, Y2) => {
      const son = p.d === 's', g2 = (son ? 0.25 : 1) * p.G, a = X(0.28), y1 = Y2(90), y2 = Y2(90 + g2); let s = '';
      if (g2 > 6) s += yol(`M${N(a)} ${N(y1 - 4)} V${N(y2 + 4)}`, { renk: 'var(--ink)', w: 2.4 }) + (g2 > 22 ? yol(`M${N(a - 5)} ${N(y2 + 12)} L${N(a)} ${N(y2 + 4)} L${N(a + 5)} ${N(y2 + 12)} M${N(a - 5)} ${N(y1 - 12)} L${N(a)} ${N(y1 - 4)} L${N(a + 5)} ${N(y1 - 12)}`, { renk: 'var(--ink)', w: 2.4 }) : '');
      s += S.t(a, Y2(90 + g2) - 10, son ? 'Gradient reduced' : `${p.G} mm Hg`, { a: 'middle', c: 'b k' });
      s += S.t(X(0.28), Y2(30), 'Ventricle', { c: 'b k', a: 'middle', renk: 'accent' }) + S.t(X(0.98), Y2(80), 'Great artery', { a: 'end', c: 'b k', renk: 'crit' });
      // kapak kesiti
      const k = S.dar ? 0.6 : 1, ox = X(S.dar ? 0.51 : 0.58), oy = Y2(S.dar ? 193 : 196), ac1 = son ? 25 : S.lerp(20, 4, p.G / 100);
      let v = yol('M0 22 H70 C86 4 112 4 126 22 H210 V98 H126 C112 116 86 116 70 98 H0 Z', { dolgu: ac('var(--crit)', 30), renk: koyu('var(--crit)'), w: 3 });
      const yr = (y) => { const z = 60 + y * ac1; return yol(`M70 ${60 + y * 37} Q92 ${60 + y * 36} ${son ? 116 : 110} ${N(z)}`, { renk: koyu('var(--crit)', 50), w: son ? 6 : 9 }); };
      v += yr(-1) + yr(1) + yol(`M6 60 H98`, { renk: 'var(--crit)', w: 16, op: 0.55 }) + yol(`M108 ${N(60 - ac1 * 0.8)} L200 ${son ? 30 : 34} V${son ? 90 : 86} L108 ${N(60 + ac1 * 0.8)} Z`, { dolgu: 'var(--crit)', op: 0.5 });
      v += yol('M138 60 H186 M176 52 L187 60 L176 68', { renk: 'var(--paper)', w: 4 });
      if (son) v += yol('M150 82 C120 86 92 80 60 82 M71 74 L58 82 L71 90', { renk: UYARI, w: 4.6 });
      s += g(ox, oy, k, v) + S.t(ox + 105 * k, oy + 132 * k + (S.dar ? 4 : 0), son ? 'Wide, but may leak' : 'Doming stenotic valve', { a: 'middle', c: 'b k', renk: son ? 'warn' : 'ink' });
      return s;
    },
    okuma: (p) => p.d === 's' ? `<b>After balloon dilatation.</b> Pulmonary valve regurgitation is expected, and the book reports no problem in the medium term. In neonates, aortic valvuloplasty carries a risk of acute regurgitation and coronary ischaemia. ${K8(943)}`
      : p.G > 50 ? `<b>${p.G} mm Hg.</b> The gradient is above 50 mm Hg: according to Miller, balloon valvuloplasty is indicated. ${K8(943)}` : `<b>${p.G} mm Hg.</b> The book’s threshold of 50 mm Hg has not been exceeded. ${K8(943)}`
  });

  /* ---------- 12. Balon atriyal septostomi ---------- */
  VIZ.kl37e_septostomi = (el) => SEKIL.sahne(el, {
    baslik: 'Balloon atrial septostomy', vb: [640, 372], vbDar: [360, 440], hareket: true,
    secenek: { id: 'd', ad: 'Heart', liste: [{ d: 't', ad: 'Transposition' }, { d: 'r', ad: 'Single ventricle with restrictive ASD' }] },
    param: [{ id: 'v', ad: 'Procedure', min: 0, max: 100, adim: 1, deger: 42, birim: '%' }],
    ciz: (S, t, p) => {
      const v = p.v, tv = p.d === 'r', gy = 158, sis = v < 35 ? 0 : v < 50 ? (v - 35) / 15 : v < 80 ? 1 : 1 - (v - 80) / 10, x = v < 35 ? ara([[0, 96], [35, 330]], v) : v < 50 ? 330 : ara([[50, 330], [80, 130], [100, 108]], v), yir = yum2(56, 70, v), kar = yum2(70, 80, v);
      const ra = S.lerp(tv ? 0.15 : 0.08, tv ? 0.62 : 0.52, kar), la = S.lerp(1, tv ? 0.8 : 0.72, kar), laP = S.lerp(tv ? 0.92 : 0.62, 0.5, kar), raP = S.lerp(0.32, 0.5, kar);
      let a = atriyum(S, t, { gy, gr: 9 + 33 * yir, ra, la, laG: tv ? 1 - kar : 0.2 });
      if (yir > 0.3) a += yol(`M228 ${N(gy - 42 * yir)} l8 10 l5 -8 l8 11 M228 ${N(gy + 42 * yir)} l7 -9 l6 8 l9 -10`, { renk: 'var(--warn)', w: 3 });
      const r = 5 + 31 * Math.max(0, sis), sikis = Math.exp(-(((x - 239) / 22) ** 2)) * (1 - yir * 0.8), rx = r * (1 + 0.35 * sikis), ry = r * (1 - 0.5 * sikis);
      const sy = (z) => S.lerp(gy + 76, gy, yum2(86, 190, z)), yl = [[62, 344], [68, 300], [84, gy + 92]].concat([110, 150, 190, 239, 290, 330].filter((z) => z < x - 4).map((z) => [z, sy(z)]), [[x, sy(x)]]), D = S.d(egri(yl));
      a += yol(D, { renk: 'var(--ink)', w: 10 }) + yol(D, { renk: CIHAZ, w: 7 }) + yol(D, { renk: 'var(--paper)', w: 1.8, op: 0.6 });
      if (sis > 0.02) a += `<ellipse cx="${N(x)}" cy="${N(sy(x))}" rx="${N(rx)}" ry="${N(ry)}" style="fill:color-mix(in srgb, var(--ink) 52%, var(--paper));stroke:var(--ink);stroke-width:2.6"/><ellipse cx="${N(x - rx * 0.3)}" cy="${N(sy(x) - ry * 0.4)}" rx="${N(rx * 0.3)}" ry="${N(ry * 0.18)}" style="fill:var(--paper);opacity:.55"/>`;
      if (v >= 50 && v < 80) a += yol(`M${N(x - rx - 12)} ${N(sy(x) - 34)} h-34 m11 -8 l-12 8 l12 8`, { renk: 'var(--paper)', w: 5 });
      if (kar > 0.25) a += akim(S, [[330, gy - 16], [239, gy - 16], [150, gy - 18]], t, { n: 3, r: 7 * kar, hiz: 0.45 }) + (tv ? '' : akim(S, [[150, gy + 18], [239, gy + 18], [330, gy + 20]], t, { n: 3, r: 7 * kar, hiz: 0.45 }));
      else if (v < 50 && tv) a += akim(S, [[320, gy - 2], [180, gy - 2]], t, { n: 2, r: 3, hiz: 0.7 });
      const { k, H } = yakin(S); let s = g(...H(0, 0), k, a);
      s += S.t(...H(138, 92), 'Right atrium', { a: 'middle', c: 'b k' }) + S.t(...H(334, 88), 'Left atrium', { a: 'middle', c: 'b k' }) + (S.dar ? '' : S.t(...H(398, 190), ['Pulmonary', 'veins'], { c: 'b k', a: 'middle' }));
      const px = S.dar ? 20 : 516, py = S.dar ? 300 : 44, h = S.dar ? 108 : 176, c2 = Math.abs(laP - raP) < 0.06 ? 'var(--ok)' : null;
      s += S.t(px + (S.dar ? 0 : 52), py - 14, S.dar ? 'Atrial pressure' : 'Atrial pressure', { a: S.dar ? 'start' : 'middle', c: 'b k' }) + olcer(S, px + 4, py, 28, h, raP, c2 || kan(ra)) + olcer(S, px + 68, py, 28, h, laP, c2 || kan(la)) + S.t(px + 18, py + h + 20, 'Right', { a: 'middle', c: 'b k' }) + S.t(px + 82, py + h + 20, 'Left', { a: 'middle', c: 'b k' });
      const sk = tv ? S.lerp(0.45, 0.72, kar) : S.lerp(0.08, 0.52, kar), ax = S.dar ? 168 : 506, ay = S.dar ? 356 : 300, P = [[ax, ay], [ax + (S.dar ? 180 : 124), ay]];
      s += S.t(ax, ay - 24, 'Systemic arterial blood', { c: 'b k' }) + boru(S, P, 24, sk, { duz: 1 }) + akim(S, P, t, { duz: 1, n: 4, r: 5 });
      return s;
    },
    metin: (p) => {
      const v = p.v, tv = p.d === 'r';
      if (v < 35) return `<b>Crossing.</b> ${tv ? 'The left atrium empties poorly and its pressure is high.' : 'The two circulations cannot mix adequately; systemic blood is dark.'} The balloon catheter enters through the femoral or umbilical vessel and crosses the foramen ovale into the left atrium. ${K8(944)}`;
      if (v < 50) return `<b>Inflate.</b> The balloon is inflated with contrast in the left atrium. ${K8(944)}`;
      if (v < 80) return `<b>Pull back.</b> The inflated balloon is pulled across the septum into the right atrium; this is repeated until an adequate opening is created. Complications include atrial perforation and tears of the valves and pulmonary vessels. ${K8(944)}`;
      return `<b>Success.</b> Atrial pressures are equal and mixing is adequate; oxygenation and pulmonary venous drainage improve. ${K8(944)}`;
    }
  });

  /* ---------- 13. HLHS hibrit evre 1 ---------- */
  VIZ.kl37e_hibrit = (el) => anahtarli(el, {
    baslik: 'Components of HLHS hybrid stage 1', vb: [640, 372], vbDar: [360, 616], hareket: true,
    ciz: (S, t, p) => {
      const { b, s: st, a } = p.k, { H, koy } = kur(S), qp = b ? 0.65 : 1.25, duk = st ? 0.95 : 0.3, qs = (st ? 0.62 : 0.2) + (b && st ? 0.32 : 0), mix = a ? 0.6 : 0.36;
      const bd = (m) => (u) => 18 * (1 - (b ? 0.68 : 0) * Math.exp(-(((u - m) / 0.09) ** 2)));
      let ic = kalp(S, t, { u: { ra: mix, rv: mix, pa: mix, ao: mix, la: 1, lv: 0.8 }, lv: 0.42, hl: 11, rv: 1.16, hr: 13, la: a ? 0.82 : 1.08, av: 0, mv: 0, retro: 1, aoW: 9, asd: a ? -1 : 0, fo: a ? null : -0.1, duk, dukYon: 1, paW: 28, lpaF: bd(0.44), rpaF: bd(0.5), qp, qs });
      if (b) ic += [[231, 85, 3], [97, 95, -4]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-5 -9 Q-8 0 -5 9 L5 9 Q2 0 5 -9 Z" style="fill:${CIHAZ};stroke:var(--ink);stroke-width:1.6"/><path d="M0 -9 l-5 -8 M0 -9 l6 -7" style="stroke:${CIHAZ};stroke-width:3;stroke-linecap:round"/></g>`).join('');
      if (st) { const D = egri(Y.duk); let m = ''; for (let i = 3; i < D.length - 3; i += 2) { const [x, y] = D[i], [x2, y2] = D[i + 2] || D[i + 1]; const dx = x2 - x, dy = y2 - y, l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * 8, ny = (dx / l) * 8; m += `M${N(x + nx)} ${N(y + ny)} L${N(x2 - nx)} ${N(y2 - ny)} M${N(x - nx)} ${N(y - ny)} L${N(x2 + nx)} ${N(y2 + ny)} `; } ic += yol(m, { renk: 'var(--ink)', w: 2.6 }) + yol(m, { renk: METAL, w: 1.4 }); }
      let s = koy(ic) + oda(S, H, ['RA', 'LA', 'RV', '']);
      const X = S.dar ? 318 : 336;
      s += et(S, ...H(250, 53), X, S.dar ? 20 : 30, 'Duct', { a: S.dar ? 'middle' : 'start' }) + (S.dar ? '' : et(S, ...H(147, 178), 336, 222, ['Atrial', 'septum']) + et(S, ...H(200, 252), 336, 290, ['Small', 'LV']));
      const A = akciger(S, 418, 8, 0.88, mix, sinir(qp / 1.25)) + cubuk(S, 400, 178, 'Pulmonary flow', qp / 1.3, kan(mix), 224) + cubuk(S, 400, 228, 'Lower body flow', qs, kan(mix), 224) + cubuk(S, 400, 278, 'Left atrial congestion', a ? 0.35 : 0.9, 'var(--warn)', 224)
        + (b && st && a ? S.rozet(512, 326, 'All three components of stage 1 complete', { w: 206, dolgu: 'ok-soft', renk: 'ok' }) : '');
      return s + panel(S, A, 216 + 54);
    },
    metin: (p) => {
      const { b, s, a } = p.k, n = b + s + a;
      if (!n) return `<b>Start.</b> Systemic flow goes from the right ventricle through the duct. Set up stage 1 with the three buttons. ${K8(944)}`;
      if (n === 3) return `<b>All three components of stage 1 palliation are complete.</b> In stage 2, a modified Norwood and bidirectional Glenn are performed on bypass; stage 3 is transcatheter. ${K8(944)}`;
      const m = []; if (b) m.push('<b>Pulmonary artery bands</b> restrict pulmonary flow: surgical external bands or transcatheter internal bands.'); if (s) m.push('<b>Ductal stent</b> keeps the duct open.'); if (a) m.push('<b>Atrial opening</b> joins the two atria and the left atrium empties.');
      return `${m.join(' ')} ${K8(944)}`;
    }
  }, [['b', 'Pulmonary artery bands'], ['s', 'Ductal stent'], ['a', 'Atrial opening']]);

  /* ---------- 14. Erişkin KKH: sekeller ---------- */
  const SEKEL = {
    tof: [[103, 206, 'Pulmonary valve', 'Pulmonary regurgitation is the most common late complication', 945], [108, 271, 'Right ventricle', 'Failure: raised jugular venous pressure and hepatomegaly are warning signs', 945], [151, 317, 'Conduction and ventricular wall', 'Arrhythmia of right ventricular origin and right bundle branch block, especially if a ventriculotomy was performed', 945]],
    fon: [[-1, 200, 'Venous connection', 'Flow is passive; there is a risk of thromboembolism', 946], [114, 269, 'Single ventricle', 'Systolic and diastolic dysfunction', 946], [84, 180, 'Atrium', 'Arrhythmia', 946], ['p', 0, 'Gut', 'Protein-losing enteropathy', 946]],
    atr: [[98, 141, 'Atrial baffle', 'Obstruction or leak; atrial dilatation', 946], [30, 132, 'Sinus node', 'Dysfunction, arrhythmia, sudden death', 946], [108, 266, 'Systemic right ventricle', 'Dysfunction and AV valve regurgitation', 946], [207, 190, 'Left ventricular outflow', 'Subpulmonary stenosis', 946]],
    art: [[195, 192, 'Neoaortic valve', 'Regurgitation', 946], [224, 204, 'Coronary ostium', 'Stenosis and ischaemia', 946], [103, 190, 'Ventricular outflow tract', 'Obstruction of the right or left outflow tract', 946], [214, 300, 'Left ventricle', 'Dysfunction', 946]],
    sant: [[157, 245, 'Shunt', 'The diagram shows left-to-right flow. If pulmonary hypertension and hypoxaemia coexist, think of Eisenmenger', 945], ['p', 0, 'Pulmonary arteriole', 'Chronic volume overload causes hypertrophy; eventually pulmonary hypertension and vaso-occlusive disease', 945], [108, 271, 'Right ventricle', 'Ventricular dysfunction should be suspected in every patient', 945]]
  };
  VIZ.kl37e_ekkh = (el) => {
    let sec = 0, son = 'tof', odak = false;
    const temiz = SEKIL.sahne(el, {
      baslik: 'Late problems in the adult with congenital heart disease according to repair', vb: [640, 380], vbDar: [360, 555],
      secenek: { id: 'd', ad: 'Repair', liste: [{ d: 'tof', ad: 'Repaired TOF' }, { d: 'fon', ad: 'Fontan' }, { d: 'atr', ad: 'Atrial switch' }, { d: 'art', ad: 'Arterial switch' }, { d: 'sant', ad: 'Unrepaired shunt' }] },
      ciz: (S, t, p) => {
        if (p.d !== son) { son = p.d; sec = 0; }
        const d = p.d, L = SEKEL[d], k = S.dar ? 0.86 : 0.98, ox = S.dar ? 36 : 30, oy = S.dar ? 14 : 12, H = HY(ox, oy, k); let ic = '', A = '';
        if (d === 'tof') ic = kalp(S, 0.6, { vsd: 1, yama: 1, rv: 1.14, hr: 12, paW: 30, qs: 0.9 }) + yol('M92 232 C88 196 92 162 112 142', { renk: CIHAZ, w: 5, kesik: '2 6' }) + akim(S, [[140, 124], [108, 152], [101, 196], [106, 250]], 0.3, { n: 2, r: 6, renk: 'var(--accent-soft)' });
        if (d === 'fon') ic = kalp(S, 0.6, { evre: 'fontan', lv: 0.42, hl: 10, rv: 1.1, hr: 14, av: 0, mv: 0, pv: 0, asd: -1, fo: null, koroner: 0, u: { ra: 0.95, rv: 0.95, pa: 0, la: 1, lv: 1, ao: 0.95 } });
        if (d === 'atr') {
          ic = kalp(S, 0.6, { tga: 1, rv: 1.12, hr: 15, hl: 8, asd: 0, u: { sv: 0, ra: 1, rv: 1, la: 0.95, lv: 0, pa: 0, ao: 1 } });
          const b = [[[56, 40], [58, 96], [84, 134], [146, 156], [190, 166], [216, 204]], [[21, 262], [28, 216], [66, 186], [140, 178], [190, 178], [214, 212]]];
          b.forEach((q) => { ic += boru(S, q, 17, 0, { duvar: CIHAZ, et: 6 }); }); b.forEach((q) => { ic += akim(S, q, 0.5, { n: 4, r: 4 }); });
          ic += akim(S, [[250, 146], [200, 140], [140, 132], [112, 150], [104, 206]], 0.2, { n: 3, r: 5 }) + yol('M22 128 q10 -10 20 2 q-8 12 -20 -2 Z', { dolgu: 'color-mix(in srgb, var(--warn) 60%, var(--paper))', renk: 'var(--ink)', w: 1.6 });
        }
        if (d === 'art') ic = kalp(S, 0.6, { koroner: 1 }) + [[184, 138, -50], [132, 130, 55]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${yol('M0 -15 V15 M-5 -11 h10 M-5 -4 h10 M-5 3 h10 M-5 10 h10', { renk: 'var(--paper)', w: 2 })}</g>`).join('') + [[224, 204], [192, 203]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.5" style="fill:${ac('var(--crit)', 84)};stroke:${CIHAZ};stroke-width:3;stroke-dasharray:3 2"/>`).join('');
        if (d === 'sant') ic = kalp(S, 0.6, { vsd: 1, vsdYon: -1, rv: 1.05, hr: 14, la: 1.1, lv: 1.08, u: { rv: 0.4, pa: 0.45 }, paW: 29, paDal: 21, qp: 1.2 });
        let s = g(ox, oy, k, ic);
        // sağ panel: onarıma özgü büyütme
        const C = [508, 118]; let ad = '';
        if (d === 'tof') { A = boruD(S, [[420, 118], [470, 112], [540, 112], [600, 118]], (u) => 74 + 18 * Math.sin(Math.PI * u), 0) + yol('M500 70 C508 84 518 92 536 96 M500 160 C508 146 518 138 536 132', { renk: 'var(--ink)', w: 6 }) + akim(S, [[596, 115], [424, 115]], 0.2, { duz: 1, n: 4, r: 10, renk: 'var(--accent-soft)' }); ad = 'Incompetent pulmonary valve'; }
        if (d === 'fon') { const B = [[436, 84], [560, 70], [586, 92], [552, 110], [452, 108], [430, 130], [466, 146], [570, 134], [590, 158], [550, 176], [446, 172]]; A = yol(S.d(egri(B)), { renk: KASK, w: 27 }) + yol(S.d(egri(B)), { renk: 'color-mix(in srgb, var(--crit) 22%, var(--chip))', w: 22 }) + yol(S.d(egri(B)), { renk: KAS, w: 13, kesik: '1 9', op: 0.8 }) + [[470, 66], [520, 92], [570, 120], [484, 126], [520, 158], [460, 190], [560, 198], [510, 196]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + (i % 3)}" style="fill:color-mix(in srgb, var(--warn) 70%, var(--paper));stroke:var(--ink);stroke-width:1.2"/>`).join(''); ad = 'Protein loss from the gut'; }
        if (d === 'atr') { A = boruD(S, [[420, 118], [480, 118], [540, 118], [604, 118]], (u) => 62 * (1 - 0.6 * Math.exp(-(((u - 0.5) / 0.12) ** 2))), 0, { renk: 'var(--c-basic)' }) + yol('M420 86 H466 C490 88 494 104 510 106 C528 104 536 88 560 86 H604', { renk: CIHAZ, w: 6 }) + akim(S, [[426, 118], [598, 118]], 0.1, { duz: 1, n: 4, r: 6 }); ad = 'Atrial baffle stenosis'; }
        if (d === 'art') { A = boruD(S, [[430, 60], [470, 80], [520, 120], [570, 180]], (u) => 40 * (1 - 0.72 * Math.exp(-(((u - 0.22) / 0.12) ** 2))), 1) + `<circle cx="428" cy="58" r="26" style="fill:${ac('var(--crit)', 84)};stroke:${koyu('var(--crit)')};stroke-width:3"/>` + akim(S, [[450, 70], [520, 120], [566, 174]], 0.1, { n: 4, r: 4 }); ad = 'Coronary ostial stenosis'; }
        if (d === 'sant') { A = arteriyol(S, 452, 118, 44, 0.12, 0.45) + arteriyol(S, 566, 118, 48, 0.9, 0.2) + yol('M502 118 h12 m-6 -6 l7 6 l-7 6', { renk: 'var(--ink)', w: 3 }); ad = 'Arteriole: before and years later'; }
        const pz = { x: d === 'sant' ? 566 : 508, y: d === 'fon' ? 106 : 118 }, kay = S.dar ? (x, y) => [x - 335, y + 302] : (x, y) => [x, y];
        s += panel(S, A, 302) + S.t(...kay(C[0], 232), ad, { a: 'middle', c: 'b k' });
        if (!S.dar) s += S.t(508, 286, `${sec + 1}. ${L[sec][2]}`, { a: 'middle', c: 'b', renk: 'warn' });
        L.forEach((n, i) => { const [x, y] = n[0] === 'p' ? kay(pz.x, pz.y) : H(n[0], n[1]), on = i === sec; s += `<g data-n="${i}" role="button" tabindex="0" aria-label="${n[2]}" style="cursor:pointer">${on ? `<circle cx="${N(x)}" cy="${N(y)}" r="20" style="fill:none;stroke:${UYARI};stroke-width:4"/>` : ''}<circle cx="${N(x)}" cy="${N(y)}" r="13" style="fill:${on ? 'var(--ink)' : 'var(--paper)'};stroke:${on ? 'var(--paper)' : CIHAZ};stroke-width:3"/>${S.t(x, y + 5, String(i + 1), { a: 'middle', c: 'b k', renk: on ? 'paper' : 'ink' })}</g>`; });
        return s;
      },
      metin: (p) => { const L = SEKEL[p.d], n = L[sec] || L[0]; setTimeout(liste, 0); return `<b>${n[2]}.</b> ${n[3]}. ${K8(n[4])}`; }
    });
    const kutu = document.createElement('div'); kutu.className = 'seg kl37e-ek'; kutu.setAttribute('role', 'group'); kutu.setAttribute('aria-label', 'Sequela'); el.querySelector('.sk-alt').appendChild(kutu);
    function liste() { if (!el.isConnected) return; kutu.innerHTML = SEKEL[son].map((n, i) => `<button type="button" data-n="${i}" aria-pressed="${i === sec}">${i + 1}. ${n[2]}</button>`).join(''); if (odak) { odak = false; const b = kutu.querySelector(`[data-n="${sec}"]`); if (b) b.focus({ preventScroll: true }); } }
    kutu.style.display = 'flex'; liste();
    const secim = (n) => { const e = el.querySelector(`[data-s="${son}"]`); sec = +n; odak = true; if (e) e.click(); liste(); };
    const tikla = (e) => { const n = e.target.closest('[data-n]'); if (n && el.contains(n)) secim(n.dataset.n); };
    const tus = (e) => { const n = e.target.closest('g[data-n]'); if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); secim(n.dataset.n); } };
    el.addEventListener('click', tikla); el.addEventListener('keydown', tus);
    return () => { el.removeEventListener('click', tikla); el.removeEventListener('keydown', tus); temiz(); };
  };

  /* ---------- 15. Fontan hemodinamiği ---------- */
  VIZ.kl37e_fontan = (el) => SEKIL.sahne(el, {
    baslik: 'Passive pulmonary flow in the Fontan circulation', vb: [640, 372], vbDar: [360, 600], hareket: true,
    param: [{ id: 'r', ad: 'PVR (relative)', min: 0, max: 100, adim: 5, deger: 10 }, { id: 'h', ad: 'Systemic venous volume (relative)', min: 20, max: 100, adim: 5, deger: 100 }, { id: 'c', ad: 'Contractility (relative)', min: 10, max: 100, adim: 5, deger: 100 }],
    ciz: (S, t, p) => {
      const r = p.r / 100, h = p.h / 100, c = p.c / 100, q = h * (1 - 0.8 * r) * (0.4 + 0.6 * c), { H, koy } = kur(S);
      const ic = kalp(S, t * (0.6 + 0.4 * c), { evre: 'fontan', lv: 0.42, hl: 10, rv: 0.96 + 0.2 * (1 - c), hr: 14, av: 0, mv: 0, pv: 0, asd: -1, koroner: 0, u: { ra: 1, rv: 1, pa: 0, la: 1, lv: 1, ao: 1 }, qv: q, qp: q, qs: q, la: 0.85 + 0.15 * q });
      let s = koy(ic) + oda(S, H, ['', '', '', '']) + S.t(...H(118, 250), S.dar ? 'Single V.' : ['Single', 'ventricle'], { a: 'middle', c: 'b k' });
      s += S.dar ? et(S, ...H(-2, 215), 24, 302, 'Conduit', { a: 'middle', alt: 1 }) : S.t(...H(34, 366), 'Extracardiac conduit', { c: 'b k' });
      let A = akciger(S, 396, 6, 0.66, 0, sinir(q)) + arteriyol(S, 588, 58, 36, r, 0) + S.t(588, 116, 'Arteriole', { a: 'middle', c: 'b k' }) + S.t(466, 122, 'Pulmonary flow', { a: 'middle', c: 'b k' });
      // pasif basamak: venöz basınç → akciğer → atriyum
      const y1 = 168 + 24 * (1 - h), y2 = 226, dip = 254;
      A += `<path d="M400 150 V${dip} H626 V150" style="fill:none;stroke:var(--muted);stroke-width:3"/>` + yol(`M403 ${N(y1)} H474 L552 ${y2} H623 V${dip - 2} H403 Z`, { dolgu: ac('var(--c-basic)', 60) }) + yol(`M403 ${N(y1)} H474 L552 ${y2} H623`, { renk: 'var(--c-basic)', w: 3 });
      const bo = 34 * r; A += yol(`M480 ${dip - 2} L513 ${N(dip - 2 - bo)} L546 ${dip - 2} Z`, { dolgu: KAS, renk: KASK, w: 2 }) + akim(S, [[410, y1 + 12], [474, y1 + 12], [548, y2 + 10], [618, y2 + 10]], t, { duz: 1, n: 5, r: 1.5 + 4.5 * q, hiz: 0.06 + 0.26 * q });
      A += S.t(438, dip + 18, 'Vena cava', { a: 'middle', c: 'k' }) + S.t(590, dip + 18, 'Atrium', { a: 'middle', c: 'k' }) + cubuk(S, 400, 312, 'Cardiac output', q, 'var(--crit)', 224);
      return s + panel(S, A, 262 + 10);
    },
    metin: (p) => {
      const m = []; if (p.r > 40) m.push('<b>High PVR.</b> There is no ventricle to push blood through the lungs; passive flow falls.'); if (p.h < 70) m.push('<b>Low venous volume.</b> The driving force for passive flow decreases; it is poorly tolerated.'); if (p.c < 60) m.push('<b>Poor contractility.</b> There may be excessive sensitivity to myocardial depressants.');
      return m.length ? `${m.join(' ')} ${K8(946)}` : `<b>Passive flow adequate.</b> The expected saturation in the book is at least 95%. Examine the effect of increasing PVR or losing venous volume in the model. ${K8(946)}`;
    }
  });

  /* ---------- 16. Elektrofizyoloji ---------- */
  VIZ.kl37e_ep = (el) => SEKIL.sahne(el, {
    baslik: 'Accessory pathway, mapping catheters and ablation', vb: [640, 384], vbDar: [360, 646], hareket: true,
    secenek: { id: 'd', ad: 'Condition', liste: [{ d: 's', ad: 'Sinus rhythm' }, { d: 'p', ad: 'Induce with pacing' }, { d: 'a', ad: 'Ablation' }, { d: 'k', ad: 'Pathway near the AV node' }] },
    param: [{ id: 'k', ad: 'Cooling (relative)', min: 0, max: 100, adim: 5, deger: 40 }],
    ciz: (S, t, p) => {
      goster(el, 'k', p.d === 'k');
      const d = p.d, yan = d !== 'k', bit = d === 'a' && t > 5, svt = d === 'p' || (d === 'a' && !bit), T = svt ? 0.9 : 1.8, pr = d === 'k' ? 0.2 + 0.0055 * Math.max(0, p.k - 70) : 0.2, f = ((t || 0) % T) / T;
      const { H, koy } = kur(S);
      let ic = kalp(S, t, { qp: 0.0, qs: 0.0 });
      const AV = [140, 200], YP = yan ? [262, 209] : [158, 208];
      // iletim sistemi
      const his = [[140, 200], [152, 222], [158, 252], [162, 286], [176, 322], [226, 304], [250, 262]], sag = [[154, 236], [146, 280], [134, 306], [100, 280]], sino = [[42, 134], [70, 150], [112, 172], [140, 200]];
      ic += [his, sag].map((q) => yol(S.d(egri(q)), { renk: 'var(--ink)', w: 5.6 }) + yol(S.d(egri(q)), { renk: 'color-mix(in srgb, var(--warn) 55%, var(--paper))', w: 3.2 })).join('') + `<ellipse cx="138" cy="200" rx="10" ry="8" style="fill:color-mix(in srgb, var(--warn) 55%, var(--paper));stroke:var(--ink);stroke-width:2"/><ellipse cx="40" cy="132" rx="8" ry="12" style="fill:color-mix(in srgb, var(--warn) 55%, var(--paper));stroke:var(--ink);stroke-width:2"/>`;
      // aksesuar yol
      const yl = yan ? [[256, 184], [266, 206], [262, 234]] : [[158, 192], [166, 208], [170, 228]];
      ic += yol(S.d(egri(yl)), { renk: 'var(--ink)', w: 10 }) + yol(S.d(egri(yl)), { renk: bit ? 'var(--muted)' : 'var(--ok)', w: 6, kesik: bit ? '3 9' : undefined });
      // kateterler
      const kt = [[[20, 366], [20, 300], [21, 244], [40, 196], [66, 160], [59, 125]], [[28, 366], [28, 300], [30, 246], [56, 204], [100, 192], [149, 219]], [[24, 366], [24, 300], [26, 250], [54, 206], [96, 208], [122, 260], [152, 306]], [[16, 366], [16, 300], [18, 240], [44, 202], [100, 212], [170, 214], [240, 206]]];
      kt.forEach((q) => { ic += yol(S.d(egri(q)), { renk: 'var(--ink)', w: 4.6 }) + yol(S.d(egri(q)), { renk: 'var(--accent)', w: 2.8 }); [0, 0.05, 0.1, 0.15].forEach((u) => { const a = S.boyunca(egri(q), 1 - u); ic += `<circle cx="${N(a[0])}" cy="${N(a[1])}" r="3" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.4"/>`; }); });
      if (d === 'a') { const q = [[12, 366], [12, 300], [16, 236], [50, 186], [146, 166], [200, 158], [257, 195]], u = Math.min(1, 0.35 + t / 4); ic += kateter(S, q, u, 4.6, 'var(--crit)'); if (u >= 1) ic += hale(256, 194, bit ? 9 : 14, t, 'var(--crit)') + `<circle cx="257" cy="196" r="7" style="fill:var(--crit);opacity:.75"/>`; }
      if (d === 'k') { const r = 4 + 0.2 * p.k; ic += kateter(S, [[12, 366], [12, 300], [16, 236], [56, 188], [146, 168], [166, 196]], 1, 4.4, 'var(--c-basic)') + `<circle cx="166" cy="208" r="${N(r)}" style="fill:color-mix(in srgb, var(--c-basic) 30%, var(--paper));stroke:var(--c-basic);stroke-width:2;opacity:.82"/>` + yol([0, 60, 120].map((a) => { const x = Math.cos((a * Math.PI) / 180) * r * 0.75, y = Math.sin((a * Math.PI) / 180) * r * 0.75; return `M${N(166 - x)} ${N(208 - y)} L${N(166 + x)} ${N(208 + y)}`; }).join(' '), { renk: 'var(--c-basic)', w: 2.2 }); }
      // uyarı dalgası
      const devre = [[140, 200], [154, 236], [160, 280], [178, 322], [228, 306], [258, 262], [264, 222], [258, 180], [232, 146], [180, 148], [150, 166], [140, 200]], sinus = sino.concat(his.slice(1));
      const isik = (P, u) => { let z = ''; for (let i = 0; i < 6; i++) { const a = S.boyunca(egri(P), (u - i * 0.018 + 1) % 1), h = `<circle cx="${N(a[0])}" cy="${N(a[1])}" r="${9 - i}" style="fill:${i ? UYARI : 'var(--paper)'};stroke:${i ? 'none' : UYARI};stroke-width:3.4;opacity:${N(10 - i * 1.6) / 10}"/>`; z = h + z; } return z; };
      if (svt) ic += yol(S.d(egri(devre)), { renk: UYARI, w: 3, kesik: '5 6', op: 0.9 }) + isik(devre, f); else if (f < 0.6) ic += isik(sinus, f / 0.6);
      let s = koy(ic); const X = S.dar ? 318 : 336;
      s += S.dar ? et(S, ...H(...(yan ? [266, 206] : [170, 212])), 318, 150, 'Pathway', { a: 'middle' }) : et(S, ...H(...(yan ? [268, 206] : [172, 214])), X, 226, ['Accessory', 'pathway']) + et(S, ...H(140, 200), X, 296, ['AV', 'node']);
      if (d === 'a') s += S.dar ? S.t(65, 636, 'Radiofrequency 300–750 kHz', { c: 'b k', renk: 'crit' }) : S.t(X, 340, '300–750 kHz', { c: 'b k', renk: 'crit' });
      // elektrogram: iki kanal, kayan kâğıt
      const x0 = 400, w = 228, top = 34, vz = 2.7, te = t || 0;
      const atimlar = (tau) => { const sv = d === 'p' ? tau >= 0 : d === 'a' && tau < 5, P = sv ? 0.9 : 1.8; return { P, sv }; };
      const gaus = (x, m, g1) => Math.exp(-(((x - m) / g1) ** 2)), yonlu = (x, m, g1) => ((x - m) / g1) * Math.exp(0.5 - ((x - m) / g1) ** 2);
      const kanal = (c, y, renkk) => { const P = []; for (let i = 0; i <= 190; i++) { const tau = te - vz + (vz * i) / 190, { P: pp, sv } = atimlar(tau), z = ((tau % pp) + pp) % pp, aT = sv ? 0.55 : 0.12, vT = sv ? 0.2 : 0.12 + pr * 1.4; const v = c === 'A' ? 1.5 * yonlu(z, aT, 0.035) : 1.7 * yonlu(z, vT, 0.05) - 0.25 * gaus(z, vT + 0.2, 0.07); P.push([x0 + 4 + ((w - 8) * i) / 190, y - 19 * v]); } return yol(S.d(P), { renk: renkk, w: 2.6 }); };
      let A = S.t(x0, 22, 'Electrogram (schematic)', { c: 'b k' }) + `<rect x="${x0}" y="${top}" width="${w}" height="176" rx="8" style="fill:var(--chip);stroke:var(--muted);stroke-width:1"/>` + yol(`M${x0 + 6} ${top + 88} h${w - 12}`, { renk: 'var(--line)', w: 1.4 }) + kanal('A', top + 50, 'var(--c-basic)') + kanal('V', top + 134, 'var(--crit)') + S.t(x0 + 8, top + 18, 'Atrium', { c: 'b k', renk: 'basic' }) + S.t(x0 + 8, top + 106, 'Ventricle', { c: 'b k', renk: 'crit' });
      if (d === 'k') { const u = 60 * (1 + 4 * (pr - 0.2)); A += S.t(x0, 236, p.k > 70 ? 'PR prolonged' : 'Normal PR', { c: 'b k', renk: p.k > 70 ? 'warn' : 'ok' }) + `<rect x="${x0}" y="246" width="${N(u)}" height="12" rx="6" style="fill:${p.k > 70 ? UYARI : 'var(--ok)'}"/>`; }
      else A += S.t(x0, 236, svt ? 'Re-entrant tachycardia continues' : bit ? 'Circuit interrupted, sinus rhythm' : 'No circuit', { c: 'b k', renk: svt ? 'warn' : 'ok' });
      A += yol(`M${x0} 286 h26`, { renk: 'var(--ink)', w: 5.6 }) + yol(`M${x0} 286 h26`, { renk: 'var(--accent)', w: 3.4 }) + S.t(x0 + 36, 283, ['Right atrial appendage, His,', 'right ventricular apex,', 'coronary sinus catheters'], { c: 'k' });
      return s + panel(S, A, 292);
    },
    metin: (p, t) => p.d === 's' ? `<b>Sinus rhythm.</b> Four catheters are placed through the femoral vein in the right atrial appendage, the His region, the right ventricular apex and the coronary sinus. ${K8(946)}`
      : p.d === 'p' ? `<b>Arrhythmia induced.</b> Rapid atrial pacing, sometimes together with isoprenaline, starts the circuit. An arterial catheter is needed because both can cause significant hypotension. ${K8('946–947')}`
        : p.d === 'a' ? (t > 5 ? `<b>Pathway interrupted.</b> Radiofrequency energy is 300–750 kHz. Cure rates are better for left-sided pathways. ${K8(946)}` : `<b>Reaching the left pathway.</b> The catheter passes into the left atrium by transseptal puncture. ${K8(946)}`)
          : p.k > 70 ? `<b>PR prolonged.</b> Cryotherapy acts slowly; it can be stopped if transient AV block or PR prolongation occurs. Pull back the slider. ${K8(947)}` : `<b>Cryotherapy.</b> Chosen if the pathway is near the AV node or the case is complex. Increase the cooling. ${K8('946–947')}`
  });

  /* ---------- 17. Jeneratör yeri (resim) ---------- */
  VIZ.kl37e_jenerator = (el) => {
    const r = { resim: '../img/klinik/37e-pil-yeri.webp', en: 1024, boy: 683 };
    return SEKIL.cizim(el, {
      baslik: 'Pacemaker generator position in younger and older children', giris: `Choose the view, then touch a number. ${K8(947)}`,
      gorunumler: [
        { ...r, ad: 'Young child', kirp: [0, 0, 512, 683], noktalar: [
          { x: 313, y: 406, ad: 'Generator in the upper abdomen', metin: `In a young child the generator is placed in the upper abdomen. ${K8(947)}` },
          { x: 289, y: 272, ad: 'Epicardial lead', metin: `If the veins are narrow or there is no transvenous route to the heart (e.g. Fontan), the lead is placed on the outer surface of the heart. ${K8(947)}` }] },
        { ...r, ad: 'Older child and adolescent', kirp: [512, 0, 512, 683], noktalar: [
          { x: 871, y: 147, ad: 'Subclavicular generator', metin: `In older children and adolescents the generator is placed in the subclavicular region. ${K8(947)}` },
          { x: 796, y: 340, ad: 'Transvenous lead', metin: `The lead is advanced into the heart through a vein. If placement is planned in the cardiac catheterisation laboratory, prepare in advance for possible surgery. ${K8(947)}` }] }
      ]
    });
  };

  /* ---------- 18. Endokardit: hangi kalp? ---------- */
  const IE = {
    pr: [1, 'Prosthetic valve', 'Prosthetic valve is on the list'], on: [1, 'BT shunt', 'A palliative BT shunt in unrepaired cyanotic CHD is an example of this group'], ci: [1, 'VSD device', ''],
    re: [1, 'Leak at the patch edge', 'If a residual defect remains at or next to the patch or device, the patient stays on the list'], na: [1, 'Regurgitant valve in a transplanted heart', 'A heart transplant recipient who develops valvulopathy is on the list'], no: [0, '', 'A heart without structural disease is not on the list']
  };
  VIZ.kl37e_ieyer = (el) => SEKIL.sahne(el, {
    baslik: 'Hearts on the endocarditis prophylaxis list', vb: [640, 372], vbDar: [360, 480], hareket: true,
    secenek: { id: 'd', ad: 'Heart', liste: [{ d: 'pr', ad: 'Prosthetic valve' }, { d: 'on', ad: 'Cyanotic CHD (BT shunt)' }, { d: 'ci', ad: 'Complete repair with a device' }, { d: 're', ad: 'Patch + residual defect' }, { d: 'na', ad: 'Transplant + valvulopathy' }, { d: 'no', ad: 'Normal heart' }] },
    param: [{ id: 'ay', ad: 'After repair', min: 0, max: 12, adim: 0.5, deger: 3, birim: 'months' }],
    ciz: (S, t, p) => {
      const d = p.d, var1 = d === 'ci' ? p.ay < 6 : !!IE[d][0]; goster(el, 'ay', d === 'ci');
      const { H, koy } = kur(S); let ic = '', yer = null;
      if (d === 'pr') { ic = kalp(S, t, {}) + `<ellipse cx="206" cy="205" rx="19" ry="8" style="fill:color-mix(in srgb, var(--ink) 30%, var(--paper));stroke:var(--ink);stroke-width:4"/><ellipse cx="206" cy="205" rx="19" ry="8" style="fill:none;stroke:${CIHAZ};stroke-width:2"/>` + yol(`M194 205 L${N(202 - 2 * atim(t))} ${N(196 - 3 * atim(t))} M218 205 L${N(210 + 2 * atim(t))} ${N(196 - 3 * atim(t))}`, { renk: 'var(--paper)', w: 3.4 }); yer = [206, 205, 28]; }
      if (d === 'on') { const G = [[131, -2], [106, 16], [84, 48], [70, 92]]; ic = kalp(S, t, { u: { ao: 0.55, lv: 0.75, pa: 0.25 }, pv: 0.3, vsd: 1, vsdYon: 1, hr: 14, qp: 0.7 }) + boru(S, G, 12, 0.55, { duvar: CIHAZ, et: 7 }) + akim(S, G, t, { n: 4, r: 3.6 }); yer = [90, 42, 30]; }
      if (d === 'ci' || d === 're') { ic = kalp(S, t, {}); if (d === 'ci') ic += [[148, 0], [179, 0]].map(([x]) => `<rect x="${x - 3}" y="224" width="7" height="42" rx="3.5" style="fill:${p.ay >= 6 ? KAS : CIHAZ};stroke:var(--ink);stroke-width:1.8"/>`).join('') + yol('M148 245 H179', { renk: 'var(--ink)', w: 5 }) + (p.ay > 0 ? yol(`M144 ${N(262 - 36 * sinir(p.ay / 6))} Q141 246 144 264 M185 ${N(262 - 36 * sinir(p.ay / 6))} Q188 246 185 264`, { renk: KASK, w: 4 }) : ''); else ic += yol('M132 230 H182 V264 H132 Z', { dolgu: ac(kan(0.5), 80) }) + yol('M160 228 V252', { renk: CIHAZ, w: 12 }) + yol('M154 232 l12 4 M154 240 l12 4 M154 248 l12 4', { renk: 'var(--paper)', w: 1.8 }) + akim(S, [[200, 259], [160, 259], [108, 262]], t, { n: 4, r: 5, hiz: 0.9 }); yer = [162, 246, 34]; }
      if (d === 'na') { ic = kalp(S, t, { ra: 1.06 }) + yol('M27 150 Q46 158 62 150 M170 22 L182 34 M96 132 H62', { renk: 'var(--paper)', w: 0.1 }) + ['M50 96 h26 M52 91 v10 M59 91 v10 M66 91 v10 M73 91 v10', 'M106 92 l30 -18 M108 86 l6 11 M117 81 l6 11 M126 75 l6 11', 'M150 130 l-18 -14 M147 121 l-6 9 M139 115 l-6 9'].map((q) => yol(q, { renk: 'var(--paper)', w: 2.4 })).join('') + akim(S, [[104, 262], [101, 214], [90, 176], [76, 144]], t, { n: 4, r: 6, hiz: 0.8, renk: 'var(--accent-soft)' }); yer = [101, 209, 28]; }
      if (d === 'no') ic = kalp(S, t, {});
      if (yer && var1) ic += hale(...yer, t); else if (yer) ic += `<circle cx="${yer[0]}" cy="${yer[1]}" r="${yer[2]}" style="fill:none;stroke:var(--paper);stroke-width:3;stroke-dasharray:5 5;opacity:.9"/>`;
      let s = koy(ic) + oda(S, H);
      if (yer) { const u = H(yer[0], d === 're' ? 259 : yer[1]); s += S.dar ? '' : et(S, u[0], u[1], 336, d === 'on' ? 24 : 250, IE[d][1].length > 12 ? (d === 're' ? ['At the patch edge', 'leak'] : d === 'na' ? ['Regurgitant', 'valve'] : IE[d][1]) : IE[d][1]); }
      // kalkan: listede / değil
      const bx = S.dar ? 92 : 540, by = S.dar ? 318 : 34, kk = S.dar ? 0.62 : 1, c = var1 ? 'var(--ok)' : 'var(--muted)';
      s += g(bx - 46 * kk, by, kk, yol('M46 0 C62 12 78 16 92 16 C92 62 80 92 46 110 C12 92 0 62 0 16 C14 16 30 12 46 0 Z', { dolgu: `color-mix(in srgb, ${c} 26%, var(--paper))`, renk: c, w: 5 }) + (var1 ? yol('M24 54 L41 72 L70 36', { renk: c, w: 9 }) : yol('M28 38 L64 74 M64 38 L28 74', { renk: c, w: 8 })));
      s += S.t(S.dar ? 136 : bx, S.dar ? by + 40 : by + 136, var1 ? 'On the list' : 'Not on the list', { a: S.dar ? 'start' : 'middle', c: 'b', renk: var1 ? 'ok' : 'muted' });
      if (d === 'ci') { const rx = S.dar ? 24 : 452, rw = S.dar ? 312 : 172, ry = S.dar ? 420 : 226; const X = (m) => rx + (rw * m) / 12; s += `<rect x="${rx}" y="${ry}" width="${rw / 2}" height="20" rx="4" style="fill:var(--ok);opacity:.45"/><rect x="${rx}" y="${ry}" width="${rw}" height="20" rx="4" style="fill:none;stroke:var(--ink);stroke-width:1.8"/>` + Array.from({ length: 13 }, (_, i) => yol(`M${N(X(i))} ${ry + 20} v${i % 6 ? 5 : 10}`, { renk: 'var(--ink)', w: 1.6 })).join('') + [0, 6, 12].map((m) => S.t(X(m), ry + 46, m === 12 ? '12 months' : String(m), { a: 'middle', c: 'b k' })).join('') + yol(`M${N(X(p.ay))} ${ry + 18} V${ry - 6}`, { renk: CIHAZ, w: 4 }) + `<circle cx="${N(X(p.ay))}" cy="${ry - 8}" r="6.5" style="fill:${CIHAZ};stroke:var(--paper);stroke-width:2"/>`; }
      return s;
    },
    metin: (p) => {
      if (p.d === 'ci') return p.ay < 6 ? `<b>First 6 months: on the list.</b> Prophylaxis is recommended for the first 6 months after complete repair with prosthetic material or a device. ${K8(948)}` : `<b>First 6 months complete: not on the list.</b> As there is also no residual defect, it does not fall under the 2008 list. ${K8(948)}`;
      return `<b>${IE[p.d][0] ? 'On the list' : 'Not on the list'}.</b> ${IE[p.d][2]}. ${K8(948)}`;
    }
  });

  /* ---------- 19. Kardiyak MRG ---------- */
  VIZ.kl37e_mrg = (el) => SEKIL.sahne(el, {
    baslik: 'Effect of breathing on cardiac MRI image quality', vb: [640, 356], vbDar: [360, 580], hareket: true, sure: 12,
    secenek: { id: 'd', ad: 'Method', liste: [{ d: 's', ad: 'Free breathing, single shot' }, { d: 'n', ad: 'Breath-hold' }, { d: 'p', ad: 'Free-breathing protocol' }] },
    ciz: (S, t, p) => {
      const d = p.d, tt = Math.min(t, 12), u = d === 'n' ? sinir(tt / 7) : sinir(tt / 11), gr = (v) => `color-mix(in srgb, white ${v}%, black)`;
      const x0 = S.dar ? 12 : 10, y0 = S.dar ? 30 : 40, w = S.dar ? 336 : 300, h = S.dar ? 150 : 190, sol = (z) => (d === 'n' ? (z < 0.12 ? 0.5 - 0.5 * Math.cos((2 * Math.PI * z) / 0.12) : z > 0.9 ? 0.5 - 0.5 * Math.cos((2 * Math.PI * (z - 0.9)) / 0.1) : 0.02) : Math.pow(0.5 - 0.5 * Math.cos(2 * Math.PI * z * 5), 1.6));
      const Yy = (v) => y0 + h - 34 - (h - 66) * v, P = Array.from({ length: 161 }, (_, i) => [x0 + 8 + ((w - 16) * i) / 160, Yy(sol(i / 160))]);
      let s = S.t(x0, y0 - 12, 'Respiration and data acquisition', { c: 'b k' }) + `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="10" style="fill:var(--chip);stroke:var(--muted);stroke-width:1"/>`;
      const n = d === 'p' ? 40 : d === 'n' ? 26 : 12; let sec = 0;
      for (let i = 0; i < n; i++) { const z = d === 'n' ? 0.15 + (0.72 * i) / (n - 1) : d === 's' ? 0.3 + (0.34 * i) / (n - 1) : 0.02 + (0.96 * i) / (n - 1); if (z > u && d !== 's') continue; const iyi = d === 'n' || (d === 'p' && sol(z) < 0.22); if (iyi) sec++; const x = x0 + 8 + (w - 16) * z; s += yol(`M${N(x)} ${y0 + 12} V${y0 + h - 14}`, { renk: iyi ? CIHAZ : 'var(--muted)', w: iyi ? 3.4 : 2, op: iyi ? 0.95 : 0.5 }); }
      s += yol(S.d(P), { renk: 'var(--c-basic)', w: 3.4 }) + (d === 's' ? '' : `<circle cx="${N(x0 + 8 + (w - 16) * u)}" cy="${N(Yy(sol(u)))}" r="6" style="fill:var(--c-basic);stroke:var(--paper);stroke-width:2"/>`);
      if (d === 'n') { const a = x0 + 8 + (w - 16) * 0.14, b = x0 + 8 + (w - 16) * 0.88, y = y0 + h + 12; s += yol(`M${N(a)} ${y - 6} V${y + 6} M${N(a)} ${y} H${N(b)} M${N(b)} ${y - 6} V${y + 6}`, { renk: 'var(--ink)', w: 2.4 }) + S.t((a + b) / 2, y + 24, 'Breath-hold may be &gt; 1 min', { a: 'middle', c: 'b k' }); }
      else s += S.t(x0 + 4, y0 + h + 24, d === 's' ? 'Single shot, data from every phase of breathing' : 'The algorithm selects suitable data', { c: 'b k', renk: d === 'p' ? 'accent' : 'ink' });
      // kısa eksen kesit
      const net = d === 'n' ? sinir(sec / 22) : d === 'p' ? sinir(sec / 12) : 0.05, cx = S.dar ? 180 : 478, cy = S.dar ? 392 : 178, R = S.dar ? 142 : 146, ny = d === 'n' ? 0 : 1;
      const kesit = (dy, op) => `<g transform="translate(${cx} ${N(cy + dy)})" style="opacity:${op}">` + yol('M-118 -20 C-120 -84 -60 -112 4 -112 C76 -112 122 -74 118 -10 C114 60 74 104 0 106 C-70 106 -114 56 -118 -20 Z', { dolgu: gr(30), renk: gr(62), w: 8 })
        + yol('M-104 -30 C-100 -78 -62 -98 -40 -94 C-30 -60 -50 -10 -92 24 C-102 6 -106 -12 -104 -30 Z M62 -78 C92 -62 106 -28 102 8 C92 30 80 36 72 22 C84 -14 80 -50 62 -78 Z', { dolgu: gr(9) })
        + yol('M-112 30 C-70 20 -20 62 40 58 C66 56 84 46 98 36 C84 74 46 98 0 98 C-54 98 -96 74 -112 30 Z', { dolgu: gr(46) })
        + yol('M-18 -56 C-62 -54 -74 -14 -58 22 C-46 46 -20 52 -4 48 C-26 22 -30 -24 -8 -52 Z', { dolgu: gr(88), renk: gr(40), w: 6 }) + `<circle cx="26" cy="-4" r="50" style="fill:${gr(42)};stroke:${gr(24)};stroke-width:2"/><circle cx="26" cy="-4" r="29" style="fill:${gr(92)}"/><ellipse cx="9" cy="10" rx="7" ry="6" style="fill:${gr(46)}"/><ellipse cx="42" cy="9" rx="7" ry="6" style="fill:${gr(46)}"/><circle cx="66" cy="76" r="11" style="fill:${gr(88)};stroke:${gr(30)};stroke-width:2"/>` + '</g>';
      const bl = 3.4 * (1 - net), id = `kl37e-bulanik-${d}`;
      s += `<defs><filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${N(bl)}"/></filter><clipPath id="kl37e-kadraj"><rect x="${cx - R}" y="${cy - 134}" width="${2 * R}" height="268" rx="10"/></clipPath></defs><rect x="${cx - R}" y="${cy - 134}" width="${2 * R}" height="268" rx="10" style="fill:${gr(4)};stroke:var(--muted);stroke-width:2"/>`;
      const kay = 17 * (1 - net) * ny; s += `<g clip-path="url(#kl37e-kadraj)"><g${bl > 0.25 ? ` filter="url(#${id})"` : ''}>` + kesit(0, 1) + (kay > 1.5 ? kesit(kay, 0.45) + kesit(-kay, 0.4) : '') + '</g></g>';
      s += S.t(cx, cy - 144, 'Short-axis slice', { a: 'middle', c: 'b k' }) + S.t(cx, cy + 156, net > 0.9 ? 'Clear image' : d === 's' ? 'Respiratory artefact' : 'Acquiring data', { a: 'middle', c: 'b k', renk: net > 0.9 ? 'ok' : d === 's' ? 'warn' : 'ink' });
      return s;
    },
    metin: (p) => p.d === 's' ? `<b>Respiration creates artefact.</b> The heart moves with each breath; contours overlap. ${K8(948)}`
      : p.d === 'n' ? `<b>Breath-hold.</b> It may exceed one minute and may require pre-oxygenation; it typically requires general anaesthesia with intubation. ${K8(948)}`
        : `<b>Many images and an algorithm.</b> Respiratory artefact is filtered out and the need for general anaesthesia is reduced. ${K8(948)}`
  });
})();
