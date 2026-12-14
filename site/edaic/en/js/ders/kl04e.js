(function () {
  'use strict';
  const VIZ = window.VIZ;
  const R = () => (typeof KL04E_SEKILLER !== 'undefined' ? KL04E_SEKILLER : {});
  const yuvar = (n) => Number(n).toFixed(1);
  const sinir = (v, a, b) => Math.max(a, Math.min(b, v));
  /* ham renk: 'var(..)' ya da 'color-mix(..)' olduğu gibi, ad ise kitten */
  const col = (S, c) => (!c ? 'none' : String(c).includes('(') || String(c).startsWith('#') ? c : S.renk(c));
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${col(S, o.dolgu)};stroke:${col(S, o.renk)};stroke-width:${o.w || 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:' + o.kesik : ''}"${o.tr ? ` transform="${o.tr}"` : ''}/>`;
  const dd = (pts) => 'M' + pts.map((q) => yuvar(q[0]) + ' ' + yuvar(q[1])).join('L');
  /* Catmull-Rom ile yumuşatılmış nokta dizisi (hem çizim hem akış için) */
  function yumusak(pts, n = 10) {
    if (pts.length < 3) return pts;
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }
  /* iki kenarlı damar / kanül */
  const boru = (S, pts, renk, w = 12, ic = 'paper', op = 1) => { const d = dd(pts); return P(S, d, { renk, w, op }) + P(S, d, { renk: ic, w: Math.max(2, w - 4.5), op }); };
  /* yol boyunca akan kan damlacıkları */
  function akim(S, pts, t, o = {}) {
    const n = Math.max(0, Math.round(o.n ?? 5)); let s = '';
    for (let k = 0; k < n; k++) {
      const u = ((t || 0) * (o.hiz || 0.3) + k / n) % 1;
      const q = S.boyunca(pts, o.ters ? 1 - u : u);
      s += `<circle cx="${yuvar(q[0])}" cy="${yuvar(q[1])}" r="${o.r || 3.4}" style="fill:${col(S, o.renk || 'crit')};stroke:${S.renk('paper')};stroke-width:1"/>`;
    }
    return s;
  }
  const karisim = (a) => `color-mix(in srgb, var(--crit) ${Math.round(sinir(a, 0, 1) * 100)}%, var(--c-basic))`;
  /* ölçek çubuğu (gösterge): etiket + dolu çubuk + değer */
  function cubuk(S, x, y, w, ad, oran, renk, deger) {
    return S.t(x, y - 8, ad, { c: 'k' }) +
      `<rect x="${x}" y="${y}" width="${w}" height="12" rx="6" style="fill:${S.renk('line')};opacity:.35"/>` +
      `<rect x="${x}" y="${y}" width="${yuvar(w * sinir(oran, 0, 1))}" height="12" rx="6" style="fill:${col(S, renk)}"/>` +
      (deger ? S.t(x + w, y - 8, deger, { a: 'end', c: 'k b' }) : '');
  }
  const kuculen = (cx, cy, k) => `translate(${yuvar(cx)} ${yuvar(cy)}) scale(${k.toFixed(3)}) translate(${yuvar(-cx)} ${yuvar(-cy)})`;
  const olcekXY = (cx, cy, kx, ky) => `translate(${yuvar(cx)} ${yuvar(cy)}) scale(${kx.toFixed(3)} ${ky.toFixed(3)}) translate(${yuvar(-cx)} ${yuvar(-cy)})`;

  /* ---------- Dört boşluklu kalp kesiti (yerel 0–260 × 0–250, apeks aşağıda) ---------- */
  const KALP = {
    dis: 'M128 14C84 8 30 22 18 72C8 120 22 170 60 208C88 234 122 248 162 248C196 238 232 200 242 150C252 100 238 40 196 20C172 10 148 10 128 14Z',
    sa: 'M34 74C34 44 70 32 104 36C118 38 122 50 122 62L122 96L40 98C33 90 33 82 34 74Z',
    la: 'M138 60C140 40 170 30 200 36C222 42 228 62 226 80L224 96L138 96Z',
    sv: 'M40 106L122 106L124 196C110 214 84 206 64 186C46 166 36 136 40 106Z',
    lv: 'M140 106L224 106C230 146 220 186 196 212C178 230 160 236 150 226C142 212 138 160 140 106Z',
  };
  /* o: {t, hz, amp, lv (sol ventrikül ölçeği), svx (sağ ventrikül yatay ölçeği), emme, pfo, solRenk} */
  function kalp4(S, o) {
    const ph = ((o.t || 0) * (o.hz || 1)) % 1;
    const sis = ph < 0.36 ? Math.sin(Math.PI * ph / 0.36) : 0;
    const asis = ph > 0.8 ? Math.sin(Math.PI * (ph - 0.8) / 0.2) : 0;
    const amp = o.amp ?? 1;
    const kv = 1 - 0.2 * amp * sis, ka = 1 - 0.1 * asis;
    const lvK = (o.lv || 1) * kv * (o.emme ? 0.62 : 1);
    const solRenk = o.solRenk || 'crit';
    let s = P(S, KALP.dis, { dolgu: 'crit-soft', renk: 'crit', w: 2.2 });
    s += P(S, KALP.sa, { dolgu: 'basic', op: 0.42, tr: kuculen(78, 68, ka) });
    s += P(S, KALP.la, { dolgu: solRenk, op: 0.42, tr: kuculen(182, 66, ka) });
    s += P(S, KALP.sv, { dolgu: 'basic', op: 0.42, tr: olcekXY(40, 150, (o.svx || 1) * kv, kv) });
    s += P(S, KALP.lv, { dolgu: solRenk, op: 0.42, tr: o.emme ? kuculen(182, 178, lvK) : kuculen(184, 160, lvK) });
    /* kapakçıklar */
    const ac = ph > 0.4 ? 1 : 0;
    s += S.cizgi([ [44, 101], [70, 101 + 10 * ac] ], { renk: 'ink', w: 2 }) + S.cizgi([ [118, 101], [96, 101 + 10 * ac] ], { renk: 'ink', w: 2 });
    s += S.cizgi([ [142, 101], [166, 101 + 10 * ac] ], { renk: 'ink', w: 2 }) + S.cizgi([ [220, 101], [196, 101 + 10 * ac] ], { renk: 'ink', w: 2 });
    if (o.pfo) s += P(S, 'M116 62L144 62L144 74L116 74Z', { dolgu: 'basic', op: 0.6 });
    return s;
  }
  const g = (x, y, k, ic) => `<g transform="translate(${yuvar(x)} ${yuvar(y)}) scale(${k})">${ic}</g>`;

  /* ---------- 1) Sabit atım hacmi: debi hıza bağlı ---------- */
  const bebek = (p) => {
    const T = 100 / p.h, dias = T - 0.42;
    const dolum = Math.pow(sinir(dias / 0.35, 0, 1), 0.6);
    const sv = dolum * (p.d === 'y' ? 0.62 : 1);
    return { T, dias, dolum, sv, co: p.h * sv / 100 };
  };
  VIZ.kl04e_hazirlik = (el) => SEKIL.sahne(el, {
    baslik: 'Rate, filling and output in the infant heart', vb: [640, 320], vbDar: [360, 560], hareket: true,
    secenek: { id: 'd', ad: 'Ventricular status', liste: [{ d: 'n', ad: 'Normal filling' }, { d: 'y', ad: 'Left ventricular load' }] },
    param: [{ id: 'h', ad: 'Heart rate (relative to the age-appropriate rate)', min: 40, max: 180, adim: 10, deger: 100, birim: '%' }],
    ciz: (S, t, p) => {
      const m = bebek(p), dar = S.dar;
      const hx = dar ? 50 : 26, hy = dar ? 14 : 34, k = dar ? 1 : 1;
      let s = g(hx, hy, k, kalp4(S, { t, hz: 1.1 * p.h / 100, amp: m.sv, lv: p.d === 'y' ? 1.14 : 1, svx: p.d === 'y' ? 0.8 : 1 }));
      const L = (x, y, ad) => S.t(hx + x * k, hy + y * k, ad, { a: 'middle', c: 'k b' });
      s += L(80, 74, 'SA') + L(182, 72, 'LA') + L(84, 160, 'SV') + L(186, 166, 'LV');
      const faz = (t * 1.1 * p.h / 100) % 1;
      if (faz > 0.4) s += S.akis([ [hx + 80, hy + 62], [hx + 82, hy + 150] ], t, { renk: 'basic', n: 3, hiz: 1.2 * m.dolum, r: 3.5 }) + S.akis([ [hx + 182, hy + 60], [hx + 186, hy + 160] ], t, { renk: 'crit', n: 3, hiz: 1.2 * m.dolum, r: 3.5 });
      if (p.d === 'y') s += S.t(hx + 236, hy + 268, 'The two ventricles are interdependent', { a: 'end', c: 'k', renk: 'warn' });
      /* zaman şeridi: aynı sürede sistol ve diyastol */
      const sx = dar ? 20 : 316, sy = dar ? 300 : 52, sw = dar ? 320 : 300, birim = sw / 3;
      s += S.t(sx, sy - 10, 'Systole and diastole over the same time interval', { c: 'k b' });
      for (let x0 = 0; x0 < 3 - 1e-6; x0 += m.T) {
        const a = sx + x0 * birim, sis = Math.min(0.42, 3 - x0) * birim, di = Math.max(0, Math.min(m.dias, 3 - x0 - 0.42)) * birim;
        s += `<rect x="${yuvar(a)}" y="${sy}" width="${yuvar(sis)}" height="22" style="fill:${S.renk('crit')};opacity:.55"/>`;
        if (di > 0) s += `<rect x="${yuvar(a + sis)}" y="${sy}" width="${yuvar(di)}" height="22" style="fill:${S.renk('basic')};opacity:${(0.25 + 0.45 * m.dolum).toFixed(2)}"/>`;
      }
      s += `<rect x="${sx}" y="${sy}" width="${sw}" height="22" style="fill:none;stroke:${S.renk('line')}"/>`;
      s += S.t(sx, sy + 40, '■ systole', { c: 'k', renk: 'crit' }) + S.t(sx + 84, sy + 40, '■ diastole (filling)', { c: 'k', renk: 'basic' });
      const bx = sx, bw = sw, by = dar ? 380 : 150, ar = dar ? 52 : 50;
      s += cubuk(S, bx, by, bw, 'Heart rate', p.h / 200, 'muted', `${p.h}%`);
      s += cubuk(S, bx, by + ar, bw, 'Stroke volume', m.sv / 2, 'basic', `${Math.round(m.sv * 100)}%`);
      s += cubuk(S, bx, by + 2 * ar, bw, 'Output = rate × stroke volume', m.co / 2, 'accent', `${Math.round(m.co * 100)}%`);
      s += S.t(bx, by + 2 * ar + 36, 'Values relative to baseline, schematic', { c: 'k m' });
      return s;
    },
    metin: (p) => {
      const m = bebek(p);
      let a = 'In the infant heart stroke volume is relatively fixed, so cardiac output is determined mainly by heart rate. [[K7 s. 869]] ';
      if (p.h < 90) a += '<b>Slow rate:</b> because stroke volume cannot increase, output falls with the rate. Avoid bradycardia in an obstructive lesion. [[K7 s. 871]] ';
      else if (m.dolum < 0.98) a += '<b>Very fast rhythm:</b> diastole shortens, and ventricular filling and stroke volume fall. In an obstructive lesion, tachycardia can also impair filling. [[K7 s. 871]] ';
      else a += '<b>Age-appropriate rate:</b> diastole is long enough for filling. Choose the rate according to age and avoid hypovolaemia and myocardial depression. [[K7 s. 871]] ';
      if (p.d === 'y') a += 'The immature heart tolerates pressure or volume loads poorly. Because the two ventricles are interdependent, failure of one can lead to failure of the other (biventricular failure). [[K7 s. 869]]';
      return a;
    },
  });

  /* ---------- 2) Şant: PVR ile SVR dengesi ---------- */
  function sant(p) {
    const yon = p.l === 'sag' ? 1.5 : -1.5;
    const sh = sinir((p.pvr - p.svr + yon) / 4, -0.6, 0.6);
    return { sh, qp: sh > 0 ? 1 - sh : 1 + -sh, qs: 1, sat: sh > 0 ? 1 - sh : 1 };
  }
  VIZ.kl04e_sant = (el) => SEKIL.sahne(el, {
    baslik: 'PVR and SVR in a shunt circulation', vb: [640, 360], vbDar: [360, 560], hareket: true,
    secenek: { id: 'l', ad: 'Lesion', liste: [{ d: 'sag', ad: 'Right-to-left shunt lesion' }, { d: 'sol', ad: 'Left-to-right shunt lesion' }] },
    param: [
      { id: 'pvr', ad: 'Pulmonary resistance (PVR, relative)', min: 1, max: 5, adim: 0.5, deger: 3 },
      { id: 'svr', ad: 'Systemic resistance (SVR, relative)', min: 1, max: 5, adim: 0.5, deger: 3 },
    ],
    ciz: (S, t, p) => {
      const m = sant(p), dar = S.dar, ox = dar ? -118 : 0;
      const art = karisim(m.sat);
      let s = `<defs><linearGradient id="kl04e-gp" x1="0" x2="1"><stop offset="0" style="stop-color:var(--c-basic)"/><stop offset="1" style="stop-color:var(--crit)"/></linearGradient>` +
        `<linearGradient id="kl04e-gs" x1="1" x2="0"><stop offset="0" style="stop-color:${art}"/><stop offset="1" style="stop-color:var(--c-basic)"/></linearGradient></defs>`;
      let d = '';
      /* akciğer yatağı */
      d += P(S, 'M182 52C182 24 296 22 318 34C340 22 458 24 458 52C458 80 340 84 318 72C296 84 182 80 182 52Z', { dolgu: 'basic-soft', renk: 'line', op: 0.9 });
      const wp = sinir(10 / p.pvr, 2, 8), ws = sinir(10 / p.svr, 2, 8);
      [38, 48, 58, 68].forEach((y, i) => { d += P(S, `M196 ${y}C240 ${y - 8} 270 ${y + 8} 318 ${y}S400 ${y - 8} 444 ${y}`, { renk: 'url(#kl04e-gp)', w: wp, op: i % 2 ? 0.8 : 1 }); });
      /* sistemik yatak */
      d += P(S, 'M182 312C182 288 296 286 320 296C344 286 458 288 458 312C458 338 344 340 320 330C296 340 182 338 182 312Z', { dolgu: 'warn-soft', renk: 'line', op: 0.9 });
      [298, 308, 318, 328].forEach((y) => { d += P(S, `M196 ${y}C240 ${y - 8} 270 ${y + 8} 318 ${y}S400 ${y - 8} 444 ${y}`, { renk: 'url(#kl04e-gs)', w: ws }); });
      /* damarlar */
      const pa = yumusak([ [276, 122], [276, 100], [240, 92], [192, 90], [184, 66] ]);
      const pv = yumusak([ [456, 66], [448, 90], [400, 92], [364, 100], [364, 122] ]);
      const ao = yumusak([ [404, 176], [446, 178], [470, 214], [466, 290] ]);
      const vc = yumusak([ [176, 290], [170, 214], [196, 178], [236, 176] ]);
      d += boru(S, pa, 'basic', 14, 'basic-soft') + boru(S, pv, 'crit', 14, 'crit-soft') + boru(S, ao, art, 15, 'paper') + boru(S, vc, 'basic', 15, 'basic-soft');
      /* ventriküller ve defekt */
      d += P(S, 'M226 150C224 116 262 110 320 112C380 110 416 118 414 156C414 198 398 246 356 268C336 278 300 274 270 260C236 244 226 196 226 150Z', { dolgu: 'crit-soft', renk: 'crit', w: 2 });
      d += P(S, 'M236 150C236 128 262 120 290 122L314 124L314 248C290 262 254 246 242 214C236 196 236 172 236 150Z', { dolgu: 'basic', op: 0.42 });
      d += P(S, 'M326 124L350 122C380 120 404 130 404 154C404 190 392 232 360 256C344 266 330 262 326 248Z', { dolgu: art, op: 0.45 });
      d += `<ellipse cx="320" cy="162" rx="10" ry="12" style="fill:${S.renk(m.sh > 0.02 ? 'basic' : m.sh < -0.02 ? 'crit' : 'muted')};opacity:.65"/>`;
      /* akış */
      const n = (q) => Math.round(2 + 4 * q);
      d += akim(S, pa, t, { renk: 'basic', n: n(m.qp), hiz: 0.25 * m.qp }) + akim(S, pv, t, { renk: 'crit', n: n(m.qp), hiz: 0.25 * m.qp });
      d += akim(S, ao, t, { renk: art, n: 5, hiz: 0.25 }) + akim(S, vc, t, { renk: 'basic', n: 5, hiz: 0.25 });
      if (Math.abs(m.sh) > 0.02) {
        const yol = m.sh > 0 ? [ [282, 162], [360, 162] ] : [ [360, 162], [282, 162] ];
        d += S.ok(m.sh > 0 ? [ [288, 186], [352, 186] ] : [ [352, 186], [288, 186] ], { renk: m.sh > 0 ? 'basic' : 'crit', w: 1.5 + 6 * Math.abs(m.sh) });
        d += akim(S, yol, t, { renk: m.sh > 0 ? 'basic' : 'crit', n: Math.round(1 + 6 * Math.abs(m.sh)), hiz: 0.5, r: 3 });
      }
      s += `<g transform="translate(${ox} 0)">${d}</g>`;
      const L = (x, y, ad, o = {}) => S.t(x + ox, y, ad, { a: 'middle', c: 'k b', ...o });
      s += L(320, 16, 'Pulmonary bed · PVR') + L(320, 352, 'Systemic bed · SVR');
      s += L(270, 222, 'SV') + L(368, 222, 'LV') + L(320, 145, 'defect', { c: 'k' });
      s += L(dar ? 182 : 150, 250, 'vena cava', { c: 'k m', a: dar ? 'start' : 'end' }) + L(dar ? 460 : 490, 250, 'aorta', { c: 'k m', a: dar ? 'end' : 'start' });
      /* göstergeler */
      const bx = dar ? 20 : 496, bw = dar ? 320 : 134, by = dar ? 392 : 120, ar = dar ? 52 : 62;
      s += cubuk(S, bx, by, bw, 'Pulmonary flow', m.qp / 2, 'basic', 'Qp');
      s += cubuk(S, bx, by + ar, bw, 'Systemic flow', m.qs / 2, 'crit', 'Qs');
      s += cubuk(S, bx, by + 2 * ar, bw, 'Arterial oxygenation', m.sat, art, '');
      s += S.t(bx, by + 2 * ar + 34, m.sh > 0.02 ? 'Right-to-left shunting' : m.sh < -0.02 ? 'Left-to-right shunting' : 'Negligible shunting', { c: 'k b', renk: m.sh > 0.02 ? 'basic' : m.sh < -0.02 ? 'crit' : 'muted' });
      return s;
    },
    metin: (p) => {
      const m = sant(p);
      if (m.sh > 0.02) return '<b>Right-to-left shunt:</b> venous blood bypasses the lungs and mixes with blood in the aorta, so arterial oxygenation falls. Acidosis, hypercapnia, hypoxia, sympathetic stimulation and high mean airway pressure raise PVR, and systemic vasodilatation worsens the shunt. [[K7 s. 871]] Hyperventilation with 100% oxygen lowers PVR, and phenylephrine raises SVR. [[K7 s. 871]] With a large shunt, a wide gradient between arterial and end-tidal CO₂ is expected because of increased dead space. [[K7 s. 871]]';
      if (m.sh < -0.02) return '<b>Left-to-right shunt:</b> flow to the lungs exceeds systemic flow. In these patients, systemic vasodilatation, a rise in PVR and avoiding hyperventilation may be helpful. [[K7 s. 871]] In a large left-to-right shunt, recirculation dilutes the IV agent and may delay its effect. [[K7 s. 872–873]]';
      return 'With balanced PVR and SVR there is no significant shunting in either direction. In a shunt lesion the aim is to preserve this appropriate ratio. [[K7 s. 871]]';
    },
  });

  /* ---------- 3) Derin hipotermik dolaşım arresti ---------- */
  const isi = (x, A) => {
    const e = 45 + A;
    if (x < 15) return 36;
    if (x < 45) { const u = (x - 15) / 30; return 15 + 21 * (1 - u) * (1 - u); }
    if (x < e) return 15;
    if (x < e + 50) return 15 + 21 * Math.sin(Math.PI / 2 * (x - e) / 50);
    return 36;
  };
  VIZ.kl04e_kpb = (el) => SEKIL.grafik(el, {
    baslik: 'Deep hypothermic circulatory arrest', vb: [640, 330], vbDar: [380, 380],
    x: { min: 0, max: 200, ad: 'Time (min; cooling and rewarming durations schematic)', adimlar: [0, 50, 100, 150, 200] },
    y: { min: 10, max: 40, ad: 'Core temperature (°C)', adimlar: [10, 15, 20, 25, 30, 35, 40] },
    param: [{ id: 'A', ad: 'Duration of total circulatory arrest', min: 10, max: 80, adim: 5, deger: 45, birim: 'min' }],
    egriler: [{ f: (x, p) => isi(x, p.A), renk: 'basic', w: 3.5 }],
    bolgeler: (p) => [{ x1: 15, x2: 45, ad: 'Cooling', renk: 'basic-soft' }, { x1: 45, x2: 45 + p.A, ad: 'Arrest', renk: p.A > 60 ? 'crit-soft' : 'accent-soft' }, { x1: 45 + p.A, x2: 95 + p.A, ad: 'Rewarming', renk: 'warn-soft' }],
    yatay: () => [{ y: 15, ad: '15 °C', renk: 'basic' }],
    dikey: () => [{ x: 105, ad: '60 min', renk: 'crit' }],
    ek: (S, p, X, Y) => {
      const y0 = Y(37.9), h = Math.max(6, Y(36.9) - Y(37.9));
      const seg = (a, b, on) => `<rect x="${yuvar(X(a))}" y="${yuvar(y0)}" width="${yuvar(X(b) - X(a))}" height="${yuvar(h)}" rx="3" style="fill:${on ? S.renk('clin') : 'none'};stroke:${S.renk(on ? 'clin' : 'crit')};${on ? '' : 'stroke-dasharray:4 3'}"/>`;
      return seg(15, 45, 1) + seg(45, 45 + p.A, 0) + seg(45 + p.A, 200, 1) + S.t(X(198), y0 - 5, 'Pump flow', { a: 'end', c: 'k b', renk: 'clin' }) +
        S.t(X(45 + p.A / 2), y0 + h + 15, 'flow 0', { a: 'middle', c: 'k', renk: 'crit' });
    },
    noktalar: (p) => [{ x: 45 + p.A, y: 15, renk: p.A > 60 ? 'crit' : 'accent' }],
    okuma: (p) => {
      const a = `After CPB starts, core temperature is lowered by surface cooling and cold perfusate. [[K7 s. 875]] Ice placed around the head helps cool the brain and delays its rewarming; methylprednisolone 30 mg/kg and mannitol 0.5 g/kg are often used for pharmacological protection. [[K7 s. 875]] `;
      const b = p.A <= 60
        ? `<b>${p.A} min of arrest:</b> total circulatory arrest for up to 60 minutes may be possible at a core temperature of 15 °C. [[K7 s. 875]] `
        : `<b>${p.A} min of arrest:</b> you are beyond the book's upper limit of 60 minutes for 15 °C. [[K7 s. 875]] `;
      return a + b + 'After the repair, pump flow is restarted and the patient is rewarmed. [[K7 s. 875]] In a child in whom arrest is planned, pH-stat management may be associated with a better neurological outcome. [[K7 s. 874]]';
    },
  });

  /* ---------- 4) Pulmoner direnç ve donör sağ ventrikülü ---------- */
  function ksEksen(S, cx, cy, r, duz) {
    /* sol ventrikül kısa eksen kesiti; duz: septal düzleşme (0–1) */
    const sinirX = cx - r * (1 - 0.42 * duz), pts = [];
    for (let k = 0; k <= 48; k++) { const a = (k / 48) * Math.PI * 2; pts.push([Math.max(sinirX, cx + r * Math.cos(a)), cy + r * Math.sin(a)]); }
    return dd(pts) + 'Z';
  }
  VIZ.kl04e_aday = (el) => SEKIL.sahne(el, {
    baslik: 'The graft’s right ventricle as PVR rises', vb: [640, 300], vbDar: [360, 500], hareket: true,
    secenek: { id: 'y', ad: 'Pulmonary vascular bed', liste: [{ d: 'yanit', ad: R().aday?.[0]?.[0] || 'Responsive' }, { d: 'sabit', ad: R().aday?.[1]?.[0] || 'Irreversible' }] },
    param: [{ id: 'pvr', ad: 'Measured PVR', min: 1, max: 12, adim: 0.5, deger: 5, birim: 'WU' }],
    ciz: (S, t, p) => {
      const dar = S.dar, etkin = p.y === 'yanit' ? Math.max(1.5, p.pvr * 0.5) : p.pvr;
      const dil = sinir((etkin - 2) / 10, 0, 1), duz = sinir((etkin - 3) / 8, 0, 1);
      const cx = dar ? 196 : 190, cy = dar ? 140 : 150;
      const ph = (t * 1.1) % 1, sis = ph < 0.36 ? Math.sin(Math.PI * ph / 0.36) : 0;
      const kRV = 1 - 0.14 * (1 - 0.75 * dil) * sis, kLV = 1 - 0.16 * sis;
      let s = '';
      /* sağ ventrikül hilal (serbest duvar) */
      const rvx = cx - 44 - 26 * dil, rx = (66 + 30 * dil) * kRV, ry = 80 + 12 * dil;
      s += `<ellipse cx="${yuvar(rvx)}" cy="${cy}" rx="${yuvar(rx)}" ry="${yuvar(ry)}" style="fill:${S.renk('basic')};fill-opacity:.4;stroke:${S.renk('crit')};stroke-width:5;stroke-opacity:.7"/>`;
      /* sol ventrikül miyokardı ve boşluğu */
      s += P(S, ksEksen(S, cx, cy, 74, duz), { dolgu: 'crit-soft', renk: 'crit', w: 2 });
      s += P(S, ksEksen(S, cx, cy, 48 * kLV, duz), { dolgu: 'crit', op: 0.45 });
      s += S.t(rvx - rx * 0.55, cy + 5, 'SV', { a: 'middle', c: 'b' }) + S.t(cx + 6, cy + 5, 'LV', { a: 'middle', c: 'b' });
      s += S.t(cx - 30, cy + ry + 26, 'Short-axis view', { a: 'middle', c: 'k m' });
      /* PVR ölçeği */
      const bx = dar ? 24 : 340, bw = dar ? 312 : 270, by = dar ? 330 : 96, X = (v) => bx + (v / 12) * bw;
      s += S.t(bx, by - 26, 'PVR (Wood units)', { c: 'k b' });
      s += `<rect x="${yuvar(X(6))}" y="${by - 10}" width="${yuvar(X(8) - X(6))}" height="20" style="fill:${S.renk('warn-soft')}"/>`;
      s += `<rect x="${yuvar(X(8))}" y="${by - 10}" width="${yuvar(X(12) - X(8))}" height="20" style="fill:${S.renk('crit-soft')}"/>`;
      s += S.cizgi([ [bx, by], [bx + bw, by] ], { renk: 'muted', w: 2 });
      [0, 2, 4, 6, 8, 10, 12].forEach((v) => { s += S.cizgi([ [X(v), by - 4], [X(v), by + 4] ], { renk: 'muted', w: 1.5 }) + S.t(X(v), by + 24, String(v), { a: 'middle', c: 'k m' }); });
      s += S.t((X(6) + X(8)) / 2, by - 14, '6–8', { a: 'middle', c: 'k b', renk: 'warn' });
      const ucgen = (v, renk) => P(S, `M${yuvar(X(v))} ${by - 2}l-7 -14h14Z`, { dolgu: renk, renk: 'paper', w: 1 });
      s += ucgen(p.pvr, 'ink');
      if (p.y === 'yanit') {
        s += S.ok([ [X(p.pvr), by + 36], [X(etkin), by + 36] ], { renk: 'ok', w: 2.5 }) + ucgen(etkin, 'ok').replace(`${by - 2}l-7 -14h14Z`, `${by + 2}l-7 14h14Z`);
        s += S.t(Math.min(X(etkin), bx + bw - 160), by + 58, 'After O₂ / vasodilator', { c: 'k', renk: 'ok' });
      }
      s += S.t(bx, by + (p.y === 'yanit' ? 92 : 62), `${String(p.pvr)} WU = ${Math.round(p.pvr * 80)} dyn·s·cm⁻⁵`, { c: 'k' });
      s += S.t(bx, by + (p.y === 'yanit' ? 116 : 86), '1 WU = 80 dyn·s·cm⁻⁵', { c: 'k m' });
      return s;
    },
    metin: (p) => {
      if (p.y === 'yanit') return `${R().aday?.[0]?.[2] || ''} The fall shown in the diagram is schematic.`;
      const a = R().aday?.[1]?.[2] || '';
      if (p.pvr > 8) return `<b>${String(p.pvr)} WU, irreversible:</b> an irreversible PVR above 6–8 Wood units is a contraindication to heart transplantation, because right ventricular failure is the main cause of early death. [[K7 s. 876]] ${a}`;
      if (p.pvr >= 6) return `<b>Threshold zone:</b> the book gives the contraindication limit as 6–8 Wood units. [[K7 s. 876]] ${a}`;
      return `PVR should be normal or at least responsive to oxygen or a vasodilator. [[K7 s. 876]] ${a}`;
    },
  });

  /* ---------- 5) Ortotopik nakil: kanülasyondan reperfüzyona ---------- */
  VIZ.kl04e_greft = (el) => SEKIL.adim(el, {
    baslik: 'Sequence of orthotopic heart transplantation', vb: [640, 372], vbDar: [360, 372], hareket: true, oto: false,
    adimlar: (R().greft || []).map(([ad, , metin], i) => ({ ad, metin, ciz: (S, t) => greftCiz(S, i, t) })),
  });

  const GR = {
    kalp: 'M112 118C84 112 58 132 56 170C54 210 70 244 100 258C130 282 190 300 236 292C268 270 280 222 272 178C266 146 246 124 214 118C182 112 140 122 112 118Z',
    sa: 'M70 124C52 150 52 222 74 250L116 250C106 214 106 160 116 124Z',
    la: 'M126 160C124 140 262 140 264 160L264 214C264 232 126 232 126 214Z',
    halka: (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`,
  };
  function greftCiz(S, i, t) {
    const ox = (S.w - 300) / 2, oy = 16;
    const kalpVar = i === 0 || i >= 2;
    let d = '';
    /* pulmoner arter (aortun arkasından geçen dallarıyla), sonra aort */
    const paKes = kalpVar ? 132 : 106;
    d += boru(S, yumusak([ [204, paKes], [206, 98], [222, 78], [262, 70] ]), 'basic', 20, 'basic-soft');
    d += boru(S, [ [214, 82], [176, 76] ], 'basic', 14, 'basic-soft');
    const aoKes = kalpVar ? 132 : 102;
    d += boru(S, yumusak([ [150, aoKes], [146, 90], [150, 52], [176, 30], [214, 26], [244, 40], [252, 70] ]), 'crit', 26, 'crit-soft');
    d += boru(S, [ [88, 0], [88, 126] ], 'basic', 24, 'basic-soft') + boru(S, [ [92, 248], [92, 296] ], 'basic', 26, 'basic-soft');
    if (!kalpVar) {
      d += P(S, GR.kalp, { renk: 'line', w: 1.5, kesik: '5 5' });
      d += P(S, GR.la, { dolgu: 'crit-soft', renk: 'crit', w: 2 }) + P(S, GR.sa, { dolgu: 'basic-soft', renk: 'basic', w: 2 });
      [ [146, 170], [146, 204], [244, 170], [244, 204] ].forEach(([x, y]) => { d += `<ellipse cx="${x}" cy="${y}" rx="10" ry="8" style="fill:${S.renk('paper')};stroke:${S.renk('crit')};stroke-width:1.6"/>`; });
      d += P(S, GR.halka(88, 128, 12, 4), { dolgu: 'paper', renk: 'basic' }) + P(S, GR.halka(92, 248, 13, 4), { dolgu: 'paper', renk: 'basic' });
      d += P(S, GR.halka(150, aoKes, 13, 4), { dolgu: 'crit-soft', renk: 'crit', w: 2 }) + P(S, GR.halka(204, paKes, 10, 4), { dolgu: 'basic-soft', renk: 'basic', w: 2 });
    } else {
      const atim = i === 6 ? 1 - 0.035 * Math.max(0, Math.sin(t * 7)) : 1;
      const tr = kuculen(170, 210, atim);
      d += P(S, GR.kalp, { dolgu: 'crit-soft', renk: 'crit', w: 2.2, op: i === 0 ? 0.75 : 1, tr });
      d += P(S, 'M120 124C106 160 106 212 118 254', { renk: 'crit', w: 1.6, op: 0.6, tr }) + P(S, 'M200 130C192 180 202 240 228 290', { renk: 'crit', w: 1.6, op: 0.6, tr });
      d += P(S, 'M70 128C54 160 56 224 80 248', { renk: 'basic', w: 7, op: 0.35, tr });
    }
    /* dikiş hatları: kitabın sırası */
    const hat = [
      { a: 2, d: 'M118 146C150 132 236 132 266 156' },
      { a: 3, d: 'M86 126C66 160 66 214 90 252' },
      { a: 4, d: GR.halka(150, 112, 13, 4) },
      { a: 5, d: GR.halka(205, 116, 11, 4) },
    ];
    if (i >= 2) hat.forEach((h) => { if (i >= h.a) d += P(S, h.d, { renk: i === h.a ? 'accent' : 'ok', w: i === h.a ? 4 : 2.6, kesik: '4 4' }); });
    /* kanüller, turnikeler, klemp ve PA kateteri */
    d += boru(S, yumusak([ [156, 46], [140, 20], [128, 0] ]), 'clin', 9, 'clin-soft');
    d += boru(S, [ [80, 44], [40, 42], [0, 46] ], 'clin', 9, 'clin-soft') + boru(S, [ [84, 276], [40, 280], [0, 272] ], 'clin', 9, 'clin-soft');
    d += P(S, 'M72 60L104 60M74 262L110 262', { renk: 'ink', w: 3 });
    if (i <= 5) d += P(S, 'M128 68L172 68M128 76L172 76', { renk: 'ink', w: 3.2 }) + P(S, 'M172 72L214 64', { renk: 'muted', w: 5 });
    if (i === 0) d += P(S, 'M98 0C96 10 94 20 92 30', { renk: 'warn', w: 3 }) + `<circle cx="92" cy="30" r="4.5" style="fill:${S.renk('warn')}"/>`;
    let s = `<g transform="translate(${yuvar(ox)} ${oy})">${d}</g>`;
    const L = (x, y, ad, o = {}) => S.t(ox + x, oy + y, ad, { a: 'middle', c: 'k b', ...o });
    s += L(56, 104, 'SVC', { a: 'end' }) + L(60, 294, 'IVC', { a: 'end' }) + L(214, 12, 'Aorta') + L(282, 76, 'PA');
    const alt = [
      ['Aorta and both cavae cannulated, CPB', 'PA catheter tip in the SVC'],
      ['Posterior atrial walls remain', 'aortic cross-clamp'],
      ['Left atrial suture line'], ['Right atrial suture line'], ['Aorta end-to-end'], ['Pulmonary artery end-to-end'],
      ['Saline, de-airing, methylprednisolone', 'clamp released · graft beats'],
    ][i];
    s += S.t(S.w / 2, oy + 332, alt, { a: 'middle', c: 'k', lh: 17, renk: i === 6 ? 'ok' : 'muted' });
    if (i === 1) s += L(195, 192, 'left atrium', { c: 'k', renk: 'crit' }) + L(126, 252, 'right atrium', { c: 'k', renk: 'basic', a: 'start' });
    return s;
  }

  /* ---------- 6) LVAD: dolum, sağ ventrikül ve atriyal açıklık ---------- */
  VIZ.kl04e_pompa = (el) => SEKIL.sahne(el, {
    baslik: 'LVAD flow depends on the right heart', vb: [640, 370], vbDar: [360, 560], hareket: true,
    secenek: { id: 'd', ad: 'Condition', liste: (R().pompa || []).map(([ad], i) => ({ d: String(i), ad })) },
    ciz: (S, t, p) => {
      const k = +p.d, dar = S.dar, emme = k === 1, pfo = k === 2;
      const sk = dar ? 0.78 : 1, tx = dar ? 20 - 72 * sk : 20, ty = dar ? 8 : 0;
      const M = (x, y) => [tx + x * sk, ty + y * sk];
      const akis = emme ? 0.35 : 1, sat = pfo ? 0.55 : 1, art = karisim(sat);
      const hx = 120, hy = 64;
      let d = `<defs><linearGradient id="kl04e-gl" x1="0" x2="1"><stop offset="0" style="stop-color:var(--c-basic)"/><stop offset="1" style="stop-color:var(--crit)"/></linearGradient></defs>`;
      d += P(S, 'M100 32C100 10 250 8 270 20C290 8 440 10 440 32C440 56 290 58 270 48C250 58 100 56 100 32Z', { dolgu: 'basic-soft', renk: 'line' });
      [24, 34, 44].forEach((y) => { d += P(S, `M112 ${y}C160 ${y - 6} 220 ${y + 6} 270 ${y}S380 ${y - 6} 428 ${y}`, { renk: 'url(#kl04e-gl)', w: emme ? 3 : 5 }); });
      const pa = yumusak([ [hx + 42, hy + 150], [106, 214], [86, 170], [86, 70], [104, 40] ]);
      const pv = yumusak([ [436, 40], [448, 76], [440, 122], [400, 132], [hx + 222, hy + 70] ]);
      d += boru(S, pa, 'basic', 14, 'basic-soft') + boru(S, pv, 'crit', 14, 'crit-soft');
      d += boru(S, [ [472, 330], [472, 34] ], art, 22, 'paper');
      d += S.ok([ [472, 40], [472, 12] ], { renk: art.includes('100%') ? 'crit' : 'basic', w: 2 });
      d += g(hx, hy, 1, kalp4(S, { t, hz: 1.1, amp: emme ? 0.35 : 0.8, svx: emme ? 1.18 : 1, emme, pfo, solRenk: pfo ? art : 'crit' }));
      /* LVAD: apeks kanülü, pompa, çıkış grefti */
      d += boru(S, [ [hx + 166, hy + 214], [hx + 166, hy + 262] ], 'muted', 12, 'line');
      d += `<rect x="${hx + 140}" y="${hy + 262}" width="96" height="34" rx="14" style="fill:${S.renk('line')};stroke:${S.renk('muted')};stroke-width:2"/>`;
      [hx + 164, hx + 188, hx + 212].forEach((x) => { d += S.cizgi([ [x, hy + 264], [x, hy + 294] ], { renk: 'muted', w: 1.2 }); });
      const cikis = yumusak([ [hx + 236, hy + 279], [410, hy + 279], [452, 330], [466, 318] ]);
      d += boru(S, cikis, 'muted', 12, 'line');
      /* akış */
      d += akim(S, pa, t, { renk: 'basic', n: emme ? 2 : 5, hiz: 0.22 * akis }) + akim(S, pv, t, { renk: 'crit', n: emme ? 2 : 5, hiz: 0.22 * akis });
      const lvIc = [ [hx + 182, hy + 100], [hx + 178, hy + 170], [hx + 166, hy + 212], [hx + 166, hy + 262], [hx + 188, hy + 279], [hx + 236, hy + 279], [410, hy + 279], [452, 330], [472, 300], [472, 40] ];
      d += akim(S, lvIc, t, { renk: art, n: emme ? 3 : 9, hiz: 0.12 * akis });
      if (pfo) d += S.akis([ [hx + 92, hy + 68], [hx + 168, hy + 68] ], t, { renk: 'basic', n: 3, hiz: 0.5, r: 3 });
      if (emme) d += P(S, `M${hx + 150} ${hy + 200}l14 10M${hx + 196} ${hy + 196}l-16 12`, { renk: 'warn', w: 3 });
      let s = `<g transform="translate(${yuvar(tx)} ${ty}) scale(${sk})">${d}</g>`;
      const L = (x, y, ad, o = {}) => { const [a, b] = M(x, y); return S.t(a, b, ad, { a: 'middle', c: 'k b', ...o }); };
      s += L(hx + 80, hy + 74, 'SA') + L(hx + 182, hy + 72, 'LA') + L(hx + 84, hy + 164, 'SV') + L(hx + 194, hy + 150, 'LV');
      s += L(hx + 188, hy + 318, 'LVAD pump', { c: 'k' }) + L(270, 70, 'Lungs', { c: 'k' }) + L(dar ? 430 : 512, dar ? 2 : 26, 'Aorta', { c: 'k' });
      if (emme) s += L(hx + 176, hy + 236, 'wall sucked in', { c: 'k', renk: 'warn' });
      if (pfo) s += L(hx + 130, hy + 40, 'opening', { c: 'k', renk: 'basic' });
      const bx = dar ? 20 : 500, bw = dar ? 320 : 128, by = dar ? 390 : 150, ar = dar ? 56 : 66;
      s += cubuk(S, bx, by, bw, 'Pump flow', akis * 0.85, 'clin', '');
      s += cubuk(S, bx, by + ar, bw, 'Arterial saturation', sat, art, '');
      s += S.t(bx, by + 2 * ar, 'Relative, schematic', { c: 'k m' });
      return s;
    },
    metin: (p) => (R().pompa || [])[+p.d]?.[2] || '',
  });

  /* ---------- 7) Perikard basınç-hacim ilişkisi ---------- */
  const pAni = (v) => { const y = 1 + 0.8 * (Math.exp(v / 55) - 1); return y > 31 ? NaN : y; };
  const pYavas = (v) => 1 + 0.6 * (Math.exp(v / 420) - 1);
  VIZ.kl04e_birikim = (el) => SEKIL.grafik(el, {
    baslik: 'Pericardial pressure and accumulated fluid', vb: [640, 340], vbDar: [380, 400],
    x: { min: 0, max: 1200, ad: 'Accumulated fluid (mL)', adimlar: [0, 200, 400, 600, 800, 1000, 1200] },
    y: { min: -5, max: 30, ad: 'Pericardial pressure (mmHg)', adimlar: [-4, 0, 4, 10, 20, 30] },
    secenek: { id: 'h', ad: 'Rate of accumulation', liste: (R().birikim || [['Sudden'], ['Very slow']]).map(([ad], i) => ({ d: i ? 'yavas' : 'ani', ad })) },
    param: [{ id: 'v', ad: 'Accumulated volume', min: 0, max: 1200, adim: 10, deger: 150, birim: 'mL' }],
    egriler: [
      { f: (x) => pAni(x), renk: 'crit', ad: 'sudden', adYer: 0.95, w: 3.2 },
      { f: (x) => pYavas(x), renk: 'basic', ad: 'very slow', adYer: 0.8, w: 3.2 },
    ],
    bolgeler: () => [{ x1: 100, x2: 200, ad: '100–200', renk: 'crit-soft' }],
    ek: (S, p, X, Y) => {
      let s = `<rect x="${yuvar(X(0))}" y="${yuvar(Y(4))}" width="${yuvar(X(1200) - X(0))}" height="${yuvar(Y(-4) - Y(4))}" style="fill:${S.renk('ok-soft')};opacity:.55"/>`;
      s += S.t(X(1190), Y(-4) - 5, 'normal: −4…+4 with respiration', { a: 'end', c: 'k', renk: 'ok' });
      /* iç şema: kese, sıvı ve kalp */
      const pp = p.h === 'ani' ? pAni(p.v) : pYavas(p.v), bas = Number.isFinite(pp) ? pp : 31;
      const c = sinir((bas - 4) / 18, 0, 1), cx = X(860), cy = Y(21), R0 = Math.min(64, (X(1180) - X(560)) / 2.4);
      const sac = R0 * (p.h === 'yavas' ? 1 + 0.35 * Math.min(1, p.v / 1000) : 1 + 0.12 * Math.min(1, p.v / 200));
      const kalpR = R0 * 0.78;
      s += `<circle cx="${yuvar(cx)}" cy="${yuvar(cy)}" r="${yuvar(sac)}" style="fill:${S.renk('warn-soft')};stroke:${S.renk('ink')};stroke-width:2.2"/>`;
      s += `<ellipse cx="${yuvar(cx - kalpR * 0.38)}" cy="${yuvar(cy)}" rx="${yuvar(kalpR * 0.55 * (1 - 0.65 * c))}" ry="${yuvar(kalpR * 0.82)}" style="fill:${S.renk('basic')};fill-opacity:.45;stroke:${S.renk('crit')};stroke-width:3;stroke-opacity:.6"/>`;
      s += `<circle cx="${yuvar(cx + kalpR * 0.18)}" cy="${yuvar(cy)}" r="${yuvar(kalpR * 0.62)}" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:2"/>`;
      s += `<circle cx="${yuvar(cx + kalpR * 0.18)}" cy="${yuvar(cy)}" r="${yuvar(kalpR * 0.38 * (1 - 0.25 * c))}" style="fill:${S.renk('crit')};opacity:.45"/>`;
      s += S.t(cx, cy - sac - 8, c > 0.5 ? 'right chambers collapsing' : 'pericardium + fluid', { a: 'middle', c: 'k b', renk: c > 0.5 ? 'crit' : 'ink' });
      return s;
    },
    noktalar: (p) => { const y = p.h === 'ani' ? pAni(p.v) : pYavas(p.v); return Number.isFinite(y) ? [{ x: p.v, y, renk: p.h === 'ani' ? 'crit' : 'basic' }] : []; },
    okuma: (p) => {
      const sat = (R().birikim || [])[p.h === 'ani' ? 0 : 1];
      const y = p.h === 'ani' ? pAni(p.v) : pYavas(p.v);
      const deger = Number.isFinite(y) ? `In the diagram, for ${p.v} mL the pericardial pressure is ≈ ${Math.round(y)} mmHg.` : `In the diagram, with sudden accumulation of ${p.v} mL the pressure exceeds the range shown.`;
      return `${deger} ${sat ? sat[2] : ''} As pericardial pressure approaches intracavitary pressure, diastolic transmural pressure and filling fall; the thin-walled atria and the right ventricle are affected earlier. [[K7 s. 881–882]]`;
    },
  });

  /* ---------- 8) Tamponadda drenaj ve anestezi kararı (gerçek dallanma) ---------- */
  VIZ.kl04e_drenaj = (el) => SEKIL.adim(el, {
    baslik: 'Route of drainage and anaesthesia in tamponade', vb: [600, 330], vbDar: [360, 360], oto: false,
    ortak: (S, i) => {
      const x = S.w / 2, sol = x - (S.dar ? 92 : 150), sag = 2 * x - sol;
      const yw = S.dar ? 84 : 96;
      const karar = (cx, y, yazi, on) => P(S, `M${cx} ${y - 34}l${yw} 34 ${-yw} 34 ${-yw} -34Z`, { dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'muted', w: 1.8 }) + S.t(cx, y - 4, yazi, { a: 'middle', c: 'k b', lh: 15 });
      const kenar = (pts, on) => S.ok(pts, { renk: on ? 'accent' : 'muted', w: on ? 3 : 1.5 });
      const eylem = (cx, y, yazi, on, renk) => S.kutu(cx - (S.dar ? 86 : 92), y, S.dar ? 172 : 184, 48, { yazi, yc: 'k b', renk: on ? renk : 'line', dolgu: on ? renk + '-soft' : 'paper', lh: 15 });
      return karar(x, 42, ['Postoperative,', 'intubated, collapsing?'], true) +
        kenar([ [x - yw, 42], [sol, 42], [sol, 98] ], i === 0) + kenar([ [x + yw, 42], [sag, 42], [sag, 120] ], i !== 0) +
        S.t(sol + 6, 84, 'Yes', { c: 'k' }) + S.t(sag - 6, 84, 'No', { a: 'end', c: 'k' }) +
        eylem(sol, 100, ['Reopen the chest', 'immediately in the ICU'], i === 0, 'crit') +
        karar(sag, 156, ['Simple needle', 'drainage sufficient?'], i !== 0) +
        kenar([ [sag, 190], [sag, 246] ], i === 1) + kenar([ [sag - yw, 156], [sol, 156], [sol, 246] ], i === 2) +
        S.t(sag + 6, 226, 'Yes', { c: 'k' }) + S.t(sol + 6, 226, 'No', { c: 'k' }) +
        eylem(sag, 248, ['Subxiphoid / pericardio-', 'synthesis: local anaesthesia'], i === 1, 'ok') +
        eylem(sol, 248, ['Thoracotomy / sternotomy:', 'general anaesthesia + ETT'], i === 2, 'warn') +
        (i === 2 ? S.t(sol, 316, 'adrenaline ready · ketamine', { a: 'middle', c: 'k', renk: 'warn' }) : '') +
        (i === 1 ? S.t(sag, 316, 'draining even a little fluid improves output', { a: 'middle', c: 'k', renk: 'ok' }) : '');
    },
    adimlar: (R().drenaj || []).map(([ad, , metin]) => ({ ad, metin })),
  });

  /* ---------- 9) Santral venöz basınç trasesi ---------- */
  const gauss = (x, m, s) => Math.exp(-((x - m) * (x - m)) / (2 * s * s));
  const svb = (ph, k) => 5 * gauss(ph, 0.12, 0.04) + 2.6 * gauss(ph, 0.26, 0.022) - (k ? 4.5 : 6) * gauss(ph, 0.39, 0.055) +
    4.6 * gauss(ph, 0.58, 0.05) - (k ? 8.5 * gauss(ph, 0.69, 0.028) - 2.2 * gauss(ph, 0.82, 0.08) : 0.6 * gauss(ph, 0.76, 0.08));
  const ekg = (ph) => 6 * gauss(ph, 0.05, 0.018) - 4 * gauss(ph, 0.175, 0.006) + 30 * gauss(ph, 0.19, 0.007) - 9 * gauss(ph, 0.205, 0.006) + 9 * gauss(ph, 0.43, 0.04);
  VIZ.kl04e_trase = (el) => SEKIL.sahne(el, {
    baslik: 'x and y descents in central venous pressure', vb: [640, 300], vbDar: [360, 310], hareket: true,
    secenek: { id: 'k', ad: 'Condition', liste: (R().trase || [['Tamponade'], ['Constriction']]).map(([ad], i) => ({ d: String(i), ad })) },
    ciz: (S, t, p) => {
      const k = +p.k, x0 = S.dar ? 14 : 40, x1 = S.w - 14, W = x1 - x0, beats = S.dar ? 1.5 : 2.2;
      const X = (u) => x0 + u * W, ph = (u) => (u * beats + 0.97) % 1;
      const ekgY = (u) => 74 - ekg(ph(u)) * 1.3, svbY = (u) => 186 - svb(ph(u), k) * 9.5;
      const e = [], v = [];
      for (let j = 0; j <= 600; j++) { const u = j / 600; e.push([X(u), ekgY(u)]); v.push([X(u), svbY(u)]); }
      let s = S.t(x0, 22, 'ECG', { c: 'k b', renk: 'muted' }) + S.cizgi(e, { renk: 'ok', w: 1.8 });
      s += S.t(x0, 100, 'Central venous pressure (high)', { c: 'k b' });
      s += S.cizgi([ [x0, 186], [x1, 186] ], { renk: 'line', w: 1, kesik: true });
      s += S.cizgi(v, { renk: k ? 'warn' : 'crit', w: 3.2 });
      /* dalga etiketleri ilk atımda */
      const uOf = (phase) => ((phase - 0.97 + 1) % 1) / beats;
      const et = (phase, ad, ust, renk) => { const u = uOf(phase); return S.t(X(u), svbY(u) + (ust ? -12 : 20), ad, { a: 'middle', c: 'b', renk: renk || 'ink' }); };
      s += et(0.12, 'a', 1) + et(0.26, 'c', 1) + et(0.39, 'x', 0, 'basic') + et(0.58, 'v', 1);
      s += k ? et(0.69, 'y', 0, 'warn') : S.t(X(uOf(0.74)), svbY(uOf(0.74)) - 14, 'no y', { a: 'middle', c: 'b', renk: 'crit' });
      /* süpürme imleci */
      const u = (t * 0.18) % 1;
      s += S.cizgi([ [X(u), 34], [X(u), 258] ], { renk: 'accent', w: 1.2, soluk: true }) + S.daire(X(u), svbY(u), 5, { dolgu: 'accent', renk: 'paper', w: 1.5 });
      s += S.t(x1, 292, 'Time →', { a: 'end', c: 'k m' });
      s += S.t(x0, 292, k ? 'Kussmaul: pressure does not fall on inspiration' : 'Pulsus paradoxus > 10 mmHg', { c: 'k', renk: k ? 'warn' : 'crit' });
      return s;
    },
    metin: (p) => {
      const sat = (R().trase || [])[+p.k];
      const ek = +p.k
        ? ' Because venous return does not increase on inspiration, pulsus paradoxus is uncommon, and venous pressure fails to fall or may even rise (Kussmaul’s sign). [[K7 s. 884]]'
        : ' A marked pulsus paradoxus is a fall in systolic pressure of more than 10 mmHg on inspiration. [[K7 s. 882]]';
      return (sat ? sat[2] : '') + ek;
    },
  });

  /* ---------- Resimler (SEKIL.cizim) ---------- */
  function resim(el, dosya, baslik, boy, giris, noktalar) {
    return SEKIL.cizim(el, { baslik, giris, gorunumler: [{ ad: baslik, resim: dosya, en: 1024, boy, noktalar: noktalar.map(([x, y, ad, metin]) => ({ x, y, ad, metin })) }] });
  }
  VIZ.kl04e_greft_res = (el) => resim(el, '../img/klinik/04e-nakil-kaflar.webp', 'Structures remaining in the recipient', 683,
    'After the recipient\'s heart is removed, find the preserved atrial walls and vessel orifices. [[K7 s. 877]]', [
      [547, 393, 'Left atrial cuff', 'The first anastomosis is made between the donor\'s left atrium and the posterior wall of the recipient\'s left atrium. [[K7 s. 877]]'],
      [667, 347, 'Pulmonary vein orifice', 'The pulmonary vein orifices remain on the preserved posterior wall of the left atrium. [[K7 s. 877]]'],
      [261, 379, 'Right atrial cuff', 'After the left atrium, the right atrial anastomosis is made. [[K7 s. 877]]'],
      [244, 174, 'Superior vena cava and its cannula', 'For CPB the superior and inferior venae cavae are cannulated separately. [[K7 s. 877]]'],
      [230, 565, 'Inferior vena cava and its cannula', 'The orifice of the inferior vena cava remains on the preserved posterior wall of the right atrium. [[K7 s. 877]]'],
      [459, 199, 'Aortic stump', 'After the atria, the aorta is joined end-to-end first. [[K7 s. 877]]'],
      [481, 136, 'Aortic cross-clamp', 'Methylprednisolone is given before the clamp is released. [[K7 s. 878]]'],
      [434, 65, 'Aortic cannula', 'CPB is started after the aorta and both venae cavae have been cannulated. [[K7 s. 877]]'],
      [611, 198, 'Pulmonary artery stump', 'The pulmonary artery is joined end-to-end after the aorta. [[K7 s. 877]]'],
    ]);
  VIZ.kl04e_lvad = (el) => resim(el, '../img/klinik/04e-lvad.webp', 'Left ventricular assist device', 952,
    'Start at the left ventricle and trace the path the blood takes from the pump to the aorta. [[K7 s. 878–879]]', [
      [707, 780, 'Inflow from the ventricle', 'The device takes blood from the left ventricle; if filling is inadequate, pump flow falls. [[K7 s. 878–879]]'],
      [663, 867, 'Continuous-flow pump', 'In the type of support shown, blood is pumped with non-pulsatile flow. [[K7 s. 878]]'],
      [268, 490, 'Line to the aorta', 'Blood taken from the left ventricle is carried to the aorta by this route. [[K7 s. 878–879]]'],
      [448, 222, 'Ascending aorta', 'The left ventricular assist device delivers blood to the systemic circulation via the aorta. [[K7 s. 878–879]]'],
      [560, 285, 'Pulmonary artery', 'For the pump to fill, the right ventricle must overcome pulmonary resistance and send enough blood to the left heart by this route. [[K7 s. 879]]'],
    ]);
  VIZ.kl04e_subksifoid = (el) => resim(el, '../img/klinik/04e-subksifoid.webp', 'Surface anatomy of pericardial drainage', 683,
    'Distinguish the subxiphoid region described for simple drainage from the approaches needed for biopsy or pericardiectomy. [[K7 s. 883]]', [
      [517, 327, 'Sternum', 'Median sternotomy may be used when biopsy or pericardiectomy is needed along with drainage. [[K7 s. 883]]'],
      [516, 432, 'Xiphoid process', 'Simple needle drainage is performed just below the xiphoid, by the subxiphoid route. [[K7 s. 883]]'],
      [518, 487, 'Subxiphoid region', 'Simple drainage from this region below the xiphoid can be done under local anaesthesia. [[K7 s. 883]]'],
      [640, 372, 'Left anterior chest wall', 'Drainage and biopsy can also be done through a left anterior thoracotomy; in the awake patient this route requires general anaesthesia and intubation. [[K7 s. 883]]'],
    ]);
  VIZ.kl04e_mikroaksiyel = (el) => resim(el, '../img/klinik/04e-mikroaksiyel.webp', 'Percutaneous microaxial blood pump', 342,
    'Find the inlet and outlet openings and say on which side of the aortic valve each one functions. [[K7 s. 879–880]]', [
      [211, 182, 'Blood inflow from the ventricle', 'The inlet portion of the percutaneous pump takes blood from the left ventricle. [[K7 s. 879–880]]'],
      [450, 182, 'Cannula crossing the aortic valve', 'The cannula passes through the aortic valve, so the inlet lies in the ventricle and the outlet in the aorta. [[K7 s. 879–880]]'],
      [765, 182, 'Blood outflow into the aorta', 'The pump delivers blood beyond the aortic valve and temporarily supports left ventricular function. [[K7 s. 879–880]]'],
    ]);
})();
