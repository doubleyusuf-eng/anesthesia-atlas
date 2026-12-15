(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const v = (ad) => `var(--kl32b-${ad})`;
  const n1 = (x) => Math.round(x * 10) / 10;
  const tr = (x) => String(x).replace('.', ',').replace('-', '−');

  /* ---------- çizim parçaları ---------- */
  const yol = (d, dolgu, cizgi, w = 1.6, ek = '') => `<path d="${d}" style="fill:${dolgu || 'none'};stroke:${cizgi || 'none'};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round;${ek}"/>`;
  const dik = (x, y, w, h, r, dolgu, cizgi, sw = 1.4, ek = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${r}" style="fill:${dolgu};stroke:${cizgi || 'none'};stroke-width:${sw};${ek}"/>`;
  const elp = (x, y, rx, ry, dolgu, cizgi, sw = 1.4, ek = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" style="fill:${dolgu};stroke:${cizgi || 'none'};stroke-width:${sw};${ek}"/>`;
  const grp = (d, ic, ek = '') => `<g transform="${d}"${ek}>${ic}</g>`;
  /* iki kenarlı boru: dış çeper + lümen + parlama */
  const boru = (d, w, tur) => yol(d, 'none', v(tur + '-k'), w + 3) + yol(d, 'none', v(tur), w) + (w > 6 ? yol(d, 'none', 'rgba(255,255,255,.22)', w * 0.3) : '');
  /* kıkırdak halkalı hava yolu */
  const soluk = (d, w) => yol(d, 'none', v('hava-k'), w + 3.4) + yol(d, 'none', v('hava'), w) + yol(d, 'none', v('hava-k'), w, 'stroke-dasharray:1.6 5;stroke-linecap:butt;opacity:.55');
  const egri = (a, b, c, d, n = 14) => { const r = []; for (let i = 0; i <= n; i++) { const u = i / n, w = 1 - u; r.push([w * w * w * a[0] + 3 * w * w * u * b[0] + 3 * w * u * u * c[0] + u * u * u * d[0], w * w * w * a[1] + 3 * w * w * u * b[1] + 3 * w * u * u * c[1] + u * u * u * d[1]]); } return r; };
  const rozet = (S, x, y, s, o) => `<g class="kl32b-rz">${S.rozet(x, y, s, o)}</g>`;

  /* dört odacıklı kalp kesiti; merkez (x,y), taban genişliği ≈ 76·s */
  const kalp = (x, y, s, atim = 0, aci = 0) => grp(`translate(${n1(x)} ${n1(y)}) rotate(${aci}) scale(${(s * (1 - 0.05 * atim)).toFixed(3)})`,
    yol('M-2 -26C8 -38 34 -36 38 -12C42 14 24 36 6 46C-16 38 -38 20 -38 -6C-38 -30 -16 -38 -2 -26Z', v('kalp'), v('kalp-k'), 2)
    + yol('M-8 -22C-18 -30 -32 -20 -31 -6C-24 -2 -13 -3 -7 -8Z', v('ven'), v('kalp-k'), 1.2)
    + yol('M-30 2C-22 6 -13 5 -6 0L0 34C-14 30 -28 18 -30 2Z', v('ven'), v('kalp-k'), 1.2)
    + yol('M4 -22C14 -30 30 -26 31 -11C24 -6 12 -5 5 -9Z', v('art'), v('kalp-k'), 1.2)
    + yol('M8 0C16 4 24 2 29 -3C29 14 20 26 9 32C5 22 5 10 8 0Z', v('art'), v('kalp-k'), 1.2));
  /* beyin, yandan; yüz yok */
  const beyin = (x, y, s, aci = 0) => grp(`translate(${n1(x)} ${n1(y)}) rotate(${aci}) scale(${s})`,
    yol('M8 20C12 30 12 40 18 52L28 50C26 38 26 28 22 16Z', v('sinir'), v('sinir-k'), 1.4)
    + elp(24, 20, 14, 9, v('beyin'), v('beyin-k'), 1.4) + yol('M13 18C20 16 30 17 36 21M13 23C20 21 29 22 34 26', 'none', v('beyin-k'), 1)
    + yol('M-38 8C-44 -14 -26 -32 -2 -32C24 -33 42 -18 40 2C39 14 28 14 16 14C6 14 0 20 -12 20C-26 22 -36 18 -38 8Z', v('beyin'), v('beyin-k'), 1.8)
    + yol('M-30 -8C-22 -14 -18 -4 -10 -10M-14 -24C-8 -16 -2 -22 4 -14M-2 6C4 -4 12 2 18 -6M14 -26C14 -18 24 -18 24 -10M-28 6C-20 2 -16 10 -8 6M28 -2C30 2 34 0 36 4', 'none', v('beyin-k'), 1.5));

  /* Gövde orta hat kesiti, sırtüstü yatar durumda: baş solda, ön duvar üstte (360×250).
     o: k (diyafram kubbesinin x'i), gog (göğüs duvarı hareketi), kar (karın duvarının y'si), atel 0–1, vci, epi (genişlik), vciBas */
  function kesit(o) {
    const k = o.k, g = o.gog || 0, kar = o.kar == null ? 46 : o.kar, id = 'kl32b-' + o.id;
    const on = `M6 92C40 88 62 62 96 ${n1(50 - g)}C130 ${n1(40 - g)} 178 ${n1(38 - g)} 214 ${n1(44 - g / 2)}C236 ${n1((44 + kar) / 2)} 252 ${n1(kar)} 284 ${n1(kar)}C314 ${n1(kar)} 330 56 354 60`;
    let s = yol(`${on}L354 240C250 236 110 246 6 226Z`, v('piel'), v('deri-k'), 2);
    s += yol(on, 'none', v('músculo'), 7, 'opacity:.75;transform:translateY(7px);stroke-linecap:butt');
    /* omurga: cisimler, diskler, kanal, dikensi çıkıntılar */
    for (let i = 0; i < 16; i++) { const x = 14 + i * 21.4; s += dik(x + 16.4, 187, 5, 17, 2, v('hava'), v('hava-k'), 0.8) + dik(x, 185, 16.6, 21, 3.5, v('hueso'), v('kemik-k'), 1.3) + yol(`M${n1(x + 3)} 219L${n1(x + 13)} 219L${n1(x + 19)} 232L${n1(x + 11)} 233Z`, v('hueso'), v('kemik-k'), 1.1); }
    s += yol('M8 212L354 212', 'none', v('sinir-k'), 10) + yol('M8 212L354 212', 'none', v('sinir'), 7.5);
    if (o.epi) { let a = 'M20 208', b = 'M20 217'; for (let i = 0; i < 31; i++) { a += `q5.3 ${i % 2 ? 3.6 : -3.6} 10.6 0`; b += `q5.3 ${i % 2 ? -3 : 3} 10.6 0`; } s += yol(a, 'none', v('ven-k'), o.epi + 1.6) + yol(a, 'none', v('ven'), o.epi) + yol(b, 'none', v('ven-k'), o.epi + 1.2) + yol(b, 'none', v('ven'), o.epi * 0.8); for (let i = 1; i < 16; i++) s += yol(`M${n1(11.5 + i * 21.4)} 208L${n1(11.5 + i * 21.4)} 180`, 'none', v('ven'), o.epi * 0.6); }
    /* göğüs kafesi */
    s += grp(`translate(0 ${n1(-g)})`, yol('M98 64L190 54', 'none', v('kemik-k'), 10) + yol('M98 64L190 54', 'none', v('hueso'), 7.4));
    /* akciğer + diyafram */
    const akc = `M72 120C74 88 96 ${n1(74 - g)} 122 ${n1(70 - g)}L212 ${n1(62 - g)}C${n1(k + 4)} 82 ${n1(k - 4)} 146 ${n1(o.kAlt || 250)} 178L104 178C82 174 70 150 72 120Z`;
    s += `<clipPath id="${id}-a"><path d="${akc}"/></clipPath>` + yol(akc, v('akc'), v('akc-k'), 2);
    s += `<g clip-path="url(#${id}-a)">` + yol(`M112 ${n1(60 - g)}C130 110 150 140 ${n1(k + 20)} 172M96 124C130 118 160 112 ${n1(k)} 108M112 122C130 140 150 152 170 168M120 120C136 106 150 92 168 82M140 116C156 126 170 132 ${n1(k - 2)} 140`, 'none', v('akc-k'), 1.6, 'opacity:.5')
      + (o.atel ? yol(`M60 ${n1(181 - 26 * o.atel)}C120 ${n1(178 - 24 * o.atel)} 180 ${n1(170 - 34 * o.atel)} 270 ${n1(160 - 44 * o.atel)}L270 190L60 190Z`, v('atel'), 'none', 0, 'opacity:.85') : '') + '</g>';
    s += soluk('M6 106C40 106 70 108 104 119', 10) + soluk('M104 119L132 112M104 119L128 134', 5);
    /* karın içeriği */
    const org = o.org == null ? kar : o.org, ky = (y) => org + 12 + (y - 58) * ((168 - org - 12) / 110);
    if (o.gaz) s += yol(`M${n1(k + 14)} 74C246 ${kar + 18} 268 ${kar + 13} 286 ${kar + 13}C316 ${kar + 13} 334 ${kar + 34} 350 76L350 ${org + 60}L${n1(k + 10)} ${org + 50}Z`, v('gaz'), v('hava-k'), 1.4);
    s += yol(`M${n1(k + 6)} ${n1(ky(70))}C${n1(k - 2)} ${n1(ky(100))} ${n1(k + 4)} ${n1(ky(142))} ${n1(k + 46)} ${n1(ky(164))}C${n1(k + 62)} ${n1(ky(150))} ${n1(k + 60)} ${n1(ky(112))} 272 ${n1(ky(66))}C250 ${n1(ky(56))} 226 ${n1(ky(58))} ${n1(k + 6)} ${n1(ky(70))}Z`, v('kc'), v('kc-k'), 1.8);
    const b1 = `M276 ${n1(ky(76))}C296 ${n1(ky(58))} 326 ${n1(ky(66))} 332 ${n1(ky(82))}C336 ${n1(ky(98))} 296 ${n1(ky(88))} 286 ${n1(ky(104))}C282 ${n1(ky(120))} 330 ${n1(ky(108))} 336 ${n1(ky(124))}C338 ${n1(ky(142))} 290 ${n1(ky(128))} 280 ${n1(ky(146))}C284 ${n1(ky(162))} 320 ${n1(ky(150))} 340 ${n1(ky(156))}`;
    s += yol(b1, 'none', v('brs-k'), 15) + yol(b1, 'none', v('brs'), 12) + yol(b1, 'none', v('brs-k'), 12, 'stroke-dasharray:1.2 8;stroke-linecap:butt;opacity:.5');
    if (o.vci) {
      /* vena kava inferior: genişliği karın basısıyla değişir */
      const w = o.vci, w2 = o.vciBas || w;
      s += yol(`M352 ${172 - w / 2}C330 ${172 - w / 2} 318 ${172 - w2 / 2} 300 ${172 - w2 / 2}C280 ${172 - w2 / 2} 262 ${170 - w / 2} 246 ${168 - w / 2}C222 ${160 - w / 2} 206 150 192 ${138 - w / 2}L184 ${138 + w / 2}C206 ${158 + w / 2} 226 ${168 + w / 2} 246 ${169 + w / 2}C262 ${172 + w / 2} 280 ${172 + w2 / 2} 300 ${172 + w2 / 2}C318 ${172 + w2 / 2} 330 ${172 + w / 2} 352 ${172 + w / 2}Z`, v('ven'), v('ven-k'), 1.8);
    }
    s += yol(`M212 ${n1(62 - g)}C${n1(k + 4)} 82 ${n1(k - 4)} 146 ${n1(o.kAlt || 250)} 178`, 'none', v('músculo'), 5.5) + yol(`M212 ${n1(62 - g)}C${n1(k + 4)} 82 ${n1(k - 4)} 146 ${n1(o.kAlt || 250)} 178`, 'none', v('kalp-k'), 1);
    if (o.kalp) s += kalp(168, 118, 0.72, o.atim || 0, -62);
    return s;
  }

  const VAR = (ad) => `var(--${ad})`;
  const yaz = (el, id, s) => { const o = el.querySelector(`[data-o="${id}"]`); if (o) o.textContent = s; };
  const kem = (d, w) => yol(d, 'none', v('kemik-k'), w + 3) + yol(d, 'none', v('hueso'), w);
  const sini = (d, w, r) => yol(d, 'none', v('sinir-k'), w + 2) + yol(d, 'none', r || v('sinir'), w);
  const gergin = (u) => `color-mix(in srgb, var(--crit) ${Math.round(Math.max(0, Math.min(1, u)) * 100)}%, ${v('sinir')})`;
  const halka = (x, y, r, t, renk = 'crit') => { const b = 0.5 + 0.5 * Math.sin((t || 0) * 5); return elp(x, y, r + 5 * b, r + 5 * b, 'none', VAR(renk), 3); };
  const kabar = (x, y, r) => elp(x, y, r, r, v('kabar'), v('kabar-k'), 1.2) + elp(x - r * 0.3, y - r * 0.35, r * 0.25, r * 0.25, '#fff', 'none', 0);
  const yan = (S, y, ic, x = 396) => grp(`translate(${S.dar ? 20 : x} ${S.dar ? y : 0})`, ic);
  const zam = (t) => (t > 90 ? 1 : t);
  const yum = (u) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
  const P2 = (p) => `${n1(p[0])} ${n1(p[1])}`;
  const uzun = (P) => P.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - P[i][0], q[1] - P[i][1]), 0);
  /* cam sütunlu manometre */
  const sutun = (S, x, y, h, u, renk) => dik(x - 13, y - 8, 26, h + 12, 13, v('hava'), v('hava-k'), 1.6) + dik(x - 8, y + h * (1 - u), 16, h * u + 1, 2, renk, 'none', 0) + elp(x, y + h + 10, 18, 18, renk, v('hava-k'), 1.6) + yol(`M${x - 8} ${y + 4}V${y + h - 4}`, 'none', 'rgba(255,255,255,.55)', 2.4);
  /* ibreli kadran: u 0–1, 270° yay */
  const kadran = (S, x, y, r, u, o = {}) => {
    const a = (q) => ((-225 + 270 * q) * Math.PI) / 180, pt = (q, k) => [x + r * k * Math.cos(a(q)), y + r * k * Math.sin(a(q))], yay = (p, q, k) => { const z = []; for (let i = 0; i <= 24; i++) z.push(pt(p + ((q - p) * i) / 24, k)); return S.d(z); };
    let s = elp(x, y, r + 7, r + 7, v('mtl'), v('mtl-k'), 2) + elp(x, y, r, r, VAR('paper'), v('mtl-k'), 1.4) + yol(yay(0, 1, 0.82), 'none', VAR('line'), 7, 'stroke-linecap:butt');
    if (o.bant) s += yol(yay(o.bant[0], o.bant[1], 0.82), 'none', VAR(o.renk || 'crit'), 7, 'stroke-linecap:butt');
    for (let i = 0; i <= 10; i++) s += yol(`M${P2(pt(i / 10, 0.72))}L${P2(pt(i / 10, 0.64))}`, 'none', VAR('muted'), 1.4);
    const n = pt(u, 0.66); return s + yol(`M${x} ${y}L${P2(n)}`, 'none', VAR('ink'), 3.4) + elp(x, y, 6, 6, v('mtl-d'), v('mtl-k'), 1.4);
  };

  /* Omuz kuşağı iskeleti ve brakiyal pleksus, önden (360×350). o: a (abdüksiyon), uz (baş uzağa), cok (omuz çökmesi px), ster, tahta */
  function omuz(S, o) {
    const al = (o.a * Math.PI) / 180, dy = o.cok || 0, P = [138, 152 + dy], L = 118, sn = Math.sin(al), cs = Math.cos(al), uz = o.uz || 0, st = o.ster || 0;
    const yon = [-sn, cs], ic = [cs, sn], h = [0.77 * cs + 0.64 * sn, 0.77 * sn - 0.64 * cs], H = [P[0] + 12 * h[0], P[1] + 12 * h[1]];
    const nk = (d, e) => [P[0] + yon[0] * d + ic[0] * e, P[1] + yon[1] * d + ic[1] * e];
    let s = '';
    if (o.tahta) s += grp(`translate(${P[0]} ${P[1]}) rotate(${n1(o.a)})`, dik(-31, 24, 62, 116, 10, v('mtl'), v('mtl-k')) + dik(-27, 28, 54, 108, 8, v('ped'), v('ped-k')));
    s += yol(`M360 24C330 40 318 66 296 84C256 104 190 ${96 + dy * 0.7} 150 ${108 + dy}C120 ${118 + dy} 112 ${150 + dy} 112 ${190 + dy}L148 ${214 + dy}C164 ${226 + dy} 176 252 180 330L360 330Z`, v('piel'), v('deri-k'), 1.8);
    const A0 = nk(4, 0), A1 = nk(L, 0);
    s += S.cizgi([A0, A1], { renk: v('deri-k'), w: 49 }) + S.cizgi([A0, A1], { renk: v('piel'), w: 46 });
    for (let i = 1; i < 5; i++) s += `<g style="opacity:.6">${kem(`M344 ${176 + i * 32}C300 ${150 + i * 32} 244 ${150 + i * 34} 212 ${206 + i * 30}`, 8)}</g>`;
    s += grp(`translate(0 ${n1(dy)})`, yol('M160 136C176 142 206 138 232 150C222 196 204 236 190 262C176 236 166 200 158 176Z', v('hueso'), v('kemik-k'), 1.6, 'opacity:.75') + yol('M156 138C164 148 164 164 157 174', 'none', v('hava-k'), 4));
    const om = []; for (let i = 0; i < 6; i++) { const y = 34 + i * 23, dx = uz * (5 - i) * 6; om.push([322 + dx, y]); s += dik(304 + dx, y - 9, 38, 17, 5, v('hueso'), v('kemik-k'), 1.5) + yol(`M${304 + dx} ${y - 3}l-12 3l12 5Z`, v('hueso'), v('kemik-k'), 1.3) + (i < 5 ? dik(307 + dx, y + 8.6, 32, 4.6, 2, v('hava'), v('hava-k'), 0.8) : ''); }
    s += grp(`translate(0 ${n1(-12 * st)})`, kem('M304 160C268 138 236 154 238 178C242 196 270 202 296 204', 10));
    s += S.cizgi([nk(8, 0), nk(L, 0)], { renk: v('kemik-k'), w: 19 }) + S.cizgi([nk(8, 0), nk(L, 0)], { renk: v('hueso'), w: 16 }) + elp(nk(6, -11)[0], nk(6, -11)[1], 11, 11, v('hueso'), v('kemik-k'), 1.5) + elp(H[0], H[1], 21, 21, v('hueso'), v('kemik-k'), 1.8);
    [-9, 9].forEach((e) => { const q = nk(L - 2, e); s += elp(q[0], q[1], 9, 9, v('hueso'), v('kemik-k'), 1.4); });
    const T = [256, 140 - 9 * st], U = [206, 158 + dy * 0.8], hb = [H[0] + 14 * (1 - sn) + 7, H[1] + 26], son = nk(L - 8, 15);
    const boy = [1, 5].map((i) => uzun([[om[i][0] - 24, om[i][1] - 8], T, U, hb, nk(48, 15), son]));
    const ref = [1, 5].map((i) => uzun([[298, 26 + i * 23], [256, 140], [206, 158], [168.4, 170.4], [153, 200], [153, 262]]));
    const g = o.g != null ? o.g : st ? 0.8 * st : Math.min(1, Math.sqrt(Math.max(0, boy[0] - ref[0], boy[1] - ref[1]) - 10 > 0 ? (Math.max(boy[0] - ref[0], boy[1] - ref[1]) - 10) / 48 : 0)), w = 4.4 - 1.9 * g, r = gergin(g * 0.85);
    let kn = '', de = '';
    for (let i = 0; i < 5; i++) { const b = [om[i + 1][0] - 24, om[i + 1][1] - 8], e = (i - 2) * 2.6, B = `M${P2(b)}C${n1(b[0] - 18)} ${n1(b[1] + 8)} ${T[0] + 16} ${n1(T[1] - 10 + e)} ${T[0]} ${n1(T[1] + e)}`, vur = st && i > 2; kn += yol(B, 'none', v('sinir-k'), w + 2 + (vur ? 2 : 0)); de += yol(B, 'none', vur ? VAR('crit') : r, w + (vur ? 1.6 : 0)); }
    for (let i = 0; i < 3; i++) { const e = (i - 1) * 4.6, m = nk(48, 15 + e), B = `M${T[0]} ${n1(T[1] + e)}C${T[0] - 18} ${n1(T[1] + 8 + e)} ${U[0] + 16} ${n1(U[1] - 4 + e)} ${U[0]} ${n1(U[1] + e)}C${U[0] - 18} ${n1(U[1] + 8 + e)} ${n1(hb[0] + 24)} ${n1(hb[1] + e)} ${n1(hb[0])} ${n1(hb[1] + e)}S${n1(m[0] - yon[0] * 12)} ${n1(m[1] - yon[1] * 12)} ${P2(m)}L${n1(son[0] + ic[0] * e)} ${n1(son[1] + ic[1] * e)}`; kn += yol(B, 'none', v('sinir-k'), w + 2); de += yol(B, 'none', r, w); }
    s += kn + de + kem(`M312 ${n1(196 - 14 * st)}C290 ${n1(168 - 8 * st)} 262 162 232 ${n1(142 + dy * 0.5)}C206 ${n1(124 + dy * 0.8)} 182 ${n1(122 + dy)} 152 ${n1(122 + dy)}`, 10) + grp(`translate(0 ${n1(-12 * st)})`, yol('M310 188L360 190L360 226L322 220Z', v('hueso'), v('kemik-k'), 1.6));
    return { s, g, P, H, hb, om, T, U, nk };
  }

  /* ---------- 1) oturur pozisyon (resim) ---------- */
  VIZ.kl32b_oturur = (el) => SEKIL.cizim(el, {
    baslik: 'Posición sentada con clavos de Mayfield', giris: `Toque un número o un nombre. ${K8('1133–1134')}`,
    gorunumler: [{ ad: 'De perfil', resim: '../img/klinik/32b-oturur.webp', en: 1024, boy: 1024, noktalar: [
      { x: 663, y: 128, ad: 'Fijación de la cabeza (Mayfield, esquema)', metin: `Los clavos rígidos fijan la cabeza. La otra opción es sujetarla con cinta a un reposacabezas especial. ${K8('1133–1134')}` },
      { x: 830, y: 380, ad: 'Unión del reposacabezas a la mesa', metin: `Se acopla preferiblemente a la sección del respaldo de la mesa; en una urgencia se puede bajar el respaldo sin desmontar el reposacabezas. ${K8(1134)}` },
      { x: 602, y: 271, ad: 'Distancia mentón–tórax', metin: `Deje un espacio de dos dedos con el cuello flexionado. ${K8(1141)}` },
      { x: 679, y: 183, ad: 'Campo quirúrgico (occipucio)', metin: `Está por encima del corazón: la sangre drena por gravedad y el sangrado disminuye, pero puede entrar aire en los vasos. ${K8(1133)}` },
      { x: 600, y: 339, ad: 'Nivel del corazón (proyección)', metin: `El cerebro está por encima de este nivel; ajuste la presión arterial teniendo en cuenta la altura del cerebro. ${K8(1134)}` },
      { x: 491, y: 418, ad: 'Brazos apoyados sobre el abdomen', metin: `El apoyo evita la tracción del hombro y el estiramiento del plexo braquial; no presione la zona ulnar del codo. ${K8(1134)}` },
      { x: 544, y: 545, ad: 'Cadera', metin: `La flexión es inferior a 90°; así el nervio ciático se estira menos. ${K8(1133)}` },
      { x: 303, y: 458, ad: 'Rodillas y piernas', metin: `Las rodillas están ligeramente flexionadas; las piernas se mantienen lo más elevadas posible para el retorno venoso. ${K8('1133–1134')}` },
      { x: 104, y: 536, ad: 'Pies', metin: `Se apoyan y se acolchan. ${K8(1133)}` }] }]
  });

  /* ---------- 2) beyin düzeyindeki basınç ---------- */
  VIZ.kl32b_beyin = (el) => SEKIL.sahne(el, {
    baslik: 'Presión arterial a nivel del corazón y del cerebro', vb: [660, 350], vbDar: [360, 702], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Estado', liste: [{ d: 'u', ad: 'Despierto' }, { d: 'a', ad: 'Anestesia' }] },
    param: [{ id: 'm', ad: 'Presión arterial media (nivel del corazón)', min: 50, max: 110, adim: 5, deger: 80, birim: 'mmHg' }, { id: 'h', ad: 'Altura del cerebro sobre el corazón', min: 0, max: 40, adim: 5, deger: 25, birim: 'cm' }],
    ciz: (S, t, p) => {
      const b = p.m - 0.78 * p.h, si = p.h / 44, te = Math.asin(si), de = (te * 180) / Math.PI, H = [274, 262], an = p.d === 'a';
      const yer = (x, y) => [H[0] + x * Math.cos(te) - y * Math.sin(te), H[1] + x * Math.sin(te) + y * Math.cos(te)];
      const ka = yer(-92, 0), be = yer(-212, 0), w = an ? 25 : 15, ven = an ? v('ven-d') : v('ven');
      let s = '';
      /* ayarlanabilir masa: ayak, kolon, oturak, bacak bölümü */
      s += dik(196, 334, 140, 12, 5, v('mtl-d'), v('mtl-k')) + dik(250, 300, 34, 36, 3, v('mtl'), v('mtl-k')) + dik(256, 296, 22, 40, 2, v('mtl-d'), 'none', 0);
      s += dik(262, 282, 72, 10, 3, v('mtl'), v('mtl-k')) + dik(258, 270, 74, 14, 6, v('ped'), v('ped-k')) + grp('translate(332 278) rotate(58)', dik(0, 4, 62, 8, 3, v('mtl'), v('mtl-k')) + dik(0, -6, 62, 12, 6, v('ped'), v('ped-k')));
      let g = dik(-262, 36, 262, 10, 4, v('mtl'), v('mtl-k')) + dik(-190, 24, 190, 14, 6, v('ped'), v('ped-k')) + dik(-262, 22, 64, 18, 8, v('ped'), v('ped-k')) + elp(0, 34, 9, 9, v('mtl-d'), v('mtl-k'));
      g += yol(`M-84 8C-60 18 -30 ${8 + w / 4} 6 2`, 'none', v('ven-k'), w + 3) + yol(`M-84 8C-60 18 -30 ${8 + w / 4} 6 2`, 'none', ven, w) + boru('M-86 -14C-70 -22 -40 -14 4 -18', 8, 'art');
      const car = 'M-106 -6C-124 -14 -146 -12 -176 -4'; g += boru(car, 9, 'art') + boru('M-104 6C-126 14 -150 12 -176 8', 8, 'ven');
      g += boru('M-92 -14C-92 -30 -90 -42 -78 -44L-34 -42', 5.5, 'art') + grp('translate(-84 -60) rotate(4)', dik(0, 0, 34, 32, 6, v('ped'), v('ped-k'), 1.8) + yol('M6 4V28M28 4V28', 'none', v('ped-k'), 1.2) + yol('M18 0C18 -14 30 -16 44 -12', 'none', v('ped-k'), 3.4));
      s += `<g transform="translate(${H[0]} ${H[1]}) rotate(${n1(de)})">${g}</g>`;
      const bc = `M272 258C300 256 318 256 330 264C344 276 350 300 362 320`; s += yol(bc, 'none', v('ven-k'), w + 3) + yol(bc, 'none', ven, w);
      s += grp(`translate(${P2(be)}) rotate(${n1(de - 90)}) scale(-1 1)`, beyin(0, 0, 0.82)) + kalp(ka[0], ka[1], 0.66, Math.pow(Math.max(0, Math.sin(t * 6)), 3), de - 100);
      s += S.akis([yer(-106, -6), yer(-124, -11), yer(-146, -11), yer(-176, -4)], t, { renk: v('art-k'), n: 5, hiz: 0.12 + Math.max(0, b - 15) / 110, r: 3 });
      s += S.akis([[358, 312], [344, 278], [326, 261], [280, 258], yer(-30, 10), yer(-74, 10)], t, { renk: v('ven-k'), n: an ? 12 : 7, hiz: an ? 0.05 : 0.16, r: 3.2 });
      const gr = S.dar ? 354 : 388;
      s += S.cizgi([[8, ka[1]], [gr, ka[1]]], { renk: 'clin', w: 1.6, kesik: true }) + S.cizgi([[8, be[1]], [gr, be[1]]], { renk: 'accent', w: 1.6, kesik: true });
      if (p.h) s += S.ok([[318, ka[1] - 2], [318, be[1] + 2]], { renk: 'ink', w: 2, cift: p.h > 5 }) + S.t(326, (ka[1] + be[1]) / 2 + 5, p.h + ' cm', { c: 'b' });
      s += S.t(p.h < 15 ? gr - 4 : 8, ka[1] + (p.h < 15 ? -22 : 18), 'nivel del corazón', { c: 'b k', renk: 'clin', a: p.h < 15 ? 'end' : 'start' }) + (p.h ? (p.h < 15 ? '' : S.t(gr - 4, be[1] - 8, 'nivel del cerebro', { c: 'b k', renk: 'accent', a: 'end' })) : '');
      if (an) s += S.t(S.dar ? 4 : 10, 338, ['acúmulo venoso en el abdomen y la pierna'], { c: 'b k', renk: 'basic' }) + S.cizgi([[190, 324], [262, 274]], { renk: 'basic', w: 1.2 });
      /* manometreler */
      const y0 = 52, hh = 190, u = (x) => x / 120; let q = '';
      [0, 20, 40, 60, 80, 100, 120].forEach((x) => { const y = y0 + hh * (1 - u(x)); q += `<line x1="30" x2="150" y1="${n1(y)}" y2="${n1(y)}" class="sk-izgara"/>` + S.t(24, y + 5, x, { a: 'end', c: 'k m' }); });
      q += sutun(S, 58, y0, hh, u(p.m), v('art')) + sutun(S, 124, y0, hh, u(b), VAR('accent'));
      q += S.t(58, 24, 'Corazón', { a: 'middle', c: 'b k', renk: 'clin' }) + S.t(124, 24, 'Cerebro', { a: 'middle', c: 'b k', renk: 'accent' }) + S.t(58, 290, p.m, { a: 'middle', c: 'b' }) + S.t(124, 290, tr(n1(b)), { a: 'middle', c: 'b' }) + S.t(91, 308, 'mmHg', { a: 'middle', c: 'k m' });
      const bx = 176; q += S.t(bx, 24, ['Desaturación', 'cerebral'], { c: 'b k' });
      [['Silla de playa', 80, 'crit'], ['Lateral', 0, 'ok']].forEach(([ad, n, r], i) => { const x = bx + 4 + i * 44; q += dik(x, 70, 30, 172, 4, 'none', VAR('line'), 1.4) + (n ? dik(x, 70 + 172 * (1 - n / 100), 30, 172 * (n / 100), 4, VAR(r), 'none', 0, 'opacity:.85') : yol(`M${x} 242H${x + 30}`, 'none', VAR(r), 4)) + S.t(x + 15, 262 + 18 * i, ad, { a: 'middle', c: 'k' }) + S.t(x + 15, 70 + 172 * (1 - n / 100) - (n ? 8 : 8), n + '\x25', { a: 'middle', c: 'b k' }); });
      q += S.t(bx, 308, 'n = 124', { c: 'k m' });
      if (an) q += S.t(0, 336, 'PAM ↓  sistólica ↓  índice cardiaco ↓', { c: 'b k', renk: 'crit' });
      return s + yan(S, 292 + 62, q, 404);
    },
    metin: (p) => `A nivel del corazón ${p.m} mmHg, a nivel del cerebro <b>${tr(n1(p.m - 0.78 * p.h))} mmHg</b>. El modelo solo tiene en cuenta la diferencia hidrostática (0,78 mmHg/cm ${K8(1128)}); ajuste la presión según el nivel del cerebro. ${p.d === 'a' ? 'Bajo anestesia la sangre se acumula en la parte inferior del cuerpo; disminuyen las presiones arteriales media y sistólica y el índice cardiaco. ' : ''}${K8(1135)}`
  });

  /* ---------- 3) hava miktarı ve monitör eşikleri ---------- */
  const hava = (x) => { const a = Math.pow(10, x); return a < 0.1 ? +a.toFixed(3) : +a.toPrecision(2); };
  const havaY = (x) => tr(hava(x));
  VIZ.kl32b_vhe = (el) => SEKIL.sahne(el, {
    baslik: 'Volumen de aire que entra y umbrales de detección de los monitores', vb: [660, 380], vbDar: [360, 620], hareket: true, sure: 60,
    param: [{ id: 'x', ad: 'Aire que entra', min: -2, max: 1, adim: 0.05, deger: -1.5 }],
    ciz: (S, t, p) => {
      yaz(el, 'x', havaY(p.x) + ' mL/kg');
      const a = hava(p.x), toe = a >= 0.02, dop = a >= 0.05; let s = '';
      const ekran = (x, y, w, h, on, ad, alt, ic) => dik(x - 5, y - 5, w + 10, h + 10, 9, v('mtl-d'), on ? VAR('crit') : v('mtl-k'), on ? 3 : 1.6) + dik(x, y, w, h, 5, '#10191E', 'none', 0) + `<g style="opacity:${on ? 1 : 0.6}">${ic}</g>` + S.t(x, y + h + 24, ad, { c: 'b k', renk: on ? 'crit' : 'ink' }) + S.t(x, y + h + 41, alt, { c: 'k m' });
      /* TÖE: yelpaze içinde dört boşluk */
      const ko = [[0, 0], [0, 0], [0, 0]], W = S.dar ? 152 : 190, HH = S.dar ? 108 : 118, kon = S.dar ? [[14, 14], [194, 14], [14, 196]] : [[14, 14], [234, 14], [454, 14]];
      const [c1, c2, c3] = kon, cx = c1[0] + W / 2, cy = c1[1];
      let e = `<clipPath id="kl32b-fan"><path d="M${cx} ${cy + 3}L${cx - 70} ${cy + HH - 14}Q${cx} ${cy + HH + 12} ${cx + 70} ${cy + HH - 14}Z"/></clipPath><g clip-path="url(#kl32b-fan)">` + dik(cx - 80, cy, 160, HH, 0, '#49565C', 'none', 0);
      for (let i = 0; i < 60; i++) e += elp(cx - 72 + ((i * 47) % 144), cy + 6 + ((i * 29) % (HH - 8)), 1.4 + (i % 3) * 0.6, 1.1, i % 2 ? '#7D8B90' : '#2F3A40', 'none', 0);
      e += yol(`M${cx - 4} ${cy + 24}C${cx - 24} ${cy + 18} ${cx - 34} ${cy + 34} ${cx - 30} ${cy + 46}L${cx - 4} ${cy + 46}Z`, '#0B1114', '#B8C3C6', 2) + yol(`M${cx + 4} ${cy + 24}C${cx + 24} ${cy + 18} ${cx + 34} ${cy + 34} ${cx + 30} ${cy + 46}L${cx + 4} ${cy + 46}Z`, '#0B1114', '#B8C3C6', 2) + yol(`M${cx - 4} ${cy + 52}L${cx - 34} ${cy + 52}C${cx - 42} ${cy + 78} ${cx - 22} ${cy + 94} ${cx - 5} ${cy + 96}Z`, '#0B1114', '#B8C3C6', 2) + yol(`M${cx + 4} ${cy + 52}L${cx + 34} ${cy + 52}C${cx + 44} ${cy + 80} ${cx + 24} ${cy + 100} ${cx + 4} ${cy + 100}Z`, '#0B1114', '#B8C3C6', 3);
      const nb = toe ? Math.round(6 + 14 * Math.min(1, (p.x + 1.7) / 2)) : 0;
      for (let i = 0; i < nb; i++) { const u = (t * 0.5 + i / nb) % 1, yy = cy + 28 + u * 60, en = yy < cy + 50 ? 20 : 26 - (u - 0.5) * 24; e += elp(cx - 7 - ((i * 37) % 10) / 10 * Math.max(4, en), yy, 1.8 + (i % 3) * 0.6, 1.8 + (i % 3) * 0.5, '#fff', 'none', 0); }
      e += '</g>'; s += ekran(c1[0], c1[1], W, HH, toe, 'ETE', toe ? 'aire en el corazón derecho' : 'no se ve aire', e);
      /* Doppler ses izi */
      let d = ''; const dy = c2[1] + HH / 2, dn = 74;
      for (let i = 0; i < dn; i++) { const x = i / dn, f0 = Math.abs(Math.sin((x * 3 - t * 0.6) * Math.PI)); let q = 5 + 15 * Math.pow(f0, 3); if (dop) q += 8 + 22 * Math.abs(Math.sin(i * 12.9 + Math.floor(t * 8) * 4.1)); d += `M${n1(c2[0] + 8 + x * (W - 16))} ${n1(dy - q)}V${n1(dy + q)}`; }
      s += ekran(c2[0], c2[1], W, HH, dop, 'Doppler transtorácico', dop ? 'el sonido cambió' : 'sonido de flujo regular', yol(d, 'none', dop ? '#FFB35C' : '#69C6D8', 1.5));
      /* EKG ve SpO2 */
      const ek = [], sp = []; for (let i = 0; i <= 150; i++) { const x = i / 150, ph = (((x * 4.4 - t * 0.7) % 1) + 1) % 1, boz = Math.floor(x * 4.4 - t * 0.7) % 3 === 0; const r = Math.exp(-Math.pow((ph - 0.4) / (boz ? 0.07 : 0.018), 2)) * 26 - Math.exp(-Math.pow((ph - 0.45) / 0.02, 2)) * 8 + Math.exp(-Math.pow((ph - 0.68) / 0.06, 2)) * 6; ek.push([c3[0] + 6 + x * (W - 12), c3[1] + 46 - r]); sp.push([c3[0] + 6 + x * (W - 12), c3[1] + HH - 12 - 9 * (Math.exp(-Math.pow((ph - 0.55) / 0.12, 2)) + 0.35 * Math.exp(-Math.pow((ph - 0.8) / 0.09, 2)))]); }
      s += ekran(c3[0], c3[1], W, HH, false, 'ECG y SpO₂', 'signo tardío, sin umbral', S.cizgi(ek, { renk: '#7BE08A', w: 2 }) + S.cizgi(sp, { renk: '#6FD3F2', w: 2 }));
      /* logaritmik eksen */
      const x0 = S.dar ? 30 : 40, gw = S.dar ? 306 : 590, ay = S.dar ? 548 : 334, X = (q) => x0 + ((Math.log10(q) + 2) / 3) * gw, yu = S.dar ? 396 : 222;
      s += `<rect x="${n1(X(3))}" y="${yu}" width="${n1(X(5) - X(3))}" height="${ay - yu}" style="fill:var(--crit);opacity:.28"/>` + `<rect x="${x0}" y="${ay - 13}" width="${n1(Math.max(0, X(a) - x0))}" height="13" style="fill:${v('kabar-k')};opacity:.55"/>`;
      s += `<path d="M${x0} ${ay}H${x0 + gw}" class="sk-eksen"/>`;
      (S.dar ? [0.01, 0.02, 0.05, 0.1, 1, 3, 5, 10] : [0.01, 0.02, 0.05, 0.1, 1, 3, 5, 10]).forEach((q) => { s += yol(`M${n1(X(q))} ${ay}v6`, 'none', VAR('muted'), 1.5) + S.t(X(q) - (S.dar && q === 0.01 ? 4 : 0) + (S.dar && q === 5 ? 1 : 0), ay + 21, tr(q), { a: 'middle', c: 'k' }); });
      s += S.t(x0 + gw / 2, ay + 41, 'aire que entra (mL/kg, logarítmico)', { a: 'middle', c: 'k m' });
      const yuA = S.dar ? 46 : 32;
      [[0.02, 'ETE 0,02', 'accent', 0], [0.05, 'Doppler ≈ 0,05', 'clin', 1]].forEach(([q, ad, r, i]) => { s += S.cizgi([[X(q), yu + 14 + i * 26], [X(q), ay]], { renk: r, w: 2.4 }) + S.t(X(q) + 6, yu + 16 + i * 26, ad, { c: 'b k', renk: r }); });
      s += S.t(X(3) - 6, S.dar ? yu + 68 : yu + 14, S.dar ? ['rango letal 3–5', '(datos animales)'] : ['rango letal 3–5', '(datos animales)'], { a: 'end', c: 'b k', renk: 'crit' });
      s += S.t(X(0.065), ay - 32, S.dar ? 'ETCO₂ menos sensible' : 'ETCO₂, catéter de arteria pulmonar y estetoscopio menos sensibles', { c: 'k m' });
      const bx = X(Math.max(0.01, Math.min(10, a))); s += S.cizgi([[bx, ay - 18], [bx, ay]], { renk: 'ink', w: 2 }) + kabar(bx, ay - 8, 5 + 5 * Math.max(0, (p.x + 2) / 3));
      return s;
    },
    metin: (p) => { const a = hava(p.x), n = `<b>${havaY(p.x)} mL/kg.</b> `; return n + (a < 0.02 ? 'Por debajo de los umbrales de detección notificados para la ETE y el DTT.' : a < 0.05 ? 'La ETE puede detectar el aire. Estamos por debajo del nivel notificado para el DTT. El Doppler transcraneal es casi tan sensible como la ETE.' : a < 3 ? 'La ETE y el DTT pueden detectar el aire. Incluso un volumen muy inferior al rango letal puede causar la muerte.' : a <= 5 ? 'El rango letal que los datos animales sugieren para un adulto.' : 'Por encima del rango letal.') + ' ' + K8(1135); }
  });

  /* ---------- 4) havanın yolu ve tedavi ---------- */
  /* büyük dört odacıklı kalp kesiti, merkez 0,0; hasta karşıdan */
  const buyukKalp = (pfo) => boru('M34 34C26 -10 2 -38 -6 -66C-10 -104 34 -118 60 -98', 22, 'art')
    + yol('M-50 -62C-20 -72 60 -70 84 -44C108 -14 112 46 66 92C48 112 22 112 0 100C-44 84 -86 52 -90 6C-92 -24 -78 -52 -50 -62Z', v('kalp'), v('kalp-k'), 2.4)
    + yol('M-54 -50C-78 -44 -82 -10 -70 12C-54 22 -34 18 -20 6C-12 -16 -18 -46 -54 -50Z', v('ven'), v('kalp-k'), 1.6)
    + yol('M-64 24C-44 30 -26 28 -14 18C-2 8 -2 -20 4 -44L30 -48C28 -22 22 4 18 24C14 52 14 74 16 94C-20 88 -56 60 -64 24Z', v('ven'), v('kalp-k'), 1.6)
    + yol('M42 -46C70 -54 92 -34 90 -10C76 0 56 2 40 -4C36 -18 36 -34 42 -46Z', v('art'), v('kalp-k'), 1.6)
    + yol('M36 12C54 14 76 8 88 2C98 36 80 72 52 92C34 70 30 40 36 12Z', v('art'), v('kalp-k'), 1.6)
    + boru('M16 -44C18 -70 40 -92 78 -86', 20, 'ven') + yol('M4 -42L14 -34L24 -44', 'none', v('kapak'), 2.6) + yol('M-64 20C-50 24 -46 36 -42 42M-18 12C-26 22 -32 30 -36 42', 'none', v('kapak'), 2.6) + yol('M44 6C52 12 54 24 58 32M86 0C78 10 72 22 66 32', 'none', v('kapak'), 2.6)
    + (pfo ? yol('M-18 -18L40 -22', 'none', v('ven-k'), 15) + yol('M-20 -18L42 -22', 'none', v('ven'), 11) : '');
  VIZ.kl32b_tedavi = (el) => SEKIL.sahne(el, {
    baslik: 'Trayecto del aire en la embolia aérea venosa y pasos del tratamiento', vb: [660, 414], vbDar: [360, 590], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Intervención', liste: [{ d: 'y', ad: 'Sin intervención' }, { d: 'k', ad: 'Cerrar la entrada' }, { d: 'o', ad: '100% O₂' }, { d: 'p', ad: 'Lateral izq. + cabeza ↓' }, { d: 'a', ad: 'Aspirar por el catéter' }] },
    param: [{ id: 'f', ad: 'FOP', min: 0, max: 1, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      yaz(el, 'f', p.f ? 'var' : 'ninguna');
      const C = S.dar ? [196, 400] : [410, 236], pz = p.d === 'p', sc = pz ? 1.06 : 1.2, rot = pz ? 108 : 0, ra = (rot * Math.PI) / 180;
      const K = (x, y) => [C[0] + sc * (x * Math.cos(ra) - y * Math.sin(ra)), C[1] + sc * (x * Math.sin(ra) + y * Math.cos(ra))];
      const O = S.dar ? [40, 60] : [70, 70]; let s = '';
      /* oksiput, dura, açık sinüs; kafatası kalınlığı diploe ile */
      const kap = `<g transform="translate(${O[0]} ${O[1]})" style="opacity:${pz ? 0.35 : 1}">` + yol('M-36 110C-50 40 -20 -26 60 -44', 'none', v('deri-k'), 44) + yol('M-36 110C-50 40 -20 -26 60 -44', 'none', v('piel'), 41) + yol('M-28 106C-40 44 -12 -14 62 -30', 'none', v('kemik-k'), 21) + yol('M-28 106C-40 44 -12 -14 62 -30', 'none', v('hueso'), 18) + yol('M-28 106C-40 44 -12 -14 62 -30', 'none', v('kemik-k'), 6, 'stroke-dasharray:2 5;opacity:.5') + yol('M70 -22C14 -14 -14 30 -14 108L70 108C92 70 96 10 70 -22Z', v('beyin'), v('beyin-k'), 2) + yol('M8 20C22 26 28 14 42 22M2 50C20 42 30 58 50 48M4 80C22 72 34 88 56 78', 'none', v('beyin-k'), 1.8)
        + `<g>` + yol('M-62 14L-22 34L-12 62L-58 66Z', VAR('paper'), 'none', 0) + yol('M-22 34L-12 62', 'none', v('kemik-k'), 2) + '</g>'
        + (p.d === 'k' ? yol('M-56 18L-22 34L-12 62L-54 64Z', v('suero fisiológico'), v('hava-k'), 1.4) + yol('M-46 26L-24 35M-50 58L-16 62', 'none', v('mum'), 6) : '') + '</g>';
      const A = [O[0] - 14, O[1] + 48];
      const ju = S.dar ? [[A[0], A[1]], [66, 122], [98, 168], [116, 220]] : [[A[0], A[1]], [150, 130], [250, 60], [300, 84]];
      const svc = K(-56, -100), raG = K(-54, -44);
      const jp = `M${P2(A)}C${P2([A[0] + 34, A[1] - 4])} ${P2(ju[1])} ${P2([(A[0] + svc[0]) / 2, (A[1] + svc[1]) / 2 - (S.dar ? 0 : 10)])}S${P2(S.dar ? [svc[0] - 6, svc[1] - 60] : [svc[0] - 34, svc[1] - 6])} ${P2(svc)}`;
      s += kap;
      const sv2 = `M${P2(svc)}L${P2(raG)}`;
      const ak = `M${P2(K(-56, -112))}L${P2(K(-56, 10))}`, ivc = `M${P2(K(-60, 0))}L${P2(K(-62, 122))}`;
      if (!pz) s += boru(jp, 15, 'ven');
      s += `<g transform="translate(${C[0]} ${C[1]}) rotate(${rot}) scale(${sc})">${boru(pz ? 'M-56 -100L-56 -30' : 'M-56 -100L-56 -30', 17, 'ven')}${boru('M-62 0L-64 118', 17, 'ven')}${buyukKalp(p.f)}</g>`;
      /* kabarcıklar */
      const gx = []; if (!pz) { const q0 = [(A[0] + svc[0]) / 2, (A[1] + svc[1]) / 2 - (S.dar ? 0 : 10)]; egri(A, [A[0] + 34, A[1] - 4], ju[1], q0, 12).forEach((q) => gx.push(q)); egri(q0, [2 * q0[0] - ju[1][0], 2 * q0[1] - ju[1][1]], S.dar ? [svc[0] - 6, svc[1] - 60] : [svc[0] - 34, svc[1] - 6], svc, 12).forEach((q) => gx.push(q)); }
      const ic = [K(-56, -60), K(-52, -16), K(-42, 24), K(-24, 54), K(0, 30), K(10, -10), K(18, -48), K(40, -78), K(74, -86)];
      const tam = gx.concat(ic), akk = (Y, n, hz, r, bas = 0, ek = () => '') => { let q = ''; for (let i = 0; i < n; i++) { const u = (t * hz + i / n) % 1; if (u < bas) continue; const c = S.boyunca(Y, u), rr = r + (i % 3) * 1.1; q += kabar(c[0], c[1], rr) + ek(c, i, u, rr); } return q; };
      const et = (x, y, yz, o) => S.t(x, y, yz, Object.assign({ c: 'b k' }, o));
      if (p.d === 'y') s += akk(tam, 15, 0.07, 4.6);
      if (p.d === 'k') { const giden = Math.min(1, t * 0.14); for (let i = 0; i < 9; i++) { const u = giden + (i / 9) * (1 - 0.1) * 0.9 + 0.1; if (u < 1) { const c = S.boyunca(tam, u); s += kabar(c[0], c[1], 4.6); } } }
      if (p.d === 'o') s += akk(tam, 13, 0.07, 2.6, 0, (c, i) => { let q = ''; for (let k = 0; k < 2; k++) { const w = (t * 0.8 + i * 0.3 + k * 0.5) % 1, an = i * 2.1 + k * 3; q += elp(c[0] + Math.cos(an) * (5 + 13 * w), c[1] + Math.sin(an) * (5 + 13 * w), 1.9, 1.9, VAR('accent'), 'none', 0, `opacity:${(1 - w).toFixed(2)}`); } return q; });
      if (p.d === 'p') { for (let i = 0; i < 13; i++) { const y = i < 7 ? [-76 + (i % 2) * 11, -34 + i * 7.5] : [-56 + (i - 7) * 7 + (i % 2) * 2, 36 + (i - 7) * 7.5 - (i % 2) * 8], c = K(y[0], y[1]); s += kabar(c[0], c[1] + 1.6 * Math.sin(t * 2 + i), 4.6 + (i % 3)); } s += S.akis([K(-10, 60), K(6, 20), K(18, -40), K(44, -80), K(76, -86)], t, { renk: v('ven-k'), n: 5, hiz: 0.3, r: 3.6 }); }
      if (p.d === 'a') {
        const kt = gx.concat([K(-56, -76), K(-55, -46)]), uc = K(-55, -44);
        s += S.cizgi(kt.slice(S.dar ? 8 : 10), { renk: v('kat-k'), w: 7 }) + S.cizgi(kt.slice(S.dar ? 8 : 10), { renk: v('kat'), w: 4.4 }) + elp(uc[0], uc[1], 4.4, 4.4, v('kat'), v('kat-k'));
        const gi = kt[S.dar ? 8 : 10], en = S.dar ? [gi[0] + 120, gi[1] - 70] : [gi[0] + 100, gi[1] - 72]; s += yol(`M${P2(gi)}C${P2([gi[0] + 4, gi[1] - 40])} ${P2([en[0] - 30, en[1]])} ${P2(en)}`, 'none', v('kat-k'), 7) + yol(`M${P2(gi)}C${P2([gi[0] + 4, gi[1] - 40])} ${P2([en[0] - 30, en[1]])} ${P2(en)}`, 'none', v('kat'), 4.4);
        const pi = 22 + 44 * yum((t % 6) / 5); s += grp(`translate(${P2(en)})`, dik(0, -4, 10, 8, 2, v('mtl'), v('mtl-k')) + dik(10, -13, 86, 26, 4, v('hava'), v('hava-k'), 1.8) + dik(12, -10, pi, 20, 2, v('ven'), 'none', 0) + [0, 1, 2, 3, 4].filter((i) => 18 + i * 9 < pi + 6).map((i) => kabar(18 + i * 9, -4 + (i % 2) * 6, 3.6)).join('') + dik(12 + pi, -11, 6, 22, 2, v('mtl-d'), v('mtl-k')) + yol(`M${18 + pi} 0H${112 + (pi - 22) * 0.6}`, 'none', v('mtl-k'), 5) + dik(110 + (pi - 22) * 0.6, -14, 6, 28, 3, v('mtl'), v('mtl-k')));
        const n = 14; for (let i = 0; i < n; i++) { const u = (t * 0.07 + i / n) % 1, son = gx.length / tam.length; if (i % 2 && u > 0.62) { const w = (u - 0.62) / 0.38, c = S.boyunca([...kt.slice(S.dar ? 8 : 10).reverse(), en], w); s += kabar(c[0], c[1], 3); } else { const c = S.boyunca(tam, u); s += kabar(c[0], c[1], 4.6); } }
        s += et(en[0] + 10, en[1] + 34, '50–60% recuperado (ex vivo)', { renk: 'ok' });
      }
      if (p.f && !pz && p.d !== 'k') { const Y = [K(-56, -50), K(-40, -18), K(10, -20), K(56, -24), K(66, 10), K(56, 50), K(38, 30), K(22, -20), K(-6, -62), K(8, -100), K(40, -106)]; s += akk(Y, 5, 0.1, 3.4) + et(...(S.dar ? [...K(44, -122), 'ictus, IM', { renk: 'crit' }] : [...K(70, -108), 'al cerebro: ictus · a las coronarias: IM', { renk: 'crit' }])) + et(...K(S.dar ? 52 : 96, S.dar ? -56 : -34), 'FOP', { renk: 'crit' }); }
      /* etiketler */
      if (!pz) {
        s += et(O[0] + (S.dar ? 66 : 84), O[1] - 24 + (S.dar ? 0 : 0), p.d === 'k' ? ['suero fisiológico y', 'cera de hueso'] : ['seno venoso', 'dural abierto'], { renk: p.d === 'k' ? 'ok' : 'crit' });
        if (p.d !== 'k') s += S.ok([[O[0] - 62, O[1] + 10], [O[0] - 30, O[1] + 42]].map((q) => [Math.max(6, q[0]), q[1]]), { renk: 'crit', w: 2.6 });
        const l = K(-96, -20), r = K(-70, 92); s += et(l[0] - 4, l[1], ['aurícula', 'derecha'], { a: 'end' }) + et(r[0] - 22, r[1], ['ventrículo', 'derecho'], { a: 'end' }) + (S.dar ? et(356, K(0, -56)[1], ['arteria', 'pulmonar'], { a: 'end' }) : et(...K(86, -80), 'arteria pulmonar'));
        if (!S.dar) s += et(svc[0] - 22, svc[1] + 30, 'VCS', { a: 'end' });
      } else {
        const q = K(-78, 30), z = K(84, -86); s += et(q[0], q[1] - 34, 'aire arriba, lejos del tracto de salida', { a: 'middle', renk: 'ok' }) + et(z[0] + (S.dar ? 0 : 8), z[1] + 34, ['arteria pulmonar', 'abierta'], { a: 'middle', renk: 'ok' });
        const b = S.dar ? [20, 180] : [250, 60]; s += S.t(b[0], b[1], ['lado derecho del paciente arriba,', 'cabeza a la derecha y abajo'], { c: 'k m' });
      }
      return s;
    },
    metin: (p) => ({ y: 'El aire entra por el seno abierto, atraviesa la aurícula y el ventrículo derechos y llega a la arteria pulmonar.', k: 'El campo se llena de suero fisiológico y se aplica cera al borde óseo: no entran burbujas nuevas.', o: 'Con O₂ inspirado al 100% el nitrógeno sale de la burbuja; el volumen del émbolo puede reducirse.', p: 'El Trendelenburg con el lado izquierdo abajo pretende alejar el aire del tracto de salida del ventrículo derecho.', a: 'El aire se aspira por el catéter venoso central; en un estudio ex vivo se recuperó el 50–60% del aire administrado.' }[p.d]) + ' ' + K8(1135) + (p.f ? ` El aire que pasa a la izquierda por el FOP puede causar ictus o infarto de miocardio. ${K8(1133)}` : '')
  });

  /* ---------- 5) boyun fleksiyonu ---------- */
  VIZ.kl32b_boyun = (el) => SEKIL.sahne(el, {
    baslik: 'Distancia mentón–tórax, tubo, lengua y médula en la flexión del cuello', vb: [660, 390], vbDar: [360, 676], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Sonda de ETE', liste: [{ d: 'y', ad: 'Sin sonda de ETE' }, { d: 'v', ad: 'Con sonda de ETE' }] },
    param: [{ id: 'f', ad: 'Flexión del cuello', min: 0, max: 100, adim: 5, deger: 25 }],
    ciz: (S, t, p) => {
      const u = p.f / 100, pr = p.d === 'v'; yaz(el, 'f', u < 0.15 ? 'neutra' : u > 0.8 ? 'excesiva' : u > 0.45 ? 'marcado' : 'leve');
      /* omurga: C7'den yukarı ileri kinematik; ön taraf solda */
      const N = 7, pt = [[262, 300]], yn = []; for (let i = 0; i < N; i++) { const a = ((10 - 7 * (i > 3 ? 1 : 0) + i * 1.5) * (1 - u) - u * (6 + i * 9.4)) * Math.PI / 180; yn.push(a); pt.push([pt[i][0] + 26 * Math.sin(a), pt[i][1] - 26 * Math.cos(a)]); }
      const al = pt.map((q, i) => { const a = yn[Math.min(i, N - 1)]; return [Math.cos(a), Math.sin(a)]; });
      const of = (d, bas = 0, son = N) => pt.slice(bas, son + 1).map((q, i) => [q[0] + al[i + bas][0] * d, q[1] + al[i + bas][1] * d]);
      const yu = (P) => { let d = `M${P2(P[0])}`; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)]; d += `C${P2([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${P2([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${P2(c)}`; } return d; };
      const top = pt[N], ha = yn[N - 1] * 0.9 + (-u * 12 * Math.PI) / 180, KF = (x, y) => [top[0] + x * Math.cos(ha) - y * Math.sin(ha), top[1] + x * Math.sin(ha) + y * Math.cos(ha)];
      const alt = (d, k) => [pt[0][0] + d, pt[0][1] + k], cene = KF(-116, 46), st = [122, 286], ara = Math.hypot(cene[0] + 2 - st[0], cene[1] + 13 - st[1]), sig = p.f <= 45;
      let s = '';
      /* yumuşak doku */
      const ars = of(58, 0, N).concat([KF(72, -30)]), on = [KF(-128, 40), KF(-112, 66), KF(-62, 68), [pt[2][0] - 84, pt[2][1] + 10], [150, 268], [104, 284]];
      s += yol(`${yu([[104, 384], [100, 320], ...on.slice().reverse()])}L${P2(KF(-122, -44))}L${P2(KF(70, -62))}${yu(ars.slice().reverse()).replace('M', 'L')}C350 320 356 350 356 384Z`, v('piel'), v('deri-k'), 2);
      /* dikensi çıkıntılar, kanal, omurilik */
      for (let i = 0; i < N; i++) { const m = [(pt[i][0] + pt[i + 1][0]) / 2, (pt[i][1] + pt[i + 1][1]) / 2], dg = (yn[i] * 180) / Math.PI; s += grp(`translate(${P2(m)}) rotate(${n1(dg)})`, yol('M30 -4L50 2L54 12L44 12L30 6Z', v('hueso'), v('kemik-k'), 1.4)); }
      const ko = of(22, 0, N).concat([KF(16, -16)]), son0 = [[pt[0][0] + 26, 384]];
      s += yol(yu(son0.concat(ko)), 'none', v('hava-k'), 20) + yol(yu(son0.concat(ko)), 'none', v('hava'), 17) + yol(yu(son0.concat(of(22 - 4 * u, 0, N), [KF(16, -16)])), 'none', v('sinir-k'), 12 - 2.4 * u) + yol(yu(son0.concat(of(22 - 4 * u, 0, N), [KF(16, -16)])), 'none', gergin(Math.max(0, u - 0.4) * 1.2), 9.5 - 2.4 * u);
      for (let i = -2; i < N; i++) { const a = i < 0 ? [pt[0][0] + 1 - i * 1.5, pt[0][1] - i * 27] : pt[i], b = i < 0 ? [a[0], a[1] - 27] : pt[i + 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dg = i < 0 ? 0 : (yn[i] * 180) / Math.PI; s += grp(`translate(${P2(m)}) rotate(${n1(dg)})`, dik(-15, -10.5, 29, 21, 4, v('hueso'), v('kemik-k'), 1.6) + dik(-13, 10.5, 25, 4.6, 2, v('hava'), v('hava-k'), 0.8)); }
      s += boru(yu([[pt[0][0] - 2, 384], ...of(-1, 0, N - 1)]), 7 - 3 * u, 'art') + S.akis([[pt[0][0] - 2, 384], ...of(-1, 0, N - 1)], t, { renk: v('art-k'), n: 6, hiz: 0.3 - 0.22 * u, r: 2.4 });
      /* özofagus ve prob */
      const oz = [[pt[0][0] - 24, 384], ...of(-25, 0, 5), KF(-30, 26)];
      s += yol(yu(oz.slice(0, 6)), 'none', v('kas-k'), pr ? 17 : 9) + yol(yu(oz.slice(0, 6)), 'none', v('músculo'), pr ? 14 : 6);
      /* hava yolu */
      const tk = [[pt[0][0] - 52, 384], [pt[0][0] - 50, 330], ...of(-49 - (pr ? 3 : 0), 0, 3)], ag = [KF(-36, 34), KF(-48, 8), KF(-84, -4), KF(-142, 8)];
      s += yol(yu(tk), 'none', v('hava-k'), 27) + yol(yu(tk), 'none', v('hava'), 23) + yol(yu(tk), 'none', v('hava-k'), 23, 'stroke-dasharray:2 8;stroke-linecap:butt;opacity:.6') + yol(yu([tk[tk.length - 1], KF(-40, 44), ...ag.slice(0, 2)]), 'none', v('hava'), 20);
      /* kafa tabanı, damak, mandibula */
      s += grp(`translate(${P2(top)}) rotate(${n1((ha * 180) / Math.PI)})`, yol('M-34 -34C-10 -28 4 -24 10 -12M30 -14C44 -20 60 -34 64 -52', 'none', v('kemik-k'), 15) + yol('M-34 -34C-10 -28 4 -24 10 -12M30 -14C44 -20 60 -34 64 -52', 'none', v('hueso'), 12)
        + yol('M-126 -14C-104 -22 -80 -20 -58 -14C-48 -10 -42 2 -38 12C-46 8 -54 2 -62 -4C-84 -10 -106 -8 -126 -2Z', v('hueso'), v('kemik-k'), 1.6) + yol('M-124 -4L-116 -4L-118 10L-123 10Z', '#fff', v('kemik-k'), 1.3));
      const sis = Math.max(0, u - 0.45) * 1.4 + (pr ? 0.2 * u : 0), dl = `color-mix(in srgb, ${v('ven-k')} ${Math.round(Math.min(1, sis) * 70)}%, ${v('lengua')})`, D = (x, y) => P2(KF(x, y));
      s += yol(`M${D(-104, 44)}C${D(-120, 30)} ${D(-116, 12 - 4 * sis)} ${D(-96, 8 - 6 * sis)}C${D(-74, 2 - 8 * sis)} ${D(-54 + 6 * sis, 14)} ${D(-50 + 8 * sis, 34)}C${D(-50 + 6 * sis, 52)} ${D(-58, 62)} ${D(-70, 58)}C${D(-84, 54)} ${D(-94, 52)} ${D(-104, 44)}Z`, dl, v('kas-k'), 2) + yol(`M${D(-98, 40)}C${D(-88, 24)} ${D(-72, 18)} ${D(-58, 26)}M${D(-92, 44)}C${D(-80, 34)} ${D(-68, 32)} ${D(-56, 40)}`, 'none', v('kas-k'), 1.2, 'opacity:.6');
      s += grp(`translate(${P2(top)}) rotate(${n1((ha * 180) / Math.PI)})`, yol('M-122 22C-112 18 -106 26 -108 38C-106 50 -112 58 -120 54C-130 48 -130 30 -122 22Z', v('hueso'), v('kemik-k'), 1.8) + yol('M-122 24L-115 22L-116 10L-121 10Z', '#fff', v('kemik-k'), 1.3) + elp(-62, 64, 7, 4, v('hueso'), v('kemik-k'), 1.3));
      /* endotrakeal tüp, aşırı bükülünce daralır */
      const et = [[pt[0][0] - 52, 372], [pt[0][0] - 50, 330], ...of(-49 - (pr ? 3 : 0), 0, 3), KF(-42, 40), KF(-46, 10), KF(-84, -1 - 4 * sis), KF(-150, 10)], dar = Math.max(0, (u - 0.5) * 2);
      s += yol(yu(et), 'none', v('ped-k'), 11) + yol(yu(et), 'none', v('tup'), 8) + elp(pt[0][0] - 51, 342, 11, 15, v('hava'), v('ped-k'), 1.4, 'opacity:.8');
      const bk = S.boyunca([KF(-42, 40), KF(-46, 10)], 0.6); if (dar > 0.1) { const k2 = [KF(-42, 34), KF(-45, 18), KF(-52, 7)]; s += yol(yu(k2), 'none', VAR('crit'), 11) + yol(yu(k2), 'none', v('tup'), 8 - 6 * dar) + halka(bk[0], bk[1], 12, t); }
      if (pr) { s += yol(yu(oz), 'none', v('mtl-k'), 11) + yol(yu(oz), 'none', v('sonda'), 8.5); const a = of(-34, 2, 4), g = a.map((q, i) => yol(`M${P2(q)}l-16 ${i * 2 - 2}`, 'none', VAR('crit'), 2 + 2 * u)); s += g.join(''); }
      /* sternum ve parmak ölçüsü */
      s += yol('M112 290C124 284 136 288 136 298L150 384L128 384L116 320C112 308 108 298 112 290Z', v('hueso'), v('kemik-k'), 1.8);
      const c2 = [cene[0] - 4, cene[1] + 14], s2 = [st[0], st[1] - 2], yy = [(s2[0] - c2[0]) / (ara || 1), (s2[1] - c2[1]) / (ara || 1)], rr = 12;
      [0, 1].forEach((i) => { const d = 13 + i * 24, q = [c2[0] + yy[0] * d, c2[1] + yy[1] * d]; s += elp(q[0] - (sig ? 0 : 2), q[1], rr + 3, rr, v('piel'), VAR(sig ? 'ok' : 'crit'), 2.6) + elp(q[0] - (sig ? 0 : 2), q[1], 5, 4.4, v('hueso'), v('kemik-k'), 1.2); });
      s += S.t(8, st[1] - 2, sig ? ['caben', 'dos dedos'] : ['no caben', 'dos dedos'], { c: 'b k', renk: sig ? 'ok' : 'crit' });
      s += S.t(160, 378, 'esternón', { a: 'start', c: 'k' }) + S.t(294, 372, 'médula', { c: 'k' }) + S.t(...KF(-92, S.dar ? 36 : 36), 'lengua', { c: 'b k', a: 'middle' });
      /* sağ panel: damar akımı ve dil */
      const b = u; let q = S.t(0, 34, 'Flujo en los vasos del cuello', { c: 'b k' });
      [['arteria', 'art', 62, [0, 220]], ['vena', 'ven', 112, [220, 0]]].forEach(([ad, tu, y, yo]) => { const k = 9 * b, d = (f) => `M0 ${y + f * 13}C70 ${y + f * 13} 80 ${y + f * (13 - k)} 110 ${y + f * (13 - k)}S150 ${y + f * 13} 220 ${y + f * 13}`; q += yol(`${d(-1)}L220 ${y + 13}C150 ${y + 13} 140 ${y + 13 - k} 110 ${y + 13 - k}S70 ${y + 13} 0 ${y + 13}Z`, v(tu), v(tu + '-k'), 2.4) + S.akis([[yo[0], y], [yo[1], y]], t, { renk: v(tu + '-k'), n: 7, hiz: 0.32 * (1 - 0.8 * b), r: 3.4 }) + S.t(226, y + 5, ad, { c: 'k' }); });
      const cz = (x, ad, deg, y, r) => S.t(0, y, ad, { c: 'k' }) + dik(0, y + 8, 220, 12, 6, VAR('line'), 'none', 0) + dik(0, y + 8, Math.max(8, 220 * deg), 12, 6, VAR(r(deg)), 'none', 0), rk = (d) => (d > 0.6 ? 'crit' : d > 0.35 ? 'warn' : 'ok');
      q += cz(0, 'obstrucción del tubo', dar, 162, rk) + cz(0, 'presión sobre la lengua y la laringe', Math.min(1, 0.6 * Math.max(0, u - 0.2) * 1.4 + (pr ? 0.18 + 0.2 * u : 0)), 206, rk) + cz(0, 'riesgo medular', u, 250, rk) + S.t(0, 296, 'relativo, esquemático', { c: 'k m' });
      return s + yan(S, 384, S.dar ? grp('translate(0 -18)', q) : q);
    },
    metin: (p) => (p.f <= 45 ? `En el esquema se conserva el espacio de dos dedos y el tubo está permeable. ${K8(1141)}` : `La flexión excesiva puede obstruir el tubo y comprimir la lengua ${K8(1141)}; puede alterarse el flujo arterial y venoso y lesionarse la médula ${K8(1133)}.`) + (p.d === 'v' ? ` La sonda de ETE queda entre la columna flexionada y la vía aérea; aumenta la presión sobre la lengua y la laringe. ${K8(1141)}` : '')
  });

  /* ---------- 6) robotik cerrahi ---------- */
  VIZ.kl32b_robotik = (el) => SEKIL.sahne(el, {
    baslik: 'Efecto del neumoperitoneo y del Trendelenburg pronunciado sobre el pulmón', vb: [660, 400], vbDar: [360, 704], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Etapa', liste: [{ d: 's', ad: 'Supino' }, { d: 'i', ad: '+ insuflación de CO₂' }, { d: 't', ad: '+ Trendelenburg pronunciado' }, { d: 'k', ad: '+ cinturón torácico' }] },
    ciz: (S, t, p) => {
      const a = { s: 0, i: 1, t: 2, k: 3 }[p.d], eg = a > 1, ne = Math.sin(t * 1.6), gog = [4, 3, 2, 0.6][a] * (0.5 + 0.5 * ne), k = [226, 208, 186, 182][a] + (0.5 + 0.5 * ne) * [8, 5, 4, 2][a];
      let b = dik(-4, 244, 372, 10, 4, v('ped'), v('ped-k')) + dik(0, 254, 364, 10, 3, v('mtl'), v('mtl-k')) + kesit({ id: 'rb', k, kAlt: 250 - a * 6, gog, kar: a ? 14 : 46, org: a ? 62 : 46, atel: [0.05, 0.35, 0.7, 0.8][a], kalp: 1, gaz: a > 0 });
      if (a) [[258, 4, 278, 92], [300, -6, 300, 96], [340, 6, 322, 92]].forEach(([x, y, X, Y], i) => { const sx = X + (x - X) * 1.28, sy = Y + (y - Y) * 1.28; b += yol(`M${n1(sx)} ${n1(sy)}L${X} ${Y}`, 'none', v('mtl-k'), 6) + yol(`M${n1(sx)} ${n1(sy)}L${X} ${Y}`, 'none', v('mtl'), 3.6) + yol(`M${X} ${Y}l-5 9M${X} ${Y}l5 9`, 'none', v('mtl-k'), 2.4) + grp(`translate(${n1(X + (x - X) * 0.82)} ${n1(Y + (y - Y) * 0.82)}) rotate(${(i - 1) * -12})`, dik(-7, -9, 14, 22, 4, v('ped'), v('ped-k'), 1.5)) + grp(`translate(${n1(sx)} ${n1(sy)}) rotate(${(i - 1) * 14})`, dik(-9, -34, 18, 40, 6, v('brazo'), v('mtl-k'), 1.8) + elp(0, -34, 11, 11, v('mtl'), v('mtl-k'), 1.8)); });
      if (a === 3) b += yol('M112 51L148 45L152 242L108 242Z', VAR('c-clin'), VAR('c-clin'), 1.4, 'fill-opacity:.35') + yol('M112 51L148 45', 'none', VAR('c-clin'), 7);
      const C = [S.dar ? 180 : 196, eg ? 206 : 214];
      let s = dik(C[0] - 70, 366, 140, 14, 6, v('mtl-d'), v('mtl-k')) + dik(C[0] - 18, 250, 36, 118, 4, v('mtl'), v('mtl-k')) + dik(C[0] - 11, 290, 22, 78, 2, v('mtl-d'), 'none', 0);
      s += grp(`translate(${C[0]} ${C[1]}) rotate(${eg ? -35 : 0}) scale(${eg ? 0.74 : 0.8}) translate(-180 -145)`, b);
      if (eg) s += S.cizgi([[C[0] - 140, 346], [C[0] + 130, 346]], { renk: 'muted', w: 1.4, kesik: true }) + S.t(C[0] + 60, 338, '30–45°', { c: 'b', renk: 'accent' });
      s += S.t(S.dar ? 6 : 10, eg ? 372 : 80, 'cabecera', { c: 'k m' }) + S.ok(eg ? [ [S.dar ? 40 : 46, 356], [S.dar ? 26 : 32, 334]] : [[84, 75], [56, 75]].map((q) => [q[0] + 4, q[1] + 18]), { renk: 'muted', w: 1.8 });
      if (a) s += S.t(S.dar ? 352 : 384, eg ? 290 : 80, 'CO₂', { a: 'end', c: 'b k', renk: 'basic' }) + S.cizgi(eg ? [ [S.dar ? 326 : 356, 278], [S.dar ? 286 : 300, 150]] : [ [S.dar ? 318 : 350, 84], [S.dar ? 276 : 292, 122]], { renk: 'basic', w: 1.2 });
      if (a) { const L = S.dar ? [12, 14] : [12, 14]; s += grp(`translate(${L[0]} ${L[1]})`, yol('M7 12V7a6 6 0 0 1 12 0V12', 'none', VAR('warn'), 3) + dik(3, 12, 20, 15, 3, VAR('warn'), 'none', 0) + elp(13, 19, 2.4, 2.4, VAR('paper'), 'none', 0)) + S.t(L[0] + 30, L[1] + 14, ['el acceso a las vías', 'y los monitores es limitado'], { c: 'b k', renk: 'warn' }); }
      /* FRK: spirometre çanı */
      const f = [1, 0.68, 0.42, 0.36][a], y1 = 262, yh = 170 * f;
      let q = S.t(52, 30, 'CRF', { a: 'middle', c: 'b' }) + dik(14, 86, 76, 190, 6, v('su'), v('hava-k'), 2) + yol(`M22 ${y1}V${n1(y1 - yh - 6)}Q22 ${n1(y1 - yh - 16)} 32 ${n1(y1 - yh - 16)}H72Q82 ${n1(y1 - yh - 16)} 82 ${n1(y1 - yh - 6)}V${y1}`, v('hava'), v('mtl-k'), 3) + yol(`M52 ${n1(y1 - yh - 16)}V52`, 'none', v('mtl-k'), 2) + S.cizgi([[8, y1 - 186], [100, y1 - 186]], { renk: 'muted', w: 1.2, kesik: true }) + S.t(52, 300, ['basal', '↓', '↓↓', '↓↓'][a], { a: 'middle', c: 'b k', renk: a ? 'crit' : 'muted' }) + S.t(52, 318, 'sin escala', { a: 'middle', c: 'k m' });
      const x = 176, yb = 130, U = (z) => (z - 80) / 90;
      q += S.t(x, 30, ['Presiones pico', 'y meseta'], { a: 'middle', c: 'b k' }) + kadran(S, x, yb, 56, a < 1 ? U(100) : a === 1 ? U(108) : U(118) + 0.03 * ne, { bant: a > 1 ? [U(100), U(150)] : null }) + S.t(x, yb + 40, 'relativo', { a: 'middle', c: 'k m' }) + S.t(x, 216, ['basal = 100', '↑', 'hasta 50% ↑', 'hasta 50% ↑'][a], { a: 'middle', c: 'b k', renk: a ? 'crit' : 'muted' });
      if (a) q += S.t(118, 250, ['Carga de CO₂: se necesita', 'ventilación minuto ↑'], { c: 'k' });
      if (a === 1) q += S.t(118, 294, ['el efecto hemodinámico:', 'la mayor parte surge aquí'], { c: 'b k', renk: 'clin' });
      if (a === 3) q += S.t(118, 294, ['pared torácica', 'se expande menos'], { c: 'b k', renk: 'clin' });
      return s + yan(S, 376, q);
    },
    metin: (p) => ({ s: `Inicio: diafragma abajo, pulmón abierto. Coloque las vías, las almohadillas y los monitores antes de acoplar el robot. ${K8(1135)}`, i: `El dióxido de carbono empuja el diafragma hacia arriba; la capacidad residual funcional (CRF) disminuye. La mayor parte del cambio hemodinámico también procede de la insuflación. ${K8(1136)}`, t: `La inclinación pronunciada desplaza el contenido abdominal contra el tórax; la CRF baja aún más y las presiones pico y meseta aumentan hasta un 50%. ${K8(1136)}`, k: `La sujeción del tórax limita el movimiento de la pared torácica y puede empeorar la pérdida de CRF. ${K8(1136)}` }[p.d])
  });

  /* ---------- 7) dava verileri ---------- */
  VIZ.kl32b_dava = (el) => SEKIL.sahne(el, {
    baslik: 'Distribución de las reclamaciones por lesión nerviosa según el nervio', vb: [660, 360], vbDar: [360, 400],
    secenek: { id: 'd', ad: 'Datos', liste: [{ d: 'z', ad: 'A lo largo del tiempo' }, { d: 'b', ad: 'Toda la base de datos' }, { d: 'u', ad: 'Serie universitaria' }] },
    ciz: (S, t, p) => {
      let s = ''; const dr = S.dar;
      if (p.d === 'z') {
        const X = dr ? [58, 140, 218] : [110, 290, 450], Y = (q) => 302 - (q / 40) * 262;
        [0, 10, 20, 30, 40].forEach((q) => { s += `<line x1="${X[0] - 14}" x2="${X[2] + 6}" y1="${Y(q)}" y2="${Y(q)}" class="sk-izgara"/>` + S.t(X[0] - 20, Y(q) + 5, q + '\x25', { a: 'end', c: 'k m' }); });
        const dn = dr ? [['1980–', '1984'], ['Años 1990'], ['1990–', '2010']] : [['1980–1984'], ['Años 1990'], ['1990–2010']]; X.forEach((x, i) => { s += S.t(x, 324, dn[i], { a: 'middle', c: 'b k' }); });
        const ser = [['Médula', [8, 27, 25], 'crit', 25], ['Plexo braquial', [null, null, 19], 'basic', 20.6], [dr ? 'Raíz lumbosacra' : 'Raíz lumbosacra', [null, null, 18], 'muted', 17.4], ['Ulnar', [37, 17, 14], 'accent', 13.6], [dr ? 'Ciático/peroneo' : 'Ciático y peroneo', [null, null, 7], 'muted', 7]];
        ser.forEach(([ad, d, r, ly]) => {
          if (d[0] != null) s += S.cizgi([[X[0], Y(d[0])], [X[1], Y(d[1])]], { renk: r, w: 4 });
          d.forEach((q, i) => { if (q == null) return; s += S.daire(X[i], Y(q), 6.5, { dolgu: r, renk: 'paper', w: 2 }); if (i < 2) s += S.t(X[i], Y(q) - 12, q + '\x25', { a: 'middle', c: 'b', renk: r }); });
          s += S.cizgi([[X[2] + 8, Y(d[2])], [X[2] + 14, Y(ly)]], { renk: r, w: 1.2 }) + S.t(X[2] + 17, Y(ly) + 5, dr ? `${d[2]}% ${ad}` : `${d[2]}% ${ad}`, { c: 'b k', renk: r === 'muted' ? 'ink' : r });
        });
        if (dr) s = s.replace(/Brakiyal pleksus/, 'Plexo br.').replace(/Lumbosakral kök/, 'Raíz L/S').replace(/Siyatik\/peroneal/, 'Ciático, per.');
      } else if (p.d === 'b') {
        const x0 = dr ? 20 : 170, w = dr ? 270 : 400; [['Ulnar', 28, 'accent'], ['Plexo braquial', 20, 'basic'], ['Raíz lumbosacra', 16, 'muted'], ['Médula', 13, 'crit']].forEach(([ad, q, r], i) => { const y = dr ? 44 + i * 82 : 50 + i * 68; s += S.t(dr ? x0 : x0 - 14, dr ? y - 8 : y + 23, ad, { a: dr ? undefined : 'end', c: 'b' }) + sini(`M${x0 + 4} ${y + 17}H${n1(x0 + (w * q) / 28)}`, 20, VAR(r === 'basic' ? 'c-basic' : r)) + S.t(x0 + (w * q) / 28 + 18, y + 23, q + '\x25', { c: 'b' }); });
      } else {
        const N = [[67, 'crit', 'Sensitivas 60%'], [27, 'accent', 'Sensitivas + motoras 24%'], [16, 'basic', 'Motoras puras 14%'], [2, 'muted', 'Proporción sin explicar']], ko = dr ? 14 : 16, ad = dr ? 23 : 24, x0 = dr ? 30 : 30, y0 = 60; let n = 0;
        s += S.t(x0 - 10, 28, '112 lesiones (distribución aproximada)', { c: 'b k' });
        N.forEach(([c, r]) => { for (let i = 0; i < c; i++, n++) { const x = x0 + (n % ko) * ad, y = y0 + Math.floor(n / ko) * (dr ? 25 : 30), R = VAR(r === 'basic' ? 'c-basic' : r); s += elp(x, y, 9, 9, R, 'none', 0, 'opacity:.28') + elp(x, y, 9, 9, 'none', R, 2) + elp(x - 3, y - 2, 2.2, 2.2, R, 'none', 0) + elp(x + 3, y - 2, 2.2, 2.2, R, 'none', 0) + elp(x, y + 3.6, 2.2, 2.2, R, 'none', 0); } });
        N.forEach(([c, r, yz], i) => { const x = dr ? 24 : 440, y = dr ? 290 + i * 26 : 90 + i * 44; s += elp(x, y - 5, 8, 8, VAR(r === 'basic' ? 'c-basic' : r), 'none', 0) + S.t(x + 18, y, yz, { c: 'b k' }); });
      }
      return s;
    },
    metin: (p) => ({ z: `La proporción de reclamaciones por lesión del nervio ulnar bajó del 37% al 17%, mientras que la de lesiones medulares subió del 8% al 27%. ${K8(1136)} La tercera columna es un periodo distinto que se solapa con la década de 1990 (Tabla 34.1), por eso no se une con una línea. ${K8(1138)}`, b: `En toda la base de datos, el nervio ulnar ocupa el primer lugar (28%); le siguen el plexo braquial, la raíz lumbosacra y la médula. ${K8(1136)}`, u: `En un solo centro, 112 lesiones en 380.680 pacientes: la mayoría solo sensitivas. Los porcentajes suman 98%. Los iconos se calculan aproximadamente a partir de las proporciones. ${K8(1136)}` }[p.d])
  });

  /* ---------- 8) sinirin yapısı ve yaralanma ---------- */
  const FAS = [[-56, -26, 25, 10], [4, -38, 29, 13], [60, -18, 23, 9], [-38, 32, 27, 11], [22, 24, 30, 13], [68, 34, 17, 6]];
  const fasAks = (n, r, j) => { const z = []; for (let i = 0; i < n; i++) { const q = Math.sqrt((i + 0.5) / n) * r * 0.8, a = i * 2.4 + j; z.push([q * Math.cos(a), q * Math.sin(a), 3.6 + ((i * 7 + j) % 4) * 0.5]); } return z; };
  /* enine kesit, merkez 0,0; o: ez (ezilme 0–1), ger, sec (vurgulanan parça), kes (kesilen fasikül sayısı), tik */
  function sinirKesit(o = {}) {
    const ez = o.ez || 0, ger = o.ger || 0, kes = o.kes || 0, sx = 1 + 0.12 * ez - 0.16 * ger, sy = 1 - 0.46 * ez - 0.16 * ger, dp = (ad) => (o.tik ? ` data-parca="${ad}" style="cursor:pointer"` : ''), V = (ad) => o.sec === ad, dg = Math.max(ez, ger * 0.55);
    let s = elp(0, 0, 100, 76, v('epi'), v('epi-k'), 2.4);
    for (let i = 0; i < 26; i++) s += elp(((i * 53) % 170) - 85, ((i * 31) % 120) - 60, 5, 2.4, 'none', v('epi-k'), 0.8, 'opacity:.35');
    s = `<clipPath id="kl32b-ep${o.id || ''}"><ellipse cx="0" cy="0" rx="99" ry="75"/></clipPath><g clip-path="url(#kl32b-ep${o.id || ''})">${s}</g>` + elp(0, 0, 100, 76, 'none', v('epi-k'), 2.4);
    FAS.forEach(([x, y, r, n], j) => {
      const k = j < kes;
      s += `<g${dp('perinoryum')}>` + elp(x, y, r + 3, r + 3, V('perinoryum') ? VAR('accent') : v('peri'), v('peri-k'), 1.6) + '</g>' + `<g${dp('endonoryum')}>` + elp(x, y, r - 1, r - 1, V('endonoryum') ? VAR('accent-soft') : k ? VAR('crit-soft') : v('endo'), k ? VAR('crit') : 'none', 1.4) + '</g>';
      fasAks(n, r, j).forEach(([a, b, q]) => { const yas = ez > 0.3 ? 1.35 * ez : 0; s += `<g${dp('miyelin')}>` + elp(x + a, y + b, q + 1.4, (q + 1.4) * (1 - 0.15 * yas), V('miyelin') ? VAR('accent') : v('mye'), v('mye-k'), 1.1, k ? 'opacity:.35' : '') + '</g>' + `<g${dp('akson')}>` + elp(x + a, y + b, q * 0.5, q * 0.5 * (1 - 0.3 * yas), V('akson') ? VAR('crit') : v('aks'), 'none', 0, k ? 'opacity:.3' : '') + '</g>'; });
      if (k) s += yol(`M${x - r} ${y + r * 0.5}L${x + r} ${y - r * 0.5}`, 'none', VAR('crit'), 3.4);
      s += `<g${dp('vasa')}>` + elp(x + r * 0.46, y - r * 0.5, 3.4 * (1 - 0.6 * dg), 3.4 * (1 - 0.6 * dg), v('art'), v('art-k'), 1.2) + '</g>';
    });
    [[-18, -4, 6], [34, -6, 5], [-74, 8, 5], [-8, 62, 5.5], [44, 56, 4.5], [-28, -60, 5]].forEach(([x, y, r], i) => { const q = r * (1 - 0.66 * dg); s += `<g${dp('vasa')}>` + elp(x, y, q + 2.4, q + 2.4, V('vasa') ? VAR('accent') : v(i % 3 === 2 ? 'ven' : 'art'), v(i % 3 === 2 ? 'ven-k' : 'art-k'), 1.6) + elp(x, y, q * 0.55, q * 0.55, v(i % 3 === 2 ? 'ven-k' : 'art-k'), 'none', 0) + '</g>'; });
    return `<g transform="scale(${sx.toFixed(3)} ${sy.toFixed(3)})">${s}</g>`;
  }
  const PARCA = { perinoryum: ['Perineuro', 'La vaina que rodea cada fascículo.'], endonoryum: ['Endoneuro', 'El tejido que rodea los axones dentro de un fascículo.'], miyelin: ['Mielina', 'La vaina que forma la célula de Schwann; la compresión puede aplastarla directamente.'], akson: ['Axón', 'La fibra que transporta la señal.'], vasa: ['Vasa nervorum', 'Los vasos que nutren el nervio; si se ocluyen, se produce isquemia.'] };
  VIZ.kl32b_mekanizma = (el) => {
    let sec = '';
    const dok = (e) => { const g = e.target.closest('[data-parca]'); if (!g) return; sec = sec === g.dataset.parca ? '' : g.dataset.parca; const b = el.querySelector('[data-s][aria-pressed="true"]'); if (b) b.click(); };
    el.addEventListener('pointerdown', dok);
    const dur = SEKIL.sahne(el, {
      baslik: 'Estructura del nervio periférico y mecanismos de lesión', vb: [660, 330], vbDar: [360, 590], hareket: true, sure: 60,
      secenek: { id: 'd', ad: 'Mecanismo', liste: [{ d: 's', ad: 'Intacto' }, { d: 'g', ad: 'Estiramiento' }, { d: 'b', ad: 'Compresión' }, { d: 'k', ad: 'Sección parcial' }, { d: 't', ad: 'Sección completa' }] },
      ciz: (S, t, p) => {
        const u = yum(zam(t) / 1.4), ger = p.d === 'g' ? u : 0, ez = p.d === 'b' ? u : 0, kes = p.d === 'k' ? 2 : p.d === 't' ? 5 : 0, Y = 164, pin = (x) => 1 - 0.62 * ez * Math.exp(-Math.pow((x - 180) / 42, 2)), dl = 5 * (1 - ger), yk = 1 - 0.3 * ger;
        const yf = (x, o) => Y + o * yk * pin(x) + dl * Math.sin(x / 19), bosX = p.d === 't' ? 15 * u : 0, hat = (o, a = 8, b = 352) => { const z = []; for (let x = a; x <= b; x += 6) z.push([x, yf(x, o)]); return z; };
        let s = '';
        const parca = (x0, x1) => { const a = hat(-64, x0, x1), b = hat(64, x0, x1).reverse(); return yol(S.d(a.concat(b)) + 'Z', v('epi'), v('epi-k'), 2) + yol(S.d(hat(-56, x0, x1).concat(hat(56, x0, x1).reverse())) + 'Z', v('peri'), v('peri-k'), 1.6) + yol(S.d(hat(-50, x0, x1).concat(hat(50, x0, x1).reverse())) + 'Z', v('endo'), 'none', 0); };
        s += p.d === 't' ? parca(8, 180 - bosX) + parca(180 + bosX, 352) : parca(8, 352);
        [-40, -20, 0, 20, 40].forEach((o, j) => {
          const kop = j < kes, seg = 50 + 22 * ger, kal = (11 - 2.4 * ger);
          const ciz1 = (a, b) => { if (b - a < 6) return ''; let q = yol(S.d(hat(o, a, b)), 'none', v('aks'), 3.4 - ger); for (let x = -30 + j * 11; x < 360; x += seg) { const m = Math.max(a, x), n = Math.min(b, x + seg - 7); if (n - m > 12) q += yol(S.d(hat(o, m, n)), 'none', v('mye-k'), kal * pin((m + n) / 2) + 2.4) + yol(S.d(hat(o, m, n)), 'none', v('mye'), kal * pin((m + n) / 2)) + yol(S.d(hat(o, m, n)), 'none', v('aks'), 2.6 - 0.8 * ger); } return q; };
          const bo = 14 * u; s += kop ? ciz1(8, 180 - bo) + ciz1(180 + bo, 352) : ciz1(8, 352);
          const tik = (ez > 0.6 && j % 2 === 0), hz = ger ? 0.16 : 0.4, L = hat(o), q = ((t * hz + j * 0.13) % 1);
          const c = S.boyunca(L, q); if (!((kop || tik) && c[0] > 168 - (kop ? 8 : 0))) s += elp(c[0], c[1], 6.4, 6.4, VAR('accent'), VAR('paper'), 1.8);
          if (kop) s += yol(`M${180 - bo} ${n1(yf(180, o) - 6)}l4 5l-4 5M${180 + bo} ${n1(yf(180, o) - 6)}l-4 5l4 5`, 'none', VAR('crit'), 2);
        });
        /* vasa nervorum */
        const dm = (a, b, w) => boru(S.d(hat(-78, a, b)), w, 'art'), dw = 9 * (1 - 0.5 * ger);
        if (p.d === 't') s += dm(8, 180 - bosX, dw) + dm(180 + bosX, 352, dw);
        else if (ez) { s += dm(8, 150, dw) + dm(212, 352, dw * (1 - 0.45 * ez)) + yol(S.d(hat(-78, 146, 216)), 'none', v('art-k'), 12 - 8.6 * ez) + yol(S.d(hat(-78, 146, 216)), 'none', v('art'), 9 - 8 * ez); } else s += dm(8, 352, dw);
        [70, 130, 240, 300].forEach((x) => { s += yol(`M${x} ${n1(yf(x, -78))}Q${x + 8} ${n1(yf(x, -66))} ${x + 4} ${n1(yf(x, -50))}`, 'none', v('art-k'), 3 * (1 - 0.5 * Math.max(ger, ez))); });
        s += S.akis(hat(-78, 8, p.d === 't' ? 165 : ez > 0.6 ? 140 : 352), t, { renk: v('art-k'), n: p.d === 't' || ez > 0.6 ? 2 : 5, hiz: ger ? 0.1 : ez > 0.6 ? 0.05 : 0.25, r: 2.6 });
        if (ez) { const a = 22 * (1 - ez); s += dik(134, 34 - a, 92, 50 + 22 * ez, 7, v('mtl'), v('mtl-k'), 2) + dik(134, 222 - 34 * ez + a, 92, 46, 7, v('mtl'), v('mtl-k'), 2) + S.ok([[180, 40], [180, 92]], { renk: 'crit', w: 3 }) + S.ok([[180, 254], [180, 208]], { renk: 'crit', w: 3 }); }
        if (ger) s += S.ok([[126, 262], [26, 262]], { renk: 'crit', w: 3.4 }) + S.ok([[234, 262], [334, 262]], { renk: 'crit', w: 3.4 }) + S.t(180, 267, 'estiramiento', { a: 'middle', c: 'b k', renk: 'crit' });
        s += S.t(8, 26, 'Corte longitudinal', { c: 'b' }) + S.t(8, 46, 'vasa nervorum arriba', { c: 'k m' });
        s += S.t(180, 300, { s: 'la conducción va de izquierda a derecha', g: 'la conducción se enlentece, el vaso se estrecha', b: 'la mielina se aplasta, el vaso se ocluye', k: 'la conducción se detiene en las fibras seccionadas', t: 'la conducción se detiene por completo' }[p.d], { a: 'middle', c: 'b k', renk: p.d === 's' ? 'ok' : 'crit' });
        let q = S.t(0, 26, 'Corte transversal', { c: 'b' }) + grp('translate(122 148)', sinirKesit({ ez, ger, kes: kes ? (kes > 2 ? 6 : 2) : 0, sec, tik: true }));
        q += S.t(122, 262, sec ? PARCA[sec][0] : 'toque las partes', { a: 'middle', c: 'b k', renk: 'accent' });
        return s + yan(S, 316, q, 404);
      },
      metin: (p) => (sec ? `<b>${PARCA[sec][0]}.</b> ${PARCA[sec][1]} ` : '') + ({ s: 'Los axones están rodeados por el endoneuro y los fascículos por el perineuro; la sangre llega por los vasa nervorum.', g: 'Un nervio estirado se alarga; el esquema muestra el estiramiento de las fibras.', b: 'La compresión aplasta directamente el nervio o la mielina, u ocluye el vaso y produce isquemia.', k: 'En la sección parcial, una parte de las fibras permanece intacta.', t: 'En la sección completa se pierde la continuidad de todas las fibras.' }[p.d]) + ` ${K8(1136)}`
    });
    return () => { dur(); el.removeEventListener('pointerdown', dok); };
  };

  /* ---------- 9) pozisyonu düzeltmek ---------- */
  const BOLGE = {
    omuz: ['Hombro', 'plexo braquial', 'ger', ['Cuando el brazo supera los 90°, el plexo braquial se estira alrededor de la cabeza del húmero.', 'En el paciente en supino la abducción se limita a 90°; el estiramiento disminuye.'], '1137–1138'],
    on: ['Antebrazo', 'nervio ulnar', 'ez', ['En pronación, el surco ulnar descansa sobre el reposabrazos.', 'Con el antebrazo en supinación o en posición neutra, el surco postcondíleo queda alejado del reposabrazos.'], '1137–1138'],
    dirsek: ['Codo', 'nervio mediano', 'ger', ['Extender el codo más allá de su rango cómodo estira el nervio mediano.', 'El codo se mantiene dentro del rango que era cómodo en la exploración preoperatoria.'], 1137],
    spiral: ['Surco espiral', 'nervio radial', 'ez', ['Un borde duro comprime el nervio radial en el surco espiral del húmero.', 'El brazo está lejos del borde duro y acolchado; no hay presión prolongada.'], 1137],
    kalca: ['Cadera–rodilla', 'nervio ciático', 'ger', ['Con la cadera muy flexionada y la rodilla extendida, se estiran los isquiotibiales y el nervio ciático.', 'Al flexionar la rodilla, el estiramiento disminuye; valore el ángulo de la cadera junto con el de la rodilla.'], '1137–1139'],
    fibula: ['Cabeza del peroné', 'nervio peroneo', 'ez', ['Un soporte duro presiona el nervio peroneo en la cabeza del peroné.', 'El soporte está lejos; el acolchado especial evita el contacto con la superficie dura.'], 1137],
    omuzluk: ['Hombrera', 'plexo braquial', 'ez', ['En Trendelenburg pronunciado, el peso del cuerpo recae sobre la hombrera; el plexo puede comprimirse o estirarse.', 'En lugar de una hombrera, un colchón antideslizante sujeta al paciente.'], '1137–1138']
  };
  const sertKenar = (x, y, w, h) => dik(x, y, w, h, 4, v('mtl'), v('mtl-k'), 2) + dik(x + w * 0.2, y + 4, w * 0.18, h - 8, 2, 'rgba(255,255,255,.35)', 'none', 0);
  const YERCIZ = {
    omuz: (S, t, u) => { const a = 118 - 54 * u, gr = Math.max(0, Math.min(1, (a - 76) / 34)), O = omuz(S, { a, tahta: true, g: gr }), P = O.P; let s = O.s; s += S.cizgi([[P[0] - 8, P[1]], [4, P[1]]], { renk: 'ok', w: 2.4, kesik: true }) + S.t(6, P[1] - 8, '90°', { c: 'b', renk: 'ok' }); return [s, O.g]; },
    on: (S, t, u) => {
      const f = -62 + 74 * u, r = (f * Math.PI) / 180, ex = Math.hypot(92 * Math.sin(r), 62 * Math.cos(r)), cy = 268 - ex, b = Math.max(0, 1 - u * 1.7);
      let k = elp(0, 0, 92, 62, v('piel'), v('deri-k'), 2.4) + elp(0, 0, 84, 54, v('yag'), 'none', 0) + yol('M-58 -18C-40 -50 40 -52 62 -20C66 0 50 14 34 10L-34 8C-50 10 -62 0 -58 -18Z', v('músculo'), v('kas-k'), 1.4) + yol('M-40 -36C-20 -20 10 -24 30 -40M-8 -46C0 -30 20 -20 44 -22', 'none', v('kas-k'), 1.2, 'opacity:.6');
      k += yol('M-64 -6C-58 -18 -44 -16 -32 -10C-14 -4 14 -6 30 -12C46 -16 60 -8 58 4C54 16 40 16 28 16C10 20 -10 18 -24 14C-36 12 -44 16 -54 12C-64 8 -68 0 -64 -6Z', v('hueso'), v('kemik-k'), 2) + yol('M-18 24C-4 18 14 18 24 24C30 36 22 48 2 50C-16 48 -24 36 -18 24Z', v('hueso'), v('kemik-k'), 2);
      k += elp(-18, -30, 6, 6, v('art'), v('art-k'), 1.6) + elp(-32, -26, 5, 5, v('sinir'), v('sinir-k'), 1.6) + yol('M-46 20C-40 34 -30 38 -16 36', 'none', v('epi-k'), 2.4) + elp(-36, 23, 8 + 2 * b, 8 - 3 * b, gergin(b), v('sinir-k'), 2);
      let s = dik(14, 268, 332, 22, 8, v('ped'), v('ped-k'), 2) + dik(14, 290, 332, 12, 4, v('mtl'), v('mtl-k'), 2) + grp(`translate(180 ${n1(cy)}) rotate(${n1(f)})`, k);
      const ns = [180 - 36 * Math.cos(r) - 23 * Math.sin(r), cy - 36 * Math.sin(r) + 23 * Math.cos(r)]; if (b > 0.1) s += halka(ns[0], ns[1], 15, t) + S.ok([[ns[0], 318], [ns[0], 274]], { renk: 'crit', w: 3 });
      return [s + S.t(14, 326, 'reposabrazos', { c: 'k m' }) + S.t(14, 28, 'corte transversal a la altura del codo', { c: 'k m' }) + S.cizgi([[ns[0] - 8, ns[1] - 4], [64, 70]], { renk: 'accent', w: 1.2 }) + S.t(14, 62, 'nervio ulnar', { c: 'b k', renk: 'accent' }), b];
    },
    dirsek: (S, t, u) => {
      const E = [186, 168], a = (188 - 36 * u) * Math.PI / 180, d = [Math.sin(a - Math.PI) * -1, 0]; const yo = [-Math.sin(Math.PI - a), Math.cos(Math.PI - a)], n = [-yo[1], yo[0]], g = 1 - u;
      const q = (l, e) => [E[0] + yo[0] * l + n[0] * e, E[1] + yo[1] * l + n[1] * e]; let s = '';
      s += S.cizgi([[190, 4], E, q(176, 0)], { renk: v('deri-k'), w: 78 }) + S.cizgi([[190, 4], E, q(176, 0)], { renk: v('piel'), w: 74 });
      s += yol(`M168 6C146 60 152 110 168 140L178 20Z`, v('músculo'), v('kas-k'), 1.4) + yol('M206 10C224 60 220 120 206 150L200 20Z', v('músculo'), v('kas-k'), 1.4);
      s += kem(`M190 0L187 146`, 19) + elp(186, 162, 19, 17, v('hueso'), v('kemik-k'), 1.8) + kem(`M${P2(q(22, 10))}L${P2(q(180, 11))}`, 12) + kem(`M${P2(q(16, -12))}L${P2(q(180, -9))}`, 12) + yol(`M${P2(q(26, -20))}C${P2(q(4, -34))} ${P2(q(-16, -32))} ${P2(q(-18, -22))}C${P2(q(-8, -16))} ${P2(q(6, -20))} ${P2(q(18, -8))}Z`, v('hueso'), v('kemik-k'), 1.8);
      s += sini(`M160 0C154 60 156 110 ${P2([E[0] - 27 + 3 * g, E[1] - 12])}S${P2(q(50, 24))} ${P2(q(176, 22))}`, 7 - 2.6 * g, gergin(g * 0.9));
      s += S.cizgi([E, [E[0] - 3, E[1] + 170]], { renk: 'muted', w: 1.4, kesik: true }); if (g > 0.2) s += S.ok([[92, 120], [122, 138]], { renk: 'crit', w: 2.8 }) + S.t(10, 112, ['nervio', 'estirado'], { c: 'b k', renk: 'crit' }); return [s + S.t(240, 60, 'húmero', { c: 'k' }) + S.t(10, 34, 'nervio mediano', { c: 'b k', renk: 'accent' }) + S.cizgi([[100, 34], [152, 44]], { renk: 'accent', w: 1.2 }), g];
    },
    spiral: (S, t, u) => {
      const b = Math.max(0, 1 - u * 1.5), x = 226 + 60 * u; let s = S.cizgi([[170, -10], [170, 360]], { renk: v('deri-k'), w: 112 }) + S.cizgi([[170, -10], [170, 360]], { renk: v('piel'), w: 108 }) + yol('M126 10C112 90 116 200 138 290L152 290L150 20Z', v('músculo'), v('kas-k'), 1.6) + yol('M214 20C228 110 224 220 204 300L190 290L190 30Z', v('músculo'), v('kas-k'), 1.6);
      s += `<g style="opacity:.35">${sini('M150 70C160 92 176 108 190 130', 7, v('sinir'))}</g>`;
      s += yol('M152 -6L156 250C150 284 130 300 126 322C134 344 206 344 214 322C210 300 192 284 188 250L190 -6Z', v('hueso'), v('kemik-k'), 2.4) + yol('M162 20L164 240', 'none', 'rgba(255,255,255,.4)', 5) + yol('M152 88C166 104 180 124 190 150', 'none', v('kemik-k'), 9, 'opacity:.35');
      s += sini(`M130 0C134 40 142 72 156 94C172 114 184 132 ${n1(197 - 4 * b)} 158C206 190 212 240 206 350`, 7 - 2.4 * b, gergin(b));
      if (u > 0.35) s += dik(x - 22, 96, 24, 130, 10, v('ped'), v('ped-k'), 2); s += sertKenar(x + 2, 84, 34, 154); if (b > 0.1) s += halka(200, 160, 15, t) + S.ok([[300, 162], [268, 162]], { renk: 'crit', w: 3.4 });
      return [s + S.t(x + 20, 262, 'borde duro', { a: 'middle', c: 'k' }) + S.t(10, 60, ['nervio', 'radial'], { c: 'b k', renk: 'accent' }) + S.cizgi([[60, 58], [132, 44]], { renk: 'accent', w: 1.2 }) + S.t(10, 160, ['surco', 'espiral'], { c: 'k' }) + S.cizgi([[54, 156], [158, 112]], { renk: 'muted', w: 1.2 }), b];
    },
    kalca: (S, t, u) => {
      const h = 106 - 26 * u, k = 4 + 76 * u, K0 = [120, 264], R = Math.PI / 180, d1 = [Math.cos(h * R), -Math.sin(h * R)], n_1 = [Math.sin(h * R), Math.cos(h * R)], a2 = (h - k) * R, d2 = [Math.cos(a2), -Math.sin(a2)], n_2 = [Math.sin(a2), Math.cos(a2)], L1 = 118, L2 = 108, D = [K0[0] + d1[0] * L1, K0[1] + d1[1] * L1], B = [D[0] + d2[0] * L2, D[1] + d2[1] * L2], g = 1 - u;
      const f = (l, e) => [K0[0] + d1[0] * l + n_1[0] * e, K0[1] + d1[1] * l + n_1[1] * e], c = (l, e) => [D[0] + d2[0] * l + n_2[0] * e, D[1] + d2[1] * l + n_2[1] * e];
      let s = dik(0, 304, 356, 18, 8, v('ped'), v('ped-k'), 2) + dik(0, 322, 356, 10, 4, v('mtl'), v('mtl-k'), 2);
      s += S.cizgi([[0, 262], K0, D, B], { renk: v('deri-k'), w: 64 }) + S.cizgi([[0, 262], K0, D, B], { renk: v('piel'), w: 60 }) + elp(112, 264, 44, 40, v('piel'), 'none', 0);
      s += yol(`M${P2(f(16, 20))}C${P2(f(50, 34 - 12 * g))} ${P2(f(90, 30 - 14 * g))} ${P2(c(14, 14))}L${P2(f(100, 10))}L${P2(f(20, 8))}Z`, v('músculo'), v('kas-k'), 1.5);
      for (let i = 0; i < 3; i++) s += dik(4 + i * 24, 254, 20, 22, 4, v('hueso'), v('kemik-k'), 1.5);
      s += yol('M74 256C86 240 104 234 122 240C138 246 140 262 132 274C130 290 118 298 108 294C102 282 94 276 80 280Z', v('hueso'), v('kemik-k'), 2) + elp(114, 280, 7, 6, v('músculo'), v('kemik-k'), 1.3) + yol('M68 256L84 262L78 284C66 282 56 274 56 262Z', v('hueso'), v('kemik-k'), 1.6);
      s += kem(`M${P2(f(6, 0))}L${P2(f(L1 - 10, 0))}`, 14) + elp(K0[0], K0[1], 12, 12, v('hueso'), v('kemik-k'), 1.8) + elp(D[0], D[1], 15, 14, v('hueso'), v('kemik-k'), 1.8) + kem(`M${P2(c(14, -2))}L${P2(c(L2, -2))}`, 13) + kem(`M${P2(c(22, 12))}L${P2(c(L2, 10))}`, 5.5) + elp(...f(L1 - 4, -19), 6, 8, v('hueso'), v('kemik-k'), 1.4);
      s += sini(`M72 278C92 300 ${P2([K0[0] + 14, K0[1] + 30])} ${P2(f(26, 24))}C${P2(f(60, 24 - 4 * g))} ${P2(f(100, 24 - 6 * g))} ${P2(c(16, 21 - 4 * g))}L${P2(c(34, 17))}`, 7.5 - 3 * g, gergin(g)) + elp(72, 278, 6, 6, 'none', VAR('accent'), 2.4) + elp(...c(34, 17), 6, 6, 'none', VAR('accent'), 2.4);
      return [s + S.t(8, 348, 'anillos: los dos extremos donde el nervio está fijo', { c: 'k m' }) + S.t(g > 0.5 ? 190 : 200, 40, g > 0.5 ? ['cadera muy flexionada,', 'rodilla extendida'] : ['cadera menos flexionada,', 'rodilla flexionada'], { c: 'b k', renk: g > 0.5 ? 'crit' : 'ok' }), g];
    },
    fibula: (S, t, u) => {
      const b = Math.max(0, 1 - u * 1.6), x = 236 + 62 * u; let s = yol('M96 -6C100 60 84 100 96 140C102 190 92 260 112 356L214 356C238 280 242 220 232 168C226 130 244 70 236 -6Z', v('piel'), v('deri-k'), 2.4) + yol('M196 190C220 220 222 280 204 350L186 350L190 200Z', v('músculo'), v('kas-k'), 1.4);
      s += yol('M146 -6L150 70C142 92 126 98 126 116C130 138 154 136 164 130C176 138 202 138 206 116C206 98 190 92 184 70L188 -6Z', v('hueso'), v('kemik-k'), 2.2) + elp(165, 92, 21, 23, v('hueso'), v('kemik-k'), 1.8) + yol('M128 140C124 132 206 132 204 142C206 160 190 168 184 190L180 356L148 356L148 190C142 168 126 160 128 140Z', v('hueso'), v('kemik-k'), 2.2) + yol('M130 137C150 142 182 142 202 137', 'none', v('hava-k'), 4);
      s += yol('M204 160C214 154 224 164 220 176C216 188 214 200 213 230L210 356L199 356L201 230C201 200 198 186 197 176C197 166 200 162 204 160Z', v('hueso'), v('kemik-k'), 2);
      s += sini(`M222 -4C224 60 226 120 ${n1(228 - 4 * b)} 164C${n1(230 - 5 * b)} 186 222 198 208 206C196 214 192 240 190 300`, 7 - 2.6 * b, gergin(b)) + sini('M208 206C204 222 206 260 206 330', 4, gergin(b * 0.7));
      if (u > 0.35) s += dik(x - 26, 112, 28, 120, 12, v('ped'), v('ped-k'), 2); s += dik(x, -6, 20, 364, 4, v('mtl'), v('mtl-k'), 2) + dik(x + 4, 0, 4, 352, 2, 'rgba(255,255,255,.4)', 'none', 0); if (b > 0.1) s += halka(226, 176, 15, t);
      return [s + S.t(8, 100, 'rodilla, de frente', { c: 'k m' }) + S.t(8, 200, ['cabeza', 'del peroné'], { c: 'b k' }) + S.cizgi([[52, 196], [204, 170]], { renk: 'ink', w: 1.2 }) + S.t(x + (u > 0.6 ? 16 : 28), u > 0.6 ? 350 : 60, u > 0.6 ? '' : 'soporte de la pierna', { c: 'k', a: u > 0.6 ? 'end' : undefined }), b];
    },
    omuzluk: (S, t, u) => {
      const b = Math.max(0, 1 - u * 1.6), O = omuz(S, { a: 20, cok: 22 * b, g: b }); let s = '';
      s += dik(40, 120, 316, 232, 10, v('ped'), v('ped-k'), 2); for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) if (u > 0.5) s += elp(58 + i * 35, 138 + j * 33, 5, 5, v('ped-k'), 'none', 0, 'opacity:.55');
      const yy = -120 * Math.min(1, u * 1.4); s += O.s + grp(`translate(0 ${n1(yy)})`, yol('M196 -20L196 66', 'none', v('mtl-k'), 15) + yol('M196 -20L196 66', 'none', v('mtl'), 11) + yol('M140 108C144 78 166 64 200 64C236 64 258 72 264 98C246 112 162 120 140 108Z', v('ped'), v('ped-k'), 2.2));
      if (b > 0.1) s += halka(O.T[0] - 14, O.T[1] + 6, 14, t) + S.ok([[58, 330], [58, 232]], { renk: 'crit', w: 3.6 }) + S.t(70, 346, 'deslizamiento hacia la cabeza', { c: 'b k', renk: 'crit' }) + S.t(20, 40, 'soporte de hombro', { c: 'b k' }) + S.cizgi([[82, 40], [142, 84]], { renk: 'ink', w: 1.2 }); else s += S.t(60, 346, 'colchón antideslizante', { c: 'b k', renk: 'ok' });
      return [s, b];
    }
  };
  VIZ.kl32b_onlem = (el) => SEKIL.sahne(el, {
    baslik: 'Nervios periféricos en posición de riesgo y en posición recomendada', vb: [660, 360], vbDar: [360, 680], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Región', liste: Object.keys(BOLGE).map((d) => ({ d, ad: BOLGE[d][0] })) },
    param: [{ id: 'k', ad: 'Posición', min: 0, max: 1, adim: 0.05, deger: 0 }],
    ciz: (S, t, p) => {
      yaz(el, 'k', p.k < 0.4 ? 'de riesgo' : p.k > 0.7 ? 'recomendada' : 'corrigiendo');
      const [sv, g] = YERCIZ[p.d](S, t, p.k), B = BOLGE[p.d], iyi = p.k > 0.7;
      const q = S.t(112, 34, B[1], { a: 'middle', c: 'b', renk: 'accent' }) + grp('translate(112 140)', sinirKesit({ id: 'on', ez: B[2] === 'ez' ? g : 0, ger: B[2] === 'ger' ? g : 0 })) + S.t(112, 246, g < 0.35 ? 'cómoda' : B[2] === 'ez' ? 'comprimido' : 'estirándose', { a: 'middle', c: 'b', renk: g < 0.35 ? 'ok' : 'crit' }) + rozet(S, 112, 284, iyi ? 'posición recomendada' : p.k < 0.4 ? 'posición de riesgo' : 'corrigiendo', { dolgu: iyi ? 'ok-soft' : 'crit-soft', renk: iyi ? 'ok' : 'crit', yazi: 'ink' }) + S.t(112, 318, 'corte del nervio, esquemático', { a: 'middle', c: 'k m' });
      return `<clipPath id="kl32b-onk"><rect x="0" y="0" width="360" height="358" rx="10"/></clipPath><g clip-path="url(#kl32b-onk)">${sv}</g>` + (S.dar ? grp('translate(68 350)', q) : yan(S, 0, q, 412));
    },
    metin: (p) => { const B = BOLGE[p.d]; return `<b>${B[0]}.</b> ${B[3][p.k > 0.7 ? 1 : 0]} ${K8(B[4])}`; }
  });

  /* ---------- 10) ulnar sinir (resim) ---------- */
  VIZ.kl32b_ulnar = (el) => SEKIL.cizim(el, {
    baslik: 'Trayecto del nervio ulnar en la cara medial del codo', giris: `Toque un número o un nombre. ${K8('1137–1138')}`,
    gorunumler: [{ ad: 'Vista medial', resim: '../img/klinik/32b-ulnar.webp', en: 1024, boy: 683, noktalar: [
      { x: 372, y: 482, ad: 'Surco postcondíleo (ulnar)', metin: `El nervio es superficial aquí; no presione el surco. ${K8('1137–1138')}` },
      { x: 186, y: 332, ad: 'Nervio ulnar', metin: `Su lesión es multifactorial; la neuropatía puede aparecer pese a una posición correcta. ${K8(1138)}` },
      { x: 507, y: 520, ad: 'Túnel cubital', metin: `El nervio es propenso a atraparse en este paso estrecho. ${K8(1138)}` },
      { x: 439, y: 470, ad: 'Retináculo flexor', metin: `Está más desarrollado y es más grueso en los varones. ${K8(1138)}` },
      { x: 593, y: 321, ad: 'Tubérculo de la apófisis coronoides', metin: `Es mayor en los varones. ${K8(1138)}` },
      { x: 308, y: 529, ad: 'Tejido adiposo protector', metin: `Hay menos en los varones. ${K8(1138)}` }] }]
  });

  /* ---------- 11) brakiyal pleksus ---------- */
  VIZ.kl32b_pleksus = (el) => SEKIL.sahne(el, {
    baslik: 'Situaciones que estiran y comprimen el plexo braquial', vb: [660, 350], vbDar: [360, 616], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Estado', liste: [{ d: 'n', ad: 'Neutra' }, { d: 'a', ad: 'Brazo > 90°' }, { d: 'b', ad: 'Giro contralateral' }, { d: 'm', ad: 'Hombrera medial' }, { d: 'l', ad: 'Hombrera lateral' }, { d: 's', ad: 'Retracción esternal' }] },
    ciz: (S, t, p) => {
      const u = yum(zam(t) / 1.5), O = omuz(S, { a: p.d === 'a' ? 8 + 112 * u : 8, uz: p.d === 'b' ? 1.25 * u : 0, cok: p.d === 'l' ? 40 * u : 0, ster: p.d === 's' ? u : 0 });
      let s = O.s, bas = 0; const kok = O.om[2], as = (x, y, w) => yol(`M${x} -10L${x} ${y - 30}`, 'none', v('mtl-k'), 14) + yol(`M${x} -10L${x} ${y - 30}`, 'none', v('mtl'), 10) + yol(`M${x - w} ${y}C${x - w} ${y - 28} ${x - w / 2} ${y - 34} ${x} ${y - 34}S${x + w} ${y - 28} ${x + w} ${y}C${x + w / 2} ${y + 12} ${x - w / 2} ${y + 12} ${x - w} ${y}Z`, v('ped'), v('ped-k'), 2.2);
      if (p.d === 'm') { bas = u; s += as(258, 58 + 46 * u, 34) + halka(266, 124, 13, t) + S.t(214, 20, 'hombrera medial', { a: 'end', c: 'b k', renk: 'crit' }); }
      if (p.d === 'l') s += as(150, 62 + 44 * u, 38) + S.ok([[70, 110], [70, 164]], { renk: 'crit', w: 3.4 }) + S.t(6, 100, 'el hombro desciende', { c: 'b k', renk: 'crit' }) + S.t(196, 20, 'hombrera lateral', { c: 'b k', renk: 'crit' });
      if (p.d === 's') { s += yol('M356 246L330 246L322 232', 'none', v('mtl-k'), 13) + yol('M356 246L330 246L322 232', 'none', v('mtl'), 9) + yol('M326 276L346 276L346 300L320 300', 'none', v('mtl-k'), 9) + S.ok([[290, 252], [290, 214]], { renk: 'crit', w: 3.4 }) + halka(O.T[0] + 6, O.T[1] + 8, 13, t) + S.t(186, 290, ['el separador eleva el esternón', 'y la 1.ª costilla'], { c: 'b k', renk: 'crit' }); }
      if (p.d === 'b') s += S.ok([[288, 16], [318, 9], [352, 16]], { renk: 'crit', w: 3.2 }) + S.t(280, 20, 'giro contralateral', { a: 'end', c: 'b k', renk: 'crit' });
      /* sabit noktalar */
      const f1 = [O.om[2][0] - 24, O.om[2][1] - 6], f2 = O.nk(44, 15); [f1, f2].forEach((q) => { s += elp(q[0], q[1], 10, 10, 'none', VAR('accent'), 3); });
      if (p.d !== 'a' && p.d !== 'l') s += S.t(6, 250, ['fascia', 'axilar'], { c: 'b k', renk: 'accent' }) + S.cizgi([[60, 246], [f2[0] - 10, f2[1] + 4]], { renk: 'accent', w: 1.2 });
      if (p.d !== 'm' && p.d !== 'l' && p.d !== 'b') s += S.t(214, 40, ['vértebra', 'cervical'], { a: 'end', c: 'b k', renk: 'accent' }) + S.cizgi([[218, 46], [f1[0] - 10, f1[1] - 2]], { renk: 'accent', w: 1.2 });
      if (p.d === 's') s += S.t(348, 140, 'C8–T1', { a: 'end', c: 'b', renk: 'crit' });
      s = `<clipPath id="kl32b-plk"><rect x="0" y="0" width="360" height="346"/></clipPath><g clip-path="url(#kl32b-plk)">${s}</g>`;
      const g = O.g, R = (z) => (z > 0.55 ? 'crit' : z > 0.25 ? 'warn' : 'ok');
      let q = S.t(58, 24, 'Estiramiento', { a: 'middle', c: 'b' }) + kadran(S, 58, 94, 46, g, { bant: [0, Math.max(0.02, g)], renk: R(g) }) + S.t(182, 24, 'Compresión', { a: 'middle', c: 'b' }) + kadran(S, 182, 94, 46, bas, { bant: [0, Math.max(0.02, bas)], renk: R(bas) }) + S.t(120, 172, 'relativo, según la longitud del dibujo', { a: 'middle', c: 'k m' });
      if (p.d === 's') q += sutun2(S, 10, 222);
      else q += S.t(120, 216, { n: ['cabeza en la línea media, brazo al costado,', 'codo ligeramente flexionado,', 'antebrazo en supinación'], a: ['el haz nervioso rodea', 'la cabeza del húmero'], b: ['raíces cervicales', 'pueden estirarse'], m: ['raíces proximales', 'comprimidas bajo la hombrera'], l: ['el hombro se empuja contra el tórax,', 'el haz nervioso se alarga'] }[p.d], { a: 'middle', c: 'b k', renk: p.d === 'n' ? 'ok' : 'crit' });
      return s + yan(S, 348, S.dar ? grp('translate(40 0)', q) : q);
    },
    metin: (p) => ({ n: `Postura ideal: cabeza en la línea media, brazos a los lados, codos ligeramente flexionados, antebrazos en supinación. ${K8(1138)}`, a: `Cuando la abducción supera los 90°, el plexo se estira entre dos puntos fijos. ${K8(1138)}`, b: `Cuando la cabeza gira hacia el lado contrario al de la lesión, se estiran las raíces cervicales. ${K8(1138)}`, m: `Una hombrera medial comprime las raíces proximales. ${K8(1138)}`, l: `Una hombrera lateral empuja el hombro contra el tórax y estira el plexo. ${K8(1138)}`, s: `La retracción asimétrica puede estirar el plexo. Tras la esternotomía media se afectan sobre todo las raíces C8–T1. En una serie prospectiva la frecuencia de lesión es del 4,9%. ${K8('1138–1139')}` }[p.d])
  });
  /* sternotomi: 1000 hastada 49'u gösteren basit oran şeridi */
  const sutun2 = (S, x, y) => S.t(x, y - 6, 'Lesión en la esternotomía media', { c: 'b k' }) + dik(x, y + 4, 220, 18, 5, 'none', VAR('line'), 1.5) + dik(x, y + 4, 220 * 0.049, 18, 3, VAR('crit'), 'none', 0) + S.t(x, y + 42, '4,9% (serie prospectiva)', { c: 'b k', renk: 'crit' });

  /* ---------- 12) kol pozisyonu ve SSEP ---------- */
  const POZ = { l: ['Decúbito lateral', 7.5], s: ['Prono «superman»', 7], a: ['Supino, brazos en abducción', null], k: ['Supino, brazos junto al tronco', null], p: ['Prono, brazos junto al tronco', null] };
  /* kol iskeleti: omuz P, humerus açısı a1, ön kol açısı a2 (0 = ayağa, 90 = dışa, 180 = başa), y = −1 sol / +1 sağ */
  function kolK(S, P, a1, a2, y, o = {}) {
    const R = Math.PI / 180, yn = (a) => [y * Math.sin(a * R), Math.cos(a * R)], d1 = yn(a1), d2 = yn(a2), E = [P[0] + d1[0] * 66, P[1] + d1[1] * 66], B = [E[0] + d2[0] * 56, E[1] + d2[1] * 56], n2 = [-d2[1], d2[0]], U = [B[0] + d2[0] * 34, B[1] + d2[1] * 34];
    let s = S.cizgi([P, E, U], { renk: v('deri-k'), w: 25 }) + S.cizgi([P, E, U], { renk: v('piel'), w: 22 });
    s += kem(`M${P2(P)}L${P2(E)}`, 8) + elp(P[0], P[1], 8, 8, v('hueso'), v('kemik-k'), 1.5) + elp(E[0], E[1], 7, 6, v('hueso'), v('kemik-k'), 1.4) + [-3.6, 3.6].map((e) => kem(`M${n1(E[0] + d2[0] * 5 + n2[0] * e)} ${n1(E[1] + d2[1] * 5 + n2[1] * e)}L${n1(B[0] + n2[0] * e)} ${n1(B[1] + n2[1] * e)}`, 3.4)).join('');
    for (let i = -2; i <= 2; i++) { const q = [B[0] + d2[0] * 7 + n2[0] * i * 2.6, B[1] + d2[1] * 7 + n2[1] * i * 2.6], z = [B[0] + d2[0] * (i === -2 ? 22 : 34 - Math.abs(i) * 2) + n2[0] * i * 4.4, B[1] + d2[1] * (i === -2 ? 22 : 34 - Math.abs(i) * 2) + n2[1] * i * 4.4]; s += yol(`M${P2(q)}L${P2(z)}`, 'none', v('kemik-k'), 4) + yol(`M${P2(q)}L${P2(z)}`, 'none', v('hueso'), 2.4, 'stroke-dasharray:8 2'); }
    const yo = [o.kok || [180, 78], [P[0] - y * 12, P[1] - 4], [P[0] + d1[0] * 10, P[1] + d1[1] * 10 + 5], E, B]; return [s + sini(`M${yo.map(P2).join('L')}`, 3, o.renk), yo];
  }
  VIZ.kl32b_ssep = (el) => SEKIL.sahne(el, {
    baslik: 'Proporción de cambios de PESS según la posición del brazo', vb: [660, 380], vbDar: [360, 748], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Posición del brazo', liste: Object.keys(POZ).map((d) => ({ d, ad: POZ[d][0] })) },
    param: [{ id: 'r', ad: 'Brazo recolocado', min: 0, max: 1, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      yaz(el, 'r', p.r ? 'sí' : 'no');
      const d = p.d, arka = d === 's' || d === 'p', yuk = d === 'l' || d === 's', rn = gergin(p.r ? 0 : yuk ? 0.85 : 0.3); let s = dik(112, 8, 136, 366, 12, v('mtl'), v('mtl-k'), 2) + dik(117, 13, 126, 356, 10, v('ped'), v('ped-k'), 1.6), kol = '', yol1 = [];
      s += elp(180, 46, 30, 30, v('ped-k'), 'none', 0) + elp(180, 46, 27, 27, v('mum'), v('ped-k'), 1.6) + elp(180, 46, 12, 12, v('ped'), v('ped-k'), 1.6);
      if (d === 'l') {
        s += dik(14, 112, 116, 34, 8, v('mtl'), v('mtl-k'), 1.6) + dik(18, 116, 112, 26, 7, v('ped'), v('ped-k'), 1.4);
        s += yol('M170 78C150 90 140 112 142 160C144 220 150 280 146 366L214 366C222 290 226 210 218 150C214 112 204 88 190 78Z', v('piel'), v('deri-k'), 2);
        for (let i = 0; i < 12; i++) s += dik(194, 80 + i * 23, 15, 18, 4, v('hueso'), v('kemik-k'), 1.3) + yol(`M209 ${86 + i * 23}l10 4l-10 6Z`, v('hueso'), v('kemik-k'), 1);
        for (let i = 0; i < 7; i++) s += kem(`M196 ${104 + i * 22}C180 ${98 + i * 22} 158 ${112 + i * 22} ${152 + i * 2} ${126 + i * 19}`, 4.4); s += kem('M150 120L160 238', 7);
        const a = kolK(S, [172, 128], 90, 90, -1, { renk: rn, kok: [194, 86] }); s += a[0]; s += dik(14, 78, 104, 22, 7, v('ped'), v('ped-k'), 1.6); const b = kolK(S, [176, 98], 96, 92, -1, { renk: rn, kok: [194, 82] }); kol = b[0]; yol1 = b[1];
      } else {
        const A = { s: [112, 168], a: [80, 84], k: [10, 2], p: [10, 2] }[d];
        if (d === 'a') s += dik(0, 88, 122, 46, 9, v('mtl'), v('mtl-k'), 1.6) + dik(238, 88, 122, 46, 9, v('mtl'), v('mtl-k'), 1.6) + dik(4, 92, 116, 38, 8, v('ped'), v('ped-k'), 1.4) + dik(240, 92, 116, 38, 8, v('ped'), v('ped-k'), 1.4);
        if (d === 's') s += dik(34, 2, 62, 112, 9, v('ped'), v('ped-k'), 1.6) + dik(264, 2, 62, 112, 9, v('ped'), v('ped-k'), 1.6);
        s += yol('M166 78C160 92 130 92 120 108C124 170 134 220 130 270C128 310 134 340 138 368L222 368C226 340 232 310 230 270C226 220 236 170 240 108C230 92 200 92 194 78Z', v('piel'), v('deri-k'), 2);
        const om = () => { let q = ''; for (let i = 0; i < 13; i++) q += dik(172, 80 + i * 21, 16, 17, 4, v('hueso'), v('kemik-k'), 1.2) + (arka ? yol(`M180 ${84 + i * 21}v12`, 'none', v('kemik-k'), 3) : ''); return q; }, kb = () => { let q = ''; for (let i = 0; i < 8; i++) { const w = 26 + Math.min(i, 5) * 4.4; [-1, 1].forEach((y) => { q += kem(arka ? `M${180 + y * 8} ${102 + i * 17}C${180 + y * w} ${94 + i * 17} ${180 + y * (w + 14)} ${108 + i * 17} ${180 + y * (w + 8)} ${122 + i * 17}` : `M${180 + y * 7} ${106 + i * 14}C${180 + y * w} ${104 + i * 15} ${180 + y * (w + 14)} ${114 + i * 17} ${180 + y * (w + 8)} ${126 + i * 17}`, 4); }); } return q; };
        s += arka ? kb() + om() : om() + kb() + yol('M172 98L188 98L185 124L184 196L180 208L176 196L175 124Z', v('hueso'), v('kemik-k'), 1.6);
        s += [-1, 1].map((y) => (arka ? yol(`M${180 + y * 26} 110L${180 + y * 60} 108L${180 + y * 34} 172Z`, v('hueso'), v('kemik-k'), 1.6) + yol(`M${180 + y * 28} 120L${180 + y * 62} 104`, 'none', v('kemik-k'), 3) : kem(`M${180 + y * 8} 98C${180 + y * 24} 90 ${180 + y * 40} 102 ${180 + y * 58} 96`, 5))).join('');
        [-1, 1].forEach((y) => { const a = kolK(S, [180 + y * 60, 106], A[0], A[1], y, { renk: rn }); kol += a[0]; if (y < 0) yol1 = a[1]; });
      }
      s += kol + S.akis(yol1.slice().reverse(), t, { renk: 'accent', n: 3, hiz: p.r ? 0.5 : yuk ? 0.22 : 0.36, r: 4 });
      s = grp('translate(180 196) scale(.82) translate(-180 -190)', s);
      if (S.dar) s += S.t(4, 360, 'vista desde arriba', { c: 'k m' }); else s += S.t(0, 370, 'vista desde arriba', { c: 'k m' });
      /* oran çubukları */
      const x0 = 0, gw = 226, X = (q) => x0 + (q / 8) * gw; let q = S.t(0, 22, 'Cambio de PESS', { c: 'b k' }); [0, 2, 4, 6, 8].forEach((z) => { q += `<line x1="${X(z)}" x2="${X(z)}" y1="30" y2="226" class="sk-izgara"/>` + S.t(X(z), 242, z === 8 ? '8%' : z, { a: 'middle', c: 'k m' }); });
      Object.keys(POZ).forEach((k, i) => { const y = 48 + i * 37, on = k === d, r = POZ[k][1]; q += S.t(0, y, POZ[k][0], { c: on ? 'b k' : 'k m' }); const rr = VAR(on ? (r ? 'crit' : 'warn') : 'muted'); if (r) q += dik(0, y + 5, X(r), 13, 3, rr, 'none', 0, on ? '' : 'opacity:.5') + S.t(X(r) + (r > 7.2 ? 5 : 6), y + 17, tr(r) + '\x25', { c: 'b k' }); else q += yol(`M0 ${y + 11.5}H${X(1.8)}`, 'none', rr, 1.4, 'stroke-dasharray:3 4') + dik(X(1.8), y + 5, X(3.2) - X(1.8), 13, 3, rr, 'none', 0, on ? '' : 'opacity:.5') + S.t(X(3.2) + 6, y + 17, '1,8–3,2% (rango)', { c: on ? 'b k' : 'k m' }); });
      const g = p.r ? 1 : 0.4, iz = (f) => { const z = []; for (let i = 0; i <= 110; i++) { const c = i / 110, w = -Math.exp(-Math.pow((c - 0.4) / 0.045, 2)) * 34 + Math.exp(-Math.pow((c - 0.53) / 0.06, 2)) * 26 - Math.exp(-Math.pow((c - 0.72) / 0.08, 2)) * 10; z.push([c * 224, 308 + w * f]); } return z; };
      q += dik(-6, 258, 240, 92, 8, VAR('paper'), VAR('line'), 1.4) + S.cizgi(iz(1), { renk: 'muted', w: 1.8, kesik: true }) + S.cizgi(iz(g), { renk: p.r ? 'ok' : 'crit', w: 2.8 }) + S.t(228, 278, p.r ? 'se recuperó' : 'la amplitud cayó', { a: 'end', c: 'b k', renk: p.r ? 'ok' : 'crit' }) + S.t(0, 368, 'línea discontinua: trazo basal (esquemático)', { c: 'k m' });
      return s + yan(S, 376 - 56, S.dar ? grp('translate(36 50)', q) : q, 400);
    },
    metin: (p) => { const P = POZ[p.d]; return `<b>${P[0]}.</b> Cambio de PESS de la extremidad superior ${P[1] ? `${tr(P[1])}%.` : 'Dentro del rango 1,8–3,2% (la fuente da un único rango para las tres posiciones).'} ${p.r ? 'Cambiar la posición del brazo revirtió el 92% de los cambios.' : 'Si el trazo empeora, recoloque el brazo.'} ${K8(1139)}`; }
  });

  /* ---------- 13) peroneal sinir (resim) ---------- */
  VIZ.kl32b_peroneal = (el) => SEKIL.cizim(el, {
    baslik: 'Nervio peroneo en la cara lateral de la rodilla y soporte de la pierna', giris: `Toque un número o un nombre. ${K8(1139)}`,
    gorunumler: [{ ad: 'Vista lateral', resim: '../img/klinik/32b-peroneal.webp', en: 1024, boy: 1024, noktalar: [
      { x: 225, y: 555, ad: 'Nervio ciático', metin: `Está fijo entre la escotadura ciática y el cuello del peroné; la hiperflexión de la cadera y la extensión de la rodilla lo estiran. ${K8(1139)}` },
      { x: 445, y: 440, ad: 'Nervio peroneo común', metin: `Es una rama del nervio ciático. Su lesión causa pie caído; no se puede evertir el pie. ${K8(1139)}` },
      { x: 552, y: 484, ad: 'Cabeza del peroné', metin: `El nervio está expuesto a la presión aquí; puede quedar aplastado entre el hueso y el soporte de la pierna. ${K8(1137)} ${K8(1139)}` },
      { x: 757, y: 342, ad: 'Poste del soporte de la pierna', metin: `Debe quedar lejos de la cabeza del peroné; preste especial atención al atrapamiento en los soportes de tipo «bastón de caramelo». ${K8(1139)}` },
      { x: 672, y: 494, ad: 'Acolchado', metin: `Evita que una superficie dura presione el nervio en la cabeza del peroné. ${K8(1137)}` }] }]
  });

  /* ---------- 14) EMG zaman çizelgesi ---------- */
  const HF = (s) => (s <= 70 ? (s / 70) * 6 : 6 + ((s - 70) / 30) * 46);
  VIZ.kl32b_emg = (el) => SEKIL.sahne(el, {
    baslik: 'Momento de los hallazgos de EMG tras una lesión nerviosa', vb: [660, 460], vbDar: [360, 660], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Lesión', liste: [{ d: 'n', ad: 'Neuroapraxia' }, { d: 'a', ad: 'Axonotmesis' }, { d: 'k', ad: 'Neurotmesis' }].sort((a, b) => (a.d === 'a' ? -1 : b.d === 'a' ? 1 : 0)) },
    param: [{ id: 's', ad: 'Tiempo transcurrido', min: 0, max: 100, adim: 1, deger: 12 }, { id: 'u', ad: 'Distancia de la lesión al músculo', min: 0, max: 1, adim: 0.5, deger: 0.5 }],
    ciz: (S, t, p) => {
      const w = HF(p.s), gun = Math.round(w * 7), bas = 1 + 3 * p.u, nx = p.d === 'n', kop = p.d === 'k', iy = nx ? [4, 6] : [13, 52], duz = nx && w >= iy[1], ins = !nx && w >= 0.42 && !duz, spo = !nx && w >= bas && !duz;
      yaz(el, 's', w < 2 ? gun + ' días' : tr(w < 6 ? n1(w) : Math.round(w)) + ' semanas'); yaz(el, 'u', p.u < 0.3 ? 'cerca' : p.u > 0.7 ? 'lejos' : 'intermedia');
      /* motor ünite: ön boynuz hücresi → akson → kavşak → kas */
      const W = S.dar ? 352 : 640, kx = S.dar ? 250 : 480, y = 84, lx = 92 + (kx - 130) * (0.78 - 0.62 * p.u); let s = '';
      s += yol('M0 22C14 8 34 6 48 22C58 34 58 56 50 70C62 84 64 112 48 130C30 146 12 142 0 130Z', v('epi'), v('epi-k'), 1.8) + yol('M0 40C18 36 34 34 38 46C38 62 24 70 22 76C28 84 44 100 34 116C22 124 10 118 0 112Z', v('beyin'), v('beyin-k'), 1.6);
      s += yol('M26 84C16 80 12 90 4 88M28 100C18 108 14 102 6 110M36 82C38 72 44 72 46 64M38 102C42 112 50 110 52 118', 'none', v('sinir-k'), 3.4) + elp(34, 92, 12, 10, v('sinir'), v('sinir-k'), 2) + elp(34, 92, 4.4, 4.4, v('sinir-k'), 'none', 0);
      const bos = kop ? 13 : 0, aks = (a, b, sol) => yol(`M${a} ${y + 8}H${b}`, 'none', v('sinir-k'), 5) + yol(`M${a} ${y + 8}H${b}`, 'none', v('sinir'), 3, sol ? 'opacity:.35;stroke-dasharray:5 5' : '');
      const dis = !nx && !duz; s += aks(46, lx - bos, 0) + aks(lx + bos, kx - 22, dis && w > 0.4);
      for (let x = 56; x < kx - 34; x += 34) { const m = x + 14, yk = Math.abs(m - lx) < 26; if (yk && !duz) { if (nx) s += dik(x, y + 1, 28, 14, 7, 'none', VAR('crit'), 1.6, 'stroke-dasharray:3 3'); continue; } s += dik(x, y, 28, 16, 8, v('mye'), v('mye-k'), 1.6, m > lx && dis && w > 0.4 ? 'opacity:.4' : '') + yol(`M${x + 2} ${y + 8}H${x + 26}`, 'none', v('aks'), 2.4, m > lx && dis && w > 0.4 ? 'opacity:.35' : ''); }
      if (!duz) s += halka(lx, y + 8, 17, t) + S.t(lx, y + 52, nx ? 'pérdida de mielina' : kop ? 'nervio seccionado' : ['axón lesionado,', 'vaina intacta'], { a: 'middle', c: 'b k', renk: 'crit' }); if (!nx && !kop && !duz) s += yol(`M${lx - 22} ${y - 2}H${lx + 22}M${lx - 22} ${y + 18}H${lx + 22}`, 'none', v('peri-k'), 2.4);
      [-34, 0, 34].forEach((o) => { s += yol(`M${kx - 24} ${y + 8}C${kx - 10} ${y + 8} ${kx - 10} ${y + 10 + o} ${kx + 4} ${y + 10 + o}`, 'none', v('sinir-k'), 3) + elp(kx + 5, y + 10 + o, 6, 8, v('sinir'), v('sinir-k'), 1.4); });
      [-36, -2, 32].forEach((o, i) => { const x1 = W - 4; s += dik(kx + 8, y + o, x1 - kx - 8, 26, 12, v('músculo'), v('kas-k'), 1.8); for (let x = kx + 20; x < x1 - 8; x += 6) s += yol(`M${x} ${y + o + 3}v20`, 'none', v('kas-k'), 1, 'opacity:.45'); if (spo) { const q = kx + 24 + ((t * 40 + i * 31) % (x1 - kx - 40)); s += elp(q, y + o + 13, 5, 9, VAR('crit'), 'none', 0, 'opacity:.75'); } });
      const ig = [kx + (W - kx) * 0.55, y + 8]; s += yol(`M${ig[0] + 22} 4L${P2(ig)}`, 'none', v('mtl-k'), 4.4) + yol(`M${ig[0] + 22} 4L${P2(ig)}`, 'none', v('mtl'), 2.4) + grp(`translate(${ig[0] + 22} 8) rotate(16)`, dik(-6, -12, 12, 18, 3, v('brazo'), v('mtl-k')));
      s += S.t(S.dar ? 62 : 66, 30, S.dar ? 'asta anterior' : 'célula del asta anterior', { c: 'k' }) + S.t(S.dar ? kx - 6 : kx + 8, S.dar ? 30 : 34, S.dar ? 'músculo' : 'fibras musculares', { c: 'k', a: S.dar ? 'end' : undefined });
      /* EMG izi: giriş patlaması + istirahat */
      const ty = 218, tx = 6, tw = W - 12, pts = [], sur = 3.2, akz = t / sur, n = S.dar ? 360 : 560; s += dik(tx - 4, 166, tw + 8, 104, 8, '#10191E', v('mtl-k'), 1.6);
      for (let i = 0; i <= n; i++) { const c = i / n; let q = 1.2 * Math.sin(i * 1.7) * Math.sin(i * 0.37); if (c > 0.08 && c < (ins ? 0.34 : 0.17)) q += (ins ? 34 : 20) * Math.sin(i * 2.3) * Math.abs(Math.sin(i * 0.71)); if (spo && c > 0.4) [[0.46, 0], [0.55, 1], [0.63, 0], [0.71, 0], [0.8, 1], [0.88, 0], [0.96, 0]].forEach(([m, tip]) => { const z = (c - m) / 0.006; q += tip ? (z > 0 ? 34 * Math.exp(-z / 1.6) * Math.min(1, z * 2) - 12 * Math.exp(-Math.pow((z - 7) / 3, 2)) : 0) : -24 * Math.exp(-z * z) + 13 * Math.exp(-Math.pow((z - 1.6) / 0.9, 2)); }); pts.push([tx + c * tw, ty + S.clamp(q, -42, 42)]); }
      s += S.cizgi(pts, { renk: '#7BE08A', w: 1.7 }) + `<rect x="${n1(tx + (akz % 1) * tw)}" y="170" width="3" height="96" style="fill:#DDF7E1;opacity:.6"/>`;
      s += `<g class="kl32b-rz">${S.t(tx + tw * 0.1, 184, ins ? 'inserción ↑' : 'inserción', { c: 'b k', renk: ins ? '#FFB35C' : '#B9C7CC' })}${S.t(tx + tw - 4, 184, spo ? (S.dar ? 'fibrilación, onda aguda' : 'reposo: fibrilación y ondas agudas positivas') : nx ? 'reposo' : 'reposo: silencio', { a: 'end', c: 'b k', renk: spo ? '#FFB35C' : '#B9C7CC' })}</g>`;
      /* zaman çizelgesi */
      const x0 = S.dar ? 10 : 20, gw = S.dar ? 338 : 620, X = (h) => x0 + (h <= 6 ? (h / 6) * 0.7 : 0.7 + ((h - 6) / 46) * 0.3) * gw, yb = S.dar ? 586 : 408, sat = S.dar ? 62 : 32, y1 = S.dar ? 318 : 292;
      s += `<path d="M${x0} ${yb}H${x0 + gw}" class="sk-eksen"/>`; [0, 1, 2, 3, 4, 5, 6, 26, 52].forEach((h) => { s += yol(`M${n1(X(h))} ${yb}v6`, 'none', VAR('muted'), 1.5) + S.t(X(h), yb + 22, h, { a: h === 52 ? 'end' : 'middle', c: 'k m' }); });
      s += yol(`M${n1(X(7.6))} ${yb + 6}l5 -12M${n1(X(7.6) + 6)} ${yb + 6}l5 -12`, 'none', VAR('ink'), 2) + S.t(x0 + gw / 2, yb + 42, 'semanas (eje comprimido tras la semana 6)', { a: 'middle', c: 'k m' });
      s += S.cizgi([[X(w), y1 - 14], [X(w), yb]], { renk: 'ink', w: 2.4 });
      const bant = (i, a, b, r, ad, on, yx) => { const yy = y1 + i * sat, h = 14; return (S.dar ? S.t(X(a) > 180 ? X(b) : X(a), yy - 6, ad, { c: 'b k', a: X(a) > 180 ? 'end' : undefined, renk: on ? r : 'ink' }) : '') + dik(X(a), yy, Math.max(6, X(b) - X(a)), h, 5, VAR(r), 'none', 0, `opacity:${on ? 0.95 : 0.4}`) + (S.dar ? '' : S.t(yx === 's' ? X(a) - 8 : X(b) + 8, yy + 12, ad, { c: 'b k', a: yx === 's' ? 'end' : undefined, renk: on ? r : 'ink' })); };
      if (!nx) s += bant(0, 0.28, 0.85, 'warn', 'actividad de inserción ↑: en pocos días', w >= 0.42) + bant(1, 1, 4, 'crit', 'aparece actividad espontánea: 1–4 semanas', spo) + yol(`M${n1(X(bas))} ${y1 + sat - 3}v20`, 'none', VAR('ink'), 3);
      else s += S.t(x0, y1 + sat * 0.6, 'neuroapraxia: desmielinización de las fibras', { c: 'b k' });
      s += bant(2, iy[0], iy[1], 'ok', nx ? 'recuperación: 4–6 semanas' : S.dar ? 'si es reversible, 3–12 meses' : 'si es reversible, recuperación: 3–12 meses', w >= iy[0], 's');
      const mu = y1 + sat * 3; s += dik(X(0), mu, X(1) - X(0), 14, 5, VAR('accent'), 'none', 0, `opacity:${w <= 1 ? 1 : 0.5}`) + dik(X(4), mu, X(5) - X(4), 14, 5, VAR('accent'), 'none', 0, `opacity:${w >= 4 && w <= 5 ? 1 : 0.5}`) + (S.dar ? S.t(X(0), mu - 6, '1.ª prueba: primera semana', { c: 'b k', renk: 'accent' }) + S.t(X(5.6), mu - 6, '2.ª prueba: a las 4 semanas', { c: 'b k', a: 'end', renk: 'accent' }) : S.t(X(1) + 8, mu + 12, '1.ª prueba: primera semana', { c: 'b k', renk: 'accent' }) + S.t(X(5) + 8, mu + 12, '2.ª prueba: a las 4 semanas', { c: 'b k', renk: 'accent' }));
      s += elp(X(w), yb, 6, 6, VAR('ink'), VAR('paper'), 2);
      return s;
    },
    metin: (p) => { const w = HF(p.s), b = 1 + 3 * p.u, ad = w < 2 ? `Día ${Math.round(w * 7)}` : `semana ${Math.round(w)}`; if (p.d === 'n') return `<b>${w < 2 ? (Math.round(w * 7) || 'Primer') + (Math.round(w * 7) ? '.º día' : ' días') : ad}.</b> La neuroapraxia suele resolverse en 4–6 semanas. La fuente no da un hallazgo de EMG propio de este grado. ${K8(1140)}`; return `<b>${Math.round(w * 7) ? ad : 'Primer día'}.</b> ` + (w < 0.42 ? 'Puede que la EMG aún no haya cambiado; el estudio de la primera semana registra el estado basal.' : w < b ? 'La actividad de inserción puede estar aumentada; aún puede no esperarse fibrilación.' : w < 13 ? 'La fibrilación y las ondas agudas positivas sugieren denervación; su distribución indica el lugar de la lesión.' : 'En la lesión axonal reversible, la recuperación suele durar 3–12 meses.') + ` ${K8(1140)}`; }
  });

  /* ---------- 15) bası noktaları ---------- */
  const BAS = {
    s: ['Supino', [['sacro', () => yol('M0 20C40 16 80 20 118 26L118 106C90 118 60 118 30 110L0 106Z', v('piel'), v('deri-k'), 2) + dik(2, 48, 24, 26, 4, v('hueso'), v('kemik-k'), 1.8) + dik(28, 50, 4, 26, 2, v('hava'), v('hava-k'), 0.9) + yol('M34 50C54 48 72 62 84 84C90 96 100 98 106 90C110 102 100 110 90 106C74 106 52 98 34 80Z', v('hueso'), v('kemik-k'), 2) + yol('M50 58L46 86M62 66L58 94M74 78L70 100', 'none', v('kemik-k'), 1.6), [78, 104]], ['talón', () => yol('M26 -8C24 30 10 60 16 92C20 116 52 118 62 104C72 88 92 70 98 30C100 14 86 10 78 22L60 34L58 -8Z', v('piel'), v('deri-k'), 2) + kem('M42 -10L42 34', 15) + yol('M30 42C40 34 58 36 62 46C62 58 46 60 34 56Z', v('hueso'), v('kemik-k'), 1.8) + yol('M30 60C44 62 58 58 62 66C60 84 52 102 38 106C24 104 22 80 30 60Z', v('hueso'), v('kemik-k'), 2) + yol('M64 48C74 40 82 32 86 24', 'none', v('kemik-k'), 11) + yol('M64 48C74 40 82 32 86 24', 'none', v('hueso'), 8), [38, 108]], ['occipucio', () => yol('M4 10C0 70 24 112 62 112C98 110 116 70 112 10', v('piel'), v('deri-k'), 2) + yol('M12 8C10 62 30 102 62 102C92 100 106 62 104 8', v('beyin'), v('kemik-k'), 12) + yol('M12 8C10 62 30 102 62 102C92 100 106 62 104 8', 'none', v('hueso'), 9) + yol('M28 20C36 34 30 44 42 52M56 16C52 34 66 40 60 58M84 22C76 34 88 46 76 60M44 74C56 68 66 80 78 72', 'none', v('beyin-k'), 2), [62, 106]]], 'sacro, talones y occipucio'],
    p: ['Prono', [['tórax', () => yol('M2 40C4 4 114 4 116 40C120 80 98 112 60 114C20 112 -2 80 2 40Z', v('piel'), v('deri-k'), 2) + yol('M14 44C14 18 104 18 104 44C108 74 92 98 62 100M58 100C26 98 10 74 14 44', v('músculo'), v('kemik-k'), 10) + yol('M14 44C14 18 104 18 104 44C108 74 92 98 62 100M58 100C26 98 10 74 14 44', 'none', v('hueso'), 7) + yol('M22 46C24 32 48 30 52 46C56 66 52 84 44 86C30 82 20 66 22 46Z', v('akc'), v('akc-k'), 1.6) + yol('M96 46C94 32 72 30 68 46C66 60 70 72 76 86C88 82 98 66 96 46Z', v('akc'), v('akc-k'), 1.6) + elp(60, 22, 13, 10, v('hueso'), v('kemik-k'), 1.8) + elp(60, 23, 4, 4, v('sinir'), v('sinir-k'), 1.2) + dik(46, 94, 28, 9, 4, v('hueso'), v('kemik-k'), 1.8), [60, 106]], ['rodilla', () => yol('M0 44C30 40 50 40 66 44C92 36 110 10 118 -4L118 44C112 74 98 106 66 112C40 112 20 100 0 98Z', v('piel'), v('deri-k'), 2) + kem('M0 70L48 74', 16) + elp(56, 76, 19, 18, v('hueso'), v('kemik-k'), 2) + kem('M80 62L112 16', 13) + elp(78, 64, 14, 11, v('hueso'), v('kemik-k'), 1.8, 'transform-box:fill-box;transform-origin:center;transform:rotate(30deg)') + elp(62, 101, 15, 6.5, v('hueso'), v('kemik-k'), 2), [62, 108]]], 'tórax y rodillas'],
    o: ['Sentado', [['tuberosidades isquiáticas', () => yol('M-10 -4C-30 50 -20 112 30 112C48 112 56 102 60 92C64 102 72 112 90 112C140 112 150 50 130 -4Z', v('piel'), v('deri-k'), 2) + yol('M6 2C-8 -2 -16 18 0 38C10 46 16 50 20 58C18 76 22 96 32 100C44 98 46 88 44 78C50 72 56 68 59 62L59 52C46 50 38 42 36 30C28 24 18 8 6 2Z', v('hueso'), v('kemik-k'), 2) + yol('M114 2C128 -2 136 18 120 38C110 46 104 50 100 58C102 76 98 96 88 100C76 98 74 88 76 78C70 72 64 68 61 62L61 52C74 50 82 42 84 30C92 24 102 8 114 2Z', v('hueso'), v('kemik-k'), 2) + yol('M38 10C50 4 70 4 82 10C80 28 72 40 60 46C48 40 40 28 38 10Z', v('hueso'), v('kemik-k'), 2) + elp(34, 66, 8, 9, v('piel'), v('kemik-k'), 1.6) + elp(86, 66, 8, 9, v('piel'), v('kemik-k'), 1.6) + elp(6, 54, 11, 11, v('hueso'), v('kemik-k'), 1.8) + elp(114, 54, 11, 11, v('hueso'), v('kemik-k'), 1.8), [32, 106], [88, 106]]], 'tuberosidades isquiáticas']
  };
  VIZ.kl32b_basi = (el) => SEKIL.sahne(el, {
    baslik: 'Puntos de presión y lesión de tejidos profundos según la posición', vb: [660, 380], vbDar: [360, 740], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Posición', liste: ['s', 'p', 'o'].map((d) => ({ d, ad: BAS[d][0] })) },
    param: [{ id: 'z', ad: 'Duración de la presión', min: 0, max: 100, adim: 5, deger: 40 }],
    ciz: (S, t, p) => {
      yaz(el, 'z', p.z < 25 ? 'corta' : p.z < 65 ? 'intermedia' : 'larga'); const B = BAS[p.d][1], u = p.z / 100; let s = '';
      const yer = p.d === 's' ? [[10, 20, 1.15], [196, 24, 1.15], [104, 196, 1.15]] : p.d === 'p' ? [[4, 90, 1.35], [192, 90, 1.35]] : [[76, 90, 1.76]];
      B.forEach(([ad, f, h1, h2], i) => { const [x, y, k] = yer[i]; s += grp(`translate(${x} ${y}) scale(${k})`, (p.d === 'o' ? dik(-36, 110, 192, 26, 9, v('ped'), v('ped-k'), 1.8) : dik(-4, 108, 126, 18, 7, v('ped'), v('ped-k'), 1.8)) + f() + [h1, h2].filter(Boolean).map((h) => halka(h[0], h[1], 9, t)).join('')) + S.t(x + 60 * k, y + (p.d === 'o' ? 136 : 126) * k + 18, ad, { a: 'middle', c: 'b' }); });
      /* büyüteç: deri–yağ–kas–kemik */
      let q = S.t(120, 22, 'Bajo la prominencia ósea', { a: 'middle', c: 'b' }) + '<clipPath id="kl32b-buy"><circle cx="120" cy="142" r="104"/></clipPath><g clip-path="url(#kl32b-buy)">' + dik(10, 30, 220, 230, 0, v('músculo'), 'none', 0);
      for (let i = 0; i < 9; i++) q += yol(`M10 ${70 + i * 13}C70 ${84 + i * 12} 170 ${84 + i * 12} 230 ${70 + i * 13}`, 'none', v('kas-k'), 1.3, 'opacity:.5');
      q += yol('M10 20L230 20L230 50C190 56 170 98 120 100C70 98 50 56 10 50Z', v('hueso'), v('kemik-k'), 3); for (let i = 0; i < 24; i++) q += elp(30 + ((i * 41) % 180), 34 + ((i * 13) % 24), 3, 2.2, v('kemik-k'), 'none', 0, 'opacity:.35');
      for (let i = 0; i < 5; i++) { const e = i / 5; q += elp(120, 104 + 26 * u * (1 - e * 0.3), (24 + 66 * u) * (1 - e * 0.55), (6 + 40 * u) * (1 - e * 0.55), v('nek'), 'none', 0, `opacity:${(0.05 + 0.3 * u).toFixed(2)}`); }
      q += yol('M10 20L230 20L230 50C190 56 170 98 120 100C70 98 50 56 10 50Z', v('hueso'), v('kemik-k'), 3);
      q += yol('M10 176C70 184 170 184 230 176L230 222L10 222Z', v('yag'), v('yag-k'), 1.6); for (let i = 0; i < 34; i++) q += elp(16 + ((i * 37) % 210), 190 + ((i * 11) % 26), 7, 6, 'none', v('yag-k'), 1, 'opacity:.7');
      q += dik(0, 216, 240, 40, 0, v('piel'), v('deri-k'), 1.6) + yol('M0 226C40 222 80 230 120 226S200 222 240 226', 'none', v('deri-k'), 1.4) + elp(120, 228, 30 + 34 * u, 12, VAR('crit'), 'none', 0, `opacity:${(0.12 + 0.36 * u).toFixed(2)}`) + '</g>' + elp(120, 142, 104, 104, 'none', v('mtl-k'), 5);
      q += S.t(120, 62, 'hueso', { a: 'middle', c: 'b k' }) + S.t(120, 134, u > 0.2 ? 'músculo: lesión profunda' : 'músculo', { a: 'middle', c: 'b k' }) + S.t(120, 204, 'grasa', { a: 'middle', c: 'b k' }) + S.t(120, 234, 'piel', { a: 'middle', c: 'b k' });
      /* solma testi */
      const bs = 0.5 - 0.5 * Math.cos(t * 1.6), a = yum(bs * 1.4); [[58, 'normal: blanquea', 0], [182, 'lesión: no blanquea', 1]].forEach(([x, ad, h]) => { q += dik(x - 50, 306, 100, 30, 10, v('piel'), v('deri-k'), 1.8) + elp(x, 318, 32, 10, VAR('crit'), 'none', 0, 'opacity:.55') + (h ? '' : elp(x, 316, 18, 8, v('piel'), 'none', 0, `opacity:${a.toFixed(2)}`)) + grp(`translate(${x + 4} ${n1(296 + 12 * a)}) rotate(14)`, yol('M-9 -26L-9 -2C-9 8 9 8 9 -2L9 -26Z', v('piel'), v('deri-k'), 1.8) + yol('M-5 -14C-5 -20 5 -20 5 -14L5 -4C3 0 -3 0 -5 -4Z', v('hueso'), v('deri-k'), 1.1)) + S.t(x, 356, ad, { a: 'middle', c: 'b k', renk: h ? 'crit' : 'ok' }); });
      return s + yan(S, 374, S.dar ? grp('translate(40 0)', q) : q, 406);
    },
    metin: (p) => `<b>${BAS[p.d][0]}.</b> Regiones de mayor riesgo: ${BAS[p.d][2]}. ${p.z < 25 ? 'El primer signo suele ser el eritema que no blanquea.' : 'El músculo es más sensible a la presión que la piel; aunque la piel parezca sana, el daño profundo puede ser extenso.'} ${K8(1140)}`
  });

  /* ---------- 16) ısırık ---------- */
  VIZ.kl32b_isirik = (el) => SEKIL.sahne(el, {
    baslik: 'Músculos de la mandíbula, lengua y bloques de mordida durante el potencial evocado motor', vb: [660, 400], vbDar: [360, 674], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Bloque de mordida', liste: [{ d: 'y', ad: 'Sin bloque' }, { d: 'v', ad: 'Bloque colocado' }, { d: 'k', ad: 'Bloque desplazado' }] },
    ciz: (S, t, p) => {
      const c = (t % 3.2) / 3.2, uy = c > 0.18 && c < 0.42, kas = yum((c - 0.24) / 0.09) * (1 - yum((c - 0.6) / 0.16)), blok = p.d === 'v', ac = 24 - (blok ? 9 : 21) * kas, zarar = !blok && kas > 0.6; let s = '';
      /* kafatası, zarlar, yarımküreler */
      s += yol('M66 176C40 60 100 8 180 8S320 60 294 176', v('piel'), v('deri-k'), 2) + yol('M82 168C60 70 112 24 180 24S300 70 278 168', v('hava'), v('kemik-k'), 14) + yol('M82 168C60 70 112 24 180 24S300 70 278 168', 'none', v('hueso'), 11) + yol('M84 168C110 178 150 170 180 178C210 170 250 178 276 168', 'none', v('kemik-k'), 12) + yol('M84 168C110 178 150 170 180 178C210 170 250 178 276 168', 'none', v('hueso'), 9);
      [-1, 1].forEach((y) => { const X = (q) => n1(180 + y * q), z = uy ? VAR('warn') : 'none'; s += yol(`M${X(5)} 40C${X(40)} 30 ${X(84)} 56 ${X(90)} 104C${X(94)} 140 ${X(70)} 158 ${X(44)} 160C${X(22)} 160 ${X(6)} 150 ${X(5)} 120Z`, v('beyin'), v('beyin-k'), 2) + yol(`M${X(20)} 38C${X(24)} 52 ${X(16)} 58 ${X(24)} 68M${X(44)} 44C${X(42)} 58 ${X(54)} 62 ${X(48)} 76M${X(66)} 60C${X(58)} 70 ${X(70)} 80 ${X(60)} 90M${X(88)} 94C${X(72)} 96 ${X(74)} 108 ${X(58)} 106M${X(86)} 128C${X(72)} 120 ${X(64)} 134 ${X(50)} 128M${X(8)} 92C${X(20)} 88 ${X(26)} 98 ${X(38)} 94`, 'none', v('beyin-k'), 1.8) + yol(`M${X(22)} 118C${X(30)} 112 ${X(38)} 120 ${X(36)} 130C${X(28)} 136 ${X(20)} 130 ${X(22)} 118Z`, v('hava'), v('beyin-k'), 1.2);
        s += yol(`M${X(64)} 62L${X(30)} 112L${X(16)} 166`, 'none', uy ? VAR('warn') : v('sinir-k'), uy ? 4 : 2.2, 'stroke-dasharray:6 4');
        const e = [180 + y * 70, 20]; s += yol(`M${e[0]} ${e[1]}C${e[0] + y * 10} 0 ${e[0] + y * 24} -4 ${e[0] + y * 40} -6`, 'none', v('ped-k'), 3) + grp(`translate(${e[0]} ${e[1]}) rotate(${y * 36})`, dik(-11, -5, 22, 9, 4, v('mtl'), v('mtl-k'), 1.8)) + (uy ? elp(e[0] - y * 8, 42, 14 + 6 * Math.sin(t * 22), 12, 'none', z, 3) : ''); });
      /* burun boşluğu, sinüs, üst çene, damak */
      s += yol('M116 182L244 182L254 236L232 238L222 224C200 214 160 214 138 224L128 238L106 236Z', v('hueso'), v('kemik-k'), 2) + yol('M122 190L156 190L150 214L128 222Z', v('hava'), v('hava-k'), 1.4) + yol('M238 190L204 190L210 214L232 222Z', v('hava'), v('hava-k'), 1.4) + yol('M164 188L196 188L192 212L168 212Z', v('hava'), v('hava-k'), 1.4) + yol('M180 188V212', 'none', v('kemik-k'), 3);
      const dis = (x, y, d, r) => grp(`translate(${x} ${n1(y)}) scale(1 ${d})`, yol('M-10 -18L-11 -2C-12 8 -6 11 -3 7C0 4 3 4 5 8C9 11 12 6 11 -2L10 -18C6 -24 4 -16 0 -16C-4 -16 -6 -24 -10 -18Z', v('dis'), r || v('kemik-k'), 1.8));
      const dy = ac, yz = 250;
      /* alt çene (hareketli) */
      const alt = [-1, 1].map((y) => { const X = (q) => n1(180 + y * q), Y = (q) => n1(q + dy); return yol(`M${X(76)} ${Y(196)}C${X(90)} ${Y(190)} ${X(94)} ${Y(206)} ${X(90)} ${Y(226)}L${X(86)} ${Y(300)}C${X(80)} ${Y(322)} ${X(58)} ${Y(322)} ${X(50)} ${Y(300)}L${X(50)} ${Y(274)}L${X(74)} ${Y(268)}L${X(78)} ${Y(230)}Z`, v('hueso'), v('kemik-k'), 2.2); }).join('') + [-1, 1].map((y) => dis(180 + y * 62, yz + 14 + dy, 1, '').replace('scale(1 1)', 'scale(1 -1)')).join('');
      /* kaslar */
      const ks = [-1, 1].map((y) => { const X = (q) => n1(180 + y * q), g = 5 * kas, rk = `color-mix(in srgb, var(--crit) ${Math.round(45 * kas)}%, ${v('músculo')})`; return yol(`M${X(108)} 76C${X(128 + g)} 106 ${X(124 + g)} 150 ${X(98)} ${n1(206 + dy)}L${X(84)} ${n1(204 + dy)}C${X(92)} 170 ${X(98)} 120 ${X(108)} 76Z`, rk, v('kas-k'), 1.8) + yol(`M${X(114)} 100C${X(116 + g)} 130 ${X(110)} 170 ${X(94)} ${n1(198 + dy)}M${X(106)} 110C${X(106)} 140 ${X(100)} 170 ${X(90)} ${n1(196 + dy)}`, 'none', v('kas-k'), 1.1, 'opacity:.6') + elp(180 + y * 124, 190, 9, 12, v('hueso'), v('kemik-k'), 2) + yol(`M${X(118)} 196L${X(130)} 200C${X(130 + g)} ${n1(240 + dy / 2)} ${X(116 + g)} ${n1(286 + dy)} ${X(90)} ${n1(304 + dy)}L${X(90)} ${n1(250 + dy)}C${X(98)} 236 ${X(108)} 216 ${X(118)} 196Z`, rk, v('kas-k'), 1.8) + yol(`M${X(122)} 206C${X(120 + g)} 244 ${X(112)} 276 ${X(94)} ${n1(296 + dy)}`, 'none', v('kas-k'), 1.1, 'opacity:.6'); }).join('');
      const yn = (y) => `M${180 + y * 136} 196C${180 + y * 152} 240 ${180 + y * 138} ${300 + dy} ${180 + y * 84} ${334 + dy}`;
      s = yol(`M${180 - 114} 170C30 210 32 ${300 + dy} 96 ${340 + dy}C150 ${352 + dy} 210 ${352 + dy} 264 ${340 + dy}C328 ${300 + dy} 330 210 ${180 + 114} 170Z`, v('piel'), v('deri-k'), 2) + dik(128, 214, 104, 100 + dy, 24, v('mukoza'), 'none', 0) + s;
      const yay = blok ? 42 : 62, ez = zarar ? 1 : 0;
      const dl = yol(`M${180 - yay} ${n1(yz + dy / 2 + 2)}C${180 - yay + 4} ${n1(yz - 16 + dy / 2)} 150 ${n1(228 + dy / 2)} 180 ${n1(232 + dy / 2)}S${180 + yay - 4} ${n1(yz - 16 + dy / 2)} ${180 + yay} ${n1(yz + dy / 2 + 2)}C${180 + yay - 4} ${n1(yz + 16 + dy / 2)} 226 ${n1(300 + dy)} 204 ${n1(306 + dy)}L156 ${n1(306 + dy)}C134 ${n1(300 + dy)} ${180 - yay + 4} ${n1(yz + 16 + dy / 2)} ${180 - yay} ${n1(yz + dy / 2 + 2)}Z`, v('lengua'), v('kas-k'), 2) + yol(`M180 ${n1(234 + dy / 2)}V${n1(300 + dy)}M150 ${n1(246 + dy / 2)}C160 ${n1(262 + dy / 2)} 160 ${n1(280 + dy)} 156 ${n1(298 + dy)}M210 ${n1(246 + dy / 2)}C200 ${n1(262 + dy / 2)} 200 ${n1(280 + dy)} 204 ${n1(298 + dy)}`, 'none', v('kas-k'), 1.2, 'opacity:.6');
      s += ks + alt + dl + [-1, 1].map((y) => dis(180 + y * 62, yz - 10, 1)).join('');
      /* oral tüp kesiti */
      s += elp(180, 224 + dy * 0.1, 9, 9, v('tup'), v('ped-k'), 2) + elp(180, 224 + dy * 0.1, 5, 5, v('hava'), v('ped-k'), 1);
      if (p.d !== 'y') [-1, 1].forEach((y) => { const x = 180 + y * (blok ? 63 : 84), yy = blok ? yz + dy / 2 + 2 : yz + 14; s += dik(x - (blok ? 14 : 8), yy - (blok ? 7.5 : 14), blok ? 28 : 16, blok ? 15 : 28, 5, v('bloque'), VAR(blok ? 'ok' : 'crit'), 2.6); });
      if (zarar) s += halka(180 - 60, yz + dy / 2 + 2, 12, t) + halka(180 + 60, yz + dy / 2 + 2, 12, t);
      s += S.t(S.dar ? 4 : 0, 18, 'electrodo de estimulación', { c: 'b k', renk: uy ? 'warn' : 'ink' }) + S.t(356, 56, 'temporal', { a: 'end', c: 'k' }) + S.t(356, 352, 'masetero', { a: 'end', c: 'k' }) + S.cizgi([[322, 338], [294, 270]], { renk: 'muted', w: 1.2 }) + S.t(180, 384, p.d === 'y' ? 'borde de la lengua entre los dientes' : blok ? 'bloque entre los molares, lengua libre' : 'bloque en la mejilla, borde de la lengua de nuevo entre los dientes', { a: 'middle', c: 'b k', renk: blok ? 'ok' : 'crit' }) + S.t(180, 292 + dy, 'lengua', { a: 'middle', c: 'b k' });
      /* veri */
      let q = S.t(0, 30, 'Frecuencia de lesión', { c: 'b k' }) + S.t(0, 60, '0,14–0,63%', { c: 'b', renk: 'crit' }) + S.t(0, 110, 'Lugar de la lesión', { c: 'b k' }); for (let i = 0; i < 10; i++) { const D = i < 8; q += grp(`translate(${11 + i * 23} 136)`, D ? yol('M-8 -12C-8 -18 8 -18 8 -12L9 6C8 16 -8 16 -9 6Z', v('lengua'), v('kas-k'), 1.6) + yol('M0 -12V6', 'none', v('kas-k'), 1.1) : yol('M-8 -12L-8 2C-8 12 -4 14 -2 4C0 2 2 4 3 8C6 14 8 10 8 2L8 -12C4 -18 -4 -18 -8 -12Z', v('dis'), v('kemik-k'), 1.6)); }
      q += S.t(0, 176, 'lengua ≈ 80%', { c: 'b k' }) + S.t(234, 176, 'labio, diente', { a: 'end', c: 'k m' }) + S.t(0, 222, 'Lesionados que precisaron sutura', { c: 'b k' }) + dik(0, 234, 230, 16, 6, 'none', VAR('line'), 1.6) + dik(230 * 0.15, 234, 230 * 0.08, 16, 2, VAR('crit'), 'none', 0) + S.t(230 * 0.15, 270, '15–23%', { c: 'b k', renk: 'crit' }) + S.t(230, 270, '100%', { a: 'end', c: 'k m' });
      return s + yan(S, 388, S.dar ? grp('translate(40 0)', q) : q);
    },
    metin: (p) => `El estímulo contrae los músculos temporal y masetero, y la mandíbula se cierra. ${{ y: 'La lengua entre los dientes queda aplastada.', v: 'Un bloque bilateral puede ayudar a evitar la mordedura de la lengua; vuelva a comprobar su posición durante todo el caso.', k: 'Un bloque desplazado no protege; la lengua vuelve a quedar entre los dientes.' }[p.d]} ${K8(1141)}`
  });

  /* ---------- 17) ameliyathane dışı masalar ---------- */
  VIZ.kl32b_nora = (el) => SEKIL.sahne(el, {
    baslik: 'Capacidad de las mesas para adoptar la posición de Trendelenburg', vb: [660, 406], vbDar: [360, 604], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Entorno', liste: [{ d: 'a', ad: 'Mesa de quirófano' }, { d: 'g', ad: 'Sala de procedimientos' }, { d: 'e', ad: 'Camilla de endoscopia' }, { d: 'm', ad: 'MR' }] },
    param: [{ id: 'e', ad: 'Pedir Trendelenburg', min: 0, max: 1, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      yaz(el, 'e', p.e ? 'sí' : 'no'); const ame = p.d === 'a', f = ame && p.e ? 15 : 0, k = S.dar ? 1 : 1.16, zem = 318; let s = '', ust = '', dev = '', on = '';
      s += yol(`M0 ${zem}H360`, 'none', VAR('line'), 3);
      const yum1 = dik(24, 196, 312, 13, 6, v('ped'), v('ped-k'), 2);
      if (ame) { dev = dik(118, 300, 130, 16, 6, v('mtl-d'), v('mtl-k'), 2) + dik(156, 236, 52, 66, 5, v('mtl'), v('mtl-k'), 2) + [248, 262, 276, 290].map((y) => yol(`M158 ${y}H206`, 'none', v('mtl-d'), 3)).join(''); ust = dik(24, 209, 92, 9, 3, v('mtl'), v('mtl-k'), 1.8) + dik(120, 209, 118, 9, 3, v('mtl'), v('mtl-k'), 1.8) + dik(242, 209, 94, 9, 3, v('mtl'), v('mtl-k'), 1.8) + [118, 240].map((x) => elp(x, 214, 7, 7, v('mtl-d'), v('mtl-k'), 1.8)).join('') + dik(150, 218, 64, 14, 4, v('mtl-d'), v('mtl-k'), 1.8); }
      if (p.d === 'g') { dev = dik(252, 216, 44, 92, 5, v('mtl'), v('mtl-k'), 2) + dik(232, 304, 88, 13, 5, v('mtl-d'), v('mtl-k'), 2) + dik(0, 40, 30, 276, 8, v('cih'), v('mtl-k'), 2) + yol('M100 292C20 292 14 78 100 70', 'none', v('mtl-k'), 24) + yol('M100 292C20 292 14 78 100 70', 'none', v('cih'), 19) + yol('M96 285C34 278 30 92 96 80', 'none', 'rgba(255,255,255,.35)', 3) + dik(84, 262, 56, 40, 7, v('cih'), v('mtl-k'), 2) + dik(94, 254, 36, 10, 3, v('mtl-d'), v('mtl-k'), 1.6) + dik(72, 58, 80, 34, 6, v('cih'), v('mtl-k'), 2) + dik(78, 92, 68, 8, 2, v('mtl-d'), v('mtl-k'), 1.6); on = yol('M96 252L84 102L140 102L128 252Z', VAR('c-basic'), 'none', 0, 'opacity:.14') + dik(250, 34, 100, 62, 5, '#10191E', v('mtl-k'), 3) + yol('M262 84C276 70 270 58 288 54C300 50 300 70 318 62C328 56 336 50 342 44M288 54C290 46 296 42 300 40M304 64C308 74 318 78 326 84', 'none', '#B9C7CC', 2.4) + yol('M300 34V18', 'none', v('mtl-k'), 5); ust = dik(24, 209, 312, 7, 3, v('mtl-d'), v('mtl-k'), 1.6); }
      if (p.d === 'e') { dev = [60, 296].map((x) => elp(x, 306, 12, 12, v('mtl-d'), v('mtl-k'), 2.4) + elp(x, 306, 4, 4, v('mtl'), 'none', 0) + dik(x - 5, 262, 10, 34, 2, v('mtl'), v('mtl-k'), 1.6)).join('') + dik(44, 254, 268, 12, 5, v('mtl'), v('mtl-k'), 2) + dik(120, 216, 20, 40, 3, v('mtl'), v('mtl-k'), 1.8) + dik(220, 216, 20, 40, 3, v('mtl'), v('mtl-k'), 1.8); ust = dik(24, 209, 312, 9, 4, v('mtl'), v('mtl-k'), 1.8); on = yol('M120 206V176H236V206M149 176V206M178 176V206M207 176V206', 'none', v('mtl-k'), 5) + yol('M120 206V176H236V206M149 176V206M178 176V206M207 176V206', 'none', v('mtl'), 2.6); dev = dik(2, 20, 78, 52, 5, '#10191E', v('mtl-k'), 3) + elp(41, 46, 22, 20, '#B4605A', 'none', 0) + elp(41, 46, 13, 12, '#8B3F3C', 'none', 0) + elp(42, 47, 6, 5, '#2B1010', 'none', 0) + dik(34, 74, 14, 24, 2, v('mtl'), v('mtl-k'), 1.6) + dik(6, 98, 70, 24, 4, v('cih'), v('mtl-k'), 2) + dik(6, 126, 70, 24, 4, v('cih'), v('mtl-k'), 2) + elp(62, 110, 5, 5, v('mtl-d'), v('mtl-k'), 1.3) + elp(62, 138, 5, 5, v('mtl-d'), v('mtl-k'), 1.3) + dik(10, 152, 62, 30, 3, v('mtl'), v('mtl-k'), 1.6) + yol('M62 110C110 100 120 130 102 140C86 148 84 120 108 118C130 118 128 150 112 168', 'none', v('sonda'), 5) + dev; }
      if (p.d === 'm') { dev = dik(210, 220, 120, 88, 8, v('cih'), v('mtl-k'), 2) + yol('M216 250H324M216 278H324', 'none', v('mtl-k'), 1.4) + yol('M20 60C20 40 36 30 60 30H164C184 30 196 42 196 62V296C196 308 188 316 176 316H40C28 316 20 308 20 296Z', v('cih'), v('mtl-k'), 2.6) + yol('M46 42V306M170 42V306', 'none', v('mtl-k'), 1.4, 'opacity:.5') + dik(20, 144, 176, 92, 4, v('hava'), v('mtl-k'), 2) + yol('M20 144C34 160 34 220 20 236M196 144C182 160 182 220 196 236', 'none', v('mtl-k'), 2) + dik(178, 70, 12, 40, 3, v('mtl-d'), v('mtl-k'), 1.4); ust = dik(24, 209, 312, 9, 4, v('cih'), v('mtl-k'), 1.8); }
      /* dolaşım modeli: bacak veni → vena kava → kalp */
      const vy = 180, V = 'M326 184C296 176 250 188 206 184C176 180 150 182 128 170', hz = ame && p.e ? 0.32 : 0.09, bw = ame && p.e ? 13 : 20;
      let m = yol('M330 184C300 178 262 186 226 184', 'none', v('ven-k'), bw + 3) + yol('M330 184C300 178 262 186 226 184', 'none', v('ven'), bw) + boru('M234 184C196 182 160 186 128 168', ame && p.e ? 16 : 10, 'ven') + [262, 296].map((x) => yol(`M${x + 5} ${184 - bw / 2}L${x - 2} 184L${x + 5} ${184 + bw / 2}`, 'none', v('ven-k'), 1.8)).join('') + kalp(110, 154, 0.62, Math.pow(Math.max(0, Math.sin(t * 6)), 3), -80);
      m += S.akis(egri([328, 184], [290, 176], [240, 190], [128, 168], 16), t, { renk: v('ven-k'), n: ame && p.e ? 9 : 5, hiz: hz, r: 3.6 });
      const yuk = `<g transform="rotate(${-f} 180 214)">${ust}${yum1}${m}</g>`;
      s += dev + yuk + on;
      s = grp(S.dar ? 'translate(0 10)' : `translate(0 4) scale(${k})`, s);
      const Z = (x, y) => (S.dar ? [x, y + 10] : [x * k, y * k + 4]);
      s += S.t(...Z(p.d === 'e' || p.d === 'g' ? 160 : 24, p.d === 'm' ? 20 : p.d === 'a' ? 60 : 20), { a: 'mesa articulada con columna', g: 'mesa flotante, arco en C', e: 'camilla y torre de endoscopia', m: 'imán y cama deslizante' }[p.d], { c: 'b k', a: p.d === 'e' || p.d === 'g' ? 'middle' : undefined });
      const bs = Z(24, 250); s += S.t(...Z(p.d === 'm' ? 26 : 8, ame && p.e ? 284 : p.d === 'g' ? 336 : 246), 'cabeza', { c: 'b k', renk: 'muted' }) + S.t(...Z(330, ame && p.e ? 110 : 160), 'vena de la pierna', { a: 'end', c: 'b k', renk: 'basic' });
      if (p.e) s += ame ? S.t(...Z(180, 338), 'mesa inclinada', { a: 'middle', c: 'b', renk: 'ok' }) : S.t(...Z(200, 338), 'a menudo no hay inclinación: la mesa quedó plana', { a: 'middle', c: 'b k', renk: 'crit' });
      const on2 = ame && p.e; let q = S.t(100, 34, 'Retorno venoso', { a: 'middle', c: 'b' }) + kadran(S, 100, 120, 58, on2 ? 0.74 : 0.3, { bant: [0, on2 ? 0.74 : 0.3], renk: on2 ? 'ok' : 'warn' }) + S.t(100, 212, on2 ? 'aumentó ↑' : p.e ? 'sin cambios' : 'paciente hipotenso', { a: 'middle', c: 'b', renk: on2 ? 'ok' : p.e ? 'crit' : 'ink' }) + S.t(100, 234, 'esquemático', { a: 'middle', c: 'k m' });
      return s + (S.dar ? grp('translate(80 356)', q) : yan(S, 0, q, 448));
    },
    metin: (p) => (p.d === 'a' ? (p.e ? 'La mesa de quirófano se inclina con la cabecera hacia abajo; el retorno venoso puede aumentar.' : 'Esta mesa de quirófano permite bajar la cabecera inclinando la mesa.') : (p.e ? 'En este tipo de mesas a menudo no hay Trendelenburg; en ese caso el retorno venoso no se puede aumentar con la inclinación.' : 'En estas mesas, pensadas para el paciente despierto, compruebe si se pueden inclinar antes del procedimiento.')) + ` ${K8(1141)}`
  });
})();
