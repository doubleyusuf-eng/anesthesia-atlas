/* Ders 37d: KPB’den ayırma, PAH krizi, hemostaz, nöromorbidite, mekanik destek, kalp nakli
   Kalp sahneleri 37a ile aynı koronal kesiti (kalp()) kullanır: hastanın sağı resmin solundadır. */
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
    const b = atim(t), bz = o.evre, sis = 1 - (o.kas ?? 0.06) * b;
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

  /* sahne + ek düğme takımları: her takımın değeri p[ek.id] içinde gelir */
  const ekli = (el, cfg, eks) => {
    const v = {}, K = []; eks.forEach((e) => { v[e.id] = e.liste[0][0]; });
    const uy = (p) => { Object.assign(p, v); K.forEach((k, i) => { k.hidden = eks[i].goster ? !eks[i].goster(p) : false; }); return p; };
    const son = SEKIL.sahne(el, { ...cfg, ciz: (S, t, p) => cfg.ciz(S, t, uy(p)), metin: (p, t) => cfg.metin(uy(p), t) });
    const yenile = () => { const r = el.querySelector('input[data-k]'), a = el.querySelector('[data-s][aria-pressed="true"]') || el.querySelector('.sk-bas'); if (r) r.dispatchEvent(new Event('input', { bubbles: true })); else if (a) a.click(); };
    eks.forEach((e) => {
      const k = document.createElement('div'); k.className = 'seg kl37d-ek'; k.setAttribute('role', 'group'); k.setAttribute('aria-label', e.ad);
      k.innerHTML = e.liste.map(([d, ad], i) => `<button type="button" data-x="${d}" aria-pressed="${i === 0}">${ad}</button>`).join('');
      k.addEventListener('click', (o) => { const b = o.target.closest('[data-x]'); if (!b) return; v[e.id] = b.dataset.x; k.querySelectorAll('button').forEach((z) => z.setAttribute('aria-pressed', z === b)); yenile(); });
      el.querySelector('.sk-ust').appendChild(k); K.push(k);
    });
    yenile();
    return son;
  };
  const yum = (u) => { const x = Math.max(0, Math.min(1, u)); return x * x * (3 - 2 * x); };
  const kes = (z) => ((z % 1) + 1) % 1;
  const gauss = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s));
  /* arter nabız dalgası: 0…1 */
  const nabiz = (z) => { const f = kes(z), e0 = 0.55 * Math.exp(-0.58 * 1.6); return f < 0.16 ? e0 + (1 - e0) * Math.sin((f / 0.16) * Math.PI / 2) : f < 0.36 ? 1 - 0.45 * ((f - 0.16) / 0.2) : f < 0.42 ? 0.55 + 0.06 * Math.sin(((f - 0.36) / 0.06) * Math.PI) : 0.55 * Math.exp(-(f - 0.42) * 1.6); };
  /* kayan iz: f(zaman) → 0…1 */
  const iz = (S, x, y, w, h, f, t, o = {}) => { const n = o.n || 150, sn = o.sn || 5, P = []; for (let k = 0; k <= n; k++) P.push([x + (w * k) / n, y + h - h * S.clamp(f(t - sn * (1 - k / n)), 0, 1.1)]); return (o.alan ? yol(S.d([[x, y + h], ...P, [x + w, y + h]]) + 'Z', { dolgu: ac(o.renk, 26) }) : '') + yol(S.d(P), { renk: o.renk, w: o.w || 2.4 }); };
  /* uzunlamasına damar: kas bantları, endotel, boşluk. acik 0…1 */
  const uzunDamar = (S, x1, x2, y, R, acik, u1, u2, o = {}) => {
    const r = R * (0.22 + 0.5 * acik), dis = r + R * (0.42 - 0.12 * acik), n = Math.round((x2 - x1) / 15), L = x2 - x1; let s = '';
    s += yol(`M${x1} ${N(y - dis)} H${x2} V${N(y + dis)} H${x1} Z`, { dolgu: KAS }) + yol(`M${x1} ${N(y - dis)} H${x2} M${x1} ${N(y + dis)} H${x2}`, { renk: KASK, w: 2.4, uc: 'butt' });
    for (let i = 0; i < n; i++) { const x = x1 + ((i + 0.5) * L) / n; [-1, 1].forEach((d) => { s += `<ellipse cx="${N(x)}" cy="${N(y + d * (r + dis) / 2)}" rx="${N(4.5 + 1.5 * acik)}" ry="${N((dis - r) * 0.34)}" style="fill:${KASK};opacity:.75"/>`; }); }
    for (let i = 0; i < 12; i++) s += `<rect x="${N(x1 + (i * L) / 12)}" y="${N(y - r)}" width="${N(L / 12 + 0.6)}" height="${N(2 * r)}" style="fill:${ac(kan(S.lerp(u1, u2, i / 11)), 82)}"/>`;
    const m = Math.round(L / 26);
    for (let i = 0; i < m; i++) { const x = x1 + ((i + 0.5) * L) / m; [-1, 1].forEach((d) => { const boz = o.hasar && (i + (d > 0 ? 1 : 0)) % 2; s += boz ? yol(`M${N(x - 9)} ${N(y + d * r)} l5 ${-d * 4} l4 ${d * 5} l5 ${-d * 5} l4 ${d * 3}`, { renk: 'var(--warn)', w: 2 }) : `<ellipse cx="${N(x)}" cy="${N(y + d * r)}" rx="${N((L / m) * 0.46)}" ry="2.6" style="fill:var(--paper);stroke:${KASK};stroke-width:1.2"/>`; }); }
    return s;
  };
  const alyuvar = (x, y, u, r = 6) => `<ellipse cx="${N(x)}" cy="${N(y)}" rx="${r}" ry="${N(r * 0.68)}" style="fill:${kan(u)};stroke:${koyu(kan(u), 55)};stroke-width:1"/><ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(r * 0.4)}" ry="${N(r * 0.24)}" style="fill:${koyu(kan(u), 70)};opacity:.6"/>`;
  const nokta = (x, y, r, c, op = 1) => `<circle cx="${N(x)}" cy="${N(y)}" r="${N(r)}" style="fill:${c};stroke:var(--paper);stroke-width:1.2;opacity:${N(op * 10) / 10}"/>`;
  /* alveol kümesi: şişkinlik k (0 kapalı … 1 normal … 1,4 gergin) */
  const alveoller = (x, y, R, k) => {
    const M = [[-0.95, 0.1], [0, 0.55], [0.95, 0.1], [-0.5, -0.65], [0.5, -0.65]], AL = 'color-mix(in srgb, var(--c-basic) 12%, var(--paper))'; let s = yol(`M${x} ${N(y - R * 2.5)} V${N(y - R * 0.4)}`, { renk: KASK, w: 13 }) + yol(`M${x} ${N(y - R * 2.5)} V${N(y - R * 0.4)}`, { renk: AL, w: 9 });
    M.forEach(([a, b], i) => { const r = R * 0.62 * k; let d = ''; for (let j = 0; j <= 24; j++) { const q = (j * Math.PI) / 12, rr = r * (1 + (k < 0.8 ? 0.2 * (0.8 - k) * 3 * Math.sin(q * 6 + i) : 0)); d += (j ? 'L' : 'M') + N(x + a * R * (0.45 + 0.55 * k) + rr * Math.cos(q)) + ' ' + N(y + b * R * (0.45 + 0.55 * k) + rr * Math.sin(q)); } s += yol(d + 'Z', { dolgu: AL, renk: KASK, w: k > 1.15 ? 1.6 : 2.6 }); });
    return s + `<circle cx="${x}" cy="${N(y)}" r="${N(R * 0.42 * k)}" style="fill:${AL}"/>`;
  };
  const pay = (S, H, x, y, yazi, o) => S.t(...H(x, y), yazi, { c: 'b k', ...o });

  /* ---------- 1. İnotroplar ---------- */
  const INO = {
    dk: { hr: 0.86, sv: 0.5, dr: 0.5, n: 1.7, kas: 0.07, bant: [[3, 10, 'young child']] },
    dg: { hr: 0.5, sv: 0.86, dr: 0.5, n: 1, kas: 0.17, bant: [] },
    mi: { hr: 0.5, sv: 0.8, dr: 0.24, n: 1, kas: 0.15, bant: [[0.5, 1, 'infant, child'], [0.2, 0.2, 'neonate 0.2']] },
    db: { hr: 0.86, sv: 0.5, dr: 0.5, n: 1.7, kas: 0.08, bant: [] },
    ep: { hr: 0.5, sv: 0.5, dr: 0.8, n: 1, kas: 0.18, kb: 1, bant: [[0.01, 0.03, 'right ventricle'], [0.03, 0.05, 'start'], [0.02, 0.2, 'severe LV dysfunction']] }
  };
  VIZ.kl37d_inotrop = (el) => SEKIL.sahne(el, {
    baslik: 'Effect of inotropes on heart rate, stroke volume and vascular resistance', vb: [640, 438], vbDar: [360, 660], hareket: true,
    secenek: { id: 'i', ad: 'Drug', liste: [{ d: 'dk', ad: 'Dopamine, young child' }, { d: 'dg', ad: 'Dopamine, young adult' }, { d: 'mi', ad: 'Milrinone' }, { d: 'db', ad: 'Dobutamine' }, { d: 'ep', ad: 'Adrenaline' }] },
    ciz: (S, t, p) => {
      const D = INO[p.i], u = yum(t / 1.4), m = (a) => S.lerp(0.5, a, u), dar = S.dar; let s = '';
      s += g(dar ? 10 : 20, dar ? 20 : 20, dar ? 0.6 : 0.68, kalp(S, t * D.n, { nabiz: D.n, kas: S.lerp(0.06, D.kas, u), qs: 0.4 + D.sv * 0.8, aoW: 20 + 8 * m(D.sv) }));
      const gev = p.i === 'mi' ? u : 0, ax = dar ? 288 : 330, ay = dar ? [66, 192] : [78, 212], R = dar ? 38 : 42;
      s += arteriyol(S, ax, ay[0], R, 0.55 - 0.42 * gev, 1) + arteriyol(S, ax, ay[1], R, 0.55 - 0.42 * gev, 0);
      s += S.t(ax, ay[0] + R + 18, dar ? 'Systemic' : 'Systemic arteriole', { a: 'middle', c: 'b k' }) + S.t(ax, ay[1] + R + 18, dar ? 'Lung' : 'Pulmonary arteriole', { a: 'middle', c: 'b k' });
      const bx = dar ? [58, 168, 278] : [440, 514, 588], by = dar ? 284 : 34, bh = dar ? 150 : 206, ad = [['Heart', 'rate'], ['Stroke', 'volume'], D.kb ? ['Blood', 'pressure'] : ['Vascular', 'resistance']], V = [D.hr, D.sv, D.dr];
      bx.forEach((x, i) => {
        const v = m(V[i]) + (V[i] !== 0.5 ? 0.008 * Math.sin(t * 5) : 0), c = Math.abs(V[i] - 0.5) < 0.1 ? 'var(--muted)' : V[i] > 0.5 ? 'var(--crit)' : 'var(--c-basic)';
        s += olcer(S, x - 13, by, 26, bh, v, c) + yol(`M${x - 22} ${N(by + bh - 4 - (bh - 8) * 0.5)} h44`, { renk: 'var(--ink)', w: 2, kesik: '4 3' }) + S.t(x, by + bh + 20, ad[i], { a: 'middle', c: 'b k' });
      });
      // logaritmik doz ekseni
      const x0 = dar ? 22 : 60, x1 = dar ? 340 : 590, y = dar ? 610 : 388, X = (d) => x0 + ((Math.log10(d) + 2) / 3) * (x1 - x0);
      s += yol(`M${x0} ${y} H${x1}`, { renk: 'var(--ink)', w: 2 });
      for (let k = -2; k < 1; k++) for (let q = 1; q < 10; q++) s += yol(`M${N(X(q * 10 ** k))} ${y} v-5`, { renk: 'var(--muted)', w: 1 });
      [0.01, 0.03, 0.1, 0.3, 1, 3, 10].forEach((d) => { s += yol(`M${N(X(d))} ${y} v8`, { renk: 'var(--ink)', w: 1.8 }) + S.t(X(d), y + 23, String(d), { a: 'middle', c: 'k m' }); });
      s += S.t((x0 + x1) / 2, y + 40, 'Dose (µg/kg/min)', { a: 'middle', c: 'k' });
      D.bant.forEach(([a, b, ad2], i) => { const yy = y - 18 - i * 21, sag = X(b) < (x0 + x1) * 0.62; s += `<rect x="${N(X(a) - (a === b ? 2 : 0))}" y="${yy}" width="${N(a === b ? 4 : (X(b) - X(a)) * u)}" height="13" rx="3" style="fill:${['var(--c-clin)', 'var(--accent)', 'var(--warn)'][i]}"/>` + S.t(sag ? X(b) + 8 : X(a) - 8, yy + 11, ad2, { c: 'b k', a: sag ? undefined : 'end' }); });
      if (!D.bant.length) s += S.t((x0 + x1) / 2, y - 18, p.i === 'db' ? 'The book gives no dose' : 'The book gives no dose for this age', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => ({
      dk: `<b>Dopamine in a young child</b> raises output mainly by increasing heart rate. Dose range 3–10 µg/kg/min ${K8(927)}.`,
      dg: `<b>Dopamine in a young adult</b> markedly increases stroke volume ${K8(927)}. Same drug, different mechanism: look at how much the left ventricle shrinks in systole.`,
      mi: `<b>Milrinone</b> lowers SVR and PVR and raises output mainly through stroke volume. 0.2 µg/kg/min in neonates; 0.5–1 µg/kg/min in older infants and children ${K8(928)}.`,
      db: `<b>Dobutamine</b> is a weaker inotrope; it increases cardiac output mainly by increasing heart rate ${K8(928)}.`,
      ep: `<b>Adrenaline</b> increases contractility and blood pressure. Start 0.03–0.05 ${K8(927)}; for the right ventricle 0.01–0.03; in marked left ventricular dysfunction 0.02–0.2 µg/kg/min ${K8(928)}.`
    })[p.i]
  });

  /* ---------- 2. Sağ ventrikül ---------- */
  const starling = (x) => (x <= 13 ? 1 - 0.95 * ((13 - x) / 13) ** 2 : 1 - 0.6 * ((x - 13) / 7) ** 1.4);
  VIZ.kl37d_rv = (el) => ekli(el, {
    baslik: 'Right ventricular filling, atrial shunt and open sternum', vb: [640, 420], vbDar: [360, 640], hareket: true,
    param: [{ id: 'v', ad: 'CVP', min: 4, max: 20, adim: 1, deger: 10, birim: 'mm Hg' }],
    ciz: (S, t, p) => {
      const dar = S.dar, ger = S.clamp((p.v - 13) / 7, 0, 1), st = p.st === 'a', fo = p.as === 'a' ? S.clamp((p.v - 3) / 8, 0.3, 1) : 0;
      const sv = starling(p.v), rv = 0.8 + 0.018 * p.v + 0.12 * ger + (st ? 0.05 : 0), lv = S.clamp(0.72 + 0.28 * sv - 0.14 * ger + 0.12 * fo, 0.7, 1), qs = S.clamp(sv * 0.8 + 0.35 * fo, 0, 1.15);
      const k = dar ? 0.82 : 0.95, ox = dar ? 34 : 22, oy = dar ? 16 : 26, H = HY(ox, oy, k); let s = '';
      s += g(ox, oy, k, kalp(S, t, { rv, lv, ra: 1 + 0.1 * ger, fo, qp: sv, qs, aoW: 16 + 9 * qs, paW: 15 + 10 * sv, kas: 0.1 * sv, u: { la: 1 - 0.22 * fo, lv: 1 - 0.22 * fo, ao: 1 - 0.22 * fo } })
        + (ger > 0.15 ? akim(S, [[112, 270], [104, 225], [92, 180], [72, 150]], t, { n: 3, r: 3 + 4 * ger, renk: 'var(--warn)', hiz: 0.5 }) : ''));
      if (fo) s += et(S, ...H(147, 166), ...H(dar ? 206 : 226, dar ? 60 : 62), 'shunt', {});
      if (ger > 0.15) s += et(S, ...H(101, 209), ...H(30, 238), dar ? 'backflow' : 'tricuspid regurgitation', { a: 'middle', alt: 1 });
      // Starling eğrisi
      const x0 = dar ? 52 : 400, x1 = dar ? 340 : 622, y0 = dar ? 486 : 186, h = dar ? 132 : 150, X = (v) => x0 + ((v - 4) / 16) * (x1 - x0), Yy = (v) => y0 - h * v * 0.9, P = [];
      for (let v = 4; v <= 20; v += 0.4) P.push([X(v), Yy(starling(v))]);
      s += `<rect x="${N(X(12))}" y="${y0 - h}" width="${N(X(14) - X(12))}" height="${h}" style="fill:var(--warn-soft)"/>` + yol(`M${x0} ${y0 - h} V${y0} H${x1}`, { renk: 'var(--ink)', w: 1.8 }) + yol(S.d(P), { renk: 'var(--accent)', w: 3.2 });
      [4, 8, 12, 14, 20].forEach((v) => { s += yol(`M${N(X(v))} ${y0} v5`, { renk: 'var(--ink)', w: 1.4 }) + S.t(X(v), y0 + 19, String(v), { a: 'middle', c: 'k m' }); });
      s += nokta(X(p.v), Yy(sv), 7, ger > 0.1 ? 'var(--crit)' : 'var(--accent)') + S.t((x0 + x1) / 2, y0 + 37, 'CVP (mm Hg)', { a: 'middle', c: 'k' }) + S.t(x0 - 12, y0 - h / 2, dar ? 'Stroke volume' : 'Stroke volume (relative)', { a: 'middle', c: 'k', r: -90 });
      // göğsün enine kesiti: sağ ventrikül sternumun hemen arkasında
      const cx = dar ? 180 : 508, cy = dar ? 592 : 318, kk = dar ? 0.5 : 0.82, a = st ? 26 : 0, rvb = (rv - 0.8) * 34; let q = '';
      q += yol(`M${-18 - a} -82 C-90 -84 -132 -44 -128 8 C-124 62 -62 84 0 84 C62 84 124 62 128 8 C132 -44 90 -84 ${18 + a} -82`, { renk: ORTU, w: 22, uc: 'butt' }) + yol(`M${-18 - a} -82 C-90 -84 -132 -44 -128 8 C-124 62 -62 84 0 84 C62 84 124 62 128 8 C132 -44 90 -84 ${18 + a} -82`, { renk: KASK, w: 4, uc: 'butt', kesik: '22 9' });
      q += yol('M-114 4 C-112 -44 -78 -66 -48 -64 C-58 -20 -54 30 -22 58 C-70 66 -112 46 -114 4 Z M114 4 C112 -44 84 -66 62 -62 C78 -20 70 30 24 58 C70 66 112 46 114 4 Z', { dolgu: 'color-mix(in srgb, var(--crit) 14%, var(--chip))', renk: KASK, w: 1.6 });
      q += yol('M-16 62 q16 -14 32 0 q4 18 -16 26 q-20 -8 -16 -26 Z', { dolgu: 'var(--chip)', renk: 'var(--muted)', w: 2 });
      q += yol(`M-44 ${N(8 + rvb * 0.3)} C-46 ${N(-34 - rvb)} 4 ${N(-50 - rvb)} 42 ${N(-30 - rvb * 0.6)} C20 -18 0 4 -4 34 C-24 34 -42 26 -44 8 Z`, { dolgu: ac(kan(0), 78), renk: KAS, w: 7 }) + yol('M2 32 C0 -2 24 -24 46 -20 C66 -8 60 36 34 44 C18 46 4 42 2 32 Z', { dolgu: ac(kan(1), 78), renk: KAS, w: 13 });
      q += `<rect x="${-19 - a}" y="-91" width="18" height="16" rx="4" style="fill:var(--chip);stroke:var(--ink);stroke-width:2"/><rect x="${1 + a}" y="-91" width="18" height="16" rx="4" style="fill:var(--chip);stroke:var(--ink);stroke-width:2"/>`;
      s += g(cx, cy, kk, q) + (dar ? S.t(cx - 76, cy - 18, 'Sternum', { a: 'end', c: 'b k' }) + yol(`M${cx - 72} ${cy - 24} L${N(cx - 12 - a * kk)} ${cy - 40}`, { renk: 'var(--ink)', w: 1.2, op: 0.7 }) : S.t(cx, cy + 96, 'Chest section: sternum in front, right ventricle behind it', { a: 'middle', c: 'k m' }));
      return s;
    },
    metin: (p) => `<b>CVP ${p.v} mm Hg.</b> ` + (p.v > 14 ? `You are above the 12–14 mm Hg band. Overdistension can lead to tricuspid regurgitation and reduced forward flow ${K8(928)}.` : p.v >= 12 ? `You are within the 12–14 mm Hg band; values well above this range are poorly tolerated by neonates and infants ${K8(928)}.` : `In the model, stroke volume rises as filling increases ${K8(928)}.`)
      + (p.as === 'a' ? ` A right-to-left shunt lowers saturation slightly and preserves output ${K8(928)}.` : '') + (p.st === 'a' ? ` An open sternum removes the restriction of the chest wall and makes room for end-diastolic volume ${K8(928)}.` : '')
  }, [{ id: 'as', ad: 'Atrial opening', liste: [['k', 'Septum closed'], ['a', 'Atrial opening present']] }, { id: 'st', ad: 'Sternum', liste: [['k', 'Sternum closed'], ['a', 'Sternum open']] }]);

  /* ---------- 3. Sağ koroner itici basınç ---------- */
  const AOB = (x, a) => a * (x < 0.06 ? 0.62 : x < 0.2 ? S_(0.62, 1, (x - 0.06) / 0.14) : x < 0.4 ? 1 - 0.18 * ((x - 0.2) / 0.2) ** 1.6 : x < 0.45 ? 0.82 + 0.03 * Math.sin(((x - 0.4) / 0.05) * Math.PI) : 0.62 + 0.2 * Math.exp(-(x - 0.45) * 5) * (1 - (x - 0.45) / 0.55));
  const S_ = (a, b, u) => a + (b - a) * Math.sin((Math.max(0, Math.min(1, u)) * Math.PI) / 2);
  const RVB = (x, r) => 0.05 + (r - 0.05) * (x < 0.02 || x > 0.46 ? 0 : Math.sin(((x - 0.02) / 0.44) * Math.PI) ** 0.6);
  const dolus = (p) => { let a = 0, b = 0; for (let i = 0; i < 100; i++) { const x = (i + 0.5) / 100, d = Math.max(0, AOB(x, p.ao) - RVB(x, p.rv)); if (x < 0.42) a += d; else b += d; } return [a, b]; };
  const DN = dolus({ ao: 1, rv: 0.25 });
  VIZ.kl37d_koroner = (el) => SEKIL.grafik(el, {
    baslik: 'Right coronary driving pressure: aortic pressure minus right ventricular pressure', vb: [640, 420], vbDar: [380, 470],
    x: { min: 0, max: 1, ad: 'One cardiac cycle', adimlar: [] }, y: { min: 0, max: 1.72, ad: 'Pressure (relative)', adimlar: [] },
    param: [{ id: 'rv', ad: 'Right ventricular systolic pressure (relative)', min: 25, max: 100, adim: 5, deger: 25, birim: '%' }, { id: 'ao', ad: 'Aortic pressure (relative)', min: 70, max: 120, adim: 5, deger: 100, birim: '%' }],
    bolgeler: () => [{ x1: 0, x2: 0.42, renk: 'crit-soft' }, { x1: 0.42, x2: 1, renk: 'basic-soft' }],
    egriler: [],
    ek: (S, q, X, Y) => {
      const p = { rv: q.rv / 100, ao: q.ao / 100 }, A = [], B = []; let s = '', tar = '';
      for (let i = 0; i <= 120; i++) { const x = i / 120; A.push([X(x), Y(AOB(x, p.ao))]); B.push([X(x), Y(RVB(x, p.rv))]); }
      for (let i = 2; i < 120; i += 3) { const x = i / 120, a = AOB(x, p.ao), b = RVB(x, p.rv); if (a > b) tar += `M${N(X(x))} ${N(Y(b))}V${N(Y(a))}`; }
      s += yol(tar, { renk: 'var(--ok)', w: 3, uc: 'butt', op: 0.6 }) + yol(S.d(A), { renk: 'var(--crit)', w: 3.4 }) + yol(S.d(B), { renk: 'var(--c-basic)', w: 3.4 });
      s += S.t(X(0.7), Y(AOB(0.7, p.ao)) - 10, 'Aorta', { a: 'middle', c: 'b k', renk: 'crit' }) + S.t(X(0.72), Y(0.05) - 9, 'Right ventricle', { a: 'middle', c: 'b k', renk: 'basic' }) + S.t(X(0.71), Y(0.36), S.dar ? 'driving pressure' : 'driving pressure (shaded)', { a: 'middle', c: 'b k', renk: 'ok' });
      s += S.t(X(0.21), Y(0) + 18, 'Systole', { a: 'middle', c: 'k m' }) + S.t(X(0.71), Y(0) + 18, 'Diastole', { a: 'middle', c: 'k m' });
      // koroner damar: sistol ve diyastolde dolan pay
      const [a, b] = dolus(p), w = (X(1) - X(0)) * 0.72, sa = (w * 2 / 3) * (a / DN[0]), db = (w / 3) * (b / DN[1]), x0 = X(0.04), yy = Y(1.4), h = S.dar ? 30 : 34, nor = q.rv === 25 && q.ao === 100;
      s += S.t(x0, Y(1.6), 'Right coronary artery filling', { c: 'b k' }) + yol(`M${N(x0)} ${N(yy)} h${N(sa + db)}`, { renk: koyu('var(--crit)'), w: h + 6, uc: 'butt' }) + yol(`M${N(x0)} ${N(yy)} h${N(sa)}`, { renk: ac('var(--crit)', 80), w: h, uc: 'butt' }) + yol(`M${N(x0 + sa)} ${N(yy)} h${N(db)}`, { renk: ac('var(--c-basic)', 70), w: h, uc: 'butt' });
      const n = Math.round((sa + db) / 24); for (let i = 0; i < n; i++) s += alyuvar(x0 + 12 + i * 24, yy + ((i * 5) % 13) - 6, 1, 5);
      if (sa > 60) s += S.t(x0 + sa / 2, yy + 5, 'Systole' + (nor ? ' 2/3' : ''), { a: 'middle', c: 'b k' }); if (db > 60) s += S.t(x0 + sa + db / 2, yy + 5, (S.dar && nor ? 'Dia.' : 'Diastole') + (nor ? ' 1/3' : ''), { a: 'middle', c: 'b k' });
      return s;
    },
    okuma: (p) => (p.rv === 25 && p.ao === 100 ? `<b>Normal right ventricle:</b> cavity pressure is low, and two-thirds of filling occurs in systole ${K8(928)}.` : p.rv > 25 ? `<b>Right ventricular pressure has risen:</b> at the same aortic pressure the systolic pressure difference and filling decrease ${K8(928)}.` : `<b>Aortic pressure has changed:</b> the driving pressure rises and falls with it ${K8(928)}.`)
      + (p.ao > 105 ? ` A normal or slightly high systemic pressure maximises coronary perfusion; vasopressin may be advantageous ${K8(928)}.` : p.ao < 95 ? ` When aortic pressure falls, the shaded area narrows ${K8(928)}.` : '')
  });

  /* ---------- 4. Pulmoner hipertansif kriz ---------- */
  const KR = [
    { k: 0.34, rv: 1, lv: 1, pab: 0.36, sis: 0.92, qp: 0.8, qs: 1, kor: 1, fo: 0, kas: 0.08 },
    { k: 0.85, rv: 1.05, lv: 0.95, pab: 0.86, sis: 0.88, qp: 0.35, qs: 0.9, kor: 0.95, fo: 0, kas: 0.07 },
    { k: 0.88, rv: 1.2, lv: 0.78, pab: 0.95, sis: 0.76, qp: 0.28, qs: 0.65, kor: 0.8, fo: 0, kas: 0.05 },
    { k: 0.94, rv: 1.22, lv: 0.74, pab: 0.8, sis: 0.4, qp: 0.18, qs: 0.25, kor: 0.2, fo: 0, kas: 0.015 },
    { k: 0.55, rv: 1.12, lv: 0.86, pab: 0.66, sis: 0.64, qp: 0.5, qs: 0.6, kor: 0.6, fo: 0, kas: 0.04 },
    { k: 0.16, rv: 1.02, lv: 0.98, pab: 0.36, sis: 0.88, qp: 0.9, qs: 0.95, kor: 1, fo: 0, kas: 0.08 },
    { k: 0.8, rv: 1.08, lv: 0.96, pab: 0.74, sis: 0.78, qp: 0.35, qs: 0.85, kor: 0.8, fo: 1, kas: 0.06 }];
  const KR0 = { k: 0.1, rv: 1, lv: 1, pab: 0.28, sis: 0.95, qp: 1, qs: 1, kor: 1, fo: 0, kas: 0.08 }, KRR = { k: 0.97, rv: 1.22, lv: 0.76, pab: 1, sis: 0.5, qp: 0.12, qs: 0.35, kor: 0.35, fo: 0, kas: 0.03 };
  VIZ.kl37d_kriz = (el) => {
    let kesik = false, onceki = -1, dug = null;
    const ciz = (S, i, t) => {
      if (i !== onceki) { onceki = i; kesik = false; }
      if (dug) { dug.hidden = i !== 5; dug.textContent = kesik ? 'Turn NO back on' : 'Stop NO abruptly'; }
      const a = kesik ? KR[5] : i === 0 ? KR0 : i === 6 ? KR[4] : KR[i - 1], b = kesik ? KRR : KR[i], u = yum(t / 1.8), d = {}; Object.keys(b).forEach((z) => { d[z] = S.lerp(a[z], b[z], u); });
      const dar = S.dar, k = dar ? 0.86 : 0.94, ox = dar ? 36 : 22, oy = dar ? 144 : 50, H = HY(ox, oy, k); let s = '';
      s += g(ox, oy, k, kalp(S, t, { rv: d.rv, lv: d.lv, fo: d.fo, ra: 1 + (d.rv - 1) * 0.6, qp: d.qp, qs: d.qs, koroner: d.kor, kas: d.kas, aoW: 12 + 13 * d.qs, hr: 10, u: { la: 1 - 0.25 * d.fo, lv: 1 - 0.25 * d.fo, ao: 1 - 0.25 * d.fo } }));
      if (i === 3) s += et(S, ...H(162, 272), ...H(dar ? 226 : 240, 350), dar ? 'less flow' : 'coronary flow falls', {});
      if (i === 6) s += et(S, ...H(147, 166), ...H(224, dar ? 64 : 62), 'right → left shunt', {});
      // monitör
      const mx = dar ? 8 : 366, my = dar ? 6 : 12, mw = dar ? 344 : 262, mh = dar ? 100 : 124, mt = S.clamp(t, 0, 1e4);
      s += `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="10" style="fill:var(--chip);stroke:var(--muted);stroke-width:2.4"/>`;
      const gec = (z, w) => { const uu = yum(z / 1.8); return S.lerp(a[w], b[w], z < 0 ? 0 : uu); };
      s += iz(S, mx + 10, my + 12, mw - 20, mh - 24, (z) => gec(z, 'sis') * (0.45 + 0.55 * nabiz(z * 1.9)), mt, { renk: 'var(--crit)', sn: 4 }) + iz(S, mx + 10, my + 12, mw - 20, mh - 24, (z) => gec(z, 'pab') * (0.3 + 0.7 * nabiz(z * 1.9 - 0.02)), mt, { renk: 'var(--c-basic)', sn: 4 });
      s += S.t(mx + 14, my + mh + 18, 'Systemic', { c: 'b k', renk: 'crit' }) + S.t(mx + (dar ? 92 : 84), my + mh + 18, 'Pulmonary artery pressure', { c: 'b k', renk: 'basic' });
      // akciğer
      const ac5 = i === 4 ? 1 : 0, sol = 1 + (0.02 + 0.03 * ac5) * Math.sin(t * 1.7), lk = (dar ? 0.6 : 0.86) * (1 + 0.1 * ac5 * u) * sol, lx = dar ? 72 : 462, ly = dar ? 486 : 180;
      s += g(lx - 105 * lk, ly, lk, akciger(S, 0, 0, 1, 0.3, d.qp));
      if (i === 0) { const q = Math.min(1, t / 1.2) * 22; s += yol(`M${lx} ${ly - 14} V${N(ly - 4 + q)}`, { renk: 'var(--c-clin)', w: 4 }); if (!dar) s += S.t(lx + 12, ly - 2, 'tracheal catheter', { c: 'b k' }); }
      // arteriyol yakın plan
      const ax = dar ? 258 : 544, ay = dar ? 560 : 362, R = dar ? 46 : 50, px = lx + 50 * lk, py = ly + 90 * lk;
      s += yol(`M${N(px)} ${N(py)} L${N(ax - R * 0.7)} ${N(ay - R * 0.75)} M${N(px)} ${N(py)} L${N(ax - R * 0.2)} ${N(ay + (dar ? R : -R))}`, { renk: 'var(--muted)', w: 1.2, kesik: '3 4' }) + `<circle cx="${N(px)}" cy="${N(py)}" r="6" style="fill:none;stroke:var(--ink);stroke-width:1.6"/>` + arteriyol(S, ax, ay, R, d.k, 0);
      if (i === 0) {
        const L = dar ? [['pain', 250, 490, 'middle'], ['hypoxia', 190, 530, 'end'], ['hypercarbia', 188, 612, 'end'], ['acidosis', 258, 636, 'middle'], ['hypothermia', 356, 652, 'end']] : [['hypoxia', 452, 336, 'end'], ['hypercarbia', 452, 372, 'end'], ['acidosis', 462, 412, 'end'], ['hypothermia', 544, 440, 'middle'], ['pain', 634, 412, 'end']];
        L.forEach(([ad, x, y, an], n) => { s += S.t(x, y, ad, { a: an, c: 'b k', renk: 'crit' }); const q = 0.5 + 0.5 * Math.sin(t * 3 + n), A = an === 'middle' ? [x, y + (y < ay ? 6 : -16)] : [x + (an === 'end' && x < ax ? 5 : -14), y - 5 - (x > ax ? 12 : 0)], dx = ax - A[0], dy = ay - A[1], h = Math.hypot(dx, dy), e = h - R - 3 - 3 * q; if (e > 8) s += S.ok([A, [A[0] + (dx / h) * e, A[1] + (dy / h) * e]], { renk: 'crit', w: 2 }); });
      } else if (i === 5) {
        const vx = dar ? 130 : 410, vy = dar ? 634 : 376, vr = dar ? 22 : 30; s += alveoller(vx, vy, vr, 1.05);
        if (!kesik) { for (let n = 0; n < 9; n++) { const q = kes(t * 0.35 + n / 9), y2 = ay + (n % 3 - 1) * R * 0.55; s += nokta(S.lerp(vx + vr * 0.4, ax - R * 0.86 + (n % 3 === 1 ? -2 : 8), q), S.lerp(vy, y2, q), 4.2, 'var(--ok)'); } }
        s += S.t(dar ? 252 : 478, dar ? 640 : 326, kesik ? 'rebound' : 'iNO 20 ppm', { a: 'middle', c: 'b', renk: kesik ? 'crit' : 'ok' });
      } else if (i === 4) s += S.t(dar ? 8 : 372, dar ? 602 : 346, ['PCO₂ 30–35 mm Hg', 'pH > 7.5', 'O₂ ↑'], { c: 'b k', lh: 20 });
      else s += S.t(ax, ay + R + 19, 'Pulmonary arteriole', { a: 'middle', c: 'b k' });
      if (i === 3) { const rx = dar ? 24 : 388, ry = dar ? 640 : 378, rr = 24, w = t * 1.5; s += dar ? '' : yol(`M${N(rx + rr * Math.cos(w))} ${N(ry + rr * Math.sin(w))} A${rr} ${rr} 0 1 1 ${N(rx + rr * Math.cos(w - 1))} ${N(ry + rr * Math.sin(w - 1))}`, { renk: 'var(--crit)', w: 4 }) + S.t(rx, ry + 46, 'cycle', { a: 'middle', c: 'b k', renk: 'crit' }); }
      return s;
    };
    const A = (ad, metin) => ({ ad, metin });
    const son = SEKIL.adim(el, { baslik: 'The cycle of pulmonary hypertensive crisis and its treatment', vb: [640, 450], vbDar: [360, 665], hareket: true, oto: false, ortak: ciz, adimlar: [
      A('Trigger', `Hypoxia, hypercarbia, acidosis, hypothermia, pain or airway manipulation constricts the pulmonary arteriole ${K8(929)}.`),
      A('PVR rises', `The arteriole narrows, pulmonary pressure approaches systemic pressure, and right ventricular afterload rises ${K8(929)}.`),
      A('Right ventricle dilates', `The right ventricle cannot empty and dilates; pulmonary flow and left ventricular preload fall ${K8(929)}.`),
      A('Output falls', `Hypotension causes coronary ischaemia; the right ventricle weakens further and the cycle accelerates ${K8(929)}.`),
      A('Sedation, ventilation', `Sedation, PCO₂ 30–35 mm Hg, pH > 7.5, more O₂ and PEEP that maximises FRC. These are the book's targets ${K8(930)}.`),
      A('Inhaled NO', `Relaxes vascular smooth muscle in the lung. The dose at the authors' institution is 20 ppm ${K8(930)}. Abrupt withdrawal can trigger the crisis again ${K8(930)}. Milrinone lowers systemic resistance together with PVR ${K8(929)}.`),
      A('Atrial shunt', `Even if PVR stays high, the right-to-left shunt fills the left ventricle and preserves output; saturation falls slightly ${K8('928, 930')}. If there is no response, ECMO is considered ${K8(928)}.`)] });
    dug = document.createElement('button'); dug.type = 'button'; dug.className = 'btn kl37d-kes'; dug.hidden = true; dug.textContent = 'Stop NO abruptly';
    el.querySelector('.sk-alt .btn-row').appendChild(dug);
    dug.addEventListener('click', () => {
      kesik = !kesik; const yeni = kesik; el.querySelector('[data-i="5"]').click(); kesik = yeni;
      const cap = el.closest('.viz') && el.closest('.viz').querySelector('.viz-cap'); if (yeni && cap) { const h = `<b>NO was stopped abruptly.</b> The arteriole can constrict again. A sudden rise in pulmonary pressure can trigger the crisis ${K8(930)}.`; cap.innerHTML = window.REF ? window.REF(h) : h; }
    });
    return son;
  };

  /* ---------- 5. PEEP ve PVR ---------- */
  const PV = (x) => (x < 4 ? 1 + 0.11 * (4 - x) ** 2 : 1 + 0.032 * (x - 4) ** 2);
  VIZ.kl37d_pvr = (el) => SEKIL.grafik(el, {
    baslik: 'The U-shaped relationship between PEEP and pulmonary vascular resistance', vb: [640, 460], vbDar: [380, 540],
    x: { min: 0, max: 12, ad: 'PEEP (mm Hg)', adimlar: [0, 3, 5, 12] }, y: { min: 0, max: 7.4, ad: 'PVR (relative)', adimlar: [] },
    param: [{ id: 'p', ad: 'PEEP', min: 0, max: 12, adim: 1, deger: 0, birim: 'mm Hg' }],
    bolgeler: () => [{ x1: 3, x2: 5, renk: 'ok-soft' }], egriler: [{ f: PV, renk: 'accent', w: 3.6 }],
    noktalar: (p) => [{ x: p.p, y: PV(p.p), renk: p.p >= 3 && p.p <= 5 ? 'ok' : 'crit' }],
    ek: (S, p, X, Y) => {
      const v = p.p, k = v < 3 ? 0.42 + 0.19 * v : v <= 5 ? 1 : 1 + 0.055 * (v - 5), sik = S.clamp((v - 5) / 7, 0, 1), dar = S.dar; let s = '';
      // iki komşu alveol ve aralarındaki duvar kapilleri
      const cy = Y(5.2), cx = X(dar ? 4.1 : 4), R = dar ? 46 : 68, r = R * Math.min(1.12, k * 0.97), w = (v < 3 ? 13 + v * 2 : 20) * (1 - 0.8 * sik), gap = w / 2 + 5, AL = 'color-mix(in srgb, var(--c-basic) 12%, var(--paper))';
      const alv = (x, yon) => { let d = ''; for (let j = 0; j <= 60; j++) { const q = (j * Math.PI) / 30, rr = r * (k < 0.95 ? 1 + 0.17 * (0.95 - k) * 2 * Math.sin(q * 7) : 1); let xx = x + rr * Math.cos(q); if (yon * (xx - (cx - yon * gap)) > 0) xx = cx - yon * gap; d += (j ? 'L' : 'M') + N(xx) + ' ' + N(cy + rr * Math.sin(q)); } return yol(d + 'Z', { dolgu: AL, renk: KASK, w: 4 - 1.8 * sik }); };
      s += yol(`M${N(cx)} ${N(cy - R - 14)} V${N(cy + R + 14)}`, { renk: KASK, w: w + 5, uc: 'butt' }) + yol(`M${N(cx)} ${N(cy - R - 14)} V${N(cy + R + 14)}`, { renk: ac(kan(0.15), 80), w, uc: 'butt' });
      const n = Math.round(7 - 5 * sik) - (v < 3 ? 2 : 0); for (let i = 0; i < n; i++) s += `<ellipse cx="${N(cx)}" cy="${N(cy - R + ((i + 0.5) * 2 * R) / n)}" rx="${N(Math.min(7, w * 0.36))}" ry="${N(5 + 4 * sik)}" style="fill:${kan(0.2 + (0.6 * i) / 7)};stroke:${koyu(kan(0.5), 55)};stroke-width:1"/>`;
      s += alv(cx - gap - r * 0.86, 1) + alv(cx + gap + r * 0.86, -1);
      if (sik > 0.1) [-1, 1].forEach((d) => { const x = cx + d * (gap + 34); s += S.ok([[x, cy], [cx + d * (gap + 5), cy]], { renk: 'crit', w: 2 + 2 * sik }); });
      s += S.t(cx, cy - R - 24, v < 3 ? 'Poorly aerated' : v <= 5 ? 'Alveolus open' : 'Alveolar capillaries compressed', { a: 'middle', c: 'b k' });
      const ax = X(dar ? 10.2 : 9.4), ar = dar ? 34 : 44; s += arteriyol(S, ax, cy, ar, v < 3 ? 0.95 - 0.24 * v : 0.15, 0.05) + S.t(ax, cy + ar + 20, dar ? 'Arteriole' : 'Precapillary vessel', { a: 'middle', c: 'b k' });
      s += S.t(X(p.p) + (p.p > 10 ? -12 : 12), Y(PV(p.p)) + 24, 'PVR', { c: 'b k', a: p.p > 10 ? 'end' : undefined }) + S.t(X(4), Y(0.35), '3–5', { a: 'middle', c: 'b k', renk: 'ok' });
      return s;
    },
    okuma: (p) => (p.p < 3 ? `<b>Low PEEP:</b> the airways close, and hypoxic vasoconstriction raises PVR ${K8(929)}.` : p.p <= 5 ? `<b>PEEP 3–5 mm Hg:</b> narrowing of the capillary and precapillary vessels is prevented ${K8(929)}.` : `<b>PEEP above 5 mm Hg:</b> the stretched alveolus compresses the capillary network; PVR rises and pulmonary flow falls ${K8(929)}.`)
  });

  /* ---------- 6. Solunum hızı ---------- */
  VIZ.kl37d_solunum = (el) => SEKIL.sahne(el, {
    baslik: 'Positive-pressure breath, arterial pressure and pulmonary flow', vb: [640, 480], vbDar: [360, 610], hareket: true,
    param: [{ id: 'h', ad: 'Respiratory rate', min: 15, max: 40, adim: 1, deger: 20, birim: '/min' }],
    ciz: (S, t, p) => {
      const T = 60 / p.h, Ti = 0.9, dar = S.dar, sn = 8;
      const hava = (z) => { const f = kes(z / T) * T, son = 1 - Math.exp(-(T - Ti) / 0.3), e0 = (1 - son) * 0.9; return f < Ti ? e0 + (0.95 - e0) * (1 - Math.exp(-f / 0.22)) : 0.95 * Math.exp(-(f - Ti) / 0.3); };
      const x0 = dar ? 12 : 122, w = dar ? 336 : 504, y = dar ? [30, 130, 250] : [16, 104, 200], h = dar ? [62, 80, 62] : [66, 74, 66]; let s = '';
      // inspirasyon bantları
      for (let n = Math.floor((t - sn) / T); n * T < t; n++) { const a = S.clamp(n * T, t - sn, t), b = S.clamp(n * T + Ti, t - sn, t); if (b > a) s += `<rect x="${N(x0 + ((a - t + sn) / sn) * w)}" y="${y[0] - 4}" width="${N(((b - a) / sn) * w)}" height="${y[2] + h[2] - y[0] + 4}" style="fill:var(--c-basic-soft);opacity:.75"/>`; }
      let ort = 0; for (let i = 0; i < 40; i++) ort += hava((i / 40) * T) / 40;
      s += iz(S, x0, y[0], w, h[0], hava, t, { renk: 'var(--c-basic)', sn, n: 200 }) + yol(`M${x0} ${N(y[0] + h[0] * (1 - ort))} H${x0 + w}`, { renk: 'var(--warn)', w: 2.4, kesik: '6 4' });
      s += iz(S, x0, y[1], w, h[1], (z) => 0.12 + 0.6 * nabiz(z * 2.1) + 0.24 * hava(z - 0.15), t, { renk: 'var(--crit)', sn, n: 260 });
      s += iz(S, x0, y[2], w, h[2], (z) => 0.95 - 0.85 * hava(z), t, { renk: 'var(--accent)', sn, n: 200, alan: 1 });
      y.forEach((yy, i) => { s += yol(`M${x0} ${yy + h[i]} h${w}`, { renk: 'var(--line)', w: 1.4 }); const ad = [['Airway', 'pressure'], ['Arterial', 'pressure'], ['Pulmonary', 'flow']][i]; s += dar ? S.t(x0, yy - 9, ad.join(' '), { c: 'b k' }) : S.t(8, yy + h[i] / 2, ad, { c: 'b k' }); });
      s += S.t(x0 + w - 4, y[0] + h[0] * (1 - ort) - 6, 'mean', { a: 'end', c: 'b k', renk: 'warn' });
      // akciğerden sol atriyuma sıkılan kan
      const b = hava(t), ak = dar ? 0.82 : 0.92, ax = dar ? 8 : 70, ay = dar ? 346 : 300, hk = dar ? 0.42 : 0.42, hx = dar ? 206 : 346, hy = dar ? 326 : 278, bk = ak * (0.9 + 0.12 * b);
      const P = [[ax + 170 * ak, ay + 78 * ak], [ax + 205 * ak, ay + 84 * ak], [hx - 14 * hk, hy + 152 * hk]];
      s += boru(S, P, 12, 1) + g(ax + 105 * (ak - bk), ay + 70 * (ak - bk), bk, akciger(S, 0, 0, 1, 0.7, 1 - 0.6 * b)) + g(hx, hy, hk, kalp(S, t, { la: 0.94 + 0.16 * b, lv: 0.94 + 0.08 * b, qp: 1 - 0.7 * b, qs: 0.8 + 0.4 * b, paDal: 14 })) + akim(S, P, t, { n: 3, r: 2.5 + 3 * b, hiz: 0.6 });
      s += S.t(hx + (dar ? 56 : 160), hy + (dar ? 178 : 40), dar ? (b > 0.45 ? 'Inspiration' : 'Expiration') : b > 0.45 ? ['Inspiration:', 'blood is squeezed into the left atrium'] : ['Expiration:', 'blood enters the lung'], { c: 'b k', a: dar ? 'middle' : undefined });
      // hız cetveli
      const r0 = dar ? 24 : 520, r1 = dar ? 336 : 620, ry = dar ? 560 : 418, X = (v) => r0 + ((v - 15) / 25) * (r1 - r0);
      s += `<rect x="${N(X(15))}" y="${ry - 7}" width="${N(X(25) - X(15))}" height="14" rx="4" style="fill:var(--ok)"/>` + yol(`M${r0} ${ry} H${r1}`, { renk: 'var(--ink)', w: 2 }) + [15, 25, 40].map((v) => S.t(X(v), ry + 24, String(v), { a: 'middle', c: 'k m' })).join('') + nokta(X(p.h), ry, 8, p.h <= 25 ? 'var(--accent)' : 'var(--crit)') + S.t((r0 + r1) / 2, ry + 42, 'breaths/min', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => (p.h <= 25 ? `<b>${p.h}/min:</b> a long expiration allows time for pulmonary flow. With each breath the arterial trace rises slightly: blood is pushed from the lung into the left atrium ${K8(929)}.` : `<b>${p.h}/min:</b> expiration is shortened and the time left for pulmonary flow is reduced; mean airway pressure and right ventricular afterload can rise ${K8(929)}.`)
  });

  /* ---------- 7. Pulmoner vazodilatörler ---------- */
  const VZ = { no: { p: 0.95, s: 0.35 }, pg: { p: 0.9, s: 0.9 }, sil: { p: 0.9, s: 0.42 }, mi: { p: 0.8, s: 0.78 }, ad: { p: 0.95, s: 0.35 } };
  VIZ.kl37d_no = (el) => ekli(el, {
    baslik: 'Where the effect of pulmonary vasodilators ends', vb: [640, 460], vbDar: [360, 620], hareket: true,
    secenek: { id: 'i', ad: 'Drug', liste: [{ d: 'no', ad: 'Inhaled NO' }, { d: 'pg', ad: 'IV prostacyclin / PGE₁' }, { d: 'sil', ad: 'Sildenafil' }, { d: 'mi', ad: 'Milrinone' }, { d: 'ad', ad: 'Adenosine / ATP' }] },
    ciz: (S, t, p) => {
      const D = VZ[p.i], u = yum((t - 0.8) / 2), dar = S.dar, hs = p.en === 'h'; let s = '';
      const pa = S.lerp(0.3, D.p, u), sa = S.lerp(0.35, D.s, u);
      const px0 = 10, px1 = dar ? 214 : 262, py = dar ? 196 : 196, sx0 = dar ? 130 : 408, sx1 = dar ? 350 : 630, sy = dar ? 500 : 372, hk = dar ? 0.44 : 0.5, hx = dar ? 206 : 268, hy = dar ? 196 : 118;
      const G = [[px1 - 4, py], [px1 + 10, py + 2], [hx - 14 * hk, hy + (dar ? 152 : 152) * hk]], C = dar ? [[hx + 306 * hk, hy + 360 * hk], [hx + 306 * hk, 420], [300, 440], [90, 440], [70, 470], [90, 500], [132, 500]] : [[hx + 306 * hk, hy + 355 * hk], [hx + 306 * hk, 336], [424 - 40 + 12, 372], [412, 372]];
      s += boru(S, C, 15, 1) + boru(S, G, 15, 0.9);
      s += g(hx, hy, hk, kalp(S, t, { kas: p.i === 'mi' ? 0.06 + 0.1 * u : 0.06, qp: 0.5 + 0.5 * pa }));
      s += uzunDamar(S, px0, px1, py, 46, pa, 0, 0.9, { hasar: hs }) + uzunDamar(S, sx0, sx1, sy, 46, sa, 1, 0.75);
      for (let n = 0; n < 5; n++) { const q = kes(t * (0.1 + 0.12 * pa) + n / 5); s += alyuvar(S.lerp(px0 + 8, px1 - 8, q), py + ((n * 7) % 11) - 5, 0.05 + 0.85 * q); const r = kes(t * 0.2 + n / 5); s += alyuvar(S.lerp(sx0 + 8, sx1 - 8, r), sy + ((n * 5) % 11) - 5, 1 - 0.25 * r); }
      const vx = dar ? 108 : 136, vy = 92; s += alveoller(vx, vy, 34, 1.1);
      s += S.t(px0, py + 62, 'Pulmonary vascular bed', { c: 'b k' }) + S.t(sx0 + (dar ? 8 : 0), sy + 60, 'Systemic arteriole', { c: 'b k' });
      const IL = 'var(--ok)', tum = [[px0, py], [px1, py], ...egri(G), ...(dar ? [[hx + 92, hy + 70], [hx + 95, hy + 110], [hx + 306 * hk, hy + 60]] : [[hx + 116, hy + 78], [hx + 108, hy + 128], [hx + 100, hy + 60], [hx + 120, hy + 8], [hx + 153, hy + 60]]), ...egri(C), [sx1, sy]];
      if (p.i === 'no') for (let n = 0; n < 12; n++) { const q = kes(t * 0.22 + n / 12), x = px0 + 24 + ((n * 47) % (px1 - px0 - 50)), kaca = n % 3 === 0, hedef = py + (kaca ? -2 : -24), sn = kaca && q > 0.75 ? (1 - q) * 4 : 1; s += nokta(S.lerp(vx + ((n % 5) - 2) * 12, x, yum(q * 1.4)), S.lerp(vy + 14, hedef, yum(q * 1.4)), 4.4, kaca && q > 0.75 ? 'var(--muted)' : IL, sn); }
      else if (p.i === 'pg' || p.i === 'mi') for (let n = 0; n < 16; n++) { const a = S.boyunca(tum, kes(t * 0.07 + n / 16)); s += nokta(a[0], a[1] + (n % 2 ? 5 : -5), 4.4, IL); }
      else if (p.i === 'ad') for (let n = 0; n < 9; n++) { const q = kes(t * 0.2 + n / 9); s += nokta(S.lerp(px0, px1 + 14, q), py + (n % 2 ? 6 : -6), 4.6, IL, q > 0.7 ? Math.max(0, (1 - q) / 0.3) : 1); }
      // düz kas hücresi yakın plan: cGMP ve PDE-5
      if (p.i === 'sil') {
        const cx = dar ? 92 : 134, cy = dar ? 316 : 352, w = dar ? 84 : 120; s += yol(`M${cx} ${py + 34} L${cx - w * 0.6} ${cy - 34} M${cx} ${py + 34} L${cx + w * 0.6} ${cy - 34}`, { renk: 'var(--muted)', w: 1.2, kesik: '3 4' }) + yol(`M${cx - w} ${cy} C${cx - w * 0.5} ${cy - 48} ${cx + w * 0.5} ${cy - 48} ${cx + w} ${cy} C${cx + w * 0.5} ${cy + 48} ${cx - w * 0.5} ${cy + 48} ${cx - w} ${cy} Z`, { dolgu: KAS, renk: KASK, w: 2.4 });
        const m = Math.round(3 + 11 * u); for (let n = 0; n < m; n++) s += nokta(cx - w * 0.62 + ((n * 37) % 100) / 100 * w * 0.95, cy - 16 + ((n * 23) % 33), 4.6, 'var(--accent)');
        const mk = cx + w * 0.6, ac1 = (1 - u) * 9 * Math.abs(Math.sin(t * 5)) + 3; s += yol(`M${mk - 18} ${N(cy - ac1)} L${mk + 8} ${N(cy + ac1 * 0.6)} M${mk - 18} ${N(cy + ac1)} L${mk + 8} ${N(cy - ac1 * 0.6)}`, { renk: 'var(--ink)', w: 3 }) + `<circle cx="${mk + 12}" cy="${N(cy - 6)}" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.6"/><circle cx="${mk + 12}" cy="${N(cy + 6)}" r="5" style="fill:none;stroke:var(--ink);stroke-width:2.6"/>`;
        if (u > 0.3) s += yol(`M${mk - 20} ${cy - 16} L${mk + 18} ${cy + 16}`, { renk: 'var(--crit)', w: 4 });
        s += S.t(cx - w * 0.45, cy + (dar ? 56 : 56), 'cGMP accumulates', { a: 'middle', c: 'b k' }) + S.t(dar ? mk - 8 : mk + 20, cy + (dar ? 74 : 56), 'PDE-5 inhibited', { a: 'middle', c: 'b k' });
      }
      // göstergeler
      const ox = dar ? [250, 318] : [514, 590], oy = dar ? 14 : 30, oh = dar ? 120 : 190;
      s += olcer(S, ox[0] - 12, oy, 24, oh, pa, 'var(--c-basic)') + olcer(S, ox[1] - 12, oy, 24, oh, sa, 'var(--crit)') + S.t(ox[0], oy + oh + 19, ['Pulmonary', 'diameter'], { a: 'middle', c: 'b k' }) + S.t(ox[1], oy + oh + 19, ['Systemic', 'diameter'], { a: 'middle', c: 'b k' });
      return s;
    },
    metin: (p) => ({
      no: `<b>Inhaled NO</b> passes from the alveolus to the smooth muscle; the part that enters the blood is rapidly inactivated by haemoglobin, and the systemic vessels are unchanged ${K8(930)}.` + (p.en === 'h' ? ` Because it acts directly on smooth muscle, it remains effective despite endothelial injury caused by CPB ${K8(930)}.` : ''),
      pg: `<b>Prostacyclin and PGE₁</b> relax both beds; systemic hypotension seriously limits their use ${K8(930)}.`,
      sil: `<b>Sildenafil</b> selectively inhibits PDE-5, which breaks down cGMP; its pulmonary effect is relatively selective and it is synergistic with NO ${K8(930)}.`,
      mi: `<b>Milrinone</b> lowers PVR and SVR and increases contractility; its effect is not limited to the pulmonary bed ${K8(929)}.`,
      ad: `<b>Adenosine and ATP</b>, given into the right heart, cause potent vasodilatation lasting seconds; once they reach the systemic circulation the effect is lost ${K8(930)}.`
    })[p.i]
  }, [{ id: 'en', ad: 'Endothelium', liste: [['s', 'Endothelium intact'], ['h', 'Damaged by CPB']] }]);

  /* ---------- 8. Heparin, antitrombin, trombin ---------- */
  const zincir = (x, y, w, op = 1) => { let d = `M${N(x)} ${N(y)}`; for (let i = 1; i <= 6; i++) d += `L${N(x + (w * i) / 6)} ${N(y + (i % 2 ? -5 : 0))}`; return yol(d, { renk: 'var(--c-clin)', w: 4.5, op }) + [0, 2, 4, 6].map((i) => `<circle cx="${N(x + (w * i) / 6)}" cy="${N(y)}" r="3.4" style="fill:var(--c-clin);opacity:${op}"/>`).join(''); };
  const antit = (x, y) => yol(`M${N(x - 15)} ${N(y - 4)} C${N(x - 16)} ${N(y + 18)} ${N(x + 16)} ${N(y + 18)} ${N(x + 15)} ${N(y - 4)} L${N(x + 7)} ${N(y - 5)} Q${N(x)} ${N(y + 7)} ${N(x - 7)} ${N(y - 5)} Z`, { dolgu: ac('var(--c-basic)', 78), renk: koyu('var(--c-basic)'), w: 2 });
  const trom = (x, y, on) => yol(`M${N(x - 10)} ${N(y - 9)} Q${N(x)} ${N(y - 17)} ${N(x + 10)} ${N(y - 9)} Q${N(x + 13)} ${N(y)} ${N(x + 6)} ${N(y + 4)} L${N(x)} ${N(y + 10)} L${N(x - 6)} ${N(y + 4)} Q${N(x - 13)} ${N(y)} ${N(x - 10)} ${N(y - 9)} Z`, { dolgu: on ? 'var(--warn)' : 'var(--chip)', renk: on ? koyu('var(--warn)') : 'var(--muted)', w: 2 });
  VIZ.kl37d_heparin = (el) => ekli(el, {
    baslik: 'Heparin, antithrombin and thrombin', vb: [640, 400], vbDar: [360, 600], hareket: true, sure: 14, dongu: false,
    secenek: { id: 'd', ad: 'Antithrombin', liste: [{ d: 'n', ad: 'Normal antithrombin' }, { d: 'y', ad: 'Neonate with CHD: about 50%' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, x0 = 10, x1 = dar ? 350 : 468, y0 = 34, h = dar ? 310 : 318, prot = p.pr === 'p', AT = p.d === 'n' ? 8 : 4; let s = '';
      s += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${h}" style="fill:${ac(kan(0.9), 17)}"/>`;
      [y0, y0 + h].forEach((y, j) => { s += yol(`M${x0} ${y} H${x1}`, { renk: KAS, w: 18, uc: 'butt' }) + yol(`M${x0} ${y + (j ? 10 : -10)} H${x1}`, { renk: KASK, w: 2.4, uc: 'butt' }); const m = dar ? 8 : 11; for (let i = 0; i < m; i++) s += `<ellipse cx="${N(x0 + ((i + 0.5) * (x1 - x0)) / m)}" cy="${y + (j ? -9 : 9)}" rx="${N(((x1 - x0) / m) * 0.46)}" ry="4" style="fill:var(--paper);stroke:${KASK};stroke-width:1.3"/>`; });
      for (let i = 0; i < 9; i++) s += `<g style="opacity:.32">${alyuvar(S.lerp(x0 + 12, x1 - 12, kes(t * 0.05 + i / 9)), y0 + 30 + ((i * 67) % (h - 60)), 0.9, 9)}</g>`;
      const sut = dar ? 3 : 4, sat = dar ? 3 : 2, Pz = []; for (let i = 0; i < 8; i++) Pz.push([x0 + ((i % sut) + 0.5) * ((x1 - x0) / sut), y0 + 72 + Math.floor(i / sut) * ((h - 76) / sat)]);
      const sira = [0, 3, 5, 6, 1, 2, 4, 7]; // ilk 4’ü yarım antitrombinde de tutulanlar
      const serbest = []; let alt = '', ust = '';
      sira.forEach((k, r) => {
        const [bx, by] = Pz[k], sal = Math.sin(t * 1.3 + k) * 4, x = bx + sal, y = by + Math.cos(t * 1.1 + k) * 3, var_ = r < AT, yak = var_ ? yum((t - 0.3 * r - 0.4) / 0.9) : 0;
        if (var_) { const ay = S.lerp(y + 56, y + 11, yak); ust += antit(x, ay + 3); }
        const hx = x - 21, hy = y + 34 + (var_ ? (1 - yak) * 28 : 4); // heparin zinciri
        if (!prot) ust += zincir(hx, hy, 42); else { const b = yum((t - 1 - 0.15 * r) / 1.2), op = 1 - 0.82 * yum((t - 4.5) / 2); ust += zincir(hx, hy + 14 * b, 42, op) + [0, 1, 2, 3].map((q) => nokta(hx + 4 + q * 12, hy + 14 * b + S.lerp(54, 6, b), 5, 'var(--accent)', op)).join(''); }
        const on = !var_ || yak < 0.8; ust += trom(x, y, on); if (!var_) serbest.push([x, y, t - 1 - 0.3 * r]);
      });
      serbest.forEach(([x, y, z], i) => { const b = yum(z / 4); if (b > 0) for (let q = 0; q < 4; q++) { const a = q * 1.57 + i * 0.6 + 0.4, L = 62 * b; alt += yol(`M${N(x)} ${N(y)} q${N(Math.cos(a) * L * 0.5 - 9)} ${N(Math.sin(a) * L * 0.5 + 9)} ${N(Math.cos(a) * L)} ${N(S.clamp(Math.sin(a) * L, y0 + 14 - y, y0 + h - 14 - y))}`, { renk: koyu('var(--warn)', 76), w: 2.6, op: 0.75 }); } });
      s += `<svg x="${x0}" y="${y0}" width="${x1 - x0}" height="${h}" viewBox="${x0} ${y0} ${x1 - x0} ${h}">${alt}</svg>` + ust;
      // gösterge
      const u = prot ? yum((t - 4) / 2) : 0, act = S.lerp(0.84, 0.2, u), tr = (p.d === 'n' ? 0.14 : 0.55) * yum(0.3 + t / 3);
      const gx = dar ? [60, 160] : [510, 590], gy = dar ? 386 : 30, gh = dar ? 130 : 210;
      s += olcer(S, gx[0] - 13, gy, 26, gh, act, 'var(--c-clin)') + (prot ? '' : olcer(S, gx[1] - 13, gy, 26, gh, tr, 'var(--warn)'));
      const y48 = gy + gh - 4 - (gh - 8) * 0.62; s += yol(`M${gx[0] - 22} ${N(y48)} h44`, { renk: 'var(--ink)', w: 2.2 }) + S.t(gx[0] + (dar ? -24 : -16), y48 - 6, dar ? '' : '', {}) + S.t(gx[0], gy + gh + 20, ['ACT', dar ? '— 480 s' : '— 480 s'], { a: 'middle', c: 'b k' }) + (prot ? '' : S.t(gx[1], gy + gh + 20, ['Thrombin', 'generation'], { a: 'middle', c: 'b k' }));
      // gösterim anahtarı
      const L = dar ? [[222, 396], [222, 440], [222, 484], [222, 528]] : [[500, 306], [500, 342], [500, 378], [0, 0]];
      s += zincir(L[0][0] - 10, L[0][1] + 2, 34) + S.t(L[0][0] + 36, L[0][1] + 5, 'heparin', { c: 'k' }) + antit(L[1][0] + 6, L[1][1]) + S.t(L[1][0] + 36, L[1][1] + 7, 'antithrombin', { c: 'k' }) + trom(L[2][0] + 6, L[2][1], true) + S.t(L[2][0] + 36, L[2][1] + 5, 'thrombin', { c: 'k' });
      if (prot) s += dar ? nokta(L[3][0] + 6, L[3][1], 6, 'var(--accent)') + S.t(L[3][0] + 36, L[3][1] + 5, 'protamine', { c: 'k' }) : nokta(18, 384, 6, 'var(--accent)') + S.t(32, 389, 'protamine 2–4 mg/kg', { c: 'b k' });
      return s;
    },
    metin: (p) => p.pr === 'p' ? `<b>Protamine</b> binds heparin, and antithrombin loses its accelerator. Generally 2–4 mg/kg ${K8(931)}.`
      : p.d === 'n' ? `<b>Normal antithrombin:</b> heparin accelerates the capture of thrombin by antithrombin; the target before CPB is ACT &gt; 480 s ${K8(931)}.` : `<b>About 50% antithrombin:</b> heparin is present but its partner is scarce. The ACT may be prolonged while free thrombin continues to generate fibrin ${K8(931)}.`
  }, [{ id: 'pr', ad: 'Protamine', liste: [['h', 'On heparin'], ['p', 'Protamine given']] }]);

  /* ---------- 9. Pıhtılaşma profili (Şekil 78.13) ---------- */
  const PT_ = [['PTT', 'warn', [100, 378, 277, 253, 155], 'z'], ['PT', 'ok', [100, 360, 207, 187, 165], 'z'], ['ACT', 'crit', [100, 360, 125, 110, 112], 'z'], ['Bleeding time', 'basic', [100, 250, 218, 207, 171], 'z'], ['Fibrinogen', 'clin', [100, 45, 47, 45, 52], 'f'], ['Antithrombin III', 'accent', [100, 42, 40, 38, 45], 'f'], ['Platelets', 'muted', [100, 31, 27, 31, 36], 'f']];
  const ROM = ['I', 'II', 'III', 'IV', 'V'];
  VIZ.kl37d_pihti = (el) => SEKIL.grafik(el, {
    baslik: 'Coagulation profile from before CPB to the ICU', vb: [640, 420], vbDar: [380, 470],
    x: { min: 0.85, max: 6.7, ad: 'Stage', adimlar: [] }, y: { min: 0, max: 400, ad: 'Relative to control (%)', adimlar: [0, 100, 200, 300, 400] },
    secenek: { id: 's', ad: 'Measurement', liste: [{ d: 't', ad: 'All' }, { d: 'z', ad: 'Times' }, { d: 'f', ad: 'Factors and platelets' }] },
    param: [{ id: 'e', ad: 'Stage (1–5 = I–V)', min: 1, max: 5, adim: 1, deger: 2 }], egriler: [],
    ek: (S, p, X, Y) => {
      let s = `<rect x="${N(X(1))}" y="${N(Y(400))}" width="${N(X(2) - X(1))}" height="${N(Y(0) - Y(400))}" style="fill:var(--crit-soft);opacity:.6"/>` + S.t(X(1.5), Y(400) + 16, 'CPB', { a: 'middle', c: 'k m' }) + S.t(X(5), Y(400) + 16, 'ICU', { a: 'middle', c: 'k m' });
      s += yol(`M${N(X(0.85))} ${N(Y(100))} H${N(X(5))}`, { renk: 'var(--ink)', w: 1.6, kesik: '5 4' }) + `<rect x="${N(X(p.e) - 9)}" y="${N(Y(400))}" width="18" height="${N(Y(0) - Y(400))}" rx="4" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.2;opacity:.8"/>`;
      ROM.forEach((r, i) => { s += S.t(X(i + 1), Y(0) + 18, r, { a: 'middle', c: i + 1 === p.e ? 'b k' : 'k m' }); });
      const L = PT_.filter((q) => p.s === 't' || q[3] === p.s), et2 = L.map((q) => ({ q, y: Y(q[2][4]) })).sort((a, b) => a.y - b.y), ar = 18;
      for (let k = 0; k < 60; k++) for (let i = 1; i < et2.length; i++) { const f = ar - (et2[i].y - et2[i - 1].y); if (f > 0) { et2[i].y += f / 2; et2[i - 1].y -= f / 2; } }
      L.forEach(([, r, v]) => { s += S.cizgi(v.map((z, i) => [X(i + 1), Y(z)]), { renk: r, w: 3 }) + v.map((z, i) => nokta(X(i + 1), Y(z), i + 1 === p.e ? 6 : 4, S.renk(r))).join(''); });
      et2.forEach(({ q, y }) => { s += yol(`M${N(X(5) + 6)} ${N(Y(q[2][4]))} L${N(X(5) + 17)} ${N(y)}`, { renk: S.renk(q[1]), w: 1.4 }) + S.t(X(5) + 20, y + 5, S.dar ? { 'Bleeding time': 'Bleeding t.', 'Antithrombin III': 'AT III' }[q[0]] || q[0] : q[0], { c: 'b k', renk: q[1] }); });
      return s;
    },
    okuma: (p) => `<b>Stage ${ROM[p.e - 1]}.</b> ` + [`Baseline: all measurements are taken as 100%.`, 'The effects of heparin and dilution are both evident.', 'ACT approaches baseline; PT and PTT remain prolonged, and the platelet count and fibrinogen level are low.', 'On leaving the operating theatre the picture is largely the same.', `The abnormality persists, but on its own it is not an indication for transfusion of blood products ${K8(933)}.`][p.e - 1]
      + (p.e > 1 ? ' ' + PT_.filter((q) => p.s === 't' || q[3] === p.s).map((q) => `${q[0]} ~${q[2][p.e - 1]}%`).join(' · ') + ` ${K8(931)}.` : ` ${K8(931)}`)
  });

  /* ---------- 10. Kanama algoritması ---------- */
  VIZ.kl37d_kanama = (el) => {
    // satır: [tür, yazı, yan yazı, yan etiketi, aşağı etiketi, adım]
    const R = [['k', ['Clinical bleeding', 'present?'], ['For abnormal results alone', 'do not give blood products'], 'No', 'Yes', 0], ['k', ['Surgical source', 'present?'], ['Surgical haemostasis'], 'Yes', 'No', 1], ['k', ['ACT', 'prolonged?'], ['Is the protamine adequate?', 'Platelets, fibrinogen?'], 'Yes', 'No', 2], ['e', ['Warm, consider platelets'], null, '', '', 3], ['k', ['Bleeding', 'continuing?'], ['Reassess'], 'No', 'Yes', 4], ['e', ['Replace what is missing'], null, '', '', 4], ['k', ['Still', 'severe?'], ['Reassess'], 'No', 'Yes', 5], ['e', ['3-factor PCC'], ['rFVIIa only', 'as rescue therapy'], 'Or', '', 5]];
    const ciz = (S, i, t) => {
      const dar = S.dar, cx = dar ? 92 : 112, ox = dar ? 190 : 222, y0 = dar ? 178 : 40, gw = dar ? 86 : 92; let s = '', y = y0;
      const Ys = R.map((r) => { const yy = y; y += r[0] === 'k' ? 76 : 58; return yy + (r[0] === 'k' ? 0 : -8); });
      R.forEach((r, n) => {
        const on = r[5] === i, gec = r[5] < i, op = on ? 1 : gec ? 0.75 : 0.32, yy = Ys[n]; let q = '';
        if (n < R.length - 1) { const alt = yy + (r[0] === 'k' ? 33 : 17), ust = Ys[n + 1] - (R[n + 1][0] === 'k' ? 33 : 17); q += S.ok([[cx, alt], [cx, ust]], { renk: on || gec ? 'accent' : 'muted', w: 2.6 }) + (r[4] ? S.t(cx + 8, (alt + ust) / 2 + 4, r[4], { c: 'b k' }) : ''); }
        if (r[2]) { const x = r[0] === 'k' ? cx + gw : cx + 86; q += S.ok([[x, yy], [ox + (dar ? 0 : 20), yy]], { renk: on ? 'crit' : 'muted', w: 2.4 }); const tx = ox + (dar ? 5 : 26); q += S.t(dar ? tx : (x + ox + 20) / 2, yy - (dar ? 14 : 7), dar ? '' : r[3], { a: 'middle', c: 'b k' }); const sat = dar ? [r[3] + ':', ...r[2]] : r[2]; q += S.t(tx, yy + 5 - (sat.length - 1) * 8.5, sat, { c: 'k' + (on ? ' b' : '') }); }
        q += r[0] === 'k' ? yol(`M${cx} ${yy - 33} L${cx + gw} ${yy} L${cx} ${yy + 33} L${cx - gw} ${yy} Z`, { dolgu: on ? 'var(--accent-soft)' : 'var(--paper)', renk: on ? 'var(--accent)' : 'var(--muted)', w: on ? 3 : 1.8 }) : `<rect x="${cx - 88}" y="${yy - 17}" width="176" height="34" rx="17" style="fill:${on ? 'var(--ok-soft)' : 'var(--paper)'};stroke:${on ? 'var(--ok)' : 'var(--muted)'};stroke-width:${on ? 3 : 1.8}"/>`;
        q += S.t(cx, yy + 5 - (r[1].length - 1) * 7.5, r[1], { a: 'middle', c: 'b k', lh: 15 });
        s += `<g style="opacity:${op}">${q}</g>`;
      });
      // yırtık damar
      const vx = dar ? 180 : 530, vy = dar ? 88 : 250, W = dar ? 168 : 98, r = dar ? 26 : 34, yrt = 26, u = yum(t / 1.6), ak = [1, 1, 0.9, 0.55, 0.25, 0.05][i] + (1 - u) * 0.12; let q = '';
      const ust = `M${vx - W} ${vy - r} H${vx - yrt} M${vx + yrt} ${vy - r} H${vx + W}`;
      q += `<rect x="${vx - W}" y="${vy - r}" width="${2 * W}" height="${2 * r}" style="fill:${ac(kan(1), 78)}"/>` + yol(ust + ` M${vx - W} ${vy + r} H${vx + W}`, { renk: KASK, w: 15, uc: 'butt' }) + yol(ust + ` M${vx - W} ${vy + r} H${vx + W}`, { renk: KAS, w: 10, uc: 'butt' });
      for (let n = 0; n < 9; n++) { const z = kes(t * 0.2 + n / 9); q += alyuvar(vx - W + 8 + z * (2 * W - 16), vy + ((n * 11) % 29) - 14, 1, 6.5); }
      const m = Math.round(12 * ak); for (let n = 0; n < m; n++) { const z = kes(t * 0.5 + n / Math.max(1, m)), a = ((n * 37) % 9) / 9 - 0.5; q += `<g style="opacity:${N((1 - z * 0.7) * 10) / 10}">${alyuvar(vx + a * (20 + 80 * z), vy - r + 4 - z * (dar ? 40 : 84), 1, 6)}</g>`; }
      const tromb = (n, b) => { let d = ''; for (let j = 0; j < n; j++) { const x = vx - yrt + 4 + ((j * 13) % (2 * yrt - 6)), yy = vy - r - 8 + ((j * 7) % 20); d += yol(`M${N(x - 7)} ${N(yy)} l4 -5 l5 2 l5 -3 l1 6 l4 4 l-6 2 l-3 5 l-4 -5 Z`, { dolgu: ac('var(--c-clin)', 62), renk: koyu('var(--c-clin)'), w: 1.3, op: b }); } return d; };
      const lif = (n, b) => { let d = ''; for (let j = 0; j < n; j++) { const a = (j * 29) % 60; d += `M${vx - 36 + a * 0.5} ${N(vy - r - 16 + ((j * 17) % 34))} q${14 + (j % 3) * 8} ${j % 2 ? -14 : 13} ${40 - (j % 4) * 5} ${(j % 5) * 3 - 6} `; } return yol(d, { renk: koyu('var(--warn)', 82), w: 2.4, op: b }); };
      if (i === 1) q += [0, 1, 2, 3].map((n) => yol(`M${vx - 22 + n * 14} ${vy - r - 12} l7 24`, { renk: 'var(--ink)', w: 2.4, op: u })).join('');
      if (i === 2) q += [0, 1, 2].map((n) => zincir(vx - W + 20 + n * (W * 0.66), vy - 4 + (n % 2) * 14, 34)).join('');
      if (i >= 3) q += tromb(i === 3 ? Math.round(3 + 11 * u) : 14, 1); if (i >= 4) q += lif(i === 4 ? Math.round(2 + 9 * u) : Math.round(11 + 13 * u), 0.9);
      s += q + S.t(vx, vy + r + 24, ['Bleeding vessel', 'Check the suture line', 'Residual heparin?', 'Platelet plug', 'Fibrin mesh', 'Sound clot'][i], { a: 'middle', c: 'b k' });
      return s;
    };
    const A = (ad, metin) => ({ ad, metin });
    return SEKIL.adim(el, { baslik: 'Decision pathway for bleeding after CPB', vb: [640, 590], vbDar: [360, 730], hareket: true, oto: false, ortak: ciz, adimlar: [
      A('Clinical bleeding', `Tests are deranged in a similar way in children who bleed and those who do not. Do not give products to correct a laboratory value when there is no bleeding ${K8('931–932')}.`),
      A('Surgical source', `First look for an obvious surgical source at the repair sites and stop it ${K8(931)}.`),
      A('Prolonged ACT', `Prolongation that persists after adequate protamine can point to platelet dysfunction, hypofibrinogenaemia or another coagulopathy. Evaluate these before additional protamine: excess protamine can increase bleeding ${K8(931)}.`),
      A('Platelets', `The most common cause of continued bleeding is platelet dysfunction. Warm the child; consider empirical platelet transfusion ${K8('931–932')}.`),
      A('Continued bleeding', `Replace fibrinogen and other factors shown to be deficient; interpret viscoelastic testing against an age-appropriate reference ${K8(932)}.`),
      A('Severe bleeding', `The authors use 3-factor PCC at their institution. rFVIIa can be a rescue agent only after platelets, fibrinogen and factors have been replaced ${K8(932)}.`)] });
  };

  /* ---------- 11. Kesi yeri ve analjezi (resim 1) ---------- */
  VIZ.kl37d_kesi = (el) => {
    const G = (ad, x, noktalar) => ({ ad, resim: '../img/klinik/37d-kesi.webp', en: 1024, boy: 683, kirp: [x, 0, x === 341 ? 342 : 341, 683], noktalar });
    return SEKIL.cizim(el, { baslik: 'Incision site and analgesia', giris: `Choose the incision and tap the numbers: the analgesia plan changes with the site of the incision. ${K8('933–934')}`, gorunumler: [
      G('Lateral thoracotomy', 0, [
        { x: 154, y: 282, ad: 'Thoracotomy incision', metin: `Regional analgesia is suitable for a child in whom early extubation is planned ${K8(934)}.` }]),
      G('Clamshell', 341, [
        { x: 507, y: 269, ad: 'Bilateral anterior incision', metin: `A thoracic epidural is considered carefully ${K8(934)}.` },
        { x: 440, y: 252, ad: 'Lateral chest wall', metin: `Regional analgesia reduces systemic opioid-related respiratory depression and the deterioration in lung mechanics ${K8(934)}.` }]),
      G('Median sternotomy', 683, [
        { x: 841, y: 233, ad: 'Median sternotomy', metin: `Surgery with CPB requires systemic heparin; epidural catheter insertion is deferred until the effect of heparin has been neutralised ${K8(934)}.` },
        { x: 867, y: 141, ad: 'Monitoring while intubated', metin: `In a child who will stay intubated overnight, a benzodiazepine and opioid infusion is used ${K8(933)}.` }])] });
  };

  /* ---------- 12. Nöromorbidite ---------- */
  VIZ.kl37d_beyin = (el) => SEKIL.sahne(el, {
    baslik: 'Frequency and mechanisms of new injury by method of detection', vb: [640, 350], vbDar: [360, 480], hareket: true,
    secenek: { id: 'y', ad: 'Method', liste: [{ d: 'us', ad: 'Cranial ultrasound' }, { d: 'kl', ad: 'Clinical examination' }, { d: 'mr', ad: 'MRI' }, { d: 'hs', ad: 'How does the injury arise?' }] },
    ciz: (S, t, p) => {
      const dar = S.dar; let s = '';
      if (p.y !== 'hs') {
        const n = { us: 20, kl: 10, mr: 50 }[p.y], a = dar ? 30 : 29, x0 = dar ? 30 : 34, y0 = 34, gor = Math.min(n, Math.floor(t * 28));
        s += S.t(x0, 18, p.y === 'us' ? 'All abnormalities' : 'New injury after surgery', { c: 'b k' });
        for (let i = 0; i < 100; i++) { const x = x0 + (i % 10) * a + a / 2, y = y0 + Math.floor(i / 10) * a + a / 2, on = i < gor, c = on ? (p.y === 'us' && i < 10 ? 'var(--c-basic)' : 'var(--warn)') : 'var(--chip)'; s += `<circle cx="${N(x)}" cy="${N(y)}" r="10" style="fill:${c};stroke:${on ? koyu(c) : 'var(--muted)'};stroke-width:1.5;opacity:${on ? 1 : 0.6}"/>`; }
        const bx = dar ? 30 : 380, by = dar ? 386 : 120; s += `<text x="${bx}" y="${by}" style="font:800 ${dar ? 40 : 54}px/1 var(--f-display);fill:var(--ink)">${p.y === 'us' ? '1 in 5' : '> ' + n+'\x25'}</text>`;
        if (p.y === 'us') { const yy = by + (dar ? 28 : 44); s += nokta(bx + 9, yy, 8, 'var(--c-basic)') + S.t(bx + 26, yy + 5, 'half were present before surgery too', { c: 'b k' }) + nokta(bx + 9, yy + 28, 8, 'var(--warn)') + S.t(bx + 26, yy + 33, 'the other half', { c: 'b k' }); }
        else s += nokta(bx + 9, by + (dar ? 28 : 44), 8, 'var(--warn)') + S.t(bx + 26, by + (dar ? 33 : 49), p.y === 'kl' ? 'detected clinically' : 'detected by sensitive imaging', { c: 'b k' });
        return s;
      }
      const d = Math.floor(t / 3.5) % 4, z = t % 3.5, W = S.w, y = dar ? 150 : 150, r = dar ? 32 : 36, ia = (d === 0 || d === 1) ? yum(z / 2) : 0;
      s += `<rect x="4" y="10" width="${W - 8}" height="${dar ? 290 : 282}" rx="14" style="fill:color-mix(in srgb, var(--warn) 9%, var(--paper))"/>`;
      const noron = (x, yy, k, olu) => { const c = olu ? 'color-mix(in srgb, var(--muted) 45%, var(--paper))' : 'color-mix(in srgb, var(--c-clin) 46%, var(--paper))', b = olu ? 'var(--muted)' : koyu('var(--c-clin)', 74); let q = ''; for (let a = 0; a < 6; a++) { const A = a * 1.05 + 0.3, X = Math.cos(A), Y2 = Math.sin(A); q += `M0 0 Q${N(X * 16 - 4)} ${N(Y2 * 16 + 4)} ${N(X * 27)} ${N(Y2 * 24)} M${N(X * 18)} ${N(Y2 * 17)} l${N(X * 6 - Y2 * 7)} ${N(Y2 * 6 + X * 7)} `; } return g(x, yy, k, yol(q, { renk: b, w: 3 }) + yol('M-11 -8 Q0 -16 11 -7 Q15 4 6 12 Q-6 15 -12 6 Z', { dolgu: c, renk: b, w: 2 }) + `<circle r="4" style="fill:${b}"/>`); };
      const Nn = dar ? [[56, 60], [170, 56], [300, 64], [60, 250], [180, 258], [306, 246]] : [[70, 62], [210, 56], [350, 66], [480, 54], [590, 72], [90, 244], [230, 250], [370, 240], [500, 250], [590, 232]];
      Nn.forEach(([x, yy], i) => { s += noron(x, yy, dar ? 0.95 : 1.05, ia > 0.5 && (d === 1 ? i % 2 === 0 : x > W * 0.5)); });
      const orta = W * 0.5, dalga = (x) => y + 8 * Math.sin(x / 70), U = [], A = []; for (let x = 4; x <= W - 4; x += 10) { U.push([x, dalga(x) - r]); A.unshift([x, dalga(x) + r]); }
      const kanR = d === 0 ? 0.8 : d === 1 ? 0.45 : 0.85;
      s += yol(S.d([...U, ...A]) + 'Z', { dolgu: ac(kan(kanR), 34) }) + yol(S.d(U), { renk: KASK, w: 9, uc: 'butt' }) + yol(S.d(A), { renk: KASK, w: 9, uc: 'butt' }) + yol(S.d(U), { renk: KAS, w: 6, uc: 'butt' }) + yol(S.d(A), { renk: KAS, w: 6, uc: 'butt' });
      const bos = d === 3 ? 1 : 0; for (let x = 22; x < W - 10; x += 34) [-1, 1].forEach((e) => { s += `<ellipse cx="${x}" cy="${N(dalga(x) + e * (r - 4))}" rx="${bos ? 12 : 16}" ry="3.4" style="fill:${d === 2 ? 'var(--warn)' : 'var(--paper)'};stroke:${KASK};stroke-width:1.2"/>`; });
      const hz = d === 1 ? 0.03 : 0.16, m = dar ? 8 : 14; for (let i = 0; i < m; i++) { const q = kes(t * hz + i / m); let x = 12 + q * (W - 24); if (d === 0) x = 12 + q * (orta - 58); s += alyuvar(x, dalga(x) + ((i * 13) % 35) - 17, d === 1 ? 0.35 : 0.9, 8); }
      if (d === 0) s += yol(`M${orta - 34} ${N(dalga(orta) - 20)} q14 -16 34 -9 q24 -4 30 14 q10 18 -8 28 q-20 14 -38 5 q-26 -4 -18 -38 Z`, { dolgu: koyu('var(--crit)', 58), renk: 'var(--ink)', w: 2 });
      if (d === 2) for (let i = 0; i < (dar ? 7 : 12); i++) { const x = 26 + i * ((W - 52) / (dar ? 6 : 11)), e = i % 2 ? 1 : -1, yy = dalga(x) + e * (r - 6), q = 5 + 5 * Math.abs(Math.sin(t * 4 + i)); s += yol([0, 1, 2, 3].map((a) => `M${N(x - Math.cos(a * 0.785) * q)} ${N(yy - Math.sin(a * 0.785) * q)} L${N(x + Math.cos(a * 0.785) * q)} ${N(yy + Math.sin(a * 0.785) * q)}`).join(''), { renk: 'var(--crit)', w: 2.4 }); }
      if (d === 3) for (let i = 0; i < (dar ? 3 : 5); i++) { const x = 60 + i * ((W - 120) / (dar ? 2 : 4)), e = i % 2 ? 1 : -1, b = yum(z / 1.2 - i * 0.12), yy = S.lerp(dalga(x), dalga(x) + e * (r - 17), b); s += `<circle cx="${N(x)}" cy="${N(yy)}" r="14" style="fill:var(--paper);stroke:var(--c-basic);stroke-width:2.4"/>` + yol(`M${N(x - 7)} ${N(yy - 2)} q4 -8 8 0 q4 7 7 -1 q1 8 -6 8 q-9 1 -9 -7 Z`, { dolgu: 'var(--c-basic)' }); for (let q = 0; q < 4; q++) { const v = kes(t * 0.4 + q / 4 + i * 0.13); s += nokta(x + 22 + (q % 2) * 8, dalga(x) + e * (r - 2 + v * 38), 3.4, 'var(--warn)', b * (1 - v)); } }
      const ad = [['Embolism'], ['Hypoxia–', 'ischaemia'], ['Reactive', 'oxygen'], ['Inflammatory', 'microvasculopathy']]; ad.forEach((q, i) => { const x = dar ? 100 + (i % 2) * 170 : 90 + i * 155, yy = dar ? 332 + Math.floor(i / 2) * 54 : 316; s += S.t(x, yy, q, { a: 'middle', c: 'b k' + (i === d ? '' : ' m'), renk: i === d ? 'crit' : undefined }) + (i === d ? yol(`M${x - 44} ${yy + (q.length > 1 ? 25 : 9)} h88`, { renk: 'var(--crit)', w: 3 }) : ''); });
      return s;
    },
    metin: (p, t) => ({
      us: `<b>Cranial ultrasound:</b> abnormalities are found in one in five term infants. Half of these abnormalities were already present before surgery ${K8(934)}.`,
      kl: `<b>Clinical examination:</b> new injury is detected in more than 10% of infants ${K8(934)}.`,
      mr: `<b>Sensitive methods such as MRI:</b> new injury can be detected in more than 50% ${K8(934)}. Ultrasound counts all abnormalities; these two views count only new injury.`,
      hs: ['<b>Embolism</b> blocks a small vessel; the tissue beyond it is deprived of blood', '<b>Hypoxia–ischaemia:</b> flow slows, and oxygen delivery falls short of tissue needs', '<b>Reactive oxygen species</b> damage the vessel wall', '<b>Inflammatory microvasculopathy:</b> inflammatory injury arises in small vessels'][Math.floor(t / 3.5) % 4] + ` ${K8(934)}.`
    })[p.y]
  });

  /* ---------- 13. ECMO ve VAD ---------- */
  VIZ.kl37d_devre = (el) => ekli(el, {
    baslik: 'The path of blood in ECMO and in a ventricular assist device', vb: [640, 480], vbDar: [360, 660], hareket: true,
    secenek: { id: 'd', ad: 'Support', liste: [{ d: 'b', ad: 'VA-ECMO, neck' }, { d: 'g', ad: 'VA-ECMO, chest' }, { d: 'l', ad: 'Left VAD' }, { d: 'i', ad: 'Biventricular VAD' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, ec = p.d === 'b' || p.d === 'g', k = 0.8, ox = dar ? 44 : 120, oy = dar ? 74 : 100, H = HY(ox, oy, k); let s = '';
      const dol = ec && p.sa === 'k', yet = p.d === 'l' && p.sv === 'y', bos = yet ? 0.72 : 1;
      // akciğerler arkada
      const lk = dar ? 1.5 : 1.8, sol = ec ? 1 + 0.008 * Math.sin(t * 1.05) : 1 + 0.02 * Math.sin(t * 2.2);
      s += `<g style="opacity:.55">${g(H(147, 0)[0] - 105 * lk * sol, oy - 4, lk * sol, akciger(S, 0, 0, 1, ec ? 0.2 : 0.5, ec ? 0.25 : yet ? 0.2 : 0.9))}</g>`;
      s += g(ox, oy, k, kalp(S, t, { qp: ec ? 0.25 : yet ? 0.2 : 0.9, qs: yet ? 0.45 : 0.9, la: dol ? 1.16 : yet ? 0.84 : 1, lv: dol ? 1.16 : p.d === 'l' || p.d === 'i' ? 0.86 * bos : 0.94, rv: yet ? 1.2 : 0.95, kas: ec || yet ? 0.025 : 0.05, ra: yet ? 1.08 : 1 }));
      const boy = (P, u, q = 1, w = 11) => yol(S.d(P), { renk: 'var(--muted)', w: w + 5 }) + yol(S.d(P), { renk: ac(kan(u), 86), w }) + akim(S, P, t, { duz: 1, n: Math.max(4, Math.round(P.length * 1.6)), r: 3.6 * q, hiz: 0.16, q });
      const uc = (P) => nokta(P[0], P[1], 7, 'var(--ink)');
      const ok = (x, y) => { let q = `<rect x="${x - 32}" y="${y - 54}" width="64" height="108" rx="12" style="fill:var(--chip);stroke:var(--muted);stroke-width:2.6"/>`; for (let j = 0; j < 9; j++) q += `<rect x="${x - 26}" y="${N(y + 44 - (j + 1) * 9.8)}" width="52" height="10" style="fill:${ac(kan(j / 8), 80)}"/>`; for (let j = 0; j < 8; j++) q += yol(`M${x - 23 + j * 6.6} ${y - 43} V${y + 43}`, { renk: 'var(--paper)', w: 2.2, op: 0.75 }); return q + yol(`M${x + 32} ${y + 34} h16 M${x + 32} ${y - 34} h16`, { renk: 'var(--ok)', w: 5 }); };
      const px = dar ? (ec ? 92 : 256) : 540, py = dar ? 520 : 360, oxy = dar ? [256, 520] : [540, 214];
      if (ec) {
        const pin = dar ? [[14, 600], [px, 600], [px, py + 26]] : [[px, 436], [px, py + 26]];
        const ven = p.d === 'b' ? (dar ? [H(60, 160), H(56, 10), [89, 14], [14, 14], ...pin] : [H(60, 160), H(56, 10), [165, 14], [616, 14], [616, 436], ...pin]) : dar ? [H(58, 165), [14, 226], ...pin] : [H(58, 165), [62, 262], [62, 436], ...pin];
        const art = dar ? [[px + 30, py], [160, py], [160, 596], [256, 596], [256, 574]] : [[px, py - 30], [px, 268]];
        const ver = p.d === 'b' ? (dar ? [[256, 466], [256, 448], [346, 448], [346, 32], [143, 32], H(126, -10), H(138, 24), H(160, 20)] : [[540, 160], [540, 40], [221, 40], H(126, -10), H(138, 24), H(160, 20)]) : dar ? [[256, 466], [256, 448], [346, 448], [346, 54], [230, 54], H(126, 80)] : [[540, 160], [540, 56], [330, 56], H(126, 80)];
        s += boy(ven, 0) + boy(art, 0) + boy(ver, 1) + uc(ven[0]) + uc(ver[ver.length - 1]);
        if (p.sa === 'b') { const v = dar ? [H(236, 168), [330, 250], [330, 424], [92, 436], [92, 560], [92, 600]] : [H(236, 168), [432, 280], [432, 436], [540, 436]]; s += boy(dar ? [H(236, 168), [326, 240], [326, 430], [36, 430], [36, 600]] : v, 0.9, 1, 8) + uc(H(236, 168)) + (dar ? '' : S.t(444, 322, 'decompression', { c: 'b k' })); }
        s += ok(...oxy) + pompa(px, py, dar ? 24 : 26, t, kan(0));
        s += dar ? S.t(px, py - 40, 'Pump', { a: 'middle', c: 'b k' }) + S.t(250, 618, 'Oxygenator', { a: 'middle', c: 'b k' }) : S.t(px - 46, py + 5, 'Pump', { a: 'end', c: 'b k' }) + S.t(490, 218, 'Oxygenator', { a: 'end', c: 'b k' });
        s += S.t(dar ? 8 : 76, dar ? 636 : 462, dar ? ['Lung: 10/min · Peak 20 cm H₂O', 'PEEP 5–10 cm H₂O · FiO₂ ~40%'] : '10/min · Peak 20 cm H₂O · PEEP 5–10 cm H₂O · FiO₂ ~40%', { c: 'k' });
        if (p.d === 'b') s += S.t(dar ? 22 : 158, dar ? 44 : 60, dar ? 'jugular' : 'internal jugular vein', { c: 'b k', a: dar ? undefined : 'end' }) + S.t(dar ? 156 : 234, dar ? 58 : 66, 'carotid', { c: 'b k' });
        if (dol) s += S.t(...H(160, 382), 'left heart may distend', { c: 'b k', renk: 'crit' });
      } else {
        const q = bos < 1 ? 0.45 : 1, Lin = dar ? [H(206, 314), [H(206, 0)[0], 436], [px, 448], [px, py - 26]] : [H(206, 314), [H(206, 0)[0], 436], [px, 436], [px, py + 26]], Lo = dar ? [[px + 28, py], [346, py], [346, 54], [230, 54], H(126, 80)] : [[px, py - 30], [px, 56], [330, 56], H(126, 80)];
        s += boy(Lin, 1, q) + boy(Lo, 1, q) + uc(Lin[0]) + uc(Lo[Lo.length - 1]);
        const vad = (x, y, u, z) => { const a = Math.sin(t * 5 + z), v = 9 * a * q; return `<circle cx="${x}" cy="${y}" r="33" style="fill:var(--chip);stroke:var(--muted);stroke-width:3"/>` + yol(`M${x - 27} ${y} A27 27 0 0 1 ${x + 27} ${y} Q${x} ${N(y + (q < 1 ? -14 : 14) + v)} ${x - 27} ${y} Z`, { dolgu: ac(kan(u), 86) }) + yol(`M${x - 28} ${y} Q${x} ${N(y + (q < 1 ? -14 : 14) + v)} ${x + 28} ${y}`, { renk: 'var(--ink)', w: 3 }) + yol(`M${x - 19} ${y - 18} Q${x - 8} ${y - 28} ${x + 5} ${y - 27}`, { renk: 'var(--paper)', w: 3.4, op: 0.8 }); };
        s += vad(px, py, 1, 0);
        if (p.d === 'i') { const rx = dar ? 92 : 62, ry = dar ? 520 : 410, Ri = dar ? [H(58, 165), [14, 226], [14, 590], [rx, 590], [rx, ry + 30]] : [H(58, 165), [62, 262], [62, ry - 30]], Ro = dar ? [[rx + 28, ry], [160, 500], [160, 330], H(104, 160)] : [[rx + 30, ry], [214, 432], [214, 330], H(104, 160)]; s += boy(Ri, 0) + boy(Ro, 0) + uc(Ri[0]) + uc(H(104, 160)) + vad(rx, ry, 0, 1.2) + S.t(dar ? rx + 8 : rx, ry + (dar ? 98 : 58), 'Right pump', { a: 'middle', c: 'b k' }); }
        s += S.t(dar ? px : px - 44, dar ? py + 56 : py + 5, p.d === 'i' ? 'Left pump' : 'Pump', { a: dar ? 'middle' : 'end', c: 'b k' }) + S.t(dar ? 180 : 330, dar ? 644 : 468, p.d === 'i' ? '4 cannulae, no oxygenator' : '2 cannulae, no oxygenator', { a: 'middle', c: 'b k' });
        if (yet) s += S.t(dar ? 8 : 10, dar ? 396 : 376, ['right ventricle', 'insufficient'], { c: 'b k', renk: 'crit' });
      }
      return s;
    },
    metin: (p) => {
      const L = { k: `In the model the left atrium is full. On ECMO, decompression may be needed ${K8(935)}.`, b: `Left atrium decompressed: done by sternotomy or balloon atrial septostomy ${K8(935)}.` }[p.sa];
      if (p.d === 'b') return `<b>VA-ECMO, neck:</b> blood is taken from the internal jugular vein, oxygenated, and returned through the carotid artery ${K8(928)}. ${L}`;
      if (p.d === 'g') return `<b>VA-ECMO, chest:</b> the cannulae are directly in the right atrium and aorta ${K8(928)}. ${L}`;
      if (p.d === 'l') return p.sv === 'y' ? `<b>Right ventricle failing:</b> left ventricular filling and pump flow can fall. Lower PVR: PDE inhibitor, inotrope, and if needed inhaled NO ${K8(935)}.` : `<b>Left VAD:</b> the pump does only the work of the left ventricle. The right ventricle pumps blood through the lungs, which oxygenate it ${K8(935)}.`;
      return `<b>Biventricular VAD:</b> two pumps and four cannulae are required; there is no pulmonary support, so adequate lung function is essential ${K8(935)}.`;
    }
  }, [{ id: 'sa', ad: 'Left atrium', goster: (p) => p.d === 'b' || p.d === 'g', liste: [['k', 'Left atrium full'], ['b', 'Decompressed']] }, { id: 'sv', ad: 'Right ventricle', goster: (p) => p.d === 'l', liste: [['t', 'Right ventricle adequate'], ['y', 'Insufficient']] }]);

  /* ---------- 14. Vücut dışı pulsatil pompa (resim 2) ---------- */
  VIZ.kl37d_pompa = (el) => SEKIL.cizim(el, { baslik: 'Extracorporeal pulsatile ventricular assist device', giris: `Follow the path of blood in this diagram of left ventricular support. The rings show where the cannulae leave the body. ${K8('935–936')}`, gorunumler: [{ ad: 'From the front', resim: '../img/klinik/37d-pompa.webp', en: 1024, boy: 1024, noktalar: [
    { x: 753, y: 503, ad: 'Cannula from the ventricle', metin: `Takes blood from the ventricle it will support. In biventricular support a total of four cannulae is needed ${K8(935)}.` },
    { x: 450, y: 795, ad: 'Pump chamber', metin: `Berlin Heart pumps have volumes of 10–80 mL. Embolic stroke has been reported ${K8(936)}.` },
    { x: 545, y: 825, ad: 'Membrane and pulsatile flow', metin: `In the diagram the white line shows the pump membrane. The Berlin Heart provides pulsatile flow ${K8(936)}.` },
    { x: 247, y: 292, ad: 'Cannula to the aorta', metin: `Delivers the blood leaving the pump to the great artery: one inflow and one outflow cannula per ventricle ${K8(935)}.` },
    { x: 754, y: 577, ad: 'Skin exit site', metin: `The ring symbolises the exit. Device-related complications include infection and bleeding ${K8(936)}.` }] }] });

  /* ---------- 15. Nakil endikasyonu (Şekil 78.14, 78.15) ---------- */
  const EN = { e: { ad: ['&lt; 1', '1–5', '6–15', '0–15'], v: [[73, 17, 10], [41, 49, 10], [28, 60, 12], [47, 43, 10]], l: ['Congenital', 'Cardiomyopathy', 'Retransplantation'], r: ['var(--c-basic)', 'var(--warn)', 'var(--muted)'], m: 100 },
    y: { ad: Array.from({ length: 14 }, (_, i) => String(1984 + i)), v: [[5, 15, 14], [5, 13, 52], [27, 31, 63], [31, 40, 70], [51, 40, 88], [92, 56, 103], [115, 78, 133], [147, 89, 118], [112, 105, 137], [137, 95, 142], [126, 91, 154], [106, 89, 149], [101, 75, 160], [112, 89, 118]], l: ['Under 1 year', '1–5 years', '6–15 years'], r: ['var(--c-basic)', 'var(--ok)', 'var(--warn)'], m: 400 } };
  VIZ.kl37d_endikasyon = (el) => {
    const sec = { e: 0, y: 9 };
    const son = SEKIL.sahne(el, {
      baslik: 'Indications for paediatric heart transplantation and numbers by year', vb: [640, 400], vbDar: [360, 440],
      secenek: { id: 'g', ad: 'Chart', liste: [{ d: 'e', ad: 'Indication' }, { d: 'y', ad: 'Years' }] },
      ciz: (S, t, p) => {
        const D = EN[p.g], dar = S.dar, x0 = dar ? 52 : 70, x1 = dar ? 354 : 626, y0 = dar ? 64 : 48, y1 = dar ? 384 : 344, Yy = (v) => y1 - (v / D.m) * (y1 - y0), ad = (x1 - x0) / D.ad.length, w = ad * (p.g === 'e' ? 0.62 : 0.74); let s = '';
        (p.g === 'e' ? [0, 20, 40, 60, 80, 100] : [0, 100, 200, 300, 400]).forEach((v) => { s += yol(`M${x0} ${N(Yy(v))} H${x1}`, { renk: 'var(--line)', w: 1 }) + S.t(x0 - 8, Yy(v) + 5, String(v), { a: 'end', c: 'k m' }); });
        let lx = dar ? 6 : x0; D.l.forEach((z, i) => { const yy = dar && i === 2 ? 40 : 18, xx = dar && i === 2 ? 6 : lx; s += `<rect x="${xx}" y="${yy - 11}" width="14" height="14" rx="3" style="fill:${D.r[i]}"/>` + S.t(xx + 20, yy + 1, z, { c: 'b k' }); lx += z.length * (dar ? 8.6 : 7.8) + 42; });
        D.v.forEach((q, i) => {
          const x = x0 + ad * (i + 0.5), on = sec[p.g] === i; let a = 0;
          s += `<g data-su="${i}" role="button" tabindex="0" aria-label="${D.ad[i]}" class="kl37d-su"><rect x="${N(x - ad / 2)}" y="${y0}" width="${N(ad)}" height="${y1 - y0 + 24}" style="fill:${on ? 'var(--accent-soft)' : 'transparent'}"/>`;
          q.forEach((v, j) => { s += `<rect x="${N(x - w / 2)}" y="${N(Yy(a + v) + 1)}" width="${N(w)}" height="${N(Math.max(1, Yy(a) - Yy(a + v) - 2))}" rx="2" style="fill:${D.r[j]}"/>`; if (p.g === 'e') s += S.t(x, (Yy(a) + Yy(a + v)) / 2 + 5, '~' + v, { a: 'middle', c: 'b k' }); a += v; });
          s += S.t(x, y1 + 19, p.g === 'y' && dar ? D.ad[i].slice(2) : D.ad[i], { a: 'middle', c: on ? 'b k' : 'k m' }) + '</g>';
        });
        return s + yol(`M${x0} ${y0} V${y1} H${x1}`, { renk: 'var(--ink)', w: 1.8 }) + S.t((x0 + x1) / 2, y1 + 42, p.g === 'e' ? 'Age (years)' : dar ? 'Year (19…)' : 'Year', { a: 'middle', c: 'k' }) + S.t(dar ? 16 : 20, (y0 + y1) / 2, p.g === 'e' ? 'Share of recipients (%)' : 'Number of transplants', { a: 'middle', c: 'k', r: -90 });
      },
      metin: (p) => { const D = EN[p.g], i = sec[p.g], q = D.v[i]; return p.g === 'e' ? `<b>${i === 3 ? 'All children' : D.ad[i] + ' years'}:</b> congenital ~${q[0]}%, cardiomyopathy ~${q[1]}%, retransplantation ~${q[2]}%. Congenital malformations account for a higher proportion of transplants in younger children ${K8(937)}.` : `<b>${D.ad[i]}:</b> under 1 year ~${q[0]}, 1–5 years ~${q[1]}, 6–15 years ~${q[2]}; total ~${q[0] + q[1] + q[2]} procedures ${K8(937)}.`; }
    });
    const sc = (e) => { const b = e.target.closest && e.target.closest('[data-su]'); if (!b) return; const a = el.querySelector('[data-s][aria-pressed="true"]'); sec[a.dataset.s] = +b.dataset.su; a.click(); };
    el.addEventListener('click', sc); el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { if (e.target.closest('[data-su]')) e.preventDefault(); sc(e); } });
    return son;
  };

  /* ---------- 16. Allogreft vaskülopatisi ---------- */
  VIZ.kl37d_vaskulopati = (el) => ekli(el, {
    baslik: 'Diffuse intimal thickening and the limitations of stenting', vb: [640, 420], vbDar: [360, 620],
    param: [{ id: 's', ad: 'Intimal thickening (relative)', min: 0, max: 100, adim: 5, deger: 60, birim: '%' }],
    ciz: (S, t, p) => {
      const k = p.s / 100, st = p.st === 'v', dar = S.dar, ox = dar ? 30 : 14, oy = dar ? 14 : 14, kk = dar ? 1 : 1.12, H = HY(ox, oy, kk); let q = '';
      const KL = 'M112 78 C62 74 26 122 34 184 C42 250 104 310 176 334 C188 338 198 332 206 322 C256 286 284 224 274 160 C266 108 232 74 190 74 C164 66 136 70 112 78 Z';
      q += `<defs><clipPath id="kl37d-vk"><path d="${KL}"/></clipPath><radialGradient id="kl37d-sol"><stop offset="0" style="stop-color:var(--muted);stop-opacity:.95"/><stop offset="1" style="stop-color:var(--muted);stop-opacity:0"/></radialGradient></defs>`;
      q += boru(S, [[58, 8], [62, 60], [74, 104]], 24, 0) + boru(S, [[136, 84], [128, 44], [146, 14], [190, 8], [222, 30], [226, 56]], 36, 1) + boru(S, [[126, 8], [124, -6]], 10, 1) + boru(S, [[156, 4], [156, -8]], 9, 1) + boru(S, [[176, 88], [170, 58], [192, 42], [248, 46]], 32, 0);
      q += yol(KL, { dolgu: 'color-mix(in srgb, var(--crit) 40%, var(--chip))', renk: KASK, w: 3 }) + yol('M66 88 C34 96 24 140 46 160 C64 152 92 120 104 88 C92 80 78 82 66 88 Z', { dolgu: 'color-mix(in srgb, var(--crit) 30%, var(--chip))', renk: KASK, w: 2.4 }) + yol('M216 78 C240 70 266 92 264 116 C246 120 224 108 212 94 Z', { dolgu: 'color-mix(in srgb, var(--crit) 30%, var(--chip))', renk: KASK, w: 2.4 });
      const so = Math.max(0, (k - 0.15) / 0.85) * 0.9; q += `<g clip-path="url(#kl37d-vk)" style="opacity:${N(so * 10) / 10}">` + [[190, 318, 92], [262, 230, 70], [60, 250, 74], [128, 300, 66], [250, 150, 40]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:url(#kl37d-sol)"/>`).join('') + '</g>';
      const D = [[[[148, 92], [156, 130], [170, 178], [186, 236], [194, 306]], 11, 0], [[[160, 150], [196, 176], [228, 222], [232, 262]], 6.5, 1], [[[172, 190], [138, 222], [124, 262]], 5.5, 1], [[[184, 232], [214, 258], [218, 296]], 5, 1], [[[150, 100], [196, 112], [240, 126], [262, 176], [258, 216]], 9, 1], [[[108, 96], [84, 134], [56, 178], [64, 232], [104, 284]], 10, 1], [[[62, 218], [96, 222], [116, 238]], 5, 1]];
      D.slice().reverse().forEach(([P, w, i]) => { const e = egri(P), lum = w * (1 - 0.74 * k); q += yol(S.d(e), { renk: koyu('var(--crit)', 45), w: w + 4 }) + yol(S.d(e), { renk: 'color-mix(in srgb, var(--warn) 42%, var(--paper))', w }) + yol(S.d(e), { renk: 'var(--crit)', w: lum }); if (!i && st) { const b = e.slice(7, 19); q += yol(S.d(b), { renk: 'var(--crit)', w: w + 2, uc: 'butt' }) + yol(b.map((z, n) => (n ? 'L' : 'M') + N(z[0] + (n % 2 ? 7 : -7)) + ' ' + N(z[1])).join(''), { renk: 'var(--ink)', w: 2 }); } });
      let s = g(ox, oy, kk, q);
      const kesit = (x, y, R, kal, sten) => { const lu = R * 0.7 * (1 - 0.74 * kal); let z = `<circle cx="${x}" cy="${y}" r="${R}" style="fill:${ORTU};stroke:${KASK};stroke-width:2"/><circle cx="${x}" cy="${y}" r="${N(R * 0.9)}" style="fill:${KAS};stroke:${KASK};stroke-width:1.6"/>`; for (let i = 0; i < 18; i++) z += `<ellipse cx="${x}" cy="${N(y - R * 0.81)}" rx="${N(R * 0.11)}" ry="${N(R * 0.035)}" transform="rotate(${i * 20} ${x} ${y})" style="fill:${KASK};opacity:.8"/>`;
        z += `<circle cx="${x}" cy="${y}" r="${N(R * 0.72)}" style="fill:color-mix(in srgb, var(--warn) 34%, var(--paper));stroke:${koyu('var(--warn)', 70)};stroke-width:1.8"/>`; if (kal > 0.15 && !sten) for (let i = 1; i < 4; i++) z += `<circle cx="${x}" cy="${y}" r="${N(S.lerp(lu, R * 0.72, i / 4))}" style="fill:none;stroke:${koyu('var(--warn)', 70)};stroke-width:1;stroke-dasharray:7 6;opacity:.7"/>`;
        const l2 = sten ? R * 0.7 : lu; z += `<circle cx="${x}" cy="${y}" r="${N(l2)}" style="fill:${ac(kan(1), 84)};stroke:var(--paper);stroke-width:2.4"/>`; if (l2 > 18) z += [[-0.4, -0.2], [0.35, -0.35], [0.1, 0.4]].map(([a, b]) => alyuvar(x + a * l2, y + b * l2, 1, 6)).join(''); if (sten) for (let i = 0; i < 12; i++) z += `<rect x="${N(x - 4)}" y="${N(y - l2 - 3)}" width="8" height="6" rx="1.5" transform="rotate(${i * 30} ${x} ${y})" style="fill:var(--muted);stroke:var(--ink);stroke-width:1.3"/>`; return z; };
      const A = dar ? [92, 466, 66] : [480, 108, 78], B = dar ? [268, 466, 66] : [480, 306, 78], a0 = H(166, 162), b0 = H(194, 300);
      s += yol(`M${N(a0[0])} ${N(a0[1])} L${dar ? A[0] : A[0] - A[2]} ${dar ? A[1] - A[2] : A[1]} M${N(b0[0])} ${N(b0[1])} L${dar ? B[0] : B[0] - B[2]} ${dar ? B[1] - B[2] : B[1]}`, { renk: 'var(--ink)', w: 1.4, kesik: '4 4' }) + `<circle cx="${N(a0[0])}" cy="${N(a0[1])}" r="9" style="fill:none;stroke:var(--ink);stroke-width:2"/><circle cx="${N(b0[0])}" cy="${N(b0[1])}" r="9" style="fill:none;stroke:var(--ink);stroke-width:2"/>`;
      s += kesit(...A, k, st) + kesit(...B, k, false) + S.t(A[0], A[1] + A[2] + 20, st ? 'Main branch, stented' : 'Main branch', { a: 'middle', c: 'b k' }) + S.t(B[0], B[1] + B[2] + 20, 'Distal branch', { a: 'middle', c: 'b k' });
      s += dar ? yol(`M${B[0] - 8} ${N(B[1] - B[2] * 0.6)} L196 586`, { renk: 'var(--ink)', w: 1.2, op: 0.6 }) + S.t(180, 604, 'thickening intima', { a: 'middle', c: 'b k' }) : et(S, A[0] + A[2] * 0.6, A[1], 572, 90, 'intima', {});
      return s;
    },
    metin: (p) => p.st === 'v' ? `<b>A stent opens only a short segment.</b> It does not remove intimal proliferation in the other branches ${K8(938)}.` : p.s < 20 ? `<b>In the model</b> the intima is thin and the lumen is open ${K8(938)}.` : `<b>The narrowing is not due to a single plaque:</b> intimal proliferation extends along the vessel and narrows the lumen concentrically ${K8(938)}.`
  }, [{ id: 'st', ad: 'Stent', liste: [['y', 'No stent'], ['v', 'Try a stent']] }]);
})();
