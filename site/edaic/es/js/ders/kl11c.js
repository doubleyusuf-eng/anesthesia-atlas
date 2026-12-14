(function () {
  'use strict';
  const VIZ = window.VIZ;
  const OK_ = () => KL11C_OKUMA;
  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, dolgu, cizgi, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const boru = (S, d, renk, w) => P(S, d, 'none', renk, w) + P(S, d, 'none', renk + '-soft', Math.max(w - 4, 1.5));
  const grup = (ic, op = 1, tr = '') => `<g style="opacity:${op}"${tr ? ` transform="${tr}"` : ''}>${ic}</g>`;
  const parca = (u, nk) => {           // parçalı doğrusal: nk = [ [u, değer], … ]
    if (u <= nk[0][0]) return nk[0][1];
    for (let i = 1; i < nk.length; i++) if (u <= nk[i][0]) {
      const a = nk[i - 1], b = nk[i], k = (u - a[0]) / (b[0] - a[0]);
      return a[1] + (b[1] - a[1]) * (k * k * (3 - 2 * k));
    }
    return nk[nk.length - 1][1];
  };
  const elmas = (S, cx, cy, hw, hh, yazi, aktif) =>
    P(S, `M${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}L${cx - hw} ${cy}Z`, aktif ? 'accent-soft' : 'paper', aktif ? 'accent' : 'muted', 2)
    + S.t(cx, cy + 5 - (yazi.length - 1) * 8, yazi, { a: 'middle', c: 'b k', lh: 16 });
  /* böbrek: hilus solda (ayna:true ise sağda); s ölçek */
  function bobrek(S, cx, cy, s, ayna, dolgu = 'clin-soft', cizgi = 'clin') {
    const k = ayna ? -1 : 1, f = S.f;
    const p = (x, y) => `${f(cx + k * x * s)} ${f(cy + y * s)}`;
    const dis = `M${p(-8, -72)}C${p(48, -82)} ${p(66, -24)} ${p(62, 6)}C${p(58, 58)} ${p(24, 82)} ${p(-12, 72)}C${p(-44, 64)} ${p(-56, 40)} ${p(-40, 22)}C${p(-28, 12)} ${p(-28, -12)} ${p(-40, -22)}C${p(-56, -42)} ${p(-44, -64)} ${p(-8, -72)}Z`;
    let svg = P(S, dis, dolgu, cizgi, 2.2);
    [-58, -22, 14, 50].forEach((a) => {          // medulla piramitleri sinüse bakar
      const r = a * Math.PI / 180, ux = Math.cos(r), uy = Math.sin(r), px = -uy, py = ux;
      const b = [-12 + 50 * ux, 50 * uy], u = [-12 + 22 * ux, 22 * uy];
      svg += P(S, `M${p(b[0] + 10 * px, b[1] + 10 * py)}Q${p(b[0] + 4 * ux, b[1] + 4 * uy)} ${p(b[0] - 10 * px, b[1] - 10 * py)}L${p(u[0], u[1])}Z`, cizgi + '-soft', cizgi, 1.2, ';opacity:.55');
    });
    return svg + P(S, `M${p(-30, -16)}Q${p(-14, 0)} ${p(-30, 16)}`, 'none', cizgi, 1.4);
  }
  const hilus = (cx, cy, s, ayna) => [cx + (ayna ? 1 : -1) * 30 * s, cy];
  /* arter basıncı dalga biçimi (0–1) */
  const artDalga = (u) => {
    u = ((u % 1) + 1) % 1;
    if (u < 0.12) return 0.1 + 0.9 * Math.sin(u / 0.12 * Math.PI / 2);
    if (u < 0.36) return 1 - 0.45 * (u - 0.12) / 0.24;
    if (u < 0.42) return 0.55 + 0.07 * Math.sin((u - 0.36) / 0.06 * Math.PI);
    return 0.55 - 0.45 * (u - 0.42) / 0.58;
  };

  /* ---------- 1) Entübasyon: gerçek dallanan akış [ [K7 s. 1284–1285]] ---------- */
  VIZ.kl11c_entubasyon = (el) => SEKIL.adim(el, {
    baslik: 'Elección del fármaco de intubación según la hiperpotasemia', vb: [600, 352], vbDar: [360, 476], oto: false,
    ortak(S, i) {
      const d = S.dar;
      const L = d
        ? { cx: 180, y1: 50, hw1: 134, hh1: 42, bY: 106, bH: 48, lb: [6, 172], rb: [188, 354], kx: [24, 336], y2: 226, hw2: 112, hh2: 42, hx: 30, ex: 330, sy: 288, sk: [6, 148], kap: [156, 356, 288, 470] }
        : { cx: 300, y1: 46, hw1: 122, hh1: 38, bY: 98, bH: 46, lb: [10, 190], rb: [410, 590], kx: [100, 500], y2: 210, hw2: 118, hh2: 36, hx: 103, ex: 500, sy: 266, sk: [10, 196], kap: [212, 592, 262, 346] };
      const sec = (k) => ({ renk: k ? 'accent' : 'muted', w: k ? 3 : 1.5 });
      const ky = L.bY + L.bH + 14;
      let s = elmas(S, L.cx, L.y1, L.hw1, L.hh1, d ? ['¿Náuseas, vómitos,', 'hemorragia digestiva?'] : ['¿Náuseas, vómitos o', 'hemorragia digestiva?'], false);
      s += S.ok([ [L.cx - L.hw1, L.y1], [L.kx[0], L.y1], [L.kx[0], L.bY]], { renk: 'muted', w: 1.5 })
        + S.ok([ [L.cx + L.hw1, L.y1], [L.kx[1], L.y1], [L.kx[1], L.bY]], { renk: 'muted', w: 1.5 })
        + S.t(d ? 6 : (L.cx - L.hw1 + L.kx[0]) / 2, L.y1 - 9, 'Sí', { a: d ? undefined : 'middle', c: 'k m' })
        + S.t(d ? 354 : (L.cx + L.hw1 + L.kx[1]) / 2, L.y1 - 9, 'No', { a: d ? 'end' : 'middle', c: 'k m' });
      s += S.kutu(L.lb[0], L.bY, L.lb[1] - L.lb[0], L.bH, { yazi: d ? ['Inducción de', 'secuencia rápida'] : 'Inducción de secuencia rápida', yc: 'k b', lh: 16 })
        + S.kutu(L.rb[0], L.bY, L.rb[1] - L.rb[0], L.bH, { yazi: d ? ['Pauta habitual', 'de inducción'] : 'Inducción habitual', yc: 'k b', lh: 16 });
      const lc = (L.lb[0] + L.lb[1]) / 2, rc = (L.rb[0] + L.rb[1]) / 2;
      s += S.cizgi([ [lc, L.bY + L.bH], [lc, ky], [rc, ky], [rc, L.bY + L.bH]], { renk: 'muted', w: 1.5 })
        + S.ok([ [L.cx, ky], [L.cx, L.y2 - L.hh2]], { renk: 'accent', w: 2 });
      s += elmas(S, L.cx, L.y2, L.hw2, L.hh2, ['¿Hay', 'hiperpotasemia?'], true);
      s += S.ok([ [L.cx - L.hw2, L.y2], [L.hx, L.y2], [L.hx, L.sy]], sec(i === 0))
        + S.ok([ [L.cx + L.hw2, L.y2], [L.ex, L.y2], [L.ex, L.kap[2]]], sec(i > 0))
        + S.t(d ? 8 : (L.cx - L.hw2 + L.hx) / 2, L.y2 - 9, 'No', { a: d ? undefined : 'middle', c: 'k b', renk: i === 0 ? 'accent' : 'muted' })
        + S.t(d ? 352 : (L.cx + L.hw2 + L.ex) / 2, L.y2 - 9, 'Sí', { a: d ? 'end' : 'middle', c: 'k b', renk: i > 0 ? 'accent' : 'muted' });
      const kutu = (x, y, w, h, yazi, a) => S.kutu(x, y, w, h, { yazi, yc: 'k b', lh: d ? 17 : 15, renk: a ? 'accent' : 'line', dolgu: a ? 'accent-soft' : 'paper', w: a ? 2.4 : 1.6 });
      s += kutu(L.sk[0], L.sy, L.sk[1] - L.sk[0], d ? 60 : 64, ['Succinilcolina', '1,5 mg/kg'], i === 0);
      s += S.kutu(L.kap[0], L.kap[2], L.kap[1] - L.kap[0], L.kap[3] - L.kap[2], { renk: 'muted', dolgu: 'none', kesik: true });
      const ilac = ['Rocuronio 1', 'Vecuronio 0,1', 'Cisatracurio 0,15', '(mg/kg)'];
      if (d) {
        s += kutu(164, 296, 184, 82, ilac, i === 1) + S.t(256, 397, 'o', { a: 'middle', c: 'k m' })
          + kutu(164, 406, 184, 56, ['Propofol + lidocaína', 'sin relajante'], i === 2);
      } else {
        s += kutu(218, 270, 168, 70, ilac, i === 1) + S.t(402, 310, 'o', { a: 'middle', c: 'k m' })
          + kutu(418, 270, 166, 70, ['Propofol +', 'lidocaína', 'sin relajante'], i === 2);
      }
      return s;
    },
    adimlar: [
      { ad: 'K⁺ no elevado', metin: OK_().entubasyon[0], ciz: () => '' },
      { ad: 'No despolarizante', metin: OK_().entubasyon[1], ciz: () => '' },
      { ad: 'Sin relajante', metin: OK_().entubasyon[2], ciz: () => '' }
    ]
  });

  /* ---------- 2) Ventilasyon: kapnogram + altı etki paneli [ [K7 s. 1285]] ---------- */
  const VENT = {
    normal: { nefes: 6, h0: 0.55, h1: 0.55, ph: 0 },
    asidoz: { nefes: 4, h0: 0.62, h1: 0.98, ph: -1 },
    alkaloz: { nefes: 10, h0: 0.3, h1: 0.3, ph: 1 }
  };
  const VPANEL = [
    { id: 'ph', ad: 'pH', durum: ['asidoz', 'alkaloz'], rozet: { asidoz: 'la acidemia empeora', alkaloz: 'alcalemia' } },
    { id: 'dol', ad: 'Circulación', durum: ['asidoz'], rozet: { asidoz: 'depresión grave' } },
    { id: 'k', ad: 'K⁺ sérico', durum: ['asidoz'], rozet: { asidoz: 'nivel peligroso' } },
    { id: 'hb', ad: 'Curva Hb–O₂', durum: ['alkaloz'], rozet: { alkaloz: 'se desvía a la izq.' } },
    { id: 'ca', ad: 'Calcio', durum: ['alkaloz'], rozet: { alkaloz: 'hipocalcemia ↑' } },
    { id: 'cbf', ad: 'Flujo sanguíneo cerebral', durum: ['alkaloz'], rozet: { alkaloz: 'flujo ↓' } }
  ];
  function ventPanel(S, id, b, v, c, t) {        // b: iç alan {x,y,w,h}; v: durum; c: 0–1 döngü
    const asid = v === 'asidoz', alk = v === 'alkaloz';
    const mx = b.x + b.w / 2, my = b.y + b.h / 2;
    if (id === 'ph') {
      const cy = b.y + b.h - 12, r = Math.min(b.w / 2 - 16, b.h - 22);
      const deg = (asid ? -(0.5 + 0.38 * c) : alk ? 0.62 : 0) * 82 * Math.PI / 180;
      return P(S, `M${mx - r} ${cy}A${r} ${r} 0 0 1 ${mx} ${cy - r}`, 'none', 'crit-soft', 12)
        + P(S, `M${mx} ${cy - r}A${r} ${r} 0 0 1 ${mx + r} ${cy}`, 'none', 'basic-soft', 12)
        + P(S, `M${mx} ${cy - r + 9}V${cy - r - 7}`, 'none', 'muted', 2)
        + S.cizgi([ [mx, cy], [mx + (r - 6) * Math.sin(deg), cy - (r - 6) * Math.cos(deg)]], { renk: 'ink', w: 3 })
        + S.daire(mx, cy, 5, { dolgu: 'ink', renk: 'ink' })
        + S.t(mx - r, cy + 16, 'ácido', { a: 'middle', c: 'k m' }) + S.t(mx + r, cy + 16, 'alcalino', { a: 'middle', c: 'k m' });
    }
    if (id === 'dol') {
      const yb = b.y + b.h - 6, A = (asid ? 1 - 0.5 * c : 1) * (b.h - 14), pts = [];
      for (let k = 0; k <= 90; k++) { const u = k / 90; pts.push([b.x + u * b.w, yb - A * artDalga(u * 3 - t * 1.2)]); }
      return S.cizgi([ [b.x, yb], [b.x + b.w, yb]], { renk: 'line', w: 1 }) + S.cizgi(pts, { renk: 'clin', w: 2.4 });
    }
    if (id === 'k') {
      const hx = b.x + b.w * 0.3, rx = b.w * 0.26, ry = b.h * 0.44, vx = b.x + b.w * 0.8;
      let s = P(S, `M${hx - rx} ${my}C${hx - rx} ${my - ry * 1.3} ${hx + rx} ${my - ry * 1.3} ${hx + rx} ${my}C${hx + rx} ${my + ry * 1.3} ${hx - rx} ${my + ry * 1.3} ${hx - rx} ${my}Z`, 'basic-soft', 'basic', 2)
        + boru(S, `M${vx} ${b.y}V${b.y + b.h}`, 'clin', 30);
      [ [-0.45, -0.3], [0.1, -0.45], [0.4, 0], [-0.2, 0.35], [0.25, 0.45], [-0.5, 0.15]].forEach(([a, e]) => { s += S.daire(hx + a * rx, my + e * ry, 4, { dolgu: 'warn', renk: 'paper', w: 1 }); });
      const n = asid ? 3 + Math.round(5 * c) : 3;
      for (let k = 0; k < n; k++) s += S.daire(vx + (k % 2 ? 6 : -6), b.y + 8 + ((k * 23 + t * 14) % (b.h - 16)), 4, { dolgu: 'warn', renk: 'paper', w: 1 });
      if (asid) s += S.akis([ [hx + rx * 0.4, my], [vx - 12, my]], t, { renk: 'warn', n: 2, hiz: 0.5, r: 4 });
      return s + S.t(hx, my + 5, 'célula', { a: 'middle', c: 'k m' }) + S.t(vx - 18, b.y + 10, 'plasma', { a: 'end', c: 'k m' });
    }
    if (id === 'hb') {
      const x0 = b.x + 14, x1 = b.x + b.w - 4, y0 = b.y + b.h - 6, y1 = b.y + 2;
      const egri = (p50) => { const pts = []; for (let k = 0; k <= 60; k++) { const po = k / 60 * 100; const s = Math.pow(po, 2.7) / (Math.pow(po, 2.7) + Math.pow(p50, 2.7)); pts.push([x0 + (x1 - x0) * po / 100, y0 - (y0 - y1) * s]); } return pts; };
      const p50 = alk ? 27 - 9 * Math.min(c * 2.5, 1) : 27;
      let s = S.cizgi([ [x0, y1], [x0, y0], [x1, y0]], { renk: 'muted', w: 1.4 });
      if (alk) s += S.cizgi(egri(27), { renk: 'muted', w: 1.6, kesik: true });
      s += S.cizgi(egri(p50), { renk: alk ? 'accent' : 'basic', w: 2.6 });
      if (alk) s += S.ok([ [x0 + (x1 - x0) * 0.36, b.y + b.h * 0.5], [x0 + (x1 - x0) * 0.2, b.y + b.h * 0.5]], { renk: 'accent', w: 2 });
      return s + S.t(x1, y0 - 6, 'PO₂', { a: 'end', c: 'k m' }) + S.t(x0 + 5, y1 + 12, 'Sat', { c: 'k m' });
    }
    if (id === 'ca') {
      const y = my, x0 = b.x + 2, x1 = b.x + b.w - 2;
      let s = boru(S, `M${x0} ${y}H${x1}`, 'clin', 40);
      const serbest = alk ? 9 - Math.round(5 * Math.min(c * 2, 1)) : 9;
      for (let k = 0; k < 9; k++) {
        const xx = x0 + 12 + ((k * (x1 - x0 - 24) / 9 + t * 18) % (x1 - x0 - 24)), yy = y + (k % 3 - 1) * 9;
        s += S.daire(xx, yy, 4.2, { dolgu: k < serbest ? 'basic' : 'line', renk: 'paper', w: 1, soluk: k >= serbest });
      }
      return s + S.t(x0 + 4, y - 26, 'Ca²⁺ ionizado', { c: 'k m' });
    }
    /* cbf */
    const y = my, x0 = b.x + 2, x1 = b.x + b.w - 2, cap = alk ? 30 - 14 * Math.min(c * 2.5, 1) : 30;
    let s = P(S, `M${x0} ${y}H${x1}`, 'none', 'clin', cap + 6) + P(S, `M${x0} ${y}H${x1}`, 'none', 'clin-soft', cap);
    s += S.akis([ [x0 + 6, y], [x1 - 6, y]], t, { renk: 'clin', n: alk ? 3 : 6, hiz: alk ? 0.25 : 0.5, r: Math.min(4, cap / 4) });
    return s;
  }
  VIZ.kl11c_ventilasyon = (el) => SEKIL.sahne(el, {
    baslik: 'Efectos al cambiar la ventilación', vb: [640, 400], vbDar: [360, 650], hareket: true, sure: 10,
    secenek: { id: 'v', ad: 'Ventilación', liste: [{ d: 'normal', ad: 'Controlada (objetivo)' }, { d: 'asidoz', ad: 'Insuficiente: acumula CO₂' }, { d: 'alkaloz', ad: 'Excesiva: alcalosis' }] },
    ciz(S, t, p) {
      const V = VENT[p.v], d = S.dar, c = (t % 10) / 10, x0 = d ? 10 : 16, x1 = S.w - x0, ust = 30, alt = 98, H = alt - ust - 4;
      let s = S.t(x0, 18, 'Capnograma (EtCO₂)', { c: 'b k' });
      s += S.cizgi([ [x0, alt], [x1, alt]], { renk: 'line', w: 1 })
        + S.cizgi([ [x0, alt - 0.55 * H], [x1, alt - 0.55 * H]], { renk: 'muted', w: 1.2, kesik: true })
        + S.t(x1, 18, 'trazo discontinuo: meta', { a: 'end', c: 'k m' });
      const pts = [];
      for (let j = 0; j <= 320; j++) {
        const xx = j / 320, u = (xx * V.nefes) % 1, A = V.h0 + (V.h1 - V.h0) * xx;
        const sh = u < 0.42 ? 0.03 : u < 0.5 ? S.lerp(0.03, 0.9, (u - 0.42) / 0.08) : u < 0.88 ? 0.9 + 0.1 * (u - 0.5) / 0.38 : u < 0.94 ? S.lerp(1, 0.03, (u - 0.88) / 0.06) : 0.03;
        pts.push([x0 + xx * (x1 - x0), alt - A * sh * H]);
      }
      const kes = Math.max(2, Math.round(c * 320));
      s += S.cizgi(pts, { renk: 'basic', w: 2, soluk: true }) + S.cizgi(pts.slice(0, kes), { renk: p.v === 'asidoz' ? 'crit' : p.v === 'alkaloz' ? 'accent' : 'basic', w: 2.6 });
      s += S.daire(pts[kes - 1][0], pts[kes - 1][1], 4.5, { dolgu: 'ink', renk: 'paper' });
      const kol = d ? 2 : 3, gap = 8, pw = (S.w - 2 * x0 - (kol - 1) * gap) / kol, ph = d ? 170 : 136, y0 = 112;
      VPANEL.forEach((pn, k) => {
        const x = x0 + (k % kol) * (pw + gap), y = y0 + Math.floor(k / kol) * (ph + 10);
        const aktif = pn.durum.includes(p.v), op = p.v === 'normal' ? 0.9 : aktif ? 1 : 0.3;
        const ren = aktif ? (p.v === 'asidoz' ? 'crit' : 'accent') : 'line';
        s += S.kutu(x, y, pw, ph, { renk: ren, dolgu: 'paper', w: aktif ? 2.2 : 1.2 }) + S.t(x + 10, y + 20, pn.ad, { c: 'b k' });
        s += grup(ventPanel(S, pn.id, { x: x + 10, y: y + 30, w: pw - 20, h: ph - 64 }, p.v, c, t), op);
        if (aktif) s += S.rozet(x + pw / 2, y + ph - 16, pn.rozet[p.v], { dolgu: p.v === 'asidoz' ? 'crit-soft' : 'accent-soft', renk: ren, w: Math.min(pw - 12, pn.rozet[p.v].length * (d ? 8.6 : 7.6) + 16) });
      });
      return s;
    },
    metin: (p) => OK_().ventilasyon[p.v === 'normal' ? 2 : p.v === 'asidoz' ? 0 : 1]
  });

  /* ---------- 3) Sıvı seçimi: torbalar, klorür yükü, gereken hacim [ [K7 s. 1285–1286]] ---------- */
  const SIVI = [{ ad: ['NaCl al 0,9%'], cl: 9 }, { ad: ['Lactato de Ringer'], adDar: ['Lactato', 'de Ringer'], cl: 6 }, { ad: ['Plasma-Lyte'], cl: 6 }];
  const SIVI_DURUM = {
    yuzey: { hacim: 0.14, d: ['n', 'n', 'n'] },
    buyuk: { hacim: 0.85, d: ['uyari', 'iyi', 'iyi'] },
    alkaloz: { hacim: 0.6, d: ['iyi', 'soluk', 'soluk'] },
    hiperk: { hacim: 0.85, d: ['n', 'kac', 'n'] }
  };
  function torba(S, cx, ust, w, h, durum, cl, t) {
    const sol = cx - w / 2, sag = cx + w / 2, alt = ust + h;
    const ren = { iyi: 'ok', uyari: 'warn', kac: 'crit' }[durum] || 'muted';
    let s = S.kutu(cx - 12, ust - 13, 24, 16, { renk: ren, dolgu: 'paper', r: 6 }) + S.daire(cx, ust - 6, 3.5, { renk: ren, dolgu: 'bg' });
    s += P(S, `M${sol} ${ust + 10}Q${sol} ${ust} ${sol + 10} ${ust}H${sag - 10}Q${sag} ${ust} ${sag} ${ust + 10}V${alt - 26}Q${sag} ${alt} ${cx + 12} ${alt}H${cx - 12}Q${sol} ${alt} ${sol} ${alt - 26}Z`, 'paper', ren, durum === 'n' || durum === 'soluk' ? 1.8 : 3);
    s += P(S, `M${sol + 5} ${ust + 30}H${sag - 5}V${alt - 26}Q${sag - 5} ${alt - 5} ${cx + 10} ${alt - 5}H${cx - 10}Q${sol + 5} ${alt - 5} ${sol + 5} ${alt - 26}Z`, 'basic-soft', 'none', 0);
    for (let k = 0; k < 4; k++) s += S.cizgi([ [sag - 16, ust + 38 + k * 16], [sag - 8, ust + 38 + k * 16]], { renk: 'muted', w: 1 });
    for (let k = 0; k < cl; k++) {
      const gx = sol + 16 + (k % 3) * ((w - 44) / 2), gy = ust + 44 + Math.floor(k / 3) * 24 + 2 * Math.sin(t * 2 + k);
      s += S.daire(gx, gy, 4.2, { dolgu: 'basic', renk: 'paper', w: 1 });
    }
    s += S.kutu(cx - 5, alt, 10, 14, { renk: 'muted', dolgu: 'paper', r: 2 }) + S.kutu(cx - 11, alt + 14, 22, 34, { renk: 'muted', dolgu: 'paper', r: 6 });
    if (durum === 'iyi') { const u = (t * 1.6) % 1; s += S.daire(cx, alt + 18 + u * 22, 3.2, { dolgu: 'basic', renk: 'basic' }); }
    s += S.cizgi([ [cx, alt + 48], [cx, alt + 74]], { renk: 'muted', w: 2.5 });
    if (durum === 'kac') s += S.cizgi([ [sol + 6, ust + 6], [sag - 6, alt - 6]], { renk: 'crit', w: 4 }) + S.cizgi([ [sag - 6, ust + 6], [sol + 6, alt - 6]], { renk: 'crit', w: 4 });
    return grup(s, durum === 'soluk' ? 0.32 : 1);
  }
  VIZ.kl11c_sivi = (el) => SEKIL.sahne(el, {
    baslik: 'Elección del cristaloide según la situación clínica', vb: [640, 312], vbDar: [360, 404], hareket: true, sure: 6,
    secenek: { id: 's', ad: 'Estado clínico', liste: [{ d: 'yuzey', ad: 'Proc. superficial' }, { d: 'buyuk', ad: 'Gran volumen' }, { d: 'alkaloz', ad: 'Alcalosis hipoclorémica' }, { d: 'hiperk', ad: 'Hiperpotasemia + gran volumen' }] },
    ciz(S, t, p) {
      const D = SIVI_DURUM[p.s], d = S.dar;
      const cxs = d ? [62, 180, 298] : [92, 242, 392], w = d ? 92 : 104, h = d ? 120 : 128, ust = d ? 58 : 46;
      let s = '';
      SIVI.forEach((sv, k) => {
        const ad = d && sv.adDar ? sv.adDar : sv.ad;
        s += S.t(cxs[k], d ? 16 : 22, ad, { a: 'middle', c: 'b k', lh: 17 });
        s += torba(S, cxs[k], ust, w, h, D.d[k], sv.cl, t);
        const etiket = { iyi: 'preferible', uyari: 'hipercloremia', kac: 'K⁺ 4 mEq/L' }[D.d[k]];
        if (etiket) s += S.rozet(cxs[k], ust + h + 92, etiket, { dolgu: { iyi: 'ok-soft', uyari: 'warn-soft', kac: 'crit-soft' }[D.d[k]], renk: { iyi: 'ok', uyari: 'warn', kac: 'crit' }[D.d[k]], w: d ? 108 : 120 });
      });
      const lx = d ? 14 : 16, ly = d ? 302 : 300;
      s += S.daire(lx + 5, ly - 4, 4.2, { dolgu: 'basic', renk: 'paper', w: 1 }) + S.t(lx + 15, ly + 1, 'Carga de Cl⁻ (esquema)', { c: 'k m' });
      const hedef = D.hacim, dolu = S.lerp(0.05, hedef, Math.min(t / 2.5, 1));
      if (d) {
        const bx = 14, by = 340, bw = 332;
        s += S.t(bx, by - 8, 'Volumen necesario', { c: 'b k' })
          + S.kutu(bx, by, bw, 20, { renk: 'muted', dolgu: 'paper', r: 10 }) + S.kutu(bx, by, Math.max(20, bw * dolu), 20, { renk: 'basic', dolgu: 'basic-soft', r: 10 })
          + S.t(bx, by + 40, p.s === 'yuzey' ? 'solo pérdidas insensibles' : 'mantenimiento / reanimación', { c: 'k m' })
          + S.rozet(266, by + 52, 'glukozsuz', { dolgu: 'paper', renk: 'muted', w: 104 });
      } else {
        const gx = 520, gy = 46, gw = 70, gh = 196, yuz = gy + gh - gh * dolu;
        s += S.t(gx + gw / 2, 22, 'Volumen necesario', { a: 'middle', c: 'b k' })
          + P(S, `M${gx} ${gy}V${gy + gh}Q${gx} ${gy + gh + 8} ${gx + 8} ${gy + gh + 8}H${gx + gw - 8}Q${gx + gw} ${gy + gh + 8} ${gx + gw} ${gy + gh}V${gy}`, 'paper', 'muted', 2)
          + P(S, `M${gx + 3} ${yuz}H${gx + gw - 3}V${gy + gh}Q${gx + 3} ${gy + gh + 4} ${gx + 3} ${gy + gh}Z`, 'basic-soft', 'basic', 1.5)
          + S.cizgi([ [gx - 16, gy + gh + 10], [gx + gw + 16, gy + gh + 10]], { renk: 'muted', w: 3 });
        for (let k = 1; k < 5; k++) s += S.cizgi([ [gx, gy + gh * k / 5], [gx + 14, gy + gh * k / 5]], { renk: 'muted', w: 1 });
        s += S.t(gx + gw / 2, gy + gh + 32, p.s === 'yuzey' ? ['solo', 'pérdidas insensibles'] : ['mant. /', 'reanimación'], { a: 'middle', c: 'k m', lh: 15 })
          + S.rozet(320, 296, 'uremia: sol. sin glucosa', { dolgu: 'paper', renk: 'muted', w: 196 });
      }
      return s;
    },
    metin: (p) => OK_().sivi[{ yuzey: 0, buyuk: 1, alkaloz: 2, hiperk: 3 }[p.s]]
  });

  /* ---------- 4) Böbrek rezervi: klirens bantları + çalışan nefronlar [ [K7 s. 1286]] ---------- */
  function glomerul(S, x, y, r, calisir) {
    const ren = calisir ? 'basic' : 'line';
    return grup(S.daire(x, y, r, { renk: ren, dolgu: calisir ? 'basic-soft' : 'paper', w: 1.6 })
      + P(S, `M${x - r * 0.55} ${y + r * 0.2}q${r * 0.2} ${-r * 0.9} ${r * 0.5} ${-r * 0.1}q${r * 0.3} ${-r * 0.9} ${r * 0.55} ${0}q${r * 0.1} ${r * 0.6} ${-r * 0.35} ${r * 0.55}`, 'none', calisir ? 'clin' : 'line', 1.6)
      + S.cizgi([ [x + r * 0.3, y + r], [x + r * 0.9, y + r * 1.7]], { renk: ren, w: 1.6 }), calisir ? 1 : 0.45);
  }
  VIZ.kl11c_rezerv = (el) => SEKIL.grafik(el, {
    baslik: 'Reserva renal según desciende el aclaramiento de creatinina', vb: [640, 340], vbDar: [380, 390],
    x: { min: 0, max: 120, ad: 'Aclaramiento de creatinina (mL/min)', adimlar: [0, 25, 40, 60, 90, 120] },
    y: { min: 0, max: 100, ad: 'Función (% de lo normal)', adimlar: [0, 25, 50, 75, 100] },
    param: [{ id: 'k', ad: 'Aclaramiento de creatinina', min: 25, max: 120, adim: 5, deger: 60, birim: 'mL/min' }],
    bolgeler: () => [{ x1: 60, x2: 120, renk: 'ok-soft', ad: 'Sin síntomas' }, { x1: 40, x2: 60, renk: 'basic-soft', ad: 'Leve' }, { x1: 25, x2: 40, renk: 'warn-soft', ad: 'Moderada' }],
    egriler: [{ f: (x) => x / 120 * 100, renk: 'basic' }],
    noktalar: (p) => [{ x: p.k, y: p.k / 120 * 100, renk: p.k < 40 ? 'warn' : 'accent' }],
    ek: (S, p, X, Y) => {
      const calisan = Math.round(p.k / 120 * 12), r = S.dar ? 8 : 9;
      let s = S.t(X(70) - r, Y(38), 'Nefronas funcionantes', { c: 'k b' });
      for (let k = 0; k < 12; k++) s += glomerul(S, X(70) + (k % 4) * (X(116) - X(70)) / 3, Y(28) + Math.floor(k / 4) * (Y(6) - Y(28)) / 2, r, k < calisan);
      return s;
    },
    okuma: (p) => `<b>${p.k} mL/min.</b> ` + OK_().rezerv[p.k >= 60 ? 0 : p.k > 40 ? 1 : 2]
  });

  /* ---------- 5) Renal perfüzyon: zaman çizgisi + böbrek modeli [ [K7 s. 1288]] ---------- */
  const PERF = {
    hipo: { map: [ [0.2, 0.8], [0.28, 0.42], [0.5, 0.42], [0.6, 0.78]], rbf: [ [0.2, 0.6], [0.28, 0.3], [0.5, 0.3], [0.58, 0.42], [0.7, 0.22]] },
    hidrat: { map: [ [0.2, 0.8], [0.28, 0.7], [0.5, 0.7], [0.6, 0.8]], rbf: [ [0.2, 0.8], [0.28, 0.7], [0.5, 0.7], [0.6, 0.8]] }
  };
  VIZ.kl11c_perfuzyon = (el) => SEKIL.sahne(el, {
    baslik: 'Presión arterial y flujo sanguíneo renal tras la inducción', vb: [640, 362], vbDar: [360, 500], hareket: true, sure: 12,
    secenek: { id: 'h', ad: 'Volumen preoperatorio', liste: [{ d: 'hipo', ad: 'Hipovolémico' }, { d: 'hidrat', ad: 'Hidratación adecuada' }] },
    ciz(S, t, p) {
      const d = S.dar, D = PERF[p.h], u = Math.min(t / 12, 0.999), hipo = p.h === 'hipo';
      const X0 = d ? 30 : 54, X1 = S.w - 10, Y0 = d ? 46 : 38, Y1 = d ? 196 : 152;
      const X = (v) => X0 + (X1 - X0) * v, Y = (v) => Y1 - (Y1 - Y0) * v;
      let s = '';
      if (hipo) s += `<rect x="${X(0.6)}" y="${Y0}" width="${X(1) - X(0.6)}" height="${Y1 - Y0}" style="fill:${S.renk('warn-soft')};opacity:.6"/>`
        + S.t(d ? X1 - 4 : X(0.6) + 6, Y1 - 8, 'Vasoconstricción renal', { a: d ? 'end' : undefined, c: 'k b', renk: 'warn' });
      s += S.cizgi([ [X0, Y0 - 6], [X0, Y1], [X1, Y1]], { renk: 'muted', w: 1.4 }) + S.t(X0 - 8, (Y0 + Y1) / 2, 'nivel relativo', { a: 'middle', c: 'k m', r: -90 });
      [ [0.2, 'Inducción'], [0.5, d ? 'Estímulo' : 'Intubación / estímulo quirúrgico']].forEach(([v, ad]) => {
        s += S.cizgi([ [X(v), Y0 - 4], [X(v), Y1]], { renk: 'muted', w: 1.2, kesik: true }) + S.t(X(v) + 5, Y0 + 8, ad, { c: 'k m' });
      });
      s += S.cizgi([ [X0 + 2, 14], [X0 + 26, 14]], { renk: 'clin', w: 3 }) + S.t(X0 + 32, 19, 'Presión arterial', { c: 'k' })
        + S.cizgi([ [X0 + (d ? 150 : 170), 14], [X0 + (d ? 174 : 194), 14]], { renk: 'basic', w: 3 }) + S.t(X0 + (d ? 180 : 200), 19, 'Flujo sanguíneo renal', { c: 'k' });
      const nk = (arr) => [ [0, arr[0][1]], ...arr];
      ['map', 'rbf'].forEach((k) => {
        const pts = [];
        for (let j = 0; j <= 200; j++) pts.push([X(j / 200), Y(parca(j / 200, nk(D[k])))]);
        const ren = k === 'map' ? 'clin' : 'basic';
        s += S.cizgi(pts, { renk: ren, w: 2, soluk: true }) + S.cizgi(pts.slice(0, Math.max(2, Math.round(u * 200))), { renk: ren, w: 3 });
      });
      const map = parca(u, nk(D.map)), rbf = parca(u, nk(D.rbf));
      s += S.cizgi([ [X(u), Y0 - 4], [X(u), Y1]], { renk: 'accent', w: 1.5 })
        + S.daire(X(u), Y(map), 5, { dolgu: 'clin', renk: 'paper' }) + S.daire(X(u), Y(rbf), 5, { dolgu: 'basic', renk: 'paper' });
      /* sahne: aorta → renal arter → böbrek */
      const ay = d ? 330 : 270, ax = d ? 34 : 70, ust = d ? 222 : 176, alt = d ? 432 : 352;
      const kx = d ? 262 : 440, ks = d ? 0.92 : 1.05, [hx, hy] = hilus(kx, ay, ks, false);
      const vk = hipo ? parca(u, [ [0.6, 0], [0.7, 1]]) : 0, ac = 20 - 10 * vk;
      s += P(S, `M${ax - 17} ${ust}H${ax + 17}L${ax + 15} ${alt}H${ax - 15}Z`, 'clin-soft', 'clin', 2)
        + S.akis([ [ax, ust + 4], [ax, alt - 4]], t, { renk: 'clin', n: 5, hiz: 0.3 + 0.3 * map, r: 4 });
      const yol = `M${ax + 14} ${ay}C${ax + 90} ${ay} ${hx - 90} ${ay} ${hx} ${hy}`;
      s += P(S, yol, 'none', 'clin', ac + 6) + P(S, yol, 'none', 'clin-soft', ac);
      s += S.akis([ [ax + 16, ay], [hx - 4, hy]], t, { renk: 'clin', n: Math.max(1, Math.round(1 + 7 * rbf)), hiz: 0.15 + 0.6 * rbf, r: Math.min(4.5, ac / 4) });
      s += bobrek(S, kx, ay, ks, false) + `<g style="opacity:${S.f(Math.max(0, 0.85 - rbf) * 1.1)}">${bobrek(S, kx, ay, ks, false, 'paper', 'warn')}</g>`;
      if (vk > 0.05) {
        const mx = (ax + hx) / 2;
        s += grup(P(S, `M${mx - 40} ${ay - 40}l10 8 -8 6 10 8 -8 6 10 8`, 'none', 'warn', 2.5) + P(S, `M${mx + 30} ${ay - 40}l10 8 -8 6 10 8 -8 6 10 8`, 'none', 'warn', 2.5), vk)
          + S.rozet(mx, ay - 54, 'simpático / fármaco', { dolgu: 'warn-soft', renk: 'warn', w: d ? 140 : 128 });
      }
      if (map < 0.6) s += S.rozet(d ? ax + 70 : ax + 86, ust + 14, 'hipotansiyon', { dolgu: 'crit-soft', renk: 'crit', w: d ? 118 : 110 });
      s += S.t(ax + 22, alt - 4, 'Aorta', { c: 'k m' }) + S.t(kx, ay + 96 * ks, 'Riñón', { a: 'middle', c: 'k m' });
      /* perfüzyon göstergesi */
      const pr = rbf < 0.45 ? 'crit' : 'ok';
      if (d) {
        s += S.t(14, 462, 'Perfusión renal', { c: 'b k' }) + S.kutu(150, 450, 196, 18, { renk: 'muted', dolgu: 'paper', r: 9 })
          + S.kutu(150, 450, Math.max(18, 196 * rbf), 18, { renk: pr, dolgu: pr + '-soft', r: 9 });
      } else {
        s += S.kutu(574, 196, 24, 128, { renk: 'muted', dolgu: 'paper', r: 10 }) + S.kutu(574, 196 + 128 * (1 - rbf), 24, Math.max(20, 128 * rbf), { renk: pr, dolgu: pr + '-soft', r: 10 })
          + S.t(586, 344, 'Perfusión renal', { a: 'middle', c: 'k b' });
      }
      return s;
    },
    metin: (p, t) => {
      if (p.h === 'hidrat') return OK_().perfuzyon[3];
      const u = Math.min(t / 12, 0.999);
      return OK_().perfuzyon[u < 0.5 ? 0 : u < 0.7 ? 1 : 2];
    }
  });

  /* ---------- 6) Görüntüdeki darlık (GPT Image) ---------- */
  VIZ.kl11c_darlik = (el) => SEKIL.cizim(el, {
    baslik: 'Ateroma proximal en la arteria renal izquierda', giris: OK_().darlik[0],
    gorunumler: [{ ad: 'Riñón izq. de frente', resim: '../img/klinik/11c-renal-arter.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 285, y: 337, ad: 'Placa de ateroma proximal', metin: OK_().darlik[1] },
        { x: 554, y: 342, ad: 'Arteria renal distal', metin: OK_().darlik[2] },
        { x: 754, y: 303, ad: 'Riñón izq.', metin: OK_().darlik[3] }
      ]
    }]
  });

  /* ---------- 7) Revaskülarizasyon: anatomi + stent / baypas / izlem [ [K7 s. 1291–1292]] ---------- */
  function anatomi(S, sec, t) {
    let s = '';
    const stentli = sec === 'stent' || sec === 'postop';
    // dalak + çölyak dalları
    s += P(S, 'M332 28C372 16 394 50 386 84C380 106 352 110 340 98C354 82 352 52 332 28Z', 'clin-soft', 'clin', 2)
      + S.t(362, 126, 'Bazo', { a: 'middle', c: 'k m' });
    const splenik = 'M222 62C248 40 270 82 292 58S322 48 340 58';
    s += sec === 'splen' ? P(S, splenik, 'none', 'clin', 7, ';stroke-dasharray:5 5;opacity:.5') : boru(S, splenik, 'clin', 9);
    s += S.t(226, 30, 'Arteria esplénica', { c: 'k m' });
    s += boru(S, 'M214 64C196 42 160 52 116 46', 'clin', 9) + boru(S, 'M200 78L224 60', 'clin', 11);
    // aorta
    s += P(S, 'M181 8H219L216 322H184Z', 'clin-soft', 'clin', 2.2) + S.akis([ [200, 12], [200, 318]], t, { renk: 'clin', n: 6, hiz: 0.25 });
    // renal arterler ve böbrekler
    const rs = 0.78, [lhx, lhy] = hilus(330, 186, rs, false), [rhx, rhy] = hilus(70, 200, rs, true);
    const sol = `M216 170C250 170 280 182 ${lhx} ${lhy}`, sag = `M184 172C150 174 120 194 ${rhx} ${rhy}`;
    s += boru(S, sol, 'clin', 13) + boru(S, sag, 'clin', 13);
    s += bobrek(S, 330, 186, rs, false) + bobrek(S, 70, 200, rs, true);
    s += S.akis([ [218, 170], [262, 174], [lhx, lhy]], t, { renk: 'clin', n: stentli || sec !== 'stent' ? 4 : 2, hiz: 0.4, r: 3 })
      + S.akis([ [182, 172], [130, 186], [rhx, rhy]], t, { renk: 'clin', n: 4, hiz: 0.4, r: 3 });
    // darlık / stent
    if (!stentli) s += P(S, 'M222 164Q233 159 246 164Q234 169 222 164Z', 'warn-soft', 'warn', 1.6) + P(S, 'M222 176Q233 181 246 176Q234 171 222 176Z', 'warn-soft', 'warn', 1.6);
    else s += P(S, 'M222 164L226 176L230 164L234 176L238 164L242 176L246 164', 'none', 'accent', 1.8);
    if (sec === 'stent') s += P(S, 'M206 330V192Q206 172 224 170L256 172', 'none', 'ink', 2.4) + S.t(212, 300, 'Catéter', { c: 'k m' });
    if (sec === 'aorto' || sec === 'splen') {
      const greft = sec === 'aorto' ? 'M216 236C262 240 270 198 292 184' : 'M300 64C322 112 304 152 294 184';
      s += boru(S, greft, 'accent', 12) + S.t(sec === 'aorto' ? 258 : 322, sec === 'aorto' ? 246 : 130, 'Injerto', { c: 'k b', renk: 'accent' });
      if (sec === 'aorto') s += P(S, 'M228 222L210 236L228 250', 'none', 'ink', 3.5) + S.cizgi([ [228, 222], [262, 212]], { renk: 'ink', w: 3 }) + S.cizgi([ [228, 250], [262, 260]], { renk: 'ink', w: 3 })
        + S.t(268, 272, 'pinza aórtica', { c: 'k m' });
      [ [368, 140], [392, 196], [370, 244]].forEach(([x, y], k) => {
        const r = 7 + Math.sin(t * 2 + k) * 0.8;
        s += P(S, `M${x - r} ${y}H${x + r}M${x - r / 2} ${y - r * 0.87}L${x + r / 2} ${y + r * 0.87}M${x + r / 2} ${y - r * 0.87}L${x - r / 2} ${y + r * 0.87}`, 'none', 'basic', 2);
      });
    }
    return s + S.t(330, 262, 'Riñón izq.', { a: 'middle', c: 'k m' }) + S.t(70, 278, 'Riñón dcho.', { a: 'middle', c: 'k m' })
      + S.t(176, 316, 'Aorta', { a: 'end', c: 'k m' });
  }
  function stentPanel(S, x, y, w, h, t) {
    const yc = y + h * 0.42, x0 = x + 8, x1 = x + w - 8, e = Math.min(((t % 6) / 6) * 2.2, 1);
    const g = (xx) => { const z = (xx - (x0 + x1) / 2) / ((x1 - x0) * 0.18); return 26 - (26 - S.lerp(8, 22, e)) * Math.exp(-z * z); };
    const ust = [], alt = [];
    for (let k = 0; k <= 60; k++) { const xx = S.lerp(x0, x1, k / 60); ust.push([xx, yc - g(xx)]); alt.push([xx, yc + g(xx)]); }
    let s = S.kutu(x0, yc - 34, x1 - x0, 68, { renk: 'clin', dolgu: 'clin-soft', r: 4 });
    s += P(S, S.d(ust.concat(alt.slice().reverse())) + 'Z', 'paper', 'none', 0);
    s += P(S, S.d(ust.filter((q) => g(q[0]) < 25).concat([ [ust[30][0], yc - 26]])) + 'Z', 'warn-soft', 'warn', 1.2)
      + P(S, S.d(alt.filter((q) => g(q[0]) < 25).concat([ [alt[30][0], yc + 26]])) + 'Z', 'warn-soft', 'warn', 1.2);
    s += S.cizgi([ [x0, yc], [x1, yc]], { renk: 'ink', w: 1.6 });
    if (e < 1) s += `<ellipse cx="${S.f((x0 + x1) / 2)}" cy="${S.f(yc)}" rx="${S.f((x1 - x0) * 0.22)}" ry="${S.f(S.lerp(5, 20, e))}" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.5;opacity:.85"/>`;
    const sx0 = (x0 + x1) / 2 - (x1 - x0) * 0.24, sx1 = (x0 + x1) / 2 + (x1 - x0) * 0.24, adim = (sx1 - sx0) / 8, pts = [];
    for (let k = 0; k <= 8; k++) { const xx = sx0 + k * adim; pts.push([xx, yc + (k % 2 ? 1 : -1) * (g(xx) - 1)]); }
    s += S.cizgi(pts, { renk: 'accent', w: 2.2 }) + S.cizgi(pts.map(([a, b]) => [a, 2 * yc - b]), { renk: 'accent', w: 2.2 });
    s += S.akis([ [x0 + 4, yc - 8], [x1 - 4, yc - 8]], t, { renk: 'clin', n: e > 0.9 ? 5 : 2, hiz: 0.4, r: 3 });
    return s + S.t(x0, y + 12, 'El balón expande el stent (corte)', { c: 'k b' })
      + S.rozet(x + w / 2, y + h - 44, 'anestesia local', { dolgu: 'paper', renk: 'muted', w: 150 })
      + S.rozet(x + w / 2, y + h - 14, 'sedación consciente / profunda', { dolgu: 'paper', renk: 'muted', w: S.dar ? 220 : 196 });
  }
  function izPanel(S, x, y, w, h, t, sec) {
    const x0 = x + 8, x1 = x + w - 8, yb = y + h * 0.52, A = h * 0.3, pts = [];
    const ortalama = (u) => sec === 'postop' ? 0.62 + 0.3 * Math.exp(-u * 2.4) * Math.sin(u * 15) : sec === 'aorto' && u > 0.35 && u < 0.7 ? 0.82 : 0.62;
    for (let k = 0; k <= 160; k++) { const u = k / 160; const m = ortalama(u); pts.push([S.lerp(x0, x1, u), yb - A * (m - 0.3 + 0.35 * artDalga(u * 12 - t))]); }
    let s = S.kutu(x0, y + 22, x1 - x0, h * 0.5 + 6, { renk: 'line', dolgu: 'paper', r: 6 }) + S.cizgi(pts, { renk: 'clin', w: 2 });
    s += S.t(x0, y + 12, sec === 'postop' ? 'Curva de PA' : 'Presión intraarterial continua', { c: 'k b' });
    if (sec === 'aorto') s += S.cizgi([ [S.lerp(x0, x1, 0.35), y + 28], [S.lerp(x0, x1, 0.35), yb + 10]], { renk: 'muted', w: 1.2, kesik: true }) + S.t(S.lerp(x0, x1, 0.37), yb + 8, 'pinza', { c: 'k m' });
    if (sec === 'postop') s += S.t(x0 + 6, yb + 22, 'inicial: lábil', { c: 'k', renk: 'crit' }) + S.t(x1 - 6, yb + 22, 'al final: la hipertensión mejora', { a: 'end', c: 'k', renk: 'ok' });
    const roz = sec === 'postop' ? ['vigilancia hemodinámica estrecha', 'Muertes: mayoría asociada a IM'] : ['vía venosa de gran calibre', 'heparina: sangrado ↑', sec === 'aorto' ? 'frío local en el riñón' : 'la PVC suele ser útil'];
    const yy = y + h * 0.6 + 34;
    roz.forEach((r, k) => { s += S.rozet(x + w / 2, yy + k * 30, r, { dolgu: k === 0 ? 'accent-soft' : 'paper', renk: k === 0 ? 'accent' : 'muted', w: Math.min(w - 8, r.length * (S.dar ? 8.6 : 7.4) + 18) }); });
    return s;
  }
  VIZ.kl11c_fistul = (el) => SEKIL.cizim(el, {
    baslik: 'Elección del manguito y de la vía en el paciente con fístula',
    giris: 'Examine la anatomía y determine por qué debe medirse la presión arterial con el manguito en el brazo sin fístula. [[K7 s. 1284]]',
    gorunumler: [{
      ad: 'Comparación de ambos brazos', resim: '../img/klinik/11c-fistul-manson.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 724, y: 428, ad: 'Fístula arteriovenosa (muñeca)', metin: 'No se mide la presión con manguito en el brazo con fístula; hay riesgo de trombosis. [[K7 s. 1284]]' },
        { x: 698, y: 312, ad: 'Vena superficial dilatada', metin: 'Es la parte venosa visible de la fístula; en este brazo no se usa manguito de presión, porque hay riesgo de trombosis. [[K7 s. 1284]]' },
        { x: 318, y: 151, ad: 'Manguito (brazo sin fístula)', metin: 'El manguito de presión se coloca en el brazo sin fístula; en el brazo con fístula no se mide la presión con manguito. [[K7 s. 1284]]' },
        { x: 314, y: 474, ad: 'Catéter IV periférico', metin: 'En la hipertensión de difícil control puede requerirse la monitorización continua de la presión, invasiva o no invasiva. [[K7 s. 1284]]' }
      ]
    }]
  });

  VIZ.kl11c_girisim_res = (el) => SEKIL.cizim(el, {
    baslik: 'Colocación percutánea de un stent en la arteria renal izquierda',
    giris: 'Observe cómo el catéter guía se extiende por la aorta hasta el origen de la arteria renal izquierda y cómo el stent dilata el segmento proximal estenosado. [[K7 s. 1290–1291]]',
    gorunumler: [{
      ad: 'Corte anterior', resim: '../img/klinik/11c-renal-stent.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 512, y: 200, ad: 'Aorta abdominal', metin: 'Las arterias renales nacen de la aorta; aproximadamente dos tercios de las estenosis se deben a una placa de ateroma en la arteria renal proximal. [[K7 s. 1289]]' },
        { x: 496, y: 420, ad: 'Catéter guía', metin: 'La arteriografía renal establece el diagnóstico definitivo y, en pacientes seleccionados, abre la vía para una intervención percutánea en la misma sesión. [[K7 s. 1290–1291]]' },
        { x: 628, y: 286, ad: 'Balón', metin: 'La angioplastia percutánea con balón puede realizarse junto con el stent en la misma sesión en que se confirma el diagnóstico. [[K7 s. 1290]]' },
        { x: 584, y: 256, ad: 'Stent (sobre la placa)', metin: 'En la estenosis aislada de la arteria renal, el stent percutáneo puede colocarse con anestesia local y sedación consciente o profunda; la reestenosis estimada al año de la angioplastia es inferior al 15%. [[K7 s. 1290–1291]]' },
        { x: 825, y: 300, ad: 'Riñón izq.', metin: 'Tras la revascularización, la hipertensión de la mayoría de los pacientes se corrige o mejora de forma notable con el tiempo. [[K7 s. 1292]]' },
        { x: 355, y: 336, ad: 'Arteria renal derecha', metin: 'En la cirugía abierta, una hidratación abundante, un gasto cardiaco adecuado y una presión arterial suficiente protegen tanto el riñón afectado como el sano. [[K7 s. 1292]]' }
      ]
    }]
  });

  VIZ.kl11c_girisim = (el) => SEKIL.sahne(el, {
    baslik: 'Opciones de revascularización renal y seguimiento', vb: [640, 330], vbDar: [360, 560], hareket: true, sure: 6,
    secenek: { id: 'g', ad: 'Intervención', liste: [{ d: 'stent', ad: 'Stent percutáneo' }, { d: 'aorto', ad: 'Derivación aortorrenal' }, { d: 'splen', ad: 'Derivación esplenorrenal' }, { d: 'postop', ad: 'Postoperatorio' }] },
    ciz(S, t, p) {
      const d = S.dar;
      let s = grup(anatomi(S, p.g, t), 1, d ? 'scale(0.9)' : '');
      const [x, y, w, h] = d ? [10, 312, 340, 244] : [412, 12, 220, 306];
      s += p.g === 'stent' ? stentPanel(S, x, y, w, h, t) : izPanel(S, x, y, w, h, t, p.g);
      return s;
    },
    metin: (p) => OK_().girisim[{ stent: 0, aorto: 1, splen: 2, postop: 3 }[p.g]]
  });
})();
