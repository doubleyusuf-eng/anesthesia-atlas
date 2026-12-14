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
    baslik: 'Frecuencia, llenado y gasto en el corazón del lactante', vb: [640, 320], vbDar: [360, 560], hareket: true,
    secenek: { id: 'd', ad: 'Estado ventricular', liste: [{ d: 'n', ad: 'Llenado normal' }, { d: 'y', ad: 'Carga del VI' }] },
    param: [{ id: 'h', ad: 'Frecuencia cardiaca (respecto a la adecuada a la edad)', min: 40, max: 180, adim: 10, deger: 100, birim: '%' }],
    ciz: (S, t, p) => {
      const m = bebek(p), dar = S.dar;
      const hx = dar ? 50 : 26, hy = dar ? 14 : 34, k = dar ? 1 : 1;
      let s = g(hx, hy, k, kalp4(S, { t, hz: 1.1 * p.h / 100, amp: m.sv, lv: p.d === 'y' ? 1.14 : 1, svx: p.d === 'y' ? 0.8 : 1 }));
      const L = (x, y, ad) => S.t(hx + x * k, hy + y * k, ad, { a: 'middle', c: 'k b' });
      s += L(80, 74, 'AD') + L(182, 72, 'AI') + L(84, 160, 'VD') + L(186, 166, 'VI');
      const faz = (t * 1.1 * p.h / 100) % 1;
      if (faz > 0.4) s += S.akis([ [hx + 80, hy + 62], [hx + 82, hy + 150] ], t, { renk: 'basic', n: 3, hiz: 1.2 * m.dolum, r: 3.5 }) + S.akis([ [hx + 182, hy + 60], [hx + 186, hy + 160] ], t, { renk: 'crit', n: 3, hiz: 1.2 * m.dolum, r: 3.5 });
      if (p.d === 'y') s += S.t(hx + 236, hy + 268, 'Los dos ventrículos son interdependientes', { a: 'end', c: 'k', renk: 'warn' });
      /* zaman şeridi: aynı sürede sistol ve diyastol */
      const sx = dar ? 20 : 316, sy = dar ? 300 : 52, sw = dar ? 320 : 300, birim = sw / 3;
      s += S.t(sx, sy - 10, 'Sístole y diástole en el mismo intervalo', { c: 'k b' });
      for (let x0 = 0; x0 < 3 - 1e-6; x0 += m.T) {
        const a = sx + x0 * birim, sis = Math.min(0.42, 3 - x0) * birim, di = Math.max(0, Math.min(m.dias, 3 - x0 - 0.42)) * birim;
        s += `<rect x="${yuvar(a)}" y="${sy}" width="${yuvar(sis)}" height="22" style="fill:${S.renk('crit')};opacity:.55"/>`;
        if (di > 0) s += `<rect x="${yuvar(a + sis)}" y="${sy}" width="${yuvar(di)}" height="22" style="fill:${S.renk('basic')};opacity:${(0.25 + 0.45 * m.dolum).toFixed(2)}"/>`;
      }
      s += `<rect x="${sx}" y="${sy}" width="${sw}" height="22" style="fill:none;stroke:${S.renk('line')}"/>`;
      s += S.t(sx, sy + 40, '■ sístole', { c: 'k', renk: 'crit' }) + S.t(sx + 84, sy + 40, '■ diástole (llenado)', { c: 'k', renk: 'basic' });
      const bx = sx, bw = sw, by = dar ? 380 : 150, ar = dar ? 52 : 50;
      s += cubuk(S, bx, by, bw, 'FC', p.h / 200, 'muted', `${p.h}%`);
      s += cubuk(S, bx, by + ar, bw, 'VS', m.sv / 2, 'basic', `${Math.round(m.sv * 100)}%`);
      s += cubuk(S, bx, by + 2 * ar, bw, 'GC = FC × VS', m.co / 2, 'accent', `${Math.round(m.co * 100)}%`);
      s += S.t(bx, by + 2 * ar + 36, 'Valores esquemáticos respecto al valor basal', { c: 'k m' });
      return s;
    },
    metin: (p) => {
      const m = bebek(p);
      let a = 'En el corazón del lactante el volumen sistólico es relativamente fijo, por lo que la frecuencia cardiaca determina sobre todo el gasto. [[K7 s. 869]] ';
      if (p.h < 90) a += '<b>Frecuencia baja:</b> como el volumen sistólico no puede aumentar, el gasto baja junto con la frecuencia. Evite la bradicardia en la lesión obstructiva. [[K7 s. 871]] ';
      else if (m.dolum < 0.98) a += '<b>Ritmo muy rápido:</b> la diástole se acorta y disminuyen el llenado ventricular y el volumen sistólico. En la lesión obstructiva, la taquicardia también puede comprometer el llenado. [[K7 s. 871]] ';
      else a += '<b>Frecuencia adecuada a la edad:</b> la diástole basta para el llenado. Elija la frecuencia según la edad y evite la hipovolemia y la depresión miocárdica. [[K7 s. 871]] ';
      if (p.d === 'y') a += 'El corazón inmaduro tolera mal una sobrecarga de presión o de volumen. Como los dos ventrículos son interdependientes, la insuficiencia de uno arrastra también al otro (insuficiencia biventricular). [[K7 s. 869]]';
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
    baslik: 'RVP y RVS en la circulación con cortocircuito', vb: [640, 360], vbDar: [360, 560], hareket: true,
    secenek: { id: 'l', ad: 'Lesión', liste: [{ d: 'sag', ad: 'Lesión con shunt de dcha. a izq.' }, { d: 'sol', ad: 'Lesión con shunt de izq. a dcha.' }] },
    param: [
      { id: 'pvr', ad: 'Resistencia pulmonar (RVP, relativa)', min: 1, max: 5, adim: 0.5, deger: 3 },
      { id: 'svr', ad: 'Resistencia sistémica (RVS, relativa)', min: 1, max: 5, adim: 0.5, deger: 3 },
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
      s += L(320, 16, 'Lecho pulmonar · RVP') + L(320, 352, 'Lecho sistémico · RVS');
      s += L(270, 222, 'VD') + L(368, 222, 'VI') + L(320, 145, 'defecto', { c: 'k' });
      s += L(dar ? 182 : 150, 250, 'vena cava', { c: 'k m', a: dar ? 'start' : 'end' }) + L(dar ? 460 : 490, 250, 'aorta', { c: 'k m', a: dar ? 'end' : 'start' });
      /* göstergeler */
      const bx = dar ? 20 : 496, bw = dar ? 320 : 134, by = dar ? 392 : 120, ar = dar ? 52 : 62;
      s += cubuk(S, bx, by, bw, 'Flujo pulmonar', m.qp / 2, 'basic', 'Qp');
      s += cubuk(S, bx, by + ar, bw, 'Flujo sistémico', m.qs / 2, 'crit', 'Qs');
      s += cubuk(S, bx, by + 2 * ar, bw, 'Oxigenación arterial', m.sat, art, '');
      s += S.t(bx, by + 2 * ar + 34, m.sh > 0.02 ? 'Paso de dcha. a izq.' : m.sh < -0.02 ? 'Paso de izq. a dcha.' : 'Paso prácticamente nulo', { c: 'k b', renk: m.sh > 0.02 ? 'basic' : m.sh < -0.02 ? 'crit' : 'muted' });
      return s;
    },
    metin: (p) => {
      const m = sant(p);
      if (m.sh > 0.02) return '<b>Paso de derecha a izquierda:</b> la sangre venosa evita el pulmón y se mezcla en la aorta, con lo que baja la oxigenación arterial. La acidosis, la hipercapnia, la hipoxia, la estimulación simpática y una presión media alta en las vías respiratorias aumentan la RVP, y la vasodilatación sistémica también agrava el cortocircuito. [[K7 s. 871]] La hiperventilación con oxígeno al 100% reduce la RVP, y la fenilefrina eleva la RVS. [[K7 s. 871]] En un cortocircuito grande, por el aumento del espacio muerto, se espera una gran diferencia entre el CO₂ arterial y el de final de espiración. [[K7 s. 871]]';
      if (m.sh < -0.02) return '<b>Paso de izquierda a derecha:</b> el flujo hacia el pulmón supera al flujo sistémico. En estos pacientes pueden ser beneficiosos tanto la vasodilatación sistémica como el aumento de la RVP. También puede ser útil evitar la hiperventilación. [[K7 s. 871]] En un cortocircuito grande de izquierda a derecha, la recirculación diluye el agente IV y puede retrasar su efecto. [[K7 s. 872–873]]';
      return 'En el equilibrio entre RVP y RVS no hay un paso evidente en ningún sentido. En la lesión con cortocircuito, el objetivo es mantener esta relación adecuada. [[K7 s. 871]]';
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
    baslik: 'Parada circulatoria con hipotermia profunda', vb: [640, 330], vbDar: [380, 380],
    x: { min: 0, max: 200, ad: 'Tiempo (min; duraciones de enfriamiento y recalentamiento esquemáticas)', adimlar: [0, 50, 100, 150, 200] },
    y: { min: 10, max: 40, ad: 'Temperatura central (°C)', adimlar: [10, 15, 20, 25, 30, 35, 40] },
    param: [{ id: 'A', ad: 'Duración de la parada circulatoria total', min: 10, max: 80, adim: 5, deger: 45, birim: 'min' }],
    egriler: [{ f: (x, p) => isi(x, p.A), renk: 'basic', w: 3.5 }],
    bolgeler: (p) => [{ x1: 15, x2: 45, ad: 'Enfriamiento', renk: 'basic-soft' }, { x1: 45, x2: 45 + p.A, ad: 'Parada', renk: p.A > 60 ? 'crit-soft' : 'accent-soft' }, { x1: 45 + p.A, x2: 95 + p.A, ad: 'Recalentamiento', renk: 'warn-soft' }],
    yatay: () => [{ y: 15, ad: '15 °C', renk: 'basic' }],
    dikey: () => [{ x: 105, ad: '60 min', renk: 'crit' }],
    ek: (S, p, X, Y) => {
      const y0 = Y(37.9), h = Math.max(6, Y(36.9) - Y(37.9));
      const seg = (a, b, on) => `<rect x="${yuvar(X(a))}" y="${yuvar(y0)}" width="${yuvar(X(b) - X(a))}" height="${yuvar(h)}" rx="3" style="fill:${on ? S.renk('clin') : 'none'};stroke:${S.renk(on ? 'clin' : 'crit')};${on ? '' : 'stroke-dasharray:4 3'}"/>`;
      return seg(15, 45, 1) + seg(45, 45 + p.A, 0) + seg(45 + p.A, 200, 1) + S.t(X(198), y0 - 5, 'Flujo de la bomba', { a: 'end', c: 'k b', renk: 'clin' }) +
        S.t(X(45 + p.A / 2), y0 + h + 15, 'flujo 0', { a: 'middle', c: 'k', renk: 'crit' });
    },
    noktalar: (p) => [{ x: 45 + p.A, y: 15, renk: p.A > 60 ? 'crit' : 'accent' }],
    okuma: (p) => {
      const a = `Una vez iniciada la CEC, la temperatura central se reduce con enfriamiento superficial y líquido de perfusión frío. [[K7 s. 875]] El hielo colocado alrededor de la cabeza ayuda a enfriar el cerebro y a retrasar su recalentamiento, y para la protección farmacológica se usan con frecuencia metilprednisolona 30 mg/kg y manitol 0,5 g/kg. [[K7 s. 875]] `;
      const b = p.A <= 60
        ? `<b>${p.A} min de parada:</b> a una temperatura central de 15 °C puede ser posible una parada circulatoria total de hasta 60 minutos. [[K7 s. 875]] `
        : `<b>${p.A} min de parada:</b> se ha superado el límite máximo de 60 minutos que da el libro para 15 °C. [[K7 s. 875]] `;
      return a + b + 'Tras la reparación se reinicia el flujo de la bomba y se recalienta al paciente. [[K7 s. 875]] En el niño en que se planifica una parada, el manejo pH-stat puede asociarse con mejores resultados neurológicos. [[K7 s. 874]]';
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
    baslik: 'El ventrículo derecho del injerto a medida que sube la RVP', vb: [640, 300], vbDar: [360, 500], hareket: true,
    secenek: { id: 'y', ad: 'Lecho vascular pulmonar', liste: [{ d: 'yanit', ad: R().aday?.[0]?.[0] || 'Con respuesta' }, { d: 'sabit', ad: R().aday?.[1]?.[0] || 'Irreversible' }] },
    param: [{ id: 'pvr', ad: 'RVP medida', min: 1, max: 12, adim: 0.5, deger: 5, birim: 'WU' }],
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
      s += S.t(rvx - rx * 0.55, cy + 5, 'VD', { a: 'middle', c: 'b' }) + S.t(cx + 6, cy + 5, 'VI', { a: 'middle', c: 'b' });
      s += S.t(cx - 30, cy + ry + 26, 'Corte de eje corto', { a: 'middle', c: 'k m' });
      /* PVR ölçeği */
      const bx = dar ? 24 : 340, bw = dar ? 312 : 270, by = dar ? 330 : 96, X = (v) => bx + (v / 12) * bw;
      s += S.t(bx, by - 26, 'RVP (unidades Wood)', { c: 'k b' });
      s += `<rect x="${yuvar(X(6))}" y="${by - 10}" width="${yuvar(X(8) - X(6))}" height="20" style="fill:${S.renk('warn-soft')}"/>`;
      s += `<rect x="${yuvar(X(8))}" y="${by - 10}" width="${yuvar(X(12) - X(8))}" height="20" style="fill:${S.renk('crit-soft')}"/>`;
      s += S.cizgi([ [bx, by], [bx + bw, by] ], { renk: 'muted', w: 2 });
      [0, 2, 4, 6, 8, 10, 12].forEach((v) => { s += S.cizgi([ [X(v), by - 4], [X(v), by + 4] ], { renk: 'muted', w: 1.5 }) + S.t(X(v), by + 24, String(v), { a: 'middle', c: 'k m' }); });
      s += S.t((X(6) + X(8)) / 2, by - 14, '6–8', { a: 'middle', c: 'k b', renk: 'warn' });
      const ucgen = (v, renk) => P(S, `M${yuvar(X(v))} ${by - 2}l-7 -14h14Z`, { dolgu: renk, renk: 'paper', w: 1 });
      s += ucgen(p.pvr, 'ink');
      if (p.y === 'yanit') {
        s += S.ok([ [X(p.pvr), by + 36], [X(etkin), by + 36] ], { renk: 'ok', w: 2.5 }) + ucgen(etkin, 'ok').replace(`${by - 2}l-7 -14h14Z`, `${by + 2}l-7 14h14Z`);
        s += S.t(Math.min(X(etkin), bx + bw - 160), by + 58, 'Tras O₂ / vasodilatador', { c: 'k', renk: 'ok' });
      }
      s += S.t(bx, by + (p.y === 'yanit' ? 92 : 62), `${String(p.pvr).replace('.', ',')} UW = ${Math.round(p.pvr * 80)} dyn·s·cm⁻⁵`, { c: 'k' });
      s += S.t(bx, by + (p.y === 'yanit' ? 116 : 86), '1 UW = 80 dyn·s·cm⁻⁵', { c: 'k m' });
      return s;
    },
    metin: (p) => {
      if (p.y === 'yanit') return `${R().aday?.[0]?.[2] || ''} El descenso mostrado en el esquema es solo ilustrativo.`;
      const a = R().aday?.[1]?.[2] || '';
      if (p.pvr > 8) return `<b>${String(p.pvr).replace('.', ',')} UW, irreversible:</b> una RVP irreversible superior a 6–8 unidades Wood contraindica el trasplante cardiaco, porque la insuficiencia del ventrículo derecho es la principal causa de muerte precoz. [[K7 s. 876]] ${a}`;
      if (p.pvr >= 6) return `<b>Zona umbral:</b> el libro da como límite de la contraindicación 6–8 unidades Wood. [[K7 s. 876]] ${a}`;
      return `La RVP debe ser normal o, al menos, responder al oxígeno o a un vasodilatador. [[K7 s. 876]] ${a}`;
    },
  });

  /* ---------- 5) Ortotopik nakil: kanülasyondan reperfüzyona ---------- */
  VIZ.kl04e_greft = (el) => SEKIL.adim(el, {
    baslik: 'Secuencia del trasplante cardiaco ortotópico', vb: [640, 372], vbDar: [360, 372], hareket: true, oto: false,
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
    s += L(56, 104, 'VCS', { a: 'end' }) + L(60, 294, 'VCI', { a: 'end' }) + L(214, 12, 'Aorta') + L(282, 76, 'AP');
    const alt = [
      ['Aorta y ambas cavas canuladas, CEC', 'Punta del CAP en la VCS'],
      ['Quedan las paredes auriculares posteriores', 'pinza aórtica'],
      ['Sutura de la AI'], ['Sutura de la AD'], ['Aorta: extremo a extremo'], ['AP: extremo a extremo'],
      ['Suero salino, evacuación de aire, metilprednisolona', 'se abre la pinza · el injerto late'],
    ][i];
    s += S.t(S.w / 2, oy + 332, alt, { a: 'middle', c: 'k', lh: 17, renk: i === 6 ? 'ok' : 'muted' });
    if (i === 1) s += L(195, 192, 'aurícula izquierda', { c: 'k', renk: 'crit' }) + L(126, 252, 'aurícula derecha', { c: 'k', renk: 'basic', a: 'start' });
    return s;
  }

  /* ---------- 6) LVAD: dolum, sağ ventrikül ve atriyal açıklık ---------- */
  VIZ.kl04e_pompa = (el) => SEKIL.sahne(el, {
    baslik: 'El corazón derecho alimenta el flujo del DAVI', vb: [640, 370], vbDar: [360, 560], hareket: true,
    secenek: { id: 'd', ad: 'Situación', liste: (R().pompa || []).map(([ad], i) => ({ d: String(i), ad })) },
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
      s += L(hx + 80, hy + 74, 'AD') + L(hx + 182, hy + 72, 'AI') + L(hx + 84, hy + 164, 'VD') + L(hx + 194, hy + 150, 'VI');
      s += L(hx + 188, hy + 318, 'Bomba del DAVI', { c: 'k' }) + L(270, 70, 'Pulmones', { c: 'k' }) + L(dar ? 430 : 512, dar ? 2 : 26, 'Aorta', { c: 'k' });
      if (emme) s += L(hx + 176, hy + 236, 'pared aspirada', { c: 'k', renk: 'warn' });
      if (pfo) s += L(hx + 130, hy + 40, 'abertura', { c: 'k', renk: 'basic' });
      const bx = dar ? 20 : 500, bw = dar ? 320 : 128, by = dar ? 390 : 150, ar = dar ? 56 : 66;
      s += cubuk(S, bx, by, bw, 'Flujo de la bomba', akis * 0.85, 'clin', '');
      s += cubuk(S, bx, by + ar, bw, 'Saturación arterial', sat, art, '');
      s += S.t(bx, by + 2 * ar, 'Relativo, esquemático', { c: 'k m' });
      return s;
    },
    metin: (p) => (R().pompa || [])[+p.d]?.[2] || '',
  });

  /* ---------- 7) Perikard basınç-hacim ilişkisi ---------- */
  const pAni = (v) => { const y = 1 + 0.8 * (Math.exp(v / 55) - 1); return y > 31 ? NaN : y; };
  const pYavas = (v) => 1 + 0.6 * (Math.exp(v / 420) - 1);
  VIZ.kl04e_birikim = (el) => SEKIL.grafik(el, {
    baslik: 'Presión pericárdica y líquido acumulado', vb: [640, 340], vbDar: [380, 400],
    x: { min: 0, max: 1200, ad: 'Líquido acumulado (mL)', adimlar: [0, 200, 400, 600, 800, 1000, 1200] },
    y: { min: -5, max: 30, ad: 'Presión pericárdica (mmHg)', adimlar: [-4, 0, 4, 10, 20, 30] },
    secenek: { id: 'h', ad: 'Velocidad de acumulación', liste: (R().birikim || [['Brusca'], ['Muy lenta']]).map(([ad], i) => ({ d: i ? 'yavas' : 'ani', ad })) },
    param: [{ id: 'v', ad: 'Volumen acumulado', min: 0, max: 1200, adim: 10, deger: 150, birim: 'mL' }],
    egriler: [
      { f: (x) => pAni(x), renk: 'crit', ad: 'brusca', adYer: 0.95, w: 3.2 },
      { f: (x) => pYavas(x), renk: 'basic', ad: 'muy lenta', adYer: 0.8, w: 3.2 },
    ],
    bolgeler: () => [{ x1: 100, x2: 200, ad: '100–200', renk: 'crit-soft' }],
    ek: (S, p, X, Y) => {
      let s = `<rect x="${yuvar(X(0))}" y="${yuvar(Y(4))}" width="${yuvar(X(1200) - X(0))}" height="${yuvar(Y(-4) - Y(4))}" style="fill:${S.renk('ok-soft')};opacity:.55"/>`;
      s += S.t(X(1190), Y(-4) - 5, 'normal: −4…+4 al respirar', { a: 'end', c: 'k', renk: 'ok' });
      /* iç şema: kese, sıvı ve kalp */
      const pp = p.h === 'ani' ? pAni(p.v) : pYavas(p.v), bas = Number.isFinite(pp) ? pp : 31;
      const c = sinir((bas - 4) / 18, 0, 1), cx = X(860), cy = Y(21), R0 = Math.min(64, (X(1180) - X(560)) / 2.4);
      const sac = R0 * (p.h === 'yavas' ? 1 + 0.35 * Math.min(1, p.v / 1000) : 1 + 0.12 * Math.min(1, p.v / 200));
      const kalpR = R0 * 0.78;
      s += `<circle cx="${yuvar(cx)}" cy="${yuvar(cy)}" r="${yuvar(sac)}" style="fill:${S.renk('warn-soft')};stroke:${S.renk('ink')};stroke-width:2.2"/>`;
      s += `<ellipse cx="${yuvar(cx - kalpR * 0.38)}" cy="${yuvar(cy)}" rx="${yuvar(kalpR * 0.55 * (1 - 0.65 * c))}" ry="${yuvar(kalpR * 0.82)}" style="fill:${S.renk('basic')};fill-opacity:.45;stroke:${S.renk('crit')};stroke-width:3;stroke-opacity:.6"/>`;
      s += `<circle cx="${yuvar(cx + kalpR * 0.18)}" cy="${yuvar(cy)}" r="${yuvar(kalpR * 0.62)}" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:2"/>`;
      s += `<circle cx="${yuvar(cx + kalpR * 0.18)}" cy="${yuvar(cy)}" r="${yuvar(kalpR * 0.38 * (1 - 0.25 * c))}" style="fill:${S.renk('crit')};opacity:.45"/>`;
      s += S.t(cx, cy - sac - 8, c > 0.5 ? 'colapso de AD y VD' : 'pericardio + líquido', { a: 'middle', c: 'k b', renk: c > 0.5 ? 'crit' : 'ink' });
      return s;
    },
    noktalar: (p) => { const y = p.h === 'ani' ? pAni(p.v) : pYavas(p.v); return Number.isFinite(y) ? [{ x: p.v, y, renk: p.h === 'ani' ? 'crit' : 'basic' }] : []; },
    okuma: (p) => {
      const sat = (R().birikim || [])[p.h === 'ani' ? 0 : 1];
      const y = p.h === 'ani' ? pAni(p.v) : pYavas(p.v);
      const deger = Number.isFinite(y) ? `En el esquema, para ${p.v} mL la presión pericárdica es ≈ ${Math.round(y)} mmHg.` : `En el esquema, con una acumulación brusca de ${p.v} mL la presión supera el rango mostrado.`;
      return `${deger} ${sat ? sat[2] : ''} A medida que la presión pericárdica se acerca a la presión intracavitaria, disminuyen la presión transmural diastólica y el llenado, y las aurículas de pared fina y el ventrículo derecho se afectan antes. [[K7 s. 881–882]]`;
    },
  });

  /* ---------- 8) Tamponadda drenaj ve anestezi kararı (gerçek dallanma) ---------- */
  VIZ.kl04e_drenaj = (el) => SEKIL.adim(el, {
    baslik: 'Vía de drenaje y anestesia en el taponamiento', vb: [600, 330], vbDar: [360, 360], oto: false,
    ortak: (S, i) => {
      const x = S.w / 2, sol = x - (S.dar ? 92 : 150), sag = 2 * x - sol;
      const yw = S.dar ? 84 : 96;
      const karar = (cx, y, yazi, on) => P(S, `M${cx} ${y - 34}l${yw} 34 ${-yw} 34 ${-yw} -34Z`, { dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'muted', w: 1.8 }) + S.t(cx, y - 4, yazi, { a: 'middle', c: 'k b', lh: 15 });
      const kenar = (pts, on) => S.ok(pts, { renk: on ? 'accent' : 'muted', w: on ? 3 : 1.5 });
      const eylem = (cx, y, yazi, on, renk) => S.kutu(cx - (S.dar ? 86 : 92), y, S.dar ? 172 : 184, 48, { yazi, yc: 'k b', renk: on ? renk : 'line', dolgu: on ? renk + '-soft' : 'paper', lh: 15 });
      return karar(x, 42, ['¿Posoperatorio,', 'intubado, en colapso?'], true) +
        kenar([ [x - yw, 42], [sol, 42], [sol, 98] ], i === 0) + kenar([ [x + yw, 42], [sag, 42], [sag, 120] ], i !== 0) +
        S.t(sol + 6, 84, 'Sí', { c: 'k' }) + S.t(sag - 6, 84, 'No', { a: 'end', c: 'k' }) +
        eylem(sol, 100, ['Reabrir el tórax', 'de inmediato en la UCI'], i === 0, 'crit') +
        karar(sag, 156, ['¿Basta un drenaje', 'simple con aguja?'], i !== 0) +
        kenar([ [sag, 190], [sag, 246] ], i === 1) + kenar([ [sag - yw, 156], [sol, 156], [sol, 246] ], i === 2) +
        S.t(sag + 6, 226, 'Sí', { c: 'k' }) + S.t(sol + 6, 226, 'No', { c: 'k' }) +
        eylem(sag, 248, ['Subxifoideo / pericardio-', 'centesis: anestesia local'], i === 1, 'ok') +
        eylem(sol, 248, ['Toracotomía / esternotomía:', 'anestesia general + TET'], i === 2, 'warn') +
        (i === 2 ? S.t(sol, 316, 'adrenalina lista · ketamina', { a: 'middle', c: 'k', renk: 'warn' }) : '') +
        (i === 1 ? S.t(sag, 316, 'Drenar incluso poco líquido mejora el GC', { a: 'middle', c: 'k', renk: 'ok' }) : '');
    },
    adimlar: (R().drenaj || []).map(([ad, , metin]) => ({ ad, metin })),
  });

  /* ---------- 9) Santral venöz basınç trasesi ---------- */
  const gauss = (x, m, s) => Math.exp(-((x - m) * (x - m)) / (2 * s * s));
  const svb = (ph, k) => 5 * gauss(ph, 0.12, 0.04) + 2.6 * gauss(ph, 0.26, 0.022) - (k ? 4.5 : 6) * gauss(ph, 0.39, 0.055) +
    4.6 * gauss(ph, 0.58, 0.05) - (k ? 8.5 * gauss(ph, 0.69, 0.028) - 2.2 * gauss(ph, 0.82, 0.08) : 0.6 * gauss(ph, 0.76, 0.08));
  const ekg = (ph) => 6 * gauss(ph, 0.05, 0.018) - 4 * gauss(ph, 0.175, 0.006) + 30 * gauss(ph, 0.19, 0.007) - 9 * gauss(ph, 0.205, 0.006) + 9 * gauss(ph, 0.43, 0.04);
  VIZ.kl04e_trase = (el) => SEKIL.sahne(el, {
    baslik: 'Descensos «x» e «y» en la presión venosa central', vb: [640, 300], vbDar: [360, 310], hareket: true,
    secenek: { id: 'k', ad: 'Cuadro', liste: (R().trase || [['Taponamiento'], ['Constricción']]).map(([ad], i) => ({ d: String(i), ad })) },
    ciz: (S, t, p) => {
      const k = +p.k, x0 = S.dar ? 14 : 40, x1 = S.w - 14, W = x1 - x0, beats = S.dar ? 1.5 : 2.2;
      const X = (u) => x0 + u * W, ph = (u) => (u * beats + 0.97) % 1;
      const ekgY = (u) => 74 - ekg(ph(u)) * 1.3, svbY = (u) => 186 - svb(ph(u), k) * 9.5;
      const e = [], v = [];
      for (let j = 0; j <= 600; j++) { const u = j / 600; e.push([X(u), ekgY(u)]); v.push([X(u), svbY(u)]); }
      let s = S.t(x0, 22, 'ECG', { c: 'k b', renk: 'muted' }) + S.cizgi(e, { renk: 'ok', w: 1.8 });
      s += S.t(x0, 100, 'Presión venosa central (alta)', { c: 'k b' });
      s += S.cizgi([ [x0, 186], [x1, 186] ], { renk: 'line', w: 1, kesik: true });
      s += S.cizgi(v, { renk: k ? 'warn' : 'crit', w: 3.2 });
      /* dalga etiketleri ilk atımda */
      const uOf = (phase) => ((phase - 0.97 + 1) % 1) / beats;
      const et = (phase, ad, ust, renk) => { const u = uOf(phase); return S.t(X(u), svbY(u) + (ust ? -12 : 20), ad, { a: 'middle', c: 'b', renk: renk || 'ink' }); };
      s += et(0.12, 'a', 1) + et(0.26, 'c', 1) + et(0.39, 'x', 0, 'basic') + et(0.58, 'v', 1);
      s += k ? et(0.69, 'y', 0, 'warn') : S.t(X(uOf(0.74)), svbY(uOf(0.74)) - 14, 'sin «y»', { a: 'middle', c: 'b', renk: 'crit' });
      /* süpürme imleci */
      const u = (t * 0.18) % 1;
      s += S.cizgi([ [X(u), 34], [X(u), 258] ], { renk: 'accent', w: 1.2, soluk: true }) + S.daire(X(u), svbY(u), 5, { dolgu: 'accent', renk: 'paper', w: 1.5 });
      s += S.t(x1, 292, 'Tiempo →', { a: 'end', c: 'k m' });
      s += S.t(x0, 292, k ? 'Kussmaul: la presión no baja en la inspiración' : 'Pulso paradójico > 10 mmHg', { c: 'k', renk: k ? 'warn' : 'crit' });
      return s;
    },
    metin: (p) => {
      const sat = (R().trase || [])[+p.k];
      const ek = +p.k
        ? ' Como el retorno venoso no aumenta en la inspiración, el pulso paradójico es raro, y la presión venosa no desciende o sube (signo de Kussmaul). [[K7 s. 884]]'
        : ' El pulso paradójico marcado es un descenso de la presión sistólica de más de 10 mmHg en la inspiración. [[K7 s. 882]]';
      return (sat ? sat[2] : '') + ek;
    },
  });

  /* ---------- Resimler (SEKIL.cizim) ---------- */
  function resim(el, dosya, baslik, boy, giris, noktalar) {
    return SEKIL.cizim(el, { baslik, giris, gorunumler: [{ ad: baslik, resim: dosya, en: 1024, boy, noktalar: noktalar.map(([x, y, ad, metin]) => ({ x, y, ad, metin })) }] });
  }
  VIZ.kl04e_greft_res = (el) => resim(el, '../img/klinik/04e-nakil-kaflar.webp', 'Estructuras que quedan en el receptor', 683,
    'Localice las paredes auriculares conservadas y los orificios vasculares tras extraer el corazón del receptor. [[K7 s. 877]]', [
      [547, 393, 'Manguito de la AI', 'La primera anastomosis se hace entre la aurícula izquierda del donante y la pared posterior de la aurícula izquierda del receptor. [[K7 s. 877]]'],
      [667, 347, 'Orificio de vena pulmonar', 'Los orificios de las venas pulmonares quedan en la pared posterior conservada de la aurícula izquierda. [[K7 s. 877]]'],
      [261, 379, 'Manguito de la AD', 'Después de la aurícula izquierda se hace la anastomosis de la aurícula derecha. [[K7 s. 877]]'],
      [244, 174, 'Vena cava superior y su cánula', 'Para la CEC se canulan por separado las venas cavas superior e inferior. [[K7 s. 877]]'],
      [230, 565, 'Vena cava inferior y su cánula', 'El orificio de la vena cava inferior queda en la pared posterior conservada de la aurícula derecha. [[K7 s. 877]]'],
      [459, 199, 'Muñón aórtico', 'Tras suturar las aurículas, se realiza primero la anastomosis terminoterminal de la aorta. [[K7 s. 877]]'],
      [481, 136, 'Pinza aórtica', 'Se administra metilprednisolona antes de abrir la pinza. [[K7 s. 878]]'],
      [434, 65, 'Cánula aórtica', 'La CEC se inicia tras canular la aorta y ambas venas cavas. [[K7 s. 877]]'],
      [611, 198, 'Muñón de la arteria pulmonar', 'La anastomosis terminoterminal de la arteria pulmonar se realiza después de la aórtica. [[K7 s. 877]]'],
    ]);
  VIZ.kl04e_lvad = (el) => resim(el, '../img/klinik/04e-lvad.webp', 'Dispositivo de asistencia ventricular izquierda', 952,
    'Empiece por el ventrículo izquierdo y encuentre el camino que sigue hasta la aorta la sangre que sale de la bomba. [[K7 s. 878–879]]', [
      [707, 780, 'Entrada ventricular', 'El dispositivo toma la sangre del ventrículo izquierdo; si el llenado es insuficiente, el flujo de la bomba disminuye. [[K7 s. 878–879]]'],
      [663, 867, 'Bomba de flujo continuo', 'En el tipo de soporte mostrado, la sangre se bombea con flujo no pulsátil. [[K7 s. 878]]'],
      [268, 490, 'Línea hacia la aorta', 'Por este camino se lleva a la aorta la sangre tomada del ventrículo izquierdo. [[K7 s. 878–879]]'],
      [448, 222, 'Aorta ascendente', 'El dispositivo de asistencia ventricular izquierda entrega la sangre a la circulación sistémica a través de la aorta. [[K7 s. 878–879]]'],
      [560, 285, 'Arteria pulmonar', 'Para que la bomba se llene, el ventrículo derecho debe vencer la resistencia pulmonar y enviar por este camino suficiente sangre al corazón izquierdo. [[K7 s. 879]]'],
    ]);
  VIZ.kl04e_subksifoid = (el) => resim(el, '../img/klinik/04e-subksifoid.webp', 'Anatomía de superficie del drenaje pericárdico', 683,
    'Distinga la región subxifoidea descrita para el drenaje simple de las vías que exigen biopsia o pericardiectomía. [[K7 s. 883]]', [
      [517, 327, 'Esternón', 'Cuando junto con el drenaje se necesita biopsia o pericardiectomía, puede usarse la esternotomía media. [[K7 s. 883]]'],
      [516, 432, 'Apófisis xifoides', 'El drenaje simple con aguja se hace justo por debajo de la xifoides, por vía subxifoidea. [[K7 s. 883]]'],
      [518, 487, 'Región subxifoidea', 'Desde esta región, bajo la xifoides, el drenaje simple puede hacerse con anestesia local. [[K7 s. 883]]'],
      [640, 372, 'Pared torácica anterior izquierda', 'El drenaje y la biopsia también pueden hacerse mediante toracotomía anterior izquierda; en el paciente despierto, esta vía exige anestesia general e intubación. [[K7 s. 883]]'],
    ]);
  VIZ.kl04e_mikroaksiyel = (el) => resim(el, '../img/klinik/04e-mikroaksiyel.webp', 'Bomba de sangre microaxial percutánea', 342,
    'Localice los orificios de entrada y de salida e indique a qué lado de la válvula aórtica funciona cada uno. [[K7 s. 879–880]]', [
      [211, 182, 'Entrada de sangre del VI', 'La parte de entrada de la bomba percutánea toma la sangre del ventrículo izquierdo. [[K7 s. 879–880]]'],
      [450, 182, 'Cánula que cruza la válvula aórtica', 'La cánula atraviesa la válvula aórtica, de modo que la entrada queda en el ventrículo y la salida en la aorta. [[K7 s. 879–880]]'],
      [765, 182, 'Salida aórtica de sangre', 'La bomba entrega la sangre más allá de la válvula aórtica y apoya temporalmente la función del ventrículo izquierdo. [[K7 s. 879–880]]'],
    ]);
})();
