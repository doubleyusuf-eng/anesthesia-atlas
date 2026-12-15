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
  const oda = (S, H, l = ['AD', 'AI', 'VD', 'VI']) => { const p = [[52, 178], [254, 190], [93, 264], [214, 286]]; return l.map((a, i) => (a ? S.t(...H(...p[i]), a, { a: 'middle', c: 'b k' }) : '')).join(''); };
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
    baslik: 'Flujo del conducto arterioso, presión aórtica y llenado coronario', vb: [640, 372], vbDar: [360, 614], hareket: true,
    secenek: { id: 'd', ad: 'Estado', liste: [{ d: 'b', ad: 'DAP grande' }, { d: 'l', ad: 'Tras la ligadura' }, { d: 'k', ad: 'Conducto cerrado (comparación)' }] },
    param: [{ id: 'pvr', ad: 'RVP (relativa; 0 baja, 100 alta)', min: 0, max: 100, adim: 5, deger: 10 }],
    ciz: (S, t, p) => {
      goster(el, 'pvr', p.d === 'b');
      const b = p.d === 'b', q = b ? 1 - 0.0075 * p.pvr : 0, f = ((t || 0) / 1.0134) % 1, diy = f >= 0.42, dia = b ? 0.45 - 0.33 * q : p.d === 'l' ? 0.56 : 0.45, sis = p.d === 'l' ? 0.97 : 0.88;
      const { H, koy } = kur(S), kor = b ? 0.75 - 0.5 * q : 1;
      let ic = kalp(S, t, { u: { pa: 0.5 * q }, lv: 1 + 0.16 * q, la: 1 + 0.12 * q, hl: 15, koroner: kor, duk: p.d === 'k' ? null : b ? 1 : 0.5, dukQ: q, dukYon: b ? -1 : 0, qp: 0.75 + 0.75 * q, qs: 1 - 0.4 * q });
      [Y.cor2, Y.cor3].forEach((c) => { ic += akim(S, c, t, { n: 3, r: diy ? 0.8 + 2.8 * kor : 1, hiz: 0.35 }); });
      if (p.d === 'l') ic += `<g transform="translate(244 53) rotate(-8)"><rect x="-5" y="-15" width="10" height="30" rx="4" style="fill:${CIHAZ};stroke:var(--ink);stroke-width:1.8"/>${yol('M0 -11 V11', { renk: 'var(--paper)', w: 1.6 })}</g>` + yol('M232 238 L214 206 M214 218 L214 206 L225 211', { renk: UYARI, w: 5 });
      if (p.d === 'k') ic += yol('M196 88 C214 70 232 56 294 60', { renk: koyu('var(--muted)'), w: 3, kesik: '2 5', op: 0.7 });
      let s = koy(ic) + oda(S, H);
      s += S.dar ? et(S, ...H(250, 54), 318, 20, 'Conducto', { a: 'middle' }) : et(S, ...H(262, 54), 336, 26, 'Conducto');
      s += S.dar ? S.t(328, 246, 'Coronaria', { a: 'middle', c: 'b k' }) + et(S, ...H(268, 255), 300, 241, '') : et(S, ...H(270, 252), 336, 246, 'Coronaria');
      const A = akciger(S, 418, 14, 0.86, 0.5 * q, 0.45 + 0.55 * q) + S.t(508, 156, 'Flujo pulmonar', { a: 'middle', c: 'b k' });
      const yy = 200, hh = 104, dY = (v) => yy + hh - 6 - (hh - 12) * v;
      const alt = yol(`M402 ${N(dY(0.45))} H626`, { renk: 'var(--muted)', w: 1.4, kesik: '4 4' });
      s += panel(S, A + iz(S, 396, yy, 236, hh, 'Presión aórtica (esquema)', basinc(dia, sis), t, 'var(--crit)', { alt }) + S.t(514, 326, diy ? 'Diástole' : 'Sístole', { a: 'middle', c: 'b k', renk: diy ? 'basic' : 'crit' }) + S.t(514, 346, 'Línea discontinua: diástole sin DAP', { a: 'middle', c: 'k m' }), 270);
      return s;
    },
    metin: (p) => p.d === 'b' ? `<b>DAP grande.</b> Con una RVP baja aumenta el flujo de izquierda a derecha por el conducto; la fuga diastólica puede alterar la perfusión coronaria. ${K8(939)}`
      : p.d === 'l' ? `<b>Tras la ligadura.</b> La vía de fuga se ha cerrado. Si ya existía disfunción, pueden aparecer signos de aumento agudo de la poscarga del ventrículo izquierdo; en el prematuro también puede aumentar la necesidad de ventilación. ${K8(939)}`
        : `<b>Comparación.</b> Conducto cerrado: no hay flujo entre la aorta y la arteria pulmonar y la presión diastólica se mantiene. ${K8(939)}`
  });

  /* ---------- 2. Torakotomiden duktus (resim) ---------- */
  VIZ.kl37e_pdayer = (el) => SEKIL.cizim(el, {
    baslik: 'Estructuras alrededor del conducto arterioso en la toracotomía izquierda',
    giris: `Toque un número o un nombre. La cabeza está arriba y la espalda del paciente a la derecha. ${K8(939)}`,
    gorunumler: [{ ad: 'Toracotomía izquierda', resim: '../img/klinik/37e-pda-torakotomi.webp', en: 1024, boy: 1024, noktalar: [
      { x: 516, y: 393, ad: 'Conducto arterioso', metin: `Estructura que se liga. Si se lesiona por error, la hemorragia es excesiva. ${K8(939)}` },
      { x: 646, y: 620, ad: 'Aorta descendente', metin: `Puede ligarse por error. En ese caso, el pulsioxímetro de la extremidad inferior puede avisar. ${K8(939)}` },
      { x: 304, y: 503, ad: 'A. pulmonar izq.', metin: `Puede ligarse por error al confundirla con el conducto. ${K8(939)}` },
      { x: 452, y: 374, ad: 'Nervio laríngeo recurrente', metin: `Puede lesionarse durante la ligadura. ${K8(939)}` },
      { x: 397, y: 260, ad: 'Nervio vago', metin: `En el dibujo, el tronco amarillo que cruza el arco. Miller incluye la lesión del nervio laríngeo recurrente entre las complicaciones de la ligadura. ${K8(939)}` }
    ] }]
  });

  /* ---------- 3. Koarktasyon: klemp süresi ---------- */
  const KOL = { i: [[0, 100], [3, 100], [3.6, 122], [7, 122], [7.5, 85], [8.2, 100], [9.2, 126], [10, 130]], v: [[0, 100], [3, 100], [3.5, 122], [4.3, 100], [7, 100], [7.5, 78], [8.2, 98], [9.2, 126], [10, 130]], h: [[0, 100], [3, 100], [3.6, 122], [7, 122], [7.5, 55], [8.4, 72], [9.4, 118], [10, 126]] };
  const BACAK = { i: [[0, 65], [3, 65], [3.6, 25], [7, 25], [7.6, 72], [8.2, 94], [9.2, 120], [10, 124]], v: [[0, 65], [3, 65], [3.5, 25], [4.3, 12], [7, 12], [7.6, 66], [8.2, 92], [9.2, 120], [10, 124]], h: [[0, 65], [3, 65], [3.6, 25], [7, 25], [7.6, 44], [8.4, 66], [9.4, 112], [10, 120]] };
  VIZ.kl37e_koark = (el) => SEKIL.sahne(el, {
    baslik: 'Presión en las extremidades superior e inferior durante la reparación de la coartación', vb: [640, 372], vbDar: [360, 612], hareket: true,
    secenek: { id: 'y', ad: 'Estrategia', liste: [{ d: 'i', ad: 'Permitir' }, { d: 'v', ad: 'Bajar con vasodilatador' }, { d: 'h', ad: 'Soltar sin volumen' }] },
    param: [{ id: 'z', ad: 'Curso de la intervención (tiempo esquemático)', min: 0, max: 10, adim: 0.1, deger: 4.8 }],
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
      s += S.t(...A(S.dar ? 14 : 34, 276), 'Médula', { a: S.dar ? 'end' : 'middle', c: 'b k', renk: isk ? 'warn' : 'ink', r: S.dar ? 0 : -90 });
      s += son ? S.t(...A(180, 146), 'Reparación', { c: 'b k' }) : kl ? '' : S.t(...A(172, 144), 'Estenosis', { c: 'b k' });
      // grafik
      const gx = S.dar ? 46 : 292, gy = S.dar ? 312 : 22, gw = S.dar ? 302 : 336, gh = S.dar ? 228 : 290, X = (v) => gx + (gw * v) / 10, Yy = (v) => gy + gh - (gh * v) / 150;
      s += `<rect x="${N(X(3))}" y="${gy}" width="${N(X(7) - X(3))}" height="${gh}" style="fill:var(--chip);opacity:.75"/>`;
      s += S.cizgi([[X(p.z), gy], [X(p.z), gy + gh]], { renk: 'accent', w: 2 });
      [0, 50, 100, 125].forEach((v) => { s += `<line x1="${gx}" x2="${gx + gw}" y1="${N(Yy(v))}" y2="${N(Yy(v))}" class="sk-izgara"/>` + S.t(gx - 6, Yy(v) + 5, String(v), { a: 'end', c: 'k m' }); });
      s += `<rect x="${N(X(3))}" y="${N(Yy(125))}" width="${N(X(7) - X(3))}" height="${N(Yy(120) - Yy(125))}" style="fill:var(--ok);opacity:.55"/>` + S.t(X(5), Yy(125) - 7, '↑ 20–25%', { a: 'middle', c: 'b k', renk: 'ok' });
      s += `<path d="M${gx} ${gy}V${gy + gh}H${gx + gw}" class="sk-eksen"/>` + S.t(gx + gw / 2, gy + gh + 40, 'Curso de la intervención (esquema)', { a: 'middle', c: 'k' }) + S.t(gx - (S.dar ? 35 : 38), gy + gh / 2, '% de la PA basal del brazo', { a: 'middle', c: 'k', r: -90 });
      s += yol(`M${N(X(6.5))} ${gy + gh} V${N(Yy(40))}`, { renk: 'var(--c-basic)', w: 2, kesik: '4 4' }) + S.t(X(6.4), Yy(44), p.y === 'h' ? 'Sin volumen' : '10–20 mL/kg', { a: 'end', c: 'b k', renk: 'basic' });
      s += S.t(X(5), gy + gh + 19, 'Con pinza', { a: 'middle', c: 'b k' }) + S.t(X(8.5), gy + gh + 19, 'Liberada', { a: 'middle', c: 'b k' }) + S.t(X(1.5), gy + gh + 19, 'Antes', { a: 'middle', c: 'b k' });
      const cz = (T) => { const P = []; for (let i = 0; i <= 120; i++) P.push([X(i / 12), Yy(ara(T, i / 12))]); return P; };
      s += S.cizgi(cz(KOL[p.y]), { renk: 'crit', w: 3.4 }) + S.cizgi(cz(BACAK[p.y]), { renk: 'basic', w: 3.4 }) + S.t(X(0.2), Yy(107), 'Brazo derecho', { c: 'b k', renk: 'crit' }) + S.t(X(0.2), Yy(72), 'Pierna', { c: 'b k', renk: 'basic' });
      s += S.daire(X(p.z), Yy(kol), 6.5, { dolgu: 'crit', renk: 'paper', w: 2 }) + S.daire(X(p.z), Yy(bac), 6.5, { dolgu: 'basic', renk: 'paper', w: 2 });
      return s;
    },
    metin: (p) => {
      const z = p.z;
      if (z < 3) return `<b>Antes del pinzamiento.</b> La presión es alta por encima de la estenosis y baja por debajo. El catéter arterial está en la extremidad superior derecha. ${K8(939)}`;
      if (z < 6.4) return p.y === 'v' && z >= 3.6 ? `<b>Vasodilatador administrado.</b> Bajó la presión proximal, pero también disminuyó la perfusión distal: puede aumentar la isquemia medular. ${K8(939)}` : `<b>Pinza colocada.</b> Por lo general se permite que la presión proximal suba un 20–25% por encima de la basal; reducirla puede comprometer la perfusión distal y la médula espinal. ${K8(939)}`;
      if (z < 7) return p.y === 'h' ? `<b>Se omitió el volumen.</b> Sin embargo, justo antes de retirar la pinza se administran 10–20 mL/kg de cristaloide. ${K8(939)}` : `<b>Momento de administrar volumen.</b> Justo antes de retirar la pinza se administran 10–20 mL/kg de cristaloide. ${K8(939)}`;
      if (z < 8.2) return (p.y === 'h' ? '<b>Pinza retirada sin volumen.</b> En el modelo la caída es más profunda. ' : '<b>Pinza retirada.</b> ') + `Reduzca el anestésico y administre más volumen hasta que suba la presión. ${K8(939)}`;
      if (ara(KOL[p.y], z) <= 100) return `<b>La presión se recupera.</b> Puede hacer falta más volumen hasta que suba la presión. ${K8(939)}`;
      return `<b>Hipertensión de rebote.</b> La actividad barorreceptora está aumentada; por lo general hay que tratarla. El esmolol o el labetalol son los que más reducen la tensión de la pared. ${K8(939)}`;
    }
  });

  /* ---------- 4. Onarım teknikleri (resim) ---------- */
  VIZ.kl37e_onarim = (el) => {
    const r = { resim: '../img/klinik/37e-koarktasyon-onarim.webp', en: 1024, boy: 683 };
    return SEKIL.cizim(el, {
      baslik: 'Tres técnicas de reparación en la coartación aórtica',
      giris: `Elija la técnica y toque después un número. ${K8(939)}`,
      gorunumler: [
        { ...r, ad: 'Anastomosis terminoterminal', kirp: [0, 0, 341, 683], noktalar: [
          { x: 239, y: 256, ad: 'Línea de sutura terminoterminal', metin: `Se reseca el segmento estrecho y se unen directamente los dos extremos de la aorta. ${K8(939)}` },
          { x: 247, y: 103, ad: 'A. subclavia izquierda', metin: `En esta técnica se conserva en su sitio. Se recomienda de nuevo el catéter arterial en la extremidad superior derecha. ${K8(939)}` },
          { x: 247, y: 517, ad: 'Aorta descendente', metin: `La estenosis está cerca del conducto. Durante el pinzamiento disminuye la perfusión de este segmento. ${K8(939)}` }] },
        { ...r, ad: 'Aortoplastia con parche', kirp: [341, 0, 342, 683], noktalar: [
          { x: 590, y: 284, ad: 'Parche', metin: `Se abre la aorta a lo largo de la estenosis y se amplía con un parche cosido. ${K8(939)}` },
          { x: 589, y: 103, ad: 'A. subclavia izquierda', metin: `En esta técnica se conserva en su sitio. ${K8(939)}` },
          { x: 590, y: 517, ad: 'Aorta descendente', metin: `Durante el pinzamiento disminuye la perfusión distal; existe riesgo de isquemia medular. ${K8(939)}` }] },
        { ...r, ad: 'Colgajo de subclavia', kirp: [683, 0, 341, 683], noktalar: [
          { x: 932, y: 282, ad: 'Colgajo de subclavia', metin: `La pared de la arteria subclavia se utiliza como parche sobre la zona estenosada. ${K8(939)}` },
          { x: 953, y: 99, ad: 'Arteria subclavia izquierda seccionada', metin: `El vaso se secciona y se utiliza como parche. Se recomienda el catéter arterial en la extremidad superior derecha. ${K8(939)}` },
          { x: 930, y: 517, ad: 'Aorta descendente', metin: `Tras la reparación es frecuente la hipertensión de rebote. ${K8(939)}` }] }
      ]
    });
  };

  /* ---------- 5. Blalock–Taussig şantı ---------- */
  VIZ.kl37e_bt = (el) => SEKIL.sahne(el, {
    baslik: 'Flujo pulmonar y sistémico en el cortocircuito de Blalock–Taussig', vb: [640, 372], vbDar: [360, 640], hareket: true,
    secenek: { id: 'd', ad: 'Fase', liste: [{ d: 'k', ad: 'Pinza parcial' }, { d: 'a', ad: 'Shunt abierto' }, { d: 'b', ad: 'Acodamiento al cerrar el tórax' }] },
    param: [{ id: 'pvr', ad: 'Subir la RVP (relativa)', min: 0, max: 100, adim: 5, deger: 0 }],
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
      let s = koy(ic) + oda(S, H, ['', 'AI', 'VD', 'VI']);
      const [gx, gy] = H(...(d ? [104, 46] : [90, 40]));
      s += et(S, gx, gy, S.dar ? 300 : 336, S.dar ? 30 : 20, S.dar ? 'Shunt' : 'Shunt BT', S.dar ? {} : {});
      s += S.dar ? '' : et(S, ...H(157, 245), 336, 232, 'CIV');
      let A = akciger(S, 424, 6, 0.8, sat, sinir(qp));
      const od = ac1 ? sinir((0.75 - v) / 0.75) : 0;
      for (let i = 0; i < 26; i++) { const sol = i % 2, x = (sol ? 534 : 445) + ((i * 19) % 43), y = 62 + ((i * i * 7 + i * 11) % 47); if (i < 26 * od) A += `<circle cx="${x}" cy="${N(y + 2 * Math.sin((t || 0) * 2 + i))}" r="4.6" style="fill:color-mix(in srgb, var(--c-basic) 35%, var(--paper));stroke:var(--c-basic);stroke-width:1.4"/>`; }
      if (od > 0.15) A += S.t(508, 142, 'Edema pulmonar', { a: 'middle', c: 'b k', renk: 'warn' });
      A += cubuk(S, 400, 172, 'Flujo pulmonar', qp / 1.2, kan(0.25), 224) + cubuk(S, 400, 218, 'Flujo sistémico', qs, 'var(--crit)', 224);
      const gen = 0.8;
      A += iz(S, 400, 264, 224, 42, 'Pletismograma (esquema)', (f) => 0.08 + gen * (f < 0.25 ? Math.sin((Math.PI / 2) * (f / 0.25)) : Math.pow(1 - (f - 0.25) / 0.75, 1.8) + 0.12 * Math.exp(-(((f - 0.52) / 0.07) ** 2))), t, kan(sat));
      A += S.t(512, 326, ac1 ? 'SpO₂ relativamente alta' : 'SpO₂ ha caído', { a: 'middle', c: 'k', renk: ac1 ? 'ink' : 'warn' });
      if (ac1) { const on = v > 0.1 ? 1 : 0; A += [['F<tspan dy="3" font-size="11">i</tspan><tspan dy="-3">O₂ 21%</tspan>', 438, 76], ['PaCO₂ ↑', 516, 72], ['PEEP', 588, 60]].map(([a, x, w]) => `<rect x="${x - w / 2}" y="330" width="${w}" height="26" rx="13" style="fill:${on ? 'var(--accent-soft)' : 'var(--chip)'};stroke:${on ? CIHAZ : 'var(--muted)'};stroke-width:1.6"/>` + S.t(x, 348, a, { a: 'middle', c: 'b k' })).join(''); }
      return s + panel(S, A, 282);
    },
    metin: (p) => p.d === 'k' ? `<b>Anastomosis distal.</b> Si el flujo ya es crítico, la pinza parcial reduce el flujo pulmonar y la saturación. Ante una desaturación grave y bradicardia, la intervención se realiza con circulación extracorpórea. ${K8(940)}`
      : p.d === 'b' ? `<b>Cortocircuito acodado.</b> Cuando hay desaturación grave al cerrar el tórax, la causa suele ser el acodamiento del cortocircuito o la distorsión de la arteria pulmonar. ${K8(940)}`
        : p.pvr < 45 ? `<b>Un cortocircuito grande da demasiada sangre al pulmón.</b> La sobrecarga aguda de volumen puede producir edema pulmonar. Observe en el modelo el efecto de subir la RVP. ${K8(940)}`
          : `<b>El flujo pulmonar disminuyó.</b> El aire ambiente, el aumento de la PaCO<sub>2</sub> y la PEEP elevan la RVP y reducen el flujo pulmonar. ${K8(940)}`
  });

  /* ---------- 6. Pulmoner bant ---------- */
  VIZ.kl37e_bant = (el) => SEKIL.sahne(el, {
    baslik: 'Ajuste de la banda pulmonar, presión distal y Qp/Qs', vb: [640, 372], vbDar: [360, 682], hareket: true,
    secenek: { id: 'h', ad: 'Objetivo', liste: [{ d: 'm', ad: 'Objetivo hemodinámico' }, { d: 'f', ad: 'Objetivo fisiológico' }] },
    param: [{ id: 's', ad: 'Ajuste de la banda (relativo)', min: 0, max: 100, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      const b = p.s / 100, dis = 90 - 75 * b, r = 3 - 2.4 * b, sao = S.lerp(0.92, 0.4, yum2(0.6, 1, b));
      const { H, koy } = kur(S), kal = (x) => 27 * (1 - 0.8 * b * Math.exp(-(((x - 0.64) / 0.1) ** 2)));
      let ic = kalp(S, t, { u: { la: 1, lv: 0.95, rv: 0.5, pa: 0.5, ao: sao, ra: 0.1 }, vsd: 1, vsdYon: r < 1 ? 1 : -1, lv: 1 + 0.12 * (1 - b), la: 1 + 0.12 * (1 - b), hr: 10 + 5 * b, paF: kal, qp: r / 2.4, qs: 0.5 + 0.5 * b, paDal: 14 + 6 * (1 - b) });
      const w = kal(0.5) / 2 + 4;
      ic += `<g transform="translate(130 131) rotate(-37)">${yol(`M-5 ${N(-w)} Q-9 0 -5 ${N(w)} L5 ${N(w)} Q1 0 5 ${N(-w)} Z`, { dolgu: CIHAZ, renk: 'var(--ink)', w: 1.6 })}${yol(`M0 ${N(-w)} l-5 -9 M0 ${N(-w)} l6 -8`, { renk: CIHAZ, w: 3 })}</g>`;
      let s = koy(ic) + oda(S, H, ['AD', 'AI', 'VD', 'VI']);
      s += S.dar ? et(S, ...H(130, 131), 52, 24, 'Banda', { a: 'end' }) : et(S, ...H(130, 131), 338, 226, 'Banda');
      const m = p.h === 'm', hed = dis >= 25 && dis <= 50, den = Math.abs(r - 1) < 0.16;
      const py = (v) => 34 + 4 + 142 * (1 - v / 100);
      let A = `<g style="opacity:${m ? 1 : 0.5}">` + S.t(500, 16, 'Presión (relativa)', { a: 'middle', c: 'b k' }) + olcer(S, 424, 34, 30, 150, 1, 'var(--crit)') + olcer(S, 534, 34, 30, 150, dis / 100, hed ? 'var(--ok)' : kan(0.45))
        + `<rect x="526" y="${N(py(50))}" width="46" height="${N(py(25) - py(50))}" rx="4" style="fill:var(--ok);opacity:.22;stroke:var(--ok);stroke-width:1.6"/>` + S.t(582, py(50) + 5, '50%', { c: 'b k', renk: 'ok' }) + S.t(582, py(25) + 5, '25%', { c: 'b k', renk: 'ok' }) + S.t(440, 203, 'Sistémica', { a: 'middle', c: 'k' }) + S.t(549, 203, 'AP distal', { a: 'middle', c: 'k' }) + '</g>';
      // terazi
      const a = sinir((r - 1) / 2, -0.3, 1) * 17, cx = 512, cy = 238, L = 74, rad = (a * Math.PI) / 180, l = [cx - L * Math.cos(rad), cy + L * Math.sin(rad)], q = [cx + L * Math.cos(rad), cy - L * Math.sin(rad)];
      const kefe = (P, R, c, ad) => yol(`M${N(P[0])} ${N(P[1])} L${N(P[0] - 24)} ${N(P[1] + 44)} M${N(P[0])} ${N(P[1])} L${N(P[0] + 24)} ${N(P[1] + 44)}`, { renk: 'var(--muted)', w: 1.8 }) + `<circle cx="${N(P[0])}" cy="${N(P[1] + 44 - R)}" r="${N(R)}" style="fill:${c};stroke:${koyu(c)};stroke-width:1.6"/>` + yol(`M${N(P[0] - 30)} ${N(P[1] + 43)} Q${N(P[0])} ${N(P[1] + 62)} ${N(P[0] + 30)} ${N(P[1] + 43)} Z`, { dolgu: METAL, renk: 'var(--ink)', w: 1.8 }) + S.t(P[0], P[1] + 72, ad, { a: 'middle', c: 'b k' });
      A += `<g style="opacity:${m ? 0.5 : 1}">` + yol(`M${cx} ${cy} V340 M${cx - 22} 342 H${cx + 22}`, { renk: 'var(--muted)', w: 6 }) + yol(`M${N(l[0])} ${N(l[1])} L${N(q[0])} ${N(q[1])}`, { renk: 'var(--ink)', w: 5 }) + `<circle cx="${cx}" cy="${cy}" r="6" style="fill:${den ? 'var(--ok)' : CIHAZ};stroke:var(--ink);stroke-width:1.6"/>` + kefe(l, 7 + 4.4 * Math.sqrt(Math.max(0.2, r)) , kan(0.45), 'Qp') + kefe(q, 11.4, 'var(--crit)', 'Qs') + '</g>';
      s += panel(S, A, 300);
      return s + (S.dar ? S.rozet(180, 664, 'O₂ al 21% · PCO₂ 40 mm Hg', { w: 206 }) : S.rozet(176, 354, 'O₂ al 21% · PCO₂ 40 mm Hg', { w: 192 }));
    },
    metin: (p) => {
      const dis = 90 - 0.75 * p.s, r = 3 - 0.024 * p.s;
      if (p.s > 88) return `<b>Demasiado apretada.</b> Si aparece una hipoxemia inaceptable, se afloja la banda. ${K8(940)}`;
      if (p.h === 'f') return Math.abs(r - 1) < 0.16 ? `<b>Balanza equilibrada.</b> El Qp/Qs se acerca a 1: objetivo fisiológico. ${K8(940)}` : `<b>Predomina el flujo pulmonar.</b> Apriete la banda para acercar el Qp/Qs a 1. ${K8(940)}`;
      if (dis > 50) return `<b>Banda floja.</b> Persiste el flujo pulmonar excesivo; la presión distal supera el objetivo. ${K8(940)}`;
      return dis >= 25 ? `<b>En el rango objetivo.</b> La presión pulmonar distal es el 25–50% de la sistémica: objetivo hemodinámico. ${K8(940)}` : `<b>Por debajo del objetivo.</b> La presión distal bajó del 25%; se aproxima a la hipoxemia. ${K8(940)}`;
    }
  });

  /* ---------- 7. Hava embolisi ---------- */
  VIZ.kl37e_hava = (el) => SEKIL.sahne(el, {
    baslik: 'Entrada de aire por la vaina durante la respiración espontánea', vb: [640, 388], vbDar: [360, 566], hareket: true,
    secenek: { id: 'd', ad: 'Respiración', liste: [{ d: 's', ad: 'Respiración espontánea' }, { d: 'p', ad: 'Ventilación con presión positiva' }] },
    param: [{ id: 'd1', ad: 'Profundidad insp. (relativa)', min: 20, max: 100, adim: 5, deger: 80 }],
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
      s += S.t(...o(180, S.dar ? 382 : 380), 'Vaina (vena femoral)', { c: 'b k' }) + (sp ? S.t(...o(76, 338), 'Aire', { c: 'b k' }) : '') + (sp ? et(S, ...o(296, 158), ...o(316, 302), S.dar ? 'Embolia' : 'Embolia gaseosa', { a: 'middle', alt: 1, renk: 'warn' }) : '');
      // intratorasik basınç izi
      const gx = S.dar ? 14 : 410, gy = S.dar ? 374 : 60, gw = S.dar ? 334 : 218, gh = 152, sf = gy + (sp ? 46 : 112);
      const fn = (x) => (sp ? -0.1 - 0.85 * soluk(x) * dr : 0.12 + 0.82 * soluk(x) * dr), olc = (z) => sf - z * 86;
      s += S.t(gx, gy - 10, 'Presión intratorácica (esquema)'.replace('Intra', 'Intra'), { c: 'b k' }) + `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="8" style="fill:var(--chip);stroke:var(--muted);stroke-width:1"/>` + yol(`M${gx + 4} ${sf} H${gx + gw - 4}`, { renk: 'var(--ink)', w: 1.4, kesik: '5 4' }) + S.t(gx + gw - 8, sf + (sp ? -7 : 17), 'cero', { a: 'end', c: 'k m' });
      const P = []; for (let i = 0; i <= 120; i++) P.push([gx + 6 + ((gw - 12) * i) / 120, olc(fn((i / 60) % 1))]);
      const ff = ((t || 0) / T) % 2; s += yol(S.d(P), { renk: sp ? UYARI : 'var(--c-basic)', w: 3.2 }) + `<circle cx="${N(gx + 6 + ((gw - 12) * ff) / 2)}" cy="${N(olc(fn(ff % 1)))}" r="5.5" style="fill:var(--accent);stroke:var(--paper);stroke-width:1.8"/>`;
      if (!sp) { const x = gx + 6 + (gw - 12) * 0.49; s += yol(`M${N(x)} ${gy + 34} V${N(olc(fn(0.98)) - 9)} M${N(x - 5)} ${N(olc(fn(0.98)) - 16)} L${N(x)} ${N(olc(fn(0.98)) - 8)} L${N(x + 5)} ${N(olc(fn(0.98)) - 16)}`, { renk: 'var(--ok)', w: 2.6 }) + S.t(x, gy + 24, 'medición: espiración', { a: 'middle', c: 'b k', renk: 'ok' }); }
      s += S.t(gx + gw / 2, gy + gh + 22, ins ? 'Inspiración' : 'Espiración', { a: 'middle', c: 'b k', renk: ins ? (sp ? 'warn' : 'basic') : 'muted' });
      return s;
    },
    metin: (p) => p.d === 's' ? `<b>Respiración espontánea.</b> Al profundizar la inspiración baja la presión intratorácica y puede aspirarse aire hacia el espacio vascular por la vaina abierta: embolia pulmonar o sistémica. ${K8(941)}`
      : `<b>Ventilación con presión positiva.</b> Disminuye el riesgo de embolia gaseosa; el cardiólogo puede medir la presión en la espiración. ${K8(941)}`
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
    baslik: 'Colocación de un dispositivo de doble paraguas en la CIA', vb: [640, 372], vbDar: [360, 420], hareket: true,
    secenek: { id: 'd', ad: 'Posición', liste: [{ d: 'd', ad: 'Bien situado' }, { d: 'y', ad: 'Muy cerca de la mitral' }] },
    param: [{ id: 'v', ad: 'Colocación', min: 0, max: 100, adim: 1, deger: 42, birim: '%' }],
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
      s += S.t(...H(104, 110), 'Aurícula derecha', { a: 'middle', c: 'b k' }) + S.t(...H(348, 84), 'Aurícula izquierda', { a: 'middle', c: 'b k' }) + S.t(...H(330, S.dar ? 378 : 340), 'Válvula mitral', { a: 'middle', c: 'b k' }) + S.t(...H(S.dar ? 52 : 96, S.dar ? 378 : 336), 'Vaina', { c: 'b k' });
      // karşıdan görünüş: altı kollu şemsiye
      const cx = S.dar ? 64 : 562, cy = S.dar ? 356 : 120, R = S.dar ? 42 : 56, dsk = (x, y, u, ad) => { let z = ''; const n = 6, q = Array.from({ length: n }, (_, i) => [x + Math.cos((i * Math.PI) / 3 + 0.5) * R * (0.22 + 0.78 * u), y + Math.sin((i * Math.PI) / 3 + 0.5) * R * (0.22 + 0.78 * u)]); z += yol(S.d(q) + 'Z', { dolgu: 'color-mix(in srgb, var(--paper) 70%, var(--accent-soft))', renk: 'var(--ink)', w: 1.8 }); q.forEach((c) => { z += yol(`M${x} ${y} L${N(c[0])} ${N(c[1])}`, { renk: CIHAZ, w: 3 }); }); return z + `<circle cx="${x}" cy="${y}" r="6" style="fill:${METAL};stroke:var(--ink);stroke-width:1.6"/>` + S.t(x + (S.dar ? R + 8 : 0), y + (S.dar ? 5 : R + 18), ad, { a: S.dar ? 'start' : 'middle', c: 'b k' }); };
      s += dsk(cx, cy, od, 'Disco izq.') + (S.dar ? dsk(236, cy, op, 'Disco dcho.') : dsk(cx, 280, op, 'Disco dcho.'));
      return s;
    },
    metin: (p) => {
      const v = p.v;
      if (p.d === 'y' && v < 46) return `<b>Cerca de la válvula mitral.</b> Al abrir el disco izquierdo, compruebe el movimiento de la válvula. ${K8(941)}`;
      if (p.d === 'y' && v >= 46) return `<b>Riesgo de contacto con el velo mitral. No se libera el dispositivo.</b> La fluoroscopia y la ETE o la ecocardiografía intracardiaca sirven para detectarlo: el dispositivo no debe impedir el movimiento de la válvula mitral. ${K8(941)}`;
      const m = v <= 25 ? 'La vaina que llega por la vena femoral atraviesa la CIA y queda en la aurícula izquierda, lejos de la válvula mitral.' : v <= 50 ? 'Se retira la vaina; los seis brazos distales y la cubierta de Dacron se abren en la aurícula izquierda.' : v <= 65 ? 'Se retiran juntos la vaina y el dispositivo; los brazos distales contactan con la cara izquierda del tabique.' : v <= 88 ? 'Se retira aún más la vaina; los brazos proximales se abren en el lado derecho del tabique.' : 'Posición confirmada y dispositivo liberado. Se interrumpió el flujo a través del defecto.';
      return `<b>${v <= 25 ? 'Avanzar' : v <= 50 ? 'Abrir disco izq.' : v <= 65 ? 'Apoyar en el tabique' : v <= 88 ? 'Abrir disco dcho.' : 'Liberar'}.</b> ${m} ${K8(941)}`;
    }
  });

  /* ---------- 9. Musküler VSD ---------- */
  VIZ.kl37e_vsd = (el) => SEKIL.sahne(el, {
    baslik: 'Cierre con catéter de una CIV muscular y válvula mitral', vb: [640, 372], vbDar: [360, 602], hareket: true,
    secenek: { id: 'd', ad: 'Problema', liste: [{ d: 'k', ad: 'La vaina impide el cierre' }, { d: 'd', ad: 'Anillo pequeño' }] },
    param: [{ id: 'v', ad: 'Progresión', min: 0, max: 100, adim: 1, deger: 20, birim: '%' }],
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
      s += S.dar ? et(S, ...H(240, 205), 328, 196, 'Mitral', { a: 'middle', alt: 1 }) : et(S, ...H(238, 208), 336, 214, 'Mitral', {}) + et(S, ...H(168, 290), 336, 330, 'CIV muscular');
      const kd = yet ? 0.55 : 1 - 0.75 * dr;
      let A = iz(S, 408, 36, 220, 92, 'Presión arterial (esquema)', basinc(0.42 * kd + 0.04, 0.92 * kd + 0.04), t, 'var(--crit)') + cubuk(S, 408, 172, 'Gasto sistémico', yet ? 0.55 : 0.95 - 0.72 * dr, 'var(--crit)', 220) + cubuk(S, 408, 222, 'Presión en la AI', yet ? 0.8 : 0.3 + 0.6 * dr, 'var(--warn)', 220);
      A += yol('M412 268 h30', { renk: 'var(--ok)', w: 6 }) + S.t(452, 273, 'Catéter retrógrado', { c: 'k' }) + yol('M412 296 h30', { renk: CIHAZ, w: 6 }) + S.t(452, 301, S.dar ? 'Catéter yugular, vaina' : 'Catéter yugular, vaina', { c: 'k' });
      return s + panel(S, A, 290);
    },
    metin: (p) => {
      const v = p.v;
      if (v < 30) return `<b>Catéter retrógrado.</b> Avanza desde la arteria femoral, por la aorta y el ventrículo izquierdo, hasta la aurícula izquierda. La septostomía auricular con cuchilla se ha realizado antes. ${K8(942)}`;
      if (v < 50) return `<b>Encuentro.</b> El catéter retrógrado se retira a través del tabique hasta la aurícula derecha y se encuentra con el catéter que llega por la vía yugular interna. ${K8(942)}`;
      if (v < 75) return `<b>Guiado.</b> El catéter yugular se pasa por la CIA hasta la aurícula izquierda y por la válvula mitral hasta el ventrículo izquierdo. ${K8(942)}`;
      const s = p.d === 'k' ? '<b>Insuficiencia mitral aguda.</b> La vaina grande impide que se cierre la válvula.' : '<b>Estenosis mitral aguda grave.</b> Cae el gasto sistémico y la hipotensión grave es inevitable; para la perfusión coronaria puede ser necesario administrar con cautela un vasoconstrictor.';
      return `${s}${v >= 90 ? ' Tras colocar el dispositivo pueden hacer falta volumen e inotrópicos.' : ''} ${K8(942)}`;
    }
  });

  /* ---------- 10. Pulmoner dal darlığı, balon ---------- */
  VIZ.kl37e_balon = (el) => sahne2(el, {
    baslik: 'Angioplastia con balón en la estenosis de la rama pulmonar izquierda', vb: [640, 378], vbDar: [360, 660], hareket: true,
    secenek: { id: 'd', ad: 'Shunt', liste: [{ d: 'y', ad: 'Sin shunt' }, { d: 'v', ad: 'Con CIV' }] },
    param: [{ id: 'b', ad: 'Inflado del balón', min: 0, max: 100, adim: 1, deger: 50, birim: '%' }],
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
      s += S.dar ? et(S, ...H(244, 84), 318, 34, indi ? 'Liberada' : 'Estenosis', { a: 'middle' }) : et(S, ...H(244, 84), 336, 36, indi ? 'Liberada' : 'Estenosis');
      // büyütme: damar duvarı, balon, yırtık
      const x0 = 396, w = 236, y0 = 84, cap = (u) => 34 * (1 - (1 - 0.97 * bel) * 0.66 * Math.exp(-(((u - 0.5) / 0.15) ** 2))), N2 = 60;
      const kenar = (ek, yon) => Array.from({ length: N2 + 1 }, (_, i) => [x0 + (w * i) / N2, y0 + yon * (cap(i / N2) + ek)]);
      const bant = (a1, a2, c) => [1, -1].map((y) => yol(S.d([...kenar(a1, y), ...kenar(a2, y).reverse()]) + 'Z', { dolgu: c, renk: KASK, w: 1 })).join('');
      let A = S.t(514, 20, 'Estenosis ampliada', { a: 'middle', c: 'b k' }) + yol(S.d([...kenar(0, 1), ...kenar(0, -1).reverse()]) + 'Z', { dolgu: ac('var(--c-basic)', 74) });
      A += bant(0, 5, 'color-mix(in srgb, var(--warn) 30%, var(--paper))') + bant(5, 16, KAS) + bant(16, 21, 'color-mix(in srgb, var(--muted) 35%, var(--paper))');
      if (bel > 0.3) A += [[490, 1], [531, 1], [505, -1], [546, -1]].map(([x, y]) => { const e = cap((x - x0) / w); return yol(`M${x - 5} ${N(y0 + y * (e - 2))} L${x + 2} ${N(y0 + y * (e + 8))} L${x} ${N(y0 + y * (e + 15 * bel))} L${x + 8} ${N(y0 + y * (e - 2))} Z`, { dolgu: ac('var(--c-basic)', 80), renk: 'var(--warn)', w: 2 }); }).join('');
      if (!indi) {
        const bb = Array.from({ length: 41 }, (_, i) => { const u = i / 40, z = Math.min(cap(0.16 + 0.68 * u) - 0.5, 5 + 33 * b) * Math.pow(Math.sin(Math.PI * Math.min(0.985, Math.max(0.015, u))), 0.4); return [x0 + w * (0.16 + 0.68 * u), z]; });
        A += yol(S.d([...bb.map(([x, z]) => [x, y0 - z]), ...bb.map(([x, z]) => [x, y0 + z]).reverse()]) + 'Z', { dolgu: 'color-mix(in srgb, var(--accent) 42%, var(--paper))', renk: koyu(CIHAZ), w: 2.2 }) + yol(`M${x0} ${y0} H${x0 + w}`, { renk: koyu(CIHAZ, 50), w: 6, uc: 'butt' }) + yol(`M${x0} ${y0} H${x0 + w}`, { renk: 'var(--paper)', w: 2, uc: 'butt', op: 0.7 });
        A += b < 0.5 ? akim(S, [[x0, y0 + 21], [x0 + 60, y0 + 18]], t, { duz: 1, n: 2, r: 3.4 }) : '';
      } else A += akim(S, [[x0, y0], [x0 + w, y0]], t, { duz: 1, n: 5, r: 7 });
      const wa = bel >= 1 ? (indi ? 'El vaso cicatriza con un diámetro mayor' : 'La cintura desapareció; íntima y media desgarradas') : b > 0.45 ? '«Cintura» en el balón' : 'Íntima, media, adventicia';
      A += S.t(514, 162, wa, { a: 'middle', c: 'b k', renk: bel >= 1 ? 'warn' : 'ink' });
      A += cubuk(S, 400, 200, 'Flujo pulmonar', qp / 1.1, kan(0.15), 224) + cubuk(S, 400, 248, 'Poscarga del VD', ust, 'var(--warn)', 224) + cubuk(S, 400, 296, 'Gasto sistémico', debi, kan(sao), 224) + cubuk(S, 400, 344, 'Saturación arterial', sao * 0.96, kan(sao), 224);
      return s + panel(S, A, 294);
    },
    metin: (p) => {
      if (p.ek === 'i') return `<b>Balón desinflado.</b> El flujo aumentó. El desgarro de la íntima y la media permite que el vaso cicatrice con un diámetro mayor. ${K8(942)}`;
      const ek = p.b >= 85 ? ' La «cintura» desapareció: objetivo alcanzado.' : '';
      if (p.b < 15) return `<b>Balón en la estenosis.</b> El centro del balón se sitúa en el punto más estrecho. Infle con el deslizador. ${K8(942)}`;
      return (p.d === 'v' ? '<b>Con CIV.</b> La poscarga creciente empuja la sangre hacia la izquierda: cortocircuito de derecha a izquierda y desaturación.' : '<b>Sin cortocircuito.</b> La poscarga del ventrículo derecho aumenta bruscamente; pueden aparecer hipotensión sistémica e insuficiencia del ventrículo derecho.') + `${ek} ${K8(942)}`;
    }
  }, { ad: 'Balón', liste: [['s', 'El balón se infla'], ['i', 'Balón desinflado']] });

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
    baslik: 'Gradiente ventriculoarterial y balón en la estenosis valvular', vb: [640, 372], vbDar: [360, 420],
    x: { min: 0, max: 1, ad: 'Tiempo (un latido, relativo)', adimlar: [] }, y: { min: 0, max: 200, ad: 'Presión (mm Hg)', adimlar: [0, 100, 200] },
    param: [{ id: 'G', ad: 'Gradiente antes del balón', min: 10, max: 100, adim: 1, deger: 70, birim: 'mm Hg' }],
    secenek: { id: 'd', ad: 'Estado', liste: [{ d: 'o', ad: 'Antes' }, { d: 's', ad: 'Tras el balón' }] },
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
      s += S.t(a, Y2(90 + g2) - 10, son ? 'Bajó el gradiente' : `${p.G} mm Hg`, { a: 'middle', c: 'b k' });
      s += S.t(X(0.28), Y2(30), 'Ventrículo', { c: 'b k', a: 'middle', renk: 'accent' }) + S.t(X(0.98), Y2(80), 'Gran arteria', { a: 'end', c: 'b k', renk: 'crit' });
      // kapak kesiti
      const k = S.dar ? 0.6 : 1, ox = X(S.dar ? 0.51 : 0.58), oy = Y2(S.dar ? 193 : 196), ac1 = son ? 25 : S.lerp(20, 4, p.G / 100);
      let v = yol('M0 22 H70 C86 4 112 4 126 22 H210 V98 H126 C112 116 86 116 70 98 H0 Z', { dolgu: ac('var(--crit)', 30), renk: koyu('var(--crit)'), w: 3 });
      const yr = (y) => { const z = 60 + y * ac1; return yol(`M70 ${60 + y * 37} Q92 ${60 + y * 36} ${son ? 116 : 110} ${N(z)}`, { renk: koyu('var(--crit)', 50), w: son ? 6 : 9 }); };
      v += yr(-1) + yr(1) + yol(`M6 60 H98`, { renk: 'var(--crit)', w: 16, op: 0.55 }) + yol(`M108 ${N(60 - ac1 * 0.8)} L200 ${son ? 30 : 34} V${son ? 90 : 86} L108 ${N(60 + ac1 * 0.8)} Z`, { dolgu: 'var(--crit)', op: 0.5 });
      v += yol('M138 60 H186 M176 52 L187 60 L176 68', { renk: 'var(--paper)', w: 4 });
      if (son) v += yol('M150 82 C120 86 92 80 60 82 M71 74 L58 82 L71 90', { renk: UYARI, w: 4.6 });
      s += g(ox, oy, k, v) + S.t(ox + 105 * k, oy + 132 * k + (S.dar ? 4 : 0), son ? 'Más amplia, posible reflujo' : 'Válvula estenótica en cúpula', { a: 'middle', c: 'b k', renk: son ? 'warn' : 'ink' });
      return s;
    },
    okuma: (p) => p.d === 's' ? `<b>Tras el balón.</b> Es de esperar insuficiencia de la válvula pulmonar y el libro no refiere problemas a medio plazo. En la válvula aórtica del recién nacido existe riesgo de insuficiencia aguda e isquemia coronaria. ${K8(943)}`
      : p.G > 50 ? `<b>${p.G} mm Hg.</b> Gradiente superior a 50 mm Hg: según Miller, la valvuloplastia con balón está indicada. ${K8(943)}` : `<b>${p.G} mm Hg.</b> No se superó el umbral de 50 mm Hg del libro. ${K8(943)}`
  });

  /* ---------- 12. Balon atriyal septostomi ---------- */
  VIZ.kl37e_septostomi = (el) => SEKIL.sahne(el, {
    baslik: 'Septostomía auricular con balón', vb: [640, 372], vbDar: [360, 440], hareket: true,
    secenek: { id: 'd', ad: 'Corazón', liste: [{ d: 't', ad: 'Transposición' }, { d: 'r', ad: 'Ventrículo único con CIA restrictiva' }] },
    param: [{ id: 'v', ad: 'Procedimiento', min: 0, max: 100, adim: 1, deger: 42, birim: '%' }],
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
      s += S.t(...H(138, 92), 'Aurícula derecha', { a: 'middle', c: 'b k' }) + S.t(...H(334, 88), 'Aurícula izquierda', { a: 'middle', c: 'b k' }) + (S.dar ? '' : S.t(...H(398, 190), ['Venas', 'pulmonares'], { c: 'b k', a: 'middle' }));
      const px = S.dar ? 20 : 516, py = S.dar ? 300 : 44, h = S.dar ? 108 : 176, c2 = Math.abs(laP - raP) < 0.06 ? 'var(--ok)' : null;
      s += S.t(px + (S.dar ? 0 : 52), py - 14, S.dar ? 'Presión auricular' : 'Presión auricular', { a: S.dar ? 'start' : 'middle', c: 'b k' }) + olcer(S, px + 4, py, 28, h, raP, c2 || kan(ra)) + olcer(S, px + 68, py, 28, h, laP, c2 || kan(la)) + S.t(px + 18, py + h + 20, 'Derecha', { a: 'middle', c: 'b k' }) + S.t(px + 82, py + h + 20, 'Izquierda', { a: 'middle', c: 'b k' });
      const sk = tv ? S.lerp(0.45, 0.72, kar) : S.lerp(0.08, 0.52, kar), ax = S.dar ? 168 : 506, ay = S.dar ? 356 : 300, P = [[ax, ay], [ax + (S.dar ? 180 : 124), ay]];
      s += S.t(ax, ay - 24, 'Sangre arterial sistémica', { c: 'b k' }) + boru(S, P, 24, sk, { duz: 1 }) + akim(S, P, t, { duz: 1, n: 4, r: 5 });
      return s;
    },
    metin: (p) => {
      const v = p.v, tv = p.d === 'r';
      if (v < 35) return `<b>Paso.</b> ${tv ? 'La aurícula izquierda se vacía con dificultad y su presión es alta.' : 'Las dos circulaciones no se mezclan lo suficiente; la sangre sistémica es oscura.'} El catéter con balón entra por la vena femoral o umbilical y atraviesa el foramen oval hasta la aurícula izquierda. ${K8(944)}`;
      if (v < 50) return `<b>Inflar.</b> El balón se infla con contraste en la aurícula izquierda. ${K8(944)}`;
      if (v < 80) return `<b>Retirar.</b> El balón inflado se retira a través del tabique hasta la aurícula derecha; se repite hasta lograr una abertura suficiente. Pueden producirse perforación auricular y desgarro de válvulas o de vasos pulmonares. ${K8(944)}`;
      return `<b>Éxito.</b> Las presiones auriculares se igualan y la mezcla es suficiente; mejoran la oxigenación y el drenaje venoso pulmonar. ${K8(944)}`;
    }
  });

  /* ---------- 13. HLHS hibrit evre 1 ---------- */
  VIZ.kl37e_hibrit = (el) => anahtarli(el, {
    baslik: 'Elementos de la fase 1 híbrida en el SCIH', vb: [640, 372], vbDar: [360, 616], hareket: true,
    ciz: (S, t, p) => {
      const { b, s: st, a } = p.k, { H, koy } = kur(S), qp = b ? 0.65 : 1.25, duk = st ? 0.95 : 0.3, qs = (st ? 0.62 : 0.2) + (b && st ? 0.32 : 0), mix = a ? 0.6 : 0.36;
      const bd = (m) => (u) => 18 * (1 - (b ? 0.68 : 0) * Math.exp(-(((u - m) / 0.09) ** 2)));
      let ic = kalp(S, t, { u: { ra: mix, rv: mix, pa: mix, ao: mix, la: 1, lv: 0.8 }, lv: 0.42, hl: 11, rv: 1.16, hr: 13, la: a ? 0.82 : 1.08, av: 0, mv: 0, retro: 1, aoW: 9, asd: a ? -1 : 0, fo: a ? null : -0.1, duk, dukYon: 1, paW: 28, lpaF: bd(0.44), rpaF: bd(0.5), qp, qs });
      if (b) ic += [[231, 85, 3], [97, 95, -4]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-5 -9 Q-8 0 -5 9 L5 9 Q2 0 5 -9 Z" style="fill:${CIHAZ};stroke:var(--ink);stroke-width:1.6"/><path d="M0 -9 l-5 -8 M0 -9 l6 -7" style="stroke:${CIHAZ};stroke-width:3;stroke-linecap:round"/></g>`).join('');
      if (st) { const D = egri(Y.duk); let m = ''; for (let i = 3; i < D.length - 3; i += 2) { const [x, y] = D[i], [x2, y2] = D[i + 2] || D[i + 1]; const dx = x2 - x, dy = y2 - y, l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * 8, ny = (dx / l) * 8; m += `M${N(x + nx)} ${N(y + ny)} L${N(x2 - nx)} ${N(y2 - ny)} M${N(x - nx)} ${N(y - ny)} L${N(x2 + nx)} ${N(y2 + ny)} `; } ic += yol(m, { renk: 'var(--ink)', w: 2.6 }) + yol(m, { renk: METAL, w: 1.4 }); }
      let s = koy(ic) + oda(S, H, ['AD', 'AI', 'VD', '']);
      const X = S.dar ? 318 : 336;
      s += et(S, ...H(250, 53), X, S.dar ? 20 : 30, 'Conducto', { a: S.dar ? 'middle' : 'start' }) + (S.dar ? '' : et(S, ...H(147, 178), 336, 222, ['Tabique', 'interauricular']) + et(S, ...H(200, 252), 336, 290, ['VI', 'pequeño']));
      const A = akciger(S, 418, 8, 0.88, mix, sinir(qp / 1.25)) + cubuk(S, 400, 178, 'Flujo pulmonar', qp / 1.3, kan(mix), 224) + cubuk(S, 400, 228, 'Flujo a la mitad inferior del cuerpo', qs, kan(mix), 224) + cubuk(S, 400, 278, 'Congestión de la AI', a ? 0.35 : 0.9, 'var(--warn)', 224)
        + (b && st && a ? S.rozet(512, 326, 'Fase 1: tres elementos listos', { w: 206, dolgu: 'ok-soft', renk: 'ok' }) : '');
      return s + panel(S, A, 216 + 54);
    },
    metin: (p) => {
      const { b, s, a } = p.k, n = b + s + a;
      if (!n) return `<b>Inicio.</b> El flujo sistémico procede del ventrículo derecho a través del conducto. Construya la fase 1 con tres botones. ${K8(944)}`;
      if (n === 3) return `<b>Los tres elementos de la paliación de la fase 1 están completos.</b> En la fase 2 se realizan un Norwood modificado con circulación extracorpórea y una derivación de Glenn bidireccional; la fase 3 es por vía transcatéter. ${K8(944)}`;
      const m = []; if (b) m.push('<b>Las bandas pulmonares</b> restringen el flujo pulmonar: banda externa quirúrgica o banda interna por vía transcatéter.'); if (s) m.push('<b>El stent ductal</b> mantiene abierto el conducto.'); if (a) m.push('<b>La comunicación auricular</b> une las dos aurículas y descomprime la aurícula izquierda.');
      return `${m.join(' ')} ${K8(944)}`;
    }
  }, [['b', 'Bandas pulmonares'], ['s', 'Stent ductal'], ['a', 'Comunicación auricular']]);

  /* ---------- 14. Erişkin KKH: sekeller ---------- */
  const SEKEL = {
    tof: [[103, 206, 'Válvula pulmonar', 'La insuficiencia pulmonar es la complicación tardía más frecuente', 945], [108, 271, 'VD', 'La presión yugular elevada y la hepatomegalia alertan de insuficiencia ventricular', 945], [151, 317, 'Conducción y pared ventricular', 'Arritmia originada en el ventrículo derecho y bloqueo de rama derecha, sobre todo si hubo ventriculotomía', 945]],
    fon: [[-1, 200, 'Conexión venosa', 'El flujo es pasivo; hay riesgo de tromboembolia', 946], [114, 269, 'Ventrículo único', 'Disfunción sistólica y diastólica', 946], [84, 180, 'Aurícula', 'Arritmia', 946], ['p', 0, 'Intestino', 'Enteropatía pierdeproteínas', 946]],
    atr: [[98, 141, 'Túnel auricular', 'Obstrucción o fuga; dilatación auricular', 946], [30, 132, 'Nodo sinusal', 'Disfunción, arritmia, muerte súbita', 946], [108, 266, 'VD sistémico', 'Disfunción e insuficiencia de la válvula auriculoventricular', 946], [207, 190, 'Tracto de salida del VI', 'Estenosis subpulmonar', 946]],
    art: [[195, 192, 'Válvula neoaórtica', 'Regurgitación', 946], [224, 204, 'Ostium coronario', 'Estenosis e isquemia', 946], [103, 190, 'Tracto de salida ventricular', 'Obstrucción del tracto de salida derecho o izquierdo', 946], [214, 300, 'VI', 'Disfunción', 946]],
    sant: [[157, 245, 'Shunt', 'En el esquema hay flujo de izquierda a derecha. Si coexisten hipertensión pulmonar e hipoxemia, se piensa en Eisenmenger', 945], ['p', 0, 'Arteriola pulmonar', 'La sobrecarga crónica de volumen produce hipertrofia; finalmente, hipertensión pulmonar y enfermedad vasooclusiva', 945], [108, 271, 'VD', 'Debe sospecharse disfunción ventricular en todo paciente', 945]]
  };
  VIZ.kl37e_ekkh = (el) => {
    let sec = 0, son = 'tof', odak = false;
    const temiz = SEKIL.sahne(el, {
      baslik: 'Problemas tardíos del adulto con cardiopatía congénita según la reparación', vb: [640, 380], vbDar: [360, 555],
      secenek: { id: 'd', ad: 'Reparación', liste: [{ d: 'tof', ad: 'TF reparada' }, { d: 'fon', ad: 'Fontan' }, { d: 'atr', ad: 'Reconexión auricular' }, { d: 'art', ad: 'Reconexión arterial' }, { d: 'sant', ad: 'Shunt sin reparar' }] },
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
        if (d === 'tof') { A = boruD(S, [[420, 118], [470, 112], [540, 112], [600, 118]], (u) => 74 + 18 * Math.sin(Math.PI * u), 0) + yol('M500 70 C508 84 518 92 536 96 M500 160 C508 146 518 138 536 132', { renk: 'var(--ink)', w: 6 }) + akim(S, [[596, 115], [424, 115]], 0.2, { duz: 1, n: 4, r: 10, renk: 'var(--accent-soft)' }); ad = 'Válvula pulmonar no coaptante'; }
        if (d === 'fon') { const B = [[436, 84], [560, 70], [586, 92], [552, 110], [452, 108], [430, 130], [466, 146], [570, 134], [590, 158], [550, 176], [446, 172]]; A = yol(S.d(egri(B)), { renk: KASK, w: 27 }) + yol(S.d(egri(B)), { renk: 'color-mix(in srgb, var(--crit) 22%, var(--chip))', w: 22 }) + yol(S.d(egri(B)), { renk: KAS, w: 13, kesik: '1 9', op: 0.8 }) + [[470, 66], [520, 92], [570, 120], [484, 126], [520, 158], [460, 190], [560, 198], [510, 196]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + (i % 3)}" style="fill:color-mix(in srgb, var(--warn) 70%, var(--paper));stroke:var(--ink);stroke-width:1.2"/>`).join(''); ad = 'Pérdida de proteínas por el intestino'; }
        if (d === 'atr') { A = boruD(S, [[420, 118], [480, 118], [540, 118], [604, 118]], (u) => 62 * (1 - 0.6 * Math.exp(-(((u - 0.5) / 0.12) ** 2))), 0, { renk: 'var(--c-basic)' }) + yol('M420 86 H466 C490 88 494 104 510 106 C528 104 536 88 560 86 H604', { renk: CIHAZ, w: 6 }) + akim(S, [[426, 118], [598, 118]], 0.1, { duz: 1, n: 4, r: 6 }); ad = 'Estenosis del túnel auricular'; }
        if (d === 'art') { A = boruD(S, [[430, 60], [470, 80], [520, 120], [570, 180]], (u) => 40 * (1 - 0.72 * Math.exp(-(((u - 0.22) / 0.12) ** 2))), 1) + `<circle cx="428" cy="58" r="26" style="fill:${ac('var(--crit)', 84)};stroke:${koyu('var(--crit)')};stroke-width:3"/>` + akim(S, [[450, 70], [520, 120], [566, 174]], 0.1, { n: 4, r: 4 }); ad = 'Estenosis del ostium coronario'; }
        if (d === 'sant') { A = arteriyol(S, 452, 118, 44, 0.12, 0.45) + arteriyol(S, 566, 118, 48, 0.9, 0.2) + yol('M502 118 h12 m-6 -6 l7 6 l-7 6', { renk: 'var(--ink)', w: 3 }); ad = 'Arteriola: antes y años después'; }
        const pz = { x: d === 'sant' ? 566 : 508, y: d === 'fon' ? 106 : 118 }, kay = S.dar ? (x, y) => [x - 335, y + 302] : (x, y) => [x, y];
        s += panel(S, A, 302) + S.t(...kay(C[0], 232), ad, { a: 'middle', c: 'b k' });
        if (!S.dar) s += S.t(508, 286, `${sec + 1}. ${L[sec][2]}`, { a: 'middle', c: 'b', renk: 'warn' });
        L.forEach((n, i) => { const [x, y] = n[0] === 'p' ? kay(pz.x, pz.y) : H(n[0], n[1]), on = i === sec; s += `<g data-n="${i}" role="button" tabindex="0" aria-label="${n[2]}" style="cursor:pointer">${on ? `<circle cx="${N(x)}" cy="${N(y)}" r="20" style="fill:none;stroke:${UYARI};stroke-width:4"/>` : ''}<circle cx="${N(x)}" cy="${N(y)}" r="13" style="fill:${on ? 'var(--ink)' : 'var(--paper)'};stroke:${on ? 'var(--paper)' : CIHAZ};stroke-width:3"/>${S.t(x, y + 5, String(i + 1), { a: 'middle', c: 'b k', renk: on ? 'paper' : 'ink' })}</g>`; });
        return s;
      },
      metin: (p) => { const L = SEKEL[p.d], n = L[sec] || L[0]; setTimeout(liste, 0); return `<b>${n[2]}.</b> ${n[3]}. ${K8(n[4])}`; }
    });
    const kutu = document.createElement('div'); kutu.className = 'seg kl37e-ek'; kutu.setAttribute('role', 'group'); kutu.setAttribute('aria-label', 'Secuela'); el.querySelector('.sk-alt').appendChild(kutu);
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
    baslik: 'Flujo pulmonar pasivo en la circulación de Fontan', vb: [640, 372], vbDar: [360, 600], hareket: true,
    param: [{ id: 'r', ad: 'RVP (relativa)', min: 0, max: 100, adim: 5, deger: 10 }, { id: 'h', ad: 'Volumen venoso sistémico (relativo)', min: 20, max: 100, adim: 5, deger: 100 }, { id: 'c', ad: 'Contractilidad (relativa)', min: 10, max: 100, adim: 5, deger: 100 }],
    ciz: (S, t, p) => {
      const r = p.r / 100, h = p.h / 100, c = p.c / 100, q = h * (1 - 0.8 * r) * (0.4 + 0.6 * c), { H, koy } = kur(S);
      const ic = kalp(S, t * (0.6 + 0.4 * c), { evre: 'fontan', lv: 0.42, hl: 10, rv: 0.96 + 0.2 * (1 - c), hr: 14, av: 0, mv: 0, pv: 0, asd: -1, koroner: 0, u: { ra: 1, rv: 1, pa: 0, la: 1, lv: 1, ao: 1 }, qv: q, qp: q, qs: q, la: 0.85 + 0.15 * q });
      let s = koy(ic) + oda(S, H, ['', '', '', '']) + S.t(...H(118, 250), S.dar ? 'VU' : ['Ventrículo', 'único'], { a: 'middle', c: 'b k' });
      s += S.dar ? et(S, ...H(-2, 215), 24, 302, 'Tubo', { a: 'middle', alt: 1 }) : S.t(...H(34, 366), 'Tubo extracardiaco', { c: 'b k' });
      let A = akciger(S, 396, 6, 0.66, 0, sinir(q)) + arteriyol(S, 588, 58, 36, r, 0) + S.t(588, 116, 'Arteriola', { a: 'middle', c: 'b k' }) + S.t(466, 122, 'Flujo pulmonar', { a: 'middle', c: 'b k' });
      // pasif basamak: venöz basınç → akciğer → atriyum
      const y1 = 168 + 24 * (1 - h), y2 = 226, dip = 254;
      A += `<path d="M400 150 V${dip} H626 V150" style="fill:none;stroke:var(--muted);stroke-width:3"/>` + yol(`M403 ${N(y1)} H474 L552 ${y2} H623 V${dip - 2} H403 Z`, { dolgu: ac('var(--c-basic)', 60) }) + yol(`M403 ${N(y1)} H474 L552 ${y2} H623`, { renk: 'var(--c-basic)', w: 3 });
      const bo = 34 * r; A += yol(`M480 ${dip - 2} L513 ${N(dip - 2 - bo)} L546 ${dip - 2} Z`, { dolgu: KAS, renk: KASK, w: 2 }) + akim(S, [[410, y1 + 12], [474, y1 + 12], [548, y2 + 10], [618, y2 + 10]], t, { duz: 1, n: 5, r: 1.5 + 4.5 * q, hiz: 0.06 + 0.26 * q });
      A += S.t(438, dip + 18, 'Vena cava', { a: 'middle', c: 'k' }) + S.t(590, dip + 18, 'Aurícula', { a: 'middle', c: 'k' }) + cubuk(S, 400, 312, 'Gasto cardiaco', q, 'var(--crit)', 224);
      return s + panel(S, A, 262 + 10);
    },
    metin: (p) => {
      const m = []; if (p.r > 40) m.push('<b>RVP alta.</b> No hay ventrículo que impulse la sangre por el pulmón; el flujo pasivo disminuye.'); if (p.h < 70) m.push('<b>Poco volumen venoso.</b> Se reduce la fuerza que impulsa el flujo pasivo; se tolera mal.'); if (p.c < 60) m.push('<b>Contractilidad débil.</b> Puede haber una sensibilidad excesiva a los depresores del miocardio.');
      return m.length ? `${m.join(' ')} ${K8(946)}` : `<b>Flujo pasivo suficiente.</b> En el libro, la saturación esperada es de al menos el 95%. Observe en el modelo el efecto de subir la RVP o de perder volumen venoso. ${K8(946)}`;
    }
  });

  /* ---------- 16. Elektrofizyoloji ---------- */
  VIZ.kl37e_ep = (el) => SEKIL.sahne(el, {
    baslik: 'Vía accesoria, catéteres de mapeo y ablación', vb: [640, 384], vbDar: [360, 646], hareket: true,
    secenek: { id: 'd', ad: 'Estado', liste: [{ d: 's', ad: 'Ritmo sinusal' }, { d: 'p', ad: 'Inducir con estimulación' }, { d: 'a', ad: 'Ablación' }, { d: 'k', ad: 'Vía cerca del nodo AV' }] },
    param: [{ id: 'k', ad: 'Enfriamiento (relativo)', min: 0, max: 100, adim: 5, deger: 40 }],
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
      s += S.dar ? et(S, ...H(...(yan ? [266, 206] : [170, 212])), 318, 150, 'Vía', { a: 'middle' }) : et(S, ...H(...(yan ? [268, 206] : [172, 214])), X, 226, ['Vía', 'accesoria']) + et(S, ...H(140, 200), X, 296, ['Nodo', 'AV']);
      if (d === 'a') s += S.dar ? S.t(65, 636, 'Radiofrecuencia 300–750 kHz', { c: 'b k', renk: 'crit' }) : S.t(X, 340, '300–750 kHz', { c: 'b k', renk: 'crit' });
      // elektrogram: iki kanal, kayan kâğıt
      const x0 = 400, w = 228, top = 34, vz = 2.7, te = t || 0;
      const atimlar = (tau) => { const sv = d === 'p' ? tau >= 0 : d === 'a' && tau < 5, P = sv ? 0.9 : 1.8; return { P, sv }; };
      const gaus = (x, m, g1) => Math.exp(-(((x - m) / g1) ** 2)), yonlu = (x, m, g1) => ((x - m) / g1) * Math.exp(0.5 - ((x - m) / g1) ** 2);
      const kanal = (c, y, renkk) => { const P = []; for (let i = 0; i <= 190; i++) { const tau = te - vz + (vz * i) / 190, { P: pp, sv } = atimlar(tau), z = ((tau % pp) + pp) % pp, aT = sv ? 0.55 : 0.12, vT = sv ? 0.2 : 0.12 + pr * 1.4; const v = c === 'A' ? 1.5 * yonlu(z, aT, 0.035) : 1.7 * yonlu(z, vT, 0.05) - 0.25 * gaus(z, vT + 0.2, 0.07); P.push([x0 + 4 + ((w - 8) * i) / 190, y - 19 * v]); } return yol(S.d(P), { renk: renkk, w: 2.6 }); };
      let A = S.t(x0, 22, 'Electrograma (esquema)', { c: 'b k' }) + `<rect x="${x0}" y="${top}" width="${w}" height="176" rx="8" style="fill:var(--chip);stroke:var(--muted);stroke-width:1"/>` + yol(`M${x0 + 6} ${top + 88} h${w - 12}`, { renk: 'var(--line)', w: 1.4 }) + kanal('A', top + 50, 'var(--c-basic)') + kanal('V', top + 134, 'var(--crit)') + S.t(x0 + 8, top + 18, 'Aurícula', { c: 'b k', renk: 'basic' }) + S.t(x0 + 8, top + 106, 'Ventrículo', { c: 'b k', renk: 'crit' });
      if (d === 'k') { const u = 60 * (1 + 4 * (pr - 0.2)); A += S.t(x0, 236, p.k > 70 ? 'PR alargado' : 'PR habitual', { c: 'b k', renk: p.k > 70 ? 'warn' : 'ok' }) + `<rect x="${x0}" y="246" width="${N(u)}" height="12" rx="6" style="fill:${p.k > 70 ? UYARI : 'var(--ok)'}"/>`; }
      else A += S.t(x0, 236, svt ? 'La taquicardia por reentrada continúa' : bit ? 'Circuito interrumpido, ritmo sinusal' : 'Sin circuito', { c: 'b k', renk: svt ? 'warn' : 'ok' });
      A += yol(`M${x0} 286 h26`, { renk: 'var(--ink)', w: 5.6 }) + yol(`M${x0} 286 h26`, { renk: 'var(--accent)', w: 3.4 }) + S.t(x0 + 36, 283, ['Catéteres en orejuela dcha., His,', 'ápex del VD', 'y seno coronario'], { c: 'k' });
      return s + panel(S, A, 292);
    },
    metin: (p, t) => p.d === 's' ? `<b>Ritmo sinusal.</b> Se colocan cuatro catéteres por la vena femoral: orejuela auricular derecha, región del His, ápex del ventrículo derecho y seno coronario. ${K8(946)}`
      : p.d === 'p' ? `<b>Arritmia inducida.</b> La estimulación auricular rápida, a veces junto con isoprenalina, inicia el circuito. Como ambos pueden causar una hipotensión importante, se necesita un catéter arterial. ${K8('946–947')}`
        : p.d === 'a' ? (t > 5 ? `<b>Vía interrumpida.</b> La energía de radiofrecuencia es de 300–750 kHz. En las vías izquierdas la tasa de curación es mejor. ${K8(946)}` : `<b>Acceso a la vía izquierda.</b> El catéter pasa a la aurícula izquierda mediante punción transseptal. ${K8(946)}`)
          : p.k > 70 ? `<b>PR alargado.</b> La crioterapia actúa lentamente; se puede interrumpir ante un bloqueo AV transitorio o un alargamiento del PR. Mueva el control deslizante hacia atrás. ${K8(947)}` : `<b>Crioterapia.</b> Se elige si la vía está cerca del nodo AV o si el caso es complejo. Aumente el enfriamiento. ${K8('946–947')}`
  });

  /* ---------- 17. Jeneratör yeri (resim) ---------- */
  VIZ.kl37e_jenerator = (el) => {
    const r = { resim: '../img/klinik/37e-pil-yeri.webp', en: 1024, boy: 683 };
    return SEKIL.cizim(el, {
      baslik: 'Posición del generador del marcapasos en el niño pequeño y en el mayor', giris: `Elija la vista y toque después un número. ${K8(947)}`,
      gorunumler: [
        { ...r, ad: 'Niño pequeño', kirp: [0, 0, 512, 683], noktalar: [
          { x: 313, y: 406, ad: 'Generador en el abdomen superior', metin: `En el niño pequeño el generador se coloca en el abdomen superior. ${K8(947)}` },
          { x: 289, y: 272, ad: 'Electrodo epicárdico', metin: `Si las venas son estrechas o no hay acceso transvenoso al corazón (p. ej., Fontan), el electrodo se coloca en la superficie externa del corazón. ${K8(947)}` }] },
        { ...r, ad: 'Niño mayor y adolescente', kirp: [512, 0, 512, 683], noktalar: [
          { x: 871, y: 147, ad: 'Generador subclavicular', metin: `En el niño mayor y el adolescente el generador se coloca en la región subclavicular. ${K8(947)}` },
          { x: 796, y: 340, ad: 'Electrodo transvenoso', metin: `El electrodo se hace avanzar por la vena hasta el interior del corazón. Si se va a implantar en el laboratorio de cateterismo, la posible necesidad quirúrgica se planifica de antemano. ${K8(947)}` }] }
      ]
    });
  };

  /* ---------- 18. Endokardit: hangi kalp? ---------- */
  const IE = {
    pr: [1, 'Válvula protésica', 'La válvula protésica figura en la lista'], on: [1, 'Shunt BT', 'En la CC cianótica sin reparar, el cortocircuito BT paliativo es un ejemplo de este grupo'], ci: [1, 'Dispositivo de CIV', ''],
    re: [1, 'Fuga en el borde del parche', 'Si hay un defecto residual en el sitio del parche o del dispositivo, o junto a él, se mantiene en la lista'], na: [1, 'Fuga valvular en el injerto', 'El receptor de un trasplante cardiaco que desarrolla valvulopatía figura en la lista'], no: [0, '', 'El corazón sin enfermedad estructural no figura en la lista']
  };
  VIZ.kl37e_ieyer = (el) => SEKIL.sahne(el, {
    baslik: 'Corazones de la lista de profilaxis de la endocarditis', vb: [640, 372], vbDar: [360, 480], hareket: true,
    secenek: { id: 'd', ad: 'Corazón', liste: [{ d: 'pr', ad: 'Válvula protésica' }, { d: 'on', ad: 'CC cianótica (shunt BT)' }, { d: 'ci', ad: 'Reparación total con dispositivo' }, { d: 're', ad: 'Parche + defecto residual' }, { d: 'na', ad: 'Trasplante + valvulopatía' }, { d: 'no', ad: 'Corazón normal' }] },
    param: [{ id: 'ay', ad: 'Tras la reparación', min: 0, max: 12, adim: 0.5, deger: 3, birim: 'meses' }],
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
      if (yer) { const u = H(yer[0], d === 're' ? 259 : yer[1]); s += S.dar ? '' : et(S, u[0], u[1], 336, d === 'on' ? 24 : 250, IE[d][1].length > 12 ? (d === 're' ? ['Fuga en el borde', 'del parche'] : d === 'na' ? ['Válvula con', 'fuga'] : IE[d][1]) : IE[d][1]); }
      // kalkan: listede / değil
      const bx = S.dar ? 92 : 540, by = S.dar ? 318 : 34, kk = S.dar ? 0.62 : 1, c = var1 ? 'var(--ok)' : 'var(--muted)';
      s += g(bx - 46 * kk, by, kk, yol('M46 0 C62 12 78 16 92 16 C92 62 80 92 46 110 C12 92 0 62 0 16 C14 16 30 12 46 0 Z', { dolgu: `color-mix(in srgb, ${c} 26%, var(--paper))`, renk: c, w: 5 }) + (var1 ? yol('M24 54 L41 72 L70 36', { renk: c, w: 9 }) : yol('M28 38 L64 74 M64 38 L28 74', { renk: c, w: 8 })));
      s += S.t(S.dar ? 136 : bx, S.dar ? by + 40 : by + 136, var1 ? 'En la lista' : 'Fuera de lista', { a: S.dar ? 'start' : 'middle', c: 'b', renk: var1 ? 'ok' : 'muted' });
      if (d === 'ci') { const rx = S.dar ? 24 : 452, rw = S.dar ? 312 : 172, ry = S.dar ? 420 : 226; const X = (m) => rx + (rw * m) / 12; s += `<rect x="${rx}" y="${ry}" width="${rw / 2}" height="20" rx="4" style="fill:var(--ok);opacity:.45"/><rect x="${rx}" y="${ry}" width="${rw}" height="20" rx="4" style="fill:none;stroke:var(--ink);stroke-width:1.8"/>` + Array.from({ length: 13 }, (_, i) => yol(`M${N(X(i))} ${ry + 20} v${i % 6 ? 5 : 10}`, { renk: 'var(--ink)', w: 1.6 })).join('') + [0, 6, 12].map((m) => S.t(X(m), ry + 46, m === 12 ? '12 meses' : String(m), { a: 'middle', c: 'b k' })).join('') + yol(`M${N(X(p.ay))} ${ry + 18} V${ry - 6}`, { renk: CIHAZ, w: 4 }) + `<circle cx="${N(X(p.ay))}" cy="${ry - 8}" r="6.5" style="fill:${CIHAZ};stroke:var(--paper);stroke-width:2"/>`; }
      return s;
    },
    metin: (p) => {
      if (p.d === 'ci') return p.ay < 6 ? `<b>Primeros 6 meses: en la lista.</b> Tras una reparación completa con material protésico o dispositivo, se recomienda la profilaxis durante los primeros 6 meses. ${K8(948)}` : `<b>Pasados los primeros 6 meses: no está en la lista.</b> Al no haber tampoco defecto residual, no entra en la lista de 2008. ${K8(948)}`;
      return `<b>${IE[p.d][0] ? 'En la lista' : 'Fuera de lista'}.</b> ${IE[p.d][2]}. ${K8(948)}`;
    }
  });

  /* ---------- 19. Kardiyak MRG ---------- */
  VIZ.kl37e_mrg = (el) => SEKIL.sahne(el, {
    baslik: 'Nitidez de la imagen de RM cardiaca y respiración', vb: [640, 356], vbDar: [360, 580], hareket: true, sure: 12,
    secenek: { id: 'd', ad: 'Método', liste: [{ d: 's', ad: 'Respiración libre, toma única' }, { d: 'n', ad: 'Apnea' }, { d: 'p', ad: 'Protocolo de respiración libre' }] },
    ciz: (S, t, p) => {
      const d = p.d, tt = Math.min(t, 12), u = d === 'n' ? sinir(tt / 7) : sinir(tt / 11), gr = (v) => `color-mix(in srgb, white ${v}%, black)`;
      const x0 = S.dar ? 12 : 10, y0 = S.dar ? 30 : 40, w = S.dar ? 336 : 300, h = S.dar ? 150 : 190, sol = (z) => (d === 'n' ? (z < 0.12 ? 0.5 - 0.5 * Math.cos((2 * Math.PI * z) / 0.12) : z > 0.9 ? 0.5 - 0.5 * Math.cos((2 * Math.PI * (z - 0.9)) / 0.1) : 0.02) : Math.pow(0.5 - 0.5 * Math.cos(2 * Math.PI * z * 5), 1.6));
      const Yy = (v) => y0 + h - 34 - (h - 66) * v, P = Array.from({ length: 161 }, (_, i) => [x0 + 8 + ((w - 16) * i) / 160, Yy(sol(i / 160))]);
      let s = S.t(x0, y0 - 12, 'Respiración y toma de datos', { c: 'b k' }) + `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="10" style="fill:var(--chip);stroke:var(--muted);stroke-width:1"/>`;
      const n = d === 'p' ? 40 : d === 'n' ? 26 : 12; let sec = 0;
      for (let i = 0; i < n; i++) { const z = d === 'n' ? 0.15 + (0.72 * i) / (n - 1) : d === 's' ? 0.3 + (0.34 * i) / (n - 1) : 0.02 + (0.96 * i) / (n - 1); if (z > u && d !== 's') continue; const iyi = d === 'n' || (d === 'p' && sol(z) < 0.22); if (iyi) sec++; const x = x0 + 8 + (w - 16) * z; s += yol(`M${N(x)} ${y0 + 12} V${y0 + h - 14}`, { renk: iyi ? CIHAZ : 'var(--muted)', w: iyi ? 3.4 : 2, op: iyi ? 0.95 : 0.5 }); }
      s += yol(S.d(P), { renk: 'var(--c-basic)', w: 3.4 }) + (d === 's' ? '' : `<circle cx="${N(x0 + 8 + (w - 16) * u)}" cy="${N(Yy(sol(u)))}" r="6" style="fill:var(--c-basic);stroke:var(--paper);stroke-width:2"/>`);
      if (d === 'n') { const a = x0 + 8 + (w - 16) * 0.14, b = x0 + 8 + (w - 16) * 0.88, y = y0 + h + 12; s += yol(`M${N(a)} ${y - 6} V${y + 6} M${N(a)} ${y} H${N(b)} M${N(b)} ${y - 6} V${y + 6}`, { renk: 'var(--ink)', w: 2.4 }) + S.t((a + b) / 2, y + 24, 'La apnea puede durar &gt; 1 min', { a: 'middle', c: 'b k' }); }
      else s += S.t(x0 + 4, y0 + h + 24, d === 's' ? 'Una sola adquisición, datos de todas las fases de la respiración' : 'El algoritmo selecciona los datos adecuados', { c: 'b k', renk: d === 'p' ? 'accent' : 'ink' });
      // kısa eksen kesit
      const net = d === 'n' ? sinir(sec / 22) : d === 'p' ? sinir(sec / 12) : 0.05, cx = S.dar ? 180 : 478, cy = S.dar ? 392 : 178, R = S.dar ? 142 : 146, ny = d === 'n' ? 0 : 1;
      const kesit = (dy, op) => `<g transform="translate(${cx} ${N(cy + dy)})" style="opacity:${op}">` + yol('M-118 -20 C-120 -84 -60 -112 4 -112 C76 -112 122 -74 118 -10 C114 60 74 104 0 106 C-70 106 -114 56 -118 -20 Z', { dolgu: gr(30), renk: gr(62), w: 8 })
        + yol('M-104 -30 C-100 -78 -62 -98 -40 -94 C-30 -60 -50 -10 -92 24 C-102 6 -106 -12 -104 -30 Z M62 -78 C92 -62 106 -28 102 8 C92 30 80 36 72 22 C84 -14 80 -50 62 -78 Z', { dolgu: gr(9) })
        + yol('M-112 30 C-70 20 -20 62 40 58 C66 56 84 46 98 36 C84 74 46 98 0 98 C-54 98 -96 74 -112 30 Z', { dolgu: gr(46) })
        + yol('M-18 -56 C-62 -54 -74 -14 -58 22 C-46 46 -20 52 -4 48 C-26 22 -30 -24 -8 -52 Z', { dolgu: gr(88), renk: gr(40), w: 6 }) + `<circle cx="26" cy="-4" r="50" style="fill:${gr(42)};stroke:${gr(24)};stroke-width:2"/><circle cx="26" cy="-4" r="29" style="fill:${gr(92)}"/><ellipse cx="9" cy="10" rx="7" ry="6" style="fill:${gr(46)}"/><ellipse cx="42" cy="9" rx="7" ry="6" style="fill:${gr(46)}"/><circle cx="66" cy="76" r="11" style="fill:${gr(88)};stroke:${gr(30)};stroke-width:2"/>` + '</g>';
      const bl = 3.4 * (1 - net), id = `kl37e-bulanik-${d}`;
      s += `<defs><filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${N(bl)}"/></filter><clipPath id="kl37e-kadraj"><rect x="${cx - R}" y="${cy - 134}" width="${2 * R}" height="268" rx="10"/></clipPath></defs><rect x="${cx - R}" y="${cy - 134}" width="${2 * R}" height="268" rx="10" style="fill:${gr(4)};stroke:var(--muted);stroke-width:2"/>`;
      const kay = 17 * (1 - net) * ny; s += `<g clip-path="url(#kl37e-kadraj)"><g${bl > 0.25 ? ` filter="url(#${id})"` : ''}>` + kesit(0, 1) + (kay > 1.5 ? kesit(kay, 0.45) + kesit(-kay, 0.4) : '') + '</g></g>';
      s += S.t(cx, cy - 144, 'Corte de eje corto', { a: 'middle', c: 'b k' }) + S.t(cx, cy + 156, net > 0.9 ? 'Imagen nítida' : d === 's' ? 'Artefacto respiratorio' : 'Adquiriendo datos', { a: 'middle', c: 'b k', renk: net > 0.9 ? 'ok' : d === 's' ? 'warn' : 'ink' });
      return s;
    },
    metin: (p) => p.d === 's' ? `<b>La respiración produce artefactos.</b> El corazón cambia de sitio en cada respiración; los contornos se superponen. ${K8(948)}`
      : p.d === 'n' ? `<b>Apnea.</b> Puede superar el minuto y exigir preoxigenación; suele requerir anestesia general con intubación. ${K8(948)}`
        : `<b>Muchas imágenes y un algoritmo.</b> Se eliminan los artefactos respiratorios y disminuye la necesidad de anestesia general. ${K8(948)}`
  });
})();
