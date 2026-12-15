/* Ders 37b: Pediatrik kardiyak anestezide preoperatif değerlendirme, TÖE/NIRS ve ilaç farmakokinetiği
   Kalp sahneleri 37a'daki koronal kesitin kopyasını (kalp()) kullanır: hastanın sağı resmin solundadır. */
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

  /* sahne + ikinci düğme takımı: değer p.ek içinde gelir (tek seçimde dizge, çoklu seçimde Set) */
  function sahne2(el, cfg, ek) {
    let v = ek.coklu ? new Set() : ek.liste[0][0], kutu = null;
    const tekSahne = !cfg.secenek, C = { ...cfg };
    if (tekSahne) C.secenek = { id: '_', ad: 'Vista', liste: [{ d: '_', ad: 'Vista' }] };
    const gor = (p) => { if (!kutu || !ek.goster) return; let acik = 0; kutu.querySelectorAll('button').forEach((b) => { const g1 = !!ek.goster(p, b.dataset.x); if (b.hidden === g1) b.hidden = !g1; acik += g1 ? 1 : 0; }); if (kutu.hidden !== !acik) kutu.hidden = !acik; };
    C.ciz = (S, t, p) => { p.ek = v; gor(p); return cfg.ciz(S, t, p); };
    C.metin = (p, t) => { p.ek = v; return cfg.metin(p, t); };
    const son = SEKIL.sahne(el, C);
    const ilk = {}; (cfg.param || []).forEach((k) => { ilk[k.id] = k.deger; }); ilk[C.secenek.id] = C.secenek.liste[0].d; ilk.ek = v;
    kutu = document.createElement('div'); kutu.className = 'seg kl37b-ek'; kutu.setAttribute('role', 'group'); kutu.setAttribute('aria-label', ek.ad);
    kutu.innerHTML = ek.liste.map(([d, ad], i) => `<button type="button" data-x="${d}" aria-pressed="${!ek.coklu && i === 0}">${ad}</button>`).join('');
    const ust = el.querySelector('.sk-ust'); if (tekSahne) ust.querySelector('.seg').hidden = true;
    ust.appendChild(kutu); gor(ilk);
    kutu.addEventListener('click', (e) => {
      const b = e.target.closest('[data-x]'); if (!b) return;
      if (ek.coklu) { if (v.has(b.dataset.x)) v.delete(b.dataset.x); else v.add(b.dataset.x); } else v = b.dataset.x;
      kutu.querySelectorAll('button').forEach((z) => z.setAttribute('aria-pressed', ek.coklu ? v.has(z.dataset.x) : z === b));
      const a = el.querySelector('[data-s][aria-pressed="true"]'); if (a) a.click();
    });
    return son;
  }

  /* ---------- ortak parçalar ---------- */
  const EKR = '#10171b', BEYAZ = '#e9f0f3';
  const par = (c, y = 62) => `color-mix(in srgb, ${c} ${y}%, white)`; // koyu ekranda parlak iz
  const IZ = { art: par('var(--crit)', 58), oks: par('var(--c-basic)', 50), eeg: par('var(--ok)', 55), gri: '#5d6a71' };
  const rnd = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const yum3 = (u) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
  const gs = (f, m, s) => Math.exp(-((f - m) ** 2) / (2 * s * s));
  const T = (S, x, y, s, o = {}) => S.t(x, y, s, { c: 'b k', ...o });
  // monitör ekranı: kasa + koyu cam + ızgara
  const ekran = (x, y, w, h, ic = '') => `<rect x="${N(x - 5)}" y="${N(y - 5)}" width="${N(w + 10)}" height="${N(h + 10)}" rx="10" style="fill:var(--chip);stroke:var(--muted);stroke-width:1.8"/><rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="${N(h)}" rx="6" style="fill:${EKR}"/>`
    + yol([1, 2, 3].map((i) => `M${N(x + 4)} ${N(y + (h * i) / 4)} H${N(x + w - 4)}`).join(' '), { renk: IZ.gri, w: 0.8, op: 0.4 }) + `<g class="kl37b-koyu">${ic}</g>`;
  // arter basınç dalgası, faz f → 0…1
  const artD = (z) => { const f = ((z % 1) + 1) % 1; return f < 0.14 ? yum3(f / 0.14) : Math.exp(-(f - 0.14) * 3.1) * (1 - 0.1 * gs(f, 0.4, 0.03)) + 0.13 * gs(f, 0.47, 0.05); };
  const iz = (S, x, y, w, fn, o) => { const n = o.n || 90, P = []; for (let i = 0; i <= n; i++) P.push([x + (w * i) / n, y - fn(i / n)]); return yol(S.d(P), o); };
  // yandan beyin (yüzsüz), 140 × 104 birim
  const BEYIN = 'M8 56 C4 28 32 6 70 5 C108 4 137 26 135 56 C134 68 126 75 114 74 C100 78 84 76 74 80 C62 88 44 86 38 74 C22 74 10 68 8 56 Z';
  const beyin = (x, y, k, o = {}) => g(x, y, k,
    yol('M74 72 C76 84 80 92 80 104 L94 104 C94 92 96 84 92 72 Z', { dolgu: ac('var(--warn)', 24), renk: KASK, w: 1.8 })
    + yol('M96 74 C92 88 104 96 118 92 C130 88 132 76 126 72 Z', { dolgu: ac('var(--warn)', 30), renk: KASK, w: 1.8 }) + yol('M98 80 C108 84 118 82 127 76 M100 87 C108 90 118 88 126 82', { renk: KASK, w: 1, op: 0.8 })
    + yol(BEYIN, { dolgu: o.dolgu || 'color-mix(in srgb, var(--crit) 20%, var(--chip))', renk: KASK, w: 2.2 })
    + yol('M30 68 C44 54 62 52 92 44 M66 6 C62 20 72 26 66 48 M84 6 C80 20 90 28 84 42 M48 10 C44 22 54 28 46 38 C40 44 46 50 40 56 M30 18 C34 28 26 34 30 42 C24 48 28 54 20 58 M100 10 C98 22 108 26 102 36 C106 44 112 42 118 46 M118 20 C114 28 122 34 124 40 M100 52 C108 54 108 62 118 62 M56 60 C66 62 72 70 84 64 C92 62 94 66 100 66 M50 72 C58 70 62 76 70 74', { renk: KASK, w: 1.7, op: 0.85 })
    + (o.ek || ''));
  const carpi = (x, y, r, c = 'var(--crit)') => yol(`M${N(x - r)} ${N(y - r)} L${N(x + r)} ${N(y + r)} M${N(x + r)} ${N(y - r)} L${N(x - r)} ${N(y + r)}`, { renk: 'var(--paper)', w: 7 }) + yol(`M${N(x - r)} ${N(y - r)} L${N(x + r)} ${N(y + r)} M${N(x + r)} ${N(y - r)} L${N(x - r)} ${N(y + r)}`, { renk: c, w: 3.6 });
  // eksen takımı
  const eksen = (S, o) => {
    const X = (v) => o.x + ((v - o.xa[0]) / (o.xa[1] - o.xa[0])) * o.w, Y2 = (v) => o.y + o.h - ((v - o.ya[0]) / (o.ya[1] - o.ya[0])) * o.h; let s = '';
    o.yt.forEach((v) => { s += yol(`M${o.x} ${N(Y2(v))} h${o.w}`, { renk: 'var(--line)', w: 1 }) + S.t(o.x - 7, Y2(v) + 4, String(v).replace('.', ','), { a: 'end', c: 'k m' }); });
    (o.xt || []).forEach((v) => { s += yol(`M${N(X(v))} ${o.y} v${o.h}`, { renk: 'var(--line)', w: 1 }) + S.t(X(v), o.y + o.h + 17, String(v), { a: 'middle', c: 'k m' }); });
    s += yol(`M${o.x} ${o.y} V${o.y + o.h} H${o.x + o.w}`, { renk: 'var(--ink)', w: 1.8 });
    if (o.yad) s += S.t(o.x - (o.yo || 38), o.y + o.h / 2, o.yad, { a: 'middle', c: 'k', r: -90 });
    if (o.xad) s += S.t(o.x + o.w / 2, o.y + o.h + (o.xo || 36), o.xad, { a: 'middle', c: 'k' });
    return { X, Y: Y2, s };
  };

  /* ---------- 1. Geçirilmiş girişim ve ölçüm yeri ---------- */
  const DA = {
    ao: [[148, 108], [140, 82], [148, 60], [170, 56], [186, 74], [184, 130], [172, 200], [156, 252]],
    rs: [[148, 64], [136, 46], [108, 42], [78, 58], [56, 102], [42, 160], [30, 218]], ls: [[172, 58], [186, 42], [214, 44], [240, 62], [258, 106], [272, 162], [284, 218]],
    rk: [[136, 48], [132, 24], [130, -10]], lk: [[160, 58], [164, 26], [168, -10]],
    ri: [[156, 246], [140, 274], [118, 302], [108, 350], [104, 402]], li: [[156, 246], [172, 274], [194, 302], [204, 350], [208, 402]],
    ivc: [[126, 128], [132, 190], [142, 252]], rv: [[142, 246], [136, 286], [128, 322], [124, 402]], lv: [[142, 246], [160, 278], [178, 314], [188, 356], [190, 402]],
    pa: [[160, 118], [164, 98], [150, 88], [128, 88], [98, 94]], pa2: [[160, 96], [182, 92], [216, 96]], bt: [[102, 43], [104, 64], [112, 90]]
  };
  const GIR = {
    yok: { a: [1, 1, 1, 1], m: `<b>Vasos íntegros.</b> Aun así, antes de elegir la vía, mida la presión en las cuatro extremidades y valore los pulsos y el vaso mediante exploración y ecografía ${K8(912)}.` },
    bt: { a: [0.34, 1, 1, 1], m: `<b>Cortocircuito BT derecho.</b> En el brazo del lado del cortocircuito, la presión y la pulsioximetría no son fiables. Elija el otro brazo u otra zona ${K8(909)}.` },
    fl: { a: [1, 0.28, 1, 1], m: `<b>Colgajo subclavio.</b> La arteria subclavia izquierda se sacrificó para ensanchar el segmento aórtico estrechado; en el brazo izquierdo, la presión y la oximetría no son fiables ${K8(909)}.` },
    fv: { a: [1, 1, 1, 1], m: `<b>Oclusión de la vena femoral.</b> Una vena femoral ocluida tras el cateterismo impide el acceso por ella para la CEC; es aún más importante si no se puede realizar esternotomía ${K8(909)}.` },
    kp: { a: [1, 1, 0.36, 0.36], m: `<b>Recién salido de la CEC.</b> Mientras la extremidad distal siga fría, la vía periférica no refleja la presión aórtica central; el problema es mayor en la extremidad inferior distal ${K8(912)}.` }
  };
  VIZ.kl37b_eskiameliyat = (el) => SEKIL.sahne(el, {
    baslik: 'Efecto de un procedimiento previo sobre la medición en las cuatro extremidades', vb: [640, 452], vbDar: [360, 622], hareket: true,
    secenek: { id: 'g', ad: 'Procedimiento previo', liste: [{ d: 'yok', ad: 'Sin intervención' }, { d: 'bt', ad: 'Shunt BT derecho' }, { d: 'fl', ad: 'Colgajo subclavio' }, { d: 'fv', ad: 'Oclusión de la vena femoral' }, { d: 'kp', ad: 'Recién salido de la CEC' }] },
    ciz: (S, t, p) => {
      const G = GIR[p.g], k = S.dar ? 0.86 : 1, ox = S.dar ? 46 : 164, oy = S.dar ? 12 : 14, H = HY(ox, oy, k); let s = '';
      const soguk = p.g === 'kp', cR = soguk ? 0.42 : 1;
      // venler
      s += boru(S, DA.ivc, 15, 0) + boru(S, DA.lv, 9, 0);
      if (p.g === 'fv') {
        s += boru(S, [[142, 246], [139, 268], [134, 296]], 9, 0) + boru(S, [[126, 346], [125, 372], [124, 402]], 5, 0.1) + yol('M134 294 C131 308 128 326 126 348', { renk: koyu('var(--c-basic)', 45), w: 13 }) + yol('M134 296 C131 308 128 326 126 346', { renk: KASK, w: 9 });
        for (let i = 0; i < 7; i++) s += `<circle cx="${N(133 - i + 3 * (rnd(i) - 0.5))}" cy="${300 + i * 7}" r="2.4" style="fill:${koyu('var(--crit)', 60)}"/>`;
      } else s += boru(S, DA.rv, 9, 0) + akim(S, [...DA.rv].reverse(), t, { n: 3, r: 2.4 });
      s += akim(S, [...DA.lv].reverse(), t, { n: 3, r: 2.4 }) + akim(S, [...DA.ivc].reverse(), t, { n: 2, r: 4 });
      // kalp gövdesi ve pulmoner arter
      s += boru(S, DA.pa2, 12, 0) + boru(S, DA.pa, 13, 0);
      s += yol('M122 120 C112 134 112 158 126 176 C142 192 170 200 186 196 C198 180 198 146 186 126 C172 110 138 108 122 120 Z', { dolgu: KAS, renk: KASK, w: 2.4 }) + yol('M150 114 C152 140 162 168 184 194 M152 132 C142 144 136 150 126 154 M158 152 C168 156 176 156 190 152', { renk: koyu('var(--crit)', 70), w: 2.4, op: 0.8 });
      // arterler
      const ls = p.g === 'fl';
      s += boru(S, DA.rk, 7, 1) + boru(S, DA.lk, 7, 1);
      const bac = (P) => { const e = egri(P), m = Math.floor(e.length * 0.5); return boru(S, e.slice(0, m + 1), 10, 1, { duz: 1 }) + boru(S, e.slice(m), soguk ? 5 : 8, cR, { duz: 1 }); };
      s += bac(DA.ri) + bac(DA.li);
      s += boru(S, DA.rs, 8, 1);
      if (ls) { const e = egri(DA.ls); s += boru(S, e.slice(17), 4.5, 0.8, { duz: 1 }) + yol('M206 34 l5 18 M211 33 l5 18', { renk: 'var(--ink)', w: 2.6 }); } else s += boru(S, DA.ls, 8, 1);
      s += boru(S, DA.ao, 15, 1);
      if (ls) s += yol('M174 60 C188 62 197 82 193 108 C188 112 182 104 180 92 C178 78 170 70 174 60 Z', { dolgu: 'var(--accent)', renk: koyu('var(--accent)', 60), w: 2 }) + yol('M178 66 l6 -2 M183 78 l8 -2 M184 92 l9 -1 M186 104 l6 1', { renk: 'var(--paper)', w: 1.6 });
      s += akim(S, DA.ao, t, { n: 5, r: 4.4 }) + akim(S, DA.rs, t, { n: 5, r: p.g === 'bt' ? 1.8 : 3 }) + (ls ? '' : akim(S, DA.ls, t, { n: 5, r: 3 })) + akim(S, DA.ri, t, { n: 4, r: soguk ? 2 : 3 }) + akim(S, DA.li, t, { n: 4, r: soguk ? 2 : 3 });
      if (p.g === 'bt') s += boru(S, DA.bt, 8, 1, { duvar: 'var(--accent)', et: 6 }) + akim(S, DA.bt, t, { n: 3, r: 3.4, hiz: 0.7 });
      if (p.g === 'fv') s += yol('M123 420 L125 362', { renk: 'var(--muted)', w: 8 }) + yol('M123 420 L125 362', { renk: ac('var(--accent)', 45), w: 5 }) + carpi(125, 356, 6);
      s = g(ox, oy, k, s);
      // ekranlar ve sensörler
      const W = S.dar ? 154 : 134, Hh = S.dar ? 74 : 76, yer = S.dar ? [[14, 424], [192, 424], [14, 534], [192, 534]] : [[10, 178], [496, 178], [10, 334], [496, 334]];
      const uc = [H(30, 218), H(284, 218), H(104, 396), H(208, 396)], ad = ['Brazo derecho', 'Brazo izquierdo', 'Pierna derecha', 'Pierna izquierda'];
      if (!S.dar) uc.forEach((u, i) => { const sag = i % 2, b = [yer[i][0] + (sag ? -5 : W + 5), yer[i][1] + 46]; s += yol(`M${N(u[0])} ${N(u[1])} C${N(S.lerp(u[0], b[0], 0.4))} ${N(u[1] + 20)} ${N(S.lerp(u[0], b[0], 0.6))} ${N(b[1])} ${N(b[0])} ${N(b[1])}`, { renk: 'var(--muted)', w: 2.4 }); });
      uc.forEach((u, i) => {
        const kotu = G.a[i] < 0.9;
        if (i < 2) s += `<g transform="translate(${N(u[0])} ${N(u[1])}) rotate(${i ? -14 : 14})"><rect x="-12" y="-6" width="24" height="34" rx="9" style="fill:var(--chip);stroke:var(--muted);stroke-width:2"/><path d="M-12 11 h24" style="stroke:var(--muted);stroke-width:1.6"/><circle cx="0" cy="2" r="4.4" style="fill:var(--crit);opacity:${kotu ? 0.25 : 0.95}"/></g>` + (kotu ? carpi(u[0], u[1] + 11, 10) : '');
        else s += `<g transform="translate(${N(u[0])} ${N(u[1])})"><path d="M0 -14 L0 4" style="stroke:var(--paper);stroke-width:4"/><path d="M0 -14 L0 4" style="stroke:var(--clin, var(--c-clin));stroke-width:2.6"/><path d="M-8 4 h16 l-4 14 h-8 Z" style="fill:var(--c-clin);stroke:var(--ink);stroke-width:1.2"/></g>`;
        const [x, y] = yer[i], a = G.a[i], art = (q) => artD(q * 3 + t * 0.9), yB = y + (i < 2 ? Hh * 0.56 : Hh - 12), gen = i < 2 ? 30 : 44;
        let ic = iz(S, x + 4, yB, W - 8, (q) => gen * art(q), { renk: BEYAZ, w: 1.4, op: 0.55, kesik: '3 4' }) + iz(S, x + 4, yB - (1 - a) * gen * 0.22, W - 8, (q) => gen * a * art(q), { renk: kotu ? par('var(--warn)', 70) : IZ.art, w: 2.6 });
        if (i < 2) ic += iz(S, x + 4, y + Hh - 8, W - 8, (q) => 17 * (kotu ? 0.3 : 1) * art(q - 0.03), { renk: IZ.oks, w: 2.2, op: kotu ? 0.6 : 1 });
        s += ekran(x, y, W, Hh, ic) + T(S, x + W / 2, y - 11, kotu ? `${ad[i]}: no fiable` : ad[i], { a: 'middle', renk: kotu ? 'crit' : 'ink' });
      });
      // yapı etiketleri
      const L = { bt: [108, 68, 'Shunt BT'], fl: [190, 92, 'Colgajo subclavio'], fv: [128, 322, 'Vena femoral ocluida'], kp: [204, 340, 'Vaso frío y contraído'], yok: [184, 130, 'Aorta'] }[p.g], a0 = H(L[0], L[1]);
      const hed = S.dar ? { bt: [12, 40, 'start'], fl: [350, 152, 'end'], fv: [10, 262, 'start'], kp: [350, 268, 'end'], yok: [300, 182, 'end'] }[p.g] : { bt: [30, 60, 'start'], fl: [476, 120, 'start'], fv: [70, 300, 'start'], kp: [420, 290, 'start'], yok: [440, 130, 'start'] }[p.g];
      const gx = { bt: S.dar ? [58, 44] : [92, 64], fl: S.dar ? [300, 136] : [474, 116], fv: S.dar ? [80, 270] : [200, 304], kp: S.dar ? [290, 274] : [418, 292], yok: S.dar ? [262, 176] : [438, 126] }[p.g];
      s += yol(`M${N(a0[0])} ${N(a0[1])} L${gx[0]} ${gx[1]}`, { renk: 'var(--ink)', w: 1.3, op: 0.75 }) + `<circle cx="${N(a0[0])}" cy="${N(a0[1])}" r="2.8" style="fill:var(--ink)"/>` + T(S, hed[0], hed[1], S.dar && p.g === 'kp' ? 'Vaso frío' : S.dar && p.g === 'fv' ? 'Vena ocluida' : L[2], { a: hed[2] === 'end' ? 'end' : undefined });
      s += S.dar ? S.t(180, 386, 'Trazo discontinuo: aorta central · trazo azul: oxímetro', { a: 'middle', c: 'k m' }) : S.t(320, 445, 'Trazo discontinuo: aorta central · trazo azul: oxímetro', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => GIR[p.g].m
  });

  /* ---------- 2. QT ve torsade ---------- */
  VIZ.kl37b_qt = (el) => sahne2(el, {
    baslik: 'Al acumularse los factores de riesgo, el QT se alarga y aparece la torsade de pointes', vb: [640, 320], vbDar: [360, 360], hareket: true, sure: 9,
    ciz: (S, t, p) => {
      const n = p.ek.size, x0 = 12, w = S.dar ? 336 : 616, y0 = 28, h = S.dar ? 196 : 190, orta = y0 + h * 0.6, sur = S.dar ? 4 : 5.6, tor = n >= 3, tp = [0.36, 0.45, 0.56, 0.66, 0.7][n], ts = [0.045, 0.055, 0.07, 0.075, 0.075][n]; let s = '';
      s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="4" style="fill:color-mix(in srgb, var(--crit) 6%, var(--paper));stroke:color-mix(in srgb, var(--crit) 40%, var(--line));stroke-width:1.4"/>`;
      let ince = '', kalin = ''; const ad = S.dar ? 8 : 8; for (let i = 1; i * ad < w; i++) (i % 5 ? (ince += `M${x0 + i * ad} ${y0}v${h}`) : (kalin += `M${x0 + i * ad} ${y0}v${h}`)); for (let i = 1; i * ad < h; i++) (i % 5 ? (ince += `M${x0} ${y0 + i * ad}h${w}`) : (kalin += `M${x0} ${y0 + i * ad}h${w}`));
      s += yol(ince, { renk: 'var(--crit)', w: 0.5, op: 0.2 }) + yol(kalin, { renk: 'var(--crit)', w: 0.9, op: 0.35 });
      const atm = (f) => 7 * gs(f, 0.06, 0.022) - 5 * gs(f, 0.145, 0.007) + 62 * gs(f, 0.165, 0.009) - 14 * gs(f, 0.187, 0.009) + (n > 1 ? 20 : 17) * gs(f, tp, ts);
      const bas = 1.66; // torsade ikinci T dalgasının üstünde başlar
      const sin = (z) => { if (!tor || z < bas) { const f = z % 1; return atm(f); } const q = z - bas, zar = Math.min(1, 0.35 + q * 1.6); return 52 * zar * Math.sin(q * 2 * Math.PI * 4.3) * (0.28 + 0.72 * Math.abs(Math.cos(q * 1.9))) + 20 * zar * Math.sin(q * 1.9 + 0.6); };
      const u = Math.min(1, t / 5), m = 520, P = []; for (let i = 0; i <= m * u; i++) { const z = (i / m) * sur; P.push([x0 + (w * i) / m, orta - sin(z)]); }
      if (P.length > 1) { s += yol(S.d(P), { renk: tor ? 'var(--crit)' : 'var(--ink)', w: 2.3 }); const e = P[P.length - 1]; if (u < 1) s += `<circle cx="${N(e[0])}" cy="${N(e[1])}" r="4" style="fill:var(--accent)"/>`; }
      // pergel: ikinci atımın QT aralığı
      const px = (z) => x0 + (w * z) / sur, b0 = tor ? 0 : 1, q1 = px(b0 + 0.138), q2 = px(b0 + tp + ts * 2), yp = y0 + 22, yu = orta + 14, c = n ? 'var(--c-clin)' : 'var(--ok)';
      if (u * sur > b0 + tp + ts * 2) s += yol(`M${N((q1 + q2) / 2)} ${yp - 14} L${N(q1)} ${yu} M${N((q1 + q2) / 2)} ${yp - 14} L${N(q2)} ${yu}`, { renk: 'var(--paper)', w: 7 }) + yol(`M${N((q1 + q2) / 2)} ${yp - 14} L${N(q1)} ${yu} M${N((q1 + q2) / 2)} ${yp - 14} L${N(q2)} ${yu}`, { renk: c, w: 3.4 }) + `<circle cx="${N((q1 + q2) / 2)}" cy="${yp - 14}" r="7" style="fill:var(--chip);stroke:${c};stroke-width:3"/>`;
      if (u * sur > b0 + tp + ts * 2) s += yol(`M${N(q1)} ${yu + 16} H${N(q2)} M${N(q1)} ${yu + 10} v12 M${N(q2)} ${yu + 10} v12`, { renk: c, w: 2.4 }) + T(S, (q1 + q2) / 2, yu + 38, 'QT', { a: 'middle' });
      s += T(S, x0 + 2, 18, 'ECG');
      if (tor) s += T(S, x0 + w - 4, 18, 'Torsade de pointes', { a: 'end', renk: 'crit' });
      // repolarizasyon rezervi: pil
      const bx = S.dar ? 40 : 250, by = S.dar ? 272 : 252, bw = S.dar ? 270 : 300, bh = 38, do1 = Math.max(0, 4 - n);
      s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="8" style="fill:var(--chip);stroke:var(--ink);stroke-width:2.4"/><rect x="${bx + bw + 2}" y="${by + 11}" width="8" height="16" rx="3" style="fill:var(--ink)"/>`;
      for (let i = 0; i < 4; i++) s += `<rect x="${N(bx + 6 + i * ((bw - 12) / 4) + 2)}" y="${by + 6}" width="${N((bw - 12) / 4 - 4)}" height="${bh - 12}" rx="4" style="fill:${i < do1 ? (do1 < 2 ? 'var(--crit)' : do1 < 4 ? 'var(--warn)' : 'var(--ok)') : 'var(--paper)'};opacity:${i < do1 ? 0.9 : 0.5}"/>`;
      s += S.dar ? T(S, 180, 264, 'Reserva de repolarización', { a: 'middle' }) + S.t(180, 334, `Acumulación esquemática de riesgos activos: ${n}`, { a: 'middle', c: 'k m' }) : T(S, 238, 276, 'Reserva de repolarización', { a: 'end' }) + S.t(400, 310, `Acumulación esquemática de riesgos activos: ${n}`, { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => {
      const n = p.ek.size;
      if (!n) return `<b>Repolarización normal.</b> La onda T termina mucho antes del latido siguiente ${K8(910)}. Active un riesgo.`;
      if (n < 3) return `<b>El QT se alarga.</b> La reserva ha disminuido; administrar un fármaco que alarga el QT a concentración alta o con rapidez puede agravar el cuadro ${K8(910)}.`;
      return `<b>Torsade de pointes.</b> Los riesgos se han sumado: los picos del QRS giran en torno a la línea isoeléctrica. Los anestésicos también pueden desencadenar torsade de pointes ${K8(910)}.`;
    }
  }, { ad: 'Riesgos', coklu: true, liste: [['e', 'Hipopotasemia / hipomagnesemia'], ['k', 'QT largo congénito'], ['i', 'Fármaco que alarga el QT, IV rápida'], ['d', 'Insuficiencia cardiaca o toxicidad por digoxina']] });

  /* ---------- 3. Görüntüleme yöntemleri ---------- */
  const odalar = (S, t, o = {}) => {
    const b = atim(t), k = 1 - 0.07 * b, rv = olc(RVD, 140, 216, k, k), lv = olc(LVD, 172, 216, k, k); let s = '';
    s += yol(rv, { renk: KASK, w: 20, dolgu: KASK }) + yol(lv, { renk: KASK, w: 34, dolgu: KASK }) + yol('M140 216 L172 216 L196 318 L168 318 Z', { renk: KASK, w: 10, dolgu: KASK }) + yol(rv, { renk: KAS, w: 16, dolgu: KAS }) + yol(lv, { renk: KAS, w: 30, dolgu: KAS }) + yol('M140 216 L172 216 L196 314 L168 316 Z', { renk: KAS, w: 7, dolgu: KAS });
    s += yol(RAD, { renk: KASK, w: 9 }) + yol(LAD, { renk: KASK, w: 9 }) + yol('M147 124 L147 208', { renk: KAS, w: 17, uc: 'butt' }) + yol(RAD, { dolgu: ac(kan(0), 80) }) + yol(LAD, { dolgu: ac(kan(1), 80) }) + yol(rv, { dolgu: ac(kan(0), 80) }) + yol(lv, { dolgu: ac(kan(1), 80) });
    s += yol('M82 198 H120 V222 H82 Z', { dolgu: ac(kan(0), 80) }) + yol('M198 198 H236 V222 H198 Z', { dolgu: ac(kan(1), 80) });
    s += [[82, 120], [198, 236]].map(([a, c]) => yol(`M${a - 1} 209 q4 ${N(10 - 5 * b)} ${N(8 + 10 * b)} ${N(16 - 8 * b)} M${c + 1} 209 q-4 ${N(10 - 5 * b)} ${N(-8 - 10 * b)} ${N(16 - 8 * b)}`, { renk: 'var(--ink)', w: 3 })).join('');
    if (o.vsd) s += yol('M134 234 H180 V256 H134 Z', { dolgu: ac(kan(1), 80) });
    return s;
  };
  const damarlar = (S) => boru(S, Y.pv3, 13, 1) + boru(S, Y.pv1, 13, 1) + boru(S, Y.pv2, 13, 1) + boru(S, Y.rpa, 16, 0) + boru(S, Y.lpa, 16, 0) + boru(S, Y.ivc, 20, 0) + boru(S, Y.inen, 24, 1) + boru(S, [[146, 26], [138, 6], [126, -14]], 11, 1) + boru(S, [[188, 14], [188, -14]], 9, 1) + boru(S, [[226, 14], [232, -14]], 9, 1) + boru(S, Y.ark, 24, 1) + boru(S, Y.ao, 24, 1) + boru(S, Y.pa, 24, 0) + boru(S, Y.svc, 20, 0);
  const KTT = [[20, 378], [20, 300], [24, 244], [44, 200], [78, 178], [100, 208], [118, 262], [108, 238], [99, 196], [104, 158], [124, 137], [152, 116], [190, 95]];
  const basEgri = { ra: (z) => { const f = z % 1; return 0.2 + 0.16 * gs(f, 0.15, 0.05) + 0.12 * gs(f, 0.6, 0.07); }, rv: (z) => { const f = z % 1; return 0.1 + 0.75 * yum3((f - 0.1) / 0.14) * (1 - yum3((f - 0.46) / 0.12)); }, pa: (z) => 0.38 + 0.46 * artD(z) };
  VIZ.kl37b_goruntu = (el) => SEKIL.sahne(el, {
    baslik: 'Estructuras que mejor valoran la ecocardiografía, la RM y el cateterismo', vb: [640, 410], vbDar: [360, 490], hareket: true, sure: 12,
    secenek: { id: 'y', ad: 'Método', liste: [{ d: 'e', ad: 'Eco-Doppler' }, { d: 'm', ad: 'RM' }, { d: 'k', ad: 'Cateterismo' }] },
    ciz: (S, t, p) => {
      const k = S.dar ? 0.9 : 0.95, ox = S.dar ? 22 : 30, oy = 16, H = HY(ox, oy, k); let ic = '', s = '', ek = '';
      const gr = (o, q) => `<g style="opacity:${o}">${q}</g>`;
      if (p.y === 'e') {
        ic = gr(0.2, damarlar(S)) + odalar(S, t, { vsd: 1 });
        for (let i = 0; i < 46; i++) { const q = ((rnd(i) + ((window.VIZ_YARDIM || {}).RM ? 0.4 : t * 0.9)) % 1), sc = 5 + 15 * q; ic += `<rect x="${N(188 - 74 * q + (rnd(i + 90) - 0.5) * 8)}" y="${N(245 + (rnd(i + 40) - 0.5) * 2 * sc - 8 * q)}" width="5" height="5" style="fill:${['var(--crit)', 'var(--c-basic)', 'white', par('var(--warn)', 80)][i % 4]};opacity:.95"/>`; }
        // prob ve tarama alanı
        ic += yol('M232 372 L20 226 A258 258 0 0 1 262 116 Z', { dolgu: 'var(--accent)', op: 0.13 }) + yol('M232 372 L20 226 M232 372 L262 116', { renk: 'var(--accent)', w: 1.6, op: 0.7 });
        const r = 40 + ((t * 70) % 200); ic += yol(`M${N(232 - r * 0.82)} ${N(372 - r * 0.565)} A${N(r)} ${N(r)} 0 0 1 ${N(232 + r * 0.117)} ${N(372 - r * 0.993)}`, { renk: 'var(--accent)', w: 2.2, op: 0.5 });
        ic += '<g transform="translate(232 372) rotate(-24)"><path d="M-17 -6 Q0 -15 17 -6 L14 12 L9 34 H-9 L-14 12 Z" style="fill:var(--chip);stroke:var(--muted);stroke-width:2.2"/><path d="M-17 -6 Q0 -15 17 -6" style="fill:none;stroke:var(--ink);stroke-width:3.4"/></g>';
      } else if (p.y === 'm') {
        const y = -10 + ((t * 46) % 380);
        ic = gr(0.62, odalar(S, t)) + damarlar(S) + akim(S, Y.ao, t, { n: 4 }) + akim(S, Y.ark, t, { n: 3 }) + akim(S, Y.inen, t, { n: 4 }) + akim(S, Y.pa, t, { n: 3 }) + akim(S, Y.lpa, t, { n: 2 });
        ic += `<rect x="-14" y="${N(y)}" width="352" height="13" style="fill:var(--accent);opacity:.3"/>` + yol(`M-14 ${N(y + 6)} H338`, { renk: 'var(--accent)', w: 1.8 });
      } else {
        ic = gr(0.45, damarlar(S) + odalar(S, t));
        const P = egri(KTT), du = [[0, 0], [1.6, 4 / 12], [3.4, 4 / 12], [4.6, 6 / 12], [6.4, 6 / 12], [8, 0.97], [12, 0.97]]; let u = 0.97; for (let i = 1; i < du.length; i++) if (t <= du[i][0]) { u = S.lerp(du[i - 1][1], du[i][1], (t - du[i - 1][0]) / (du[i][0] - du[i - 1][0])); break; }
        const m = Math.max(1, Math.round(u * (P.length - 1))), e = P[m], KP = P.slice(0, m + 1);
        [['ra', 78, 178, 1.6], ['rv', 118, 262, 4.6], ['pa', 178, 102, 8]].forEach(([d, x, y, z]) => { if (t >= z) ic += `<circle cx="${x}" cy="${y}" r="${d === 'pa' ? 20 : 30}" style="fill:var(--accent);opacity:.32"/>`; });
        ic += yol(S.d(KP), { renk: 'var(--ink)', w: 7 }) + yol(S.d(KP), { renk: par('var(--accent)', 70), w: 4 }) + `<circle cx="${N(e[0])}" cy="${N(e[1])}" r="6.5" style="fill:var(--paper);stroke:var(--ink);stroke-width:2.4"/>`;
        const yer = t >= 1.6 && t <= 3.4 ? 'ra' : t >= 4.6 && t <= 6.4 ? 'rv' : t >= 8 ? 'pa' : null, ad = { ra: 'Aurícula derecha', rv: 'Ventrículo derecho', pa: 'Arteria pulmonar' };
        const x = S.dar ? 30 : 420, y = S.dar ? 392 : 96, w = S.dar ? 300 : 200, h = S.dar ? 74 : 110;
        ek += ekran(x, y, w, h, yer ? iz(S, x + 6, y + h - 10, w - 12, (q) => (h - 26) * basEgri[yer](q * 3 + t * 0.8), { renk: IZ.oks, w: 2.6, n: 120 }) + S.t(x + 10, y + 18, 'Presión + sat. O₂', { c: 'b k', renk: BEYAZ }) : '') + T(S, x + w / 2, y - 11, yer ? ad[yer] : 'El catéter avanza', { a: 'middle' });
        if (!S.dar) ek += S.t(x + w / 2, y + h + 24, 'Forma de onda esquemática', { a: 'middle', c: 'k m' });
      }
      s = g(ox, oy, k, ic) + ek;
      const X = (a, b, y, o) => T(S, ...H(a, b), y, { a: 'middle', ...o });
      if (p.y !== 'k') s += X(84, 170, 'AD') + X(212, 176, 'AI') + X(112, 280, 'VD') + X(222, 270, 'VI');
      if (p.y === 'e') { s += [[322, 100], [322, 150], [4, 108], [4, 154]].map(([a, b]) => { const q = H(a, b); return `<circle cx="${N(q[0])}" cy="${N(q[1])}" r="11" style="fill:var(--paper);stroke:var(--warn);stroke-width:2.4"/>` + T(S, q[0], q[1] + 5, '?', { a: 'middle' }); }).join('');
        s += S.dar ? T(S, 180, 432, 'Brillante: cavidad, válvula, tabique', { a: 'middle' }) + T(S, 180, 456, 'Tenue: rama pulmonar y vena', { a: 'middle', renk: 'warn' }) : et(S, ...H(157, 245), 420, 300, 'Flujo septal en color') + et(S, ...H(234, 212), 420, 236, 'Movimiento valvular') + et(S, ...H(334, 108), 420, 120, ['Rama pulmonar y vena:', 'más difíciles de ver'], { renk: 'warn' }); }
      if (p.y === 'm') { const q = H(222, 240); s += T(S, q[0], q[1], 'Sat. O₂', { a: 'middle' }) + yol(`M${N(q[0] - 18)} ${N(q[1] - 5)} h36`, { renk: 'var(--crit)', w: 3 });
        s += S.dar ? T(S, 180, 396, 'Aorta · arteria pulmonar · vena pulmonar', { a: 'middle' }) + T(S, 180, 420, 'Función ventricular', { a: 'middle' }) + T(S, 180, 444, 'No da la saturación de O₂', { a: 'middle', renk: 'crit' }) : et(S, ...H(292, 50), 420, 50, 'Arco aórtico') + et(S, ...H(310, 98), 420, 110, 'Arteria pulmonar') + et(S, ...H(310, 179), 420, 190, 'Vena pulmonar') + et(S, ...H(248, 290), 420, 280, 'Función ventricular') + T(S, 425, 326, 'No da la saturación de O₂', { renk: 'crit' }); }
      return s;
    },
    metin: (p) => p.y === 'e' ? `<b>Eco-Doppler.</b> La ecocardiografía muestra bien el interior del corazón; la estenosis de la arteria o de la vena pulmonar es más difícil de ver ${K8(910)}.`
      : p.y === 'm' ? `<b>RM.</b> Muestra los vasos y la función ventricular; no da la saturación de O₂ ${K8(911)}.`
        : `<b>Cateterismo.</b> La presión y la saturación se miden cavidad por cavidad; es el patrón de referencia en las preguntas complejas ${K8(911)}.`
  });

  /* ---------- 4. Paradoksal hava embolisi ---------- */
  VIZ.kl37b_hava = (el) => sahne2(el, {
    baslik: 'Recorrido de una burbuja en una vía venosa y filtro de aire', vb: [640, 420], vbDar: [360, 672], hareket: true, sure: 9,
    secenek: { id: 'y', ad: 'Sentido del shunt', liste: [{ d: 's', ad: 'Shunt der. → izq.' }, { d: 'l', ad: 'Shunt izq. → der.' }] },
    ciz: (S, t, p) => {
      const ss = p.y === 's', fl = p.ek === 'a', k = S.dar ? 0.8 : 0.72, ox = S.dar ? 46 : 212, oy = S.dar ? 236 : 150, H = HY(ox, oy, k); let s = '';
      const bx = S.dar ? 190 : 284, by = S.dar ? 92 : 14, bk = S.dar ? 1.05 : 1.05, hit = ss && !fl ? yum3((t - 6) / 2) : 0;
      // karotis → beyin, akciğer bağlantısı
      const kar = [H(188, -10), [H(188, 0)[0], H(188, 0)[1] - 22], [bx + 86 * bk, by + 88 * bk]];
      s += boru(S, kar, 8, ss ? 0.7 : 1);
      s += beyin(bx, by, bk, { ek: hit ? `<ellipse cx="72" cy="36" rx="${N(24 * hit)}" ry="${N(17 * hit)}" style="fill:var(--crit);opacity:.75"/>` + yol('M84 70 C80 56 74 50 72 40', { renk: 'var(--crit)', w: 3.4 }) : '' });
      const lg = S.dar ? [104, 556, 0.74] : [486, 196, 0.68], hil = [lg[0] + (S.dar ? 168 : 60) * lg[2], lg[1] + (S.dar ? 70 : 62) * lg[2]];
      const pd = S.dar ? [H(330, 100), [346, 360], [346, 500], [312, 590], hil] : [H(330, 100), [486, 222], hil];
      s += akciger(S, ...lg, 0.1, 0.8) + boru(S, pd, 9, ss ? 0.1 : 0.3);
      s += g(ox, oy, k, kalp(S, t, { asd: ss ? 1 : -1, hr: ss ? 14 : 9, u: ss ? { la: 0.7, lv: 0.7, ao: 0.7 } : { ra: 0.2, rv: 0.3, pa: 0.3 }, qp: ss ? 0.6 : 1 }));
      // infüzyon pompası, hat, filtre
      const px = 12, py = S.dar ? 22 : 214, pw = 100, hat = S.dar ? [[62, 96], [62, 112]] : [[66, 214], [66, 170]], f0 = S.dar ? [62, 134] : [66, 146];
      const hat2 = S.dar ? [[62, 156], [64, 196], [88, 206], H(56, -10)] : [[66, 124], [70, 84], [130, 70], [218, 92], H(56, -10)];
      const sv = (P) => yol(S.d(egri(P)), { renk: 'var(--muted)', w: 9 }) + yol(S.d(egri(P)), { renk: ac('var(--c-basic)', 20), w: 5.6 });
      s += sv(hat) + sv(hat2);
      s += `<rect x="${px}" y="${py}" width="${pw}" height="74" rx="9" style="fill:var(--chip);stroke:var(--muted);stroke-width:2.2"/><rect x="${px + 9}" y="${py + 9}" width="50" height="22" rx="3" style="fill:${EKR}"/>` + yol(`M${px + 14} ${py + 20} h${N(8 + ((t * 12) % 30))}`, { renk: IZ.eeg, w: 3 })
        + [0, 1, 2].map((i) => `<circle cx="${px + 70 + i * 10}" cy="${py + 20}" r="3.6" style="fill:${i ? 'var(--muted)' : 'var(--ok)'}"/>`).join('') + `<rect x="${px + 12}" y="${py + 42}" width="58" height="20" rx="4" style="fill:var(--paper);stroke:var(--muted);stroke-width:1.6"/><rect x="${px + 14}" y="${py + 44}" width="34" height="16" rx="2" style="fill:${ac('var(--c-basic)', 35)}"/>` + yol(`M${px + 48} ${py + 44} v16 M${px + 50} ${py + 52} h36 M${px + 86} ${py + 43} v18`, { renk: 'var(--muted)', w: 3.4 });
      // filtre yuvası
      const R = 22; s += fl ? `<circle cx="${f0[0]}" cy="${f0[1]}" r="${R}" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:3"/>` + yol(`M${f0[0] - 17} ${f0[1]} h34`, { renk: 'var(--accent)', w: 5 }) + Array.from({ length: 6 }, (_, i) => yol(`M${f0[0] - 15 + i * 6} ${f0[1] - 4} v8`, { renk: 'var(--paper)', w: 1.4 })).join('') + yol(`M${f0[0] + 20} ${f0[1] - 8} h9 v-7`, { renk: 'var(--accent)', w: 4 })
        : sv([[f0[0], f0[1] - R - 2], [f0[0], f0[1] + R + 2]]) + `<circle cx="${f0[0]}" cy="${f0[1]}" r="${R}" style="fill:none;stroke:var(--muted);stroke-width:1.6;stroke-dasharray:4 4"/>`;
      // kabarcıklar
      const Yk = (A) => A.map(([x, y]) => H(x, y)), gir = [...hat, f0, ...hat2, ...Yk([[56, 60], [62, 135], [84, 168]])];
      const yolS = [...gir, ...Yk([[147, 167], [192, 170], [216, 206], [212, 262], [207, 228], [209, 190], [204, 160], [184, 138], [150, 116], [128, 92], [122, 62], [138, 30], [172, 15], [188, 6], [188, -10]]), kar[1], kar[2], [bx + 72 * bk, by + 40 * bk]];
      const yolL = [...gir, ...Yk([[102, 206], [112, 262], [104, 226], [99, 190], [104, 158], [124, 137], [152, 116], [186, 96], [240, 85], [290, 95], [330, 100]]), ...pd.slice(1)];
      const kb = (x, y, r) => `<circle cx="${N(x)}" cy="${N(y)}" r="${r}" style="fill:white;stroke:var(--ink);stroke-width:1.6"/><circle cx="${N(x - r * 0.3)}" cy="${N(y - r * 0.35)}" r="${N(r * 0.28)}" style="fill:var(--c-basic);opacity:.7"/>`;
      if (fl) for (let i = 0; i < 6; i++) { const z = t * 0.5 - i * 0.55; if (z < 0) continue; const q = S.boyunca([...hat, [f0[0], f0[1] + (S.dar ? -9 : 9)]], Math.min(1, z)), d = z >= 1 ? 1 : 0; s += kb(q[0] + d * ((i * 7) % 26 - 12), q[1] + d * ((i % 2) * (S.dar ? -6 : 6)), 5); }
      else { const P = ss ? yolS : yolL; for (let i = 0; i < 4; i++) { const z = (t - i * 0.35) / 7.2; if (z > 0) { const q = S.boyunca(P, Math.min(1, z)), d = z >= 1 ? 1 : 0; s += kb(q[0] + d * (i * 8 - 12), q[1] + d * ((i % 2) * 8 - 4), 5.6); } } }
      // etiketler
      s += S.dar ? T(S, 12, 15, 'Bomba de infusión') + T(S, 96, 139, fl ? 'Filtro de aire' : 'Sin filtro', { renk: fl ? 'accent' : 'warn' }) + T(S, bx + 74, 86, 'Cerebro', { a: 'middle' }) + T(S, 181, 668, 'Pulmón', { a: 'middle' }) : T(S, 62, 306, 'Bomba de infusión', { a: 'middle' }) + T(S, 100, 151, fl ? 'Filtro de aire' : 'Sin filtro', { renk: fl ? 'accent' : 'warn' }) + T(S, bx - 8, 64, 'Cerebro', { a: 'end' }) + T(S, 557, 318, 'Pulmón', { a: 'middle' });
      s += et(S, ...H(147, 167), ...(S.dar ? [6, 548] : [160, 378]), 'Orificio septal', S.dar ? {} : { a: 'end' });
      return s;
    },
    metin: (p) => p.ek === 'a'
      ? `<b>La burbuja quedó retenida en el filtro.</b> El filtro y la vía sin aire sirven para evitar la embolia gaseosa paradójica ${K8(911)}.${p.y === 'l' ? ` Miller recomienda un filtro de aire en todas las vías de infusión ${K8(911)}.` : ''}`
      : p.y === 's' ? `<b>Embolia gaseosa paradójica.</b> La burbuja pasa por el orificio al corazón izquierdo y de ahí, por la aorta y la carótida, al cerebro. El filtro y la vía sin aire sirven para evitarlo ${K8(911)}.`
        : `<b>En el cortocircuito de izquierda a derecha</b> la burbuja va al lecho pulmonar. Miller recomienda un filtro de aire en todas las vías de infusión ${K8(911)}.`
  }, { ad: 'Filtro de aire', liste: [['k', 'Sin filtro'], ['a', 'Filtro colocado']] });

  /* ---------- 5. Bebekte izlem noktaları (resim) ---------- */
  VIZ.kl37b_monitor = (el) => SEKIL.cizim(el, {
    baslik: 'Puntos de monitorización en un lactante sometido a cirugía cardiaca', giris: `Toque un número o un nombre: ¿qué se mide y por qué ahí? ${K8('912–914')}`,
    gorunumler: [{ ad: 'Maniquí docente desde arriba', resim: '../img/klinik/37b-monitor.webp', en: 1024, boy: 1536, noktalar: [
      { x: 505, y: 83, ad: 'NIRS cerebral', metin: `La NIRS monitoriza la saturación tisular, de predominio venoso ${K8('912, 914')}.` },
      { x: 533, y: 214, ad: 'Temp. nasofaríngea', metin: `La temperatura nasofaríngea refleja la temperatura cerebral ${K8(912)}.` },
      { x: 720, y: 293, ad: 'Capnografía', metin: `Para la capnografía se usa un adaptador conectado al tubo ${K8(912)}.` },
      { x: 461, y: 275, ad: 'ETE', metin: `La sonda de ETE se coloca después de la inducción y la intubación ${K8('912–913')}.` },
      { x: 416, y: 357, ad: 'Vena central', metin: `Vía yugular interna. En el niño de más de 7 kg, el catéter de arteria pulmonar también puede pasar por aquí ${K8(912)}.` },
      { x: 426, y: 447, ad: 'ECG', metin: `ECG de cinco derivaciones y análisis del ST ${K8(912)}.` },
      { x: 860, y: 729, ad: 'Arteria radial', metin: `En el niño pequeño se prefiere un catéter de 22 o 24 G ${K8(912)}.` },
      { x: 123, y: 765, ad: 'Pulsioxímetro', metin: `En la hipotermia profunda y la parada, la vasoconstricción periférica hace menos fiable la sonda del dedo ${K8(912)}.` },
      { x: 649, y: 725, ad: 'NIRS somática (renal)', metin: `Un descenso superior al 20% respecto al valor basal que dura 20 minutos se asocia con ventilación y estancia en cuidados intensivos más prolongadas ${K8(914)}.` },
      { x: 452, y: 1122, ad: 'Foley', metin: `Se coloca si hay CEC o posibilidad de isquemia renal ${K8(912)}.` },
      { x: 507, y: 1188, ad: 'Temp. rectal', metin: `La temperatura rectal refleja la temperatura central ${K8(912)}.` }
    ] }]
  });

  /* ---------- 6. Fontan: SVB, SAB ve gradyent ---------- */
  const fonHesap = (p) => { const a = (1 + 0.5 * (p.h - 1)) * (1 - 0.4 * (1 - p.k)), q = (2 * a) / (1 + p.v), sab = 5 + 4 * (p.h - 1) + 8 * (1 - p.k) + 2 * (q - 1); return { q, sab, svb: sab + 6 * p.v * q }; };
  const FON0 = { h: 1, v: 1, k: 0.65 };
  VIZ.kl37b_fontan = (el) => SEKIL.sahne(el, {
    baslik: 'Volumen, RVP y distensibilidad ventricular en la circulación de Fontan', vb: [640, 412], vbDar: [360, 420], hareket: true,
    param: [{ id: 'h', ad: 'Volumen intravascular', min: 0.5, max: 2, adim: 0.05, deger: 1 }, { id: 'v', ad: 'RVP', min: 0.5, max: 2, adim: 0.05, deger: 1 }, { id: 'k', ad: 'Distensibilidad ventricular', min: 0.3, max: 1, adim: 0.05, deger: 0.65 }],
    ciz: (S, t, p) => {
      const R = fonHesap(p), R0 = fonHesap(FON0), m = S.dar ? 0.56 : 1, X = (x) => x * m, yk = 292, q = R.q, z = t * 0.28; let s = '';
      const X3 = (P) => P.map(([x, y]) => [X(x), y]), w = (v) => v * (S.dar ? 0.72 : 1), ok = 1.6 + 3.2 * Math.min(1.5, q);
      // ven, kondüit
      const vh = 22 + 8 * (p.h - 1);
      s += boru(S, X3([[-6, yk], [70, yk], [124, yk]]), w(vh + 6), 0, { duz: 1 });
      // ventrikül ve atriyum
      const hk = 9 + 16 * (1 - p.k), lum = 1 - 0.07 * Math.max(0, Math.sin(t * 6)) * 1.2, vx = X(532), vy = yk + 22;
      const ven = (a, b) => `M${N(vx - a)} ${N(vy - 24)} C${N(vx - a * 1.15)} ${N(vy + b * 0.5)} ${N(vx - a * 0.35)} ${N(vy + b)} ${N(vx + a * 0.2)} ${N(vy + b)} C${N(vx + a)} ${N(vy + b * 0.75)} ${N(vx + a * 1.2)} ${N(vy + 6)} ${N(vx + a)} ${N(vy - 24)} Z`;
      s += yol(ven(w(34) * lum, 52 * lum), { renk: KASK, w: w(hk * 2 + 4), dolgu: KASK }) + yol(ven(w(34) * lum, 52 * lum), { renk: KAS, w: w(hk * 2), dolgu: KAS });
      const ah = 26 + 1.2 * R.sab; s += `<ellipse cx="${N(X(452))}" cy="${yk}" rx="${N(X(34))}" ry="${N(ah)}" style="fill:${ac(kan(1), 80)};stroke:${KASK};stroke-width:5"/>`;
      s += boru(S, X3([[372, yk], [430, yk]]), w(22), 1, { duz: 1 });
      const AO = X3([[546, yk - 8], [560, yk - 60], [590, yk - 106], [650, yk - 112]]); s += boru(S, AO, w(20), 1);
      s += yol(ven(w(34) * lum, 52 * lum), { dolgu: ac(kan(1), 80) }) + yol(`M${N(X(478))} ${yk - 16} L${N(X(512))} ${yk - 8} L${N(X(512))} ${yk + 16} L${N(X(478))} ${yk + 16} Z`, { dolgu: ac(kan(1), 80) }) + yol(`M${N(X(494))} ${yk - 17} q4 10 10 12 M${N(X(494))} ${yk + 20} q4 -10 10 -12`, { renk: 'var(--ink)', w: 2.6 });
      // akciğer yatağı: daralabilen arteriyoller
      const lx = X(205), lw = X(172); s += yol(`M${N(lx + lw * 0.5)} ${yk - 86} C${N(lx + lw * 0.1)} ${yk - 84} ${N(lx - 6)} ${yk - 30} ${N(lx)} ${yk + 40} C${N(lx + 2)} ${yk + 70} ${N(lx + lw * 0.3)} ${yk + 66} ${N(lx + lw * 0.5)} ${yk + 58} C${N(lx + lw * 0.75)} ${yk + 66} ${N(lx + lw - 2)} ${yk + 70} ${N(lx + lw)} ${yk + 40} C${N(lx + lw + 6)} ${yk - 30} ${N(lx + lw * 0.9)} ${yk - 84} ${N(lx + lw * 0.5)} ${yk - 86} Z`, { dolgu: ORTU, renk: KASK, w: 2 });
      const dw = S.clamp(13 / Math.sqrt(p.v) - 2.5, 4, 17) * (S.dar ? 0.8 : 1), et2 = 3 + 5 * Math.max(0, p.v - 0.6);
      [-58, -29, 0, 24, 44].forEach((dy, i) => {
        const P = egri(X3([[196, yk], [226, yk + dy * 0.8], [288, yk + dy], [350, yk + dy * 0.8], [380, yk]])), n = P.length, a = P.slice(0, n - 14), b = P.slice(n - 15), c1 = Math.floor(n * 0.28), c2 = Math.floor(n * 0.62);
        s += yol(S.d(P.slice(0, c1 + 1)), { renk: koyu(kan(0)), w: w(14) }) + yol(S.d(P.slice(0, c1 + 1)), { renk: ac(kan(0), 84), w: w(10) }) + yol(S.d(P.slice(c2)), { renk: koyu(kan(1)), w: w(14) }) + yol(S.d(P.slice(c2)), { renk: ac(kan(1), 84), w: w(10) });
        const M = P.slice(c1, c2 + 1); s += yol(S.d(M), { renk: KASK, w: dw + et2 + 3, uc: 'butt' }) + yol(S.d(M), { renk: KAS, w: dw + et2, uc: 'butt' }) + yol(S.d(M), { renk: ac(kan(0.5), 84), w: dw, uc: 'butt' });
        s += akim(S, P, t, { duz: 1, n: 3, r: ok * 0.62, hiz: 0.12 + 0.16 * q });
      });
      s += boru(S, X3([[112, yk], [160, yk], [202, yk]]), w(26), 0, { duz: 1, duvar: 'var(--accent)', et: 8 }) + X3([[126, 0], [138, 0], [150, 0], [162, 0], [174, 0], [186, 0]]).map(([x]) => yol(`M${N(x)} ${N(yk - w(13))} q3 ${N(w(13))} 0 ${N(w(26))}`, { renk: 'var(--accent)', w: 1.2, op: 0.5 })).join('');
      s += akim(S, X3([[4, yk], [100, yk], [200, yk]]), t, { duz: 1, n: 5, r: ok, hiz: 0.12 + 0.2 * q }) + akim(S, X3([[380, yk], [452, yk], [510, yk + 6], [534, yk + 40], [546, yk - 8]]), t, { duz: 1, n: 5, r: ok, hiz: 0.1 + 0.16 * q }) + akim(S, AO, t, { n: 3, r: ok, hiz: 0.2 + 0.2 * q });
      // manometreler
      const mB = yk - w(13) - 4, ust = 22, olcek = (yk - 108 - ust) / 27, top = (v) => yk - 100 - v * olcek * 0.98;
      const man = (x, v, v0, ad, c, taban) => { const y = top(v); return `<rect x="${N(x - 9)}" y="${ust - 4}" width="18" height="${N(taban - ust + 4)}" rx="6" style="fill:var(--chip);stroke:var(--muted);stroke-width:1.8"/>` + `<rect x="${N(x - 5.5)}" y="${N(y)}" width="11" height="${N(taban - y)}" style="fill:${c}"/><ellipse cx="${N(x)}" cy="${N(y)}" rx="5.5" ry="2" style="fill:${koyu(c, 80)}"/>` + [0, 5, 10, 15, 20, 25].map((g1) => yol(`M${N(x + 9)} ${N(top(g1))} h5`, { renk: 'var(--muted)', w: 1.2 })).join('') + yol(`M${N(x - 16)} ${N(top(v0))} h32`, { renk: 'var(--ink)', w: 1.8, kesik: '4 3' }) + T(S, x, 14, ad, { a: 'middle' }); };
      const x1 = X(150), x2 = X(452); s += man(x1, R.svb, R0.svb, 'PVC', 'var(--c-basic)', mB) + man(x2, R.sab, R0.sab, 'PAI', 'var(--crit)', yk - ah);
      // gradyent ayracı
      const xm = X(301), y1 = top(R.svb), y2 = top(R.sab); s += yol(`M${N(x1 + 16)} ${N(y1)} H${N(xm)} M${N(xm)} ${N(y2)} H${N(x2 - 16)}`, { renk: 'var(--ink)', w: 1.2, kesik: '3 4', op: 0.7 }) + S.ok([[xm, y1 + 1], [xm, y2 - 1]], { renk: 'accent', w: 2.6, cift: true }) + T(S, xm + (S.dar ? 8 : 10), (y1 + y2) / 2 + 5, 'PVC − PAI', { renk: 'accent' });
      // etiketler
      const et3 = (x, y, a) => T(S, X(x), y, a, { a: 'middle' });
      s += S.dar ? et3(62, 346, 'Vena cava') + et3(156, 326, 'Conducto') + et3(292, 380, 'Arteriola') + et3(450, 358, 'Aurícula') + et3(534, 396, 'Ventrículo') + T(S, X(600), 170, 'Aorta', { a: 'middle' }) : et3(60, 336, 'Vena cava') + et3(160, 336, 'Conducto de Fontan') + et3(292, 378, 'Arteriolas pulmonares') + et3(440, 352, 'Aurícula') + T(S, 560, 406, 'Ventrículo único', { a: 'middle' }) + et3(606, 162, 'Aorta');
      s += S.t(S.dar ? 4 : 8, S.dar ? 416 : 404, 'Discontinua: valor basal', { c: 'k m' });
      return s;
    },
    metin: (p) => {
      const R = fonHesap(p), R0 = fonHesap(FON0);
      const yon = (a, b) => Math.abs(a - b) < 1e-6 ? 'igual' : a > b ? 'mayor' : 'menor';
      return `<b>Respecto al valor basal, en el modelo</b> el flujo es ${yon(R.q, R0.q)}, la PVC es ${yon(R.svb, R0.svb)}, la PAI es ${yon(R.sab, R0.sab)} y el gradiente es ${yon(R.svb - R.sab, R0.svb - R0.sab)}. La PVC ayuda a valorar el volumen, la diferencia PVC − PAI la RVP y la PAI la distensibilidad ventricular ${K8(912)}.`;
    }
  });

  /* ---------- 7. Renkli Doppler: VSD yaması ---------- */
  const KX = 180, KYY = 16, FR = 344, FA = 0.56;
  const fan = `M${KX} ${KYY} L${N(KX - FR * Math.sin(FA))} ${N(KYY + FR * Math.cos(FA))} A${FR} ${FR} 0 0 0 ${N(KX + FR * Math.sin(FA))} ${N(KYY + FR * Math.cos(FA))} Z`;
  let benek = null;
  const benekCiz = () => { if (benek) return benek; benek = ''; for (let i = 0; i < 210; i++) { const a = (rnd(i) - 0.5) * 2 * FA * 0.97, r = 40 + rnd(i + 500) * 298; benek += `<ellipse cx="${N(KX + r * Math.sin(a))}" cy="${N(KYY + r * Math.cos(a))}" rx="${N(2 + rnd(i + 900) * 4)}" ry="1.3" transform="rotate(${N((-a * 180) / Math.PI)} ${N(KX + r * Math.sin(a))} ${N(KYY + r * Math.cos(a))})" style="fill:#8b979d;opacity:${N(1 + rnd(i + 300) * 2) / 10}"/>`; } return benek; };
  VIZ.kl37b_doppler = (el) => sahne2(el, {
    baslik: 'Corte con Doppler color en la reparación de la CIV', vb: [640, 384], vbDar: [360, 440], hareket: true,
    secenek: { id: 'o', ad: 'Reparación', liste: [{ d: 'on', ad: 'Sin reparar' }, { d: 'ay', ad: 'Primer cierre: dehiscencia del parche' }, { d: 'ye', ad: 'Nueva reparación' }] },
    ciz: (S, t, p) => {
      const ox = S.dar ? 0 : 30, bz = p.ek === 'b', b = (window.VIZ_YARDIM || {}).RM ? 1 : Math.max(0, Math.sin(t * 5.4)), bk = bz ? b * 0.12 : b, D = '#b9c4c8', D2 = '#7f8b91'; let s = '';
      const dk = (d, w, o = {}) => yol(d, { renk: D2, w: w + 3, op: o.op }) + yol(d, { renk: o.c || D, w, op: o.op });
      const pw = 15 + 9 * bk, py = 288 - 8 * bk, sy = 5 * bk;
      s += `<rect x="0" y="0" width="360" height="372" rx="10" style="fill:${EKR}"/><clipPath id="kl37b-fan"><path d="${fan}"/></clipPath><path d="${fan}" style="fill:#050809"/>`;
      let ic = benekCiz();
      ic += dk('M60 62 Q180 44 300 62', 12, { op: 0.6, c: D2 }) + dk('M20 132 C80 92 190 78 340 92', 8);
      // boşluklar: gölge kan
      ic += yol(`M16 168 C90 124 200 100 344 104 L344 128 L228 150 L206 ${N(160 + sy)} L16 ${N(236 + sy)} Z`, { dolgu: '#0a1013' });
      // septum, aort duvarları
      ic += yol(`M10 ${N(246 + sy)} C70 ${N(220 + sy)} 140 ${N(190 + sy)} 204 ${N(166 + sy * 0.6)}`, { renk: D2, w: 19 + 4 * bk }) + yol(`M10 ${N(246 + sy)} C70 ${N(220 + sy)} 140 ${N(190 + sy)} 204 ${N(166 + sy * 0.6)}`, { renk: D, w: 15 + 4 * bk, op: 0.9 });
      ic += dk('M240 152 C270 144 310 132 350 124', 6) + dk('M236 200 C270 196 310 186 350 178', 6);
      // arka duvar, sol atriyum
      ic += yol(`M214 296 C170 ${N(py + 14)} 110 ${N(py + 10)} 20 ${N(py - 4)}`, { renk: D2, w: pw + 4 }) + yol(`M214 296 C170 ${N(py + 14)} 110 ${N(py + 10)} 20 ${N(py - 4)}`, { renk: D, w: pw, op: 0.9 }) + dk('M214 298 C250 312 300 308 350 280', 6) + dk('M40 330 Q170 352 320 326', 5, { op: 0.6, c: '#eef3f5' });
      // aort kapağı ve mitral kapak
      const ak = b; ic += dk(`M238 154 L${N(252 + 6 * ak)} ${N(172 - 14 * ak)}`, 2.4, { c: '#eef3f5' }) + dk(`M238 199 L${N(252 + 6 * ak)} ${N(178 + 15 * ak)}`, 2.4, { c: '#eef3f5' });
      const ma = 1 - b; ic += dk(`M232 204 Q204 ${N(222 + 4 * ma)} ${N(178 + 2 * ma)} ${N(252 - 30 * ma)}`, 3.6, { c: '#eef3f5' }) + dk(`M212 290 Q196 ${N(280 - 2 * ma)} ${N(180 + 6 * ma)} ${N(258 + 18 * ma)}`, 3.2, { c: '#eef3f5' });
      // laminer akım (renk kutusu)
      const par1 = (P, n, yy) => { let z = ''; for (let i = 0; i < n; i++) { const u = (rnd(i + yy) + t * 0.5) % 1, q = S.boyunca(P, u), next = S.boyunca(P, Math.min(1, u + 0.001));
        const uzak = (q[0] - KX) * (next[0] - q[0]) + (q[1] - KYY) * (next[1] - q[1]) > 0;
        const c = uzak ? 'color-mix(in srgb, var(--c-basic) 80%, #2060ff)' : 'color-mix(in srgb, var(--crit) 80%, #ff3010)'; z += `<circle cx="${N(q[0] + (rnd(i + yy + 70) - 0.5) * 24)}" cy="${N(q[1] + (rnd(i + yy + 140) - 0.5) * 20)}" r="4.6" style="fill:${c};opacity:.42"/>`; } return z; };
      ic += b > 0.12 ? par1([[110, 250], [190, 206], [244, 178], [340, 150]], 34, 0) : par1([[320, 244], [240, 244], [180, 246], [110, 252]], 34, 300);
      // açıklık / yama / jet
      const jet = (P, n, y0, y1) => { let z = ''; for (let i = 0; i < n; i++) { const u = (rnd(i + 11) + t * 1.3) % 1, q = S.boyunca(P, u), sp = S.lerp(y0, y1, u); z += `<rect x="${N(q[0] + (rnd(i + 211) - 0.5) * 2 * sp)}" y="${N(q[1] + (rnd(i + 411) - 0.5) * 1.5 * sp)}" width="5" height="5" style="fill:${['#ffffff', '#ffffff', '#3f86ff', '#ff4a30', '#ffe14a', '#4fe0e6'][i % 6]};opacity:.95"/>`; } return z; };
      const akt = b;
      if (p.o === 'on') ic += jet([[206, 212], [222, 164], [206, 128], [176, 108]], Math.round(130 * akt), 9, 24);
      else {
        const ayr = p.o === 'ay', fx = ayr ? 5 * Math.sin(t * 9) : 0;
        ic += yol(ayr ? `M242 152 Q230 ${N(158 + fx * 0.4)} ${N(216 + fx * 0.5)} ${N(184 + fx)}` : `M242 152 Q224 ${N(156 + sy * 0.3)} 200 ${N(168 + sy * 0.6)}`, { renk: '#ffffff', w: 10 }) + yol(ayr ? `M242 152 Q230 ${N(158 + fx * 0.4)} ${N(216 + fx * 0.5)} ${N(184 + fx)}` : `M242 152 Q224 ${N(156 + sy * 0.3)} 200 ${N(168 + sy * 0.6)}`, { renk: par('var(--accent)', 62), w: 6 });
        if (ayr) ic += jet([[194, 206], [209, 172], [196, 138], [166, 116]], Math.round(86 * akt), 4, 19);
      }
      s += `<g clip-path="url(#kl37b-fan)">${ic}</g>` + yol(fan, { renk: '#3b474d', w: 1.4 });
      for (let i = 1; i < 7; i++) s += yol(`M352 ${28 + i * 48} h-6`, { renk: '#8b979d', w: 1.4 });
      s += `<path d="M154 0 h52 l-5 14 q-21 8 -42 0 Z" style="fill:var(--chip);stroke:#8b979d;stroke-width:1.6"/>`;
      const X = (x, y, a) => T(S, x, y, a, { a: 'middle', renk: BEYAZ });
      s += `<g class="kl37b-koyu">${X(112, 150, 'VD') + X(118, 254, 'VI') + X(296, 246, 'AI') + X(306, 164, 'Ao')}</g>`;
      s = g(ox, S.dar ? 4 : 6, 1, s);
      // gösterge oku + renk ölçeği
      const he = { on: [222, 162, 'CIV abierta'], ay: [209, 174, 'Chorro por el borde del parche'], ye: [222, 158, 'Parche ajustado'] }[p.o], du1 = bz ? 'Engrosamiento reducido' : 'Se engrosa en sístole';
      if (S.dar) s += T(S, 180, 396, `${he[2]} (ok)`, { a: 'middle' }) + S.t(180, 418, `Pared posterior: ${du1.toLowerCase()}`, { a: 'middle', c: 'k', renk: bz ? 'crit' : 'ink' }) + `<g transform="translate(${he[0]} ${he[1] + 4})"><path d="M44 -40 L10 -9" style="stroke:#10171b;stroke-width:6"/><path d="M44 -40 L10 -9 M22 -10 L9 -8 L12 -21" style="fill:none;stroke:#ffffff;stroke-width:3"/></g>`;
      else {
        const yu = (x, y, tx, ty, a, c) => yol(`M${x + ox} ${y + 6} L${tx} ${ty}`, { renk: EKR, w: 4.5 }) + yol(`M${x + ox} ${y + 6} L${tx} ${ty}`, { renk: '#aab6bb', w: 2 }) + `<circle cx="${x + ox}" cy="${y + 6}" r="3.4" style="fill:#fff;stroke:${EKR};stroke-width:1.4"/>` + T(S, tx + 6, ty + 5, a, { renk: c });
        s += yu(he[0], he[1], 412, 96, he[2]) + yu(160, 300, 412, 330, du1, bz ? 'crit' : undefined);
        const R1 = ['#ffe14a', '#ff4a30', '#8e1b10', '#000000', '#10307e', '#3f86ff', '#4fe0e6']; R1.forEach((c, i) => { s += `<rect x="440" y="${146 + i * 18}" width="18" height="18" style="fill:${c}"/>`; }); s += yol('M440 146 h18 v126 h-18 Z', { renk: 'var(--muted)', w: 1.4 }) + S.t(468, 160, 'hacia la sonda', { c: 'k m' }) + S.t(468, 268, 'se aleja de la sonda', { c: 'k m' }) + ['#ffffff', '#3f86ff', '#ff4a30', '#ffe14a', '#4fe0e6', '#ffffff'].map((c, i) => `<rect x="${440 + (i % 3) * 6}" y="${288 + (i > 2 ? 6 : 0)}" width="6" height="6" style="fill:${c};stroke:var(--muted);stroke-width:.5"/>`).join('') + S.t(468, 299, 'mosaico: flujo turbulento', { c: 'k' });
      }
      return s;
    },
    metin: (p) => {
      const d = p.ek === 'b' ? ` <b>Pared:</b> el engrosamiento sistólico ha disminuido; la disfunción ventricular orienta el tratamiento farmacológico ${K8(913)}.` : '';
      return (p.o === 'on' ? `<b>Antes de la reparación.</b> Pasa flujo turbulento por la CIV; la ecocardiografía previa a la CEC permite precisar el plan quirúrgico ${K8(913)}.`
        : p.o === 'ay' ? `<b>Dehiscencia.</b> Flujo turbulento en el borde del parche: fue necesario volver de inmediato a la CEC y repetir la reparación ${K8(913)}.` : `<b>Nueva reparación.</b> El mosaico ha desaparecido y no hay flujo a través del parche ${K8(913)}.`) + d;
    }
  }, { ad: 'Motilidad parietal', liste: [['n', 'Motilidad parietal normal'], ['b', 'Motilidad parietal alterada']] });

  /* ---------- 8. TÖE probunun komşuları (resim) ---------- */
  VIZ.kl37b_prob = (el) => SEKIL.cizim(el, {
    baslik: 'Estructuras adyacentes a la sonda de ETE en un lactante', giris: `A la izquierda se ve la parte anterior y a la derecha la posterior. La cabeza está arriba. Examine las relaciones de la sonda oscura dentro del esófago. ${K8('913–914')}`,
    gorunumler: [{ ad: 'Corte sagital', resim: '../img/klinik/37b-prob.webp', en: 1024, boy: 1536, noktalar: [
      { x: 544, y: 899, ad: 'Punta de sonda ETE', metin: `Las sondas pediátricas biplanares pueden usarse incluso en recién nacidos de tan solo 2,5–3 kg ${K8(913)}.` },
      { x: 417, y: 419, ad: 'Vía aérea', metin: `El tamaño o la flexión de la sonda pueden comprimir la vía aérea ${K8(913)}.` },
      { x: 697, y: 670, ad: 'Aorta descendente', metin: `El tamaño o la flexión de la sonda pueden comprimir la aorta descendente ${K8(913)}.` },
      { x: 380, y: 800, ad: 'Aurícula izquierda', metin: `La sonda queda justo detrás de la aurícula izquierda; se valoran bien el retorno venoso pulmonar y la válvula auriculoventricular izquierda ${K8(913)}.` },
      { x: 580, y: 1130, ad: 'Pared esofágica', metin: `En hipotermia y bajo flujo, el calor de la sonda puede lesionar el esófago. En la mayoría de los centros se interrumpe la adquisición de imágenes durante la CEC y la sonda se desconecta o se retira ${K8('913–914')}.` }
    ] }]
  });

  /* ---------- 9. EEG ve derin hipotermi ---------- */
  const MCA = [[[78, 88], [70, 74], [58, 62], [62, 46], [56, 30], [60, 16]], [[58, 62], [42, 52], [30, 40], [26, 28]], [[60, 56], [78, 48], [92, 36], [98, 22]], [[64, 66], [84, 60], [104, 54], [120, 44]]];
  VIZ.kl37b_eeg = (el) => sahne2(el, {
    baslik: 'EEG durante el enfriamiento y la parada circulatoria', vb: [640, 350], vbDar: [360, 520], hareket: true,
    param: [{ id: 'c', ad: 'Temperatura', min: 18, max: 37, adim: 1, deger: 37, birim: '°C' }],
    ciz: (S, t, p) => {
      const A = Math.pow((p.c - 18) / 19, 0.85), duz = p.c <= 18, dur = p.ek.has('d'), akt = duz && p.ek.has('a'), soguk = 1 - (p.c - 18) / 19, k = S.dar ? 1.5 : 1.82, bx = S.dar ? 34 : 34, by = S.dar ? 54 : 76; let s = '';
      const tb = `color-mix(in srgb, var(--c-basic) ${Math.round(soguk * 55)}%, color-mix(in srgb, var(--crit) 22%, var(--chip)))`;
      // kafatası kubbesi
      const kf = (d) => `M${-2 - d} 64 C${-8 - d} ${20 - d} 26 ${-6 - d} 70 ${-7 - d} C116 ${-8 - d} ${147 + d} ${18 - d} ${145 + d} 60`;
      let ic = yol(kf(6), { renk: KASK, w: 9, uc: 'butt', op: 0.6 }) + yol(kf(1), { renk: 'var(--muted)', w: 7, uc: 'butt' }) + yol(kf(1), { renk: 'var(--chip)', w: 4.6, uc: 'butt' });
      let dm = ''; MCA.forEach((P, i) => { dm += boru(S, P, i ? 3.4 : 4.6, dur ? 0.55 : 1, { et: 1.8 }); });
      const tt = dur ? 0.4 : t; MCA.forEach((P, i) => { const E = egri(P); for (let j = 0; j < 4; j++) { const q = S.boyunca(E, (tt * (0.5 - 0.25 * soguk) + j / 4 + i * 0.13) % 1); dm += `<ellipse cx="${N(q[0])}" cy="${N(q[1])}" rx="2" ry="1.4" style="fill:${dur ? 'var(--muted)' : 'var(--paper)'};stroke:${koyu('var(--crit)', 60)};stroke-width:.6"/>`; } });
      ic = beyin(0, 0, 1, { dolgu: tb, ek: dm }) + ic; s += g(bx, by, k, ic);
      // elektrotlar ve teller
      const HB = HY(bx, by, k), mon = S.dar ? { x: 16, y: 284, w: 328, h: 168 } : { x: 372, y: 62, w: 252, h: 196 };
      const el3 = [[22, 4], [72, -16], [122, 4]].map(([a, b]) => HB(a, b)); el3.forEach((e, i) => { const hx = S.dar ? 40 + i * 14 : mon.x - 5, hy = S.dar ? mon.y - 5 : mon.y + 30 + i * 16; s += yol(S.dar ? `M${N(e[0])} ${N(e[1])} C${N(e[0] - 8)} ${N(e[1] - 22)} 4 ${N(40 + i * 8)} ${12 + i * 5} 180 C${12 + i * 5} 250 ${hx} 260 ${hx} ${hy}` : `M${N(e[0])} ${N(e[1])} C${N(e[0] + 16)} ${N(e[1] - 34)} ${hx - 60} ${hy - 30 + i * 6} ${hx} ${hy}`, { renk: ['var(--c-clin)', 'var(--accent)', 'var(--ok)'][i], w: 2 }); });
      el3.forEach((e, i) => { const a = [-36, 0, 36][i]; s += `<g transform="translate(${N(e[0])} ${N(e[1])}) rotate(${a})"><rect x="-13" y="-3" width="26" height="9" rx="4" style="fill:var(--chip);stroke:var(--muted);stroke-width:1.8"/><circle cx="0" cy="-5" r="5" style="fill:var(--accent);stroke:var(--ink);stroke-width:1.2"/></g>`; });
      // EEG ekranı
      const gen = akt ? 0.16 : A, c = !duz && dur ? par('var(--crit)', 62) : IZ.eeg, hz = 0.42 + 0.58 * A, kn = [0, 1].map((r) => { const yy = mon.y + mon.h * (r ? 0.76 : 0.34); return iz(S, mon.x + 6, yy, mon.w - 12, (u) => { const z = (u * 5 + t * 0.9) * hz * 2 * Math.PI + r * 1.7; return gen * 26 * (0.5 * Math.sin(z * 1.0) + 0.34 * Math.sin(z * 2.3 + 1) + 0.26 * Math.sin(z * 4.1 + 2) + 0.18 * Math.sin(z * 6.7) * Math.sin(z * 0.37)) + 0.5 * Math.sin(z * 9); }, { renk: c, w: 2, n: 200 }) + S.t(mon.x + 9, yy - mon.h * 0.2, r ? 'Canal 2' : 'Canal 1', { c: 'k', renk: BEYAZ }); }).join('');
      s += ekran(mon.x, mon.y, mon.w, mon.h, kn) + T(S, mon.x + mon.w / 2, S.dar ? mon.y + mon.h + 26 : mon.y - 12, akt ? 'Reaparece la actividad' : duz ? 'EEG isoeléctrico' : dur ? 'EEG activo, sin flujo' : 'EEG activo', { a: 'middle', renk: (!duz && dur) || akt ? 'crit' : 'ink' });
      // termometre
      const tx = S.dar ? 310 : 332, ty = S.dar ? 60 : 100, th = S.dar ? 130 : 150, v = (p.c - 14) / 26, tc = `color-mix(in srgb, var(--crit) ${Math.round((1 - soguk) * 100)}%, var(--c-basic))`;
      s += `<rect x="${tx - 8}" y="${ty}" width="16" height="${th}" rx="8" style="fill:var(--chip);stroke:var(--muted);stroke-width:1.8"/><circle cx="${tx}" cy="${ty + th + 6}" r="14" style="fill:${tc};stroke:var(--muted);stroke-width:1.8"/><rect x="${tx - 4}" y="${N(ty + th - v * (th - 10))}" width="8" height="${N(v * (th - 10) + 6)}" style="fill:${tc}"/>` + T(S, tx, ty + th + 38, `${p.c} °C`, { a: 'middle' });
      s += S.dar ? T(S, 150, 248, dur ? 'Circulación detenida' : 'Flujo en la ACM', { a: 'middle', renk: dur ? 'crit' : 'ink' }) + (p.c === 37 ? S.t(180, 508, 'Deslice para enfriar', { a: 'middle', c: 'k m' }) : '') : T(S, 160, 304, dur ? 'Circulación detenida' : 'Flujo en la ACM', { a: 'middle', renk: dur ? 'crit' : 'ink' });
      return s;
    },
    metin: (p) => {
      const duz = p.c <= 18, dur = p.ek.has('d');
      if (duz && p.ek.has('a')) return `<b>La actividad ha reaparecido:</b> considere enfriar más ${K8(914)}.${dur ? ` La actividad que persiste con la circulación detenida indica metabolismo persistente ${K8(914)}.` : ''}`;
      if (duz) return `<b>Isoeléctrico.</b> El metabolismo cerebral parece suprimido ${K8(914)}.${dur ? ' En este punto se detuvo la circulación.' : ''}`;
      if (dur) return `<b>La actividad eléctrica persiste.</b> El metabolismo continúa y la parada conlleva riesgo de lesión isquémica ${K8(914)}.`;
      return `<b>EEG activo.</b> A medida que se enfría, la amplitud y la frecuencia disminuyen; antes de la parada se comprueba si el trazado se ha silenciado ${K8(914)}.`;
    }
  }, { ad: 'Circulación y EEG', coklu: true, goster: (p, d) => d === 'd' || p.c <= 18, liste: [['d', 'Detener la circulación'], ['a', 'Actividad tras el silencio']] });

  /* ---------- 10. NIRS izleri ---------- */
  const nirsD = (x, p) => yum2((x - 10) / 2) * (1 - yum2((x - (10.46 + p.s)) / 2));
  const yum2 = (u) => Math.max(0, Math.min(1, u));
  const gur = (x, f) => 0.55 * Math.sin(x * 2.1 + f) + 0.4 * Math.sin(x * 5.3 + 2 * f);
  const ser = (x, p) => 70 - (p.d === 'GC' ? 25 * nirsD(x, p) : 0) + gur(x, 1);
  const ren = (x, p) => {
    const d = p.d === 'st' ? 0 : yum2((x - 10) / 1.2) * (1 - yum2((x - 11.2 - p.s) / 1.2));
    const derinlik = Math.max(0, Math.min(1, (x - 11.2) / 0.8, (11.2 + p.s - x) / 0.8));
    return 80 - 16 * d - 10 * derinlik + gur(x, 3) * (1 - d + derinlik) * yum2(x);
  };
  const altSure = (f, e, p) => { let n = 0; for (let i = 0; i < 1200; i++) if (f(i / 20, p) < e) n++; return Math.round(n / 20); };
  VIZ.kl37b_nirs = (el) => SEKIL.grafik(el, {
    baslik: 'Trazado de NIRS cerebral y renal', vb: [640, 380], vbDar: [380, 420],
    x: { min: 0, max: 60, ad: 'Tiempo (min)', adimlar: [0, 10, 20, 30, 40, 50, 60] }, y: { min: 30, max: 90, ad: 'Saturación regional (%)', adimlar: [30, 40, 50, 60, 70, 80, 90] },
    secenek: { id: 'd', ad: 'Situación', liste: [{ d: 'st', ad: 'Estable' }, { d: 'GC', ad: 'Bajo GC' }, { d: 'ren', ad: 'Descenso renal' }] },
    param: [{ id: 's', ad: 'Duración del descenso renal', min: 5, max: 40, adim: 1, deger: 12, birim: 'min' }],
    egriler: [{ f: ser, renk: 'accent', w: 3 }, { f: ren, renk: 'clin', w: 3 }],
    yatay: () => [{ y: 50, renk: 'accent' }, { y: 64, renk: 'clin' }],
    ek: (S, p, X, YY) => {
      let s = `<rect x="${N(X(0))}" y="${N(YY(60))}" width="${N(X(60) - X(0))}" height="${N(YY(50) - YY(60))}" style="fill:var(--accent);opacity:.1"/>`;
      const alan = (f, e, c) => { const P = []; let ilk = null, son = null; for (let i = 0; i <= 600; i++) { const x = i / 10, y = f(x, p); if (y < e) { if (ilk == null) ilk = x; son = x; P.push([X(x), YY(y)]); } } if (P.length < 2) return ''; const a = [[X(ilk), YY(e)], ...P, [X(son), YY(e)]]; return yol(S.d(a) + 'Z', { dolgu: c, op: 0.3 }); };
      s += alan(ren, 64, 'var(--c-clin)') + alan(ser, 50, 'var(--crit)');
      if (p.d !== 'st') { const x1 = X(11.2), x2 = X(11.2 + p.s), y = YY(37), dol = p.s >= 20; s += yol(`M${N(x1)} ${N(y)} H${N(x2)} M${N(x1)} ${N(y - 6)} v12 M${N(x2)} ${N(y - 6)} v12`, { renk: dol ? 'var(--crit)' : 'var(--ink)', w: 2.4 }) + yol(`M${N(X(31.2))} ${N(YY(64))} V${N(y)}`, { renk: 'var(--muted)', w: 1.4, kesik: '3 4' }) + S.t(X(31.2) + 5, YY(41), '20 min', { c: 'k m' }) + T(S, Math.max((x1 + x2) / 2, x1 + 36), y + 19, `Renal: ${p.s} min`, { a: 'middle', renk: dol ? 'crit' : 'ink' }); }
      s += T(S, X(1), YY(84.5), 'Renal', { renk: 'clin' }) + T(S, X(1), YY(73.5), 'Cerebral', { renk: 'accent' });
      s += S.t(X(59.5), YY(65.4), S.dar ? 'renal −20%' : 'valor basal renal −20%', { a: 'end', c: 'k', renk: 'clin' }) + S.t(X(59.5), YY(51.4), 'cerebral 50%', { a: 'end', c: 'k', renk: 'accent' });
      return s;
    },
    okuma: (p) => {
      const r = altSure(ren, 64, p), c = altSure(ser, 50, p), L = [];
      if (p.d === 'st') L.push('<b>Estable.</b> Ambos trazados están por encima de su propio límite.');
      if (c) L.push(`<b>El trazado cerebral permaneció ${c} minutos por debajo del 50%.</b> Busque hipoxia, hemorragia o bajo gasto cardiaco ${K8(914)}.`);
      if (r) L.push(r >= 20 ? `<b>El descenso renal duró ${r} minutos.</b> Se asocia con ventilación y estancia en cuidados intensivos más prolongadas ${K8(914)}.` : `<b>El descenso renal duró ${r} minutos.</b> La asociación se describió para un descenso que dura 20 minutos ${K8(914)}.`);
      return `${L.join(' ')} No es un umbral de tratamiento firme ${K8(915)}.`;
    }
  });

  /* ---------- 11. Beyin kan akımı (Şekil 78.6) ---------- */
  const SKA = { A: { c: 'var(--warn)', v: [36, 24, 26, 34, 47.5], u: [53, 36.5, 40, 47, 64], y: ['', '*', '*', '', ''] }, B: { c: 'var(--c-basic)', v: [24.5, 14, 14, 26, 34.5], u: [36, 20, 20, 37.5, 46.5], y: ['', '*', '*', '', ''] }, C: { c: 'var(--crit)', v: [24.5, 10.5, 15, 15, 18.5], u: [36, 18, 24.5, 24, 28], y: ['', '*', '*', '* **', '* **'] } };
  VIZ.kl37b_ska = (el) => sahne2(el, {
    baslik: 'Flujo sanguíneo cerebral con tres estrategias de CEC', vb: [640, 400], vbDar: [360, 440],
    secenek: { id: 'g', ad: 'Estrategia', liste: [{ d: 'h', ad: 'Las tres juntas' }, { d: 'A', ad: 'A: 28–32 °C' }, { d: 'B', ad: 'B: 18–22 °C' }, { d: 'C', ad: 'C: 18 °C, parada total' }] },
    ciz: (S, t, p) => {
      const or = p.ek === 'o', E = eksen(S, { x: S.dar ? 46 : 62, y: 34, w: S.dar ? 306 : 560, h: S.dar ? 290 : 270, xa: [0, 5], ya: or ? [0, 1.6] : [0, 70], yt: or ? [0, 0.4, 0.8, 1.2, 1.6] : [0, 10, 20, 30, 40, 50, 60, 70], yad: or ? 'Cociente con el valor pre-CEC' : 'FSC (mL/100 g/min)', yo: S.dar ? 30 : 42 }); let s = E.s;
      const gw = (E.X(1) - E.X(0)), bw = gw * 0.26, y0 = E.Y(0);
      // evre zemini: hipotermi
      s = `<rect x="${N(E.X(1))}" y="34" width="${N(2 * gw)}" height="${N(y0 - 34)}" style="fill:var(--c-basic);opacity:.09"/><rect x="${N(E.X(3))}" y="34" width="${N(gw)}" height="${N(y0 - 34)}" style="fill:var(--warn);opacity:.1"/>` + s;
      ['A', 'B', 'C'].forEach((d, j) => {
        const D = SKA[d], on = p.g === 'h' || p.g === d; let z = '', P = [];
        D.v.forEach((v0, i) => {
          const v = or ? v0 / D.v[0] : v0, x = E.X(i) + gw * 0.11 + j * bw, y = E.Y(v), cx = x + bw / 2; P.push([cx, y]);
          if (!or) z += yol(`M${N(cx)} ${N(y)} V${N(E.Y(D.u[i]))} M${N(cx - bw * 0.25)} ${N(E.Y(D.u[i]))} h${N(bw * 0.5)}`, { renk: 'var(--ink)', w: 1.5 });
          z += `<rect x="${N(x + 1)}" y="${N(y)}" width="${N(bw - 2)}" height="${N(y0 - y)}" rx="2" style="fill:${D.c};stroke:${koyu(D.c, 60)};stroke-width:1.2"/><rect x="${N(x + 3)}" y="${N(y + 2)}" width="${N(bw * 0.2)}" height="${N(Math.max(0, y0 - y - 4))}" style="fill:var(--paper);opacity:.28"/>`;
          if (p.g === d) z += T(S, cx, or ? y - 8 : y0 - 8, (or ? v.toFixed(2) : String(v0)).replace('.', ','), { a: 'middle' });
          if (D.y[i] && !or) D.y[i].split(' ').forEach((q, r) => { z += T(S, cx, E.Y(D.u[i]) - 5 - r * 17, q, { a: 'middle' }); });
        });
        if (p.g === d) z += yol(S.d(P), { renk: koyu(D.c, 60), w: 2, kesik: '5 4', op: 0.8 });
        s += `<g style="opacity:${on ? 1 : 0.2}">${z}</g>`;
      });
      ['I', 'II', 'III', 'IV', 'V'].forEach((a, i) => { s += T(S, E.X(i + 0.5), y0 + 19, a, { a: 'middle' }); });
      [[0.5, 'Antes', 'Antes de la CEC'], [2, 'CEC hipotérmica', 'CEC hipotérmica'], [3.5, 'Calentamiento', 'Recalentamiento'], [4.5, 'Después', 'Tras la CEC']].forEach(([x, a, b]) => { s += S.t(E.X(x), y0 + 38, S.dar ? a : b, { a: 'middle', c: 'k' }); });
      [['A', 'A 28–32 °C'], ['B', 'B 18–22 °C'], ['C', S.dar ? 'C parada' : 'C 18 °C, parada total']].forEach(([d, a], i) => { const x = S.dar ? 22 + i * 120 : 130 + i * 150; s += `<rect x="${x}" y="8" width="13" height="13" rx="2" style="fill:${SKA[d].c}"/>` + T(S, x + 18, 19, a); });
      const ny = y0 + (S.dar ? 62 : 62); if (!or) s += S.dar ? S.t(180, ny, '* P < 0,03 respecto a la fase I', { a: 'middle', c: 'k m' }).replace('< 0', '&lt; 0') + S.t(180, ny + 20, '** P &lt; 0,01 respecto a A y B', { a: 'middle', c: 'k m' }) : S.t(342, ny, '* P &lt; 0,03 respecto a la fase I · ** grupo C, P &lt; 0,01 respecto a A y B', { a: 'middle', c: 'k m' });
      else s += S.t(S.dar ? 180 : 342, ny, 'Cociente: media ÷ media de la fase I del mismo grupo', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => {
      const or = p.ek === 'o';
      if (p.g === 'C') return `<b>C: 18 °C, parada total.</b> En el grupo de parada, el flujo siguió bajo también durante el recalentamiento y tras la CEC ${K8(915)}.${or ? ' Tras la CEC, alrededor de tres cuartas partes del valor basal.' : ''}`;
      if (p.g === 'A') return `<b>A: hipotermia moderada.</b> El flujo disminuyó en hipotermia; durante el calentamiento y tras la CEC no se marcó diferencia significativa respecto al valor basal ${K8(915)}.`;
      if (p.g === 'B') return `<b>B: hipotermia profunda, flujo mantenido.</b> El flujo disminuyó en hipotermia y volvió al valor basal al calentar ${K8(915)}.`;
      return `En los tres grupos el flujo disminuyó en hipotermia; solo el grupo de parada total no se recuperó después ${K8(915)}.`;
    }
  }, { ad: 'Presentación', liste: [['m', 'mL/100 g/min'], ['o', 'Respecto al basal']] });

  /* ---------- 12. TOF indüksiyonu (Şekil 78.7) ---------- */
  const TOF = { sh: [72, 73, 76, 81, 84, 87, 87, 89, 89, 90, 92], sk: [76, 75, 78, 84, 82, 81, 82, 85, 86, 87, 89], bh: [80, 79, 71, 73, 66, 64, 62, 59, 56, 58, 56], bk: [84, 98, 95, 85, 82, 76, 74, 72, 75, 75, 75] };
  const ara = (A, x) => { const i = Math.min(9, Math.floor(x * 2)), u = x * 2 - i; return A[i] + (A[i + 1] - A[i]) * u; };
  const hG = (p) => p.i !== 'k', kG = (p) => p.i !== 'h';
  VIZ.kl37b_tof = (el) => SEKIL.grafik(el, {
    baslik: 'Inducción con halotano y ketamina en la tetralogía de Fallot', vb: [640, 400], vbDar: [380, 460],
    x: { min: 0, max: 5, ad: 'Tras la inducción (min)', adimlar: [0, 1, 2, 3, 4, 5] }, y: { min: 40, max: 100, ad: 'SaO₂ (%) · PAM (mmHg)', adimlar: [40, 50, 60, 70, 80, 90, 100] },
    secenek: { id: 'i', ad: 'Inducción', liste: [{ d: 'h', ad: 'Halotano–N₂O' }, { d: 'k', ad: 'Ketamina IM' }, { d: 'dos', ad: 'Ambos' }] },
    param: [{ id: 'd', ad: 'Tiempo', min: 0, max: 5, adim: 0.5, deger: 5, birim: 'min' }],
    egriler: [{ f: (x) => ara(TOF.sh, x), renk: 'accent', goster: hG }, { f: (x) => ara(TOF.bh, x), renk: 'accent', kesik: true, goster: hG }, { f: (x) => ara(TOF.sk, x), renk: 'clin', goster: kG }, { f: (x) => ara(TOF.bk, x), renk: 'clin', kesik: true, goster: kG }],
    dikey: (p) => [{ x: p.d }],
    ek: (S, p, X, YY) => {
      let s = ''; const nk = (A, c, dolu) => A.map((v, i) => `<circle cx="${N(X(i / 2))}" cy="${N(YY(v))}" r="4.2" style="fill:${dolu ? c : 'var(--paper)'};stroke:${c};stroke-width:2.2"/>`).join('');
      const i = Math.round(p.d * 2), L = [];
      if (hG(p)) { s += nk(TOF.sh, 'var(--accent)', 1) + nk(TOF.bh, 'var(--accent)', 0) + [6, 7, 8, 9, 10].map((j) => T(S, X(j / 2) - (j === 10 ? 4 : 0), YY(TOF.bh[j]) - 9, '*', { a: 'middle' })).join(''); L.push(['sh', 'accent', 'SaO₂'], ['bh', 'accent', 'PAM']); }
      if (kG(p)) { s += nk(TOF.sk, 'var(--c-clin)', 1) + nk(TOF.bk, 'var(--c-clin)', 0); L.push(['sk', 'clin', 'SaO₂'], ['bk', 'clin', 'PAM']); }
      // seçilen andaki değerler
      L.forEach(([d]) => { s += `<circle cx="${N(X(p.d))}" cy="${N(YY(TOF[d][i]))}" r="7.5" style="fill:none;stroke:var(--ink);stroke-width:2.2"/>`; });
      const x0 = X(0) + 8, ya = YY(40) - (p.i === 'dos' ? 46 : 28);
      if (hG(p)) s += T(S, x0, ya, `Halotano: SaO₂ ${TOF.sh[i]}%, PAM ${TOF.bh[i]} mmHg`, { renk: 'accent' });
      if (kG(p)) s += T(S, x0, p.i === 'dos' ? ya + 18 : ya, `Ketamina: SaO₂ ${TOF.sk[i]}%, PAM ${TOF.bk[i]} mmHg`, { renk: 'clin' });
      s += S.t(x0, YY(40) - 10, S.dar ? 'continuo: SaO₂ · discontinuo: PAM · * P &lt; 0,05' : 'continuo: SaO₂ · discontinuo: PAM · * P &lt; 0,05 entre grupos', { c: 'k m' });
      return s;
    },
    okuma: (p) => p.i === 'h' ? `<b>Halotano–N₂O (mascarilla).</b> La presión descendió de forma marcada y la SaO₂ aumentó: una vía aérea abierta y una buena ventilación mantienen la oxigenación ${K8(915)}.`
      : p.i === 'k' ? `<b>Ketamina IM.</b> A los 5 minutos la presión es mayor que en el grupo de halotano; la SaO₂ también aumentó aquí ${K8(915)}.`
        : `<b>Dos grupos.</b> Las curvas de presión se separan de forma significativa a partir del minuto 3; las curvas de saturación discurren próximas ${K8(915)}.`
  });

  /* ---------- 13. Volatil ajanlar: glottis, ventrikül, arteriyol ---------- */
  const VOL = {
    s: { ac: 0.9, kas: 0.9, art: 0.5, hiz: 6.6, et: ['Cuerdas abiertas', 'Contracción preservada', 'Presión conservada'], m: `<b>Sevoflurano.</b> Su olor se tolera mejor; deprime el miocardio menos que el halotano. En el niño mayor aumenta algo la frecuencia y la presión se conserva ${K8(916)}.` },
    i: { ac: 0.22, kas: 0.95, art: 0.12, hiz: 5.6, et: ['Laringoespasmo, tos', 'Puede mejorar la contracción', 'Vasodilatación'], m: `<b>Isoflurano.</b> Reduce la presión por vasodilatación y puede mejorar la contractilidad. En la inducción, el laringoespasmo, la tos y la desaturación limitan su uso ${K8(916)}.` },
    d: { ac: 0.04, kas: 0.6, art: 0.3, hiz: 5.6, et: ['Laringoespasmo marcado', 'Contracción algo débil', '1 CAM: 8–10%'], m: `<b>Desflurano.</b> Tiene olor acre; en la inducción se han descrito reactividad de la vía aérea y laringoespasmo. Su efecto inotrópico negativo es menor que el del halotano; no debe usarse como único anestésico en caso de disfunción cardiaca marcada ${K8(916)}.` },
    h: { ac: 0.9, kas: 0.3, art: 0.5, hiz: 4.8, sol: 1, et: ['No se describe aquí', 'Contracción muy débil', ''], m: `<b>Halotano.</b> Es el agente de comparación: la depresión miocárdica es más marcada que la del sevoflurano y el desflurano ${K8(916)}.` }
  };
  const glottis = (x, y, k, a, t) => {
    const ti = a < 0.5 ? 0.5 + 0.5 * Math.sin(t * 22) : 0, w = 4 + 36 * a + ti * 1.6; let s = '';
    s += yol('M0 -104 C62 -104 104 -60 102 4 C100 66 58 104 0 104 C-58 104 -100 66 -102 4 C-104 -60 -62 -104 0 -104 Z', { dolgu: 'color-mix(in srgb, var(--crit) 42%, var(--chip))', renk: KASK, w: 3 }) + yol('M0 -78 C48 -76 78 -42 76 8 C74 56 44 82 0 82 C-44 82 -74 56 -76 8 C-78 -42 -48 -76 0 -78 Z', { dolgu: 'color-mix(in srgb, var(--crit) 56%, var(--ink))', op: 0.75 });
    // ariepiglottik kıvrımlar ve yalancı kordlar
    s += yol('M-56 -38 C-72 0 -62 46 -26 66 M56 -38 C72 0 62 46 26 66', { renk: 'color-mix(in srgb, var(--crit) 34%, var(--chip))', w: 19 });
    s += yol(`M0 -50 C${N(-16 - w * 0.6)} -20 ${N(-12 - w * 0.9)} 20 ${N(-4 - w * 0.62)} 52 L${N(4 + w * 0.62)} 52 C${N(12 + w * 0.9)} 20 ${N(16 + w * 0.6)} -20 0 -50 Z`, { dolgu: 'color-mix(in srgb, var(--crit) 46%, var(--chip))', renk: KASK, w: 1.6 });
    // glottis açıklığı ve trakea halkaları
    const ap = `M0 -44 L${N(-w * 0.62)} 46 Q0 54 ${N(w * 0.62)} 46 Z`; s += yol(ap, { dolgu: '#140b0b' }); if (a > 0.5) s += yol(`M${N(-w * 0.3)} 8 Q0 18 ${N(w * 0.3)} 8 M${N(-w * 0.42)} 24 Q0 36 ${N(w * 0.42)} 24`, { renk: par('var(--crit)', 45), w: 2.4, op: 0.6 });
    // kord vokaller
    [-1, 1].forEach((z) => { s += yol(`M${z * 2} -46 L${N(z * (w * 0.62 + 1))} 46 L${N(z * (w * 0.62 + 12))} 44 L${z * 9} -42 Z`, { dolgu: '#f4eee2', renk: '#a99b88', w: 1.4 }); });
    // aritenoidler
    [-1, 1].forEach((z) => { s += `<ellipse cx="${N(z * (9 + w * 0.5))}" cy="60" rx="13" ry="12" style="fill:color-mix(in srgb, var(--crit) 36%, var(--chip));stroke:${KASK};stroke-width:1.8"/><ellipse cx="${N(z * (10 + w * 0.5) - 3)}" cy="56" rx="4" ry="3" style="fill:white;opacity:.5"/>`; });
    // epiglot
    s += yol('M-50 -58 C-46 -92 -22 -100 0 -100 C22 -100 46 -92 50 -58 C34 -44 18 -40 0 -46 C-18 -40 -34 -44 -50 -58 Z', { dolgu: 'color-mix(in srgb, var(--crit) 28%, var(--chip))', renk: KASK, w: 2.4 }) + yol('M-34 -66 C-20 -80 20 -80 34 -66', { renk: 'white', w: 3, op: 0.4 });
    return g(x, y, k, s);
  };
  VIZ.kl37b_volatil = (el) => SEKIL.sahne(el, {
    baslik: 'Respuesta glótica, ventricular y vascular a los agentes volátiles', vb: [640, 330], vbDar: [360, 576], hareket: true,
    secenek: { id: 'a', ad: 'Agente', liste: [{ d: 's', ad: 'Sevoflurano' }, { d: 'i', ad: 'Isoflurano' }, { d: 'd', ad: 'Desflurano' }, { d: 'h', ad: 'Halotano' }] },
    ciz: (S, t, p) => {
      const V = VOL[p.a], gx = S.dar ? 180 : 122, gy = S.dar ? 128 : 150, gk = S.dar ? 0.94 : 1.04, b = Math.max(0, Math.sin(t * V.hiz)), kx = 1 - 0.3 * V.kas * b; let s = '';
      const ac1 = V.ac > 0.5 ? V.ac * (0.86 + 0.14 * Math.sin(t * 1.8)) : V.ac * (0.6 + 0.6 * Math.max(0, Math.sin(t * 1.4)));
      s += `<g style="opacity:${V.sol ? 0.35 : 1}">${glottis(gx, gy, gk, ac1, t)}</g>` + (S.dar ? T(S, 180, 20, 'Glotis (laringoscópica)', { a: 'middle' }) : T(S, gx, 18, 'Glotis (laringoscópica)', { a: 'middle' })) + T(S, gx, gy + 108 * gk + 22, V.et[0], { a: 'middle', renk: V.ac < 0.5 ? 'crit' : V.sol ? 'muted' : 'ok' });
      // sol ventrikül uzun ekseni
      const vx = S.dar ? 104 : 356, vy = S.dar ? 388 : 150, D = (a, c) => `M${N(vx - a)} ${N(vy - 62)} C${N(vx - a * 1.25)} ${N(vy - 10)} ${N(vx - a * 0.7)} ${N(vy - 62 + c)} ${N(vx)} ${N(vy - 62 + c)} C${N(vx + a * 0.7)} ${N(vy - 62 + c)} ${N(vx + a * 1.25)} ${N(vy - 10)} ${N(vx + a)} ${N(vy - 62)} Z`;
      const a0 = 42, c0 = 124, dw = 30 + 13 * V.kas * b;
      s += boru(S, [[vx + 20, vy - 56], [vx + 26, vy - 84], [vx + 44, vy - 104]], 22, 1) + yol(`M${vx - 44} ${vy - 64} C${vx - 58} ${vy - 92} ${vx - 22} ${vy - 104} ${vx - 4} ${vy - 88} L${vx - 2} ${vy - 62} Z`, { dolgu: ac(kan(1), 80), renk: KASK, w: 5 });
      s += yol(D(a0 * kx, c0 * (1 - 0.16 * V.kas * b)), { renk: KASK, w: dw + 4 }) + yol(D(a0 * kx, c0 * (1 - 0.16 * V.kas * b)), { renk: KAS, w: dw }) + yol(D(a0 * kx, c0 * (1 - 0.16 * V.kas * b)), { dolgu: ac(kan(1), 80) }) + yol(D(a0, c0), { renk: 'var(--ink)', w: 1.6, kesik: '4 4', op: 0.7 });
      s += yol(`M${N(vx - 36 * kx)} ${vy - 62} L${N(vx - 24 + 4 * b)} ${N(vy - 42 - 16 * b)} M${vx - 2} ${vy - 62} L${N(vx - 12 - 4 * b)} ${N(vy - 42 - 16 * b)} M${N(vx + 8)} ${vy - 62} l${N(4 + 2 * b)} ${N(6 - 18 * b)} M${N(vx + 33 * kx)} ${vy - 62} l${N(-4 - 2 * b)} ${N(6 - 18 * b)}`, { renk: 'var(--ink)', w: 2.8 });
      if (b > 0.3) s += akim(S, [[vx + 10, vy + 10], [vx + 20, vy - 56], [vx + 26, vy - 84], [vx + 44, vy - 104]], t, { n: 3, r: 2 + 3 * V.kas, hiz: 0.6 });
      const ly = S.dar ? vy + 112 : 280; s += T(S, vx, S.dar ? vy - 116 : 18, 'Ventrículo izquierdo', { a: 'middle' }) + (S.dar ? S.t(vx, ly, V.et[1].split(' ').length > 2 ? [V.et[1].split(' ').slice(0, 1).join(' '), V.et[1].split(' ').slice(1).join(' ')] : V.et[1], { a: 'middle', c: 'b k', renk: V.kas < 0.4 ? 'crit' : V.kas < 0.8 ? 'warn' : 'ok' }) : T(S, vx, ly, V.et[1], { a: 'middle', renk: V.kas < 0.4 ? 'crit' : V.kas < 0.8 ? 'warn' : 'ok' }));
      // arteriyol
      const ax = S.dar ? 278 : 552, ay = S.dar ? 386 : 150; s += `<g style="opacity:${V.sol ? 0.45 : 1}">${arteriyol(S, ax, ay, 54, V.art, 1)}</g>` + `<circle cx="${ax}" cy="${ay}" r="${N(54 * (0.82 - 0.56 * 0.5))}" style="fill:none;stroke:var(--ink);stroke-width:1.6;stroke-dasharray:4 4;opacity:.75"/>` + T(S, ax, S.dar ? 272 : 18, 'Arteriola', { a: 'middle' }) + (V.et[2] ? T(S, ax, ly, V.et[2], { a: 'middle' }) : '');
      s += S.dar ? S.t(180, 560, 'Línea discontinua: diámetro de referencia', { a: 'middle', c: 'k m' }) : S.t(454, 314, 'Línea discontinua: diámetro de referencia', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => VOL[p.a].m
  });

  /* ---------- 14. Fentanil dozu ---------- */
  VIZ.kl37b_fentanil = (el) => SEKIL.sahne(el, {
    baslik: 'Dosis de fentanilo, respuesta respiratoria y de presión', vb: [640, 430], vbDar: [360, 560], hareket: true,
    secenek: { id: 'n', ad: 'Relajante muscular (fentanilo 50–75 µg/kg)', liste: [{ d: 'p', ad: 'Pancuronio' }, { d: 'r', ad: 'Rocuronio / vecuronio' }] },
    param: [{ id: 'd', ad: 'Dosis de fentanilo', min: 2, max: 75, adim: 1, deger: 10, birim: 'µg/kg' }],
    ciz: (S, t, p) => {
      const d = p.d, vent = d > 20, ara1 = d > 12 && d <= 20, tup = vent ? 1 : ara1 ? 0.35 : 0, yuk = d >= 50, rok = yuk && p.n === 'r'; let s = '';
      const f = vent ? 1.7 : 2.4, nef = 0.5 + 0.5 * Math.sin(t * f), kb = 1 + 0.06 * nef, lx = S.dar ? 14 : 18, ly = S.dar ? 48 : 42, lk = S.dar ? 0.94 : 1.14;
      // akciğer + diyafram
      const ck = [lx + 105 * lk, ly + 100 * lk]; s += `<g transform="translate(${N(ck[0])} ${N(ck[1])}) scale(${N(kb * 100) / 100} ${Math.round((1 + 0.09 * nef) * 1000) / 1000}) translate(${N(-ck[0])} ${N(-ck[1])})">${akciger(S, lx, ly, lk, 0.3, 0.7)}</g>`;
      const dy = ly + 150 * lk + 8 * nef; s += yol(`M${lx} ${N(dy + 10)} C${N(lx + 40 * lk)} ${N(dy - 14 + 14 * nef)} ${N(lx + 170 * lk)} ${N(dy - 14 + 14 * nef)} ${N(lx + 210 * lk)} ${N(dy + 10)}`, { renk: KASK, w: 8 }) + yol(`M${lx} ${N(dy + 10)} C${N(lx + 40 * lk)} ${N(dy - 14 + 14 * nef)} ${N(lx + 170 * lk)} ${N(dy - 14 + 14 * nef)} ${N(lx + 210 * lk)} ${N(dy + 10)}`, { renk: vent ? KAS : 'var(--accent)', w: 5 });
      // ventilatör: körük + devre + tüp
      const vx = S.dar ? 246 : 296, vy = S.dar ? 40 : 46, th = [lx + 105 * lk, ly + 26 * lk];
      const op = vent ? 1 : ara1 ? 0.4 : 0.22, kh = 62 - 34 * (vent ? nef : 0.5);
      s += `<g style="opacity:${op}"><rect x="${vx}" y="${vy}" width="104" height="150" rx="10" style="fill:var(--chip);stroke:var(--muted);stroke-width:2.2"/><rect x="${vx + 12}" y="${vy + 10}" width="80" height="30" rx="4" style="fill:${EKR}"/>` + iz(S, vx + 14, vy + 35, 76, (u) => 18 * Math.pow(0.5 + 0.5 * Math.sin(u * 9 + t * f), 2), { renk: IZ.oks, w: 1.8, n: 40 })
        + yol(`M${vx + 24} ${vy + 48} V${vy + 124} H${vx + 80} V${vy + 48} Q${vx + 52} ${vy + 38} ${vx + 24} ${vy + 48} Z`, { dolgu: 'var(--paper)', renk: 'var(--muted)', w: 2 });
      let kr = ''; const kn = 7; for (let i = 0; i < kn; i++) { const yy = vy + 122 - kh + (kh * i) / kn; kr += `M${vx + 32} ${N(yy)} L${vx + 72} ${N(yy)} L${vx + 76} ${N(yy + kh / kn / 2)} L${vx + 72} ${N(yy + kh / kn)} L${vx + 32} ${N(yy + kh / kn)} L${vx + 28} ${N(yy + kh / kn / 2)} Z `; }
      s += yol(kr, { dolgu: ac('var(--accent)', 55), renk: koyu('var(--accent)', 70), w: 1.4 }) + `</g>`;
      if (tup) { const D = [[vx, vy + 136], [vx - (S.dar ? 14 : 24), vy + 120], [vx - (S.dar ? 16 : 30), vy - 12], [th[0] + 34, ly - 24], [th[0], ly - 18], [th[0], th[1] - 4]]; const e = S.d(egri(D.slice(0, 5)).concat([[th[0], ly - 6]])); s += `<g style="opacity:${tup}">` + yol(e, { renk: 'var(--muted)', w: 12 }) + yol(e, { renk: 'var(--paper)', w: 8 }) + yol(e, { renk: 'var(--muted)', w: 8, kesik: '1.5 5', uc: 'butt', op: 0.6 }) + yol(`M${N(th[0])} ${ly - 12} V${N(th[1] + 6)}`, { renk: 'var(--ink)', w: 7, uc: 'butt' }) + yol(`M${N(th[0])} ${ly - 12} V${N(th[1] + 6)}`, { renk: par('var(--c-clin)', 45), w: 4.4, uc: 'butt' }) + '</g>'; }
      if (vent) s += S.ok(nef > 0 && Math.cos(t * f) > 0 ? [[th[0] + 16, ly + 2], [th[0] + 16, ly + 26]] : [[th[0] + 16, ly + 26], [th[0] + 16, ly + 2]], { renk: 'accent', w: 2.6 });
      else s += S.ok(Math.cos(t * f) > 0 ? [[th[0], ly - 26], [th[0], ly - 6]] : [[th[0], ly - 6], [th[0], ly - 26]], { renk: 'accent', w: 3 });
      s += S.dar ? T(S, 112, 14, vent ? 'Tubo y ventilador' : ara1 ? 'La fuente no se pronuncia' : 'Valorar la respiración', { a: 'middle', renk: vent ? 'accent' : ara1 ? 'warn' : 'ok' }) : T(S, 138, 246, vent ? 'Ventilación postoperatoria' : ara1 ? 'Sin recomendación en este rango' : 'Valorar la respiración', { a: 'middle', renk: vent ? 'accent' : ara1 ? 'warn' : 'ok' }) + T(S, vx + 52, vy + 172, 'Ventilador', { a: 'middle', renk: vent ? 'ink' : 'muted' });
      // basınç izi
      const mx = S.dar ? 14 : 436, my = S.dar ? 238 : 74, mw = S.dar ? 332 : 190, mh = S.dar ? 70 : 110, hz = rok ? 0.78 : 0.95;
      s += ekran(mx, my, mw, mh, iz(S, mx + 5, my + mh - 14, mw - 10, (u) => mh * 0.24 + (mh * 0.46) * artD(u * 3.4 + t * 0.95), { renk: BEYAZ, w: 1.4, op: yuk ? 0.6 : 0, kesik: '3 4', n: 120 }) + iz(S, mx + 5, my + mh - 14, mw - 10, (u) => mh * (rok ? 0.12 : 0.24) + mh * (rok ? 0.4 : 0.46) * artD(u * 3.4 * (hz / 0.95) + t * hz), { renk: IZ.art, w: 2.6, n: 120 })) + T(S, mx + mw / 2, my - 11, rok ? (S.dar ? 'Presión y frecuencia algo menores' : 'Presión y frecuencia menores') : 'Presión arterial', { a: 'middle', renk: rok ? 'warn' : 'ink' });
      if (!S.dar) s += S.t(mx + mw / 2, my + mh + 26, yuk ? 'Discontinuo: con pancuronio' : 'Trazo esquemático', { a: 'middle', c: 'k m' });
      // şırınga biçimli logaritmik cetvel
      const x0 = S.dar ? 22 : 60, w = S.dar ? 310 : 520, yy = S.dar ? 346 : 284, h = 34, X = (v) => x0 + (Math.log(v / 2) / Math.log(40)) * w, xd = X(d);
      s += `<rect x="${x0 - 6}" y="${yy}" width="${w + 12}" height="${h}" rx="6" style="fill:var(--paper);stroke:var(--muted);stroke-width:2.2"/><rect x="${x0 - 4}" y="${yy + 2}" width="${N(Math.max(0, xd - x0 + 4))}" height="${h - 4}" rx="4" style="fill:${ac('var(--c-clin)', 42)}"/>` + yol(`M${x0 - 6} ${yy + h / 2 - 5} h-9 v10 h9 M${x0 - 15} ${yy + h / 2} h-${S.dar ? 6 : 34}`, { renk: 'var(--muted)', w: 3 })
        + `<rect x="${N(xd - 1)}" y="${yy + 2}" width="11" height="${h - 4}" rx="3" style="fill:var(--ink)"/>` + yol(`M${N(xd + 10)} ${yy + h / 2} H${x0 + w + (S.dar ? 12 : 34)}`, { renk: 'var(--muted)', w: 7, uc: 'butt' }) + yol(`M${x0 + w + (S.dar ? 12 : 34)} ${yy - 3} v${h + 6}`, { renk: 'var(--muted)', w: 5 });
      [2, 5, 10, 20, 40, 80].forEach((v) => { s += yol(`M${N(X(v))} ${yy + h} v7`, { renk: 'var(--ink)', w: 1.8 }) + S.t(X(v), yy + h + 21, String(v), { a: 'middle', c: 'k m' }); });
      s += T(S, S.dar ? Math.max(40, Math.min(320, xd)) : xd, yy - 8, `${d} µg/kg`, { a: 'middle', renk: 'clin' });
      // doz bantları
      const bant = (a, b, r, c, ad, sag) => { const y = yy + h + 36 + r * (S.dar ? 24 : 21), on = d >= a && d <= b && !(a === 20 && d === 20); return yol(`M${N(X(a))} ${y} H${N(X(b))}`, { renk: c, w: on ? 11 : 7, uc: 'butt', op: on ? 1 : 0.55 }) + T(S, sag ? X(b) + 8 : X(a) - 8, y + 5, ad, { a: sag ? undefined : 'end', c: on ? 'b k' : 'k m' }); };
      s += bant(5, 10, 0, 'var(--ok)', S.dar ? '5–10 titulación en el neonato' : '5–10: dosis de titulación en el neonato', 1) + bant(8, 12, 1, 'var(--accent)', S.dar ? '8–12 analgesia adecuada' : '8–12: analgesia adecuada', 1) + bant(20, 80, 2, 'var(--warn)', S.dar ? '&gt; 20 requiere ventilación' : '&gt; 20: requiere ventilación postoperatoria', 0) + bant(50, 75, 3, 'var(--crit)', S.dar ? '50–75 dosis alta' : '50–75: dosis alta', 0);
      s += `<circle cx="${N(X(25))}" cy="${yy + h + 36 + 2 * (S.dar ? 24 : 21)}" r="5" style="fill:var(--paper);stroke:var(--ink);stroke-width:2"/>`;
      return s;
    },
    metin: (p) => {
      const d = p.d;
      if (d >= 50) return `<b>Dosis alta, ${d} µg/kg.</b> Con rocuronio o vecuronio, la presión y la frecuencia descienden algo más que con pancuronio ${K8(916)}. Se requiere ventilación mecánica postoperatoria ${K8(916)}.`;
      if (d > 20) return `<b>${d} µg/kg.</b> Por encima de 20 µg/kg se requiere ventilación mecánica postoperatoria. El círculo vacío indica 25 µg/kg: con pancuronio, a esta dosis disminuyeron ligeramente la RVS y la presión media, y no cambiaron la PAI, la presión pulmonar, la RVP ni el índice cardiaco ${K8(916)}.`;
      if (d > 12) return `<b>${d} µg/kg.</b> La fuente no se pronuncia sobre la extubación con dosis superiores a 12 µg/kg y de hasta 20 µg/kg inclusive; titule según la respuesta ${K8('916–917')}.`;
      if (d >= 8) return `<b>${d} µg/kg.</b> Los 8–12 µg/kg proporcionan analgesia adecuada; la dosis se ajusta para que haya esfuerzo respiratorio suficiente y permita la extubación en el quirófano ${K8(917)}.`;
      if (d >= 5) return `<b>${d} µg/kg.</b> En el neonato se titulan con cuidado 5–10 µg/kg; el aclaramiento es impredecible ${K8(917)}.`;
      return `<b>${d} µg/kg.</b> Por debajo de los intervalos que la fuente define por separado. Las dosis bajas y medias de opioide se complementan con anestésicos inhalatorios ${K8(916)}.`;
    }
  });

  /* ---------- 15. Sufentanil klirensi (Şekil 78.8) ---------- */
  const SUF = [{ a: [7, 4.4], b: [28, 19], c: 'var(--accent)' }, { a: [4, 6.7], b: [20, 19.5], c: 'var(--c-clin)' }, { a: [2, 1.7], b: [27, 14.3], c: 'var(--c-basic)' }];
  VIZ.kl37b_klirens = (el) => SEKIL.sahne(el, {
    baslik: 'Aclaramiento de sufentanilo y maduración hepática en tres neonatos', vb: [640, 370], vbDar: [360, 620], hareket: true,
    param: [{ id: 'g', ad: 'Edad', min: 2, max: 28, adim: 1, deger: 7, birim: 'día' }],
    ciz: (S, t, p) => {
      const E = eksen(S, { x: S.dar ? 42 : 52, y: 18, w: S.dar ? 304 : 318, h: S.dar ? 250 : 290, xa: [0, 30], ya: [0, 20], xt: [0, 10, 20, 30], yt: [0, 5, 10, 15, 20], xad: 'Edad (días)', yad: 'Aclaramiento (mL/kg/min)', yo: S.dar ? 26 : 36 }); let s = E.s;
      s += yol(`M${N(E.X(0))} ${N(E.Y(13.1))} H${N(E.X(30))}`, { renk: 'var(--ink)', w: 1.6, kesik: '6 5' }) + S.t(E.X(0) + 5, E.Y(13.1) - 7, '12–18 años: 13,1', { c: 'k' });
      s += yol(`M${N(E.X(p.g))} 18 V${N(E.Y(0))}`, { renk: 'var(--muted)', w: 1.6, kesik: '4 4' });
      SUF.forEach((H, i) => {
        s += yol(S.d([[E.X(H.a[0]), E.Y(H.a[1])], [E.X(H.b[0]), E.Y(H.b[1])]]), { renk: H.c, w: 3 }) + [H.a, H.b].map(([x, y]) => `<circle cx="${N(E.X(x))}" cy="${N(E.Y(y))}" r="6" style="fill:${H.c};stroke:var(--paper);stroke-width:2"/>`).join('');
        const e = [[28, 19, 20, 4], [20, 19.5, -8, -2], [27, 14.3, 14, 20]][i]; s += T(S, E.X(e[0]) + e[2] - (i === 1 ? 2 : 10), E.Y(e[1]) + (i === 0 ? 24 : e[3]) + (i === 1 ? 4 : 0), `${i + 1}`, { a: i === 1 ? 'end' : 'middle' });
        if (p.g >= H.a[0] && p.g <= H.b[0]) { const v = H.a[1] + ((H.b[1] - H.a[1]) * (p.g - H.a[0])) / (H.b[0] - H.a[0]); s += `<circle cx="${N(E.X(p.g))}" cy="${N(E.Y(v))}" r="8" style="fill:var(--paper);stroke:${H.c};stroke-width:3.4"/>`; }
      });
      // karaciğer
      const u = yum3((p.g - 2) / 22), ox = S.dar ? 48 : 398, oy = S.dar ? 352 : 64, k = S.dar ? 1.12 : 1; let c = '';
      const kv = [[196, -18], [196, 40], [194, 110], [194, 210]], dv = [[128, 130], [146, 96], [166, 62], [190, 32]], pv = [[128, 206], [128, 166], [128, 130]];
      c += boru(S, kv, 20, 0.15) + yol('M8 62 C6 22 52 4 104 8 C152 10 196 24 216 48 C204 66 176 78 160 96 C142 120 112 144 72 146 C34 148 10 118 8 62 Z', { dolgu: 'color-mix(in srgb, var(--crit) 46%, color-mix(in srgb, var(--warn) 30%, var(--chip)))', renk: koyu('var(--crit)', 55), w: 2.6, op: 0.92 }) + yol('M150 14 C146 40 150 70 162 94', { renk: koyu('var(--crit)', 55), w: 1.6, op: 0.6 }) + yol('M20 50 C34 26 70 16 108 18', { renk: 'white', w: 5, op: 0.25 });
      // portal dallar: olgunlaştıkça kalınlaşır
      const dal = [[[128, 130], [100, 112], [66, 106], [34, 92]], [[110, 118], [96, 84], [70, 62], [40, 52]], [[104, 96], [108, 64], [104, 40], [92, 24]], [[126, 122], [138, 90], [136, 56], [130, 28]]];
      dal.forEach((P) => { c += boru(S, P, 2.5 + 7 * u, 0.35, { et: 2.4 }); });
      c += boru(S, dv, 2 + 12 * (1 - u), 0.5, { duvar: 'var(--accent)', et: 5 }) + boru(S, pv, 15, 0.35);
      if (u < 0.92) c += akim(S, dv, t, { n: 3, r: 1.4 + 3.4 * (1 - u), hiz: 0.5 });
      c += akim(S, pv, t, { n: 2, r: 4 }) + akim(S, [...kv].reverse(), t, { n: 3, r: 4 }) + dal.map((P) => akim(S, P, t, { n: 3, r: 0.9 + 2.4 * u, hiz: 0.15 + 0.25 * u })).join('');
      const nE = Math.round(6 + 34 * u); for (let i = 0; i < nE; i++) { const a = rnd(i + 5) * 6.28, r = Math.sqrt(rnd(i + 60)), x = 84 + r * 64 * Math.cos(a), y = 76 + r * 52 * Math.sin(a), pul = 1 + 0.25 * Math.sin(t * 3 + i); c += `<path d="M${N(x - 3.4 * pul)} ${N(y - 1.6)} a3.6 3.6 0 1 0 ${N(6.4 * pul)} 0 l-3 2.4 Z" style="fill:${par('var(--warn)', 82)};stroke:${koyu('var(--warn)', 55)};stroke-width:.8"/>`; }
      s += g(ox, oy, k, c);
      const H2 = HY(ox, oy, k); s += T(S, ...H2(84, S.dar ? -8 : -10), 'Hígado', { a: 'middle' }) + T(S, ...H2(112, 200), 'Vena porta', { a: 'end' }) + (S.dar ? T(S, 356, 340, 'Vena cava inferior', { a: 'end' }) : T(S, 636, 38, 'Vena cava inferior', { a: 'end' }));
      const dq = H2(158, 76), dt = H2(176, 232); s += S.dar ? '' : '';
      s += yol(`M${N(dq[0])} ${N(dq[1])} L${N(H2(166, 150)[0])} ${N(H2(166, 150)[1])}`, { renk: 'var(--ink)', w: 1.3 }) + T(S, ...H2(S.dar ? 166 : 160, 166), u >= 0.92 ? 'Cierre (esquema)' : 'Conducto venoso', { a: 'middle', renk: 'accent' });
      s += S.t(S.dar ? 180 : 510, S.dar ? 612 : 330, S.dar ? 'Amarillo: enzima microsomal (esquemático)' : ['Amarillo: enzima microsomal', '(número y diámetro esquemáticos)'], { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => {
      const L = SUF.map((H, i) => (p.g >= H.a[0] && p.g <= H.b[0] ? `Paciente ${i + 1}: ≈ ${(H.a[1] + ((H.b[1] - H.a[1]) * (p.g - H.a[0])) / (H.b[0] - H.a[0])).toFixed(1).replace('.', ',')}` : null)).filter(Boolean);
      return `<b>Día ${p.g}.</b> ${L.join(' · ')} mL/kg/min (lineal entre dos mediciones). En el mismo lactante el aclaramiento se multiplicó varias veces en tres semanas; la dosis de la primera semana no sirve de referencia para la tercera. Posible explicación: maduración enzimática y aumento del flujo hepático al cerrarse el conducto venoso ${K8(917)}.`;
    }
  });

  /* ---------- 16. Deksmedetomidin ve kavşak ektopik taşikardi ---------- */
  const IL = { atr: [[60, 138], [84, 148], [108, 172], [128, 198]], int: [[60, 138], [100, 134], [148, 138], [200, 146], [246, 160]], his: [[128, 198], [146, 208], [154, 226]], sol: [[154, 226], [166, 262], [188, 310], [224, 306], [250, 262]], sag: [[154, 226], [158, 270], [160, 306], [124, 290], [86, 246]] };
  VIZ.kl37b_jet = (el) => sahne2(el, {
    baslik: 'Efecto de la dexmedetomidina sobre el nódulo sinusal, el nódulo AV y el tono simpático', vb: [640, 492], vbDar: [360, 650], hareket: true, sure: 12,
    secenek: { id: 'r', ad: 'Ritmo', liste: [{ d: 's', ad: 'Ritmo sinusal' }, { d: 'j', ad: 'TEU tras CEC' }] },
    ciz: (S, t, p) => {
      const jet = p.r === 'j', inf = p.ek === 'i', bol = p.ek === 'b', ilac = inf || bol, hs = bol ? 0.82 : inf ? 1.02 : 1.2, hj = 2.5, hz = jet ? hj : hs, k = S.dar ? 0.82 : 0.84, ox = S.dar ? 52 : 190, oy = S.dar ? 176 : 70, H = HY(ox, oy, k); let s = '';
      s += `<g style="opacity:.62">${g(ox, oy, k, damarlar(S) + odalar(S, jet ? t * hj : t * hs))}</g>`;
      let ic = ''; const hat = (P, w = 4.6) => yol(S.d(egri(P)), { renk: 'var(--ink)', w: w + 3 }) + yol(S.d(egri(P)), { renk: par('var(--warn)', 80), w });
      ic += hat(IL.int, 2.4) + hat(IL.atr, 2.8) + hat(IL.his) + hat(IL.sol, 3.6) + hat(IL.sag, 3.6);
      const fV = (t * hz) % 1, fA = (t * hs * (jet ? 0.9 : 1)) % 1, dal = (P, f, a, b, r = 6) => { if (f < a || f > b) return ''; const q = S.boyunca(egri(P), (f - a) / (b - a)); return `<circle cx="${N(q[0])}" cy="${N(q[1])}" r="${r + 5}" style="fill:var(--accent);opacity:.35"/><circle cx="${N(q[0])}" cy="${N(q[1])}" r="${r}" style="fill:var(--accent);stroke:var(--paper);stroke-width:2"/>`; };
      ic += dal(IL.atr, fA, 0, jet ? 0.28 : 0.24) + dal(IL.int, fA, 0, 0.26, 4.5); const a0 = jet ? 0 : 0.32;
      ic += dal(IL.his, fV, a0, a0 + 0.08) + dal(IL.sol, fV, a0 + 0.08, a0 + 0.36) + dal(IL.sag, fV, a0 + 0.08, a0 + 0.36);
      const dug = (x, y, r, on, c) => `<ellipse cx="${x}" cy="${y}" rx="${N(r + (on ? 7 : 0))}" ry="${N(r * 0.8 + (on ? 6 : 0))}" style="fill:${c};opacity:.3"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${N(r * 0.8)}" style="fill:${c};stroke:var(--ink);stroke-width:2"/>`;
      ic += dug(60, 138, 11, fA < 0.12, 'var(--ok)') + dug(130, 200, 11, fV >= a0 - 0.06 && fV < a0 + 0.1, jet ? 'var(--crit)' : par('var(--warn)', 80));
      if (ilac) ic += [[60, 138], [130, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" style="fill:none;stroke:var(--c-clin);stroke-width:3.4;stroke-dasharray:5 4"/>`).join('');
      s += g(ox, oy, k, ic);
      // beyin sapı, locus coeruleus, sempatik lif
      const bx = S.dar ? 14 : 22, by = S.dar ? 10 : 28, LC = [bx + 66, by + 52];
      s += yol(`M${bx + 24} ${by - 6} C${bx + 26} ${by + 14} ${bx + 18} ${by + 22} ${bx + 10} ${by + 38} C${bx + 2} ${by + 58} ${bx + 12} ${by + 78} ${bx + 28} ${by + 84} C${bx + 34} ${by + 104} ${bx + 38} ${by + 118} ${bx + 40} ${by + 140} L${bx + 70} ${by + 140} C${bx + 70} ${by + 116} ${bx + 74} ${by + 100} ${bx + 78} ${by + 84} C${bx + 84} ${by + 60} ${bx + 80} ${by + 30} ${bx + 74} ${by - 6} Z`, { dolgu: ac('var(--warn)', 26), renk: KASK, w: 2.4 }) + yol(`M${bx + 14} ${by + 44} C${bx + 34} ${by + 48} ${bx + 46} ${by + 46} ${bx + 58} ${by + 42} M${bx + 12} ${by + 58} C${bx + 32} ${by + 62} ${bx + 46} ${by + 62} ${bx + 58} ${by + 60} M${bx + 18} ${by + 72} C${bx + 34} ${by + 76} ${bx + 46} ${by + 76} ${bx + 60} ${by + 74}`, { renk: KASK, w: 1.4, op: 0.7 });
      const at = ilac ? 0.7 : 2.4, ya = (t * at) % 1 < 0.35; s += `<ellipse cx="${LC[0]}" cy="${LC[1]}" rx="${ya ? 13 : 9}" ry="${ya ? 17 : 13}" style="fill:var(--c-basic);opacity:.35"/><ellipse cx="${LC[0]}" cy="${LC[1]}" rx="7" ry="11" style="fill:var(--c-basic);stroke:var(--ink);stroke-width:1.8"/>`;
      const g1 = S.dar ? [100, 136] : [116, 200], SMP = [LC, [bx + 56, by + 96], [bx + 56, by + 138], g1, ...(S.dar ? [[84, 190], H(56, 126)] : [[170, 196], H(54, 134)])], SM2 = [g1, ...(S.dar ? [[180, 150], [194, 250], H(134, 190)] : [[180, 290], [270, 282], H(122, 206)])];
      [SMP, SM2].forEach((P) => { s += yol(S.d(egri(P)), { renk: koyu('var(--c-basic)', 60), w: 5 }) + yol(S.d(egri(P)), { renk: par('var(--c-basic)', 62), w: 2.6 }); const n = ilac ? 1 : 4; for (let i = 0; i < n; i++) { const q = S.boyunca(egri(P), (t * 0.5 + i / n) % 1); s += `<circle cx="${N(q[0])}" cy="${N(q[1])}" r="4.6" style="fill:var(--c-basic);stroke:var(--paper);stroke-width:1.6"/>`; } });
      s += `<ellipse cx="${g1[0]}" cy="${g1[1]}" rx="9" ry="7" style="fill:${par('var(--c-basic)', 62)};stroke:${koyu('var(--c-basic)', 60)};stroke-width:2"/>`;
      if (ilac) s += `<circle cx="${LC[0]}" cy="${LC[1]}" r="22" style="fill:none;stroke:var(--c-clin);stroke-width:3.4;stroke-dasharray:5 4"/>`;
      // basınç göstergesi
      const gx = S.dar ? 292 : 566, gy = S.dar ? 72 : 118, gr = S.dar ? 42 : 48, dv = bol ? (t < 4.5 ? yum3(t / 1.2) : 1 - 1.75 * yum3((t - 4.5) / 2)) : inf ? -0.3 : 0, aci = dv * 62;
      s += `<circle cx="${gx}" cy="${gy}" r="${gr}" style="fill:var(--paper);stroke:var(--muted);stroke-width:4"/>` + yol(`M${N(gx - gr * 0.62)} ${N(gy + gr * 0.4)} A${N(gr * 0.74)} ${N(gr * 0.74)} 0 1 1 ${N(gx + gr * 0.62)} ${N(gy + gr * 0.4)}`, { renk: 'var(--chip)', w: 8 }) + [-100, -60, -20, 20, 60, 100].map((a) => yol(`M${N(gx + gr * 0.66 * Math.sin((a * Math.PI) / 180))} ${N(gy - gr * 0.66 * Math.cos((a * Math.PI) / 180))} L${N(gx + gr * 0.84 * Math.sin((a * Math.PI) / 180))} ${N(gy - gr * 0.84 * Math.cos((a * Math.PI) / 180))}`, { renk: 'var(--ink)', w: 2 })).join('')
        + `<g transform="rotate(${N(aci)} ${gx} ${gy})"><path d="M${gx - 4} ${gy + 8} L${gx} ${gy - gr * 0.72} L${gx + 4} ${gy + 8} Z" style="fill:${dv > 0.3 ? 'var(--crit)' : dv < -0.5 ? 'var(--c-basic)' : 'var(--ink)'}"/></g><circle cx="${gx}" cy="${gy}" r="5" style="fill:var(--ink)"/>`;
      const gb = bol ? (t < 4.5 ? 'Sube primero' : '≈ 2–5 min después baja') : inf ? 'Baja ligeramente' : 'Presión arterial'; s += S.dar ? T(S, 354, gy + gr + 20, gb, { a: 'end', renk: bol ? (t < 4.5 ? 'crit' : 'basic') : 'ink' }) : T(S, gx, gy + gr + 22, gb, { a: 'middle', renk: bol ? (t < 4.5 ? 'crit' : 'basic') : 'ink' });
      // EKG
      const ex = 14, ew = S.dar ? 332 : 612, ey = S.dar ? 552 : 396, eh = 62, sur = S.dar ? 3.4 : 5.4;
      s += ekran(ex, ey, ew, eh, iz(S, ex + 4, ey + eh * 0.7, ew - 8, (u) => {
        const z = t - (1 - u) * sur, fv = (((z * hz) % 1) + 1) % 1, fa = (((z * hs * (jet ? 0.9 : 1)) % 1) + 1) % 1, o = jet ? 0.06 : 0.36, pr = 1 / hz;
        const q = (fv - o) * pr; return 34 * Math.exp(-(q * q) / (2 * 0.011 * 0.011)) - 9 * Math.exp(-((q - 0.035) ** 2) / (2 * 0.013 * 0.013)) + 8 * Math.exp(-((q - (jet ? 0.17 : 0.24)) ** 2) / (2 * 0.035 * 0.035)) + 5 * Math.exp(-(((fa - 0.1) / hs) ** 2) / (2 * 0.026 * 0.026));
      }, { renk: jet ? par('var(--crit)', 62) : IZ.eeg, w: 2.2, n: S.dar ? 330 : 560 }));
      s += T(S, S.dar ? 180 : 320, ey + eh + 25, jet ? (ilac ? 'Ejemplo de TEU · la incidencia disminuye' : 'TEU: sucesión rápida de QRS, ondas P independientes') : 'Sinusal: cada onda P va seguida de un QRS', { a: 'middle', renk: jet ? 'crit' : 'ink' });
      // etiketler
      s += S.dar ? T(S, 100, 64, 'Locus coeruleus', {}) + T(S, 8, 250, 'Nódulo SA') + yol(`M44 254 L${N(H(50, 138)[0])} ${N(H(50, 138)[1])}`, { renk: 'var(--ink)', w: 1.2 }) + T(S, 8, 396, ['Nódulo AV', '/ His']) + yol(`M46 382 L${N(H(122, 206)[0])} ${N(H(122, 206)[1])}`, { renk: 'var(--ink)', w: 1.2 })
        : T(S, 116, 84, 'Locus coeruleus') + T(S, 34, 226, 'Fibra simpática') + et(S, ...H(52, 144), 166, 262, 'Nódulo SA', { a: 'end' }) + et(S, ...H(130, 208), 166, 330, 'Nódulo AV / His', { a: 'end' });
      return s;
    },
    metin: (p) => p.ek === 'b'
      ? `<b>Bolo rápido.</b> Primero aparecen hipertensión y disminución de la frecuencia cardiaca; la presión arterial desciende unos 2–5 minutos después ${K8(918)}. El fármaco se titula con cuidado ${K8(918)}.`
      : p.ek === 'i' ? `<b>Infusión.</b> Se deprimen el nódulo sinusal y el nódulo AV y baja el tono simpático; la incidencia de TEU tras la CEC disminuye ${K8(918)}. El mismo efecto puede causar bradicardia, hipotensión y, rara vez, asistolia ${K8(918)}.`
        : p.r === 'j' ? `<b>TEU tras CEC.</b> Un foco de la unión dispara más rápido que el nódulo sinusal. La dexmedetomidina reduce la incidencia de esta arritmia ${K8(918)}.`
          : `<b>Ritmo sinusal.</b> El impulso baja del nódulo SA al nódulo AV y de ahí a los ventrículos; la fibra simpática acelera ambos. Examine el efecto de la dexmedetomidina ${K8(918)}.`
  }, { ad: 'Dexmedetomidina', liste: [['y', 'Sin fármaco'], ['i', 'Infusión de dexmedetomidina'], ['b', 'Bolo rápido']] });
})();
