/* Ders 37a: Pediatrik kalp fizyolojisi, KKH, sendromlar ve evreli tek ventrikül palyasyonu
   Bütün kalp sahneleri aynı koronal kesiti (kalp()) kullanır: hastanın sağı resmin solundadır. */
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
    neo: [[104, 230], [97, 190], [98, 158], [112, 128], [121, 92], [122, 62], [138, 30], [175, 14]], cao: [[206, 205], [208, 190], [200, 160], [172, 138], [121, 112]],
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
    const pv = o.pv ?? 1, av = o.av ?? 1; let s = '';
    // arkadaki damarlar
    s += boru(S, Y.pv3, 13, u.pven ?? 1) + boru(S, Y.pv1, 13, u.pven ?? 1) + boru(S, Y.pv2, 13, u.pven ?? 1);
    s += boru(S, Y.rpa, o.paDal || 16, u.pa) + boru(S, Y.lpa, o.paDal || 16, u.pa);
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
    else {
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
      s += boru(S, Y.ark, aoW < 18 ? 20 : 24, u.ao) + boru(S, Y.ao, aoW, u.ao);
      if (av === 0) s += tik(206, 214); else s += yol(`M${N(206 - aoW / 2)} 206 L${N(206 - aoW * (0.46 - 0.4 * (1 - av)))} 192 M${N(206 + aoW / 2)} 206 L${N(206 + aoW * (0.46 - 0.4 * (1 - av)))} 192`, { renk: 'var(--ink)', w: av < 1 ? 5 : 2.4 });
      s += boru(S, Y.pa, pv < 1 && pv > 0 ? paW * 0.7 : paW, u.pa) + (pv === 0 ? tik(103, 214) : yol(`M${N(101 - paW / 2)} 206 L${N(101 - paW * (0.46 - 0.4 * (1 - pv)))} 190 M${N(101 + paW / 2)} 206 L${N(101 + paW * (0.46 - 0.4 * (1 - pv)))} 190`, { renk: 'var(--ink)', w: pv < 1 ? 5 : 2.4 }));
    }
    // duktus
    if (o.duk != null) s += boru(S, Y.duk, 3 + 13 * o.duk, o.dukYon < 0 ? u.ao : u.pa, { duvar: 'var(--accent)', et: 7 }) + (o.dukYon ? akim(S, o.dukYon < 0 ? [...Y.duk].reverse() : Y.duk, t, { n: 3, r: 2 + 3.4 * o.duk, hiz: 0.5 }) : '');
    // evreli cerrahi bağlantılar
    if (bz === 'norwood') s += boru(S, [[135, 2], [104, 22], [92, 56], [90, 92]], 9, u.ao, { duvar: 'var(--accent)', et: 7 }) + akim(S, [[135, 2], [104, 22], [92, 56], [90, 92]], t, { n: 3, r: 3.4, hiz: 0.4 });
    if (bz === 'glenn' || bz === 'fontan') s += yol('M42 119 Q56 113 72 115', { renk: KASK, w: 8 }) + boru(S, [[56, -14], [56, 40], [57, 100]], 20, u.sv, { duvar: 'var(--accent)', et: 7 }) + akim(S, [[56, -14], [56, 40], [57, 100]], t, { n: 2 });
    else s += boru(S, Y.svc, 20, u.sv) + akim(S, Y.svc, t, { n: 3 });
    if (bz === 'fontan') {
      const F = [[10, 366], [4, 290], [-2, 210], [2, 150], [34, 102]];
      s += boru(S, F, 19, u.sv, { duvar: 'var(--accent)', et: 7 }) + akim(S, F, t, { n: 5 });
    } else s += akim(S, Y.ivc, t, { n: 3 });
    // koronerler
    if (o.koroner != null || (bz && bz !== 'dogus')) [Y.cor1, Y.cor2, Y.cor3].forEach((c) => { s += yol(S.d(egri(c)), { renk: koyu(kan(u.ao), 70), w: 5, op: 0.25 + 0.75 * (o.koroner ?? 1) }) + yol(S.d(egri(c)), { renk: ac(kan(u.ao), 88), w: 1 + 2.4 * (o.koroner ?? 1), op: 0.25 + 0.75 * (o.koroner ?? 1) }); });
    // kalp içi ve büyük damar akımı
    if (o.tv !== 0 && pv !== 0) s += akim(S, Y.rarv, t, { n: 2 });
    if (o.mv !== 0) s += akim(S, Y.lalv, t, { n: 2 });
    const qp = o.qp ?? 1, qs = o.qs ?? 1;
    if (bz && bz !== 'dogus') s += akim(S, Y.neo, t, { n: 4 }) + akim(S, [...Y.cao].reverse(), t, { n: 2, r: 2.4 }) + akim(S, Y.ark, t, { n: 3 });
    else {
      if (pv > 0) s += akim(S, Y.pa, t, { n: 3, r: 2.5 + 2.5 * qp });
      if (av > 0) s += akim(S, Y.ao, t, { n: 4, r: aoW < 18 ? 3 : 5 }) + akim(S, Y.ark, t, { n: 3 });
      else if (o.retro) s += akim(S, [[298, 64], [275, 30], [225, 13], [188, 12], [160, 19]], t, { n: 3, r: 2 + 2.5 * qs }) + akim(S, [...Y.ao.slice(1)].reverse(), t, { n: 3, r: 1.5 + 1.5 * qs, hiz: 0.25 });
    }
    // Norwood ve kavopulmoner bağlantılarda kan sağ daldan her iki akciğere dağılır.
    const giris = { norwood: [90, 94], glenn: [56, 98], fontan: [45, 99] }[bz];
    const sola = giris ? [giris, ...Y.rpa.filter(([x]) => x > giris[0]).reverse(), ...Y.lpa.slice(1)] : Y.lpa;
    const saga = giris ? [giris, ...Y.rpa.filter(([x]) => x < giris[0])] : Y.rpa;
    s += akim(S, Y.inen, t, { n: 4, r: 2 + 3 * qs, q: qs }) + akim(S, sola, t, { n: giris ? 5 : 2, r: 1.5 + 3 * qp, q: qp }) + akim(S, saga, t, { n: giris ? 2 : 3, r: 1.5 + 3 * qp, q: qp });
    if (o.asd || (o.fo && Math.abs(o.fo) > 0.15)) { const y = (o.asd || o.fo) < 0 ? [...Y.fo].reverse() : Y.fo; s += akim(S, y, t, { n: 3, r: o.asd ? 5 : 2.5 + 2.5 * Math.abs(o.fo), hiz: 0.5 }); }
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
    kutu = document.createElement('div'); kutu.className = 'seg kl37a-ek'; kutu.setAttribute('role', 'group'); kutu.setAttribute('aria-label', ek.ad);
    kutu.innerHTML = ek.liste.map(([d, ad], i) => `<button type="button" data-x="${d}" aria-pressed="${i === 0}">${ad}</button>`).join('');
    el.querySelector('.sk-ust').appendChild(kutu);
    if (ek.goster) kutu.hidden = !ek.goster({ [cfg.secenek.id]: cfg.secenek.liste[0].d });
    kutu.addEventListener('click', (e) => { const b = e.target.closest('[data-x]'); if (!b) return; v = b.dataset.x; kutu.querySelectorAll('button').forEach((z) => z.setAttribute('aria-pressed', z === b)); const a = el.querySelector('[data-s][aria-pressed="true"]'); if (a) a.click(); });
    return son;
  }

  /* ---------- 1. KPB devresi ve hemodilüsyon ---------- */
  VIZ.kl37a_devre = (el) => SEKIL.sahne(el, {
    baslik: 'El mismo circuito de CEC en el neonato y el adulto', vb: [640, 390], vbDar: [360, 590], hareket: true,
    secenek: { id: 'h', ad: 'Paciente', liste: [{ d: 'y', ad: 'Neonato' }, { d: 'e', ad: 'Adulto' }] },
    ciz: (S, t, p) => {
      const yd = p.h === 'y', hk = yd ? 34 : 186, pr = 52, son = hk / (hk + pr), u = S.clamp(t / 5, 0, 1);
      const PR = 'color-mix(in srgb, var(--warn) 16%, var(--paper))';
      const kar = (c) => `color-mix(in srgb, var(--crit) ${Math.round(c * 88)}%, ${PR})`;
      const cDev = kar(son * u), cHas = kar(S.lerp(1, son, u)); let s = '';
      const hat = (P) => yol(S.d(P), { renk: 'var(--muted)', w: 15 }) + yol(S.d(P), { renk: cDev, w: 10 });
      // ana devre (grup içinde)
      const top = 272 - hk;
      let d = hat([[106, 258], [160, 258], [160, 44], [250, 44], [250, 66]]) + hat([[250, 140], [250, 238], [300, 238]]) + hat([[356, 238], [430, 238], [430, 214]]) + hat([[430, 92], [430, 16], [73, 16], [73, top + 6]]);
      // kan hacmi silindiri (hasta)
      d += `<rect x="38" y="${top}" width="70" height="${hk}" rx="6" style="fill:${cHas}"/>` + `<ellipse cx="73" cy="${top}" rx="35" ry="7" style="fill:${cHas};stroke:${koyu('var(--crit)', 50)};stroke-width:1.6"/>` + yol('M38 60 V266 Q38 276 48 276 H98 Q108 276 108 266 V60', { renk: 'var(--muted)', w: 2.6 }) + [100, 140, 180, 220].map((y) => yol(`M38 ${y} h9`, { renk: 'var(--muted)', w: 1.6 })).join('');
      // venöz rezervuar
      d += yol('M212 60 H288 L278 128 Q250 146 222 128 Z', { dolgu: 'var(--chip)', renk: 'var(--muted)', w: 2.4 }) + yol('M216 84 H284 L277 127 Q250 143 223 127 Z', { dolgu: cDev }) + yol('M236 62 V116 M264 62 V116', { renk: 'var(--muted)', w: 1.4, kesik: '3 3', op: 0.7 });
      d += pompa(328, 238, 26, t, cDev);
      // oksijenatör: içi boş lif demeti
      d += `<rect x="398" y="92" width="64" height="122" rx="12" style="fill:${cDev};stroke:var(--muted);stroke-width:2.6"/>` + Array.from({ length: 8 }, (_, i) => yol(`M${405 + i * 7} 104 V202`, { renk: 'var(--paper)', w: 2.4, op: 0.75 })).join('') + yol('M398 106 H462 M398 200 H462', { renk: 'var(--muted)', w: 2 }) + yol('M462 190 h22 M462 116 h22', { renk: 'var(--ok)', w: 5 });
      const V = [[160, 258], [160, 44], [250, 44]], A = [[430, 92], [430, 16], [73, 16], [73, top]];
      d += akim(S, V, t, { duz: 1, n: 5, r: 4, hiz: 0.22, renk: 'var(--ink)', op: 0.6 }) + akim(S, A, t, { duz: 1, n: 6, r: 4, hiz: 0.16, renk: 'var(--ink)', op: 0.6 });
      const k = S.dar ? 0.74 : 1, H = S.dar ? HY(-18, 8, 0.74) : HY(0, 0, 1); s += g(H(0, 0)[0], H(0, 0)[1], k, d);
      const L = (x, y, yz, o) => S.t(...H(x, y), yz, { c: 'b k', ...o });
      s += L(250, S.dar ? 168 : 166, 'Reservorio', { a: 'middle' }) + L(328, S.dar ? 296 : 290, 'Bomba', { a: 'middle' }) + L(432, S.dar ? 252 : 258, 'Oxigenador', { a: 'middle' }) + L(73, S.dar ? 298 : 296, 'Volumen sanguíneo', { a: 'middle' });
      // aynı ölçekte kan + prime sütunu
      const bx = S.dar ? 34 : 524, by = S.dar ? 466 : 272, gen = 46, so = S.dar ? 0.78 : 1, kh = hk * so, ph = pr * so;
      s += `<rect x="${bx}" y="${by - kh}" width="${gen}" height="${kh}" rx="3" style="fill:var(--crit)"/><rect x="${bx}" y="${by - kh - ph}" width="${gen}" height="${ph}" rx="3" style="fill:${PR};stroke:var(--warn);stroke-width:1.6"/>` + yol(`M${bx - 8} ${by} h${gen + 16}`, { renk: 'var(--ink)', w: 2 });
      s += S.t(bx + gen + 10, by - kh - ph / 2 + 5, 'Cebado', { c: 'b k' }) + S.t(bx + gen + 10, by - kh / 2 + 5, 'Sangre', { c: 'b k', renk: 'crit' });
      if (S.dar) s += `<rect x="190" y="300" width="60" height="60" rx="10" style="fill:${kar(1)}"/><rect x="190" y="394" width="60" height="60" rx="10" style="fill:${cHas}"/>` + S.t(262, 335, 'Antes', { c: 'b k' }) + S.t(262, 429, 'Tras mezclar', { c: 'b k' }) + yol('M220 366 V386 M213 379 L220 387 L227 379', { renk: 'var(--ink)', w: 2.4 });
      // yabancı yüzey: boru kesitinde kan elemanları
      const ty = S.dar ? 492 : 310, x1 = S.dar ? 14 : 40, x2 = S.dar ? 346 : 600, th = 46;
      s += `<rect x="${x1}" y="${ty}" width="${x2 - x1}" height="${th}" style="fill:${kar(0.25 + 0.4 * son)}"/>` + yol(`M${x1} ${ty} H${x2} M${x1} ${ty + th} H${x2}`, { renk: 'var(--muted)', w: 7, uc: 'butt' });
      const n = S.dar ? 12 : 20;
      for (let i = 0; i < n; i++) {
        const q = ((i / n + (t || 0) * 0.05) % 1), x = S.lerp(x1 + 8, x2 - 8, q), kn = yd ? i % 5 !== 2 : i % 6 === 0, y = kn ? (i % 2 ? ty + 11 : ty + th - 11) : ty + th / 2 + ((i * 7) % 9) - 4;
        if (kn) { const r = 9 + 2 * Math.sin((t || 0) * 5 + i); for (let a = 0; a < 6; a++) s += yol(`M${N(x + Math.cos(a * 1.05) * 8)} ${N(y + Math.sin(a * 1.05) * 8)} L${N(x + Math.cos(a * 1.05) * r * 1.3)} ${N(y + Math.sin(a * 1.05) * r * 1.3)}`, { renk: 'var(--warn)', w: 2 }); }
        s += `<ellipse cx="${N(x)}" cy="${N(y)}" rx="7.5" ry="5" style="fill:var(--crit);stroke:${koyu('var(--crit)', 55)};stroke-width:1.2"/><ellipse cx="${N(x)}" cy="${N(y)}" rx="3" ry="1.8" style="fill:${koyu('var(--crit)', 70)};opacity:.6"/>`;
      }
      s += S.t((x1 + x2) / 2, ty + th + (S.dar ? 22 : 20), S.dar ? 'Elementos sanguíneos en contacto con una superficie no endotelial' : 'Elementos sanguíneos en contacto con la superficie no endotelial del circuito', { a: 'middle', c: 'k' });
      return s;
    },
    metin: (p) => p.h === 'y'
      ? `<b>Neonato.</b> La relación entre el volumen de cebado y el volumen sanguíneo es alta: la hemodilución es profunda y el contacto con la superficie extraña, mayor ${K8(902)}. A una hemodilución superior al 50% del volumen de líquido extracelular se pueden sumar 18 °C y hasta 1 h de parada circulatoria ${K8(900)}.`
      : `<b>Adulto.</b> El mismo circuito es pequeño en relación con el volumen sanguíneo del paciente; la hemodilución y la superficie del circuito por superficie corporal son menores ${K8(902)}.`
  });

  /* ---------- 2. Geçiş dolaşımı ---------- */
  VIZ.kl37a_gecis = (el) => sahne2(el, {
    baslik: 'Flujo por el foramen oval y el ductus al cambiar la RVP y la RVS', vb: [640, 368], vbDar: [360, 612], hareket: true,
    secenek: { id: 'd', ad: 'Situación', liste: [{ d: 's', ad: 'Circulación transicional' }, { d: 'a', ad: 'Atresia pulmonar' }, { d: 'k', ad: 'Atresia, ductus cerrándose' }] },
    param: [{ id: 'pvr', ad: 'RVP (relativa)', min: 1, max: 5, adim: 0.5, deger: 1.5, birim: '/ 5' }, { id: 'svr', ad: 'RVS (relativa)', min: 1, max: 5, adim: 0.5, deger: 3.5, birim: '/ 5' }],
    ciz: (S, t, p) => {
      const sg = p.d === 's', pge = p.ek === 'v', fo = sg ? S.clamp((p.pvr - 2) / 3, 0, 1) : 0.8, ters = sg && p.pvr > p.svr, fark = S.clamp((p.pvr - p.svr) / 3, 0, 1);
      const duk = sg ? 0.45 : p.d === 'a' || pge ? 0.9 : 0.06, qp = sg ? S.clamp(1.15 - p.pvr * 0.17, 0.2, 1) : duk * S.clamp(1.15 - p.pvr * 0.14, 0.4, 1);
      const la = sg ? 1 - 0.45 * fo : S.lerp(0.12, 0.55, qp), inen = ters ? la - 0.15 - 0.35 * fark : la;
      const u = sg ? { la, lv: la, ao: la, inen } : { la, lv: la, ao: la, pa: la, pven: 1 };
      const k = S.dar ? 0.76 : 0.9, ox = S.dar ? 42 : 22, oy = S.dar ? 14 : 16, H = HY(ox, oy, k);
      let s = g(ox, oy, k, kalp(S, t, { u, fo, duk, dukYon: sg ? (ters ? 1 : 0) : -1, pv: sg ? 1 : 0, rv: sg ? 1 + 0.08 * fo : 0.62, hr: sg ? 7 + p.pvr * 1.5 : 13, ra: 1 + 0.1 * fo, qp, qs: 1 }));
      s += S.t(...H(95, 262), 'VD', { a: 'middle', c: 'b k' }) + S.t(...H(214, 285), 'VI', { a: 'middle', c: 'b k' }) + S.t(...H(54, 178), 'AD', { a: 'middle', c: 'b k' }) + S.t(...H(252, 192), 'AI', { a: 'middle', c: 'b k' });
      const [fx, fy] = H(150, 168), [dx, dy] = H(237, 54);
      s += S.dar ? et(S, dx, dy, 300, 22, 'Ductus', { a: 'middle', alt: 0 }) + et(S, fx, fy, ...H(160, 372), '', {}) + S.t(...H(160, 392), 'Foramen oval', { a: 'middle', c: 'b k' })
        : et(S, dx, dy, 330, 22, 'Ductus') + et(S, fx, fy, 338, 226, ['Foramen', 'oval']);
      // sağ panel: akciğer, arteriyol, direnç karşılaştırması
      const px = S.dar ? -392 : 0, py = S.dar ? 322 : 0;
      let q = akciger(S, 412, 18, 0.92, sg ? 0 : la, qp) + S.t(508, 166, 'Flujo pulmonar', { a: 'middle', c: 'b k' });
      const kk = (p.pvr - 1) / 4;
      q += arteriyol(S, 448, 226, 34, kk, sg ? 0 : la) + S.t(448, 280, 'Arteriola', { a: 'middle', c: 'k' });
      const bar = (y, ad, v, c) => S.t(500, y - 8, ad, { c: 'b k' }) + `<rect x="500" y="${y}" width="120" height="14" rx="7" style="fill:var(--chip);stroke:var(--line)"/><rect x="500" y="${y}" width="${N(24 * v)}" height="14" rx="7" style="fill:${c}"/>`;
      q += bar(208, 'RVP', p.pvr, 'var(--c-basic)') + bar(252, 'RVS', p.svr, 'var(--crit)');
      if (!S.dar) q += yatak(S, 620, 420, 324, 34, inen, 0, 0.85, t) + S.t(520, 362, 'Lecho sistémico', { a: 'middle', c: 'k' });
      return s + `<g transform="translate(${px} ${py})">${q}</g>`;
    },
    metin: (p) => {
      if (p.d === 'a') return `<b>Atresia pulmonar.</b> La salida del ventrículo derecho está cerrada; el pulmón recibe sangre de la aorta a través del ductus. Si no hay colaterales, esta es la fuente principal de flujo pulmonar ${K8(900)}.`;
      if (p.d === 'k') return p.ek === 'v' ? `<b>Prostaglandina E1.</b> El ductus se mantiene abierto y el flujo pulmonar puede preservarse ${K8(900)}.` : `<b>El ductus se cierra.</b> Sin colaterales se pierde la fuente principal de flujo pulmonar: hipoxemia y muerte. Pulse el botón «Dar PGE1» ${K8(900)}.`;
      const fo = p.pvr > 2.4, d = p.pvr > p.svr;
      if (d) return `<b>La RVP superó a la RVS.</b> El flujo en el ductus se invirtió de derecha a izquierda${fo ? '; por el foramen oval también pasa sangre desaturada' : ''}. La hipoxemia se agrava ${K8(902)}.`;
      if (fo) return `<b>La RVP sube.</b> En el modelo, la hipertensión del ventrículo derecho reduce su distensibilidad y se inicia flujo de derecha a izquierda por el foramen oval. El flujo por el ductus aún no se ha invertido (RVP ≤ RVS). La hipoxemia y la acidosis aumentan la RVP ${K8(902)}.`;
      return `<b>RVP baja.</b> No hay flujo de derecha a izquierda por ninguna de las dos vías. Eleve la RVP con el control deslizante: la hipoxemia y la acidosis también lo hacen ${K8(902)}.`;
    }
  }, { ad: 'Prostaglandina E1', liste: [['y', 'Sin PGE1'], ['v', 'Dar PGE1']], goster: (p) => p.d === 'k' });

  /* ---------- 3. Dolum basıncı – atım hacmi ---------- */
  const yum = (a, b, t) => -t * Math.log(Math.exp(-a / t) + Math.exp(-b / t));
  const yd = (x) => yum(8 + 7.6 * x, 62 + 0.45 * x, 3.2), er = (x) => yum(6 + 6.3 * x, 92 + 0.3 * x, 4);
  VIZ.kl37a_dolum = (el) => SEKIL.grafik(el, {
    baslik: 'Presión de llenado izquierda y volumen sistólico en el neonato', vb: [640, 360], vbDar: [380, 430],
    x: { min: 0, max: 16, ad: 'P. de llenado izq. (mm Hg)', adimlar: [0, 1, 7, 10, 15] }, y: { min: 0, max: 118, ad: 'VS (relativo)', adimlar: [] },
    param: [{ id: 'd', ad: 'Presión de llenado', min: 1, max: 15, adim: 0.5, deger: 5, birim: 'mm Hg' }, { id: 'h', ad: 'FC (relativa)', min: 1, max: 3, adim: 0.5, deger: 2, birim: '/ 3' }],
    bolgeler: () => [{ x1: 1, x2: 7, renk: 'basic-soft', ad: 'Precarga eficaz' }, { x1: 7, x2: 10, renk: 'accent-soft', ad: 'Inflexión' }, { x1: 10, x2: 16, renk: 'chip', ad: 'GC según la FC' }],
    egriler: [{ f: er, renk: 'muted', kesik: true, w: 2.2 }, { f: yd, renk: 'accent', w: 4 }],
    noktalar: (p) => [{ x: p.d, y: yd(p.d) }],
    ek: (S, p, X, Y) => {
      const sv = yd(p.d), dar = S.dar, cx = X(dar ? 11.4 : 11.2), cy = Y(dar ? 23 : 25), r = (dar ? 11 : 15) + sv * (dar ? 0.18 : 0.24);
      const debi = (sv * p.h) / 210, bx = X(dar ? 14.4 : 14), by = Y(4), bh = dar ? 108 : 112;
      let s = S.t(X(dar ? 3.4 : 5.2), Y(dar ? 84 : 82), 'Neonato', { a: 'middle', c: 'b k', renk: 'accent' }) + S.t(X(12.4), Y(99), 'Adulto (esquema)', { a: 'middle', c: 'b k m' });
      s += `<circle cx="${N(cx)}" cy="${N(cy)}" r="${N(r + 8)}" style="fill:${KAS};stroke:${KASK};stroke-width:2"/><circle cx="${N(cx)}" cy="${N(cy)}" r="${N(r)}" style="fill:${ac('var(--crit)', 78)};stroke:${KASK};stroke-width:1.5"/>` + [0.7, 2.4].map((a) => `<circle cx="${N(cx + Math.cos(a) * r * 0.78)}" cy="${N(cy + Math.sin(a) * r * 0.78)}" r="4.5" style="fill:${KAS}"/>`).join('');
      s += S.t(cx, cy + 5, 'VI', { a: 'middle', c: 'b k' });
      s += olcer(S, bx, by - bh, 24, bh, S.clamp(debi, 0.04, 1), 'var(--crit)') + S.t(bx + 12, by - bh - 8, 'GC', { a: 'middle', c: 'b k' });
      return s;
    },
    okuma: (p) => (p.d <= 7 ? `<b>${String(p.d).replace('.', ',')} mm Hg: sensible a la precarga.</b> Aumentar la precarga puede aumentar el volumen sistólico ${K8(901)}.` : p.d <= 10 ? `<b>${String(p.d).replace('.', ',')} mm Hg: inflexión.</b> El beneficio del volumen adicional disminuye ${K8(901)}.` : `<b>${String(p.d).replace('.', ',')} mm Hg: meseta.</b> El volumen sistólico aumenta muy poco; el gasto cardiaco depende sobre todo de la frecuencia cardiaca ${K8(901)}.`) + ` La columna muestra el gasto relativo (volumen sistólico × frecuencia) ${K8(901)}.`
  });

  /* ---------- 4. Prematüre bebek (resim) ---------- */
  VIZ.kl37a_prematur = (el) => SEKIL.cizim(el, {
    baslik: 'Órganos vulnerables en el prematuro', giris: `Pulse un número o un nombre: la cardiopatía supone una carga adicional para los órganos con menor reserva funcional ${K8('902–903')}.`,
    gorunumler: [{ ad: 'Prematuro', resim: '../img/klinik/37a-prematur.webp', en: 1024, boy: 1024, noktalar: [
      { x: 505, y: 87, ad: 'Cerebro (proyección frontal)', metin: `La autorregulación es débil; la pérdida de sangre altera la perfusión cerebral antes de que aparezcan otros signos de hipovolemia ${K8(902)}. Existe riesgo de hemorragia intraventricular; evite las fluctuaciones hemodinámicas ${K8('902–903')}.` },
      { x: 454, y: 162, ad: 'Ojo derecho y riesgo retiniano', metin: `Las concentraciones altas de oxígeno contribuye a la retinopatía; evite las fluctuaciones de la saturación ${K8('902–903')}.` },
      { x: 513, y: 220, ad: 'Respiración y apnea', metin: `La apnea es central u obstructiva y puede durar hasta 48 h tras la operación ${K8(902)}. La corrección de la anemia (hematocrito &gt; 30%), la monitorización continua y la cafeína intravenosa son opciones ${K8(902)}.` },
      { x: 439, y: 445, ad: 'Pulmón', metin: `Déficit de surfactante, cortocircuito intrapulmonar y desajuste ventilación–perfusión ${K8(902)}. Se eligen una presión inspiratoria máxima baja y la fracción de oxígeno más baja que logre una oxigenación adecuada ${K8(902)}.` },
      { x: 537, y: 465, ad: 'Corazón', metin: `La contracción es insuficiente y la función diastólica, débil; el gasto depende sobre todo de la frecuencia ${K8(902)}.` },
      { x: 435, y: 535, ad: 'Control glucémico', metin: `Se esperan tanto hipoglucemia como hiperglucemia; mida la glucemia con frecuencia y mantenga la glucosa parenteral en el perioperatorio ${K8(902)}.` },
      { x: 365, y: 338, ad: 'Producción de calor', metin: `Hay poca grasa parda y la termogénesis sin escalofríos es débil ${K8(902)}. Caliente el quirófano y los líquidos; caliente y humidifique los gases ${K8(902)}.` },
      { x: 532, y: 620, ad: 'Volumen intravascular', metin: `El volumen sanguíneo es escaso: la pérdida de sangre provoca una descompensación precoz y el exceso de líquido tampoco se tolera bien ${K8(902)}.` }
    ] }]
  });

  /* ---------- 5. Lezyon grupları ---------- */
  const LEZ = {
    ls: { o: { vsd: 1, vsdYon: -1, lv: 1.2, la: 1.08, hl: 13, paW: 28, paDal: 20, u: { rv: 0.4, pa: 0.4 }, qp: 1 }, y: [1, 0, 0], an: 'CIV', ok: [157, 245], m: `<b>Cortocircuito de izquierda a derecha</b> (CIV, CIA, DAP, canal AV). La sangre vuelve del pulmón al corazón izquierdo; el ventrículo se sobrecarga de volumen y se dilata ${K8('903–904')}.` },
    ss: { o: { vsd: 1, vsdYon: 1, pv: 0.45, hr: 17, rv: 0.92, hl: 14, paDal: 11, u: { lv: 0.6, ao: 0.5 }, qp: 0.3 }, y: [0, 1, 1], an: 'Salida VD estrecha', ok: [101, 196], m: `<b>Cortocircuito de derecha a izquierda</b> (TF, atresia pulmonar/CIV, Eisenmenger). En el ejemplo de TF dibujado, la salida estrecha sobrecarga de presión al ventrículo derecho; la sangre desaturada pasa por la CIV a la aorta ${K8('903–904')}.` },
    kr: { o: { tek: 1, vsd: 1, vsdYon: -1, rv: 1.12, lv: 1.12, u: { rv: 0.5, lv: 0.5, pa: 0.5, ao: 0.5 }, qp: 0.9 }, y: [0.5, 0.5, 0.75], an: 'Ventrículo común', ok: [157, 262], m: `<b>Lesión de mezcla</b> (transposición/CIV, atresia tricuspídea, drenaje venoso anómalo, ventrículo único). Se mezcla la sangre de ambas circulaciones; la sobrecarga de volumen o de presión es variable y el paciente suele ser cianótico ${K8('903–904')}.` },
    ob: { o: { av: 0.4, hl: 25, lv: 0.8, la: 1.05, u: {} }, y: [0, 1, 0.5], an: 'Válv. Ao estrecha', ok: [206, 198], m: `<b>Lesión obstructiva</b> (estenosis aórtica y pulmonar, coartación, arco interrumpido, SCIH, estenosis mitral). La pared se engrosa frente a la presión. La estenosis aórtica crítica depende del ductus y cursa con hipoxemia ${K8('903, 905')}.` },
    rg: { o: { ebstein: 1, ra: 1.22, rv: 1.16, u: {}, qp: 0.7 }, y: [1, 0, 0], an: 'Tricúspide desplazada al ápex', ok: [98, 258], m: `<b>Lesión regurgitante</b> (anomalía de Ebstein; causas secundarias). En cada sístole la sangre refluye a la aurícula derecha; el corazón derecho se sobrecarga de volumen ${K8('903, 905')}.` }
  };
  VIZ.kl37a_lezyon = (el) => SEKIL.sahne(el, {
    baslik: 'Tipo de lesión y carga ventricular', vb: [640, 372], vbDar: [360, 560], hareket: true,
    secenek: { id: 'g', ad: 'Tipo de lesión', liste: [{ d: 'ls', ad: 'Izq. → der.' }, { d: 'ss', ad: 'Der. → izq.' }, { d: 'kr', ad: 'Mezcla' }, { d: 'ob', ad: 'Obstructiva' }, { d: 'rg', ad: 'Regurgitante' }] },
    ciz: (S, t, p) => {
      const L = LEZ[p.g], k = S.dar ? 0.8 : 0.92, ox = S.dar ? 36 : 34, oy = S.dar ? 14 : 18, H = HY(ox, oy, k);
      let ic = kalp(S, t, L.o);
      if (L.o.tek) ic += yol('M134 220 H184 L206 312 Q186 322 156 312 Z', { dolgu: ac(kan(0.5), 80) }) + akim(S, [[110, 250], [150, 275], [196, 256]], t, { n: 2 }) + akim(S, [[200, 285], [160, 262], [118, 280]], t, { n: 2 });
      let s = g(ox, oy, k, ic);
      if (!L.o.tek) s += S.t(...H(p.g === 'rg' ? 116 : 92, p.g === 'rg' ? 300 : 258), 'VD', { a: 'middle', c: 'b k' }) + S.t(...H(214, 288), 'VI', { a: 'middle', c: 'b k' });
      const a = H(...L.ok); s += S.dar ? yol(`M${N(a[0])} ${N(a[1])} L180 318`, { renk: 'var(--ink)', w: 1.2, op: 0.7 }) + `<circle cx="${N(a[0])}" cy="${N(a[1])}" r="3" style="fill:var(--ink)"/>` + S.t(180, 334, L.an, { a: 'middle', c: 'b k' }) : et(S, a[0], a[1], 350, 300, L.an);
      const x0 = S.dar ? 46 : 414, y0 = S.dar ? 376 : 64, h = S.dar ? 130 : 180, ar = S.dar ? 108 : 78, c = ['var(--c-basic)', 'var(--crit)', 'var(--warn)'];
      [['Carga de', 'volumen'], ['Carga de', 'presión'], ['Hipoxe-', 'mia']].forEach((ad, i) => {
        const x = x0 + i * ar, v = L.y[i];
        s += olcer(S, x, y0, 30, h, v === 0 ? 0 : v === 1 ? 0.94 : v, c[i]) + S.t(x + 15, y0 - 10, v === 0 ? '—' : v === 1 ? 'sí' : p.g === 'ob' ? 'si es crítica' : i === 2 ? 'común' : 'varía', { a: 'middle', c: 'k m' }) + (S.dar ? S.t(x + 15, y0 + h + 22, ['Sobrecarga de volumen', 'Sobrecarga de presión', 'Hipoxemia'][i], { a: 'middle', c: 'b k' }) : S.t(x + 15, y0 + h + 22, i === 2 ? 'Hipoxemia' : ad, { a: 'middle', c: 'b k' }));
      });
      return s;
    },
    metin: (p) => `${LEZ[p.g].m} Puede desarrollarse insuficiencia miocárdica o enfermedad vascular pulmonar ${K8(903)}.`
  });

  /* ---------- 6. VSD kapatılması ve pop-off ---------- */
  VIZ.kl37a_popoff = (el) => SEKIL.sahne(el, {
    baslik: 'Vías de salida del ventrículo izquierdo antes y después de cerrar la CIV', vb: [640, 372], vbDar: [360, 714], hareket: true,
    secenek: { id: 'd', ad: 'Situación', liste: [{ d: 'o', ad: 'Antes de reparar' }, { d: 'k', ad: 'Cerrada: habitual' }, { d: 'n', ad: 'Cerrada: fallo raro' }] },
    ciz: (S, t, p) => {
      const on = p.d === 'o', nd = p.d === 'n', k = S.dar ? 0.78 : 0.9, ox = S.dar ? 40 : 26, oy = S.dar ? 14 : 18, H = HY(ox, oy, k);
      let s = g(ox, oy, k, kalp(S, t * (nd ? 0.8 : 1), { vsd: 1, vsdYon: -1, yama: !on, lv: on ? 1.22 : nd ? 1.24 : 1.02, hl: nd ? 11 : 13, gerilim: nd ? 1 : 0, u: { rv: on ? 0.4 : 0, pa: on ? 0.4 : 0 }, paW: on ? 28 : 23, paDal: on ? 20 : 15, qp: on ? 1 : 0.55, qs: nd ? 0.15 : on ? 0.5 : 0.8 }));
      s += S.t(...H(218, 292), 'VI', { a: 'middle', c: 'b k' }) + S.t(...H(92, 262), 'VD', { a: 'middle', c: 'b k' });
      const a = H(157, 250); s += S.dar ? yol(`M${N(a[0])} ${N(a[1])} L178 312`, { renk: 'var(--ink)', w: 1.2 }) + S.t(178, 330, on ? 'CIV: escape de baja resistencia' : 'Parche', { a: 'middle', c: 'b k' }) : et(S, a[0], a[1], 340, 250, on ? 'CIV (descarga)' : 'Parche');
      // iki çıkış yolunun direnci: boru lümeni
      const X = S.dar ? -318 : 0, Yy = S.dar ? 346 : 0; let q = '';
      const dir = (y, ad, lum, u, akan, kap) => {
        const x1 = 372, x2 = 624, m = (x1 + x2) / 2, d = (f) => `M${x1} ${y + f * 20} C${m - 60} ${y + f * 20} ${m - 48} ${y + f * lum} ${m} ${y + f * lum} S${m + 60} ${y + f * 20} ${x2} ${y + f * 20}`;
        return yol(d(-1) + ` L${x2} ${y + 20} C${m + 60} ${y + 20} ${m + 48} ${y + lum} ${m} ${y + lum} S${m - 60} ${y + 20} ${x1} ${y + 20} Z`, { dolgu: akan ? ac(kan(u), 78) : 'var(--chip)' }) + yol(d(-1) + d(1), { renk: KASK, w: 8, uc: 'butt' })
          + (akan ? akim(S, [[x1 + 4, y], [x2 - 4, y]], t, { duz: 1, n: 5, r: akan * 8, hiz: 0.28 }) : '') + (kap ? yol(`M${x1 + 8} ${y - 18} V${y + 18}`, { renk: 'var(--accent)', w: 10 }) : '') + S.t(m, y - 32, ad, { a: 'middle', c: 'b k' });
      };
      q += dir(62, 'Vía pulmonar: baja resistencia', 18, 0.7, on ? 1 : 0, !on) + dir(146, 'Vía aórtica: RVS', 8, 1, nd ? 0.32 : 0.6, false);
      const sut = (x, ad, v, c) => olcer(S, x, 200, 28, 122, v, c) + S.t(x + 14, 346, ad, { a: 'middle', c: 'b k' });
      q += sut(464, 'Volumen sistólico', on ? 0.94 : nd ? 0.3 : 0.52, 'var(--c-basic)') + sut(570, 'Tensión de pared', on ? 0.45 : nd ? 0.95 : 0.35, 'var(--crit)');
      return s + `<g transform="translate(${X} ${Yy})">${q}</g>`;
    },
    metin: (p) => ({ o: `<b>Antes de reparar.</b> El ventrículo izquierdo descarga parte de su volumen sistólico en la vía pulmonar de baja resistencia; el volumen sistólico es grande y la cavidad, amplia ${K8(904)}.`, k: `<b>Respuesta habitual.</b> Al cerrar la CIV, la necesidad de volumen sistólico disminuye de forma notable; esto suele beneficiar de inmediato ${K8(904)}.`, n: `<b>Fallo raro.</b> Se cerró la vía de descarga; el ventrículo dilatado trabaja solo contra la RVS y la tensión de pared aumentó de golpe (pared naranja) ${K8(904)}.` })[p.d]
  });

  /* ---------- 7. Paralel dolaşım ---------- */
  const paralelHesap = (p) => { const rp = p.c === 'p' ? 6 : 0.3, rs = p.c === 'a' ? 6 : 0.3, a = 1 / (p.pvr + rp), b = 1 / (p.svr + rs); return a / (a + b); };
  VIZ.kl37a_paralel = (el) => SEKIL.sahne(el, {
    baslik: 'Dos circulaciones en paralelo alimentadas por un solo ventrículo', vb: [640, 440], vbDar: [360, 480], hareket: true,
    secenek: { id: 'c', ad: 'Tracto de salida', liste: [{ d: 'o', ad: 'Salida abierta' }, { d: 'p', ad: 'Salida pulmonar estrecha' }, { d: 'a', ad: 'Salida aórtica estrecha' }] },
    param: [{ id: 'pvr', ad: 'RVP (relativa)', min: 1, max: 5, adim: 0.5, deger: 1.5, birim: '/ 5' }, { id: 'svr', ad: 'RVS (relativa)', min: 1, max: 5, adim: 0.5, deger: 3.5, birim: '/ 5' }],
    ciz: (S, t, p) => {
      const q = paralelHesap(p), cx = S.dar ? 180 : 320, G = S.dar ? 148 : 232, u = S.lerp(0.18, 0.72, q), v = 1 + 0.28 * (q - 0.5), b = 1 - 0.05 * atim(t), cy = 215;
      const wP = 7 + 24 * q, wS = 7 + 24 * (1 - q); let s = '';
      // pulmoner ven, sistemik ven, iki arter
      const PV = [[cx - 70, 70], [cx - G + 20, 84], [cx - G, 140], [cx - G + 34, 190], [cx - 44, 202]], SV = [[cx - 74, 372], [cx - G + 20, 356], [cx - G, 300], [cx - G + 34, 244], [cx - 44, 232]];
      const PA = [[cx + 40, 200], [cx + G - 34, 190], [cx + G, 140], [cx + G - 20, 84], [cx + 70, 70]], AO = [[cx + 40, 232], [cx + G - 34, 244], [cx + G, 300], [cx + G - 20, 356], [cx + 74, 372]];
      s += boru(S, PV, wP, 1) + boru(S, SV, wS, 0) + boru(S, PA, wP, u) + boru(S, AO, wS, u);
      s += akciger(S, cx - 84, 6, 0.8, u, 0.15 + 0.85 * q) + yatak(S, cx + 78, cx - 78, 372, 52, u, 0, 0.15 + 0.85 * (1 - q), t);
      // direnç bölgesi: kas halkalı arteriyol boğumu
      const dr = (x, y, R, w, ust) => { const l = Math.max(3, w * (1.05 - 0.17 * R)); return [-11, 0, 11].map((d) => `<ellipse cx="${x}" cy="${y + d}" rx="${N(w / 2 + 4 + R * 1.6)}" ry="${N(3 + R * 0.5)}" style="fill:${KAS};stroke:${KASK};stroke-width:1.4"/>`).join('') + yol(`M${x} ${y - 20} V${y + 20}`, { renk: ac(kan(u), 84), w: l, uc: 'butt' }); };
      s += dr(cx + G - 1, 140, p.pvr, wP) + dr(cx + G - 1, 300, p.svr, wS);
      // ventrikül
      const V = olc(`M${cx - 50} 190 C${cx - 30} 172 ${cx + 30} 172 ${cx + 50} 190 C${cx + 62} 230 ${cx + 34} 268 ${cx + 6} 284 C${cx - 34} 268 ${cx - 62} 230 ${cx - 50} 190 Z`, cx, cy, v * b, v * b);
      s += yol(V, { renk: KASK, w: 32, dolgu: KASK }) + yol(V, { renk: KAS, w: 28, dolgu: KAS });
      const ag = (P, w, uu) => boru(S, P, w, uu);
      s += ag([[cx - 84, 198], [cx - 30, 206]], wP * 0.9, 1) + ag([[cx - 84, 236], [cx - 30, 226]], wS * 0.9, 0) + ag([[cx + 30, 206], [cx + 88, 198]], wP * 0.9, u) + ag([[cx + 30, 226], [cx + 88, 236]], wS * 0.9, u);
      s += yol(V, { dolgu: ac(kan(u), 82) }) + yol(`M${cx - 26} 262 l10 -18 M${cx + 34} 250 l-12 -14`, { renk: KAS, w: 7 });
      const dar = (y) => yol(`M${cx + 62} ${y - 17} l8 12 l8 -12 Z M${cx + 62} ${y + 17} l8 -12 l8 12 Z`, { dolgu: 'var(--accent)', renk: 'var(--ink)', w: 1.4 });
      if (p.c === 'p') s += dar(200); if (p.c === 'a') s += dar(234);
      s += akim(S, PV, t, { n: 5, r: 2 + 5 * q, hiz: 0.1 + 0.3 * q }) + akim(S, PA, t, { n: 5, r: 2 + 5 * q, hiz: 0.1 + 0.3 * q }) + akim(S, SV, t, { n: 5, r: 2 + 5 * (1 - q), hiz: 0.1 + 0.3 * (1 - q) }) + akim(S, AO, t, { n: 5, r: 2 + 5 * (1 - q), hiz: 0.1 + 0.3 * (1 - q) });
      s += S.t(cx, 218, ['Ventrículo', 'único'], { a: 'middle', c: 'b k' }) + S.t(cx, 148, 'Pulmón', { a: 'middle', c: 'b k' }) + S.t(cx, S.dar ? 432 : 430, 'Cuerpo', { a: 'middle', c: 'b k' });
      s += S.dar ? S.t(cx + G - 26, 145, 'RVP', { a: 'end', c: 'b k' }) + S.t(cx + G - 26, 305, 'RVS', { a: 'end', c: 'b k' }) : S.t(cx + G + 30, 145, 'RVP', { c: 'b k' }) + S.t(cx + G + 30, 305, 'RVS', { c: 'b k' });
      return s;
    },
    metin: (p) => {
      const q = paralelHesap(p);
      const son = q > 0.55 ? 'El flujo se desplaza al pulmón: el ventrículo se sobrecarga de volumen y la RVP aumenta con el tiempo' : q < 0.45 ? 'Predomina el flujo sistémico y el pulmonar es escaso: la sangre de ambas arterias se vuelve azul y aparece hipoxemia' : 'Resistencias equilibradas: el flujo se reparte de forma similar entre los dos lechos';
      const c = p.c === 'p' ? ' La estenosis limita el flujo pulmonar; la gravedad de la hipoxemia depende del grado de obstrucción.' : p.c === 'a' ? ' La estenosis empuja la sangre al pulmón; la perfusión sistémica puede alterarse.' : '';
      return `<b>${son}.</b>${c} El Q̇p/Q̇s lo determinan las resistencias y la obstrucción de la salida ${K8(904)}.`;
    }
  });

  /* ---------- 8. Duktusa bağımlılık ---------- */
  const ekg = (S, x, y, w, t, ekt) => {
    const at = (z) => { const f = ((z % 1) + 1) % 1, n = Math.floor(z), ge = ekt && ((n % 3) + 3) % 3 === 2, gs = (m, s) => Math.exp(-((f - m) ** 2) / (2 * s * s));
      return ge ? 30 * gs(0.3, 0.06) - 20 * gs(0.5, 0.08) : 4 * gs(0.18, 0.03) - 4 * gs(0.3, 0.01) + 27 * gs(0.33, 0.011) - 7 * gs(0.36, 0.012) + 7 * gs(0.62, 0.05); };
    const P = []; for (let i = 0; i <= 200; i++) P.push([x + (w * i) / 200, y - at((i / 200) * 5 + (t || 0) * 1.1)]);
    let s = `<rect x="${x - 6}" y="${y - 42}" width="${w + 12}" height="76" rx="8" style="fill:var(--chip);stroke:var(--muted);stroke-width:1.6"/>`;
    for (let i = 1; i < 10; i++) s += yol(`M${N(x - 6 + ((w + 12) * i) / 10)} ${y - 40} v72`, { renk: 'var(--line)', w: 1 });
    return s + yol(S.d(P), { renk: ekt ? 'var(--crit)' : 'var(--ok)', w: 2.4 });
  };
  VIZ.kl37a_duktus = (el) => sahne2(el, {
    baslik: 'Lecho que alimenta el ductus en la obstrucción crítica izquierda y derecha', vb: [640, 372], vbDar: [360, 676], hareket: true,
    secenek: { id: 'd', ad: 'Lesión', liste: [{ d: 'l', ad: 'Izquierda: SCIH' }, { d: 'r', ad: 'Derecha: atresia pulmonar' }] },
    ciz: (S, t, p) => {
      const sol = p.d === 'l', ac1 = p.ek === 'a', d = ac1 ? 0.95 : 0.12, k = S.dar ? 0.78 : 0.92, ox = S.dar ? 40 : 30, oy = S.dar ? 14 : 18, H = HY(ox, oy, k);
      const ua = sol ? 0.45 : ac1 ? 0.5 : 0.12, o = sol
        ? { asd: -1, duk: d, dukYon: 1, av: 0, retro: 1, aoW: 9, lv: 0.34, mv: 0, rv: 1.2, hr: 13, hl: 9, la: 0.82, paW: 30, u: { ra: 0.45, rv: 0.45, pa: 0.45, ao: 0.45, la: 1, lv: 1 }, qp: 0.9, qs: d, koroner: d }
        : { asd: 1, duk: d, dukYon: -1, pv: 0, rv: 0.5, hr: 15, tv: 1, u: { la: ua, lv: ua, ao: ua, pa: ua }, qp: d, qs: 0.9, koroner: 0.9 };
      let s = g(ox, oy, k, kalp(S, t, o));
      const [x1, y1] = H(226, 60); s += S.dar ? et(S, x1, y1, 268, 18, 'Ductus', { a: 'middle' }) : et(S, x1, y1, 350, 26, 'Ductus');
      s += sol ? S.t(...H(92, 268), 'VD', { a: 'middle', c: 'b k' }) + S.t(...H(186, 242), 'VI pequeño', { a: 'middle', c: 'b k' }) : S.t(...H(214, 290), 'VI', { a: 'middle', c: 'b k' }) + S.t(...H(123, 240), 'VD pequeño', { a: 'middle', c: 'b k' });
      const X = S.dar ? -332 : 0, Yy = S.dar ? 300 : 0, qa = sol ? 0.9 : d, qv = sol ? d : 0.9;
      let q = akciger(S, 392, 44, 0.62, ua, qa) + S.t(457, 158, 'Pulmón', { a: 'middle', c: 'b k' }) + yatak(S, 530, 632, 92, 66, ua, 0, qv, t) + S.t(581, 158, 'Cuerpo', { a: 'middle', c: 'b k' });
      // koroner kesit: lümen perfüzyonla dolar
      const kq = sol ? d : 0.9;
      q += `<circle cx="412" cy="226" r="26" style="fill:${KAS};stroke:${KASK};stroke-width:2"/><circle cx="412" cy="226" r="17" style="fill:${ac(kan(ua), 30)};stroke:${KASK};stroke-width:1.2"/><circle cx="412" cy="226" r="${N(4 + 13 * kq)}" style="fill:${ac(kan(ua), 85)}"/>` + S.t(448, 222, ['Coronario', kq > 0.5 ? 'flujo presente' : 'flujo reducido'], { c: 'b k' });
      q += ekg(S, 392, 312, 236, t, sol && !ac1) + S.t(510, 366, sol && !ac1 ? 'Ectopia ventricular' : 'ECG', { a: 'middle', c: 'b k' });
      return s + `<g transform="translate(${X} ${Yy})">${q}</g>`;
    },
    metin: (p) => p.d === 'l'
      ? (p.ek === 'a' ? `<b>Obstrucción izquierda, ductus abierto.</b> La sangre del ventrículo derecho pasa por el ductus a la aorta; fluye de forma retrógrada por el arco y también llena las coronarias ${K8(905)}.` : `<b>El ductus se estrecha.</b> Pueden aparecer hipotensión sistémica, perfusión coronaria alterada y ectopia ventricular ${K8(905)}.`)
      : (p.ek === 'a' ? `<b>Obstrucción derecha, ductus abierto.</b> La válvula pulmonar está cerrada; el pulmón recibe sangre de la aorta por el ductus ${K8(905)}.` : `<b>El ductus se estrecha.</b> El flujo pulmonar disminuye y la hipoxemia se agrava; la sangre se vuelve azul en todas las arterias ${K8(905)}.`)
  }, { ad: 'Ductus', liste: [['a', 'Ductus abierto'], ['d', 'Estrechándose']] });

  /* ---------- 9. Ventrikülün yeniden biçimlenmesi (kaynak verisi) ---------- */
  const REM = {
    n: { h: 0.8, r: 2.4, v: [[117, 7], [10, 1], [0.34, 0.02], [151, 14], [17, 2]], y: [0, 0, 0, 0, 0] },
    b: { h: 1.5, r: 2.8, v: [[220, 6], [23, 3], [0.58, 0.05], [161, 24], [23, 3]], y: [1, 1, 1, 0, 0] },
    h: { h: 1.1, r: 3.3, v: [[139, 7], [24, 2], [0.34, 0.02], [175, 7], [41, 3]], y: [0, 1, 0, 0, 1] }
  };
  VIZ.kl37a_remodel = (el) => SEKIL.sahne(el, {
    baslik: 'Corte de eje corto del ventrículo izquierdo normal, con sobrecarga de presión y con sobrecarga de volumen', vb: [640, 350], vbDar: [360, 590],
    secenek: { id: 'd', ad: 'Carga', liste: [{ d: 'n', ad: 'Normal' }, { d: 'b', ad: 'Sobrecarga de presión' }, { d: 'h', ad: 'Sobrecarga de volumen' }] },
    ciz: (S, t, p) => {
      const D = REM[p.d], M = REM.n, e = S.dar ? 25 : 28, cx = S.dar ? 188 : 172, cy = S.dar ? 128 : 160, R = (D.r + D.h) * e, r = D.r * e, vg = (v) => String(v).replace('.', ',');
      let s = yol(`M${cx - R * 0.62} ${cy - R * 0.8} C${cx - R - 46} ${cy - R * 0.5} ${cx - R - 46} ${cy + R * 0.5} ${cx - R * 0.62} ${cy + R * 0.8}`, { renk: KASK, w: 9, dolgu: ac('var(--c-basic)', 45) });
      s += `<circle cx="${cx}" cy="${cy}" r="${N(R)}" style="fill:${KAS};stroke:${KASK};stroke-width:2.6"/>`;
      for (let i = 0; i < 40; i++) { const a = (i * Math.PI) / 20, q = r + (R - r) * (0.25 + 0.5 * ((i * 7) % 5) / 4), b = a + 0.11; s += yol(`M${N(cx + q * Math.cos(a))} ${N(cy + q * Math.sin(a))} A${N(q)} ${N(q)} 0 0 1 ${N(cx + q * Math.cos(b))} ${N(cy + q * Math.sin(b))}`, { renk: KASK, w: 1.8, op: 0.6 }); }
      let d = ''; for (let i = 0; i <= 72; i++) { const a = (i * Math.PI) / 36, q = r * (1 + 0.022 * Math.sin(a * 11)); d += (i ? 'L' : 'M') + N(cx + q * Math.cos(a)) + ' ' + N(cy + q * Math.sin(a)); }
      s += yol(d + 'Z', { dolgu: ac('var(--crit)', 82), renk: KASK, w: 1.6 }) + [0.85, 2.45].map((a) => `<circle cx="${N(cx + Math.cos(a) * r * 0.76)}" cy="${N(cy + Math.sin(a) * r * 0.76)}" r="${N(6 + D.h * 5)}" style="fill:${KAS};stroke:${KASK};stroke-width:1.4"/>`).join('');
      if (p.d !== 'n') s += [M.r, M.r + M.h].map((q) => `<circle cx="${cx}" cy="${cy}" r="${N(q * e)}" style="fill:none;stroke:var(--ink);stroke-width:1.8;stroke-dasharray:5 5"/>`).join('');
      // r ve h ölçüleri
      const a1 = -0.62, pt = (q) => [cx + q * Math.cos(a1), cy + q * Math.sin(a1)];
      s += S.ok([[cx, cy], pt(r)], { w: 2.4, cift: true }) + S.t(cx - 4, cy + 24, `r = ${vg(D.r)}${p.d === 'h' ? '*' : ''}`, { a: 'middle', c: 'b' });
      const u1 = pt(r), u2 = pt(R), u3 = pt(R + 20); s += yol(`M${N(u1[0])} ${N(u1[1])} L${N(u3[0])} ${N(u3[1])}`, { renk: 'var(--ink)', w: 2.4 }) + `<circle cx="${N(u2[0])}" cy="${N(u2[1])}" r="3.4" style="fill:var(--ink)"/>` + S.t(u3[0] + 3, u3[1] - 4, `h = ${vg(D.h)}${p.d === 'n' ? '' : '*'}`, { c: 'b' });
      if (p.d !== 'n') s += S.t(cx, S.dar ? 264 : 318, '- - - anillo normal', { a: 'middle', c: 'k m' });
      // ölçüm çubukları
      const x = S.dar ? 14 : 362, W = S.dar ? 230 : 180, y0 = S.dar ? 302 : 34, ara = S.dar ? 58 : 62, ust = [240, 30, 0.7, 240, 50];
      ['Presión VI, sistólica', 'Presión VI, telediastólica', 'h/r', 'Estrés parietal sistólico máximo', 'Estrés parietal telediastólico'].forEach((ad, i) => {
        const [v, sd] = D.v[i], y = y0 + i * ara, c = D.y[i] ? 'var(--crit)' : 'var(--c-basic)', px = (z) => x + (W * z) / ust[i];
        s += S.t(x, y, ad, { c: 'k' }) + `<rect x="${x}" y="${y + 8}" width="${W}" height="16" rx="3" style="fill:var(--chip)"/><rect x="${x}" y="${y + 8}" width="${N(px(v) - x)}" height="16" rx="3" style="fill:${c}"/>` + yol(`M${N(px(v - sd))} ${y + 16} H${N(px(v + sd))} M${N(px(v - sd))} ${y + 11} v10 M${N(px(v + sd))} ${y + 11} v10`, { renk: 'var(--ink)', w: 1.8 });
        if (p.d !== 'n') s += yol(`M${N(px(M.v[i][0]))} ${y + 4} v24`, { renk: 'var(--ink)', w: 2, kesik: '3 3' });
        s += S.t(x + W + 10, y + 21, `${vg(v)}${D.y[i] ? '*' : ''} ± ${vg(sd)}`, { c: 'b k' });
      });
      return s;
    },
    metin: (p) => ({ n: `<b>Normal.</b> Pared 0,8, radio 2,4: h/r 0,34 ${K8(906)}. Elija una carga; la línea discontinua muestra el valor normal.`, b: `<b>Sobrecarga de presión.</b> La pared se engrosa y h/r sube a 0,58; el estrés parietal sistólico máximo se mantiene en el rango normal ${K8(906)}.`, h: `<b>Sobrecarga de volumen.</b> La cavidad se dilata y h/r no cambia; el estrés telediastólico pasa de 17 a 41 y la diástole se altera ${K8(906)}.` })[p.d]
  });

  /* ---------- 10. Sendromlarda hava yolu (resim) ---------- */
  VIZ.kl37a_havayolu = (el) => {
    const R = '../img/klinik/37a-havayolu.webp', E = { resim: R, en: 1024, boy: 683 };
    return SEKIL.cizim(el, {
      baslik: 'Tres rasgos que dificultan el manejo de la vía aérea en los síndromes', giris: `Elija una vista y pulse un número. Compare cada corte con el de un lactante normal ${K8(907)}.`,
      gorunumler: [
        { ad: 'Lactante normal', ...E, kirp: [0, 0, 512, 341], noktalar: [{ x: 167, y: 149, ad: 'Mandíbula normal', metin: `Vista de comparación: una mandíbula pequeña o retrasada dificulta la intubación ${K8(907)}.` }, { x: 252, y: 292, ad: 'Carina', metin: `Vista de comparación: con una tráquea corta, el tubo avanza con facilidad hasta el bronquio principal ${K8(907)}.` }] },
        { ad: 'Micrognatia', ...E, kirp: [512, 0, 512, 341], noktalar: [{ x: 685, y: 148, ad: 'Mandíbula pequeña', metin: `Micrognatia en CHARGE, Edwards (trisomía 18) y Turner; en Goldenhar, hipoplasia de maxilar y mandíbula con anomalías de las vértebras cervicales ${K8(907)}.` }, { x: 755, y: 133, ad: 'Espacio retrolingual estrecho', metin: `En estos síndromes se espera una vía aérea difícil y una intubación difícil ${K8(907)}.` }] },
        { ad: 'Lengua grande, cuello corto', ...E, kirp: [0, 341, 512, 342], noktalar: [{ x: 203, y: 486, ad: 'Macroglosia', metin: `Síndrome de Hurler (mucopolisacaridosis tipo 1): macroglosia y cuello corto, intubación extremadamente difícil ${K8(907)}.` }, { x: 227, y: 541, ad: 'Cuello corto', metin: `Cuello corto en Hurler, corto y alado en Noonan, alado en Turner; la intubación es difícil ${K8(907)}.` }] },
        { ad: 'Tráquea corta', ...E, kirp: [512, 341, 512, 342], noktalar: [{ x: 758, y: 553, ad: 'Tráquea corta', metin: `Síndrome de DiGeorge (microdeleción 22q11.2): la tráquea es corta ${K8(907)}.` }, { x: 734, y: 616, ad: 'Punta del tubo en bronquio', metin: `Con tráquea corta hay tendencia a la intubación endobronquial; la punta del tubo avanza con facilidad al bronquio principal ${K8(907)}.` }] }
      ]
    });
  };

  /* ---------- 11. PVD düşüşü ve cerrahi zamanlama ---------- */
  const pvrEgri = (x) => 20 + 78 * (0.5 * Math.exp(-x / 0.22) + 0.5 * Math.exp(-x / 2.8));
  const ZMN = { d: { x: [0, 4], ad: 'Dependiente del ductus' }, t: { x: [0.4, 3.4], ad: 'Intercambio arterial' }, f: { x: [5.2, 12], ad: 'TF / canal AV' } };
  VIZ.kl37a_zamanlama = (el) => SEKIL.grafik(el, {
    baslik: 'Descenso de la RVP tras el nacimiento y ventanas quirúrgicas', vb: [640, 370], vbDar: [380, 440],
    x: { min: 0, max: 12, ad: 'Tiempo tras el nacimiento (esquema)', adimlar: [] }, y: { min: 0, max: 112, ad: 'RVP (relativa)', adimlar: [] },
    param: [{ id: 'y', ad: 'Tiempo (esquema, semanas)', min: 0, max: 12, adim: 0.5, deger: 1 }],
    secenek: { id: 'c', ad: 'Cirugía', liste: [{ d: 'd', ad: 'Dependiente del ductus' }, { d: 't', ad: 'Transposición: intercambio' }, { d: 'f', ad: 'TF / canal AV' }] },
    egriler: [],
    ek: (S, p, X, Y) => {
      const Z = ZMN[p.c], x1 = X(Z.x[0]), x2 = X(Z.x[1]), ilk = p.c === 'd', sonu = p.c === 'f', y1 = Y(112), y0 = Y(0), v = pvrEgri(p.y), dar = S.dar;
      let s = `<defs><linearGradient id="kl37a-bant" x1="0" x2="1" y1="0" y2="0"><stop offset="0" style="stop-color:var(--accent);stop-opacity:${ilk ? 0.38 : 0}"/><stop offset=".25" style="stop-color:var(--accent);stop-opacity:.38"/><stop offset=".75" style="stop-color:var(--accent);stop-opacity:.38"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:${sonu ? 0.38 : 0}"/></linearGradient></defs><rect x="${N(x1)}" y="${N(y1)}" width="${N(x2 - x1)}" height="${N(y0 - y1)}" style="fill:url(#kl37a-bant)"/>`;
      const P = []; for (let i = 0; i <= 160; i++) P.push([X(i * 0.075), Y(pvrEgri(i * 0.075))]);
      s += yol(S.d([...P, [X(12), y0], [X(0), y0]]) + 'Z', { dolgu: ac('var(--c-basic)', 22), op: 0.7 }) + S.cizgi(P, { renk: 'basic', w: 4 });
      s += S.cizgi([[X(p.y), Y(v)], [X(p.y), y0]], { renk: 'ink', w: 1.6, kesik: true }) + S.daire(X(p.y), Y(v), 7, { dolgu: 'accent', renk: 'paper', w: 2 });
      s += S.t(X(0), y0 + 19, 'Nacimiento', { c: 'k m', a: dar ? 'middle' : 'middle' }) + S.t(X(dar ? 3.9 : 2.6), y0 + 19, 'primeras semanas', { a: 'middle', c: 'k m' }) + yol(`M${N(X(8.7))} ${N(y0)} v6`, { renk: 'var(--ink)', w: 2 }) + S.t(X(8.7), y0 + 19, 'mes 2', { a: 'middle', c: 'k m' });
      // arteriyol ve sol ventrikül kesitleri
      const ay = Y(dar ? 78 : 76), R = dar ? 32 : 42, k = S.clamp((v - 20) / 78, 0, 1), ax = X(dar ? 5.4 : 5.6), lx = X(dar ? 9.6 : 9.4);
      s += arteriyol(S, ax, ay, R, 0.08 + 0.86 * k, null) + S.t(ax, ay + R + 18, 'Arteriola', { a: 'middle', c: 'b k' });
      if (p.c === 't') { const h = 5 + 13 * k; s += `<circle cx="${N(lx)}" cy="${N(ay)}" r="${N(R)}" style="fill:${KAS};stroke:${KASK};stroke-width:2"/><circle cx="${N(lx)}" cy="${N(ay)}" r="${N(R - h)}" style="fill:${ac('var(--crit)', 80)};stroke:${KASK};stroke-width:1.4"/>` + S.t(lx, ay + R + 18, dar ? 'Pared del VI' : 'VI (bombea al pulmón)', { a: 'middle', c: 'b k' }); }
      else s += akciger(S, lx - (dar ? 42 : 55), ay - (dar ? 28 : 40), dar ? 0.4 : 0.53, 0, 1 - 0.75 * k) + S.t(lx, ay + R + 18, 'Flujo pulmonar', { a: 'middle', c: 'b k' });
      return s;
    },
    okuma: (p) => {
      const Z = ZMN[p.c].x, ic = p.y >= Z[0] && p.y <= Z[1], a = p.y < 1 ? `Primer descenso: el pulmón se expande y la PaO<sub>2</sub> sube` : p.y <= 8.7 ? `Segundo descenso: la capa de músculo liso arteriolar se adelgaza` : `La capa de músculo liso se adelgaza y la RVP es menor`;
      const m = { d: `<b>Defecto dependiente del ductus: reparación o paliación en el periodo neonatal</b> ${K8(906)}.`, t: ic ? `<b>Ventana del intercambio arterial.</b> Una RVP alta mantiene todavía elevada la presión del ventrículo izquierdo; la función ventricular puede preservarse mejor ${K8(906)}.` : p.y > Z[1] ? `<b>En el modelo, ya pasó la etapa temprana.</b> A medida que baja la RVP, baja también la presión del ventrículo izquierdo; por eso el intercambio arterial se realiza en las primeras semanas ${K8(906)}.` : `<b>Momento del nacimiento.</b> La presión del ventrículo izquierdo es alta; el intercambio arterial se planifica para las primeras semanas ${K8(906)}.`, f: ic ? `<b>La RVP descendió.</b> Tras la reparación de la TF y del canal AV, la fisiología puede ser más estable ${K8(906)}.` : `<b>Fase temprana.</b> La RVP sigue bajando; esperar unas semanas o meses puede hacer más estable la fisiología posoperatoria ${K8(906)}.` }[p.c];
      return `${m} ${a} ${K8(902)}.`;
    }
  });

  /* ---------- 12. Evreli palyasyon (ana şekil) ---------- */
  const EVR = {
    dogus: { o: { evre: 'dogus', asd: -1, duk: 0.95, dukYon: 1, av: 0, retro: 1, aoW: 9, lv: 0.34, mv: 0, rv: 1.22, hr: 13, hl: 9, la: 0.82, paW: 30, u: { ra: 0.45, rv: 0.45, pa: 0.45, ao: 0.45 } }, v: 1.12, m: `<b>Al nacer (SCIH): en paralelo.</b> El ventrículo derecho alimenta los dos lechos a la vez; la vía hacia el cuerpo es el ductus ${K8('904–905')}.` },
    norwood: { o: { evre: 'norwood', asd: -1, lv: 0.34, mv: 0, rv: 1.2, hr: 13, hl: 9, la: 0.82, paDal: 14, qp: 0.6, u: { ra: 0.45, rv: 0.45, pa: 0.45, ao: 0.45 } }, v: 1.12, m: `<b>1. Norwood: todavía en paralelo.</b> El ventrículo derecho alimenta la aorta reconstruida; en este ejemplo el flujo pulmonar lo aporta la DBTm ${K8(908)}.` },
    glenn: { o: { evre: 'glenn', asd: -1, lv: 0.34, mv: 0, rv: 1.08, hr: 13, hl: 9, la: 0.82, paDal: 15, qp: 0.7, u: { ra: 0.5, rv: 0.55, pa: 0, ao: 0.55 } }, v: 1, m: `<b>2. Glenn: parcialmente en serie.</b> La vena cava superior se conecta directamente con la arteria pulmonar. La sangre de la mitad inferior del cuerpo sigue volviendo al corazón ${K8(909)}.` },
    fontan: { o: { evre: 'fontan', asd: -1, lv: 0.34, mv: 0, rv: 1, hr: 13, hl: 9, la: 0.85, paDal: 16, qp: 0.9 }, v: 0.88, m: `<b>3. Fontan: en serie.</b> Ambas venas cavas se conectan con la arteria pulmonar; el ventrículo alimenta solo el cuerpo ${K8(909)}.` }
  };
  VIZ.kl37a_evre = (el) => sahne2(el, {
    baslik: 'Recorrido de la sangre en las etapas de Norwood, Glenn y Fontan', vb: [640, 402], vbDar: [360, 728], hareket: true,
    secenek: { id: 'e', ad: 'Etapa', liste: [{ d: 'dogus', ad: 'Al nacer' }, { d: 'norwood', ad: '1 · Norwood' }, { d: 'glenn', ad: '2 · Glenn' }, { d: 'fontan', ad: '3 · Fontan' }] },
    ciz: (S, t, p) => {
      const E = EVR[p.e], fo = p.e === 'fontan', fen = fo && p.ek === 'a', k = S.dar ? 0.8 : 0.92, ox = S.dar ? 48 : 34, oy = S.dar ? 30 : 34, H = HY(ox, oy, k), o = { ...E.o };
      if (fo) { const a = fen ? 0.86 : 1; o.fen = fen; o.u = { ra: a, rv: a, ao: a, pa: 0, la: 1, lv: 1 }; }
      let s = g(ox, oy, k, kalp(S, t, o)); const L = (a, b, yz, x) => S.t(...H(a, b), yz, { a: x || 'middle', c: 'b k' });
      s += L(92, 268, 'VD');
      const ok = { dogus: [[226, 60], 'Ductus'], norwood: [[97, 40], 'Derivación (DBTm)'], glenn: [[56, 92], 'Conexión de Glenn'], fontan: [[-1, 190], 'Conducto de Fontan'] }[p.e], a = H(...ok[0]);
      const hedef = { dogus: S.dar ? [300, 18] : [318, 16], norwood: S.dar ? [66, 20] : [52, 16], glenn: S.dar ? [170, 18] : [170, 16], fontan: S.dar ? [80, 344] : [96, 380] }[p.e];
      s += yol(`M${N(a[0])} ${N(a[1])} L${hedef[0]} ${hedef[1] + (p.e === 'fontan' ? -14 : 3)}`, { renk: 'var(--ink)', w: 1.2 }) + `<circle cx="${N(a[0])}" cy="${N(a[1])}" r="3" style="fill:var(--ink)"/>` + S.t(hedef[0], hedef[1] - (p.e === 'fontan' ? 0 : 3), ok[1], { a: 'middle', c: 'b k', renk: 'accent' });
      // aynı dolaşımın halka şeması
      const ua = o.u.ao, pa = o.u.pa ?? 0, cer = { duvar: 'var(--accent)', et: 7 }, B = (P, w, u, e) => boru(S, P, w, u, { duz: 1, ...(e || {}) }), A = (P, n, r) => akim(S, P, t, { duz: 1, n, r: r || 4, hiz: 0.22 });
      let q = ''; const par = p.e === 'dogus' || p.e === 'norwood';
      const art = [[586, 160], [616, 160], [616, 345], [556, 345]], artU = [[616, 240], [556, 240]];
      if (par) {
        const yuk = [[616, 160], [616, 62], [556, 62]], don = [[444, 62], [412, 62], [412, 142], [534, 142]], vA = [[444, 345], [390, 345], [390, 174], [534, 174]], vU = [[444, 240], [390, 240]];
        q += B(art, 13, ua) + B(artU, 13, ua) + B(yuk, 11, ua, p.e === 'norwood' ? cer : {}) + (p.e === 'dogus' ? B([[616, 176], [616, 218]], 13, ua, cer) : '') + B(don, 11, 1) + B(vA, 13, 0) + B(vU, 13, 0);
        q += A(art, 6) + A(artU, 2) + A(yuk, 4, 3.5) + A(don, 4, 3.5) + A(vA, 7) + A(vU, 1);
      } else {
        const don = [[556, 62], [586, 62], [586, 118], [560, 118], [560, 136]], vU = [[444, 240], [412, 240], [412, 62], [444, 62]], vA = fo ? [[444, 345], [390, 345], [390, 62], [444, 62]] : [[444, 345], [390, 345], [390, 160], [534, 160]];
        q += B(art, 13, ua) + B(artU, 13, ua) + B(don, 12, 1) + B(vA, 13, 0, fo ? cer : {});
        if (fen) q += B([[390, 160], [534, 160]], 6, 0, { duvar: 'var(--accent)', et: 5 }) + A([[400, 160], [534, 160]], 4, 2.6);
        q += yol('M412 180 V140', { renk: 'var(--paper)', w: fo && !fen ? 1 : 24, uc: 'butt' }) + B(vU, 13, 0, cer) + A(art, 6) + A(artU, 2) + A(don, 4) + A(vU, 6) + A(vA, fo ? 8 : 6);
      }
      const ak = par ? ua : 0; q += akciger(S, 437, 8, 0.6, ak, 0.75) + yatak(S, 556, 444, 240, 44, ua, 0, 0.8, t) + yatak(S, 556, 444, 345, 46, ua, 0, 0.8, t);
      const vb = E.v * (1 - 0.06 * atim(t)), V = olc('M536 144 C546 134 572 134 584 144 C592 164 576 188 560 196 C542 186 530 164 536 144 Z', 560, 160, vb, vb);
      q += yol(V, { renk: KASK, w: 17, dolgu: KASK }) + yol(V, { renk: KAS, w: 13, dolgu: KAS }) + yol(V, { dolgu: ac(kan(ua), 82) });
      q += S.t(500, 111, 'Pulmón', { a: 'middle', c: 'b k' }) + S.t(500, 288, 'Mitad superior', { a: 'middle', c: 'b k' }) + S.t(500, 395, 'Mitad inferior', { a: 'middle', c: 'b k' }) + S.t(560, 168, 'V', { a: 'middle', c: 'b' });
      if (fen) q += S.t(472, 184, 'Fenestración', { a: 'middle', c: 'b k', renk: 'accent' });
      return s + `<g transform="translate(${S.dar ? -322 : 0} ${S.dar ? 324 : 0})">${q}</g>`;
    },
    metin: (p) => EVR[p.e].m + (p.e === 'fontan' ? (p.ek === 'a' ? ` El libro describe la fenestración entre las aurículas derecha e izquierda como uno de los cambios que mejoran los resultados. El esquema del circuito solo muestra la dirección del flujo de fuga ${K8(909)}.` : ' Fenestración cerrada: sin flujo de fuga.') : '')
  }, { ad: 'Fenestración', liste: [['a', 'Fenestración abierta'], ['k', 'Cerrada']], goster: (p) => p.e === 'fontan' });

  /* ---------- 13. mBTS ve SaV–PA kondüiti (resim) ---------- */
  VIZ.kl37a_stage1 = (el) => SEKIL.cizim(el, {
    baslik: 'Las dos fuentes de flujo pulmonar en la etapa de Norwood', giris: `Elija una vista y observe dónde empieza el injerto: ¿en una arteria sistémica o en el ventrículo derecho? ${K8(908)}`,
    gorunumler: [
      { ad: 'DBTm', resim: '../img/klinik/37a-norwood-mbts.webp', en: 1024, boy: 1024, noktalar: [
        { x: 326, y: 241, ad: 'Derivación de Blalock–Taussig modificada', metin: `Alimenta el pulmón desde una arteria sistémica ${K8(908)}. También hay fuga al pulmón en la diástole; el conducto VD–AP elimina este flujo diastólico ${K8(908)}.` },
        { x: 490, y: 210, ad: 'Aorta y arco reconstruidos', metin: `En el Norwood se reconstruye el arco aórtico ${K8(908)}.` },
        { x: 490, y: 665, ad: 'Ventrículo derecho sistémico', metin: `Un único ventrículo alimenta las dos circulaciones en paralelo ${K8(904)}; aquí el ventrículo sistémico es el derecho ${K8(908)}.` },
        { x: 329, y: 359, ad: 'Arteria pulmonar derecha', metin: `Recibe su flujo pulmonar de la derivación ${K8(908)}.` }] },
      { ad: 'Conducto VD–AP', resim: '../img/klinik/37a-norwood-rvpa.webp', en: 1024, boy: 1024, noktalar: [
        { x: 589, y: 478, ad: 'Conducto VD–AP', metin: `No hay fuga diastólica a la circulación pulmonar: la presión diastólica es mayor, la perfusión miocárdica mejor y el trabajo miocárdico menor ${K8(908)}.` },
        { x: 518, y: 609, ad: 'Ventriculotomía', metin: `El conducto exige una incisión en el ventrículo derecho; el efecto a largo plazo en el corazón univentricular es desconocido ${K8(908)}.` },
        { x: 468, y: 225, ad: 'Aorta y arco reconstruidos', metin: `En ambas técnicas se repara el arco; solo cambia la fuente del flujo pulmonar ${K8(908)}.` },
        { x: 558, y: 354, ad: 'Conexión del conducto con la arteria pulmonar', metin: `Recibe su flujo del ventrículo derecho ${K8(908)}.` }] }
    ]
  });

  /* ---------- 14. Üç bölge perfüzyonu ---------- */
  VIZ.kl37a_ucbolge = (el) => sahne2(el, {
    baslik: 'Perfusión cerebral y de tres regiones en la reparación del arco aórtico', vb: [640, 440], vbDar: [360, 566], hareket: true,
    secenek: { id: 'b', ad: 'Perfusión', liste: [{ d: 'u', ad: 'Perfusión de tres regiones' }, { d: 's', ad: 'Solo perfusión cerebral' }] },
    ciz: (S, t, p) => {
      const uc = p.b === 'u', du = p.ek === 'd', f = du ? S.clamp(t / 7, 0, 1) : 1, beyin = du ? (f < 0.3 ? 1 - 1.5 * f : 0.55 + 0.45 * S.clamp((f - 0.45) / 0.5, 0, 1)) : 1, kd = uc ? 1 : 0.06;
      const K = 'var(--crit)', hat = (P, v) => yol(S.d(P), { renk: 'var(--muted)', w: 12 }) + yol(S.d(P), { renk: v ? ac(K, 82) : 'var(--chip)', w: 8 }) + (v ? akim(S, P, t, { duz: 1, n: 6, r: 3.4, hiz: 0.18 }) : '');
      let d = '';
      // beyin: yan görünüm
      const bc = `color-mix(in srgb, ${K} ${Math.round(8 + 34 * beyin)}%, var(--chip))`;
      d += yol('M128 92 C150 98 168 84 166 72 C160 66 146 70 136 76 Z', { dolgu: bc, renk: KASK, w: 2 }) + yol('M108 80 L122 78 L130 124 L116 126 Z', { dolgu: bc, renk: KASK, w: 2 }) + yol('M34 66 C26 40 50 14 84 12 C124 8 162 28 166 56 C168 72 152 80 136 78 C124 90 104 88 96 80 C82 92 62 88 58 78 C44 80 36 76 34 66 Z', { dolgu: bc, renk: KASK, w: 2.4 });
      d += yol('M44 58 C56 50 60 38 54 28 M66 74 C72 62 84 58 96 60 C110 62 124 56 130 46 M70 18 C68 32 78 40 88 40 M98 14 C94 28 104 36 112 32 M126 22 C122 34 134 42 144 38 M140 74 C138 62 148 56 158 58 M84 50 C92 46 98 50 104 48', { renk: KASK, w: 2, op: 0.8 });
      // NIRS sensörü
      d += `<rect x="18" y="38" width="13" height="34" rx="5" style="fill:var(--accent);stroke:var(--ink);stroke-width:1.4"/>`;
      // inen aorta ve ark (açık, kansız), çıkan aorta kökü
      d += boru(S, [[440, 298], [440, 360], [440, 420]], 34, 1, { ici: uc ? null : 'var(--chip)', duvar: KASK, et: 8 });
      d += boru(S, [[262, 300], [258, 240], [264, 186], [306, 142], [366, 134], [418, 166], [438, 226], [440, 300]], 36, 1, { ici: 'var(--chip)', duvar: KASK, et: 8 });
      d += boru(S, [[262, 322], [260, 296], [258, 272]], 36, 1, { ici: uc ? null : 'var(--chip)', duvar: KASK, et: 8 });
      d += boru(S, [[334, 122], [330, 84]], 13, 1, { ici: 'var(--chip)', duvar: KASK }) + boru(S, [[380, 124], [388, 86]], 13, 1, { ici: 'var(--chip)', duvar: KASK });
      // innominat arter: beyne giden akım
      const inn = [[284, 152], [256, 124], [216, 112], [170, 112], [124, 118]]; d += boru(S, inn, 16, 1, { duvar: KASK }) + akim(S, [...inn].slice(1), t, { n: 4, r: 3 + 2 * beyin });
      const klemp = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${yol('M-16 -4 H18 M-16 4 H18 M18 -4 L36 -12 M18 4 L36 12', { renk: 'var(--ink)', w: 3 })}<circle cx="39" cy="-13" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/><circle cx="39" cy="13" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.4"/></g>`;
      d += klemp(278, 146, -42) + klemp(331, 100, -8) + klemp(386, 100, 4) + klemp(434, 286, 0) + klemp(258, 262, 180);
      // onarım dikişi distalden proksimale
      const P = egri([[428, 250], [422, 200], [398, 160], [356, 146], [314, 154], [280, 190]]), n = Math.round(P.length * (0.15 + 0.85 * (((t || 0) % 9) / 9)));
      d += yol(S.d(P), { renk: 'var(--muted)', w: 1.6, kesik: '3 5' }) + P.slice(0, n).filter((_, i) => i % 2 === 0).map((q) => yol(`M${N(q[0] - 5)} ${N(q[1] - 5)} l10 10`, { renk: 'var(--accent)', w: 3 })).join('');
      // kalp
      const kb = uc ? 1 - 0.05 * atim(t) : 1, kr = uc ? KAS : 'color-mix(in srgb, var(--c-basic) 22%, var(--chip))', kp = olc('M214 338 C204 318 232 308 262 314 C296 306 328 322 324 352 C318 392 286 420 258 428 C226 408 208 372 214 338 Z', 265, 360, kb, kb);
      d += yol(kp, { dolgu: kr, renk: KASK, w: 2.8 });
      ['M262 316 C240 326 224 346 222 372', 'M262 316 C274 344 268 382 260 416 M270 352 C286 362 292 376 290 390 M268 374 C254 380 244 392 242 402', 'M264 316 C292 322 312 336 314 360'].forEach((c) => { d += yol(c, { renk: uc ? koyu(K, 78) : 'var(--muted)', w: uc ? 5 : 2.4, op: uc ? 1 : 0.6 }); });
      // karın organları: karaciğer, böbrek
      const or = (c) => `color-mix(in srgb, ${K} ${uc ? 52 : 8}%, ${c})`;
      d += boru(S, [[440, 396], [484, 392], [510, 388]], 9, 1, { ici: uc ? null : 'var(--chip)' }) + yol('M502 380 C506 354 560 350 616 358 C624 374 596 392 562 400 C536 412 506 410 502 380 Z', { dolgu: or('var(--chip)'), renk: KASK, w: 2.4 }) + yol('M560 356 C556 372 562 388 566 398', { renk: KASK, w: 1.8 });
      d += boru(S, [[440, 400], [404, 396], [382, 392]], 8, 1, { ici: uc ? null : 'var(--chip)' }) + yol('M382 392 C378 368 350 360 342 384 C336 410 352 430 370 424 C384 418 376 404 382 392 Z', { dolgu: or('var(--chip)'), renk: KASK, w: 2.4 });
      if (uc) d += akim(S, [[440, 322], [440, 416]], t, { duz: 1, n: 3, r: 5 }) ;
      // pompa ve üç hat
      const yesil = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-4" y="-5" width="24" height="10" rx="3" style="fill:var(--ok);stroke:var(--ink);stroke-width:1.4"/></g>`;
      d += hat([[560, 186], [560, 46], [222, 46], [222, 104]], 1) + yesil(222, 88, 90);
      d += hat([[540, 226], [500, 226], [500, 246], [346, 246], [346, 284], [284, 284]], uc) + yesil(296, 284, 180);
      d += hat([[560, 244], [560, 330], [462, 330]], uc) + yesil(474, 330, 180);
      d += pompa(570, 214, 28, t, ac(K, 82));
      const k = S.dar ? 0.555 : 1, H = S.dar ? HY(2, 22, 0.555) : HY(0, 0, 1); let s = g(H(0, 0)[0], H(0, 0)[1], k, d);
      const T = (x, y, yz, o) => S.t(...H(x, y), yz, { c: 'b k', ...o });
      s += S.dar ? T(100, -10, 'Cerebro', { a: 'middle' }) + T(574, 160, 'Bomba', { a: 'middle' }) + T(262, 460, 'Corazón', { a: 'middle' }) + T(440, 460, 'Mitad inferior', { a: 'middle' }) + T(405, 30, 'Línea de la arteria innominada', { a: 'middle' })
        : T(106, 148, 'Cerebro', { a: 'middle' }) + T(570, 268, 'Bomba', {}) + T(196, 400, 'Corazón', { a: 'end' }) + T(560, 432, 'Mitad inferior', { a: 'middle' }) + T(390, 36, 'Línea de la arteria innominada', { a: 'middle' }) + T(350, 234, 'Línea coronaria', { a: 'middle' }) + T(620, 348, 'Línea de la aorta distal', { a: 'end' });
      // serebral satürasyon izi ve üç girişim
      const bx = S.dar ? 14 : 18, by = S.dar ? 312 : 178, bw = S.dar ? 332 : 158, bh = S.dar ? 96 : 92, iz = (q) => (q < 0.3 ? q / 0.3 : 1 - S.clamp((q - 0.45) / 0.5, 0, 1)), Z = [];
      s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="8" style="fill:var(--chip);stroke:var(--muted);stroke-width:1.8"/>`;
      const sn = du ? f : 1; for (let i = 0; i <= 80; i++) { const q = i / 80; if (q > sn) break; Z.push([bx + 6 + (bw - 12) * q, by + 34 + (du ? 42 * iz(q) : 0) + Math.sin(q * 40) * 1.4]); }
      if (Z.length > 1) s += S.cizgi(Z, { renk: du ? 'crit' : 'ok', w: 3 });
      s += S.t(bx + 8, by + 18, S.dar ? 'Saturación cerebral regional' : 'Saturación cerebral', { c: 'b k' });
      const iy = S.dar ? 446 : 306, ic = [(x, o) => `<circle cx="${x}" cy="${iy}" r="19" style="fill:var(--paper);stroke:var(--ink);stroke-width:2"/>` + yol(`M${x - 12} ${iy + 8} A14 14 0 1 1 ${x + 12} ${iy + 8}`, { renk: 'var(--muted)', w: 2.4 }) + yol(`M${x} ${iy + 3} L${N(x + (o ? 9 : -9))} ${iy - 7}`, { renk: 'var(--crit)', w: 3 }),
        (x, o) => yol(`M${x - 13} ${iy - 17} H${x + 13} V${iy + 10} Q${x} ${iy + 20} ${x - 13} ${iy + 10} Z`, { dolgu: o ? ac(K, 80) : 'var(--paper)', renk: 'var(--ink)', w: 2 }) + yol(`M${x} ${iy + 16} V${iy + 24}`, { renk: 'var(--crit)', w: 4 }),
        (x, o) => `<circle cx="${x}" cy="${iy}" r="19" style="fill:${KAS};stroke:${KASK};stroke-width:2"/><circle cx="${x}" cy="${iy}" r="${o ? 14 : 7}" style="fill:${ac(K, 82)}"/>`];
      const yz = [['Presión de', 'perfusión ↑'], ['Hematíes'], ['PaCO₂', 'límite sup.']], ar = S.dar ? 116 : 0;
      if (S.dar) ic.forEach((c, i) => { const o = du && f > 0.35, x = 64 + i * ar; s += `<g style="opacity:${o ? 1 : 0.32}">${c(x, o)}${S.t(x, iy + 42, yz[i], { a: 'middle', c: 'b k' })}</g>`; });
      else ic.forEach((c, i) => { const o = du && f > 0.35, x = 40 + i * 54; s += `<g style="opacity:${o ? 1 : 0.32}">${c(x, o)}</g>`; });
      if (!S.dar) s += `<g style="opacity:${du ? 1 : 0.45}">${S.t(14, 350, ['Presión de perfusión ↑', 'Hematíes', 'PaCO₂ al límite sup.'], { c: 'k', lh: 18 })}</g>`;
      if (S.dar) s += S.t(180, 530, ['Arco abierto: sutura de distal', 'a proximal'], { a: 'middle', c: 'k m', lh: 20 }) ;
      return s;
    },
    metin: (p) => (p.b === 'u' ? `<b>Tres regiones.</b> El cerebro se perfunde a través de la arteria innominada. Las coronarias y la aorta torácica distal se perfunden directamente. El arco se repara de distal a proximal, en normotermia ${K8(908)}.` : `<b>Solo perfusión cerebral.</b> En el esquema, la línea de la arteria innominada está abierta y las líneas coronaria y de aorta distal, cerradas. La técnica de tres regiones pretende acortar estos tiempos de isquemia ${K8(908)}.`)
      + (p.ek === 'd' ? ` <b>Descenso esquemático.</b> La referencia que la fuente usa para el 20% es incierta. Las opciones descritas son aumentar la presión de perfusión media, transfundir hematíes y mantener la PaCO<sub>2</sub> en el límite superior ${K8(908)}.` : '')
  }, { ad: 'Saturación cerebral', liste: [['b', 'Saturación: basal'], ['d', 'Saturación en descenso']] });
})();
