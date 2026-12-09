(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const P = (S, d, fill, stroke, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const G = (x, y, s, k) => `<g transform="translate(${x} ${y})${k ? ` scale(${k})` : ''}">${s}</g>`;
  const ELL = (S, cx, cy, rx, ry, fill, stroke, w = 1.6, ek = '') =>
    `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w}${ek}"/>`;
  const R = (S, x, y, w, h, fill, stroke, rx = 3, ek = '') =>
    `<rect x="${S.f(x)}" y="${S.f(y)}" width="${S.f(Math.max(0, w))}" height="${S.f(Math.max(0, h))}" rx="${rx}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:1.4${ek}"/>`;
  const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
  const kay = (pts, dx, dy) => pts.map((q) => [q[0] + dx, q[1] + dy]);
  const bez = (a, b, c, d, n = 14) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, v = 1 - u;
      r.push([v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0],
        v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1]]);
    }
    return r;
  };
  /* damar/boru: dış kenar + iç lümen */
  const boru = (S, pts, renk, w) => S.cizgi(pts, { renk, w }) + S.cizgi(pts, { renk: renk + '-soft', w: w - 4 });
  /* dar ekranda harf genişliği daha büyük */
  const rz = (S, x, y, s, o = {}) => S.rozet(x, y, s, { ...o, w: String(s).replace(/<[^>]+>/g, '').length * (S.dar ? 8.9 : 7.6) + 18 });

  /* =====================================================================
     1) Kord prolapsusu (sagittal pelvis kesiti + FKH izi) ve disfonksiyonel eylem eğrisi
     ===================================================================== */
  const KORD = [ [205, 0], [212, 50], [214, 110], [208, 170], [200, 212], [178, 238], [162, 258], [166, 282], [160, 300] ];
  function pelvis(S, t, rahat) {
    const hy = rahat ? 150 - 34 * ease(t / 2) : 150;
    let s = '';
    s += P(S, 'M30 40 C6 110 14 190 62 262 L82 252 C40 186 34 116 52 46 Z', 'line', 'muted', 1.4);
    s += P(S, 'M40 0 C34 90 75 190 128 238 L172 238 C225 190 266 90 260 0 L240 0 C244 88 208 175 165 222 L135 222 C92 175 58 88 62 0 Z', 'clin-soft', 'clin', 1.6);
    s += P(S, 'M128 238 C132 262 138 285 140 300 L180 300 C178 285 174 262 172 238 Z', 'clin-soft', 'clin', 1.2, ';opacity:.7');
    s += P(S, 'M206 214 C222 208 236 216 234 232 L228 268 C226 280 210 280 208 268 L202 228 C201 220 202 216 206 214 Z', 'line', 'muted', 1.4);
    // kord: Wharton jölesi + damarlar
    s += S.cizgi(KORD, { renk: 'muted', w: 12 }) + S.cizgi(KORD, { renk: 'paper', w: 8 }) + S.cizgi(KORD, { renk: 'crit', w: 1.6, kesik: true });
    s += rahat ? S.akis(KORD, t, { n: 7, hiz: 0.22, r: 3.4, renk: 'crit' }) : S.akis(KORD.slice(0, 5), t, { n: 3, hiz: 0.03, r: 3.4, renk: 'crit' });
    // gelen kısım (kordun üstüne biner = bası)
    s += ELL(S, 150, hy, 74, 70, 'basic-soft', 'basic', 2);
    s += S.t(150, hy + 5, 'presenting part', { a: 'middle', c: 'k b', renk: 'basic' });
    s += S.t(16, 292, 'sacrum', { c: 'k m' }) + S.t(222, 296, 'symphysis', { a: 'middle', c: 'k m' });
    s += S.t(236, 70, 'cord', { c: 'k b' });
    if (!rahat) {
      s += S.ok([ [262, 186], [214, 204] ], { renk: 'crit', w: 2.6 }) + S.ok([ [150, 60], [168, 128] ], { renk: 'crit', w: 2.6 });
      s += S.t(266, 180, 'compression', { c: 'b', renk: 'crit' });
    } else {
      s += S.ok([ [150, 298], [150, 236] ], { renk: 'ok', w: 3.2 });
      s += S.t(140, 296, 'manual elevation', { a: 'end', c: 'k b', renk: 'ok' });
      s += S.ok([ [284, 170], [284, 40] ], { renk: 'accent', w: 3 });
      s += S.t(298, 112, 'gravity', { a: 'middle', c: 'k b', renk: 'accent', r: -90 });
    }
    return s;
  }
  function fkh(S, t, rahat, sure) {
    const u = Math.min(1, t / (sure * 0.8));
    const y = (x) => {
      let k;
      if (!rahat) k = ease((x - 0.35) / 0.08);
      else k = 1 - ease((x - 0.3) / 0.15);
      return 60 + 82 * k + 4 * Math.sin(x * 70) * (1 - 0.6 * k);
    };
    const pts = [];
    for (let i = 0; i <= 90 * u; i++) { const x = i / 90; pts.push([30 + 240 * x, y(x)]); }
    let s = S.cizgi([ [30, 10], [30, 170], [272, 170] ], { renk: 'muted', w: 1.4 });
    s += S.cizgi([ [30, 60], [272, 60] ], { renk: 'line', w: 1, kesik: true });
    s += S.t(36, 22, 'Fetal heart rate', { c: 'k b' }) + S.t(272, 190, 'time →', { a: 'end', c: 'k m' });
    s += S.t(268, 52, 'floor', { a: 'end', c: 'k m' });
    if (pts.length > 1) s += S.cizgi(pts, { renk: rahat ? 'ok' : 'crit', w: 2.6 });
    if (!rahat && u > 0.45) s += S.t(150, 160, 'sudden bradycardia', { a: 'middle', c: 'k b', renk: 'crit' });
    if (rahat) { s += S.t(50, 158, 'bradycardia', { c: 'k b', renk: 'crit' }); if (u > 0.5) s += S.t(240, 82, 'recovery', { a: 'end', c: 'k b', renk: 'ok' }); }
    s += rz(S, 150, 214, rahat ? 'Compression relieved → flow returns' : 'Cord flow stops → asphyxia', { dolgu: rahat ? 'ok-soft' : 'crit-soft', renk: rahat ? 'ok' : 'crit' });
    return s;
  }
  function eylem(S, t) {
    const d = S.dar;
    const A = d ? { x0: 52, x1: 345, y0: 60, y1: 350 } : { x0: 70, x1: 600, y0: 30, y1: 268 };
    const X = (h) => A.x0 + (h / 8) * (A.x1 - A.x0), Y = (c) => A.y1 - ((c - 4) / 6) * (A.y1 - A.y0);
    let s = '';
    for (let c = 4; c <= 10; c += 2) { s += S.cizgi([ [A.x0, Y(c)], [A.x1, Y(c)] ], { renk: 'line', w: 1 }) + S.t(A.x0 - 8, Y(c) + 5, String(c), { a: 'end', c: 'k' }); }
    for (let h = 0; h <= 8; h += 2) s += S.t(X(h), A.y1 + 20, String(h), { a: 'middle', c: 'k' });
    s += S.cizgi([ [A.x0, A.y0], [A.x0, A.y1], [A.x1, A.y1] ], { renk: 'muted', w: 1.6 });
    s += S.t((A.x0 + A.x1) / 2, A.y1 + 40, 'Active phase duration (hours)', { a: 'middle', c: 'k b' });
    s += S.t(A.x0 - 36, (A.y0 + A.y1) / 2, 'Cervical dilatation (cm)', { a: 'middle', c: 'k b', r: -90 });
    // 8 cm: deselerasyon fazı
    s += S.cizgi([ [A.x0, Y(8)], [A.x1, Y(8)] ], { renk: 'warn', w: 1.4, kesik: true });
    s += S.t(A.x1 - 4, Y(8) - 7, '>8 cm: deceleration phase', { a: 'end', c: 'k b', renk: 'warn' });
    // eşik doğruları
    s += S.cizgi([ [X(0), Y(4)], [X(5), Y(10)] ], { renk: 'basic', w: 2.2, kesik: true });
    s += S.cizgi([ [X(0), Y(4)], [X(4), Y(10)] ], { renk: 'clin', w: 2.2, kesik: true });
    // örnek hasta: 1 cm/sa (yavaş) → 2 sa plato (arrest) → oksitosin sonrası ilerleme
    const hasta = [ [0, 4], [3, 7], [5, 7], [7, 10] ];
    const hp = hasta.map((q) => [X(q[0]), Y(q[1])]);
    s += P(S, `M${X(0)} ${Y(4)} L${X(3)} ${Y(7)} L${X(3)} ${Y(7.6)} Z`, 'crit-soft', 'none', 0, ';opacity:.9');
    s += S.cizgi(hp, { renk: 'crit', w: 3 });
    s += S.t(X(1.7) + 8, Y(5.7) + 26, d ? '<1,2 cm/sa' : 'slow: <1.2 cm/h', { c: 'k b', renk: 'crit' });
    s += S.ok([ [X(3), Y(7) + 16], [X(5), Y(7) + 16] ], { renk: 'crit', w: 1.6, cift: true });
    s += S.t(X(5) - 8, Y(7) + 34, d ? '2 sa: arrest' : 'no change for 2 h: arrest', { a: 'end', c: 'k b', renk: 'crit' });
    s += S.cizgi([ [X(5), Y(7)], [X(5), A.y1] ], { renk: 'clin', w: 1.2, kesik: true });
    s += S.t(X(5) + 6, Y(5) + 4, 'oxytocin', { c: 'k b', renk: 'clin' });
    const u = (t % 10) / 8;
    const q = S.boyunca(hp, Math.min(1, u));
    s += S.daire(q[0], q[1], 6, { dolgu: 'crit', renk: 'paper', w: 2 });
    // açıklama
    const lx = d ? 30 : A.x0 + 16, ly = d ? 420 : A.y0 + 14;
    const lej = [ ['basic', 'nulliparous threshold 1.2 cm/h', true], ['clin', 'multiparous threshold 1.5 cm/h', true], ['crit', 'example patient (schematic)', false] ];
    lej.forEach((l, i) => { const y = ly + i * 22; s += S.cizgi([ [lx, y], [lx + 30, y] ], { renk: l[0], w: 2.6, kesik: l[2] }) + S.t(lx + 38, y + 5, l[1], { c: 'k' }); });
    return s;
  }
  VIZ.kl18d_distosi = (el) => SEKIL.sahne(el, {
    baslik: 'Mechanism of cord prolapse and the dysfunctional labour curve',
    vb: [640, 330], vbDar: [360, 550], hareket: true, sure: 10,
    secenek: { id: 'g', ad: 'View', liste: [
      { d: 'cord', ad: 'Supine: cord compression' },
      { d: 'diz', ad: 'Knee–chest + manual elevation' },
      { d: 'eylem', ad: 'Labour curve' }
    ] },
    ciz: (S, t, p) => {
      if (p.g === 'eylem') return eylem(S, t);
      const rahat = p.g === 'diz';
      return S.dar
        ? G(30, 8, pelvis(S, t, rahat)) + G(40, 322, fkh(S, t, rahat, 10))
        : G(20, 14, pelvis(S, t, rahat)) + G(340, 50, fkh(S, t, rahat, 10));
    },
    metin: (p) => {
      if (p.g === 'cord') return 'The prolapsed cord is trapped between the presenting part and the pelvis; flow stops and sudden fetal bradycardia or deep decelerations begin. The diagnosis is confirmed by physical examination. Incidence is <code>0.2–0.6%</code>; breech presentation increases the risk <code>more than 10-fold</code> [[K7 s. 1635, 1637]].';
      if (p.g === 'diz') return 'Steep Trendelenburg or knee–chest position and manually pushing the presenting part up towards the pelvis relieve the compression; this is maintained until emergency caesarean section under general anaesthesia. If the fetus is not viable, vaginal delivery is allowed [[K7 s. 1635–1636]].';
      return 'Dilatation in the active phase of <code>&lt;1.2 cm/h</code> in nulliparas or <code>&lt;1.5 cm/h</code> in multiparas is a protracted active phase, no change for <code>2 h</code> is arrest of dilatation; marked slowing after <code>8 cm</code> is a prolonged deceleration phase. A prolonged latent phase is <code>&gt;20 h</code> in nulliparas and <code>&gt;14 h</code> in multiparas. Treatment is IV oxytocin (<code>1–6 mU/min</code>, increased every <code>15–40 min</code>) [[K7 s. 1636]]. The example patient curve is schematic.';
    }
  });

  /* =====================================================================
     2) Antepartum kanama: uterusun sagittal kesiti + sıklık + olguya özel gösterge
     ===================================================================== */
  const UT_DIS = 'M140 20 C230 20 262 110 250 190 C240 250 200 280 168 292 L162 318 L118 318 L112 292 C80 280 40 250 30 190 C18 110 50 20 140 20 Z';
  const UT_IC = 'M140 42 C215 42 240 115 230 188 C222 240 190 262 160 272 L150 276 L130 276 L120 272 C90 262 58 240 50 188 C40 115 65 42 140 42 Z';
  const KANAL = [ [140, 274], [140, 300], [140, 320], [140, 348] ];
  function uterus(S, t, n) {
    const u = ease(t / 5);
    let s = P(S, UT_DIS, 'clin-soft', 'clin', 2) + P(S, UT_IC, 'basic-soft', 'basic', 1.2, ';opacity:.85');
    s += S.cizgi([ [140, 276], [140, 318] ], { renk: 'paper', w: 4 });
    s += P(S, 'M112 318 L106 348 M168 318 L174 348', 'none', 'clin', 1.6);
    s += S.t(140, 170, 'amnion', { a: 'middle', c: 'k m' }) + S.t(180, 312, 'cervix', { c: 'k m' });
    if (n === 'previa') {
      s += P(S, 'M55 200 C62 250 100 268 140 270 C180 268 218 250 225 200 C205 238 175 250 140 250 C105 250 75 238 55 200 Z', 'warn-soft', 'warn', 2);
      s += S.t(140, 240, 'placenta over the internal os', { a: 'middle', c: 'k b', renk: 'warn' });
      s += S.akis(KANAL, t, { n: 4, hiz: 0.35, r: 4, renk: 'crit' });
      s += S.t(150, 344, 'external bleeding', { c: 'k b', renk: 'crit' });
    } else if (n === 'abrupsiyo') {
      const sep = 4 + 12 * u;
      s += P(S, `M86 50 Q140 38 194 50 Q140 ${54 + 2.4 * sep} 86 50 Z`, 'crit', 'crit', 1.2, ';opacity:.85');
      s += G(0, sep * 0.9, P(S, 'M62 120 C62 60 100 42 140 42 C180 42 218 60 218 120 C205 85 175 70 140 70 C105 70 75 85 62 120 Z', 'warn-soft', 'warn', 2));
      s += S.t(140, 108 + sep, 'retroplacental', { a: 'middle', c: 'k b', renk: 'crit' }) + S.t(140, 126 + sep, 'haematoma (concealed)', { a: 'middle', c: 'k b', renk: 'crit' });
      const iz = [ [214, 100], [228, 170], [208, 245], [162, 272], [140, 280], [140, 348] ];
      s += S.akis(iz, t, { n: 3, hiz: 0.16, r: 3, renk: 'crit' });
    } else {
      s += P(S, 'M62 120 C62 60 100 42 140 42 C180 42 218 60 218 120 C205 85 175 70 140 70 C105 70 75 85 62 120 Z', 'warn-soft', 'warn', 2);
      s += S.cizgi([ [222, 232], [240, 210], [246, 186] ], { renk: 'crit', w: 1.4, kesik: true });
      s += P(S, 'M228 200 L252 196 L246 210 L254 222 L226 226 L232 214 Z', 'paper', 'crit', 1.8);
      s += ELL(S, 270, 286, 10 + 14 * u, 6 + 9 * u, 'crit-soft', 'crit', 1.4);
      s += S.akis([ [205, 212], [240, 212], [262, 240], [270, 282] ], t, { n: 4, hiz: 0.3, r: 3.4, renk: 'crit' });
      s += S.t(214, 196, 'scar rupture', { a: 'end', c: 'k b', renk: 'crit' });
      s += S.t(268, 322, 'intra-abdominal blood', { a: 'middle', c: 'k b', renk: 'crit' });
    }
    return s;
  }
  function kanamaPanel(S, t, n, x0, y0, w) {
    const u = ease(t / 5);
    let s = S.t(x0, y0 + 12, 'Incidence (% of deliveries)', { c: 'k b' });
    const bx = x0 + 92, bw = w - 92 - 70, B = (v) => bx + (v / 2) * bw;
    const satir = [ ['previa', 'Praevia', 0.5, 0.5, '~%0,5'], ['abrupsiyo', 'Abruption', 1, 2, '%1–2'], ['ruptur', 'Rupture', 0.033, 0.1, '1:1000–3000'] ];
    satir.forEach((r, i) => {
      const y = y0 + 30 + i * 30, on = r[0] === n;
      s += S.t(x0, y + 12, r[1], { c: on ? 'k b' : 'k m' });
      s += R(S, bx, y, B(r[3]) - bx, 16, on ? 'crit-soft' : 'chip', on ? 'crit' : 'line');
      s += R(S, bx, y, B(r[2]) - bx, 16, on ? 'crit' : 'line', 'none');
      s += S.t(Math.max(B(r[3]), bx + 6) + 6, y + 13, r[4], { c: on ? 'k b' : 'k' });
    });
    s += S.cizgi([ [bx, y0 + 122], [bx + bw, y0 + 122] ], { renk: 'muted', w: 1 });
    [0, 1, 2].forEach((v) => { s += S.t(B(v), y0 + 140, String(v), { a: 'middle', c: 'k m' }); });
    const yy = y0 + 172;
    if (n === 'abrupsiyo') {
      const F = (v) => x0 + (v / 300) * w;
      s += S.t(x0, yy, 'Fibrinogen (mg/dL)', { c: 'k b' });
      s += R(S, F(0), yy + 24, F(150) - F(0), 22, 'crit-soft', 'crit', 2) + R(S, F(150), yy + 24, F(250) - F(150), 22, 'warn-soft', 'warn', 2) + R(S, F(250), yy + 24, F(300) - F(250), 22, 'chip', 'line', 2);
      s += S.t((F(0) + F(150)) / 2, yy + 40, 'with fetal death', { a: 'middle', c: 'k b', renk: 'crit' }) + S.t((F(150) + F(250)) / 2, yy + 40, 'mid', { a: 'middle', c: 'k b', renk: 'warn' });
      [0, 150, 250, 300].forEach((v) => { s += S.t(F(v), yy + 64, String(v), { a: v === 0 ? 'start' : v === 300 ? 'end' : 'middle', c: 'k m' }); });
      const fx = F(260 - 140 * u);
      s += P(S, `M${fx} ${yy + 22} l-7 -11 h14 Z`, 'ink', 'ink', 1);
      s += rz(S, x0 + w / 2, yy + 92, 'DIC: platelets, factors V and VIII ↓, FDPs ↑', { dolgu: 'crit-soft', renk: 'crit' });
    } else if (n === 'previa') {
      const H = (v) => x0 + ((v - 28) / 12) * w;
      s += S.t(x0, yy, 'Decision in mild–moderate bleeding (wk)', { c: 'k b' });
      s += R(S, H(28), yy + 14, H(37) - H(28), 28, 'basic-soft', 'basic', 2) + R(S, H(37), yy + 14, H(40) - H(37), 28, 'clin-soft', 'clin', 2);
      s += S.t((H(28) + H(37)) / 2, yy + 33, 'bed rest', { a: 'middle', c: 'k b', renk: 'basic' }) + S.t((H(37) + H(40)) / 2, yy + 33, 'caesarean', { a: 'middle', c: 'k b', renk: 'clin' });
      [28, 37, 40].forEach((v) => { s += S.t(H(v), yy + 60, String(v), { a: v === 28 ? 'start' : v === 40 ? 'end' : 'middle', c: 'k m' }); });
      s += rz(S, x0 + w / 2, yy + 92, 'Active bleeding: 2 large-bore IV cannulae, GA', { dolgu: 'crit-soft', renk: 'crit' });
    } else {
      const gx = x0 + 30, gw = w - 40, gy = yy + 10, gh = 64;
      s += S.t(x0, yy, 'KB', { c: 'k b' });
      s += S.cizgi([ [gx, gy], [gx, gy + gh], [gx + gw, gy + gh] ], { renk: 'muted', w: 1.4 });
      const pts = [];
      for (let i = 0; i <= 40 * Math.min(1, t / 4); i++) { const x = i / 40; pts.push([gx + x * gw, gy + 12 + (gh - 18) * ease((x - 0.35) / 0.35) + 2 * Math.sin(x * 50)]); }
      if (pts.length > 1) s += S.cizgi(pts, { renk: 'crit', w: 2.4 });
      s += S.ok([ [gx + gw * 0.33, gy - 6], [gx + gw * 0.38, gy + 10] ], { renk: 'warn', w: 1.8 });
      s += S.t(gx + gw * 0.36, gy - 10, 'sudden continuous pain', { c: 'k b', renk: 'warn' });
      s += rz(S, x0 + w / 2, yy + 104, 'Even with epidural → emergency laparotomy', { dolgu: 'crit-soft', renk: 'crit' });
    }
    return s;
  }
  VIZ.kl18d_kanama = (el) => SEKIL.sahne(el, {
    baslik: 'Antepartum haemorrhage: placenta praevia, abruption and uterine rupture (sagittal section)',
    vb: [640, 360], vbDar: [360, 620], hareket: true, sure: 8,
    secenek: { id: 'n', ad: 'Presentation', liste: [
      { d: 'previa', ad: 'Placenta praevia' },
      { d: 'abrupsiyo', ad: 'Abruption' },
      { d: 'ruptur', ad: 'Uterine rupture' }
    ] },
    ciz: (S, t, p) => S.dar
      ? G(40, 4, uterus(S, t, p.n)) + kanamaPanel(S, t, p.n, 20, 372, 320)
      : G(14, 4, uterus(S, t, p.n)) + kanamaPanel(S, t, p.n, 336, 18, 284),
    metin: (p) => {
      if (p.n === 'previa') return 'The placenta lies in front of the presenting part, over the internal os: the classic finding is <strong>painless</strong> vaginal bleeding. With mild–moderate bleeding at <code>&lt;37 wk</code>, bed rest; at <code>&gt;37 wk</code>, usually caesarean section; with active bleeding, two large-bore IV lines, blood ready and emergency caesarean section under general anaesthesia. An anterior praevia increases the risk of excessive bleeding at caesarean section. Because the lower segment contracts poorly, bleeding may continue after delivery [[K7 s. 1638–1639]].';
      if (p.n === 'abrupsiyo') return 'A normally situated placenta separates prematurely; the haematoma behind it may stay concealed, so the loss is underestimated. The bleeding is <strong>painful</strong> and the uterus is tender. Fibrinogen is <code>150–250 mg/dL</code> in moderate abruption and typically <code>&lt;150 mg/dL</code> with fetal death; DIC develops [[K7 s. 1639–1640]].';
      return 'With dehiscence of a scar (VBAC, myomectomy), or iatrogenic or spontaneous rupture, blood flows into the abdomen: overt bleeding, fetal distress, loss of uterine tone and hypotension. Even under epidural analgesia it presents with sudden continuous abdominal pain; volume resuscitation, emergency laparotomy usually under GA and, if necessary, internal iliac ligation/hysterectomy [[K7 s. 1640]].';
    }
  });

  /* =====================================================================
     3) PROM ve preterm eylem: gebelik haftası çizelgesi + nitrazin pH testi
     ===================================================================== */
  const SATIR = [
    { ad: 'Preterm labour', p: [ [20, 37, 'basic', '20–37 hf', '20–37'], [37, 40, 'ok', 'term', 'term'] ] },
    { ad: 'Neonatal risk', p: [ [20, 30, 'crit', '<30 hf / <1500 g', '<30 hf'] ] },
    { ad: 'PROM', p: [ [20, 34, 'warn', 'wait: antibiotics + tocolytic + 2 steroid doses', 'bekle'], [34, 40, 'clin', 'delivery', 'delivery'] ] },
    { ad: 'Tocolysis', p: [ [20, 35, 'warn', '<35 wk: 48 h for betamethasone', '48 h gained'] ] },
    { ad: 'Indometacin', p: [ [32, 37, 'crit', 'ductus ↓', 'ductus ↓'] ] },
    { ad: 'Surfactant', p: [ [20, 35, 'crit', 'inadequate → RDS', 'RDS'], [35, 40, 'ok', 'adequate', 'adequate'] ] }
  ];
  function preterm(S, t, p) {
    const d = S.dar;
    const xa = d ? 20 : 170, xb = d ? 340 : 620;
    const X = (w) => xa + ((w - 20) / 20) * (xb - xa);
    let s = '';
    const top = d ? 40 : 34;
    [20, 24, 28, 32, 36, 40].forEach((w) => { s += S.t(X(w), top, String(w), { a: w === 20 ? 'start' : w === 40 ? 'end' : 'middle', c: 'k m' }); });
    s += S.t(d ? 20 : 20, top, d ? '' : 'Gestational age', { c: 'k b' });
    const adim = d ? 50 : 34, y0 = d ? 56 : 46;
    const yEnd = y0 + SATIR.length * adim + (d ? 6 : -6);
    const mx = X(p.hf);
    s += `<rect x="${S.f(mx - 3)}" y="${top + 8}" width="6" height="${yEnd - top - 8}" style="fill:var(--accent);opacity:.35"/>`;
    SATIR.forEach((r, i) => {
      const y = y0 + i * adim, by = d ? y + 22 : y, bh = 24;
      const icinde = r.p.some((q) => p.hf >= q[0] && p.hf < q[1] + (q[1] === 40 ? 1 : 0));
      s += S.t(d ? 20 : 20, d ? y + 14 : y + 17, r.ad, { c: icinde ? 'k b' : 'k' });
      r.p.forEach((q) => {
        const on = p.hf >= q[0] && (p.hf < q[1] || (q[1] === 40 && p.hf === 40));
        const x1 = X(q[0]), x2 = X(q[1]);
        s += R(S, x1, by, x2 - x1, bh, q[2] + '-soft', q[2], 5, on ? ';stroke-width:2.6' : ';opacity:.55');
        const yaz = d ? q[4] : q[3];
        const gen = yaz.length * (d ? 8.6 : 7) + 8;
        if (gen <= x2 - x1) s += S.t((x1 + x2) / 2, by + 17, yaz, { a: 'middle', c: 'k b', renk: q[2] });
      });
    });
    // nitrazin
    const ny = yEnd + (d ? 56 : 56);
    const amn = p.sivi === 'amn';
    const ph = amn ? 7.5 : 4.6;
    const pa = d ? 20 : 170, pb = d ? 340 : 620;
    const PX = (v) => pa + ((v - 4) / 4) * (pb - pa);
    s += S.t(d ? 20 : 20, ny - (d ? 10 : -4), d ? 'Nitrazine paper (pH)' : 'Nitrazine (pH)', { c: 'k b' });
    const gid = 'kl18d-ph';
    s += `<defs><linearGradient id="${gid}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" style="stop-color:var(--warn)"/><stop offset="0.55" style="stop-color:var(--warn)"/><stop offset="0.8" style="stop-color:var(--c-basic)"/><stop offset="1" style="stop-color:var(--c-basic)"/></linearGradient></defs>`;
    const sy = d ? ny + 4 : ny - 12;
    s += `<rect x="${pa}" y="${sy}" width="${pb - pa}" height="14" rx="7" style="fill:url(#${gid});opacity:.85"/>`;
    [4, 5, 6, 7, 8].forEach((v) => { s += S.t(PX(v), sy + 32, String(v), { a: v === 4 ? 'start' : v === 8 ? 'end' : 'middle', c: 'k m' }); });
    s += S.ok([ [PX(6), sy + 42], [PX(4) + 4, sy + 42] ], { renk: 'warn', w: 1.6 }) + S.t(PX(5), sy + 58, 'vagina <6', { a: 'middle', c: 'k b', renk: 'warn' });
    s += S.ok([ [PX(7.1), sy + 42], [PX(8) - 4, sy + 42] ], { renk: 'basic', w: 1.6 }) + S.t(PX(7.55), sy + 58, 'amniotic fluid >7.1', { a: 'middle', c: 'k b', renk: 'basic' });
    // damla + kâğıt şeridi
    const dk = (t % 3) / 3, dx = PX(ph);
    s += P(S, `M${dx} ${sy - 4} l-8 -13 h16 Z`, 'ink', 'ink', 1);
    if (dk < 0.5) s += ELL(S, dx, sy - 40 + dk * 40, 4, 6, amn ? 'basic' : 'warn', 'paper', 1);
    s += R(S, dx - 26, sy - 28, 52, 10, amn ? 'basic' : 'warn', 'line', 2, ';opacity:' + (dk < 0.5 ? 0.35 : 1));
    return s;
  }
  VIZ.kl18d_preterm = (el) => SEKIL.sahne(el, {
    baslik: 'Management of preterm labour and PROM by gestational age; nitrazine test',
    vb: [640, 352], vbDar: [360, 490], hareket: true, sure: 6,
    secenek: { id: 'sivi', ad: 'Leaking fluid', liste: [ { d: 'amn', ad: 'Amniotic fluid' }, { d: 'vaj', ad: 'Vaginal secretion' } ] },
    param: [ { id: 'hf', ad: 'Gestational age', min: 20, max: 40, adim: 1, deger: 31, birim: 'hf' } ],
    ciz: (S, t, p) => preterm(S, t, p),
    metin: (p) => {
      const h = p.hf;
      const sivi = p.sivi === 'amn'
        ? 'Alkaline amniotic fluid (<code>pH &gt;7.1</code>) turns nitrazine paper from orange to blue: PROM. '
        : 'Normal vaginal secretion is acidic (<code>pH &lt;6</code>); the paper stays orange. ';
      let k;
      if (h >= 37) k = `Week ${h} is term: preterm labour is between 20 and 37 wk; surfactant is adequate after <code>week 35</code>.`;
      else {
        const pr = h < 34 ? 'In PROM at <code>&lt;34 wk</code>: expectant management with prophylactic antibiotics, a tocolytic and two doses of glucocorticoid' : 'In PROM at <code>&gt;34 wk</code>: delivery is usually indicated';
        const tk = h < 35 ? '; tocolysis delays delivery by 48 hours in <code>75%</code> of patients, buying time for betamethasone' : '';
        const ind = h > 32 ? '; at <code>&gt;32 wk</code> indometacin can cause transient fetal ductal constriction and oligohydramnios' : '';
        const yr = h < 30 ? '; complications are more frequent in neonates <code>&lt;30 wk</code> or <code>&lt;1500 g</code>' : '';
        k = `${h}. hafta: ${pr}${tk}${ind}${yr}.`;
      }
      return `${sivi}${k} Terbutaline causes hypokalaemia and tachycardia; magnesium causes hypotension and potentiates muscle relaxants; residual tocolytics may impair uterine contraction after delivery [[K7 s. 1640–1643]].`;
    }
  });

  /* =====================================================================
     4) Preeklampsi: endotel dengesi (damar kesiti) + serum Mg²⁺ göstergesi
     ===================================================================== */
  function damar(S, t, pe, x0, x1, cy) {
    const k = pe ? ease(t / 1.6) : 0;
    const h = 55 - 25 * k, wt = 16 + 14 * k;
    let s = '';
    s += R(S, x0, cy - h - wt, x1 - x0, wt, 'clin-soft', 'clin', 8) + R(S, x0, cy + h, x1 - x0, wt, 'clin-soft', 'clin', 8);
    s += `<rect x="${x0}" y="${S.f(cy - h)}" width="${x1 - x0}" height="${S.f(2 * h)}" style="fill:var(--crit-soft);opacity:.55"/>`;
    s += S.cizgi([ [x0, cy - h], [x1, cy - h] ], { renk: 'basic', w: 2.6 }) + S.cizgi([ [x0, cy + h], [x1, cy + h] ], { renk: 'basic', w: 2.6 });
    for (let i = 0; i < 6; i++) { const x = x0 + 20 + i * ((x1 - x0 - 40) / 5); s += P(S, `M${x - 12} ${cy - h - wt / 2} q12 ${-wt / 3} 24 0`, 'none', 'clin', 1.2) + P(S, `M${x - 12} ${cy + h + wt / 2} q12 ${wt / 3} 24 0`, 'none', 'clin', 1.2); }
    [-0.5, 0, 0.5].forEach((f, i) => { s += S.akis([ [x0 + 6, cy + f * h], [x1 - 6, cy + f * h] ], t + i * 0.3, { n: 5, hiz: pe ? 0.12 + 0.3 * (1 - k) : 0.42, r: 3.6, renk: 'crit' }); });
    const mol = (x, y, ad, r) => S.daire(x, y, 11, { dolgu: r + '-soft', renk: r, w: 1.4 }) + S.t(x, y + 4, ad, { a: 'middle', c: 'k b', renk: r });
    const L = x1 - x0;
    if (!pe) {
      s += mol(x0 + L * 0.22, cy - h - wt - 16, 'NO', 'ok') + mol(x0 + L * 0.5, cy - h - wt - 16, 'PGI₂', 'ok') + mol(x0 + L * 0.78, cy - h - wt - 16, 'NO', 'ok');
      for (let i = 0; i < 4; i++) { const q = S.boyunca([ [x0 + 6, cy + 0.25 * h], [x1 - 6, cy + 0.25 * h] ], ((t * 0.42) + i / 4) % 1); s += ELL(S, q[0], q[1], 5, 2.6, 'warn-soft', 'warn', 1.2); }
    } else {
      s += mol(x0 + L * 0.22, cy - h - wt - 16, 'TXA₂', 'crit') + mol(x0 + L * 0.5, cy - h - wt - 16, 'ET-1', 'crit') + mol(x0 + L * 0.78, cy - h - wt - 16, 'TXA₂', 'crit');
      [0.3, 0.62].forEach((f) => { const x = x0 + L * f; for (let j = 0; j < 5; j++) s += ELL(S, x + (j % 3) * 9 - 9, cy + h - 4 - Math.floor(j / 3) * 6, 6, 3, 'warn-soft', 'warn', 1.2); });
    }
    return { s, h };
  }
  function mgGosterge(S, mg, d) {
    let s = '';
    const renkMg = mg < 4 ? 'basic' : mg <= 6 ? 'ok' : 'crit';
    const durum = mg < 4 ? 'Subtherapeutic' : mg <= 6 ? 'Therapeutic' : 'Monitor for toxicity';
    if (!d) {
      const x = 470, w = 40, Y = (m) => 270 - m * 22;
      s += S.t(490, 22, 'Serum Mg²⁺', { a: 'middle', c: 'k b' }) + S.t(490, 38, '(mEq/L)', { a: 'middle', c: 'k m' });
      s += R(S, x - 8, Y(6), w + 16, Y(4) - Y(6), 'ok-soft', 'ok', 4, ';stroke-dasharray:4 3');
      s += R(S, x, Y(10), w, Y(0) - Y(10), 'paper', 'muted', 14);
      s += R(S, x + 4, Y(mg), w - 8, Y(0) - Y(mg) - 2, renkMg, 'none', 10);
      [0, 2, 4, 6, 8, 10].forEach((m) => { s += S.cizgi([ [x - 8, Y(m)], [x, Y(m)] ], { renk: 'muted', w: 1 }) + S.t(x - 12, Y(m) + 5, String(m), { a: 'end', c: 'k' }); });
      s += S.t(x + w + 14, Y(5) - 4, 'therapeutic', { c: 'k b', renk: 'ok' }) + S.t(x + w + 14, Y(5) + 12, '4–6', { c: 'k b', renk: 'ok' });
      s += rz(S, 540, 296, durum, { dolgu: renkMg + '-soft', renk: renkMg });
      if (mg > 6) s += S.t(x + w + 10, Y(8.6), 'Ca gluconate', { c: 'k b', renk: 'crit' }) + S.t(x + w + 10, Y(8.6) + 16, '1 g / 10 dk', { c: 'k b', renk: 'crit' });
      return s;
    }
    const y = 318, X = (m) => 30 + m * 30;
    s += S.t(20, 290, 'Serum Mg²⁺ (mEq/L)', { c: 'k b' });
    s += R(S, X(4), y - 8, X(6) - X(4), 34, 'ok-soft', 'ok', 4, ';stroke-dasharray:4 3');
    s += R(S, X(0), y, X(10) - X(0), 18, 'paper', 'muted', 9) + R(S, X(0) + 2, y + 3, X(mg) - X(0) - 2, 12, renkMg, 'none', 6);
    [0, 2, 4, 6, 8, 10].forEach((m) => { s += S.t(X(m), y + 44, String(m), { a: 'middle', c: 'k' }); });
    s += rz(S, 180, 388, mg > 6 ? 'Toxicity → Ca gluconate 1 g/10 min' : durum, { dolgu: renkMg + '-soft', renk: renkMg });
    return s;
  }
  VIZ.kl18d_mgso4 = (el) => SEKIL.sahne(el, {
    baslik: 'Endothelial balance in pre-eclampsia and the therapeutic range of MgSO₄',
    vb: [640, 320], vbDar: [360, 410], hareket: true, sure: 12,
    secenek: { id: 'd', ad: 'Vessel', liste: [ { d: 'pe', ad: 'Pre-eclampsia' }, { d: 'n', ad: 'Normal pregnancy' } ] },
    param: [ { id: 'mg', ad: 'Serum Mg²⁺', min: 0, max: 10, adim: 0.5, deger: 5, birim: 'mEq/L' } ],
    ciz: (S, t, p) => {
      const pe = p.d === 'pe', d = S.dar;
      const D = d ? damar(S, t, pe, 14, 346, 138) : damar(S, t, pe, 20, 400, 148);
      let s = D.s;
      const by = d ? 232 : 270, bx = d ? 14 : 20, bw = d ? 332 : 380;
      const perf = pe ? Math.pow(D.h / 55, 2) : 1;
      s += S.t(bx, by - 8, 'Placental perfusion', { c: 'k b' });
      s += R(S, bx, by, bw, 14, 'chip', 'line', 7) + R(S, bx, by, bw * perf, 14, pe ? 'crit' : 'ok', 'none', 7);
      if (!d) s += S.t(210, 32, pe ? 'vasoconstriction + platelet aggregation' : 'vasodilatation, inhibition of aggregation', { a: 'middle', c: 'k b', renk: pe ? 'crit' : 'ok' });
      else s += S.t(180, 24, pe ? 'vazokonstriksiyon + agregasyon' : 'vazodilatasyon', { a: 'middle', c: 'k b', renk: pe ? 'crit' : 'ok' });
      return s + mgGosterge(S, p.mg, d);
    },
    metin: (p) => {
      const dm = p.d === 'pe'
        ? 'In pre-eclampsia, with placental vascular dysfunction, <code>TXA2</code> and <code>endothelin-1</code> increase and <code>PGI2</code> and <code>NO</code> decrease: vasoconstriction, platelet aggregation, endothelial damage and reduced placental perfusion [[K7 s. 1644]]. '
        : 'Normally PGI2 and NO cause vasodilatation and suppress platelet aggregation [[K7 s. 1644]]. ';
      const m = p.mg < 4 ? 'Serum Mg²⁺ is below the therapeutic range.' : p.mg <= 6 ? 'Serum Mg²⁺ is within the therapeutic range (<code>4–6 mEq/L</code>).' : 'Above the range, watch for signs of toxicity: hyporeflexia, excessive sedation, blurred vision, respiratory impairment, cardiac depression; treatment is <code>1 g IV calcium gluconate over 10 minutes</code>.';
      return `${dm}MgSO₄: <code>4 g</code> loading + <code>1–3 g/h IV</code>. ${m} Magnesium potentiates non-depolarising relaxants: reduce the dose and monitor with a nerve stimulator [[K7 s. 1646–1647]].`;
    }
  });

  /* =====================================================================
     5) Gebelikte kalp hastalığı (4 odacıklı kesit + arteriol) ve AFE yolu
     ===================================================================== */
  const RA = 'M45 112 C40 82 70 66 100 74 C118 80 122 110 118 140 C112 160 90 168 68 162 C50 154 46 134 45 112 Z';
  const RV = 'M72 170 C95 176 125 165 142 150 L156 160 C152 210 172 252 200 276 C156 274 100 252 72 207 C62 192 64 180 72 170 Z';
  const LA = 'M152 86 C162 64 220 60 240 82 C252 98 245 120 225 128 C200 135 172 130 156 118 C148 108 146 96 152 86 Z';
  const LV = 'M162 142 C192 128 250 130 268 170 C282 210 262 262 212 282 C182 270 162 230 160 192 C159 170 157 152 162 142 Z';
  const IVC = [ [60, 300], [62, 240], [66, 170] ];
  const AO = [ [186, 142], [178, 90], [172, 50], [192, 22], [246, 20], [282, 44] ];
  const PA = [ [142, 156], [146, 112], [170, 88], [230, 80], [270, 94] ];
  function kalp(S, t, n, faz) {
    let s = '';
    const lvk = n === 'ad' ? 0.6 : 0.78;
    s += S.cizgi(IVC, { renk: 'basic', w: 18 }) + S.cizgi(IVC, { renk: 'basic-soft', w: 13 });
    s += S.cizgi([ [80, 0], [84, 76] ], { renk: 'basic', w: 16 }) + S.cizgi([ [80, 0], [84, 76] ], { renk: 'basic-soft', w: 11 });
    s += P(S, RA, 'basic-soft', 'basic', 2) + P(S, RV, 'basic-soft', 'basic', 2) + P(S, LA, 'crit-soft', 'crit', 2);
    s += P(S, LV, 'crit', 'crit', 2, ';opacity:.35');
    s += `<g transform="translate(214 200) scale(${lvk}) translate(-214 -200)">${P(S, LV, 'crit-soft', 'crit', 1.4)}</g>`;
    s += boru(S, AO, 'crit', 22) + boru(S, PA, 'basic', 20);
    // kapaklar
    s += S.cizgi([ [216, 136], [232, 146] ], { renk: 'ink', w: 2.4 }) + S.cizgi([ [252, 140], [238, 148] ], { renk: 'ink', w: 2.4 });
    if (n === 'ad') s += P(S, 'M184 142 L192 128 L194 142 Z M208 142 L200 128 L198 142 Z', 'warn', 'warn', 2);
    else s += S.cizgi([ [184, 140], [192, 132] ], { renk: 'ink', w: 2 }) + S.cizgi([ [208, 140], [200, 132] ], { renk: 'ink', w: 2 });
    s += S.t(82, 122, 'RA', { a: 'middle', c: 'k m' }) + S.t(110, 220, 'RV', { a: 'middle', c: 'k m' }) + S.t(206, 124, 'LA', { a: 'middle', c: 'k m' }) + S.t(226, 214, 'LV', { a: 'middle', c: 'k m' });
    s += S.t(292, 50, 'Ao', { c: 'k b', renk: 'crit' }) + S.t(266, 116, 'PA', { a: 'middle', c: 'k b', renk: 'basic' });
    if (n === 'my') {
      const jet = faz ? 0.35 : 1;
      [-12, 0, 12].forEach((a) => { s += S.ok([ [232, 160], [232 + a * jet, 160 - 56 * jet] ], { renk: 'crit', w: 1.6 + 2.4 * jet }); });
      s += S.t(232, 184, 'regurgitation', { a: 'middle', c: 'k b', renk: 'crit' });
      s += S.akis(AO, t, { n: 4, hiz: faz ? 0.5 : 0.2, r: 3.4, renk: 'crit' });
    } else if (n === 'ad') {
      s += S.akis(AO, t, { n: 3, hiz: 0.18, r: 3, renk: 'crit' });
      s += S.t(150, 300, 'thick LV wall, narrow valve', { a: 'middle', c: 'k m' });
    }
    if (n !== 'afe') s += S.akis(IVC, t, { n: 3, hiz: n === 'ad' && faz ? 0.12 : 0.35, r: 3.4, renk: 'basic' });
    return s;
  }
  function arteriol(S, t, n, faz, x0, y0, w) {
    let s = '';
    const r = faz ? 16 : 8, cy = y0 + 40;
    s += S.t(x0, y0, 'Peripheral arteriole (SVR)', { c: 'k b' });
    s += R(S, x0, cy - r - 10, w, 10, 'clin-soft', 'clin', 5) + R(S, x0, cy + r, w, 10, 'clin-soft', 'clin', 5);
    s += `<rect x="${x0}" y="${cy - r}" width="${w}" height="${2 * r}" style="fill:var(--crit-soft);opacity:.6"/>`;
    s += S.akis([ [x0, cy], [x0 + w, cy] ], t, { n: 5, hiz: faz ? 0.5 : 0.25, r: 3, renk: 'crit' });
    const by = y0 + 92;
    s += R(S, x0, by, w, 8, 'chip', 'line', 4) + R(S, x0, by, w * Math.min(1, t / 10), 8, faz ? 'accent' : 'muted', 'none', 4);
    s += S.cizgi([ [x0 + w / 2, by - 6], [x0 + w / 2, by + 14] ], { renk: 'accent', w: 2 });
    s += S.t(x0, by + 30, 'before block', { c: faz ? 'k m' : 'k b' }) + S.t(x0 + w, by + 30, 'neuraxial block', { a: 'end', c: faz ? 'k b' : 'k m', renk: faz ? 'accent' : 'muted' });
    const iyi = n === 'my';
    const sonuc = faz ? (iyi ? [ ['Preload ↓ · afterload ↓', 'ok'], ['Forward flow ↑ · congestion ↓', 'ok'] ] : [ ['Preload ↓ · afterload ↓', 'warn'], ['Poorly tolerated: BP ↓', 'crit'] ])
      : (iyi ? [ ['Regurgitation · congestion', 'crit'], ['No benefit from excess fluid', 'warn'] ] : [ ['Fixed outflow obstruction', 'warn'], ['Dependent on venous return', 'warn'] ]);
    sonuc.forEach((q, i) => { s += rz(S, x0 + w / 2, by + 62 + i * 32, q[0], { dolgu: q[1] + '-soft', renk: q[1] }); });
    return s;
  }
  function afe(S, t, hx, hy, ux, uy, dar) {
    let s = '';
    const atoni = ease((t - 6) / 2);
    s += `<g transform="translate(${ux} ${uy}) scale(${0.32 + 0.05 * atoni})">${P(S, UT_DIS, 'clin-soft', 'clin', 5)}${P(S, UT_IC, 'basic-soft', 'basic', 3)}${P(S, 'M62 120 C62 60 100 42 140 42 C180 42 218 60 218 120 C205 85 175 70 140 70 C105 70 75 85 62 120 Z', 'warn-soft', 'warn', 4)}</g>`;
    const ivcB = [hx + 60, hy + 300];
    const sx = ux + 40, sy = uy + 16;
    const ven = dar ? [ [sx, sy], [sx, sy - 20], [ivcB[0], sy - 20], ivcB ] : [ [sx, sy], [sx - 30, sy - 12], [ivcB[0] + 40, ivcB[1] + 18], [ivcB[0], ivcB[1] + 18], ivcB ];
    s += S.cizgi(ven, { renk: 'basic', w: 10 }) + S.cizgi(ven, { renk: 'basic-soft', w: 6 });
    const yol = ven.concat(kay([ [62, 240], [66, 170], [84, 120], [92, 170], [118, 214], [142, 156], [146, 112], [170, 88], [230, 80], [262, 90] ], hx, hy));
    s += S.akis(yol, t, { n: 7, hiz: 0.12, r: 3.4, renk: 'warn' });
    const tik = Math.min(1, t / 3);
    for (let i = 0; i < Math.round(7 * tik); i++) s += S.daire(hx + 250 + (i % 3) * 7, hy + 80 + Math.floor(i / 3) * 7, 3.6, { dolgu: 'warn', renk: 'paper', w: 1 });
    return s;
  }
  function afePanel(S, t, x0, y0, w) {
    let s = S.t(x0, y0, 'AFE: three processes', { c: 'b' });
    const L = [ ['1 Acute pulmonary embolism + collapse', 'crit', 0], ['2 DIC (widespread bleeding)', 'crit', 3], ['3 Uterine atony', 'warn', 6] ];
    L.forEach((q, i) => { const on = t >= q[2]; s += rz(S, x0 + w / 2, y0 + 30 + i * 34, q[0], { dolgu: on ? q[1] + '-soft' : 'chip', renk: on ? q[1] : 'line', yazi: on ? 'ink' : 'muted' }); });
    s += S.t(x0, y0 + 136, 'fetal debris + prostaglandin/leukotriene', { c: 'k m' });
    return s;
  }
  VIZ.kl18d_kalp_afe = (el) => SEKIL.sahne(el, {
    baslik: 'Neuraxial block in heart disease (fall in SVR) and the route of amniotic fluid entry in embolism',
    vb: [640, 350], vbDar: [360, 640], hareket: true, sure: 10,
    secenek: { id: 'n', ad: 'Condition', liste: [ { d: 'my', ad: 'Group 1 · mitral regurgitation' }, { d: 'ad', ad: 'Group 2 · aortic stenosis' }, { d: 'afe', ad: 'AFE' } ] },
    ciz: (S, t, p) => {
      const d = S.dar, faz = t >= 5;
      const hx = d ? 30 : 16, hy = d ? 6 : 10;
      let s = G(hx, hy, kalp(S, t, p.n, faz));
      if (p.n === 'afe') {
        s += d ? afe(S, t, hx, hy, 170, 330, true) + afePanel(S, t, 20, 476, 320) : afe(S, t, hx, hy, 500, 236, false) + afePanel(S, t, 340, 30, 280);
      } else s += d ? arteriol(S, t, p.n, faz, 30, 360, 300) : arteriol(S, t, p.n, faz, 350, 40, 260);
      return s;
    },
    metin: (p) => {
      if (p.n === 'my') return 'Group 1 (mitral or aortic regurgitation, chronic heart failure, left-to-right shunt): spinal/epidural sympathectomy lowers preload and afterload; regurgitation and pulmonary congestion decrease, and in some cases cardiac output increases. These patients do not benefit from excess fluid [[K7 s. 1648]]. Heart disease is present in <code>2%</code> of pregnant women [[K7 s. 1647–1648]].';
      if (p.n === 'ad') return 'Group 2 (aortic stenosis, right-to-left or bidirectional shunt, primary pulmonary hypertension): a fall in venous return (preload) or afterload is poorly tolerated. Intraspinal opioids alone, systemic drugs, pudendal block and, if necessary, general anaesthesia are safer [[K7 s. 1648]].';
      return 'AFE (~<code>1 in 20 000</code> deliveries, mortality up to <code>86%</code>, <code>&gt;50%</code> in the first hour): amniotic fluid enters the maternal circulation through an opening in the uteroplacental membranes; fetal debris and prostaglandins/leukotrienes cause acute pulmonary embolism, DIC and uterine atony. In arrest before delivery, supine CPR is inadequate because of aortocaval compression: immediate emergency caesarean section; for atony, oxytocin, methylergometrine, PGF2α [[K7 s. 1648–1649]].';
    }
  });

  /* =====================================================================
     6) Postpartum kanama: atoni → uterotonikler → vasküler kontrol
     ===================================================================== */
  const PP = 'M130 20 C210 20 245 80 240 150 C236 200 200 235 160 245 L155 275 L105 275 L100 245 C60 235 24 200 20 150 C15 80 50 20 130 20 Z';
  const BAS = {
    atoni: { k: 1, ic: 0.86, h: 1, ad: 'Uterine atony', doz: ['flaccid, soft uterus', 'overdistension / tocolytic'] },
    oks: { k: 0.9, ic: 0.74, h: 0.6, ad: 'Oxytocin', doz: ['0.3–1 IU IV, over 1 min', '→ 5–10 IU/h infusion'] },
    metil: { k: 0.83, ic: 0.66, h: 0.36, ad: 'Methylergometrine', doz: ['0.2 mg / 100 mL normal saline', 'IV over 10 min (book)'] },
    pgf: { k: 0.77, ic: 0.6, h: 0.2, ad: 'PGF2α', doz: ['0.25 mg IM', 'avoid in asthma'] },
    cer: { k: 0.77, ic: 0.6, h: 0.05, ad: 'Vascular control', doz: ['internal iliac ligation', 'or embolisation'] }
  };
  function ppUterus(S, t, b) {
    const B = BAS[b];
    const k = B.k * (b === 'atoni' ? 1 + 0.025 * Math.sin(t * 2.2) : 1);
    const sc = (kk, ic) => `translate(130 140) scale(${kk}) translate(-130 -140)`;
    let s = '';
    const damarL = [ [-34, 238], [-6, 226], [22, 206], [40, 180] ], damarR = [ [294, 238], [266, 226], [238, 206], [220, 180] ];
    const dm = (pts) => S.cizgi(pts, { renk: 'crit', w: 9 }) + S.cizgi(pts, { renk: 'crit-soft', w: 5 });
    s += dm(damarL) + dm(damarR);
    if (b === 'cer') {
      [ [-20, 232], [280, 232] ].forEach((q) => { s += S.cizgi([ [q[0] - 3, q[1] - 12], [q[0] + 3, q[1] + 12] ], { renk: 'ink', w: 4 }); });
      s += S.t(-24, 262, 'ligation', { a: 'start', c: 'k b' });
    } else {
      s += S.akis(damarL, t, { n: 3, hiz: 0.4, r: 3, renk: 'crit' }) + S.akis(damarR, t, { n: 3, hiz: 0.4, r: 3, renk: 'crit' });
    }
    s += `<g transform="${sc(k)}">${P(S, PP, 'clin-soft', 'clin', 2 / k)}</g>`;
    s += `<g transform="${sc(k * B.ic)}">${P(S, PP, 'crit-soft', 'crit', 1.2, ';opacity:.8')}</g>`;
    s += ELL(S, 130, 140 - 110 * k * B.ic, 30 * k, 7, 'crit', 'none', 0, ';opacity:.7');
    const n = Math.max(1, Math.round(6 * B.h));
    s += S.akis([ [130, 140 - 100 * k * B.ic], [130, 200], [130, 275], [130, 310] ], t, { n, hiz: 0.15 + 0.35 * B.h, r: 3.6, renk: 'crit' });
    if (b !== 'atoni') {
      const g = (1 - B.k) * 120;
      s += S.ok([ [-10 + g * 0.2, 140], [20 + g, 140] ], { renk: 'ok', w: 2.4 }) + S.ok([ [270 - g * 0.2, 140], [240 - g, 140] ], { renk: 'ok', w: 2.4 });
    }
    s += S.t(130, 140, 'cavity', { a: 'middle', c: 'k m' });
    return s;
  }
  function ppPanel(S, t, b, x0, y0, d) {
    const B = BAS[b];
    let s = '';
    const gh = d ? 190 : 230, gx = x0, gy = y0;
    s += S.t(gx, gy - 10, 'Blood loss', { c: 'k b' });
    s += R(S, gx, gy, 40, gh, 'paper', 'muted', 10);
    const lvl = Math.min(0.97, 0.3 + 0.075 * B.h * t);
    s += R(S, gx + 4, gy + gh * (1 - lvl), 32, gh * lvl - 4, 'crit', 'none', 8, ';opacity:.85');
    const e = gy + gh * 0.5;
    s += S.cizgi([ [gx - 6, e], [gx + 46, e] ], { renk: 'ink', w: 2, kesik: true });
    s += S.t(gx + 54, e - 4, '500 mL', { c: 'k b' }) + S.t(gx + 54, e + 13, 'PPH threshold', { c: 'k m' });
    const tx = gx + 54, ty = gy + 12;
    s += S.t(tx, ty, B.ad, { c: 'b', renk: b === 'atoni' ? 'crit' : 'ok' });
    s += S.t(tx, ty + 20, B.doz[0], { c: 'k' }) + S.t(tx, ty + 38, B.doz[1], { c: 'k' });
    s += S.t(gx, gy + gh + 22, 'Bleeding rate', { c: 'k b' });
    s += R(S, gx + (d ? 110 : 100), gy + gh + 11, 150, 12, 'chip', 'line', 6) + R(S, gx + (d ? 110 : 100), gy + gh + 11, 150 * B.h, 12, 'crit', 'none', 6);
    return s;
  }
  VIZ.kl18d_pph = (el) => SEKIL.sahne(el, {
    baslik: 'Postpartum haemorrhage: atonic uterus and stepwise uterotonic/surgical control',
    vb: [640, 340], vbDar: [360, 600], hareket: true, sure: 9,
    secenek: { id: 'b', ad: 'Step', liste: [
      { d: 'atoni', ad: 'Atony' }, { d: 'oks', ad: 'Oxytocin' }, { d: 'metil', ad: 'Methylergometrine' }, { d: 'pgf', ad: 'PGF2α' }, { d: 'cer', ad: 'Internal iliac ligation' }
    ] },
    ciz: (S, t, p) => S.dar
      ? G(50, 8, ppUterus(S, t, p.b)) + ppPanel(S, t, p.b, 30, 360, true)
      : G(64, 14, ppUterus(S, t, p.b)) + ppPanel(S, t, p.b, 400, 50, false),
    metin: (p) => {
      const ort = ' A new spinal/epidural is not started in marked hypovolaemia; management of retained placenta or uterine inversion and repair of a large laceration usually require general anaesthesia [[K7 s. 1650]].';
      if (p.b === 'atoni') return 'PPH: postpartum loss <code>&gt;500 mL</code>, in up to <code>4%</code> of women who give birth. The most common cause is uterine atony (overdistension such as multiple pregnancy or polyhydramnios, or tocolytics); others are retained placenta, laceration, uterine inversion and coagulopathy [[K7 s. 1649]].' + ort;
      if (p.b === 'oks') return 'Oxytocin: <code>0.3–1 IU IV</code> slow bolus over 1 minute, then <code>5–10 IU/h IV</code> infusion; the uterus contracts and bleeding from the placental bed decreases [[K7 s. 1650]].' + ort;
      if (p.b === 'metil') return 'Methylergometrine: <code>0.2 mg</code> in <code>100 mL</code> normal saline, IV over 10 minutes (book dose). Atlas note: current product information specifies IM administration as the usual route; it is contraindicated in hypertension/pre-eclampsia [[K7 s. 1650]].';
      if (p.b === 'pgf') return 'Prostaglandin F2α: <code>0.25 mg IM</code> (the 15-methyl PGF2α dose); avoided in asthma because of the risk of bronchospasm [[K7 s. 1650]].';
      return 'In refractory bleeding, early ligation of the internal iliac (hypogastric) arteries or radiological embolisation cuts off uterine blood flow, reduces the loss and may avoid hysterectomy; rarely, emergency laparotomy and hysterectomy are required [[K7 s. 1650]].';
    }
  });

  VIZ.kl18d_kanama_res = (el) => SEKIL.cizim(el, {
    baslik: 'Causes of antepartum haemorrhage: praevia, abruption and rupture',
    giris: 'In sections of the third-trimester uterus, examine the position of the placenta, the retroplacental haematoma and the intra-abdominal clot at an old scar rupture. [[K7 s. 1638–1640]]',
    gorunumler: [{
      ad: 'Triple sagittal comparison', resim: '../img/klinik/18d-plasenta.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 154, y: 495, ad: 'Placenta praevia / internal os', metin: 'The placenta implants in the lower uterine segment and covers the internal cervical os; it usually causes painless vaginal bleeding, which often stops spontaneously, but severe haemorrhage can develop at any moment. [[K7 s. 1639]]' },
        { x: 618, y: 224, ad: 'Retroplacental haematoma', metin: 'In abruption a normally situated placenta separates prematurely; the bleeding may stay concealed within the uterus so that blood loss is underestimated; painful bleeding, tenderness on palpation and, in severe cases, DIC may be seen. [[K7 s. 1639]]' },
        { x: 738, y: 378, ad: 'Scar rupture (uterine rupture)', metin: 'One cause of rupture is dehiscence of a previous (often classical) caesarean scar; it may present with overt bleeding, fetal distress, loss of uterine tone or hypotension from concealed intra-abdominal bleeding. [[K7 s. 1640]]' },
        { x: 712, y: 330, ad: 'Intra-abdominal clot', metin: 'In rupture, bleeding may remain concealed in the abdomen and present with hypotension; volume resuscitation and emergency laparotomy are required. [[K7 s. 1640]]' }
      ]
    }]
  });

  VIZ.kl18d_distosi_res = (el) => SEKIL.cizim(el, {
    baslik: 'Knee–chest position and manual elevation in umbilical cord prolapse',
    giris: 'Examine how the knee–chest position and manual elevation of the presenting part during vaginal examination relieve cord compression. [[K7 s. 1635–1636]]',
    gorunumler: [{
      ad: 'Knee–chest and pelvic section', resim: '../img/klinik/18d-diz-gogus.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 715, y: 300, ad: 'Knee–chest position (hips highest)', metin: 'Immediately place the woman in a steep Trendelenburg or knee–chest position. [[K7 s. 1636]]' },
        { x: 668, y: 328, ad: 'Presenting part pushed up manually', metin: 'The presenting fetal part is pushed back manually into the pelvis until emergency caesarean section is performed under general anaesthesia. [[K7 s. 1636]]' },
        { x: 560, y: 382, ad: 'Prolapsed umbilical cord', metin: 'Cord compression rapidly leads to fetal asphyxia. Suspect cord prolapse if sudden fetal bradycardia or deep decelerations occur and confirm the diagnosis by examination. [[K7 s. 1635]]' },
        { x: 630, y: 384, ad: 'Pubic symphysis', metin: 'In the picture, the anterior bony boundary of the pelvis; it shows the direction of the section (not described separately in the book).' },
        { x: 596, y: 226, ad: 'Sacrum', metin: 'In the picture, the posterior bony boundary of the pelvis; it shows the direction of the section (not described separately in the book).' }
      ]
    }]
  });

  VIZ.kl18d_pph_res = (el) => SEKIL.cizim(el, {
    baslik: 'Pelvic vascular anatomy and internal iliac ligation in postpartum haemorrhage',
    giris: 'Examine the flow from the aortic bifurcation to the iliac branches and the point of hypogastric artery ligation. [[K7 s. 1650]]',
    gorunumler: [{
      ad: 'Pelvic arterial anatomy', resim: '../img/klinik/18d-iliak.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 516, y: 298, ad: 'Aortic bifurcation', metin: 'In the picture, the abdominal aorta divides into the two common iliac arteries; in pelvic bleeding, ligation is performed on branches of these vessels (the anatomy is not described in the book). [[K7 s. 1650]]' },
        { x: 616, y: 392, ad: 'Common iliac artery', metin: 'In the picture it divides into external and internal (hypogastric) iliac branches; the book describes ligation/embolisation at the internal iliac arteries. [[K7 s. 1650]]' },
        { x: 652, y: 540, ad: 'Internal iliac (hypogastric) artery and ligature', metin: 'In refractory postpartum haemorrhage, early internal iliac artery ligation or embolisation reduces uterine blood flow and may spare the patient a hysterectomy. [[K7 s. 1650]]' },
        { x: 726, y: 615, ad: 'External iliac artery', metin: 'In the picture the ligature is placed on the internal branch and the external branch remains patent; the book mentions only ligation of the internal iliac arteries. [[K7 s. 1650]]' },
        { x: 590, y: 550, ad: 'Uterine artery', metin: 'In the picture, the vessel running from the internal iliac branch to the uterine wall; ligation aims to reduce uterine blood flow. [[K7 s. 1650]]' },
        { x: 500, y: 455, ad: 'Postpartum uterus', metin: 'Uterine atony is a cause of postpartum haemorrhage; oxytocin, methylergometrine and PGF2α are given first, and iliac ligation is considered in refractory cases. [[K7 s. 1650]]' }
      ]
    }]
  });
})();
