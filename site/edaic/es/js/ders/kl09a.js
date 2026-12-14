(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w || 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const bez = (a, b, c, d, n = 22) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, v = 1 - u;
      r.push([v*v*v*a[0] + 3*v*v*u*b[0] + 3*v*u*u*c[0] + u*u*u*d[0], v*v*v*a[1] + 3*v*v*u*b[1] + 3*v*u*u*c[1] + u*u*u*d[1]]);
    }
    return r;
  };
  const zincir = (...p) => p.reduce((a, q) => a.concat(a.length ? q.slice(1) : q), []);
  const damar = (S, pts, w, o = {}) => {
    const r = o.renk || 'crit', op = o.op ?? 1;
    return `<g opacity="${op}">` + S.cizgi(pts, { renk: r, w }) + S.cizgi(pts, { renk: r + '-soft', w: Math.max(w - 4, 1.4) }) + '</g>';
  };
  const g = (x, y, s) => `<g transform="translate(${x} ${y})">${s}</g>`;
  const elips = (S, x, y, rx, ry, o = {}) => `<ellipse cx="${S.f(x)}" cy="${S.f(y)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w || 1.4};opacity:${o.op ?? 1}${o.kesik ? ';stroke-dasharray:4 4' : ''}"/>`;
  const cip = (S, x, y, s, w, o = {}) => `<rect x="${S.f(x)}" y="${S.f(y - 13)}" width="${S.f(w)}" height="26" rx="13" style="fill:${S.renk(o.dolgu || 'paper')};stroke:${S.renk(o.renk || 'line')};stroke-width:1.3"/>` + S.t(x + w / 2, y + 5, s, { a: 'middle', c: 'k b', renk: o.yazi || 'ink' });
  // Yan yana dizilen, satır sonunda kırılan küçük etiketler
  const cipler = (S, x0, y0, wmax, liste, o = {}) => {
    const ch = S.dar ? 8.6 : 7.5;
    let x = x0, y = y0, s = '';
    liste.forEach((a) => {
      const w = a.length * ch + 20;
      if (x > x0 && x + w > x0 + wmax) { x = x0; y += 32; }
      s += cip(S, x, y, a, w, o); x += w + 8;
    });
    return { s, y };
  };
  const sozde = (n) => { const a = []; let s = n * 7919 + 13; for (let i = 0; i < 240; i++) { s = (s * 9301 + 49297) % 233280; a.push(s / 233280); } return a; };
  const RA = sozde(3), RB = sozde(11);
  const damla = (S, x, y, o = {}) => yol(S, `M${S.f(x)} ${S.f(y - 7)}C${S.f(x + 5)} ${S.f(y - 1)} ${S.f(x + 5)} ${S.f(y + 4)} ${S.f(x)} ${S.f(y + 4)}C${S.f(x - 5)} ${S.f(y + 4)} ${S.f(x - 5)} ${S.f(y - 1)} ${S.f(x)} ${S.f(y - 7)}Z`, { dolgu: o.dolgu || 'basic', renk: 'paper', w: 1, op: o.op ?? 1 });

  /* ======================================================================
     1) Ameliyata göre perioperatif inme mekanizması (kalp → aorta → karotis → beyin)
     ====================================================================== */
  const KALP = 'M34 204C30 184 48 172 68 176C80 166 112 164 130 176C148 190 146 222 132 244C118 266 94 286 72 290C50 292 36 276 34 256C32 236 36 220 34 204Z';
  const KOK = bez([90, 186], [90, 146], [98, 116], [122, 102]);
  const KEMER = zincir(KOK, bez([122, 102], [150, 90], [178, 98], [186, 128]), [ [186, 128], [188, 298] ]);
  const KAROTIS = zincir(bez([142, 95], [138, 54], [172, 30], [206, 38]), bez([206, 38], [238, 46], [236, 98], [258, 112]), [ [258, 112], [284, 112] ]);
  const UST = bez([284, 112], [302, 90], [322, 64], [354, 52]);
  const ALT = bez([284, 112], [302, 138], [322, 162], [354, 174]);
  const DALLAR = [bez([322, 66], [328, 52], [334, 42], [342, 32]), bez([354, 52], [366, 50], [376, 56], [384, 66]),
    bez([322, 160], [328, 174], [334, 184], [342, 194]), bez([354, 174], [366, 174], [376, 166], [384, 158])];
  const YOL_UST = zincir(KOK, [ [122, 102], [142, 95] ], KAROTIS, UST);
  const YOL_ALT = zincir(KOK, [ [122, 102], [142, 95] ], KAROTIS, ALT);
  const YOL_AF = zincir([ [120, 198], [104, 192], [90, 186] ], YOL_UST.slice(1));
  const korteks = (() => {
    const p = [];
    for (let i = 0; i < 96; i++) { const a = (i / 96) * Math.PI * 2, k = 1 + 0.035 * Math.sin(11 * a); p.push([318 + 76 * k * Math.cos(a), 113 + 88 * k * Math.sin(a)]); }
    return 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z';
  })();
  const SULKUS = ['M262 70c12 8 10 22 4 30', 'M296 34c-2 14 8 22 18 24', 'M360 88c-12 4-16 16-10 28', 'M268 152c14-6 26 0 30 12', 'M330 196c-4-12 4-22 16-24', 'M300 120c10 4 14 14 10 24'];
  const RISK = {
    kalp: { ad: 'A corazón abierto', mek: ['Aire, coágulos o', 'fragmentos de ateroma'], son: ['Embolia cerebral'],
      m: 'En la cirugía cardiaca abierta, aire, coágulos o fragmentos de ateroma pueden pasar de la aorta a la carótida y a las arterias cerebrales. En un estudio, la tasa de desenlaces neurológicos adversos tras la cirugía cardiaca fue del 6%. [[K7 s. 1146]]' },
    aort: { ad: 'Aorta torácica', mek: ['Parada circulatoria', 'prolongada, pinza', 'junto a la carótida'], son: ['Isquemia cerebral'],
      m: 'En una intervención sobre la aorta torácica, además de la embolia, una parada circulatoria prolongada o una pinza colocada cerca del origen de la carótida pueden causar isquemia. [[K7 s. 1146]]' },
    hipo: { ad: 'Hipotensión', mek: ['Hipoperfusión', 'prolongada'], son: ['Infarto en zona frontera', 'o trombosis arterial'],
      m: 'En la cirugía no cardiovascular, la hipotensión prolongada puede provocar, por hipoperfusión cerebral, un infarto en zona frontera (limítrofe) o una trombosis arterial cerebral. [[K7 s. 1146]]' },
    hiper: { ad: 'Hipertensión', mek: ['Presión alta', 'prolongada'], son: ['Hemorragia intracerebral,', 'daño de la barrera, edema'],
      m: 'La hipertensión puede causar hemorragia intracerebral y, si persiste, alterar la barrera hematoencefálica y producir edema cerebral. [[K7 s. 1146]]' },
    af: { ad: 'Fibrilación auricular', mek: ['Formación de un', 'coágulo en la aurícula'], son: ['Embolia cerebral'],
      m: 'En la fibrilación auricular perioperatoria, el coágulo formado en la aurícula puede desprenderse y llegar al cerebro por la vía carotídea. [[K7 s. 1146]]' }
  };
  const parcacik = (S, p, tur, k = 1) => {
    const [x, y] = p;
    if (tur === 0) return S.daire(x, y, 4.6 * k, { dolgu: 'paper', renk: 'basic', w: 1.8 });
    if (tur === 1) return yol(S, `M${S.f(x - 5 * k)} ${S.f(y)}C${S.f(x - 5 * k)} ${S.f(y - 6 * k)} ${S.f(x + 6 * k)} ${S.f(y - 5 * k)} ${S.f(x + 5 * k)} ${S.f(y + 1)}C${S.f(x + 4 * k)} ${S.f(y + 6 * k)} ${S.f(x - 4 * k)} ${S.f(y + 5 * k)} ${S.f(x - 5 * k)} ${S.f(y)}Z`, { dolgu: 'crit', renk: 'paper', w: 1 });
    return yol(S, `M${S.f(x - 5 * k)} ${S.f(y + 2)}L${S.f(x - 1)} ${S.f(y - 5 * k)}L${S.f(x + 5 * k)} ${S.f(y - 1)}L${S.f(x + 2)} ${S.f(y + 5 * k)}Z`, { dolgu: 'warn', renk: 'paper', w: 1 });
  };
  const inmeGrafik = (S, x0, y0, w) => {
    const lo = Math.log10(0.05), hi = Math.log10(10), X = (v) => x0 + ((Math.log10(v) - lo) / (hi - lo)) * w;
    let s = S.t(x0, y0, 'Tasa perioperatoria (%, escala logarítmica)', { c: 'k m' });
    const satir = [ ['Anestesia general + cirugía · 0,08–0,4%', 0.08, 0.4, 'basic'], ['ECV conocida · 0,4–3,3%', 0.4, 3.3, 'warn'], ['Cirugía cardiaca* · 6%', 6, 6, 'crit']];
    satir.forEach(([ad, a, b, r], i) => {
      const y = y0 + 24 + i * 34;
      s += S.t(x0, y, ad, { c: 'k' });
      s += `<rect x="${S.f(x0)}" y="${y + 6}" width="${S.f(w)}" height="10" rx="5" style="fill:${S.renk('line')};opacity:.35"/>`;
      s += a === b ? S.daire(X(a), y + 11, 6, { dolgu: r, renk: 'paper', w: 1.5 })
        : `<rect x="${S.f(X(a))}" y="${y + 6}" width="${S.f(X(b) - X(a))}" height="10" rx="5" style="fill:${S.renk(r)}"/>`;
    });
    const ya = y0 + 24 + 3 * 34 - 4;
    [ [0.1, '0,1'], [1, '1'], [10, '10']].forEach(([v, l]) => { s += S.cizgi([ [X(v), ya - 8], [X(v), ya - 2] ], { renk: 'muted', w: 1 }) + S.t(X(v), ya + 12, l, { a: v === 10 ? 'end' : 'middle', c: 'k m' }); });
    return s + S.t(x0, ya + 32, '* resultado neurológico adverso', { c: 'k m' });
  };
  VIZ.kl09a_risk = (el) => SEKIL.sahne(el, {
    baslik: 'Mecanismo del ictus perioperatorio según la cirugía', vb: [640, 360], vbDar: [400, 584], hareket: true, sure: 6,
    secenek: { id: 'k', ad: 'Cirugía o hallazgo', liste: Object.keys(RISK).map((d) => ({ d, ad: RISK[d].ad })) },
    ciz(S, t, p) {
      const k = p.k, u6 = t / 6;
      let a = '';
      // beyin dokusu (korteks parçası) ve sınır bölge
      a += yol(S, korteks, { dolgu: 'chip', renk: 'muted', w: 1.4 });
      SULKUS.forEach((d) => { a += yol(S, d, { renk: 'line', w: 1.6 }); });
      a += S.cizgi([ [300, 113], [392, 113] ], { renk: 'muted', w: 1, kesik: true, soluk: k !== 'hipo' });
      if (k === 'aort') a += yol(S, korteks, { dolgu: 'crit-soft', op: Math.min(0.85, 0.15 + u6 * 0.9) });
      if (k === 'hipo') a += elips(S, 374, 113, 20, 30, { dolgu: 'warn-soft', renk: 'warn', w: 2, op: 0.55 + 0.45 * Math.abs(Math.sin(t * 1.6)) });
      // kalp: dış kontur, odacıklar
      a += yol(S, KALP, { dolgu: 'crit-soft', renk: 'crit', w: 2 });
      a += yol(S, 'M36 214C60 206 104 210 136 205', { renk: 'crit', w: 1.3, op: 0.7 });
      a += yol(S, 'M40 222C46 252 60 272 74 276C78 254 80 236 78 218Z', { dolgu: 'paper', renk: 'crit', w: 1.3 });
      a += yol(S, 'M86 216C88 240 86 262 80 280C102 272 124 252 132 214Z', { dolgu: 'paper', renk: 'crit', w: 1.3 });
      a += elips(S, 54, 196, 16, 11, { dolgu: 'paper', renk: 'crit', w: 1.3 });
      const tit = k === 'af' ? Math.sin(t * 38) * 1.6 : 0;
      a += elips(S, 120, 198, 15 + tit, 11 - tit * 0.6, { dolgu: 'paper', renk: k === 'af' ? 'accent' : 'crit', w: k === 'af' ? 2.2 : 1.3 });
      // aorta ve karotis
      const akiyor = k !== 'aort';
      a += damar(S, KEMER, 17);
      a += damar(S, KAROTIS, 10, { op: akiyor ? 1 : 0.45 });
      a += damar(S, UST, 7, { op: akiyor ? 1 : 0.45 }) + damar(S, ALT, 7, { op: akiyor ? 1 : 0.45 });
      DALLAR.forEach((d, i) => { a += damar(S, d, 4.5, { op: !akiyor || (k === 'hipo' && i >= 2) ? 0.4 : 1 }); });
      // akış
      if (k === 'kalp' || k === 'hiper' || k === 'af') a += S.akis(YOL_UST, t, { renk: 'crit', n: k === 'hiper' ? 9 : 5, hiz: k === 'hiper' ? 0.55 : 0.3, r: 2.6 });
      if (k === 'hipo') a += S.akis(YOL_ALT, t, { renk: 'crit', n: 2, hiz: 0.1, r: 2.6 });
      if (k === 'kalp') {
        [0, 1, 2].forEach((tur) => { const u = (u6 + tur / 3) % 1; a += parcacik(S, S.boyunca(tur === 1 ? YOL_ALT : YOL_UST, u * 1.06), tur); });
        a += elips(S, 366, 44, 15, 12, { dolgu: 'crit-soft', renk: 'crit', w: 1.5, kesik: true, op: 0.8 }) + elips(S, 366, 182, 14, 11, { dolgu: 'crit-soft', renk: 'crit', w: 1.5, kesik: true, op: 0.8 });
      }
      if (k === 'aort') {
        a += yol(S, 'M118 82L134 120M124 80L140 118', { renk: 'ink', w: 3 }) + yol(S, 'M118 82L98 50M124 80L110 46', { renk: 'ink', w: 2.4 })
          + S.daire(96, 44, 6, { dolgu: 'none', renk: 'ink', w: 2 }) + S.daire(110, 40, 6, { dolgu: 'none', renk: 'ink', w: 2 });
        for (let i = 0; i < 4; i++) a += S.daire(...S.boyunca(KOK, 0.55 + 0.12 * ((i * 0.27 + Math.sin(t * 2 + i) * 0.2 + 1) % 1)), 2.6, { dolgu: 'crit', renk: 'paper', w: 1 });
        a += S.t(88, 30, 'pinza', { a: 'end', c: 'k b' });
      }
      if (k === 'hipo') {
        a += parcacik(S, [334, 170], 1, 1.1);
        a += S.t(392, 156, 'zona frontera', { a: 'end', c: 'k b', renk: 'warn' });
      }
      if (k === 'hiper') {
        const b = Math.min(1, u6 * 1.6);
        a += elips(S, 316, 160, 16 + 16 * b, 13 + 13 * b, { renk: 'basic', w: 1.6, kesik: true, op: 0.4 + 0.5 * b });
        a += yol(S, `M${316 - 9 * b - 3} 160C${316 - 9 * b} ${150 - 6 * b} ${316 + 10 * b} ${148 - 5 * b} ${316 + 9 * b + 4} 158C${316 + 8 * b} ${170 + 5 * b} ${316 - 6 * b} ${171 + 5 * b} ${316 - 9 * b - 3} 160Z`, { dolgu: 'crit', renk: 'crit', w: 1 });
        a += S.t(316, 214, 'hemorragia + edema', { a: 'middle', c: 'k b', renk: 'crit' });
      }
      if (k === 'af') {
        const tr = 2.4, yolda = t > tr;
        if (!yolda) a += parcacik(S, [124, 202], 1, 0.4 + (t / tr) * 0.7);
        else { const u = Math.min(1, (t - tr) / 2.8); a += parcacik(S, S.boyunca(YOL_AF, u), 1, 1.1); if (u >= 1) a += elips(S, 366, 44, 15, 12, { dolgu: 'crit-soft', renk: 'crit', w: 1.5, kesik: true }); }
        a += S.cizgi([ [140, 230], [128, 204] ], { renk: 'accent', w: 1.2 }) + S.t(146, 246, 'aurícula', { a: 'middle', c: 'k b', renk: 'accent' });
      }
      a += S.t(26, 160, 'Corazón', { c: 'k b' }) + S.t(196, 230, 'Aorta', { c: 'k b' }) + S.t(178, 22, 'Carótida', { c: 'k b' }) + S.t(318, 14, 'Tejido cerebral', { a: 'middle', c: 'k b' });
      // yan panel: mekanizma ve sayılar
      const R = RISK[k];
      const blok = (x, y) => S.t(x, y, 'Mecanismo', { c: 'k m' }) + S.t(x, y + 22, R.mek, { c: 'k b', lh: 19 })
        + S.ok([ [x + 10, y + 22 + R.mek.length * 19 - 8], [x + 10, y + 22 + R.mek.length * 19 + 12] ], { renk: 'muted', w: 1.6 })
        + S.t(x, y + 22 + R.mek.length * 19 + 34, 'Resultado', { c: 'k m' }) + S.t(x, y + 22 + R.mek.length * 19 + 56, R.son, { c: 'k b', renk: 'crit', lh: 19 });
      if (!S.dar) return a + g(412, 0, blok(0, 24) + inmeGrafik(S, 0, 196, 214));
      return a + g(0, 300, S.t(0, 20, 'Mecanismo', { c: 'k m' }) + S.t(0, 42, R.mek, { c: 'k b', lh: 19 }) + S.t(210, 20, 'Resultado', { c: 'k m' }) + S.t(210, 42, R.son, { c: 'k b', renk: 'crit', lh: 19 })
        + inmeGrafik(S, 0, 118, 396));
    },
    metin: (p) => RISK[p.k].m + ' La tasa de ictus tras anestesia general y cirugía es del 0,08–0,4%, y del 0,4–3,3% en la enfermedad cerebrovascular conocida. [[K7 s. 1146]]'
  });

  /* ======================================================================
     2) GİA: belirti kümesi → arter yatağı (karotis / vertebrobaziler), geçici emboli
     ====================================================================== */
  const AV = {
    kemer: zincir(bez([150, 300], [140, 262], [160, 246], [200, 246]), bez([200, 246], [240, 246], [262, 258], [262, 300])),
    bc: [ [166, 252], [150, 226] ],
    sagSub: bez([150, 226], [120, 214], [80, 212], [28, 224]),
    solSub: bez([240, 250], [270, 226], [320, 212], [372, 224]),
    sagCCA: bez([150, 226], [146, 200], [132, 180], [126, 160]),
    solCCA: bez([206, 246], [212, 214], [262, 190], [274, 160]),
    sagICA: bez([126, 160], [122, 140], [140, 118], [150, 92]),
    solICA: bez([274, 160], [278, 140], [260, 118], [250, 92]),
    sagECA: bez([126, 160], [112, 148], [100, 136], [88, 120]),
    solECA: bez([274, 160], [288, 148], [300, 136], [312, 120]),
    sagD1: bez([150, 92], [130, 74], [110, 60], [76, 54]), sagD2: bez([150, 92], [150, 66], [140, 46], [122, 28]),
    solD1: bez([250, 92], [270, 74], [290, 60], [324, 54]), solD2: bez([250, 92], [250, 66], [260, 46], [278, 28]),
    sagV: bez([88, 214], [86, 170], [150, 132], [200, 112]), solV: bez([312, 214], [314, 170], [250, 132], [200, 112]),
    baz: [ [200, 112], [200, 72] ],
    arka: [bez([200, 72], [190, 62], [184, 54], [176, 44]), bez([200, 72], [210, 62], [216, 54], [224, 44]), bez([200, 92], [192, 92], [184, 96], [174, 102]), bez([200, 92], [208, 92], [216, 96], [226, 102])]
  };
  const GIA = {
    karotis: { ad: 'Circulación carotídea', yol: zincir(AV.sagICA, AV.sagD1), plak: [121, 164], alan: [108, 58, 64, 40],
      bel: ['Afasia', 'Pérdida visual unilateral', 'Entumecimiento de una extremidad', 'Debilidad de una extremidad'],
      m: 'El émbolo desprendido de un agregado de fibrina y plaquetas formado en una placa de un vaso extracraneal (aquí, la carótida) llega a la circulación anterior. La alteración visual unilateral, el entumecimiento o la debilidad de una extremidad o la afasia sugieren enfermedad carotídea. [[K7 s. 1147]]' },
    vb: { ad: 'Circulación vertebrobasilar', yol: zincir(AV.sagV, AV.baz, AV.arka[0]), plak: [88, 206], alan: [200, 70, 34, 36],
      bel: ['Alteración visual bilateral', 'Mareo', 'Ataxia', 'Disartria', 'Debilidad bilateral', 'Amnesia'],
      m: 'El émbolo desprendido de una placa extracraneal (aquí, la arteria vertebral) llega a la arteria basilar y a la circulación posterior. La alteración visual bilateral, el mareo, la ataxia, la disartria, la debilidad bilateral o la amnesia sugieren enfermedad vertebrobasilar. [[K7 s. 1147]]' }
  };
  VIZ.kl09a_gia = (el) => SEKIL.sahne(el, {
    baslik: 'Síntomas del AIT y lecho arterial', vb: [640, 310], vbDar: [400, 520], hareket: true, sure: 8,
    secenek: { id: 'k', ad: 'Conjunto de síntomas', liste: [{ d: 'karotis', ad: 'Carótida' }, { d: 'vb', ad: 'Vertebrobasilar' }] },
    ciz(S, t, p) {
      const G = GIA[p.k], kar = p.k === 'karotis';
      const isk = t > 3 && t < 5.6 ? Math.min(1, (t - 3) * 2, (5.6 - t) * 2) : 0;
      let a = '';
      // perfüzyon alanları
      a += elips(S, 108, 58, 64, 40, { dolgu: 'basic-soft', op: 0.55 }) + elips(S, 292, 58, 64, 40, { dolgu: 'basic-soft', op: 0.55 }) + elips(S, 200, 70, 34, 36, { dolgu: 'ok-soft', op: 0.75 });
      const [ax, ay, rx, ry] = G.alan;
      if (isk > 0) a += elips(S, ax, ay, rx, ry, { dolgu: 'crit-soft', renk: 'crit', w: 1.8, kesik: true, op: isk });
      const on = kar ? 1 : 0.35, arka = kar ? 0.35 : 1;
      a += damar(S, AV.sagV, 6, { op: arka }) + damar(S, AV.solV, 6, { op: arka }) + damar(S, AV.baz, 7, { op: arka });
      AV.arka.forEach((d) => { a += damar(S, d, 3.6, { op: arka }); });
      a += damar(S, AV.kemer, 18) + damar(S, AV.bc, 11) + damar(S, AV.sagSub, 8) + damar(S, AV.solSub, 8);
      [AV.sagCCA, AV.solCCA].forEach((d) => { a += damar(S, d, 9, { op: on }); });
      [AV.sagICA, AV.solICA].forEach((d) => { a += damar(S, d, 7, { op: on }); });
      [AV.sagECA, AV.solECA].forEach((d) => { a += damar(S, d, 5, { op: 0.4 }); });
      [AV.sagD1, AV.sagD2, AV.solD1, AV.solD2].forEach((d) => { a += damar(S, d, 4, { op: on }); });
      // plak ve emboli
      a += elips(S, G.plak[0], G.plak[1], 4.5, 8, { dolgu: 'warn', renk: 'paper', w: 1 });
      let e = null, k = 1;
      if (t < 1) { e = [G.plak[0] + 5, G.plak[1]]; k = 0.3 + t * 0.6; }
      else if (t < 3) e = S.boyunca(G.yol, (t - 1) / 2);
      else if (t < 6.4) { e = G.yol[G.yol.length - 1]; k = t < 5.6 ? 1 : 1 - (t - 5.6) / 0.8; }
      if (e && k > 0.05) a += yol(S, `M${S.f(e[0] - 5 * k)} ${S.f(e[1])}C${S.f(e[0] - 5 * k)} ${S.f(e[1] - 6 * k)} ${S.f(e[0] + 6 * k)} ${S.f(e[1] - 5 * k)} ${S.f(e[0] + 5 * k)} ${S.f(e[1] + 1)}C${S.f(e[0] + 4 * k)} ${S.f(e[1] + 6 * k)} ${S.f(e[0] - 4 * k)} ${S.f(e[1] + 5 * k)} ${S.f(e[0] - 5 * k)} ${S.f(e[1])}Z`, { dolgu: 'ink', renk: 'paper', w: 1 });
      a += S.t(200, 296, 'Arco aórtico', { a: 'middle', c: 'k b' }) + S.t(kar ? 108 : 80, kar ? 104 : 180, kar ? 'ACI' : 'Vertebral', { a: kar ? 'middle' : 'end', c: 'k b', renk: 'crit' })
        + S.t(200, 132, 'Basilar', { a: 'middle', c: 'k m' }) + S.t(108, 16, 'Circulación anterior', { a: 'middle', c: 'k m' }) + S.t(200, 24, 'Posterior', { a: 'middle', c: 'k m' })
        + S.t(kar ? 108 : 80, kar ? 170 : 208, 'placa', { a: 'end', c: 'k b', renk: 'warn' });
      if (kar) a += S.t(74, 128, 'ACE', { a: 'end', c: 'k m' });
      // panel
      const W = S.dar ? 396 : 224;
      const zaman = (x, y) => {
        const u = Math.min(1, t / 8);
        return `<rect x="${x}" y="${y}" width="${W}" height="10" rx="5" style="fill:${S.renk('line')};opacity:.35"/>`
          + `<rect x="${S.f(x + W * 3 / 8)}" y="${y}" width="${S.f(W * 2.6 / 8)}" height="10" rx="5" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')}"/>`
          + S.daire(x + W * u, y + 5, 6, { dolgu: 'accent', renk: 'paper', w: 2 })
          + S.t(x + W * 4.3 / 8, y - 8, 'síntoma', { a: 'middle', c: 'k b', renk: 'crit' })
          + S.t(x, y + 32, '< 24 h · sin déficit permanente', { c: 'k b' });
      };
      if (!S.dar) {
        const c = cipler(S, 0, 54, W, G.bel, { renk: 'crit', dolgu: 'crit-soft' });
        return a + g(408, 0, S.t(0, 26, G.ad, { c: 'b' }) + c.s + zaman(0, 254));
      }
      const c = cipler(S, 0, 348, W, G.bel, { renk: 'crit', dolgu: 'crit-soft' });
      return a + g(0, 0, S.t(0, 322, G.ad, { c: 'b' }) + c.s + zaman(0, 466));
    },
    metin: (p) => GIA[p.k].m + ' El AIT dura menos de 24 h y no deja un déficit neurológico permanente; la probabilidad de ictus a cinco años es del 30–40% y la mitad de esos ictus ocurre en el primer año. [[K7 s. 1147]]'
  });

  /* ======================================================================
     3) Geçici şant (GPT Image resmi)
     ====================================================================== */
  VIZ.kl09a_sant = (el) => SEKIL.cizim(el, {
    baslik: 'Cortocircuito temporal (shunt) que sortea el segmento pinzado y monitorización cerebral en anestesia general', giris: 'Examine el cortocircuito temporal en la ventana vascular; en la segunda vista, los medios de monitorización cerebral en anestesia general. [[K7 s. 1148]]',
    gorunumler: [
      { ad: 'Ventana vascular', resim: '../img/klinik/09a-sant.webp', en: 1024, boy: 512, noktalar: [
        { x: 150, y: 246, ad: 'Entrada de sangre', metin: 'El cortocircuito recibe la sangre en un punto proximal al segmento pinzado. [[K7 s. 1148]]' },
        { x: 495, y: 267, ad: 'Shunt temporal', metin: 'En la tromboendarterectomía abierta, el cirujano puede usar un cortocircuito para mantener el flujo carotídeo. [[K7 s. 1148]]' },
        { x: 877, y: 148, ad: 'Rama hacia el cerebro', metin: 'La sangre que llega por el cortocircuito avanza hacia el cerebro, pero un flujo suficiente no elimina la posibilidad de embolia. [[K7 s. 1148]]' }
      ] },
      { ad: 'Monitorización cerebral en anestesia general', resim: '../img/klinik/09a-izlem.webp', en: 1024, boy: 687, noktalar: [
        { x: 882, y: 185, ad: 'Parches de NIRS', metin: 'La oximetría cerebral por infrarrojo cercano (NIRS) vigila la oxigenación de la región frontal. [[K7 s. 1148]]' },
        { x: 940, y: 290, ad: 'Electrodos de EEG', metin: 'La electroencefalografía y los potenciales evocados ayudan a estimar la suficiencia del aporte cerebral de oxígeno. [[K7 s. 1148]]' },
        { x: 878, y: 282, ad: 'Sonda de Doppler transcraneal', metin: 'El Doppler transcraneal también puede usarse en anestesia general para estimar la suficiencia del aporte cerebral de oxígeno. [[K7 s. 1148]]' },
        { x: 748, y: 297, ad: 'Aguja de presión del muñón carotídeo', metin: 'La presión del muñón carotídeo también puede usarse para estimar la suficiencia del aporte cerebral de oxígeno. [[K7 s. 1148]]' },
        { x: 205, y: 540, ad: 'Catéter arterial radial', metin: 'El libro no especifica el catéter para esta cirugía; la monitorización invasiva de la presión arterial es útil en el paciente con autorregulación alterada. [[K7 s. 1150]]' },
        { x: 645, y: 310, ad: 'Ventana de la incisión cervical', metin: 'La ventana del campo estéril es la zona de la tromboendarterectomía abierta o del cortocircuito. [[K7 s. 1148]]' }
      ] }
    ]
  });

  /* ======================================================================
     4) Otoregülasyon eğrisi (Şekil 28–1) + penumbra (Şekil 28–2)
     ====================================================================== */
  const PL = { normal: [50, 150], ht: [75, 175] };
  const oto = (x, a, b) => (x < a ? 60 * x / a : x <= b ? 60 : 60 + (x - b) * 0.8);
  const iskF = (x) => 0.42 * x;
  const akimF = (k) => (k === 'iskemi' ? iskF : (x) => oto(x, PL[k][0], PL[k][1]));
  const EG = [ ['normal', 'Normal', 'basic', 0.86], ['ht', 'HTA crónica', 'clin', 0.86], ['iskemi', 'Isquemia', 'crit', 0.62]];
  VIZ.kl09a_akim = (el) => SEKIL.grafik(el, {
    baslik: 'Autorregulación cerebral y penumbra', vb: [640, 350], vbDar: [390, 400],
    x: { min: 0, max: 200, ad: 'Presión de perfusión cerebral (mmHg)', adimlar: [0, 50, 75, 100, 150, 175, 200] },
    y: { min: 0, max: 100, ad: 'Flujo sanguíneo cerebral (relativo)', adimlar: [] },
    secenek: { id: 'kip', ad: 'Situación', liste: [{ d: 'normal', ad: 'Normal' }, { d: 'ht', ad: 'Hipertensión crónica' }, { d: 'iskemi', ad: 'Isquemia cerebral' }] },
    param: [{ id: 'spb', ad: 'Presión de perfusión', min: 20, max: 200, adim: 5, deger: 100, birim: 'mmHg' }],
    egriler: EG.flatMap(([d, ad, r, yer]) => [
      { f: akimF(d), ad, renk: r, w: 3.5, adYer: yer, goster: (p) => p.kip === d },
      { f: akimF(d), renk: 'muted', w: 1.6, kesik: true, goster: (p) => p.kip !== d }
    ]),
    bolgeler: (p) => (p.kip === 'iskemi' ? [] : [{ x1: PL[p.kip][0], x2: PL[p.kip][1], renk: 'ok-soft', ad: 'meseta' }]),
    dikey: (p) => [{ x: p.spb, renk: 'accent' }],
    noktalar: (p) => [{ x: p.spb, y: akimF(p.kip)(p.spb), renk: 'accent' }],
    ek: (S, p, X, Y) => {
      if (p.kip !== 'iskemi') return '';
      const cx = X(32), cy = Y(80), r = S.dar ? 27 : 34, d = S.clamp((p.spb - 100) / 80, -1, 1);
      let s = S.daire(cx, cy, r * 1.35, { dolgu: 'ok-soft', renk: 'ok', w: 1.2 });
      s += S.daire(cx, cy, r, { dolgu: 'warn-soft', renk: 'warn', w: 1.6 });
      if (d > 0.15) s += S.daire(cx, cy, r * (1.35 + 0.25 * d), { dolgu: 'none', renk: 'basic', w: 1.6 }).replace('stroke-width', 'stroke-dasharray:4 3;stroke-width')
        + [0, 1, 2].map((i) => S.daire(cx + r * 0.72 * Math.cos(i * 2.1 + 0.4), cy + r * 0.72 * Math.sin(i * 2.1 + 0.4), 2 + 4 * d, { dolgu: 'crit', renk: 'crit', w: 1 })).join('');
      s += S.daire(cx, cy, r * (0.45 + 0.5 * Math.max(0, -d)), { dolgu: 'crit', renk: 'crit', w: 1 });
      return s + S.t(cx + r * 1.35 + 8, cy - 8, 'Penumbra', { c: 'k b', renk: 'warn' }) + S.t(cx + r * 1.35 + 8, cy + 12, 'Núcleo', { c: 'k b', renk: 'crit' });
    },
    okuma: (p) => {
      const k = p.kip, v = p.spb;
      if (k === 'iskemi') {
        const ek = v < 90 ? 'Al descender la presión, el flujo de la penumbra disminuye y el núcleo del infarto puede crecer.' : v > 110 ? 'Al aumentar la presión, la penumbra puede dañarse por hemorragia y edema.' : 'Como la penumbra puede sufrir daño tanto por presión baja como alta, los autores defienden un control estricto de la presión arterial.';
        return `Curva esquemática. Cuando la autorregulación se altera, el flujo depende directamente de la presión de perfusión; a ${v} mmHg el flujo varía con la presión. ${ek} [[K7 s. 1148–1149]]`;
      }
      const [a, b] = PL[k];
      const durum = v < a ? `La presión de ${v} mmHg está por debajo del límite inferior (${a}): el flujo disminuye con la presión.` : v > b ? `La presión de ${v} mmHg está por encima del límite superior (${b}): el flujo aumenta con la presión.` : `La presión de ${v} mmHg está dentro de la meseta: el flujo permanece aproximadamente constante.`;
      return `Curva esquemática; meseta de ${k === 'ht' ? 'en la hipertensión crónica, aproximadamente 75–175' : 'en condiciones normales, aproximadamente 50–150'} mmHg. ${durum} [[K7 s. 1149]]`;
    }
  });

  /* ======================================================================
     5) İntrakraniyal patolojide sodyum–su bozuklukları (Tablo 28–1)
     ====================================================================== */
  const SV = {
    siadh: { ad: 'SIADH', r: 34, na: 0.34, una: 0.8, uo: 0.95, su: 5, adh: 6, kayip: 0, hiz: 40, ur: 16,
      g: [ [0.25, '↓'], [0.25, '↓'], [0.68, 'N/↑'], [0.8, '↑'], [0.82, '↑']], ted: ['Restricción de líquidos'],
      m: 'En la secreción inadecuada de ADH se retiene agua: el volumen plasmático es normal o está aumentado, y el sodio y la osmolalidad séricos son bajos. El sodio y la osmolalidad urinarios son altos; el tratamiento es la restricción de líquidos. [[K7 s. 1150]]' },
    csw: { ad: 'Pérdida cerebral de sal', r: 21, na: 0.4, una: 0.95, uo: 0.7, su: 0, adh: 0, kayip: 4, hiz: 40, ur: 16,
      g: [ [0.25, '↓'], [0.62, 'N/↑'], [0.25, '↓'], [0.82, '↑'], [0.65, 'N/↑']], ted: ['Salino isotónico', 'o hipertónico'],
      m: 'En el síndrome cerebral perdedor de sal, el sodio pasa a la orina junto con el agua: descienden el volumen plasmático y el sodio sérico, y la osmolalidad sérica es normal o alta. El sodio urinario es alto y la osmolalidad urinaria es normal o alta; el tratamiento es suero salino isotónico o hipertónico. [[K7 s. 1150]]' },
    di: { ad: 'Diabetes insípida central', r: 21, na: 0.9, una: 0.4, uo: 0.18, su: 0, adh: 0, kayip: 0, hiz: 95, ur: 21,
      g: [ [0.8, '↑'], [0.8, '↑'], [0.25, '↓'], [0.5, 'N'], [0.18, '↓']], ted: ['Salino hipotónico', 'y vasopresina'],
      m: 'En la diabetes insípida central no hay efecto de la ADH, por lo que se elimina abundante orina diluida: desciende el volumen plasmático y aumentan el sodio y la osmolalidad séricos. El sodio urinario es normal y la osmolalidad urinaria es baja; el tratamiento es suero salino hipotónico y vasopresina. [[K7 s. 1150]]' }
  };
  const GOS = [ ['Na⁺', 'sérico'], ['Osm.', 'sérica'], ['Volumen', 'plasmático'], ['Na⁺', 'urinario'], ['Osm.', 'urinaria']];
  const gosterge = (S, x, y, h, [d, isaret], ad) => `<rect x="${x - 9}" y="${y}" width="18" height="${h}" rx="9" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.4"/>`
    + `<rect x="${x - 7}" y="${S.f(y + h - 2 - (h - 4) * d)}" width="14" height="${S.f((h - 4) * d)}" rx="7" style="fill:${S.renk(isaret === '↓' ? 'basic' : isaret === '↑' ? 'clin' : 'ok')}"/>`
    + S.cizgi([ [x - 14, y + h / 2], [x + 14, y + h / 2] ], { renk: 'muted', w: 1.2, kesik: true })
    + S.t(x, y - 9, isaret, { a: 'middle', c: 'b' }) + S.t(x, y + h + 20, ad, { a: 'middle', c: 'k', lh: 17 });
  VIZ.kl09a_sivi = (el) => SEKIL.sahne(el, {
    baslik: 'Sodio y agua entre el plasma y la orina', vb: [640, 310], vbDar: [400, 560], hareket: true, sure: 8,
    secenek: { id: 'k', ad: 'Tabla', liste: Object.keys(SV).map((d) => ({ d, ad: SV[d].ad })) },
    ciz(S, t, p) {
      const V = SV[p.k], cy = 78, r = V.r, dy = 228, ur = V.ur;
      let a = '';
      // plazma (damar)
      a += `<rect x="16" y="${cy - 28}" width="368" height="56" rx="28" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.2;stroke-dasharray:5 4"/>`;
      a += `<rect x="16" y="${cy - r}" width="368" height="${2 * r}" rx="${r}" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:2.6"/>`;
      const nNa = Math.round(V.na * 44);
      for (let i = 0; i < nNa; i++) { const x = 24 + ((RA[i] * 352 + t * 34) % 352), y = cy + (RA[i + 60] - 0.5) * 2 * (r - 7); a += S.daire(x, y, 3, { dolgu: 'warn', renk: 'paper', w: 0.8 }); }
      // toplayıcı kanal (idrar)
      a += `<rect x="16" y="${dy - ur}" width="368" height="${2 * ur}" rx="${ur}" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:2.4"/>`;
      a += `<rect x="18" y="${dy - ur + 2}" width="364" height="${2 * ur - 4}" rx="${ur - 2}" style="fill:${S.renk('warn')};opacity:${(V.uo * 0.45).toFixed(2)}"/>`;
      const nU = Math.round(V.una * 22);
      for (let i = 0; i < nU; i++) { const x = 24 + ((RB[i] * 352 + t * V.hiz) % 352), y = dy + (RB[i + 60] - 0.5) * 2 * (ur - 6); a += S.daire(x, y, 3, { dolgu: 'warn', renk: 'paper', w: 0.8 }); }
      if (p.k === 'di') for (let i = 0; i < 6; i++) { const x = 24 + ((RB[i + 120] * 352 + t * V.hiz) % 352); a += damla(S, x, dy + (RB[i + 150] - 0.5) * 18, { op: 0.9 }); }
      a += S.ok([ [384, dy], [398, dy] ], { renk: 'warn', w: 3 });
      // geçiş: su geri emilimi (ADH) ya da sodyum + su kaybı
      const xs = [70, 130, 190, 250, 310];
      for (let i = 0; i < V.su; i++) { const u = (t * 0.45 + i * 0.23) % 1; a += damla(S, xs[i], dy - ur - 6 - u * (dy - ur - cy - r - 14)); }
      for (let i = 0; i < V.kayip; i++) { const u = (t * 0.4 + i * 0.27) % 1, x = 90 + i * 64, y = cy + r + 6 + u * (dy - ur - cy - r - 14); a += S.daire(x - 7, y, 3.4, { dolgu: 'warn', renk: 'paper', w: 0.8 }) + damla(S, x + 6, y + 2, { op: 0.85 }); }
      for (let i = 0; i < V.adh; i++) { const x = 52 + i * 56 + Math.sin(t * 2 + i) * 4, y = dy - ur - 10; a += yol(S, `M${x} ${y - 6}L${x + 5} ${y}L${x} ${y + 6}L${x - 5} ${y}Z`, { dolgu: 'clin', renk: 'paper', w: 1 }); }
      if (V.su) a += S.t(392, 160, ['el agua se', 'reabsorbe'], { a: 'end', c: 'k b', renk: 'basic', lh: 16 }) + S.t(20, 180, 'ADH ↑', { c: 'k b', renk: 'clin' });
      if (V.kayip) a += S.t(392, 160, ['Pérdida de', 'Na⁺ + agua'], { a: 'end', c: 'k b', renk: 'warn', lh: 16 });
      if (p.k === 'di') a += S.t(20, 160, 'Sin ADH', { c: 'k b', renk: 'clin' }) + S.t(392, 160, ['orina diluida', 'abundante'], { a: 'end', c: 'k b', renk: 'basic', lh: 16 });
      a += S.t(22, 26, 'Plasma (línea discontinua: volumen normal)', { c: 'k b' }) + S.t(22, dy + ur + 20, 'Túbulo colector renal → orina', { c: 'k b' });
      a += S.daire(24, 292, 3.5, { dolgu: 'warn', renk: 'paper', w: 0.8 }) + S.t(32, 297, 'Na⁺', { c: 'k' }) + damla(S, 90, 293) + S.t(99, 297, 'agua', { c: 'k' })
        + (V.adh ? yol(S, 'M146 286L151 292L146 298L141 292Z', { dolgu: 'clin', renk: 'paper', w: 1 }) + S.t(156, 297, 'ADH', { c: 'k' }) : '');
      // panel: göstergeler + tedavi
      const panel = (aralik, gy, h) => V.g.map((v, i) => gosterge(S, 22 + aralik * i, gy, h, v, GOS[i])).join('');
      if (!S.dar) return a + g(410, 0, S.t(0, 20, V.ad, { c: 'b' }) + panel(46, 52, 110) + S.t(0, 236, 'Tratamiento', { c: 'k m' }) + S.t(0, 258, V.ted, { c: 'k b', renk: 'clin', lh: 19 }));
      return a + g(0, 310, S.t(0, 20, V.ad, { c: 'b' }) + panel(84, 54, 86) + S.t(0, 212, 'Tratamiento', { c: 'k m' }) + S.t(0, 234, V.ted.join(' '), { c: 'k b', renk: 'clin' }));
    },
    metin: (p) => SV[p.k].m + ' Como en la cirugía craneal pueden aparecer tanto hiponatremia como hipernatremia, los electrolitos se revisan durante el periodo perioperatorio. [[K7 s. 1150]]'
  });

  /* ======================================================================
     6) Nöbet tipleri: şematik çok kanallı EEG + bilinç + motor etkinlik (Tablo 28–2)
     ====================================================================== */
  const KANAL = ['F izq.', 'T izq.', 'P izq.', 'O izq.', 'F der.', 'T der.', 'P der.', 'O der.'];
  const UZAK = [1, 0, 1, 2, 3, 3, 4, 5];
  const NB = {
    basit: { ad: 'Parcial simple', zarf: (c) => [0.2, 0.75, c === 1 ? 1 : c === 0 ? 0.35 : 0], bilinc: [], motor: [0.2, 0.75, 0.35],
      m: 'El inicio focal se limita a una sola región y la conciencia se conserva. Según la región aparecen síntomas motores, sensitivos, autonómicos o psiquiátricos. [[K7 s. 1151]]' },
    kompleks: { ad: 'Parcial compleja', zarf: (c) => [0.2, 0.8, [0.7, 1, 0.4, 0, 0, 0, 0, 0][c]], bilinc: [ [0.24, 0.86, 'warn', 'bozuk']], motor: [0.2, 0.8, 0.2],
      m: 'La actividad focal acompañada de alteración de la conciencia es una crisis parcial compleja; el libro también la denomina crisis psicomotora o del lóbulo temporal. [[K7 s. 1151]]' },
    sekonder: { ad: 'Generalizada secundaria', zarf: (c) => [0.2 + 0.065 * UZAK[c], 0.86, 1], bilinc: [ [0.48, 1, 'crit', 'pérdida']], motor: [0.48, 0.86, 1],
      m: 'Una crisis de inicio focal se propaga y se convierte en una crisis tonicoclónica generalizada. [[K7 s. 1151]]' },
    absans: { ad: 'Ausencia', zarf: () => [0.42, 0.56, 0.9], bilinc: [ [0.42, 0.56, 'crit', 'breve interrupción']], motor: [0, 0, 0],
      m: 'La actividad generalizada es bilateral y simétrica desde el comienzo; el único signo es una breve interrupción de la conciencia (petit mal). [[K7 s. 1151]]' },
    tk: { ad: 'Tonicoclónica', zarf: () => [0.2, 0.8, 1], bilinc: [ [0.2, 1, 'crit', 'pérdida']], motor: [0.2, 0.8, 1],
      m: 'El tipo generalizado más frecuente: inicio bilateral, pérdida de conciencia y actividad motora extensa (gran mal). Los demás tipos generalizados se clasifican por la actividad motora en mioclónicas, clónicas, tónicas y atónicas. [[K7 s. 1151–1152]]' }
  };
  const diken = (ph) => (ph < 0.14 ? -Math.sin((ph / 0.14) * Math.PI) * 1.25 : 0.45 * Math.sin(((ph - 0.14) / 0.86) * Math.PI));
  VIZ.kl09a_tip = (el) => SEKIL.sahne(el, {
    baslik: 'EEG esquemático según el tipo de crisis', vb: [640, 350], vbDar: [400, 400], hareket: true, sure: 9,
    secenek: { id: 'k', ad: 'Tipo de crisis', liste: Object.keys(NB).map((d) => ({ d, ad: NB[d].ad })) },
    ciz(S, t, p) {
      const N = NB[p.k], L = S.dar ? 66 : 74, X0 = L + 6, W = S.w - X0 - 10, rh = S.dar ? 30 : 24, y0 = 40;
      const sw = Math.min(1, t / 7.5), X = (u) => X0 + u * W, n = 220;
      let a = '';
      // olay penceresi
      const bas = Math.min(...KANAL.map((_, c) => N.zarf(c)[0]).filter((v, c) => N.zarf(c)[2] > 0));
      a += S.cizgi([ [X(bas), 22], [X(bas), y0 + 8 * rh + 14] ], { renk: 'accent', w: 1.4, kesik: true }) + S.t(X(bas) + 5, 22, 'inicio', { c: 'k b', renk: 'accent' });
      KANAL.forEach((ad, c) => {
        const yc = y0 + c * rh + (c >= 4 ? 12 : 0) + rh / 2, [b1, b2, A] = N.zarf(c), pts = [];
        for (let i = 0; i <= n * sw; i++) {
          const u = i / n;
          let v = 0.22 * Math.sin(u * 180 + c * 1.7) + 0.13 * Math.sin(u * 311 + c * 2.3) + 0.08 * Math.sin(u * 523 + c);
          if (A > 0 && u > b1 && u < b2) { const e = Math.min(1, (u - b1) / 0.03, (b2 - u) / 0.03) * A; v = v * (1 - e * 0.6) + e * diken(((u - b1) * 34) % 1); }
          pts.push([X(u), yc + v * rh * 0.42]);
        }
        a += S.t(L, yc + 5, ad, { a: 'end', c: 'k' });
        if (pts.length > 1) a += S.cizgi(pts, { renk: A > 0 ? (c < 4 ? 'basic' : 'clin') : 'muted', w: 1.4 });
      });
      // bilinç ve motor satırları
      const yb = y0 + 8 * rh + 30, ym = yb + 40;
      a += S.t(L, yb + 5, 'Conciencia', { a: 'end', c: 'k b' }) + `<rect x="${X0}" y="${yb - 8}" width="${S.f(W * sw)}" height="16" rx="5" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')};stroke-width:1"/>`;
      N.bilinc.forEach(([u1, u2, r, ad]) => {
        if (sw <= u1) return;
        const x1 = X(u1), x2 = X(Math.min(u2, sw));
        a += `<rect x="${S.f(x1)}" y="${yb - 8}" width="${S.f(x2 - x1)}" height="16" rx="5" style="fill:${S.renk(r + '-soft')};stroke:${S.renk(r)};stroke-width:1.4"/>`;
        if (x2 - x1 > ad.length * 8) a += S.t((x1 + x2) / 2, yb + 5, ad, { a: 'middle', c: 'k b', renk: r });
      });
      const [m1, m2, mA] = N.motor, mp = [];
      for (let i = 0; i <= n * 2 * sw; i++) {
        const u = i / (2 * n), on = mA > 0 && u > m1 && u < m2 ? mA : 0;
        mp.push([X(u), ym + (0.08 * Math.sin(u * 900) + on * (RA[i % 240] - 0.5) * 1.6) * 14]);
      }
      a += S.t(L, ym + 5, 'Motor', { a: 'end', c: 'k b' }) + (mp.length > 1 ? S.cizgi(mp, { renk: mA > 0 ? 'warn' : 'muted', w: 1.2 }) : '');
      a += S.cizgi([ [X(sw), 30], [X(sw), ym + 16] ], { renk: 'ink', w: 1, soluk: true });
      a += S.t(X0 + W, S.h - 6, 'tiempo →', { a: 'end', c: 'k m' });
      return a;
    },
    metin: (p) => NB[p.k].m + ' Trazado esquemático; F, T, P, O: regiones frontal, temporal, parietal y occipital.'
  });

  /* ======================================================================
     7) Akut nöbet: sıra + IV doz şırıngası; idame: terapötik düzey ve enzim indüksiyonu
     ====================================================================== */
  const ILAC = {
    propofol: { ad: 'Propofol', min: 50, max: 100, adim: 10, et: [0, 50, 100] },
    diazepam: { ad: 'Diazepam', min: 5, max: 10, adim: 1, et: [0, 5, 10] },
    midazolam: { ad: 'Midazolam', min: 1, max: 5, adim: 0.5, et: [0, 1, 2, 3, 4, 5] }
  };
  const siringa = (S, sx, cy, L, I, dolu) => {
    const sc = (v) => sx + L * v / I.max, xf = sx + L * dolu;
    let s = S.cizgi([ [sx - 56, cy], [sx - 16, cy] ], { renk: 'muted', w: 2 }) + `<rect x="${sx - 16}" y="${cy - 7}" width="16" height="14" rx="2" style="fill:${S.renk('line')}"/>`;
    s += `<rect x="${S.f(sc(I.min))}" y="${cy - 44}" width="${S.f(sc(I.max) - sc(I.min))}" height="8" rx="4" style="fill:${S.renk('accent')}"/>`;
    s += S.t((sc(I.min) + sc(I.max)) / 2, cy - 52, `${I.min}–${I.max} mg IV`, { a: 'middle', c: 'k b', renk: 'accent' });
    s += `<rect x="${S.f(sx + 2)}" y="${cy - 16}" width="${S.f(Math.max(0, xf - sx - 2))}" height="32" style="fill:${S.renk('clin-soft')}"/>`;
    s += `<rect x="${sx}" y="${cy - 18}" width="${L}" height="36" rx="4" style="fill:none;stroke:${S.renk('ink')};stroke-width:1.6"/>`;
    for (let v = 0; v <= I.max + 1e-9; v += I.adim) { const x = sc(v), uzun = I.et.includes(+v.toFixed(1)); s += S.cizgi([ [x, cy + 18], [x, cy + (uzun ? 6 : 11)] ], { renk: 'ink', w: 1 }); }
    I.et.forEach((v) => { s += S.t(sc(v), cy + 36, String(v), { a: 'middle', c: 'k m' }); });
    s += S.t(sx + L + 24, cy + 36, 'mg', { c: 'k m' });
    s += `<rect x="${sx + L}" y="${cy - 30}" width="7" height="60" rx="2" style="fill:${S.renk('line')}"/>`;
    s += `<rect x="${S.f(xf)}" y="${cy - 16}" width="9" height="32" rx="2" style="fill:${S.renk('ink')}"/>` + S.cizgi([ [xf + 9, cy], [xf + L * 0.12 + 20, cy] ], { renk: 'muted', w: 6 })
      + `<rect x="${S.f(xf + L * 0.12 + 20)}" y="${cy - 22}" width="8" height="44" rx="2" style="fill:${S.renk('muted')}"/>`;
    return s;
  };
  VIZ.kl09a_tedavi = (el) => SEKIL.sahne(el, {
    baslik: 'Secuencia en la crisis, dosis IV y mantenimiento perioperatorio', vb: [640, 330], vbDar: [400, 410], hareket: true, sure: 8,
    secenek: { id: 'k', ad: 'Elección', liste: [{ d: 'propofol', ad: 'Propofol' }, { d: 'diazepam', ad: 'Diazepam' }, { d: 'midazolam', ad: 'Midazolam' }, { d: 'idame', ad: 'Mantenimiento' }] },
    ciz(S, t, p) {
      const sw = Math.min(1, t / 6.5);
      if (p.k !== 'idame') {
        const I = ILAC[p.k], L0 = S.dar ? 112 : 104, X0 = L0 + 6, W = S.w - X0 - 12, X = (u) => X0 + u * W, n = 240;
        const u1 = 0.3, u2 = 0.5, u3 = 0.6;
        let a = '';
        const eeg = [], o2 = [];
        for (let i = 0; i <= n * sw; i++) {
          const u = i / n, nb = u > 0.1 && u < u3;
          eeg.push([X(u), 44 + (nb ? diken(((u - 0.1) * 40) % 1) * 16 : 0.2 * Math.sin(u * 300) * 10 + 0.1 * Math.sin(u * 517) * 10)]);
          const d = u < 0.1 ? 0 : u < u1 ? (u - 0.1) / (u1 - 0.1) : u < 0.75 ? 1 - (u - u1) / (0.75 - u1) : 0;
          o2.push([X(u), 92 + d * 26]);
        }
        a += S.t(L0, 48, 'EEG', { a: 'end', c: 'k b' }) + S.t(L0, 100, 'Oxigenación', { a: 'end', c: 'k b' });
        a += S.cizgi([ [X0, 92], [X0 + W, 92] ], { renk: 'line', w: 1, kesik: true });
        if (eeg.length > 1) a += S.cizgi(eeg, { renk: 'clin', w: 1.4 }) + S.cizgi(o2, { renk: 'basic', w: 2.6 });
        [ [u1, '1'], [u2, '2']].forEach(([u, ad]) => { a += S.cizgi([ [X(u), 22], [X(u), 128] ], { renk: 'accent', w: 1.3, kesik: true }) + S.daire(X(u), 16, 10, { dolgu: sw >= u ? 'accent' : 'paper', renk: 'accent', w: 1.6 }) + S.t(X(u), 21, ad, { a: 'middle', c: 'k b', renk: sw >= u ? 'paper' : 'accent' }); });
        a += S.t(S.dar ? 10 : X0, 150, '1 Vía aérea + O₂   2 Fármaco IV → cesa la crisis', { c: 'k b' });
        const dolu = sw < u2 ? 1 : sw > u3 + 0.08 ? 0 : 1 - (sw - u2) / (u3 + 0.08 - u2);
        const L = S.dar ? 250 : 380, sx = S.dar ? 66 : 150;
        return a + S.t(S.dar ? 10 : 60, S.dar ? 236 : 230, I.ad, { c: 'b' }) + siringa(S, sx, S.dar ? 300 : 250, L, I, dolu);
      }
      // idame: plazma düzeyi (şematik) + enzim indüksiyonu
      const gx = S.dar ? 40 : 40, gw = S.dar ? 344 : 380, gy = 30, gh = S.dar ? 170 : 220;
      const Xg = (u) => gx + u * gw, Yg = (c) => gy + gh - (c / 2.2) * gh;
      const dozlar = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875];
      const C = (u, atla) => dozlar.filter((d) => d <= u && !(atla && d > 0.42 && d < 0.68)).reduce((s, d) => s + Math.exp(-(u - d) / 0.12), 0);
      let a = `<rect x="${Xg(0.42)}" y="${gy}" width="${S.f(gw * 0.26)}" height="${gh}" style="fill:${S.renk('chip')}"/>`
        + `<rect x="${gx}" y="${S.f(Yg(1.75))}" width="${gw}" height="${S.f(Yg(0.45) - Yg(1.75))}" style="fill:${S.renk('ok-soft')};opacity:.8"/>`
        + S.t(gx + gw - 4, Yg(1.75) + 16, 'rango terapéutico', { a: 'end', c: 'k b', renk: 'ok' })
        + `<path d="M${gx} ${gy}V${gy + gh}H${gx + gw}" class="sk-eksen"/>`
        + S.t(Xg(0.21), gy + gh + 20, 'Antes', { a: 'middle', c: 'k' }) + S.t(Xg(0.55), gy + gh + 20, 'Operación', { a: 'middle', c: 'k b' }) + S.t(Xg(0.84), gy + gh + 20, 'Después', { a: 'middle', c: 'k' })
        + S.t(gx - 12, gy + gh / 2, 'Nivel plasmático de FAE', { a: 'middle', c: 'k', r: -90 });
      const p1 = [], p2 = [];
      for (let i = 0; i <= 300 * sw; i++) { const u = i / 300; p1.push([Xg(u), Yg(C(u, false))]); p2.push([Xg(u), Yg(C(u, true))]); }
      if (p1.length > 1) a += S.cizgi(p2, { renk: 'crit', w: 2, kesik: true }) + S.cizgi(p1, { renk: 'basic', w: 2.6 });
      a += S.cizgi([ [gx + 6, gy + 10], [gx + 30, gy + 10] ], { renk: 'basic', w: 2.6 }) + S.t(gx + 36, gy + 15, 'mantenido', { c: 'k' })
        + S.cizgi([ [gx + 130, gy + 10], [gx + 154, gy + 10] ], { renk: 'crit', w: 2, kesik: true }) + S.t(gx + 160, gy + 15, 'dosis omitida', { c: 'k' });
      const bar = (x, y, w) => {
        let s = S.t(x, y, S.dar ? ['Necesidad de anestésicos IV', 'y de BNM no despolarizantes'] : ['Necesidad de', 'anestésicos IV y de', 'BNM no despolarizantes'], { c: 'k b', lh: 17 });
        const o = S.dar ? 0 : 17;
        s += S.t(x, y + 46 + o, 'Habitual', { c: 'k' }) + `<rect x="${x}" y="${y + 54 + o}" width="${S.f(w * 0.42)}" height="14" rx="4" style="fill:${S.renk('basic')}"/>`;
        s += S.t(x, y + 92 + o, 'FAE a largo plazo', { c: 'k' }) + `<rect x="${x}" y="${y + 100 + o}" width="${S.f(w * 0.42 + (w * 0.5) * Math.min(1, t / 3))}" height="14" rx="4" style="fill:${S.renk('clin')}"/>`;
        return s + S.t(x, y + 136 + o, 'dosis y frecuencia ↑ (inducción enzimática)', { c: 'k b', renk: 'clin' }).replace('dosis y frecuencia ↑ (inducción enzimática)', S.dar ? 'dosis y frecuencia ↑ (inducción enzimática)' : 'dosis y frecuencia ↑');
      };
      return a + (S.dar ? bar(16, 262, 368) : bar(446, 50, 186));
    },
    metin: (p) => (p.k === 'idame'
      ? 'El tratamiento antiepiléptico se mantiene durante todo el periodo perioperatorio para que el nivel plasmático permanezca en el rango terapéutico (curva esquemática). [[K7 s. 1152]] En el uso prolongado, la inducción enzimática hepática puede aumentar la dosis y la frecuencia de administración de los anestésicos IV y de los relajantes musculares no despolarizantes. [[K7 s. 1154]]'
      : `La crisis de gran mal se trata con rapidez porque puede causar lesiones musculoesqueléticas, hipoventilación, hipoxemia y aspiración. Primero, vía aérea permeable y oxigenación adecuada; después, para terminar la crisis, puede administrarse ${ILAC[p.k].ad.toLowerCase()} ${ILAC[p.k].min}–${ILAC[p.k].max} mg IV. [[K7 s. 1152]]`)
  });

  VIZ.kl09a_tedavi_res = (el) => SEKIL.cizim(el, {
    baslik: 'Vía aérea, oxigenación y acceso IV durante la crisis',
    giris: 'Durante la crisis, asegure primero la vía aérea y la oxigenación, coloque al paciente en una posición segura y obtenga un acceso IV de urgencia. [[K7 s. 1152]]',
    gorunumler: [{
      ad: 'Equipo de rescate',
      resim: '../img/klinik/09a-nobet-havayolu.webp',
      en: 1024, boy: 687,
      noktalar: [
        { x: 175, y: 342, ad: 'Vía aérea permeable con tracción mandibular', metin: 'Para prevenir la hipoventilación y la hipoxemia, la primera prioridad es abrir la vía aérea. [[K7 s. 1152]]' },
        { x: 225, y: 280, ad: 'Mascarilla de oxígeno con reservorio', metin: 'Junto con la vía aérea permeable, la oxigenación adecuada es la primera prioridad. [[K7 s. 1152]]' },
        { x: 425, y: 392, ad: 'Vía IV (propofol / benzodiazepina)', metin: 'Para terminar la crisis se administra por vía IV propofol 50–100 mg o diazepam 5–10 mg / midazolam 1–5 mg. [[K7 s. 1152]]' },
        { x: 520, y: 215, ad: 'Barandilla lateral acolchada', metin: 'Se protegen los bordes para evitar lesiones musculoesqueléticas durante la contracción tonicoclónica. [[K7 s. 1152]]' },
        { x: 155, y: 432, ad: 'Aspirador', metin: 'Existe riesgo de aspiración de contenido gástrico durante la crisis; el aspirador se mantiene preparado. [[K7 s. 1152]]' },
        { x: 515, y: 335, ad: 'Posición lateral', metin: 'La imagen muestra la posición lateral; el libro no describe la posición, y priman las medidas de vía aérea y de prevención de la aspiración. [[K7 s. 1152]]' }
      ]
    }]
  });
})();
