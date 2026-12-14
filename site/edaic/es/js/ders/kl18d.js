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
    s += S.t(150, hy + 5, 'presentación', { a: 'middle', c: 'k b', renk: 'basic' });
    s += S.t(16, 292, 'sacro', { c: 'k m' }) + S.t(222, 296, 'sínfisis', { a: 'middle', c: 'k m' });
    s += S.t(236, 70, 'cordón', { c: 'k b' });
    if (!rahat) {
      s += S.ok([ [262, 186], [214, 204] ], { renk: 'crit', w: 2.6 }) + S.ok([ [150, 60], [168, 128] ], { renk: 'crit', w: 2.6 });
      s += S.t(266, 180, 'compresión', { c: 'b', renk: 'crit' });
    } else {
      s += S.ok([ [150, 298], [150, 236] ], { renk: 'ok', w: 3.2 });
      s += S.t(140, 296, 'elevación manual', { a: 'end', c: 'k b', renk: 'ok' });
      s += S.ok([ [284, 170], [284, 40] ], { renk: 'accent', w: 3 });
      s += S.t(298, 112, 'gravedad', { a: 'middle', c: 'k b', renk: 'accent', r: -90 });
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
    s += S.t(36, 22, 'FCF', { c: 'k b' }) + S.t(272, 190, 'tiempo →', { a: 'end', c: 'k m' });
    s += S.t(268, 52, 'basal', { a: 'end', c: 'k m' });
    if (pts.length > 1) s += S.cizgi(pts, { renk: rahat ? 'ok' : 'crit', w: 2.6 });
    if (!rahat && u > 0.45) s += S.t(150, 160, 'bradicardia brusca', { a: 'middle', c: 'k b', renk: 'crit' });
    if (rahat) { s += S.t(50, 158, 'bradicardia', { c: 'k b', renk: 'crit' }); if (u > 0.5) s += S.t(240, 82, 'recuperación', { a: 'end', c: 'k b', renk: 'ok' }); }
    s += rz(S, 150, 214, rahat ? 'Sin compresión → vuelve el flujo' : 'Cesa el flujo del cordón → asfixia', { dolgu: rahat ? 'ok-soft' : 'crit-soft', renk: rahat ? 'ok' : 'crit' });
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
    s += S.t((A.x0 + A.x1) / 2, A.y1 + 40, 'Duración de la fase activa (h)', { a: 'middle', c: 'k b' });
    s += S.t(A.x0 - 36, (A.y0 + A.y1) / 2, 'Dilatación cervical (cm)', { a: 'middle', c: 'k b', r: -90 });
    // 8 cm: deselerasyon fazı
    s += S.cizgi([ [A.x0, Y(8)], [A.x1, Y(8)] ], { renk: 'warn', w: 1.4, kesik: true });
    s += S.t(A.x1 - 4, Y(8) - 7, '>8 cm: fase de desaceleración', { a: 'end', c: 'k b', renk: 'warn' });
    // eşik doğruları
    s += S.cizgi([ [X(0), Y(4)], [X(5), Y(10)] ], { renk: 'basic', w: 2.2, kesik: true });
    s += S.cizgi([ [X(0), Y(4)], [X(4), Y(10)] ], { renk: 'clin', w: 2.2, kesik: true });
    // örnek hasta: 1 cm/sa (yavaş) → 2 sa plato (arrest) → oksitosin sonrası ilerleme
    const hasta = [ [0, 4], [3, 7], [5, 7], [7, 10] ];
    const hp = hasta.map((q) => [X(q[0]), Y(q[1])]);
    s += P(S, `M${X(0)} ${Y(4)} L${X(3)} ${Y(7)} L${X(3)} ${Y(7.6)} Z`, 'crit-soft', 'none', 0, ';opacity:.9');
    s += S.cizgi(hp, { renk: 'crit', w: 3 });
    s += S.t(X(1.7) + 8, Y(5.7) + 26, d ? '<1,2 cm/h' : 'lenta: <1,2 cm/h', { c: 'k b', renk: 'crit' });
    s += S.ok([ [X(3), Y(7) + 16], [X(5), Y(7) + 16] ], { renk: 'crit', w: 1.6, cift: true });
    s += S.t(X(5) - 8, Y(7) + 34, d ? '2 h: arrest' : '2 h sin cambios: detención', { a: 'end', c: 'k b', renk: 'crit' });
    s += S.cizgi([ [X(5), Y(7)], [X(5), A.y1] ], { renk: 'clin', w: 1.2, kesik: true });
    s += S.t(X(5) + 6, Y(5) + 4, 'oxitocina', { c: 'k b', renk: 'clin' });
    const u = (t % 10) / 8;
    const q = S.boyunca(hp, Math.min(1, u));
    s += S.daire(q[0], q[1], 6, { dolgu: 'crit', renk: 'paper', w: 2 });
    // açıklama
    const lx = d ? 30 : A.x0 + 16, ly = d ? 420 : A.y0 + 14;
    const lej = [ ['basic', 'umbral en nulípara 1,2 cm/h', true], ['clin', 'umbral en multípara 1,5 cm/h', true], ['crit', 'paciente de ejemplo (esquema)', false] ];
    lej.forEach((l, i) => { const y = ly + i * 22; s += S.cizgi([ [lx, y], [lx + 30, y] ], { renk: l[0], w: 2.6, kesik: l[2] }) + S.t(lx + 38, y + 5, l[1], { c: 'k' }); });
    return s;
  }
  VIZ.kl18d_distosi = (el) => SEKIL.sahne(el, {
    baslik: 'Mecanismo del prolapso de cordón y curva del parto disfuncional',
    vb: [640, 330], vbDar: [360, 550], hareket: true, sure: 10,
    secenek: { id: 'g', ad: 'Vista', liste: [
      { d: 'cordón', ad: 'Supino: cordón comprimido' },
      { d: 'diz', ad: 'Genupectoral + elev. manual' },
      { d: 'eylem', ad: 'Curva del parto' }
    ] },
    ciz: (S, t, p) => {
      if (p.g === 'eylem') return eylem(S, t);
      const rahat = p.g === 'diz';
      return S.dar
        ? G(30, 8, pelvis(S, t, rahat)) + G(40, 322, fkh(S, t, rahat, 10))
        : G(20, 14, pelvis(S, t, rahat)) + G(340, 50, fkh(S, t, rahat, 10));
    },
    metin: (p) => {
      if (p.g === 'cordón') return 'El cordón prolapsado queda atrapado entre la parte que se presenta y la pelvis; cesa el flujo y aparece de forma brusca bradicardia fetal o desaceleraciones profundas. El diagnóstico se confirma con la exploración física. La frecuencia es de <code>0,2–0,6%</code>; la presentación de nalgas aumenta el riesgo <code>más de 10 veces</code> [[K7 s. 1635, 1637]].';
      if (p.g === 'diz') return 'La posición de Trendelenburg pronunciado o genupectoral y la elevación manual de la parte que se presenta hacia la pelvis alivian la compresión; se mantienen hasta la cesárea urgente bajo anestesia general. Si el feto no es viable, se permite el parto vaginal [[K7 s. 1635–1636]].';
      return 'En la fase activa, una dilatación <code>&lt;1,2 cm/h</code> en la nulípara o <code>&lt;1,5 cm/h</code> en la multípara indica fase activa prolongada; <code>2 h</code> sin cambios, detención de la dilatación; una desaceleración marcada tras <code>8 cm</code>, fase de desaceleración prolongada. La fase latente prolongada es de <code>&gt;20 h</code> en la nulípara y <code>&gt;14 h</code> en la multípara. El tratamiento es oxitocina IV (<code>1–6 mU/min</code>, con incrementos cada <code>15–40 min</code>) [[K7 s. 1636]]. La curva de la paciente de ejemplo es esquemática.';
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
    s += S.t(140, 170, 'amnios', { a: 'middle', c: 'k m' }) + S.t(180, 312, 'cérvix', { c: 'k m' });
    if (n === 'previa') {
      s += P(S, 'M55 200 C62 250 100 268 140 270 C180 268 218 250 225 200 C205 238 175 250 140 250 C105 250 75 238 55 200 Z', 'warn-soft', 'warn', 2);
      s += S.t(140, 240, 'placenta sobre el orificio interno', { a: 'middle', c: 'k b', renk: 'warn' });
      s += S.akis(KANAL, t, { n: 4, hiz: 0.35, r: 4, renk: 'crit' });
      s += S.t(150, 344, 'hemorragia externa', { c: 'k b', renk: 'crit' });
    } else if (n === 'abrupsiyo') {
      const sep = 4 + 12 * u;
      s += P(S, `M86 50 Q140 38 194 50 Q140 ${54 + 2.4 * sep} 86 50 Z`, 'crit', 'crit', 1.2, ';opacity:.85');
      s += G(0, sep * 0.9, P(S, 'M62 120 C62 60 100 42 140 42 C180 42 218 60 218 120 C205 85 175 70 140 70 C105 70 75 85 62 120 Z', 'warn-soft', 'warn', 2));
      s += S.t(140, 108 + sep, 'retroplacentario', { a: 'middle', c: 'k b', renk: 'crit' }) + S.t(140, 126 + sep, 'hematoma (oculto)', { a: 'middle', c: 'k b', renk: 'crit' });
      const iz = [ [214, 100], [228, 170], [208, 245], [162, 272], [140, 280], [140, 348] ];
      s += S.akis(iz, t, { n: 3, hiz: 0.16, r: 3, renk: 'crit' });
    } else {
      s += P(S, 'M62 120 C62 60 100 42 140 42 C180 42 218 60 218 120 C205 85 175 70 140 70 C105 70 75 85 62 120 Z', 'warn-soft', 'warn', 2);
      s += S.cizgi([ [222, 232], [240, 210], [246, 186] ], { renk: 'crit', w: 1.4, kesik: true });
      s += P(S, 'M228 200 L252 196 L246 210 L254 222 L226 226 L232 214 Z', 'paper', 'crit', 1.8);
      s += ELL(S, 270, 286, 10 + 14 * u, 6 + 9 * u, 'crit-soft', 'crit', 1.4);
      s += S.akis([ [205, 212], [240, 212], [262, 240], [270, 282] ], t, { n: 4, hiz: 0.3, r: 3.4, renk: 'crit' });
      s += S.t(214, 196, 'rotura de cicatriz', { a: 'end', c: 'k b', renk: 'crit' });
      s += S.t(268, 322, 'sangre en abdomen', { a: 'middle', c: 'k b', renk: 'crit' });
    }
    return s;
  }
  function kanamaPanel(S, t, n, x0, y0, w) {
    const u = ease(t / 5);
    let s = S.t(x0, y0 + 12, 'Frecuencia (% de los partos)', { c: 'k b' });
    const bx = x0 + 92, bw = w - 92 - 70, B = (v) => bx + (v / 2) * bw;
    const satir = [ ['previa', 'Previa', 0.5, 0.5, '~0,5%'], ['abrupsiyo', 'Desprendimiento', 1, 2, '1–2%'], ['ruptur', 'Rotura', 0.033, 0.1, '1:1000–3000'] ];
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
      s += S.t(x0, yy, 'Fibrinógeno (mg/dL)', { c: 'k b' });
      s += R(S, F(0), yy + 24, F(150) - F(0), 22, 'crit-soft', 'crit', 2) + R(S, F(150), yy + 24, F(250) - F(150), 22, 'warn-soft', 'warn', 2) + R(S, F(250), yy + 24, F(300) - F(250), 22, 'chip', 'line', 2);
      s += S.t((F(0) + F(150)) / 2, yy + 40, 'con muerte fetal', { a: 'middle', c: 'k b', renk: 'crit' }) + S.t((F(150) + F(250)) / 2, yy + 40, 'moderado', { a: 'middle', c: 'k b', renk: 'warn' });
      [0, 150, 250, 300].forEach((v) => { s += S.t(F(v), yy + 64, String(v), { a: v === 0 ? 'start' : v === 300 ? 'end' : 'middle', c: 'k m' }); });
      const fx = F(260 - 140 * u);
      s += P(S, `M${fx} ${yy + 22} l-7 -11 h14 Z`, 'ink', 'ink', 1);
      s += rz(S, x0 + w / 2, yy + 92, 'CID: plaquetas, F V–VIII ↓, PDF ↑', { dolgu: 'crit-soft', renk: 'crit' });
    } else if (n === 'previa') {
      const H = (v) => x0 + ((v - 28) / 12) * w;
      s += S.t(x0, yy, 'Decisión en hemorragia leve–moderada (sem)', { c: 'k b' });
      s += R(S, H(28), yy + 14, H(37) - H(28), 28, 'basic-soft', 'basic', 2) + R(S, H(37), yy + 14, H(40) - H(37), 28, 'clin-soft', 'clin', 2);
      s += S.t((H(28) + H(37)) / 2, yy + 33, 'reposo en cama', { a: 'middle', c: 'k b', renk: 'basic' }) + S.t((H(37) + H(40)) / 2, yy + 33, 'cesárea', { a: 'middle', c: 'k b', renk: 'clin' });
      [28, 37, 40].forEach((v) => { s += S.t(H(v), yy + 60, String(v), { a: v === 28 ? 'start' : v === 40 ? 'end' : 'middle', c: 'k m' }); });
      s += rz(S, x0 + w / 2, yy + 92, 'Hemorragia activa: 2 vías IV de gran calibre, AG', { dolgu: 'crit-soft', renk: 'crit' });
    } else {
      const gx = x0 + 30, gw = w - 40, gy = yy + 10, gh = 64;
      s += S.t(x0, yy, 'KB', { c: 'k b' });
      s += S.cizgi([ [gx, gy], [gx, gy + gh], [gx + gw, gy + gh] ], { renk: 'muted', w: 1.4 });
      const pts = [];
      for (let i = 0; i <= 40 * Math.min(1, t / 4); i++) { const x = i / 40; pts.push([gx + x * gw, gy + 12 + (gh - 18) * ease((x - 0.35) / 0.35) + 2 * Math.sin(x * 50)]); }
      if (pts.length > 1) s += S.cizgi(pts, { renk: 'crit', w: 2.4 });
      s += S.ok([ [gx + gw * 0.33, gy - 6], [gx + gw * 0.38, gy + 10] ], { renk: 'warn', w: 1.8 });
      s += S.t(gx + gw * 0.36, gy - 10, 'dolor brusco y continuo', { c: 'k b', renk: 'warn' });
      s += rz(S, x0 + w / 2, yy + 104, 'También con epidural → laparotomía urgente', { dolgu: 'crit-soft', renk: 'crit' });
    }
    return s;
  }
  VIZ.kl18d_kanama = (el) => SEKIL.sahne(el, {
    baslik: 'Hemorragia anteparto: placenta previa, desprendimiento de placenta y rotura uterina (corte sagital)',
    vb: [640, 360], vbDar: [360, 620], hareket: true, sure: 8,
    secenek: { id: 'n', ad: 'Tabla', liste: [
      { d: 'previa', ad: 'Placenta previa' },
      { d: 'abrupsiyo', ad: 'Desprendimiento' },
      { d: 'ruptur', ad: 'Rotura uterina' }
    ] },
    ciz: (S, t, p) => S.dar
      ? G(40, 4, uterus(S, t, p.n)) + kanamaPanel(S, t, p.n, 20, 372, 320)
      : G(14, 4, uterus(S, t, p.n)) + kanamaPanel(S, t, p.n, 336, 18, 284),
    metin: (p) => {
      if (p.n === 'previa') return 'La placenta se sitúa por delante de la parte que se presenta, sobre el orificio interno: el signo clásico es la hemorragia vaginal <strong>indolora</strong>. En hemorragia leve–moderada, reposo en cama a las <code>&lt;37 sem</code> y, por lo general, cesárea a las <code>&gt;37 sem</code>; en hemorragia activa, dos vías IV de gran calibre, sangre disponible y cesárea urgente con anestesia general. La previa anterior aumenta el riesgo de hemorragia excesiva en la cesárea. Como el segmento inferior se contrae mal, la hemorragia puede continuar tras el parto [[K7 s. 1638–1639]].';
      if (p.n === 'abrupsiyo') return 'La placenta de implantación normal se desprende de forma prematura; el hematoma retroplacentario puede quedar oculto, por lo que se subestima la pérdida. La hemorragia es <strong>dolorosa</strong> y el útero está sensible. El fibrinógeno es de <code>150–250 mg/dL</code> en el desprendimiento moderado y, con muerte fetal, típicamente <code>&lt;150 mg/dL</code>; se desarrolla CID [[K7 s. 1639–1640]].';
      return 'En la dehiscencia de cicatriz (PVTC, miomectomía) o en la rotura iatrogénica o espontánea, la sangre pasa a la cavidad abdominal: hemorragia visible, sufrimiento fetal, pérdida del tono uterino e hipotensión. Incluso con analgesia epidural se manifiesta con dolor abdominal brusco y continuo; requiere reanimación volumétrica, laparotomía urgente (por lo general con AG) y, si es preciso, ligadura de la ilíaca interna o histerectomía [[K7 s. 1640]].';
    }
  });

  /* =====================================================================
     3) PROM ve preterm eylem: gebelik haftası çizelgesi + nitrazin pH testi
     ===================================================================== */
  const SATIR = [
    { ad: 'Parto pretérmino', p: [ [20, 37, 'basic', '20–37 sem', '20–37'], [37, 40, 'ok', 'término', 'tér.'] ] },
    { ad: 'Riesgo neonatal', p: [ [20, 30, 'crit', '<30 sem / <1500 g', '<30 sem'] ] },
    { ad: 'RPM', p: [ [20, 34, 'warn', 'esperar: AB + tocolítico + 2 dosis de corticoide', 'esperar'], [34, 40, 'clin', 'parto', 'parto'] ] },
    { ad: 'Tocólisis', p: [ [20, 35, 'warn', '<35 sem: 48 h para la betametasona', '48 h ganadas'] ] },
    { ad: 'Indometacina', p: [ [32, 37, 'crit', 'ductus ↓', 'ductus ↓'] ] },
    { ad: 'Surfactante', p: [ [20, 35, 'crit', 'insuficiente → SDR', 'SDR'], [35, 40, 'ok', 'suficiente', 'suficiente'] ] }
  ];
  function preterm(S, t, p) {
    const d = S.dar;
    const xa = d ? 20 : 170, xb = d ? 340 : 620;
    const X = (w) => xa + ((w - 20) / 20) * (xb - xa);
    let s = '';
    const top = d ? 40 : 34;
    [20, 24, 28, 32, 36, 40].forEach((w) => { s += S.t(X(w), top, String(w), { a: w === 20 ? 'start' : w === 40 ? 'end' : 'middle', c: 'k m' }); });
    s += S.t(d ? 20 : 20, top, d ? '' : 'Semana de gestación', { c: 'k b' });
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
    s += S.t(d ? 20 : 20, ny - (d ? 10 : -4), d ? 'Papel de nitrazina (pH)' : 'Nitrazina (pH)', { c: 'k b' });
    const gid = 'kl18d-ph';
    s += `<defs><linearGradient id="${gid}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" style="stop-color:var(--warn)"/><stop offset="0.55" style="stop-color:var(--warn)"/><stop offset="0.8" style="stop-color:var(--c-basic)"/><stop offset="1" style="stop-color:var(--c-basic)"/></linearGradient></defs>`;
    const sy = d ? ny + 4 : ny - 12;
    s += `<rect x="${pa}" y="${sy}" width="${pb - pa}" height="14" rx="7" style="fill:url(#${gid});opacity:.85"/>`;
    [4, 5, 6, 7, 8].forEach((v) => { s += S.t(PX(v), sy + 32, String(v), { a: v === 4 ? 'start' : v === 8 ? 'end' : 'middle', c: 'k m' }); });
    s += S.ok([ [PX(6), sy + 42], [PX(4) + 4, sy + 42] ], { renk: 'warn', w: 1.6 }) + S.t(PX(5), sy + 58, 'vagina <6', { a: 'middle', c: 'k b', renk: 'warn' });
    s += S.ok([ [PX(7.1), sy + 42], [PX(8) - 4, sy + 42] ], { renk: 'basic', w: 1.6 }) + S.t(PX(7.55), sy + 58, 'líq. amn. >7,1', { a: 'middle', c: 'k b', renk: 'basic' });
    // damla + kâğıt şeridi
    const dk = (t % 3) / 3, dx = PX(ph);
    s += P(S, `M${dx} ${sy - 4} l-8 -13 h16 Z`, 'ink', 'ink', 1);
    if (dk < 0.5) s += ELL(S, dx, sy - 40 + dk * 40, 4, 6, amn ? 'basic' : 'warn', 'paper', 1);
    s += R(S, dx - 26, sy - 28, 52, 10, amn ? 'basic' : 'warn', 'line', 2, ';opacity:' + (dk < 0.5 ? 0.35 : 1));
    return s;
  }
  VIZ.kl18d_preterm = (el) => SEKIL.sahne(el, {
    baslik: 'Manejo del trabajo de parto pretérmino y de la RPM según la semana de gestación; prueba de nitrazina',
    vb: [640, 352], vbDar: [360, 490], hareket: true, sure: 6,
    secenek: { id: 'sivi', ad: 'Líquido que fluye', liste: [ { d: 'amn', ad: 'Líquido amniótico' }, { d: 'vaj', ad: 'Secreción vaginal' } ] },
    param: [ { id: 'hf', ad: 'Semana de gestación', min: 20, max: 40, adim: 1, deger: 31, birim: 'sem' } ],
    ciz: (S, t, p) => preterm(S, t, p),
    metin: (p) => {
      const h = p.hf;
      const sivi = p.sivi === 'amn'
        ? 'El líquido amniótico alcalino (<code>pH &gt;7,1</code>) vira el papel de nitrazina de naranja a azul: RPM. '
        : 'La secreción vaginal normal es ácida (<code>pH &lt;6</code>); el papel permanece naranja. ';
      let k;
      if (h >= 37) k = `Semana ${h}, a término: el trabajo de parto pretérmino se inicia entre las semanas 20 y 37; el surfactante es suficiente después de la <code>semana 35</code>.`;
      else {
        const pr = h < 34 ? 'En la RPM a las <code>&lt;34 sem</code>: conducta expectante con antibiótico profiláctico, tocolítico y dos dosis de glucocorticoide' : 'En la RPM a las <code>&gt;34 sem</code>: por lo general está indicado el parto';
        const tk = h < 35 ? '; la tocólisis retrasa el parto 48 horas en el <code>75%</code> de las pacientes y da tiempo a que actúe la betametasona' : '';
        const ind = h > 32 ? '; a las <code>&gt;32 sem</code> la indometacina puede causar constricción ductal fetal transitoria y oligohidramnios' : '';
        const yr = h < 30 ? '; en recién nacidos de <code>&lt;30 sem</code> o <code>&lt;1500 g</code> las complicaciones son más frecuentes' : '';
        k = `${h}. hafta: ${pr}${tk}${ind}${yr}.`;
      }
      return `${sivi}${k} La terbutalina causa hipopotasemia y taquicardia; el magnesio causa hipotensión y potencia los relajantes musculares; los tocolíticos residuales pueden alterar la contracción uterina tras el parto [[K7 s. 1640–1643]].`;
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
    const durum = mg < 4 ? 'Infraterapéutico' : mg <= 6 ? 'Terapéutico' : 'Vigilar toxicidad';
    if (!d) {
      const x = 470, w = 40, Y = (m) => 270 - m * 22;
      s += S.t(490, 22, 'Mg²⁺ sérico', { a: 'middle', c: 'k b' }) + S.t(490, 38, '(mEq/L)', { a: 'middle', c: 'k m' });
      s += R(S, x - 8, Y(6), w + 16, Y(4) - Y(6), 'ok-soft', 'ok', 4, ';stroke-dasharray:4 3');
      s += R(S, x, Y(10), w, Y(0) - Y(10), 'paper', 'muted', 14);
      s += R(S, x + 4, Y(mg), w - 8, Y(0) - Y(mg) - 2, renkMg, 'none', 10);
      [0, 2, 4, 6, 8, 10].forEach((m) => { s += S.cizgi([ [x - 8, Y(m)], [x, Y(m)] ], { renk: 'muted', w: 1 }) + S.t(x - 12, Y(m) + 5, String(m), { a: 'end', c: 'k' }); });
      s += S.t(x + w + 14, Y(5) - 4, 'terapéutico', { c: 'k b', renk: 'ok' }) + S.t(x + w + 14, Y(5) + 12, '4–6', { c: 'k b', renk: 'ok' });
      s += rz(S, 540, 296, durum, { dolgu: renkMg + '-soft', renk: renkMg });
      if (mg > 6) s += S.t(x + w + 10, Y(8.6), 'Gluconato de Ca', { c: 'k b', renk: 'crit' }) + S.t(x + w + 10, Y(8.6) + 16, '1 g / 10 min', { c: 'k b', renk: 'crit' });
      return s;
    }
    const y = 318, X = (m) => 30 + m * 30;
    s += S.t(20, 290, 'Mg²⁺ sérico (mEq/L)', { c: 'k b' });
    s += R(S, X(4), y - 8, X(6) - X(4), 34, 'ok-soft', 'ok', 4, ';stroke-dasharray:4 3');
    s += R(S, X(0), y, X(10) - X(0), 18, 'paper', 'muted', 9) + R(S, X(0) + 2, y + 3, X(mg) - X(0) - 2, 12, renkMg, 'none', 6);
    [0, 2, 4, 6, 8, 10].forEach((m) => { s += S.t(X(m), y + 44, String(m), { a: 'middle', c: 'k' }); });
    s += rz(S, 180, 388, mg > 6 ? 'Toxicidad → gluconato de Ca 1 g en 10 min' : durum, { dolgu: renkMg + '-soft', renk: renkMg });
    return s;
  }
  VIZ.kl18d_mgso4 = (el) => SEKIL.sahne(el, {
    baslik: 'Equilibrio endotelial en la preeclampsia y rango terapéutico del MgSO₄',
    vb: [640, 320], vbDar: [360, 410], hareket: true, sure: 12,
    secenek: { id: 'd', ad: 'Vaso', liste: [ { d: 'pe', ad: 'Preeclampsia' }, { d: 'n', ad: 'Embarazo normal' } ] },
    param: [ { id: 'mg', ad: 'Mg²⁺ sérico', min: 0, max: 10, adim: 0.5, deger: 5, birim: 'mEq/L' } ],
    ciz: (S, t, p) => {
      const pe = p.d === 'pe', d = S.dar;
      const D = d ? damar(S, t, pe, 14, 346, 138) : damar(S, t, pe, 20, 400, 148);
      let s = D.s;
      const by = d ? 232 : 270, bx = d ? 14 : 20, bw = d ? 332 : 380;
      const perf = pe ? Math.pow(D.h / 55, 2) : 1;
      s += S.t(bx, by - 8, 'Perfusión placentaria', { c: 'k b' });
      s += R(S, bx, by, bw, 14, 'chip', 'line', 7) + R(S, bx, by, bw * perf, 14, pe ? 'crit' : 'ok', 'none', 7);
      if (!d) s += S.t(210, 32, pe ? 'vasoconstricción + agregación plaquetaria' : 'vasodilatación, inhibición de la agregación', { a: 'middle', c: 'k b', renk: pe ? 'crit' : 'ok' });
      else s += S.t(180, 24, pe ? 'vasoconstricción + agregación' : 'vasodilatación', { a: 'middle', c: 'k b', renk: pe ? 'crit' : 'ok' });
      return s + mgGosterge(S, p.mg, d);
    },
    metin: (p) => {
      const dm = p.d === 'pe'
        ? 'En la preeclampsia, por la disfunción vascular placentaria, aumentan <code>TXA2</code> y <code>endotelina-1</code> y disminuyen <code>PGI2</code> y <code>NO</code>: vasoconstricción, agregación plaquetaria, daño endotelial y menor perfusión placentaria [[K7 s. 1644]]. '
        : 'Normalmente PGI2 y NO producen vasodilatación y suprimen la agregación plaquetaria [[K7 s. 1644]]. ';
      const m = p.mg < 4 ? 'Mg²⁺ sérico por debajo del rango terapéutico.' : p.mg <= 6 ? 'Mg²⁺ sérico en rango terapéutico (<code>4–6 mEq/L</code>).' : 'Por encima del rango, vigile los signos de toxicidad: hiporreflexia, sedación excesiva, visión borrosa, alteración respiratoria, depresión cardiaca; el tratamiento es <code>1 g IV de gluconato de calcio en 10 minutos</code>.';
      return `${dm}MgSO₄: <code>4 g</code> de carga + <code>1–3 g/h IV</code>. ${m} El magnesio potencia los relajantes no despolarizantes: reduzca la dosis y monitorice el bloqueo con un neuroestimulador [[K7 s. 1646–1647]].`;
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
    s += S.t(82, 122, 'AD', { a: 'middle', c: 'k m' }) + S.t(110, 220, 'VD', { a: 'middle', c: 'k m' }) + S.t(206, 124, 'AI', { a: 'middle', c: 'k m' }) + S.t(226, 214, 'VI', { a: 'middle', c: 'k m' });
    s += S.t(292, 50, 'Ao', { c: 'k b', renk: 'crit' }) + S.t(266, 116, 'PA', { a: 'middle', c: 'k b', renk: 'basic' });
    if (n === 'my') {
      const jet = faz ? 0.35 : 1;
      [-12, 0, 12].forEach((a) => { s += S.ok([ [232, 160], [232 + a * jet, 160 - 56 * jet] ], { renk: 'crit', w: 1.6 + 2.4 * jet }); });
      s += S.t(232, 184, 'regurgitación', { a: 'middle', c: 'k b', renk: 'crit' });
      s += S.akis(AO, t, { n: 4, hiz: faz ? 0.5 : 0.2, r: 3.4, renk: 'crit' });
    } else if (n === 'ad') {
      s += S.akis(AO, t, { n: 3, hiz: 0.18, r: 3, renk: 'crit' });
      s += S.t(150, 300, 'pared del VI gruesa, válvula estrecha', { a: 'middle', c: 'k m' });
    }
    if (n !== 'afe') s += S.akis(IVC, t, { n: 3, hiz: n === 'ad' && faz ? 0.12 : 0.35, r: 3.4, renk: 'basic' });
    return s;
  }
  function arteriol(S, t, n, faz, x0, y0, w) {
    let s = '';
    const r = faz ? 16 : 8, cy = y0 + 40;
    s += S.t(x0, y0, 'Arteriola periférica (RVS)', { c: 'k b' });
    s += R(S, x0, cy - r - 10, w, 10, 'clin-soft', 'clin', 5) + R(S, x0, cy + r, w, 10, 'clin-soft', 'clin', 5);
    s += `<rect x="${x0}" y="${cy - r}" width="${w}" height="${2 * r}" style="fill:var(--crit-soft);opacity:.6"/>`;
    s += S.akis([ [x0, cy], [x0 + w, cy] ], t, { n: 5, hiz: faz ? 0.5 : 0.25, r: 3, renk: 'crit' });
    const by = y0 + 92;
    s += R(S, x0, by, w, 8, 'chip', 'line', 4) + R(S, x0, by, w * Math.min(1, t / 10), 8, faz ? 'accent' : 'muted', 'none', 4);
    s += S.cizgi([ [x0 + w / 2, by - 6], [x0 + w / 2, by + 14] ], { renk: 'accent', w: 2 });
    s += S.t(x0, by + 30, 'prebloqueo', { c: faz ? 'k m' : 'k b' }) + S.t(x0 + w, by + 30, 'bloqueo neuroaxial', { a: 'end', c: faz ? 'k b' : 'k m', renk: faz ? 'accent' : 'muted' });
    const iyi = n === 'my';
    const sonuc = faz ? (iyi ? [ ['Precarga ↓ · poscarga ↓', 'ok'], ['Flujo anterógrado ↑ · congestión ↓', 'ok'] ] : [ ['Precarga ↓ · poscarga ↓', 'warn'], ['Mala tolerancia: PA ↓', 'crit'] ])
      : (iyi ? [ ['Regurgitación · congestión', 'crit'], ['El exceso de líquido no ayuda', 'warn'] ] : [ ['Estenosis fija de salida', 'warn'], ['Dependiente del retorno venoso', 'warn'] ]);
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
    let s = S.t(x0, y0, 'ELA: tres procesos', { c: 'b' });
    const L = [ ['1 Embolia pulmonar aguda + colapso', 'crit', 0], ['2 CID (hemorragia difusa)', 'crit', 3], ['3 Atonía uterina', 'warn', 6] ];
    L.forEach((q, i) => { const on = t >= q[2]; s += rz(S, x0 + w / 2, y0 + 30 + i * 34, q[0], { dolgu: on ? q[1] + '-soft' : 'chip', renk: on ? q[1] : 'line', yazi: on ? 'ink' : 'muted' }); });
    s += S.t(x0, y0 + 136, 'restos fetales + prostaglandinas/leucotrienos', { c: 'k m' });
    return s;
  }
  VIZ.kl18d_kalp_afe = (el) => SEKIL.sahne(el, {
    baslik: 'Bloqueo neuroaxial en la cardiopatía (descenso de la RVS) y trayecto del líquido amniótico en la embolia',
    vb: [640, 350], vbDar: [360, 640], hareket: true, sure: 10,
    secenek: { id: 'n', ad: 'Situación', liste: [ { d: 'my', ad: 'Grupo 1 · insuficiencia mitral' }, { d: 'ad', ad: 'Grupo 2 · estenosis aórtica' }, { d: 'afe', ad: 'ELA' } ] },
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
      if (p.n === 'my') return 'Grupo 1 (insuficiencia mitral o aórtica, insuficiencia cardiaca crónica, cortocircuito izquierda-derecha): la simpatectomía espinal/epidural reduce la precarga y la poscarga; disminuyen la regurgitación y la congestión pulmonar y, en algunos casos, aumenta el GC. Estas pacientes no se benefician del exceso de líquidos [[K7 s. 1648]]. El <code>2%</code> de las gestantes tiene cardiopatía [[K7 s. 1647–1648]].';
      if (p.n === 'ad') return 'Grupo 2 (estenosis aórtica, cortocircuito derecha-izquierda o bidireccional, hipertensión pulmonar primaria): se tolera mal el descenso del retorno venoso (precarga) o de la poscarga. Son más seguros los opioides intraespinales solos, los fármacos sistémicos, el bloqueo pudendo y, si es necesario, la anestesia general [[K7 s. 1648]].';
      return 'ELA (~<code>1/20 000</code> partos, mortalidad de hasta el <code>86%</code>, <code>&gt;50%</code> en la primera hora): el líquido amniótico pasa a la circulación materna por una brecha uteroplacentaria; los restos fetales y las prostaglandinas/leucotrienos provocan embolia pulmonar aguda, CID y atonía uterina. En la parada anteparto, la RCP en supino es insuficiente por la compresión aortocava: cesárea urgente inmediata; para la atonía, oxitocina, metilergometrina y PGF2α [[K7 s. 1648–1649]].';
    }
  });

  /* =====================================================================
     6) Postpartum kanama: atoni → uterotonikler → vasküler kontrol
     ===================================================================== */
  const PP = 'M130 20 C210 20 245 80 240 150 C236 200 200 235 160 245 L155 275 L105 275 L100 245 C60 235 24 200 20 150 C15 80 50 20 130 20 Z';
  const BAS = {
    atoni: { k: 1, ic: 0.86, h: 1, ad: 'Atonía uterina', doz: ['útero flácido y blando', 'sobredistensión / tocolítico'] },
    oks: { k: 0.9, ic: 0.74, h: 0.6, ad: 'Oxitocina', doz: ['0,3–1 UI IV, en 1 min', '→ infusión de 5–10 UI/h'] },
    metil: { k: 0.83, ic: 0.66, h: 0.36, ad: 'Metilergometrina', doz: ['0,2 mg / 100 mL de suero fisiológico', 'IV en 10 min (libro)'] },
    pgf: { k: 0.77, ic: 0.6, h: 0.2, ad: 'PGF2α', doz: ['0,25 mg IM', 'evitar en el asma'] },
    cer: { k: 0.77, ic: 0.6, h: 0.05, ad: 'Control vascular', doz: ['ligadura de la ilíaca interna', 'o embolización'] }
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
      s += S.t(-24, 262, 'ligadura', { a: 'start', c: 'k b' });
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
    s += S.t(130, 140, 'cavidad', { a: 'middle', c: 'k m' });
    return s;
  }
  function ppPanel(S, t, b, x0, y0, d) {
    const B = BAS[b];
    let s = '';
    const gh = d ? 190 : 230, gx = x0, gy = y0;
    s += S.t(gx, gy - 10, 'Pérdida de sangre', { c: 'k b' });
    s += R(S, gx, gy, 40, gh, 'paper', 'muted', 10);
    const lvl = Math.min(0.97, 0.3 + 0.075 * B.h * t);
    s += R(S, gx + 4, gy + gh * (1 - lvl), 32, gh * lvl - 4, 'crit', 'none', 8, ';opacity:.85');
    const e = gy + gh * 0.5;
    s += S.cizgi([ [gx - 6, e], [gx + 46, e] ], { renk: 'ink', w: 2, kesik: true });
    s += S.t(gx + 54, e - 4, '500 mL', { c: 'k b' }) + S.t(gx + 54, e + 13, 'Umbral de HPP', { c: 'k m' });
    const tx = gx + 54, ty = gy + 12;
    s += S.t(tx, ty, B.ad, { c: 'b', renk: b === 'atoni' ? 'crit' : 'ok' });
    s += S.t(tx, ty + 20, B.doz[0], { c: 'k' }) + S.t(tx, ty + 38, B.doz[1], { c: 'k' });
    s += S.t(gx, gy + gh + 22, 'Ritmo de sangrado', { c: 'k b' });
    s += R(S, gx + (d ? 110 : 100), gy + gh + 11, 150, 12, 'chip', 'line', 6) + R(S, gx + (d ? 110 : 100), gy + gh + 11, 150 * B.h, 12, 'crit', 'none', 6);
    return s;
  }
  VIZ.kl18d_pph = (el) => SEKIL.sahne(el, {
    baslik: 'Hemorragia posparto: útero atónico y control escalonado con uterotónicos y cirugía',
    vb: [640, 340], vbDar: [360, 600], hareket: true, sure: 9,
    secenek: { id: 'b', ad: 'Escalón', liste: [
      { d: 'atoni', ad: 'Atonía' }, { d: 'oks', ad: 'Oxitocina' }, { d: 'metil', ad: 'Metilergometrina' }, { d: 'pgf', ad: 'PGF2α' }, { d: 'cer', ad: 'Ligadura de la ilíaca interna' }
    ] },
    ciz: (S, t, p) => S.dar
      ? G(50, 8, ppUterus(S, t, p.b)) + ppPanel(S, t, p.b, 30, 360, true)
      : G(64, 14, ppUterus(S, t, p.b)) + ppPanel(S, t, p.b, 400, 50, false),
    metin: (p) => {
      const ort = ' En la hipovolemia marcada no se inicia una nueva anestesia espinal/epidural; la placenta retenida, la inversión uterina y la reparación de grandes laceraciones suelen requerir anestesia general [[K7 s. 1650]].';
      if (p.b === 'atoni') return 'HPP: pérdida posparto <code>&gt;500 mL</code>, hasta en el <code>4%</code> de las parturientas. La causa más frecuente es la atonía uterina (sobredistensión, como en el embarazo múltiple o el polihidramnios, o uso de tocolíticos); las demás son la retención placentaria, las laceraciones, la inversión uterina y los trastornos de la coagulación [[K7 s. 1649]].' + ort;
      if (p.b === 'oks') return 'Oxitocina: bolo lento de <code>0,3–1 UI IV</code> en 1 minuto, seguido de infusión de <code>5–10 UI/h IV</code>; el útero se contrae y disminuye el sangrado del lecho placentario [[K7 s. 1650]].' + ort;
      if (p.b === 'metil') return 'Metilergometrina: <code>0,2 mg</code> en <code>100 mL</code> de suero fisiológico, IV en 10 minutos (dosis del libro). Nota del Atlas: la ficha técnica actual establece la vía IM; está contraindicada en la hipertensión/preeclampsia [[K7 s. 1650]].';
      if (p.b === 'pgf') return 'Prostaglandina F2α: <code>0,25 mg IM</code> (dosis de 15-metil PGF2α); se evita en el asma por el riesgo de broncoespasmo [[K7 s. 1650]].';
      return 'En la hemorragia refractaria, la ligadura precoz de las arterias ilíacas internas (hipogástricas) o la embolización radiológica interrumpen el flujo sanguíneo uterino, reducen la pérdida y pueden evitar la histerectomía; en raras ocasiones se requiere laparotomía urgente e histerectomía [[K7 s. 1650]].';
    }
  });

  VIZ.kl18d_kanama_res = (el) => SEKIL.cizim(el, {
    baslik: 'Causas de hemorragia anteparto: previa, desprendimiento y rotura',
    giris: 'Examine en los cortes de útero del tercer trimestre la ubicación de la placenta, el hematoma retroplacentario y el coágulo intraabdominal en la rotura de una cicatriz antigua. [[K7 s. 1638–1640]]',
    gorunumler: [{
      ad: 'Comparación sagital triple', resim: '../img/klinik/18d-plasenta.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 154, y: 495, ad: 'Placenta previa / orificio interno', metin: 'La placenta se implanta en el segmento uterino inferior y cubre el orificio cervical interno; suele causar hemorragia vaginal indolora que a menudo cede sola, pero en cualquier momento puede producirse una hemorragia grave. [[K7 s. 1639]]' },
        { x: 618, y: 224, ad: 'Hematoma retroplacentario', metin: 'En el desprendimiento, la placenta de implantación normal se separa de forma prematura; la hemorragia puede quedar oculta dentro del útero y llevar a subestimar la pérdida de sangre; pueden verse hemorragia dolorosa, sensibilidad a la palpación y, en casos graves, CID. [[K7 s. 1639]]' },
        { x: 738, y: 378, ad: 'Rotura de cicatriz (rotura uterina)', metin: 'Una de las causas de rotura es la apertura de la cicatriz de una cesárea previa (a menudo clásica); puede manifestarse con hemorragia visible, sufrimiento fetal, pérdida del tono uterino o hipotensión por hemorragia oculta en el abdomen. [[K7 s. 1640]]' },
        { x: 712, y: 330, ad: 'Coágulo intraabdominal', metin: 'En la rotura, la hemorragia puede quedar oculta en el abdomen y cursar con hipotensión; se requieren reanimación volumétrica y laparotomía urgente. [[K7 s. 1640]]' }
      ]
    }]
  });

  VIZ.kl18d_distosi_res = (el) => SEKIL.cizim(el, {
    baslik: 'Posición genupectoral y elevación manual en el prolapso del cordón umbilical',
    giris: 'Examine la posición genupectoral y la elevación de la parte que se presenta mediante tacto vaginal para reducir la compresión del cordón. [[K7 s. 1635–1636]]',
    gorunumler: [{
      ad: 'Genupectoral y corte pélvico', resim: '../img/klinik/18d-diz-gogus.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 715, y: 300, ad: 'Posición genupectoral (caderas en el punto más alto)', metin: 'El tratamiento inmediato es la posición de Trendelenburg pronunciado o genupectoral. [[K7 s. 1636]]' },
        { x: 668, y: 328, ad: 'Presentación fetal elevada a mano', metin: 'La parte fetal que se presenta se empuja de nuevo hacia la pelvis con la mano hasta realizar la cesárea urgente bajo anestesia general. [[K7 s. 1636]]' },
        { x: 560, y: 382, ad: 'Cordón umbilical prolapsado', metin: 'La compresión del cordón provoca rápidamente asfixia fetal; se sospecha por bradicardia fetal brusca o desaceleraciones profundas y se confirma con la exploración. [[K7 s. 1635]]' },
        { x: 630, y: 384, ad: 'Sínfisis del pubis', metin: 'En la imagen, el límite óseo anterior de la pelvis; indica la orientación del corte (el libro no lo describe aparte).' },
        { x: 596, y: 226, ad: 'Sacro', metin: 'En la imagen, el límite óseo posterior de la pelvis; indica la orientación del corte (el libro no lo describe aparte).' }
      ]
    }]
  });

  VIZ.kl18d_pph_res = (el) => SEKIL.cizim(el, {
    baslik: 'Anatomía vascular pélvica y ligadura de la ilíaca interna en la hemorragia posparto',
    giris: 'Examine el flujo desde la bifurcación de la aorta hasta las ramas ilíacas y el punto de ligadura de la arteria hipogástrica. [[K7 s. 1650]]',
    gorunumler: [{
      ad: 'Anatomía arterial de la pelvis', resim: '../img/klinik/18d-iliak.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 516, y: 298, ad: 'Bifurcación de la aorta', metin: 'En la imagen, la aorta abdominal se divide en las dos arterias ilíacas comunes; en la hemorragia pélvica la ligadura se realiza en las ramas de estos vasos (el libro no describe la anatomía). [[K7 s. 1650]]' },
        { x: 616, y: 392, ad: 'Arteria ilíaca común', metin: 'En la imagen se divide en ramas ilíacas externa e interna (hipogástrica); el libro describe la ligadura/embolización en las arterias ilíacas internas. [[K7 s. 1650]]' },
        { x: 652, y: 540, ad: 'Arteria ilíaca interna (hipogástrica) y ligadura', metin: 'En la hemorragia posparto refractaria, la ligadura precoz o la embolización de la arteria ilíaca interna reduce el flujo sanguíneo uterino y puede evitar la histerectomía. [[K7 s. 1650]]' },
        { x: 726, y: 615, ad: 'Arteria ilíaca externa', metin: 'En la imagen la ligadura se coloca en la rama interna y la rama externa permanece permeable; el libro solo menciona la ligadura de las arterias ilíacas internas. [[K7 s. 1650]]' },
        { x: 590, y: 550, ad: 'Arteria uterina', metin: 'En la imagen, vaso que va de la rama ilíaca interna a la pared uterina; la ligadura busca reducir el flujo sanguíneo uterino. [[K7 s. 1650]]' },
        { x: 500, y: 455, ad: 'Útero posparto', metin: 'La atonía uterina es causa de hemorragia posparto; primero se administran oxitocina, metilergometrina y PGF2α y, si es refractaria, se considera la ligadura ilíaca. [[K7 s. 1650]]' }
      ]
    }]
  });
})();
