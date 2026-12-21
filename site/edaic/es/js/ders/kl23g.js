(() => {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const r1 = v => Math.round(v * 10) / 10;
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  // döngü zamanı; azaltılmış harekette (t ≥ döngü) son durum gösterilir
  const zm = (t, s) => t >= 90 || t === s ? s - 0.01 : t % s;
  const P = (S, d, fill, stroke, w = 1.6, op = 1, dash) => `<path d="${d}" style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${w};opacity:${op};stroke-linejoin:round;stroke-linecap:round${dash ? ';stroke-dasharray:' + dash : ''}"/>`;
  const E = (S, cx, cy, rx, ry, fill, stroke, w = 1.4, rot = 0, op = 1) => `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(Math.max(rx, 0.1))}" ry="${r1(Math.max(ry, 0.1))}"${rot ? ` transform="rotate(${r1(rot)} ${r1(cx)} ${r1(cy)})"` : ''} style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${w};opacity:${op}"/>`;
  const L = pts => 'M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L');
  // Catmull-Rom eğrisi (yumuşak kontur)
  const sm = (p, z) => {
    const n = p.length, g = i => z ? p[(i + n) % n] : p[cl(i, 0, n - 1)];
    let d = `M${r1(p[0][0])} ${r1(p[0][1])}`;
    for (let i = 0; i < (z ? n : n - 1); i++) {
      const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
      d += `C${r1(b[0] + (c[0] - a[0]) / 6)} ${r1(b[1] + (c[1] - a[1]) / 6)} ${r1(c[0] - (e[0] - b[0]) / 6)} ${r1(c[1] - (e[1] - b[1]) / 6)} ${r1(c[0])} ${r1(c[1])}`;
    }
    return d + (z ? 'Z' : '');
  };
  // iki eğri arasındaki doku katmanı (kas, yağ); egim: lif yönü
  const bant = (S, x0, x1, ust, alt, fill, stroke, op = 1) => {
    const a = [], b = [];
    for (let i = 0; i <= 24; i++) { const x = x0 + (x1 - x0) * i / 24; a.push([x, ust(x)]); b.push([x, alt(x)]); }
    return P(S, L(a.concat(b.reverse())) + 'Z', fill, stroke, 1.2, op);
  };
  const kas = (S, x0, x1, ust, alt, egim = 18, op = 1) => {
    let s = bant(S, x0, x1, ust, alt, 'crit-soft', 'crit', op);
    for (let x = x0 + 12; x + Math.abs(egim) < x1 - 6; x += 24) {
      const x2 = x + egim;
      s += P(S, L([ [x, ust(x) + (alt(x) - ust(x)) * 0.25], [x2, ust(x2) + (alt(x2) - ust(x2)) * 0.75]]), 'none', 'crit', 1, 0.3 * op);
    }
    return s;
  };
  const kemikCubuk = (S, pts, w = 14) => P(S, sm(pts), 'none', 'warn', w) + P(S, sm(pts), 'none', 'warn-soft', w - 5);
  // ultrason kemik yüzeyi: parlak hat + akustik gölge
  const kemikYuzey = (S, pts, alt) => P(S, sm(pts) + `L${r1(pts[pts.length - 1][0])} ${alt}L${r1(pts[0][0])} ${alt}Z`, 'muted', 'none', 0, 0.13) + P(S, sm(pts), 'none', 'warn', 5);
  const sivi = (S, cx, cy, rx, ry, rot = 0) => E(S, cx, cy, rx, ry, 'clin-soft', 'clin', 1.6, rot, 0.92);
  const sinir = (S, x, y, r = 6) => E(S, x, y, r, r, 'accent-soft', 'accent', 2);
  const igne = (S, a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1;
    const h = [a[0] - dx / n * 24, a[1] - dy / n * 24];
    return P(S, L([h, a]), 'none', 'muted', 8) + P(S, L([a, b]), 'none', 'ink', 2.4);
  };
  // lineer ya da konveks prob (cx: orta, y: temas yüzeyi, w: taban genişliği)
  const prob = (S, cx, y, w, konveks) => {
    const h = 42, ust = w * 0.42;
    const taban = konveks ? `Q${r1(cx)} ${r1(y + 10)} ${r1(cx - w / 2)} ${r1(y)}` : `L${r1(cx - w / 2)} ${r1(y)}`;
    return P(S, `M${r1(cx - w / 2)} ${r1(y)}L${r1(cx - ust / 2)} ${r1(y - h)}L${r1(cx + ust / 2)} ${r1(y - h)}L${r1(cx + w / 2)} ${r1(y)}${taban}Z`, 'chip', 'ink', 1.6)
      + P(S, L([ [cx, y - h], [cx, y - h - 18]]), 'none', 'muted', 4);
  };
  const isin = (S, x0, x1, y0, y1) => P(S, L([ [x0, y0], [x0, y1], [x1, y1], [x1, y0]]), 'none', 'muted', 1.2, 0.7, '5 5');
  const yelpaze = (S, cx, cy, r0, r1_, aci) => {
    const p = (r, a) => [cx + r * Math.sin(a), cy + r * Math.cos(a)];
    const a = aci * Math.PI / 180, A = [p(r0, -a), p(r1_, -a), p(r1_, a), p(r0, a)];
    return P(S, `M${r1(A[0][0])} ${r1(A[0][1])}L${r1(A[1][0])} ${r1(A[1][1])}A${r1_} ${r1_} 0 0 0 ${r1(A[2][0])} ${r1(A[2][1])}L${r1(A[3][0])} ${r1(A[3][1])}`, 'none', 'muted', 1.2, 0.7, '5 5');
  };
  const rozet = (S, x, y, n) => E(S, x, y, 10.5, 10.5, 'ink', 'none') + S.t(x, y + 5, String(n), {a: 'middle', c: 'k b', renk: 'paper'});
  const duz = t => Array.isArray(t) ? t.join(' ') : t;

  /* Yerleşim: geniş ekranda işaretçi çizgili etiketler; dar ekranda çizim küçülür,
     etiketler numaralanıp çizimin altına iki sütun liste olarak yazılır. */
  function yerlesim(S, H, art, etk, kirp = [0, 640]) {
    if (!S.dar) {
      return art + etk.map(e => {
        let s = '';
        if (e.ax != null) {
          const sx = e.x + (e.a === 'end' ? 5 : e.a === 'middle' ? 0 : -5);
          const sy = e.a === 'middle' ? (e.ay > e.y ? e.y + 5 : e.y - 16) : e.y - 5;
          s += P(S, L([ [sx, sy], [e.ax, e.ay]]), 'none', 'muted', 1, 0.85) + E(S, e.ax, e.ay, 2.6, 2.6, 'ink', 'none');
        }
        return s + S.t(e.x, e.y, e.t, {a: e.a, c: e.c || 'k', renk: e.r, r: e.rot});
      }).join('');
    }
    const k = S.w / (kirp[1] - kirp[0]), ox = kirp[0], num = etk.filter(e => e.ax != null);
    let s = `<g transform="translate(${r1(-ox * k)} 0) scale(${r1(k * 1000) / 1000})">${art}</g>`;
    etk.filter(e => e.ax == null && !e.gizle).forEach(e => { s += S.t((e.x - ox) * k, e.y * k + 4, duz(e.t), {a: e.a, c: 'k', renk: e.r}); });
    num.forEach((e, n) => { s += rozet(S, (e.ax - ox) * k, e.ay * k, n + 1); });
    const y0 = H * k + 26, cw = S.w / 2;
    num.forEach((e, n) => {
      const x = 4 + (n % 2) * cw, y = y0 + Math.floor(n / 2) * 25;
      s += rozet(S, x + 11, y - 5, n + 1) + S.t(x + 26, y, duz(e.t), {c: 'k', renk: e.r});
    });
    return s;
  }

  // Altyazılar, sayfanın betiksiz okunabilen kaynaklı paragraflarından gelir.
  function kur(el, o) {
    const viz = el.closest('.viz');
    const caps = Array.from(el.children, n => n.innerHTML);
    const satir = Math.ceil((o.nDar || 8) / 2);
    const vb = dar => o.yerel ? (dar ? o.vbDar : o.vb) : dar ? [400, Math.ceil(o.H * 400 / ((o.kirp || [0, 640])[1] - (o.kirp || [0, 640])[0]) + satir * 25 + 14)] : [640, o.H];
    const baslik = viz.querySelector('h3').textContent;
    const ciz = (S, i, t) => { const r = o.ciz(S, i, t); return o.yerel ? r : yerlesim(S, o.H, r.art, r.etk, o.kirp); };
    if (o.sira) {
      return SEKIL.adim(el, {vb, baslik, oto: false, hareket: !!o.hareket,
        adimlar: o.adlar.map((ad, i) => ({ad, metin: caps[i], ciz: (S, t) => ciz(S, i, t)}))});
    }
    return SEKIL.sahne(el, {vb, baslik, hareket: !!o.hareket, sure: o.sure,
      secenek: {id: 'd', ad: o.secAd || 'Vista', liste: o.adlar.map((ad, i) => ({ad, d: String(i)}))},
      ciz: (S, t, p) => ciz(S, +p.d, t), metin: p => caps[+p.d]});
  }

  /* ---------- boyun zemini (yandan bakış, ön taraf sağda; K7 Şekil 46–67) ---------- */
  const SKM_ARKA = [ [262, 72], [470, 296]];
  const NOKTA = [356, 192];
  function boyunZemin(S, omurOp = 1) {
    let s = '';
    for (let k = 0; k < 6; k++) {
      const y = 48 + k * 44;
      s += P(S, sm([ [72, y - 14], [96, y - 16], [118, y - 13], [121, y], [118, y + 13], [96, y + 15], [72, y + 13], [69, y]], true), 'warn-soft', 'warn', 1.6, omurOp)
        + E(S, 128, y, 10, 7, 'warn-soft', 'warn', 1.4, 0, omurOp);
    }
    s += P(S, sm([ [196, 6], [236, 14], [266, 30], [272, 50], [262, 70], [250, 74], [238, 52], [214, 30]], true), 'warn-soft', 'warn', 1.6)
      + kemikCubuk(S, [ [248, 304], [330, 294], [420, 304], [510, 298], [600, 290]], 18)
      + P(S, sm([ [254, 70], [286, 58], [430, 172], [596, 282], [566, 300], [528, 290], [502, 302], [466, 300], [356, 196]], true), 'crit-soft', 'crit', 1.4, 0.88);
    for (let u = 0.25; u < 1; u += 0.25) {
      s += P(S, L([ [262 + 24 * u, 70 - 10 * u], [470 + 115 * u, 296 - 6 * u]]), 'none', 'crit', 1, 0.3);
    }
    return s;
  }

  /* ---------- 1) Servikal pleksusun dalları ---------- */
  const DERI = [
    {p: [NOKTA, [322, 150], [270, 100], [232, 52], [206, 14]]},
    {p: [NOKTA, [360, 140], [345, 80], [326, 12]]},
    {p: [NOKTA, [420, 198], [520, 188], [634, 176]]},
    {p: [NOKTA, [330, 232], [272, 318]]},
    {p: [NOKTA, [352, 244], [334, 324]]},
    {p: [NOKTA, [392, 244], [420, 324]]}
  ];
  const GOVDE = [ [ [176, 114], [262, 148], NOKTA], [ [176, 158], [272, 184], NOKTA]];
  const MOTOR = [
    {p: [ [176, 166], [198, 214], [214, 262], [228, 330]]},
    {p: [ [170, 60], [238, 110], [286, 182], [304, 240]], d: 1},
    {p: [ [176, 122], [222, 200], [264, 250], [304, 240]], d: 1},
    {p: [ [304, 240], [360, 234], [430, 230]], d: 1},
    {p: [ [138, 136], [104, 128], [52, 122], [14, 130]], d: 1}
  ];
  const kokler = (S) => {
    let s = '';
    for (let k = 0; k < 4; k++) s += P(S, L([ [138, 48 + k * 44], [160, 48 + k * 44]]), 'none', 'accent', 3);
    for (let k = 0; k < 3; k++) {
      const y = 48 + k * 44;
      s += P(S, sm([ [160, y], [178, y + 22], [160, y + 44]]), 'none', 'accent', 3);
    }
    return s;
  };
  VIZ.kl23g_boyun = el => kur(el, {H: 336, nDar: 8, hareket: true, sure: 8, adlar: ['Ramas cutáneas', 'Ramas motoras'], secAd: 'Tipo de rama',
    ciz: (S, i, t) => {
      const deri = i === 0;
      let a = boyunZemin(S) + kokler(S);
      GOVDE.forEach(g => { a += P(S, sm(g), 'none', 'accent', 3, deri ? 1 : 0.2); });
      DERI.forEach(b => { a += P(S, sm(b.p), 'none', 'accent', 3, deri ? 1 : 0.2); });
      MOTOR.forEach(b => { a += P(S, sm(b.p), 'none', 'accent', 3, deri ? 0.2 : 1, b.d ? '7 5' : null); });
      a += E(S, NOKTA[0], NOKTA[1], 7, 7, 'accent', 'paper', 2, 0, deri ? 1 : 0.3);
      if (deri) DERI.concat(GOVDE.map(p => ({p}))).forEach(b => { a += S.akis(b.p, t, {renk: 'accent', n: 2, hiz: 0.22, r: 3.6, ters: true}); });
      else MOTOR.forEach(b => { a += S.akis(b.p, t, {renk: 'accent', n: 2, hiz: 0.22, r: 3.6}); });
      const etk = [
        {t: 'C1', x: 95, y: 53, a: 'middle', c: 'k b'}, {t: 'C2', x: 95, y: 97, a: 'middle', c: 'k b'},
        {t: 'C3', x: 95, y: 141, a: 'middle', c: 'k b'}, {t: 'C4', x: 95, y: 185, a: 'middle', c: 'k b'},
        {t: 'Mastoides', x: 280, y: 44, ax: 256, ay: 52},
        {t: 'Clavícula', x: 632, y: 322, a: 'end', ax: 560, ay: 294},
        {t: 'Esternocleidomastoideo', x: 440, y: 104, ax: 376, ay: 140}
      ];
      if (deri) etk.push(
        {t: 'Occipital menor', x: 150, y: 18, a: 'end', ax: 214, ay: 28},
        {t: 'Auricular mayor', x: 364, y: 16, ax: 334, ay: 34},
        {t: 'Cervical transverso', x: 632, y: 160, a: 'end', ax: 580, ay: 181},
        {t: 'Supraclavicular', x: 246, y: 330, a: 'end', ax: 298, ay: 282},
        {t: 'Punto de emergencia común', x: 470, y: 252, ax: NOKTA[0] + 4, ay: NOKTA[1] + 4, c: 'k b'});
      else etk.push(
        {t: 'Nervio frénico', x: 236, y: 330, ax: 222, ay: 300},
        {t: 'Asa cervical', x: 330, y: 262, ax: 304, ay: 240},
        {t: 'A los músculos infrahioideos', x: 440, y: 222, ax: 420, ay: 230, c: 'k m'},
        {t: 'A los músculos posteriores del cuello', x: 8, y: 330, ax: 40, ay: 124});
      return {art: a, etk};
    }});

  /* ---------- 2) Yüzeyel blok: yüzey işaretleri ve ultrason (K7 Şekil 46–67B, 46–68) ---------- */
  const UX = -0.68, UY = -0.733, ACI = Math.atan2(UY, UX) * 180 / Math.PI;
  function yuzeyKesit(S, t) {
    const pr = cl(zm(t, 7) / 2.5, 0, 1), sv = cl((zm(t, 7) - 2.5) / 2.5, 0, 1);
    let a = isin(S, 190, 450, 62, 318) + prob(S, 320, 60, 260)
      + P(S, sm([ [30, 64], [200, 61], [450, 63], [620, 61]]), 'none', 'ink', 2)
      + bant(S, 30, 620, () => 64, x => 82 + 3 * Math.sin(x / 40), 'warn-soft', 'none', 0.55)
      + kas(S, 300, 600, x => 196 + 0.02 * (x - 300), x => 252 - 0.03 * (x - 300), 22, 0.55)
      + E(S, 228, 222, 27, 27, 'crit-soft', 'crit', 2.2)
      + P(S, sm([ [196, 112], [256, 88], [340, 84], [432, 92], [486, 114], [430, 136], [330, 144], [248, 138]], true), 'crit-soft', 'crit', 1.6)
      + P(S, sm([ [180, 146], [330, 152], [520, 136]]), 'none', 'muted', 1.4, 1, '3 3');
    a += sivi(S, 362, 151, 6 + 74 * sv, 2 + 9 * sv);
    [300, 340, 382].forEach(x => { a += sinir(S, x, 151 - (x - 340) * 0.03, 7); });
    const tip = [570 + (394 - 570) * pr, 30 + (146 - 30) * pr];
    a += igne(S, [570, 30], tip);
    const etk = [
      {t: 'Medial', x: 34, y: 300, c: 'k m'}, {t: 'Posterior', x: 606, y: 300, a: 'end', c: 'k m'},
      {t: 'Sonda lineal', x: 150, y: 26, a: 'end', ax: 254, ay: 36},
      {t: 'Esternocleidomastoideo', x: 64, y: 108, ax: 210, ay: 112},
      {t: 'CA', x: 228, y: 228, a: 'middle', c: 'k b', r: 'crit'},
      {t: 'Nervios cutáneos', x: 466, y: 182, ax: 382, ay: 150},
      {t: sv > 0.2 ? 'Hidrodisección · 5–10 mL' : 'Aguja corta · vía posterior', x: 632, y: 112, a: 'end', ax: sv > 0.2 ? 420 : 520, ay: sv > 0.2 ? 152 : 84}
    ];
    return {art: a, etk};
  }
  VIZ.kl23g_yuzey = el => kur(el, {H: 336, nDar: 6, hareket: true, sure: 7, adlar: ['Hacia la mastoides', 'Hacia la clavícula', 'Con ecografía'], secAd: 'Técnica',
    ciz: (S, i, t) => {
      if (i === 2) return yuzeyKesit(S, t);
      const pr = cl(t / 2.5, 0, 1), d = i === 0 ? 1 : -1;
      let a = boyunZemin(S, 0.35);
      DERI.forEach(b => { a += P(S, sm(b.p), 'none', 'accent', 2.4, 0.35); });
      a += P(S, sm([ [456, 26], [418, 120], [384, 210], [334, 306]]), 'none', 'basic', 10) + P(S, sm([ [456, 26], [418, 120], [384, 210], [334, 306]]), 'none', 'basic-soft', 5)
        + P(S, L([ [SKM_ARKA[0][0] - 7, SKM_ARKA[0][1] + 7], [SKM_ARKA[1][0] - 7, SKM_ARKA[1][1] + 7]]), 'none', 'accent', 2.4, 1, '8 6');
      const N = NOKTA, sv1 = i === 0 ? pr : 1;
      a += sivi(S, N[0] + UX * 38 * sv1, N[1] + UY * 38 * sv1, 6 + 40 * sv1, 3 + 8 * sv1, ACI);
      if (i === 1) a += sivi(S, N[0] - UX * 38 * pr, N[1] - UY * 38 * pr, 6 + 40 * pr, 3 + 8 * pr, ACI);
      a += E(S, N[0], N[1], 6, 6, 'accent', 'paper', 2);
      const giris = [N[0] - UX * 34 * d, N[1] - UY * 34 * d], uc = [N[0] + UX * 76 * d * pr, N[1] + UY * 76 * d * pr];
      a += igne(S, giris, uc);
      const etk = [
        {t: 'Mastoides', x: 196, y: 92, a: 'end', ax: 250, ay: 58},
        {t: 'Clavícula', x: 632, y: 322, a: 'end', ax: 560, ay: 294},
        {t: 'Borde posterior (marcado)', x: 120, y: 160, ax: 290, ay: 110},
        {t: 'Vena yugular externa', x: 520, y: 80, ax: 430, ay: 90},
        {t: 'Punto medio', x: 150, y: 236, ax: N[0] - 6, ay: N[1] + 4, c: 'k b'},
        {t: i === 0 ? 'Hacia craneal · 5–10 mL subcutáneos' : 'Hacia caudal · 5–10 mL subcutáneos adicionales', x: 632, y: 252, a: 'end', ax: i === 0 ? 330 : 382, ay: i === 0 ? 160 : 222, r: 'clin', c: 'k b'}
      ];
      return {art: a, etk};
    }});

  /* ---------- 3) Derin blok: C6'dan köklere (K7 Şekil 46–69) ---------- */
  const SEV = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'], sy = k => 40 + k * 48;
  function derinKesit(S, c6, enj, t) {
    const pr = cl(zm(t, 6) / 2, 0, 1), sv = cl((zm(t, 6) - 2) / 2, 0, 1);
    const kemik = c6 ? [ [296, 214], [316, 168], [344, 156], [366, 176], [376, 214], [400, 232], [422, 236], [444, 230], [462, 212], [476, 196], [494, 200], [508, 224]]
      : [ [300, 224], [326, 206], [350, 206], [370, 222], [400, 238], [422, 242], [444, 238], [462, 222], [482, 212], [506, 226]];
    const kok = c6 ? [420, 212] : [422, 220];
    let a = yelpaze(S, 410, -60, 110, 390, 30) + prob(S, 410, 48, 150, true)
      + P(S, sm([ [280, 52], [410, 50], [540, 52]]), 'none', 'ink', 2)
      + P(S, sm([ [318, 78], [372, 64], [450, 68], [486, 86], [440, 102], [352, 104]], true), 'crit-soft', 'crit', 1.4)
      + kemikYuzey(S, kemik, 336)
      + E(S, 384, 280, 11, 11, 'crit-soft', 'crit', 2, 0, 0.8)
      + P(S, sm([ [422, 300], [440, 268], [470, 262]]), 'none', 'muted', 2, 1, '4 4');
    if (enj) a += sivi(S, kok[0], kok[1], 13 + 14 * sv, 13 + 10 * sv);
    a += sinir(S, kok[0], kok[1], 12);
    if (enj) a += igne(S, [600, 20], [600 + (kok[0] + 16 - 600) * pr, 20 + (kok[1] - 6 - 20) * pr]);
    return a;
  }
  VIZ.kl23g_derin = el => kur(el, {H: 336, nDar: 8, sira: true, hareket: true, adlar: ['Identificar C6', 'Buscar raíces', 'Seguir difusión'],
    ciz: (S, i, t) => {
      let a = '';
      const pi = i === 0 ? 5 : i === 1 ? 5 - cl(zm(t, 6) / 4, 0, 1) * 4 : 1;
      SEV.forEach((ad, k) => {
        const y = sy(k), hedef = i > 0 && k >= 1 && k <= 3, sayim = i === 1 && k === 4;
        const renk = (i === 0 && k === 5) || sayim ? 'accent' : hedef ? 'clin' : 'warn';
        a += P(S, sm([ [40, y - 13], [62, y - 15], [82, y - 12], [85, y], [82, y + 12], [62, y + 14], [40, y + 12], [37, y]], true), 'warn-soft', renk, renk === 'warn' ? 1.4 : 2.6)
          + E(S, 96, y, k === 5 ? 13 : 9, 7, 'warn-soft', renk, 1.4);
        if (k <= 3) a += sinir(S, 118, y, 5);
        if (i === 2 && k >= 1 && k <= 3) a += E(S, 118, y, 13, 11, 'clin-soft', 'clin', 1.6, 0, 0.9) + sinir(S, 118, y, 5);
      });
      if (i === 2) a += S.ok([ [118, sy(1) - 14], [118, sy(0) + 10]], {renk: 'clin', w: 2.4});
      a += P(S, sm([ [150, 266], [172, 262], [180, 280], [172, 298], [150, 294]], true), 'paper', 'muted', 2);
      const py = 40 + pi * 48;
      a += P(S, `M136 ${r1(py - 6)}L196 ${r1(py - 6)}L196 ${r1(py + 6)}L136 ${r1(py + 6)}Z`, 'chip', 'ink', 1.6);
      if (i === 1) a += S.ok([ [212, 270], [212, 70]], {renk: 'accent', w: 2});
      a += P(S, L([ [228, 10], [228, 326]]), 'none', 'line', 1.2);
      a += derinKesit(S, i === 0, i === 2, t);
      const etk = SEV.map((ad, k) => ({t: ad, x: 62, y: sy(k) + 5, a: 'middle', c: 'k b'}));
      etk.push({t: 'Cricoides', x: 186, y: 322, ax: 166, ay: 290},
        {t: 'Anterior', x: 290, y: 326, c: 'k m'}, {t: 'Posterior', x: 600, y: 326, a: 'end', c: 'k m'},
        {t: 'Sonda convexa pequeña', x: 600, y: 34, ax: 470, ay: 22});
      if (i === 0) etk.push({t: 'Tubérculo anterior prominente', x: 250, y: 140, ax: 334, ay: 162, c: 'k b', r: 'accent'}, {t: 'Raíz', x: 472, y: 170, ax: 424, ay: 206});
      else etk.push({t: 'Raíz nerviosa', x: 472, y: 166, ax: 426, ay: 214});
      etk.push({t: 'Arteria vertebral', x: 250, y: 300, ax: 378, ay: 282, r: 'crit'}, {t: 'Agujero', x: 540, y: 290, ax: 470, ay: 264});
      if (i === 1) etk.push({t: 'Explorar hacia la mastoides', x: 250, y: 120, c: 'k b', r: 'accent'});
      if (i === 2) etk.push({t: '5 mL por raíz', x: 560, y: 248, ax: 446, ay: 224, r: 'clin', c: 'k b'}, {t: 'Difusión C2 → C1', x: 150, y: 22, r: 'clin', c: 'k b'});
      return {art: a, etk};
    }});

  /* ---------- 4) Gövde blokları: enine toraks kesiti (K7 Şekil 46–70) ---------- */
  function toraks(S, cx, i) {
    const ay = (pts) => pts.map(p => [2 * cx - p[0], p[1]]);
    const dis = [ [cx, 20], [cx + 150, 30], [cx + 226, 108], [cx + 222, 222], [cx + 150, 290], [cx + 76, 318], [cx, 322], [cx - 76, 318], [cx - 150, 290], [cx - 222, 222], [cx - 226, 108], [cx - 150, 30]];
    const kab = [ [cx + 40, 266], [cx + 120, 262], [cx + 190, 226], [cx + 208, 140], [cx + 172, 62], [cx + 96, 42]];
    const akc = [ [cx + 46, 236], [cx + 112, 246], [cx + 180, 212], [cx + 196, 140], [cx + 164, 74], [cx + 100, 58], [cx + 62, 84], [cx + 54, 160]];
    const pek = [ [cx + 40, 34], [cx + 140, 40], [cx + 194, 76], [cx + 180, 88], [cx + 128, 60], [cx + 40, 50]];
    const snr = [ [cx + 36, 262], [cx + 116, 256], [cx + 182, 222], [cx + 200, 140], [cx + 166, 68]];
    let s = P(S, sm(dis, true), 'warn-soft', 'ink', 1.6, 0.6)
      + P(S, sm(pek, true), 'crit-soft', 'crit', 1.2) + P(S, sm(ay(pek), true), 'crit-soft', 'crit', 1.2);
    const org = i === 0;
    s += P(S, sm(akc, true), org ? 'clin-soft' : 'chip', 'ink', 1.4) + P(S, sm(ay(akc), true), org ? 'clin-soft' : 'chip', 'ink', 1.4)
      + E(S, cx - 8, 128, 44, 56, org ? 'clin-soft' : 'crit-soft', 'crit', 1.2, 0, org ? 1 : 0.55)
      + kemikCubuk(S, kab, 10) + kemikCubuk(S, ay(kab), 10);
    s += P(S, sm(snr), 'none', 'accent', 2.4, i === 0 ? 1 : i === 1 ? 0.35 : 1) + P(S, sm(ay(snr)), 'none', 'accent', 2.4, i === 0 ? 1 : 0.35);
    if (i === 1) s += P(S, sm(snr.slice(2, 4)), 'none', 'accent', 4);
    s += E(S, cx + 50, 294, 30, 17, 'crit-soft', 'crit', 1.2) + E(S, cx - 50, 294, 30, 17, 'crit-soft', 'crit', 1.2)
      + E(S, cx, 210, 30, 30, 'warn-soft', 'warn', 2)
      + kemikCubuk(S, [ [cx - 62, 268], [cx - 24, 258]], 11) + kemikCubuk(S, [ [cx + 24, 258], [cx + 62, 268]], 11)
      + kemikCubuk(S, [ [cx, 276], [cx, 312]], 12)
      + E(S, cx, 262, 15, 15, i === 0 ? 'clin-soft' : 'paper', i === 0 ? 'clin' : 'warn', i === 0 ? 3 : 2)
      + E(S, cx, 262, 7, 7, 'accent-soft', 'accent', 1.6);
    if (i === 1) s += sivi(S, cx + 204, 182, 9, 13);
    if (i === 2) s += sivi(S, cx + 52, 274, 34, 6, 4);
    return s;
  }
  VIZ.kl23g_govde = el => kur(el, {H: 336, nDar: 8, adlar: ['Neuroaxial', 'Intercostal', 'Plano fascial'], secAd: 'Objetivo',
    ciz: (S, i) => {
      const cx = 396;
      let a = toraks(S, cx, i);
      // şematik dermatom şeridi: sol | sağ, T1–T12
      a += S.t(52, 20, 'Izq.', {a: 'middle', c: 'k m'}) + S.t(100, 20, 'Dcha.', {a: 'middle', c: 'k m'});
      for (let k = 0; k < 12; k++) {
        const y = 28 + k * 24;
        const sag = i === 0 || (i === 1 && k === 4) || (i === 2 && k >= 2 && k <= 7), sol = i === 0;
        a += P(S, L([ [32, y], [74, y + 4], [74, y + 24], [32, y + 20]]) + 'Z', sol ? 'clin-soft' : 'paper', sol ? 'clin' : 'line', 1.2)
          + P(S, L([ [78, y + 4], [120, y], [120, y + 20], [78, y + 24]]) + 'Z', sag ? 'clin-soft' : 'paper', sag ? 'clin' : 'line', 1.2);
      }
      const etk = [];
      for (let k = 0; k < 12; k += 3) etk.push({t: 'T' + (k + 1), x: 26, y: 46 + k * 24, a: 'end', c: 'k m', gizle: true});
      etk.push({t: 'T12', x: 26, y: 310, a: 'end', c: 'k m', gizle: true});
      etk.push({t: 'Anterior', x: cx, y: 14, a: 'middle', c: 'k m', gizle: true},
        {t: 'Vértebra', x: 250, y: 214, a: 'end', ax: cx - 28, ay: 214},
        {t: 'Costilla', x: 632, y: 250, a: 'end', ax: cx + 160, ay: 250},
        {t: 'Pulmón (pleura)', x: 632, y: 130, a: 'end', ax: cx + 150, ay: 150},
        {t: 'Erector', x: 632, y: 312, a: 'end', ax: cx + 70, ay: 300});
      if (i === 0) etk.push({t: 'Epidural/espinal', x: 250, y: 300, a: 'end', ax: cx - 14, ay: 268, r: 'clin', c: 'k b'}, {t: 'Pared + órganos, ambos lados', x: cx + 30, y: 14, ax: cx + 110, ay: 110, r: 'clin', c: 'k b'});
      if (i === 1) etk.push({t: 'Un nervio · un dermatoma', x: 632, y: 196, a: 'end', ax: cx + 212, ay: 184, r: 'clin', c: 'k b'});
      if (i === 2) etk.push({t: 'Plano fascial (p. ej., ESP)', x: 250, y: 300, a: 'end', ax: cx + 30, ay: 276, r: 'clin', c: 'k b'});
      etk.push({t: 'Cobertura esquemática', x: 76, y: 330, a: 'middle', c: 'k m', gizle: true});
      return {art: a, etk};
    }});

  /* ---------- 5) İnterkostal blok: sagittal kesit (K7 Şekil 46–71) ---------- */
  const kaburga = (S, y) => P(S, sm([ [216, y - 46], [234, y - 38], [239, y], [236, y + 30], [226, y + 36], [218, y + 46], [204, y + 44], [196, y + 20], [194, y - 20], [200, y - 40]], true), 'warn-soft', 'warn', 2);
  VIZ.kl23g_inter = el => kur(el, {H: 330, nDar: 10, kirp: [0, 360], sira: true, hareket: true, adlar: ['Identificar paquete', 'Pasar el borde', 'Aspiración'],
    ciz: (S, i, t) => {
      const ust = () => 20, alt = () => 318;
      let a = bant(S, 40, 50, ust, alt, 'crit-soft', 'ink', 0.6)
        + bant(S, 50, 120, ust, alt, 'warn-soft', 'none', 0.5)
        + kas(S, 120, 194, ust, alt, 0, 0.55)
        + kas(S, 194, 209, () => 120, () => 220, 12) + kas(S, 209, 223, () => 120, () => 220, -12) + kas(S, 223, 238, () => 132, () => 220, -12)
        + kaburga(S, 76) + kaburga(S, 262)
        + bant(S, 246, 340, ust, alt, 'chip', 'none') + P(S, L([ [244, 20], [244, 318]]), 'none', 'ink', 2.4);
      const V = [230, 116], A = [230, 125], N = [229, 135];
      const T = zm(t, 6), f1 = cl(T / 1.6, 0, 1), f2 = cl((T - 1.8) / 1.2, 0, 1), f3 = cl((T - 3.2) / 1, 0, 1);
      if (i === 2) a += sivi(S, 226, 138, 12 + 8 * cl(zm(t, 5) / 2, 0, 1), 14 + 12 * cl(zm(t, 5) / 2, 0, 1));
      a += E(S, V[0], V[1], 5.5, 5, 'basic-soft', 'basic', 1.8) + E(S, A[0], A[1], 4.5, 4.5, 'crit-soft', 'crit', 1.8) + sinir(S, N[0], N[1], 4.6);
      if (i >= 1) {
        let uc;
        if (i === 2 || f3 > 0) uc = [194 + 26 * (i === 2 ? 1 : f3), 138];
        else if (f2 > 0) uc = [194, 112 + 26 * f2];
        else uc = [10 + 184 * f1, 112];
        const govde = [uc[0] - 150, uc[1] - (uc[1] - 112) * 0.2];
        a += igne(S, govde, uc);
        if (i === 1 && f2 > 0) a += S.ok([ [176, 106], [176, 140]], {renk: 'accent', w: 1.6});
        if (i === 2 || f3 > 0.5) a += P(S, L([ [194, 152], [194, 158], [220, 158], [220, 152]]), 'none', 'accent', 1.6);
      }
      const etk = [
        {t: 'Piel', x: 45, y: 14, a: 'middle', c: 'k m'}, {t: 'Craneal ↑', x: 6, y: 330, c: 'k m', gizle: true},
        {t: 'Costilla', x: 150, y: 54, a: 'end', ax: 214, ay: 70},
        {t: 'Intercostal externo', x: 376, y: 186, ax: 201, ay: 196},
        {t: 'Intercostal interno', x: 376, y: 210, ax: 216, ay: 206},
        {t: 'Intercostal íntimo', x: 376, y: 234, ax: 231, ay: 214},
        {t: 'Vena', x: 376, y: 98, ax: V[0] + 4, ay: V[1] - 2, r: 'basic'},
        {t: 'Arteria', x: 376, y: 122, ax: A[0] + 4, ay: A[1], r: 'crit'},
        {t: 'Nervio (el más bajo)', x: 376, y: 146, ax: N[0] + 4, ay: N[1] + 1, c: 'k b'},
        {t: 'Pleura', x: 376, y: 40, ax: 244, ay: 36},
        {t: 'Pulmón', x: 376, y: 280, ax: 300, ay: 290}
      ];
      if (i >= 1) etk.push({t: '≈0,25 cm', x: 207, y: 176, a: 'middle', c: 'k b', r: 'accent', gizle: i === 1 && f3 < 0.5});
      if (i === 2) etk.push({t: '3–5 mL/nivel · aspirar antes para detectar sangre o aire', x: 632, y: 318, a: 'end', c: 'k b', r: 'clin', gizle: true});
      return {art: a, etk};
    }});

  /* ---------- 6) Paravertebral kapsama haritası (K7 s. 1948) ---------- */
  const DZ = ['C7', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12', 'L1', 'L2'];
  const ALAN = [
    {hedef: [2, 6], enj: [3, 5], yan: 1, etiket: 'Objetivo T2–T6'},
    {hedef: [0, 6], enj: [2, 3, 5], yan: 1, etiket: 'Objetivo C7–T6'},
    {hedef: [10, 14], enj: [], yan: 1, etiket: 'Objetivo T10–L2'},
    {hedef: [9, 11], enj: [10], yan: 2, etiket: 'Nivel del campo (ejemplo)'}
  ];
  VIZ.kl23g_alan = el => kur(el, {yerel: true, vb: [640, 372], vbDar: [400, 392], hareket: true, sure: 6,
    adlar: ['Mastectomía', 'Disección axilar', 'Hernia inguinal', 'Hernia ventral'], secAd: 'Cirugía',
    ciz: (S, i, t) => {
      const W = S.w, cx = W / 2, y0 = 40, rh = S.dar ? 21 : 20, M = ALAN[i], vw = S.dar ? 50 : 46;
      const yayil = cl(t / 2.4, 0, 1);
      const kapsam = new Array(15).fill(0);
      M.enj.forEach(k => { for (let d = -2; d <= 2; d++) { const j = k + d; if (j < 0 || j > 14) continue; const g = Math.abs(d) === 0 ? 3 : Math.abs(d) === 1 ? (yayil > 0.3 ? 2 : 0) : (yayil > 0.75 ? 1 : 0); kapsam[j] = Math.max(kapsam[j], g); } });
      let s = S.t(cx - vw / 2 - 8, 24, 'Izq.', {a: 'end', c: 'k m'}) + S.t(cx + vw / 2 + 8, 24, 'Dcha. · lado quirúrgico', {c: 'k m'});
      if (M.yan === 2) s = S.t(cx - vw / 2 - 8, 24, 'Izq.', {a: 'end', c: 'k m'}) + S.t(cx + vw / 2 + 8, 24, 'Dcha.', {c: 'k m'});
      DZ.forEach((ad, k) => {
        const y = y0 + k * rh, xo = W / 2 - 10;
        [-1, 1].forEach(sd => {
          const aktif = sd === 1 || M.yan === 2, g = aktif ? kapsam[k] : 0;
          const xi = cx + sd * (vw / 2 + 4), xe = cx + sd * xo;
          const dolgu = g === 3 ? 'clin' : g >= 1 ? 'clin-soft' : 'paper';
          s += P(S, L([ [xi, y], [xe, y + 10], [xe, y + 10 + rh - 2], [xi, y + rh - 2]]) + 'Z', dolgu, g ? 'clin' : 'line', 1, g === 3 ? 0.55 : g === 1 ? 0.6 : 1);
        });
        s += P(S, sm([ [cx - vw / 2, y + 1], [cx, y + 3], [cx + vw / 2, y + 1], [cx + vw / 2 - 2, y + rh / 2 - 1], [cx + vw / 2, y + rh - 3], [cx, y + rh - 5], [cx - vw / 2, y + rh - 3], [cx - vw / 2 + 2, y + rh / 2 - 1]], true), 'warn-soft', 'warn', 1.2)
          + S.t(cx, y + rh / 2 + 4, ad, {a: 'middle', c: 'k b'});
      });
      const [h1, h2] = M.hedef, ya = y0 + h1 * rh - 3, yb = y0 + (h2 + 1) * rh + 8;
      [1, -1].forEach(sd => {
        if (sd === -1 && M.yan !== 2) return;
        const xi = cx + sd * (vw / 2 + 2), xe = cx + sd * (W / 2 - 6);
        s += P(S, L([ [xi, ya], [xe, ya + 8], [xe, yb], [xi, yb - 8]]) + 'Z', 'none', 'accent', 2.2, 1, '7 5');
      });
      M.enj.forEach(k => {
        const y = y0 + k * rh + rh / 2;
        [1, -1].forEach(sd => {
          if (sd === -1 && M.yan !== 2) return;
          const x0 = cx + sd * (vw / 2 + 34), x1 = cx + sd * (vw / 2 + 6);
          s += S.ok([ [x0, y], [x1, y]], {renk: 'ink', w: 2.6});
        });
      });
      const ly = y0 + 15 * rh + 22;
      s += S.t(W - 6, Math.max(ya - 6, 34), M.etiket, {a: 'end', c: 'k b', renk: 'accent'});
      s += P(S, L([ [8, ly - 10], [26, ly - 10], [26, ly], [8, ly]]) + 'Z', 'clin-soft', 'clin', 1)
        + S.t(32, ly, M.enj.length ? 'Inyección ± 1–2 dermatomas' : 'Cada inyección ± 1–2 dermatomas', {c: 'k'})
        + S.ok([ [S.dar ? 300 : 420, ly - 5], [S.dar ? 330 : 450, ly - 5]], {renk: 'ink', w: 2.4})
        + S.t(S.dar ? 336 : 456, ly, 'Entrada', {c: 'k'});
      if (i === 2) s += S.t(W - 6, ly - 26, 'El libro no precisa el nivel', {a: 'end', c: 'k m'});
      return s;
    }});

  /* ---------- 7) Paravertebral giriş (K7 Şekil 46–73, 46–74, 46–75) ---------- */
  function pvYuzey(S, t) {
    const T = zm(t, 8), f1 = cl(T / 1.5, 0, 1), f2 = cl((T - 1.7) / 0.6, 0, 1), f3 = cl((T - 2.5) / 1.3, 0, 1), f4 = cl((T - 4) / 1.6, 0, 1);
    let a = bant(S, 20, 460, () => 40, () => 50, 'crit-soft', 'ink', 0.6) + bant(S, 20, 460, () => 50, () => 70, 'warn-soft', 'none', 0.5)
      + kas(S, 20, 460, () => 70, x => 150 + 6 * Math.sin(x / 50), 20, 0.7)
      + bant(S, 20, 460, () => 176, x => 222 + 14 * f4 * Math.exp(-((x - 222) ** 2) / 2400), 'clin-soft', 'none', 0.35)
      + P(S, sm([ [178, 172], [250, 176], [322, 172]]), 'none', 'muted', 5) + P(S, sm([ [178, 172], [250, 176], [322, 172]]), 'none', 'paper', 1.4, 0.8, '4 4');
    [150, 350].forEach(x => { a += P(S, sm([ [x - 44, 160], [x - 26, 144], [x, 140], [x + 28, 145], [x + 46, 162], [x + 28, 178], [x, 182], [x - 28, 176]], true), 'warn-soft', 'warn', 2); });
    const pl = x => 222 + 14 * f4 * Math.exp(-((x - 222) ** 2) / 2400);
    const pp = []; for (let x = 20; x <= 460; x += 20) pp.push([x, pl(x)]);
    a += bant(S, 20, 460, pl, () => 320, 'chip', 'none') + P(S, L(pp), 'none', 'ink', 2.4);
    a += sivi(S, 222, 200, 6 + 34 * f4, 3 + 10 * f4);
    let uc, gir = [150, 30];
    if (f2 === 0) uc = [150, 40 + 99 * f1];
    else if (f3 === 0) uc = [150, 139 - 30 * f2];
    else uc = [150 + (214 - 150) * f3, 109 + (194 - 109) * f3];
    if (f3 > 0) gir = [150 - (uc[0] - 150) * 0.35, 30];
    a += igne(S, gir, uc);
    if (f3 > 0) a += P(S, L([ [150, 40], [150, 139]]), 'none', 'ink', 1.4, 0.35, '4 4');
    // yüzey işaretleri penceresi
    a += P(S, L([ [478, 14], [478, 318]]), 'none', 'line', 1.2);
    ['T2', 'T3', 'T4', 'T5', 'T6'].forEach((ad, k) => {
      const y = 82 + k * 50;
      a += E(S, 528, y, 9, 9, 'paper', 'ink', 1.6) + E(S, 596, y - 9, 4.5, 4.5, k === 1 ? 'clin' : 'ink', 'none') + S.t(512, y + 5, ad, {a: 'end', c: 'k'});
    });
    a += S.ok([ [528, 52], [596, 52]], {renk: 'muted', w: 1.4, cift: true});
    return {art: a, etk: [
      {t: 'Craneal', x: 24, y: 312, c: 'k m'}, {t: 'Caudal', x: 456, y: 312, a: 'end', c: 'k m'},
      {t: '1', x: 138, y: 102, a: 'middle', c: 'b', r: 'accent', gizle: true}, {t: '2 · +1 cm caudal', x: 214, y: 118, c: 'k b', r: 'accent', gizle: true},
      {t: 'Apófisis transversa', x: 64, y: 134, a: 'middle', ax: 112, ay: 156},
      {t: 'Ligamento costotransverso', x: 330, y: 132, ax: 290, ay: 172},
      {t: 'Espacio paravertebral', x: 330, y: 248, ax: 262, ay: 196, r: 'clin', c: 'k b'},
      {t: 'Pleura', x: 400, y: 214, ax: 420, ay: 224},
      {t: '2,5 cm', x: 562, y: 44, a: 'middle', c: 'k b', gizle: true},
      {t: 'Raíz T4: junto a T3', x: 632, y: 312, a: 'end', ax: 596, ay: 123, r: 'clin', c: 'k b'}
    ]};
  }
  function pvUS(S, t, enine) {
    const pr = cl(zm(t, 8) / 2.4, 0, 1), sv = cl((zm(t, 8) - 2.6) / 2.2, 0, 1);
    const hx = 250, hy = enine ? 200 : 186;
    const pl = enine ? x => 262 - 0.12 * (x - 100) + 18 * sv * Math.exp(-((x - hx) ** 2) / 3000) : x => 222 + 18 * sv * Math.exp(-((x - hx) ** 2) / 3000);
    let a = yelpaze(S, 300, -110, 160, 440, 34) + prob(S, 300, 48, 170, true)
      + P(S, sm([ [60, 52], [300, 50], [540, 52]]), 'none', 'ink', 2)
      + kas(S, 70, 530, () => 58, x => 128 + 8 * Math.sin(x / 60), 20, 0.7);
    if (!enine) {
      a += kemikYuzey(S, [ [80, 168], [110, 146], [140, 142], [170, 148], [190, 166]], 330) + kemikYuzey(S, [ [330, 172], [360, 150], [390, 146], [420, 152], [440, 170]], 330)
        + P(S, sm([ [176, 158], [260, 170], [344, 162]]), 'none', 'muted', 4);
    } else {
      a += kemikYuzey(S, [ [60, 196], [110, 178], [160, 150], [200, 140], [228, 146]], 330)
        + P(S, sm([ [224, 146], [330, 160], [470, 176], [540, 182]]), 'none', 'muted', 4)
        + kemikYuzey(S, [ [60, 300], [90, 268], [130, 258]], 330);
    }
    const pp = []; for (let x = 70; x <= 530; x += 15) pp.push([x, pl(x)]);
    a += bant(S, 70, 530, pl, () => 330, 'chip', 'none', 0.8) + P(S, sm(pp), 'none', 'ink', 3);
    a += sivi(S, hx, hy, 6 + 40 * sv, 3 + 11 * sv, enine ? -8 : 0);
    const gir = enine ? [600, 30] : [600, 26], uc = [gir[0] + (hx + 14 - gir[0]) * pr, gir[1] + (hy - 4 - gir[1]) * pr];
    a += igne(S, gir, uc);
    if (sv > 0.4) a += S.ok([ [hx + 48, pl(hx + 48) - 22], [hx + 48, pl(hx + 48) + 14]], {renk: 'clin', w: 2});
    const etk = [
      {t: enine ? 'Medial' : 'Craneal', x: 24, y: 330, c: 'k m'}, {t: enine ? 'Lateral' : 'Caudal', x: 620, y: 330, a: 'end', c: 'k m'},
      {t: 'Sonda convexa ancha', x: 150, y: 24, a: 'end', ax: 238, ay: 30},
      {t: 'Apófisis transversa', x: 24, y: 116, ax: enine ? 170 : 140, ay: enine ? 148 : 142},
      {t: 'Ligamento costotransverso', x: 632, y: 112, a: 'end', ax: enine ? 400 : 300, ay: enine ? 168 : 166},
      {t: 'Pleura', x: 632, y: 280, a: 'end', ax: 470, ay: pl(470) + 1},
      {t: sv > 0.3 ? 'La pleura se desplaza hacia delante · 5–10 mL' : 'Espacio paravertebral', x: 632, y: 212, a: 'end', ax: hx + 26, ay: hy + 4, r: 'clin', c: 'k b'}
    ];
    return {art: a, etk};
  }
  VIZ.kl23g_pv = el => kur(el, {H: 336, nDar: 6, hareket: true, sure: 8, adlar: ['Referencias de superficie', 'Parasagital', 'Transversal'], secAd: 'Abordaje',
    ciz: (S, i, t) => i === 0 ? pvYuzey(S, t) : pvUS(S, t, i === 2)});

  /* ---------- 8) ESP: parasagittal kesit (K7 s. 1951–1952) ---------- */
  VIZ.kl23g_esp = el => kur(el, {H: 330, nDar: 7, hareket: true, sure: 7, adlar: ['Tórax superior', 'Tórax inferior', 'Inyección'], secAd: 'Vista',
    ciz: (S, i, t) => {
      const ust = i !== 1, enj = i === 2;
      const T = zm(t, 7), pr = enj ? cl(T / 2.2, 0, 1) : 0, sv = enj ? cl((T - 2.4) / 3, 0, 1) : 0;
      const tp = [130, 320, 510];
      const derinSinir = x => 214 - 16 * Math.max(...tp.map(c => Math.exp(-((x - c) ** 2) / 1600)));
      let a = (enj ? prob(S, 320, 44, 200, false) + isin(S, 220, 420, 46, 322) : '')
        + bant(S, 20, 620, () => 44, () => 52, 'crit-soft', 'ink', 0.6)
        + bant(S, 20, 620, () => 52, () => 62, 'warn-soft', 'none', 0.5);
      if (ust) a += kas(S, 20, 620, () => 62, x => 88 + 3 * Math.sin(x / 50), 26, 0.85) + kas(S, 20, 620, x => 88 + 3 * Math.sin(x / 50), x => 122 + 4 * Math.sin(x / 70), -20, 0.85);
      else a += kas(S, 20, 620, () => 62, x => 104 + 4 * Math.sin(x / 60), 30, 0.85);
      a += kas(S, 20, 620, x => ust ? 122 + 4 * Math.sin(x / 70) : 104 + 4 * Math.sin(x / 60), derinSinir, 14);
      tp.forEach(x => { a += kemikYuzey(S, [ [x - 58, 230], [x - 30, 206], [x, 200], [x + 30, 206], [x + 58, 230]], 326); });
      a += P(S, sm([ [180, 284], [225, 280], [270, 284]]), 'none', 'ink', 2, 0.7) + P(S, sm([ [370, 284], [415, 280], [460, 284]]), 'none', 'ink', 2, 0.7);
      const pp = []; for (let x = 20; x <= 620; x += 10) pp.push([x, derinSinir(x) + 2]);
      if (!enj) a += P(S, L(pp), 'none', 'clin', 2.4, 1, '7 5');
      if (enj) {
        const w = 26 + 230 * sv;
        const ppp = pp.filter(p => Math.abs(p[0] - 320) <= w);
        if (ppp.length > 1) a += P(S, L(ppp.map(p => [p[0], p[1] - 1])) + L(ppp.slice().reverse().map(p => [p[0], p[1] + 4 + 10 * Math.cos((p[0] - 320) / w * 1.5)])).replace('M', 'L') + 'Z', 'clin-soft', 'clin', 1.6, 0.92);
        a += igne(S, [600, 28], [600 + (334 - 600) * pr, 28 + (198 - 28) * pr]);
        if (sv > 0.5) a += S.ok([ [250, 172], [140, 172]], {renk: 'clin', w: 2}) + S.ok([ [390, 172], [500, 172]], {renk: 'clin', w: 2});
      }
      const etk = [{t: 'Craneal', x: 24, y: 322, c: 'k m'}, {t: 'Caudal', x: 616, y: 322, a: 'end', c: 'k m'}];
      if (ust) etk.push({t: 'Trapecio', x: 24, y: 30, ax: 70, ay: 76}, {t: 'Romboides', x: 130, y: 30, ax: 150, ay: 106});
      else etk.push({t: 'Dorsal ancho', x: 24, y: 30, ax: 80, ay: 84});
      etk.push({t: 'Erector', x: 250, y: 30, ax: 260, ay: 160},
        {t: 'Apófisis transversa', x: 632, y: 256, a: 'end', ax: 530, ay: 204},
        {t: 'Pleura', x: 232, y: 312, a: 'middle', ax: 225, ay: 282});
      if (enj) etk.push({t: '30–50 mL · varios niveles', x: 632, y: 160, a: 'end', ax: 420, ay: 208, r: 'clin', c: 'k b'});
      else etk.push({t: 'Plano objetivo', x: 632, y: 160, a: 'end', ax: 420, ay: 208, r: 'clin', c: 'k b'});
      return {art: a, etk};
    }});

  /* ---------- 9) PECS I ve II: oblik parasagittal kesit (K7 Şekil 46–76B) ---------- */
  VIZ.kl23g_pecs = el => kur(el, {H: 336, nDar: 9, hareket: true, sure: 6, adlar: ['PECS I', 'PECS II'], secAd: 'Bloqueo',
    ciz: (S, i, t) => {
      const T = zm(t, 6), pr = cl(T / 2, 0, 1), sv = cl((T - 2.2) / 2, 0, 1);
      const p1 = x => 128 + 4 * Math.sin(x / 70), p2 = x => 178 + 3 * Math.sin(x / 60);
      const tepe = [230, 450], kostal = x => 212 - 14 * Math.max(...tepe.map(c => Math.exp(-((x - c) ** 2) / 2200)));
      let a = prob(S, 330, 44, 180, false) + isin(S, 240, 420, 46, 326)
        + bant(S, 20, 620, () => 44, () => 52, 'crit-soft', 'ink', 0.6) + bant(S, 20, 620, () => 52, () => 66, 'warn-soft', 'none', 0.5)
        + kas(S, 20, 620, () => 66, p1, 26)
        + kas(S, 70, 600, x => p1(x) + 2 + 2 * Math.max(0, 1 - (x - 70) / 40) * 20, x => p2(x) - 2 - 2 * Math.max(0, 1 - (600 - x) / 40) * 10, -18)
        + kas(S, 20, 620, x => p2(x) + 1, x => kostal(x) - 2, 10, 0.9);
      tepe.forEach(x => { a += kemikYuzey(S, [ [x - 54, 222], [x - 28, 202], [x, 198], [x + 28, 202], [x + 54, 222]], 330); });
      a += P(S, sm([ [300, 262], [340, 258], [380, 262]]), 'none', 'ink', 2.2, 0.8) + P(S, sm([ [520, 262], [560, 258], [610, 262]]), 'none', 'ink', 2.2, 0.8);
      a += E(S, 46, 150, 15, 15, 'crit-soft', 'crit', 2) + E(S, 54, 186, 17, 12, 'basic-soft', 'basic', 2);
      const s1 = i === 0 ? sv : 1, s2 = i === 1 ? sv : 0;
      a += sivi(S, 330, p1(330) + 1, 8 + 90 * s1, 2 + 9 * s1);
      if (i === 1) a += sivi(S, 236, p2(236) + 1, 8 + 80 * s2, 2 + 8 * s2);
      [262, 392].forEach(x => { a += sinir(S, x, p1(x) + 1, 4.5); });
      const gir = [620, 26];
      const hedef1 = [346, p1(346) - 2], hedef2 = [250, p2(250) - 2];
      const uc = i === 0 ? [gir[0] + (hedef1[0] - gir[0]) * pr, gir[1] + (hedef1[1] - gir[1]) * pr]
        : [hedef1[0] + (hedef2[0] - hedef1[0]) * pr, hedef1[1] + (hedef2[1] - hedef1[1]) * pr];
      a += igne(S, gir, uc);
      const etk = [
        {t: 'Entrada lateral', x: 632, y: 18, a: 'end', c: 'k m'},
        {t: 'Pectoral mayor', x: 24, y: 96, ax: 120, ay: 96},
        {t: 'Pectoral menor', x: 632, y: 222, a: 'end', ax: 560, ay: 154},
        {t: 'Serrato anterior', x: 632, y: 250, a: 'end', ax: 560, ay: 196},
        {t: '3.ª costilla', x: 160, y: 314, a: 'middle', ax: 220, ay: 204},
        {t: '4.ª costilla', x: 450, y: 314, a: 'middle', ax: 450, ay: 204},
        {t: 'Vasos axilares', x: 24, y: 232, ax: 50, ay: 194},
        {t: 'Nervios pectorales', x: 632, y: 100, a: 'end', ax: 396, ay: 128, r: 'accent', c: 'k b'},
        {t: i === 0 ? '10–15 mL entre mayor y menor' : '+10–15 mL entre menor y serrato', x: 632, y: 284, a: 'end', ax: i === 0 ? 420 : 300, ay: i === 0 ? 132 : 182, r: 'clin', c: 'k b'}
      ];
      if (i === 1) etk.push({t: ['Objetivos adicionales: intercostobraquial,', 'intercostales T3–T6, torácico largo'], x: 24, y: 266, c: 'k b', r: 'clin', gizle: true});
      return {art: a, etk};
    }});

  /* ---------- Resimler (GPT Image) ---------- */
  VIZ.kl23g_pektoral = el => SEKIL.cizim(el, {
    baslik: 'Planos de inyección pectorales', giris: 'Las áreas azules de líquido muestran los dos espacios intermusculares que se abordan por separado en el PECS II. [[K7 s. 1952–1953]]',
    gorunumler: [{ad: 'Corte esquemático', resim: '../img/klinik/23g-pecs.webp', en: 1024, boy: 683,
      noktalar: [
        {x: 240, y: 201, ad: 'Pectoral mayor', metin: 'La primera inyección se administra en el plano entre la cara profunda del pectoral mayor y el pectoral menor. [[K7 s. 1952]]'},
        {x: 472, y: 265, ad: 'Plano del PECS I', metin: 'Los 10–15 mL inyectados aquí se dirigen a los nervios pectorales medial y lateral. [[K7 s. 1952]]'},
        {x: 730, y: 325, ad: 'Pectoral menor', metin: 'Para llegar al segundo plano, la aguja atraviesa el pectoral menor tras la primera inyección. [[K7 s. 1952–1953]]'},
        {x: 486, y: 385, ad: 'Plano adicional del PECS II', metin: 'Se administran otros 10–15 mL de anestésico local entre el pectoral menor y el serrato anterior. [[K7 s. 1952–1953]]'},
        {x: 674, y: 469, ad: 'Serrato anterior', metin: 'El serrato anterior se identifica profundo a los músculos pectorales y superficial a las costillas. [[K7 s. 1952]]'},
        {x: 226, y: 588, ad: 'Corte a nivel de las costillas', metin: 'Al seguir los músculos pectorales hacia sus inserciones, el serrato anterior se ve sobre la tercera y la cuarta costilla. [[K7 s. 1952]]'}
      ]}]
  });
  VIZ.kl23g_sap = el => SEKIL.cizim(el, {
    baslik: 'Posición en el bloqueo SAP', giris: 'Localice la abducción del hombro en decúbito prono, el brazo detrás de la cabeza y la colocación lateral de la sonda. [[K7 s. 1954–1955]]',
    gorunumler: [{ad: 'Decúbito prono', resim: '../img/klinik/23g-sap.webp', en: 1024, boy: 512,
      noktalar: [
        {x: 340, y: 281, ad: 'Hombro del lado del bloqueo', metin: 'Con el paciente en decúbito prono, el hombro del lado que se va a bloquear se coloca en abducción. [[K7 s. 1954]]'},
        {x: 157, y: 157, ad: 'Posición del brazo', metin: 'El brazo del mismo lado se coloca detrás de la cabeza. [[K7 s. 1954]]'},
        {x: 439, y: 371, ad: 'Sonda lineal', metin: 'Con la sonda en posición sagital, se cuentan primero las costillas hasta la cuarta o la quinta. Sin perder el corte transversal de las costillas, se desliza la sonda hasta la línea axilar media, donde queda casi en el plano coronal. La posición y la orientación de la sonda en la imagen son esquemáticas. [[K7 s. 1954–1955]]'}
      ]}]
  });

  VIZ.kl23g_boyunresim = el => SEKIL.cizim(el, {
    baslik: 'Borde posterior del esternocleidomastoideo y nervios cutáneos cervicales en el lado derecho del cuello',
    giris: 'Observe las cuatro ramas cutáneas que se dispersan desde el punto común situado a mitad de camino entre la mastoides y la clavícula, y la vena yugular externa de trayecto superficial. [[K7 s. 1941–1942]]',
    gorunumler: [{
      ad: 'Anatomía del lado derecho del cuello', resim: '../img/klinik/23g-boyun.webp', en: 1024, boy: 687, kirp: [104, 0, 814, 687],
      noktalar: [
        {x: 365, y: 358, ad: '1. Apófisis mastoides', metin: 'Es la inserción superior del esternocleidomastoideo; en el bloqueo superficial, el punto medio del músculo se determina a partir de la distancia mastoides–clavícula. [[K7 s. 1941–1942]]'},
        {x: 450, y: 365, ad: '2. Borde posterior del esternocleidomastoideo', metin: 'Cuando el paciente gira la cabeza contra resistencia hacia el lado de la intervención, el borde posterior se hace prominente; la inyección se realiza a lo largo de este borde. [[K7 s. 1942]]'},
        {x: 492, y: 372, ad: '3. Punto de emergencia común (punto medio)', metin: 'Las ramas cutáneas emergen del borde posterior aproximadamente a mitad de la longitud del músculo entre la mastoides y la clavícula. [[K7 s. 1941]]'},
        {x: 410, y: 402, ad: '4. Nervio occipital menor', metin: 'Es una de las cuatro ramas cutáneas; en conjunto, estas ramas inervan la piel del occipucio. El trayecto de la rama en la imagen es esquemático. [[K7 s. 1940–1941]]'},
        {x: 380, y: 315, ad: '5. Nervio auricular mayor', metin: 'Es una de las cuatro ramas cutáneas; en conjunto, estas ramas inervan la piel de la mandíbula y del cuello. El trayecto de la rama en la imagen es esquemático. [[K7 s. 1940–1941]]'},
        {x: 552, y: 248, ad: '6. Nervio cervical transverso', metin: 'Es una de las cuatro ramas cutáneas; se dispersa desde el punto común hacia el músculo. El trayecto de la rama en la imagen es esquemático. [[K7 s. 1940–1941]]'},
        {x: 660, y: 445, ad: '7. Nervios supraclaviculares', metin: 'Es una de las cuatro ramas cutáneas; se distribuye por encima de la clavícula hacia la piel del hombro y del tórax. El trayecto de la rama en la imagen es esquemático. [[K7 s. 1940–1941]]'},
        {x: 520, y: 312, ad: '8. Vena yugular externa', metin: 'Reconocer esta vena, que cruza el esternocleidomastoideo, ayuda a evitar la inyección intravascular. [[K7 s. 1942]]'},
        {x: 718, y: 300, ad: '9. Clavícula', metin: 'Es el límite óseo inferior que rebasan las ramas supraclaviculares; en la cirugía de clavícula, el bloqueo superficial proporciona analgesia. [[K7 s. 1941]]'}
      ]
    }]
  });

  VIZ.kl23g_pvresim = el => SEKIL.cizim(el, {
    baslik: 'Bloqueo paravertebral torácico: referencias de superficie y aguja de Tuohy',
    giris: 'Observe los puntos de entrada situados 2,5 cm lateralmente, contando desde la apófisis espinosa de C7, y la entrada perpendicular de la aguja de Tuohy. [[K7 s. 1949–1950]]',
    gorunumler: [{
      ad: 'Posición sentada (vista posterior)', resim: '../img/klinik/23g-pv-yuzey.webp', en: 1024, boy: 765,
      noktalar: [
        {x: 512, y: 204, ad: '1. Apófisis espinosa de C7', metin: 'La vértebra prominente (C7), visible en la base del cuello, es la referencia inicial para contar las apófisis espinosas torácicas. [[K7 s. 1949]]'},
        {x: 513, y: 337, ad: '2. Marcas de las apófisis espinosas', metin: 'Se marcan las apófisis espinosas sucesivas en la línea media; como están inclinadas hacia abajo, la raíz objetivo queda lateral a la apófisis situada un nivel por encima. [[K7 s. 1949]]'},
        {x: 586, y: 337, ad: '3. Puntos de entrada a 2,5 cm en dirección lateral', metin: 'El punto de entrada se marca a 2,5 cm en dirección lateral desde el punto medio del borde superior de cada apófisis espinosa. [[K7 s. 1949]]'},
        {x: 625, y: 410, ad: '4. Aguja de Tuohy', metin: 'La aguja de Tuohy de 20 G se avanza perpendicular a la piel hasta tocar la apófisis transversa; después se dirige 1 cm hacia caudal y se atraviesa el ligamento costotransverso. En la imagen, la aguja se muestra de forma esquemática solo en el punto de entrada cutáneo. [[K7 s. 1949–1950]]'},
        {x: 512, y: 496, ad: '5. Columna torácica en flexión', metin: 'El paciente se sienta y se flexiona hacia delante para que las apófisis espinosas torácicas y el espacio de entrada sean más evidentes. [[K7 s. 1949]]'}
      ]
    }]
  });
})();
