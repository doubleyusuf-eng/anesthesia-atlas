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
      if (b.ad) s += S.t((a + z) / 2, b.alt ? o.y + o.h - 6 : o.y + 12, b.ad, { a: 'middle', c: 'k b', renk: b.yrenk || 'ink' });
    });
    (o.isaret || []).forEach((v) => {
      s += P(S, `M${o.x} ${S.f(Y(v))}H${o.x + o.w}`, { renk: 'line', w: 1 }) + S.t(o.x - 6, Y(v) + 5, String(v), { a: 'end', c: 'k m' });
    });
    if (o.sifir != null) s += P(S, `M${o.x} ${S.f(Y(o.sifir))}H${o.x + o.w}`, { renk: 'muted', w: 1.2 });
    s += P(S, `M${o.x} ${o.y - 4}V${o.y + o.h + 4}`, { renk: 'ink', w: 1.6 });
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
    baslik: 'Mascarilla y pulmón de acero', giris: 'En la mascarilla se aplica ventilación con presión positiva; en el pulmón de acero, con presión negativa. [[K7 s. 2519]]',
    gorunumler: [{ ad: 'Presión positiva', resim: '../img/yogun/05b-maske.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 325, y: 620, ad: 'Borde de contacto facial', metin: 'En la ventilación no invasiva, la mascarilla debe ajustarse bien a la cara. [[K7 s. 2519]]' },
        { x: 360, y: 335, ad: 'Mascarilla', metin: 'La presión positiva intermitente se aplica a la vía aérea superior a través de la mascarilla. [[K7 s. 2519]]' },
        { x: 520, y: 440, ad: 'Codo de conexión', metin: 'Las conexiones también contribuyen a la resistencia inspiratoria; uno de los objetivos de la presión de soporte es compensar esta resistencia adicional. [[K7 s. 2530]]' },
        { x: 816, y: 467, ad: 'Tubo del circuito', metin: 'Las tubuladuras del circuito respiratorio pueden contribuir a la resistencia inspiratoria. [[K7 s. 2530]]' }
      ]
    }, { ad: 'Presión negativa', resim: '../img/yogun/05b-demir-akciger.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 452, y: 196, ad: 'Cilindro (tanque)', metin: 'El pulmón de acero genera presión negativa alrededor del tronco. [[K7 s. 2519]]' },
        { x: 131, y: 172, ad: 'Sello cervical', metin: 'La cabeza queda fuera del tanque. La ventilación con presión negativa no requiere intubación traqueal. [[K7 s. 2519]]' },
        { x: 319, y: 160, ad: 'Ventana de observación', metin: 'El tanque limita el acceso al paciente. [[K7 s. 2519]]' },
        { x: 836, y: 397, ad: 'Bomba de fuelle', metin: 'Este método no puede superar un aumento marcado de la resistencia de la vía aérea ni una disminución de la distensibilidad. [[K7 s. 2519]]' },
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
    baslik: 'Fases de una respiración', vb: [640, 300], vbDar: [360, 486], hareket: true, oto: false,
    ortak: (S, i, t) => {
      const d = S.dar, x = d ? 40 : 46, w = d ? 306 : 380;
      const [a, b] = FB[i], L = Math.max(1.4, (b - a) * 1.3), tc = a + (b - a) * ((t % L) / L);
      const bant = [{ t1: a, t2: b, renk: 'accent-soft', op: 0.75 }];
      const p = serit(S, { x, w, y: 42, h: d ? 78 : 88, t0: 0, t1: FZ.T, v0: 0, v1: 1.1, ad: 'Presión de la vía aérea (Paw)', bantlar: bant,
        izler: [{ f: fzP, renk: 'accent', w: 2.8 }] });
      const fy = d ? 152 : 166, fh = d ? 86 : 96;
      const q = serit(S, { x, w, y: fy, h: fh, t0: 0, t1: FZ.T, v0: -1.1, v1: 0.9, sifir: 0, ad: 'Flujo (V̇): + entrada, − salida', bantlar: bant,
        izler: [{ f: (z) => Math.max(0, fzF(z)), renk: 'basic', dolgu: 'basic-soft', w: 0.01 }, { f: (z) => Math.min(0, fzF(z)), renk: 'clin', dolgu: 'clin-soft', w: 0.01 }, { f: fzF, renk: 'basic', w: 2.6 }] });
      let s = p.s + q.s + imlec(S, p.X(tc), 34, fy + fh + 6) + nokta(S, p.X(tc), p.Y(fzP(tc))) + nokta(S, q.X(tc), q.Y(fzF(tc)), 'basic');
      const lab = (x0, y0, yazi, r = 'ink', an) => S.t(x0, y0, yazi, { c: 'b k', renk: r, a: an });
      if (i === 0) s += S.ok([ [p.X(0.3), p.Y(0.5)], [p.X(0.56), p.Y(0.14)] ], { renk: 'crit', w: 2 }) + lab(p.X(0.04), p.Y(0.6), 'Esfuerzo del paciente', 'crit');
      if (i === 1) s += lab(q.X(1.2), q.Y(0.7) - 8, 'Objetivo: flujo', 'basic', 'middle') + lab(p.X(1.2), p.Y(0.95) - 6, 'la presión aumenta', 'accent', 'middle');
      if (i === 2) s += lab(p.X(1.8), p.Y(1.08) - 2, 'Criterio de ciclado', 'crit', 'middle');
      if (i === 3) s += lab(q.X(d ? 2.9 : 2.7), q.Y(-0.62), 'Espiración pasiva', 'clin', 'middle');
      s += S.t(x + w, fy + fh + 26, 'tiempo →', { a: 'end', c: 'k m' });
      /* sağda / altta: cihaz–tüp–akciğer */
      const dol = fzV(tc) / 0.84, f = fzF(tc);
      const cx = d ? 250 : 552, cy = d ? 414 : 214, sc = d ? 0.86 : 0.95;
      const vx = d ? 26 : 462, vy = d ? 300 : 24, vw = d ? 128 : 150, vh = d ? 52 : 50;
      s += cihaz(S, vx, vy, vw, vh, S.cizgi([ [vx + 14, vy + vh - 14], [vx + 26, vy + vh - 14], [vx + 32, vy + 18], [vx + 52, vy + 22], [vx + 56, vy + vh - 14], [vx + vw * 0.56, vy + vh - 14] ], { renk: 'basic', w: 1.6 }));
      const tp = d ? `M${vx + vw} ${vy + vh / 2}C${cx} ${vy + vh / 2} ${cx} ${vy + vh / 2} ${cx} ${S.f(cy - 74 * sc)}` : `M${vx + vw / 2} ${vy + vh}C${vx + vw / 2} ${vy + vh + 30} ${cx} ${vy + vh + 20} ${cx} ${S.f(cy - 74 * sc)}`;
      s += hortum(S, tp, 5) + akciger(S, cx, cy, sc, dol);
      if (Math.abs(f) > 0.08) s += S.akis(trakeaYol(cx, cy, sc), t, { renk: f > 0 ? 'basic' : 'clin', n: 3, hiz: 0.9, ters: f < 0, r: 3.4 });
      s += S.t(cx, cy + 82 * sc, f > 0.08 ? 'entra gas' : f < -0.08 ? 'sale gas' : 'sin flujo', { a: 'middle', c: 'b k', renk: f > 0.08 ? 'basic' : f < -0.08 ? 'clin' : 'muted' });
      return s;
    },
    adimlar: ['Disparo', 'Inspiración', 'Ciclado', 'Espiración'].map((ad, i) => ({ ad, metin: ok('faz', i) }))
  });

  /* ---------- 3) Tetikleme ve eşzamanlama pencereleri (Şekil 58–1 konusu) ---------- */
  const PEN = [
    { nef: [{ b: 0.4, d: 1.3, z: 1 }, { b: 3.5, d: 1.3, z: 1 }], emek: [{ e: 3.25 }],
      bant: [{ t1: 1.7, t2: 2.7, renk: 'line', ad: 'refractario', alt: 1 }, { t1: 4.8, t2: 5.8, renk: 'line', ad: 'refractario', alt: 1 }, { t1: 2.7, t2: 3.5, ad: 'disparo', yrenk: 'accent' }, { t1: 5.8, t2: 8, ad: 'disparo', yrenk: 'accent' }],
      plan: { t: 5.4, ad: 'ciclo previsto' } },
    { nef: [{ b: 0.4, d: 1.3, z: 1 }, { b: 2.6, d: 0.9, z: 0 }, { b: 4.8, d: 1.3, z: 1 }], emek: [{ e: 2.4, u: 0.55 }, { e: 4.55 }],
      bant: [{ t1: 4.3, t2: 4.8, ad: 'sincronización', yrenk: 'accent' }], plan: { t: 5.4, ad: 'ciclo previsto' } },
    { nef: [{ b: 0.4, d: 1.3, z: 1 }, { b: 3.9, d: 1.3, z: 1 }], emek: [{ e: 3.7, son: 5.15 }],
      bant: [{ t1: 4.95, t2: 5.6, ad: 'sincronización', yrenk: 'accent' }], plan: { t: 5.5, ad: 'fin programado' } }
  ];
  VIZ.yb05b_pencere = (el) => SEKIL.sahne(el, {
    baslik: 'Ventanas de disparo y sincronización', vb: [640, 300], vbDar: [360, 318], hareket: true, sure: 8,
    secenek: secim('dal', 'Ventana', ['Disparo (CMV)', 'Inicio sincronizado (IMV)', 'Fin sincronizado']),
    ciz: (S, t, p) => {
      const c = PEN[+p.dal], d = S.dar, x = d ? 34 : 50, w = d ? 314 : 570, tc = Math.min(8, t);
      const paw = (z) => 0.12 + c.nef.reduce((a, n) => a + (n.z ? 0.78 : 0.24) * tepe(z, n.b, n.d, n.z ? 0.12 : 0.16), 0);
      const mus = (z) => -c.emek.reduce((a, m) => a + (m.u || 1) * yum((z - m.e) / 0.3) * (1 - yum((z - (m.son || m.e + 0.55)) / 0.45)), 0);
      const py = 50, ph = d ? 92 : 100, sy = d ? 196 : 200, sh = d ? 70 : 64;
      const A = serit(S, { x, w, y: py, h: ph, t0: 0, t1: 8, v0: 0, v1: 1, ad: 'Presión de la vía aérea', bantlar: c.bant.filter((b) => !b.alt),
        izler: [{ f: paw, renk: 'accent', soluk: true }, { f: paw, b: tc, renk: 'accent', w: 2.8 }] });
      const B = serit(S, { x, w, y: sy, h: sh, t0: 0, t1: 8, v0: -1.2, v1: 0.15, sifir: 0, ad: 'Señal del paciente (esfuerzo muscular)', bantlar: c.bant.filter((b) => b.alt),
        izler: [{ f: mus, renk: 'crit', soluk: true }, { f: mus, b: tc, renk: 'crit', w: 2.6 }] });
      let s = A.s + B.s;
      s += P(S, `M${S.f(A.X(c.plan.t))} ${py - 2}V${py + ph + 2}`, { renk: 'muted', w: 1.4, kesik: true }) + S.t(A.X(c.plan.t) + 4, py + ph - 8, c.plan.ad, { c: 'k m' });
      c.nef.forEach((n, k) => {
        const xb = A.X(n.b + n.d / 2);
        s += S.t(xb, A.Y(n.z ? 0.45 : 0.18) + 5, n.z ? 'O' : 'E', { a: 'middle', c: 'b k', renk: n.z ? 'clin' : 'basic' });
        const em = c.emek.find((m) => Math.abs(m.e + 0.2 - n.b) < 0.35);
        if (em && tc > n.b) s += S.ok([ [A.X(n.b), sy + 4], [A.X(n.b), py + ph + 4] ], { renk: 'crit', w: 1.8, kesik: true });
        if (c.plan.ad === 'fin programado' && k === 1 && tc > n.b + n.d) s += S.ok([ [A.X(5.2), sy - 2], [A.X(5.2), A.Y(0.5)] ], { renk: 'crit', w: 1.8, kesik: true });
      });
      s += imlec(S, A.X(tc), py - 6, sy + sh + 6);
      s += S.t(x + w, sy + sh + 24, 'tiempo →', { a: 'end', c: 'k m' })
        + S.t(x, sy + sh + 24, 'O: oblig. · E: espontánea', { c: 'k m' });
      return s;
    },
    metin: (p) => ok('pencere', +p.dal) + ' El periodo refractario y la duración de las ventanas son esquemáticos; el libro no los da en cifras.'
  });

  /* ---------- 4) Devre kompliyansı: devrede kalan hacim ---------- */
  VIZ.yb05b_kayip_res = (el) => SEKIL.cizim(el, {
    baslik: 'Circuito del ventilador y posición del espirómetro', giris: ok('kayip_res', 0),
    gorunumler: [{ ad: 'Circuito del ventilador', resim: '../img/yogun/05b-devre.webp', en: 1024, boy: 577,
      noktalar: [
        { x: 131, y: 110, ad: 'Cuerpo del ventilador', metin: 'Una parte del volumen corriente programado queda retenida en el circuito durante la inspiración. [[K7 s. 2522]]' },
        { x: 539, y: 222, ad: 'Rama inspiratoria', metin: 'El circuito se expande a medida que aumenta la presión inspiratoria. [[K7 s. 2522]]' },
        { x: 412, y: 217, ad: 'Humidificador', metin: 'El humidificador contribuye a la resistencia inspiratoria. [[K7 s. 2530]]' },
        { x: 173, y: 299, ad: 'Rama espiratoria y válvula', metin: 'Como el circuito se expande, el espirómetro debe colocarse en el tubo traqueal y no en la válvula espiratoria. [[K7 s. 2522]]' },
        { x: 697, y: 274, ad: 'Pieza en Y', metin: 'Aquí se unen las dos ramas. Las conexiones del circuito añaden resistencia al flujo. [[K7 s. 2530]]' },
        { x: 785, y: 274, ad: 'Sensor de flujo (espirómetro)', metin: 'Para medir con exactitud el volumen corriente espirado, el espirómetro se coloca en el extremo del tubo traqueal que se conecta al circuito. [[K7 s. 2522]]' },
        { x: 975, y: 357, ad: 'Tubo traqueal y manguito', metin: 'El tubo traqueal contribuye a la resistencia inspiratoria. [[K7 s. 2530]]' }
      ] }]
  });

  VIZ.yb05b_kayip = (el) => SEKIL.sahne(el, {
    baslik: 'Expansión del circuito y volumen retenido en el circuito', vb: [640, 300], vbDar: [360, 330], hareket: true, sure: 4,
    param: [{ id: 'c', ad: 'Distensibilidad del circuito', min: 3, max: 5, adim: 1, deger: 3, birim: 'mL/cmH₂O' }],
    secenek: secim('sp', 'Espirómetro', ['En el tubo traqueal', 'En la válvula espiratoria']),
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
      s += S.t(spx, tupte ? spy - 16 : spy + 26, 'espirómetro', { a: 'middle', c: 'b k', renk: tupte ? 'ok' : 'warn' });
      if (!d) s += S.t(ix + 8, iy - r - 8, 'rama inspiratoria', { c: 'k m' }) + S.t(ex + 36, ey + r + 28, 'válvula espiratoria', { c: 'k m' });
      /* devrede kalan hacim çubuğu */
      const bx = d ? 30 : 60, bw = d ? 300 : 520, by = d ? 262 : 252, kal = p.c * pa;
      s += S.t(bx, by - 10, 'Volumen retenido en el circuito = distensibilidad del circuito × presión', { c: 'b k' })
        + R(S, bx, by, bw, 18, { dolgu: 'paper', renk: 'line', r: 4 }) + R(S, bx, by, (bw * kal) / 150, 18, { dolgu: 'accent-soft', renk: 'accent', r: 4 });
      [0, 90, 150].forEach((v) => { s += P(S, `M${S.f(bx + (bw * v) / 150)} ${by + 18}v6`, { renk: 'muted', w: 1.2 }) + S.t(bx + (bw * v) / 150, by + 40, v + ' mL', { a: v ? (v === 150 ? 'end' : 'middle') : 'start', c: 'k m' }); });
      s += S.t(bx + (bw * kal) / 150 + 6, by + 14, Math.round(kal) + ' mL', { c: 'b k', a: kal > 110 ? 'end' : 'start', renk: 'accent' });
      return s;
    },
    metin: (p) => `Si el circuito se expande ${p.c} mL/cmH₂O, a una presión de 30 cmH₂O el volumen retenido en el circuito es 30 × ${p.c} = ${30 * p.c} mL. [[K7 s. 2522]] `
      + (p.sp === '0' ? 'Para medir con exactitud el VT espirado, el espirómetro debe estar en el tubo traqueal y no en la válvula espiratoria. [[K7 s. 2522]]'
        : 'Si el espirómetro está en la válvula espiratoria, la medición no puede separarse de la expansión del circuito; para una medición exacta, el libro indica el tubo traqueal. [[K7 s. 2522]]')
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
    baslik: 'Ciclado por presión y condiciones del circuito', vb: [640, 300], vbDar: [360, 486], hareket: true, sure: 3,
    secenek: secim('dal', 'Estado del circuito', ['Basal', 'Fuga grande', 'Resistencia ↑', 'Distensibilidad ↓']),
    ciz: (S, t, p) => {
      const i = +p.dal, sim = bcSim(i), nor = bcSim(0), d = S.dar, x = d ? 40 : 50, w = d ? 306 : 380, tc = Math.min(2.4, t);
      const A = serit(S, { x, w, y: 40, h: d ? 86 : 96, t0: 0, t1: 2.4, v0: 0, v1: 30, ad: 'Presión de la vía aérea',
        izler: [{ f: (z) => bcAl(nor, z, 1), renk: 'muted', soluk: true }, { f: (z) => bcAl(sim, z, 1), renk: 'accent', w: 2.8 }] });
      const vy = d ? 160 : 172, vh = d ? 74 : 84;
      const B = serit(S, { x, w, y: vy, h: vh, t0: 0, t1: 2.4, v0: 0, v1: 0.7, sifir: 0, ad: 'Volumen administrado',
        izler: [{ f: (z) => bcAl(nor, z, 2), renk: 'muted', soluk: true }, { f: (z) => bcAl(sim, z, 2), renk: 'basic', dolgu: 'basic-soft', w: 2.6 }] });
      let s = A.s + B.s + P(S, `M${x} ${S.f(A.Y(25))}H${x + w}`, { renk: 'crit', w: 1.6, kesik: true }) + S.t(x + w, A.Y(25) - 6, 'umbral de presión', { a: 'end', c: 'b k', renk: 'crit' });
      if (sim.tc != null) s += P(S, `M${S.f(A.X(sim.tc))} 34V${vy + vh + 4}`, { renk: 'crit', w: 1.4, kesik: true }) + S.t(A.X(sim.tc) + 5, vy + vh - 6, 'ciclado', { c: 'b k', renk: 'crit' });
      else s += S.t(x + w / 2, A.Y(25) + 22, 'no se alcanza el umbral, no hay ciclado', { a: 'middle', c: 'b k', renk: 'crit' });
      s += imlec(S, A.X(tc), 34, vy + vh + 4) + nokta(S, A.X(tc), A.Y(bcAl(sim, tc, 1))) + nokta(S, B.X(tc), B.Y(bcAl(sim, tc, 2)), 'basic');
      s += S.t(x + w, vy + vh + 24, 'tiempo → · gris: basal', { a: 'end', c: 'k m' });
      /* devre ve akciğer çizimi */
      const cx = d ? 120 : 545, cy = d ? 400 : 178, sc = d ? 0.78 : 0.9, top = cy - 74 * sc;
      const ins = tc < (sim.tc ?? 9);
      const kink = i === 2, tupD = kink ? `M${cx} ${S.f(top - 66)}L${cx} ${S.f(top - 40)}C${cx + 26} ${S.f(top - 34)} ${cx - 26} ${S.f(top - 24)} ${cx} ${S.f(top - 16)}L${cx} ${S.f(top)}` : `M${cx} ${S.f(top - 66)}L${cx} ${S.f(top)}`;
      s += P(S, tupD, { renk: 'clin', w: 8 }) + P(S, tupD, { renk: 'clin-soft', w: 4 });
      s += akciger(S, cx, cy, i === 3 ? sc * 0.86 : sc, Math.min(1, bcAl(sim, tc, 2) / 0.6), { sert: i === 3 });
      s += P(S, `M${cx - 9} ${S.f(top + 12)}h18`, { renk: i === 1 ? 'warn' : 'clin', w: 5 });
      if (ins) s += S.akis([ [cx, top - 64], [cx, top + 6] ], t, { renk: 'basic', n: 3, hiz: kink ? 0.35 : 0.9, r: 3.4 });
      if (i === 1 && ins) s += S.akis([ [cx + 10, top + 12], [cx + 46, top + 2] ], t, { renk: 'warn', n: 3, hiz: 1.2, r: 3 }) + S.akis([ [cx - 10, top + 12], [cx - 46, top + 2] ], t, { renk: 'warn', n: 3, hiz: 1.2, r: 3 });
      const etiket = ['circuito basal', 'fuga: el gas escapa', 'tubo acodado: resistencia ↑', 'pulmón rígido: distensibilidad ↓'][i];
      const vtOran = sim.Vc / nor.Vc;
      s += S.t(d ? 250 : cx, d ? 330 : 30, etiket, { a: 'middle', c: 'b k', renk: i ? 'crit' : 'ink' });
      const gx = d ? 214 : 470, gy = d ? 372 : 270, gw = d ? 124 : 150;
      s += S.t(gx, gy - 8, 'VT (gris: basal)', { c: 'k m' }) + R(S, gx, gy, gw, 12, { dolgu: 'line', r: 3 })
        + R(S, gx, gy, gw * Math.min(1, vtOran), 12, { dolgu: 'basic', r: 3 });
      return s;
    },
    metin: (p) => (+p.dal === 3 ? 'Cuando la distensibilidad pulmonar disminuye, la presión alcanza antes el umbral; el ciclado es precoz y el VT administrado disminuye. [[K7 s. 2522]]' : ok('basinc', Math.min(2, +p.dal)))
      + ' Las curvas son un modelo esquemático; el libro no da cifras para estas situaciones.'
  });

  /* ---------- karar ağacı yardımcısı (Şekil 58–2 ve 58–3 konusu) ---------- */
  function karo(S, cx, cy, w, h, yazi, on) {
    return P(S, `M${cx} ${cy - h / 2}L${cx + w / 2} ${cy}L${cx} ${cy + h / 2}L${cx - w / 2} ${cy}Z`, { dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'muted', w: on ? 2.2 : 1.4 })
      + S.t(cx, cy - 4, yazi, { a: 'middle', c: 'k b', lh: 17 });
  }
  function mini(S, tur, x, y, w, h) {
    const sx = (u) => x + u * w, sy = (v) => y + h - v * h;
    const iz = (f, renk, y0 = 0, hh = 1) => { const pts = []; for (let k = 0; k <= 80; k++) { const u = k / 80; pts.push([sx(u), sy(y0 + f(u) * hh)]); } return S.cizgi(pts, { renk, w: 2 }); };
    if (tur === 'vc') return iz((u) => 0.9 * tepe(u, 0.12, 0.42, 0.02), 'basic', 0.55, 0.42) + iz((u) => (u > 0.12 && u < 0.54 ? 0.2 + (u - 0.12) * 1.6 : 0.05 + 0.6 * Math.exp(-(u - 0.54) / 0.03) * (u > 0.54)), 'accent', 0, 0.5) + S.t(x - 2, y + 12, 'V̇', { a: 'end', c: 'k m' }) + S.t(x - 2, y + h - 2, 'P', { a: 'end', c: 'k m' });
    if (tur === 'pc') return iz((u) => 0.9 * tepe(u, 0.12, 0.42, 0.02), 'accent', 0.55, 0.42) + iz((u) => (u > 0.12 && u < 0.54 ? 0.95 * Math.exp(-(u - 0.12) / 0.12) : 0), 'basic', 0.02, 0.5) + S.t(x - 2, y + 12, 'P', { a: 'end', c: 'k m' }) + S.t(x - 2, y + h - 2, 'V̇', { a: 'end', c: 'k m' });
    if (tur === 'tc') return iz((u) => (u > 0.1 && u < 0.9 ? 0.35 + 0.3 * (Math.sin(u * 70) > 0 ? 1 : 0) : 0.1), 'accent');
    const dizi = { csv: 'sss', imv: 'zsz', cmv: 'zzz' }[tur];
    let s = '';
    Array.from(dizi).forEach((c, k) => { const z = c === 'z'; s += iz((u) => (z ? 0.85 : 0.4) * tepe(u, k / 3 + 0.04, z ? 0.18 : 0.14, 0.04), z ? 'clin' : 'basic'); });
    return s;
  }
  /* yer: D1, D2 karoları ve üç sonuç kutusu */
  const agacYer = (d) => d
    ? { D1: [120, 92], D2: [120, 262], dw: 214, dh: 100, O: [ { x: 240, y: 42, w: 112, h: 104 }, { x: 240, y: 212, w: 112, h: 104 }, { x: 50, y: 352, w: 140, h: 104 } ] }
    : { D1: [130, 116], D2: [390, 116], dw: 206, dh: 104, O: [ { x: 60, y: 204, w: 140, h: 112 }, { x: 320, y: 204, w: 140, h: 112 }, { x: 540, y: 60, w: 96, h: 112 } ] };
  function agac(S, A, k) {
    /* A: {d1, d2, e:[D1→O1, D1→D2, D2→O2, D2→O3], o:[{ad, mini}], denklem}; k: {d2:bool, o:0|1|2, vurgu} */
    const L = agacYer(S.dar), [x1, y1] = L.D1, [x2, y2] = L.D2, hw = L.dw / 2, hh = L.dh / 2;
    const ed = (pts, on, lab, lx, ly, an) => S.ok(pts, { renk: on ? 'accent' : 'muted', w: on ? 3 : 1.5 }) + S.t(lx, ly, lab, { c: 'b k', renk: on ? 'accent' : 'muted', a: an });
    let s = '';
    if (A.denklem) s += S.rozet(S.w / 2, 20, A.denklem, { w: S.dar ? 220 : 240 });
    const O = L.O;
    if (S.dar) {
      s += ed([ [x1 + hw, y1], [O[0].x - 2, y1] ], k.o === 0, A.e[0], x1 + hw + 8, y1 - 16, 'end')
        + ed([ [x1, y1 + hh], [x1, y2 - hh - 2] ], k.d2, A.e[1], x1 + 8, y1 + hh + 26)
        + ed([ [x2 + hw, y2], [O[1].x - 2, y2] ], k.o === 1, A.e[2], x2 + hw + 8, y2 - 16, 'end')
        + ed([ [x2, y2 + hh], [x2, O[2].y - 2] ], k.o === 2, A.e[3], x2 + 8, y2 + hh + 24);
    } else {
      s += ed([ [x1, y1 + hh], [x1, O[0].y - 2] ], k.o === 0, A.e[0], x1 + 8, y1 + hh + 24)
        + ed([ [x1 + hw, y1], [x2 - hw - 2, y1] ], k.d2, A.e[1], (x1 + x2) / 2, y1 - 8, 'middle')
        + ed([ [x2, y2 + hh], [x2, O[1].y - 2] ], k.o === 1, A.e[2], x2 + 8, y2 + hh + 24)
        + ed([ [x2 + hw, y2], [O[2].x - 2, y2] ], k.o === 2, A.e[3], x2 + hw + 2, y2 - 8);
    }
    s += karo(S, x1, y1, L.dw, L.dh, A.d1, true) + karo(S, x2, y2, L.dw, L.dh, A.d2, k.d2);
    O.forEach((b, j) => {
      const on = k.o === j;
      s += R(S, b.x, b.y, b.w, b.h, { dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.2 : 1.4, r: 8 })
        + S.t(b.x + b.w / 2, b.y + 20, A.o[j].ad, { a: 'middle', c: 'b k', lh: 16 })
        + mini(S, A.o[j].mini, b.x + 22, b.y + 50, b.w - 34, b.h - 60);
    });
    return s;
  }

  /* ---------- 6) Kontrol değişkeni (Şekil 58–2 konusu) ---------- */
  const KON = { d1: ['¿VT y flujo', 'preajustados?'], d2: ['¿Presión preajustada o', 'proporcional al esfuerzo?'], e: ['Sí', 'No', 'Sí', 'No'],
    o: [{ ad: ['Volumen', '(control)'], mini: 'vc' }, { ad: ['Presión', '(control)'], mini: 'pc' }, { ad: ['Tiempo', '(control)'], mini: 'tc' }], denklem: 'P = E × V + R × V̇' };
  VIZ.yb05b_kontrol = (el) => SEKIL.adim(el, {
    baslik: 'Árbol de decisión para identificar la variable de control', vb: [640, 330], vbDar: [360, 466], oto: false,
    ortak: (S, i) => agac(S, KON, [{ d2: false, o: 0 }, { d2: true, o: 1 }, { d2: true, o: 1 }, { d2: true, o: 2 }][i]),
    adimlar: [
      { ad: 'Volumen programado', metin: ok('kontrol', 0) + ' Ejemplo: asistida-controlada por volumen y SIMV por volumen. [[K7 s. 2524]]' },
      { ad: 'Presión programada', metin: ok('kontrol', 1) + ' Ejemplo: CPAP, presión de soporte, control de volumen regulado por presión. [[K7 s. 2524]]' },
      { ad: 'Proporcional al esfuerzo', metin: 'La presión que varía de forma proporcional al esfuerzo también es control de presión: compensación automática del tubo, ventilación asistida proporcional, soporte ventilatorio ajustado neuralmente. [[K7 s. 2524]]' },
      { ad: 'Ninguna', metin: ok('kontrol', 2) + ' Ejemplo: ventilación percusiva intrapulmonar. [[K7 s. 2524]]' }
    ]
  });

  /* ---------- 7) Soluk dizisi (Şekil 58–3 konusu) ---------- */
  const DIZ = { d1: ['¿El paciente determina', 'el disparo y el ciclado?'], d2: ['¿Puede el aparato iniciar', 'y terminar una respiración?'], e: ['No', 'Sí', 'No', 'Sí'],
    o: [{ ad: ['CMV', 'solo oblig.'], mini: 'cmv' }, { ad: ['CSV', 'solo espont.'], mini: 'csv' }, { ad: ['IMV', 'mixta'], mini: 'imv' }] };
  VIZ.yb05b_dizi = (el) => SEKIL.adim(el, {
    baslik: 'Árbol de decisión para identificar la secuencia respiratoria', vb: [640, 330], vbDar: [360, 466], oto: false,
    ortak: (S, i) => agac(S, DIZ, [{ d2: true, o: 1 }, { d2: true, o: 2 }, { d2: false, o: 0 }][i]),
    adimlar: [
      { ad: 'CSV', metin: ok('dizi', 0) + ' Ejemplo: ventilación con presión de soporte (PC-CSV). [[K7 s. 2529–2530]]' },
      { ad: 'IMV', metin: ok('dizi', 1) + ' Ejemplo: SIMV [[K7 s. 2527]] y APRV (generalmente PC-IMV). [[K7 s. 2531]]' },
      { ad: 'CMV', metin: ok('dizi', 2) + ' Ejemplo: asistida-controlada (VC-CMV). [[K7 s. 2529]]' }
    ]
  });

  /* ---------- 8) IMV: zorunlu hız ve işin paylaşılması ---------- */
  VIZ.yb05b_imv = (el) => SEKIL.sahne(el, {
    baslik: 'Frecuencia obligatoria y soporte mecánico', vb: [640, 300], vbDar: [360, 330], hareket: true, sure: 30,
    secenek: secim('h', 'Paciente', ['Fuerte', 'Cansado / débil']),
    param: [{ id: 'r', ad: 'FR obligatoria', min: 1, max: 12, adim: 1, deger: 10, birim: 'resp/min' }],
    ciz: (S, t, p) => {
      const d = S.dar, x = d ? 36 : 50, w = d ? 312 : 570, gerek = 12, Vs = p.h === '0' ? 0.5 : 0.2;
      const hasta = Math.min(gerek - p.r, 30 * Vs), nS = Math.round(Math.max(0, hasta) / Vs);
      const M = p.r / 2, N = Math.max(1, Math.round(M + nS / 2)), Mi = Math.round(M);
      const zor = new Set(); for (let k = 0; k < Mi; k++) zor.add(Math.floor((k * N) / Mi));
      const nef = Array.from({ length: N }, (_, k) => ({ b: 0.5 + (k * 30) / N, z: zor.has(k) }));
      const A = serit(S, { x, w, y: 46, h: d ? 110 : 120, t0: 0, t1: 30, v0: 0, v1: 1, sifir: 0, ad: 'Volumen de cada respiración (esquemático)' });
      let s = A.s;
      nef.forEach((n) => {
        const dur = n.z ? 1.2 : 0.95, amp = n.z ? 0.85 : Vs * 1.3;
        const pts = []; for (let k = 0; k <= 40; k++) { const z = n.b + (k / 40) * (dur + 0.6); pts.push([A.X(z), A.Y(amp * tepe(z, n.b, dur * 0.55, dur * 0.45))]); }
        s += `<path d="${S.d(pts)}Z" style="fill:${S.renk(n.z ? 'clin-soft' : 'basic-soft')};stroke:${S.renk(n.z ? 'clin' : 'basic')};stroke-width:2;opacity:${n.b <= (t % 30) ? 1 : 0.35}"/>`;
      });
      [0, 10, 20, 30].forEach((v) => { s += S.t(A.X(v), 46 + (d ? 110 : 120) + 18, v + ' s', { a: v ? (v === 30 ? 'end' : 'middle') : 'start', c: 'k m' }); });
      s += imlec(S, A.X(t % 30), 40, 46 + (d ? 110 : 120) + 4);
      const by = d ? 238 : 226, bw = w, mak = p.r / gerek, has = Math.max(0, hasta) / gerek;
      s += S.t(x, by - 10, 'Necesidad de ventilación minuto', { c: 'b k' })
        + R(S, x, by, bw, 24, { dolgu: 'paper', renk: 'line', r: 4 })
        + R(S, x, by, bw * mak, 24, { dolgu: 'clin', r: 4 }) + R(S, x + bw * mak, by, bw * has, 24, { dolgu: 'basic', r: 4 });
      const eks = 1 - mak - has;
      if (eks > 0.01) s += R(S, x + bw * (mak + has), by, bw * eks, 24, { dolgu: 'crit-soft', renk: 'crit', kesik: true, r: 4 }) + S.t(x + bw - 6, by + 17, 'déficit', { a: 'end', c: 'b k', renk: 'crit' });
      s += R(S, x, by + 36, 12, 12, { dolgu: 'clin', r: 2 }) + S.t(x + 18, by + 47, 'aparato (obligatoria)', { c: 'k' })
        + R(S, x + (d ? 150 : 170), by + 36, 12, 12, { dolgu: 'basic', r: 2 }) + S.t(x + (d ? 168 : 188), by + 47, 'paciente (espontánea)', { c: 'k' });
      return s;
    },
    metin: (p) => (p.h === '1' && p.r <= 4 ? ok('imv', 2) : p.r >= 10 ? ok('imv', 0) : p.r <= 2 ? ok('imv', 1)
      : 'A frecuencias intermedias, el trabajo se reparte entre el aparato y el paciente; la frecuencia obligatoria se ajusta para mantener la ventilación minuto deseada. [[K7 s. 2527]]')
      + ' Las proporciones son esquemáticas.'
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
    baslik: 'Presión y volumen al disminuir la distensibilidad', vb: [640, 320], vbDar: [360, 486], hareket: true, sure: 3,
    secenek: secim('dal', 'Variable de control', ['Control de presión', 'Control de volumen']),
    param: [{ id: 'c', ad: 'Distensibilidad pulmonar (respecto a la normal)', min: 30, max: 100, adim: 5, deger: 100, birim: '%' }],
    ciz: (S, t, p) => {
      const mod = +p.dal, z = pcIz(mod, p.c / 100), g = pcIz(mod, 1), d = S.dar, x = d ? 40 : 50, w = d ? 306 : 380, tc = t % 3;
      const A = serit(S, { x, w, y: 34, h: d ? 64 : 70, t0: 0, t1: 3, v0: 0, v1: 40, ad: 'Presión de la vía aérea', izler: [{ f: g.Pw, renk: 'muted', soluk: true }, { f: z.Pw, renk: 'accent', w: 2.8 }] });
      const fy = d ? 124 : 130, fh = d ? 70 : 74;
      const B = serit(S, { x, w, y: fy, h: fh, t0: 0, t1: 3, v0: -2.2, v1: 1.2, sifir: 0, ad: 'Flujo', izler: [{ f: g.Fl, renk: 'muted', soluk: true }, { f: z.Fl, renk: 'basic', w: 2.4 }] });
      const hy = d ? 222 : 232, hh = d ? 56 : 60;
      const C = serit(S, { x, w, y: hy, h: hh, t0: 0, t1: 3, v0: 0, v1: 0.5, sifir: 0, ad: 'Volumen', izler: [{ f: g.V, renk: 'muted', soluk: true }, { f: z.V, renk: 'basic', dolgu: 'basic-soft', w: 2.4 }] });
      let s = A.s + B.s + C.s + imlec(S, A.X(tc), 28, hy + hh + 4) + S.t(x + w, hy + hh + 22, 'tiempo → · gris: distensibilidad basal', { a: 'end', c: 'k m' });
      const cx = d ? 112 : 545, cy = d ? 410 : 150, sc = d ? 0.78 : 0.95;
      s += akciger(S, cx, cy, sc * (0.75 + 0.25 * p.c / 100), z.V(tc) / 0.45, { sert: p.c < 70 });
      const vt = z.VT / g.VT, pt = (z.Pt - PCm.PEEP) / (g.Pt - PCm.PEEP);
      const rx = d ? 260 : 545, ry = d ? 360 : 262;
      const sab = mod ? 'VT constante' : 'presión constante';
      const deg = mod ? (pt > 1.05 ? 'presión máxima ↑' : 'presión máxima basal') : (vt < 0.95 ? 'VT ↓' : 'VT basal');
      s += S.rozet(rx, ry, sab, { dolgu: 'paper', renk: 'line', w: 120 }) + S.rozet(rx, ry + 32, deg, { dolgu: (mod ? pt > 1.05 : vt < 0.95) ? 'crit-soft' : 'ok-soft', renk: (mod ? pt > 1.05 : vt < 0.95) ? 'crit' : 'ok', w: 140 });
      return s;
    },
    metin: (p) => ok('pc', +p.dal) + ' Las curvas son un modelo esquemático; el libro no da cifras.'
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
    baslik: 'Respiración con presión de soporte e IMV + PSV', vb: [640, 330], vbDar: [360, 360], hareket: true, sure: 9.3,
    secenek: secim('dal', 'Soporte ventilatorio', ['PSV pura', 'IMV + PSV']),
    param: [{ id: 'e', ad: 'Esfuerzo del paciente (relativo)', min: 0, max: 2, adim: 0.5, deger: 1 }],
    ciz: (S, t, p) => {
      const d = S.dar, x = d ? 40 : 54, w = d ? 308 : 566, T = 9.3, tc = t % T;
      const ns = p.dal === '0' ? [psvN(0.6, p.e), psvN(3.6, p.e * 0.55), psvN(6.6, Math.min(2, p.e * 1.4))] : [imvM(0.6), psvN(3.6, p.e), imvM(6.6)];
      const A = serit(S, { x, w, y: 46, h: d ? 76 : 84, t0: 0, t1: T, v0: -8, v1: 30, isaret: [5, 20], ad: 'Presión de la vía aérea (cmH₂O)', izler: [{ f: (z) => psvAl(ns, z).P, renk: 'accent', w: 2.6 }] });
      const fy = d ? 156 : 164, fh = d ? 80 : 86;
      const B = serit(S, { x, w, y: fy, h: fh, t0: 0, t1: T, v0: -2.4, v1: 1.4, sifir: 0, ad: 'Flujo', izler: [{ f: (z) => psvAl(ns, z).F, renk: 'basic', w: 2.4 }] });
      const hy = d ? 268 : 280, hh = d ? 50 : 34;
      const C = serit(S, { x, w, y: hy, h: hh, t0: 0, t1: T, v0: 0, v1: 0.9, sifir: 0, ad: 'Volumen', izler: [{ f: (z) => psvAl(ns, z).V, renk: 'basic', dolgu: 'basic-soft', w: 2.2 }] });
      let s = A.s + B.s + C.s;
      ns.forEach((n, k) => {
        s += S.rozet(A.X(n.b + 0.5), A.Y(-8) - 12, n.tip, { dolgu: n.tip === 'M' ? 'clin-soft' : 'basic-soft', renk: n.tip === 'M' ? 'clin' : 'basic', w: 26 });
        if (n.tip === 'S') {
          const xc = B.X(n.b + n.uc);
          s += P(S, `M${S.f(B.X(n.b))} ${S.f(B.Y(0.25 * n.Fp))}H${S.f(xc + 10)}`, { renk: 'crit', w: 1.3, kesik: true }) + nokta(S, xc, B.Y(0.25 * n.Fp), 'crit');
          if (k === 1 || (p.dal === '0' && k === 0)) s += S.t(xc + 12, B.Y(0.25 * n.Fp) + 4, '25%', { c: 'b k', renk: 'crit' });
        }
      });
      const s0 = ns.find((n) => n.tip === 'S'), ax = A.X(s0.b + s0.uc + 0.35);
      s += S.ok([ [ax, A.Y(5)], [ax, A.Y(20)] ], { renk: 'accent', w: 1.6, cift: true }) + S.t(ax + 6, A.Y(12.5) + 5, '+15 de soporte', { c: 'b k', renk: 'accent' });
      s += imlec(S, A.X(tc), 40, hy + hh + 4) + nokta(S, A.X(tc), A.Y(psvAl(ns, tc).P));
      return s;
    },
    metin: (p) => (p.dal === '0' ? ok('psv', 0) + ' ' + ok('psv', 1) + ' Al cambiar el esfuerzo, el VT varía con la misma presión de soporte. [[K7 s. 2530]]'
      : ok('psv', 2) + ' Las respiraciones M (mecánicas) se administran con el VT programado; el volumen de la respiración E (espontánea) depende del esfuerzo y de la mecánica pulmonar. [[K7 s. 2531]]')
  });

  /* ---------- 11) Zaman çevrimi ve akım çevrimi ---------- */
  VIZ.yb05b_bitis = (el) => SEKIL.sahne(el, {
    baslik: 'Ciclado en los trazados de presión y flujo', vb: [640, 290], vbDar: [360, 310], hareket: true, sure: 3,
    secenek: secim('dal', 'Criterio de ciclado', ['Tiempo (PCV)', 'Flujo (PSV)']),
    param: [{ id: 'k', ad: 'Constante de tiempo pulmonar (R × C, relativa)', min: 1, max: 3, adim: 0.5, deger: 1.5, birim: '×' }],
    ciz: (S, t, p) => {
      const d = S.dar, x = d ? 40 : 50, w = d ? 306 : 570, tc = t % 3, zaman = p.dal === '0';
      const tau = 0.2 * p.k, Ti = 1.2, uc = zaman ? Ti : tau * Math.log(4), b = 0.3, Vc = tau * (1 - Math.exp(-uc / tau));
      const Fl = (z) => { const u = z - b; if (u < 0) return 0; if (u < uc) return Math.exp(-u / tau) * yum(u / 0.04); const v = u - uc; return -(Vc / tau) * Math.exp(-v / tau) * yum(v / 0.03); };
      const Pw = (z) => { const u = z - b; if (u < 0) return 5; if (u < uc) return 5 + 15 * yum(u / 0.05); return 5 + 15 * Math.exp(-(u - uc) / 0.05); };
      const A = serit(S, { x, w, y: 36, h: d ? 76 : 80, t0: 0, t1: 3, v0: 0, v1: 24, ad: 'Presión de la vía aérea', izler: [{ f: Pw, renk: 'accent', w: 2.8 }] });
      const fy = d ? 150 : 152, fh = d ? 110 : 96;
      const bant = [];
      if (zaman) { const sifirT = b - tau * Math.log(0.04); if (sifirT < b + Ti) bant.push({ t1: sifirT, t2: b + Ti, renk: 'warn-soft', ad: d ? 'sin flujo' : 'sin flujo, aún queda tiempo', yrenk: 'warn' }); }
      const B = serit(S, { x, w, y: fy, h: fh, t0: 0, t1: 3, v0: -1.6, v1: 1.1, sifir: 0, ad: 'Flujo inspiratorio', bantlar: bant, izler: [{ f: Fl, renk: 'basic', w: 2.6 }] });
      let s = A.s + B.s, cx = A.X(b + uc);
      s += P(S, `M${S.f(cx)} 30V${fy + fh + 4}`, { renk: 'crit', w: 1.6, kesik: true }) + S.t(cx + 5, A.Y(22) + 2, zaman ? 'fin del tiempo fijado' : 'ciclado', { c: 'b k', renk: 'crit' });
      if (!zaman) s += P(S, `M${S.f(B.X(b))} ${S.f(B.Y(0.25))}H${S.f(cx + 30)}`, { renk: 'crit', w: 1.3, kesik: true }) + S.t(cx + 34, B.Y(0.25) + 5, '25% del flujo máximo', { c: 'b k', renk: 'crit' });
      s += imlec(S, A.X(tc), 30, fy + fh + 4) + nokta(S, B.X(tc), B.Y(Fl(tc)), 'basic');
      s += S.t(x + w, fy + fh + 24, 'tiempo →', { a: 'end', c: 'k m' });
      return s;
    },
    metin: (p) => (p.dal === '0' ? ok('bitis', 0) + ' Aunque el flujo se detenga antes del tiempo programado, el aparato no pasa a la espiración hasta que este se cumple. [[K7 s. 2529]]'
      : ok('bitis', 1) + ' ' + ok('bitis', 2)) + ' El control deslizante de la constante de tiempo es esquemático.'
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
    baslik: 'Relación de tiempos, atrapamiento aéreo y liberación', vb: [640, 340], vbDar: [360, 370], hareket: true, sure: 12,
    secenek: secim('dal', 'Temporización', ['I:E 1:3', 'I:E 1,5:1 (VRI)', 'APRV']),
    ciz: (S, t, p) => {
      const i = +p.dal, sim = irvSim(i), d = S.dar, x = d ? 40 : 54, w = d ? 306 : 566, T = sim.T, tc = t % T, apr = i === 2;
      const A = serit(S, { x, w, y: 60, h: d ? 60 : 66, t0: 0, t1: T, v0: 0, v1: 24, isaret: apr ? [5, 20] : [], ad: apr ? 'Presión de la vía aérea (cmH₂O)' : 'Presión de la vía aérea', izler: [{ f: (z) => irvAl(sim, z, 1), renk: 'accent', w: 2.6 }] });
      const fy = d ? 148 : 158, fh = d ? 76 : 80;
      const B = serit(S, { x, w, y: fy, h: fh, t0: 0, t1: T, v0: -1.1, v1: 1.1, sifir: 0, ad: 'Flujo', izler: [{ f: (z) => irvAl(sim, z, 2), renk: 'basic', w: 2.2 }] });
      const hy = d ? 254 : 270, hh = d ? 56 : 46;
      const C = serit(S, { x, w, y: hy, h: hh, t0: 0, t1: T, v0: 0, v1: 0.8, sifir: 0, ad: 'Volumen pulmonar', izler: [{ f: (z) => irvAl(sim, z, 3), renk: 'basic', dolgu: 'basic-soft', w: 2.2 }] });
      let s = A.s + B.s + C.s;
      if (!apr) {
        const yI = 30, e = sim.per;
        s += P(S, `M${S.f(A.X(0))} ${yI + 6}v-6H${S.f(A.X(sim.Ti))}v6`, { renk: 'accent', w: 1.6 }) + S.t(A.X(sim.Ti / 2), yI - 4, 'İ', { a: 'middle', c: 'b k', renk: 'accent' })
          + P(S, `M${S.f(A.X(sim.Ti) + 3)} ${yI + 6}v-6H${S.f(A.X(e))}v6`, { renk: 'clin', w: 1.6 }) + S.t(A.X((sim.Ti + e) / 2), yI - 4, 'E', { a: 'middle', c: 'b k', renk: 'clin' })
          + S.t(x + w, yI - 4, i === 0 ? 'İ:E = 1:3' : 'İ:E = 1,5:1', { a: 'end', c: 'b k' });
        const sonlar = [1, 2, 3].map((k) => [C.X(k * e - 0.01), C.Y(irvAl(sim, k * e - 0.01, 3))]);
        s += S.cizgi([ [C.X(0), C.Y(0)], ...sonlar ], { renk: i ? 'crit' : 'muted', w: 1.6, kesik: true });
        if (i === 1) {
          const e1 = 2 * e - 0.01;
          s += nokta(S, B.X(e1), B.Y(irvAl(sim, e1, 2)), 'crit') + S.t(B.X(e1) + 8, B.Y(irvAl(sim, e1, 2)) + 18, d ? 'nuevo ciclo aún con flujo' : 'nueva respiración antes de que el flujo llegue a cero → PEEP intrínseca', { c: 'b k', renk: 'crit' })
            + S.t(x + w, hy + 14, 'CRF ↑ (aire atrapado)', { a: 'end', c: 'b k', renk: 'crit' });
        }
      } else {
        const r1 = sim.Ti + sim.per, r2 = 2 * sim.per;
        s += P(S, `M${S.f(A.X(r1))} 30H${S.f(A.X(r2))}`, { renk: 'clin', w: 3 }) + S.t(A.X(r2) + 4, 34, 'liberación breve', { c: 'b k', renk: 'clin' })
          + (d ? '' : S.t(A.X(0.1), 34, 'respiración espontánea en el nivel alto', { c: 'b k', renk: 'accent' }));
        const e1 = sim.per - 0.01;
        s += nokta(S, B.X(e1), B.Y(irvAl(sim, e1, 2)), 'crit') + S.t(B.X(e1) + 8, B.Y(irvAl(sim, e1, 2)) + 22, d ? 'oto-PEEP' : 'la presión aumenta antes de que cese el flujo espiratorio (auto-PEEP)', { c: 'b k', renk: 'crit' });
      }
      s += imlec(S, A.X(tc), 40, hy + hh + 4) + S.t(x + w, hy + hh + 22, 'tiempo → · esquemático', { a: 'end', c: 'k m' });
      return s;
    },
    metin: (p) => (p.dal === '2' ? ok('irv', 1) + ' En el dibujo del libro, el nivel alto es de unos 20 y el de liberación, de unos 5 cmH₂O. [[K7 s. 2532]]'
      : ok('irv', 0) + (p.dal === '1' ? ' Si una nueva respiración comienza antes de que el pulmón se vacíe hasta la presión basal, el atrapamiento aéreo genera PEEP intrínseca y la CRF aumenta hasta un nuevo equilibrio. [[K7 s. 2532]]' : ''))
  });
})();
