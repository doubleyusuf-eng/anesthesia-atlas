(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const v = (ad) => `var(--kl32a-${ad})`;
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
  const rozet = (S, x, y, s, o) => `<g class="kl32a-rz">${S.rozet(x, y, s, o)}</g>`;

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
    + elp(24, 20, 14, 9, v('cerebro'), v('beyin-k'), 1.4) + yol('M13 18C20 16 30 17 36 21M13 23C20 21 29 22 34 26', 'none', v('beyin-k'), 1)
    + yol('M-38 8C-44 -14 -26 -32 -2 -32C24 -33 42 -18 40 2C39 14 28 14 16 14C6 14 0 20 -12 20C-26 22 -36 18 -38 8Z', v('cerebro'), v('beyin-k'), 1.8)
    + yol('M-30 -8C-22 -14 -18 -4 -10 -10M-14 -24C-8 -16 -2 -22 4 -14M-2 6C4 -4 12 2 18 -6M14 -26C14 -18 24 -18 24 -10M-28 6C-20 2 -16 10 -8 6M28 -2C30 2 34 0 36 4', 'none', v('beyin-k'), 1.5));

  /* Gövde orta hat kesiti, sırtüstü yatar durumda: baş solda, ön duvar üstte (360×250).
     o: k (diyafram kubbesinin x'i), gog (göğüs duvarı hareketi), kar (karın duvarının y'si), atel 0–1, vci, epi (genişlik), vciBas */
  function kesit(o) {
    const k = o.k, g = o.gog || 0, kar = o.kar == null ? 46 : o.kar, id = 'kl32a-' + o.id;
    const on = `M6 92C40 88 62 62 96 ${n1(50 - g)}C130 ${n1(40 - g)} 178 ${n1(38 - g)} 214 ${n1(44 - g / 2)}C236 ${n1((44 + kar) / 2)} 252 ${n1(kar)} 284 ${n1(kar)}C314 ${n1(kar)} 330 56 354 60`;
    let s = yol(`${on}L354 240C250 236 110 246 6 226Z`, v('deri'), v('deri-k'), 2);
    s += yol(on, 'none', v('kas'), 7, 'opacity:.75;transform:translateY(7px);stroke-linecap:butt');
    /* omurga: cisimler, diskler, kanal, dikensi çıkıntılar */
    for (let i = 0; i < 16; i++) { const x = 14 + i * 21.4; s += dik(x + 16.4, 187, 5, 17, 2, v('hava'), v('hava-k'), 0.8) + dik(x, 185, 16.6, 21, 3.5, v('kemik'), v('kemik-k'), 1.3) + yol(`M${n1(x + 3)} 219L${n1(x + 13)} 219L${n1(x + 19)} 232L${n1(x + 11)} 233Z`, v('kemik'), v('kemik-k'), 1.1); }
    s += yol('M8 212L354 212', 'none', v('sinir-k'), 10) + yol('M8 212L354 212', 'none', v('sinir'), 7.5);
    if (o.epi) { let a = 'M20 208', b = 'M20 217'; for (let i = 0; i < 31; i++) { a += `q5.3 ${i % 2 ? 3.6 : -3.6} 10.6 0`; b += `q5.3 ${i % 2 ? -3 : 3} 10.6 0`; } s += yol(a, 'none', v('ven-k'), o.epi + 1.6) + yol(a, 'none', v('ven'), o.epi) + yol(b, 'none', v('ven-k'), o.epi + 1.2) + yol(b, 'none', v('ven'), o.epi * 0.8); for (let i = 1; i < 16; i++) s += yol(`M${n1(11.5 + i * 21.4)} 208L${n1(11.5 + i * 21.4)} 180`, 'none', v('ven'), o.epi * 0.6); }
    /* göğüs kafesi */
    s += grp(`translate(0 ${n1(-g)})`, yol('M98 64L190 54', 'none', v('kemik-k'), 10) + yol('M98 64L190 54', 'none', v('kemik'), 7.4));
    /* akciğer + diyafram */
    const akc = `M72 120C74 88 96 ${n1(74 - g)} 122 ${n1(70 - g)}L212 ${n1(62 - g)}C${n1(k + 4)} 82 ${n1(k - 4)} 146 ${n1(o.kAlt || 250)} 178L104 178C82 174 70 150 72 120Z`;
    s += `<clipPath id="${id}-a"><path d="${akc}"/></clipPath>` + yol(akc, v('akc'), v('akc-k'), 2);
    s += `<g clip-path="url(#${id}-a)">` + yol(`M112 ${n1(60 - g)}C130 110 150 140 ${n1(k + 20)} 172M96 124C130 118 160 112 ${n1(k)} 108M112 122C130 140 150 152 170 168M120 120C136 106 150 92 168 82M140 116C156 126 170 132 ${n1(k - 2)} 140`, 'none', v('akc-k'), 1.6, 'opacity:.5')
      + (o.atel ? yol(`M60 ${n1(181 - 26 * o.atel)}C120 ${n1(178 - 24 * o.atel)} 180 ${n1(170 - 34 * o.atel)} 270 ${n1(160 - 44 * o.atel)}L270 190L60 190Z`, v('atel'), 'none', 0, 'opacity:.85') : '') + '</g>';
    s += soluk('M6 106C40 106 70 108 104 119', 10) + soluk('M104 119L132 112M104 119L128 134', 5);
    /* karın içeriği */
    const ky = (y) => kar + 12 + (y - 58) * ((168 - kar - 12) / 110);
    s += yol(`M${n1(k + 6)} ${n1(ky(70))}C${n1(k - 2)} ${n1(ky(100))} ${n1(k + 4)} ${n1(ky(142))} ${n1(k + 46)} ${n1(ky(164))}C${n1(k + 62)} ${n1(ky(150))} ${n1(k + 60)} ${n1(ky(112))} 272 ${n1(ky(66))}C250 ${n1(ky(56))} 226 ${n1(ky(58))} ${n1(k + 6)} ${n1(ky(70))}Z`, v('kc'), v('kc-k'), 1.8);
    const b1 = `M276 ${n1(ky(76))}C296 ${n1(ky(58))} 326 ${n1(ky(66))} 332 ${n1(ky(82))}C336 ${n1(ky(98))} 296 ${n1(ky(88))} 286 ${n1(ky(104))}C282 ${n1(ky(120))} 330 ${n1(ky(108))} 336 ${n1(ky(124))}C338 ${n1(ky(142))} 290 ${n1(ky(128))} 280 ${n1(ky(146))}C284 ${n1(ky(162))} 320 ${n1(ky(150))} 340 ${n1(ky(156))}`;
    s += yol(b1, 'none', v('brs-k'), 15) + yol(b1, 'none', v('brs'), 12) + yol(b1, 'none', v('brs-k'), 12, 'stroke-dasharray:1.2 8;stroke-linecap:butt;opacity:.5');
    if (o.vci) {
      /* vena kava inferior: genişliği karın basısıyla değişir */
      const w = o.vci, w2 = o.vciBas || w;
      s += yol(`M352 ${172 - w / 2}C330 ${172 - w / 2} 318 ${172 - w2 / 2} 300 ${172 - w2 / 2}C280 ${172 - w2 / 2} 262 ${170 - w / 2} 246 ${168 - w / 2}C222 ${160 - w / 2} 206 150 192 ${138 - w / 2}L184 ${138 + w / 2}C206 ${158 + w / 2} 226 ${168 + w / 2} 246 ${169 + w / 2}C262 ${172 + w / 2} 280 ${172 + w2 / 2} 300 ${172 + w2 / 2}C318 ${172 + w2 / 2} 330 ${172 + w / 2} 352 ${172 + w / 2}Z`, v('ven'), v('ven-k'), 1.8);
    }
    s += yol(`M212 ${n1(62 - g)}C${n1(k + 4)} 82 ${n1(k - 4)} 146 ${n1(o.kAlt || 250)} 178`, 'none', v('kas'), 5.5) + yol(`M212 ${n1(62 - g)}C${n1(k + 4)} 82 ${n1(k - 4)} 146 ${n1(o.kAlt || 250)} 178`, 'none', v('kalp-k'), 1);
    if (o.kalp) s += kalp(168, 118, 0.72, o.atim || 0, -62);
    return s;
  }

  /* eksen takımı: şematik ya da sayılı küçük grafik */
  function eksen(S, x, y, w, h, o) {
    const X = (u) => x + ((u - o.x[0]) / (o.x[1] - o.x[0])) * w, Y = (u) => y + h - ((u - o.y[0]) / (o.y[1] - o.y[0])) * h;
    let s = '';
    (o.xt || []).forEach((u) => { s += `<line x1="${n1(X(u))}" x2="${n1(X(u))}" y1="${y}" y2="${y + h}" class="sk-izgara"/>` + S.t(X(u), y + h + 17, tr(u), { a: 'middle', c: 'k m' }); });
    (o.yt || []).forEach((u) => { s += `<line x1="${x}" x2="${x + w}" y1="${n1(Y(u))}" y2="${n1(Y(u))}" class="sk-izgara"/>` + S.t(x - 6, Y(u) + 5, tr(u), { a: 'end', c: 'k m' }); });
    s += `<path d="M${x} ${y}V${y + h}H${x + w}" class="sk-eksen"/>` + S.t(x + w / 2, y + h + (o.xt ? 36 : 20), o.xad, { a: 'middle', c: 'k' });
    if (o.yad) s += S.t(x, y - 10, o.yad, { c: 'k' });
    return { s, X, Y };
  }
  const cizgiF = (f, a, b, A, n = 90) => { const r = []; for (let i = 0; i <= n; i++) { const u = a + ((b - a) * i) / n; r.push([A.X(u), A.Y(f(u))]); } return r; };
  const yum = (u) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };

  /* ---------- 1) baroreseptör refleksi ---------- */
  VIZ.kl32a_refleks = (el) => SEKIL.sahne(el, {
    baslik: 'Paso al supino y efectos circulatorios de la anestesia', vb: [660, 320], vbDar: [360, 540], hareket: true, sure: 10,
    secenek: { id: 'd', ad: 'Situación', liste: [{ d: 'u', ad: 'Despierto' }, { d: 'g', ad: 'Anestesia general' }, { d: 's', ad: 'Espinal/epidural' }, { d: 'p', ad: 'Presión positiva + PEEP' }] },
    ciz: (S, t, p) => {
      const u = p.d === 'u', g = p.d === 'g', sp = p.d === 's', pp = p.d === 'p';
      const don = u ? yum((t - 1) / 1.4) : 1, aci = 90 * (1 - don), olc = 0.74 + 0.26 * don, at = Math.pow(Math.max(0, Math.sin(t * 6.5)), 3);
      const vw = u ? 17 - 5 * don : g ? 18 : sp ? 21 : 14, aw = g ? 13 : sp ? 12 : 9;
      const vci = 'M352 176C310 176 268 178 236 174C214 170 206 158 196 148';
      const aort = 'M186 118C176 82 142 84 134 116C128 148 146 204 190 206L352 206';
      let s = '';
      /* omurilik */
      s += yol('M60 138C64 176 92 236 136 240L350 240', 'none', v('sinir-k'), 10) + yol('M60 138C64 176 92 236 136 240L350 240', 'none', v('sinir'), 7);
      s += beyin(50, 92, 0.92);
      s += boru(vci, vw, 'ven') + boru(aort, aw, 'art') + boru('M142 94C124 84 104 92 84 100', 6, 'art') + elp(112, 89, 10, 7, v('art'), v('art-k'), 1.6);
      /* bacak ven kapakçıkları */
      [300, 328].forEach((x) => { s += yol(`M${x + 5} ${176 - vw / 2}L${x - 3} 175M${x + 5} ${176 + vw / 2}L${x - 3} 177`, 'none', v('ven-k'), 1.8); });
      /* splanknik yatak: bağırsak kıvrımı + besleyen damarlar */
      s += boru('M262 204C254 170 256 138 272 120', aw * 0.55, 'art') + boru('M310 118C322 138 318 158 300 172', vw * 0.5, 'ven');
      const b = 'M266 96C284 74 318 80 322 98C322 114 282 98 278 114C282 128 306 122 318 126';
      s += yol(b, 'none', v('brs-k'), 15) + yol(b, 'none', v('brs'), 12) + yol(b, 'none', v('brs-k'), 12, 'stroke-dasharray:1.2 8;stroke-linecap:butt;opacity:.5');
      s += kalp(184, 132, 0.86, at, -20);
      /* kan akışı */
      const V = egri([350, 176], [310, 176], [268, 178], [236, 174]).concat(egri([236, 174], [214, 170], [206, 158], [196, 148], 6));
      s += S.akis(V, t, { renk: v('ven-k'), n: u ? (t < 1 ? 4 : t < 5 ? 11 : 7) : pp ? 4 : sp ? 4 : 7, hiz: u ? (t < 1 ? 0.08 : t < 5 ? 0.5 : 0.3) : pp ? 0.14 : sp ? 0.12 : 0.28, r: 3.4 });
      s += S.akis(egri([134, 116], [128, 148], [146, 204], [190, 206], 10).concat([[350, 206]]), t, { renk: v('art-k'), n: 8, hiz: sp || pp ? 0.16 : 0.3, r: 2.8 });
      /* duyu (afferent) ve sempatik (efferent) hatlar */
      const uy = u ? Math.max(0, Math.min(1, (t - 2.6) / 0.8)) : 0, so = u ? 1 : g || sp ? 0.45 : 0.8;
      const glo = [[110, 96], [98, 116], [84, 126], [70, 128]], vag = [[134, 150], [116, 168], [92, 166], [68, 142]];
      const sem1 = [[150, 236], [160, 206], [168, 182], [174, 166]], sem2 = [[290, 236], [284, 214], [272, 186], [264, 166]];
      const hat = (P, r, ks) => `<g style="opacity:${so}">${S.cizgi(P, { renk: 'paper', w: 5.5 })}${S.cizgi(P, { renk: r, w: 2.6, kesik: ks })}</g>`;
      s += hat(glo, 'accent', g) + hat(vag, 'accent', g) + hat(sem1, 'warn', g) + hat(sem2, 'warn', g || sp);
      [[112, 89], [134, 150]].forEach(([x, y]) => { s += elp(x, y, 5 + 3 * uy * (0.5 + 0.5 * Math.sin(t * 8)), 5 + 3 * uy * (0.5 + 0.5 * Math.sin(t * 8)), 'var(--accent)', 'var(--paper)', 1.6); });
      if (uy) s += S.akis(glo, t, { renk: 'accent', n: 2, hiz: 1.1, r: 3.6 }) + S.akis(vag, t, { renk: 'accent', n: 3, hiz: 0.9, r: 3.6 });
      if (sp) s += yol('M210 230L350 230L350 250L210 250Z', 'var(--crit)', 'none', 0, 'opacity:.3') + yol('M274 200L290 212M290 200L274 212', 'none', 'var(--crit)', 3.4);
      let r = grp(`translate(180 160) rotate(${n1(aci)}) scale(${olc.toFixed(3)}) translate(-180 -160)`, s);
      if (pp) {
        [[176, 46, 176, 76], [226, 62, 210, 92], [232, 150, 218, 142]].forEach(([a, c, d, e]) => { r += S.ok([[a, c], [d, e]], { renk: 'crit', w: 4 }); });
        r += S.t(176, 34, 'presión intratorácica ↑', { a: 'middle', c: 'b', renk: 'crit' }) + S.ok([[350, 191], [304, 191]], { renk: 'basic', w: 2 }) + S.t(352, 228, 'gradiente venoso ↓', { a: 'end', c: 'k' });
      }
      if (don > 0.98) {
        if (!pp) r += S.t(118, 70, 'seno carotídeo', { a: 'middle', c: 'k' });
        r += S.t(54, 44, 'cerebro', { a: 'middle', c: 'k m' }) + S.t(8, 188, 'vago', { c: 'k', renk: 'accent' }) + S.cizgi([[46, 182], [84, 166]], { renk: 'accent', w: 1 });
        r += S.t(6, 160, 'IX', { c: 'b k', renk: 'accent' }) + S.cizgi([[22, 154], [76, 128]], { renk: 'accent', w: 1 });
        r += S.t(352, 270, sp ? 'bloqueo simpático' : 'eferencia simpática', { a: 'end', c: 'k', renk: sp ? 'crit' : 'warn' }) + S.t(292, 66, 'lecho esplácnico', { a: 'middle', c: 'k' }) + S.t(12, 270, g || sp ? 'vasos dilatados' : 'vena cava y aorta', { c: 'k m' });
      } else r += S.t(16, 30, 'de pie', { c: 'b' });
      /* zaman eğrisi */
      const gx = S.dar ? 30 : 396, gy = S.dar ? 326 : 62, A = eksen(S, gx, gy, S.dar ? 310 : 242, S.dar ? 164 : 190, { x: [0, 10], y: [0, 10], xad: 'tiempo (esquemático)', yad: 'cambio esquemático' });
      r += A.s + `<rect x="${A.X(0)}" y="${A.Y(6)}" width="${A.X(10) - A.X(0)}" height="${A.Y(4) - A.Y(6)}" style="fill:var(--ok-soft);opacity:.9"/>` + S.t(A.X(10) - 4, sp || pp ? A.Y(6) - 6 : A.Y(4) + 15, 'rango estrecho de PA', { a: 'end', c: 'k m' });
      const d1 = 1.2;
      const kd = u ? (x) => 5 + 3.6 * yum((x - d1) / 1.6) - 3.3 * yum((x - 4) / 3) : g ? (x) => 5 : sp ? (x) => 5 - 2.7 * yum((x - d1) / 3) : (x) => 5 - 2.4 * yum((x - d1) / 2.2);
      const kb = u ? (x) => 5 + 0.9 * yum((x - d1 - 0.5) / 1.4) - 0.8 * yum((x - 4) / 2.6) : g ? (x) => 5 : sp ? (x) => 5 - 3.5 * yum((x - d1) / 3) : null;
      if (g) {
        const ust = cizgiF((x) => 5 + 3.9 * yum((x - d1) / 1.8) * (1 - 0.35 * yum((x - 4) / 6)), 0, 10, A), alt = cizgiF((x) => 5 - 3.9 * yum((x - d1) / 1.8) * (1 - 0.35 * yum((x - 4) / 6)), 0, 10, A);
        r += yol(S.d(ust.concat(alt.reverse())) + 'Z', 'var(--c-clin)', 'none', 0, 'opacity:.22') + S.cizgi(ust, { renk: 'clin', w: 2.6 }) + S.cizgi(alt.reverse(), { renk: 'clin', w: 2.6 }) + S.t(A.X(6.3), A.Y(9) - 9, 'oscilación de la PA', { a: 'middle', c: 'b k', renk: 'clin' }) + S.t(A.X(6.3), A.Y(6.9), 'puede subir o bajar', { a: 'middle', c: 'k m' });
      } else {
        r += S.cizgi(cizgiF(kd, 0, 10, A), { renk: 'accent', w: 3 }); if (kb) r += S.cizgi(cizgiF(kb, 0, 10, A), { renk: 'clin', w: 3 });
        r += u ? S.t(A.X(3.4), A.Y(8.6) - 9, 'gasto cardiaco', { a: 'middle', c: 'b k', renk: 'accent' }) + S.t(A.X(6.9), A.Y(6.35), 'PA', { c: 'b k', renk: 'clin' })
          : S.t(A.X(5.6), A.Y(sp ? 2.9 : 3.2), 'gasto cardiaco', { c: 'b k', renk: 'accent' }) + (sp ? S.t(A.X(5.6), A.Y(0.6), 'PA', { c: 'b k', renk: 'clin' }) : '');
        r += S.daire(A.X(t), A.Y(kd(t)), 5, { dolgu: 'accent', renk: 'paper', w: 2 });
      }
      return r + S.cizgi([[A.X(t), A.Y(0)], [A.X(t), A.Y(10)]], { renk: 'muted', w: 1, kesik: true });
    },
    metin: (p) => ({
      u: `<b>Despierto.</b> Al acostarse, aumentan el retorno venoso y el volumen sistólico; se estimulan los barorreceptores de la aorta (vago) y del seno carotídeo (glosofaríngeo). ${K8(1122)} Al final, la frecuencia cardiaca y el gasto disminuyen hasta un nuevo equilibrio. ${K8(1122)}`,
      g: `<b>Anestesia general.</b> Muchos agentes inhalatorios e intravenosos dilatan los vasos y suprimen la respuesta refleja. ${K8(1122)} La respuesta hemodinámica al cambio de posición es más exagerada. ${K8(1122)}`,
      s: `<b>Espinal/epidural.</b> En los dermatomas bloqueados disminuye la actividad simpática, la precarga baja y la respuesta del corazón puede quedar suprimida. ${K8(1122)}`,
      p: `<b>Presión positiva + PEEP.</b> La presión intratorácica media aumenta y se reduce el gradiente de presión venosa de la periferia a la aurícula derecha; el gasto puede disminuir. ${K8(1122)}`
    })[p.d]
  });

  /* ---------- 2) diyafram ve FRC ---------- */
  const SOL = {
    a: { k: 222, amp: 12, g: 5, atel: 0, frc: 7.2, vt: 1.1 },
    s: { k: 204, amp: 13, g: 1.5, atel: 0, frc: 5.6, vt: 1 },
    g: { k: 180, amp: 5, g: 1, atel: 1, frc: 4, vt: 0.5 },
    p: { k: 192, amp: 15, g: 5, atel: 0.4, frc: 4.9, vt: 1.4 }
  };
  VIZ.kl32a_solunum = (el) => SEKIL.sahne(el, {
    baslik: 'Posición del diafragma y capacidad residual funcional', vb: [660, 330], vbDar: [360, 520], hareket: true, sure: 12,
    secenek: { id: 'd', ad: 'Situación', liste: [{ d: 'a', ad: 'De pie' }, { d: 's', ad: 'Supino, despierto' }, { d: 'g', ad: 'Anestesia general, espontánea' }, { d: 'p', ad: 'Relajante + presión positiva + PEEP' }] },
    ciz: (S, t, p) => {
      const o = SOL[p.d], sn = (x) => 0.5 - 0.5 * Math.cos((x * Math.PI) / 1.5), q = sn(t), ay = p.d === 'a';
      const c = kesit({ id: 'sol', k: o.k + o.amp * q, kAlt: 250 + (p.d === 's' || p.d === 'g' ? o.amp * 1.3 * q : 0), gog: o.g * q, kar: 46 - (ay ? 0 : o.amp * 0.3 * q), atel: o.atel * (p.d === 'p' ? 1 - 0.35 * q : 1), kalp: true, atim: 0 });
      let s = ay ? grp('translate(180 166) rotate(90) scale(.86) translate(-180 -140)', c) : grp('translate(0 32)', c);
      if (ay) s += S.t(16, 24, 'de pie', { c: 'b' }) + S.t(16, 190, 'diafragma', { c: 'k' }) + S.ok([[72, 188], [172, 226]], { renk: 'muted', w: 1.6 });
      else {
        s += dik(4, 274, 352, 14, 5, v('ped'), v('ped-k')) + S.t(16, 24, 'cabeza', { c: 'k m' }) + S.t(344, 24, 'pies', { a: 'end', c: 'k m' });
        s += S.ok([[262, 50], [226, 50]], { renk: 'crit', w: 3 }) + S.t(268, 55, 'hacia la cabeza', { c: 'k', renk: 'crit' });
        if (o.atel) s += S.t(92, 312, p.d === 'g' ? 'atelectasia en la zona declive' : 'menos atelectasia', { c: 'k' }) + S.cizgi([[150, 295], [150, 204]], { renk: 'muted', w: 1.4 });
        else s += S.t(60, 312, 'el diafragma se mueve más en la zona declive', { c: 'k' });
      }
      /* spirogram */
      const gx = S.dar ? 30 : 396, gy = S.dar ? 344 : 50, W = S.dar ? 316 : 246, H = S.dar ? 140 : 226;
      const A = eksen(S, gx, gy, W, H, { x: [0, 12], y: [0, 9], xad: 'tiempo', yad: 'volumen pulmonar (esquemático)' });
      s += A.s + `<rect x="${A.X(0)}" y="${n1(A.Y(o.frc))}" width="${W}" height="${n1(A.Y(0) - A.Y(o.frc))}" style="fill:var(--c-basic-soft);opacity:.9"/>`;
      if (!ay) s += S.cizgi([[A.X(0), A.Y(7.2)], [A.X(12), A.Y(7.2)]], { renk: 'muted', w: 1.4, kesik: true }) + S.t(A.X(12) - 4, A.Y(7.2) - 6, 'CRF de pie', { a: 'end', c: 'k m' });
      if (p.d === 'g') s += S.t(A.X(0.3), A.Y(2), 'volumen de cierre ↑', { c: 'b k', renk: 'crit' });
      s += S.cizgi(cizgiF((x) => o.frc + o.vt * sn(x), 0, 12, A, 140), { renk: 'basic', w: 2.6 }) + S.daire(A.X(t), A.Y(o.frc + o.vt * q), 5.5, { dolgu: 'accent', renk: 'paper', w: 2 });
      return s + S.ok([[A.X(11.2), A.Y(0.15)], [A.X(11.2), A.Y(o.frc)]], { renk: 'ink', w: 1.8, cift: true }) + S.t(A.X(10.8), A.Y(o.frc / 2) + 5, p.d === 'p' ? 'Final de la espiración' : 'CRF', { a: 'end', c: 'b' });
    },
    metin: (p) => ({
      a: `<b>De pie.</b> El diafragma está más bajo que en supino y la capacidad residual funcional (CRF) es mayor. ${K8(1122)}`,
      s: `<b>Supino, despierto.</b> El diafragma se desplaza en sentido cefálico y la CRF disminuye en parte. ${K8(1122)} La pared torácica contribuye menos; la respiración depende en gran medida del diafragma. ${K8(1122)}`,
      g: `<b>Anestesia general, respiración espontánea.</b> El volumen corriente y la CRF disminuyen y el volumen de cierre aumenta; la atelectasia y el desajuste ventilación–perfusión se acentúan. ${K8(1122)}`,
      p: `<b>Relajante muscular + presión positiva + PEEP.</b> Un volumen minuto adecuado y la limitación de la atelectasia pueden corregir en parte el desajuste V/Q. ${K8(1122)}`
    })[p.d]
  });

  /* ---------- 3) kol abdüksiyonu ve brakiyal pleksus ---------- */
  VIZ.kl32a_kol = (el) => SEKIL.sahne(el, {
    baslik: 'Estiramiento del plexo braquial con la abducción del brazo', vb: [660, 350], vbDar: [360, 530], hareket: true, sure: 12,
    secenek: { id: 'd', ad: 'Otro factor', liste: [{ d: 'o', ad: 'Cabeza centrada' }, { d: 'b', ad: 'Cabeza al lado opuesto' }, { d: 'a', ad: 'Con hombrera' }] },
    param: [{ id: 'a', ad: 'Abducción', min: 0, max: 120, adim: 5, deger: 60, birim: '°' }],
    ciz: (S, t, p) => {
      const a = (p.a * Math.PI) / 180, P = [138, 152], L = 118, sn = Math.sin(a), cs = Math.cos(a), uz = p.d === 'b' ? 1 : 0, kotu = p.a >= 90;
      const yon = [-sn, cs], ic = [cs, sn], h = [0.77 * cs + 0.64 * sn, 0.77 * sn - 0.64 * cs];
      const H = [P[0] + 12 * h[0], P[1] + 12 * h[1]];
      const nk = (d, e) => [P[0] + yon[0] * d + ic[0] * e, P[1] + yon[1] * d + ic[1] * e];
      const g = p.a / 120 * 0.75 + uz * 0.3;
      let s = '';
      /* kol tahtası, pedi ve yumuşak doku */
      const don = grp(`translate(${P[0]} ${P[1]}) rotate(${p.a})`, dik(-31, 24, 62, 112, 10, v('mtl'), v('mtl-k')) + dik(-27, 28, 54, 104, 8, v('ped'), v('ped-k')));
      if (p.a >= 40) s += don;
      s += yol('M360 24C330 40 318 66 296 84C256 104 190 96 150 108C120 118 112 150 112 190L148 214C164 226 176 252 180 330L360 330Z', v('deri'), v('deri-k'), 1.8);
      const A0 = nk(4, 0), A1 = nk(L, 0);
      s += S.cizgi([A0, A1], { renk: v('deri-k'), w: 49 }) + S.cizgi([A0, A1], { renk: v('deri'), w: 46 }) + elp(A1[0], A1[1], 27, 27, v('ped'), v('ped-k'), 1.6, 'opacity:.55');
      /* kaburgalar */
      for (let i = 1; i < 5; i++) { const d = `M344 ${176 + i * 32}C300 ${150 + i * 32} 244 ${150 + i * 34} 212 ${206 + i * 30}`; s += yol(d, 'none', v('kemik-k'), 11, 'opacity:.55') + yol(d, 'none', v('kemik'), 8, 'opacity:.6'); }
      /* kürek kemiği ve glenoid */
      s += yol('M160 136C176 142 206 138 232 150C222 196 204 236 190 262C176 236 166 200 158 176Z', v('kemik'), v('kemik-k'), 1.6, 'opacity:.75') + yol('M156 138C164 148 164 164 157 174', 'none', v('hava-k'), 4);
      /* servikal omurlar C5–T1; baş dönünce üst uç karşı yana kayar */
      const om = []; for (let i = 0; i < 6; i++) { const y = 34 + i * 23, dx = uz * (5 - i) * 3; om.push([322 + dx, y]); s += dik(304 + dx, y - 9, 38, 17, 5, v('kemik'), v('kemik-k'), 1.5) + yol(`M${304 + dx} ${y - 3}l-12 3l12 5Z`, v('kemik'), v('kemik-k'), 1.3) + (i < 5 ? dik(307 + dx, y + 8.6, 32, 4.6, 2, v('hava'), v('hava-k'), 0.8) : ''); }
      /* 1. kot */
      const k1 = 'M304 160C268 138 236 154 238 178C242 196 270 202 296 204';
      s += yol(k1, 'none', v('kemik-k'), 13) + yol(k1, 'none', v('kemik'), 10);
      /* humerus */
      s += S.cizgi([nk(8, 0), nk(L, 0)], { renk: v('kemik-k'), w: 19 }) + S.cizgi([nk(8, 0), nk(L, 0)], { renk: v('kemik'), w: 16 }) + elp(nk(6, -11)[0], nk(6, -11)[1], 11, 11, v('kemik'), v('kemik-k'), 1.5) + elp(H[0], H[1], 21, 21, v('kemik'), v('kemik-k'), 1.8) + yol(`M${n1(H[0] + 19 * h[0] - 8 * h[1])} ${n1(H[1] + 19 * h[1] + 8 * h[0])}L${n1(H[0] + 19 * h[0] + 8 * h[1])} ${n1(H[1] + 19 * h[1] - 8 * h[0])}`, 'none', v('hava-k'), 3.4);
      [-9, 9].forEach((e) => { const q = nk(L - 2, e); s += elp(q[0], q[1], 9, 9, v('kemik'), v('kemik-k'), 1.4); });
      /* pleksus: kökler → klavikula/1. kot arası → humerus başının altı → kol */
      const T = [256, 140], U = [206, 158], hb = [H[0] + 14 * (1 - sn) + 7, H[1] + 26], son = nk(L - 8, 15), w = 4.2 - 1.9 * Math.min(1, g), r = `color-mix(in srgb, var(--crit) ${Math.round(Math.max(0, g - 0.3) * 100)}%, ${v('sinir')})`;
      let demet = '', kn = '';
      for (let i = 0; i < 5; i++) { const b = [om[i + 1][0] - 24, om[i + 1][1] - 8], e = (i - 2) * 2.6, B = `M${n1(b[0])} ${n1(b[1])}C${n1(b[0] - 18)} ${n1(b[1] + 8)} ${T[0] + 16} ${T[1] - 10 + e} ${T[0]} ${T[1] + e}`; kn += yol(B, 'none', v('sinir-k'), w + 2); demet += yol(B, 'none', r, w); }
      for (let i = 0; i < 3; i++) { const e = (i - 1) * 4.6, m = nk(48, 15 + e); const B = `M${T[0]} ${T[1] + e}C${T[0] - 18} ${T[1] + 8 + e} ${U[0] + 16} ${U[1] - 4 + e} ${U[0]} ${U[1] + e}C${U[0] - 18} ${U[1] + 8 + e} ${n1(hb[0] + 24)} ${n1(hb[1] + e)} ${n1(hb[0])} ${n1(hb[1] + e)}S${n1(m[0] - yon[0] * 12)} ${n1(m[1] - yon[1] * 12)} ${n1(m[0])} ${n1(m[1])}L${n1(son[0] + ic[0] * e)} ${n1(son[1] + ic[1] * e)}`; kn += yol(B, 'none', v('sinir-k'), w + 2); demet += yol(B, 'none', r, w); }
      s += kn + demet;
      /* klavikula pleksusun önünden geçer */
      const kl = 'M312 196C290 168 262 162 232 142C206 124 182 122 152 122';
      s += yol(kl, 'none', v('kemik-k'), 13) + yol(kl, 'none', v('kemik'), 10) + yol('M310 188L360 190L360 226L322 220Z', v('kemik'), v('kemik-k'), 1.6);
      if (p.d === 'a') {
        s += yol('M196 14L196 70', 'none', v('mtl-k'), 13) + yol('M196 14L196 70', 'none', v('mtl'), 10) + yol('M140 96C144 70 166 66 200 66C236 66 258 72 262 94C246 106 160 110 140 96Z', v('ped'), v('ped-k'), 2);
        const b = 0.5 + 0.5 * Math.sin(t * 5); [[244, 152], [hb[0], hb[1]]].forEach(([x, y]) => { s += elp(x, y, 11 + 5 * b, 11 + 5 * b, 'none', 'var(--crit)', 3); });
        s += S.ok([[196, 78], [222, 124]], { renk: 'crit', w: 3 }) + S.ok([[168, 78], [150, 108]], { renk: 'crit', w: 3 }) + S.t(206, 26, 'hombrera', { c: 'b k', renk: 'crit' });
      }
      if (uz) s += S.ok([[308, 14], [326, 8], [350, 14]], { renk: 'crit', w: 3 }) + S.t(298, 20, 'cabeza', { a: 'end', c: 'b k', renk: 'crit' });
      /* açı */
      const yay = []; for (let i = 0; i <= 20; i++) { const q = (a * i) / 20; yay.push([P[0] - 74 * Math.sin(q), P[1] + 74 * Math.cos(q)]); }
      s += S.cizgi([[P[0], P[1]], [P[0] - 132, P[1]]], { renk: 'ink', w: 1.4, kesik: true }) + (p.a ? S.cizgi(yay, { renk: kotu ? 'crit' : 'ok', w: 4 }) : '') + S.t(8, p.a > 78 && p.a < 108 ? 112 : 146, '90°', { c: 'b k' });
      s += rozet(S, 42, 24, `${p.a}°`, { dolgu: kotu ? 'crit-soft' : 'ok-soft', renk: kotu ? 'crit' : 'ok', w: 62 });
      if (p.d !== 'a') s += S.t(206, 112, 'clavícula', { a: 'middle', c: 'k' });
      s += S.t(254, 222, '1.ª costilla', { a: 'middle', c: 'k' });
      /* sinir yakın planı: gevşekken dalgalı, gerilince düz ve ince */
      const N = S.dar ? [30, 372, 300, 118] : [394, 92, 246, 150], ny = N[1] + N[3] / 2, kal = 46 - 20 * Math.min(1, g), dl = 7 * (1 - Math.min(1, g)), x0 = N[0], x1 = N[0] + N[2];
      const dal = (y, A) => { const q = []; for (let i = 0; i <= 60; i++) q.push([x0 + (N[2] * i) / 60, y + A * Math.sin(i * 0.62)]); return q; };
      let z = S.t(x0, N[1] - 16, 'Detalle del nervio (esquemático)', { c: 'b k' });
      z += `<clipPath id="kl32a-kol-z"><rect x="${x0}" y="0" width="${N[2]}" height="600"/></clipPath>` + dik(x0, ny - kal - 9, N[2], 2 * kal + 18, 12, v('deri'), v('sinir-k'), 2.4);
      [-0.56, 0, 0.56].forEach((e) => { const yy = ny + e * kal; const D = S.d(dal(yy, dl)); z += '<g clip-path="url(#kl32a-kol-z)">' + yol(D, 'none', v('sinir-k'), kal * 0.46 + 3) + yol(D, 'none', r, kal * 0.46) + [-0.12, 0, 0.12].map((f) => yol(S.d(dal(yy + f * kal, dl)), 'none', v('sinir-k'), 1)).join('') + '</g>'; });
      [-0.28, 0.28].forEach((e) => { z += S.cizgi(dal(ny + e * kal, dl), { renk: v('art'), w: 3.4 - 2 * Math.min(1, g) }); });
      if (g > 0.35) z += S.ok([[x0 + 40, ny + kal + 26], [x0 + 2, ny + kal + 26]], { renk: 'crit', w: 3 }) + S.ok([[x1 - 40, ny + kal + 26], [x1 - 2, ny + kal + 26]], { renk: 'crit', w: 3 });
      z += S.t(x0 + N[2] / 2, ny + kal + 31, g > 0.35 ? 'más tenso' : 'más laxo', { a: 'middle', c: 'b k', renk: g > 0.35 ? 'crit' : 'ok' });
      return s + z;
    },
    metin: (p) => {
      const b = p.a >= 90 ? `<b>${p.a}°: fuera del límite.</b> La cabeza del húmero rota en sentido caudal y estira el plexo que pasa por debajo; reduzca la abducción a menos de 90°.` : `<b>${p.a}°: dentro del límite.</b> Mantenga la abducción por debajo de 90°; la mano y el antebrazo, en supinación o en posición neutra.`;
      const c = { o: 'Mantener la cabeza en la línea media reduce el riesgo de estiramiento.', b: 'Al girar la cabeza hacia el lado opuesto al brazo en abducción, el plexo también se tensa en su extremo cervical; evite la rotación excesiva.', a: 'La hombrera puede comprimir el plexo medialmente entre la clavícula y la 1.ª costilla y lateralmente bajo la cabeza del húmero; evítela.' }[p.d];
      return `${b} ${K8(1126)} ${c} ${K8(1126)}`;
    }
  });

  /* ---------- 4) Trendelenburg / ters Trendelenburg ---------- */
  const KD = (x) => (x < 0.8 ? 9 * yum(x / 0.8) : x < 10 ? 9 : 9 - 4.2 * yum((x - 10) / 7));
  VIZ.kl32a_trend = (el) => SEKIL.sahne(el, {
    baslik: 'Efectos de la inclinación de la mesa y del tiempo transcurrido', vb: [680, 370], vbDar: [380, 620], hareket: true, sure: 60,
    param: [{ id: 'e', ad: 'Inclinación (+ cabeza abajo, − cabeza arriba)', min: -30, max: 45, adim: 5, deger: 30, birim: '°' }, { id: 's', ad: 'Tiempo transcurrido', min: 0, max: 15, adim: 0.5, deger: 0.5, birim: 'min' }],
    ciz: (S, t, p) => {
      const e = p.e, rad = (-e * Math.PI) / 180, C = [196, 178 + Math.max(0, Math.abs(e) - 20) * 1.2], W = (x, y) => [C[0] + x * Math.cos(rad) - y * Math.sin(rad), C[1] + x * Math.sin(rad) + y * Math.cos(rad)];
      const q = 0.5 - 0.5 * Math.cos(t * 2);
      /* taban ve kolon */
      let s = yol('M120 352L272 352L262 338L130 338Z', v('mtl-d'), v('mtl-k'), 1.6) + elp(140, 355, 8, 5, v('mtl-k')) + elp(252, 355, 8, 5, v('mtl-k'));
      s += dik(180, 270, 32, 70, 3, v('mtl'), v('mtl-k')) + dik(186, 196, 20, 80, 3, v('mtl-d'), v('mtl-k')) + elp(196, 198, 15, 15, v('mtl'), v('mtl-k'));
      /* eğilen bölüm */
      let m = dik(-166, 3, 332, 9, 3, v('mtl'), v('mtl-k')) + dik(-166, -11, 332, 14, 6, v('ped'), v('ped-k')) + dik(-168, -49, 52, 39, 7, v('ortu'), v('ortu-k'));
      const k = 202 - e * 0.62;
      m += grp('translate(-112 -150) scale(.6)', kesit({ id: 'tr', k: k + 5 * q, gog: 1.5 * q, kar: 46 + e * 0.14, vci: 13 + Math.max(0, e) * 0.06, kalp: true, atim: Math.pow(Math.max(0, Math.sin(t * 6)), 3) }));
      m += beyin(-140, -79, 0.72);
      /* bacak: uyluk–baldır yumuşak dokusu, femur, ven */
      m += yol('M100 -112C128 -108 150 -84 172 -72L172 -18L100 -8Z', v('deri'), v('deri-k'), 1.6) + S.cizgi([[104, -76], [168, -54]], { renk: v('kemik-k'), w: 10 }) + S.cizgi([[104, -76], [168, -54]], { renk: v('kemik'), w: 7.5 });
      m += boru('M172 -36C146 -38 122 -46 98 -47', e < 0 ? 11 : e > 0 ? 6.5 : 8.5, 'ven');
      const hz = e > 0 ? (p.s <= 1 ? 0.7 : 0.35) : e < 0 ? 0.1 : 0.25;
      m += S.akis([[170, -36], [146, -39], [122, -46], [98, -47], [60, -48], [28, -52], [4, -64]], t, { renk: v('ven-k'), n: e > 0 && p.s <= 1 ? 12 : 7, hiz: hz, r: 3 });
      m += yol('M-30 -126L-22 4M48 -124L52 4', 'none', v('ortu-k'), 7) + yol('M-30 -126L-22 4M48 -124L52 4', 'none', v('ortu'), 5);
      s += grp(`translate(${C[0]} ${C[1]}) rotate(${-e})`, m);
      /* kalp düzeyi */
      const kp = W(-12, -79), bs = W(-140, -79);
      s += S.cizgi([[10, kp[1]], [372, kp[1]]], { renk: 'ink', w: 1.2, kesik: true }) + S.t(e < 0 ? 372 : 10, kp[1] + (e < 0 ? 17 : -6), 'nivel del corazón', { a: e < 0 ? 'end' : undefined, c: 'k' });
      if (e > 0) {
        const bx = Math.max(62, bs[0]), by = Math.min(328, bs[1] + 66);
        s += rozet(S, bx, by, 'PIC ↑ · PIO ↑', { dolgu: 'crit-soft', renk: 'crit', w: 108 }) + S.ok([W(34, -134), W(-2, -134)], { renk: 'crit', w: 3 });
        const dl = W(40, -136); s += S.t(Math.max(84, dl[0] - 45), Math.max(16, dl[1] - 22), 'diafragma hacia la cabeza, CRF ↓', { a: 'middle', c: 'k', renk: 'crit' });
      } else if (e < 0) {
        const y = bs[1];
        s += S.cizgi([[10, y], [300, y]], { renk: 'accent', w: 1.8, kesik: true }) + grp(`translate(304 ${n1(y - 14)})`, dik(0, 4, 40, 20, 5, v('mtl'), v('mtl-k')) + dik(12, -6, 8, 10, 2, v('art'), v('art-k')) + dik(26, -3, 7, 7, 2, v('mtl-d'), v('mtl-k')) + yol('M40 18C52 18 56 10 54 0', 'none', v('mtl-k'), 2.4)) + S.t(372, Math.max(16, y - 30), 'transductor: polígono de Willis', { a: 'end', c: 'k', renk: 'accent' });
        s += rozet(S, 52, Math.max(16, y - 46), 'PPC ↓', { dolgu: 'crit-soft', renk: 'crit', w: 66 }) + S.ok([W(8, -134), W(42, -134)], { renk: 'accent', w: 3 });
      }
      s += S.t(8, 364, e >= 30 ? 'gran inclinación 30–45°' : e > 0 ? 'Trendelenburg' : e < 0 ? 'Trendelenburg invertido' : 'supino', { c: 'b' });
      /* kalp debisi grafiği */
      const A = eksen(S, S.dar ? 44 : 432, S.dar ? 408 : 70, S.dar ? 316 : 230, S.dar ? 160 : 210, { x: [0, 15], y: [0, 12], xt: [0, 5, 10, 15], yt: [0, 3, 6, 9, 12], xad: 'tiempo cabeza abajo (min)', yad: 'cambio del gasto cardiaco (%)' });
      const op = e > 0 ? 1 : 0;
      s += A.s + `<g style="opacity:${op}">` + S.cizgi([[A.X(10), A.Y(0)], [A.X(10), A.Y(12)]], { renk: 'muted', w: 1.5, kesik: true }) + S.cizgi(cizgiF(KD, 0, 0.8, A, 20), { renk: 'clin', w: 3.4 }) + S.cizgi(cizgiF(KD, 0.8, 15, A), { renk: 'clin', w: 3, kesik: true }) + S.t(A.X(1), A.Y(9) - 10, '≈ +9%', { c: 'b', renk: 'clin' }) + S.t(A.X(10) + 4, A.Y(11), '≈ 10 min', { c: 'k' }) + '</g>';
      return s + (e > 0 ? S.daire(A.X(p.s), A.Y(KD(p.s)), 6, { dolgu: 'accent', renk: 'paper', w: 2 }) : S.t(A.X(7.5), A.Y(4.5), 'solo cabeza abajo', { a: 'middle', c: 'b' }));
    },
    metin: (p) => p.e > 0
      ? `<b>${p.e}° cabeza abajo, ${tr(p.s)} min.</b> ${p.s < 1 ? 'La autotransfusión desde las piernas aumenta el gasto en torno al 9% en menos de 1 min.' : p.s < 10 ? 'El aumento del gasto es transitorio. El gasto empieza a volver al valor basal en unos 10 minutos.' : 'El retorno al valor basal empieza en unos 10 minutos.'} ${K8(1124)} El diafragma se desplaza en sentido cefálico y la CRF disminuye; aumentan la presión intracraneal y la intraocular. ${K8(1124)} Si se prolonga, pueden hincharse la cara, la lengua y la laringe. ${K8(1125)}`
      : p.e < 0 ? `<b>${-p.e}° cabeza arriba.</b> El contenido abdominal desciende en sentido caudal. ${K8(1125)} Como la cabeza queda por encima del corazón, la presión de perfusión cerebral disminuye y puede aparecer hipotensión; ponga el transductor arterial a cero a la altura del polígono de Willis. ${K8(1125)}`
        : `<b>Supino.</b> Todo el cuerpo queda cerca del nivel del corazón y el equilibrio hemodinámico se conserva bien. ${K8(1122)}`
  });

  /* ---------- 5) asimetrik masa tabanı ---------- */
  VIZ.kl32a_masa = (el) => SEKIL.sahne(el, {
    baslik: 'Base asimétrica de la mesa y centro de gravedad', vb: [520, 350], vbDar: [380, 354], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Orientación', liste: [{ d: 'n', ad: 'Habitual' }, { d: 't', ad: 'Invertida' }, { d: 'r', ad: 'Invertida + Trendelenburg' }] },
    param: [{ id: 'm', ad: 'Peso relativo del paciente', min: 1, max: 2, adim: 0.25, deger: 1, birim: '×' }],
    ciz: (S, t, p) => {
      const ters = p.d !== 'n', eg = p.d === 'r' ? 13 : 0, x0 = S.dar ? 0 : 70, kenar = 222;
      const hx = ters ? 276 : 104, cg = (140 + p.m * hx) / (1 + p.m) + (eg ? 12 : 0), dis = cg > kenar, yak = !dis && kenar - cg < 18;
      const r = dis ? 'crit' : yak ? 'warn' : 'ok', sal = dis ? 2.2 + 1.4 * Math.sin(t * 2.4) : 0;
      let s = S.cizgi([[4, 320], [376, 320]], { renk: 'line', w: 3 });
      /* C-kollu skopi: yalnız gövde tabansız uçtayken sığar */
      let c = '';
      if (ters) c = yol('M286 60C366 70 366 250 286 262', 'none', v('mtl-k'), 17) + yol('M286 60C366 70 366 250 286 262', 'none', v('mtl'), 13.5) + dik(252, 44, 50, 26, 5, v('mtl-d'), v('mtl-k')) + yol('M258 250L302 250L296 282L264 282Z', v('mtl-d'), v('mtl-k'), 1.5) + dik(342, 150, 26, 60, 5, v('mtl'), v('mtl-k')) + dik(348, 208, 14, 100, 3, v('mtl-d'), v('mtl-k')) + dik(322, 304, 54, 10, 4, v('mtl'), v('mtl-k'));
      /* masa: uzun ayak solda, kolon ortaya yakın */
      let m = yol(`M44 306L${kenar} 306L${kenar - 8} 288L118 284L60 290Z`, v('mtl-d'), v('mtl-k'), 1.7) + [58, 208].map((x) => elp(x, 311, 9, 8, v('ped-k')) + elp(x, 311, 3.4, 3, v('mtl'))).join('') + yol('M60 291L118 286L206 289', 'none', v('mtl-k'), 1);
      m += dik(128, 226, 46, 62, 4, v('mtl'), v('mtl-k')) + dik(134, 184, 34, 46, 3, v('mtl-d'), v('mtl-k')) + [236, 246, 256].map((y) => yol(`M134 ${y}L168 ${y}`, 'none', v('mtl-k'), 1)).join('');
      const u = ters ? 1 : -1, bh = 34 + 24 * (p.m - 1);
      let ust = dik(-146, 4, 92, 9, 2, v('mtl'), v('mtl-k')) + dik(-50, 4, 100, 9, 2, v('mtl'), v('mtl-k')) + dik(54, 4, 106, 9, 2, v('mtl'), v('mtl-k')) + dik(-146, -12, 91, 16, 6, v('ped'), v('ped-k')) + dik(-51, -12, 101, 16, 6, v('ped'), v('ped-k')) + dik(54, -12, 106, 16, 6, v('ped'), v('ped-k')) + elp(-52, 8, 5, 5, v('mtl-d'), v('mtl-k')) + elp(52, 8, 5, 5, v('mtl-d'), v('mtl-k'));
      /* örtülü hasta: gövde tümseği baş ucunda */
      const ort = `M-138 -12C-140 -34 -132 -40 -124 -38C-112 -34 -96 -24 -70 -26C-40 -30 -30 ${-20 - bh * 0.7} 10 ${-14 - bh}C40 ${-18 - bh} 74 ${-16 - bh} 92 -36L104 -26L108 -12Z`;
      ust += grp(u > 0 ? '' : 'scale(-1 1)', dik(104, -24, 52, 13, 6, v('hava'), v('hava-k')) + elp(128, -36, 19, 15, v('ortu-k'), v('ortu-k')) + yol(ort, v('ortu'), v('ortu-k'), 1.8) + yol(`M-100 -14C-96 -24 -86 -22 -80 -14M-30 -14C-20 ${-20 - bh * 0.4} 0 ${-14 - bh * 0.6} 8 -14M40 -14C44 ${-10 - bh * 0.5} 60 ${-10 - bh * 0.5} 72 -14`, 'none', v('ortu-k'), 1.3, 'opacity:.6'));
      m += dik(146, 176, 10, 12, 2, v('mtl-k'), v('mtl-k')) + grp(`translate(151 174) rotate(${eg})`, ust);
      s += c + grp(`rotate(${n1(sal)} ${kenar} 312)`, m);
      /* taban aralığı ve ağırlık çizgisi */
      s += S.cizgi([[44, 329], [kenar, 329]], { renk: 'ok', w: 5 }) + S.cizgi([[kenar, 278], [kenar, 332]], { renk: 'ink', w: 1.4, kesik: true });
      const cy = 148 + (cg - 151) * Math.tan((eg * Math.PI) / 180);
      s += S.cizgi([[cg, cy], [cg, 324]], { renk: r, w: 3, kesik: true }) + S.ok([[cg, 306], [cg, 326]], { renk: r, w: 3 });
      s += elp(cg, cy, 11, 11, 'var(--paper)', 'var(--ink)', 1.8) + yol(`M${cg} ${cy}V${cy - 11}A11 11 0 0 1 ${cg + 11} ${cy}ZM${cg} ${cy}V${cy + 11}A11 11 0 0 1 ${cg - 11} ${cy}Z`, 'var(--ink)');
      s += S.t(cg, 34, 'centro de gravedad', { a: 'middle', c: 'b k' }) + S.cizgi([[cg, 40], [cg, cy - 13]], { renk: 'muted', w: 1 }) + S.t(48, 345, 'base', { c: 'k', renk: 'ok' });
      s += rozet(S, 62, 60, dis ? 'puede volcar' : yak ? 'en el límite' : 'en equilibrio', { dolgu: r + '-soft', renk: r, w: 100 });
      return grp(`translate(${x0} 0)`, s);
    },
    metin: (p) => p.d === 'n' ? `<b>Orientación habitual.</b> El tronco está sobre la base; la línea de gravedad cae dentro de la base. ${K8(1123)}`
      : p.d === 't' ? `<b>Orientación invertida.</b> El tronco se extiende hacia el extremo sin base (para el acceso quirúrgico o para la fluoroscopia con arco en C). ${K8(1125)} La mesa puede inclinarse o volcar; el límite de peso cambia de forma notable. ${K8(1125)} En este esquema, a medida que el paciente pesa más, el centro de gravedad común se acerca al borde de la base y puede salirse de ella. ${K8(1125)}`
        : `<b>Orientación invertida + Trendelenburg.</b> El riesgo de vuelco es mayor en el Trendelenburg y en el paciente obeso; compruebe el límite de peso de la mesa en orientación invertida. ${K8(1125)}`
  });

  /* ---------- 6) litotomi (resim) ---------- */
  VIZ.kl32a_litotomi = (el) => SEKIL.cizim(el, {
    baslik: 'Posición de litotomía', giris: `Toque los números: cabeza del peroné, estribo, ángulo de la cadera, reposabrazos y bisagra. ${K8('1126–1128')}`,
    gorunumler: [{ ad: 'Oblicua desde los pies', resim: '../img/klinik/32a-litotomi.webp', en: 1024, boy: 683, noktalar: [
      { x: 711, y: 184, ad: 'Cabeza del peroné', metin: `El nervio peroneo puede quedar atrapado aquí, entre el hueso y el soporte de la pierna; acolche la zona. ${K8(1128)}` },
      { x: 910, y: 136, ad: 'Estribo tipo bastón', metin: `Mantenga el poste alejado del lado externo de la cabeza del peroné. ${K8(1127)}` },
      { x: 600, y: 358, ad: 'Cadera', metin: `Se flexiona 80–100°. ${K8(1126)} Una flexión excesiva puede reducir el retorno venoso de la pierna. ${K8(1128)}` },
      { x: 512, y: 340, ad: 'Apertura de piernas', metin: `Cada pierna está en abducción de 30–45° respecto a la línea media. ${K8(1126)}` },
      { x: 320, y: 163, ad: 'Rodilla y pierna', metin: `La rodilla se flexiona hasta que la parte inferior de la pierna queda paralela al tronco. ${K8(1126)} Las dos piernas se elevan juntas. ${K8(1128)}` },
      { x: 67, y: 407, ad: 'Mano en apoyabrazos', metin: `Si la mano queda en el reposabrazos, lejos de la bisagra, disminuye el riesgo de aplastamiento de los dedos. ${K8(1128)}` },
      { x: 512, y: 542, ad: 'Bisagra de la mesa', metin: `Al subir la sección de los pies, los dedos cercanos al borde abierto pueden aplastarse; asegúrese de ver las manos antes de cada movimiento. ${K8(1128)}` }] }]
  });

  /* ---------- 7) bacak yüksekliği ve arter basıncı ---------- */
  VIZ.kl32a_kompartman = (el) => SEKIL.sahne(el, {
    baslik: 'Altura de la pierna y presión arterial local', vb: [680, 350], vbDar: [360, 610], hareket: true, sure: 60,
    param: [{ id: 'h', ad: 'Altura de la pierna sobre la aurícula derecha', min: 0, max: 80, adim: 5, deger: 40, birim: 'cm' }, { id: 'o', ad: 'Presión media a nivel del corazón (ejemplo)', min: 65, max: 100, adim: 5, deger: 80, birim: 'mmHg' }],
    ciz: (S, t, p) => {
      const P = n1(p.o - 0.78 * p.h), y0 = 264, y = y0 - p.h * 2.3, q = Math.min(1, P / 100), cx = 254;
      let s = '';
      /* cetvel */
      for (let i = 0; i <= 80; i += 10) { const yy = y0 - i * 2.3; s += S.cizgi([[148, yy], [i % 20 ? 154 : 160, yy]], { renk: 'muted', w: 1.4 }); if (i % 20 === 0) s += S.t(143, yy + 5, String(i), { a: 'end', c: 'k m' }); }
      s += S.cizgi([[148, y0], [148, y0 - 184]], { renk: 'muted', w: 1.6 }) + S.t(150, 62, 'cm', { a: 'middle', c: 'k m' }) + S.cizgi([[6, y0], [352, y0]], { renk: 'ink', w: 1.3, kesik: true }) + S.t(8, y0 + 58, 'nivel de la aurícula derecha', { c: 'k' });
      /* kalpten baldıra arter */
      const ar = `M74 232C86 200 108 204 112 230C114 250 118 ${y0} 140 ${y0}C176 ${y0} 176 ${n1(y)} 196 ${n1(y)}L${cx - 30} ${n1(y)}`;
      s += boru(ar, 3 + 6 * q, 'art') + kalp(56, y0, 1, Math.pow(Math.max(0, Math.sin(t * 6)), 3), -14);
      s += S.akis(egri([112, 230], [114, 250], [118, y0], [140, y0], 6).concat(egri([140, y0], [176, y0], [176, y], [196, y]), [[cx - 30, y]]), t, { renk: v('art-k'), n: 7, hiz: 0.08 + 0.35 * q, r: 2.8 });
      /* baldır enine kesiti: deri, yağ, dört fasyal kompartman, tibia, fibula */
      const kas = `color-mix(in srgb, ${v('art')} ${Math.round(8 + 82 * q)}%, ${v('hava')})`;
      let b = elp(0, 0, 66, 60, v('deri'), v('deri-k'), 2.2) + elp(0, 1, 59, 53, v('kemik'), v('deri-k'), 0.8);
      b += yol('M-22 -42C-40 -34 -50 -18 -50 -4L-26 0L-12 -10Z', kas, v('kemik-k'), 3) + yol('M-50 1C-50 12 -46 20 -40 26L-24 12L-27 4Z', kas, v('kemik-k'), 3);
      b += yol('M-20 10L-8 -4L26 -10C32 0 26 14 10 18C-4 20 -14 18 -20 10Z', kas, v('kemik-k'), 3) + yol('M-36 29C-20 50 24 50 44 28C52 14 52 0 44 -10L32 -10C38 6 30 20 12 24C-8 27 -18 24 -24 18Z', kas, v('kemik-k'), 3);
      b += yol('M-16 -42C2 -48 26 -40 42 -18L28 -14L-8 -10Z', v('kemik'), v('kemik-k'), 2.4) + yol('M-4 -34C6 -36 18 -30 26 -20L4 -18Z', v('akc'), 'none') + elp(-28, 5, 9, 8, v('kemik'), v('kemik-k'), 2) + elp(-28, 5, 4, 3.5, v('akc'));
      b += elp(-14, -6, 2 + 2 * q, 2 + 2 * q, v('art'), v('art-k')) + elp(0, 14, 2.2 + 2.6 * q, 2.2 + 2.6 * q, v('art'), v('art-k')) + elp(10, 13, 4, 3, v('ven'), v('ven-k')) + elp(2, 5, 2.6, 2.6, v('sinir'), v('sinir-k'), 1);
      s += grp(`translate(${cx} ${n1(y)})`, b);
      const al = p.h > 40 ? y + 82 : y - 70;
      s += S.t(cx, al, `${tr(P)} mmHg`, { a: 'middle', c: 'b', renk: 'clin' }) + S.t(8, 22, 'Corte de pantorrilla', { c: 'b' }) + S.t(8, 40, 'rojo = presión arterial', { c: 'k m' });
      /* grafik */
      const A = eksen(S, S.dar ? 44 : 430, S.dar ? 386 : 56, S.dar ? 300 : 232, S.dar ? 170 : 230, { x: [0, 80], y: [0, 100], xt: [0, 20, 40, 60, 80], yt: [0, 25, 50, 75, 100], xad: 'altura (cm)', yad: 'presión media en la pierna (mmHg)' });
      s += A.s + S.cizgi([[A.X(0), A.Y(p.o)], [A.X(80), A.Y(p.o)]], { renk: 'muted', w: 1.4, kesik: true }) + S.cizgi(cizgiF((x) => p.o - 0.78 * x, 0, 80, A), { renk: 'clin', w: 3.2 });
      if (p.h) s += S.ok([[A.X(p.h), A.Y(p.o)], [A.X(p.h), A.Y(P) - Math.min(7, (A.Y(P) - A.Y(p.o)) / 3)]], { renk: 'accent', w: 2.4 }) + S.t(A.X(p.h) + (p.h > 55 ? -7 : 7), A.Y((p.o + P) / 2) + (p.h > 55 ? -4 : 2), `−${tr(n1(0.78 * p.h))}`, { a: p.h > 55 ? 'end' : undefined, c: 'b k', renk: 'accent' });
      return s + S.daire(A.X(p.h), A.Y(P), 6, { dolgu: 'clin', renk: 'paper', w: 2 });
    },
    metin: (p) => { const d = 0.78 * p.h; return `<b>A ${p.h} cm, caída de ${tr(n1(d))} mmHg:</b> ${p.o} → ${tr(n1(p.o - d))} mmHg (0,78 mmHg por cada centímetro). ${K8(1128)} Si la operación va a superar las 2–3 horas, baje las piernas de forma intermitente. ${K8(1128)}`; }
  });

  /* ---------- 8) lateral dekübit (resim) ---------- */
  VIZ.kl32a_lateral = (el) => SEKIL.cizim(el, {
    baslik: 'Posición de decúbito lateral', giris: `Toque los números: rodillo, axila, soporte de la cabeza, brazos, rodillas y punto de flexión. ${K8('1129–1130')}`,
    gorunumler: [{ ad: 'De frente', resim: '../img/klinik/32a-lateral.webp', en: 1024, boy: 683, noktalar: [
      { x: 690, y: 337, ad: 'Rodillo torácico (axilar)', metin: `Está justo caudal a la axila inferior, entre la pared torácica y la mesa; también puede ser una bolsa de suero. ${K8(1130)} No se coloca en la axila. ${K8(1130)}` },
      { x: 747, y: 328, ad: 'Axila inferior', metin: `Debe quedar libre; el plexo braquial y los vasos axilares corren aquí riesgo de compresión. ${K8(1130)}` },
      { x: 808, y: 369, ad: 'Brazo y muñeca inferiores', metin: `El brazo queda perpendicular al tronco sobre un reposabrazos acolchado; no supera los 90°. ${K8(1129)} Para detectar la compresión, vigile el pulso en este brazo; una lectura baja de la pulsioximetría puede ser un signo precoz. ${K8(1130)}` },
      { x: 702, y: 237, ad: 'Brazo superior', metin: `Se apoya con cuidado; la abducción no supera los 90°. ${K8(1129)}` },
      { x: 941, y: 216, ad: 'Cabeza', metin: `Se mantiene neutra. ${K8(1129)} El relleno adicional alinea la cabeza con la columna. ${K8(1130)}` },
      { x: 899, y: 259, ad: 'Ojo inferior', metin: `Revise con regularidad la oreja además del ojo inferior. ${K8(1129)} La almohada de la cabeza se mantiene lejos del ojo inferior. ${K8(1130)}` },
      { x: 206, y: 304, ad: 'Cojín entre rodillas', metin: `Reduce la presión sobre las prominencias óseas. ${K8(1129)}` },
      { x: 348, y: 355, ad: 'Pierna inferior', metin: `Está flexionada; se reduce el estiramiento de los nervios de la extremidad inferior. ${K8(1129)}` },
      { x: 508, y: 350, ad: 'Cresta ilíaca', metin: `El punto de flexión y el soporte renal deben estar aquí y no a nivel del costado ni de las costillas; así se protegen el pulmón inferior y la vena cava. ${K8(1129)}` }] }]
  });

  /* ---------- 9) lateralde V/Q ---------- */
  const VQ = { i: { hu: 5, ha: 2, ku: 2, ka: 6, alt: 0.8, paw: 0.35 }, t: { hu: 0, ha: 6, ku: 2, ka: 6, alt: 0.86, paw: 0.8 }, b: { hu: 5, ha: 1.4, ku: 2, ka: 6, alt: 0.66, paw: 0.5 } };
  VIZ.kl32a_vq = (el) => SEKIL.sahne(el, {
    baslik: 'Pulmones superior e inferior en decúbito lateral', vb: [660, 350], vbDar: [360, 530], hareket: true, sure: 12,
    secenek: { id: 'd', ad: 'Situación', liste: [{ d: 'i', ad: 'Dos pulmones, presión positiva' }, { d: 't', ad: 'Un pulmón' }, { d: 'b', ad: 'Cabeza abajo' }] },
    ciz: (S, t, p) => {
      const o = VQ[p.d], q = 0.5 - 0.5 * Math.cos((t * Math.PI) / 1.5), tek = p.d === 't', du = 256 + (tek ? -8 : 5 * q), da = 150 + 110 * o.alt + (tek ? 8 * q : 3 * q);
      let s = yol('M20 112C60 100 66 44 112 36C190 24 280 34 350 44L350 292C280 300 190 304 112 296C66 288 60 226 20 214Z', v('deri'), v('deri-k'), 2);
      /* kaburga kesitleri */
      for (let i = 0; i < 7; i++) s += elp(104 + i * 25, 44 - Math.sin((i / 6) * Math.PI) * 4, 8, 5, v('kemik'), v('kemik-k')) + elp(104 + i * 25, 287 + Math.sin((i / 6) * Math.PI) * 4, 8, 5, v('kemik'), v('kemik-k'));
      /* karın içeriği: alt yarıda göğse doğru iter */
      s += yol(`M348 54L${n1(du + 16)} 58C${n1(du - 22)} 88 ${n1(du - 18)} 138 ${n1(du + 4)} 160C${n1(da - 26)} 176 ${n1(da - 26)} 250 ${n1(da + 26)} 280L348 282Z`, v('kc'), v('kc-k'), 1.6);
      const bg = 'M322 78C340 92 296 100 304 116C318 128 346 120 340 140C326 154 298 148 304 168C320 182 346 172 340 194C322 208 290 200 300 222C316 236 344 226 338 250';
      s += yol(bg, 'none', v('brs-k'), 17) + yol(bg, 'none', v('brs'), 14) + yol(bg, 'none', v('brs-k'), 14, 'stroke-dasharray:1.2 8;stroke-linecap:butt;opacity:.5');
      /* akciğerler */
      const ust = tek ? 'M132 108C138 92 168 88 196 98C208 108 198 124 176 128C152 130 136 124 132 108Z' : `M76 118C76 74 100 ${n1(56 - 4 * q)} 138 ${n1(54 - 4 * q)}L${n1(du + 10)} 60C${n1(du - 26)} 88 ${n1(du - 22)} 126 ${n1(du - 4)} 140C200 134 150 138 112 136C90 136 78 132 76 118Z`;
      const alt = `M80 224C82 200 104 196 130 198C160 206 200 204 ${n1(da - 14)} 196C${n1(da - 30)} 222 ${n1(da - 22)} 254 ${n1(da + 18)} 276L134 278C100 276 78 254 80 224Z`;
      s += `<clipPath id="kl32a-vq-a"><path d="${alt}"/></clipPath>` + yol(ust, tek ? v('atel') : v('akc'), v('akc-k'), 2) + yol(alt, v('akc'), v('akc-k'), 2) + `<g clip-path="url(#kl32a-vq-a)">${yol(`M60 ${p.d === 'b' ? 254 : 264}C140 ${p.d === 'b' ? 250 : 262} 200 ${p.d === 'b' ? 232 : 254} 290 ${p.d === 'b' ? 214 : 240}L290 290L60 290Z`, v('atel'), 'none', 0, 'opacity:.6')}</g>`;
      /* mediasten: kalp alta doğru ağırlık verir */
      s += yol('M112 140C150 134 210 138 236 152C246 168 232 190 206 198C170 206 130 198 112 182Z', v('kas'), v('kalp-k'), 1.2, 'opacity:.45') + kalp(190, 168, 0.72, Math.pow(Math.max(0, Math.sin(t * 6)), 3), -84);
      /* pulmoner arter dalları */
      const PU = egri([158, 160], [142, 140], [156, 118], tek ? [174, 112] : [206, 92]), PA = egri([160, 174], [146, 192], [160, 220], [198, 236]);
      s += boru(S.d(PU), 4, 'art') + boru(S.d(PA), 10, 'art');
      /* hava yolu */
      const BU = [[8, 162], [96, 162], [126, 132], [tek ? 150 : 170, tek ? 112 : 100]], BA = [[8, 162], [96, 162], [118, 198], [152, 246]];
      s += soluk(S.d(BU), 9) + soluk(S.d(BA), 9) + (tek ? yol('M108 136L124 150', 'none', 'var(--crit)', 6) : '');
      const ic = Math.sin((t * Math.PI) / 1.5) >= 0;
      if (o.hu) s += S.akis(tek ? BU : BU.concat([[224, 88]]), t, { renk: 'basic', n: 9, hiz: 0.42, r: 3.8, ters: !ic });
      s += S.akis(BA, t, { renk: 'basic', n: tek ? 10 : p.d === 'b' ? 2 : 3, hiz: tek ? 0.45 : 0.2, r: 3.8, ters: !ic });
      s += S.akis(PU, t, { renk: v('art-k'), n: 2, hiz: 0.25, r: 3.2 }) + S.akis(PA, t, { renk: v('art-k'), n: 7, hiz: 0.4, r: 3.4 });
      /* diyafram */
      s += yol(`M${n1(du + 16)} 58C${n1(du - 22)} 88 ${n1(du - 18)} 138 ${n1(du + 4)} 160C${n1(da - 26)} 176 ${n1(da - 26)} 250 ${n1(da + 26)} 280`, 'none', v('kas'), 6) + yol(`M${n1(du + 16)} 58C${n1(du - 22)} 88 ${n1(du - 18)} 138 ${n1(du + 4)} 160C${n1(da - 26)} 176 ${n1(da - 26)} 250 ${n1(da + 26)} 280`, 'none', v('kalp-k'), 1);
      s += S.ok([[212, 182], [212, 214]], { renk: 'ink', w: 4 }) + S.ok([[da + 56, 238], [da + 8, 238]], { renk: 'ink', w: 4 });
      s += dik(10, 304, 344, 14, 6, v('ped'), v('ped-k'));
      let r = p.d === 'b' ? grp('rotate(-9 180 170) translate(14 12) scale(.92)', s) : s;
      r += S.t(14, 24, 'cabeza', { c: 'k m' }) + S.t(346, 24, 'pies', { a: 'end', c: 'k m' }) + S.t(p.d === 'b' ? 150 : 160, p.d === 'b' ? 24 : 24, tek ? 'pulmón superior colapsado' : 'pulmón superior', { a: 'middle', c: 'b k' }) + S.t(180, 338, 'pulmón inferior (declive)', { a: 'middle', c: 'b k' });
      /* hava/kan sütunları: iki akciğer */
      const gx = S.dar ? 12 : 384, gy = S.dar ? 366 : 44, bw = S.dar ? 200 : 262;
      const sut = (y, ad, hv, kn) => { const w = (bw - 46) / 7; return S.t(gx, y, ad, { c: 'b k' }) + S.t(gx, y + 22, 'aire', { c: 'k m' }) + dik(gx + 40, y + 11, hv * w, 14, 4, 'var(--c-basic)', 'none') + S.t(gx, y + 44, 'sangre', { c: 'k m' }) + dik(gx + 40, y + 33, kn * w, 14, 4, v('art'), 'none'); };
      r += sut(gy, 'Pulmón superior', o.hu, o.ku) + sut(gy + 74, 'Pulmón inferior', o.ha, o.ka);
      if (p.d === 'b') r += rozet(S, gx + (S.dar ? 124 : 196), gy + 69, 'shunt ↑', { dolgu: 'crit-soft', renk: 'crit', w: 70 });
      /* hava yolu manometresi */
      const mx = S.dar ? 288 : 514, my = S.dar ? 430 : 264, R = S.dar ? 46 : 52, th = -2.3 + 4.6 * (0.12 + (o.paw - 0.12) * (S.dar ? 1 : 1) * q), ya = (x) => [mx + (R - 9) * Math.sin(x), my - (R - 9) * Math.cos(x)];
      r += elp(mx, my, R, R, v('mtl'), v('mtl-k'), 2) + elp(mx, my, R - 5, R - 5, 'var(--paper)', v('mtl-k'), 1);
      for (let i = 0; i <= 8; i++) { const x = -2.3 + (4.6 * i) / 8, a = ya(x), k = (R - 16) / (R - 9); r += S.cizgi([a, [mx + (a[0] - mx) * k, my + (a[1] - my) * k]], { renk: 'ink', w: i > 5 ? 2.6 : 1.4 }); }
      const ib = ya(th); r += S.cizgi([[mx, my], [mx + (ib[0] - mx) * 0.86, my + (ib[1] - my) * 0.86]], { renk: 'accent', w: 3.2 }) + elp(mx, my, 4.5, 4.5, 'var(--ink)');
      return r + S.t(mx, my + R + 18, tek ? ['presión en', 'vía aérea ↑'] : ['presión en', 'vía aérea'], { a: 'middle', c: 'k', lh: 15, renk: tek ? 'crit' : undefined });
    },
    metin: (p) => ({
      i: `<b>Dos pulmones, ventilación mecánica.</b> El peso del mediastino y del contenido abdominal comprime el pulmón inferior. ${K8('1130–1131')} El pulmón superior se hiperventila y la gravedad dirige la sangre al pulmón inferior, poco ventilado; empeora la relación V/Q. ${K8(1131)}`,
      t: `<b>Un pulmón.</b> Cuando el pulmón superior se colapsa, el volumen minuto pasa al inferior. ${K8(1131)} Como la distensibilidad también es baja, la presión necesaria en la vía aérea puede aumentar todavía más. ${K8(1131)}`,
      b: `<b>Inclinación con la cabeza abajo.</b> La inclinación añadida en lateral altera aún más la función pulmonar y aumenta la fracción de cortocircuito. ${K8(1131)}`
    })[p.d]
  });

  /* ---------- 10) pron, Wilson çerçevesi (resim) ---------- */
  VIZ.kl32a_pron = (el) => SEKIL.cizim(el, {
    baslik: 'Posición en prono sobre un marco de Wilson', giris: `Toque los números: almohadilla de la cabeza, ojos, tórax y abdomen, brazos, soporte de las piernas. ${K8('1131–1133')}`,
    gorunumler: [{ ad: 'De lado', resim: '../img/klinik/32a-pron-wilson.webp', en: 1024, boy: 683, noktalar: [
      { x: 56, y: 281, ad: 'Cojín cefálico', metin: `Soporta la frente, las regiones malares y el mentón; los ojos, la nariz y la boca quedan libres en el hueco. ${K8(1132)}` },
      { x: 102, y: 256, ad: 'Altura ocular', metin: `Se cierran con cinta. ${K8(1131)} Se comprueba con frecuencia que no hay presión sobre ellos. ${K8(1132)}` },
      { x: 121, y: 308, ad: 'Tubo endotraqueal', metin: `Sale por la abertura de la almohadilla. ${K8(1131)} Se desconecta del circuito para que no se desplace al girar de supino a prono. ${K8(1131)}` },
      { x: 218, y: 315, ad: 'Brazo', metin: `La abducción no supera los 90°, el codo está ligeramente flexionado y acolchado. ${K8(1133)} En prono, una mayor abducción puede tolerarse mejor. ${K8(1131)}` },
      { x: 371, y: 227, ad: 'Marco de Wilson', metin: `Sostiene el tronco por ambos lados, desde las clavículas hasta las crestas ilíacas. ${K8(1133)}` },
      { x: 381, y: 277, ad: 'Abdomen', metin: `Cuelga libre; se evita el aumento de la presión intraabdominal e intratorácica. ${K8(1133)}` },
      { x: 495, y: 250, ad: 'Cresta ilíaca', metin: `Si el soporte se extiende más allá, puede comprimir los vasos femorales y el nervio femoral. ${K8(1133)}` },
      { x: 838, y: 301, ad: 'Cojines de piernas', metin: `Las piernas se apoyan con almohadas; las caderas y las rodillas están ligeramente flexionadas. ${K8(1132)}` }] }]
  });

  /* ---------- 11) pronda karın basısı ---------- */
  VIZ.kl32a_karin = (el) => SEKIL.sahne(el, {
    baslik: 'Efecto de la presión abdominal sobre la vena cava y las venas epidurales en prono', vb: [660, 350], vbDar: [360, 520], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Abdomen', liste: [{ d: 's', ad: 'Abdomen libre' }, { d: 'b', ad: 'Abdomen contra la mesa' }] },
    ciz: (S, t, p) => {
      const b = p.d === 'b', q = 0.5 - 0.5 * Math.cos(t * 2), at = Math.pow(Math.max(0, Math.sin(t * 6)), 3);
      const c = kesit({ id: 'kar', k: (b ? 184 : 212) + (b ? 5 : 11) * q, kAlt: b ? 238 : 250 + 4 * q, kar: b ? 38 : 20 - 3 * q, gog: 0, vci: b ? 8 : 14, vciBas: b ? 2.4 : 14, epi: b ? 4.4 : 1.6, kalp: true, atim: at * (b ? 0.5 : 1) });
      let s = grp('translate(0 284) scale(1 -1)', c);
      /* destekler ve masa */
      const ms = b ? 246 : 296;
      s += dik(4, ms, 352, 16, 6, v('ped'), v('ped-k')) + dik(4, ms + 16, 352, 8, 2, v('mtl'), v('mtl-k'));
      if (!b) s += yol(`M92 ${ms}C96 250 106 240 124 243L196 247C212 248 222 262 226 ${ms}Z`, v('ortu'), v('ortu-k'), 2) + yol(`M318 ${ms}C320 250 328 226 342 226L354 226L354 ${ms}Z`, v('ortu'), v('ortu-k'), 2);
      /* kan: vena kava → kalp */
      const Y = (y) => 284 - y;
      s += S.akis([[350, Y(172)], [300, Y(172)], [246, Y(169)], [214, Y(154)], [188, Y(138)]], t, { renk: v('ven-k'), n: b ? 3 : 9, hiz: b ? 0.1 : 0.4, r: b ? 2.2 : 3.4 });
      if (b) {
        /* basınç karından kanal venlerine, geriye doğru iletilir */
        [[290, 150], [322, 146]].forEach(([x, y]) => { s += S.ok([[x, 240], [x, 212]], { renk: 'crit', w: 4 }); });
        s += S.ok([[304, 104], [304, 80]], { renk: 'crit', w: 4 }) + S.ok([[236, 180], [206, 180]], { renk: 'crit', w: 3.4 });
        s += S.akis([[330, 106], [330, 76], [260, 72], [190, 72]], t, { renk: 'crit', n: 5, hiz: 0.2, r: 3 });
      } else s += S.ok([[214, 180], [242, 180]], { renk: 'ok', w: 3 }) + S.akis([[70, 178], [104, 165], [150, 130], [208, 116]], t, { renk: 'basic', n: 4, hiz: 0.35, r: 3.2, ters: Math.sin(t * 2) < 0 });
      s += S.t(8, 22, 'venas epidurales', { c: 'b k', renk: b ? 'crit' : undefined }) + S.cizgi([[60, 28], [76, 64]], { renk: 'muted', w: 1.3 }) + (b ? S.t(352, 22, 'sin válvulas', { a: 'end', c: 'k', renk: 'crit' }) : S.t(352, 22, 'columna arriba', { a: 'end', c: 'k m' }));
      s += S.t(8, b ? 290 : 338, b ? 'abdomen sobre la mesa' : 'abdomen suspendido', { c: 'b k', renk: b ? 'crit' : 'ok' }) + S.t(352, b ? 290 : 338, b ? 'vena cava comprimida' : 'vena cava permeable', { a: 'end', c: 'k' });
      /* yakın plan: omur düzeyinde enine kesit */
      const cx = S.dar ? 100 : 512, cy = S.dar ? 430 : 132, e = b ? 1 : 0;
      let z = yol('M-52 14C-58 -14 -30 -24 0 -24C30 -24 58 -14 52 14C44 40 -44 40 -52 14Z', v('kemik'), v('kemik-k'), 2);
      z += yol('M-30 -22C-44 -34 -60 -36 -76 -30L-72 -42C-52 -48 -38 -50 -26 -58C-14 -64 -8 -70 -6 -84L6 -84C8 -70 14 -64 26 -58C38 -50 52 -48 72 -42L76 -30C60 -36 44 -34 30 -22Z', v('kemik'), v('kemik-k'), 2) + yol('M-25 -24C-30 -42 -16 -58 0 -60C16 -58 30 -42 25 -24C12 -20 -12 -20 -25 -24Z', 'var(--paper)', v('kemik-k'), 1.6);
      z += elp(0, -40, 13, 11, v('sinir'), v('sinir-k'), 1.8);
      [[-17, -30], [17, -30], [-8, -25], [8, -25], [-15, -46], [15, -46]].forEach(([x, y], i) => { const r = (i < 2 ? 2.6 : 2) + e * (i < 2 ? 3 : 2); z += elp(x, y, r, r * 0.9, v('ven'), v('ven-k'), 1.3); });
      z += elp(24, 60, 15 + 5 * e, 13 - 9.6 * e, v('ven'), v('ven-k'), 2) + elp(-18, 58, 10, 10, v('art'), v('art-k'), 2);
      s += grp(`translate(${cx} ${cy}) scale(${S.dar ? 0.82 : 1})`, z);
      s += S.dar ? S.t(176, 378, 'Corte transversal', { c: 'b k' }) + S.t(176, 400, b ? 'venas del canal llenas' : 'venas del canal finas', { c: 'k', renk: b ? 'crit' : 'ok' }) + S.t(176, 484, b ? 'vena cava aplanada' : 'vena cava redonda', { c: 'k', renk: b ? 'crit' : 'ok' })
        : S.t(512, 30, 'Corte transversal', { a: 'middle', c: 'b k' }) + S.t(512, 222, b ? 'venas del canal llenas, vena cava aplanada' : 'venas del canal finas, vena cava permeable', { a: 'middle', c: 'k', renk: b ? 'crit' : 'ok' });
      /* kalp debisi: aort akım izi */
      const A = S.dar ? [176, 420, 168, 36] : [400, 262, 236, 56], iz = []; for (let i = 0; i <= 100; i++) { const x = ((i / 100) * 4 + t * 0.9) % 1; iz.push([A[0] + (A[2] * i) / 100, A[1] + A[3] - A[3] * (b ? 0.5 : 1) * (x < 0.35 ? Math.sin((x / 0.35) * Math.PI) : 0)]); }
      return s + S.cizgi([[A[0], A[1] + A[3]], [A[0] + A[2], A[1] + A[3]]], { renk: 'line', w: 1.4 }) + S.cizgi(iz, { renk: 'clin', w: 2.6 }) + (S.dar ? S.t(176, 508, b ? 'gasto cardiaco ↓' : 'gasto cardiaco conservado', { c: 'b k', renk: 'clin' }) : S.t(518, 340, b ? 'flujo pulsátil: gasto cardiaco ↓' : 'flujo pulsátil: gasto cardiaco conservado', { a: 'middle', c: 'b k', renk: 'clin' }));
    },
    metin: (p) => p.d === 's' ? `<b>Abdomen libre.</b> El peso lo soportan la caja torácica y la pelvis. ${K8(1133)} Se evita la compresión de la vena cava y la baja presión venosa espinal puede reducir el sangrado. ${K8(1133)} Los segmentos posteriores del pulmón cercanos al diafragma se ventilan mejor y se conserva el flujo sanguíneo. ${K8(1133)}`
      : `<b>Abdomen contra la mesa.</b> La presión intraabdominal se transmite a las venas epidurales, que no tienen válvulas, y estas se llenan. ${K8(1133)} La compresión de la vena cava inferior puede impedir el retorno venoso y reducir el gasto cardiaco. ${K8(1133)}`
  });
})();
