(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl05c_pe_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'De la vena profunda a la arteria pulmonar',
    giris: 'Siga el posible trayecto de un émbolo en dos vistas a distinta escala. [[K7 s. 1004–1005]]',
    gorunumler: [{ ad: 'De la vena profunda a la arteria pulmonar', resim: '../img/klinik/05c-pe-kaynak.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 628, y: 1180, ad: 'Trombo en la vena femoral', metin: 'El trombo se sitúa en una vena profunda del muslo izquierdo. [[K7 s. 1004–1005]]' },
        { x: 450, y: 754, ad: 'Vena cava inferior', metin: 'Las venas ilíacas se unen para formar este vaso. [[K7 s. 1004–1005]]' },
        { x: 342, y: 408, ad: 'Aurícula derecha', metin: 'Aquí llega la sangre venosa procedente de la parte inferior del cuerpo. [[K7 s. 1004–1005]]' },
        { x: 474, y: 535, ad: 'Ventrículo derecho', metin: 'La obstrucción vascular pulmonar aumenta la poscarga del ventrículo derecho. [[K7 s. 1004–1005]]' },
        { x: 556, y: 267, ad: 'Émbolo en silla de montar', metin: 'El coágulo se sitúa sobre la bifurcación de la arteria pulmonar. [[K7 s. 1004–1005]]' },
        { x: 934, y: 586, ad: 'Zona periférica en cuña', metin: 'La zona oscura representa un posible infarto pulmonar. [[K7 s. 1004–1005]]' }
      ]
    }]
  });

  VIZ.kl05c_lap_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Equipo de laparoscopia',
    giris: 'Empiece por la vía aérea y observe la línea de insuflación y la inclinación de la mesa. [[K7 s. 1010–1011]]',
    gorunumler: [{ ad: 'Equipo de laparoscopia', resim: '../img/klinik/05c-laparoskopi.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 148, y: 306, ad: 'Tubo traqueal y circuito', metin: 'El tubo oral se conecta al circuito respiratorio. [[K7 s. 1010–1011]]' },
        { x: 84, y: 298, ad: 'Sonda nasogástrica', metin: 'Distinga la línea nasal fina del circuito respiratorio. [[K7 s. 1010–1011]]' },
        { x: 424, y: 172, ad: 'Laparoscopio', metin: 'La óptica entra por el puerto central. [[K7 s. 1010–1011]]' },
        { x: 358, y: 190, ad: 'Trocar auxiliar', metin: 'Otros puertos permiten introducir instrumentos. [[K7 s. 1010–1011]]' },
        { x: 586, y: 296, ad: 'Línea de insuflación', metin: 'El tubo fino conecta el puerto al insuflador. [[K7 s. 1010–1011]]' },
        { x: 884, y: 314, ad: 'Insuflador', metin: 'El equipo regula el flujo y la presión del gas. [[K7 s. 1010–1011]]' },
        { x: 676, y: 272, ad: 'Inclinación cefálica hacia abajo', metin: 'La cabeza queda por debajo de los pies. [[K7 s. 1010–1011]]' }
      ]
    }]
  });

  VIZ.kl05c_olgu_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Posición en el caso de embolia de CO₂',
    giris: 'Observe el decúbito lateral izquierdo con la cabeza baja en este caso. La inclinación es esquemática. [[K7 s. 1013]]',
    gorunumler: [{ ad: 'Posición en el caso de embolia de CO₂', resim: '../img/klinik/05c-co2-emboli-pozisyon.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 420, y: 400, ad: 'Decúbito lateral izquierdo', metin: 'El lado izquierdo se apoya en la mesa y el hombro derecho queda arriba. [[K7 s. 1013]]' },
        { x: 470, y: 304, ad: 'Pared abdominal', metin: 'En este caso se ha detenido la insuflación y se ha evacuado el neumoperitoneo. [[K7 s. 1013]]' },
        { x: 298, y: 382, ad: 'Línea del catéter venoso', metin: 'La jeringa representa un intento de aspiración a través de un catéter ya colocado. [[K7 s. 1013]]' },
        { x: 194, y: 422, ad: 'Circuito respiratorio', metin: 'El tubo traqueal se conecta al circuito a la altura de la boca. [[K7 s. 1013]]' },
        { x: 726, y: 294, ad: 'Inclinación de la mesa', metin: 'En la figura, el extremo de la cabeza está abajo a la izquierda. [[K7 s. 1013]]' }
      ]
    }]
  });

  const RM = window.VIZ_YARDIM.RM;
  const PI = Math.PI;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const n1 = (v) => (+v).toFixed(1);
  const ara = (a, c, u) => [a[0] + (c[0] - a[0]) * u, a[1] + (c[1] - a[1]) * u];
  const aci = (a, c) => Math.atan2(c[1] - a[1], c[0] - a[0]) * 180 / PI;

  /* ---------- ortak çizim parçaları ---------- */
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:' + o.kesik : ''}"/>`;
  const halka = (S, x, y, r, o = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" style="fill:${S.renk(o.dolgu || 'paper')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w ?? 1.4};opacity:${o.op ?? 1}${o.kesik ? ';stroke-dasharray:3 3' : ''}"/>`;
  const elips = (S, x, y, rx, ry, o = {}) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}"${o.r ? ` transform="rotate(${o.r} ${n1(x)} ${n1(y)})"` : ''} style="fill:${S.renk(o.dolgu || 'paper')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.4};opacity:${o.op ?? 1}"/>`;
  /* damar / hava yolu: dış duvar + iç lümen */
  function damar(S, pts, w, o = {}) {
    const d = S.d(pts), op = o.op ?? 1;
    return `<path d="${d}" style="fill:none;stroke:${S.renk(o.duvar || 'basic')};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round;opacity:${op}"/>`
      + `<path d="${d}" style="fill:none;stroke:${S.renk(o.lumen || 'basic-soft')};stroke-width:${Math.max(1, w - 3.4)};stroke-linecap:round;stroke-linejoin:round;opacity:${op}"/>`;
  }
  /* düzensiz kenarlı trombüs */
  function pihti(S, x, y, ang, L, W) {
    const h = L / 2;
    return `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(ang)})">`
      + `<path d="M${n1(-h)} 0C${n1(-h)} ${n1(-W)} ${n1(-h / 3)} ${n1(-W * 1.15)} 0 ${n1(-W * 0.8)}C${n1(h / 2)} ${n1(-W * 1.2)} ${n1(h)} ${n1(-W * 0.6)} ${n1(h)} 0C${n1(h)} ${n1(W * 0.7)} ${n1(h / 2.5)} ${n1(W * 1.15)} 0 ${n1(W * 0.85)}C${n1(-h / 2)} ${n1(W * 1.15)} ${n1(-h)} ${n1(W)} ${n1(-h)} 0Z" style="fill:${S.renk('crit')};stroke:${S.renk('paper')};stroke-width:1.2"/>`
      + `<circle cx="${n1(-h / 3)}" cy="${n1(-W * 0.2)}" r="${n1(W * 0.26)}" style="fill:${S.renk('crit-soft')};opacity:.7"/>`
      + `<circle cx="${n1(h / 3)}" cy="${n1(W * 0.25)}" r="${n1(W * 0.2)}" style="fill:${S.renk('crit-soft')};opacity:.7"/></g>`;
  }
  /* kadranlı basınç göstergesi (v 0..1) */
  function kadran(S, cx, cy, r, v, baslik) {
    const pt = (a, rr) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
    const yay = (u0, u1, col) => { const a = pt(PI + u0 * PI, r), c = pt(PI + u1 * PI, r); return P(S, `M${n1(a[0])} ${n1(a[1])}A${r} ${r} 0 0 1 ${n1(c[0])} ${n1(c[1])}`, { renk: col, w: 11 }); };
    let s = yay(0, 0.42, 'ok-soft') + yay(0.42, 0.68, 'warn-soft') + yay(0.68, 1, 'crit-soft');
    for (let i = 0; i <= 10; i++) { const a = PI + i / 10 * PI; s += S.cizgi([pt(a, r - 8), pt(a, r - (i % 5 ? 13 : 18))], { renk: 'muted', w: 1.2 }); }
    s += S.cizgi([ [cx, cy], pt(PI + cl(v) * PI, r - 16) ], { renk: 'ink', w: 3 }) + halka(S, cx, cy, 5, { dolgu: 'ink', renk: 'ink' });
    return s + S.t(cx, cy - r - 12, baslik, { a: 'middle', c: 'b k' });
  }
  /* kısa eksen kalp kesiti: RV hilal + LV halka; yuk 0..1 (RV genişler, septum düzleşir), nb 0..1 sistol */
  function kisaEksen(S, cx, cy, sc, yuk, nb, etiket) {
    const R1 = 56 * sc, duvar = 18 * sc, R0 = 38 * sc * (1 - 0.1 * nb), flat = cl((yuk - 0.45) / 0.55);
    const dIn = R0 * (1 - 0.6 * flat), dOut = dIn + duvar;
    const nok = (R, d, a) => [Math.max(cx + R * Math.cos(a), cx - d), cy + R * Math.sin(a)];
    const kont = (R, d) => { const p = []; for (let i = 0; i < 48; i++) p.push(nok(R, d, i / 48 * 2 * PI)); return S.d(p) + 'Z'; };
    const a2 = PI / 2 + 0.39, a1 = 1.5 * PI - 0.39, J2 = nok(R1, dOut, a2), J1 = nok(R1, dOut, a1);
    const kx = cx - R1 - (30 + 40 * yuk) * sc;
    const sol = []; for (let i = 0; i <= 20; i++) sol.push(nok(R1, dOut, a2 + (a1 - a2) * i / 20));
    const egri = `M${n1(J1[0])} ${n1(J1[1])}Q${n1(kx)} ${n1(cy)} ${n1(J2[0])} ${n1(J2[1])}`;
    let s = P(S, egri + 'L' + S.d(sol).slice(1) + 'Z', { dolgu: 'basic-soft' });
    s += P(S, egri, { renk: 'crit', w: (4 + 6 * yuk) * sc, op: 0.8 });
    s += P(S, kont(R1, dOut), { dolgu: 'crit-soft', renk: 'crit', w: 1.3 });
    s += P(S, kont(R0, dIn), { dolgu: 'basic-soft', renk: 'crit', w: 0.9 });
    if (etiket) {
      const rvx = ((J1[0] + kx) / 2 + cx - Math.min(R1, dOut)) / 2;
      s += S.t(rvx, cy + 5, 'VD', { a: 'middle', c: 'b' }) + S.t(cx + R0 * 0.15, cy + 5, 'VI', { a: 'middle', c: 'b' });
    }
    return s;
  }

  /* ---------- 1) Pulmoner emboli: arter ağacı, ölü boşluk, PVR ve RV ---------- */
  const PE_UY = [35, 73, 111, 149, 191, 229, 267, 305];
  const PE_TR = [ [66, 170], [118, 170] ];
  const PE_LOB = [ [168, 92], [168, 248] ];
  const PE_SEG = [ [222, 54], [222, 130], [222, 210], [222, 286] ];
  const PE_UX = 284, PE_BX = 340;
  const peYol = (i) => [PE_TR[0], PE_TR[1], PE_LOB[i >> 2], PE_SEG[i >> 1], [PE_UX, PE_UY[i]]];
  function peDurum(k) {
    const b = PE_UY.map((y, i) => i < k), ph = [];
    for (let l = 0; l < 2; l++) {
      if (b[4 * l] && b[4 * l + 1] && b[4 * l + 2] && b[4 * l + 3]) { ph.push({ tip: 'lob', i: l }); continue; }
      for (let s = 2 * l; s < 2 * l + 2; s++) {
        if (b[2 * s] && b[2 * s + 1]) ph.push({ tip: 'seg', i: s });
        else [2 * s, 2 * s + 1].forEach((u) => { if (b[u]) ph.push({ tip: 'term', i: u }); });
      }
    }
    const daral = k > 0 ? [7].concat(k >= 2 && !b[5] ? [5] : []) : [];
    return { b, ph, daral };
  }
  function pePihtiYer(q) {
    if (q.tip === 'lob') { const a = PE_TR[1], c = PE_LOB[q.i]; return { p: ara(a, c, 0.55), r: aci(a, c), L: 30, W: 9.5 }; }
    if (q.tip === 'seg') { const a = PE_LOB[q.i >> 1], c = PE_SEG[q.i]; return { p: ara(a, c, 0.55), r: aci(a, c), L: 22, W: 7 }; }
    const a = PE_SEG[q.i >> 1], c = [PE_UX, PE_UY[q.i]]; return { p: ara(a, c, 0.45), r: aci(a, c), L: 15, W: 5 };
  }
  const PE_DURUM = {
    ok: { dolgu: 'ok-soft', renk: 'ok', ad: 'V̇/Q̇ normal' },
    olu: { dolgu: 'paper', renk: 'warn', ad: 'Espacio muerto', kesik: true },
    dusuk: { dolgu: 'clin-soft', renk: 'clin', ad: 'V̇/Q̇ bajo' }
  };
  function alveol(S, x, y, d) {
    const st = PE_DURUM[d];
    return [ [-3, -6, 8.5], [7, -3, 7.5], [3, 7, 8], [-7, 5, 6.5] ].map(([dx, dy, r]) => halka(S, x + dx, y + dy, r, { dolgu: st.dolgu, renk: st.renk, w: 1.4, kesik: st.kesik })).join('');
  }
  function peAgac(S, t, p, D, etiket) {
    const { b, ph, daral } = D, k = p.k;
    const lobT = [0, 1].map((l) => ph.some((q) => q.tip === 'lob' && q.i === l));
    const SOL = { op: 0.35, lumen: 'paper' };
    let s = '';
    /* hava yolları */
    s += damar(S, [ [PE_BX, 10], [PE_BX, PE_UY[7]] ], 11, { duvar: 'muted', lumen: 'paper' });
    PE_UY.forEach((y, i) => {
      const nar = daral.includes(i);
      s += damar(S, [ [PE_BX, y], [PE_UX + 24, y] ], nar ? 4.4 : 7.5, { duvar: nar ? 'clin' : 'muted', lumen: 'paper' });
      s += S.akis([ [PE_BX, 10], [PE_BX, y], [PE_UX + 22, y] ], t + i * 0.37, { renk: 'muted', n: 1, hiz: nar ? 0.08 : 0.22, r: 2 });
    });
    /* sağ ventrikül çıkış yolu */
    const dil = p.ph ? 6 : 0;
    s += P(S, `M16 118Q${4 - dil} 172 18 230Q48 236 62 186L68 184L68 156L62 154Q48 112 16 118Z`, { dolgu: 'crit-soft', renk: 'crit', w: 2 + dil / 2 });
    s += S.t(36, 178, 'VD', { a: 'middle', c: 'b' });
    /* pulmoner arter ağacı */
    s += damar(S, PE_TR, 22);
    [0, 1].forEach((l) => { s += damar(S, [PE_TR[1], PE_LOB[l]], 16); });
    [0, 1, 2, 3].forEach((g) => { s += damar(S, [PE_LOB[g >> 1], PE_SEG[g]], 11, lobT[g >> 1] ? SOL : {}); });
    PE_UY.forEach((y, i) => { s += damar(S, [PE_SEG[i >> 1], [PE_UX, y]], 7, b[i] ? SOL : {}); });
    const hz = 0.16 * 8 / (8 - k);
    PE_UY.forEach((y, i) => { if (!b[i]) s += S.akis(peYol(i), t + i * 0.21, { renk: 'accent', n: 2, hiz: hz, r: 2.6 }); });
    /* alveol birimleri */
    PE_UY.forEach((y, i) => { s += alveol(S, PE_UX + 14, y, b[i] ? 'olu' : daral.includes(i) ? 'dusuk' : 'ok'); });
    /* trombüsler */
    ph.forEach((q, j) => {
      const c = pePihtiYer(q);
      s += pihti(S, c.p[0], c.p[1], c.r, c.L, c.W);
      if (j === 0) s += S.t(c.p[0] - 6, c.p[1] - c.W - 9, 'Émbolo', { a: 'middle', c: 'b k', renk: 'crit' });
    });
    s += S.t(92, 152, 'AP', { a: 'middle', c: 'b k' });
    if (etiket) {
      s += S.t(PE_BX + 10, 18, 'Bronquio', { c: 'k m' });
      const ilk = (f) => PE_UY.findIndex((y, i) => f(i));
      const io = ilk((i) => b[i]), id = ilk((i) => daral.includes(i)), ik = ilk((i) => !b[i] && !daral.includes(i));
      if (io >= 0) s += S.t(PE_BX + 10, PE_UY[io] + 5, 'Espacio muerto', { c: 'b k', renk: 'warn' });
      if (ik >= 0) s += S.t(PE_BX + 10, PE_UY[ik] + 5, 'V̇/Q̇ normal', { c: 'b k', renk: 'ok' });
      if (id >= 0) s += S.t(PE_BX + 10, PE_UY[id] + 5, 'V̇/Q̇ bajo', { c: 'b k', renk: 'clin' });
    }
    return s;
  }
  function peCiz(S, t, p) {
    const dar = S.dar, k = p.k, esik = p.z === 'sag' ? 5 : 2, ph = k >= esik;
    const D = peDurum(k), q = { k, ph };
    const v = ph ? 0.5 + 0.12 * (k - esik) : 0.1 + 0.05 * k;
    const yuk = ph ? cl(0.55 + 0.15 * (k - esik)) : 0.07 * k;
    const nb = RM ? 0 : Math.max(0, Math.sin(t * 2 * PI * 1.1));
    const etk = ph ? 'HP persistente' : k ? 'RVP ↑' : 'Normal';
    let s = '';
    if (!dar) {
      s += peAgac(S, t, q, D, true);
      s += kadran(S, 535, 102, 64, v, 'PAP · poscarga del VD');
      s += S.t(535, 128, etk, { a: 'middle', c: 'b k', renk: ph ? 'crit' : 'ink' });
      s += kisaEksen(S, 535, 222, 0.62, yuk, nb, true);
      s += S.t(535, 300, ph ? ['Poscarga del VD ↑ →', 'fallo agudo del VD, colapso'] : [`Oclusión: ${String(k * 12.5).replace('.', ',')}%`], { a: 'middle', c: 'b k', renk: ph ? 'crit' : 'ink' });
    } else {
      s += `<g transform="translate(4 0) scale(0.97)">${peAgac(S, t, q, D, false)}</g>`;
      s += kadran(S, 100, 418, 58, v, 'PAP');
      s += S.t(100, 446, etk, { a: 'middle', c: 'b k', renk: ph ? 'crit' : 'ink' });
      s += kisaEksen(S, 285, 400, 0.5, yuk, nb, false);
      s += S.t(285, 456, ph ? 'Carga del VD ↑' : `${String(k * 12.5).replace('.', ',')}% ocluido`, { a: 'middle', c: 'b k', renk: ph ? 'crit' : 'ink' });
      ['ok', 'olu', 'dusuk'].forEach((d, j) => {
        const y = 490 + j * 30, st = PE_DURUM[d];
        s += halka(S, 26, y - 5, 9, { dolgu: st.dolgu, renk: st.renk, kesik: st.kesik });
        s += S.t(44, y, st.ad + (d === 'olu' ? ': ventilado, no perfundido' : d === 'dusuk' ? ': broncoconstricción' : ''), { c: 'k' });
      });
    }
    return s;
  }
  function peMetin(p) {
    const k = p.k, sag = p.z === 'sag', esik = sag ? 5 : 2, yz = String(k * 12.5).replace('.', ',');
    if (!k) return 'Sin oclusión, cada unidad alveolar está ventilada y perfundida. Ocluya con el control deslizante las ramas arteriales. [[K7 s. 1004]]';
    let m = `El ${yz}% de la circulación pulmonar está ocluido. Las unidades ventiladas pero no perfundidas aumentan el espacio muerto; la reducción del área de sección y la vasoconstricción refleja y humoral elevan la RVP. La broncoconstricción refleja añade zonas de V̇/Q̇ bajo; el resultado neto es más hipoxemia que aumento de la PaCO₂. [[K7 s. 1004]] `;
    if (k >= esik) m += sag
      ? 'Cuando se ocluye más del 50% de la circulación en una persona previamente sana (embolia masiva), aparece hipertensión pulmonar persistente; la poscarga sostenida del VD puede provocar insuficiencia aguda del VD y colapso hemodinámico. [[K7 s. 1005]] '
      : 'En quien ya tiene enfermedad cardiaca o pulmonar, oclusiones menores también pueden causar hipertensión pulmonar aguda; la poscarga sostenida del VD puede provocar insuficiencia aguda del VD. [[K7 s. 1005]] ';
    else if (sag) m += 'En una persona previamente sana, para que aparezca hipertensión pulmonar persistente debe ocluirse más del 50% de la circulación. [[K7 s. 1005]] ';
    return m + 'La zona afectada pierde su surfactante en horas y puede desarrollar atelectasia en 24–48 h; si la circulación colateral bronquial es insuficiente, se produce infarto (<10%). [[K7 s. 1004–1005]]';
  }
  VIZ.kl05c_pe = (el) => SEKIL.sahne(el, {
    baslik: 'Oclusión embólica: espacio muerto, RVP y ventrículo derecho',
    vb: [640, 330], vbDar: [380, 580], hareket: true, sure: 20,
    secenek: { id: 'z', ad: 'Perfil', liste: [{ d: 'sag', ad: 'Previamente sano' }, { d: 'has', ad: 'Con enfermedad cardiaca/pulmonar' }] },
    param: [{ id: 'k', ad: 'Ramas arteriales ocluidas (de 8 en total, 4 = 50%)', min: 0, max: 7, adim: 1, deger: 3 }],
    ciz: peCiz,
    metin: peMetin
  });

  /* ---------- 2) Pulmoner hipertansiyon: kısa eksen + dört boşluk ---------- */
  const PH_NED = {
    lv: ['Insuficiencia del ventrículo izquierdo', 'La insuficiencia del ventrículo izquierdo puede provocar hipertensión pulmonar secundaria; a medida que el ventrículo derecho se dilata e hipertrofia, el llenado del ventrículo izquierdo se deteriora aún más. [[K7 s. 1008]]'],
    ms: ['Estenosis mitral', 'La estenosis mitral puede causar hipertensión pulmonar; la hipertrofia del VD y el aplanamiento del tabique que siguen limitan el llenado del ventrículo izquierdo. [[K7 s. 1008]]'],
    kte: ['Tromboembolia crónica', 'La resolución incompleta de una embolia pulmonar aguda puede dar lugar a hipertensión pulmonar tromboembólica crónica y generar una sobrecarga crónica de presión en el ventrículo derecho. [[K7 s. 1005]][[K7 s. 1008]]'],
    akc: ['Enfermedad pulmonar', 'La enfermedad pulmonar subyacente predispone a la hipertensión pulmonar; además, en quienes ya tienen enfermedad cardiaca o pulmonar, incluso oclusiones embólicas menores pueden causar HP aguda. [[K7 s. 1005]][[K7 s. 1008]]'],
    akut: ['TEP masivo agudo (>50%)', 'En personas previamente sanas, la oclusión de más del 50% de la circulación pulmonar provoca hipertensión pulmonar persistente y colapso hemodinámico por el aumento agudo de la poscarga del ventrículo derecho. [[K7 s. 1005]]']
  };
  const PH_EV = [
    'Etapa 0: la poscarga aún es baja; el ventrículo derecho no está dilatado y el tabique conserva su curvatura normal.',
    'Etapa 1: se desarrollan dilatación e hipertrofia del ventrículo derecho, que provocan insuficiencia tricuspídea. [[K7 s. 1008]]',
    'Etapa 2: el ventrículo derecho dilatado aplana el tabique; este cambio en la geometría del ventrículo derecho deteriora el llenado del ventrículo izquierdo. [[K7 s. 1008]]'
  ];
  const PH_YAZI = [ ['Geometría VD–VI normal'], ['Dilatación + hipertrofia del VD', '→ insuficiencia tricuspídea'], ['El tabique se aplana', '→ llenado del VI alterado'] ];
  function dortBoslik(S, ox, oy, sc, yuk, faz) {
    const e = 22 * yuk, flat = cl((yuk - 0.45) / 0.55), bow = 7 + 30 * flat, sis = faz < 0.4;
    const RA = `M-2 -4L${n1(-70 - e)} -4C${n1(-92 - e)} -30 ${n1(-88 - e)} -108 ${n1(-45 - e * 0.5)} -110C-15 -112 -2 -80 -2 -4Z`;
    const LA = 'M3 -4L103 -4C115 -40 105 -105 60 -107C20 -107 3 -75 3 -4Z';
    const LV = `M0 0L103 0Q117 98 15 138Q${n1(bow)} 69 0 0Z`;
    const RV = `M0 0L${n1(-70 - e)} 0Q${n1(-98 - e * 1.4)} 70 15 138Q${n1(bow)} 69 0 0Z`;
    let s = `<g transform="translate(${ox} ${oy}) scale(${sc})">`;
    s += P(S, RA, { dolgu: 'basic-soft', renk: 'crit-soft', w: 4 }) + P(S, LA, { dolgu: 'basic-soft', renk: 'crit-soft', w: 4 });
    s += P(S, LV, { dolgu: 'basic-soft', renk: 'crit-soft', w: 12 }) + P(S, RV, { dolgu: 'basic-soft', renk: 'crit-soft', w: 5 + 6 * yuk });
    s += P(S, `M0 0Q${n1(bow)} 69 15 138`, { renk: 'crit-soft', w: 13 });
    s += [RA, LA, LV, RV].map((d) => P(S, d, { renk: 'crit', w: 1.1 })).join('');
    const tA = -70 - e, tB = -4, tm = (tA + tB) / 2, gap = yuk > 0.3 ? 4 + 5 * yuk : 0;
    const kap = (A, B, m, g) => sis
      ? S.cizgi([ [A, 0], [m - g, 10] ], { renk: 'ink', w: 2.6 }) + S.cizgi([ [B, 0], [m + g, 10] ], { renk: 'ink', w: 2.6 })
      : S.cizgi([ [A, 0], [A + 10, 42] ], { renk: 'ink', w: 2.6 }) + S.cizgi([ [B, 0], [B - 10, 42] ], { renk: 'ink', w: 2.6 });
    s += kap(tA, tB, tm, gap) + kap(5, 101, 53, 0);
    if (sis && gap) {
      const jf = RM ? 1 : Math.sin(faz / 0.4 * PI), H = 78 * (0.5 + 0.5 * yuk) * jf, w = 0.6 + 0.6 * yuk;
      s += P(S, `M${n1(tm)} 8C${n1(tm - 20 * w)} -20 ${n1(tm - 16 * w)} ${n1(-H)} ${n1(tm - 2)} ${n1(-H - 6)}C${n1(tm + 12 * w)} ${n1(-H)} ${n1(tm + 18 * w)} -20 ${n1(tm)} 8Z`, { dolgu: 'crit', op: 0.5 });
    }
    s += S.t(-50 - e * 0.5, -70, 'AD', { a: 'middle', c: 'b' }) + S.t(55, -50, 'AI', { a: 'middle', c: 'b' });
    s += S.t(-40 - e * 0.5, 66, 'VD', { a: 'middle', c: 'b' }) + S.t(62, 66, 'VI', { a: 'middle', c: 'b' });
    if (gap) s += S.t(tm + 26, -26, 'IT', { a: 'middle', c: 'b', renk: 'crit' });
    return s + '</g>';
  }
  function phCiz(S, t, p) {
    const dar = S.dar, yuk = p.ev / 2;
    const faz = RM ? 0.2 : (t * 1.1) % 1, nb = faz < 0.4 ? Math.sin(faz / 0.4 * PI) : 0;
    const yaz = PH_YAZI[p.ev], rk = p.ev === 2 ? 'crit' : 'ink';
    let s = '';
    if (!dar) {
      s += S.t(175, 50, 'Corte en eje corto', { a: 'middle', c: 'k m' }) + S.t(470, 20, 'Corte de cuatro cámaras', { a: 'middle', c: 'k m' });
      s += kisaEksen(S, 182, 150, 1.2, yuk, nb, true);
      s += dortBoslik(S, 472, 148, 1.0, yuk, faz);
      s += S.t(320, 312, yaz.join(' '), { a: 'middle', c: 'b k', renk: rk });
    } else {
      s += S.t(190, 34, 'Corte en eje corto', { a: 'middle', c: 'k m' }) + S.t(190, 256, 'Corte de cuatro cámaras', { a: 'middle', c: 'k m' });
      s += kisaEksen(S, 205, 132, 1.0, yuk, nb, true);
      s += dortBoslik(S, 222, 392, 1.0, yuk, faz);
      s += S.t(190, 560, yaz, { a: 'middle', c: 'b k', renk: rk, lh: 20 });
    }
    return s;
  }
  VIZ.kl05c_ph = (el) => SEKIL.sahne(el, {
    baslik: 'Geometría de los ventrículos derecho e izquierdo en la hipertensión pulmonar',
    vb: [640, 325], vbDar: [380, 600], hareket: true, sure: 20,
    secenek: { id: 'n', ad: 'Causa de la HP', liste: Object.keys(PH_NED).map((d) => ({ d, ad: PH_NED[d][0] })) },
    param: [{ id: 'ev', ad: 'Etapa (0 basal, 1 dilatación del VD, 2 aplanamiento del tabique)', min: 0, max: 2, adim: 1, deger: 2 }],
    ciz: phCiz,
    metin: (p) => PH_NED[p.n][1] + ' ' + PH_EV[p.ev]
  });

  /* ---------- 3) Pulmoner arteriyol: PVR'yi artıranlar ve vazodilatörler ---------- */
  const PVR = {
    norm: { ad: 'Normal', metin: 'Normalmente la luz de la arteriola vecina al alvéolo es amplia y su capa de músculo liso es fina. La embolia aumenta la RVP, y el incremento del volumen corriente o de la frecuencia respiratoria para corregir la hipercapnia eleva la presión arterial pulmonar media; el NO inhalado, la prostaciclina y la milrinona reducen las presiones pulmonares. [[K7 s. 1004]][[K7 s. 1008]][[K7 s. 1011]]' },
    emb: { ad: 'Embolia', metin: 'El émbolo reduce el área de sección del vaso; la vasoconstricción refleja y humoral (engrosamiento del músculo liso) aumenta aún más la RVP de forma aguda. En una persona previamente sana, para que aparezca HP persistente debe ocluirse más del 50% de la circulación. [[K7 s. 1004–1005]]' },
    vt: { ad: 'VT / FR altos', metin: 'En la laparoscopia, corregir la hipercapnia aumentando el volumen corriente o la frecuencia respiratoria eleva la presión intratorácica media; disminuye el retorno venoso y aumenta la presión arterial pulmonar media. Los pacientes sometidos a embolectomía urgente toleran mal la ventilación con presión positiva. [[K7 s. 1007]][[K7 s. 1011]]' },
    no: { ad: 'NO inhalado', ilac: 1, metin: 'En el paciente con hipertensión pulmonar, el óxido nítrico inhalado en el periodo perioperatorio reduce las presiones pulmonares y mejora la función ventricular; en el paciente ventilado con enfermedad pulmonar restrictiva también puede usarse para reducir la RVP y el trabajo del ventrículo derecho. [[K7 s. 1003]][[K7 s. 1008]]' },
    pg: { ad: 'Prostaciclina', ilac: 1, metin: 'La prostaciclina es uno de los fármacos empleados en el periodo perioperatorio para reducir las presiones pulmonares y mejorar la función ventricular en pacientes con hipertensión pulmonar. [[K7 s. 1008]]' },
    mil: { ad: 'Milrinona', ilac: 1, metin: 'La milrinona puede utilizarse en el periodo perioperatorio para reducir las presiones pulmonares y mejorar la función ventricular en pacientes con hipertensión pulmonar. [[K7 s. 1008]]' }
  };
  function pvrCiz(S, t, p) {
    const dar = S.dar, m = p.m, o = PVR[m];
    const X0 = dar ? 10 : 28, X1 = dar ? 370 : 612, cy = 180;
    const AX = dar ? [70, 190, 310] : [100, 214, 328, 442, 556];
    const u = o.ilac ? (RM ? 1 : cl(((t % 7) - 1) / 3.2)) : 0;
    const vt = m === 'vt', ry = vt ? 46 : 35, rx = vt ? 52 : 44, ay = vt ? 96 : 92;
    const geo = (x) => {
      let rt = 24, rb = 24, mk = 8;
      if (m === 'emb') { rt = rb = 18; mk = 13; }
      if (o.ilac) { rt = rb = S.lerp(14, 24, u); mk = S.lerp(14, 8, u); }
      if (vt) AX.forEach((xc) => { rt -= 11 * Math.exp(-(((x - xc) / 36) ** 2)); });
      return { rt, rb, mk };
    };
    const xs = []; for (let x = X0; x <= X1; x += 6) xs.push(x);
    const g = xs.map(geo);
    const yol = (f) => xs.map((x, i) => [x, f(g[i])]);
    const bant = (dis, ic) => S.d(dis) + 'L' + S.d(ic.slice().reverse()).slice(1) + 'Z';
    const tO = yol((q) => cy - q.rt - q.mk), tI = yol((q) => cy - q.rt), bI = yol((q) => cy + q.rb), bO = yol((q) => cy + q.rb + q.mk);
    let s = '';
    /* hava yolu ve alveoller */
    const mx = AX[Math.floor(AX.length / 2)];
    s += damar(S, [ [AX[0], 34], [AX[AX.length - 1], 34] ], 9, { duvar: 'muted', lumen: 'paper' });
    s += damar(S, [ [mx, 2], [mx, 34] ], 9, { duvar: 'muted', lumen: 'paper' });
    AX.forEach((xc) => {
      s += damar(S, [ [xc, 34], [xc, ay - ry + 4] ], 8, { duvar: 'muted', lumen: 'paper' });
      s += elips(S, xc, ay, rx, ry, { dolgu: 'ok-soft', renk: 'ok', w: 1.6 });
      s += elips(S, xc - rx * 0.3, ay - ry * 0.25, rx * 0.35, ry * 0.3, { dolgu: 'paper', op: 0.35 });
      if (vt) s += S.ok([ [xc, ay + ry - 2], [xc, ay + ry + 12] ], { renk: 'warn', w: 2.2 });
    });
    /* arteriyol: düz kas bandı + lümen */
    s += P(S, bant(tO, tI), { dolgu: 'clin-soft', renk: 'clin', w: 1 }) + P(S, bant(bI, bO), { dolgu: 'clin-soft', renk: 'clin', w: 1 });
    for (let i = 2; i < xs.length - 2; i += 4) {
      const q = g[i], x = xs[i];
      s += elips(S, x, cy - q.rt - q.mk / 2, 8, q.mk * 0.28, { dolgu: 'clin', op: 0.55 }) + elips(S, x + 10, cy + q.rb + q.mk / 2, 8, q.mk * 0.28, { dolgu: 'clin', op: 0.55 });
    }
    s += P(S, bant(tI, bI), { dolgu: 'basic-soft', renk: 'basic', w: 1.3 });
    /* akım */
    const xm = (X0 + X1) / 2 + 30;
    [-8, 0, 8].forEach((dy, j) => {
      const son = m === 'emb' && j > 0 ? xm - 40 : X1 - 4;
      s += S.akis([ [X0 + 4, cy + dy], [son, cy + dy] ], t + j * 0.3, { renk: 'accent', n: dar ? 4 : 6, hiz: m === 'emb' && j > 0 ? 0.2 : 0.12, r: 2.8 });
    });
    if (m === 'emb') s += pihti(S, xm, cy + 4, 0, 80, 13) + S.t(xm, cy + 18 + 13 + 18, 'Émbolo', { a: 'middle', c: 'b k', renk: 'crit' });
    /* ilaç */
    if (m === 'no') AX.forEach((xc, j) => { s += S.akis([ [xc, 34], [xc, ay + ry - 6], [xc + 4, cy - geo(xc).rt - 4] ], t + j * 0.5, { renk: 'ok', n: 3, hiz: 0.3, r: 2.8 }); });
    if (m === 'pg' || m === 'mil') for (let i = 3; i < xs.length - 2; i += 6) {
      const q = g[i], op = 0.35 + 0.65 * u;
      s += halka(S, xs[i], cy - q.rt - q.mk / 2, 3, { dolgu: 'ok', renk: 'paper', w: 1, op }) + halka(S, xs[i] + 10, cy + q.rb + q.mk / 2, 3, { dolgu: 'ok', renk: 'paper', w: 1, op });
    }
    /* etiketler */
    s += S.t(AX[0], ay + 5, 'Alvéolo', { a: 'middle', c: 'k b' });
    s += S.t(X0 + 2, cy - geo(X0).rt - geo(X0).mk - 8, 'Músculo liso', { c: 'k b', renk: 'clin' });
    if (!dar) s += S.t(mx + 8, 14, 'Bronquiolo', { c: 'k m' }) + S.t(X1, cy + 24 + 8 + 20, 'Arteriola pulmonar', { a: 'end', c: 'k m' });
    /* göreli PVR çubuğu */
    const rEff = m === 'emb' ? 12 : vt ? 19 : o.ilac ? S.lerp(14, 24, u) : 24;
    const lvl = cl(0.2 + 0.8 * ((24 / rEff) ** 4 - 1) / 8, 0.12, 1), col = lvl > 0.6 ? 'crit' : lvl > 0.33 ? 'warn' : 'ok';
    const bx = dar ? 112 : 130, bw = dar ? 250 : 360, by = dar ? 252 : 250;
    s += S.t(bx - 10, by + 12, 'RVP relativa', { a: 'end', c: 'b k' });
    s += S.kutu(bx, by, bw, 14, { r: 7, dolgu: 'paper', renk: 'line' }) + S.kutu(bx, by, bw * lvl, 14, { r: 7, dolgu: col, renk: col });
    const rz = m === 'emb' ? 'Área de sección ↓ + vasoconstricción' : vt ? 'Presión intratorácica media ↑' : o.ilac ? 'PAP ↓ · función ventricular ↑' : 'Músculo liso fino · luz amplia';
    s += S.rozet(dar ? 190 : 320, dar ? 296 : 290, rz, { dolgu: col + '-soft', renk: col });
    return s;
  }
  VIZ.kl05c_pvr = (el) => SEKIL.sahne(el, {
    baslik: 'Arteriola pulmonar: factores que aumentan la RVP y vasodilatadores',
    vb: [640, 305], vbDar: [380, 312], hareket: true, sure: 7,
    secenek: { id: 'm', ad: 'Factor o fármaco', liste: Object.keys(PVR).map((d) => ({ d, ad: PVR[d].ad })) },
    ciz: pvrCiz,
    metin: (p) => PVR[p.m].metin
  });

  /* ---------- 4) Laparoskopi: pnömoperitonyum, diyafram, karina, IVC ---------- */
  function lapMetin(p) {
    const yuksek = p.iap > 25;
    let m = '';
    if (p.iap === 0) m += 'Con presión de insuflación 0 no hay neumoperitoneo; solo se observan los efectos de la posición. [[K7 s. 1010–1011]] ';
    else if (!yuksek) m += `Una presión de insuflación moderada (${p.iap} cmH₂O) empuja el diafragma hacia arriba, reduce la distensibilidad pulmonar y la CRF y aumenta la presión inspiratoria máxima; como la sangre es desplazada del abdomen al tórax, la frecuencia cardiaca, la PVC y el gasto cardiaco no suelen cambiar o aumentan ligeramente. [[K7 s. 1010–1011]] `;
    else m += `Una presión de insuflación alta (${p.iap} cmH₂O > 25 cmH₂O / 18 mmHg) colapsa la vena cava inferior e impide el retorno venoso, y en algunos pacientes reduce la precarga y el gasto cardiaco; además puede causar síndrome compartimental abdominal y alteración de la perfusión renal. [[K7 s. 1011]] `;
    if (p.pos === 'trend') m += 'La posición de Trendelenburg (cabeza abajo) empuja hacia arriba las vísceras abdominales y el diafragma y reduce aún más la CRF, el volumen pulmonar total y la distensibilidad; desplaza la tráquea hacia arriba, de modo que el tubo fijado en la boca puede entrar en el bronquio principal derecho, y la insuflación acentúa este desplazamiento; aunque aumenta la precarga, por los reflejos barorreceptores la PAM y el gasto no cambian o disminuyen. [[K7 s. 1010–1011]]';
    else if (p.pos === 'ters') m += 'La posición de Trendelenburg invertida (cabeza arriba) revierte los efectos respiratorios, pero reduce la precarga, el gasto cardiaco y la presión arterial media. [[K7 s. 1010–1011]]';
    else if (p.iap > 0) m += 'El CO₂ absorbido por el peritoneo, por su alta solubilidad, y los volúmenes corrientes pequeños debidos a la baja distensibilidad elevan la PaCO₂ y reducen el pH arterial. [[K7 s. 1010]]';
    return m;
  }
  /* kübik Bézier üzerinde x’e en yakın nokta */
  function bezX(p0, p1, p2, p3, x) {
    let best = p0, bd = 1e9;
    for (let i = 0; i <= 40; i++) {
      const u = i / 40, v = 1 - u;
      const q = [0, 1].map((k) => v * v * v * p0[k] + 3 * v * v * u * p1[k] + 3 * v * u * u * p2[k] + u * u * u * p3[k]);
      if (Math.abs(q[0] - x) < bd) { bd = Math.abs(q[0] - x); best = q; }
    }
    return best;
  }
  function lapSahne(S, t, p) {
    const iap = p.iap, on = iap > 0, yuk = iap > 25;
    const dX = 196 - iap * 0.9 - (p.pos === 'trend' ? 12 : p.pos === 'ters' ? -12 : 0);
    const kay = p.pos === 'trend' ? 9 + 9 * iap / 28 : 0, xc = 118 - kay, xt = 104, risk = xt >= xc - 2;
    const bul = iap * 0.8;
    let s = '';
    /* akciğer, trakea, bronş */
    s += P(S, `M64 148C64 92 108 64 ${n1(dX + 26)} 64Q${n1(dX - 30)} 150 ${n1(dX + 26)} 236C108 236 64 204 64 148Z`, { dolgu: 'basic-soft', renk: 'basic', w: 1.6 });
    s += damar(S, [ [-4, 118], [xc, 118] ], 17, { duvar: 'muted', lumen: 'paper' });
    s += damar(S, [ [xc, 118], [xc + 30, 100] ], 11, { duvar: 'muted', lumen: 'paper' }) + damar(S, [ [xc, 118], [xc + 34, 134] ], 11, { duvar: 'muted', lumen: risk ? 'crit-soft' : 'paper' });
    s += P(S, `M-8 118L${xt} 118`, { renk: 'accent', w: 6 }) + elips(S, 88, 118, 10, 7, { dolgu: 'accent-soft', renk: 'accent', w: 1.6 });
    s += S.t(xc + 4, 92, 'Carina', { a: 'middle', c: 'k' }) + S.t(30, 104, 'Tubo', { a: 'middle', c: 'k b', renk: 'accent' });
    if (risk) s += S.rozet(66, 150, '¡Bronquio ppal. dcho.!', { dolgu: 'crit-soft', renk: 'crit' });
    s += S.t(92, 174, 'Pulmón', { a: 'middle', c: 'k b', renk: 'basic' });
    /* karın boşluğu (pnömoperitonyum) */
    const A0 = [dX + 26, 62], A1 = [dX + 90, 62 - bul], A2 = [330, 62 - bul], A3 = [362, 84];
    s += P(S, `M${n1(A0[0])} 62C${n1(A1[0])} ${n1(A1[1])} ${A2[0]} ${n1(A2[1])} 362 84C384 120 384 214 362 238L${n1(dX + 26)} 238Q${n1(dX - 30)} 150 ${n1(dX + 26)} 62Z`, { dolgu: on ? (yuk ? 'crit-soft' : 'warn-soft') : 'paper', renk: 'muted', w: 2, op: 0.95 });
    [ [dX + 58, 212, 28, 14], [dX + 108, 206, 26, 13], [dX + 84, 188, 20, 10] ].forEach(([x, y, a, b]) => { s += elips(S, x, y, a, b, { dolgu: 'clin-soft', renk: 'clin', w: 1.3 }); });
    s += elips(S, 356, 222, 13, 10, { dolgu: yuk ? 'crit-soft' : 'ok-soft', renk: yuk ? 'crit' : 'ok', w: 1.5 }) + S.t(350, 204, 'Riñón', { a: 'middle', c: 'k' });
    /* CO₂ kabarcıkları */
    const nK = Math.round(iap / 28 * 12);
    for (let i = 0; i < nK; i++) {
      const bx = dX + 60 + ((i * 53) % (330 - dX - 60)), by = 92 + ((i * 37) % 70) - bul * 0.4 + (RM ? 0 : Math.sin(t * 1.3 + i) * 3);
      s += halka(S, bx, by, 3.2, { dolgu: 'warn', renk: 'paper', w: 1, op: 0.7 });
    }
    /* trokar ve insuflasyon hattı */
    const w = bezX(A0, A1, A2, A3, 292);
    s += P(S, `M${n1(w[0] + 30)} ${n1(w[1] - 40)}Q356 ${n1(w[1] - 46)} 380 30`, { renk: 'muted', w: 3 });
    s += S.cizgi([ [w[0] + 22, w[1] - 30], [w[0] - 4, w[1] + 18] ], { renk: 'ink', w: 6 }) + S.kutu(w[0] + 16, w[1] - 44, 18, 14, { r: 3, dolgu: 'line', renk: 'ink' });
    if (on) s += S.akis([ [380, 30], [w[0] + 30, w[1] - 40], [w[0] + 22, w[1] - 30], [w[0] - 4, w[1] + 18] ], t, { renk: 'warn', n: 3, hiz: 0.35, r: 2.6 });
    s += S.t(352, 50, 'CO₂', { a: 'middle', c: 'b k', renk: 'warn' });
    /* kalp ve IVC */
    s += damar(S, [ [384, 232], [dX + 26, 232], [dX - 18, 212] ], yuk ? 4.2 : 11, { duvar: yuk ? 'crit' : 'basic', lumen: 'basic-soft' });
    s += S.akis([ [384, 232], [dX + 26, 232], [dX - 18, 212] ], t, { renk: 'accent', n: yuk ? 1 : 4, hiz: yuk ? 0.07 : 0.3, r: yuk ? 1.8 : 2.6 });
    s += S.t(372, 254, yuk ? 'Colapso de VCI' : 'VCI', { a: 'end', c: 'b k', renk: yuk ? 'crit' : 'basic' });
    s += elips(S, dX - 38, 196, 30, 22, { r: -25, dolgu: 'crit-soft', renk: 'crit', w: 1.6 }) + S.t(dX - 38, 201, 'Corazón', { a: 'middle', c: 'k b' });
    /* diyafram */
    s += P(S, `M${n1(dX + 26)} 62Q${n1(dX - 30)} 150 ${n1(dX + 26)} 238`, { renk: 'accent', w: 4 });
    s += S.t(dX - 6, 150, 'Diafragma', { a: 'end', c: 'k b', renk: 'accent' });
    if (on) s += S.t(260, 128 - bul * 0.4, 'Neumoperitoneo', { a: 'middle', c: 'k b', renk: yuk ? 'crit' : 'warn' });
    /* ameliyat masası */
    s += S.kutu(10, 262, 370, 11, { r: 4, dolgu: 'line', renk: 'muted' });
    return s;
  }
  function lapGrafik(S, x0, y0, w, h, p) {
    const X = (v) => x0 + v / 30 * w, Y = (u) => y0 + h - u * h;
    const g = (v, pos) => (v <= 25 ? 0.62 + 0.004 * v : 0.72 - (v - 25) * 0.075) - (pos === 'ters' ? 0.16 : pos === 'trend' ? 0.04 : 0);
    const eg = (pos) => { const q = []; for (let v = 0; v <= 30; v += 0.5) q.push([X(v), Y(g(v, pos))]); return q; };
    let s = P(S, `M${n1(X(25))} ${y0}L${n1(X(30))} ${y0}L${n1(X(30))} ${y0 + h}L${n1(X(25))} ${y0 + h}Z`, { dolgu: 'crit-soft', op: 0.55 });
    s += S.cizgi([ [x0, y0 - 4], [x0, y0 + h], [x0 + w, y0 + h] ], { renk: 'muted', w: 1.4 });
    [0, 10, 20, 30].forEach((v) => { s += S.t(X(v), y0 + h + 17, String(v), { a: 'middle', c: 'k m' }); });
    s += S.t(x0 + w / 2, y0 + h + 36, 'Presión de insuflación (cmH₂O)', { a: 'middle', c: 'k' });
    s += S.t(x0 - 10, y0 + h / 2, 'Gasto cardiaco', { a: 'middle', c: 'k', r: -90 });
    s += S.cizgi([ [X(25), y0 - 4], [X(25), y0 + h] ], { renk: 'crit', w: 1.6, kesik: true });
    s += S.t(X(25) - 5, y0 + 12, ['25 cmH₂O', '(18 mmHg)'], { a: 'end', c: 'k b', renk: 'crit', lh: 15 });
    if (p.pos !== 'duz') s += S.cizgi(eg('duz'), { renk: 'muted', w: 1.4, kesik: true });
    s += S.cizgi(eg(p.pos), { renk: 'clin', w: 2.6 });
    s += halka(S, X(p.iap), Y(g(p.iap, p.pos)), 5.5, { dolgu: p.iap > 25 ? 'crit' : 'clin', renk: 'paper', w: 1.6 });
    return s;
  }
  function lapCiz(S, t, p) {
    const dar = S.dar, on = p.iap > 0, yuk = p.iap > 25;
    const a = p.pos === 'trend' ? -12 : p.pos === 'ters' ? 12 : 0;
    const rz = [];
    if (on || p.pos === 'trend') rz.push(['CRF ↓ · distensibilidad ↓', 'basic']);
    else if (p.pos === 'ters') rz.push(['Efecto respiratorio invertido', 'basic']);
    if (on) rz.push(['Absorción de CO₂ → PaCO₂ ↑', 'warn']);
    if (yuk) rz.push(['Colapso de VCI → precarga ↓', 'crit']);
    else if (p.pos === 'ters') rz.push(['Precarga, GC, PAM ↓', 'clin']);
    else if (p.pos === 'trend') rz.push(['Precarga ↑ · PAM/GC ↔ ↓', 'clin']);
    else if (on) rz.push(['GC ↔ o ligeramente ↑', 'ok']);
    const sah = `<g transform="rotate(${a} 195 268)">${lapSahne(S, t, p)}</g>`
      + P(S, 'M180 274L210 274L222 312L168 312Z', { dolgu: 'line', renk: 'muted', w: 1.4 });
    let s = '';
    if (!dar) {
      s += `<g transform="translate(6 22)">${sah}</g>`;
      s += lapGrafik(S, 462, 40, 156, 120, p);
      rz.forEach(([y, c], i) => { s += S.rozet(538, 226 + i * 32, y, { dolgu: c + '-soft', renk: c }); });
    } else {
      s += `<g transform="translate(4 26) scale(0.94)">${sah}</g>`;
      s += lapGrafik(S, 66, 340, 290, 110, p);
      rz.forEach(([y, c], i) => { s += S.rozet(190, 518 + i * 32, y, { dolgu: c + '-soft', renk: c }); });
    }
    return s;
  }
  VIZ.kl05c_lap = (el) => SEKIL.sahne(el, {
    baslik: 'Neumoperitoneo y posición del paciente en la laparoscopia',
    vb: [640, 352], vbDar: [380, 600], hareket: true, sure: 20,
    secenek: { id: 'pos', ad: 'Posición del paciente', liste: [{ d: 'duz', ad: 'Plana (insuflación)' }, { d: 'trend', ad: 'Trendelenburg' }, { d: 'ters', ad: 'Trendelenburg invertido' }] },
    param: [{ id: 'iap', ad: 'Presión de insuflación (umbral de colapso >25 cmH₂O / 18 mmHg)', min: 0, max: 28, adim: 2, deger: 14, birim: 'cmH₂O' }],
    ciz: lapCiz,
    metin: lapMetin
  });

  /* ---------- 5) Olgu: kapnogram, PaCO₂ ve EKG olayları ---------- */
  const OL = {
    ins: {
      ad: 'Absorción de CO₂', ev: [ [0.2, 'Insuflación'] ],
      pa: (u) => 0.5 + (u > 0.2 ? 0.2 * (1 - Math.exp(-(u - 0.2) * 7)) : 0),
      et: (u) => OL.ins.pa(u) - 0.07,
      metin: 'El CO₂ absorbido por el peritoneo y los volúmenes corrientes pequeños debidos a la baja distensibilidad elevan la PaCO₂ y reducen el pH. [[K7 s. 1010]] En el paciente sano, el gradiente PaCO₂–ETCO₂ suele mantenerse constante, por lo que el ETCO₂ es una guía suficiente de la ventilación minuto necesaria para conservar la normocapnia; se evitan los volúmenes corrientes grandes por la presión máxima alta y el movimiento del campo quirúrgico. [[K7 s. 1012]] Corregir la hipercapnia aumentando el volumen corriente o la frecuencia respiratoria eleva la presión intratorácica media y la presión arterial pulmonar. [[K7 s. 1011]]'
    },
    debi: {
      ad: 'Caída del GC', ev: [ [0.35, 'GC ↓'] ],
      pa: () => 0.6,
      et: (u) => (u < 0.35 ? 0.53 : 0.53 - 0.22 * (1 - Math.exp(-(u - 0.35) * 9))),
      metin: 'Si una presión de insuflación alta, la posición de Trendelenburg invertida o una embolia gaseosa reducen el gasto cardiaco, disminuye la perfusión pulmonar; el espacio muerto alveolar y el gradiente PaCO₂–ETCO₂ aumentan. En ese caso el ETCO₂ desciende, pero ya no refleja con exactitud la PaCO₂. [[K7 s. 1012]]'
    },
    co2e: {
      ad: 'Embolia venosa de CO₂', ev: [ [0.3, 'Embolia de CO₂'], [0.62, 'Tratamiento'] ],
      pa: (u) => (u < 0.3 ? 0.55 : 0.55 + 0.1 * (1 - Math.exp(-(u - 0.3) * 10))),
      et: (u) => (u < 0.3 ? 0.48 : u < 0.62 ? 0.48 + 0.17 * Math.exp(-(((u - 0.36) / 0.04) ** 2)) - 0.22 * cl((u - 0.38) / 0.1) : 0.26 + 0.2 * (1 - Math.exp(-(u - 0.62) * 9))),
      hava: (u) => (u < 0.3 ? 0.48 : 0.48 - 0.22 * cl((u - 0.3) / 0.08)),
      metin: 'El CO₂ que pasa a una vena abierta puede causar hipoxemia, hipertensión pulmonar, edema pulmonar y colapso cardiovascular; a diferencia de lo que ocurre en la embolia aérea, el ETCO₂ puede aumentar de forma transitoria. Tratamiento: evacuar de inmediato el neumoperitoneo, suspender el N₂O, colocar un catéter venoso central para aspirar el gas y situar al paciente en decúbito lateral izquierdo con la cabeza hacia abajo. [[K7 s. 1013]]'
    },
    vagal: {
      ad: 'Bradicardia vagal', ev: [ [0.3, 'Trócar'], [0.62, 'Atropina'] ],
      pa: () => 0.55, et: () => 0.48,
      metin: 'La entrada del trócar, la insuflación peritoneal o la manipulación de órganos pueden provocar bradicardia por estímulo vagal y posible parada sinusal. La mayoría de los episodios se resuelven espontáneamente; si es necesario, se retira el estímulo (evacuar el neumoperitoneo) y se administra sulfato de atropina. [[K7 s. 1013]]'
    }
  };
  function vurular(tip) {
    const v = []; let u = 0.02;
    while (u < 0.99) {
      v.push(u);
      let d = 0.07;
      if (tip === 'vagal' && u > 0.3 && u < 0.62) d = 0.07 + (u - 0.3) * 0.5;
      u += d;
      if (tip === 'vagal' && u > 0.45 && u < 0.62) u = 0.63;
    }
    return v;
  }
  function olguCiz(S, t, p) {
    const dar = S.dar, o = OL[p.s];
    const X0 = dar ? 22 : 40, X1 = dar ? 362 : 612, W = X1 - X0, X = (u) => X0 + u * W;
    const cb = 150, H = 100, eb = 226, fy = dar ? 268 : 258;
    const sure = 10, xc = RM ? X1 : X0 + (t / sure) * W;
    let s = S.kutu(dar ? 6 : 12, 10, dar ? 368 : 616, fy, { r: 12, dolgu: 'paper', renk: 'line' });
    s += `<defs><clipPath id="kl05c-ol-kes"><rect x="0" y="0" width="${n1(xc)}" height="${fy + 10}"/></clipPath></defs>`;
    s += S.t(X0, 34, 'CO₂ (capnograma)', { c: 'k b' }) + S.t(X0, 190, 'ECG', { c: 'k b' });
    let g = '';
    /* PaCO₂–ETCO₂ farkı ve PaCO₂ çizgisi */
    const ust = [], alt = [];
    for (let i = 0; i <= 80; i++) { const u = i / 80; ust.push([X(u), cb - o.pa(u) * H]); alt.push([X(u), cb - o.et(u) * H]); }
    g += P(S, S.d(ust) + 'L' + S.d(alt.slice().reverse()).slice(1) + 'Z', { dolgu: 'warn-soft', op: 0.75 });
    if (o.hava) g += S.cizgi(alt.map((q, i) => [q[0], cb - o.hava(i / 80) * H]).filter((q, i) => i / 80 <= 0.62), { renk: 'muted', w: 1.8, kesik: true });
    /* kapnogram */
    const N = dar ? 8 : 12, cp = [ [X0, cb] ];
    for (let j = 0; j < N; j++) {
      const xa = X(j / N), bw = W / N, h = o.et((j + 0.3) / N) * H;
      cp.push([xa + 0.08 * bw, cb], [xa + 0.16 * bw, cb - h * 0.9], [xa + 0.56 * bw, cb - h], [xa + 0.63 * bw, cb], [xa + bw, cb]);
    }
    g += S.cizgi(cp, { renk: 'ok', w: 2.4 });
    g += S.cizgi(ust, { renk: 'crit', w: 2, kesik: true });
    /* EKG */
    const ep = [ [X0, eb] ], k = W / 570;
    vurular(p.s).forEach((u) => {
      const x = X(u);
      ep.push([x - 16 * k, eb], [x - 12 * k, eb - 4], [x - 8 * k, eb], [x - 3 * k, eb], [x, eb - 30], [x + 3 * k, eb + 8], [x + 6 * k, eb], [x + 16 * k, eb], [x + 22 * k, eb - 7], [x + 28 * k, eb]);
    });
    ep.push([X1, eb]);
    g += S.cizgi(ep, { renk: 'clin', w: 2 });
    s += `<g style="opacity:.22">${g}</g><g clip-path="url(#kl05c-ol-kes)">${g}</g>`;
    /* olay işaretleri */
    o.ev.forEach(([u, ad]) => {
      if (xc < X(u)) return;
      s += S.cizgi([ [X(u), 40], [X(u), eb + 12] ], { renk: 'accent', w: 1.6, kesik: true });
      s += S.t(X(u), fy - 2, ad, { a: 'middle', c: 'k b', renk: 'accent' });
    });
    if (!RM && xc < X1) s += S.cizgi([ [xc, 24], [xc, fy] ], { renk: 'accent', w: 2, soluk: true });
    /* lejant */
    const lj = [ ['cizgi', 'ok', 'ETCO₂ (capnograma)'], ['kesik', 'crit', 'PaCO₂'], ['alan', 'warn-soft', 'Gradiente PaCO₂–ETCO₂'] ];
    if (o.hava) lj.push(['kesik', 'muted', 'ETCO₂ en la embolia aérea']);
    lj.forEach(([tip, c, ad], i) => {
      const x = dar ? 18 : 24 + (i % 2) * 300, y = dar ? fy + 34 + i * 26 : fy + 28 + Math.floor(i / 2) * 24;
      s += tip === 'alan' ? S.kutu(x, y - 10, 26, 12, { r: 2, dolgu: c, renk: 'warn' }) : S.cizgi([ [x, y - 4], [x + 26, y - 4] ], { renk: c, w: 2.4, kesik: tip === 'kesik' });
      s += S.t(x + 34, y, ad, { c: 'k' });
    });
    return s;
  }
  VIZ.kl05c_olgu = (el) => SEKIL.sahne(el, {
    baslik: 'Caso: capnograma y cambios del ritmo cardiaco en la laparoscopia',
    vb: [640, 320], vbDar: [380, 394], hareket: true, sure: 10,
    secenek: { id: 's', ad: 'Evento', liste: Object.keys(OL).map((d) => ({ d, ad: OL[d].ad })) },
    ciz: olguCiz,
    metin: (p) => OL[p.s].metin
  });
})();
