(function () {
  'use strict';
  const VIZ = window.VIZ;
  /* ---------- ortak çizim yardımcıları ---------- */
  const r1 = (v) => Math.round(v * 10) / 10;
  const P = (S, d, dolgu, renk, w = 1.6, ek = '') => `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  // Catmull-Rom → Bezier: yumuşak anatomik kontur (z: kapalı)
  const yum = (p, z) => {
    const n = p.length, g = (i) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
    let d = `M${r1(p[0][0])} ${r1(p[0][1])}`;
    for (let i = 0; i < (z ? n : n - 1); i++) {
      const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
      d += `C${r1(b[0] + (c[0] - a[0]) / 6)} ${r1(b[1] + (c[1] - a[1]) / 6)} ${r1(c[0] - (e[0] - b[0]) / 6)} ${r1(c[1] - (e[1] - b[1]) / 6)} ${r1(c[0])} ${r1(c[1])}`;
    }
    return d + (z ? 'Z' : '');
  };
  const hl = (S, x, y, s, o = {}) => `<g class="kl22d-hl">${S.t(x, y, s, { c: 'k', ...o })}</g>`;
  const L2 = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  const kismi = (S, pts, u) => { const out = [pts[0]]; const n = 40; for (let k = 1; k <= n; k++) out.push(S.boyunca(pts, (u * k) / n)); return out; };
  const sec = (ad, liste) => ({ id: 'dal', ad, liste: liste.map((x) => ({ d: x, ad: x })) });
  const dal = (id, ad) => KL22D_DALLAR[id].find((d) => d[0] === ad);
  const tasi = (k, ox, oy, ic) => `<g transform="translate(${ox} ${oy}) scale(${k})">${ic}</g>`;
  const birim = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
  // iğne: gövde + lümen + bağlantı ucu (hub)
  const igne = (S, hub, tip, o = {}) => {
    const d = birim(hub, tip); if (hub[1] < 2 && tip[1] > 12) { const k = (tip[1] - 2) / (tip[1] - hub[1]); hub = [tip[0] + (hub[0] - tip[0]) * k, 2]; } const h2 = [hub[0] - d[0] * 14, hub[1] - d[1] * 14];
    return `<g style="opacity:${o.soluk ? 0.3 : 1}">` + P(S, `M${r1(hub[0])} ${r1(hub[1])}L${r1(tip[0])} ${r1(tip[1])}`, 'none', 'ink', 4.6, ';opacity:.8')
      + P(S, `M${r1(hub[0])} ${r1(hub[1])}L${r1(tip[0] - d[0] * 3)} ${r1(tip[1] - d[1] * 3)}`, 'none', 'paper', 1.3)
      + P(S, `M${r1(hub[0])} ${r1(hub[1])}L${r1(h2[0])} ${r1(h2[1])}`, 'none', o.hub || 'clin', 11) + '</g>';
  };
  const yay = (S, m, a, b, R, ad, o = {}) => {
    const s = [m[0] + a[0] * R, m[1] + a[1] * R], e = [m[0] + b[0] * R, m[1] + b[1] * R], cr = a[0] * b[1] - a[1] * b[0];
    const q = birim([0, 0], [a[0] + b[0], a[1] + b[1]]);
    return P(S, `M${r1(s[0])} ${r1(s[1])}A${R} ${R} 0 0 ${cr > 0 ? 1 : 0} ${r1(e[0])} ${r1(e[1])}`, 'none', o.renk || 'accent', 2)
      + hl(S, m[0] + q[0] * (R + (o.uz || 16)), m[1] + q[1] * (R + (o.uz || 16)) + 5, ad, { a: o.a || 'middle', c: 'b k', renk: o.renk || 'accent' });
  };
  const nabiz = (S, x, y, t, renk = 'accent') => { const k = (t * 0.9) % 1; return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(6 + 16 * k)}" style="fill:none;stroke:${S.renk(renk)};stroke-width:2.5;opacity:${r1(1 - k)}"/>` + S.daire(x, y, 4.5, { dolgu: renk, renk: 'paper', w: 1.5 }); };
  const isaret = (S, x, y, iyi) => S.daire(x, y, 11, { dolgu: iyi ? 'ok-soft' : 'crit-soft', renk: iyi ? 'ok' : 'crit' }) + (iyi
    ? P(S, `M${x - 5} ${y}l4 4 7 -8`, 'none', 'ok', 2.6) : P(S, `M${x - 4.5} ${y - 4.5}l9 9M${x + 4.5} ${y - 4.5}l-9 9`, 'none', 'crit', 2.6));
  // açıklama etiketleri: geniş ekranda sağda çizgili, dar ekranda alt lejant
  const etiketler = (S, liste, o) => {
    let c = '';
    if (!S.dar) {
      liste.forEach(([ad, x, y, ly]) => { c += P(S, `M${r1(x)} ${r1(y)}L${o.lx - 10} ${ly - 4}L${o.lx - 3} ${ly - 4}`, 'none', 'muted', 1.1) + S.daire(x, y, 2.6, { dolgu: 'ink', renk: 'paper', w: 1 }) + S.t(o.lx, ly, ad, { c: 'k' }); });
    } else {
      liste.forEach(([ad, , , , renk], i) => { const x = 14 + (i % 2) * 192, y = o.ly + Math.floor(i / 2) * 22; const r = renk || 'chip'; c += S.daire(x + 6, y - 5, 6, { dolgu: r, renk: r === 'chip' ? 'muted' : r.replace('-soft', '') }) + S.t(x + 18, y, ad, { c: 'k' }); });
    }
    return c;
  };

  function resim(el, dosya, baslik, boy, kirp, noktalar, giris) {
    return SEKIL.cizim(el, { baslik, giris, gorunumler: [{ ad: baslik, resim: dosya, en: 1024, boy, kirp, noktalar: noktalar.map(([x, y, ad, metin]) => ({ x, y, ad, metin })) }] });
  }
  /* ---------- orta hat sagital omurga kesiti (Şekil 45–21 bakışı): 400 × 262 ---------- */
  const SEV = {
    'Lumbar': { omur: ['L2', 'L3', 'L4'], noral: 'Cola de caballo', s: [151, 26] },
    'Torácico': { omur: ['T6', 'T7', 'T8'], noral: 'Médula', s: [273, 26] },
    'Cervical': { omur: ['C6', 'C7', 'T1'], noral: 'Médula', s: [147, 26] }
  };
  const HEDEF = [130, 148];
  function spinoz(sev, c) {
    if (sev === 'Torácico') return { sp: [ [c - 22, 128], [c + 16, 126], [c + 122, 66], [c + 112, 51], [c + 96, 56] ], bag: [ [c + 16, 126], [c + 120, 66], [c + 224, 64], [c + 118, 128] ], uc: [c + 112, 52] };
    if (sev === 'Cervical') return { sp: [ [c - 20, 124], [c + 20, 124], [c + 25, 88], [c + 17, 77], [c + 7, 86], [c - 3, 77], [c - 14, 88] ], bag: [ [c + 20, 124], [c + 25, 86], [c + 115, 86], [c + 120, 124] ], uc: [c + 7, 80] };
    return { sp: [ [c - 24, 126], [c + 20, 126], [c + 27, 64], [c + 18, 56], [c - 10, 54], [c - 18, 62] ], bag: [ [c + 24, 124], [c + 30, 60], [c + 120, 56], [c + 114, 124] ], uc: [c + 6, 54] };
  }
  function kesit(S, sev, id) {
    const cs = [-80, 60, 200, 340, 480];
    let s = `<defs><clipPath id="kl22d-k-${id}"><rect x="0" y="0" width="400" height="262"/></clipPath></defs><g clip-path="url(#kl22d-k-${id})">`;
    s += P(S, 'M-5 26C90 22 200 30 405 25L405 50C250 54 120 46 -5 50Z', 'clin-soft', 'none', 0, ';opacity:.6');
    s += P(S, 'M-5 145H405V157H-5Z', 'warn-soft', 'none', 0) + P(S, 'M-5 193H405V200H-5Z', 'warn-soft', 'none', 0);
    s += P(S, 'M-5 157H405V193H-5Z', 'basic-soft', 'none', 0, ';opacity:.75') + P(S, 'M-5 157H405', 'none', 'basic', 2.4) + P(S, 'M-5 193H405', 'none', 'basic', 2.4);
    if (SEV[sev].noral === 'Cola de caballo') for (let k = 0; k < 5; k++) { const y = 163 + k * 6.5; s += P(S, `M-5 ${y}C100 ${y - 2.5} 250 ${y + 2.5} 405 ${y}`, 'none', 'basic', 1.5, ';opacity:.75'); }
    else s += P(S, 'M-5 165C150 162 260 167 405 163L405 186C260 189 150 184 -5 186Z', 'basic', 'basic', 1.2, ';fill-opacity:.35');
    cs.forEach((c) => {
      s += P(S, yum([ [c - 56, 205], [c - 2, 200], [c + 50, 205], [c + 54, 229], [c + 50, 252], [c - 2, 257], [c - 56, 252], [c - 60, 229] ], true), 'chip', 'muted', 1.6);
      s += P(S, yum([ [c + 55, 207], [c + 81, 207], [c + 78, 230], [c + 81, 252], [c + 55, 252], [c + 58, 230] ], true), 'basic-soft', 'basic', 1);
    });
    cs.forEach((c, i) => {
      const sp = spinoz(sev, c);
      if (i < cs.length - 1) s += P(S, S.d(sp.bag) + 'Z', 'ok-soft', 'none', 0, ';opacity:.65');
      s += P(S, `M${c + 36} 129L${c + 100} 131L${c + 100} 146L${c + 36} 146Z`, 'warn', 'warn', 1.2, ';fill-opacity:.5');
      s += P(S, yum([ [c - 38, 128], [c + 30, 124], [c + 40, 136], [c + 32, 148], [c - 36, 148], [c - 44, 138] ], true), 'chip', 'muted', 1.6);
      s += P(S, S.d(sp.sp) + 'Z', 'chip', 'muted', 1.6);
      if (i < cs.length - 1) { const n = spinoz(sev, c + 140); s += P(S, `M${sp.uc[0]} ${sp.uc[1] - 2}L${n.uc[0]} ${n.uc[1] - 2}`, 'none', 'ok', 3.4, ';opacity:.7'); }
    });
    s += '</g>';
    SEV[sev].omur.forEach((ad, i) => { s += S.t(cs[i + 1] - 2, 234, ad, { a: 'middle', c: 'b k', renk: 'muted' }); });
    return s;
  }
  function kesitEtiket(S, sev, oy, dar) {
    const sp = sev === 'Torácico' ? [380, 100] : sev === 'Cervical' ? [342, 104] : [350, 95];
    const L = [ ['Piel', 392, 26, 30, 'clin'], ['Apófisis espinosa', sp[0], sp[1], 84, 'chip'], ['Ligamento interespinoso', 286, 100, 108, 'ok-soft'], ['Lig. amarillo', 290, 139, 132, 'warn'],
      ['Espacio epidural', 370, 151, 156, 'warn-soft'], ['Duramadre', 395, 157, 180, 'basic'], [SEV[sev].noral, 380, 175, 204, 'basic-soft'], ['Cuerpo vertebral', 360, 222, 236, 'chip'] ];
    return dar ? etiketler(S, L, { ly: oy + 276 }) : etiketler(S, L.map(([a, x, y, ly, r]) => [a, x, y + oy, ly + oy, r]), { lx: 428 });
  }

  /* ---------- 1) giriş düzeyi ve iğne açısı (Şekil 45–21) ---------- */
  VIZ.kl22d_duzey = (el) => SEKIL.sahne(el, {
    baslik: 'Ángulo de la aguja en el acceso cervical, torácico y lumbar', vb: [640, 270], vbDar: [400, 372], hareket: true, sure: 6,
    secenek: sec('Zona de entrada', KL22D_DALLAR.duzey.map((d) => d[0])),
    ciz(S, t, p) {
      const v = SEV[p.dal], s0 = v.s, e = HEDEF, dir = birim(s0, e), L = Math.hypot(e[0] - s0[0], e[1] - s0[1]);
      const u = S.clamp(t / 2.6, 0, 1), tip = L2(s0, e, u), hub = [tip[0] - dir[0] * (L + 26), tip[1] - dir[1] * (L + 26)];
      let c = kesit(S, p.dal, 'duzey') + igne(S, hub, tip);
      if (p.dal === 'Torácico') c += yay(S, s0, [-1, 0], dir, 38, '30–50°', { uz: 26 });
      else c += P(S, `M${s0[0]} ${s0[1] - 22}L${s0[0]} ${s0[1] + 46}`, 'none', 'muted', 1.2, ';stroke-dasharray:4 4') + yay(S, s0, [0, 1], dir, 34, 'ligeramente cefálico', { a: 'start', uz: 30 });
      if (u >= 1) c += nabiz(S, e[0], e[1] + 3, t - 2.6);
      c += S.t(8, 16, '← cefálico', { c: 'k', renk: 'muted' });
      c += S.rozet(S.dar ? 300 : 316, S.dar ? 252 : 16, dal('duzey', p.dal)[1], { dolgu: 'accent-soft' });
      return c + kesitEtiket(S, p.dal, 0, S.dar);
    },
    metin: (p) => dal('duzey', p.dal)[2]
  });

  /* ---------- 2) kateterin yolu: sagital ve aksiyel kesit ---------- */
  function aksiyel(S, t, u) {
    let c = P(S, 'M-5 22C120 14 280 14 405 22L405 44C280 38 120 38 -5 44Z', 'clin-soft', 'none', 0, ';opacity:.6') + P(S, 'M-5 22C120 14 280 14 405 22', 'none', 'clin', 2.2);
    c += P(S, yum([ [150, 150], [200, 132], [250, 150], [262, 186], [200, 190], [138, 186] ], true), 'warn-soft', 'warn', 1, ';stroke-opacity:.5');
    c += P(S, yum([ [196, 122], [194, 70], [200, 46], [206, 70], [204, 122] ], true), 'chip', 'muted', 1.6);
    c += P(S, yum([ [200, 118], [252, 132], [276, 154], [262, 160], [244, 146], [200, 134], [156, 146], [138, 160], [124, 154], [148, 132] ], true), 'chip', 'muted', 1.6);
    c += P(S, yum([ [262, 150], [292, 148], [356, 140], [360, 156], [296, 168], [272, 176] ], true), 'chip', 'muted', 1.6) + P(S, yum([ [138, 150], [108, 148], [44, 140], [40, 156], [104, 168], [128, 176] ], true), 'chip', 'muted', 1.6);
    c += P(S, yum([ [134, 206], [168, 194], [200, 192], [232, 194], [266, 206], [274, 232], [240, 252], [200, 256], [160, 252], [126, 232] ], true), 'chip', 'muted', 1.6);
    const sag = u >= 0.98;
    if (sag) c += P(S, yum([ [214, 160], [244, 168], [270, 186], [300, 206], [322, 214], [300, 222], [262, 206], [226, 184] ], true), 'clin-soft', 'clin', 1, ';opacity:.85');
    c += P(S, 'M218 172C246 182 262 192 284 202L322 214', 'none', 'basic', 5.5) + P(S, 'M182 172C154 182 138 192 116 202L78 214', 'none', 'basic', 5.5);
    c += `<ellipse cx="294" cy="205" rx="12" ry="7" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.5"/><ellipse cx="106" cy="205" rx="12" ry="7" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.5"/>`;
    c += S.daire(200, 164, 21, { dolgu: 'basic-soft', renk: 'basic', w: 2.2 });
    [ [192, 158], [204, 156], [196, 170], [208, 168], [200, 163] ].forEach(([x, y]) => { c += S.daire(x, y, 2.4, { dolgu: 'basic', renk: 'basic', w: 0.5 }); });
    const yol = [ [200, 141], [224, 146], [248, 162], [266, 184], [286, 200], [312, 210] ];
    c += S.cizgi(kismi(S, yol, u), { renk: 'clin', w: 3.4 });
    c += S.daire(200, 141, 4, { dolgu: 'clin', renk: 'paper', w: 1 });
    if (sag) c += S.rozet(318, 244, 'Bloqueo unilateral', { dolgu: 'clin-soft', renk: 'clin' });
    return c + nabiz(S, ...S.boyunca(yol, u), t, 'clin');
  }
  const kateterAdim = (ad, ciz) => ({ ad, metin: dal('kateteryolu', ad)[2], ciz });
  VIZ.kl22d_kateteryolu = (el) => SEKIL.adim(el, {
    baslik: 'Trayecto del catéter epidural', vb: [640, 292], vbDar: [400, 394], hareket: true, oto: false,
    adimlar: [
      kateterAdim('Orificio de aguja', (S, t) => {
        const tip = [130, 150], u = (t % 3.5) / 3, yol = [tip, [112, 151.5], [70, 151], [20, 151]];
        let c = kesit(S, 'Lumbar', 'kat1') + S.cizgi(kismi(S, yol, Math.min(1, u)), { renk: 'clin', w: 3.4 }) + igne(S, [151 + 0.171 * -150, 26 - 0.985 * 128], [129, 149]);
        c += P(S, 'M129 149q-3 6 -11 6', 'none', 'ink', 4) + S.ok([ [140, 140], [214, 140] ], { renk: 'muted', kesik: true, w: 1.5 }) + hl(S, 176, 132, 'también puede ser caudal', { a: 'middle', renk: 'muted' });
        return c + S.rozet(S.dar ? 200 : 300, S.dar ? 252 : 12, 'Catéter 19–20 G · aguja 17–18 G') + kesitEtiket(S, 'Lumbar', 0, S.dar);
      }),
      kateterAdim('Punta en el espacio', (S, t) => {
        const cm = 1 + 6.5 * (0.5 - 0.5 * Math.cos(t * 0.8)), px = 15, ucx = 128 - cm * px;
        const renk = cm < 2 || cm > 6 ? 'warn' : 'ok';
        let c = kesit(S, 'Lumbar', 'kat2') + igne(S, [151 + 0.171 * -150, 26 - 0.985 * 128], [129, 149]);
        c += P(S, `M${128 - 2 * px} 138H${128 - 6 * px}`, 'none', 'ok', 7, ';opacity:.45');
        [0, 2, 4, 6].forEach((k) => { c += P(S, `M${128 - k * px} 134V142`, 'none', 'muted', 1.4); });
        c += hl(S, 128 - 2 * px, 128, '2 cm', { a: 'middle', c: 'b k' }) + hl(S, 128 - 6 * px, 128, '6 cm', { a: 'middle', c: 'b k' });
        c += S.cizgi(cm > 6 ? [ [129, 151], [Math.max(ucx + 10, 20), 152], [Math.max(ucx, 12), 160] ] : [ [129, 151], [ucx, 152] ], { renk: 'clin', w: 3.4 }) + S.daire(cm > 6 ? Math.max(ucx, 12) : ucx, cm > 6 ? 160 : 152, 4, { dolgu: renk, renk: 'paper', w: 1 });
        const yazi = cm < 2 ? 'Corto: salida fácil' : cm > 6 ? 'Largo: bloqueo unilateral · nudo · vena' : 'Espacio objetivo';
        return c + S.rozet(S.dar ? 200 : 300, S.dar ? 252 : 12, S.f(cm).replace('.', ',') + ' cm · ' + yazi, { dolgu: renk + '-soft', renk }) + kesitEtiket(S, 'Lumbar', 0, S.dar);
      }),
      kateterAdim('Desviación lateral', (S, t) => {
        const u = S.clamp((t % 6) / 3.5, 0, 1);
        const L = [ ['Apófisis espinosa', 200, 80, 60, 'chip'], ['Lámina', 236, 140, 96, 'chip'], ['Grasa epidural', 252, 160, 126, 'warn-soft'], ['Saco dural', 214, 168, 152, 'basic'], ['Raíz nerviosa', 300, 208, 178, 'basic'], ['Catéter', 236, 154, 204, 'clin'], ['Cuerpo vertebral', 250, 236, 236, 'chip'] ];
        return aksiyel(S, t, u) + (S.dar ? etiketler(S, L, { ly: 276 }) : etiketler(S, L, { lx: 428 })) + S.t(8, 16, 'Corte axial, posterior arriba', { c: 'k', renk: 'muted' });
      }),
      kateterAdim('Retirar la aguja', (S, t) => {
        const u = S.clamp(t / 2.2, 0, 1), tip = [129 + 21 * u * 1.3, 149 - 121 * u * 1.3];
        let c = kesit(S, 'Lumbar', 'kat4');
        c += S.cizgi([ [60, 152], [129, 151], [146, 60], [151, 27], [172, 21], [300, 19] ], { renk: 'clin', w: 3.4 }) + P(S, 'M151 30C190 40 240 44 300 38', 'none', 'clin', 2, ';stroke-dasharray:5 5;opacity:.7');
        if (u < 1) c += igne(S, [tip[0] + 0.171 * 150, tip[1] - 0.985 * 150], tip, { soluk: u > 0.7 });
        c += P(S, 'M196 13h26v12h-26zM246 12h26v12h-26z', 'paper', 'muted', 1.4, ';opacity:.9') + hl(S, 300, 56, 'tunelización opcional', { a: 'middle', renk: 'clin' });
        return c + S.rozet(S.dar ? 220 : 330, S.dar ? 252 : 16 + (S.dar ? 0 : 0), u < 1 ? 'Retirando la aguja' : 'Catéter fijado en la espalda') + kesitEtiket(S, 'Lumbar', 0, S.dar);
      })
    ]
  });

  /* ---------- 3) iğne ve kateter (resim) ---------- */
  VIZ.kl22d_igne = el => resim(el,'../img/klinik/22d-igne.webp','Puntas de aguja epidural',342,[560,10,464,325],[
    [960,74,'Punta de Tuohy','La punta roma y ligeramente curva de la aguja epidural más usada puede empujar la duramadre al atravesar el ligamento amarillo. [[K7 s. 1834]]'],
    [892,96,'Abertura curva','La abertura de la aguja curva se orienta en dirección cefálica o caudal, y el catéter pasa por esa abertura al espacio epidural. [[K7 s. 1835]]'],
    [660,117,'Cuerpo de la aguja','La aguja epidural estándar suele ser de 17–18 G y de 3 o 3,5 pulgadas de longitud, y por ella se pasa un catéter de 19–20 G. [[K7 s. 1834–1835]]'],
    [910,256,'Crawford','Con la aguja de Crawford de punta recta, situada abajo, la probabilidad de punción dural puede ser mayor. [[K7 s. 1834]]']
  ],'Arriba se muestra la punta curva y abajo la recta; el arco de la punta de la aguja epidural estándar es de 15–30°. [[K7 s. 1834]]');

  /* ---------- 4) direnç kaybı ve asılı damla ---------- */
  const KAT = [ [0, 62], [55, 126], [80, 146], [92, 156], [100, 168] ];
  const ucY = (d) => { for (let i = 1; i < KAT.length; i++) if (d <= KAT[i][0]) return KAT[i - 1][1] + (KAT[i][1] - KAT[i - 1][1]) * (d - KAT[i - 1][0]) / (KAT[i][0] - KAT[i - 1][0]); return 168; };
  const direnc = (d) => (d < 55 ? 0.42 + 0.12 * d / 55 : d < 80 ? 0.82 + 0.16 * (d - 55) / 25 : 0.07);
  VIZ.kl22d_aralik = (el) => SEKIL.sahne(el, {
    baslik: 'Pérdida de resistencia y gota colgante', vb: [640, 396], vbDar: [400, 570], hareket: true, sure: 4,
    secenek: { id: 'y', ad: 'Método', liste: [{ d: 'lor', ad: 'Pérdida de resistencia' }, { d: 'damla', ad: 'Gota colgante' }, { d: 'tikali', ad: 'Aguja obstruida' }] },
    param: [{ id: 'd', ad: 'Avance la aguja', min: 0, max: 100, adim: 1, deger: 30, birim: '%' }],
    ciz(S, t, p) {
      const oy = 130, s0 = [151, 26], dir = birim(s0, HEDEF), ty = ucY(p.d), k = (ty - 26) / dir[1];
      const tip = [s0[0] + dir[0] * k, s0[1] + dir[1] * k + oy], hub = [tip[0] - dir[0] * 146, tip[1] - dir[1] * 146];
      const epi = p.d >= 80, dura = p.d > 92;
      let c = tasi(1, 0, oy, kesit(S, 'Lumbar', 'aralik')) + igne(S, hub, tip);
      const nrm = [dir[1], -dir[0]], sx = (a, b) => [hub[0] - dir[0] * a + nrm[0] * b, hub[1] - dir[1] * a + nrm[1] * b];
      if (p.y === 'lor') {
        const it = epi && !dura ? 30 * ((t % 2) / 2) : 4 * Math.sin(t * 6);
        c += P(S, S.d([sx(12, -8), sx(62, -8), sx(62, 8), sx(12, 8)]) + 'Z', 'paper', 'muted', 1.6, ';fill-opacity:.7');
        c += P(S, S.d([sx(14, -6), sx(14 + 18 + it, -6), sx(14 + 18 + it, 6), sx(14, 6)]) + 'Z', 'basic-soft', 'none', 0);
        c += P(S, S.d([sx(32 + it, -7), sx(32 + it, 7)]), 'none', 'ink', 3) + P(S, S.d([sx(32 + it, 0), sx(78 + it, 0)]), 'none', 'ink', 2.5) + P(S, S.d([sx(78 + it, -9), sx(78 + it, 9)]), 'none', 'ink', 3);
        c += epi && !dura ? S.rozet(hub[0] + 70, hub[1] - 20, 'Resistencia perdida de golpe', { dolgu: 'ok-soft', renk: 'ok' }) : p.d > 0 ? S.rozet(hub[0] + 56, hub[1] - 20, 'El émbolo no avanza', { dolgu: 'warn-soft', renk: 'warn' }) : '';
      } else {
        const em = p.y === 'damla' && epi;
        const r = em ? Math.max(0, 6 - 6 * ((t % 2) / 1)) : 6, dc = sx(-2 - (em ? 0 : 0), 0);
        if (r > 0.3) c += P(S, `M${r1(dc[0] - r)} ${r1(dc[1] - 4)}a${r} ${r} 0 1 0 ${r1(2 * r)} 0Z`, 'basic', 'basic', 1, ';fill-opacity:.65');
        if (em) c += S.ok([sx(-14, 12), sx(10, 12)], { renk: 'basic', w: 1.6 });
        if (p.y === 'tikali') c += S.daire(tip[0] - dir[0] * 10, tip[1] - dir[1] * 10, 3.6, { dolgu: 'crit', renk: 'crit' }) + hl(S, tip[0] + 14, tip[1] - 12, 'tapón', { renk: 'crit', c: 'b k' });
        c += S.rozet(hub[0] + 64, hub[1] - 22, em ? 'Gota aspirada' : 'Gota colgante', { dolgu: em ? 'ok-soft' : 'basic-soft', renk: em ? 'ok' : 'basic' });
      }
      if (dura) c += S.rozet(tip[0] + 70, tip[1] + 22, 'Punción dural', { dolgu: 'crit-soft', renk: 'crit' });
      // direnç izi (nitel)
      const g = S.dar ? { x: 46, y: 412, w: 330, h: 120 } : { x: 452, y: 150, w: 170, h: 170 };
      const X = (d) => g.x + g.w * d / 100, Y = (v) => g.y + g.h * (1 - v);
      [ [0, 55, 'ok-soft', 'Interespinoso'], [55, 80, 'warn-soft', 'Amarillo'], [80, 92, 'accent-soft', 'Epidural'], [92, 100, 'basic-soft', 'Duramadre'] ].forEach(([a, b, r, ad], i) => {
        c += P(S, `M${r1(X(a))} ${g.y}H${r1(X(b))}V${g.y + g.h}H${r1(X(a))}Z`, r, 'none', 0, ';opacity:.8');
        c += S.t(i < 2 ? (X(a) + X(b)) / 2 : X(a) + 4, g.y + g.h + 18 + (i > 1 ? 17 * (i - 2) : 0), ad, { a: i < 2 ? 'middle' : 'start', c: 'k' });
      });
      const iz = []; for (let d = 0; d <= 100; d += 1) iz.push([X(d), Y(direnc(d))]);
      c += S.cizgi(iz, { renk: 'ink', w: 2.4 }) + P(S, `M${g.x} ${g.y}V${g.y + g.h}H${g.x + g.w}`, 'none', 'muted', 1.4);
      c += S.t(g.x - 8, g.y + g.h / 2, 'Resistencia', { a: 'middle', c: 'k', r: -90 }) + S.t(g.x, g.y - 10, 'Profundidad →', { c: 'k', renk: 'muted' });
      c += S.daire(X(p.d), Y(direnc(p.d)), 6, { dolgu: epi && !dura ? 'ok' : 'accent', renk: 'paper', w: 2 });
      return c;
    },
    metin(p) {
      const A = KL22D_DALLAR.aralik, epi = p.d >= 80;
      if (p.y === 'tikali') return A[3][2];
      if (p.y === 'damla') return epi ? A[2][2] : A[0][2] + ' ' + A[2][2].split(' [[')[0] + ' [[K7 s. 1836]]';
      return epi ? A[1][2] : A[0][2];
    }
  });

  /* ---------- 5) test dozu: kalp hızı yanıtı ---------- */
  const tepe = (x, x0, g, a) => (x < x0 ? 0 : a * ((x - x0) / g) * Math.exp(1 - (x - x0) / g));
  const KH = {
    'Intratecal': (x) => 80,
    'Intravascular': (x) => 80 + tepe(x, 0.3, 0.45, 26),
    'Contracción': (x) => 80 + tepe(x, 0.25, 0.4, 22),
    'Betabloqueo': (x) => 80 - tepe(x, 0.35, 0.6, 15)
  };
  VIZ.kl22d_test = (el) => SEKIL.grafik(el, {
    baslik: 'Frecuencia cardiaca tras la dosis de prueba', vb: [640, 330], vbDar: [400, 400],
    secenek: sec('¿Adónde fue la dosis de prueba?', KL22D_DALLAR.test.map((d) => d[0])),
    x: { min: 0, max: 3, ad: 'Tiempo tras la dosis de prueba (esquemático)', adimlar: [] },
    y: { min: 50, max: 120, ad: 'FC (lpm)', adimlar: [60, 80, 96, 110] },
    egriler: [
      { f: (x) => KH['Intravascular'](x), renk: 'muted', w: 1.6, kesik: true, ad: 'intravascular', adYer: 0.42, goster: (p) => p.dal !== 'Intravascular' },
      { f: (x, p) => KH[p.dal](x), renk: 'clin', w: 3.4 }
    ],
    dikey: () => [{ x: 0.3, ad: 'Dosis de prueba' }],
    yatay: () => [{ y: 96, ad: 'umbral +20%', renk: 'crit' }, { y: 80, ad: 'basal (ejemplo)' }],
    ek(S, p, X, Y) {
      let c = '';
      const sx = S.dar ? X(1.55) : X(2.05), sy = Y(117);
      c += P(S, `M${sx} ${sy}h96v18h-96z`, 'paper', 'muted', 1.5) + P(S, `M${sx + 2} ${sy + 2}h62v14h-62z`, 'clin-soft', 'none', 0) + P(S, `M${sx + 96} ${sy + 9}h20M${sx} ${sy + 9}h-14M${sx - 14} ${sy + 1}v16`, 'none', 'ink', 2);
      c += S.t(sx + 48, sy + 34, '3 mL: 45 mg de lidocaína + 15 µg de adrenalina', { a: 'middle', c: 'k b' });
      if (p.dal === 'Contracción') {
        const pts = []; for (let x = 0; x <= 3; x += 0.05) pts.push([X(x), Y(52 + tepe(x, 0.15, 0.4, 9))]);
        c += P(S, S.d(pts) + `L${X(3)} ${Y(50)}L${X(0)} ${Y(50)}Z`, 'warn-soft', 'warn', 1.4, ';fill-opacity:.7') + S.t(X(0.62), Y(64), 'contracción uterina', { c: 'k b', renk: 'warn' });
      }
      if (p.dal === 'Intratecal') c += S.rozet(X(1.6), Y(70), 'Bloqueo espinal rápido (45 mg de lidocaína)', { dolgu: 'basic-soft', renk: 'basic' });
      if (p.dal === 'Betabloqueo') c += S.rozet(X(1.75), Y(58), 'Bradicardia + hipertensión marcada', { dolgu: 'warn-soft', renk: 'warn' });
      if (p.dal === 'Intravascular') c += S.rozet(X(1.55), Y(102), 'FC aumenta ≥ 20%', { dolgu: 'crit-soft', renk: 'crit' });
      return c;
    },
    okuma: (p) => dal('test', p.dal)[2]
  });

  /* ---------- 6) bölünmüş doz: damar içindeki kateter ---------- */
  VIZ.kl22d_bolus = (el) => SEKIL.sahne(el, {
    baslik: 'Catéter intravascular y dosis fraccionada', vb: [640, 262], vbDar: [400, 510], hareket: true, sure: 8,
    secenek: sec('Antes de la dosis adicional para la cesárea', KL22D_DALLAR.bolus.map((d) => d[0])),
    ciz(S, t, p) {
      const i = KL22D_DALLAR.bolus.findIndex((d) => d[0] === p.dal);
      // sol: epidural aralıkta Batson ven pleksusu
      const kayik = i === 3 ? S.clamp((t % 8) / 2.5, 0, 1) : 0;
      let a = P(S, 'M0 20C60 16 140 24 260 18L260 44C150 48 70 40 0 46Z', 'warn', 'warn', 1.2, ';fill-opacity:.45');
      a += P(S, 'M0 46C70 40 150 48 260 44L260 168H0Z', 'warn-soft', 'none', 0, ';opacity:.55');
      [ [36, 70, 22, 12], [200, 80, 26, 14], [64, 150, 24, 10], [220, 152, 22, 10] ].forEach(([x, y, rx, ry]) => { a += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1;opacity:.7"/>`; });
      const ven = [ [0, 122], [60, 108], [120, 126], [180, 110], [260, 122] ], vd = yum(ven);
      a += P(S, vd, 'none', 'crit', 24, ';opacity:.85') + P(S, vd, 'none', 'crit-soft', 19);
      a += S.akis(ven, t, { renk: 'crit', n: 6, r: 3, hiz: 0.15 });
      a += P(S, 'M0 168C80 172 170 164 260 170', 'none', 'basic', 3) + P(S, 'M0 170C80 174 170 166 260 172L260 238H0Z', 'basic-soft', 'none', 0, ';opacity:.7');
      for (let k = 0; k < 3; k++) a += P(S, `M0 ${188 + k * 14}C90 ${186 + k * 14} 170 ${192 + k * 14} 260 ${188 + k * 14}`, 'none', 'basic', 1.4, ';opacity:.6');
      const kat = kayik ? [ [86, -2], [90, 40], [104, 84], [124, 98], [150 - 30 * kayik, 118 - 24 * kayik] ] : [ [86, -2], [90, 40], [104, 84], [128, 106], [152, 118] ];
      if (kayik) a += S.cizgi([ [86, -2], [90, 40], [104, 84], [128, 106], [152, 118] ], { renk: 'clin', w: 3, soluk: true });
      a += S.cizgi(kat, { renk: 'clin', w: 3.4 }) + S.daire(...kat[kat.length - 1], 3.6, { dolgu: 'clin', renk: 'paper', w: 1 });
      if (i === 0) { [ [40, 62], [58, 74], [72, 58], [50, 88], [84, 70], [30, 80] ].forEach(([x, y]) => { a += S.daire(x, y, 4, { dolgu: 'accent', renk: 'paper', w: 1 }); }); a += S.rozet(64, 96 + 10, 'Bolo por la aguja', { dolgu: 'accent-soft' }) + S.rozet(196, 148, 'Punta en una vena', { dolgu: 'crit-soft', renk: 'crit' }); }
      if (i === 1) { a += P(S, 'M140 110q10 -6 18 2q-6 10 -16 8z', 'crit', 'crit', 1.2, ';fill-opacity:.55') + S.ok([ [112, 92], [96, 56], [92, 14] ], { renk: 'muted', w: 1.6 }) + S.rozet(184, 150, 'Sin sangre ≠ seguro', { dolgu: 'warn-soft', renk: 'warn' }); }
      if (i === 2) { a += S.akis([ [86, -2], [90, 40], [104, 84], [128, 106], [152, 118], [210, 112], [260, 122] ], t, { renk: 'accent', n: 7, r: 3.4, hiz: 0.25 }) + S.rozet(48, 32 + 70, '5 mL', { dolgu: 'accent-soft' }); }
      if (i === 3) a += S.rozet(186, 150, 'La paciente se movió', { dolgu: 'warn-soft', renk: 'warn' });
      a = `<defs><clipPath id="kl22d-bolus-k"><rect x="0" y="0" width="260" height="238"/></clipPath></defs><g clip-path="url(#kl22d-bolus-k)">${a}</g>`;
      a += hl(S, 6, 34, 'Lig. amarillo', {}) + hl(S, 196, 98, 'Vena epidural', { renk: 'crit' }) + hl(S, 6, 230, 'Duramadre · LCR', { renk: 'basic' });
      // sağ: plazma düzeyi (nitel)
      const g = S.dar ? { x: 56, y: 282, w: 320, h: 170 } : { x: 330, y: 20, w: 290, h: 180 };
      const X = (u) => g.x + g.w * u, Y = (v) => g.y + g.h * (1 - v);
      let b = P(S, `M${g.x} ${g.y}V${g.y + g.h}H${g.x + g.w}`, 'none', 'muted', 1.4);
      b += P(S, `M${g.x} ${r1(Y(0.42))}H${g.x + g.w}`, 'none', 'warn', 1.5, ';stroke-dasharray:6 5') + S.t(g.x + g.w, Y(0.42) - 6, 'Síntoma precoz', { a: 'end', c: 'k', renk: 'warn' });
      b += P(S, `M${g.x} ${r1(Y(0.8))}H${g.x + g.w}`, 'none', 'crit', 1.5, ';stroke-dasharray:6 5') + S.t(g.x + g.w, Y(0.8) - 6, 'Convulsión · alteración circulatoria', { a: 'end', c: 'k', renk: 'crit' });
      const tam = (u) => tepe(u, 0.08, 0.12, 0.98), bol = (u) => tepe(u, 0.08, 0.12, 0.5);
      const ilerle = i >= 2 ? S.clamp((t % 8) / 4, 0, 1) : 1;
      const c1 = [], c2 = []; for (let u = 0; u <= ilerle + 1e-9; u += 0.01) { c1.push([X(u), Y(tam(u))]); c2.push([X(u), Y(bol(u))]); }
      const sol = i < 2;
      if (c1.length > 1) b += S.cizgi(c1, { renk: 'crit', w: 2.6, kesik: true, soluk: sol }) + S.cizgi(c2, { renk: 'accent', w: 3.4, soluk: sol });
      b += S.t(X(0.24), Y(0.98), 'Dosis completa de una vez', { c: 'k b', renk: 'crit' }) + S.t(X(0.3), Y(0.55), 'Fracciones de 5 mL', { c: 'k b', renk: 'accent' });
      if (i >= 2 && ilerle > 0.25) b += isaret(S, X(0.22), Y(0.62), false) + S.t(X(0.22) + 16, Y(0.62) + 5, 'acúfenos · detener', { c: 'k' });
      if (i === 3) [0.08, 0.36, 0.64].forEach((u) => { b += S.rozet(X(u), g.y + g.h - 14, 'A', { w: 24, dolgu: 'basic-soft', renk: 'basic' }); });
      b += S.t(g.x - 10, g.y + g.h / 2, 'Concentración plasmática', { a: 'middle', c: 'k', r: -90 }) + S.t(g.x + g.w / 2, g.y + g.h + 20, i === 3 ? 'Tiempo · A: aspiración antes de cada dosis' : 'Tiempo', { a: 'middle', c: 'k' });
      return (S.dar ? tasi(1, 70, 4, a) : tasi(1, 0, 12, a)) + b;
    },
    metin: (p) => dal('bolus', p.dal)[2]
  });

  /* ---------- 7) hedef dermatomdan hacme ---------- */
  const OMUR = ['T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12', 'L1', 'L2', 'L3', 'L4', 'L5', 'S1'];
  VIZ.kl22d_yayilim = (el) => SEKIL.sahne(el, {
    baslik: 'Número de segmentos y volumen', vb: [640, 300], vbDar: [400, 316], hareket: true, sure: 5, dongu: false,
    secenek: sec('Talla', KL22D_DALLAR.yayilim.map((d) => d[0])),
    param: [{ id: 'h', ad: 'Nivel sensitivo objetivo T', min: 4, max: 10, adim: 1, deger: 4 }],
    ciz(S, t, p) {
      const kisa = p.dal === 'Talla baja', sp = S.dar ? (kisa ? 19 : 23) : (kisa ? 30 : 36), x0 = S.dar ? (kisa ? 48 : 16) : (kisa ? 80 : 32), w = sp - 5;
      const hi = OMUR.indexOf('T' + p.h), li = OMUR.indexOf('L4'), seg = li - hi, ml = kisa ? 1 : 2, hacim = seg * ml;
      const u = S.clamp(t / 2.5, 0, 1), cx = (i) => x0 + i * sp + w / 2, giris = cx(li) + sp / 2;
      let c = P(S, S.d([ [x0 - 6, 92], [x0 + OMUR.length * sp, 92], [x0 + OMUR.length * sp, 112], [x0 - 6, 112] ]) + 'Z', 'warn-soft', 'none', 0, ';opacity:.8');
      c += P(S, `M${x0 - 6} 112H${x0 + OMUR.length * sp}V140H${x0 - 6}Z`, 'basic-soft', 'basic', 1.4);
      const ust = giris - (giris - cx(hi) + w / 2) * u;
      c += P(S, `M${r1(ust)} 90H${r1(giris + sp * 0.4)}V114H${r1(ust)}Z`, 'clin', 'clin', 1, ';fill-opacity:.55');
      OMUR.forEach((ad, i) => {
        const x = x0 + i * sp;
        c += P(S, yum([ [x + 2, 148], [x + w / 2, 146], [x + w - 2, 148], [x + w, 166], [x + w - 2, 184], [x + w / 2, 186], [x + 2, 184], [x, 166] ], true), i >= hi && i < li ? 'clin-soft' : 'chip', i >= hi && i < li ? 'clin' : 'muted', 1.4);
        c += P(S, `M${x + w / 2 - 3} 88L${x + w / 2 + 2} 64L${x + w / 2 + 8} 66L${x + w / 2 + 6} 88Z`, 'chip', 'muted', 1.2);
        if (!S.dar || i % 2 === 1 || i === hi || i === li) c += S.t(x + w / 2, 206, ad, { a: 'middle', c: 'k' + (i === hi || i === li ? ' b' : ''), renk: i === hi || i === li ? 'ink' : 'muted' });
      });
      c += igne(S, [giris + 30, 18], [giris, 94]);
      c += S.ok([ [giris - 6, 80], [ust + 4, 80] ], { renk: 'clin', w: 2 }) + hl(S, (giris + ust) / 2, 74, seg + ' segmentos', { a: 'middle', c: 'b k', renk: 'clin' });
      c += S.t(giris + 34, 30, 'L4–L5', { c: 'b k' }) + S.t(S.dar ? 8 : 8, S.dar ? 30 : 238, '← cefálico', { c: 'k', renk: 'muted' });
      // enjektör: 0–24 mL
      const sx = S.dar ? 60 : 300, sw = S.dar ? 300 : 300, sy = 246, dol = (hacim * u) / 24;
      c += P(S, `M${sx} ${sy}h${sw}v24h-${sw}z`, 'paper', 'muted', 1.6) + P(S, `M${sx + 2} ${sy + 2}h${r1((sw - 4) * dol)}v20h-${r1((sw - 4) * dol)}z`, 'clin-soft', 'none', 0);
      c += P(S, `M${sx + sw} ${sy + 12}h22M${sx} ${sy - 4}v32`, 'none', 'ink', 2.4);
      [0, 6, 12, 18, 24].forEach((m) => { const x = sx + (sw * m) / 24; c += P(S, `M${x} ${sy + 24}v6`, 'none', 'muted', 1.2) + S.t(x, sy + 44, String(m), { a: 'middle', c: 'k', renk: 'muted' }); });
      c += S.t(S.dar ? 8 : sx - 12, S.dar ? sy - 8 : sy + 17, '≈ ' + hacim + ' mL', { a: S.dar ? 'start' : 'end', c: 'b' });
      return c;
    },
    metin(p) {
      const kisa = p.dal === 'Talla baja', seg = OMUR.indexOf('L4') - OMUR.indexOf('T' + p.h), ml = kisa ? 1 : 2;
      return dal('yayilim', p.dal)[2] + ` Regla para el nivel T${p.h} elegido: ${seg} segmentos × ${ml} mL ≈ ${seg * ml} mL. [[K7 s. 1837–1838]]`;
    }
  });

  /* ---------- 8) konsantrasyon → motor blok ---------- */
  const MOTOR = ['Mínimo', 'Leve–moderado', 'Moderado–intenso', 'Intenso'];
  const HIZ = ['Rápido', 'Intermedio', 'Lento'];
  VIZ.kl22d_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'Concentración y bloqueo motor', vb: [640, 300], vbDar: [400, 430], hareket: true, sure: 1.2, dongu: false,
    secenek: sec('Elija el fármaco', KL22D_ILAC.map(([ad]) => ad)),
    ciz(S, t, p) {
      const [, hiz, satir] = KL22D_ILAC.find(([ad]) => ad === p.dal);
      const g = S.dar ? { x: 96, y: 52, w: 290, h: 200 } : { x: 130, y: 40, w: 330, h: 200 };
      const Y = (k) => g.y + g.h - (g.h * (k + 0.5)) / 4, n = satir.length, cw = g.w / n, X = (i) => g.x + cw * (i + 0.5);
      let c = '';
      MOTOR.forEach((m, k) => { c += P(S, `M${g.x} ${r1(Y(k))}H${g.x + g.w}`, 'none', 'line', 1, ';stroke-dasharray:3 4') + S.t(g.x - 10, Y(k) + 5, m, { a: 'end', c: 'k' }); });
      c += P(S, `M${g.x} ${g.y}V${g.y + g.h}H${g.x + g.w}`, 'none', 'muted', 1.4);
      const u = S.clamp(t / 1.2, 0, 1), pts = [];
      satir.forEach(([oran, duyu, motor], i) => {
        const k = MOTOR.indexOf(motor), x = X(i), y = Y(0) + (Y(k) - Y(0)) * u, yog = duyu === 'Intenso';
        c += P(S, `M${r1(x - cw * 0.28)} ${g.y + g.h}V${r1(y)}H${r1(x + cw * 0.28)}V${g.y + g.h}Z`, yog ? 'clin-soft' : 'basic-soft', yog ? 'clin' : 'basic', 1.4);
        c += S.t(x, g.y + g.h + 20, oran, { a: 'middle', c: 'b' }) + S.t(x, g.y - 10, yog ? 'sensitivo: intenso' : 'sensitivo: analgesia', { a: 'middle', c: 'k', renk: yog ? 'clin' : 'basic' });
        pts.push([x, y]);
      });
      c += S.cizgi(pts, { renk: 'ink', w: 2 }) + pts.map(([x, y]) => S.daire(x, y, 5, { dolgu: 'ink', renk: 'paper', w: 1.5 })).join('');
      c += S.t(g.x + g.w / 2, g.y + g.h + 42, 'Concentración', { a: 'middle', c: 'k', renk: 'muted' }) + S.t(16, g.y + g.h / 2, 'Bloqueo motor', { a: 'middle', c: 'k', r: -90 });
      // başlangıç hızı göstergesi
      const m = S.dar ? [200, 392] : [556, 176], R = S.dar ? 52 : 62, hi = HIZ.indexOf(hiz);
      HIZ.forEach((h, k) => {
        const a0 = Math.PI + (k * Math.PI) / 3, a1 = Math.PI + ((k + 1) * Math.PI) / 3;
        c += P(S, `M${r1(m[0] + R * Math.cos(a0))} ${r1(m[1] + R * Math.sin(a0))}A${R} ${R} 0 0 1 ${r1(m[0] + R * Math.cos(a1))} ${r1(m[1] + R * Math.sin(a1))}`, 'none', k === hi ? 'accent' : 'line', 12);
        const am = (a0 + a1) / 2; c += S.t(m[0] + (R + 22) * Math.cos(am), m[1] + (R + 22) * Math.sin(am) + 5, h, { a: 'middle', c: 'k' + (k === hi ? ' b' : ''), renk: k === hi ? 'ink' : 'muted' });
      });
      const an = Math.PI + ((hi + 0.5) * Math.PI) / 3 * u + (1 - u) * Math.PI * 0.02;
      c += P(S, `M${m[0]} ${m[1]}L${r1(m[0] + (R - 12) * Math.cos(an))} ${r1(m[1] + (R - 12) * Math.sin(an))}`, 'none', 'ink', 3) + S.daire(m[0], m[1], 5, { dolgu: 'ink', renk: 'paper' });
      c += S.t(m[0], m[1] + 26, 'Inicio del bloqueo', { a: 'middle', c: 'k b' });
      return c;
    },
    metin: (p) => {
      const [ad, hiz, satirlar] = KL22D_ILAC.find(([a]) => a === p.dal);
      const [dusuk, , ilk] = satirlar[0], [yuksek, , son] = satirlar[satirlar.length - 1];
      return ad + ': inicio ' + hiz.toLocaleLowerCase(document.documentElement.lang || 'tr') + '. Bloqueo motor por concentración: ' + dusuk + ': ' + ilk.toLocaleLowerCase(document.documentElement.lang || 'tr') + ', ' + yuksek + ': ' + son.toLocaleLowerCase(document.documentElement.lang || 'tr') + '. [[K7 s. 1839]]';
    }
  });

  /* ---------- 9) pH, yüksüz biçim ve lipid bariyer ---------- */
  VIZ.kl22d_ph = (el) => SEKIL.adim(el, {
    baslik: 'Cambio del pH del anestésico local', vb: [640, 292], vbDar: [400, 330], hareket: true, oto: false,
    adimlar: KL22D_DALLAR.ph.map(([ad, , metin], i) => ({ ad, metin, ciz: (S, t) => phCiz(S, i, t) }))
  });
  function phCiz(S, i, t) {
    const L = S.dar ? { sx: 10, sw: 140, sy: 70, mx: 196, nx: 232, nw: 160 } : { sx: 24, sw: 220, sy: 92, mx: 330, nx: 380, nw: 244 };
    const out = [L.sx + L.sw + 34, L.sy + 26];
    let c = P(S, `M${L.sx} ${L.sy}h${L.sw}v52h-${L.sw}z`, 'paper', 'muted', 1.8) + P(S, `M${L.sx + L.sw} ${L.sy + 18}h14v16h-14zM${L.sx + L.sw + 14} ${L.sy + 26}h22`, 'paper', 'ink', 2);
    c += P(S, `M${L.sx - 4} ${L.sy - 6}v64M${L.sx - 4} ${L.sy + 26}h-12`, 'none', 'ink', 3);
    // lipid çift tabaka
    for (let y = 20; y <= 250; y += 11) {
      c += S.daire(L.mx, y, 4.2, { dolgu: 'warn-soft', renk: 'warn', w: 1.2 }) + S.daire(L.mx + 34, y, 4.2, { dolgu: 'warn-soft', renk: 'warn', w: 1.2 });
      c += P(S, `M${L.mx + 4} ${y - 1.5}h11M${L.mx + 4} ${y + 1.5}h11M${L.mx + 30} ${y - 1.5}h-11M${L.mx + 30} ${y + 1.5}h-11`, 'none', 'warn', 1, ';opacity:.7');
    }
    // sinir lifi
    c += P(S, yum([ [L.nx, 96], [L.nx + L.nw * 0.5, 92], [L.nx + L.nw, 96], [L.nx + L.nw, 186], [L.nx + L.nw * 0.5, 190], [L.nx, 186] ], true), 'basic-soft', 'basic', 2);
    c += P(S, `M${L.nx + 12} 141H${L.nx + L.nw - 8}`, 'none', 'basic', 1.2, ';stroke-dasharray:3 5');
    const nB = i === 0 || i === 1 ? 3 : 7, N = 10, crystal = i === 3;
    for (let k = 0; k < N; k++) {
      const gx = L.sx + 18 + (k % 5) * (L.sw - 36) / 4, gy = L.sy + 15 + Math.floor(k / 5) * 22 + Math.sin(t * 2 + k) * 2;
      const B = k < nB;
      if (crystal && k >= 6) { c += P(S, `M${gx} ${gy + 14}l7 -5l7 5l-3 7h-8z`, 'muted', 'ink', 1, ';fill-opacity:.6'); continue; }
      let x = gx, y = gy;
      if ((i === 1 || i === 2) && k % 2 === 0) {
        const yol = B ? [ [gx, gy], out, [L.mx - 6, 140 + (k - 3) * 12], [L.mx + 40, 140 + (k - 3) * 12], [L.nx + 30 + k * 12, 120 + (k % 3) * 18] ] : [ [gx, gy], out, [L.mx - 10, 130 + k * 6], out, [gx, gy] ];
        [x, y] = S.boyunca(yol, ((t * 0.18) + k * 0.13) % 1);
      }
      c += B ? S.daire(x, y, 7, { dolgu: 'basic-soft', renk: 'basic', w: 1.8 }) : S.daire(x, y, 7, { dolgu: 'clin-soft', renk: 'clin', w: 1.8 }) + S.t(x, y + 4.5, '+', { a: 'middle', c: 'b k', renk: 'clin' });
    }
    // pH çubuğu
    const ph = [0.18, 0.18, 0.55, 0.68][i], by = L.sy + 74;
    c += P(S, `M${L.sx} ${by}h${L.sw * 0.4}v10h-${L.sw * 0.4}z`, 'crit-soft', 'none', 0) + P(S, `M${L.sx + L.sw * 0.4} ${by}h${L.sw * 0.6}v10h-${L.sw * 0.6}z`, 'basic-soft', 'none', 0);
    c += P(S, `M${r1(L.sx + L.sw * ph)} ${by - 6}l-6 -8h12z`, 'ink', 'ink', 1) + S.t(L.sx, by + 28, 'ácido', { c: 'k', renk: 'muted' }) + S.t(L.sx + L.sw, by + 28, 'pH ↑', { a: 'end', c: 'k', renk: 'muted' });
    if (i === 3) c += P(S, `M${r1(L.sx + L.sw * 0.6)} ${by - 4}v18`, 'none', 'crit', 2.4) + S.t(L.sx + L.sw * 0.6, by + 48, '6,8', { a: 'middle', c: 'b', renk: 'crit' });
    if (i === 2) c += P(S, `M${L.sx + L.sw * 0.5 - 7} ${L.sy - 40}q7 -14 14 0a7 7 0 1 1 -14 0z`, 'accent-soft', 'accent', 1.6) + S.ok([ [L.sx + L.sw * 0.5, L.sy - 24], [L.sx + L.sw * 0.5, L.sy - 4] ], { renk: 'accent', w: 1.8 }) + S.t(L.sx + L.sw * 0.5 + 14, L.sy - 30, 'HCO₃⁻ 1 mEq / 10 mL', { c: 'b k', renk: 'accent' });
    if (i === 3) c += S.rozet(L.sx + L.sw / 2, L.sy - 22, 'La bupivacaína precipita', { dolgu: 'crit-soft', renk: 'crit' });
    c += S.t(L.mx + 17, 270, 'Barrera lipídica', { a: 'middle', c: 'k b' }) + S.t(L.nx + L.nw / 2, 214, 'Fibra nerviosa', { a: 'middle', c: 'k b', renk: 'basic' });
    const ly = S.dar ? 300 : 262;
    c += S.daire(L.sx + 8, ly - 5, 7, { dolgu: 'clin-soft', renk: 'clin' }) + S.t(L.sx + 8, ly - 0.5, '+', { a: 'middle', c: 'b k', renk: 'clin' }) + S.t(L.sx + 22, ly, 'Ionizada (BH⁺)', { c: 'k' });
    c += S.daire(L.sx + 8, ly + 17, 7, { dolgu: 'basic-soft', renk: 'basic' }) + S.t(L.sx + 22, ly + 22, 'Sin carga (B)', { c: 'k' });
    return c;
  }

  /* ---------- 10) eksik blok: arka görünümde kökler ---------- */
  const KOK = ['T8', 'T9', 'T10', 'T11', 'T12', 'L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'S2'];
  const SENARYO = {
    'Unilateral': { blok: (k, yan, f) => k >= 2 && k <= 7 && (yan === 0 || f > 0.4 * (k % 3 + 1) / 3), duz: 'Retirar el catéter 1–2 cm; lado sin bloqueo abajo' },
    'Segmento omitido': { blok: (k, yan, f) => k >= 1 && k <= 7 && (k !== 4 || f > 0.5), duz: 'Segmento omitido abajo + dosis extra' },
    'Preservación sacra': { blok: (k, yan, f) => k >= 2 && (k <= 8 || f > (k - 8) / 4), duz: 'Cabecera elevada + dosis extra' },
    'Dolor visceral': { blok: (k) => k <= 9, duz: 'Apoyo con opioide IV u otro fármaco' }
  };
  VIZ.kl22d_eksik = (el) => SEKIL.sahne(el, {
    baslik: 'Raíces preservadas en el bloqueo incompleto', vb: [640, 300], vbDar: [400, 300], hareket: true, sure: 9,
    secenek: sec('¿Qué hallazgo hay en la exploración?', KL22D_DALLAR.eksik.map((d) => d[0])),
    ciz(S, t, p) {
      const sc = SENARYO[p.dal], f = S.clamp((t - 3.5) / 2.5, 0, 1), k0 = S.dar ? 0.6 : 1, ox = S.dar ? 6 : 10, oy = S.dar ? 40 : 14;
      const M = (x, y) => [ox + x * k0, oy + y * k0], xk = (i) => 50 + i * 46;
      let a = P(S, 'M0 112C200 108 420 110 560 112Q588 150 560 188C420 190 200 192 0 188Z', 'basic-soft', 'basic', 2.2, ';fill-opacity:.55');
      a += P(S, 'M0 98H610M0 202H610', 'none', 'warn', 12, ';opacity:.22');
      a += P(S, yum([ [0, 132], [150, 130], [250, 134], [272, 150], [250, 166], [150, 170], [0, 168] ], false) + 'Z', 'basic', 'basic', 1.4, ';fill-opacity:.35');
      KOK.forEach((ad, i) => {
        const x = xk(i), kalin = p.dal === 'Preservación sacra' && i >= 9 ? 7.5 : 4.5;
        [0, 1].forEach((yan) => {
          const y0 = yan ? 168 : 132, kok = i < 5 ? [ [x - 8, y0], [x, yan ? 200 : 100], [x + 6, yan ? 238 : 62] ] : [ [272, 150 + (yan ? 6 : -6)], [x - 20, yan ? 176 : 124], [x, yan ? 200 : 100], [x + 6, yan ? 238 : 62] ];
          const b = sc.blok(i, yan, f);
          if (b) a += P(S, yum(kok), 'none', 'clin-soft', kalin + 7, ';opacity:.9');
          a += P(S, yum(kok), 'none', b ? 'clin' : 'muted', kalin);
          a += `<ellipse cx="${x + 3}" cy="${yan ? 216 : 84}" rx="5" ry="8" style="fill:${S.renk(b ? 'clin-soft' : 'paper')};stroke:${S.renk(b ? 'clin' : 'muted')};stroke-width:1.4"/>`;
        });
        const px = x + 23;
        a += P(S, yum([ [px - 13, 62], [px + 13, 62], [px + 15, 80], [px + 12, 102], [px - 12, 102], [px - 15, 80] ], true), 'chip', 'muted', 1.3) + P(S, yum([ [px - 13, 198], [px + 13, 198], [px + 15, 220], [px + 12, 238], [px - 12, 238], [px - 15, 220] ], true), 'chip', 'muted', 1.3);
      });
      if (p.dal === 'Segmento omitido') a += P(S, `M${xk(4) - 22} 110V190M${xk(4) + 22} 110V190`, 'none', 'warn', 2.4, ';stroke-dasharray:5 4');
      const geri = p.dal === 'Unilateral' ? 46 * f : 0;
      const kat = p.dal === 'Unilateral' && f === 0 ? [ [610, 150], [420, 146], [330, 140], [xk(5) + 4, 126], [xk(5) + 4, 96] ] : [ [610, 150], [420, 146], [340 + geri, 146] ];
      a += S.cizgi(kat, { renk: 'accent', w: 3.4 }) + S.daire(...kat[kat.length - 1], 4.5, { dolgu: 'accent', renk: 'paper', w: 1.2 });
      if (p.dal === 'Dolor visceral') { const v = [ [600, 290], [470, 284], [240, 276], [60, 270], [-10, 250] ]; a += P(S, yum(v), 'none', 'crit', 2.4, ';stroke-dasharray:7 5') + (f < 0.5 ? S.akis(v, t, { renk: 'crit', n: 5, r: 4, hiz: 0.22 }) : ''); }
      let c = tasi(k0, ox, oy, a);
      const T = (x, y, s, o) => { const [X, Y] = M(x, y); return hl(S, X, Y, s, o); };
      KOK.forEach((ad, i) => { if (!S.dar || i % 2 === 0 || (p.dal === 'Preservación sacra' && i >= 9)) c += T(xk(i) + 4, 258, ad, { a: 'middle', c: 'k b', renk: 'muted' }); });
      c += T(8, 124, 'Médula', { renk: 'basic', c: 'k b' }) + T(380, 168, 'Cola de caballo', { renk: 'basic', c: 'k b' }) + T(452, 138, 'Catéter', { renk: 'accent', c: 'k b' });
      if (p.dal === 'Dolor visceral') c += T(330, 300, 'Aferentes vagales', { a: 'middle', renk: 'crit', c: 'k b' });
      const [rx, ry] = S.dar ? [200, 22] : [320, 14];
      c += f > 0 ? S.rozet(rx, ry, sc.duz, { dolgu: 'ok-soft', renk: 'ok' }) : S.rozet(rx, ry, p.dal === 'Dolor visceral' ? 'Raíces bloqueadas, el dolor persiste' : 'Las raíces preservadas, en gris', { dolgu: 'warn-soft', renk: 'warn' });
      if (p.dal === 'Unilateral' && f > 0) { const [X, Y] = M(560, 230); c += S.ok([ [X, Y - 30], [X, Y + 6] ], { renk: 'ok', w: 2.4 }) + hl(S, X - 6, Y + 2, 'abajo', { a: 'end', renk: 'ok', c: 'k b' }); }
      if (p.dal === 'Preservación sacra' && f > 0) { const [X, Y] = M(40, 40); c += S.ok([ [X + 60, Y + 10], [X, Y - 10] ], { renk: 'ok', w: 2.4 }) + hl(S, X + 66, Y + 14, 'cabeza arriba', { renk: 'ok', c: 'k b' }); }
      return c;
    },
    metin: (p) => dal('eksik', p.dal)[2]
  });

  /* ---------- 11) sakral hiatus (resim) ---------- */
  VIZ.kl22d_hiatus = el => resim(el,'../img/klinik/22d-hiatus.webp','Extremo inferior del sacro, vista posterior',1229,[263,688,500,541],[
    [509,888,'Hiato sacro','La abertura del área donde no se fusionan las láminas de S4 y S5 permite el acceso al espacio epidural sacro, y el ligamento sacrococcígeo la cubre. [[K7 s. 1841]]'],
    [444,921,'Cuerno sacro','Junto con su par del lado opuesto, delimita el hiato a ambos lados en la palpación. [[K7 s. 1841]]'],
    [571,903,'Cuerno sacro contralateral','El surco o la muesca entre los dos cuernos es la referencia de palpación del hiato, y la aguja o el catéter atraviesan el ligamento situado sobre ella. [[K7 s. 1841]]'],
    [506,1061,'Cóccix','En la palpación se busca una muesca sobre el cóccix, entre dos prominencias óseas. [[K7 s. 1841]]']
  ],'La muesca por encima del cóccix se palpa entre los dos cuernos sacros. [[K7 s. 1841]]');

  /* ---------- 12) kaudal girişin dört basamağı (Şekil 45–24 bakışı) ---------- */
  VIZ.kl22d_gecis = (el) => SEKIL.adim(el, {
    baslik: 'Los cuatro pasos del acceso caudal', vb: [640, 236], vbDar: [400, 330], hareket: true, oto: false,
    adimlar: [kaudalAdim('Palpación', (S, t) => kaudal(S, t, 0)), kaudalAdim('Ligamento', (S, t) => kaudal(S, t % 5.5, 1)), kaudalAdim('Aspiración', (S, t) => kaudal(S, t, 2)), kaudalAdim('Inyección', (S, t) => kaudal(S, t % 5, 3))]
  });
  const DERI = [ [0, 58], [100, 50], [200, 54], [280, 68], [330, 80], [370, 96], [410, 122], [450, 160] ];
  const CL = [316, 114], D1 = [-0.921, 0.391], K1 = [364, 93.6], D2 = [-0.995, -0.1], K2 = [409, 123], T2 = [271, 109.5];
  function sakrum(S) {
    let c = P(S, yum(DERI) + 'L450 175L0 175Z', 'clin-soft', 'none', 0, ';opacity:.35') + P(S, yum(DERI), 'none', 'clin', 2.2);
    const R = [ [20, 106], [90, 90], [160, 88], [230, 96], [288, 110] ], F = [ [20, 136], [90, 122], [170, 118], [250, 122], [332, 128] ];
    c += P(S, yum(R) + 'L' + S.d(F.slice().reverse()).slice(1) + 'Z', 'warn-soft', 'none', 0, ';opacity:.8');
    c += P(S, yum([ [20, 92], [90, 74], [160, 72], [230, 82], [290, 98], [298, 108] ]) + 'L' + S.d(R.slice().reverse()).slice(1) + 'Z', 'chip', 'muted', 1.6);
    [60, 120, 180, 240].forEach((x) => { const y = 76 - (x === 60 ? -4 : x === 240 ? -6 : 2); c += P(S, `M${x - 9} ${y + 6}Q${x} ${y - 8} ${x + 9} ${y + 6}`, 'chip', 'muted', 1.4); });
    c += P(S, yum([ [20, 136], [90, 122], [170, 118], [250, 122], [332, 128], [342, 140], [336, 152], [260, 158], [170, 168], [90, 184], [14, 214] ]) + 'Z', 'chip', 'muted', 1.6);
    [80, 140, 200, 262].forEach((x, i) => { c += P(S, `M${x} ${[124, 119, 120, 124][i]}L${x - 6} ${[184, 168, 162, 158][i]}`, 'none', 'muted', 1, ';stroke-dasharray:3 4'); });
    [ [354, 142, 13, 10, 24], [376, 154, 11, 9, 34], [394, 168, 9, 8, 44], [407, 183, 7, 6, 54] ].forEach(([x, y, rx, ry, r]) => { c += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" style="fill:${S.renk('chip')};stroke:${S.renk('muted')};stroke-width:1.5"/>`; });
    c += P(S, yum([ [288, 103], [318, 113], [346, 128] ]), 'none', 'ok', 7, ';opacity:.75');
    c += `<ellipse cx="297" cy="104" rx="7" ry="6" style="fill:${S.renk('chip')};stroke:${S.renk('muted')};stroke-width:1.4"/>`;
    c += P(S, 'M20 114C60 104 110 96 150 98Q162 103 150 108C110 110 60 118 20 128Z', 'basic-soft', 'basic', 1.8);
    ['S1', 'S2', 'S3', 'S4', 'S5'].forEach((s, i) => { c += S.t([48, 110, 170, 230, 292][i], [168, 150, 144, 142, 144][i], s, { a: 'middle', c: 'k b', renk: 'muted' }); });
    return c;
  }
  const kaudalAdim = (ad, ciz) => ({ ad, metin: dal('gecis', ad)[2], ciz });
  const kaudal = (S, t, i) => {
    const k0 = S.dar ? 0.86 : 1, M = (x, y) => [4 + x * k0, 8 + y * k0];
    let a = sakrum(S), son = T2;
    if (i === 0) a += nabiz(S, 318, 113, t) + nabiz(S, 297, 104, t + 0.4, 'clin');
    if (i === 1) {
      const u1 = S.clamp(t / 1.6, 0, 1), u2 = S.clamp((t - 2.4) / 1.6, 0, 1);
      if (t < 2.4) { const tip = L2(K1, [CL[0] + D1[0] * 6, CL[1] + D1[1] * 6], u1); a += igne(S, [tip[0] - D1[0] * 120, tip[1] - D1[1] * 120], tip) + yay(S, K1, [-0.928, -0.371], D1, 34, '45°', { uz: 18 }); }
      else { a += igne(S, [K1[0] - D1[0] * 70, K1[1] - D1[1] * 70], [CL[0] + D1[0] * 6, CL[1] + D1[1] * 6], { soluk: true }); const tip = L2(CL, T2, u2); a += igne(S, [tip[0] - D2[0] * 160, tip[1] - D2[1] * 160], tip); }
      if (t > 1.5 && t < 3.6) a += S.rozet(CL[0] + 10, CL[1] + 62, 'el tejido cede', { dolgu: 'ok-soft', renk: 'ok' });
    }
    if (i >= 2) a += igne(S, [T2[0] - D2[0] * 160, T2[1] - D2[1] * 160], son);
    if (i === 2) { const h = [T2[0] - D2[0] * 160, T2[1] - D2[1] * 160], ce = 10 + 8 * (0.5 - 0.5 * Math.cos(t * 2)); a += P(S, `M${h[0] + 14} ${h[1] - 9}h50v18h-50z`, 'paper', 'muted', 1.5) + P(S, `M${h[0] + 64 + ce} ${h[1] - 8}v16M${h[0] + 64 + ce} ${h[1]}h-${ce + 20}`, 'none', 'ink', 2.5); }
    if (i === 3) { const u = S.clamp(t / 3, 0, 1); a += S.cizgi(kismi(S, [ [288, 117], [230, 108], [160, 103], [90, 106], [20, 121] ], u), { renk: 'clin', w: 10, soluk: false }).replace('opacity:1', 'opacity:.45'); }
    let c = tasi(k0, 4, 8, a);
    const T = (x, y, s, o) => { const [X, Y] = M(x, y); return hl(S, X, Y, s, o); };
    c += T(70, 40, 'Piel', { renk: 'clin', c: 'k b' }) + T(60, 102, 'Saco dural', { renk: 'basic', c: 'k b' }) + T(140, 210, 'Sacro', { c: 'k b', renk: 'muted' }) + T(S.dar ? 380 : 418, 212, 'Cóccix', { c: 'k b', renk: 'muted', a: S.dar ? 'middle' : 'start' }) + T(206, 112, 'Canal', { c: 'k', renk: 'warn', a: 'middle' });
    if (i === 0) c += T(300, 34, 'Cuerno sacro', { c: 'k b', a: 'middle', renk: 'clin' }) + T(352, 66, 'Hiato', { c: 'k b', renk: 'accent' });
    if (i !== 0) c += T(340, 150, 'Ligamento sacrococcígeo', { c: 'k', renk: 'ok', a: 'end' });
    // yan panel
    const px = S.dar ? 20 : 460, py = S.dar ? 244 : 40;
    if (i === 0) c += S.t(px, py, ['Saco dural en el lactante', 'llega más abajo (≈S3)'], { c: 'k' }) + S.rozet(px + 84, py + 50, 'Hiato: S4–S5', { dolgu: 'accent-soft' });
    if (i === 1) c += S.t(px, py, ['Aguja 18–23 G o', 'catéter IV, cefálico'], { c: 'k' }) + S.rozet(px + 84, py + 50, t < 2.4 ? 'Entrada 45°' : 'Se reduce el ángulo', { dolgu: 'accent-soft' });
    if (i === 2) c += isaret(S, px + 12, py + 8, true) + S.t(px + 30, py + 13, 'Sin sangre', { c: 'k b' }) + isaret(S, px + 12, py + 40, true) + S.t(px + 30, py + 45, 'Sin LCR', { c: 'k b' });
    if (i === 3) {
      const ex = px, ey = py + 30, w = S.dar ? 300 : 170, buyu = S.clamp(t / 3, 0, 1);
      let d = `M${ex} ${ey}`; for (let k = 0; k < 3; k++) { const b = ex + k * w / 3; d += `L${b + 10} ${ey}L${b + 13} ${ey - 4}L${b + 16} ${ey}L${b + 20} ${ey + 6}L${b + 23} ${ey - 32}L${b + 26} ${ey + 10}L${b + 29} ${ey}Q${b + 38} ${r1(ey - 10 - 14 * buyu)} ${b + 47} ${ey}L${b + w / 3} ${ey}`; }
      c += P(S, d, 'none', 'crit', 2) + S.t(ex, ey + 32, 'Con adrenalina: onda T ↑, FC ↑', { c: 'k b', renk: 'crit' });
    }
    return c;
  };

  /* ---------- 13) hasta pozisyonları (resim) ---------- */
  VIZ.kl22d_pozisyon = el => resim(el,'../img/klinik/22d-pozisyon.webp','Posiciones del paciente para el bloqueo caudal',683,undefined,[
    [380,112,'Decúbito lateral en el niño','El bloqueo caudal pediátrico suele realizarse tras la inducción de la anestesia general, y el ayudante flexiona suavemente la columna. [[K7 s. 1842]]'],
    [600,118,'Flexión de cadera y rodilla','El paciente se coloca en decúbito lateral o prono, se flexionan una o ambas caderas y se palpa el hiato sacro. [[K7 s. 1842]]'],
    [488,146,'Palpación del hiato','Se palpa la muesca entre los dos cuernos sacros por encima del cóccix. [[K7 s. 1841–1842]]'],
    [516,391,'Adulto en navaja (prono)','La inyección caudal puede hacerse en la posición en navaja de sevillana en decúbito prono usada para la cirugía anorrectal. [[K7 s. 1843–1844]]']
  ],'En el niño se palpa el hiato con las caderas flexionadas, y en el adulto la inyección puede hacerse en la posición de la cirugía anorrectal. [[K7 s. 1842–1844]]');
})();
