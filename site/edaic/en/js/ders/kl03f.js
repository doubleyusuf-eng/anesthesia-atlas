(function () {
  'use strict';
  const VIZ = window.VIZ;
  /* ---- ortak yardımcılar ---- */
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const wrap = (s, n) => { const o = []; let c = ''; s.split(' ').forEach((w) => { if ((c + ' ' + w).trim().length > n) { o.push(c); c = w; } else c = (c + ' ' + w).trim(); }); if (c) o.push(c); return o; };
  const cosI = (pts, u) => { for (let i = 0; i < pts.length - 1; i++) { if (u <= pts[i + 1][0] || i === pts.length - 2) { const k = Math.max(0, Math.min(1, (u - pts[i][0]) / (pts[i + 1][0] - pts[i][0]))); const m = (1 - Math.cos(k * Math.PI)) / 2; return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * m; } } return pts[pts.length - 1][1]; };
  const virg = (v, n = 1) => (+v).toFixed(n);
  const lerp = (a, b, u) => a + (b - a) * u;
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const G = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s));
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w || 1.6};opacity:${o.op ?? 1};fill-opacity:${o.fo ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const hale = (s) => `<g style="paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round">${s}</g>`;
  // Catmull-Rom → yumuşak eğri (kapali: kapalı kontur)
  const puruz = (p, kapali) => {
    const n = p.length, g = (i) => (kapali ? p[(i + n) % n] : p[cl(i, 0, n - 1)]);
    let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
    for (let i = 0; i < (kapali ? n : n - 1); i++) {
      const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
      d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
    }
    return d + (kapali ? 'Z' : '');
  };
  const olc = (pts, cx, cy, kx, ky) => pts.map(([x, y]) => [cx + (x - cx) * kx, cy + (y - cy) * (ky ?? kx)]);
  // Damar: iki kenarlı boru
  const boru = (S, pts, renk, w, o = {}) => yol(S, puruz(pts), { renk, w, op: o.op }) + yol(S, puruz(pts), { renk: renk + '-soft', w: Math.max(1, w - 4), op: o.op });
  const yaprak = (S, h, tip, bk, w, renk) => { const m = [(h[0] + tip[0]) / 2 + bk[0], (h[1] + tip[1]) / 2 + bk[1]]; return yol(S, puruz([h, m, tip]), { renk, w }); };

  /* ---- Sol kalp uzun eksen kesiti (yerel ≈ 300 × 280): sol ventrikül, sol atriyum, mitral, aort kökü ----
     o = {x, y, s, kav (boşluk ölçeği), kas (kasılma), th (duvar), ac (aort kapağı açıklığı 0–1), kal (kalsifikasyon 0–1),
          kacak (kapanmada aralık), mit (mitral açıklık 0–1), laDolgu, venRenk} */
  const LVK = [[98, 118], [82, 150], [77, 195], [89, 240], [116, 272], [142, 262], [167, 226], [184, 182], [191, 142], [188, 123], [162, 117], [137, 116]];
  const LAK = [[160, 113], [163, 88], [180, 66], [210, 58], [240, 67], [252, 92], [245, 116], [219, 128], [191, 124]];
  const AOL = [[98, 117], [89, 101], [91, 85], [98, 71], [101, 42], [112, 4]];
  const AOR = [[136, 116], [146, 100], [143, 84], [138, 70], [143, 42], [158, 4]];
  const lvDon = (k) => (p) => { const f = cl((p[1] - 118) / 40, 0, 1); return [135 + (p[0] - 135) * (1 + (k - 1) * f), 118 + (p[1] - 118) * k]; };
  function solKalp(S, o) {
    const k = (o.kav || 1) * (o.kas || 1), th = o.th || 8, s = o.s, X = (p) => [o.x + p[0] * s, o.y + p[1] * s];
    const kav = LVK.map(lvDon(k)), c = [135, 118 + 72 * k];
    const dis = kav.map((p) => { const dx = p[0] - c[0], dy = p[1] - c[1], L = Math.hypot(dx, dy) || 1, w = p[1] < 126 ? th * 0.5 : th; return [p[0] + (dx / L) * w, p[1] + (dy / L) * w]; });
    let r = '';
    const vr = o.venRenk || 'crit';
    [[[246, 76], [294, 60]], [[249, 104], [296, 114]]].forEach((v) => { r += boru(S, v.map(X), vr, 11 * s); });
    r += yol(S, puruz(dis.map(X), true), { dolgu: 'crit', fo: 0.38, renk: 'crit', w: 1.6 });
    r += yol(S, puruz(kav.map(X), true), { dolgu: 'paper', fo: 0.94, renk: 'crit', w: 1.2 });
    r += yol(S, puruz(olc(LAK, 206, 94, 1.08).map(X), true), { dolgu: 'crit', fo: 0.28, renk: 'crit', w: 1.4 });
    r += yol(S, puruz(LAK.map(X), true), { dolgu: o.laDolgu || 'paper', fo: 0.94, renk: 'crit', w: 1 });
    const L = AOL.map(X), R = AOR.map(X);
    r += yol(S, puruz(L) + puruz(R.slice().reverse()).replace(/^M/, 'L') + 'Z', { dolgu: 'crit-soft', fo: 0.85 });
    r += yol(S, puruz(L), { renk: 'crit', w: 2.4 }) + yol(S, puruz(R), { renk: 'crit', w: 2.4 });
    // aort kapakçıkları
    const ac = o.ac || 0, kal = o.kal || 0, g = o.kacak || 0;
    const t1 = [lerp(117 - 1 - g / 2, 102, ac), lerp(124, 92, ac)], t2 = [lerp(117 + 1 + g / 2, 132, ac), lerp(124, 92, ac)];
    const h1 = [98, 117], h2 = [136, 116], lw = (3 + 4 * kal) * s;
    r += yaprak(S, X(h1), X(t1), [3 * s * (1 - ac), 4 * s * (1 - ac)], lw, 'ink') + yaprak(S, X(h2), X(t2), [-3 * s * (1 - ac), 4 * s * (1 - ac)], lw, 'ink');
    if (kal > 0) [[h1, t1], [h2, t2]].forEach(([h, tp]) => { [0.45, 0.85].forEach((u) => { const q = X([lerp(h[0], tp[0], u), lerp(h[1], tp[1], u)]); r += S.daire(q[0], q[1], (1.6 + 2.6 * kal) * s, { dolgu: 'muted', renk: 'ink', w: 0.8 }); }); });
    // mitral kapak
    const m = o.mit || 0, m1 = [161, 118], m2 = [190, 124];
    r += yaprak(S, X(m1), X([lerp(175, 155, m), lerp(133, 165, m)]), [-2 * s, 2 * s], 3 * s, 'ink') + yaprak(S, X(m2), X([lerp(179, 188, m), lerp(133, 153, m)]), [2 * s, 0], 3 * s, 'ink');
    return r;
  }
  const FWD = [[140, 236], [130, 182], [118, 128], [117, 100], [121, 60], [131, 12]];
  const REG = [[118, 92], [117, 122], [127, 150], [146, 186], [158, 222]];
  const MIN = [[236, 96], [196, 116], [176, 148], [158, 200]];
  const icYol = (pts, k, x, y, s) => pts.map((p) => { const q = p[1] > 118 ? lvDon(k)(p) : p; return [x + q[0] * s, y + q[1] * s]; });

  // Kısa eksen aort kapağı (TEE orta özofageal kısa eksen bakışı): üç kapakçık, açıklık, kalsiyum
  function kisaEksen(S, cx, cy, R, ac, a, kal) {
    let s = S.daire(cx, cy, R + 7, { dolgu: 'crit', renk: 'crit', w: 1.2 }).replace('fill:', 'fill-opacity:.3;fill:');
    s += S.daire(cx, cy, R, { dolgu: 'warn-soft', renk: 'crit', w: 1.6 });
    const ro = R * 0.92 * Math.sqrt(a / 3.5) * ac, ang = [-90, 30, 150].map((d) => (d * Math.PI) / 180);
    if (ro > 1) {
      const p = [];
      ang.forEach((q, i) => { p.push([cx + ro * Math.cos(q), cy + ro * Math.sin(q)]); const qm = q + Math.PI / 3; p.push([cx + ro * 0.62 * Math.cos(qm), cy + ro * 0.62 * Math.sin(qm)]); });
      s += yol(S, puruz(p, true), { dolgu: 'paper', renk: 'ink', w: 1.4 });
    }
    ang.forEach((q) => { s += S.cizgi([[cx + Math.max(ro, 2) * Math.cos(q), cy + Math.max(ro, 2) * Math.sin(q)], [cx + R * Math.cos(q), cy + R * Math.sin(q)]], { renk: 'ink', w: 1.4 }); });
    if (kal > 0) {
      const n = Math.round(3 + 6 * kal);
      for (let i = 0; i < n; i++) { const q = (i / n) * Math.PI * 2 + 0.4, rr = lerp(ro + 6, R - 5, ((i * 7) % 5) / 5); s += S.daire(cx + rr * Math.cos(q), cy + rr * Math.sin(q), 2.2 + 2.6 * kal, { dolgu: 'muted', renk: 'ink', w: 0.8 }); }
    }
    return s;
  }

  /* ============ 1. Kapak alanı: uzun eksen + sistolik basınç + kısa eksen ============ */
  VIZ.kl03f_asalan = (el) => SEKIL.sahne(el, {
    vb: [640, 340], vbDar: [380, 600], hareket: true, sure: 60, baslik: 'Aortic valve area, left ventricular hypertrophy and systolic gradient',
    secenek: { id: 'd', ad: 'Condition', liste: [{ d: 'ist', ad: 'Rest' }, { d: 'ef', ad: 'Exertion' }] },
    param: [{ id: 'a', ad: 'Aortic valve area', min: 0.5, max: 3.5, adim: 0.1, deger: 3.0, birim: 'cm²' }],
    ciz: (S, t, p) => {
      const a = p.a, dar = S.dar, ef = p.d === 'ef', per = ef ? 0.62 : 1, u = (t % per) / per, sis = u < 0.38, su = sis ? Math.sin((Math.PI * u) / 0.38) : 0;
      const krit = a <= 0.7, ns = a >= 2.5, sev = cl((2.5 - a) / 2, 0, 1);
      const th = 7 + 15 * sev, oMax = cl((a - 0.3) / 3.2, 0.06, 1), ac = sis ? oMax * Math.min(1, su * 1.8) : 0;
      const mit = sis ? 0 : u < 0.72 ? Math.sin((Math.PI * (u - 0.38)) / 0.34) : 0.55 * Math.sin((Math.PI * (u - 0.72)) / 0.28);
      const kas = sis ? 1 - 0.12 * su : 1;
      const hx = dar ? 22 : 8, hy = dar ? 4 : 10, hs = dar ? 1.0 : 1.08;
      let s = solKalp(S, { x: hx, y: hy, s: hs, th, kas, ac, kal: sev, mit });
      // akım: sistolde ileri jet, darlıkta dar ve hızlı; diyastolde mitral doluş
      if (sis) {
        const yolF = icYol(FWD, kas, hx, hy, hs), n = Math.round((ef && !krit ? 8 : 5) * (0.5 + 0.5 * oMax));
        s += S.akis(yolF, t, { renk: 'accent', n, hiz: 0.9 + 1.6 * sev, r: (1.8 + 1.6 * oMax) * hs });
        if (sev > 0.3) [[112, 70], [128, 52], [114, 34]].forEach(([x, y], i) => { const r0 = (5 + 4 * sev) * hs, q = t * 6 + i; s += yol(S, `M${f1(hx + x * hs + r0 * Math.cos(q))} ${f1(hy + y * hs + r0 * Math.sin(q))}A${f1(r0)} ${f1(r0)} 0 1 1 ${f1(hx + x * hs - r0 * Math.cos(q))} ${f1(hy + y * hs - r0 * Math.sin(q))}`, { renk: 'accent', w: 1.6, op: 0.7 }); });
      } else if (mit > 0.05) s += S.akis(icYol(MIN, 1, hx, hy, hs), t, { renk: 'basic', n: 4, hiz: 0.8, r: 2.6 * hs });
      const P = (x, y) => [hx + x * hs, hy + y * hs];
      const la = P(214, 98), lv = P(128, 212), ao = P(162, 26);
      s += hale(S.t(lv[0], lv[1], ['Left', 'ventricle'], { a: 'middle', c: 'b k' }) + S.t(la[0], la[1], ['Left', 'atrium'], { a: 'middle', c: 'k' }) + S.t(ao[0], ao[1], 'Aorta', { c: 'b k' }));
      const avL = P(64, 122); s += hale(S.t(avL[0], avL[1], ['Aortic', 'valve'], { a: 'end', c: 'k' })) + S.cizgi([[avL[0] + 3, avL[1] - 4], P(97, 118)], { renk: 'muted', w: 1 });
      const dw = P(dar ? 196 : 200, 250); if (!ns) s += hale(S.t(dw[0], dw[1], ['Thick', 'wall'], { c: 'b k', renk: 'crit' }));
      // sistolik basınç: LV ve aorta (şematik), aradaki alan gradyan
      const gx0 = dar ? 62 : 380, gx1 = dar ? 366 : 622, gy0 = dar ? 314 : 24, gy1 = dar ? 418 : 140;
      const Gv = ns ? 0 : 10 + 62 * Math.pow(sev, 1.2), Ao = (x) => gy1 - 22 - 52 * Math.pow(Math.sin(Math.PI * x), 1.3), LVp = (x) => Ao(x) - Gv * Math.pow(Math.sin(Math.PI * x), 1.2);
      const ps = [], pl = []; for (let i = 0; i <= 50; i++) { const x = i / 50; ps.push([lerp(gx0, gx1, x), Ao(x)]); pl.push([lerp(gx0, gx1, x), LVp(x)]); }
      s += `<path d="M${gx0} ${gy0 - 4}V${gy1}H${gx1}" class="sk-eksen"/>`;
      s += S.t(gx0, gy0 - 10, 'Pressure in systole', { c: 'b k' }) + S.t(gx0 + 4, gy1 + 18, 'Ejection time →', { c: 'k m' });
      if (Gv > 0) s += yol(S, S.d(pl.concat(ps.slice().reverse())) + 'Z', { dolgu: 'crit-soft', fo: 0.8 });
      s += S.cizgi(ps, { renk: 'crit', w: 2.6 }) + S.cizgi(pl, { renk: 'clin', w: 2.6, kesik: Gv === 0 });
      s += hale(S.t(gx1 - 4, Ao(0.9) - 8, 'Aorta', { a: 'end', c: 'b k', renk: 'crit' }) + S.t(lerp(gx0, gx1, 0.16), LVp(0.16) - 8, 'Left ventricle', { c: 'b k', renk: 'clin' }));
      if (sis) { const x = cl(u / 0.38, 0, 1), X = lerp(gx0, gx1, x); s += S.cizgi([[X, gy0], [X, gy1]], { renk: 'muted', w: 1, kesik: true }); }
      if (krit) s += hale(S.t((gx0 + gx1) / 2, LVp(0.5) + Gv / 2 + 5, ef ? 'Gradient ↑, output unchanged' : '≈ 50 mm Hg', { a: 'middle', c: 'b k', renk: 'crit' }));
      // kategori ölçeği
      const by = dar ? 452 : 182, X = (v) => gx0 + ((v - 0.5) / 3) * (gx1 - gx0);
      s += S.kutu(X(0.5), by, X(0.7) - X(0.5), 12, { dolgu: 'crit', renk: 'crit', r: 2, w: 1 }) + S.kutu(X(0.7), by, X(2.5) - X(0.7), 12, { dolgu: 'warn-soft', renk: 'warn', r: 2, w: 1 }) + S.kutu(X(2.5), by, X(3.5) - X(2.5), 12, { dolgu: 'ok-soft', renk: 'ok', r: 2, w: 1 });
      s += S.t(X(0.5), by + 30, 'Critical 0.5–0.7', { c: 'k', renk: 'crit' }) + S.t(X(2.5), by + 30, '2.5', { a: 'middle', c: 'k m' }) + S.t(X(3.5), by + 30, '3.5 cm²', { a: 'end', c: 'k m' });
      s += S.cizgi([[X(a) - 7, by - 10], [X(a) + 7, by - 10], [X(a), by - 1]], { dolgu: 'ink', renk: 'ink', w: 1 }) + S.t(cl(X(a), gx0 + 26, gx1 - 26), by - 14, virg(a) + ' cm²', { a: 'middle', c: 'b k' });
      // kısa eksen görüntüsü
      const kx = dar ? 92 : 424, ky = dar ? 532 : 276;
      s += kisaEksen(S, kx, ky, 40, sis ? Math.max(0.12, su) : 0, a, sev);
      s += S.t(kx, ky + 66, 'Short axis', { a: 'middle', c: 'k m' });
      const rx = dar ? 272 : 548, ry = dar ? 500 : 238; let ri = 0;
      const roz = (txt, d, r) => { s += S.rozet(rx, ry + 34 * ri, txt, { dolgu: d, renk: r }); ri++; };
      if (ns) roz('Normal valve', 'ok-soft', 'ok');
      else { roz(dar ? 'Concentric' : 'Concentric hypertrophy', 'clin-soft', 'clin'); roz('LVEDV normal', 'clin-soft', 'clin'); }
      if (krit) roz(ef ? 'No rise in output on exertion' : 'Critical stenosis', 'crit-soft', 'crit');
      return s;
    },
    metin: (p) => p.a >= 2.5 ? 'Normal valve area is 2.5–3.5 cm². [[K7 s. 768]]'
      : p.a > 0.7 ? 'Because the stenosis develops slowly, concentric hypertrophy generates the required pressure gradient, reduces wall stress and maintains stroke volume for a time. [[K7 s. 768]] End-diastolic pressure rises early; end-diastolic volume stays normal until a late stage. [[K7 s. 768]]'
        : 'Critical stenosis: 0.5–0.7 cm². At rest, with normal output, the gradient is ≈ 50 mm Hg; output does not rise with exertion, and a further rise in the gradient does not increase stroke volume significantly. [[K7 s. 768]]'
  });

  /* ============ 2. Ameliyatta olay: monitör + dolum + oksijen dengesi ============ */
  const AO = [
    { d: 'af', ad: 'Rapid AF', olay: 'Atrial fibrillation with a rapid ventricular response', mek: 'Loss of a well-timed atrial systole + tachycardia: filling of the ventricle with reduced compliance is seriously impaired. [[K7 s. 768–769]]', yan: 'Immediate cardioversion. [[K7 s. 769]]', k: 1, kisa: 'Immediate cardioversion', kh: 'HR ↑ · irregular', kb: 'BP ↓', dol: [0.5, 0], egim: 13, tal: ['HR ↑', 'Hypertrophy'], sun: ['Short diastole', 'BP ↓'] },
    { d: 'br', ad: 'Bradycardia', olay: 'Bradycardia (< 50/min)', mek: 'Stroke volume is effectively fixed, so cardiac output depends on heart rate. [[K7 s. 769]]', yan: 'Poorly tolerated; target 60–90/min. [[K7 s. 769]]', k: 1, kisa: 'Poorly tolerated · target 60–90/min', kh: 'HR < 50', kb: 'BP ↓', dol: [0.74, 0.24], egim: 8, tal: ['Hypertrophy'], sun: ['Output ↓', 'BP ↓'] },
    { d: 'hp', ad: 'Induction hypotension', olay: 'Hypotension after induction', mek: 'Most general anaesthetics cause vasodilatation and hypotension; the supply–demand balance is precarious, and even mild hypotension is poorly tolerated. [[K7 s. 770]]', yan: 'Vasoconstrictor: vasopressin, phenylephrine, noradrenaline. Control the volatile agent concentration. [[K7 s. 770]]', k: 1, kisa: 'Vasoconstrictor', kh: 'HR 60–90', kb: 'BP ↓↓', dol: [0.64, 0.24], egim: 14, tal: ['Hypertrophy'], sun: ['Diastolic', 'BP ↓'] },
    { d: 'ta', ad: 'Tachycardia / hypertension', olay: 'Marked tachycardia or severe hypertension', mek: 'Can precipitate ischaemia. [[K7 s. 770]]', yan: 'Deepen anaesthesia at once or give a β-blocker. Moderate hypertension is usually tolerated. [[K7 s. 770]]', k: 1, kisa: 'Deepen anaesthesia or give a β-blocker', kh: 'HR ↑', kb: 'BP ↑↑', dol: [0.5, 0.2], egim: 16, tal: ['HR ↑', 'Afterload ↑'], sun: ['Short diastole'] },
    { d: 'sv', ad: 'Haemodynamically compromising SVT', olay: 'SVT compromising haemodynamics', mek: 'Tachycardia shortens filling time; a well-timed atrial contribution may also be lost. [[K7 s. 769]]', yan: 'Immediate synchronised cardioversion. [[K7 s. 770]]', k: 1, kisa: 'Synchronised cardioversion', kh: 'HR ↑↑', kb: 'BP ↓↓', dol: [0.4, 0], egim: 16, tal: ['HR ↑↑'], sun: ['Short diastole', 'BP ↓'] },
    { d: 've', ad: 'Ventricular ectopy', olay: 'Frequent ventricular ectopy', mek: 'Often reflects ischaemia and is poorly tolerated haemodynamically. [[K7 s. 770]]', yan: 'Treat the ectopy and look for ischaemia. Baseline ST–T abnormalities make the ECG difficult to interpret. TOE is useful. [[K7 s. 769–770]]', k: 0, kisa: 'Treat · look for ischaemia', kh: 'Frequent PVCs', kb: 'Pulse ↓ with ectopy', dol: [0.62, 0.24], egim: 10, tal: ['Ischaemia'], sun: ['Stroke volume ↓'] },
    { d: 'sp', ad: 'Spinal / epidural plan', olay: 'Spinal or epidural plan (mild to moderate stenosis)', mek: 'Hypotension develops easily when preload and/or afterload fall. [[K7 s. 770]]', yan: 'Great care; vasoconstrictor ready. An epidural may be preferred to a single-shot spinal (slow onset); in theory, a continuous spinal catheter. [[K7 s. 770]]', k: 0, kisa: 'Vasoconstrictor ready · epidural', kh: 'HR 60–90', kb: 'BP progressively ↓', dol: [0.48, 0.22], egim: 9, tal: ['Hypertrophy'], sun: ['Preload/afterload ↓'] }
  ];
  const RIT = {
    af: { rr: [0.42, 0.55, 0.36, 0.61, 0.47, 0.39, 0.58, 0.44, 0.5, 0.4, 0.62, 0.46], p: false, f: true, pmin: 20, A: 30 },
    br: { rr: [1.42], p: true, pmin: 16, A: 46 },
    hp: { rr: [0.8], p: true, pmin: 10, A: 30 },
    ta: { rr: [0.5], p: true, pmin: 34, A: 40 },
    sv: { rr: [0.36], p: false, pmin: 14, A: 16 },
    ve: { rr: [0.8, 0.8, 0.46, 1.14], v: [0, 0, 1, 0], p: true, pmin: 22, A: 42 },
    sp: { rr: [0.8], p: true, pmin: 22, A: 42, dus: true }
  };
  const W6 = 6;
  const vurular = (r) => { const b = []; let tt = -2, i = 0; while (tt < W6 + 1) { const rr = r.rr[i % r.rr.length]; b.push({ t: tt, rr, v: r.v ? r.v[i % r.v.length] : 0 }); tt += rr; i++; } return b; };
  const ekgG = (tt, B, r) => {
    let a = r.f ? 0.045 * Math.sin(2 * Math.PI * 6.3 * tt) + 0.03 * Math.sin(2 * Math.PI * 8.9 * tt + 1) : 0;
    B.forEach((b) => {
      const d = tt - b.t; if (d < -0.25 || d > 0.7) return;
      if (b.v) { a += 0.8 * G(d, 0.04, 0.03) - 0.45 * G(d, 0.12, 0.032) - 0.3 * G(d, 0.34, 0.06); return; }
      if (r.p) a += 0.15 * G(d, -0.16, 0.022);
      const tw = Math.min(0.27, 0.5 * b.rr);
      a += -0.1 * G(d, -0.022, 0.007) + G(d, 0, 0.011) - 0.26 * G(d, 0.024, 0.009) + 0.24 * G(d, tw, 0.04);
    });
    return a;
  };
  const artG = (tt, B, r) => {
    let pr = r.pmin;
    B.forEach((b, i) => {
      const d = tt - b.t - 0.06; if (d < 0 || d > 2.5) return;
      const prev = i ? B[i - 1].rr : b.rr, fill = Math.pow(cl((prev - 0.2) / 0.5, 0.25, 1), 0.7);
      const A = r.A * (b.v ? 0.25 : fill * (r.p ? 1 : 0.8)) * (r.dus ? 1 - 0.45 * cl(b.t / W6, 0, 1) : 1);
      pr += (A * ((1 - Math.exp(-d / 0.04)) * Math.exp(-d / 0.5) - 0.06 * G(d, 0.32, 0.014))) / 0.752;
    });
    return pr;
  };
  VIZ.kl03f_asolay = (el) => SEKIL.sahne(el, {
    vb: [640, 340], vbDar: [380, 520], hareket: true, sure: W6, baslik: 'An intraoperative event in aortic stenosis: monitor, filling and oxygen balance',
    secenek: { id: 'olay', ad: 'Event', liste: AO.map((o) => ({ d: o.d, ad: o.ad })) },
    ciz: (S, t, p) => {
      const o = AO.find((z) => z.d === p.olay), r = RIT[o.d], B = vurular(r), dar = S.dar;
      const mx0 = dar ? 14 : 18, mx1 = dar ? 366 : 398, my0 = 8, my1 = dar ? 250 : 256;
      let s = S.kutu(mx0 - 8, my0, mx1 - mx0 + 16, my1 - my0, { dolgu: 'paper', renk: 'line', r: 12, w: 2.2 });
      const yE = my0 + 78, yA = my1 - 18, hE = 48;
      for (let k = 1; k < 12; k++) { const x = lerp(mx0, mx1, k / 12); s += `<line x1="${f1(x)}" x2="${f1(x)}" y1="${my0 + 26}" y2="${my1 - 8}" class="sk-izgara" style="opacity:.35"/>`; }
      s += S.cizgi([[mx0, yE + 34], [mx1, yE + 34]], { renk: 'line', w: 1 });
      const ts = t % W6, X = (tt) => lerp(mx0, mx1, tt / W6), seg = (fn, y, h) => {
        let a = [], b = [];
        for (let i = 0; i <= 420; i++) { const tt = (i / 420) * W6, pt = [X(tt), y - fn(tt) * h]; if (tt < ts) a.push(pt); else if (tt > ts + 0.22) b.push(pt); }
        return [a, b];
      };
      const [e1, e2] = seg((tt) => ekgG(tt, B, r), yE, hE), [a1, a2] = seg((tt) => artG(tt, B, r) / 100, yA, 100);
      [e1, e2].forEach((q) => { if (q.length > 1) s += S.cizgi(q, { renk: 'ok', w: 1.9 }); });
      [a1, a2].forEach((q) => { if (q.length > 1) s += S.cizgi(q, { renk: 'crit', w: 2.1 }); });
      s += S.t(mx0 + 2, my0 + 20, 'ECG lead II', { c: 'b k', renk: 'ok' }) + S.t(mx0 + 2, yE + 56, 'Arterial pressure', { c: 'b k', renk: 'crit' });
      s += S.t(mx1, my0 + 20, o.kh, { a: 'end', c: 'b k', renk: 'ok' }) + S.t(mx1, yE + 56, o.kb, { a: 'end', c: 'b k', renk: 'crit' });
      // sol ventrikül dolumu: pasif + atriyal katkı
      const cx0 = dar ? 26 : 430, cy0 = dar ? 290 : 30, cs = dar ? 0.62 : 0.66, cu = (q) => [cx0 + (q[0] - 76) * cs, cy0 + (q[1] - 116) * cs];
      const kont = puruz(LVK.map(cu), true), alt = cy0 + 156 * cs, H = 156 * cs, [pf, af] = o.dol;
      s += `<defs><clipPath id="kl03f-dolum"><path d="${kont}"/></clipPath></defs>`;
      s += yol(S, puruz(olc(LVK, 135, 190, 1.16, 1.1).map(cu), true), { dolgu: 'crit', fo: 0.35, renk: 'crit', w: 1.4 }) + yol(S, kont, { dolgu: 'paper', fo: 1 });
      s += `<g clip-path="url(#kl03f-dolum)"><rect x="${f1(cx0 - 5)}" y="${f1(alt - pf * H)}" width="${f1(130 * cs)}" height="${f1(pf * H)}" style="fill:${S.renk('basic-soft')}"/>`;
      if (af > 0) s += `<rect x="${f1(cx0 - 5)}" y="${f1(alt - (pf + af) * H)}" width="${f1(130 * cs)}" height="${f1(af * H)}" style="fill:${S.renk('accent-soft')}"/>`;
      s += '</g>' + yol(S, kont, { renk: 'crit', w: 1.3 });
      const lx = cx0 + 128 * cs;
      s += S.t(cx0 + 52 * cs, cy0 - 10 * cs - 4, 'Diastolic filling', { a: 'middle', c: 'b k' });
      s += S.t(lx, alt - (pf * H) / 2 + 4, 'Passive', { c: 'k', renk: 'basic' });
      s += af > 0 ? S.t(lx, alt - pf * H - (af * H) / 2 + 4, 'Atrial', { c: 'b k', renk: 'accent' }) : S.t(lx, alt - pf * H - 6, ['Atrial', 'contribution absent'], { c: 'b k', renk: 'crit', lh: 15 });
      // oksijen talep–sunum terazisi
      const bx = dar ? 262 : 530, by = dar ? 318 : 200, bl = dar ? 56 : 82, an = (o.egim * Math.PI) / 180;
      const L = [bx - bl * Math.cos(an), by + bl * Math.sin(an)], R = [bx + bl * Math.cos(an), by - bl * Math.sin(an)];
      s += S.t(bx, by - (dar ? 38 : 44), 'O₂ demand–supply', { a: 'middle', c: 'b k' });
      s += yol(S, `M${bx} ${by}L${bx - 12} ${by + 64}L${bx + 12} ${by + 64}Z`, { dolgu: 'line', renk: 'muted', w: 1.2 });
      s += S.cizgi([L, R], { renk: 'ink', w: 4 }) + S.daire(bx, by, 5, { dolgu: 'ink', renk: 'ink' });
      [[L, o.tal, 'crit', 'Demand'], [R, o.sun, 'basic', 'Supply']].forEach(([q, txt, rk, ad]) => {
        s += S.cizgi([q, [q[0] - 20, q[1] + 26]], { renk: 'muted', w: 1 }) + S.cizgi([q, [q[0] + 20, q[1] + 26]], { renk: 'muted', w: 1 });
        s += yol(S, `M${f1(q[0] - 26)} ${f1(q[1] + 26)}Q${f1(q[0])} ${f1(q[1] + 44)} ${f1(q[0] + 26)} ${f1(q[1] + 26)}Z`, { dolgu: rk + '-soft', renk: rk, w: 1.4 });
        s += S.t(q[0], q[1] + 60, ad, { a: 'middle', c: 'b k', renk: rk }) + S.t(q[0], q[1] + 77, txt, { a: 'middle', c: 'k', lh: 15 });
      });
      // yanıt
      const ry = dar ? 470 : 296, rx = dar ? 190 : 208, txt = 'Response: ' + o.kisa;
      s += S.rozet(rx, ry, txt, { dolgu: o.k ? 'crit-soft' : 'warn-soft', renk: o.k ? 'crit' : 'warn' });
      s += S.t(rx, ry + 30, 'Target: sinus rhythm · HR 60–90/min · SVR and volume preserved', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => { const o = AO.find((z) => z.d === p.olay); return `<b>${o.olay}.</b> ${o.mek} ${o.yan}`; }
  });

  /* ============ 3. Aort yetersizliği: geri akım, kronik ve akut ventrikül ============ */
  VIZ.kl03f_arhacim = (el) => SEKIL.sahne(el, {
    vb: [640, 350], vbDar: [380, 610], hareket: true, sure: 60, baslik: 'Chronic and acute backflow in aortic regurgitation',
    secenek: { id: 'tip', ad: 'Type', liste: [{ d: 'kr', ad: 'Chronic' }, { d: 'ak', ad: 'Acute' }] },
    param: [{ id: 'rf', ad: 'Regurgitant volume (% of stroke volume)', min: 0, max: 80, adim: 5, deger: 30, birim: '%' }],
    ciz: (S, t, p) => {
      const kr = p.tip === 'kr', rf = p.rf, dar = S.dar, u = t % 1, sis = u < 0.36, su = sis ? Math.sin((Math.PI * u) / 0.36) : 0;
      const kav = kr ? 1 + 0.0045 * rf : 1, th = kr ? 8 + 0.04 * rf : 7, kas = sis ? 1 - 0.14 * su : 1;
      const mit = sis ? 0 : (!kr && rf > 0 && u > 0.62) ? 0 : u < 0.7 ? Math.sin((Math.PI * (u - 0.36)) / 0.34) : 0.5 * Math.sin((Math.PI * (u - 0.7)) / 0.3);
      const hx = dar ? 30 : 4, hy = dar ? 2 : 4, hs = dar ? 0.92 : 0.94, k = kav * kas;
      const kon = !kr && rf > 0;
      let s = solKalp(S, { x: hx, y: hy, s: hs, kav, kas, th, ac: sis ? su : 0, kacak: rf > 0 ? 2 + rf * 0.08 : 0, mit, laDolgu: kon ? 'crit-soft' : 'paper' });
      if (sis) s += S.akis(icYol(FWD, k, hx, hy, hs), t, { renk: 'accent', n: 6, hiz: 1.3, r: 3 * hs });
      else {
        if (rf > 0) {
          const rg = icYol(REG, k, hx, hy, hs), w = (3 + rf * 0.16) * hs;
          s += yol(S, puruz(rg), { renk: 'crit', w: w + 4, op: 0.22 }) + S.akis(rg, t, { renk: 'crit', n: Math.round(2 + rf / 12), hiz: 1.4, r: 2.6 * hs });
        }
        if (mit > 0.05) s += S.akis(icYol(MIN, k, hx, hy, hs), t, { renk: 'basic', n: 3, hiz: 0.9, r: 2.4 * hs });
      }
      if (kon) [[[296, 60], [246, 76]], [[298, 114], [249, 104]]].forEach((v) => { s += S.akis(v.map((q) => [hx + q[0] * hs, hy + q[1] * hs]), t, { renk: 'crit', n: 2, hiz: 0.7, r: 3 }); });
      const P = (x, y) => [hx + x * hs, hy + y * hs], lv = P(124, 200 + 40 * (kav - 1) * 2), la = P(214, 98), ao = P(160, 24);
      s += hale(S.t(lv[0], lv[1], ['Left ventricle', kr ? (rf >= 20 ? 'dilated' : '') : 'normal size'], { a: 'middle', c: 'b k' }) + S.t(la[0], la[1], kon ? ['LA', 'pressure ↑'] : ['Left', 'atrium'], { a: 'middle', c: 'k', renk: kon ? 'crit' : 'ink' }) + S.t(ao[0], ao[1], 'Aorta', { c: 'b k' }));
      if (!kr && rf > 0) { const q = P(200, 150); s += hale(S.t(q[0], q[1], ['Mitral valve often', 'closes early'], { c: 'k', renk: 'crit', lh: 15 })); }
      s += S.rozet(dar ? 300 : 70, dar ? 20 : 22, sis ? 'Systole' : 'Diastole', { dolgu: sis ? 'accent-soft' : 'crit-soft', renk: sis ? 'accent' : 'crit' });
      // total atım hacmi = efektif + regürjitan
      const px = dar ? 20 : 340, W = dar ? 340 : 280, P0 = dar ? 342 : 30;
      s += S.t(px, P0, 'Total stroke volume', { c: 'b k' });
      const we = (W * (100 - rf)) / 100, wr = (W * rf) / 100;
      s += S.kutu(px, P0 + 10, we, 28, { dolgu: 'ok-soft', renk: 'ok', r: 3, yazi: we > 44 ? (100 - rf) + '%' : '', yc: 'b k' });
      if (rf > 0) s += S.kutu(px + we, P0 + 10, wr, 28, { dolgu: 'crit-soft', renk: 'crit', r: 3, yazi: wr > 34 ? rf + '%' : '', yc: 'b k' });
      s += S.t(px, P0 + 58, 'Effective forward', { c: 'k', renk: 'ok' }) + S.t(px + W, P0 + 58, 'Regurgitant', { a: 'end', c: 'k', renk: 'crit' });
      if (kr) {
        s += S.rozet(px + W / 2, P0 + 92, 'LVEDP normal / mildly ↑', { dolgu: 'ok-soft', renk: 'ok' });
        s += S.t(px, P0 + 134, 'Symptoms (chronic)', { c: 'b k' });
        const q = (v) => px + (v / 80) * W;
        s += S.kutu(q(0), P0 + 146, q(40) - q(0), 22, { dolgu: 'ok-soft', renk: 'ok', r: 2, w: 1, yazi: 'None / few', yc: 'b k' });
        s += S.kutu(q(40), P0 + 146, q(60) - q(40), 22, { dolgu: 'warn-soft', renk: 'warn', r: 2, w: 1 });
        s += S.kutu(q(60), P0 + 146, q(80) - q(60), 22, { dolgu: 'crit-soft', renk: 'crit', r: 2, w: 1, yazi: 'Severe', yc: 'b k' });
        s += S.cizgi([[q(rf) - 7, P0 + 135], [q(rf) + 7, P0 + 135], [q(rf), P0 + 145]], { dolgu: 'ink', renk: 'ink', w: 1 });
        s += S.t(q(40), P0 + 188, '40%', { a: 'middle', c: 'k m' }) + S.t(q(60), P0 + 188, '60%', { a: 'middle', c: 'k m' });
      } else {
        s += S.rozet(px + W / 2, P0 + 92, 'LVEDP abruptly ↑', { dolgu: 'crit-soft', renk: 'crit' });
        s += S.rozet(px + W / 2, P0 + 126, 'Pulmonary venous congestion', { dolgu: 'crit-soft', renk: 'crit' });
        s += S.rozet(px + W / 2, P0 + 160, 'Sudden pulmonary oedema + hypotension', { dolgu: 'crit-soft', renk: 'crit' });
      }
      const nt = 'Bradycardia (long diastole) and a rise in diastolic arterial pressure increase backflow.';
      s += S.t(px, dar ? 572 : 268, wrap(nt, dar ? 40 : 38), { c: 'k m' });
      return s;
    },
    metin: (p) => p.tip === 'kr'
      ? 'Each increase in regurgitant volume is matched by an increase in end-diastolic volume; effective stroke volume is maintained. Because compliance initially increases, LVEDP is normal or slightly raised. [[K7 s. 771]] Symptoms are absent or minimal when regurgitant volume is below 40% of stroke volume and become severe when it exceeds 60%. [[K7 s. 772]] Bradycardia and a rise in diastolic arterial pressure increase backflow. [[K7 s. 771]]'
      : 'The normal-sized ventricle cannot accommodate the large regurgitant volume; effective stroke volume falls rapidly, and the abrupt rise in LVEDP causes acute pulmonary venous congestion. Clinical presentation: sudden pulmonary oedema and hypotension. [[K7 s. 772]] In acute regurgitation the mitral valve often closes early. [[K7 s. 773]] Bradycardia and a rise in diastolic arterial pressure increase backflow. [[K7 s. 771]]'
  });

  /* ============ 4. Arter basınç dalgası ve aortada diyastolik ters akım ============ */
  const DAL = {
    n: { dia: 0.4, sys: 0.78, tau: 0.95, notch: 0.07, ters: 0 },
    o: { dia: 0.24, sys: 0.88, tau: 0.42, notch: 0.025, ters: 0.38 },
    a: { dia: 0.1, sys: 0.96, tau: 0.3, notch: 0, ters: 1 },
    b: { dia: 0.16, sys: 0.9, tau: 0.38, notch: 0, ters: 0.62, bis: true }
  };
  const artDalga = (d, w) => {
    const q = DAL[w], up = d < 0.1 ? Math.pow(Math.sin((Math.PI / 2) * (d / 0.1)), 1.3) : Math.exp(-(d - 0.1) / q.tau);
    let v = q.dia + (q.sys - q.dia) * up;
    if (q.notch) v += -q.notch * G(d, 0.33, 0.012) + q.notch * 0.8 * G(d, 0.37, 0.03);
    if (q.bis) v += -0.2 * G(d, 0.15, 0.022) + 0.05 * G(d, 0.23, 0.03);
    const bit = q.dia + (q.sys - q.dia) * Math.exp(-0.9 / q.tau);
    return v - (bit - q.dia) * cl(d / 1, 0, 1);
  };
  const AOC = [[112, 286], [126, 252], [148, 222], [182, 204], [218, 208], [244, 232], [260, 268], [288, 298], [360, 306], [460, 306], [584, 306]];
  VIZ.kl03f_arbasinc = (el) => SEKIL.sahne(el, {
    vb: [640, 360], vbDar: [380, 560], hareket: true, sure: 60, baslik: 'Arterial pressure waveform and diastolic reversed flow in the aorta',
    secenek: { id: 'dalga', ad: 'Waveform', liste: [{ d: 'n', ad: 'Normal' }, { d: 'o', ad: 'Moderate regurgitation' }, { d: 'a', ad: 'Severe regurgitation' }, { d: 'b', ad: 'Pulsus bisferiens' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, w = p.dalga, q = DAL[w], u = t % 1, sis = u < 0.33;
      const px0 = dar ? 44 : 64, px1 = dar ? 368 : 624, py0 = 14, py1 = dar ? 190 : 172, Y = (v) => py1 - 8 - (py1 - py0 - 22) * v;
      let s = '';
      for (let k = 0; k <= 4; k++) { const yy = lerp(py0 + 8, py1 - 8, k / 4); s += `<line x1="${px0}" x2="${px1}" y1="${f1(yy)}" y2="${f1(yy)}" class="sk-izgara" style="opacity:.5"/>`; }
      s += `<path d="M${px0} ${py0}V${py1}H${px1}" class="sk-eksen"/>`;
      s += S.t(dar ? 16 : 26, (py0 + py1) / 2, 'Arterial pressure', { a: 'middle', c: 'k m', r: -90 }) + S.t(px1, py1 + 18, '3 beats →', { a: 'end', c: 'k m' });
      const ts = (t % 3) / 3, A = [], Bq = [];
      for (let i = 0; i <= 300; i++) { const x = i / 300, d = (x * 3) % 1, pt = [lerp(px0, px1, x), Y(artDalga(d, w))]; if (x < ts) A.push(pt); else if (x > ts + 0.03) Bq.push(pt); }
      [A, Bq].forEach((z) => { if (z.length > 1) s += S.cizgi(z, { renk: w === 'n' ? 'accent' : 'crit', w: 2.8 }); });
      if (w !== 'n') {
        const ys = Y(q.sys), yd = Y(q.dia), xa = px1 - 10;
        s += S.cizgi([[px0, ys], [px1, ys]], { renk: 'muted', w: 1, kesik: true }) + S.cizgi([[px0, yd], [px1, yd]], { renk: 'muted', w: 1, kesik: true });
        s += S.ok([[xa, ys + 2], [xa, yd - 2]], { renk: 'ink', w: 2, cift: true });
        s += hale(S.t(xa - 8, (ys + yd) / 2 + 5, dar ? 'Pulse pressure' : 'Wide pulse pressure', { a: 'end', c: 'b k' }));
        s += hale(S.t(px0 + 6, yd - 8, 'Low diastolic pressure', { c: 'k' }));
        if (q.bis) { const x1 = lerp(px0, px1, 0.1 / 3), x2 = lerp(px0, px1, 0.23 / 3); s += S.daire(x1, Y(artDalga(0.1, w)) - 10, 9, { dolgu: 'none', renk: 'clin', w: 1.6 }) + S.daire(x2, Y(artDalga(0.23, w)) - 10, 9, { dolgu: 'none', renk: 'clin', w: 1.6 }) + hale(S.t(x2 + 16, Y(artDalga(0.23, w)) - 6, 'Two systolic peaks', { c: 'b k', renk: 'clin' })); }
      } else s += hale(S.t(lerp(px0, px1, 0.36 / 3) + 8, Y(artDalga(0.33, w)) - 10, 'Dicrotic notch', { c: 'k m' }));
      // aorta: asendan → arkus → inen → abdominal
      const T = dar ? (pt) => [6 + (pt[0] - 40) * 0.63, 210 + (pt[1] - 190) * 1.25] : (pt) => [pt[0], pt[1] + 18];
      const C = AOC.map(T), sw = dar ? 18 : 22;
      const LVs = [[110, 282], [120, 300], [108, 330], [82, 350], [62, 340], [62, 306], [84, 284]].map(T);
      s += yol(S, puruz(LVs, true), { dolgu: 'crit', fo: 0.35, renk: 'crit', w: 1.6 });
      [[178, 204, 168, 176], [196, 202, 194, 172], [214, 206, 222, 178], [432, 306, 432, 330], [470, 306, 470, 330]].forEach(([x1, y1, x2, y2]) => { s += boru(S, [T([x1, y1]), T([x2, y2])], 'crit', dar ? 8 : 10); });
      const bif = [T([576, 306]), T([608, 290])], bif2 = [T([576, 306]), T([608, 322])];
      s += boru(S, bif, 'crit', dar ? 11 : 14) + boru(S, bif2, 'crit', dar ? 11 : 14);
      s += boru(S, C, 'crit', sw);
      // kapak
      const v0 = C[0]; s += S.cizgi([[v0[0] - 10, v0[1] + 3], [v0[0] + 9, v0[1] - 4]], { renk: 'ink', w: 3 });
      // Doppler örnekleme yerleri
      const kap = [{ u: 0.5, ad: dar ? 'Descending' : 'Descending thoracic' }, { u: 0.84, ad: 'Abdominal' }];
      kap.forEach((g) => {
        const c = S.boyunca(C, g.u), var_ = q.ters >= g.u;
        const c0 = S.boyunca(C, g.u - 0.01), c2 = S.boyunca(C, g.u + 0.01), tl = Math.hypot(c2[0] - c0[0], c2[1] - c0[1]) || 1, tx = (c2[0] - c0[0]) / tl, ty = (c2[1] - c0[1]) / tl, nx = -ty, ny = tx, e = sw / 2 + 5;
        [-6, 6].forEach((o) => { s += S.cizgi([[c[0] + tx * o - nx * e, c[1] + ty * o - ny * e], [c[0] + tx * o + nx * e, c[1] + ty * o + ny * e]], { renk: 'ink', w: 1.6 }); });
        s += S.rozet(c[0] + (dar ? 10 : 0), c[1] + sw / 2 + (dar ? 22 : 24), (var_ ? 'Reversed flow +' : 'Reversed flow −'), { dolgu: var_ ? 'crit-soft' : 'paper', renk: var_ ? 'crit' : 'line' });
        s += S.t(c[0] + (Math.abs(ny) > 0.6 ? 0 : sw), c[1] - sw / 2 - 12, g.ad, { a: Math.abs(ny) > 0.6 ? 'middle' : 'start', c: 'k m' });
      });
      const lvl = T([72, 360]); s += S.t(lvl[0], lvl[1], 'LV', { a: 'middle', c: 'b k' });
      const asl = T([104, 222]), ark = T([196, 168]); s += S.t(asl[0], asl[1], 'Ascending', { a: 'middle', c: 'k m' }) + S.t(ark[0], ark[1] - 4, 'Arch', { a: 'middle', c: 'k m' });
      // akım parçacıkları
      if (sis) s += S.akis(C, t, { renk: 'accent', n: 9, hiz: 1.1, r: dar ? 3 : 3.6 });
      else if (q.ters > 0) { const k = Math.max(2, Math.round(q.ters * C.length)), part = []; for (let i = 0; i <= 20; i++) part.push(S.boyunca(C, (i / 20) * q.ters)); s += S.akis(part, t, { renk: 'crit', n: Math.round(3 + 6 * q.ters), hiz: 1.2, r: dar ? 3 : 3.6, ters: true }) + yol(S, puruz(part.filter((_, i) => i % 2 === 0)), { renk: 'crit', w: 3, op: 0.35, kesik: true }) + ''; }
      s += S.rozet(dar ? 300 : 560, dar ? 236 : 206, sis ? 'Systole' : 'Diastole', { dolgu: sis ? 'accent-soft' : 'crit-soft', renk: sis ? 'accent' : 'crit' });
      return s;
    },
    metin: (p) => p.dalga === 'n' ? 'Normal arterial waveform for comparison; compare the pulse pressure width and the dicrotic notch with the other selections.'
      : p.dalga === 'b' ? 'May be seen in moderate to severe regurgitation; attributed to rapid ejection of a large stroke volume. [[K7 s. 773]] Colour-flow Doppler TOE quantifies severity and guides treatment. [[K7 s. 773]]'
        : 'In aortic regurgitation the pulse pressure is typically very wide. [[K7 s. 773]] As regurgitation worsens, diastolic reversed flow in the aorta is detected further distally. [[K7 s. 774]] In the acute form, because the mitral valve closes early, the wedge pressure may overestimate LVEDP. [[K7 s. 773]]'
  });

  /* ============ 5. Triküspit yetersizliği zinciri: dört odacık + akciğer + karaciğer + CVP ============ */
  const K = {
    svc: 'M54 46 L53 -4 L80 -4 L82 42 Z',
    aort: 'M104 40 C100 10 118 -6 140 -4 C162 -2 172 12 170 30 L156 32 C156 20 150 12 140 12 C126 12 120 24 122 42 Z',
    dis: 'M40 70 C30 30 80 18 100 28 C120 16 172 24 168 70 C176 120 150 190 118 232 C108 241 96 237 88 226 C50 180 28 120 40 70 Z',
    disD: 'M30 70 C22 26 80 16 100 28 C120 16 172 24 168 70 C176 120 150 190 118 236 C108 245 94 242 84 232 C40 186 18 120 30 70 Z',
    ra: 'M50 50 C56 36 86 34 94 46 C97 62 96 80 92 94 C80 98 60 98 50 92 C44 78 44 62 50 50 Z',
    raD: 'M42 50 C50 30 88 30 95 46 C98 62 97 80 94 95 C80 99 54 99 42 92 C36 78 36 62 42 50 Z',
    la: 'M108 46 C118 34 150 36 158 52 C162 66 162 82 156 94 C142 98 120 98 110 94 C106 78 106 60 108 46 Z',
    rv: 'M50 110 C64 104 86 104 96 110 C98 150 100 186 103 212 C80 190 58 152 50 110 Z',
    rvD: 'M38 110 C56 102 90 102 101 108 C103 150 105 196 106 230 C74 214 36 170 38 110 Z',
    lv: 'M112 110 C126 104 146 104 156 110 C158 142 146 180 116 213 C112 180 110 148 112 110 Z'
  };
  const AKC = [[60, 0], [76, 30], [82, 92], [80, 160], [70, 198], [30, 194], [6, 176], [0, 118], [10, 50], [34, 8]];
  const KCG = [[0, 22], [40, 4], [112, 0], [152, 12], [142, 42], [92, 70], [30, 78], [4, 60]];
  const CV = {
    n: [[0, 0.3], [0.1, 0.72], [0.2, 0.4], [0.27, 0.5], [0.38, 0.2], [0.58, 0.62], [0.76, 0.22], [1, 0.3]],
    ty: [[0, 0.35], [0.1, 0.5], [0.3, 0.58], [0.5, 0.92], [0.68, 0.9], [0.8, 0.3], [1, 0.35]]
  };
  const TRA = [
    ['Left ventricular failure', 'Chronic left ventricular failure continuously raises pulmonary vascular pressures. [[K7 s. 774]]'],
    ['Right ventricle dilates', 'Persistently raised afterload progressively dilates the thin-walled right ventricle. The dilated right ventricle becomes globular, extends to the apex and flattens the septum; left heart function may be impaired. [[K7 s. 775]]'],
    ['Annulus dilates, valve leaks', 'Excessive dilatation of the annulus causes regurgitation; the increase in end-diastolic volume maintains effective forward flow. [[K7 s. 775]] Other causes: infective endocarditis, rheumatic fever, carcinoid, chest trauma, Ebstein anomaly. [[K7 s. 774]]'],
    ['Sudden rise in afterload', 'An acute rise in pulmonary artery pressure increases backflow and raises the CVP; a sudden rise in afterload reduces right ventricular output and left ventricular preload and may precipitate hypotension. [[K7 s. 775]] Hypoxia, acidosis, PEEP and a high mean airway pressure are avoided. [[K7 s. 775–776]]'],
    ['Central venous pressure waveform', 'Because the RA and vena cava are compliant, the mean pressure is usually only mildly raised. [[K7 s. 775]] The x descent is lost and a prominent cv wave is seen; a rising CVP indicates worsening right ventricular dysfunction. Thermodilution overestimates cardiac output. [[K7 s. 776]]'],
    ['Liver and shunt', 'Chronic venous hypertension causes passive congestion and progressive dysfunction of the liver; coagulopathy is excluded before a regional technique. [[K7 s. 775–776]] In severe right ventricular failure, a right-to-left shunt through a patent foramen ovale can cause marked hypoxaemia. [[K7 s. 775]]']
  ];
  VIZ.kl03f_trzincir = (el) => SEKIL.adim(el, {
    vb: [640, 360], vbDar: [380, 640], hareket: true, baslik: 'From left heart failure to tricuspid regurgitation and central venous pressure',
    adimlar: TRA.map((a) => ({ ad: a[0], metin: a[1] })),
    ortak: (S, i, t) => {
      const st = i + 1, dar = S.dar, u = t % 1, sis = u < 0.4, su = sis ? Math.sin((Math.PI * u) / 0.4) : 0;
      const hs = dar ? 0.86 : 1, hx = dar ? 128 : 150, hy = dar ? 42 : 52, P = (x, y) => [hx + x * hs, hy + y * hs];
      const tr = st >= 3, gen = st >= 2;
      let s = '';
      // akciğerler
      const akc = (ox, ayna, dolgu) => { const q = AKC.map(([x, y]) => P(ox + (ayna ? 82 - x : x), y + 8)); return yol(S, puruz(q, true), { dolgu, fo: 0.8, renk: dolgu === 'crit-soft' ? 'crit' : 'basic', w: 1.4 }); };
      const kon = st === 1 || st === 4;
      s += akc(-92, true, kon ? 'crit-soft' : 'basic-soft') + akc(204, false, kon ? 'crit-soft' : 'basic-soft');
      // karaciğer + IVC
      const kc = KCG.map(([x, y]) => P(x - 130, y + 214));
      s += yol(S, puruz(kc, true), { dolgu: st === 6 ? 'warn-soft' : 'clin-soft', renk: st === 6 ? 'warn' : 'clin', w: st === 6 ? 2.6 : 1.4 });
      s += boru(S, [P(48, 88), P(28, 110), P(8, 160), P(-6, 216)], 'basic', 12 * hs);
      // kalp
      const g = `<g transform="translate(${f1(hx)} ${f1(hy)}) scale(${hs})">`;
      let h = yol(S, K.svc, { dolgu: 'basic-soft', renk: 'basic' }) + yol(S, K.aort, { dolgu: 'crit-soft', renk: 'crit' });
      h += yol(S, gen ? K.disD : K.dis, { dolgu: 'crit', fo: 0.36, renk: 'crit', w: 1.8 });
      h += yol(S, st >= 5 || st === 3 ? K.raD : K.ra, { dolgu: st === 5 ? 'warn-soft' : 'paper', fo: 0.92, renk: 'crit', w: 1.1 }) + yol(S, K.la, { dolgu: st === 1 ? 'crit-soft' : 'paper', fo: 0.92, renk: 'crit', w: 1.1 });
      h += yol(S, gen ? K.rvD : K.rv, { dolgu: gen && st <= 4 ? 'warn-soft' : 'paper', fo: 0.92, renk: 'crit', w: 1.1 });
      const lk = st === 1 ? 1.08 : st === 4 ? 0.86 : 1;
      h += `<g transform="translate(134 160) scale(${lk}) translate(-134 -160)">` + yol(S, K.lv, { dolgu: st === 1 ? 'clin-soft' : 'paper', fo: 0.92, renk: st === 1 ? 'clin' : 'crit', w: st === 1 ? 2 : 1.1 }) + '</g>';
      // mitral (sabit) ve triküspit (genişleyen anulus, sistolde açık kalan aralık)
      h += yol(S, 'M112 101 L124 112 M156 101 L144 112', { renk: 'muted', w: 2 });
      const a1 = tr ? [42, 101] : [50, 101], a2 = tr ? [100, 101] : [94, 101], md = (a1[0] + a2[0]) / 2;
      const kap = sis ? (tr ? 6 : 0) : 14;
      h += yaprak(S, a1, [md - 1 - kap, 112 + (sis ? 0 : 14)], [2, 3], 2.6, tr ? 'crit' : 'ink') + yaprak(S, a2, [md + 1 + kap, 112 + (sis ? 0 : 14)], [-2, 3], 2.6, tr ? 'crit' : 'ink');
      if (tr && sis) {
        const w = 8 + 10 * su;
        h += yol(S, `M${md - 5} 110 Q${md - w - 6} 76 ${md - w / 2} 52 Q${md} 44 ${md + w / 2} 52 Q${md + w + 6} 76 ${md + 5} 110 Z`, { dolgu: 'crit', fo: 0.3 });
        h += S.akis([[md, 150], [md, 112], [md - 4, 80], [md + 2, 52]], t, { renk: 'crit', n: 4, hiz: 1.6, r: 2.8 });
      }
      if (st === 6) h += S.ok([[86, 70], [114, 70]], { renk: 'crit', w: 3.4 });
      s += g + h + '</g>';
      // pulmoner arter ve pulmoner venler
      const pa = [P(98, 106), P(99, 60), P(106, 22), P(130, -6), P(176, -10), P(214, 22)];
      s += hale(boru(S, pa, 'basic', (st === 4 ? 15 : 11) * hs).replace(/basic/g, st === 4 || st === 1 ? 'crit' : 'basic'));
      s += boru(S, [P(214, 72), P(186, 64), P(160, 58)], 'crit', 9 * hs);
      if (st === 1) s += S.akis([P(160, 58), P(186, 64), P(214, 72)], t, { renk: 'crit', n: 2, hiz: 0.6, r: 3 });
      // etiketler
      const L = (x, y, tx, o = {}) => { const q = P(x, y); return hale(S.t(q[0], q[1], tx, { a: 'middle', c: 'b k', ...o })); };
      s += L(72, 74, 'RA') + L(132, 74, 'LA') + L(gen ? 72 : 74, 162, 'RV') + L(134, 162, 'LV');
      s += L(-50, 108, 'Lung', { c: 'k m' }) + L(246, 120, 'Lung', { c: 'k m' }) + L(-58, 258, 'Liver', { c: 'b k', renk: st === 6 ? 'warn' : 'clin' });
      s += L(152, -20, 'Pulmonary artery', { c: 'k m' });
      if (st === 2) s += L(90, 252, 'RV extends to the apex', { c: 'b k', renk: 'warn' });
      if (st === 3) s += L(72, 30, 'Backflow', { c: 'b k', renk: 'crit' });
      if (st === 6) s += L(100, 58, 'PFO', { c: 'b k', renk: 'crit' });
      // rozetler
      const rx = dar ? 190 : 544, ry = dar ? 318 : 26, rz = (k, tx, d, r) => S.rozet(rx, ry + k * 32, tx, { dolgu: d, renk: r });
      if (st === 1) s += rz(0, 'Pulmonary pressure ↑', 'crit-soft', 'crit');
      if (st === 2) s += rz(0, 'Septum flattens', 'warn-soft', 'warn');
      if (st === 3) s += rz(0, 'Annulus dilates', 'crit-soft', 'crit');
      if (st === 4) s += rz(0, 'Hypoxia · Acidosis · PEEP', 'crit-soft', 'crit') + rz(1, 'LV preload ↓ · Hypotension', 'crit-soft', 'crit');
      if (st === 5) s += rz(0, 'Thermodilution falsely ↑', 'warn-soft', 'warn');
      if (st === 6) s += rz(0, 'Right→left shunt · Hypoxaemia', 'crit-soft', 'crit') + rz(1, 'Coagulopathy?', 'warn-soft', 'warn');
      // santral venöz basınç dalgaları
      const wx = dar ? 16 : 448, ww = dar ? 348 : 182, wy = dar ? 372 : 108, ph = dar ? 62 : 54, gap = dar ? 112 : 112;
      s += S.kutu(wx - 6, wy - 26, ww + 12, gap + ph + 50, { dolgu: 'paper', renk: st === 5 ? 'accent' : 'line', r: 10, w: st === 5 ? 2.2 : 1.2 });
      s += S.t(wx, wy - 8, 'Central venous pressure', { c: 'b k' });
      const x0 = wx + 4, wd = ww - 8, yy = (b, v) => b + ph * (1 - (v - 0.1) / 0.85), xx = (q) => x0 + q * wd;
      [[wy + 22, CV.n, 'Normal', 0], [wy + 22 + gap, tr ? CV.ty : CV.n, tr ? 'Tricuspid regurgitation' : 'Still normal', tr ? 1 : 0]].forEach(([b, pts, lab, k]) => {
        s += S.t(wx, b - 6, lab, { c: 'k', renk: k ? 'crit' : 'muted' });
        const q = []; for (let j = 0; j <= 60; j++) q.push([xx(j / 60), yy(b, cosI(pts, j / 60))]);
        s += S.cizgi(q, { renk: k ? 'crit' : 'accent', w: 2.4 });
      });
      const b1 = wy + 22, b2 = wy + 22 + gap, lb = (b, uu, v, tx, dy, o = {}) => S.t(xx(uu), yy(b, v) + dy, tx, { a: 'middle', c: 'b k', ...o });
      s += lb(b1, 0.1, 0.72, 'a', -5) + lb(b1, 0.27, 0.5, 'c', -5) + lb(b1, 0.38, 0.2, 'x', 15) + lb(b1, 0.58, 0.62, 'v', -5) + lb(b1, 0.76, 0.22, 'y', 15);
      if (tr) s += lb(b2, 0.58, 0.92, 'cv', -6, { renk: 'crit' }) + lb(b2, 0.2, 0.5, 'no x', 18, { renk: 'crit' }) + lb(b2, 0.82, 0.3, 'y', 16);
      return s;
    }
  });

  /* ============ 6. Endokardit profilaksisi: dallanan algoritma + tutunma mekanizması ============ */
  const SEN = [
    { d: 'ev', ad: 'Highest risk + gingival / mucosal procedure', yol: [1, 1, 0] },
    { d: 'hay', ad: 'Outside the risk group + dental procedure', yol: [1, 0, 0] },
    { d: 'none', ad: 'TOE / OGD, no active infection', yol: [0, 0, 0] },
    { d: 'var', ad: 'Non-dental procedure, active infection present', yol: [0, 0, 1] }
  ];
  VIZ.kl03f_endokarar = (el) => SEKIL.sahne(el, {
    vb: [640, 450], vbDar: [380, 520], hareket: true, sure: 60, baslik: 'Endocarditis prophylaxis decision tree',
    secenek: { id: 'sen', ad: 'Scenario', liste: SEN.map((z) => ({ d: z.d, ad: z.ad })) },
    ciz: (S, t, p) => {
      const dar = S.dar, sc = SEN.find((z) => z.d === p.sen), dis = sc.yol[0] === 1, res = sc.d;
      const W = S.w, c1 = W / 2, c2 = dar ? 98 : 176, c3 = dar ? 282 : 464, y1 = 46, y2 = dar ? 158 : 150;
      const hw1 = dar ? 158 : 150, hw = dar ? 90 : 118, hh = dar ? 40 : 36;
      const dia = (cx, cy, w, txt, on) => yol(S, `M${cx} ${cy - hh}L${cx + w} ${cy}L${cx} ${cy + hh}L${cx - w} ${cy}Z`, { dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'muted', w: on ? 2.4 : 1.4 }) + S.t(cx, cy - 3, txt, { a: 'middle', c: 'b k', lh: dar ? 17 : 16, renk: on ? 'ink' : 'muted' });
      const ok = (pts, on) => S.ok(pts, { renk: on ? 'accent' : 'muted', w: on ? 3 : 1.4, soluk: !on });
      const et = (x, y, tx, on, a) => S.t(x, y, tx, { c: 'b k', a, renk: on ? 'accent' : 'muted' });
      let s = '';
      s += ok([[c1 - hw1, y1], [c2, y1], [c2, y2 - hh - 2]], dis) + (dar ? et(c2 + 6, y1 + 54, 'Yes', dis) : et(c1 - hw1 - 6, y1 - 8, 'Yes', dis, 'end'));
      s += ok([[c1 + hw1, y1], [c3, y1], [c3, y2 - hh - 2]], !dis) + (dar ? et(c3 - 6, y1 + 54, 'No', !dis, 'end') : et(c1 + hw1 + 6, y1 - 8, 'No', !dis));
      s += dia(c1, y1, hw1, dar ? ['Gingival / mucosal', 'dental procedure?'] : ['Dental procedure affecting', 'the gingiva or oral mucosa?'], true);
      s += dia(c2, y2, hw, dar ? ['Highest', 'risk group?'] : ['Highest risk', 'group?'], dis);
      s += dia(c3, y2, hw, dar ? ['Active', 'enfeksiyon?'] : ['Non-dental procedure:', 'active infection?'], !dis);
      const ay = dar ? 262 : 252, bw = dar ? 88 : 132, bh = dar ? 64 : 56;
      const ax = dar ? [50, 145, 237, 330] : [96, 254, 386, 544];
      const R = [
        ['ev', 0, dar ? ['Prophylaxis', 'recommended', 'IIa'] : ['Prophylaxis recommended', 'Class IIa'], 'ok-soft', 'ok', c2],
        ['hay', 1, dar ? ['Not recommended'] : ['Not recommended'], 'paper', 'muted', c2],
        ['none', 2, dar ? ['Not', 'required', 'III'] : ['Not required', 'Class III'], 'basic-soft', 'basic', c3],
        ['var', 3, dar ? ['Review', 'the', 'guideline'] : ['Review', 'the guideline'], 'warn-soft', 'warn', c3]
      ];
      R.forEach(([k, i, tx, d, r, from]) => {
        const on = res === k, x = ax[i], ev = i === 0 || i === 3;
        s += ok([[from + (i % 2 === 0 ? -1 : 1) * (dar ? 22 : 40), y2 + hh * 0.45], [x, y2 + hh + 18], [x, ay - 2]], on);
        s += et((from + x) / 2 + (i % 2 === 0 ? -8 : 8), y2 + hh + 18, ev ? 'Yes' : 'No', on, i % 2 === 0 ? 'end' : 'start');
        s += S.kutu(x - bw / 2, ay, bw, bh, { yazi: tx, yc: on ? 'b k' : 'k', dolgu: d, renk: r, w: on ? 3 : 1.2, soluk: !on, lh: dar ? 16 : 17 });
      });
      if (res === 'ev') s += S.rozet(dar ? 120 : 160, ay + bh + 22, dar ? 'Amoxicillin 2 g orally' : 'Amoxicillin 2 g orally · single dose 30–60 min before', { dolgu: 'ok-soft', renk: 'ok' });
      // tutunma mekanizması: yüksek hızlı jet → endotel hasarı → bakteri tutunur
      const my = dar ? 440 : 398, mx0 = dar ? 10 : 30, mx1 = dar ? 370 : 610, r = dar ? 24 : 24, sx = mx0 + (mx1 - mx0) * 0.3, hx0 = sx + 40, hx1 = sx + (dar ? 130 : 170);
      s += S.t(mx0, my - r - 18, 'Endothelial damage and bacterial attachment', { c: 'b k' });
      s += yol(S, `M${mx0} ${my - r}H${mx1}M${mx0} ${my + r}H${mx1}`, { renk: 'crit', w: 2.4 });
      s += yol(S, `M${mx0} ${my - r + 1}H${mx1}V${my + r - 1}H${mx0}Z`, { dolgu: 'crit-soft', fo: 0.55 });
      s += yol(S, `M${sx - 6} ${my - r}L${sx + 6} ${my - 6}L${sx + 6} ${my - r}Z M${sx - 6} ${my + r}L${sx + 6} ${my + 6}L${sx + 6} ${my + r}Z`, { dolgu: 'muted', renk: 'ink', w: 1.2 });
      const jet = [[mx0 + 4, my], [sx, my], [sx + 30, my + 4], [hx0, my + r - 8], [hx1, my + r - 4]];
      s += yol(S, puruz(jet), { renk: 'accent', w: 4, op: 0.45 }) + S.akis(jet, t, { renk: 'accent', n: 6, hiz: 0.9, r: 2.6 });
      s += yol(S, `M${hx0} ${my + r}Q${(hx0 + hx1) / 2} ${my + r - 10} ${hx1} ${my + r}`, { dolgu: 'warn-soft', renk: 'warn', w: 2 });
      const n = 3 + Math.floor((t * 1.5) % 6);
      for (let i = 0; i < n; i++) { const x = lerp(hx0 + 12, hx1 - 12, (i * 0.37) % 1), y = my + r - 6 - ((i * 5) % 7); s += S.daire(x, y, 3, { dolgu: 'ok', renk: 'ink', w: 0.8 }); }
      s += S.akis([[mx0 + 4, my - 12], [sx - 10, my - 10], [sx + 20, my], [hx0 + 20, my + r - 10]], t + 0.3, { renk: 'ok', n: 3, hiz: 0.5, r: 2.8 });
      s += S.t(sx + 8, my + r + 18, dar ? 'Stenosis' : 'Narrowed orifice', { a: 'end', c: 'k m' }) + S.t(hx0 - 10, my + r + 18, dar ? 'Damaged endothelium' : 'Damaged endothelium · bacteria attach', { a: 'start', c: 'b k', renk: 'warn' });
      return s;
    },
    metin: (p) => p.sen === 'ev' ? 'Prophylaxis recommended (class IIa). Regimen: single dose 30–60 min before the procedure; in an adult who can take oral medication, amoxicillin 2 g. [[K7 s. 776–777]]'
      : p.sen === 'hay' ? 'Prophylaxis is not recommended; the risk of the antibiotic is often greater than the likelihood of perioperative endocarditis. [[K7 s. 776]]'
        : p.sen === 'none' ? 'Class III: prophylaxis is not required for non-dental procedures, including TOE and oesophagogastroduodenoscopy, if there is no active infection. [[K7 s. 777]]'
          : 'The class III recommendation does not apply when active infection is present. Review the guideline for such a high-risk patient. [[K7 s. 777–778]] Endocarditis develops at areas of endothelial damage during bacteraemia. [[K7 s. 778]]'
  });

  /* ============ 7. Varfarin planı: INR eğrisi, heparin köprüsü, iki yapraklı mekanik kapak ============ */
  function mekKapak(S, cx, cy, R, ac) {
    let s = S.daire(cx, cy, R + 6, { dolgu: 'muted', renk: 'ink', w: 1.4 }) + S.daire(cx, cy, R, { dolgu: 'crit-soft', renk: 'ink', w: 1.4 });
    const w = R * (1 - 0.7 * ac);
    [-1, 1].forEach((sg) => { s += yol(S, `M${f1(cx + sg * 2)} ${f1(cy - R + 1)}A${f1(w)} ${f1(R - 1)} 0 0 ${sg > 0 ? 1 : 0} ${f1(cx + sg * 2)} ${f1(cy + R - 1)}Z`, { dolgu: 'line', renk: 'ink', w: 1.2, fo: 0.95 }); });
    s += S.daire(cx, cy - R - 3, 2.5, { dolgu: 'ink', renk: 'ink' }) + S.daire(cx, cy + R + 3, 2.5, { dolgu: 'ink', renk: 'ink' });
    return s;
  }
  VIZ.kl03f_kopru = (el) => SEKIL.sahne(el, {
    vb: [640, 340], vbDar: [380, 500], hareket: true, sure: 10, baslik: 'Preoperative warfarin, INR and heparin bridge',
    secenek: { id: 'risk', ad: 'Risk', liste: [{ d: 'du', ad: 'Low thrombotic risk' }, { d: 'yu', ad: 'High thrombotic risk' }, { d: 'ac', ad: 'Emergency surgery' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, r = p.risk;
      const x0 = dar ? 74 : 196, x1 = dar ? 372 : 628, F = (v) => lerp(x0, x1, v);
      const X = { stop: F(0.16), inr2: F(0.38), h46: F(0.62), surg: F(0.72), kan: F(0.84), varf: F(0.94) };
      const yv = dar ? 150 : 22, yh = yv + 26, gy0 = yh + 40, gy1 = gy0 + (dar ? 160 : 150), Yi = (v) => gy1 - ((v - 1) / 2.1) * (gy1 - gy0);
      let s = '';
      // kapak + risk
      const kx = dar ? 54 : 74, ky = dar ? 56 : 74, ac = (Math.sin(t * Math.PI * 2) + 1) / 2;
      s += mekKapak(S, kx, ky, dar ? 32 : 40, ac);
      s += S.t(kx, ky + (dar ? 54 : 64), ['Bileaflet', 'mechanical valve'], { a: 'middle', c: 'k m', lh: 15 });
      const rb = dar ? [[230, 30], [230, 62], [230, 94]] : [[98, 168], [98, 200], [98, 232]];
      const rz = r === 'du' ? [['Aortic position', 'ok'], ['No AF', 'ok'], ['No hypercoagulability', 'ok']] : r === 'yu' ? [['Additional thrombotic risk', 'crit'], ['e.g. AF or', 'warn'], ['hypercoagulability', 'warn']] : [['Emergency surgery', 'crit'], ['No waiting time', 'warn']];
      rz.forEach(([tx, c], i) => { s += S.rozet(rb[i][0], rb[i][1], tx, { dolgu: c + '-soft', renk: c }); });
      // ilaç şeritleri
      s += S.t(x0 - 6, yv + 15, 'Warfarin', { a: 'end', c: 'b k', renk: 'basic' }) + S.t(x0 - 6, yh + 15, 'Heparin', { a: 'end', c: 'b k', renk: 'clin' });
      const vb_ = (a, b) => S.kutu(a, yv + 2, b - a, 18, { dolgu: 'basic-soft', renk: 'basic', r: 9 });
      const hb = (a, b) => S.kutu(a, yh + 2, b - a, 18, { dolgu: 'clin-soft', renk: 'clin', r: 9 });
      s += r === 'ac' ? vb_(x0, X.surg) : vb_(x0, X.stop);
      s += vb_(X.varf, x1);
      if (r === 'yu') s += hb(X.inr2, X.h46) + hb(X.kan, X.varf);
      else s += S.t((X.stop + X.surg) / 2, yh + 15, r === 'du' ? 'no bridge' : '—', { a: 'middle', c: 'k m' });
      // INR eğrisi
      s += `<path d="M${x0} ${gy0 - 6}V${gy1}H${x1}" class="sk-eksen"/>`;
      [[2.0, 'INR 2.0'], [1.5, 'INR 1.5']].forEach(([v, ad]) => { s += S.cizgi([[x0, Yi(v)], [x1, Yi(v)]], { renk: 'muted', w: 1, kesik: true }) + S.t(x0 + 6, Yi(v) - 5, ad, { c: 'k m' }); });
      const k = (X.inr2 - X.stop) / 0.611, inr = (x) => {
        if (r === 'ac') { if (x < X.surg - 6) return 2.85; if (x < X.surg + 10) return lerp(2.85, 1.4, (x - X.surg + 6) / 16); }
        else if (x < X.stop) return 2.8;
        const base = r === 'ac' ? 1.4 : 1.05 + 1.75 * Math.exp(-(Math.min(x, X.varf) - X.stop) / k);
        return x > X.varf ? base + ((x - X.varf) / (x1 - X.varf)) * 0.5 : base;
      };
      const pts = []; for (let i = 0; i <= 200; i++) { const x = lerp(x0, x1, i / 200); pts.push([x, Yi(inr(x))]); }
      if (r === 'du') { const a = pts.filter((q) => q[0] >= X.stop && q[0] <= X.kan); s += yol(S, S.d(a) + `L${f1(X.kan)} ${gy1}L${f1(X.stop)} ${gy1}Z`, { dolgu: 'warn-soft', fo: 0.45 }); }
      if (r === 'yu') [[X.inr2, X.h46], [X.kan, X.varf]].forEach(([a, b]) => { s += `<rect x="${f1(a)}" y="${f1(gy0)}" width="${f1(b - a)}" height="${f1(gy1 - gy0)}" style="fill:${S.renk('clin-soft')};opacity:.55"/>`; });
      s += S.cizgi(pts, { renk: 'accent', w: 3.2 });
      if (r === 'ac') s += S.rozet(Math.min(X.surg + 64, x1 - 70), Yi(2.4), 'FFP or PCC', { dolgu: 'warn-soft', renk: 'warn' });
      if (r === 'du') { const xc = X.stop - k * Math.log((1.5 - 1.05) / 1.75); s += S.daire(xc, Yi(1.5), 5, { dolgu: 'ok', renk: 'paper', w: 1.5 }) + hale(S.t(xc, Yi(1.5) - 12, 'INR < 1.5', { a: 'middle', c: 'b k', renk: 'ok' })); }
      if (r === 'yu') s += S.daire(X.inr2, Yi(2.0), 5, { dolgu: 'clin', renk: 'paper', w: 1.5 });
      // zaman imleci
      const xt = lerp(x0, x1, (t % 10) / 10);
      s += S.cizgi([[xt, gy0], [xt, gy1]], { renk: 'muted', w: 1 }) + S.daire(xt, Yi(inr(xt)), 5.5, { dolgu: 'accent', renk: 'paper', w: 1.6 });
      // zaman etiketleri
      const lab = [['stop', '−72/−48 h', r !== 'ac'], ['inr2', 'INR < 2.0', r === 'yu'], ['h46', '−6/−4 h', r === 'yu'], ['surg', 'Surgery', true], ['kan', dar ? 'Bleeding allows' : 'When bleeding allows', r !== 'ac' || true], ['varf', 'Warfarin', true]];
      lab.forEach(([kk, tx, on], i) => {
        const x = X[kk], cr = kk === 'surg', ly = gy1 + 20 + (i % 2) * 18;
        s += S.cizgi([[x, yv - 2], [x, gy1 + 4 + (i % 2) * 18]], { renk: cr ? 'ink' : 'muted', w: cr ? 2.4 : 1, kesik: !cr, soluk: !cr && !on });
        s += S.t(cl(x, x0 + 30, x1 - 30), ly, tx, { a: 'middle', c: cr ? 'b k' : 'k', renk: on ? 'ink' : 'muted' });
      });
      const ny = gy1 + 70;
      s += S.t(dar ? 8 : 20, ny, wrap('Aspirin: also indicated with mechanical and bioprosthetic valves. Consult the surgeon and the physician managing the anticoagulant before any change.', dar ? 42 : 86), { c: 'k m' });
      return s;
    },
    metin: (p) => p.risk === 'du' ? 'In a patient with a bileaflet mechanical valve in the aortic position and no additional problems, warfarin is stopped 48–72 h before surgery; the INR falls below 1.5 and no bridge is used. [[K7 s. 778]]'
      : p.risk === 'yu' ? 'Warfarin is stopped; heparin is started once the INR falls below 2.0, stopped 4–6 h before surgery, restarted as soon as surgical bleeding allows and continued until the patient is switched back to warfarin. [[K7 s. 778]]'
        : 'If necessary, fresh frozen plasma or prothrombin complex concentrate is given to reverse the effect of warfarin. [[K7 s. 778]]'
  });

  /* ============ 8. Klinik resimler (SEKIL.cizim) ============ */
  VIZ.kl03f_asalan_res = (el) => {
    const kesit = { resim: '../img/klinik/03f-aort-kapak.webp', en: 1024, boy: 384 };
    const noktalar = [
      { x: 175, y: 192, ad: 'Three normal cusps and a wide orifice', metin: 'The normal aortic valve is trileaflet; the leaflets open in systole. [[K7 s. 767]]' },
      { x: 564, y: 138, ad: 'Calcium nodules', metin: 'In degenerative calcific aortic stenosis, calcium is deposited in normal leaflets and prevents them from opening fully. [[K7 s. 767]]' },
      { x: 512, y: 201, ad: 'Narrowed orifice', metin: 'The stenotic aortic valve is clearly seen on the TOE mid-oesophageal short-axis view. [[K7 s. 768]]' },
      { x: 849, y: 110, ad: 'Bicuspid valve · Upper leaflet', metin: 'An abnormal number of leaflets or abnormal leaflet structure (most often a bicuspid valve) causes turbulence, damages the valve and eventually leads to stenosis. [[K7 s. 767]]' },
      { x: 849, y: 192, ad: 'Slit-like orifice', metin: 'In a bicuspid valve the orifice lies between the two leaflets; this structure is congenital. [[K7 s. 767–768]]' },
      { x: 849, y: 274, ad: 'Bicuspid valve · Lower leaflet', metin: 'In this view, the free edge of the lower leaflet forms the lower border of the orifice. [[K7 s. 767–768]]' }
    ];
    return SEKIL.cizim(el, {
      baslik: 'Normal, calcified and bicuspid aortic valves (short-axis view)',
      giris: 'Compare the normal trileaflet valve with calcific degeneration and the bicuspid valve. [[K7 s. 767–768]]',
      gorunumler: [
        { ...kesit, ad: 'Short-axis comparison', noktalar },
        { ...kesit, ad: 'Normal valve', kirp: [9, 26, 332, 332], noktalar: [noktalar[0]] },
        { ...kesit, ad: 'Calcified valve', kirp: [346, 26, 332, 332],
          noktalar: [noktalar[1], { ...noktalar[2], y: 192 }] },
        { ...kesit, ad: 'Bicuspid valve', kirp: [683, 26, 332, 332], noktalar: noktalar.slice(3) }
      ]
    });
  };

  VIZ.kl03f_kopru_res = (el) => SEKIL.cizim(el, {
    baslik: 'Bileaflet mechanical aortic valve prosthesis',
    giris: 'Examine the structure of the open prosthesis and its position after it is sutured into the aortic annulus. [[K7 s. 778]]',
    gorunumler: [{ ad: 'Prosthesis and position', resim: '../img/klinik/03f-mekanik-kapak.webp', en: 1024, boy: 572,
      noktalar: [
        { x: 115, y: 290, ad: 'Mechanical prosthesis', metin: 'A mechanical prosthetic valve requires anticoagulation with warfarin and aspirin. [[K7 s. 778]]' },
        { x: 275, y: 285, ad: 'Two leaflets', metin: 'A bileaflet mechanical valve in the aortic position is low risk if there are no additional problems (AF, hypercoagulability): warfarin is stopped 48–72 h before surgery and the INR falls below 1.5. [[K7 s. 778]]' },
        { x: 730, y: 212, ad: 'Aortic position', metin: 'A valve in the aortic position; if there is additional risk, warfarin is stopped and heparin is started once the INR falls below 2.0. [[K7 s. 778]]' }
      ] }]
  });
})();
