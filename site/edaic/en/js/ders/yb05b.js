(function () {
  'use strict';
  const VIZ = window.VIZ;
  const O = () => (typeof YB05B_OKUMA !== 'undefined' ? YB05B_OKUMA : {});
  const ok = (k, i) => (O()[k] || [])[i] || '';

  /* ---------- ortak yardımcılar ---------- */
  const yum = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
  const tepe = (t, b, d, r = 0.1) => yum((t - b) / r) * (1 - yum((t - b - d) / r));
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w || 2};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"${o.ns ? ' vector-effect="non-scaling-stroke"' : ''}/>`;
  const R = (S, x, y, w, h, o = {}) => `<rect x="${S.f(x)}" y="${S.f(y)}" width="${S.f(Math.max(0, w))}" height="${S.f(Math.max(0, h))}" rx="${o.r ?? 4}" style="fill:${S.renk(o.dolgu || 'paper')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w || 1.4};opacity:${o.op ?? 1}${o.kesik ? ';stroke-dasharray:4 3' : ''}"/>`;
  const secim = (id, ad, adlar) => ({ id, ad, liste: adlar.map((a, i) => ({ d: String(i), ad: a })) });

  /* Monitör şeridi: zaman ekseninde bir ya da birkaç iz */
  function serit(S, o) {
    const X = (t) => o.x + ((t - o.t0) / (o.t1 - o.t0)) * o.w;
    const Y = (v) => o.y + o.h - ((S.clamp(v, o.v0, o.v1) - o.v0) / (o.v1 - o.v0)) * o.h;
    let s = '';
    (o.bantlar || []).forEach((b) => {
      const a = X(Math.max(b.t1, o.t0)), z = X(Math.min(b.t2, o.t1));
      s += R(S, a, o.y - 4, z - a, o.h + 8, { dolgu: b.renk || 'accent-soft', op: b.op ?? 0.65, r: 3 });
      if (b.ad) s += S.t((a + z) / 2, b.alt ? o.y + o.h - 6 : b.dis ? o.y - 10 : o.y + 12, b.ad, { a: 'middle', c: 'k b', renk: b.yrenk || 'ink' });
    });
    (o.isaret || []).forEach((v) => {
      s += P(S, `M${o.x} ${S.f(Y(v))}H${o.x + o.w}`, { renk: 'line', w: 1 }) + S.t(o.x - 6, Y(v) + 5, String(v), { a: 'end', c: 'k m' });
    });
    if (o.sifir != null) s += P(S, `M${o.x} ${S.f(Y(o.sifir))}H${o.x + o.w}`, { renk: 'muted', w: 1.2 });
    if (!o.eksenGizle) s += P(S, `M${o.x} ${o.y - 4}V${o.y + o.h + 4}`, { renk: 'ink', w: 1.6 });
    if (o.ad) s += S.t(o.x + 4, o.y - 9, o.ad, { c: 'b k' });
    (o.izler || []).forEach((iz) => {
      const a = Math.max(iz.a ?? o.t0, o.t0), b = Math.min(iz.b ?? o.t1, o.t1);
      if (b <= a) return;
      const n = iz.n || 240, pts = [];
      for (let k = 0; k <= n; k++) { const t = a + ((b - a) * k) / n; pts.push([X(t), Y(iz.f(t))]); }
      if (iz.dolgu) {
        const z = Y(o.sifir ?? o.v0);
        s += `<path d="${S.d(pts)}L${S.f(pts[pts.length - 1][0])} ${S.f(z)}L${S.f(pts[0][0])} ${S.f(z)}Z" style="fill:${S.renk(iz.dolgu)};opacity:.55"/>`;
      }
      s += S.cizgi(pts, { renk: iz.renk || 'accent', w: iz.w || 2.6, kesik: iz.kesik, soluk: iz.soluk });
    });
    return { s, X, Y };
  }
  const imlec = (S, x, y1, y2) => P(S, `M${S.f(x)} ${y1}V${y2}`, { renk: 'accent', w: 1.6, op: 0.8 });
  const nokta = (S, x, y, r = 'accent') => S.daire(x, y, 4.6, { dolgu: r, renk: 'paper', w: 1.6 });

  /* Akciğer: trakea, iki ana bronş, sağda üç / solda iki loba benzeyen gövde ve kalp çentiği */
  function akciger(S, cx, cy, sc, dol = 0, o = {}) {
    const sx = sc * (1 + 0.12 * dol), sy = sc * (1 + 0.07 * dol);
    const dolgu = o.sert ? 'clin-soft' : 'basic-soft', kenar = o.sert ? 'clin' : 'basic';
    const sag = 'M-12 -26C-22 -50 -48 -47 -58 -18C-68 10 -70 42 -64 58C-58 70 -38 68 -24 62C-14 56 -11 44 -11 28Z';
    const sol = 'M12 -26C22 -50 48 -47 58 -18C68 10 70 42 64 58C58 70 44 68 34 62C27 55 19 50 15 41C12 31 11 14 11 2Z';
    const dal = 'M-16 -22C-28 -6 -36 10 -42 30M-30 -2C-42 4 -50 12 -56 22M-38 20C-46 30 -50 42 -52 52M16 -22C28 -6 36 10 42 30M30 -2C42 4 50 12 56 22';
    const fis = 'M-52 6C-44 12 -36 14 -26 12M-60 34C-50 36 -36 30 -24 24M30 18C40 26 52 30 62 30';
    let s = `<g transform="translate(${S.f(cx)} ${S.f(cy)}) scale(${S.f(sx)} ${S.f(sy)})">`
      + P(S, sag, { dolgu, renk: kenar, w: o.sert ? 3 : 2, ns: 1 }) + P(S, sol, { dolgu, renk: kenar, w: o.sert ? 3 : 2, ns: 1 })
      + P(S, fis, { renk: kenar, w: 1, op: 0.5, ns: 1 }) + P(S, dal, { renk: kenar, w: 1.4, op: 0.55, ns: 1 }) + '</g>';
    const tr = `M0 -74L0 -34C-5 -28 -12 -24 -18 -18M0 -34C5 -28 12 -24 18 -18`;
    s += `<g transform="translate(${S.f(cx)} ${S.f(cy)}) scale(${S.f(sc)})">`
      + P(S, tr, { renk: 'muted', w: 10, ns: 0 }) + P(S, tr, { renk: 'paper', w: 6, ns: 0 });
    for (let k = 0; k < 5; k++) s += P(S, `M-5 ${-70 + k * 8}H5`, { renk: 'muted', w: 1.2 });
    s += '</g>';
    return s;
  }
  const trakeaYol = (cx, cy, sc) => [ [cx, cy - 74 * sc], [cx, cy - 36 * sc] ];

  /* Ventilatör gövdesi: kasa, ekran, düğmeler */
  function cihaz(S, x, y, w, h, ekran = '') {
    let s = R(S, x, y, w, h, { dolgu: 'paper', renk: 'muted', w: 1.8, r: 9 })
      + R(S, x + 8, y + 8, w * 0.56, h - 16, { dolgu: 'basic-soft', renk: 'basic', w: 1.2, r: 4 });
    s += S.daire(x + w * 0.76, y + h * 0.36, Math.min(7, h * 0.14), { dolgu: 'line', renk: 'muted', w: 1.2 })
      + S.daire(x + w * 0.76, y + h * 0.7, Math.min(5, h * 0.1), { dolgu: 'clin-soft', renk: 'clin', w: 1.2 });
    return s + ekran;
  }
  /* Halka halka hortum */
  function hortum(S, d, r, dolgu = 'basic-soft') {
    return P(S, d, { renk: 'muted', w: 2 * r + 2 }) + P(S, d, { renk: dolgu, w: 2 * r - 1 })
      + `<path d="${d}" style="fill:none;stroke:${S.renk('muted')};stroke-width:${S.f(2 * r - 1)};stroke-dasharray:1.6 6;opacity:.55"/>`;
  }

  /* ---------- 1) Maske resmi ---------- */
  VIZ.yb05b_maske = (el) => SEKIL.cizim(el, {
    baslik: 'Mask and iron lung', giris: 'Ventilation is delivered with positive pressure through a mask and with negative pressure in an iron lung. [[K7 s. 2519]]',
    gorunumler: [{ ad: 'Positive pressure', resim: '../img/yogun/05b-maske.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 325, y: 620, ad: 'Edge in contact with the face', metin: 'In non-invasive ventilation the mask must fit tightly on the face. [[K7 s. 2519]]' },
        { x: 360, y: 335, ad: 'Mask', metin: 'Intermittent positive pressure is applied to the upper airway through the mask. [[K7 s. 2519]]' },
        { x: 520, y: 440, ad: 'Connector elbow', metin: 'Connectors also add to inspiratory resistance; one aim of pressure support is to overcome this extra resistance. [[K7 s. 2530]]' },
        { x: 816, y: 467, ad: 'Circuit tubing', metin: 'The tubing of the breathing circuit can add to inspiratory resistance. [[K7 s. 2530]]' }
      ]
    }, { ad: 'Negative pressure', resim: '../img/yogun/05b-demir-akciger.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 452, y: 196, ad: 'Cylinder (tank)', metin: 'The iron lung creates negative pressure around the body. [[K7 s. 2519]]' },
        { x: 131, y: 172, ad: 'Neck seal', metin: 'The head stays outside the tank. Negative-pressure ventilation does not require tracheal intubation. [[K7 s. 2519]]' },
        { x: 319, y: 160, ad: 'Observation window', metin: 'The tank limits access to the patient. [[K7 s. 2519]]' },
        { x: 836, y: 397, ad: 'Bellows pump', metin: 'This method cannot overcome a marked rise in airway resistance or fall in compliance. [[K7 s. 2519]]' },
      ] }]
  });

  /* ---------- 2) Bir soluğun dört evresi: Paw + akım izi ve akciğer ---------- */
  const FZ = { tr: 0.6, cy: 1.8, nx: 4.6, T: 5.2 };
  const fzIns = (u) => 0.2 + 0.25 * yum(u / 0.08) + (0.5 * u) / 1.2;
  const fzP = (t) => {
    const dip = (a) => (t > a - 0.3 && t < a ? 0.09 * yum((t - (a - 0.3)) / 0.3) : 0);
    if (t < FZ.tr) return 0.2 - dip(FZ.tr);
    if (t < FZ.cy) return fzIns(t - FZ.tr);
    if (t < FZ.nx) return 0.2 + 0.75 * Math.exp(-(t - FZ.cy) / 0.07) - dip(FZ.nx);
    return fzIns(t - FZ.nx);
  };
  const fzF = (t) => {
    if (t < FZ.tr) return 0;
    if (t < FZ.cy) return 0.7 * yum((t - FZ.tr) / 0.06);
    if (t < FZ.nx) return -1.0 * Math.exp(-(t - FZ.cy) / 0.5) * yum((t - FZ.cy) / 0.05);
    return 0.7 * yum((t - FZ.nx) / 0.06);
  };
  const fzV = (t) => {
    if (t < FZ.tr) return 0;
    if (t < FZ.cy) return 0.7 * (t - FZ.tr);
    if (t < FZ.nx) return 0.84 * Math.exp(-(t - FZ.cy) / 0.5);
    return 0.7 * (t - FZ.nx);
  };
  const FB = [ [0.3, 0.72], [0.6, 1.8], [1.66, 1.94], [1.8, 4.6] ];
  VIZ.yb05b_faz = (el) => SEKIL.adim(el, {
    baslik: 'Phases of a breath', vb: [640, 312], vbDar: [360, 502], hareket: true, oto: false,
    ortak: (S, i, t) => {
      const d = S.dar, x = d ? 40 : 46, w = d ? 306 : 380;
      const [a, b] = FB[i], L = Math.max(1.4, (b - a) * 1.3), tc = a + (b - a) * ((t % L) / L);
      const bant = [{ t1: a, t2: b, renk: 'accent-soft', op: 0.75 }];
      const p = serit(S, { x, w, y: 42, h: d ? 78 : 88, t0: 0, t1: FZ.T, v0: 0, v1: 1.1, ad: 'Airway pressure (Paw)', bantlar: bant,
        izler: [{ f: fzP, renk: 'accent', w: 2.8 }] });
      const fy = d ? 152 : 166, fh = d ? 86 : 96;
      const q = serit(S, { x, w, y: fy, h: fh, t0: 0, t1: FZ.T, v0: -1.1, v1: 0.9, sifir: 0, ad: 'Flow (V̇): + in, − out', bantlar: bant,
        izler: [{ f: (z) => Math.max(0, fzF(z)), renk: 'basic', dolgu: 'basic-soft', w: 0.01 }, { f: (z) => Math.min(0, fzF(z)), renk: 'clin', dolgu: 'clin-soft', w: 0.01 }, { f: fzF, renk: 'basic', w: 2.6 }] });
      let s = p.s + q.s + imlec(S, p.X(tc), 34, fy + fh + 6) + nokta(S, p.X(tc), p.Y(fzP(tc))) + nokta(S, q.X(tc), q.Y(fzF(tc)), 'basic');
      const lab = (x0, y0, yazi, r = 'ink', an) => S.t(x0, y0, yazi, { c: 'b k', renk: r, a: an });
      if (i === 0) s += S.ok([ [p.X(0.18), p.Y(0.73)], [p.X(0.53), p.Y(0.14)] ], { renk: 'crit', w: 2 });
      const etiket = ['Patient effort', 'Flow constant', 'Cycling criterion', 'Passive expiration'][i];
      s += lab(p.X(3.14), p.Y(0.72), etiket, ['crit', 'basic', 'crit', 'clin'][i], 'middle');
      if (i === 1) s += lab(p.X(3.14), p.Y(0.44), 'Pressure rises', 'accent', 'middle');
      s += S.t(x + w, fy + fh + 26, 'time →', { a: 'end', c: 'k m' });
      /* sağda / altta: cihaz–tüp–akciğer */
      const dol = fzV(tc) / 0.84, f = fzF(tc);
      const cx = d ? 250 : 552, cy = d ? 414 : 214, sc = d ? 0.86 : 0.95;
      const vx = d ? 26 : 462, vy = d ? 300 : 24, vw = d ? 128 : 150, vh = d ? 52 : 50;
      s += cihaz(S, vx, vy, vw, vh, S.cizgi([ [vx + 14, vy + vh - 14], [vx + 26, vy + vh - 14], [vx + 32, vy + 18], [vx + 52, vy + 22], [vx + 56, vy + vh - 14], [vx + vw * 0.56, vy + vh - 14] ], { renk: 'basic', w: 1.6 }));
      const tp = d ? `M${vx + vw} ${vy + vh / 2}C${cx} ${vy + vh / 2} ${cx} ${vy + vh / 2} ${cx} ${S.f(cy - 74 * sc)}` : `M${vx + vw / 2} ${vy + vh}C${vx + vw / 2} ${vy + vh + 30} ${cx} ${vy + vh + 20} ${cx} ${S.f(cy - 74 * sc)}`;
      s += hortum(S, tp, 5) + akciger(S, cx, cy, sc, dol);
      if (Math.abs(f) > 0.08) s += S.akis(trakeaYol(cx, cy, sc), t, { renk: f > 0 ? 'basic' : 'clin', n: 3, hiz: 0.9, ters: f < 0, r: 3.4 });
      s += S.t(cx, cy + 89 * sc, f > 0.08 ? 'gas in' : f < -0.08 ? 'gas out' : 'no flow', { a: 'middle', c: 'b k', renk: f > 0.08 ? 'basic' : f < -0.08 ? 'clin' : 'muted' });
      return s;
    },
    adimlar: ['Trigger', 'Inspiration', 'Cycling', 'Expiration'].map((ad, i) => ({ ad, metin: ok('faz', i) }))
  });

  /* ---------- 3) Tetikleme ve eşzamanlama pencereleri (Şekil 58–1 konusu) ---------- */
  const PEN = [
    { nef: [{ b: 0.4, d: 1.3, z: 1 }, { b: 3.5, d: 1.3, z: 1 }], emek: [{ e: 3.25 }],
      bant: [{ t1: 1.7, t2: 2.7, renk: 'line', ad: 'refractory', alt: 1 }, { t1: 4.8, t2: 5.8, renk: 'line', ad: 'refractory', alt: 1 }, { t1: 2.7, t2: 3.5, ad: 'triggering', yrenk: 'accent' }, { t1: 5.8, t2: 8, ad: 'triggering', yrenk: 'accent' }],
      plan: { t: 5.4, ad: 'scheduled breath' } },
    { nef: [{ b: 0.4, d: 1.3, z: 1 }, { b: 2.6, d: 0.9, z: 0 }, { b: 4.8, d: 1.3, z: 1 }], emek: [{ e: 2.4, u: 0.55 }, { e: 4.55 }],
      bant: [{ t1: 4.3, t2: 4.8, ad: 'synchronisation', yrenk: 'accent' }], plan: { t: 5.4, ad: 'scheduled breath' } },
    { nef: [{ b: 0.4, d: 1.3, z: 1 }, { b: 3.9, d: 1.3, z: 1 }], emek: [{ e: 3.7, son: 5.15 }],
      bant: [{ t1: 4.95, t2: 5.6, ad: 'synchronisation', yrenk: 'accent' }], plan: { t: 5.5, ad: 'scheduled end' } }
  ];
  VIZ.yb05b_pencere = (el) => SEKIL.sahne(el, {
    baslik: 'Trigger and synchronisation windows', vb: [640, 300], vbDar: [360, 318], hareket: true, sure: 8,
    secenek: secim('dal', 'Window', ['Trigger (CMV)', 'Synchronised start (IMV)', 'Synchronised end']),
    ciz: (S, t, p) => {
      const c = PEN[+p.dal], d = S.dar, x = d ? 34 : 50, w = d ? 314 : 570, tc = Math.min(8, t);
      const paw = (z) => 0.12 + c.nef.reduce((a, n) => a + (n.z ? 0.78 : 0.24) * tepe(z, n.b, n.d, n.z ? 0.12 : 0.16), 0);
      const mus = (z) => -c.emek.reduce((a, m) => a + (m.u || 1) * yum((z - m.e) / 0.3) * (1 - yum((z - (m.son || m.e + 0.55)) / 0.45)), 0);
      const py = 70, ph = d ? 72 : 80, sy = d ? 196 : 200, sh = d ? 70 : 64;
      const A = serit(S, { x, w, y: py, h: ph, t0: 0, t1: 8, v0: 0, v1: 1, bantlar: c.bant.filter((b) => !b.alt).map(b => ({ ...b, dis: true })),
        izler: [{ f: paw, renk: 'accent', soluk: true }, { f: paw, b: tc, renk: 'accent', w: 2.8 }] });
      const B = serit(S, { x, w, y: sy, h: sh, t0: 0, t1: 8, v0: -1.2, v1: 0.15, sifir: 0, ad: 'Patient signal (muscle effort)', bantlar: c.bant.filter((b) => b.alt),
        izler: [{ f: mus, renk: 'crit', soluk: true }, { f: mus, b: tc, renk: 'crit', w: 2.6 }] });
      let s = A.s + B.s + S.t(x, 22, 'Airway pressure', { c: 'b k' });
      s += P(S, `M${S.f(A.X(c.plan.t))} ${py - 2}V${py + ph + 2}`, { renk: 'muted', w: 1.4, kesik: true }) + S.t(A.X(c.plan.t) + 4, py + ph + 18, c.plan.ad, { c: 'k m' });
      c.nef.forEach((n, k) => {
        const xb = A.X(n.b + n.d / 2);
        s += S.t(xb, A.Y(n.z ? 0.45 : 0.18) + 5, n.z ? 'Z' : 'S', { a: 'middle', c: 'b k', renk: n.z ? 'clin' : 'basic' });
        const em = c.emek.find((m) => Math.abs(m.e + 0.2 - n.b) < 0.35);
        if (em && tc > n.b) s += S.ok([ [A.X(n.b), sy + 4], [A.X(n.b), py + ph + 4] ], { renk: 'crit', w: 1.8, kesik: true });
        if (c.plan.ad === 'scheduled end' && k === 1 && tc > n.b + n.d) s += S.ok([ [A.X(5.2), sy - 2], [A.X(5.2), A.Y(0.5)] ], { renk: 'crit', w: 1.8, kesik: true });
      });
      s += imlec(S, A.X(tc), py - 6, sy + sh + 6);
      s += S.t(x + w, sy + sh + 24, 'time →', { a: 'end', c: 'k m' })
        + S.t(x, sy + sh + 24, 'Z: mandatory · S: spontaneous', { c: 'k m' });
      return s;
    },
    metin: (p) => ok('pencere', +p.dal) + ' The refractory period and window durations are schematic. [[K7 s. 2522]]'
  });

  /* ---------- 4) Devre kompliyansı: devrede kalan hacim ---------- */
  VIZ.yb05b_kayip_res = (el) => SEKIL.cizim(el, {
    baslik: 'Ventilator circuit and the position of the spirometer', giris: ok('kayip_res', 0),
    gorunumler: [{ ad: 'Ventilator circuit', resim: '../img/yogun/05b-devre.webp', en: 1024, boy: 577,
      noktalar: [
        { x: 131, y: 110, ad: 'Ventilator body', metin: 'Part of the set tidal volume stays in the circuit during inspiration. [[K7 s. 2522]]' },
        { x: 539, y: 222, ad: 'Inspiratory limb', metin: 'The circuit expands as inspiratory pressure rises. [[K7 s. 2522]]' },
        { x: 412, y: 217, ad: 'Humidifier', metin: 'The humidifier adds to inspiratory resistance. [[K7 s. 2530]]' },
        { x: 173, y: 299, ad: 'Expiratory limb and valve', metin: 'Because the circuit expands, the spirometer should be placed at the tracheal tube, not at the expiratory valve. [[K7 s. 2522]]' },
        { x: 697, y: 274, ad: 'Y-piece', metin: 'The two limbs join here. Circuit connections add resistance to flow. [[K7 s. 2530]]' },
        { x: 785, y: 274, ad: 'Flow sensor (spirometer)', metin: 'To measure the expiratory tidal volume accurately, the spirometer is placed at the end where the tracheal tube connects to the circuit. [[K7 s. 2522]]' },
        { x: 975, y: 357, ad: 'Tracheal tube and cuff', metin: 'The tracheal tube adds to inspiratory resistance. [[K7 s. 2530]]' }
      ] }]
  });

  VIZ.yb05b_kayip = (el) => SEKIL.sahne(el, {
    baslik: 'Circuit expansion and the volume retained in the circuit', vb: [640, 300], vbDar: [360, 330], hareket: true, sure: 4,
    param: [{ id: 'c', ad: 'Circuit compliance', min: 3, max: 5, adim: 1, deger: 3, birim: 'mL/cmH₂O' }],
    secenek: secim('sp', 'Spirometer', ['At the tracheal tube', 'At the expiratory valve']),
    ciz: (S, t, p) => {
      const d = S.dar, u = t % 4;
      const pr = u < 1.6 ? yum(u / 1.6) : u < 2.8 ? 1 : 1 - yum((u - 2.8) / 1.0), pa = 30 * pr;
      const vx = d ? 12 : 24, vy = 40, vw = d ? 84 : 118, vh = d ? 150 : 160;
      const ix = vx + vw, iy = vy + 42, ex = vx + vw, ey = vy + vh - 40;
      const Yx = d ? 222 : 400, Yy = vy + vh / 2;
      const r = 6 + (pa / 30) * (p.c / 5) * 4.5;
      const doluluk = pr > 0.02 ? 'accent-soft' : 'basic-soft';
      let s = cihaz(S, vx, vy, vw, vh,
        S.t(vx + 8 + vw * 0.28, vy + 44, 'Paw', { a: 'middle', c: 'k m' }) + S.t(vx + 8 + vw * 0.28, vy + 72, String(Math.round(pa)), { a: 'middle', c: 'b' }) + S.t(vx + 8 + vw * 0.28, vy + 92, 'cmH₂O', { a: 'middle', c: 'k m' }));
      const ins = `M${ix} ${iy}C${ix + 70} ${iy} ${Yx - 70} ${Yy - 24} ${Yx - 10} ${Yy - 6}`;
      const eks = `M${ex} ${ey}C${ex + 70} ${ey} ${Yx - 70} ${Yy + 24} ${Yx - 10} ${Yy + 6}`;
      s += hortum(S, ins, r, doluluk) + hortum(S, eks, r, doluluk);
      /* ekspirasyon valfi (kubbe) */
      s += P(S, `M${ex - 2} ${ey + 14}C${ex + 2} ${ey + 34} ${ex + 26} ${ey + 34} ${ex + 30} ${ey + 14}Z`, { dolgu: 'line', renk: 'muted', w: 1.4 });
      /* Y parça ve trakeal tüp */
      s += P(S, `M${Yx - 12} ${Yy - 12}L${Yx + 6} ${Yy - 6}L${Yx + 6} ${Yy + 6}L${Yx - 12} ${Yy + 12}Z`, { dolgu: 'paper', renk: 'muted', w: 1.6 });
      const lx = d ? 306 : 548, ly = d ? 180 : 178, sc = d ? 0.7 : 0.95;
      const tup = `M${Yx + 6} ${Yy}C${Yx + 40} ${Yy} ${lx} ${Yy - 20} ${lx} ${S.f(ly - 74 * sc + 6)}`;
      s += P(S, tup, { renk: 'clin', w: 7 }) + P(S, tup, { renk: 'clin-soft', w: 3.5 });
      s += akciger(S, lx, ly, sc, pr * 0.8);
      /* spirometre */
      const tupte = p.sp === '0';
      const spx = tupte ? Yx + 26 : ex + 14, spy = tupte ? Yy - 1 : ey + 44;
      s += R(S, spx - 11, spy - 9, 22, 18, { dolgu: tupte ? 'ok-soft' : 'warn-soft', renk: tupte ? 'ok' : 'warn', w: 2, r: 4 })
        + P(S, `M${spx - 5} ${spy - 6}V${spy + 6}M${spx} ${spy - 6}V${spy + 6}M${spx + 5} ${spy - 6}V${spy + 6}`, { renk: tupte ? 'ok' : 'warn', w: 1.2 });
      s += S.t(spx, tupte ? spy - 16 : spy + 26, 'spirometer', { a: 'middle', c: 'b k', renk: tupte ? 'ok' : 'warn' });
      if (!d) s += S.t(ix + 8, iy - r - 8, 'inspiratory limb', { c: 'k m' }) + S.t(ex + 36, ey + r + 28, 'expiratory valve', { c: 'k m' });
      /* devrede kalan hacim çubuğu */
      const bx = d ? 30 : 60, bw = d ? 300 : 520, by = d ? 262 : 252, kal = p.c * pa;
      s += S.t(bx, by - 10, d ? 'Loss = compliance × pressure' : 'Volume retained in the circuit = circuit compliance × pressure', { c: 'b k' })
        + R(S, bx, by, bw, 18, { dolgu: 'paper', renk: 'line', r: 4 }) + R(S, bx, by, (bw * kal) / 150, 18, { dolgu: 'accent-soft', renk: 'accent', r: 4 });
      [0, 90, 150].forEach((v) => { s += P(S, `M${S.f(bx + (bw * v) / 150)} ${by + 18}v6`, { renk: 'muted', w: 1.2 }) + S.t(bx + (bw * v) / 150, by + 40, v + ' mL', { a: v ? (v === 150 ? 'end' : 'middle') : 'start', c: 'k m' }); });
      s += S.t(bx + (bw * kal) / 150 + (kal > 110 ? -6 : 6), by + 14, Math.round(kal) + ' mL', { c: 'b k', a: kal > 110 ? 'end' : 'start', renk: 'accent' });
      return s;
    },
    metin: (p) => `With a circuit compliance of ${p.c} mL/cmH₂O, the volume retained in the circuit at a pressure of 30 cmH₂O is 30 × ${p.c} = ${30 * p.c} mL. [[K7 s. 2522]] `
      + (p.sp === '0' ? 'To measure the exhaled Vᴛ accurately, the spirometer should be at the tracheal tube, not at the expiratory valve. [[K7 s. 2522]]'
        : 'Circuit expansion affects measurements taken at the expiratory valve. For an accurate measurement, the book specifies placement at the tracheal tube. [[K7 s. 2522]]')
  });

  /* ---------- 5) Basınç çevrimi: kaçak, direnç, kompliyans ---------- */
  const BC = [
    { R: 10, C: 0.04, k: 0 }, { R: 10, C: 0.04, k: 0.025 }, { R: 35, C: 0.04, k: 0 }, { R: 10, C: 0.015, k: 0 }
  ];
  const bcSim = (() => {
    const cache = {};
    return (i) => {
      if (cache[i]) return cache[i];
      const m = BC[i], F = 0.5, dt = 0.005, T = 2.4, esik = 25;
      let V = 0, tc = null, Pc = 0, Vc = 0; const iz = [];
      for (let t = 0; t <= T + 1e-9; t += dt) {
        let Pp, VV;
        if (tc == null) {
          Pp = (5 + m.R * F * yum(t / 0.05) + V / m.C) / (1 + m.R * m.k);
          VV = V; V += Math.max(0, F - m.k * Pp) * dt;
          if (Pp >= esik) { tc = t; Pc = Pp; Vc = V; }
        } else {
          Pp = 5 + (Pc - 5) * Math.exp(-(t - tc) / 0.06); VV = Vc * Math.exp(-(t - tc) / (m.R * m.C));
        }
        iz.push([t, Pp, VV]);
      }
      return (cache[i] = { iz, tc, Vc: tc == null ? V : Vc, dt });
    };
  })();
  const bcAl = (sim, t, k) => sim.iz[Math.max(0, Math.min(sim.iz.length - 1, Math.round(t / sim.dt)))][k];
  VIZ.yb05b_basinc = (el) => SEKIL.sahne(el, {
    baslik: 'Pressure cycling and circuit conditions', vb: [640, 300], vbDar: [360, 486], hareket: true, sure: 3,
    secenek: secim('dal', 'Circuit condition', ['Baseline', 'Large leak', 'Increased resistance', 'Reduced compliance']),
    ciz: (S, t, p) => {
      const i = +p.dal, sim = bcSim(i), nor = bcSim(0), d = S.dar, x = d ? 40 : 50, w = d ? 306 : 380, tc = Math.min(2.4, t);
      const A = serit(S, { x, w, y: 40, h: d ? 86 : 96, t0: 0, t1: 2.4, v0: 0, v1: 30, ad: 'Airway pressure',
        izler: [{ f: (z) => bcAl(nor, z, 1), renk: 'muted', soluk: true }, { f: (z) => bcAl(sim, z, 1), renk: 'accent', w: 2.8 }] });
      const vy = d ? 160 : 172, vh = d ? 74 : 84;
      const B = serit(S, { x, w, y: vy, h: vh, t0: 0, t1: 2.4, v0: 0, v1: 0.7, sifir: 0, ad: 'Delivered volume',
        izler: [{ f: (z) => bcAl(nor, z, 2), renk: 'muted', soluk: true }, { f: (z) => bcAl(sim, z, 2), renk: 'basic', dolgu: 'basic-soft', w: 2.6 }] });
      let s = A.s + B.s + P(S, `M${x} ${S.f(A.Y(25))}H${x + w}`, { renk: 'crit', w: 1.6, kesik: true }) + S.t(x + w, A.Y(25) - 6, 'pressure threshold', { a: 'end', c: 'b k', renk: 'crit' });
      if (sim.tc != null) s += P(S, `M${S.f(A.X(sim.tc))} 34V${vy + vh + 4}`, { renk: 'crit', w: 1.4, kesik: true }) + S.t(Math.min(A.X(sim.tc), x + 102), vy + vh + 23, 'cycling', { c: 'b k', renk: 'crit' });
      else s += S.t(x + w - 55, vy - 9, 'no cycling', { a: 'middle', c: 'b k', renk: 'crit' });
      s += imlec(S, A.X(tc), 34, vy + vh + 4) + nokta(S, A.X(tc), A.Y(bcAl(sim, tc, 1))) + nokta(S, B.X(tc), B.Y(bcAl(sim, tc, 2)), 'basic');
      s += S.t(x + w, vy + vh + 24, 'time → · grey: baseline', { a: 'end', c: 'k m' });
      /* devre ve akciğer çizimi */
      const cx = d ? 120 : 545, cy = d ? 400 : 178, sc = d ? 0.78 : 0.9, top = cy - 74 * sc;
      const ins = tc < (sim.tc ?? 9);
      const kink = i === 2, tupD = kink ? `M${cx} ${S.f(top - 66)}L${cx} ${S.f(top - 40)}C${cx + 26} ${S.f(top - 34)} ${cx - 26} ${S.f(top - 24)} ${cx} ${S.f(top - 16)}L${cx} ${S.f(top)}` : `M${cx} ${S.f(top - 66)}L${cx} ${S.f(top)}`;
      s += P(S, tupD, { renk: 'clin', w: 8 }) + P(S, tupD, { renk: 'clin-soft', w: 4 });
      s += akciger(S, cx, cy, i === 3 ? sc * 0.86 : sc, Math.min(1, bcAl(sim, tc, 2) / 0.6), { sert: i === 3 });
      s += P(S, `M${cx - 9} ${S.f(top + 12)}h18`, { renk: i === 1 ? 'warn' : 'clin', w: 5 });
      if (ins) s += S.akis([ [cx, top - 64], [cx, top + 6] ], t, { renk: 'basic', n: 3, hiz: kink ? 0.35 : 0.9, r: 3.4 });
      if (i === 1 && ins) s += S.akis([ [cx + 10, top + 12], [cx + 46, top + 2] ], t, { renk: 'warn', n: 3, hiz: 1.2, r: 3 }) + S.akis([ [cx - 10, top + 12], [cx - 46, top + 2] ], t, { renk: 'warn', n: 3, hiz: 1.2, r: 3 });
      const etiket = ['baseline circuit', 'leak: gas escapes', 'kinked tube: resistance ↑', 'stiff lung: compliance ↓'][i];
      const vtOran = sim.Vc / nor.Vc;
      s += S.t(d ? 250 : cx, d ? 330 : 30, etiket, { a: 'middle', c: 'b k', renk: i ? 'crit' : 'ink' });
      const gx = d ? 214 : 470, gy = d ? 372 : 270, gw = d ? 124 : 150;
      s += S.t(gx, gy - 8, 'Vᴛ (grey: baseline)', { c: 'k m' }) + R(S, gx, gy, gw, 12, { dolgu: 'line', r: 3 })
        + R(S, gx, gy, gw * Math.min(1, vtOran), 12, { dolgu: 'basic', r: 3 });
      return s;
    },
    metin: (p) => (+p.dal === 3 ? 'When lung compliance falls, pressure reaches the threshold earlier; cycling occurs early and the delivered Vᴛ decreases. [[K7 s. 2522]]' : ok('basinc', Math.min(2, +p.dal)))
      + ' The curves are schematic. [[K7 s. 2522]]'
  });

  /* ---------- karar ağacı yardımcısı (Şekil 58–2 ve 58–3 konusu) ---------- */
  function karo(S, cx, cy, w, h, yazi, on) {
    return P(S, `M${cx} ${cy - h / 2}L${cx + w / 2} ${cy}L${cx} ${cy + h / 2}L${cx - w / 2} ${cy}Z`, { dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'muted', w: on ? 2.2 : 1.4 })
      + S.t(cx, cy + 5 - (yazi.length - 1) * 8.5, yazi, { a: 'middle', c: 'k b', lh: 17 });
  }
  // İlk iki dal sağda, son dal altta biter. İzler seçili örneğe aittir.
  function karar(S, dizi, i, u) {
    const dal = dizi ? [2, 1, 0][i] : [0, 1, 1, 2][i];
    const sorular = dizi
      ? [ ['Spontaneous breaths', 'possible?'], ['Mandatory breaths', 'as well?'] ]
      : [ ['Vᴛ and flow', 'preset?'], ['Pressure preset', 'or proportional', 'to effort?'] ];
    const ad = dizi ? ['CMV', 'IMV', 'CSV'] : ['Volume', 'Pressure', 'Time'];
    const ilk = dizi ? 'No' : 'Yes', devam = dizi ? 'Yes' : 'No';
    const yol = (pts, on, x, y, etiket) => {
      const renk = on ? 'accent' : 'muted';
      return S.ok(pts, { renk, w: on ? 3 : 1.4, kesik: !on })
        + S.t(x, y, etiket, { a: 'middle', c: 'k b', renk });
    };
    const sonuc = (x, y, j) => S.t(x, y, ad[j], { a: 'middle', c: 'b', renk: dal === j ? 'accent' : 'muted' })
      + (dal === j ? S.cizgi([ [x - 30, y + 7], [x + 30, y + 7] ], { renk: 'accent', w: 3 }) : '');
    let s = karo(S, 108, 60, 208, 110, sorular[0], true)
      + yol([ [212, 60], [277, 60] ], dal === 0, 245, 49, ilk) + sonuc(317, 65, 0)
      + yol([ [108, 115], [108, 157] ], dal !== 0, 144, 141, devam)
      + karo(S, 108, 224, 208, 132, sorular[1], dal !== 0)
      + yol([ [212, 224], [277, 224] ], dal === 1, 245, 213, 'Yes') + sonuc(317, 229, 1)
      + yol([ [108, 290], [108, 328] ], dal === 2, 144, 314, 'No') + sonuc(108, 348, 2);
    const x = S.dar ? 16 : 386, w = S.w - x - 16, y = S.dar ? 394 : 44;
    const orta = (dy, label) => S.t(x + w / 2, y + dy, label, { a: 'middle', c: 'b' });
    s += orta(0, ad[dal] + (dizi ? ' · breath sequence' : ' control'));
    if (dizi) {
      const zor = 'Mandatory', spo = 'Spontaneous';
      const secili = Math.min(3, Math.floor(u * 4));
      s += S.t(x+w/2-9, y+30, zor[0]+' · '+zor, {a:'end',c:'b k',renk:'clin'})
        + S.t(x+w/2+9, y+30, spo[0]+' · '+spo, {c:'b k',renk:'basic'});
      const A = serit(S, { x, w, y: y + 95, h: 110, t0: 0, t1: 4, v0: 0, v1: 1, sifir: 0, ad: 'Volume' });
      s += A.s;
      for (let k = 0; k < 4; k++) {
        const z = dal === 0 || (dal === 1 && k % 2 === 0), renk = z ? 'clin' : 'basic';
        const tepeH = z ? 0.87 : [0.55, 0.42, 0.72, 0.62][k];
        const hacim = v => tepeH * (v < 0.38 ? (z ? v / 0.38 : yum(v / 0.38))
          : (Math.exp(-(v - 0.38) * 6) - Math.exp(-3.72)) / (1 - Math.exp(-3.72)));
        if(k) s += P(S, `M${A.X(k)} ${y+95}v110`, {renk:'line',kesik:true,w:1});
        const soluk = serit(S, { x: A.X(k), w: w / 4, y: y + 95, h: 110, t0: 0, t1: 1, v0: 0, v1: 1, eksenGizle:true,
          izler: [{ renk, dolgu: renk + '-soft', n: 100, f: hacim }] });
        s += soluk.s;
        const cx = A.X(k+.5);
        if (k === secili) {
          const sx = A.X(u*4);
          s += imlec(S,sx,y+92,y+205) + nokta(S,sx,A.Y(hacim(u*4-k)))
            + S.kutu(cx-16,y+211,32,25,{dolgu:renk+'-soft',renk,r:10});
        }
        s += S.t(cx,y+229,z?zor[0]:spo[0],{a:'middle',c:'b',renk});
      }
    } else {
      s += orta(29, 'P = E × V + R × V̇');
      const caba = u => Math.pow(Math.sin(Math.PI * u), 2);
      const darbe = u => tepe((u * 7) % 1, 0, 0.35, 0.13);
      const izler = [
        [ ['Flow', () => 0.8], ['Volume', u => u] ],
        [ ['Pressure', () => 0.92], ['Flow', u => Math.exp(-3 * u)] ],
        [ ['Patient effort', caba], ['Pressure support', caba] ],
        [ ['Pressure pulses', darbe] ]
      ][i];
      izler.forEach(([ad, f], j) => {
        const renk = j ? 'clin' : 'basic';
        const top = y+75+94*j, h = i === 3 ? 151 : 57;
        const deger = v => f(v)*yum(v/0.02);
        const iz = serit(S, { x, w, y:top, h,
          t0: 0, t1: 1, v0: 0, v1: 1.1, sifir: 0, ad,
          izler: [{ f: deger, renk, dolgu: renk + '-soft' }] });
        s += iz.s + imlec(S,iz.X(u),top,top+h) + nokta(S,iz.X(u),iz.Y(deger(u)));
      });
    }
    return s + S.t(x + w, y + 260, dizi ? 'Time → · schematic' : 'Inspiration → · schematic', { a: 'end', c: 'k m' });
  }

  // Eşzamanlı izleri aynı zaman noktasında okumak için ortak imleç.
  function izAgaci(el, dizi, baslik, adimlar) {
    return SEKIL.sahne(el, {
      baslik, vb:[680,370], vbDar:[360,670],
      secenek:secim('tip',baslik,adimlar.map(a=>a.ad)),
      param:[{id:'konum',ad:'Time position',min:0,max:100,adim:1,deger:dizi?34:45,birim:'%'}],
      ciz:(S,t,p)=>karar(S,dizi,+p.tip,p.konum/100),
      metin:p=>adimlar[+p.tip].metin
    });
  }
  VIZ.yb05b_kontrol = (el) => izAgaci(el, false,
    'Decision tree for identifying the control variable', [
      { ad: 'Volume preset', metin: ok('kontrol', 0) + ' Examples: volume assist-control and volume SIMV. [[K7 s. 2524]]' },
      { ad: 'Pressure preset', metin: ok('kontrol', 1) + ' Examples: CPAP, pressure support, pressure-regulated volume control. [[K7 s. 2524]]' },
      { ad: 'Proportional to effort', metin: 'Pressure that varies in proportion to effort is also pressure control: automatic tube compensation, proportional assist ventilation, neurally adjusted ventilatory assist. [[K7 s. 2524]]' },
      { ad: 'None of these', metin: ok('kontrol', 2) + ' Example: intrapulmonary percussive ventilation. [[K7 s. 2524]]' }
    ]);

  /* ---------- 7) Soluk dizisi (Şekil 58–3 konusu) ---------- */
  VIZ.yb05b_dizi = (el) => izAgaci(el, true,
    'Decision tree for identifying the breath sequence', [
      { ad: 'CSV', metin: ok('dizi', 0) + ' Example: pressure support ventilation (PC-CSV). [[K7 s. 2529–2530]]' },
      { ad: 'IMV', metin: ok('dizi', 1) + ' Examples: SIMV [[K7 s. 2527]] and APRV (generally PC-IMV). [[K7 s. 2531]]' },
      { ad: 'CMV', metin: ok('dizi', 2) + ' Example: assist-control (VC-CMV). [[K7 s. 2529]]' }
    ]);

  /* ---------- 8) IMV: zorunlu hız ve işin paylaşılması ---------- */
  VIZ.yb05b_imv = (el) => SEKIL.sahne(el, {
    baslik: 'Mandatory rate and mechanical support', vb: [640, 300], vbDar: [360, 330], hareket: true, sure: 30,
    secenek: secim('h', 'Patient', ['Strong', 'Tired / weak']),
    param: [{ id: 'r', ad: 'Mandatory rate', min: 1, max: 12, adim: 1, deger: 10, birim: 'breaths/min' }],
    ciz: (S, t, p) => {
      const d = S.dar, x = d ? 36 : 50, w = d ? 312 : 570, gerek = 12, Vs = p.h === '0' ? 0.5 : 0.2;
      const hasta = Math.min(gerek - p.r, 30 * Vs), nS = Math.round(Math.max(0, hasta) / Vs);
      const M = p.r / 2, N = Math.max(1, Math.round(M + nS / 2)), Mi = Math.round(M);
      const zor = new Set(); for (let k = 0; k < Mi; k++) zor.add(Math.floor((k * N) / Mi));
      const nef = Array.from({ length: N }, (_, k) => ({ b: 0.5 + (k * 30) / N, z: zor.has(k) }));
      const A = serit(S, { x, w, y: 46, h: d ? 110 : 120, t0: 0, t1: 30, v0: 0, v1: 1, sifir: 0, ad: 'Volume of each breath (schematic)' });
      let s = A.s;
      nef.forEach((n) => {
        const dur = n.z ? 1.2 : 0.95, amp = n.z ? 0.85 : Vs * 1.3;
        const pts = []; for (let k = 0; k <= 40; k++) { const z = n.b + (k / 40) * (dur + 0.6); pts.push([A.X(z), A.Y(amp * tepe(z, n.b, dur * 0.55, dur * 0.45))]); }
        s += `<path d="${S.d(pts)}Z" style="fill:${S.renk(n.z ? 'clin-soft' : 'basic-soft')};stroke:${S.renk(n.z ? 'clin' : 'basic')};stroke-width:2;opacity:${n.b <= (t % 30) ? 1 : 0.35}"/>`;
      });
      [0, 10, 20, 30].forEach((v) => { s += S.t(A.X(v), 46 + (d ? 110 : 120) + 18, v + ' s', { a: v ? (v === 30 ? 'end' : 'middle') : 'start', c: 'k m' }); });
      s += imlec(S, A.X(t % 30), 40, 46 + (d ? 110 : 120) + 4);
      const by = d ? 238 : 226, bw = w, mak = p.r / gerek, has = Math.max(0, hasta) / gerek;
      s += S.t(x, by - 10, 'Minute ventilation requirement', { c: 'b k' })
        + R(S, x, by, bw, 24, { dolgu: 'paper', renk: 'line', r: 4 })
        + R(S, x, by, bw * mak, 24, { dolgu: 'clin', r: 4 }) + R(S, x + bw * mak, by, bw * has, 24, { dolgu: 'basic', r: 4 });
      const eks = 1 - mak - has;
      if (eks > 0.01) s += R(S, x + bw * (mak + has), by, bw * eks, 24, { dolgu: 'crit-soft', renk: 'crit', kesik: true, r: 4 }) + S.t(x + bw - 6, by + 17, 'deficit', { a: 'end', c: 'b k', renk: 'crit' });
      s += R(S, x, by + 36, 12, 12, { dolgu: 'clin', r: 2 }) + S.t(x + 18, by + 47, 'device (mandatory)', { c: 'k' })
        + R(S, x + (d ? 150 : 170), by + 36, 12, 12, { dolgu: 'basic', r: 2 }) + S.t(x + (d ? 168 : 188), by + 47, 'patient (spontaneous)', { c: 'k' });
      return s;
    },
    metin: (p) => (p.h === '1' && p.r <= 4 ? ok('imv', 2) : p.r >= 10 ? ok('imv', 0) : p.r <= 2 ? ok('imv', 1)
      : 'At intermediate rates the work is shared between the machine and the patient; the mandatory rate is set to maintain the desired minute ventilation. [[K7 s. 2527]]')
      + ' The proportions shown are illustrative. [[K7 s. 2527]]'
  });

  /* ---------- 9) Kompliyans azalması: PCV ve VCV ---------- */
  const PCm = { R: 10, C0: 0.05, PEEP: 5, dP: 10, Ti: 1 };
  const pcIz = (mod, c) => {
    const C = PCm.C0 * c, tau = PCm.R * C, VT0 = PCm.C0 * PCm.dP * (1 - Math.exp(-2)), F = VT0 / PCm.Ti;
    const VTpc = C * PCm.dP * (1 - Math.exp(-PCm.Ti / tau)), Pvc = PCm.PEEP + PCm.R * F + VT0 / C;
    const V = (t) => (t < 0 ? 0 : t < PCm.Ti ? (mod ? F * t : C * PCm.dP * (1 - Math.exp(-t / tau))) : (mod ? VT0 : VTpc) * Math.exp(-(t - PCm.Ti) / tau));
    const Fl = (t) => (t < 0 ? 0 : t < PCm.Ti ? (mod ? F : (PCm.dP / PCm.R) * Math.exp(-t / tau)) * yum(t / 0.04) : -((mod ? VT0 : VTpc) / tau) * Math.exp(-(t - PCm.Ti) / tau) * yum((t - PCm.Ti) / 0.03));
    const Pw = (t) => (t < 0 ? PCm.PEEP : t < PCm.Ti ? (mod ? PCm.PEEP + (PCm.R * F + V(t) / C) * yum(t / 0.04) : PCm.PEEP + PCm.dP * yum(t / 0.04)) : PCm.PEEP + ((mod ? Pvc : PCm.PEEP + PCm.dP) - PCm.PEEP) * Math.exp(-(t - PCm.Ti) / 0.06));
    return { V, Fl, Pw, VT: mod ? VT0 : VTpc, Pt: mod ? Pvc : PCm.PEEP + PCm.dP };
  };
  VIZ.yb05b_pc = (el) => SEKIL.sahne(el, {
    baslik: 'Pressure and volume as compliance falls', vb: [640, 320], vbDar: [360, 486], hareket: true, sure: 3,
    secenek: secim('dal', 'Control variable', ['Pressure control', 'Volume control']),
    param: [{ id: 'c', ad: 'Lung compliance (relative to baseline)', min: 30, max: 100, adim: 5, deger: 100, birim: '%' }],
    ciz: (S, t, p) => {
      const mod = +p.dal, z = pcIz(mod, p.c / 100), g = pcIz(mod, 1), d = S.dar, x = d ? 40 : 50, w = d ? 306 : 380, tc = t % 3;
      const A = serit(S, { x, w, y: 34, h: d ? 64 : 70, t0: 0, t1: 3, v0: 0, v1: 40, ad: 'Airway pressure', izler: [{ f: g.Pw, renk: 'muted', soluk: true }, { f: z.Pw, renk: 'accent', w: 2.8 }] });
      const fy = d ? 124 : 130, fh = d ? 70 : 74;
      const B = serit(S, { x, w, y: fy, h: fh, t0: 0, t1: 3, v0: -2.2, v1: 1.2, sifir: 0, ad: 'Flow', izler: [{ f: g.Fl, renk: 'muted', soluk: true }, { f: z.Fl, renk: 'basic', w: 2.4 }] });
      const hy = d ? 222 : 232, hh = d ? 56 : 60;
      const C = serit(S, { x, w, y: hy, h: hh, t0: 0, t1: 3, v0: 0, v1: 0.5, sifir: 0, ad: 'Volume', izler: [{ f: g.V, renk: 'muted', soluk: true }, { f: z.V, renk: 'basic', dolgu: 'basic-soft', w: 2.4 }] });
      let s = A.s + B.s + C.s + imlec(S, A.X(tc), 28, hy + hh + 4) + S.t(x + w, hy + hh + 22, 'time → · grey: baseline compliance', { a: 'end', c: 'k m' });
      const cx = d ? 112 : 545, cy = d ? 410 : 150, sc = d ? 0.78 : 0.95;
      s += akciger(S, cx, cy, sc * (0.75 + 0.25 * p.c / 100), z.V(tc) / 0.45, { sert: p.c < 70 });
      const vt = z.VT / g.VT, pt = (z.Pt - PCm.PEEP) / (g.Pt - PCm.PEEP);
      const rx = d ? 260 : 545, ry = d ? 360 : 262;
      const sab = mod ? 'Vᴛ constant' : 'pressure constant';
      const deg = mod ? (pt > 1.05 ? 'peak pressure ↑' : 'Peak at baseline') : (vt < 0.95 ? 'Vᴛ ↓' : 'Vᴛ at baseline');
      s += S.rozet(rx, ry, sab, { dolgu: 'paper', renk: 'line', w: 120 }) + S.rozet(rx, ry + 32, deg, { dolgu: (mod ? pt > 1.05 : vt < 0.95) ? 'crit-soft' : 'ok-soft', renk: (mod ? pt > 1.05 : vt < 0.95) ? 'crit' : 'ok', w: 140 });
      return s;
    },
    metin: (p) => ok('pc', +p.dal) + ' The curves are schematic. [[K7 s. 2528–2529]]'
  });

  /* ---------- 10) PSV ve IMV + PSV (Şekil 58–4 ve 58–5 konusu) ---------- */
  const psvN = (b, e) => { const tau = 0.28 * (1 + 0.45 * e), Fp = 0.55 + 0.35 * e, uc = tau * Math.log(4); return { tip: 'S', b, tau, Fp, uc, Vc: Fp * tau * 0.75 }; };
  const imvM = (b) => ({ tip: 'M', b, uc: 1.0, F: 0.75, Vc: 0.75 });
  const psvAl = (ns, t) => {
    let n = null; ns.forEach((q) => { if (t >= q.b - 0.22) n = q; });
    if (!n) return { P: 5, F: 0, V: 0 };
    const u = t - n.b, te = 0.35;
    if (u < 0) return { P: n.tip === 'S' ? 5 - 1.5 * yum((u + 0.22) / 0.22) : 5, F: 0, V: 0 };
    if (u < n.uc) {
      if (n.tip === 'S') return { P: 5 + 15 * yum(u / 0.06), F: n.Fp * Math.exp(-u / n.tau) * yum(u / 0.04), V: n.Fp * n.tau * (1 - Math.exp(-u / n.tau)) };
      return { P: 5 + (7 + 16 * u) * yum(u / 0.06), F: n.F * yum(u / 0.04), V: n.F * u };
    }
    const v = u - n.uc, Pc = n.tip === 'S' ? 20 : 28;
    return { P: 5 + (Pc - 5) * Math.exp(-v / 0.05), F: -(n.Vc / te) * Math.exp(-v / te) * yum(v / 0.03), V: n.Vc * Math.exp(-v / te) };
  };
  VIZ.yb05b_psv = (el) => SEKIL.sahne(el, {
    baslik: 'Pressure-supported breath and IMV + PSV', vb: [640, 330], vbDar: [360, 360], hareket: true, sure: 9.3,
    secenek: secim('dal', 'Breath support', ['Pure PSV', 'IMV + PSV']),
    param: [{ id: 'e', ad: 'Patient effort (relative)', min: 0, max: 2, adim: 0.5, deger: 1 }],
    ciz: (S, t, p) => {
      const d = S.dar, x = d ? 40 : 54, w = d ? 308 : 566, T = 9.3, tc = t % T;
      const ns = p.dal === '0' ? [psvN(0.6, p.e), psvN(3.6, p.e * 0.55), psvN(6.6, Math.min(2, p.e * 1.4))] : [imvM(0.6), psvN(3.6, p.e), imvM(6.6)];
      const A = serit(S, { x, w, y: 46, h: d ? 76 : 84, t0: 0, t1: T, v0: -8, v1: 30, isaret: [5, 20], ad: 'Airway pressure (cmH₂O)', izler: [{ f: (z) => psvAl(ns, z).P, renk: 'accent', w: 2.6 }] });
      const fy = d ? 156 : 164, fh = d ? 80 : 86;
      const B = serit(S, { x, w, y: fy, h: fh, t0: 0, t1: T, v0: -2.4, v1: 1.4, sifir: 0, ad: 'Flow', izler: [{ f: (z) => psvAl(ns, z).F, renk: 'basic', w: 2.4 }] });
      const hy = d ? 268 : 280, hh = d ? 50 : 34;
      const C = serit(S, { x, w, y: hy, h: hh, t0: 0, t1: T, v0: 0, v1: 0.9, sifir: 0, ad: 'Volume', izler: [{ f: (z) => psvAl(ns, z).V, renk: 'basic', dolgu: 'basic-soft', w: 2.2 }] });
      let s = A.s + B.s + C.s;
      ns.forEach((n, k) => {
        s += S.rozet(A.X(n.b + 0.5), A.Y(-8) - 12, n.tip, { dolgu: n.tip === 'M' ? 'clin-soft' : 'basic-soft', renk: n.tip === 'M' ? 'clin' : 'basic', w: 26 });
        if (n.tip === 'S') {
          const xc = B.X(n.b + n.uc);
          s += P(S, `M${S.f(B.X(n.b))} ${S.f(B.Y(0.25 * n.Fp))}H${S.f(xc + 10)}`, { renk: 'crit', w: 1.3, kesik: true }) + nokta(S, xc, B.Y(0.25 * n.Fp), 'crit');
          if (k === 1 || (p.dal === '0' && k === 0)) s += S.t(xc + 12, B.Y(0.25 * n.Fp) - 6, '25%', { c: 'b k', renk: 'crit' });
        }
      });
      const s0 = ns.find((n) => n.tip === 'S'), ax = A.X(s0.b + s0.uc + 0.35);
      s += S.ok([ [ax, A.Y(5)], [ax, A.Y(20)] ], { renk: 'accent', w: 1.6, cift: true }) + S.t(ax + 6, A.Y(12.5) + 5, d ? '+15' : '+15 support', { c: 'b k', renk: 'accent' });
      s += imlec(S, A.X(tc), 40, hy + hh + 4) + nokta(S, A.X(tc), A.Y(psvAl(ns, tc).P));
      return s;
    },
    metin: (p) => (p.dal === '0' ? ok('psv', 0) + ' ' + ok('psv', 1) + ' As effort changes, Vᴛ changes at the same support pressure. [[K7 s. 2530]]'
      : ok('psv', 2) + ' M (machine) breaths are delivered at the set Vᴛ; the volume of the S (spontaneous) breath depends on effort and lung mechanics. [[K7 s. 2531]]')
  });

  /* ---------- 11) Zaman çevrimi ve akım çevrimi ---------- */
  VIZ.yb05b_bitis = (el) => SEKIL.sahne(el, {
    baslik: 'Cycling on pressure and flow traces', vb: [640, 290], vbDar: [360, 310], hareket: true, sure: 3,
    secenek: secim('dal', 'Cycling criterion', ['Time (PCV)', 'Flow (PSV)']),
    param: [{ id: 'k', ad: 'Lung time constant (R × C, relative)', min: 1, max: 3, adim: 0.5, deger: 1.5, birim: '×' }],
    ciz: (S, t, p) => {
      const d = S.dar, x = d ? 40 : 50, w = d ? 306 : 570, tc = t % 3, zaman = p.dal === '0';
      const tau = 0.2 * p.k, Ti = 1.2, uc = zaman ? Ti : tau * Math.log(4), b = 0.3, Vc = tau * (1 - Math.exp(-uc / tau));
      const Fl = (z) => { const u = z - b; if (u < 0) return 0; if (u < uc) return Math.exp(-u / tau) * yum(u / 0.04); const v = u - uc; return -(Vc / tau) * Math.exp(-v / tau) * yum(v / 0.03); };
      const Pw = (z) => { const u = z - b; if (u < 0) return 5; if (u < uc) return 5 + 15 * yum(u / 0.05); return 5 + 15 * Math.exp(-(u - uc) / 0.05); };
      const A = serit(S, { x, w, y: 36, h: d ? 76 : 80, t0: 0, t1: 3, v0: 0, v1: 24, ad: 'Airway pressure', izler: [{ f: Pw, renk: 'accent', w: 2.8 }] });
      const fy = d ? 150 : 152, fh = d ? 110 : 96;
      const bant = [];
      if (zaman) { const sifirT = b - tau * Math.log(0.04); if (sifirT < b + Ti) bant.push({ t1: sifirT, t2: b + Ti, renk: 'warn-soft', ad: d ? 'no flow' : 'no flow, set time not elapsed', yrenk: 'warn' }); }
      const B = serit(S, { x, w, y: fy, h: fh, t0: 0, t1: 3, v0: -1.6, v1: 1.1, sifir: 0, ad: 'Flow', bantlar: bant, izler: [{ f: Fl, renk: 'basic', w: 2.6 }] });
      let s = A.s + B.s, cx = A.X(b + uc);
      s += P(S, `M${S.f(cx)} 30V${fy + fh + 4}`, { renk: 'crit', w: 1.6, kesik: true }) + S.t(cx + 5, A.Y(22) + 2, zaman ? 'set time elapsed' : 'cycling', { c: 'b k', renk: 'crit' });
      if (!zaman) s += P(S, `M${S.f(B.X(b))} ${S.f(B.Y(0.25))}H${S.f(cx + 30)}`, { renk: 'crit', w: 1.3, kesik: true }) + S.t(cx + 34, B.Y(0.25) - 6, '25% of peak flow', { c: 'b k', renk: 'crit' });
      s += imlec(S, A.X(tc), 30, fy + fh + 4) + nokta(S, B.X(tc), B.Y(Fl(tc)), 'basic');
      s += S.t(x + w, fy + fh + 24, 'time →', { a: 'end', c: 'k m' });
      return s;
    },
    metin: (p) => (p.dal === '0' ? ok('bitis', 0) + ' Even if flow stops before the set time, the machine does not switch to expiration until the time has elapsed. [[K7 s. 2529]]'
      : ok('bitis', 1) + ' ' + ok('bitis', 2)) + ' The time constant slider is schematic. [[K7 s. 2529–2530]]'
  });

  /* ---------- 12) IRV ve APRV (Şekil 58–6 konusu) ---------- */
  const irvSim = (() => {
    const cache = {};
    return (i) => {
      if (cache[i]) return cache[i];
      const C = 0.05, Rr = 16, dt = 0.005, apr = i === 2, T = apr ? 13.5 : 12;
      const per = apr ? 4.5 : 4, Ti = apr ? 4.0 : i === 0 ? 1 : 2.4;
      let V = 0; const iz = [];
      for (let t = 0; t <= T + 1e-9; t += dt) {
        const u = t % per, yuk = u < Ti;
        const Pao = yuk ? 20 : 5;
        const mus = apr && yuk ? 3 * Math.max(0, Math.sin((2 * Math.PI * u) / 1.3)) : 0;
        const F = (Pao + mus - (5 + V / C)) / Rr;
        iz.push([t, Pao - (apr && yuk ? 0.6 * mus : 0), F, V, yuk]);
        V += F * dt;
      }
      return (cache[i] = { iz, dt, T, per, Ti });
    };
  })();
  const irvAl = (sim, t, k) => sim.iz[Math.max(0, Math.min(sim.iz.length - 1, Math.round(t / sim.dt)))][k];
  VIZ.yb05b_irv = (el) => SEKIL.sahne(el, {
    baslik: 'Time ratio, air trapping and release', vb: [640, 340], vbDar: [360, 370], hareket: true, sure: 13.5,
    secenek: secim('dal', 'Timing', ['I:E 1:3', 'I:E 1.5:1 (IRV)', 'APRV']),
    ciz: (S, t, p) => {
      const i = +p.dal, sim = irvSim(i), d = S.dar, x = d ? 40 : 54, w = d ? 306 : 566, T = sim.T, tc = t / 13.5 * T, apr = i === 2;
      const A = serit(S, { x, w, y: 60, h: d ? 60 : 66, t0: 0, t1: T, v0: 0, v1: 24, ad: 'Airway pressure', izler: [{ f: (z) => irvAl(sim, z, 1), renk: 'accent', w: 2.6 }] });
      const fy = d ? 148 : 158, fh = d ? 76 : 80;
      const B = serit(S, { x, w, y: fy, h: fh, t0: 0, t1: T, v0: -1.1, v1: 1.1, sifir: 0, ad: 'Flow', izler: [{ f: (z) => irvAl(sim, z, 2), renk: 'basic', w: 2.2 }] });
      const hy = d ? 254 : 270, hh = d ? 56 : 46;
      const C = serit(S, { x, w, y: hy, h: hh, t0: 0, t1: T, v0: 0, v1: 0.8, sifir: 0, ad: 'Lung volume', izler: [{ f: (z) => irvAl(sim, z, 3), renk: 'basic', dolgu: 'basic-soft', w: 2.2 }] });
      let s = A.s + B.s + C.s;
      if (!apr) {
        const yI = 30, e = sim.per;
        s += P(S, `M${S.f(A.X(0))} ${yI + 6}v-6H${S.f(A.X(sim.Ti))}v6`, { renk: 'accent', w: 1.6 }) + S.t(A.X(sim.Ti / 2), yI - 4, 'I', { a: 'middle', c: 'b k', renk: 'accent' })
          + P(S, `M${S.f(A.X(sim.Ti) + 3)} ${yI + 6}v-6H${S.f(A.X(e))}v6`, { renk: 'clin', w: 1.6 }) + S.t(A.X((sim.Ti + e) / 2), yI - 4, 'E', { a: 'middle', c: 'b k', renk: 'clin' })
          + S.t(x + w, yI - 4, i === 0 ? 'I:E = 1:3' : 'I:E = 1.5:1', { a: 'end', c: 'b k' });
        const sonlar = [1, 2, 3].map((k) => [C.X(k * e - 0.01), C.Y(irvAl(sim, k * e - 0.01, 3))]);
        s += S.cizgi([ [C.X(0), C.Y(0)], ...sonlar ], { renk: i ? 'crit' : 'muted', w: 1.6, kesik: true });
        if (i === 1) {
          const e1 = 2 * e - 0.01;
          s += nokta(S, B.X(e1), B.Y(irvAl(sim, e1, 2)), 'crit') + S.t(x, d ? 354 : 338, d ? 'New breath before flow ends' : 'New breath before flow ends → intrinsic PEEP', { c: 'b k', renk: 'crit' })
            + S.t(x + w, hy - 9, 'FRC ↑ (air trapping)', { a: 'end', c: 'b k', renk: 'crit' });
        }
      } else {
        const r1 = sim.Ti + sim.per, r2 = 2 * sim.per;
        s += P(S, `M${S.f(A.X(r1))} 30H${S.f(A.X(r2))}`, { renk: 'clin', w: 3 }) + S.t(A.X(r2) + 4, 34, d ? 'release' : 'brief release', { c: 'b k', renk: 'clin' })
          + (d ? '' : S.t(A.X(0.1), 34, 'spontaneous breathing at the high level', { c: 'b k', renk: 'accent' }));
        const e1 = sim.per - 0.01;
        s += nokta(S, B.X(e1), B.Y(irvAl(sim, e1, 2)), 'crit') + S.t(x, d ? 354 : 338, d ? 'Auto-PEEP' : 'Pressure rises before flow ends (auto-PEEP)', { c: 'b k', renk: 'crit' });
      }
      s += imlec(S, A.X(tc), 40, hy + hh + 4) + S.t(x + w, hy + hh + 22, 'time → · schematic', { a: 'end', c: 'k m' });
      return s;
    },
    metin: (p) => (p.dal === '2' ? ok('irv', 1) + ' Pressure levels and release duration are schematic. [[K7 s. 2532]]'
      : ok('irv', 0) + (p.dal === '1' ? ' If a new breath starts before the lung has emptied to its baseline pressure, air trapping produces intrinsic PEEP and FRC rises until a new equilibrium is reached. [[K7 s. 2532]]' : ''))
  });
})();
