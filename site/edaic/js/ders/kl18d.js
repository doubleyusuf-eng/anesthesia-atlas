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
    s += S.t(150, hy + 5, 'gelen kısım', { a: 'middle', c: 'k b', renk: 'basic' });
    s += S.t(16, 292, 'sakrum', { c: 'k m' }) + S.t(222, 296, 'simfizis', { a: 'middle', c: 'k m' });
    s += S.t(236, 70, 'kord', { c: 'k b' });
    if (!rahat) {
      s += S.ok([ [262, 186], [214, 204] ], { renk: 'crit', w: 2.6 }) + S.ok([ [150, 60], [168, 128] ], { renk: 'crit', w: 2.6 });
      s += S.t(266, 180, 'bası', { c: 'b', renk: 'crit' });
    } else {
      s += S.ok([ [150, 298], [150, 236] ], { renk: 'ok', w: 3.2 });
      s += S.t(140, 296, 'elle itme', { a: 'end', c: 'k b', renk: 'ok' });
      s += S.ok([ [284, 170], [284, 40] ], { renk: 'accent', w: 3 });
      s += S.t(298, 112, 'yerçekimi', { a: 'middle', c: 'k b', renk: 'accent', r: -90 });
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
    s += S.t(36, 22, 'Fetal kalp hızı', { c: 'k b' }) + S.t(272, 190, 'zaman →', { a: 'end', c: 'k m' });
    s += S.t(268, 52, 'taban', { a: 'end', c: 'k m' });
    if (pts.length > 1) s += S.cizgi(pts, { renk: rahat ? 'ok' : 'crit', w: 2.6 });
    if (!rahat && u > 0.45) s += S.t(150, 160, 'ani bradikardi', { a: 'middle', c: 'k b', renk: 'crit' });
    if (rahat) { s += S.t(50, 158, 'bradikardi', { c: 'k b', renk: 'crit' }); if (u > 0.5) s += S.t(240, 82, 'düzelme', { a: 'end', c: 'k b', renk: 'ok' }); }
    s += rz(S, 150, 214, rahat ? 'Bası kalkar → akım döner' : 'Kord akımı durur → asfiksi', { dolgu: rahat ? 'ok-soft' : 'crit-soft', renk: rahat ? 'ok' : 'crit' });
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
    s += S.t((A.x0 + A.x1) / 2, A.y1 + 40, 'Aktif faz süresi (saat)', { a: 'middle', c: 'k b' });
    s += S.t(A.x0 - 36, (A.y0 + A.y1) / 2, 'Servikal açılma (cm)', { a: 'middle', c: 'k b', r: -90 });
    // 8 cm: deselerasyon fazı
    s += S.cizgi([ [A.x0, Y(8)], [A.x1, Y(8)] ], { renk: 'warn', w: 1.4, kesik: true });
    s += S.t(A.x1 - 4, Y(8) - 7, '>8 cm: deselerasyon fazı', { a: 'end', c: 'k b', renk: 'warn' });
    // eşik doğruları
    s += S.cizgi([ [X(0), Y(4)], [X(5), Y(10)] ], { renk: 'basic', w: 2.2, kesik: true });
    s += S.cizgi([ [X(0), Y(4)], [X(4), Y(10)] ], { renk: 'clin', w: 2.2, kesik: true });
    // örnek hasta: 1 cm/sa (yavaş) → 2 sa plato (arrest) → oksitosin sonrası ilerleme
    const hasta = [ [0, 4], [3, 7], [5, 7], [7, 10] ];
    const hp = hasta.map((q) => [X(q[0]), Y(q[1])]);
    s += P(S, `M${X(0)} ${Y(4)} L${X(3)} ${Y(7)} L${X(3)} ${Y(7.6)} Z`, 'crit-soft', 'none', 0, ';opacity:.9');
    s += S.cizgi(hp, { renk: 'crit', w: 3 });
    s += S.t(X(1.7) + 8, Y(5.7) + 26, d ? '<1,2 cm/sa' : 'yavaş: <1,2 cm/sa', { c: 'k b', renk: 'crit' });
    s += S.ok([ [X(3), Y(7) + 16], [X(5), Y(7) + 16] ], { renk: 'crit', w: 1.6, cift: true });
    s += S.t(X(5) - 8, Y(7) + 34, d ? '2 sa: arrest' : '2 sa değişiklik yok: arrest', { a: 'end', c: 'k b', renk: 'crit' });
    s += S.cizgi([ [X(5), Y(7)], [X(5), A.y1] ], { renk: 'clin', w: 1.2, kesik: true });
    s += S.t(X(5) + 6, Y(5) + 4, 'oksitosin', { c: 'k b', renk: 'clin' });
    const u = (t % 10) / 8;
    const q = S.boyunca(hp, Math.min(1, u));
    s += S.daire(q[0], q[1], 6, { dolgu: 'crit', renk: 'paper', w: 2 });
    // açıklama
    const lx = d ? 30 : A.x0 + 16, ly = d ? 420 : A.y0 + 14;
    const lej = [ ['basic', 'nullipar eşiği 1,2 cm/sa', true], ['clin', 'multipar eşiği 1,5 cm/sa', true], ['crit', 'örnek hasta (şematik)', false] ];
    lej.forEach((l, i) => { const y = ly + i * 22; s += S.cizgi([ [lx, y], [lx + 30, y] ], { renk: l[0], w: 2.6, kesik: l[2] }) + S.t(lx + 38, y + 5, l[1], { c: 'k' }); });
    return s;
  }
  VIZ.kl18d_distosi = (el) => SEKIL.sahne(el, {
    baslik: 'Kord prolapsusu mekanizması ve disfonksiyonel eylem eğrisi',
    vb: [640, 330], vbDar: [360, 550], hareket: true, sure: 10,
    secenek: { id: 'g', ad: 'Görünüm', liste: [
      { d: 'kord', ad: 'Supin: kord basısı' },
      { d: 'diz', ad: 'Diz–göğüs + elle itme' },
      { d: 'eylem', ad: 'Eylem eğrisi' }
    ] },
    ciz: (S, t, p) => {
      if (p.g === 'eylem') return eylem(S, t);
      const rahat = p.g === 'diz';
      return S.dar
        ? G(30, 8, pelvis(S, t, rahat)) + G(40, 322, fkh(S, t, rahat, 10))
        : G(20, 14, pelvis(S, t, rahat)) + G(340, 50, fkh(S, t, rahat, 10));
    },
    metin: (p) => {
      if (p.g === 'kord') return 'Prolabe kord gelen kısım ile pelvis arasında sıkışır; akım durur ve ani fetal bradikardi ya da derin deselerasyon başlar. Tanı fizik muayeneyle doğrulanır. Sıklık <code>%0,2–%0,6</code>; makat gelişi riski <code>10 kattan fazla</code> artırır [[K7 s. 1635, 1637]].';
      if (p.g === 'diz') return 'Dik Trendelenburg ya da diz–göğüs pozisyonu ve gelen kısmın elle pelvise doğru yukarı itilmesi basıyı kaldırır; bu, genel anestezi altında acil sezaryene dek sürdürülür. Fetüs canlı değilse vajinal doğuma izin verilir [[K7 s. 1635–1636]].';
      return 'Aktif fazda açılma nulliparda <code>&lt;1,2 cm/saat</code>, multiparda <code>&lt;1,5 cm/saat</code> ise uzamış aktif faz, <code>2 saat</code> değişiklik yoksa dilatasyon arrestidir; <code>8 cm</code> sonrası belirgin yavaşlama uzamış deselerasyon fazıdır. Uzamış latent faz nulliparda <code>&gt;20</code>, multiparda <code>&gt;14 saat</code>tir. Tedavi IV oksitosindir (<code>1–6 mU/dk</code>, her <code>15–40 dk</code>’da artırılır) [[K7 s. 1636]]. Örnek hasta eğrisi şematiktir.';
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
    s += S.t(140, 170, 'amniyon', { a: 'middle', c: 'k m' }) + S.t(180, 312, 'serviks', { c: 'k m' });
    if (n === 'previa') {
      s += P(S, 'M55 200 C62 250 100 268 140 270 C180 268 218 250 225 200 C205 238 175 250 140 250 C105 250 75 238 55 200 Z', 'warn-soft', 'warn', 2);
      s += S.t(140, 240, 'plasenta iç os üzerinde', { a: 'middle', c: 'k b', renk: 'warn' });
      s += S.akis(KANAL, t, { n: 4, hiz: 0.35, r: 4, renk: 'crit' });
      s += S.t(150, 344, 'dışa kanama', { c: 'k b', renk: 'crit' });
    } else if (n === 'abrupsiyo') {
      const sep = 4 + 12 * u;
      s += P(S, `M86 50 Q140 38 194 50 Q140 ${54 + 2.4 * sep} 86 50 Z`, 'crit', 'crit', 1.2, ';opacity:.85');
      s += G(0, sep * 0.9, P(S, 'M62 120 C62 60 100 42 140 42 C180 42 218 60 218 120 C205 85 175 70 140 70 C105 70 75 85 62 120 Z', 'warn-soft', 'warn', 2));
      s += S.t(140, 108 + sep, 'retroplasental', { a: 'middle', c: 'k b', renk: 'crit' }) + S.t(140, 126 + sep, 'hematom (gizli)', { a: 'middle', c: 'k b', renk: 'crit' });
      const iz = [ [214, 100], [228, 170], [208, 245], [162, 272], [140, 280], [140, 348] ];
      s += S.akis(iz, t, { n: 3, hiz: 0.16, r: 3, renk: 'crit' });
    } else {
      s += P(S, 'M62 120 C62 60 100 42 140 42 C180 42 218 60 218 120 C205 85 175 70 140 70 C105 70 75 85 62 120 Z', 'warn-soft', 'warn', 2);
      s += S.cizgi([ [222, 232], [240, 210], [246, 186] ], { renk: 'crit', w: 1.4, kesik: true });
      s += P(S, 'M228 200 L252 196 L246 210 L254 222 L226 226 L232 214 Z', 'paper', 'crit', 1.8);
      s += ELL(S, 270, 286, 10 + 14 * u, 6 + 9 * u, 'crit-soft', 'crit', 1.4);
      s += S.akis([ [205, 212], [240, 212], [262, 240], [270, 282] ], t, { n: 4, hiz: 0.3, r: 3.4, renk: 'crit' });
      s += S.t(214, 196, 'skar yırtığı', { a: 'end', c: 'k b', renk: 'crit' });
      s += S.t(268, 322, 'karın içi kan', { a: 'middle', c: 'k b', renk: 'crit' });
    }
    return s;
  }
  function kanamaPanel(S, t, n, x0, y0, w) {
    const u = ease(t / 5);
    let s = S.t(x0, y0 + 12, 'Sıklık (doğumların %’si)', { c: 'k b' });
    const bx = x0 + 92, bw = w - 92 - 70, B = (v) => bx + (v / 2) * bw;
    const satir = [ ['previa', 'Previa', 0.5, 0.5, '~%0,5'], ['abrupsiyo', 'Abrupsiyo', 1, 2, '%1–2'], ['ruptur', 'Rüptür', 0.033, 0.1, '1:1000–3000'] ];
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
      s += S.t(x0, yy, 'Fibrinojen (mg/dL)', { c: 'k b' });
      s += R(S, F(0), yy + 24, F(150) - F(0), 22, 'crit-soft', 'crit', 2) + R(S, F(150), yy + 24, F(250) - F(150), 22, 'warn-soft', 'warn', 2) + R(S, F(250), yy + 24, F(300) - F(250), 22, 'chip', 'line', 2);
      s += S.t((F(0) + F(150)) / 2, yy + 40, 'fetal ölümle', { a: 'middle', c: 'k b', renk: 'crit' }) + S.t((F(150) + F(250)) / 2, yy + 40, 'orta', { a: 'middle', c: 'k b', renk: 'warn' });
      [0, 150, 250, 300].forEach((v) => { s += S.t(F(v), yy + 64, String(v), { a: v === 0 ? 'start' : v === 300 ? 'end' : 'middle', c: 'k m' }); });
      const fx = F(260 - 140 * u);
      s += P(S, `M${fx} ${yy + 22} l-7 -11 h14 Z`, 'ink', 'ink', 1);
      s += rz(S, x0 + w / 2, yy + 92, 'DİK: Plt, F V–VIII ↓, FYÜ ↑', { dolgu: 'crit-soft', renk: 'crit' });
    } else if (n === 'previa') {
      const H = (v) => x0 + ((v - 28) / 12) * w;
      s += S.t(x0, yy, 'Hafif–orta kanamada karar (hf)', { c: 'k b' });
      s += R(S, H(28), yy + 14, H(37) - H(28), 28, 'basic-soft', 'basic', 2) + R(S, H(37), yy + 14, H(40) - H(37), 28, 'clin-soft', 'clin', 2);
      s += S.t((H(28) + H(37)) / 2, yy + 33, 'yatak istirahati', { a: 'middle', c: 'k b', renk: 'basic' }) + S.t((H(37) + H(40)) / 2, yy + 33, 'sezaryen', { a: 'middle', c: 'k b', renk: 'clin' });
      [28, 37, 40].forEach((v) => { s += S.t(H(v), yy + 60, String(v), { a: v === 28 ? 'start' : v === 40 ? 'end' : 'middle', c: 'k m' }); });
      s += rz(S, x0 + w / 2, yy + 92, 'Aktif kanama: 2 geniş IV, GA', { dolgu: 'crit-soft', renk: 'crit' });
    } else {
      const gx = x0 + 30, gw = w - 40, gy = yy + 10, gh = 64;
      s += S.t(x0, yy, 'KB', { c: 'k b' });
      s += S.cizgi([ [gx, gy], [gx, gy + gh], [gx + gw, gy + gh] ], { renk: 'muted', w: 1.4 });
      const pts = [];
      for (let i = 0; i <= 40 * Math.min(1, t / 4); i++) { const x = i / 40; pts.push([gx + x * gw, gy + 12 + (gh - 18) * ease((x - 0.35) / 0.35) + 2 * Math.sin(x * 50)]); }
      if (pts.length > 1) s += S.cizgi(pts, { renk: 'crit', w: 2.4 });
      s += S.ok([ [gx + gw * 0.33, gy - 6], [gx + gw * 0.38, gy + 10] ], { renk: 'warn', w: 1.8 });
      s += S.t(gx + gw * 0.36, gy - 10, 'ani sürekli ağrı', { c: 'k b', renk: 'warn' });
      s += rz(S, x0 + w / 2, yy + 104, 'Epiduralde de → acil laparotomi', { dolgu: 'crit-soft', renk: 'crit' });
    }
    return s;
  }
  VIZ.kl18d_kanama = (el) => SEKIL.sahne(el, {
    baslik: 'Antepartum kanama: plasenta previa, abrupsiyo ve uterus rüptürü (sagittal kesit)',
    vb: [640, 360], vbDar: [360, 620], hareket: true, sure: 8,
    secenek: { id: 'n', ad: 'Tablo', liste: [
      { d: 'previa', ad: 'Plasenta previa' },
      { d: 'abrupsiyo', ad: 'Abrupsiyo' },
      { d: 'ruptur', ad: 'Uterus rüptürü' }
    ] },
    ciz: (S, t, p) => S.dar
      ? G(40, 4, uterus(S, t, p.n)) + kanamaPanel(S, t, p.n, 20, 372, 320)
      : G(14, 4, uterus(S, t, p.n)) + kanamaPanel(S, t, p.n, 336, 18, 284),
    metin: (p) => {
      if (p.n === 'previa') return 'Plasenta gelen kısmın önünde, iç os üzerindedir: klasik bulgu <strong>ağrısız</strong> vajinal kanamadır. <code>&lt;37 hf</code> hafif–orta kanamada yatak istirahati, <code>&gt;37 hf</code> genellikle sezaryen; aktif kanamada iki geniş IV, hazır kan ve genel anesteziyle acil sezaryen. Önde yerleşimli previa sezaryende aşırı kanama riskini artırır. Alt segment zayıf kasıldığından doğum sonrası kanama sürebilir [[K7 s. 1638–1639]].';
      if (p.n === 'abrupsiyo') return 'Normal yerleşimli plasenta erken ayrılır; arkasındaki hematom gizli kalabilir, bu yüzden kayıp az tahmin edilir. Kanama <strong>ağrılı</strong>dır, uterus hassastır. Fibrinojen orta dekolmanda <code>150–250 mg/dL</code>, fetal ölümle tipik olarak <code>&lt;150 mg/dL</code>; DİK gelişir [[K7 s. 1639–1640]].';
      return 'Skar ayrışması (VBAC, miyomektomi), iyatrojenik ya da spontan rüptürde kan karın içine akar: açık kanama, fetal distres, uterus tonus kaybı ve hipotansiyon. Epidural analjezi altında bile ani sürekli karın ağrısıyla gelir; volüm resüsitasyonu, genellikle GA ile acil laparotomi ve gerekirse internal iliak ligasyonu/histerektomi [[K7 s. 1640]].';
    }
  });

  /* =====================================================================
     3) PROM ve preterm eylem: gebelik haftası çizelgesi + nitrazin pH testi
     ===================================================================== */
  const SATIR = [
    { ad: 'Preterm eylem', p: [ [20, 37, 'basic', '20–37 hf', '20–37'], [37, 40, 'ok', 'term', 'term'] ] },
    { ad: 'Yenidoğan riski', p: [ [20, 30, 'crit', '<30 hf / <1500 g', '<30 hf'] ] },
    { ad: 'PROM', p: [ [20, 34, 'warn', 'bekle: AB + tokolitik + 2 doz steroid', 'bekle'], [34, 40, 'clin', 'doğum', 'doğum'] ] },
    { ad: 'Tokoliz', p: [ [20, 35, 'warn', '<35 hf: betametazon için 48 sa', '48 sa kazanç'] ] },
    { ad: 'İndometazin', p: [ [32, 37, 'crit', 'duktus ↓', 'duktus ↓'] ] },
    { ad: 'Sürfaktan', p: [ [20, 35, 'crit', 'yetersiz → RDS', 'RDS'], [35, 40, 'ok', 'yeterli', 'yeterli'] ] }
  ];
  function preterm(S, t, p) {
    const d = S.dar;
    const xa = d ? 20 : 170, xb = d ? 340 : 620;
    const X = (w) => xa + ((w - 20) / 20) * (xb - xa);
    let s = '';
    const top = d ? 40 : 34;
    [20, 24, 28, 32, 36, 40].forEach((w) => { s += S.t(X(w), top, String(w), { a: w === 20 ? 'start' : w === 40 ? 'end' : 'middle', c: 'k m' }); });
    s += S.t(d ? 20 : 20, top, d ? '' : 'Gebelik haftası', { c: 'k b' });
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
    s += S.t(d ? 20 : 20, ny - (d ? 10 : -4), d ? 'Nitrazin kâğıdı (pH)' : 'Nitrazin (pH)', { c: 'k b' });
    const gid = 'kl18d-ph';
    s += `<defs><linearGradient id="${gid}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" style="stop-color:var(--warn)"/><stop offset="0.55" style="stop-color:var(--warn)"/><stop offset="0.8" style="stop-color:var(--c-basic)"/><stop offset="1" style="stop-color:var(--c-basic)"/></linearGradient></defs>`;
    const sy = d ? ny + 4 : ny - 12;
    s += `<rect x="${pa}" y="${sy}" width="${pb - pa}" height="14" rx="7" style="fill:url(#${gid});opacity:.85"/>`;
    [4, 5, 6, 7, 8].forEach((v) => { s += S.t(PX(v), sy + 32, String(v), { a: v === 4 ? 'start' : v === 8 ? 'end' : 'middle', c: 'k m' }); });
    s += S.ok([ [PX(6), sy + 42], [PX(4) + 4, sy + 42] ], { renk: 'warn', w: 1.6 }) + S.t(PX(5), sy + 58, 'vajina <6', { a: 'middle', c: 'k b', renk: 'warn' });
    s += S.ok([ [PX(7.1), sy + 42], [PX(8) - 4, sy + 42] ], { renk: 'basic', w: 1.6 }) + S.t(PX(7.55), sy + 58, 'amniyon >7,1', { a: 'middle', c: 'k b', renk: 'basic' });
    // damla + kâğıt şeridi
    const dk = (t % 3) / 3, dx = PX(ph);
    s += P(S, `M${dx} ${sy - 4} l-8 -13 h16 Z`, 'ink', 'ink', 1);
    if (dk < 0.5) s += ELL(S, dx, sy - 40 + dk * 40, 4, 6, amn ? 'basic' : 'warn', 'paper', 1);
    s += R(S, dx - 26, sy - 28, 52, 10, amn ? 'basic' : 'warn', 'line', 2, ';opacity:' + (dk < 0.5 ? 0.35 : 1));
    return s;
  }
  VIZ.kl18d_preterm = (el) => SEKIL.sahne(el, {
    baslik: 'Gebelik haftasına göre preterm eylem ve PROM yönetimi; nitrazin testi',
    vb: [640, 352], vbDar: [360, 490], hareket: true, sure: 6,
    secenek: { id: 'sivi', ad: 'Sızan sıvı', liste: [ { d: 'amn', ad: 'Amniyon sıvısı' }, { d: 'vaj', ad: 'Vajinal sekresyon' } ] },
    param: [ { id: 'hf', ad: 'Gebelik haftası', min: 20, max: 40, adim: 1, deger: 31, birim: 'hf' } ],
    ciz: (S, t, p) => preterm(S, t, p),
    metin: (p) => {
      const h = p.hf;
      const sivi = p.sivi === 'amn'
        ? 'Alkali amniyon sıvısı (<code>pH &gt;7,1</code>) nitrazin kâğıdını turuncudan maviye çevirir: PROM. '
        : 'Normal vajinal sekresyon asidiktir (<code>pH &lt;6</code>); kâğıt turuncu kalır. ';
      let k;
      if (h >= 37) k = `${h}. hafta term: preterm eylem 20–37 hf arasıdır; sürfaktan <code>35. haftadan</code> sonra yeterlidir.`;
      else {
        const pr = h < 34 ? 'PROM’da <code>&lt;34 hf</code>: profilaktik antibiyotik, tokolitik ve iki doz glukokortikoidle bekleyici yaklaşım' : 'PROM’da <code>&gt;34 hf</code>: genellikle doğum endikedir';
        const tk = h < 35 ? '; tokoliz hastaların <code>%75</code>’inde doğumu 48 saat geciktirerek betametazona zaman kazandırır' : '';
        const ind = h > 32 ? '; <code>&gt;32 hf</code> indometazin geçici fetal duktal daralma ve oligohidramniyos yapabilir' : '';
        const yr = h < 30 ? '; <code>&lt;30 hf</code> ya da <code>&lt;1500 g</code> yenidoğanda komplikasyon fazladır' : '';
        k = `${h}. hafta: ${pr}${tk}${ind}${yr}.`;
      }
      return `${sivi}${k} Terbutalin hipokalemi ve taşikardi, magnezyum hipotansiyon ve kas gevşetici etkisinde artış yapar; kalıntı tokolitikler doğum sonrası uterus kasılmasını bozabilir [[K7 s. 1640–1643]].`;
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
    const durum = mg < 4 ? 'Terapötik altı' : mg <= 6 ? 'Terapötik' : 'Toksisite izle';
    if (!d) {
      const x = 470, w = 40, Y = (m) => 270 - m * 22;
      s += S.t(490, 22, 'Serum Mg²⁺', { a: 'middle', c: 'k b' }) + S.t(490, 38, '(mEq/L)', { a: 'middle', c: 'k m' });
      s += R(S, x - 8, Y(6), w + 16, Y(4) - Y(6), 'ok-soft', 'ok', 4, ';stroke-dasharray:4 3');
      s += R(S, x, Y(10), w, Y(0) - Y(10), 'paper', 'muted', 14);
      s += R(S, x + 4, Y(mg), w - 8, Y(0) - Y(mg) - 2, renkMg, 'none', 10);
      [0, 2, 4, 6, 8, 10].forEach((m) => { s += S.cizgi([ [x - 8, Y(m)], [x, Y(m)] ], { renk: 'muted', w: 1 }) + S.t(x - 12, Y(m) + 5, String(m), { a: 'end', c: 'k' }); });
      s += S.t(x + w + 14, Y(5) - 4, 'terapötik', { c: 'k b', renk: 'ok' }) + S.t(x + w + 14, Y(5) + 12, '4–6', { c: 'k b', renk: 'ok' });
      s += rz(S, 540, 296, durum, { dolgu: renkMg + '-soft', renk: renkMg });
      if (mg > 6) s += S.t(x + w + 10, Y(8.6), 'Ca glukonat', { c: 'k b', renk: 'crit' }) + S.t(x + w + 10, Y(8.6) + 16, '1 g / 10 dk', { c: 'k b', renk: 'crit' });
      return s;
    }
    const y = 318, X = (m) => 30 + m * 30;
    s += S.t(20, 290, 'Serum Mg²⁺ (mEq/L)', { c: 'k b' });
    s += R(S, X(4), y - 8, X(6) - X(4), 34, 'ok-soft', 'ok', 4, ';stroke-dasharray:4 3');
    s += R(S, X(0), y, X(10) - X(0), 18, 'paper', 'muted', 9) + R(S, X(0) + 2, y + 3, X(mg) - X(0) - 2, 12, renkMg, 'none', 6);
    [0, 2, 4, 6, 8, 10].forEach((m) => { s += S.t(X(m), y + 44, String(m), { a: 'middle', c: 'k' }); });
    s += rz(S, 180, 388, mg > 6 ? 'Toksisite → Ca glukonat 1 g/10 dk' : durum, { dolgu: renkMg + '-soft', renk: renkMg });
    return s;
  }
  VIZ.kl18d_mgso4 = (el) => SEKIL.sahne(el, {
    baslik: 'Preeklampside endotel dengesi ve MgSO₄ terapötik aralığı',
    vb: [640, 320], vbDar: [360, 410], hareket: true, sure: 12,
    secenek: { id: 'd', ad: 'Damar', liste: [ { d: 'pe', ad: 'Preeklampsi' }, { d: 'n', ad: 'Normal gebelik' } ] },
    param: [ { id: 'mg', ad: 'Serum Mg²⁺', min: 0, max: 10, adim: 0.5, deger: 5, birim: 'mEq/L' } ],
    ciz: (S, t, p) => {
      const pe = p.d === 'pe', d = S.dar;
      const D = d ? damar(S, t, pe, 14, 346, 138) : damar(S, t, pe, 20, 400, 148);
      let s = D.s;
      const by = d ? 232 : 270, bx = d ? 14 : 20, bw = d ? 332 : 380;
      const perf = pe ? Math.pow(D.h / 55, 2) : 1;
      s += S.t(bx, by - 8, 'Plasental perfüzyon', { c: 'k b' });
      s += R(S, bx, by, bw, 14, 'chip', 'line', 7) + R(S, bx, by, bw * perf, 14, pe ? 'crit' : 'ok', 'none', 7);
      if (!d) s += S.t(210, 32, pe ? 'vazokonstriksiyon + trombosit agregasyonu' : 'vazodilatasyon, agregasyon inhibisyonu', { a: 'middle', c: 'k b', renk: pe ? 'crit' : 'ok' });
      else s += S.t(180, 24, pe ? 'vazokonstriksiyon + agregasyon' : 'vazodilatasyon', { a: 'middle', c: 'k b', renk: pe ? 'crit' : 'ok' });
      return s + mgGosterge(S, p.mg, d);
    },
    metin: (p) => {
      const dm = p.d === 'pe'
        ? 'Preeklampside plasental vasküler disfonksiyonla <code>TXA2</code> ve <code>endotelin-1</code> artar, <code>PGI2</code> ve <code>NO</code> azalır: vazokonstriksiyon, trombosit agregasyonu, endotel hasarı ve plasental perfüzyon azalması [[K7 s. 1644]]. '
        : 'Normalde PGI2 ve NO vazodilatasyon sağlar, trombosit agregasyonunu baskılar [[K7 s. 1644]]. ';
      const m = p.mg < 4 ? 'Serum Mg²⁺ terapötik aralığın altında.' : p.mg <= 6 ? 'Serum Mg²⁺ terapötik aralıkta (<code>4–6 mEq/L</code>).' : 'Aralığın üstünde toksisite bulgularını izleyin: hiporefleksi, aşırı sedasyon, bulanık görme, solunum bozukluğu, kardiyak depresyon; tedavi <code>10 dakikada 1 g IV kalsiyum glukonat</code>.';
      return `${dm}MgSO₄: <code>4 g</code> yükleme + <code>1–3 g/saat IV</code>. ${m} Magnezyum nondepolarizan gevşeticileri güçlendirir: dozu azaltıp sinir stimülatörüyle izleyin [[K7 s. 1646–1647]].`;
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
      s += S.t(232, 184, 'geri kaçış', { a: 'middle', c: 'k b', renk: 'crit' });
      s += S.akis(AO, t, { n: 4, hiz: faz ? 0.5 : 0.2, r: 3.4, renk: 'crit' });
    } else if (n === 'ad') {
      s += S.akis(AO, t, { n: 3, hiz: 0.18, r: 3, renk: 'crit' });
      s += S.t(150, 300, 'kalın LV duvarı, dar kapak', { a: 'middle', c: 'k m' });
    }
    if (n !== 'afe') s += S.akis(IVC, t, { n: 3, hiz: n === 'ad' && faz ? 0.12 : 0.35, r: 3.4, renk: 'basic' });
    return s;
  }
  function arteriol(S, t, n, faz, x0, y0, w) {
    let s = '';
    const r = faz ? 16 : 8, cy = y0 + 40;
    s += S.t(x0, y0, 'Periferik arteriol (SVR)', { c: 'k b' });
    s += R(S, x0, cy - r - 10, w, 10, 'clin-soft', 'clin', 5) + R(S, x0, cy + r, w, 10, 'clin-soft', 'clin', 5);
    s += `<rect x="${x0}" y="${cy - r}" width="${w}" height="${2 * r}" style="fill:var(--crit-soft);opacity:.6"/>`;
    s += S.akis([ [x0, cy], [x0 + w, cy] ], t, { n: 5, hiz: faz ? 0.5 : 0.25, r: 3, renk: 'crit' });
    const by = y0 + 92;
    s += R(S, x0, by, w, 8, 'chip', 'line', 4) + R(S, x0, by, w * Math.min(1, t / 10), 8, faz ? 'accent' : 'muted', 'none', 4);
    s += S.cizgi([ [x0 + w / 2, by - 6], [x0 + w / 2, by + 14] ], { renk: 'accent', w: 2 });
    s += S.t(x0, by + 30, 'blok öncesi', { c: faz ? 'k m' : 'k b' }) + S.t(x0 + w, by + 30, 'nöroaksiyel blok', { a: 'end', c: faz ? 'k b' : 'k m', renk: faz ? 'accent' : 'muted' });
    const iyi = n === 'my';
    const sonuc = faz ? (iyi ? [ ['Önyük ↓ · artyük ↓', 'ok'], ['İleri akım ↑ · konjesyon ↓', 'ok'] ] : [ ['Önyük ↓ · artyük ↓', 'warn'], ['Kötü tolere: KB ↓', 'crit'] ])
      : (iyi ? [ ['Geri kaçış · konjesyon', 'crit'], ['Aşırı sıvıdan yarar yok', 'warn'] ] : [ ['Sabit dar çıkış', 'warn'], ['Venöz dönüşe bağımlı', 'warn'] ]);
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
    let s = S.t(x0, y0, 'AFE: üç süreç', { c: 'b' });
    const L = [ ['1 Akut pulmoner emboli + kollaps', 'crit', 0], ['2 DİK (yaygın kanama)', 'crit', 3], ['3 Uterus atonisi', 'warn', 6] ];
    L.forEach((q, i) => { const on = t >= q[2]; s += rz(S, x0 + w / 2, y0 + 30 + i * 34, q[0], { dolgu: on ? q[1] + '-soft' : 'chip', renk: on ? q[1] : 'line', yazi: on ? 'ink' : 'muted' }); });
    s += S.t(x0, y0 + 136, 'fetal artık + prostaglandin/lökotrien', { c: 'k m' });
    return s;
  }
  VIZ.kl18d_kalp_afe = (el) => SEKIL.sahne(el, {
    baslik: 'Kalp hastalığında nöroaksiyel blok (SVR düşüşü) ve amniyotik sıvı embolisi yolu',
    vb: [640, 350], vbDar: [360, 640], hareket: true, sure: 10,
    secenek: { id: 'n', ad: 'Durum', liste: [ { d: 'my', ad: 'Grup 1 · mitral yetersizliği' }, { d: 'ad', ad: 'Grup 2 · aort darlığı' }, { d: 'afe', ad: 'AFE' } ] },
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
      if (p.n === 'my') return 'Grup 1 (mitral ya da aort yetersizliği, kronik kalp yetersizliği, soldan sağa şant): spinal/epidural sempatektomi önyük ve artyükü düşürür; geri kaçış ve pulmoner konjesyon azalır, bazı olgularda debi artar. Bu hastalar aşırı sıvıdan yarar görmez [[K7 s. 1648]]. Gebelerin <code>%2</code>’sinde kalp hastalığı vardır [[K7 s. 1647–1648]].';
      if (p.n === 'ad') return 'Grup 2 (aort darlığı, sağdan sola ya da iki yönlü şant, primer pulmoner hipertansiyon): venöz dönüş (önyük) ya da artyükteki düşüş kötü tolere edilir. Saf intraspinal opioid, sistemik ilaçlar, pudendal blok ve gerekirse genel anestezi daha güvenlidir [[K7 s. 1648]].';
      return 'AFE (~<code>1/20 000</code> doğum, mortalite <code>%86</code>’ya dek, ilk saatte <code>&gt;%50</code>): amniyon sıvısı uteroplasental açıklıktan maternal dolaşıma girer; fetal artıklar ve prostaglandin/lökotrienler akut pulmoner emboli, DİK ve uterus atonisi yapar. Doğum öncesi arrestte supin KPR aortokaval bası nedeniyle yetersizdir: derhal acil sezaryen; atoniye oksitosin, metilergonovin, PGF2α [[K7 s. 1648–1649]].';
    }
  });

  /* =====================================================================
     6) Postpartum kanama: atoni → uterotonikler → vasküler kontrol
     ===================================================================== */
  const PP = 'M130 20 C210 20 245 80 240 150 C236 200 200 235 160 245 L155 275 L105 275 L100 245 C60 235 24 200 20 150 C15 80 50 20 130 20 Z';
  const BAS = {
    atoni: { k: 1, ic: 0.86, h: 1, ad: 'Uterus atonisi', doz: ['gevşek, yumuşak uterus', 'aşırı gerilme / tokolitik'] },
    oks: { k: 0.9, ic: 0.74, h: 0.6, ad: 'Oksitosin', doz: ['0,3–1 IU IV, 1 dk’da', '→ 5–10 IU/saat infüzyon'] },
    metil: { k: 0.83, ic: 0.66, h: 0.36, ad: 'Metilergonovin', doz: ['0,2 mg / 100 mL SF', '10 dk’da IV (kitap)'] },
    pgf: { k: 0.77, ic: 0.6, h: 0.2, ad: 'PGF2α', doz: ['0,25 mg IM', 'astımda kaçının'] },
    cer: { k: 0.77, ic: 0.6, h: 0.05, ad: 'Vasküler kontrol', doz: ['internal iliak ligasyon', 'ya da embolizasyon'] }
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
      s += S.t(-24, 262, 'ligasyon', { a: 'start', c: 'k b' });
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
    s += S.t(130, 140, 'kavite', { a: 'middle', c: 'k m' });
    return s;
  }
  function ppPanel(S, t, b, x0, y0, d) {
    const B = BAS[b];
    let s = '';
    const gh = d ? 190 : 230, gx = x0, gy = y0;
    s += S.t(gx, gy - 10, 'Kan kaybı', { c: 'k b' });
    s += R(S, gx, gy, 40, gh, 'paper', 'muted', 10);
    const lvl = Math.min(0.97, 0.3 + 0.075 * B.h * t);
    s += R(S, gx + 4, gy + gh * (1 - lvl), 32, gh * lvl - 4, 'crit', 'none', 8, ';opacity:.85');
    const e = gy + gh * 0.5;
    s += S.cizgi([ [gx - 6, e], [gx + 46, e] ], { renk: 'ink', w: 2, kesik: true });
    s += S.t(gx + 54, e - 4, '500 mL', { c: 'k b' }) + S.t(gx + 54, e + 13, 'PPH eşiği', { c: 'k m' });
    const tx = gx + 54, ty = gy + 12;
    s += S.t(tx, ty, B.ad, { c: 'b', renk: b === 'atoni' ? 'crit' : 'ok' });
    s += S.t(tx, ty + 20, B.doz[0], { c: 'k' }) + S.t(tx, ty + 38, B.doz[1], { c: 'k' });
    s += S.t(gx, gy + gh + 22, 'Kanama hızı', { c: 'k b' });
    s += R(S, gx + (d ? 110 : 100), gy + gh + 11, 150, 12, 'chip', 'line', 6) + R(S, gx + (d ? 110 : 100), gy + gh + 11, 150 * B.h, 12, 'crit', 'none', 6);
    return s;
  }
  VIZ.kl18d_pph = (el) => SEKIL.sahne(el, {
    baslik: 'Postpartum kanama: atonik uterus ve basamaklı uterotonik/cerrahi kontrol',
    vb: [640, 340], vbDar: [360, 600], hareket: true, sure: 9,
    secenek: { id: 'b', ad: 'Basamak', liste: [
      { d: 'atoni', ad: 'Atoni' }, { d: 'oks', ad: 'Oksitosin' }, { d: 'metil', ad: 'Metilergonovin' }, { d: 'pgf', ad: 'PGF2α' }, { d: 'cer', ad: 'İç iliak ligasyon' }
    ] },
    ciz: (S, t, p) => S.dar
      ? G(50, 8, ppUterus(S, t, p.b)) + ppPanel(S, t, p.b, 30, 360, true)
      : G(64, 14, ppUterus(S, t, p.b)) + ppPanel(S, t, p.b, 400, 50, false),
    metin: (p) => {
      const ort = ' Belirgin hipovolemide yeni spinal/epidural başlatılmaz; retansiyone plasenta, uterus inversiyonu ve büyük laserasyon onarımı genellikle genel anestezi gerektirir [[K7 s. 1650]].';
      if (p.b === 'atoni') return 'PPH: doğum sonrası kayıp <code>&gt;500 mL</code>, doğuranların <code>%4</code>’üne kadarı. En sık neden uterus atonisidir (çoğul gebelik, polihidramniyos gibi aşırı gerilme ya da tokolitik); ötekiler plasenta retansiyonu, laserasyon, uterus inversiyonu ve pıhtılaşma bozukluğudur [[K7 s. 1649]].' + ort;
      if (p.b === 'oks') return 'Oksitosin: <code>0,3–1 IU IV</code> 1 dakikada yavaş bolus, ardından <code>5–10 IU/saat IV</code> infüzyon; uterus kasılır, plasenta yatağından kanama azalır [[K7 s. 1650]].' + ort;
      if (p.b === 'metil') return 'Metilergonovin: <code>100 mL</code> serum fizyolojik içinde <code>0,2 mg</code>, 10 dakikada IV (kitap dozu). Atlas notu: güncel ürün bilgisi IM uygulamayı esas alır; hipertansiyon/preeklampside kontrendikedir [[K7 s. 1650]].';
      if (p.b === 'pgf') return 'Prostaglandin F2α: <code>0,25 mg IM</code> (15-metil PGF2α dozu); astımda bronkospazm riski nedeniyle kaçınılır [[K7 s. 1650]].';
      return 'Dirençli kanamada internal iliak (hipogastrik) arterlerin erken ligasyonu ya da radyolojik embolizasyonu uterus kan akımını keser, kaybı azaltır ve histerektomiden kaçındırabilir; nadiren acil laparotomi ve histerektomi gerekir [[K7 s. 1650]].';
    }
  });

  VIZ.kl18d_kanama_res = (el) => SEKIL.cizim(el, {
    baslik: 'Antepartum kanama nedenleri: previa, dekolman ve rüptür',
    giris: 'Üçüncü trimester uterus kesitlerinde plasentanın yeri, retroplasental hematom ve eski skar yırtığındaki karın içi pıhtıyı inceleyin. [[K7 s. 1638–1640]]',
    gorunumler: [{
      ad: 'Üçlü sagittal karşılaştırma', resim: 'img/klinik/18d-plasenta.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 154, y: 495, ad: 'Previa plasentası / iç os', metin: 'Plasenta alt uterus segmentine yerleşerek iç servikal osu örter; genellikle ağrısız vajinal kanama yapar, kanama çoğu kez kendiliğinden durur ama her an şiddetli hemoraji gelişebilir. [[K7 s. 1639]]' },
        { x: 618, y: 224, ad: 'Retroplasental hematom', metin: 'Abrupsiyoda normal yerleşimli plasenta erken ayrılır; kanama uterus içinde gizli kalıp kan kaybının az tahmin edilmesine yol açabilir; ağrılı kanama, palpasyonda hassasiyet ve ağır olguda DİK görülebilir. [[K7 s. 1639]]' },
        { x: 738, y: 378, ad: 'Skar yırtığı (uterus rüptürü)', metin: 'Rüptürün nedenlerinden biri önceki (çoğunlukla klasik) sezaryen skarının açılmasıdır; açık kanama, fetal distres, uterus tonus kaybı veya karına gizli kanamayla hipotansiyon verebilir. [[K7 s. 1640]]' },
        { x: 712, y: 330, ad: 'Karın içi pıhtı', metin: 'Rüptürde kanama karın içinde gizli kalabilir ve hipotansiyonla seyreder; hacim resüsitasyonu ve acil laparotomi gerekir. [[K7 s. 1640]]' }
      ]
    }]
  });

  VIZ.kl18d_distosi_res = (el) => SEKIL.cizim(el, {
    baslik: 'Umbilikal kord prolapsusunda diz–göğüs pozisyonu ve elle yukarı itme',
    giris: 'Kord basısını azaltmak için uygulanan diz–göğüs pozisyonunu ve gelen kısmın vajinal muayene ile yukarı itilmesini inceleyin. [[K7 s. 1635–1636]]',
    gorunumler: [{
      ad: 'Diz–göğüs ve pelvik kesit', resim: 'img/klinik/18d-diz-gogus.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 715, y: 300, ad: 'Diz–göğüs pozisyonu (kalça en yüksekte)', metin: 'Tedavi hemen dik Trendelenburg veya diz–göğüs pozisyonudur. [[K7 s. 1636]]' },
        { x: 668, y: 328, ad: 'Elle yukarı itilen gelen kısım', metin: 'Gelen fetal kısım, genel anestezi altında acil sezaryen yapılana dek elle pelvis içine doğru geri itilir. [[K7 s. 1636]]' },
        { x: 560, y: 382, ad: 'Prolabe umbilikal kord', metin: 'Kord basısı hızla fetal asfiksiye yol açar; ani fetal bradikardi veya derin deselerasyonlarla şüphelenilir, muayeneyle doğrulanır. [[K7 s. 1635]]' },
        { x: 630, y: 384, ad: 'Simfizis pubis', metin: 'Resimde pelvisin ön kemik sınırı; kesit yönünü gösterir (kitapta ayrıca anlatılmaz).' },
        { x: 596, y: 226, ad: 'Sakrum', metin: 'Resimde pelvisin arka kemik sınırı; kesit yönünü gösterir (kitapta ayrıca anlatılmaz).' }
      ]
    }]
  });

  VIZ.kl18d_pph_res = (el) => SEKIL.cizim(el, {
    baslik: 'Postpartum kanamada pelvik damar anatomisi ve internal iliak ligasyonu',
    giris: 'Aort bifurkasyonundan iliak dallara uzanan akışı ve hipogastrik arter ligasyon noktasını inceleyin. [[K7 s. 1650]]',
    gorunumler: [{
      ad: 'Pelvis arter anatomisi', resim: 'img/klinik/18d-iliak.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 516, y: 298, ad: 'Aort bifurkasyonu', metin: 'Resimde abdominal aorta iki ana iliak artere ayrılır; pelvik kanamada ligasyon bu damarların dallarında yapılır (anatomi kitapta anlatılmaz). [[K7 s. 1650]]' },
        { x: 616, y: 392, ad: 'Ana iliak arter', metin: 'Resimde eksternal ve internal (hipogastrik) iliak dallara ayrılır; kitap ligasyon/embolizasyonu internal iliak arterlerde tarif eder. [[K7 s. 1650]]' },
        { x: 652, y: 540, ad: 'İnternal iliak (hipogastrik) arter ve ligatür', metin: 'Dirençli postpartum kanamada erken internal iliak arter ligasyonu veya embolizasyonu uterus kan akımını azaltarak histerektomiden koruyabilir. [[K7 s. 1650]]' },
        { x: 726, y: 615, ad: 'Eksternal iliak arter', metin: 'Resimde ligatür internal dala konmuştur, eksternal dal açık kalır; kitap yalnız internal iliak arterlerin bağlanmasını söyler. [[K7 s. 1650]]' },
        { x: 590, y: 550, ad: 'Uterin arter', metin: 'Resimde internal iliak daldan uterus duvarına uzanan damar; ligasyon uterus kan akımını azaltmayı amaçlar. [[K7 s. 1650]]' },
        { x: 500, y: 455, ad: 'Postpartum uterus', metin: 'Uterus atonisi postpartum kanamanın nedenidir; önce oksitosin, metilergonovin ve PGF2α verilir, dirençli olguda iliak ligasyon düşünülür. [[K7 s. 1650]]' }
      ]
    }]
  });
})();
