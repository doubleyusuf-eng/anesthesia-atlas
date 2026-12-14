(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const wrap = (s, n) => {
    const out = []; let cur = '';
    String(s).split(' ').forEach((w) => {
      if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    });
    if (cur) out.push(cur);
    return out;
  };
  const LH = (S) => (S.dar ? 20 : 18);
  const PI = Math.PI;
  const fr = (x) => ((x % 1) + 1) % 1;
  const g = (d, w) => Math.exp(-Math.pow(d / w, 2));
  const R = (S, c) => (c === 'none' ? 'none' : S.renk(c));
  const yol = (S, d, fill, stroke, w = 1.6, op = 1, ek = '') =>
    `<path d="${d}" style="fill:${R(S, fill)};stroke:${R(S, stroke)};stroke-width:${w};opacity:${op};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const boru = (S, d, c, w) => yol(S, d, 'none', c, w) + yol(S, d, 'none', c + '-soft', w - 5);
  /* rozet: dar ekranda geniş yazıya göre ölçülür */
  const rz = (S, x, y, s, c) => S.rozet(x, y, s, { w: String(s).length * (S.dar ? 9.2 : 7.9) + 18, dolgu: c + '-soft', renk: c });
  /* rozet sırası (satır sarar): {s, h} */
  function rs(S, y, items, x0 = 8, W = S.w - 16) {
    let x = x0, row = 0, s = '';
    items.forEach(([t, c]) => {
      const w = String(t).length * (S.dar ? 9.2 : 7.9) + 22;
      if (x > x0 && x + w > x0 + W) { x = x0; row++; }
      s += S.rozet(x + w / 2, y + row * 32, t, { w, dolgu: c + '-soft', renk: c });
      x += w + 8;
    });
    return { s, h: (row + 1) * 32 };
  }
  /* algoritma parçaları: karar eşkenar dörtgeni, son kutu, kenar */
  function karar(S, cx, cy, hw, hh, sat, on, c = 'accent') {
    const L = Array.isArray(sat) ? sat : [sat], lh = LH(S);
    return `<g style="opacity:${on ? 1 : 0.42}">` + yol(S, `M${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}L${cx - hw} ${cy}Z`, on ? c + '-soft' : 'paper', on ? c : 'line', on ? 2.4 : 1.6) +
      S.t(cx, cy + 5 - ((L.length - 1) * lh) / 2, L, { a: 'middle', c: 'b k', lh }) + '</g>';
  }
  function son(S, cx, cy, w, h, sat, c, on) {
    const L = Array.isArray(sat) ? sat : [sat], lh = LH(S);
    return `<g style="opacity:${on ? 1 : 0.4}">` + S.kutu(cx - w / 2, cy - h / 2, w, h, { dolgu: on ? c + '-soft' : 'paper', renk: c, r: Math.min(h / 2, 18), w: on ? 2.6 : 1.5 }) +
      S.t(cx, cy + 5 - ((L.length - 1) * lh) / 2, L, { a: 'middle', c: 'b k', lh, renk: on ? c : undefined }) + '</g>';
  }
  const kenar = (S, pts, on, c, lab, lx, ly, a) => S.ok(pts, { renk: on ? c : 'muted', soluk: !on, w: on ? 2.4 : 1.5 }) + (lab ? S.t(lx, ly, lab, { c: 'k b', renk: on ? c : 'muted', a }) : '');
  /* EKG kâğıdı: mm = 1 mm'lik kare (px) */
  function kagit(S, x, y, w, h, mm) {
    let d1 = '', d5 = '';
    for (let k = 0; x + k * mm <= x + w + 0.1; k++) { const X = S.f(x + k * mm); if (k % 5) d1 += `M${X} ${y}V${y + h}`; else d5 += `M${X} ${y}V${y + h}`; }
    for (let k = 0; y + k * mm <= y + h + 0.1; k++) { const Y = S.f(y + k * mm); if (k % 5) d1 += `M${x} ${Y}H${x + w}`; else d5 += `M${x} ${Y}H${x + w}`; }
    return S.kutu(x, y, w, h, { dolgu: 'paper', renk: 'line', r: 4 }) + `<path d="${d1}" style="fill:none;stroke:${S.renk('crit')};stroke-width:.5;opacity:.14"/><path d="${d5}" style="fill:none;stroke:${S.renk('crit')};stroke-width:1;opacity:.3"/>`;
  }
  /* kaydırılan iz: f(u) normal ~0..1; n vuruş görünür; t s, per s */
  function iz(S, x0, x1, yb, A, f, n, t, per, o = {}) {
    const pts = [], N = Math.max(80, Math.round((x1 - x0) / 1.6));
    for (let k = 0; k <= N; k++) { const xr = k / N; pts.push([x0 + (x1 - x0) * xr, yb - A * f(fr(xr * n - t / per), xr)]); }
    return S.cizgi(pts, { renk: o.renk || 'ink', w: o.w || 2.2, soluk: o.soluk, kesik: o.kesik });
  }

  /* EKG kompleksi: yukarı yön pozitif, piksel olarak; o {dep (J çökmesi), ste (ST sonu çökmesi), ta (T genliği), t1, t2, qw (QRS genişliği), p (P dalgası, varsayılan var)} */
  function ekgY(u, o) {
    const qw = o.qw || 1, sh = 0.11 * (qw - 1), q = (a) => 0.3 + (a - 0.3) * qw;
    const dep = o.dep || 0, ste = o.ste == null ? dep : o.ste, ta = o.ta == null ? 22 : o.ta;
    const sn = (a, b, v) => Math.sin((PI * (v - a)) / (b - a));
    if (u >= 0.08 && u < 0.2) return o.p === false ? 0 : 8 * sn(0.08, 0.2, u);
    if (u >= q(0.29) && u < q(0.32)) return -6 * sn(q(0.29), q(0.32), u);
    if (u >= q(0.32) && u < q(0.37)) return 75 * sn(q(0.32), q(0.37), u);
    if (u >= q(0.37) && u < q(0.41)) { const v = (u - q(0.37)) / (q(0.41) - q(0.37)); return -14 * Math.sin(PI * v) * (1 - v) - dep * v; }
    const t1 = (o.t1 || 0.55) + sh, t2 = (o.t2 || 0.8) + sh;
    if (u >= q(0.41) && u < t1) return -(dep + (ste - dep) * ((u - q(0.41)) / (t1 - q(0.41))));
    if (u >= t1 && u < t2) { const v = (u - t1) / (t2 - t1); return -ste * (1 - v) + ta * Math.sin(PI * v); }
    return 0;
  }
  function ekgYol(x0, w, y0, o) {
    const pts = []; const n = Math.max(60, Math.round(w / 2));
    for (let k = 0; k <= n; k++) pts.push([x0 + (w * k) / n, y0 - ekgY(k / n, o)]);
    return pts;
  }
  const jNokta = (x0, w, y0, o) => { const qw = o.qw || 1, u = 0.3 + 0.11 * qw; return [x0 + w * u, y0 + (o.dep || 0)]; };
  /* arter basıncı, CVP, nabız oksimetresi dalgaları (0..1) */
  const art = (u) => (u < 0.12 ? 0.25 + 0.75 * Math.sin((PI / 2) * (u / 0.12)) : u < 0.36 ? 1 - (0.38 * (u - 0.12)) / 0.24 : u < 0.42 ? 0.62 + 0.07 * Math.sin((PI * (u - 0.36)) / 0.06) : 0.25 + 0.37 * Math.exp(-(u - 0.42) * 5));
  const cvp = (u) => 0.35 + 0.42 * g(u - 0.12, 0.05) + 0.22 * g(u - 0.27, 0.03) - 0.2 * g(u - 0.48, 0.07) + 0.36 * g(u - 0.7, 0.07);

  /* sol ventrikül kısa eksen kesiti (TEE): c kasılma 0..1, isk(th) iskemi ağırlığı 0..1 */
  function sax(S, cx, cy, Rr, c, isk) {
    const yar = (th) => { const i = isk ? isk(th) : 0, k1 = 1 - i; return [Rr * (1 - 0.05 * c * k1), Rr * (0.62 - 0.25 * c * k1 + 0.03 * c * i)]; };
    const P = (r, th) => [cx + r * Math.cos(th), cy + r * Math.sin(th)];
    const dis = [], ic = [];
    for (let k = 0; k < 72; k++) { const th = (2 * PI * k) / 72, [ro, ri] = yar(th); dis.push(P(ro, th)); ic.push(P(ri, th)); }
    const bolge = (a0, a1) => { const a = [], b = []; for (let k = 0; k <= 24; k++) { const th = a0 + ((a1 - a0) * k) / 24, [ro, ri] = yar(th); a.push(P(ro, th)); b.unshift(P(ri, th)); } return S.d(a.concat(b)) + 'Z'; };
    const pap = [0.95, 2.2].map((th) => { const ri = yar(th)[1]; return P(ri - Rr * 0.07, th); });
    return { d: S.d(dis) + 'Z' + S.d(ic) + 'Z', bolge, pap, yar };
  }
  /* sağ ventrikül hilali (LV'nin solunda) */
  const svHilal = (S, cx, cy, Rr) => {
    const A = [cx + Rr * Math.cos(2.18), cy + Rr * Math.sin(2.18)], B = [cx + Rr * Math.cos(4.1), cy + Rr * Math.sin(4.1)];
    return `M${S.f(A[0])} ${S.f(A[1])}A${S.f(Rr * 0.83)} ${S.f(Rr * 0.83)} 0 0 1 ${S.f(B[0])} ${S.f(B[1])}A${Rr} ${Rr} 0 0 0 ${S.f(A[0])} ${S.f(A[1])}Z`;
  };
  const yelpaze = (S, ax, ay, rf, a) => `M${ax} ${ay}L${S.f(ax - rf * Math.sin(a))} ${S.f(ay + rf * Math.cos(a))}A${rf} ${rf} 0 0 0 ${S.f(ax + rf * Math.sin(a))} ${S.f(ay + rf * Math.cos(a))}Z`;

  /* ---------- 1. Arz–talep terazisi ---------- */
  const ARZ = ['coronary perfusion pressure', 'arterial O₂ content', 'diastolic time'];
  const TALEP = ['heart rate', 'blood pressure', 'contractility', 'wall tension'];
  const DENGE = [
    { ad: 'Balance', th: 0, a: {}, tl: {}, r: [['Balance', 'ok']], m: 'The priority is to keep the supply–demand balance favourable; sympathetic activation plays the main role in upsetting it. [[K7 s. 738–739]]' },
    { ad: 'Tachycardia', th: 14, a: { 2: -1 }, tl: { 0: 1 }, r: [['Demand ↑', 'crit'], ['Supply ↓', 'warn']], m: 'Tachycardia both increases demand and reduces supply. Countermeasure: deeper anaesthesia, adrenergic blockade. [[K7 s. 739]]' },
    { ad: 'Hypertension / contractility ↑', th: 13, a: {}, tl: { 1: 1, 2: 1 }, r: [['Demand ↑', 'crit']], m: 'Hypertension and increased contractility raise demand. Countermeasure: deeper anaesthesia, adrenergic blockade, a vasodilator, or a combination. [[K7 s. 739]]' },
    { ad: 'Fluid overload (LVEDP ↑)', th: 9, a: {}, tl: { 3: 1 }, r: [['Wall tension ↑', 'crit'], ['Subendocardial perfusion ↓', 'warn']], m: 'An excessive rise in LVEDP raises wall tension (afterload) and may reduce subendocardial perfusion. [[K7 s. 739]]' },
    { ad: 'Hypotension (perfusion pressure ↓)', th: 8, a: { 0: -1 }, tl: {}, r: [['Supply ↓', 'warn']], m: 'Excessive falls in coronary perfusion pressure are avoided; in high-grade stenosis a higher diastolic pressure may be preferred. [[K7 s. 739]]' },
    { ad: 'Anaemia', th: 10, a: { 1: -1 }, tl: { 0: 1 }, r: [['O₂ content ↓', 'warn'], ['Tachycardia', 'crit']], m: 'There is no set transfusion threshold, but most clinicians do not want Hb to fall below 7 g/dL; anaemia upsets the balance through tachycardia. [[K7 s. 739]]' }
  ];
  VIZ.kl03d_denge = (el) => {
    const ciz = (S, t, p) => {
      const o = DENGE[+p.olay], dar = S.dar, cx = S.w / 2, py = dar ? 62 : 58, L = dar ? 112 : 196, a = (o.th * PI) / 180;
      const rx = cx + L * Math.cos(a), ry = py + L * Math.sin(a), lx = cx - L * Math.cos(a), ly = py - L * Math.sin(a), pw = dar ? 126 : 172;
      const tabY = py + (dar ? 132 : 150);
      /* ayak ve direk */
      let s = yol(S, `M${cx - 54} ${tabY + 14}L${cx + 54} ${tabY + 14}L${cx + 38} ${tabY}L${cx - 38} ${tabY}Z`, 'line', 'muted', 1.4);
      s += yol(S, `M${cx - 5} ${tabY}L${cx - 4} ${py - 30}L${cx + 4} ${py - 30}L${cx + 5} ${tabY}Z`, 'line', 'muted', 1.4);
      s += yol(S, `M${cx} ${py - 40}L${cx - 7} ${py - 24}L${cx + 7} ${py - 24}Z`, 'muted', 'muted', 1);
      /* kol */
      s += yol(S, `M${S.f(lx)} ${S.f(ly - 4)}L${S.f(rx)} ${S.f(ry - 4)}L${S.f(rx)} ${S.f(ry + 4)}L${S.f(lx)} ${S.f(ly + 4)}Z`, 'ink', 'ink', 1);
      s += S.daire(cx, py, 7, { dolgu: 'paper', renk: 'ink', w: 2 });
      /* kefeler + ağırlıklar (her ağırlık bir etken) */
      [[lx, ly, 'Supply', 'ok', ARZ, o.a], [rx, ry, 'Demand', 'crit', TALEP, o.tl]].forEach(([x, y, ad, c, lis, deg]) => {
        const ry2 = y + (dar ? 38 : 44);
        s += S.cizgi([ [x, y], [x - pw / 2 + 8, ry2]], { renk: 'muted', w: 1.4 }) + S.cizgi([ [x, y], [x + pw / 2 - 8, ry2]], { renk: 'muted', w: 1.4 });
        const ww = dar ? 22 : 30, gap = 4, n = lis.length, x0 = x - (n * ww + (n - 1) * gap) / 2;
        lis.forEach((z, i) => {
          const d = deg[i] || 0, hh = d > 0 ? 30 : d < 0 ? 7 : 16, wx = x0 + i * (ww + gap), cc = d > 0 ? 'crit' : d < 0 ? 'warn' : c;
          s += yol(S, `M${S.f(wx)} ${S.f(ry2)}L${S.f(wx + 3)} ${S.f(ry2 - hh)}L${S.f(wx + ww - 3)} ${S.f(ry2 - hh)}L${S.f(wx + ww)} ${S.f(ry2)}Z`, d ? cc : c + '-soft', cc, d ? 2 : 1.4, 1, d < 0 ? ';stroke-dasharray:3 2' : '');
        });
        s += yol(S, `M${S.f(x - pw / 2)} ${S.f(ry2)}L${S.f(x + pw / 2)} ${S.f(ry2)}Q${S.f(x + pw / 2 - 12)} ${S.f(ry2 + 26)} ${S.f(x)} ${S.f(ry2 + 26)}Q${S.f(x - pw / 2 + 12)} ${S.f(ry2 + 26)} ${S.f(x - pw / 2)} ${S.f(ry2)}Z`, c + '-soft', c, 2);
        s += S.t(x, ry2 + 18, ad, { a: 'middle', c: 'b', renk: c });
      });
      /* etken listeleri */
      const n = dar ? 15 : 26, lh = LH(S), y0 = tabY + 40;
      let hmax = 0;
      [[cx - L, ARZ, o.a, 'ok'], [cx + L, TALEP, o.tl, 'crit']].forEach(([x, lis, deg]) => {
        let y = y0;
        lis.forEach((z, i) => {
          const d = deg[i] || 0, sat = wrap(z + (d > 0 ? ' ↑' : d < 0 ? ' ↓' : ''), n);
          s += S.t(x, y, sat, { a: 'middle', c: d ? 'b k' : 'k m', renk: d > 0 ? 'crit' : d < 0 ? 'warn' : undefined, lh });
          y += sat.length * lh + 2;
        });
        hmax = Math.max(hmax, y - y0);
      });
      const r = rs(S, y0 + hmax + 14, o.r);
      S.hy = y0 + hmax + 14 + r.h - 6;
      return s + r.s;
    };
    return SEKIL.sahne(el, {
      baslik: 'Supply–demand balance', ciz, metin: (p) => DENGE[+p.olay].m,
      secenek: { id: 'olay', ad: 'Disturbance', liste: DENGE.map((o, i) => ({ d: String(i), ad: o.ad })) },
      vb: (dar) => { const S = SEKIL.yardim(dar); S.w = dar ? 360 : 640; let m = 0; DENGE.forEach((_, k) => { S.hy = 0; ciz(S, 0, { olay: String(k) }); m = Math.max(m, S.hy); }); return [S.w, Math.ceil(m) + 10]; }
    });
  };

  /* ---------- 2. İzlem: hasta başı monitörü ---------- */
  const IZLEM = [
    { ad: 'Severe CAD, very minor procedure', n: 1, m: 'Intra-arterial monitoring is not indicated for the most minor procedures; at least two ECG leads (II and V5) are monitored together. [[K7 s. 740]] [[K7 s. 742]]' },
    { ad: 'Severe CAD + major/multiple risk factors, intermediate–major procedure', n: 2, m: 'In this patient intra-arterial pressure monitoring is appropriate except for the most minor procedures. [[K7 s. 740]]' },
    { ad: 'Long/complex procedure, large fluid shift or blood loss', n: 3, m: 'Central venous and, rarely, pulmonary artery pressure may be monitored; routine pulmonary artery catheterisation offers no benefit. [[K7 s. 740]]' },
    { ad: 'Haemodynamic instability', n: 4, m: 'Emergency perioperative TEE is appropriate if expertise is readily available; routine intraoperative TEE gives no benefit. TEE and TTE give information on contractility and preload (ventricular size). [[K7 s. 740]]' }
  ];
  VIZ.kl03d_izlem = (el) => SEKIL.sahne(el, {
    vb: [640, 324], vbDar: [360, 486], baslik: 'Bedside monitor', hareket: true, sure: 4,
    secenek: { id: 'durum', ad: 'Patient and procedure', liste: IZLEM.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const o = IZLEM[+p.durum], dar = S.dar;
      const M = dar ? { x: 6, y: 6, w: 348, h: 450 } : { x: 14, y: 6, w: 612, h: 288 };
      const E = { x: M.x + 12, y: M.y + 12, w: M.w - 24, h: M.h - 24 };
      const ax = M.x + M.w / 2, ay = M.y + M.h;
      let s = yol(S, `M${ax - 24} ${ay}L${ax + 24} ${ay}L${ax + 46} ${ay + 22}L${ax - 46} ${ay + 22}Z`, 'line', 'muted', 1.4);
      s += S.kutu(M.x, M.y, M.w, M.h, { dolgu: 'line', renk: 'muted', r: 18 });
      s += `<rect x="${E.x}" y="${E.y}" width="${E.w}" height="${E.h}" rx="8" style="fill:${S.renk('ink')};opacity:.94"/>`;
      const rh = dar ? 58 : 50, y0 = E.y + 8, tx0 = E.x + (dar ? 70 : 84), tx1 = dar ? E.x + E.w - 10 : E.x + 400;
      const kan = [
        { ad: 'II', c: 'ok', f: (u) => ekgY(u, {}) / 75, on: true },
        { ad: 'V5', c: 'ok', f: (u) => ekgY(u, { ta: 16 }) / 82, on: true },
        { ad: 'ABP', c: 'crit', f: (u) => art(fr(u - 0.12)), on: o.n >= 2, yok: 'NIBP' },
        { ad: 'CVP', c: 'basic', f: cvp, on: o.n >= 3, alt: 'rarely PA' }
      ];
      kan.forEach((k, i) => {
        const top = y0 + i * rh, yb = top + rh * 0.8;
        s += `<g style="opacity:${k.on ? 1 : 0.32}">` + S.t(E.x + 10, top + 20, k.ad, { c: 'b', renk: k.c });
        if (k.alt && k.on) s += S.t(E.x + 10, top + 38, k.alt, { c: 'k', renk: 'paper' });
        if (k.on) s += iz(S, tx0, tx1, yb, rh * 0.62, k.f, 3, t, 1, { renk: k.c, w: 2 });
        else s += S.cizgi([ [tx0, yb - 8], [tx1, yb - 8]], { renk: k.c, w: 1.4, kesik: true }) + (k.yok ? S.t(tx1, top + 20, k.yok + ' (intermittent)', { a: 'end', c: 'k', renk: 'paper' }) : '');
        s += '</g>';
      });
      /* TEE paneli */
      const T = dar ? { x: E.x + 8, y: y0 + 4 * rh + 4, w: E.w - 16, h: 128 } : { x: E.x + 412, y: y0, w: E.w - 420, h: 4 * rh };
      const tee = o.n >= 4;
      s += `<rect x="${T.x}" y="${T.y}" width="${T.w}" height="${T.h}" rx="6" style="fill:none;stroke:${S.renk('paper')};stroke-width:1;opacity:.35"/>`;
      s += S.t(T.x + 8, T.y + 20, 'TEE / TTE', { c: 'b k', renk: 'paper' });
      if (tee) {
        const cxT = T.x + T.w / 2, Rr = dar ? 36 : 44, cyT = T.y + (dar ? 76 : T.h / 2 + 18), ph = fr(t), c = ph < 0.4 ? Math.sin((PI * ph) / 0.4) : 0;
        s += `<path d="${yelpaze(S, cxT, T.y + 26, dar ? 104 : 168, 0.62)}" style="fill:${S.renk('paper')};opacity:.08"/>`;
        s += `<path d="${svHilal(S, cxT, cyT, Rr)}" style="fill:${S.renk('paper')};opacity:.45"/>`;
        const L = sax(S, cxT, cyT, Rr, c);
        s += `<path d="${L.d}" fill-rule="evenodd" style="fill:${S.renk('paper')};opacity:.85"/>`;
        L.pap.forEach(([x, y]) => { s += `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="${S.f(Rr * 0.1)}" style="fill:${S.renk('paper')};opacity:.85"/>`; });
        s += rz(S, T.x + T.w - (dar ? 52 : 50), T.y + 18, 'emergency TEE', 'crit');
      } else s += S.t(T.x + T.w / 2, T.y + T.h / 2 + 6, ['only', 'in instability'], { a: 'middle', c: 'k', renk: 'paper', lh: LH(S) });
      /* invaziv olmayan debi */
      const by = dar ? T.y + T.h + 26 : y0 + 4 * rh + 18;
      s += S.t(E.x + 10, by, dar ? 'Output · volume: non-invasive' : 'Output · volume: non-invasive methods (recommended)', { c: 'k b', renk: 'accent' });
      return s;
    },
    metin: (p) => IZLEM[+p.durum].m
  });

  /* ---------- 3. EKG biçimleri ---------- */
  const EKG = [
    { ad: 'Normal', o: {}, m: 'Normal ST and T for comparison. [[K7 s. 741]]' },
    { ad: 'T-wave inversion', o: { ta: -22 }, m: 'The first ischaemic changes are subtle T-wave changes: inversion. [[K7 s. 741]]' },
    { ad: 'T-wave tenting', o: { ta: 40, t1: 0.6, t2: 0.76 }, m: 'T-wave tenting may occur alone or with inversion. [[K7 s. 741]]' },
    { ad: 'Upsloping ST depression', o: { dep: 14, ste: 0, t1: 0.58 }, oz: 0.2, m: 'Upsloping depression is less specific for ischaemia. [[K7 s. 741]]' },
    { ad: 'Horizontal ST depression', o: { dep: 14, ste: 14, ta: 8 }, oz: 0.85, m: 'Horizontal depression is more specific; progressive ST depression is seen in marked ischaemia. [[K7 s. 741]]' },
    { ad: 'Downsloping ST depression', o: { dep: 4, ste: 22, ta: 6 }, oz: 0.85, m: 'Downsloping depression is more specific than upsloping. [[K7 s. 741]]' },
    { ad: 'New ST elevation', o: { dep: -18, ste: -18, ta: 8 }, crit: 1, m: 'Rare in non-cardiac surgery; indicates severe ischaemia, vasospasm or infarction. In young people, mild elevation in V3–V4 alone may be a normal variant. [[K7 s. 741]]' }
  ];
  VIZ.kl03d_ekg = (el) => SEKIL.sahne(el, {
    vb: [640, 318], vbDar: [360, 352], baslik: 'ECG waveforms',
    secenek: { id: 'bicim', ad: 'Waveform', liste: EKG.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const e = EKG[+p.bicim], dar = S.dar, x0 = dar ? 14 : 30, w = S.w - 2 * x0, y0 = dar ? 110 : 120, ch = dar ? 150 : 170;
      let s = kagit(S, x0 - 8, 8, w + 16, ch, dar ? 6.9 : 8);
      s += S.cizgi([ [x0, y0], [x0 + w, y0]], { renk: 'muted', w: 1.2, kesik: true }) + S.t(x0 + 2, y0 + 22, 'isoelectric line', { c: 'k m' });
      s += S.cizgi(ekgYol(x0, w, y0, e.o), { renk: e.crit ? 'crit' : 'ink', w: 3 });
      const j = jNokta(x0, w, y0, e.o); s += S.daire(j[0], j[1], 5, { dolgu: 'accent', renk: 'paper' });
      s += S.t(j[0] - 6, 28, 'J', { a: 'end', c: 'b a' }) + S.cizgi([ [j[0] - 3, 32], [j[0], j[1] - 8]], { renk: 'accent', w: 1.4 });
      const y = 8 + ch + 26;
      s += S.t(x0, y, 'Specificity for ischaemia', { c: 'b k' });
      const bw = dar ? w : w - 230, by = y + 12;
      s += S.kutu(x0, by, bw, 14, { dolgu: 'paper', renk: 'line', r: 7 });
      s += `<rect x="${S.f(x0)}" y="${by}" width="${S.f(bw)}" height="14" rx="7" style="fill:${S.renk('accent-soft')};opacity:${e.oz ? 0.9 : 0.35}"/>`;
      s += S.t(x0, by + 34, 'low', { c: 'k m' }) + S.t(x0 + bw, by + 34, 'high', { a: 'end', c: 'k m' });
      if (e.oz) s += S.daire(x0 + bw * e.oz, by + 7, 10, { dolgu: 'accent', renk: 'paper', w: 2.5 });
      else s += S.t(x0 + bw / 2, by + 34, 'no comparison for this pattern', { a: 'middle', c: 'k m' });
      /* derivasyon duyarlılık sırası (kitapta sıra var, sayı yok) */
      const lx = dar ? x0 + 10 : x0 + bw + 40, ly = dar ? by + 112 : by + 70, cw = dar ? 60 : 38;
      s += S.t(lx - 10, dar ? by + 58 : y, 'Order of sensitivity', { c: 'b k' });
      ['V5', 'V4', 'II', 'V2', 'V3'].forEach((d, i) => {
        const hh = 46 - i * 8, xx = lx + i * cw;
        s += S.kutu(xx, ly - hh, cw - 10, hh, { dolgu: i ? 'basic-soft' : 'basic', renk: 'basic', r: 3 }) + S.t(xx + (cw - 10) / 2, ly + 18, d, { a: 'middle', c: 'b k' });
      });
      return s;
    },
    metin: (p) => EKG[+p.bicim].m
  });

  /* ---------- 4. Stent ve cerrahi zamanı: ACC/AHA 2016 algoritması ---------- */
  const stentKonum = (ay) => { const A = [0, 1, 3, 6, 12]; for (let i = 0; i < 4; i++) if (ay <= A[i + 1]) return i + (ay - A[i]) / (A[i + 1] - A[i]); return 4; };
  const SINIF = { c: 'Class III (harm): postpone elective surgery', w: 'Class IIb: if P2Y12/DAPT is to be stopped and the risk of further delaying surgery outweighs the risk of stent thrombosis, surgery may be considered', o: 'Class I: proceed with surgery', o2: 'Class I: proceed with surgery even if DAPT is to be stopped' };
  function stentKarar(p) {
    if (p.tur === 'des') return p.ay < 3 ? SINIF.c : p.ay < 6 ? SINIF.w : SINIF.o2;
    return p.ay < 1 ? SINIF.c : SINIF.o;
  }
  VIZ.kl03d_stent = (el) => SEKIL.sahne(el, {
    vb: [640, 430], vbDar: [360, 376], baslik: 'Stent type and timing of surgery',
    secenek: { id: 'tur', ad: 'Stent type', liste: [{ d: 'bms', ad: 'BMS + DAPT' }, { d: 'des', ad: 'DES + DAPT' }] },
    param: [{ id: 'ay', ad: 'Time since PCI', min: 0, max: 12, adim: 0.5, deger: 2, birim: 'months' }],
    ciz: (S, t, p) => {
      const dar = S.dar, des = p.tur === 'des', x0 = dar ? 30 : 50, W = S.w - 2 * x0, by = 34, bh = 24;
      const kon = (u) => x0 + (W * u) / 4;
      /* zaman şeridi */
      const bant = des ? [[0, 2, 'crit', 'III'], [2, 3, 'warn', 'IIb'], [3, 4, 'ok', 'I']] : [[0, 1, 'crit', 'III'], [1, 4, 'ok', 'I']];
      let s = '';
      bant.forEach(([a, b, c, ad]) => { s += `<rect x="${S.f(kon(a))}" y="${by}" width="${S.f(kon(b) - kon(a))}" height="${bh}" style="fill:${S.renk(c + '-soft')};stroke:${S.renk(c)};stroke-width:1.4"/>` + S.t((kon(a) + kon(b)) / 2, by + 17, ad, { a: 'middle', c: 'b k', renk: c }); });
      ['0', '30 days', '3 months', '6 months', '12 months'].forEach((z, i) => { s += S.cizgi([ [kon(i), by + bh], [kon(i), by + bh + 6]], { renk: 'muted', w: 1.4 }) + S.t(kon(i), by + bh + 22, z, { a: 'middle', c: 'k' }); });
      const mx = kon(stentKonum(p.ay));
      s += S.cizgi([ [mx, by - 6], [mx, by + bh + 6]], { renk: 'ink', w: 3 }) + S.t(mx, by - 12, S.f(p.ay) + ' ay', { a: 'middle', c: 'b k' });
      /* algoritma */
      const ry = 104, rw = dar ? 330 : 330;
      s += son(S, S.w / 2, ry, rw, 30, 'Elective surgery · DAPT to be stopped', 'basic', true);
      const kolon = (ox, tip, on) => {
        const dx = ox + (dar ? 92 : 88), hw = dar ? 62 : 58, hh = 28, lc = ox + (dar ? 274 : 246), lw = dar ? 144 : 136, ex = (dx + hw + lc - lw / 2) / 2;
        const Y1 = dar ? 178 : 248, Y2 = Y1 + 76, Y3 = Y2 + 70, isD = tip === 'des';
        const r = isD ? (p.ay >= 6 ? 'L1' : p.ay >= 3 ? 'L2' : 'L3') : (p.ay >= 1 ? 'L1' : 'L3');
        const a = (k) => on && r === k;
        let z = karar(S, dx, Y1, hw, hh, isD ? '≥ 6 months?' : '≥ 30 days?', on);
        z += kenar(S, [ [dx + hw, Y1], [lc - lw / 2, Y1]], a('L1'), 'ok', 'Yes', ex, Y1 - 8, 'middle');
        z += son(S, lc, Y1, lw, 44, ['Proceed with surgery', 'Class I'], 'ok', a('L1'));
        if (isD) {
          z += kenar(S, [ [dx, Y1 + hh], [dx, Y2 - hh]], on && p.ay < 6, 'accent', 'No', dx + 8, (Y1 + Y2) / 2 + 4);
          z += karar(S, dx, Y2, hw, hh, '≥ 3 months?', on && p.ay < 6);
          z += kenar(S, [ [dx + hw, Y2], [lc - lw / 2, Y2]], a('L2'), 'warn', 'Yes', ex, Y2 - 8, 'middle');
          z += son(S, lc, Y2, lw, 44, ['May be considered', 'Class IIb'], 'warn', a('L2'));
          z += kenar(S, [ [dx, Y2 + hh], [dx, Y3 - 22]], a('L3'), 'crit', 'No', dx + 8, (Y2 + Y3) / 2 + 2);
          z += son(S, dx, Y3, 2 * hw, 44, ['Postpone', 'Class III'], 'crit', a('L3'));
        } else {
          z += kenar(S, [ [dx, Y1 + hh], [dx, Y2 - 22]], a('L3'), 'crit', 'No', dx + 8, (Y1 + Y2) / 2 + 4);
          z += son(S, dx, Y2, 2 * hw, 44, ['Postpone', 'Class III'], 'crit', a('L3'));
        }
        return { z, dx, Y1, hh };
      };
      if (dar) {
        const k = kolon(0, p.tur, true);
        s += S.ok([ [S.w / 2, ry + 15], [S.w / 2, ry + 30], [k.dx, ry + 30], [k.dx, k.Y1 - k.hh]], { renk: 'accent', w: 2.2 }) + k.z;
      } else {
        s += S.ok([ [320, ry + 15], [320, 142]], { renk: 'accent', w: 2.2 }) + karar(S, 320, 168, 74, 26, 'Stent type?', true);
        const kb = kolon(0, 'bms', !des), kd = kolon(320, 'des', des);
        s += kenar(S, [ [246, 168], [kb.dx, 168], [kb.dx, kb.Y1 - kb.hh]], !des, 'accent', 'BMS', 180, 160, 'middle');
        s += kenar(S, [ [394, 168], [kd.dx, 168], [kd.dx, kd.Y1 - kd.hh]], des, 'accent', 'DES', 408, 160, 'middle');
        s += kb.z + kd.z;
      }
      return s;
    },
    metin: (p) => `<b>${p.tur === 'des' ? 'DES' : 'BMS'} + DAPT, ${String(p.ay)} months:</b> ${stentKarar(p)}. [[K7 s. 743]]<br>Do not stop an antiplatelet drug for a non-surgical reason (e.g. spinal anaesthesia) without discussing it with the patient and their cardiologist. [[K7 s. 742]]`
  });

  /* ---------- 5. İskemide bulguların sırası: TEE kısa eksen + izler ---------- */
  const TEE = [
    { ad: 'Trigger: HR and BP ↑', isk: 0, ekg: 0, pc: 0, kb: 1, m: 'The most common haemodynamic disturbances are hypertension and tachycardia; almost always they are the cause of the ischaemia, not its result. [[K7 s. 743]]' },
    { ad: 'Wall motion', isk: 34, ekg: 0, pc: 0, kb: 1, m: 'A new regional wall motion abnormality is a more sensitive and earlier indicator of ischaemia than the ECG; reduced systolic thickening may be more reliable than endocardial motion. The abnormality can also result from changes in heart rate, conduction, preload or afterload, or from drug-induced changes in contractility. [[K7 s. 744]]' },
    { ad: 'ECG change', isk: 34, ekg: 1, pc: 0, kb: 1, m: 'In animal studies in which coronary flow is progressively reduced, wall motion abnormalities develop before ECG changes. [[K7 s. 744]]' },
    { ad: 'PCWP ↑', isk: 34, ekg: 1, pc: 1, kb: 1, m: 'Ischaemia is often, but not always, accompanied by a sudden rise in PCWP; measuring it is now rare during general anaesthesia. [[K7 s. 743–744]]' },
    { ad: 'Late: hypotension', isk: 78, ekg: 1, pc: 1, kb: -1, m: 'Hypotension is a late and ominous sign of progressive ventricular dysfunction. [[K7 s. 743]]' }
  ];
  VIZ.kl03d_tee = (el) => SEKIL.sahne(el, {
    vb: [640, 312], vbDar: [360, 566], baslik: 'Order of findings in ischaemia', hareket: true, sure: 2.4,
    secenek: { id: 'asama', ad: 'Stage', liste: TEE.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const k = +p.asama, a = TEE[k], dar = S.dar, per = 0.6, ph = fr(t / per), c = ph < 0.4 ? Math.sin((PI * ph) / 0.4) : 0;
      const F = dar ? { ax: 180, ay: 10, rf: 206, aa: 0.56, cx: 180, cy: 128, R: 60 } : { ax: 158, ay: 10, rf: 262, aa: 0.52, cx: 158, cy: 156, R: 72 };
      const W = (a.isk * PI) / 180;
      const isk = a.isk ? (th) => S.clamp((W - Math.abs(Math.atan2(Math.sin(th), Math.cos(th)))) / 0.22, 0, 1) : null;
      let s = yol(S, yelpaze(S, F.ax, F.ay, F.rf, F.aa), 'basic-soft', 'line', 1.2, 0.6);
      s += yol(S, svHilal(S, F.cx, F.cy, F.R), 'clin-soft', 'clin', 1.4, 0.9);
      const L = sax(S, F.cx, F.cy, F.R, c, isk);
      s += `<path d="${L.d}" fill-rule="evenodd" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.6"/>`;
      L.pap.forEach(([x, y]) => { s += S.daire(x, y, F.R * 0.1, { dolgu: 'clin-soft', renk: 'clin', w: 1.2 }); });
      if (a.isk) s += `<path d="${L.bolge(-W, W)}" style="fill:${S.renk('crit')};opacity:.55"/>`;
      s += S.t(F.cx - F.R * 1.42, F.cy + 5, 'RV', { a: 'middle', c: 'b k', renk: 'clin' }) + S.t(F.cx, F.cy + 5, 'LV', { a: 'middle', c: 'b k', renk: 'muted' });
      const fb = F.ay + F.rf * Math.cos(F.aa);
      s += S.t(F.cx, fb + 20, 'TEE · transgastric short axis', { a: 'middle', c: 'k m' });
      const ly = fb + 44, lx = dar ? 40 : 30;
      s += S.kutu(lx, ly - 11, 14, 14, { dolgu: 'clin-soft', renk: 'clin', r: 3 }) + S.t(lx + 20, ly, 'thickens', { c: 'k' });
      s += S.kutu(lx + (dar ? 150 : 130), ly - 11, 14, 14, { dolgu: 'crit', renk: 'crit', r: 3 }) + S.t(lx + (dar ? 170 : 150), ly, 'does not thicken', { c: 'k' });
      /* zaman çizelgesi */
      const X0 = dar ? 14 : 322, X1 = dar ? 346 : 628, ty = dar ? 296 : 28, sp = (X1 - X0 - 28) / 4;
      const kis = ['Trigger', 'Wall', 'ECG', 'PCWP ↑', 'BP ↓'];
      s += S.cizgi([ [X0 + 14, ty], [X1 - 14, ty]], { renk: 'line', w: 2 });
      kis.forEach((z, i) => { const x = X0 + 14 + i * sp, on = i <= k; s += S.daire(x, ty, i === k ? 9 : 7, { dolgu: on ? (i === 4 ? 'crit' : 'accent') : 'paper', renk: on ? (i === 4 ? 'crit' : 'accent') : 'line', w: 2 }) + S.t(x, ty + 26, z, { a: 'middle', c: i === k ? 'b k' : 'k m' }); });
      /* izler */
      const rows = dar ? [404, 474, 544] : [120, 198, 276], tx0 = X0, tx1 = X1;
      const yk = (r) => r - 48;
      s += S.t(X0, yk(rows[0]), 'ECG', { c: 'b k' }) + rz(S, X0 + (dar ? 76 : 70), yk(rows[0]) - 5, 'HR ↑', 'warn');
      if (a.ekg) s += rz(S, X0 + (dar ? 140 : 128), yk(rows[0]) - 5, 'ST ↓', 'crit');
      s += iz(S, tx0, tx1, rows[0] - 4, 0.42, (u) => ekgY(u, a.ekg ? { dep: 28, ste: 28, ta: 10 } : {}), 3, t, per, { renk: a.ekg ? 'crit' : 'ink', w: 2.2 });
      s += S.t(X0, yk(rows[1]), 'Arterial pressure', { c: 'b k' }) + rz(S, X0 + (dar ? 166 : 150), yk(rows[1]) - 5, a.kb > 0 ? 'BP ↑' : 'BP ↓', a.kb > 0 ? 'warn' : 'crit');
      s += iz(S, tx0, tx1, rows[1] + 4, 44, (u) => (a.kb > 0 ? art(u) : 0.1 + 0.5 * art(u)), 3, t, per, { renk: a.kb > 0 ? 'crit' : 'crit', w: 2.2 });
      s += S.t(X0, yk(rows[2]) + 8, 'PCWP', { c: 'b k' });
      if (a.pc) s += rz(S, X0 + (dar ? 92 : 84), yk(rows[2]) + 3, 'sudden ↑', 'warn') + S.cizgi([ [tx0, rows[2] - 6], [tx1, rows[2] - 6]], { renk: 'muted', w: 1, kesik: true });
      s += iz(S, tx0, tx1, rows[2] - (a.pc ? 26 : 6), 9, (u) => 0.9 * g(u - 0.15, 0.06) + 1.1 * g(u - 0.72, 0.08), 3, t, per, { renk: 'basic', w: 2 });
      return s;
    },
    metin: (p) => TEE[+p.asama].m
  });

  /* ---------- 6. SVT karar yolu ---------- */
  const SVT = [
    { ad: 'Collapse present', yol: ['q1', 'A'], m: 'In SVT causing haemodynamic collapse, synchronised cardioversion is used. The haemodynamic effect of SVT results from loss of AV synchrony and shortening of diastolic filling time. [[K7 s. 744]]' },
    { ad: 'Stable · wide QRS', yol: ['q1', 'q2', 'B'], m: 'A wide-QRS tachycardia resembling VT is treated as VT until proven otherwise. [[K7 s. 745]]' },
    { ad: 'Stable · narrow QRS · no WPW', yol: ['q1', 'q2', 'q3', 'C'], m: 'In a patient without an accessory pathway, beta-blockers and calcium channel blockers are used; adenosine slows AV node conduction and can break the re-entry circuit. [[K7 s. 744–745]]' },
    { ad: 'Stable · narrow QRS · WPW present', yol: ['q1', 'q2', 'q3', 'D', 'X'], m: 'In known WPW, procainamide or ibutilide is used. IV amiodarone, adenosine, digoxin and non-dihydropyridine calcium channel blockers fall under class III (harm) in WPW; in pre-excitation they may increase the ventricular response. [[K7 s. 745]]' }
  ];
  VIZ.kl03d_svt = (el) => SEKIL.sahne(el, {
    vb: [640, 470], vbDar: [360, 520], baslik: 'SVT decision tree', hareket: true, sure: 3,
    secenek: { id: 'yol', ad: 'Clinical situation', liste: SVT.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const k = +p.yol, o = SVT[k], dar = S.dar, on = (z) => o.yol.includes(z), lh = LH(S);
      /* EKG şeridi: P yok, hızlı yanıt */
      const sx = dar ? 8 : 14, sw = dar ? 228 : 420, sy = 20, sh = dar ? 72 : 76;
      let s = S.t(sx, 13, dar ? 'No P · rapid response' : 'No P wave · rapid ventricular response', { c: 'k b', renk: 'muted' });
      s += kagit(S, sx, sy, sw, sh, dar ? 5.7 : 6);
      s += iz(S, sx + 2, sx + sw - 2, sy + sh * 0.72, 0.62, (u) => ekgY(u, k === 1 ? { p: false, qw: 1.9, ta: -14 } : { p: false }), 6, t, 1 / 3, { renk: 'ink', w: 2 });
      /* reentri halkası */
      const rx = dar ? 298 : 540, ry = dar ? 58 : 58, ex = dar ? 44 : 64, ey = dar ? 26 : 30;
      s += `<ellipse cx="${rx}" cy="${ry}" rx="${ex * 0.55}" ry="${ey * 0.55}" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.4"/>`;
      s += `<ellipse cx="${rx}" cy="${ry}" rx="${ex}" ry="${ey}" style="fill:none;stroke:${S.renk('accent')};stroke-width:2.4;stroke-dasharray:7 5"/>`;
      const blok = k === 2, ang = blok ? Math.min(t * 2 * PI * 0.8, PI / 2 - 0.35) : t * 2 * PI * 1.0;
      if (blok) s += S.cizgi([ [rx - 4, ry + ey - 12], [rx + 4, ry + ey + 12]], { renk: 'crit', w: 5 });
      s += S.daire(rx + ex * Math.cos(ang), ry + ey * Math.sin(ang), 6, { dolgu: 'accent', renk: 'paper' });
      s += S.t(rx, ry + 5, 'AV', { a: 'middle', c: 'b k', renk: 'basic' });
      s += S.t(rx, 12, blok ? (dar ? 'circuit broken' : 'adenosine: circuit broken') : (dar ? 'reentri' : 're-entry circuit'), { a: 'middle', c: 'k b', renk: blok ? 'crit' : 'muted' });
      /* ağaç */
      const dx = dar ? 88 : 150, hw = dar ? 78 : 112, hh = dar ? 32 : 28, lc = dar ? 278 : 455, lw = dar ? 150 : 300, kx = (dx + hw + lc - lw / 2) / 2;
      const Y = dar ? [146, 232, 318, 398] : [142, 222, 302, 376];
      const Q = [dar ? ['Haemodynamic', 'collapse?'] : 'Haemodynamic collapse?', dar ? ['QRS', 'wide?'] : 'Is the QRS wide?', dar ? ['Known', 'WPW?'] : 'Known WPW / accessory pathway?'];
      const LF = [['A', 'crit', ['Synchronised', 'cardioversion'], 'Yes'], ['B', 'warn', dar ? ['Treat as VT', 'until proven otherwise'] : ['Until proven otherwise', 'treat as VT'], 'Yes'], ['C', 'ok', dar ? ['β-blocker · CCB', 'adenosine'] : ['Beta-blocker · calcium channel blocker', 'adenosine'], 'No']];
      for (let i = 0; i < 3; i++) {
        const qk = 'q' + (i + 1);
        s += karar(S, dx, Y[i], hw, hh, Q[i], on(qk));
        const [lk, c, tx, lab] = LF[i];
        s += kenar(S, [ [dx + hw, Y[i]], [lc - lw / 2, Y[i]]], on(lk), c, lab, kx, Y[i] - 8, 'middle');
        s += son(S, lc, Y[i], lw, 48, tx, c, on(lk));
        const nk = i < 2 ? 'q' + (i + 2) : 'D';
        s += kenar(S, [ [dx, Y[i] + hh], [dx, Y[i + 1] - (i < 2 ? hh : 24)]], on(nk), 'accent', i < 2 ? 'No' : 'Yes', dx + 8, (Y[i] + Y[i + 1]) / 2 + 6);
      }
      s += son(S, dx, Y[3], 2 * hw, 48, ['Procainamide', 'or ibutilide'], 'ok', on('D'));
      s += S.t(dx + hw + 14, Y[3] - 6, dar ? ['Class III:', 'avoid ↓'] : ['Class III (harmful): may increase', 'the ventricular response ↓'], { c: 'k b', renk: on('X') ? 'crit' : 'muted', lh });
      /* kaçınılacak ilaçlar: üstü çizili kapsüller */
      const ilac = ['IV amiodarone', 'adenosine', 'digoxin', dar ? 'non-DHP CCB' : 'Non-DHP CCB'];
      ilac.forEach((z, i) => {
        const pw = dar ? 164 : 138, ph = 32, px = dar ? 8 + (i % 2) * (pw + 16) : 14 + i * (pw + 14), py = dar ? 446 + Math.floor(i / 2) * 40 : 424;
        s += `<g style="opacity:${on('X') ? 1 : 0.38}">` + S.kutu(px, py, pw, ph, { dolgu: 'crit-soft', renk: 'crit', r: 16 }) + S.cizgi([ [px + pw / 2, py + 3], [px + pw / 2, py + ph - 3]], { renk: 'crit', w: 1, soluk: true }) +
          S.t(px + pw / 2, py + 21, z, { a: 'middle', c: 'b k' }) + S.cizgi([ [px + 10, py + ph - 6], [px + pw - 10, py + 6]], { renk: 'crit', w: 2.4 }) + '</g>';
      });
      return s;
    },
    metin: (p) => SVT[+p.yol].m
  });

  /* ---------- 7. AF mekanizmaları: atriyumlar arkadan ---------- */
  const AF = [
    { ad: 'Focal trigger', m: 'The trigger focus is often in the pulmonary vein region; the wavelets that arise sustain fibrillatory conduction as in multiple wavelet re-entry. [[K7 s. 745–746]]' },
    { ad: 'Multiple wavelet re-entry', m: 'Atrial muscle loss and fibrosis make depolarisation and repolarisation heterogeneous; wavelets randomly re-enter previously excited tissue, and their paths change with every cycle. [[K7 s. 745–746]]' },
    { ad: 'Accessory pathway + AF', m: 'In a patient with an accessory pathway, AF can cause a rapid ventricular response and haemodynamic collapse; digitalis, verapamil and diltiazem slow AV nodal conduction but do not slow conduction through the accessory pathway. Caution with beta-blockers as well in pre-excitation. [[K7 s. 746]]' }
  ];
  const LA_D = 'M52 100C60 66 110 58 150 68C190 76 202 110 198 140C192 172 150 190 110 186C70 182 44 160 46 132C47 118 49 108 52 100Z';
  const RA_D = 'M204 94C216 64 270 56 300 74C330 94 332 150 312 176C292 198 238 200 216 182C200 166 196 122 204 94Z';
  VIZ.kl03d_af = (el) => SEKIL.sahne(el, {
    vb: [640, 392], vbDar: [360, 392], baslik: 'Mechanisms of atrial fibrillation', hareket: true, sure: 6,
    secenek: { id: 'mek', ad: 'Mechanism', liste: AF.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const m = +p.mek, ox = (S.w - 360) / 2;
      let s = `<g transform="translate(${S.f(ox)} 0)">`;
      /* venler */
      [['M58 92L18 70', 'PV', 20, 62], ['M54 160L14 186', 'PV', 18, 206], ['M168 72L176 30', 'PV', 158, 26], ['M150 184L150 226', 'PV', 136, 240]].forEach(([d, ad, x, y]) => { s += boru(S, d, 'basic', 18) + S.t(x, y, ad, { a: 'middle', c: 'k m' }); });
      s += boru(S, 'M262 68L262 16', 'clin', 24) + S.t(278, 24, 'SVC', { c: 'k m' });
      s += boru(S, 'M290 186L294 236', 'clin', 24) + S.t(310, 238, 'IVC', { c: 'k m' });
      /* ventriküller (taban) */
      s += yol(S, 'M84 262C124 246 252 246 292 262C302 292 232 320 188 322C142 320 72 292 84 262Z', m === 2 ? 'crit-soft' : 'paper', m === 2 ? 'crit' : 'line', m === 2 ? 2.4 : 1.6);
      s += S.t(188, 296, m === 2 ? 'Ventricle · very rapid response' : 'Ventricles', { a: 'middle', c: 'b k', renk: m === 2 ? 'crit' : undefined });
      /* atriyumlar */
      s += yol(S, RA_D, 'clin-soft', 'clin', 1.8) + yol(S, LA_D, 'basic-soft', 'basic', 1.8);
      s += S.t(116, 150, 'Left atrium', { a: 'middle', c: 'b k' }) + S.t(266, 152, 'Right atrium', { a: 'middle', c: 'b k' });
      const clip = `<clipPath id="kl03d-af-at"><path d="${LA_D}"/><path d="${RA_D}"/></clipPath>`;
      s += clip + '<g clip-path="url(#kl03d-af-at)">';
      if (m === 0) {
        for (let k = 0; k < 3; k++) { const u = fr(t * 0.5 + k / 3); s += `<circle cx="62" cy="96" r="${S.f(8 + u * 250)}" style="fill:none;stroke:${S.renk('accent')};stroke-width:2.4;opacity:${S.f((1 - u) * 0.85)}"/>`; }
      } else {
        const c = Math.floor(t / 1.5) % 4, sw = [0, 1.7, 3.1, 4.4][c];
        [[110, 110, 34, 0.4], [150, 150, 22, 1.2], [70, 150, 20, 2.0], [250, 110, 32, 0.9], [280, 160, 20, 2.4]].forEach(([cx, cy, r, ph], k) => {
          const pp = []; const a0 = ph + sw + k, span = 4.2 + 0.6 * Math.sin(sw + k);
          for (let j = 0; j <= 20; j++) { const aa = a0 + (j / 20) * span; pp.push([cx + 6 * Math.sin(sw + k) + r * Math.cos(aa), cy + 5 * Math.cos(sw * 1.3 + k) + r * 0.8 * Math.sin(aa)]); }
          s += S.ok(pp, { renk: 'accent', w: 2 }) + S.akis(pp, t + k * 0.3, { n: 1, hiz: 0.45 + 0.1 * k, r: 4 });
        });
      }
      s += '</g>';
      if (m === 0) s += `<circle cx="62" cy="96" r="${S.f(7 + 2 * Math.sin(t * 7))}" style="fill:${S.renk('crit')};stroke:${S.renk('paper')};stroke-width:1.5"/>`;
      if (m === 1) [[96, 128, 16, 10], [178, 112, 12, 9], [240, 168, 14, 9]].forEach(([x, y, a, b]) => { s += `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" style="fill:${S.renk('muted')};opacity:.5"/>`; });
      /* AV düğüm ve iletim */
      const avc = m === 2 ? 'crit' : 'ink';
      s += S.daire(214, 206, 8, { dolgu: 'paper', renk: avc, w: 2 }) + S.t(228, 214, 'AV node', { c: 'k' });
      if (m === 2) {
        s += S.cizgi([ [206, 198], [222, 214]], { renk: 'crit', w: 3.4 }) + S.cizgi([ [222, 198], [206, 214]], { renk: 'crit', w: 3.4 });
        s += boru(S, 'M66 180L86 258', 'crit', 10) + S.t(8, 236, ['Accessory', 'pathway'], { c: 'b k', renk: 'crit', lh: LH(S) });
        s += S.akis([ [110, 130], [66, 180], [86, 258]], t, { n: 6, hiz: 1.4, renk: 'crit', r: 4 });
        s += S.t(8, 352, wrap('AV nodal blockers (digitalis, verapamil, diltiazem) do not slow conduction through the accessory pathway', S.dar ? 40 : 46), { c: 'k', renk: 'crit', lh: LH(S) });
      } else {
        s += S.akis([ [180, 150], [214, 206], [200, 262]], t, { n: m === 1 ? 2 : 3, hiz: m === 1 ? 0.8 : 1.1, renk: 'accent' });
        s += S.t(8, 352, m === 0 ? 'red dot: pulmonary vein focus' : 'grey: fibrosis · arrows: wavelets', { c: 'k', renk: m === 0 ? 'crit' : 'muted' });
      }
      s += S.t(8, S.dar ? 384 : 380, 'Posterior view · up to 35% after cardiac surgery', { c: 'k m' });
      return s + '</g>';
    },
    metin: (p) => AF[+p.mek].m + '<br>Postoperative AF develops in up to 35% of patients who have had cardiac surgery. [[K7 s. 745]]'
  });

  /* ---------- 8. Ventriküler ritimler: EKG kâğıdı + siklus + hız ölçeği ---------- */
  const dar1 = (tt, c) => { const d = tt - c; return 38 * g(d, 0.012) - 8 * g(d - 0.03, 0.012) + 5 * g(d + 0.17, 0.04) + 7 * g(d - 0.27, 0.05); };
  const genis = (tt, c, a, w = 0.055) => { const d = tt - c; return a * (g(d, w) - 0.6 * g(d - 1.5 * w, 1.1 * w)); };
  const lbbb = (tt, c) => { const d = tt - c; return -38 * g(d, 0.06) + 9 * g(d - 0.14, 0.06); };
  const topla = (tt, arr) => arr.reduce((a, f) => a + f(tt), 0);
  const VT_TEDAVI_VARSAYILAN = 'Look for and correct the underlying cause; cardioversion if haemodynamics deteriorate. [[K7 s. 748–749]]';
  const VT = [
    { ad: 'Non-sustained VT (monomorphic)', f: (x) => topla(x, [0.2, 0.7, 2.7].map((c) => (u) => dar1(u, c)).concat([1.05, 1.35, 1.65, 1.95, 2.25].map((c) => (u) => genis(u, c, 38)))), an: 'sinus rhythm · 5 identical wide QRS complexes · sinus rhythm', kal: [1.05, 1.35, '< 600 ms'], hz: [100, 400, 1], sure: '< 30 s',
      o: 'Three or more consecutive ventricular complexes, rate >100/min (cycle <600 ms); lasts less than 30 s and terminates spontaneously; single QRS form. [[K7 s. 747–748]]', t: 'Investigated before surgery; the risk of perioperative MI/death may not be increased; correct the cause. [[K7 s. 748]]' },
    { ad: 'Non-sustained VT (polymorphic)', f: (x) => topla(x, [0.2, 0.7, 2.8].map((c) => (u) => dar1(u, c)).concat([ [1.1, 34], [1.38, -28], [1.66, 40], [1.92, -22], [2.2, 30], [2.5, -36]].map(([c, a], i) => (u) => genis(u, c, a, 0.04 + 0.012 * (i % 3))))), an: 'sinus · short run with changing QRS form · sinus', kal: [1.38, 1.66, '600–180 ms'], hz: [100, 333], sure: '< 30 s',
      o: 'Cycle 600–180 ms, variable QRS form; lasts less than 30 s. [[K7 s. 747]]', t: VT_TEDAVI_VARSAYILAN },
    { ad: 'Sustained VT', f: (x) => topla(x, Array.from({ length: 9 }, (_, i) => (u) => genis(u, 0.2 + i * 0.33, 36))), an: 'identical wide QRS complexes throughout the strip', kal: [0.53, 0.86, '< 600 ms'], hz: [100, 400, 1], sure: '> 30 s',
      o: 'VT lasting longer than 30 s, or needing termination before 30 s because of haemodynamic compromise; may be mono- or polymorphic. [[K7 s. 747–748]]', t: 'Cardioversion if haemodynamics deteriorate; otherwise amiodarone or procainamide; beta-blocker in ischaemia. [[K7 s. 748–749]]' },
    { ad: 'Bundle branch re-entrant tachycardia', f: (x) => topla(x, Array.from({ length: 7 }, (_, i) => (u) => lbbb(u, 0.3 + i * 0.4))), an: 'Wide QRS with LBBB morphology', kal: [0.7, 1.1, '< 600 ms'], hz: [100, 400, 1],
      o: 'His–Purkinje re-entry, usually LBBB morphology, most often in cardiomyopathy. [[K7 s. 747]]', t: VT_TEDAVI_VARSAYILAN },
    { ad: 'Bidirectional VT', f: (x) => topla(x, Array.from({ length: 8 }, (_, i) => (u) => genis(u, 0.25 + i * 0.36, i % 2 ? -36 : 36, 0.05))), an: 'QRS alternately up and down', kal: [0.61, 0.97, '< 600 ms'], hz: [100, 400, 1],
      o: 'The frontal QRS axis changes from beat to beat; often digitalis toxicity. [[K7 s. 747]]', t: VT_TEDAVI_VARSAYILAN },
    { ad: 'Torsades de pointes', f: (x) => topla(x, [(u) => dar1(u, 0.12), (u) => genis(u, 0.42, 30), (u) => dar1(u, 0.98), (u) => (u > 1.2 ? 40 * Math.pow(Math.abs(Math.sin((PI * (u - 1.2)) / 0.9)), 0.8) * Math.sin((2 * PI * (u - 1.2)) / 0.19) * (u < 2.9 ? 1 : 0) : 0)]), an: 'short–long–short interval, then a twisting spindle-shaped wave', kal: [0.96, 1.33, 'Long QT'], hz: null,
      o: 'Long QT/QTc; the typical form is short–long–short, the short-coupled form begins after a normal–short interval. [[K7 s. 747–748]]', t: 'Pacing or isoprenaline if pause-dependent; magnesium sulphate in long QT. [[K7 s. 749]]' },
    { ad: 'Ventricular flutter', f: (x) => 38 * Math.sin((2 * PI * x) / 0.2), an: 'regular sine-like wave, no isoelectric line between waves', kal: [1.05, 1.25, '≈ 200 ms'], hz: [292, 308],
      o: 'About 300/min (cycle 200 ms), regular (variability 30 ms or less). [[K7 s. 747]]', t: VT_TEDAVI_VARSAYILAN },
    { ad: 'VF', f: (x) => 20 * (Math.sin(2 * PI * 5.7 * x) + 0.7 * Math.sin(2 * PI * 8.3 * x + 1) + 0.6 * Math.sin(2 * PI * 3.1 * x + 2)) * (0.6 + 0.4 * Math.sin(2 * PI * 0.7 * x + 0.5)), an: 'irregular form and amplitude', kal: [1.2, 1.375, '≤ 180 ms'], hz: [333, 400, 1],
      o: '>300/min (cycle 180 ms or less); cycle length, morphology and amplitude vary markedly. [[K7 s. 748]]', t: 'Immediate defibrillation and resuscitation algorithms; then stabilise the rhythm with amiodarone. [[K7 s. 748–749]]' }
  ];
  VIZ.kl03d_vt = (el) => SEKIL.sahne(el, {
    vb: [640, 282], vbDar: [360, 316], baslik: 'Ventricular rhythm strips',
    secenek: { id: 'ritim', ad: 'Rhythm', liste: VT.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const r = VT[+p.ritim], dar = S.dar, x0 = 10, w = S.w - 20, top = 30, hh = 112, y0 = top + hh * 0.55, sx = (tt) => x0 + (w * tt) / 3;
      let s = kagit(S, x0, top, w, hh, w / 75);
      const n = Math.round(w / 1.5), pts = [];
      for (let k = 0; k <= n; k++) { const tt = (3 * k) / n; pts.push([x0 + (w * k) / n, y0 - Math.max(-48, Math.min(48, r.f(tt)))]); }
      s += S.cizgi(pts, { renk: 'ink', w: 2.2 });
      /* pergel: siklus ya da QT */
      const [a, b, lab] = r.kal, xa = sx(a), xb = sx(b);
      s += S.cizgi([ [xa, 12], [xa, top + 10]], { renk: 'accent', w: 1.6 }) + S.cizgi([ [xb, 12], [xb, top + 10]], { renk: 'accent', w: 1.6 }) + S.ok([ [xa, 16], [xb, 16]], { renk: 'accent', w: 1.6, cift: true });
      s += S.t(Math.max(xb, xa) + 8, 21, lab, { c: 'b k', renk: 'accent' });
      if (r.sure) s += rz(S, x0 + w - 40, top + 16, r.sure, r.sure[0] === '>' ? 'warn' : 'basic');
      s += S.t(x0 + 2, top + hh + 20, '25 mm/s · 3 s', { c: 'k m' }) + S.t(x0 + w, top + hh + 20, wrap(r.an, dar ? 22 : 60), { a: 'end', c: 'k m', lh: LH(S) });
      /* hız ölçeği */
      const ay = dar ? 252 : 226, ax0 = x0 + 10, ax1 = x0 + w - 10, X = (v) => ax0 + ((ax1 - ax0) * v) / 400;
      s += `<rect x="${S.f(X(100))}" y="${ay - 10}" width="${S.f(X(300) - X(100))}" height="20" style="fill:${S.renk('warn-soft')}"/>` + `<rect x="${S.f(X(300))}" y="${ay - 10}" width="${S.f(X(400) - X(300))}" height="20" style="fill:${S.renk('crit-soft')}"/>`;
      s += S.cizgi([ [ax0, ay + 10], [ax1, ay + 10]], { renk: 'ink', w: 1.6 });
      [0, 100, 200, 300, 400].forEach((v) => { s += S.cizgi([ [X(v), ay + 10], [X(v), ay + 16]], { renk: 'ink', w: 1.4 }) + S.t(X(v), ay + 32, String(v), { a: 'middle', c: 'k' }); });
      s += S.t(ax1, ay + 50, 'beats/min', { a: 'end', c: 'k m' }) + S.t(X(100), ay + 50, '600 ms', { a: 'middle', c: 'k m' }) + S.t(X(333), ay + (dar ? 50 : 50), dar ? '' : '180 ms', { a: 'middle', c: 'k m' });
      s += S.t(X(200), ay - 16, 'VT > 100', { a: 'middle', c: 'k b', renk: 'warn' }) + S.t(X(360), ay - 16, dar ? 'VF' : 'VF > 300', { a: 'middle', c: 'k b', renk: 'crit' });
      if (r.hz) {
        const [h1, h2, acik] = r.hz;
        s += acik ? S.ok([ [X(h1), ay], [X(h2) - 2, ay]], { renk: 'accent', w: 5 }) : S.cizgi([ [X(h1), ay], [X(h2), ay]], { renk: 'accent', w: 7 });
        s += S.daire(X(h1), ay, 5, { dolgu: 'accent', renk: 'paper' });
      } else s += S.t((ax0 + ax1) / 2, ay + 5, 'long QT instead of a rate criterion', { a: 'middle', c: 'b k', renk: 'accent' });
      return s;
    },
    metin: (p) => `<b>${VT[+p.ritim].ad}.</b> ${VT[+p.ritim].o} <b>Treatment:</b> ${VT[+p.ritim].t}`
  });

  /* ---------- 9. Geniş QRS ve CRT ---------- */
  VIZ.kl03d_crt = (el) => SEKIL.sahne(el, {
    vb: [640, 376], vbDar: [360, 376], baslik: 'Wide QRS and CRT', hareket: true, sure: 2,
    secenek: { id: 'mod', ad: 'Mode', liste: [{ d: 'g', ad: 'Wide QRS (>120 ms)' }, { d: 'c', ad: 'CRT (biventricular pacing)' }] },
    ciz: (S, t, p) => {
      const crt = p.mod === 'c', ph = (t % 2) / 2, ox = (S.w - 300) / 2;
      const bump = (st) => Math.sin(PI * S.clamp((ph - st) / 0.3, 0, 1));
      const ds = 34 * bump(crt ? 0.38 : 0.36), dl = 34 * bump(crt ? 0.38 : 0.6);
      const duv = (bx, sgn, d) => { const pp = []; for (let k = 0; k <= 8; k++) { const yy = 24 + (k / 8) * 150; pp.push([bx + sgn * d * Math.sin(PI * (0.15 + (0.7 * k) / 8)), yy]); } return pp; };
      const sol = duv(54, 1, ds), sag = duv(246, -1, dl);
      let s = `<g transform="translate(${S.f(ox)} 0)">`;
      s += `<path d="${S.d(sol.concat(sag.slice().reverse()))}Z" style="fill:${S.renk('crit-soft')};opacity:.45"/>`;
      s += S.cizgi(sol, { renk: 'basic', w: 14 }) + S.cizgi(sag, { renk: 'clin', w: 14 });
      s += S.t(54, 206, 'Septum', { a: 'middle', c: 'b', renk: 'basic' }) + S.t(246, 206, 'Lateral wall', { a: 'middle', c: 'b', renk: 'clin' });
      s += S.t(150, 112, 'Left ventricle', { a: 'middle', c: 'k m' });
      if (crt) {
        s += S.cizgi([ [150, 4], [90, 30], [64, 86]], { renk: 'basic', w: 3 }) + S.daire(64, 86, 6, { dolgu: 'basic', renk: 'paper' }) + S.t(100, 50, 'RV', { c: 'b k', renk: 'basic' });
        s += S.cizgi([ [150, 4], [214, 30], [236, 100]], { renk: 'clin', w: 3 }) + S.daire(236, 100, 6, { dolgu: 'clin', renk: 'paper' }) + S.t(224, 56, 'KS', { c: 'b k', renk: 'clin', a: 'end' });
      }
      s += '</g>';
      const sv = crt ? ['stroke volume ↑', 'ok'] : ['stroke volume ↓', 'crit'];
      s += S.rozet(S.w / 2, 226, sv[0], { dolgu: sv[1] + '-soft', renk: sv[1] });
      const ex = 16, ew = S.w - 32, ey = 334;
      const qw = crt ? 0.9 : 1.55, o = { qw, ta: 18 };
      s += S.cizgi(ekgYol(ex, ew, ey, o), { renk: crt ? 'ok' : 'crit', w: 2.6 });
      s += S.cizgi([ [ex + ew * ph, ey - 52], [ex + ew * ph, ey + 22]], { renk: 'accent', w: 2, kesik: true });
      s += S.t(ex + ew, 262, 'ECG: ' + (crt ? 'narrower QRS' : 'wide QRS'), { a: 'end', c: 'b k' });
      if (crt) s += S.t(S.w / 2, 366, S.dar ? 'RV: right ventricle · CS: coronary sinus' : 'RV: right ventricular lead · CS: coronary sinus (lateral) lead', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => (p.mod === 'c' ? 'Resynchronisation makes contraction more effective and improves functional status. [[K7 s. 749]]' : 'With conduction delay, the lateral and septal walls do not contract effectively and systole becomes inefficient. [[K7 s. 749]]')
  });

  /* ---------- 10. ICD ve koter: akım yolu, EKG ve nabız dalgası ---------- */
  const KOTER = [
    { d: 'y', ad: 'Monopolar · pad near the ICD', emi: 1, m: 'If the grounding pad is near the ICD, the diathermy current passes close to the device: the device may interpret the diathermy as VF, suppress pacing because of artefact, increase the rate through the rate-responsive sensor, or revert to a backup/reset mode. [[K7 s. 750]]' },
    { d: 'u', ad: 'Monopolar · pad distant, short bursts', emi: 0.35, m: 'Placing the pad away from the ICD and limiting diathermy to short bursts reduce the likelihood of problems but do not eliminate it. [[K7 s. 750]]' },
    { d: 'b', ad: 'Bipolar diathermy', emi: 0.08, m: 'In bipolar diathermy the current stays between the two tips; bipolar diathermy is recommended whenever possible. [[K7 s. 750]]' }
  ];
  const TASI_AD = ['off', 'on'];
  VIZ.kl03d_icd = (el) => {
    const temizle = SEKIL.sahne(el, {
      vb: [640, 336], vbDar: [360, 610], baslik: 'ICD and diathermy', hareket: true, sure: 6,
      secenek: { id: 'koter', ad: 'Diathermy', liste: KOTER.map((o) => ({ d: o.d, ad: o.ad })) },
      param: [{ id: 'tasi', ad: 'Defibrillator (antitachycardia) function', min: 0, max: 1, adim: 1, deger: 1 }],
      ciz: (S, t, p) => {
        const dar = S.dar, K = KOTER.find((o) => o.d === p.koter), tasi = p.tasi > 0;
        const kosu = (tt) => fr(tt / 3) < 0.4, simdi = kosu(t), yakin = K.d === 'y';
        let s = `<g transform="translate(${dar ? 14 : 0} 0)">`;
        /* kalp ve damarlar */
        s += boru(S, 'M150 58L150 118', 'basic', 18) + S.t(134, 96, 'SVC', { a: 'end', c: 'k m' });
        s += boru(S, 'M184 116C182 82 192 64 212 62C232 62 242 76 240 102', 'clin', 18);
        s += yol(S, 'M146 108C116 104 102 128 104 160C106 200 140 236 182 254C214 238 246 206 248 168C250 132 228 108 198 112C184 104 164 104 146 108Z', 'crit-soft', 'crit', 1.6, 0.9);
        s += yol(S, 'M150 116C176 150 186 196 182 250', 'none', 'crit', 1.2, 0.5, ';stroke-dasharray:4 4');
        /* ICD gövdesi ve elektrot */
        s += S.kutu(34, 30, 66, 52, { dolgu: 'line', renk: 'muted', r: 22, w: 2 }) + S.kutu(58, 22, 30, 12, { dolgu: 'paper', renk: 'muted', r: 4 });
        s += S.t(67, 62, 'ICD', { a: 'middle', c: 'b k' });
        s += yol(S, 'M84 26C108 14 140 22 150 50L150 118C146 140 138 160 152 190C162 212 176 232 184 244', 'none', 'ink', 2.6);
        s += yol(S, 'M150 70L150 108', 'none', 'ink', 6, 1, ';stroke-dasharray:2 2') + yol(S, 'M160 204C170 220 178 232 184 244', 'none', 'ink', 6, 1, ';stroke-dasharray:2 2');
        s += S.t(196, 248, 'shock coil', { c: 'k m' });
        /* dış pedler */
        if (!tasi) {
          s += S.kutu(258, 118, 40, 56, { dolgu: 'crit-soft', renk: 'crit', r: 8, w: 2 }) + S.cizgi([ [298, 130], [330, 110]], { renk: 'crit', w: 2 }) + S.t(278, 110, 'external pad', { a: 'middle', c: 'b k', renk: 'crit' });
        }
        /* koter ve plak */
        const T = [220, 300];
        if (K.d === 'b') {
          s += yol(S, 'M300 250L224 296L226 300L302 258Z', 'line', 'muted', 1.4) + yol(S, 'M302 258L230 306L228 310L300 266Z', 'line', 'muted', 1.4);
          if (simdi) s += S.cizgi([ [224, 298], [228, 302], [224, 304], [229, 308]], { renk: 'warn', w: 2.4 });
          s += S.t(300, 292, 'bipolar', { c: 'b k' });
        } else {
          s += yol(S, 'M229 301L303 261L297 251L223 291Z', 'line', 'muted', 1.4) + S.cizgi([T, [226, 296]], { renk: 'ink', w: 3 }) + S.cizgi([ [300, 256], [334, 238]], { renk: 'muted', w: 2 });
          s += S.t(300, 286, 'Diathermy', { c: 'b k' });
          const pl = yakin ? [100, 142] : [44, 300];
          s += S.kutu(pl[0] - 24, pl[1] - 15, 48, 30, { dolgu: 'basic-soft', renk: 'basic', r: 6, w: 2 }) + S.t(pl[0], pl[1] + (yakin ? -22 : 34), 'plaque', { a: 'middle', c: 'b k', renk: 'basic' });
          if (simdi) {
            const yolN = yakin ? [T, [196, 262], [160, 206], [124, 166], pl] : [T, [160, 306], [100, 304], pl];
            s += S.cizgi(yolN, { renk: 'warn', w: 1.6, kesik: true }) + S.akis(yolN, t, { n: 7, hiz: 1.6, renk: 'warn', r: 3.5 });
          }
        }
        if (simdi && K.emi > 0.2) {
          const z = (x, y, sx) => S.cizgi([ [x, y], [x + 6 * sx, y - 6], [x + 2 * sx, y - 10], [x + 9 * sx, y - 17]], { renk: 'warn', w: 2.2 });
          s += z(24, 42, -1) + z(108, 46, 1) + (K.emi > 0.5 ? z(30, 90, -1) + z(104, 92, 1) : '');
        }
        s += '</g>';
        /* sağ: EKG + nabız dalgası */
        const X0 = dar ? 16 : 352, X1 = dar ? 344 : 628, Y = dar ? [372, 456, 544] : [70, 158, 246];
        const tau = (xr) => t - (1 - xr) * 3;
        const baski = (tt) => yakin && kosu(tt);
        const ekgF = (xr) => {
          const tt = tau(xr), u = fr(tt), art0 = kosu(tt) ? K.emi * 24 * (Math.sin(2 * PI * 37 * tt) + 0.6 * Math.sin(2 * PI * 53 * tt + 1)) * 0.5 : 0;
          if (baski(tt)) return art0;
          return art0 + (u > 0.04 && u < 0.05 ? 34 : 0) + genis(u, 0.14, 30, 0.04) + 7 * g(u - 0.45, 0.06);
        };
        const plF = (xr) => { const tt = tau(xr) - 0.25, u = fr(tt); return baski(tt - u) ? 0.05 : art(u); };
        s += rz(S, X1 - 56, dar ? 336 : 20, simdi ? 'diathermy: burst' : 'cautery: stop', simdi ? 'warn' : 'basic');
        s += S.t(X0, Y[0] - 40, 'ECG (pacing)', { c: 'b k' });
        const N = 200, pe = [], pp = [];
        for (let k = 0; k <= N; k++) { const xr = k / N, x = X0 + (X1 - X0) * xr; pe.push([x, Y[0] - S.clamp(ekgF(xr), -30, 40)]); pp.push([x, Y[1] + 14 - 40 * plF(xr)]); }
        s += S.cizgi(pe, { renk: 'ok', w: 1.8 });
        s += S.t(X0, Y[1] - 36, 'SpO₂ / arterial waveform', { c: 'b k' }) + S.cizgi(pp, { renk: 'crit', w: 2 });
        if (baski(t - 0.25)) s += rz(S, X1 - 52, Y[1] - 42, 'no pulse', 'crit');
        /* cihaz durumu */
        let sy = Y[2] - 20;
        s += S.daire(X0 + 8, sy - 5, 7, { dolgu: tasi ? 'accent' : 'paper', renk: tasi ? 'accent' : 'muted', w: 2 }) + S.t(X0 + 22, sy, 'Antitachycardia ' + (tasi ? 'on' : 'off'), { c: 'b k' });
        sy += 32;
        if (simdi && tasi && K.emi > 0.2) s += rz(S, X0 + (dar ? 128 : 116), sy, dar ? 'reads VF → shock risk' : 'reads diathermy as VF → inappropriate shock', 'crit');
        else if (!tasi) s += rz(S, X0 + (dar ? 124 : 110), sy, 'shock off · external pads connected', 'ok');
        else s += S.t(X0, sy + 5, 'sensing: quiet', { c: 'k m' });
        if (simdi && yakin) s += rz(S, X0 + (dar ? 92 : 76), sy + 32, 'pacing suppressed', 'warn');
        return s;
      },
      metin: (p) => KOTER.find((o) => o.d === p.koter).m + (p.tasi > 0
        ? ' If the risk of stray current is high, the defibrillator function is switched off just before surgery and switched on just after. [[K7 s. 751]]'
        : ' While the defibrillator function is off, the external defibrillation pads stay attached and connected to the defibrillator. [[K7 s. 751]]') +
        ' During diathermy artefact, use pulse oximetry or an arterial pressure waveform to confirm continued pacing and perfusion. [[K7 s. 751]]'
    });
    const ad = () => { const inp = el.querySelector('input[data-k="tasi"]'), b = el.querySelector('[data-o="tasi"]'); if (inp && b) b.textContent = TASI_AD[+inp.value]; };
    ad();
    el.addEventListener('input', ad);
    return temizle;
  };

  /* ---------- 11. KY evreleri: yeniden şekillenme + tedavi matrisi ---------- */
  const EVRE = [
    { ad: 'Stage A', s: 0, c: 'ok' }, { ad: 'Stage B', s: 1, c: 'basic' }, { ad: 'Stage C · HFpEF', s: 2, c: 'warn' }, { ad: 'Stage C · HFrEF', s: 3, c: 'warn' }, { ad: 'Stage D', s: 4, c: 'crit' }
  ];
  const EVRE_M = [
    '<b>Stage A.</b> Examples: hypertension, atherosclerotic disease, DM, obesity, metabolic syndrome; use of cardiotoxins, family history of cardiomyopathy. Goal: healthy lifestyle; preventing vascular/coronary disease and LV structural abnormality. Treatment: in the appropriate patient, ACEI or ARB for vascular disease/DM; statin. When structural heart disease develops, stage B. [[K7 s. 752]]',
    '<b>Stage B.</b> Examples: previous MI; remodelling including LVH and low EF; asymptomatic valve disease. Goal: preventing symptoms and progression of remodelling. Treatment: ACEI or ARB, beta-blocker; in selected patients ICD, revascularisation or valve surgery. The onset of HF symptoms marks the transition to stage C. [[K7 s. 752]]',
    '<b>Stage C · HFpEF.</b> Goal: symptom control, quality of life, preventing hospitalisation and death; identify comorbidities. Treatment: diuretic for congestion; guidelines for hypertension, AF, CAD, DM. [[K7 s. 752]]',
    '<b>Stage C · HFrEF.</b> Patient education is added to the goals. Treatment: routine diuretic, ACEI or ARB, beta-blocker, aldosterone antagonist; in selected patients hydralazine/isosorbide dinitrate, digitalis, CRT, ICD, revascularisation or valve surgery. The heart dilates to maintain stroke volume despite reduced contractility. [[K7 s. 752]]',
    '<b>Stage D.</b> Examples: marked symptoms at rest despite GDMT, recurrent hospitalisation. Goal: symptom control, quality of life, fewer readmissions, end-of-life goals. Options: advanced care measures, heart transplantation, chronic inotropes, temporary/permanent mechanical circulatory support, experimental surgery or drugs, palliative care and hospice, deactivation of the ICD. [[K7 s. 752]]'
  ];
  /* LV uzun eksen: cav boşluk, wall duvar, kb kasılma payı */
  const LVB = [[0.5, 0.2, 0.34], [0.46, 0.34, 0.3], [0.4, 0.34, 0.3], [0.8, 0.13, 0.1], [0.92, 0.12, 0.06]];
  const TEDAVI = [
    ['Healthy living · risk factor', 'Lifestyle', [1, 0, 0, 0, 0]],
    ['ACEI / ARB', 'ACEI / ARB', [0.5, 1, 0, 1, 0]],
    ['Statin', 'Statin', [0.5, 0, 0, 0, 0]],
    ['β-blocker', 'β-blocker', [0, 1, 0, 1, 0]],
    ['Diuretic', 'Diuretic', [0, 0, 1, 1, 0]],
    ['Aldosterone antagonist', 'Aldo. ant.', [0, 0, 0, 1, 0]],
    ['ICD', 'ICD', [0, 0.5, 0, 0.5, -1]],
    ['CRT · H/ISDN · digitalis', 'CRT · digitalis', [0, 0, 0, 0.5, 0]],
    ['Revascularisation · valve', 'Revasc. · valve', [0, 0.5, 0, 0.5, 0]],
    ['Transplant · MCS · inotrope · palliative', 'Transplant · MCS', [0, 0, 0, 0, 1]]
  ];
  VIZ.kl03d_evre = (el) => SEKIL.sahne(el, {
    vb: [640, 452], vbDar: [360, 452], baslik: 'Stages of heart failure', hareket: true, sure: 2,
    secenek: { id: 'evre', ad: 'Stage', liste: EVRE.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: (S, t, p) => {
      const k = +p.evre, dar = S.dar, L0 = dar ? 116 : 214, cw = (S.w - L0 - 6) / 5, cx = (i) => L0 + cw * (i + 0.5);
      const cl = ['ok', 'basic', 'warn', 'warn', 'crit'], ph = fr(t / 1), c = ph < 0.4 ? Math.sin((PI * ph) / 0.4) : 0;
      let s = `<rect x="${S.f(L0 + cw * k + 2)}" y="30" width="${S.f(cw - 4)}" height="${dar ? 404 : 404}" rx="10" style="fill:${S.renk('accent-soft')};opacity:.55"/>`;
      s += S.cizgi([ [L0 + 4, 26], [L0 + 2 * cw - 4, 26]], { renk: 'muted', w: 2 }) + S.t(L0 + cw, 16, dar ? 'Risk' : 'At risk of HF', { a: 'middle', c: 'b k' });
      s += S.cizgi([ [L0 + 2 * cw + 4, 26], [L0 + 5 * cw - 4, 26]], { renk: 'muted', w: 2 }) + S.t(L0 + 3.5 * cw, 16, 'Heart failure', { a: 'middle', c: 'b k' });
      /* LV uzun eksen kesitleri */
      const sz = dar ? 38 : 64, top = dar ? 46 : 44;
      LVB.forEach(([cav, wall, kb], i) => {
        const on = i === k, x = cx(i), cc = on ? c : 0;
        const wi = (sz * cav * (1 - kb * cc)) / 2, wo = (sz * (cav + 2 * wall)) / 2 - (on ? sz * 0.03 * kb * cc : 0), dO = wo * 1.45, dI = Math.max(4, dO - wall * sz) * (1 - 0.25 * kb * cc);
        const d = `M${S.f(x - wo)} ${top}A${S.f(wo)} ${S.f(dO)} 0 0 0 ${S.f(x + wo)} ${top}L${S.f(x + wi)} ${top}A${S.f(wi)} ${S.f(dI)} 0 0 1 ${S.f(x - wi)} ${top}Z`;
        s += yol(S, d, cl[i] + '-soft', cl[i], on ? 2.4 : 1.4);
        if (i >= 2) for (let j = 0; j < (i === 4 ? 3 : 2); j++) { const dx = x - 10 + j * 10, dy = top - 6 - (j % 2) * 5; s += yol(S, `M${dx} ${dy - 6}Q${dx + 4} ${dy} ${dx} ${dy + 2}Q${dx - 4} ${dy} ${dx} ${dy - 6}Z`, 'basic', 'basic', 1); }
        const lt = ['A', 'B', 'C', 'C', 'D'][i];
        s += S.t(x, dar ? 128 : 154, lt, { a: 'middle', c: 'b', renk: cl[i] }) + (i === 2 || i === 3 ? S.t(x, dar ? 146 : 172, i === 2 ? 'pEF' : 'rEF', { a: 'middle', c: 'k m' }) : '');
        if (i < 4 && i !== 2) s += S.ok([ [x + cw * 0.36, dar ? 123 : 149], [x + cw * (i === 1 ? 0.64 : 0.64), dar ? 123 : 149]], { renk: 'muted', w: 1.4 });
      });
      /* semptom çubuğu */
      const sy = dar ? 176 : 200;
      s += S.t(8, sy + 5, 'Symptoms', { c: 'b k' });
      [0, 0, 1, 1, 2].forEach((v, i) => { for (let j = 0; j < 2; j++) s += S.kutu(cx(i) - 14 + j * 15, sy - 6, 12, 12, { dolgu: j < v ? 'crit' : 'paper', renk: j < v ? 'crit' : 'line', r: 3 }); });
      /* tedavi matrisi */
      const my = dar ? 206 : 230, rh = dar ? 21 : 19;
      TEDAVI.forEach(([uzun, kisa, v], r) => {
        const y = my + r * rh;
        if (r % 2 === 0) s += `<rect x="4" y="${y - rh / 2 - 1}" width="${S.w - 8}" height="${rh}" style="fill:${S.renk('line')};opacity:.25"/>`;
        s += S.t(8, y + 5, dar ? kisa : uzun, { c: 'k' });
        v.forEach((z, i) => {
          const x = cx(i);
          if (z === 1) s += S.daire(x, y, 6, { dolgu: 'clin', renk: 'clin' });
          else if (z === 0.5) s += S.daire(x, y, 5.5, { dolgu: 'paper', renk: 'clin', w: 2 });
          else if (z === -1) s += S.daire(x, y, 6, { dolgu: 'paper', renk: 'crit', w: 2 }) + S.cizgi([ [x - 4, y - 4], [x + 4, y + 4]], { renk: 'crit', w: 2 }) + S.cizgi([ [x - 4, y + 4], [x + 4, y - 4]], { renk: 'crit', w: 2 });
        });
      });
      const ly = my + TEDAVI.length * rh + 10;
      s += S.daire(14, ly, 5, { dolgu: 'clin', renk: 'clin' }) + S.t(24, ly + 5, 'routine', { c: 'k' }) + S.daire(dar ? 84 : 80, ly, 5, { dolgu: 'paper', renk: 'clin', w: 2 }) + S.t(dar ? 94 : 90, ly + 5, 'selected', { c: 'k' });
      s += S.daire(dar ? 186 : 170, ly, 5, { dolgu: 'paper', renk: 'crit', w: 2 }) + S.t(dar ? 196 : 180, ly + 5, dar ? 'ICD switched off' : 'ICD deactivated', { c: 'k' });
      if (!dar) s += S.t(S.w - 8, ly + 5, 'drops: congestion', { a: 'end', c: 'k m' });
      return s;
    },
    metin: (p) => EVRE_M[+p.evre]
  });

  /* ---------- 12. Diyastolik işlev ---------- */
  const dN = (x) => 5 + 0.002 * x * x, dB = (x) => 8 + 0.009 * x * x;
  VIZ.kl03d_diyastol = (el) => SEKIL.grafik(el, {
    vb: [640, 340], vbDar: [380, 400], baslik: 'Diastolic filling and LVEDP',
    x: { min: 0, max: 100, ad: 'End-diastolic volume (relative)', adimlar: [0, 50, 100] }, y: { min: 0, max: 100, ad: 'LVEDP (relative)', adimlar: [0, 50, 100] },
    param: [{ id: 'v', ad: 'Filling volume', min: 20, max: 100, adim: 5, deger: 60, birim: '%' }],
    egriler: [{ f: dN, renk: 'ok', ad: 'Normal relaxation', adYer: 0.4 }, { f: dB, renk: 'crit', ad: 'Diastolic dysfunction', adYer: 0.42 }],
    noktalar: (p) => [{ x: p.v, y: dN(p.v), renk: 'ok' }, { x: p.v, y: dB(p.v), renk: 'crit' }],
    dikey: (p) => [{ x: p.v }],
    ek: (S, p, X, Y) => (p.v >= 80 ? S.rozet(Math.min(X(p.v), S.dar ? 300 : 560), Y(dB(p.v)) + 34, 'Congestion', { dolgu: 'crit-soft', renk: 'crit' }) : ''),
    okuma: (p) => `Filling ${p.v}%: relative LVEDP ≈ ${Math.round(dN(p.v))} with normal relaxation, ≈ ${Math.round(dB(p.v))} with impaired relaxation. In a normal heart pressure rises little; in a poorly relaxing heart the same volume raises LVEDP markedly, the pressure is transmitted to the left atrium and pulmonary vessels, and congestion results. [[K7 s. 753]]`
  });

  /* ---------- 13. HKM: SAM ve LVOT ---------- */
  const HKM_AD = { h: ['adequate', 'reduced'], d: ['preserved', 'vasodilatation'], k: ['reduced with beta-blocker', 'increased'] };
  VIZ.kl03d_hkm = (el) => {
    const temizle = SEKIL.sahne(el, {
      vb: [640, 330], vbDar: [360, 330], baslik: 'HCM: SAM and LVOT', hareket: true, sure: 1.6,
      param: [
        { id: 'h', ad: 'Intravascular volume', min: 0, max: 1, adim: 1, deger: 0 },
        { id: 'd', ad: 'Vascular tone', min: 0, max: 1, adim: 1, deger: 0 },
        { id: 'k', ad: 'Contractility', min: 0, max: 1, adim: 1, deger: 0 }
      ],
      ciz: (S, t, p) => {
        const pu = p.h + p.d + p.k, ph = (t % 1.6) / 1.6, ox = (S.w - 360) / 2;
        const dias = 100, norm = 75, sam = [75, 50, 24, 24][pu];
        let ang;
        if (ph < 0.15) ang = S.lerp(dias, norm, ph / 0.15);
        else if (ph < 0.45) ang = S.lerp(norm, sam, (ph - 0.15) / 0.3);
        else if (ph < 0.6) ang = S.lerp(sam, dias, (ph - 0.45) / 0.15);
        else ang = dias;
        const sis = ph < 0.6;
        const bx = 150, by = 104, len = 80, a = (ang * PI) / 180, tx = bx + len * Math.cos(a), ty = by + len * Math.sin(a);
        const sy = (x) => (x < 225 ? 128 + ((x - 165) / 60) * 10 : 138 - ((x - 225) / 95) * 10);
        const gap = Math.max(0, ty - sy(tx));
        const c = !sis || pu === 0 ? 'ok' : pu === 1 ? 'warn' : 'crit';
        let s = `<g transform="translate(${S.f(ox)} 0)">`;
        s += yol(S, 'M44 96C26 56 60 14 116 14C170 14 202 52 186 96Z', 'basic-soft', 'basic', 1.6) + S.t(115, 58, 'Left atrium', { a: 'middle', c: 'b k' });
        s += `<path d="M40 112 L40 205 Q60 262 130 266 Q215 262 250 200 L320 140 L165 128Z" style="fill:${S.renk('clin-soft')};opacity:.35;stroke:${S.renk('line')};stroke-width:1.5"/>`;
        s += S.t(112, 250, 'Left ventricle', { a: 'middle', c: 'b k' });
        s += S.cizgi([ [165, 92], [320, 94], [320, 128], [225, 138], [165, 128]], { dolgu: 'basic-soft', renk: 'basic', w: 2.4 });
        s += S.t(238, 112, 'septum', { a: 'middle', c: 'b k', renk: 'basic' });
        s += S.cizgi([ [110, 104], [92, 150]], { renk: 'clin', w: 4 });
        s += S.cizgi([ [bx, by], [tx, ty]], { renk: 'accent', w: 6 }) + S.daire(bx, by, 5, { dolgu: 'accent' });
        s += S.t(30, 104, 'Mitral', { c: 'k m', a: 'end' });
        s += yol(S, 'M322 94C334 84 352 84 358 90L358 132C352 138 334 138 322 128Z', 'paper', 'basic', 1.8) + S.t(342, 116, 'Ao', { a: 'middle', c: 'b k' });
        if (sis && gap > 0) s += S.ok([ [tx + 18, sy(tx + 18) + 2], [tx + 18, Math.max(ty, sy(tx + 18) + 8)]], { renk: c, cift: true, w: 2.2 });
        s += S.t(300, 180, !sis ? 'LVOT ' : pu === 0 ? 'LVOT open' : pu === 1 ? 'LVOT partly narrowed' : 'LVOT narrowed', { a: 'middle', c: 'b', renk: c });
        s += S.t(200, 14, sis ? 'Systole' : 'Diastole', { c: 'b k', renk: 'muted' });
        if (pu >= 2 && sis) s += S.rozet(272, 52, 'late systolic murmur', { dolgu: 'crit-soft', renk: 'crit' });
        const gw = 120; s += S.kutu(230, 214, gw, 12, { dolgu: 'paper', renk: 'line', r: 6 }) + `<rect x="230" y="214" width="${S.f(gw * S.clamp(gap / 46, 0, 1))}" height="12" rx="6" style="fill:${S.renk(c)}"/>` + S.t(230, 244, 'LVOT patency', { c: 'k m' });
        return s + '</g>';
      },
      metin: (p) => (p.h + p.d + p.k === 0
        ? 'Adequate volume, avoiding vasodilatation and contractility reduced with a beta-blocker minimise obstruction. [[K7 s. 754]]'
        : 'The change you chose draws the anterior leaflet further into the outflow tract (SAM); obstruction and a late systolic murmur result. [[K7 s. 753–754]]')
    });
    const adlar = () => ['h', 'd', 'k'].forEach((k) => {
      const inp = el.querySelector(`input[data-k="${k}"]`), b = el.querySelector(`[data-o="${k}"]`);
      if (inp && b) b.textContent = HKM_AD[k][+inp.value];
    });
    adlar();
    el.addEventListener('input', adlar);
    return temizle;
  };

  /* ---------- 13) Klinik resimler (SEKIL.cizim) ---------- */
  VIZ.kl03d_izlem_res = (el) => SEKIL.cizim(el, {
    baslik: 'Intraoperative invasive monitoring and ECG placement',
    giris: 'Examine the monitoring points, from the radial artery cannula to leads V5 and II. [[K7 s. 740–742]] [[K7 s. 751]]',
    gorunumler: [{ ad: 'Theatre monitors', resim: '../img/klinik/03d-izlem.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 852, y: 292, ad: 'Radial artery cannula', metin: 'In patients with severe CAD and major risk factors, intra-arterial pressure monitoring is appropriate for all but the most minor procedures. [[K7 s. 740]]' },
        { x: 342, y: 232, ad: 'Central venous catheter (right IJV)', metin: 'In long procedures with large fluid shifts or blood loss expected, central venous pressure may be monitored. [[K7 s. 740]]' },
        { x: 355, y: 118, ad: 'TEE probe', metin: 'Routine TEE is not recommended; emergency TEE is appropriate in haemodynamic instability if expertise is available. [[K7 s. 740]]' },
        { x: 590, y: 252, ad: 'Modified V5 electrode', metin: 'Modified V5 gives the highest sensitivity in a single lead; it monitors anterior wall ischaemia. [[K7 s. 742]]' },
        { x: 414, y: 268, ad: 'Lead II electrodes', metin: 'Ideally at least two leads are monitored (II for inferior wall ischaemia and arrhythmias, V5 for anterior wall ischaemia). [[K7 s. 742]]' },
        { x: 648, y: 610, ad: 'Pulse oximeter', metin: 'During diathermy artefact, continued perfusion is confirmed with the pulse oximeter or arterial waveform. [[K7 s. 751]]' }
      ] }]
  });

  VIZ.kl03d_icd_res = (el) => SEKIL.cizim(el, {
    baslik: 'Diathermy, grounding pad and external pads in a patient with an ICD',
    giris: 'Examine the placement that limits electromagnetic interference. [[K7 s. 749–751]]',
    gorunumler: [{ ad: 'Front view', resim: '../img/klinik/03d-icd.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 605, y: 175, ad: 'ICD generator', metin: 'In most ICDs a magnet switches off the antitachycardia function but does not convert the device to an asynchronous pacemaker. [[K7 s. 750]]' },
        { x: 518, y: 258, ad: 'RV shock coil and lead', metin: 'The device is interrogated before surgery to check pacing and sensing through the lead. Both functions are checked again after surgery. [[K7 s. 749–750]]' },
        { x: 510, y: 422, ad: 'Monopolar diathermy pen', metin: 'Bipolar diathermy or short bursts are preferred if possible; monopolar diathermy may cause the device to misinterpret artefact as VF or inhibit pacing. [[K7 s. 750]]' },
        { x: 400, y: 630, ad: 'Grounding pad on the thigh', metin: 'Placing the grounding pad as far as possible from the ICD generator moves the path of stray current away from the device. [[K7 s. 750]]' },
        { x: 410, y: 185, ad: 'External defibrillation pads', metin: 'When the defibrillator is switched off, the external pads stay attached and connected to the defibrillator, ready for temporary pacing and shock delivery. [[K7 s. 750–751]]' }
      ] }]
  });

  VIZ.kl03d_hkm_res = (el) => SEKIL.cizim(el, {
    baslik: 'Hypertrophic cardiomyopathy · mid-oesophageal long axis',
    giris: 'Examine the relationship between the thickened septum and the anterior mitral leaflet in the left ventricular outflow tract. [[K7 s. 753–754]]',
    gorunumler: [{ ad: 'Anatomical section', resim: '../img/klinik/03d-hkm.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 515, y: 465, ad: 'Hypertrophic septum (20–30 mm)', metin: 'In symptomatic patients the interventricular septum is often 20–30 mm thick and bulges into the outflow tract. [[K7 s. 753]]' },
        { x: 512, y: 355, ad: 'Anterior mitral leaflet (SAM)', metin: 'The anterior leaflet, drawn into the outflow tract in systole and approaching the septum, causes dynamic obstruction and a murmur. [[K7 s. 753–754]]' },
        { x: 565, y: 335, ad: 'LVOT', metin: 'Maintaining volume, avoiding vasodilatation and reducing contractility reduce LVOT obstruction. [[K7 s. 754]]' },
        { x: 455, y: 130, ad: 'Left atrium', metin: 'The septal myocardium is abnormal; diastolic dysfunction can develop even without a marked dynamic gradient. [[K7 s. 753]]' },
        { x: 700, y: 345, ad: 'Aortic valve and root', metin: 'Dynamic LVOT obstruction is detected by a late systolic murmur. [[K7 s. 753]]' },
        { x: 345, y: 365, ad: 'Left ventricular cavity', metin: 'An intravascular volume deficit and high contractility shrink the ventricular cavity and increase obstruction. [[K7 s. 754]]' }
      ] }]
  });
})();
