(function () {
  'use strict';
  const VIZ = window.VIZ;
  /* Seçenek adları ve kaynaklı açıklamalar veri dosyasındaki KL12A_DALLAR'dan gelir (metin karşılığıyla aynı).
     Şekil yükseltmesi v2 (2026-11-30): yazı kutusu / çubuk paneller yerine gerçek kontur (path) çizimleri,
     eksenli eğriler ve mekanizma animasyonları. Şematik sayılar viz-foot / metinde belirtilir. */
  const D = (ad) => KL12A_DALLAR[ad];
  const yum = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w ?? 2};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const E = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w ?? 2};opacity:${o.op ?? 1}"/>`;
  const G = (x, y, ic) => `<g transform="translate(${x} ${y})">${ic}</g>`;
  const tup = (S, d, r, w) => P(S, d, { s: r, w }) + P(S, d, { s: r + '-soft', w: w - 4 });
  const kismi = (S, pts, u) => { const o = []; for (let k = 0; k <= 30; k++) o.push(S.boyunca(pts, u * k / 30)); return o; };
  const secenek = (ad, baslik) => ({ id: 'dal', ad: baslik, liste: D(ad).map(([e], i) => ({ ad: e, d: String(i) })) });
  const aciklama = (ad, p) => D(ad)[+p.dal][4];
  const orta = (c = 'k') => ({ a: 'middle', c });
  const tas = (S, x, y, r) => {
    const pts = []; for (let k = 0; k < 9; k++) { const a = k / 9 * 2 * Math.PI, rr = r * (0.74 + 0.26 * ((k * 5) % 4) / 3); pts.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]); }
    return S.cizgi(pts.concat([pts[0]]), { renk: 'ink', w: 1.4, dolgu: 'muted' });
  };
  /* Eksen: sol-alt köşe (x0, y1), sağ-üst (x1, y0) */
  const eksen = (S, x0, y0, x1, y1, xad, yad) => S.cizgi([ [x0, y0 - 6], [x0, y1], [x1 + 6, y1] ], { renk: 'muted', w: 1.4 })
    + P(S, `M${x0 - 4} ${y0} L${x0} ${y0 - 8} L${x0 + 4} ${y0}`, { s: 'muted', w: 1.4 }) + P(S, `M${x1} ${y1 - 4} L${x1 + 8} ${y1} L${x1} ${y1 + 4}`, { s: 'muted', w: 1.4 })
    + S.t((x0 + x1) / 2, y1 + 20, xad, orta('k m')) + S.t(x0 - 10, (y0 + y1) / 2, yad, { a: 'middle', c: 'k m', r: -90 });
  const egri = (f, u, n = 60) => { const o = []; for (let k = 0; k <= n; k++) { const v = k / n * u; o.push(f(v)); } return o; };

  /* ---------- 1) Sistoskopi: alt üriner sistem kesiti, sistoskop ve anestezi seçimi [[K7 s. 1297, 1300]] ---------- */
  function anatomi(S, t, i) {
    const tipY = i === 1 ? 186 : 178;
    let s = tup(S, 'M96 104 C82 74 72 40 66 4', 'clin', 12) + tup(S, 'M224 104 C238 74 248 40 254 4', 'clin', 12);
    s += P(S, 'M66 128 C58 64 262 64 254 128 C250 178 214 206 182 212 L138 212 C106 206 70 178 66 128 Z', { f: 'clin-soft', s: 'clin', w: 2.5 });
    s += P(S, 'M82 128 C76 80 244 80 238 128 C234 168 206 192 178 197 L142 197 C114 192 86 168 82 128 Z', { f: 'warn-soft', s: 'clin', w: 1.2 });
    s += P(S, 'M92 104 q6 -5 12 0 t12 0 M216 104 q6 -5 12 0 t12 0 M150 84 q5 -4 10 0 t10 0', { s: 'clin', w: 1, op: 0.5 });
    s += P(S, 'M96 104 Q104 142 124 174', { s: 'clin', w: 1.5, k: '3 4' }) + P(S, 'M224 104 Q216 142 196 174', { s: 'clin', w: 1.5, k: '3 4' });
    s += P(S, 'M124 174 L196 174 L160 196 Z', { f: 'accent-soft', s: 'accent', w: 1, op: 0.45, k: '3 3' });
    s += E(S, 124, 175, 6, 3.2, { f: 'clin' }) + E(S, 196, 175, 6, 3.2, { f: 'clin' });
    s += P(S, 'M116 210 C102 238 124 264 160 264 C196 264 218 238 204 210 C186 203 134 203 116 210 Z', { f: 'basic-soft', s: 'basic', w: 2 });
    s += P(S, 'M124 222 C130 244 144 254 156 256 M196 222 C190 244 176 254 164 256', { s: 'basic', w: 1, op: 0.6 });
    s += tup(S, 'M160 196 V306', 'clin', 10);
    /* Rijit sistoskop: kılıf, gövde, ışık kablosu girişi ve irrigasyon musluğu */
    let sk = P(S, `M160 300 V${tipY}`, { s: 'muted', w: 8 }) + P(S, `M158 296 V${tipY + 4}`, { s: 'paper', w: 2 }) + P(S, `M156 ${tipY + 2} L160 ${tipY - 3} L164 ${tipY + 2}`, { f: 'muted', s: 'muted', w: 2 });
    sk += P(S, 'M150 280 H170 V306 H150 Z', { f: 'line', s: 'muted', w: 2 }) + P(S, 'M170 288 L196 280', { s: 'muted', w: 4 }) + P(S, 'M196 280 C210 276 220 284 232 280', { s: 'ink', w: 2.4 });
    sk += P(S, 'M150 292 H126', { s: 'muted', w: 4 }) + S.daire(132, 292, 4, { dolgu: 'paper', renk: 'muted', w: 2 });
    if (i === 0) {
      sk = P(S, `M160 ${tipY} L106 92 Q160 72 214 92 Z`, { f: 'accent-soft', op: 0.45 + 0.2 * Math.sin(t * 3) }) + sk;
      sk += S.akis([ [118, 292], [160, 292], [160, tipY], [160, 120] ], t, { renk: 'basic', n: 6, hiz: 0.35, r: 2.8 });
    }
    if (i === 1) {
      const yol = [ [160, tipY], [176, 182], [196, 175], [212, 140], [224, 104], [238, 74], [248, 40] ];
      sk += S.cizgi(kismi(S, yol, Math.min(1, (t % 7) / 4.5)), { renk: 'accent', w: 3 });
      const ac = 0.25 + 0.25 * Math.max(0, Math.sin(t * 4));
      sk += P(S, `M160 ${tipY} L102 136`, { s: 'ink', w: 2 });
      sk += `<g transform="translate(102 136) rotate(-140)">` + P(S, `M0 0 L12 ${S.f(-12 * ac)} M0 0 L12 ${S.f(12 * ac)}`, { s: 'ink', w: 2.4 }) + '</g>';
      if (Math.sin(t * 7) > 0) sk += P(S, 'M92 128 l-6 -4 4 -3 -7 -5', { s: 'warn', w: 2.4 });
    }
    s += i === 2 ? `<g style="opacity:.35">${sk}</g>` : sk;
    s += S.t(58, 22, 'Uréter', { a: 'end', c: 'k' }) + S.t(56, 150, 'Vejiga', { a: 'end', c: 'k' }) + S.t(214, 246, 'Próstata', { c: 'k' }) + S.t(146, 278, 'Uretra', { a: 'end', c: 'k' });
    if (i === 0) s += S.t(160, 62, 'Inspección diagnóstica', orta('k b'));
    if (i === 1) s += S.t(256, 30, 'Catéter ureteral', { a: 'end', c: 'k b', renk: 'accent' }) + S.t(96, 116, 'Biopsia · cauterio', orta('k b'));
    if (i !== 2) s += S.t(238, 300, 'luz', { c: 'k m' }) + S.t(120, 306, 'irrigación', { a: 'end', c: 'k m' });
    return s;
  }
  function omurga(S, t, i) {
    const y0 = 8, st = 19, ad = ['T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12', 'L1', 'L2', 'L3', 'L4', 'L5'];
    let s = '';
    ad.forEach((a, k) => {
      const y = y0 + k * st;
      s += P(S, `M24 ${y + 2} Q47 ${y - 1} 70 ${y + 2} L70 ${y + 13} Q47 ${y + 16} 24 ${y + 13} Z`, { f: 'paper', s: 'muted', w: 1.5 });
      s += E(S, 47, y + 16.5, 21, 2.2, { f: 'line' });
      s += P(S, `M98 ${y + 3} L124 ${y + 9} L122 ${y + 16} L98 ${y + 12} Z`, { f: 'paper', s: 'muted', w: 1.3 });
      if (k % 2 === 0) s += S.t(18, y + 12, a, { a: 'end', c: 'k' });
    });
    s += P(S, 'M24 238 Q47 234 70 238 L62 290 Q47 296 32 290 Z', { f: 'paper', s: 'muted', w: 1.5 }) + S.t(18, 262, 'S', { a: 'end', c: 'k' });
    s += P(S, 'M74 0 V250 Q84 264 94 250 V0', { f: 'basic-soft', s: 'basic', w: 1.2 });
    s += P(S, 'M84 0 V146 Q84 154 84 156', { s: 'basic', w: 5 });
    for (let k = 0; k < 5; k++) s += P(S, `M84 150 C${80 + k * 2} 190 ${78 + k * 3} 220 ${78 + k * 3} 248`, { s: 'basic', w: 1, op: 0.8 });
    const yT10 = y0 + 4 * st + 7, alt = 250;
    let ust = yT10;
    if (i === 2) ust = S.lerp(alt, yT10, yum(t / 2.5));
    s += P(S, `M74 ${S.f(ust)} H94 V250 Q84 264 74 250 Z`, { f: 'accent', op: i === 0 ? 0 : 0.42 });
    s += S.cizgi([ [24, yT10], [132, yT10] ], { renk: 'accent', w: 1.6, kesik: true }) + S.t(136, yT10 + 5, 'T10', { c: 'b', renk: 'accent' });
    if (i === 2) {
      const yi = y0 + 9.5 * st + 8;
      s += P(S, `M146 ${yi + 10} L86 ${yi}`, { s: 'ink', w: 1.8 }) + P(S, `M146 ${yi + 10} l10 2`, { s: 'ink', w: 5 });
    }
    return s;
  }
  function onset(S, t) {
    const x0 = 22, x1 = 160, y0 = 20, y1 = 150, yT = 52, u = Math.min(1, t / 5);
    const sp = (v) => [x0 + (x1 - x0) * v, y1 - (y1 - yT) * (1 - Math.exp(-v * 9))];
    const ep = (v) => [x0 + (x1 - x0) * v, y1 - (y1 - yT) * yum(v * 1.05)];
    let s = eksen(S, x0, y0, x1, y1, 'tiempo (esquema)', 'nivel de bloqueo');
    s += S.cizgi([ [x0, yT], [x1, yT] ], { renk: 'accent', w: 1.2, kesik: true }) + S.t(x1, yT - 6, 'T10', { a: 'end', c: 'k b', renk: 'accent' });
    s += S.cizgi(egri(sp, u), { renk: 'accent', w: 3 }) + S.cizgi(egri(ep, u), { renk: 'clin', w: 2.4, kesik: true });
    if (u > 0.25) s += S.t(x0 + 30, yT + 22, 'spinal', { c: 'k b', renk: 'accent' });
    if (u > 0.6) s += S.t(x0 + 100, y1 - 34, 'epidural', { c: 'k b', renk: 'clin' });
    return s;
  }
  function lma(S, t) {
    let s = P(S, 'M70 0 C70 50 72 80 76 108', { s: 'muted', w: 14 }) + P(S, 'M70 2 C70 50 72 80 76 106', { s: 'paper', w: 9 });
    s += P(S, 'M66 30 C40 40 30 60 26 80', { s: 'muted', w: 1.4 }) + E(S, 24, 90, 6, 11, { f: 'paper', s: 'muted', w: 1.6 });
    s += P(S, 'M76 102 C38 108 32 172 76 216 C120 172 114 108 76 102 Z', { f: 'paper', s: 'muted', w: 7 });
    s += P(S, 'M76 120 C52 126 50 168 76 196 C102 168 100 126 76 120 Z', { f: 'line', s: 'muted', w: 1 });
    s += P(S, 'M68 126 V140 M84 126 V140', { s: 'muted', w: 2 });
    return s + S.t(126, 150, 'Mascarilla', { c: 'k b' }) + S.t(126, 168, 'laríngea', { c: 'k b' });
  }
  function zamanCizgi(S, t) {
    const X = (m) => 10 + m * 250 / 30, y = 262;
    let s = P(S, `M${X(15)} ${y - 14} H${X(20)} V${y} H${X(15)} Z`, { f: 'accent-soft', s: 'accent', w: 1.2 });
    s += S.cizgi([ [X(0), y], [X(30), y] ], { renk: 'muted', w: 1.6 });
    [0, 10, 20, 30].forEach((m) => { s += S.cizgi([ [X(m), y], [X(m), y + 5] ], { renk: 'muted', w: 1.2 }) + S.t(X(m), y + 20, String(m), orta('k m')); });
    s += S.t(X(17.5), y - 20, 'la mayoría, 15–20 min', orta('k b'));
    const m = Math.min(20, (t % 8) * 4);
    s += S.daire(X(m), y, 5, { dolgu: 'ink', renk: 'paper', w: 1.5 }) + S.t(X(30) + 12, y + 20, 'min', { a: 'start', c: 'k m' });
    return s + S.t(X(0), y - 20, 'ambulatoria', { c: 'k m' });
  }
  VIZ.kl12a_secim = (el) => SEKIL.sahne(el, {
    baslik: 'Lugar de la intervención y elección de la anestesia en la cistoscopia', vb: [640, 312], vbDar: [360, 628], hareket: true, sure: 14,
    secenek: secenek('secim', 'Procedimiento'),
    ciz(S, t, p) {
      const i = +p.dal;
      let sag;
      if (i === 0) sag = G(20, 4, lma(S, t)) + zamanCizgi(S, t);
      else sag = G(0, 0, omurga(S, t, i)) + (i === 2 ? G(150, 30, onset(S, t))
        : S.t(160, 70, 'Regional (T10)', { c: 'b', renk: 'accent' }) + S.t(160, 92, 'o anestesia general', { c: 'k' }) + S.t(160, 140, 'En niños, por lo general', { c: 'k m' }) + S.t(160, 160, 'anestesia general', { c: 'k m' }));
      return G(S.dar ? 28 : 12, 2, anatomi(S, t, i)) + G(S.dar ? 24 : 356, S.dar ? 322 : 6, sag);
    },
    metin: (p) => aciklama('secim', p)
  });

  /* ---------- 2) Bacak hareketi: venöz göllenme ↔ merkezi hacim, OAB izi ve FRK [[K7 s. 1299–1300]] ---------- */
  function kalp(S, t, c) {
    const atim = 1 + 0.035 * (0.6 + c) * Math.max(0, Math.sin(t * 2 * Math.PI * 1.1));
    let s = `<g transform="translate(78 116) scale(${S.f(atim)}) translate(-78 -116)">`;
    s += P(S, 'M46 98 C40 70 62 54 84 60 C100 48 126 56 128 78 C136 104 120 142 92 168 C86 174 80 176 76 172 C54 150 48 122 46 98 Z', { f: 'crit-soft', s: 'crit', w: 2.5 });
    s += P(S, 'M88 62 C94 100 90 140 80 170', { s: 'crit', w: 1.4, op: 0.6 }) + P(S, 'M48 104 C66 98 84 100 92 104', { s: 'crit', w: 1.2, op: 0.5 });
    s += P(S, 'M58 70 C54 60 62 52 70 58', { s: 'crit', w: 1.4 }) + P(S, 'M112 64 C120 56 130 62 126 72', { s: 'crit', w: 1.4 });
    s += '</g>';
    s += tup(S, 'M62 8 V66', 'clin', 12) + tup(S, 'M100 74 C104 52 92 40 78 36 C70 34 60 38 52 44', 'basic', 9);
    s += tup(S, 'M94 58 C94 32 118 20 146 22 C168 24 176 40 174 64', 'crit', 10);
    s += S.akis([ [94, 58], [100, 30], [146, 22], [174, 64] ], t, { renk: 'crit', n: Math.round(2 + 5 * c), hiz: 0.25 + 0.45 * c, r: 2.6 });
    return s;
  }
  function dolasim(S, t, i) {
    let leg, yon = 0;
    if (i === 0) { leg = yum(t / 2.5); yon = t < 2.5 ? 1 : 0; }
    else if (i === 1) leg = 1;
    else { leg = 1 - yum(t / 0.9); yon = t < 0.9 ? -1 : 0; }
    const px = 206, py = 206, ang = -48 * leg, fl = 0.9 - 0.62 * leg, c = 0.3 + 0.55 * leg;
    let s = P(S, `M16 ${py + 26} H${px}`, { s: 'muted', w: 6 });
    s += `<g transform="rotate(${S.f(ang)} ${px} ${py})">`;
    s += P(S, `M${px} ${py + 26} H${px + 126}`, { s: 'muted', w: 6 });
    const kese = `M${px + 8} ${py - 14} C${px + 40} ${py - 28} ${px + 90} ${py - 26} ${px + 120} ${py - 16} C${px + 132} ${py - 6} ${px + 132} ${py + 8} ${px + 120} ${py + 14} C${px + 90} ${py + 20} ${px + 40} ${py + 18} ${px + 8} ${py + 12} Z`;
    s += P(S, kese, { f: 'paper', s: 'clin', w: 2.5 });
    const L = 112 * fl;
    s += P(S, `M${px + 10} ${py - 12} C${px + 10 + L * 0.3} ${py - 20} ${px + 10 + L * 0.8} ${py - 18} ${S.f(px + 10 + L)} ${py - 12} L${S.f(px + 10 + L)} ${py + 12} C${px + 10 + L * 0.6} ${py + 16} ${px + 10 + L * 0.3} ${py + 15} ${px + 10} ${py + 10} Z`, { f: 'clin-soft', op: 0.95 });
    for (let k = 0; k < 3; k++) s += P(S, `M${px + 14} ${py - 6 + k * 8} q14 -5 28 0 t28 0 t28 0 t26 0`, { s: 'clin', w: 1.3, op: 0.7 });
    [36, 66, 96].forEach((x) => { s += P(S, `M${px + x} ${py - 8} l5 5 l-5 5`, { s: 'clin', w: 1.6 }); });
    s += '</g>';
    s += kalp(S, t, c);
    const ivk = `M96 156 C120 188 160 200 ${px - 2} ${py}`;
    s += P(S, ivk, { s: 'clin', w: 8 + 10 * c }) + P(S, ivk, { s: 'clin-soft', w: 4 + 10 * c });
    if (yon) s += S.akis(yon > 0 ? [ [px - 2, py], [160, 200], [120, 188], [96, 156] ] : [ [96, 156], [120, 188], [160, 200], [px - 2, py] ], t, { renk: 'clin', n: 5, hiz: 0.8, r: 3.4 });
    s += S.daire(px, py, 7, { dolgu: 'paper', renk: 'muted', w: 3 });
    if (leg > 0.05) { const a = ang * Math.PI / 180; s += P(S, `M${px + 40} ${py} A40 40 0 0 0 ${S.f(px + 40 * Math.cos(a))} ${S.f(py + 40 * Math.sin(a))}`, { s: 'accent', w: 1.4, k: '3 3' }); }
    const lb = (() => { const a = ang * Math.PI / 180, dx = 70, dy = -38; return [px + dx * Math.cos(a) - dy * Math.sin(a), py + dx * Math.sin(a) + dy * Math.cos(a)]; })();
    s += S.t(74, 124, 'Corazón', orta('k b')) + S.t(176, 14, 'Aorta · GC', { a: 'middle', c: 'k' }) + S.t(150, 226, 'VCI · volumen central', orta('k'));
    s += S.t(lb[0], lb[1], 'Venas de las piernas', orta('k b')) + S.t(px, py + 48, 'cadera', orta('k m'));
    if (i === 1) s = `<g transform="rotate(-17 170 200)">${s}</g>` + S.t(20, 286, '30–45° con la cabeza hacia abajo (ángulo esquemático)', { c: 'k b', renk: 'warn' });
    return s;
  }
  function kbIzi(S, t, i) {
    const x0 = 34, x1 = 250, y0 = 20, y1 = 214, yb = 120, X = (u) => x0 + (x1 - x0) * u, e = 0.3;
    const u = Math.min(1, t / 4.5);
    let s = eksen(S, x0, y0, x1, y1, 'tiempo (esquema)', 'PAM y GC') + S.cizgi([ [x0, yb], [x1, yb] ], { renk: 'line', w: 1, kesik: true });
    s += S.cizgi([ [X(e), y0], [X(e), y1] ], { renk: 'accent', w: 1.4, kesik: true }) + S.t(X(e) + 6, y0 + 8, i === 0 ? 'se elevan las piernas' : 'las piernas bajan rápido', { c: 'k b', renk: 'accent' });
    if (i === 0) {
      const f = (v) => [X(v), yb - (v < e ? 0 : 38 * yum((v - e) / 0.22))];
      const g = (v) => [X(v), yb + 4 - (v < e + 0.03 ? 0 : 26 * yum((v - e - 0.03) / 0.25))];
      s += S.cizgi(egri(f, u), { renk: 'crit', w: 3 }) + S.cizgi(egri(g, u), { renk: 'basic', w: 2.4, kesik: true });
      if (u > 0.7) s += S.t(X(0.98), yb - 46, 'PAM', { a: 'end', c: 'k b', renk: 'crit' }) + S.t(X(0.98), yb - 10, 'GC', { a: 'end', c: 'k b', renk: 'basic' });
    } else {
      const ust = 40;
      const f = (v) => [X(v), (v < e ? yb - ust : v < e + 0.08 ? yb - ust + (v - e) / 0.08 * (ust + 36) : yb + 36 - 14 * yum((v - e - 0.08) / 0.5))];
      const g = (v) => [X(v), (v < e ? yb - ust : v < e + 0.08 ? yb - ust + (v - e) / 0.08 * (ust + 64) : yb + 64 - 20 * yum((v - e - 0.08) / 0.5))];
      s += S.cizgi(egri(f, u, 90), { renk: 'muted', w: 2.2, kesik: true }) + S.cizgi(egri(g, u, 90), { renk: 'crit', w: 3 });
      if (u > 0.5) s += S.t(X(0.98), yb + 24, 'retorno venoso ↓', { a: 'end', c: 'k', renk: 'muted' }) + S.t(X(0.98), yb + 80, '+ vasodilatación por la anestesia', { a: 'end', c: 'k b', renk: 'crit' });
      if (u > 0.4) s += S.ok([ [X(0.5), y0 + 34], [X(e + 0.1), yb + 50] ], { renk: 'warn', w: 2 }) + S.rozet(X(0.62), y0 + 30, 'Medir ya', { dolgu: 'warn-soft', renk: 'warn' });
    }
    return s;
  }
  function frk(S, t) {
    const e = yum(t / 2.5), yb = 196 - 34 * e;
    const sol = `M120 40 C96 44 64 72 54 112 C46 146 46 ${S.f(yb - 4)} 52 ${S.f(yb + 2)} C80 ${S.f(yb - 16)} 104 ${S.f(yb - 18)} 120 ${S.f(yb - 20)} Z`;
    const sag = `M140 40 C164 44 196 72 206 112 C214 146 214 ${S.f(yb - 4)} 208 ${S.f(yb + 2)} C180 ${S.f(yb - 16)} 156 ${S.f(yb - 18)} 140 ${S.f(yb - 20)} Z`;
    let s = P(S, 'M30 210 C24 120 50 30 130 26 C210 30 236 120 230 210', { s: 'muted', w: 2, op: 0.6 });
    s += P(S, sol, { f: 'basic-soft', s: 'basic', w: 2 }) + P(S, sag, { f: 'basic-soft', s: 'basic', w: 2 });
    s += P(S, 'M130 0 V40 M130 40 L114 58 M130 40 L146 58', { s: 'basic', w: 5 });
    for (let k = 0; k < 6; k++) { const x = 64 + k * 26 + (k > 2 ? 4 : 0), y = yb - 12, r = 3.4 * (1 - 0.7 * e); s += S.daire(x, y, Math.max(r, 1), { dolgu: 'basic', renk: 'none' }); }
    s += P(S, `M40 ${S.f(yb + 4)} C80 ${S.f(yb - 22)} 120 ${S.f(yb - 22)} 130 ${S.f(yb - 12)} C140 ${S.f(yb - 22)} 180 ${S.f(yb - 22)} 220 ${S.f(yb + 4)}`, { s: 'clin', w: 4 });
    s += S.ok([ [130, 246], [130, S.f(yb + 10)] ], { renk: 'warn', w: 2.4 }) + S.t(140, 240, 'contenido abdominal', { c: 'k m' });
    s += S.t(130, yb + 26 > 236 ? 236 : yb + 26, 'diafragma', orta('k m'));
    return s + S.t(0, 272, 'CRF ↓ → riesgo de atelectasia e hipoxia', { c: 'k b', renk: 'warn' });
  }
  VIZ.kl12a_donus = (el) => SEKIL.sahne(el, {
    baslik: 'Desplazamiento de la sangre venosa con el movimiento de las piernas', vb: [640, 300], vbDar: [360, 592], hareket: true, sure: 7, dongu: false,
    secenek: secenek('donus', 'Movimiento'),
    ciz(S, t, p) {
      const i = +p.dal;
      return G(S.dar ? 4 : 6, 4, dolasim(S, t, i)) + G(S.dar ? 50 : 372, S.dar ? 304 : 12, i === 1 ? frk(S, t) : kbIzi(S, t, i));
    },
    metin: (p) => aciklama('donus', p)
  });

  /* ---------- 3) Monopolar ve bipolar rezeksiyon: akım yolu + hipotonik sıvının hücreye etkisi [[K7 s. 1301–1304]] ---------- */
  function rezektoskop(S, t, bi) {
    let s = tup(S, 'M150 94 C150 62 140 40 140 18', 'basic', 10) + S.akis([ [150, 94], [148, 60], [140, 18] ], t, { renk: bi ? 'clin' : 'accent', n: 3, hiz: 0.25, r: 3 });
    s += P(S, 'M204 104 C214 46 300 30 330 90 C348 130 334 196 282 212 C246 222 214 200 206 160 Z', { f: 'warn-soft', s: 'clin', w: 4 });
    s += P(S, 'M100 120 C100 84 140 64 206 98 L206 120 Z', { f: 'basic-soft', s: 'basic', w: 2 }) + P(S, 'M100 140 C100 176 140 196 206 162 L206 140 Z', { f: 'basic-soft', s: 'basic', w: 2 });
    s += P(S, 'M150 120 C152 106 172 100 190 110 L190 120 Z', { f: 'paper', s: 'basic', w: 1.5, k: '3 3' });
    s += E(S, 150, 96, 7, 4, { f: 'clin', op: 0.8 }) + E(S, 138, 168, 7, 4, { f: 'clin', op: 0.8 }) + E(S, 176, 158, 6, 3.5, { f: 'clin', op: 0.8 });
    s += P(S, 'M0 124 H186 V136 H0 Z', { f: 'line', s: 'muted', w: 1.6 }) + P(S, 'M186 124 C186 104 202 104 202 118', { s: 'warn', w: 3 });
    if (bi) s += P(S, 'M186 137 h12', { s: 'warn', w: 3 });
    s += S.akis([ [4, 130], [190, 130], [240, 128], [300, 110] ], t, { renk: bi ? 'clin' : 'accent', n: 9, hiz: 0.35, r: 3 });
    const yan = Math.sin(t * 9) > 0 ? 1 : 0.45;
    if (!bi) [ [150, 232], [204, 244], [258, 230], [112, 212] ].forEach(([x, y]) => { s += P(S, `M196 108 Q${(196 + x) / 2 + 12} ${(108 + y) / 2} ${x} ${y}`, { s: 'warn', w: 1.6, k: '4 5', op: yan }); });
    else s += P(S, 'M202 118 Q207 128 198 137', { s: 'warn', w: 2.2, op: yan }) + P(S, 'M199 113 Q212 126 192 138', { s: 'warn', w: 1.3, op: 1.45 - yan });
    s += S.t(158, 16, 'Seno venoso → circulación', { c: 'k' }) + S.t(6, 114, 'Resectoscopio', { c: 'k' }) + S.t(30, 180, 'Próstata', { c: 'k' })
      + S.t(272, 150, 'Vejiga', orta()) + S.t(226, 78, 'Asa', { c: 'k b', renk: 'warn' }) + P(S, 'M224 74 L200 104', { s: 'warn', w: 1 });
    s += S.t(6, 262, bi ? 'La corriente queda entre los dos polos' : 'La corriente se propaga del asa al tejido', { c: 'k b', renk: 'warn' });
    return s;
  }
  function hucre(S, t, bi) {
    const X = (o) => 14 + (o - 150) * 200 / 150, y = 40;
    let s = S.t(0, 14, 'Osmolalidad del líquido de irrigación (mOsm/L)', { c: 'k b' });
    s += P(S, `M${X(150)} ${y} H${X(300)}`, { s: 'muted', w: 1.6 });
    [150, 200, 250].forEach((o) => { s += P(S, `M${X(o)} ${y} v5`, { s: 'muted', w: 1.2 }) + S.t(X(o), y + 20, String(o), orta('k m')); });
    const m = (o, ad, on, r, yy) => P(S, `M${S.f(X(o))} ${y - 2} v-10`, { s: r, w: on ? 3 : 1.6, op: on ? 1 : 0.35 }) + S.daire(X(o), y, on ? 5 : 3.5, { dolgu: on ? r : 'paper', renk: r, w: 1.6 }) + `<g style="opacity:${on ? 1 : 0.4}">${S.t(X(o), yy, ad, orta(on ? 'k b' : 'k'))}</g>`;
    s += m(195, 'sorb.–mann. 195', !bi, 'accent', y + 40) + m(230, 'glicina 230', !bi, 'accent', y + 58) + m(288, 'suero salino', bi, 'clin', y + 40);
    s += S.t(X(288), y + 56, 'isotónico', orta('k m'));
    /* Hücre: hipotonik plazmada su içeri girer ve hücre şişer; izotonik salinde hücre değişmez ama damar içi hacim artar */
    const cx = 110, cy = 170, sis = bi ? 0 : yum((t % 8) / 5), r = 30 * (1 + 0.28 * sis);
    const gen = bi ? 1 + 0.3 * yum((t % 8) / 5) : 1;
    s += P(S, `M0 ${S.f(cy - 58 * gen)} C70 ${S.f(cy - 64 * gen)} 150 ${S.f(cy - 52 * gen)} 230 ${S.f(cy - 58 * gen)}`, { s: 'crit', w: 3 }) + P(S, `M0 ${S.f(cy + 58 * gen)} C70 ${S.f(cy + 64 * gen)} 150 ${S.f(cy + 52 * gen)} 230 ${S.f(cy + 58 * gen)}`, { s: 'crit', w: 3 });
    s += P(S, `M${cx - r} ${cy} C${cx - r} ${S.f(cy - r * 0.9)} ${cx + r} ${S.f(cy - r * 0.9)} ${cx + r} ${cy} C${cx + r} ${S.f(cy + r * 0.9)} ${cx - r} ${S.f(cy + r * 0.9)} ${cx - r} ${cy} Z`, { f: 'crit-soft', s: 'crit', w: 2 });
    s += E(S, cx, cy, r * 0.45, r * 0.28, { f: 'paper', op: bi ? 0.7 : 0.7 - 0.5 * sis });
    if (!bi) for (let k = 0; k < 6; k++) {
      const a = k / 6 * 2 * Math.PI + 0.3, d = 26 + 18 * (1 - ((t * 0.8 + k / 6) % 1));
      const x = cx + (r + d) * Math.cos(a), yy = cy + (r + d) * 0.8 * Math.sin(a);
      s += S.ok([ [x, yy], [cx + (r + 4) * Math.cos(a), cy + (r + 4) * 0.8 * Math.sin(a)] ], { renk: 'basic', w: 1.6 });
    }
    s += S.t(cx + 50, cy - 26, bi ? 'célula sin cambios' : 'H₂O entra en la célula', { c: 'k b', renk: bi ? 'clin' : 'basic' });
    s += S.t(0, cy + 88, bi ? 'volumen intravascular ↑ (persiste el riesgo de sobrecarga)' : 'Na⁺ ↓ · hipoosmolalidad · intoxicación hídrica', { c: 'k b', renk: 'warn' });
    return s;
  }
  VIZ.kl12a_rezeksiyon = (el) => SEKIL.sahne(el, {
    baslik: 'Corriente e irrigación en la resección monopolar y bipolar', vb: [640, 280], vbDar: [360, 560], hareket: true,
    secenek: secenek('rezeksiyon', 'Técnica'),
    ciz(S, t, p) { const bi = p.dal === '1'; return G(S.dar ? 6 : 6, 4, rezektoskop(S, t, bi)) + G(S.dar ? 40 : 386, S.dar ? 290 : 10, hucre(S, t, bi)); },
    metin: (p) => aciklama('rezeksiyon', p)
  });

  /* ---------- 4) TURP sendromu: gerçek dallanan tedavi akışı + Na⁺ eşikleri [[K7 s. 1303–1304]] ---------- */
  function algoritma(S, i) {
    const W = S.dar ? 360 : 400, cx = W / 2, sx = S.dar ? 88 : 86, dx = S.dar ? 272 : 314, bw = 164;
    const kut = (x, y, h, yazi, on, r = 'accent') => S.kutu(x - bw / 2, y, bw, h, { yazi, yc: 'k b', renk: on ? r : 'line', dolgu: on ? r + '-soft' : 'paper', lh: 17, r: 14 });
    const ok = (pts, on) => S.ok(pts, { renk: on ? 'accent' : 'muted', w: on ? 2.6 : 1.4 });
    const ev = i > 0;
    let s = P(S, `M${cx - 82} 21 C${cx - 82} 4 ${cx + 82} 4 ${cx + 82} 21 C${cx + 82} 38 ${cx - 82} 38 ${cx - 82} 21 Z`, { f: 'basic-soft', s: 'basic', w: 2 }) + S.t(cx, 26, 'Sospecha de síndrome de RTUP', orta('k b'));
    s += ok([ [cx, 38], [cx, 56] ], true) + kut(cx, 58, 52, ['Corregir hipoxemia e', 'hipoperfusión, eliminar agua'], true, 'basic') + ok([ [cx, 110], [cx, 130] ], true);
    s += P(S, `M${cx} 132 L${cx + 76} 166 L${cx} 200 L${cx - 76} 166 Z`, { f: 'accent-soft', s: 'accent', w: 2 }) + S.t(cx, 162, ['¿Convulsiones o', 'coma?'], { a: 'middle', c: 'k b', lh: 16 });
    s += ok([ [cx - 76, 166], [sx, 166], [sx, 214] ], !ev) + ok([ [cx + 76, 166], [dx, 166], [dx, 214] ], ev);
    s += S.t(sx + 6, 158, 'No', { c: 'k b' }) + S.t(dx - 6, 158, 'Sí', { a: 'end', c: 'k b' });
    s += kut(sx, 216, 52, ['Restricción hídrica', '+ furosemida IV'], !ev, 'ok');
    s += kut(dx, 216, 70, ['Salino hipertónico', '3% o 5%', 'ritmo: según el Na⁺'], ev, 'clin');
    s += P(S, `M${dx} 288 L${dx + 30} 302 L${dx} 316 L${dx - 30} 302 Z`, { f: i === 2 ? 'warn-soft' : 'paper', s: i === 2 ? 'warn' : 'line', w: 1.6 }) + S.t(dx, 306, '¿convulsión?', orta('k b'));
    s += ok([ [dx, 316], [dx, 324] ], i === 2);
    s += kut(dx, 326, 54, ['Midazolam 2–4 mg', '± intubación'], i === 2, 'warn');
    return s;
  }
  function naOlcek(S) {
    if (!S.dar) {
      const x = 470, Y = (n) => 48 + (145 - n) * 6;
      let s = S.t(x, 28, 'Na⁺ sérico (mEq/L)', orta('k b'));
      s += P(S, `M${x - 12} ${Y(145) + 10} Q${x - 12} ${Y(145)} ${x} ${Y(145)} Q${x + 12} ${Y(145)} ${x + 12} ${Y(145) + 10} V${Y(95) - 10} Q${x + 12} ${Y(95)} ${x} ${Y(95)} Q${x - 12} ${Y(95)} ${x - 12} ${Y(95) - 10} Z`, { f: 'paper', s: 'muted', w: 1.6 });
      s += P(S, `M${x - 11} ${Y(120)} H${x + 11} V${Y(95) - 10} Q${x + 11} ${Y(95) - 1} ${x} ${Y(95) - 1} Q${x - 11} ${Y(95) - 1} ${x - 11} ${Y(95) - 10} Z`, { f: 'warn-soft' });
      s += P(S, `M${x - 11} ${Y(100)} H${x + 11} V${Y(95) - 10} Q${x + 11} ${Y(95) - 1} ${x} ${Y(95) - 1} Q${x - 11} ${Y(95) - 1} ${x - 11} ${Y(95) - 10} Z`, { f: 'crit-soft' });
      [140, 130, 120, 110, 100].forEach((n) => { s += S.cizgi([ [x - 16, Y(n)], [x - 12, Y(n)] ], { renk: 'muted', w: 1.4 }) + S.t(x - 20, Y(n) + 5, String(n), { a: 'end', c: 'k' }); });
      s += S.cizgi([ [x + 14, Y(120)], [x + 22, Y(120)] ], { renk: 'warn', w: 2 }) + S.t(x + 26, Y(120) - 2, ['Síntomas', 'por lo general <120'], { c: 'k b', renk: 'warn', lh: 16 });
      s += S.cizgi([ [x + 14, Y(100)], [x + 22, Y(100)] ], { renk: 'crit', w: 2 }) + S.t(x + 26, Y(100) - 2, ['Hemólisis aguda', '<100'], { c: 'k b', renk: 'crit', lh: 16 });
      return s;
    }
    const y = 420, X = (n) => 30 + (n - 95) * 6;
    let s = S.t(180, 402, 'Na⁺ sérico (mEq/L)', orta('k b'));
    s += P(S, `M${X(95)} ${y} H${X(145)} V${y + 20} H${X(95)} Z`, { f: 'paper', s: 'muted', w: 1.4 }) + P(S, `M${X(95)} ${y} H${X(120)} V${y + 20} H${X(95)} Z`, { f: 'warn-soft', s: 'warn', w: 1.2 }) + P(S, `M${X(95)} ${y} H${X(100)} V${y + 20} H${X(95)} Z`, { f: 'crit-soft', s: 'crit', w: 1.2 });
    [100, 120, 140].forEach((n) => { s += S.t(X(n), y + 40, String(n), orta()); });
    return s + S.t(X(95), y + 64, '<100: hemoliz', { c: 'k b', renk: 'crit' }) + S.t(X(145), y + 64, '<120: belirtiler', { a: 'end', c: 'k b', renk: 'warn' });
  }
  VIZ.kl12a_sendrom = (el) => SEKIL.adim(el, {
    baslik: 'Esquema de tratamiento del síndrome de RTUP', vb: [620, 386], vbDar: [360, 500], oto: false,
    ortak: (S, i) => algoritma(S, i) + naOlcek(S),
    adimlar: D('sendrom').map(([ad, , , , metin]) => ({ ad, metin }))
  });

  /* ---------- 5) Perforasyon ve kanamanın ayırımı: sagital pelvis + irrigasyon dengesi + monitör [[K7 s. 1304–1305]] ---------- */
  function pelvis(S, t, i) {
    const u = yum(t / 4);
    let s = '';
    if (i === 1) s += P(S, `M30 ${60 - 14 * u} C90 ${44 - 14 * u} 150 ${56 - 14 * u} 180 ${58 - 12 * u} C226 ${58 - 12 * u} 250 ${92 - 6 * u} 252 150 C256 186 262 200 270 202 C282 198 288 168 296 ${130 - 10 * u} L296 140 C290 172 284 210 270 212 C254 210 246 186 244 150 C242 104 222 74 180 70 C140 66 90 58 30 64 Z`, { f: 'accent-soft', op: 0.25 + 0.65 * u });
    s += P(S, 'M310 20 C298 110 308 180 280 250 C272 268 260 282 248 298', { s: 'muted', w: 24 }) + P(S, 'M310 20 C298 110 308 180 280 250 C272 268 260 282 248 298', { s: 'paper', w: 18 });
    s += P(S, 'M30 150 C22 128 36 112 52 118 C66 124 70 170 62 200 C56 222 40 220 34 198 C30 182 32 166 30 150 Z', { f: 'paper', s: 'muted', w: 2.5 });
    s += P(S, 'M40 140 l6 4 M46 170 l6 3 M40 190 l6 2 M52 130 l5 5', { s: 'muted', w: 1.2, op: 0.7 });
    if (i === 0) s += P(S, `M70 ${150 - 30 * u} C${84 + 8 * u} ${140 - 30 * u} ${96} 160 ${94} ${180 + 18 * u} C${84} ${196 + 20 * u} 70 ${190 + 10 * u} 68 170 Z`, { f: 'accent-soft', s: 'accent', w: 1.2, op: 0.2 + 0.75 * u });
    s += P(S, 'M98 150 C94 98 138 72 180 76 C224 80 246 112 240 152 C236 190 206 208 178 210 L150 210 C118 206 102 186 98 150 Z', { f: 'clin-soft', s: 'clin', w: 2.5 });
    s += P(S, 'M112 150 C110 108 144 88 180 90 C214 92 230 118 226 152 C222 182 200 196 176 196 L152 196 C126 194 114 180 112 150 Z', { f: 'warn-soft', s: 'clin', w: 1 });
    s += P(S, 'M134 210 C126 238 146 258 166 256 C188 254 200 234 190 208 Z', { f: 'basic-soft', s: 'basic', w: 2 });
    s += tup(S, 'M160 214 C156 240 140 262 112 292', 'clin', 8);
    s += P(S, 'M30 62 C90 50 140 64 180 66 C226 68 248 100 250 150 C252 186 260 204 270 206 C284 202 288 168 296 128 C302 96 310 70 318 50', { s: 'basic', w: 2, k: '6 4' });
    s += P(S, 'M106 300 L166 196', { s: 'muted', w: 7 }) + P(S, 'M108 296 L164 200', { s: 'paper', w: 2 });
    if (i === 0) s += E(S, 104, 172, 3, 6, { f: 'paper', s: 'crit', w: 2 }) + S.akis([ [106, 172], [90, 160], [80, 182], [88, 204] ], t, { renk: 'accent', n: 4, hiz: 0.4, r: 3 });
    if (i === 1) s += E(S, 180, 77, 7, 3, { f: 'paper', s: 'crit', w: 2 }) + S.akis([ [180, 76], [178, 52], [120, 40], [60, 44] ], t, { renk: 'accent', n: 4, hiz: 0.35, r: 3 }) + S.akis([ [180, 76], [184, 52], [250, 46], [292, 100] ], t, { renk: 'accent', n: 4, hiz: 0.35, r: 3 });
    if (i === 2) s += S.akis([ [150, 240], [158, 222], [162, 196] ], t, { renk: 'crit', n: 4, hiz: 0.5, r: 3.4 }) + S.akis([ [178, 242], [170, 222], [166, 198] ], t, { renk: 'crit', n: 3, hiz: 0.45, r: 3 });
    s += S.t(34, 50, 'Peritoneo', { c: 'k', renk: 'basic' }) + S.t(24, 236, 'Pubis', { c: 'k' }) + S.t(170, 150, 'Vejiga', orta()) + S.t(302, 294, 'Recto', { a: 'end', c: 'k' }) + S.t(200, 274, 'Próstata', { c: 'k' });
    if (i === 0) s += S.t(82, 112, 'Retropúbico', orta('k b'));
    if (i === 1) s += S.t(180, 20, 'Hacia la cavidad peritoneal', orta('k b'));
    return s;
  }
  function denge(S, t) {
    const u = yum(t / 5), ly = 44 + 70 * u;
    let s = S.t(0, 14, 'Balance de irrigación', { c: 'k b' });
    s += P(S, 'M58 22 V30 M50 22 H66', { s: 'muted', w: 2 });
    s += P(S, `M42 ${S.f(ly)} H74 V122 Q74 130 66 130 H50 Q42 130 42 122 Z`, { f: 'basic-soft' });
    s += P(S, 'M40 40 Q40 30 50 30 H66 Q76 30 76 40 V122 Q76 132 66 132 H50 Q40 132 40 122 Z', { s: 'basic', w: 2.2 });
    s += P(S, 'M58 132 V150 C58 170 96 176 110 176', { s: 'basic', w: 2 }) + S.akis([ [58, 134], [58, 160], [110, 176] ], t, { renk: 'basic', n: 3, hiz: 0.5, r: 2.4 });
    s += S.t(58, 196, 'Entrada', orta('k b'));
    const ox = 170, top = 70, bot = 200, h = bot - top, bek = h * 0.85 * u, gel = h * 0.35 * u;
    s += P(S, `M${ox} ${S.f(bot - gel)} H${ox + 66} V${bot} H${ox} Z`, { f: 'accent-soft' });
    s += P(S, `M${ox} ${top} V${bot} Q${ox} ${bot + 8} ${ox + 8} ${bot + 8} H${ox + 58} Q${ox + 66} ${bot + 8} ${ox + 66} ${bot} V${top}`, { s: 'accent', w: 2.2 }) + E(S, ox + 33, top, 33, 6, { s: 'accent', w: 1.6 });
    s += P(S, `M${ox - 6} ${S.f(bot - bek)} H${ox + 72}`, { s: 'ink', w: 1.4, k: '5 4' }) + S.t(ox + 76, bot - bek + 4, 'esperado', { c: 'k m' });
    s += P(S, `M${ox + 33} 40 V${top - 6}`, { s: 'accent', w: 2 }) + S.t(ox + 40, 46, 'de la vejiga', { c: 'k m' });
    s += S.t(ox + 33, 228, 'Retorno', orta('k b'));
    return s + S.t(0, 262, 'Poco retorno: primera pista de perforación extraperitoneal', { c: 'k b', renk: 'warn' });
  }
  function monitor(S, t) {
    const u = Math.min(1, t / 4.5), X = (v) => 44 + 210 * v;
    let s = P(S, 'M0 0 H270 V200 H0 Z', { f: 'paper', s: 'line', w: 2 });
    const kb = (yukari) => { const pts = []; for (let k = 0; k <= 50; k++) { const v = k / 50 * u; pts.push([X(v), 70 + (v < 0.4 ? 0 : (yukari ? -1 : 1) * 34 * yum((v - 0.4) / 0.12))]); } return pts; };
    s += S.t(8, 74, 'PA', { c: 'k b', renk: 'crit' }) + S.cizgi(kb(true), { renk: 'crit', w: 2.6 }) + S.cizgi(kb(false), { renk: 'crit', w: 2.6, kesik: true });
    let x = 0; const ekg = [];
    while (x < 210 * u) { const bx = 44 + x; ekg.push([bx, 160], [bx + 8, 160], [bx + 10, 164], [bx + 13, 128], [bx + 16, 170], [bx + 19, 160]); x += x / 210 < 0.42 ? 30 : 58; }
    if (ekg.length) s += S.cizgi(ekg.concat([ [44 + 210 * u, 160] ]), { renk: 'ok', w: 1.8 });
    s += S.t(8, 164, 'ECG', { c: 'k b', renk: 'ok' }) + S.cizgi([ [X(0.4), 14], [X(0.4), 190] ], { renk: 'accent', w: 1.4, kesik: true });
    s += S.t(X(0.4) + 6, 22, 'perforación', { c: 'k', renk: 'accent' });
    if (u > 0.6) s += S.t(X(1), 194, 'bradikardi', { a: 'end', c: 'k b', renk: 'warn' });
    return s + S.t(0, 228, 'Hipo- o hipertensión súbita', { c: 'k b' }) + S.t(0, 250, '+ bradicardia vagal → ¿perforación?', { c: 'k b', renk: 'warn' });
  }
  function lab(S) {
    const BW = S.dar ? 330 : 270, cx = BW / 2, a = BW * 0.25, b = BW * 0.75, w = BW / 2 - 10;
    let s = P(S, `M${cx} 6 L${cx + 74} 36 L${cx} 66 L${cx - 74} 36 Z`, { f: 'accent-soft', s: 'accent', w: 2 }) + S.t(cx, 32, 'Hemorragia difusa', orta('k b')) + S.t(cx, 48, 'distinguir por analítica', orta('k'));
    s += S.ok([ [cx - 74, 36], [a, 36], [a, 86] ], { renk: 'muted', w: 1.5 }) + S.ok([ [cx + 74, 36], [b, 36], [b, 86] ], { renk: 'muted', w: 1.5 });
    s += S.kutu(a - w / 2, 88, w, 52, { yazi: ['CID', 'tromboplastina'], yc: 'k b', renk: 'crit', dolgu: 'crit-soft', r: 14 }) + S.kutu(b - w / 2, 88, w, 52, { yazi: ['Fibrinólisis primaria', 'cáncer metastásico'], yc: 'k b', renk: 'clin', dolgu: 'clin-soft', r: 14 });
    s += S.ok([ [a, 140], [a, 160] ], { renk: 'muted', w: 1.4 }) + S.ok([ [b, 140], [b, 160] ], { renk: 'muted', w: 1.4 });
    s += S.t(a, 182, ['Factores, plaquetas', '± heparina'], { a: 'middle', c: 'k', lh: 18 }) + S.t(b, 182, ['ácido ε-aminocaproico o', 'ácido tranexámico'], { a: 'middle', c: 'k', lh: 18 });
    return s;
  }
  VIZ.kl12a_ayirim = (el) => SEKIL.sahne(el, {
    baslik: 'Distinguir perforación de hemorragia: corte sagital de la pelvis', vb: [640, 300], vbDar: [360, 584], hareket: true, sure: 10, dongu: false,
    secenek: secenek('ayirim', 'Hallazgo destacado'),
    ciz(S, t, p) {
      const i = +p.dal, sag = i === 0 ? denge(S, t) : i === 1 ? monitor(S, t) : lab(S);
      return G(S.dar ? 26 : 6, 2, pelvis(S, t, i)) + G(S.dar ? (i === 2 ? 14 : 40) : 350, S.dar ? 314 : 22, sag);
    },
    metin: (p) => aciklama('ayirim', p)
  });

  /* ---------- 6) Taşın yeri ve boyutu → tedavi: böbrek kesiti + mm ölçekli aralık grafiği [[K7 s. 1306]] ---------- */
  const URETER = [ [168, 122], [176, 150], [173, 190], [177, 230], [190, 258], [210, 274] ];
  function bobrekCiz(S, i, d) {
    let s = P(S, 'M100 18 C142 14 170 44 166 80 C164 94 150 98 150 112 C150 126 164 130 166 144 C170 182 140 208 100 204 C54 200 32 160 32 112 C32 62 56 22 100 18 Z', { f: 'clin-soft', s: 'clin', w: 3 });
    s += P(S, 'M100 32 C134 30 152 54 150 82 C148 96 138 102 138 112 C138 122 150 130 150 142 C152 172 130 192 100 190 C64 186 48 154 48 112 C48 70 66 34 100 32 Z', { f: 'paper', s: 'clin', w: 1, op: 0.85 });
    [ [70, 50, 104, 74], [52, 96, 98, 106], [56, 150, 100, 140], [82, 182, 108, 156] ].forEach(([x1, y1, x2, y2]) => {
      const nx = -(y2 - y1), ny = x2 - x1, L = Math.hypot(nx, ny), w = 12;
      s += P(S, `M${S.f(x1 + nx / L * w)} ${S.f(y1 + ny / L * w)} L${x2} ${y2} L${S.f(x1 - nx / L * w)} ${S.f(y1 - ny / L * w)} Z`, { f: 'clin-soft', s: 'clin', w: 1.2 });
    });
    s += tup(S, 'M168 122 C182 146 172 190 176 228 C180 252 192 266 210 274', 'warn', 9);
    const tr = i === 2 ? 'muted' : 'warn', tw = i === 2 ? 12 : 9;
    s += tup(S, 'M142 108 C124 92 112 80 104 72', tr, tw) + tup(S, 'M140 112 L98 106', tr, tw) + tup(S, 'M142 116 C124 132 112 140 104 144', tr, tw);
    s += P(S, 'M170 98 C152 96 142 102 136 112 C142 122 154 128 172 124 Z', { f: i === 2 ? 'muted' : 'warn-soft', s: i === 2 ? 'ink' : 'warn', w: 2 });
    s += P(S, 'M200 292 C204 266 232 256 262 260 C290 264 300 278 300 292', { f: 'warn-soft', s: 'clin', w: 3 });
    const r = S.clamp(d * 0.42, 2.4, 13);
    if (i === 0) { const q = S.boyunca(URETER, 0.42); s += tas(S, q[0], q[1], r); }
    if (i === 1) s += tas(S, 104, 144, r);
    if (i === 2) s += tas(S, 154, 112, 13) + tas(S, 108, 104, 8);
    s += S.t(60, 226, 'Riñón', orta()) + S.t(192, 178, 'Uréter', { c: 'k' }) + S.t(254, 286, 'Vejiga', orta('k')) + S.t(178, 98, 'pelvis', { c: 'k m' });
    if (i === 2) s += S.t(150, 140, 'grande / impactado', { c: 'k b' });
    return s;
  }
  function boyCetveli(S, i, d) {
    const X = (mm) => 10 + mm * 250 / 30, ay = 200;
    let s = S.t(X(0), 14, 'Rangos de tamaño que da el libro', { c: 'k b' });
    const sira = [ [0, 10, 'Tratamiento médico expulsivo (episodio agudo) ≤10 mm', 'ok', false], [4, 20, 'LEOC: intrarrenal 4 mm–2 cm', 'basic', false], [20, 30, 'Percutáneo / laparoscópico: mayor tamaño', 'clin', true] ];
    sira.forEach(([a, b, ad, r, ac], k) => {
      const y = 46 + k * 40, on = k === i;
      s += `<g style="opacity:${on ? 1 : 0.35}">` + S.t(X(0), y - 10, ad, { c: on ? 'k b' : 'k' });
      s += P(S, `M${X(a)} ${y} H${X(b)}`, { s: r, w: on ? 7 : 5, k: ac ? '10 5' : '' }) + P(S, `M${X(a)} ${y - 7} v14`, { s: r, w: 2 }) + (ac ? '' : P(S, `M${X(b)} ${y - 7} v14`, { s: r, w: 2 })) + '</g>';
    });
    s += S.cizgi([ [X(0), ay], [X(30), ay] ], { renk: 'muted', w: 1.6 });
    for (let m = 0; m <= 30; m += 2) s += S.cizgi([ [X(m), ay], [X(m), ay + (m % 10 ? 4 : 8)] ], { renk: 'muted', w: 1.1 });
    [0, 4, 10, 20, 30].forEach((m) => { s += S.t(X(m), ay + 24, String(m), orta()); });
    s += S.cizgi([ [X(d), 30], [X(d), ay] ], { renk: 'ink', w: 1.4, kesik: true });
    const r = 4 + d * 0.9;
    s += tas(S, X(d), ay - 4 - r, r);
    return s + S.t(X(15), ay + 46, 'Diámetro del cálculo (mm)', orta('k b'));
  }
  VIZ.kl12a_tas = (el) => SEKIL.sahne(el, {
    baslik: 'Tratamiento según la localización y el diámetro del cálculo', vb: [640, 306], vbDar: [360, 572],
    secenek: secenek('tas', 'Situación'),
    param: [{ id: 'd', ad: 'Diámetro del cálculo', min: 2, max: 30, adim: 1, deger: 8, birim: 'mm' }],
    ciz(S, t, p) { const i = +p.dal; return G(S.dar ? 28 : 10, 4, bobrekCiz(S, i, p.d)) + G(S.dar ? 40 : 350, S.dar ? 306 : 20, boyCetveli(S, i, p.d)); },
    metin(p) {
      const i = +p.dal, d = p.d;
      let ek;
      if (i === 0) ek = d <= 10 ? `${d} mm: un alfabloqueante (tamsulosina, doxazosina, terazosina) o nifedipino aumenta la probabilidad de que el cálculo se elimine. [[K7 s. 1306]]`
        : `${d} mm: queda fuera del rango de ≤10 mm que el libro da para el tratamiento médico expulsivo. La extracción por ureteroscopia, el stent y la litotricia intracorpórea son las intervenciones de primera línea. [[K7 s. 1306]]`;
      else if (i === 1) ek = d < 4 ? `${d} mm: por debajo del rango de 4 mm–2 cm en el que se aplica sobre todo la LEOC. [[K7 s. 1306]]`
        : d <= 20 ? `${d} mm: dentro del rango de la LEOC. Con frecuencia se coloca un stent ureteral antes del procedimiento. [[K7 s. 1306]]`
        : `${d} mm: un cálculo de más de 2 cm queda fuera del rango de la LEOC. Para cálculos mayores se emplea la nefrolitotomía percutánea o laparoscópica. [[K7 s. 1306]]`;
      else ek = 'En el cálculo grande o impactado se elige la nefrolitotomía percutánea o laparoscópica. [[K7 s. 1306]]';
      return aciklama('tas', p) + ' ' + ek;
    }
  });

  /* ---------- 7) Lateral pozisyonda V/Q: toraks kesiti + yükseklik–akım eğrileri + PaCO₂–ETCO₂ farkı [[K7 s. 1310–1311]] ---------- */
  const UST_AC = 'M62 118 C52 70 96 34 150 34 C200 34 232 62 222 108 C206 112 192 112 176 112 C150 116 120 128 96 124 C84 122 72 122 62 118 Z';
  const ALT_AC = 'M62 162 C52 210 96 246 150 246 C200 246 232 218 222 172 C206 168 192 168 176 168 C150 164 120 152 96 156 C84 158 72 158 62 162 Z';
  function toraks(S, t, i) {
    const b = 0.5 - 0.5 * Math.cos(t * 2 * Math.PI / 4);
    let s = E(S, 150, 140, 116, 130, { f: 'paper', s: 'muted', w: 6 });
    for (let k = 0; k < 14; k++) { const a = k / 14 * 2 * Math.PI; s += E(S, 150 + 116 * Math.cos(a), 140 + 130 * Math.sin(a), 5, 3.5, { f: 'line', s: 'muted', w: 1 }); }
    s += `<g transform="translate(150 80) scale(${S.f(1 + 0.07 * b)}) translate(-150 -80)">` + P(S, UST_AC, { f: 'basic-soft', s: i === 1 ? 'accent' : 'basic', w: i === 1 ? 3 : 2 }) + '</g>';
    s += `<g transform="translate(150 200) scale(${S.f(1 + 0.02 * b)}) translate(-150 -200)">` + P(S, ALT_AC, { f: 'crit-soft', s: i === 0 ? 'accent' : 'crit', w: i === 0 ? 3 : 2 }) + '</g>';
    for (let k = 0; k < 6; k++) s += S.daire(96 + k * 22, 70 + (k % 2) * 16, 2.6, { dolgu: 'crit', renk: 'none' });
    for (let k = 0; k < 18; k++) s += S.daire(86 + (k % 6) * 24, 186 + Math.floor(k / 6) * 16 + (k % 2) * 5, 3, { dolgu: 'crit', renk: 'none' });
    s += E(S, 118, 236, 20, 6, { f: 'muted', op: 0.45 }) + E(S, 170, 238, 22, 6, { f: 'muted', op: 0.45 });
    s += P(S, 'M74 142 C74 118 108 112 130 124 C148 134 150 156 130 164 C108 172 74 166 74 142 Z', { f: 'crit-soft', s: 'crit', w: 2 }) + S.t(108, 146, 'Corazón', orta());
    s += P(S, 'M228 128 C240 120 256 124 258 136 C260 150 248 158 236 154 C226 150 222 136 228 128 Z', { f: 'paper', s: 'muted', w: 2 }) + P(S, 'M258 140 H272', { s: 'muted', w: 7 }) + P(S, 'M30 130 h12 v20 h-12 Z', { f: 'paper', s: 'muted', w: 2 });
    s += P(S, 'M196 140 L186 84', { s: 'basic', w: 6 }) + P(S, 'M196 140 L186 196', { s: 'basic', w: 3 }) + S.daire(196, 140, 5, { dolgu: 'basic', renk: 'none' });
    s += S.akis([ [196, 140], [186, 84] ], t, { renk: 'basic', n: 4, hiz: 0.5, r: 2.8 }) + S.akis([ [196, 140], [186, 196] ], t, { renk: 'basic', n: 1, hiz: 0.25, r: 2.4 });
    s += P(S, 'M20 282 H280', { s: 'muted', w: 8 }) + S.t(150, 302, 'Mesa', orta('k m'));
    s += S.ok([ [296, 36], [296, 96] ], { renk: 'muted', w: 2 }) + S.t(310, 66, 'gravedad', { a: 'middle', c: 'k m', r: 90 });
    s += S.t(150, 56, 'Superior', orta('k b')) + S.t(150, 228, 'Inferior', orta('k b')) + S.t(230, 176, 'columna', orta('k m'));
    return s;
  }
  function vq(S, t, i) {
    const x0 = 30, x1 = 240, y0 = 24, y1 = 140, X = (v) => x0 + (x1 - x0) * v;
    let s = S.t(0, 10, 'Distribución durante la ventilación controlada (esquema)', { c: 'k b' });
    s += eksen(S, x0, y0, x1, y1, 'inferior ←  nivel pulmonar  → superior', 'flujo');
    s += P(S, `M${X(0)} ${y0} H${X(0.42)} V${y1} H${X(0)} Z`, { f: 'crit-soft', op: i === 0 ? 0.8 : 0.3 }) + P(S, `M${X(0.58)} ${y0} H${X(1)} V${y1} H${X(0.58)} Z`, { f: 'basic-soft', op: i === 1 ? 0.8 : 0.3 });
    const q = (v) => [X(v), y1 - 12 - 92 * Math.pow(1 - v, 1.5)], vv = (v) => [X(v), y1 - 30 - 56 * v];
    s += S.cizgi(egri(q, 1), { renk: 'crit', w: 3 }) + S.cizgi(egri(vv, 1), { renk: 'basic', w: 3 });
    s += S.t(X(0.06), y0 + 12, 'Q̇', { c: 'b', renk: 'crit' }) + S.t(X(0.96), y0 + 30, 'V̇', { a: 'end', c: 'b', renk: 'basic' });
    s += S.t(X(0.2), y1 - 6, 'shunt', orta('k b')) + S.t(X(0.8), y1 - 6, 'espacio muerto', orta('k b'));
    if (i === 0) {
      const yy = 214;
      s += P(S, `M0 ${yy} H240`, { s: 'crit', w: 14 }) + P(S, `M0 ${yy} H240`, { s: 'crit-soft', w: 10 }) + P(S, `M80 ${yy - 10} C90 ${yy - 24} 150 ${yy - 26} 160 ${yy - 10} Z`, { f: 'muted', s: 'ink', w: 1.2, op: 0.6 });
      s += S.akis([ [0, yy], [240, yy] ], t, { renk: 'basic', n: 6, hiz: 0.25, r: 3.4 });
      s += S.t(120, yy - 30, 'alvéolo colapsado (atelectasia)', orta('k m')) + S.t(0, yy + 34, 'La sangre pasa sin oxigenarse → hipoxemia', { c: 'k b', renk: 'warn' });
    } else {
      const u = Math.min(1, t / 5), gx0 = 30, gx1 = 230, gy1 = 262, Xg = (v) => gx0 + (gx1 - gx0) * v;
      const A = egri((v) => [Xg(v), gy1 - 26 - 30 * v], u, 30), B = egri((v) => [Xg(v), gy1 - 24 - 6 * v], u, 30);
      s += eksen(S, gx0, 180, gx1, gy1, 'tiempo (esquema)', 'CO₂');
      s += S.cizgi(A.concat(B.slice().reverse()), { renk: 'none', dolgu: 'warn-soft' }) + S.cizgi(A, { renk: 'crit', w: 2.6 }) + S.cizgi(B, { renk: 'basic', w: 2.6 });
      s += S.t(Xg(u) + 4, gy1 - 30 - 30 * u, 'PaCO₂', { c: 'k b', renk: 'crit' }) + S.t(Xg(u) + 4, gy1 - 14 - 6 * u, 'EtCO₂', { c: 'k b', renk: 'basic' });
      s += S.t(gx0 + 6, 186, 'gradiente en aumento', { c: 'k b', renk: 'warn' });
    }
    return s;
  }
  VIZ.kl12a_akciger = (el) => SEKIL.sahne(el, {
    baslik: 'Distribución de la ventilación y la perfusión en decúbito lateral', vb: [640, 312], vbDar: [360, 628], hareket: true, sure: 20,
    secenek: secenek('akciger', 'Pulmón'),
    ciz(S, t, p) { const i = +p.dal; return G(S.dar ? 26 : 6, 2, toraks(S, t, i)) + G(S.dar ? 40 : 370, S.dar ? 318 : 14, vq(S, t, i)); },
    metin: (p) => aciklama('akciger', p)
  });

  /* ---------- 8) ESWL: üreteç kesiti, dalganın taşa odaklanması, şok sayısı–yoğunluk ve R dalgası [[K7 s. 1306–1309]] ---------- */
  function dalgalar(S, t, cx, cy, R) {
    let s = '';
    for (let k = 0; k < 3; k++) {
      const u = (t * 0.6 + k / 3) % 1, r = Math.max(R * (1 - u), 3), a1 = 130 * Math.PI / 180, a2 = 50 * Math.PI / 180;
      s += P(S, `M${S.f(cx + r * Math.cos(a1))} ${S.f(cy + r * Math.sin(a1))} A${S.f(r)} ${S.f(r)} 0 0 0 ${S.f(cx + r * Math.cos(a2))} ${S.f(cy + r * Math.sin(a2))}`, { s: 'accent', w: 2.4, op: 0.3 + 0.7 * u });
    }
    return s;
  }
  function eswlKesit(S, t, banyo) {
    let s = '';
    if (banyo) s += P(S, 'M0 60 V250 Q0 268 18 268 H322 Q340 268 340 250 V60', { f: 'basic-soft', s: 'basic', w: 3 }) + P(S, 'M0 60 H340', { s: 'basic', w: 1.4, k: '6 4' });
    s += P(S, 'M10 140 C100 130 240 130 330 140 L330 24 L10 24 Z', { f: 'clin-soft', op: 0.55 }) + P(S, 'M10 140 C100 130 240 130 330 140', { s: 'clin', w: 3 }) + P(S, 'M10 128 C100 118 240 118 330 128', { s: 'warn', w: 1.2, op: 0.6, k: '4 4' });
    s += P(S, 'M140 54 C168 44 196 56 196 78 C196 92 186 96 184 104 C178 116 150 116 138 104 C126 90 124 62 140 54 Z', { f: 'clin-soft', s: 'clin', w: 2 }) + tas(S, 166, 86, 6);
    if (banyo) {
      s += P(S, 'M96 262 C96 186 236 186 236 262', { f: 'paper', s: 'muted', w: 6 }) + P(S, 'M104 262 C104 194 228 194 228 262', { s: 'line', w: 2 });
      if (Math.sin(t * 6) > 0.2) s += P(S, 'M170 236 l-6 10 8 0 -6 12', { s: 'warn', w: 2.4 });
      s += P(S, 'M166 244 L166 92', { s: 'accent', w: 1, k: '2 5', op: 0.6 });
      s += dalgalar(S, t, 166, 86, 150) + S.t(10, 186, 'baño de agua a 36–37 °C', { c: 'k b', renk: 'basic' }) + S.t(244, 240, 'Generador', { c: 'k' }) + S.t(244, 256, 'electrohidráulico', { c: 'k' });
    } else {
      const v = 1.5 * Math.sin(t * 30);
      s += P(S, 'M100 156 C130 138 210 138 240 156 Z', { f: 'ok-soft', s: 'ok', w: 1.4 });
      s += P(S, 'M80 160 L260 160 L248 214 C240 246 100 246 92 214 Z', { f: 'paper', s: 'muted', w: 4 }) + P(S, 'M88 164 L252 164 L242 212 C234 238 106 238 98 212 Z', { f: 'basic-soft' });
      s += P(S, 'M80 160 Q170 150 260 160', { s: 'ink', w: 2 });
      for (let k = 0; k < 9; k++) s += E(S, 120 + k * 12.5, 232, 5, 4, { f: 'warn-soft', s: 'warn', w: 1.4 });
      s += P(S, `M112 ${S.f(222 + v)} H228`, { s: 'ink', w: 4 });
      s += dalgalar(S, t, 166, 86, 130);
      s += S.t(94, 150, 'Gel', { a: 'end', c: 'k b', renk: 'ok' }) + S.t(84, 196, 'Agua', { a: 'end', c: 'k' }) + S.t(234, 222, 'Placa', { c: 'k' }) + S.t(170, 266, 'Electroimán', orta());
    }
    s += S.t(12, 46, 'Piel y tejidos', { c: 'k' }) + S.t(204, 84, 'Cálculo', { c: 'k b' }) + S.t(326, 122, 'piel: dolor', { a: 'end', c: 'k', renk: 'warn' });
    return s;
  }
  function eswlGrafik(S, banyo) {
    const x0 = 30, x1 = 250, y0 = 20, y1 = 180, X = (n) => x0 + (x1 - x0) * n / 3000;
    let s = eksen(S, x0, y0, x1, y1, '', 'intensidad de la onda') + S.t((x0 + x1) / 2, y1 + 40, 'n.º de ondas', orta('k m'));
    [0, 1000, 2000, 3000].forEach((n) => { s += P(S, `M${X(n)} ${y1} v5`, { s: 'muted', w: 1.2 }) + S.t(X(n), y1 + 20, String(n), orta('k m')); });
    s += S.t(x0 - 4, y0 + 30, 'alta', { a: 'end', c: 'k m' }) + S.t(x0 - 4, y1 - 24, 'baja', { a: 'end', c: 'k m' });
    const bolge = (a, b, ya, yb, r, on, ad) => P(S, `M${X(a)} ${ya} H${X(b)} V${yb} H${X(a)} Z`, { f: r + '-soft', s: r, w: on ? 2.4 : 1.2, op: on ? 1 : 0.45 }) + `<g style="opacity:${on ? 1 : 0.5}">${S.t((X(a) + X(b)) / 2, (ya + yb) / 2 + 5, ad, orta('k b'))}</g>`;
    s += bolge(1000, 2400, 30, 80, 'basic', banyo, 'baño de agua') + bolge(2000, 3000, 118, 162, 'ok', !banyo, 'contacto con la piel');
    s += S.t(0, 244, banyo ? 'Se requiere anestesia regional o general' : 'Por lo general basta una sedación ligera', { c: 'b', renk: 'clin' });
    return s + S.t(0, 266, 'El dolor se localiza en la piel y es proporcional a la intensidad', { c: 'k m' });
  }
  const ekg = (x) => {
    if (x > -44 && x < -20) return -6 * Math.sin(Math.PI * (x + 44) / 24);
    if (x >= -6 && x < -3) return 4 * (x + 6) / 3;
    if (x >= -3 && x < 0) return 4 - 52 * (x + 3) / 3;
    if (x >= 0 && x < 6) return -48 + 60 * x / 6;
    if (x >= 6 && x < 10) return 12 - 12 * (x - 6) / 4;
    if (x > 50 && x < 92) return -12 * Math.sin(Math.PI * (x - 50) / 42);
    return 0;
  };
  function ritim(S, t) {
    const W = S.w - 20, y0 = 96, per = 200, kay = (t * 120) % per;
    let s = '', pts = [];
    for (let x = 0; x <= W; x += 2) { const rel = ((x + kay) % per) - 100; pts.push([10 + x, y0 + ekg(rel)]); }
    for (let k = -1; k < W / per + 1; k++) {
      const rx = 10 + 100 - kay + k * per;
      if (rx + 92 < 10 || rx > W + 10) continue;
      const a = Math.max(rx, 10), b = Math.min(rx + 92, W + 10);
      if (b > a) s += P(S, `M${S.f(a)} 30 H${S.f(b)} V126 H${S.f(a)} Z`, { f: 'accent-soft' });
      if (rx + 4 > 10 && rx + 4 < W + 10) s += S.ok([ [rx + 4, 14], [rx + 4, 40] ], { renk: 'warn', w: 2.4 });
    }
    s += S.cizgi(pts, { renk: 'ink', w: 2 }) + S.t(14, 148, 'ECG · onda de choque sincronizada con cada onda R', { c: 'k m' });
    const ix = S.dar ? 40 : 330, iy = S.dar ? 300 : 258, ek = (x) => ekg(x / 10) * 2;
    const ip = []; for (let x = Math.max(-60, 10 - ix); x <= 220; x += 2) ip.push([ix + x, iy + ek(x)]);
    s += P(S, `M${ix} ${iy - 104} H${ix + 220} V${iy + 36} H${ix} Z`, { f: 'accent-soft' });
    s += S.cizgi(ip, { renk: 'ink', w: 2.4 }) + S.ok([ [ix + 40, iy - 124], [ix + 40, iy - 100] ], { renk: 'warn', w: 2.6 });
    s += S.ok([ [ix, iy + 50], [ix + 40, iy + 50] ], { renk: 'accent', w: 1.8, cift: true }) + S.cizgi([ [ix, iy - 96], [ix, iy + 56] ], { renk: 'muted', w: 1, kesik: true }) + S.cizgi([ [ix + 40, iy - 100], [ix + 40, iy + 56] ], { renk: 'warn', w: 1, kesik: true });
    s += S.t(ix + 20, iy + 74, '20 ms', orta('k b')) + S.t(ix - 8, iy - 84, 'R', { a: 'end', c: 'b' }) + S.t(ix + 46, iy - 108, 'Onda de choque', { c: 'k b', renk: 'warn' });
    s += S.t(ix + 216, iy + 74, 'periodo refractario →', { a: 'end', c: 'k', renk: 'accent' });
    return s;
  }
  VIZ.kl12a_eswl = (el) => SEKIL.sahne(el, {
    baslik: 'LEOC: foco de la onda, número de ondas de choque y sincronización con la onda R', vb: [640, 340], vbDar: [360, 600], hareket: true, sure: 30,
    secenek: secenek('eswl', 'Situación'),
    ciz(S, t, p) {
      const i = +p.dal;
      if (i === 2) return ritim(S, t);
      return G(S.dar ? 10 : 6, S.dar ? 4 : 30, eswlKesit(S, t, i === 0)) + G(S.dar ? 46 : 380, S.dar ? 300 : 40, eswlGrafik(S, i === 0));
    },
    metin: (p) => aciklama('eswl', p)
  });

  /* ---------- Resimler (GPT Image, yazısız) + numaralı noktalar ---------- */
  function resim(el, ad, dosya, boy, baslik, giris) {
    const noktalar = KL12A_RESIM[ad].map(([x, y, a, metin]) => ({ x, y, ad: a, metin }));
    return SEKIL.cizim(el, { baslik, giris, gorunumler: [{ ad: baslik, resim: dosya, en: 1024, boy, noktalar }] });
  }
  VIZ.kl12a_litotomi = (el) => resim(el, 'litotomi', '../img/klinik/12a-litotomi.webp', 683, 'Posición de litotomía', 'Examine la posición del soporte de las piernas y de la protección de la mano. [[K7 s. 1297–1298]]');
  VIZ.kl12a_litotriptor = (el) => resim(el, 'litotriptor', '../img/klinik/12a-litotriptor.webp', 683, 'Cabezal electromagnético', 'Siga el trayecto de la onda desde la placa metálica que vibra hasta el gel de contacto. [[K7 s. 1307]]');
  VIZ.kl12a_bobrek = (el) => resim(el, 'bobrek', '../img/klinik/12a-bobrek.webp', 683, 'Flexión lateral con soporte renal', 'Examine la posición de los soportes y de las piernas. [[K7 s. 1310]]');
})();
