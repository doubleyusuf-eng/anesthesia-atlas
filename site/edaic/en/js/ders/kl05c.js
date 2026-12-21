(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl05c_pe_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'From deep vein to pulmonary artery',
    giris: 'Trace a possible embolic route across two views drawn at different scales. [[K7 s. 1004–1005]]',
    gorunumler: [{ ad: 'From deep vein to pulmonary artery', resim: '../img/klinik/05c-pe-kaynak.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 628, y: 1180, ad: 'Femoral vein thrombus', metin: 'The thrombus lies in a deep vein of the left thigh. [[K7 s. 1004–1005]]' },
        { x: 450, y: 754, ad: 'Inferior vena cava', metin: 'The iliac veins unite to form this vessel. [[K7 s. 1004–1005]]' },
        { x: 342, y: 408, ad: 'Right atrium', metin: 'Venous blood from the lower body enters this chamber. [[K7 s. 1004–1005]]' },
        { x: 474, y: 535, ad: 'Right ventricle', metin: 'Pulmonary vascular obstruction increases right ventricular afterload. [[K7 s. 1004–1005]]' },
        { x: 556, y: 267, ad: 'Saddle embolus', metin: 'The clot straddles the pulmonary artery bifurcation. [[K7 s. 1004–1005]]' },
        { x: 934, y: 586, ad: 'Peripheral wedge-shaped area', metin: 'The dark region represents a possible pulmonary infarct. [[K7 s. 1004–1005]]' }
      ]
    }]
  });

  VIZ.kl05c_lap_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Laparoscopic setup',
    giris: 'Start at the airway, then inspect the insufflation line and table tilt. [[K7 s. 1010–1011]]',
    gorunumler: [{ ad: 'Laparoscopic setup', resim: '../img/klinik/05c-laparoskopi.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 148, y: 306, ad: 'Tracheal tube and circuit', metin: 'The oral tube connects to the breathing circuit. [[K7 s. 1010–1011]]' },
        { x: 84, y: 298, ad: 'Nasogastric tube', metin: 'Distinguish the narrow nasal line from the breathing circuit. [[K7 s. 1010–1011]]' },
        { x: 424, y: 172, ad: 'Laparoscope', metin: 'The optical system enters through the central port. [[K7 s. 1010–1011]]' },
        { x: 358, y: 190, ad: 'Accessory trocar', metin: 'Additional ports provide access for instruments. [[K7 s. 1010–1011]]' },
        { x: 586, y: 296, ad: 'Insufflation line', metin: 'The narrow hose connects the port to the insufflator. [[K7 s. 1010–1011]]' },
        { x: 884, y: 314, ad: 'Insufflator', metin: 'The unit regulates gas flow and pressure. [[K7 s. 1010–1011]]' },
        { x: 676, y: 272, ad: 'Head-down tilt', metin: 'The head end is lower than the foot end. [[K7 s. 1010–1011]]' }
      ]
    }]
  });

  VIZ.kl05c_olgu_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Position in the CO₂ embolism case',
    giris: 'Review the left lateral head-down position in this case. The tilt is schematic. [[K7 s. 1013]]',
    gorunumler: [{ ad: 'Position in the CO₂ embolism case', resim: '../img/klinik/05c-co2-emboli-pozisyon.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 420, y: 400, ad: 'Left lateral decubitus', metin: 'The left side faces the table and the right shoulder is uppermost. [[K7 s. 1013]]' },
        { x: 470, y: 304, ad: 'Abdominal wall', metin: 'In this scenario insufflation has stopped and the pneumoperitoneum has been released. [[K7 s. 1013]]' },
        { x: 298, y: 382, ad: 'Venous catheter line', metin: 'The syringe illustrates attempted aspiration through an existing catheter. [[K7 s. 1013]]' },
        { x: 194, y: 422, ad: 'Breathing circuit', metin: 'The tracheal tube joins the breathing circuit at the mouth. [[K7 s. 1013]]' },
        { x: 726, y: 294, ad: 'Table inclination', metin: 'The head end of the table is lower on the left. [[K7 s. 1013]]' }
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
      s += S.t(rvx, cy + 5, 'RV', { a: 'middle', c: 'b' }) + S.t(cx + R0 * 0.15, cy + 5, 'LV', { a: 'middle', c: 'b' });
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
    ok: { dolgu: 'ok-soft', renk: 'ok', ad: 'Normal V̇/Q̇' },
    olu: { dolgu: 'paper', renk: 'warn', ad: 'Dead space', kesik: true },
    dusuk: { dolgu: 'clin-soft', renk: 'clin', ad: 'Low V̇/Q̇' }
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
    s += S.t(36, 178, 'RV', { a: 'middle', c: 'b' });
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
      if (j === 0) s += S.t(c.p[0] - 6, c.p[1] - c.W - 9, 'Embolus', { a: 'middle', c: 'b k', renk: 'crit' });
    });
    s += S.t(92, 152, 'PA', { a: 'middle', c: 'b k' });
    if (etiket) {
      s += S.t(PE_BX + 10, 18, 'Bronchus', { c: 'k m' });
      const ilk = (f) => PE_UY.findIndex((y, i) => f(i));
      const io = ilk((i) => b[i]), id = ilk((i) => daral.includes(i)), ik = ilk((i) => !b[i] && !daral.includes(i));
      if (io >= 0) s += S.t(PE_BX + 10, PE_UY[io] + 5, 'Dead space', { c: 'b k', renk: 'warn' });
      if (ik >= 0) s += S.t(PE_BX + 10, PE_UY[ik] + 5, 'Normal V̇/Q̇', { c: 'b k', renk: 'ok' });
      if (id >= 0) s += S.t(PE_BX + 10, PE_UY[id] + 5, 'Low V̇/Q̇', { c: 'b k', renk: 'clin' });
    }
    return s;
  }
  function peCiz(S, t, p) {
    const dar = S.dar, k = p.k, esik = p.z === 'sag' ? 5 : 2, ph = k >= esik;
    const D = peDurum(k), q = { k, ph };
    const v = ph ? 0.5 + 0.12 * (k - esik) : 0.1 + 0.05 * k;
    const yuk = ph ? cl(0.55 + 0.15 * (k - esik)) : 0.07 * k;
    const nb = RM ? 0 : Math.max(0, Math.sin(t * 2 * PI * 1.1));
    const etk = ph ? 'Persistent PH' : k ? 'PVR ↑' : 'Normal';
    let s = '';
    if (!dar) {
      s += peAgac(S, t, q, D, true);
      s += kadran(S, 535, 102, 64, v, 'PA pressure · RV afterload');
      s += S.t(535, 128, etk, { a: 'middle', c: 'b k', renk: ph ? 'crit' : 'ink' });
      s += kisaEksen(S, 535, 222, 0.62, yuk, nb, true);
      s += S.t(535, 300, ph ? ['RV afterload ↑ → acute', 'RV failure, collapse'] : [`Occlusion: ${String(k * 12.5)}%`], { a: 'middle', c: 'b k', renk: ph ? 'crit' : 'ink' });
    } else {
      s += `<g transform="translate(4 0) scale(0.97)">${peAgac(S, t, q, D, false)}</g>`;
      s += kadran(S, 100, 418, 58, v, 'PA pressure');
      s += S.t(100, 446, etk, { a: 'middle', c: 'b k', renk: ph ? 'crit' : 'ink' });
      s += kisaEksen(S, 285, 400, 0.5, yuk, nb, false);
      s += S.t(285, 456, ph ? 'RV load ↑' : `${String(k * 12.5)}% occluded`, { a: 'middle', c: 'b k', renk: ph ? 'crit' : 'ink' });
      ['ok', 'olu', 'dusuk'].forEach((d, j) => {
        const y = 490 + j * 30, st = PE_DURUM[d];
        s += halka(S, 26, y - 5, 9, { dolgu: st.dolgu, renk: st.renk, kesik: st.kesik });
        s += S.t(44, y, st.ad + (d === 'olu' ? ': ventilated, not perfused' : d === 'dusuk' ? ': bronchoconstriction' : ''), { c: 'k' });
      });
    }
    return s;
  }
  function peMetin(p) {
    const k = p.k, sag = p.z === 'sag', esik = sag ? 5 : 2, yz = String(k * 12.5);
    if (!k) return 'With no occlusion, every alveolar unit is both ventilated and perfused. Occlude the arterial branches with the slider. [[K7 s. 1004]]';
    let m = `${yz}% of the pulmonary circulation is occluded. Units that are ventilated but not perfused increase dead space; narrowing of the cross-sectional area, together with reflex and humoral vasoconstriction, raises PVR. Reflex bronchoconstriction adds low V̇/Q̇ areas; the net result is hypoxaemia rather than a rise in PaCO₂. [[K7 s. 1004]] `;
    if (k >= esik) m += sag
      ? 'In a previously healthy person, persistent pulmonary hypertension occurs when more than 50% of the circulation is occluded (massive embolism); persistently elevated RV afterload can lead to acute RV failure and haemodynamic collapse. [[K7 s. 1005]] '
      : 'In someone with pre-existing heart or lung disease, smaller occlusions can also cause acute pulmonary hypertension; persistently elevated RV afterload can lead to acute RV failure. [[K7 s. 1005]] ';
    else if (sag) m += 'In a previously healthy person, more than 50% of the circulation must be occluded for persistent pulmonary hypertension. [[K7 s. 1005]] ';
    return m + 'The affected region loses its surfactant within hours and may become atelectatic in 24–48 hours; if bronchial collateral flow is inadequate, infarction occurs (<10%). [[K7 s. 1004–1005]]';
  }
  VIZ.kl05c_pe = (el) => SEKIL.sahne(el, {
    baslik: 'Embolic occlusion: dead space, PVR and the right ventricle',
    vb: [640, 330], vbDar: [380, 580], hareket: true, sure: 20,
    secenek: { id: 'z', ad: 'Clinical background', liste: [{ d: 'sag', ad: 'Previously healthy' }, { d: 'has', ad: 'Heart/lung disease present' }] },
    param: [{ id: 'k', ad: 'Occluded arterial branches (of 8 branches; 4 branches = 50%)', min: 0, max: 7, adim: 1, deger: 3 }],
    ciz: peCiz,
    metin: peMetin
  });

  /* ---------- 2) Pulmoner hipertansiyon: kısa eksen + dört boşluk ---------- */
  const PH_NED = {
    lv: ['Left ventricular failure', 'Left ventricular failure can lead to secondary pulmonary hypertension; as right ventricular dilatation and hypertrophy develop, left ventricular filling is impaired further. [[K7 s. 1008]]'],
    ms: ['Mitral stenosis', 'Mitral stenosis can cause pulmonary hypertension; the right ventricular hypertrophy that follows and septal flattening restrict left ventricular filling. [[K7 s. 1008]]'],
    kte: ['Chronic thromboembolism', 'Incomplete resolution of acute pulmonary embolism can lead to chronic thromboembolic pulmonary hypertension and create a chronic pressure load on the right ventricle. [[K7 s. 1005]][[K7 s. 1008]]'],
    akc: ['Lung disease', 'Underlying pulmonary disease predisposes to pulmonary hypertension; moreover, in those with pre-existing heart or lung disease, acute PH can develop even with smaller embolic occlusions. [[K7 s. 1005]][[K7 s. 1008]]'],
    akut: ['Acute massive PE (>50%)', 'In previously healthy people, occlusion of more than 50% of the pulmonary circulation leads to persistent pulmonary hypertension and, through an acute rise in right ventricular afterload, to haemodynamic collapse. [[K7 s. 1005]]']
  };
  const PH_EV = [
    'Stage 0: afterload is still low; the right ventricle is not dilated and the septum keeps its normal curvature.',
    'Stage 1: right ventricular dilatation and hypertrophy develop and lead to tricuspid regurgitation. [[K7 s. 1008]]',
    'Stage 2: the enlarged right ventricle flattens the septum; this change in right ventricular geometry impairs left ventricular filling. [[K7 s. 1008]]'
  ];
  const PH_YAZI = [ ['Normal RV–LV geometry'], ['RV dilatation + hypertrophy', '→ tricuspid regurgitation'], ['Septum flattens', '→ LV filling impaired'] ];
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
    s += S.t(-50 - e * 0.5, -70, 'RA', { a: 'middle', c: 'b' }) + S.t(55, -50, 'LA', { a: 'middle', c: 'b' });
    s += S.t(-40 - e * 0.5, 66, 'RV', { a: 'middle', c: 'b' }) + S.t(62, 66, 'LV', { a: 'middle', c: 'b' });
    if (gap) s += S.t(tm + 26, -26, 'TY', { a: 'middle', c: 'b', renk: 'crit' });
    return s + '</g>';
  }
  function phCiz(S, t, p) {
    const dar = S.dar, yuk = p.ev / 2;
    const faz = RM ? 0.2 : (t * 1.1) % 1, nb = faz < 0.4 ? Math.sin(faz / 0.4 * PI) : 0;
    const yaz = PH_YAZI[p.ev], rk = p.ev === 2 ? 'crit' : 'ink';
    let s = '';
    if (!dar) {
      s += S.t(175, 50, 'Short-axis view', { a: 'middle', c: 'k m' }) + S.t(470, 20, 'Four-chamber view', { a: 'middle', c: 'k m' });
      s += kisaEksen(S, 182, 150, 1.2, yuk, nb, true);
      s += dortBoslik(S, 472, 148, 1.0, yuk, faz);
      s += S.t(320, 312, yaz.join(' '), { a: 'middle', c: 'b k', renk: rk });
    } else {
      s += S.t(190, 34, 'Short-axis view', { a: 'middle', c: 'k m' }) + S.t(190, 256, 'Four-chamber view', { a: 'middle', c: 'k m' });
      s += kisaEksen(S, 205, 132, 1.0, yuk, nb, true);
      s += dortBoslik(S, 222, 392, 1.0, yuk, faz);
      s += S.t(190, 560, yaz, { a: 'middle', c: 'b k', renk: rk, lh: 20 });
    }
    return s;
  }
  VIZ.kl05c_ph = (el) => SEKIL.sahne(el, {
    baslik: 'Right and left ventricular geometry in pulmonary hypertension',
    vb: [640, 325], vbDar: [380, 600], hareket: true, sure: 20,
    secenek: { id: 'n', ad: 'Cause of PH', liste: Object.keys(PH_NED).map((d) => ({ d, ad: PH_NED[d][0] })) },
    param: [{ id: 'ev', ad: 'Stage (0 baseline, 1 RV dilatation, 2 septal flattening)', min: 0, max: 2, adim: 1, deger: 2 }],
    ciz: phCiz,
    metin: (p) => PH_NED[p.n][1] + ' ' + PH_EV[p.ev]
  });

  /* ---------- 3) Pulmoner arteriyol: PVR'yi artıranlar ve vazodilatörler ---------- */
  const PVR = {
    norm: { ad: 'Normal', metin: 'Normally the lumen of the arteriole adjacent to the alveolus is wide and its smooth muscle layer is thin. Embolism raises PVR, and increasing tidal volume/respiratory rate to correct hypercarbia raises mean PA pressure; inhaled NO, prostacyclin and milrinone lower pulmonary pressures. [[K7 s. 1004]][[K7 s. 1008]][[K7 s. 1011]]' },
    emb: { ad: 'Embolism', metin: 'The embolus reduces the vessel’s cross-sectional area. Reflex and humoral vasoconstriction (shown as thickening of the smooth muscle layer) cause a further acute rise in PVR. For persistent PH in a previously healthy person, more than 50% of the circulation must be occluded. [[K7 s. 1004–1005]]' },
    vt: { ad: 'High Vt / RR', metin: 'Correcting hypercarbia in laparoscopy by increasing tidal volume or respiratory rate raises mean intrathoracic pressure; venous return falls and mean PA pressure rises. Patients taken for emergency embolectomy tolerate positive-pressure ventilation poorly. [[K7 s. 1007]][[K7 s. 1011]]' },
    no: { ad: 'Inhaled NO', ilac: 1, metin: 'In a patient with pulmonary hypertension, perioperative inhaled nitric oxide lowers pulmonary pressures and improves ventricular function; in a ventilated patient with restrictive lung disease it can also be used to reduce PVR and the work of the right ventricle. [[K7 s. 1003]][[K7 s. 1008]]' },
    pg: { ad: 'Prostacyclin', ilac: 1, metin: 'Prostacyclin is one of the agents used perioperatively in patients with pulmonary hypertension to lower pulmonary pressures and improve ventricular function. [[K7 s. 1008]]' },
    mil: { ad: 'Milrinone', ilac: 1, metin: 'Milrinone can be used perioperatively in patients with pulmonary hypertension to lower pulmonary pressures and improve ventricular function. [[K7 s. 1008]]' }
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
    if (m === 'emb') s += pihti(S, xm, cy + 4, 0, 80, 13) + S.t(xm, cy + 18 + 13 + 18, 'Embolus', { a: 'middle', c: 'b k', renk: 'crit' });
    /* ilaç */
    if (m === 'no') AX.forEach((xc, j) => { s += S.akis([ [xc, 34], [xc, ay + ry - 6], [xc + 4, cy - geo(xc).rt - 4] ], t + j * 0.5, { renk: 'ok', n: 3, hiz: 0.3, r: 2.8 }); });
    if (m === 'pg' || m === 'mil') for (let i = 3; i < xs.length - 2; i += 6) {
      const q = g[i], op = 0.35 + 0.65 * u;
      s += halka(S, xs[i], cy - q.rt - q.mk / 2, 3, { dolgu: 'ok', renk: 'paper', w: 1, op }) + halka(S, xs[i] + 10, cy + q.rb + q.mk / 2, 3, { dolgu: 'ok', renk: 'paper', w: 1, op });
    }
    /* etiketler */
    s += S.t(AX[0], ay + 5, 'Alveolus', { a: 'middle', c: 'k b' });
    s += S.t(X0 + 2, cy - geo(X0).rt - geo(X0).mk - 8, 'Smooth muscle', { c: 'k b', renk: 'clin' });
    if (!dar) s += S.t(mx + 8, 14, 'Bronchiole', { c: 'k m' }) + S.t(X1, cy + 24 + 8 + 20, 'Pulmonary arteriole', { a: 'end', c: 'k m' });
    /* göreli PVR çubuğu */
    const rEff = m === 'emb' ? 12 : vt ? 19 : o.ilac ? S.lerp(14, 24, u) : 24;
    const lvl = cl(0.2 + 0.8 * ((24 / rEff) ** 4 - 1) / 8, 0.12, 1), col = lvl > 0.6 ? 'crit' : lvl > 0.33 ? 'warn' : 'ok';
    const bx = dar ? 112 : 130, bw = dar ? 250 : 360, by = dar ? 252 : 250;
    s += S.t(bx - 10, by + 12, 'Relative PVR', { a: 'end', c: 'b k' });
    s += S.kutu(bx, by, bw, 14, { r: 7, dolgu: 'paper', renk: 'line' }) + S.kutu(bx, by, bw * lvl, 14, { r: 7, dolgu: col, renk: col });
    const rz = m === 'emb' ? 'Cross-sectional area ↓ + vasoconstriction' : vt ? 'Mean intrathoracic pressure ↑' : o.ilac ? 'PA pressure ↓ · ventricular function ↑' : 'Thin smooth muscle · wide lumen';
    s += S.rozet(dar ? 190 : 320, dar ? 296 : 290, rz, { dolgu: col + '-soft', renk: col });
    return s;
  }
  VIZ.kl05c_pvr = (el) => SEKIL.sahne(el, {
    baslik: 'Pulmonary arteriole: factors that raise PVR and vasodilators',
    vb: [640, 305], vbDar: [380, 312], hareket: true, sure: 7,
    secenek: { id: 'm', ad: 'Factor or agent', liste: Object.keys(PVR).map((d) => ({ d, ad: PVR[d].ad })) },
    ciz: pvrCiz,
    metin: (p) => PVR[p.m].metin
  });

  /* ---------- 4) Laparoskopi: pnömoperitonyum, diyafram, karina, IVC ---------- */
  function lapMetin(p) {
    const yuksek = p.iap > 25;
    let m = '';
    if (p.iap === 0) m += 'At an insufflation pressure of 0 there is no pneumoperitoneum; only the effects of position are seen. [[K7 s. 1010–1011]] ';
    else if (!yuksek) m += `A moderate insufflation pressure (${p.iap} cmH₂O) pushes the diaphragm upwards, reduces lung compliance and FRC and raises peak inspiratory pressure; because blood is pushed from the abdomen to the chest, heart rate, CVP and cardiac output are usually unchanged or slightly increased. [[K7 s. 1010–1011]] `;
    else m += `A high insufflation pressure (${p.iap} cmH₂O > 25 cmH₂O / 18 mmHg) collapses the inferior vena cava and impairs venous return, reducing preload and cardiac output in some patients; it may also cause intra-abdominal compartment syndrome and impaired renal perfusion. [[K7 s. 1011]] `;
    if (p.pos === 'trend') m += 'The Trendelenburg (head-down) position pushes the abdominal organs and diaphragm upwards and further reduces FRC, total lung volume and compliance; it shifts the trachea upwards and may cause a tube fixed at the mouth to enter the right main bronchus, and insufflation increases this shift; although it increases preload, MAP and cardiac output are unchanged or fall through baroreceptor reflexes. [[K7 s. 1010–1011]]';
    else if (p.pos === 'ters') m += 'Reverse Trendelenburg (head-up) reverses the respiratory effects, but reduces preload, cardiac output and mean arterial pressure. [[K7 s. 1010–1011]]';
    else if (p.iap > 0) m += 'CO₂ absorbed from the peritoneum because of its high solubility, and small tidal volumes due to low compliance, raise PaCO₂ and lower arterial pH. [[K7 s. 1010]]';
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
    s += S.t(xc + 4, 92, 'Carina', { a: 'middle', c: 'k' }) + S.t(30, 104, 'Tube', { a: 'middle', c: 'k b', renk: 'accent' });
    if (risk) s += S.rozet(66, 150, 'Right main bronchus!', { dolgu: 'crit-soft', renk: 'crit' });
    s += S.t(92, 174, 'Lung', { a: 'middle', c: 'k b', renk: 'basic' });
    /* karın boşluğu (pnömoperitonyum) */
    const A0 = [dX + 26, 62], A1 = [dX + 90, 62 - bul], A2 = [330, 62 - bul], A3 = [362, 84];
    s += P(S, `M${n1(A0[0])} 62C${n1(A1[0])} ${n1(A1[1])} ${A2[0]} ${n1(A2[1])} 362 84C384 120 384 214 362 238L${n1(dX + 26)} 238Q${n1(dX - 30)} 150 ${n1(dX + 26)} 62Z`, { dolgu: on ? (yuk ? 'crit-soft' : 'warn-soft') : 'paper', renk: 'muted', w: 2, op: 0.95 });
    [ [dX + 58, 212, 28, 14], [dX + 108, 206, 26, 13], [dX + 84, 188, 20, 10] ].forEach(([x, y, a, b]) => { s += elips(S, x, y, a, b, { dolgu: 'clin-soft', renk: 'clin', w: 1.3 }); });
    s += elips(S, 356, 222, 13, 10, { dolgu: yuk ? 'crit-soft' : 'ok-soft', renk: yuk ? 'crit' : 'ok', w: 1.5 }) + S.t(350, 204, 'Kidney', { a: 'middle', c: 'k' });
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
    s += S.t(372, 254, yuk ? 'IVC collapse' : 'IVC', { a: 'end', c: 'b k', renk: yuk ? 'crit' : 'basic' });
    s += elips(S, dX - 38, 196, 30, 22, { r: -25, dolgu: 'crit-soft', renk: 'crit', w: 1.6 }) + S.t(dX - 38, 201, 'Heart', { a: 'middle', c: 'k b' });
    /* diyafram */
    s += P(S, `M${n1(dX + 26)} 62Q${n1(dX - 30)} 150 ${n1(dX + 26)} 238`, { renk: 'accent', w: 4 });
    s += S.t(dX - 6, 150, 'Diaphragm', { a: 'end', c: 'k b', renk: 'accent' });
    if (on) s += S.t(260, 128 - bul * 0.4, 'Pneumoperitoneum', { a: 'middle', c: 'k b', renk: yuk ? 'crit' : 'warn' });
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
    s += S.t(x0 + w / 2, y0 + h + 36, 'Insufflation pressure (cmH₂O)', { a: 'middle', c: 'k' });
    s += S.t(x0 - 10, y0 + h / 2, 'Cardiac output', { a: 'middle', c: 'k', r: -90 });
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
    if (on || p.pos === 'trend') rz.push(['FRC ↓ · compliance ↓', 'basic']);
    else if (p.pos === 'ters') rz.push(['Respiratory effect reversed', 'basic']);
    if (on) rz.push(['CO₂ absorption → PaCO₂ ↑', 'warn']);
    if (yuk) rz.push(['IVC collapse → preload ↓', 'crit']);
    else if (p.pos === 'ters') rz.push(['Preload, output, MAP ↓', 'clin']);
    else if (p.pos === 'trend') rz.push(['Preload ↑ · MAP/output ↔ ↓', 'clin']);
    else if (on) rz.push(['Output ↔ or slightly ↑', 'ok']);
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
    baslik: 'Pneumoperitoneum and patient position in laparoscopy',
    vb: [640, 352], vbDar: [380, 600], hareket: true, sure: 20,
    secenek: { id: 'pos', ad: 'Patient position', liste: [{ d: 'duz', ad: 'Flat (insufflation)' }, { d: 'trend', ad: 'Trendelenburg' }, { d: 'ters', ad: 'Reverse Trendelenburg' }] },
    param: [{ id: 'iap', ad: 'Insufflation pressure (collapse threshold >25 cmH₂O / 18 mmHg)', min: 0, max: 28, adim: 2, deger: 14, birim: 'cmH₂O' }],
    ciz: lapCiz,
    metin: lapMetin
  });

  /* ---------- 5) Olgu: kapnogram, PaCO₂ ve EKG olayları ---------- */
  const OL = {
    ins: {
      ad: 'CO₂ absorption', ev: [ [0.2, 'Insufflation'] ],
      pa: (u) => 0.5 + (u > 0.2 ? 0.2 * (1 - Math.exp(-(u - 0.2) * 7)) : 0),
      et: (u) => OL.ins.pa(u) - 0.07,
      metin: 'CO₂ absorbed from the peritoneum and small tidal volumes due to low compliance raise PaCO₂ and lower pH. [[K7 s. 1010]] In a healthy patient the PaCO₂–ETCO₂ gradient usually remains constant, so ETCO₂ is an adequate guide to the minute ventilation needed to maintain normocarbia; large tidal volumes are avoided because of high peak pressure and movement of the surgical field. [[K7 s. 1012]] Correcting hypercarbia by increasing tidal volume or respiratory rate raises mean intrathoracic and PA pressure. [[K7 s. 1011]]'
    },
    debi: {
      ad: 'Fall in output', ev: [ [0.35, 'Output ↓'] ],
      pa: () => 0.6,
      et: (u) => (u < 0.35 ? 0.53 : 0.53 - 0.22 * (1 - Math.exp(-(u - 0.35) * 9))),
      metin: 'If high inflation pressure, reverse Trendelenburg or gas embolism reduces cardiac output, lung perfusion falls; alveolar dead space increases and the PaCO₂–ETCO₂ gradient widens. In this case ETCO₂ falls but no longer reflects PaCO₂ accurately. [[K7 s. 1012]]'
    },
    co2e: {
      ad: 'Venous CO₂ embolism', ev: [ [0.3, 'CO₂ embolism'], [0.62, 'Treatment'] ],
      pa: (u) => (u < 0.3 ? 0.55 : 0.55 + 0.1 * (1 - Math.exp(-(u - 0.3) * 10))),
      et: (u) => (u < 0.3 ? 0.48 : u < 0.62 ? 0.48 + 0.17 * Math.exp(-(((u - 0.36) / 0.04) ** 2)) - 0.22 * cl((u - 0.38) / 0.1) : 0.26 + 0.2 * (1 - Math.exp(-(u - 0.62) * 9))),
      hava: (u) => (u < 0.3 ? 0.48 : 0.48 - 0.22 * cl((u - 0.3) / 0.08)),
      metin: 'CO₂ escaping into an open vein can cause hypoxaemia, pulmonary hypertension, pulmonary oedema and cardiovascular collapse; unlike air embolism, ETCO₂ may transiently rise. Treatment: release the pneumoperitoneum immediately, discontinue N₂O, place a central venous catheter for gas aspiration and put the patient head-down in the left lateral decubitus position. [[K7 s. 1013]]'
    },
    vagal: {
      ad: 'Vagal bradycardia', ev: [ [0.3, 'Trocar'], [0.62, 'Atropine'] ],
      pa: () => 0.55, et: () => 0.48,
      metin: 'Trocar insertion, peritoneal insufflation or organ manipulation can cause bradycardia and possible sinus arrest through vagal stimulation. Most episodes resolve spontaneously; if necessary the stimulus is removed (release the pneumoperitoneum) and atropine sulphate is given. [[K7 s. 1013]]'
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
    s += S.t(X0, 34, 'CO₂ (capnogram)', { c: 'k b' }) + S.t(X0, 190, 'ECG', { c: 'k b' });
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
    const lj = [ ['cizgi', 'ok', 'ETCO₂ (capnogram)'], ['kesik', 'crit', 'PaCO₂'], ['alan', 'warn-soft', 'PaCO₂–ETCO₂ gradient'] ];
    if (o.hava) lj.push(['kesik', 'muted', 'ETCO₂ in air embolism']);
    lj.forEach(([tip, c, ad], i) => {
      const x = dar ? 18 : 24 + (i % 2) * 300, y = dar ? fy + 34 + i * 26 : fy + 28 + Math.floor(i / 2) * 24;
      s += tip === 'alan' ? S.kutu(x, y - 10, 26, 12, { r: 2, dolgu: c, renk: 'warn' }) : S.cizgi([ [x, y - 4], [x + 26, y - 4] ], { renk: c, w: 2.4, kesik: tip === 'kesik' });
      s += S.t(x + 34, y, ad, { c: 'k' });
    });
    return s;
  }
  VIZ.kl05c_olgu = (el) => SEKIL.sahne(el, {
    baslik: 'Case: capnogram and cardiac rhythm changes in laparoscopy',
    vb: [640, 320], vbDar: [380, 394], hareket: true, sure: 10,
    secenek: { id: 's', ad: 'Event', liste: Object.keys(OL).map((d) => ({ d, ad: OL[d].ad })) },
    ciz: olguCiz,
    metin: (p) => OL[p.s].metin
  });
})();
