(function () {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});

  /* ---------- 1) Hiperekstansiyon pozisyonu (resim; K7 Şekil 32–3 konusu) ---------- */
  VIZ.kl12b_pozisyon = el => SEKIL.cizim(el, {
    baslik:'Hyperextension in pelvic surgery',
    giris:'Examine the table break and the position of the pelvis and head end relative to each other. [[K7 s. 1311–1312]]',
    gorunumler:[{ad:'Lateral view', resim:'../img/klinik/12b-pozisyon.webp', en:1024, boy:683,
      noktalar:[
        nokta(464,289,'Table break','With the patient supine, the iliac crest is placed over the break point of the table. [[K7 s. 1311]]'),
        nokta(451,223,'Level of the iliac crest','When the table is extended, the distance between the iliac crest and the costal margin increases, but excessive strain must not be put on the back. [[K7 s. 1311]]'),
        nokta(80,471,'Head end','The table is also tilted head-down to bring the surgical field into a horizontal position. [[K7 s. 1311–1312]]')
      ]}]
  });
  VIZ.kl12b_trend = el => SEKIL.cizim(el, {
    baslik:'Steep Trendelenburg in robotic prostatectomy',
    giris:'Examine the position of the head and neck, then think about which finding becomes important at extubation. [[K7 s. 1314]]',
    gorunumler:[{ad:'Lateral view',resim:'../img/klinik/12b-trendelenburg.webp',en:1024,boy:1024,
      noktalar:[
        nokta(122,718,'Head and eyes','Steep Trendelenburg can raise intraocular pressure, and visual loss due to ischaemic optic neuropathy or retinal detachment has been reported. [[K7 s. 1314]]'),
        nokta(200,741,'Neck and airway','Oedema in the head and neck tissues can affect the upper airway, and respiratory distress may develop after extubation. [[K7 s. 1314]]'),
        nokta(800,387,'Table tilt','A head-down tilt, often greater than 30°, is used to expose the pelvis, and the time spent in this position should be reported to the surgeon. [[K7 s. 1314]]')
      ]}]
  });

  /* ---------- ortak çizim yardımcıları ---------- */
  // Catmull-Rom: noktalardan yumuşak eğri (kapalı ya da açık)
  function kr(pts, kapali, n) {
    n = n || 10; const N = pts.length, out = [];
    const g = i => kapali ? pts[(i + N) % N] : pts[Math.max(0, Math.min(N - 1, i))];
    const son = kapali ? N : N - 1;
    for (let i = 0; i < son; i++) {
      const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
      for (let k = 0; k < n; k++) {
        const u = k / n, u2 = u * u, u3 = u2 * u;
        out.push([0, 1].map(j => 0.5 * (2 * b[j] + (-a[j] + c[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u2 + (-a[j] + 3 * b[j] - 3 * c[j] + d[j]) * u3)));
      }
    }
    if (!kapali) out.push(pts[N - 1]);
    return out;
  }
  const dd = (pts, kapali) => 'M' + kr(pts, kapali).map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + (kapali ? 'Z' : '');
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.d || 'none')};stroke:${S.renk(o.c || 'ink')};stroke-width:${o.w ?? 2};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:' + o.k : ''}${o.op != null ? ';opacity:' + o.op : ''}"/>`;
  const sek = (S, pts, o) => P(S, dd(pts, true), o);
  const hat = (S, pts, o) => P(S, dd(pts, false), o);
  const boru = (S, pts, renk, w, op) => hat(S, pts, {c: renk, w, op}) + hat(S, pts, {c: renk + '-soft', w: w - 4, op});
  const kemik = (S, pts, w) => hat(S, pts, {c: 'muted', w: w + 3}) + hat(S, pts, {c: 'chip', w});
  const elips = (cx, cy, rx, ry) => Array.from({length: 12}, (_, i) => [cx + rx * Math.cos(i * Math.PI / 6), cy + ry * Math.sin(i * Math.PI / 6)]);
  const ayna = (pts, m) => pts.map(([x, y]) => [m - x, y]);
  const g = (ic, op) => `<g${op != null ? ` opacity="${op}"` : ''}>${ic}</g>`;
  const hale = ic => `<g class="kl12b-hale">${ic}</g>`;
  const yolda = (S, pts, t, hiz, n, r, renk, cizgi) => {
    let s = '';
    for (let k = 0; k < n; k++) {
      const q = S.boyunca(pts, ((t * hiz) + k / n) % 1);
      s += S.daire(q[0], q[1], r, {dolgu: renk, renk: cizgi || renk, w: 1.4});
    }
    return s;
  };
  // geniş ekranda anatomi solda, okuma paneli sağda; dar ekranda panel altta
  const yer = (S, ah, anat, panel) => S.dar
    ? `<g transform="translate(10 6)">${anat}</g>` + panel(20, ah + 30, 340)
    : `<g transform="translate(6 8)">${anat}</g>` + panel(394, 34, 236);
  function olcek(S, x, y, w, o) {
    const X = v => x + (v - o.min) / (o.max - o.min) * w;
    const yaz = v => String(v);
    let s = S.t(x, y, o.ad, {c: 'k b'}) + S.kutu(x, y + 10, w, 12, {dolgu: 'chip', renk: 'line', r: 6});
    if (o.bant) s += S.kutu(X(o.bant[0]), y + 10, X(o.bant[1]) - X(o.bant[0]), 12, {dolgu: (o.br || 'ok') + '-soft', renk: o.br || 'ok', r: 6});
    (o.isaret || []).forEach(v => { s += S.cizgi([ [X(v), y + 24], [X(v), y + 29] ], {renk: 'muted', w: 1.2}) + S.t(X(v), y + 44, yaz(v), {a: 'middle', c: 'k m'}); });
    if (o.ok) s += S.ok([ [X(o.ok[0]), y + 16], [X(o.ok[1]), y + 16] ], {renk: 'crit', w: 3});
    return s;
  }
  function lej(S, x, y, items, lh) {
    lh = lh || 26;
    return items.map((it, i) => {
      const yy = y + i * lh, r = it.renk || 'ink';
      const m = it.tip === 'cizgi' ? S.cizgi([ [x, yy - 5], [x + 18, yy - 5] ], {renk: r, w: 4, kesik: it.kesik})
        : it.tip === 'halka' ? S.daire(x + 9, yy - 5, 5.5, {dolgu: 'paper', renk: r, w: 2.2})
        : S.daire(x + 9, yy - 5, 6, {dolgu: r, renk: r});
      return g(m + S.t(x + 28, yy, it.ad, {c: 'k' + (it.b ? ' b' : '')}), it.soluk ? 0.35 : null);
    }).join('');
  }

  /* ---------- 2) Prostatektomi: sagittal pelvis kesiti ---------- */
  const VEN = kr([ [112,196], [104,165], [98,125], [92,85], [88,45], [86,8] ]);
  const PLEKSUS = [ [ [104,152],[114,166],[108,180],[120,194],[128,214] ], [ [112,150],[122,164],[116,178],[128,192],[136,212] ], [ [96,158],[106,172],[100,186],[112,200],[118,222] ] ];
  function pelvisSagittal(S, t, mod) {
    const nab = 1 + 0.25 * Math.sin(t * 4);
    let s = hat(S, [ [40,6],[44,60],[50,120],[62,158] ], {c: 'muted', w: 18}) + hat(S, [ [40,6],[44,60],[50,120],[62,158] ], {c: 'crit-soft', w: 14});
    if (mod === 'robot') {
      const sis = 1 + 0.04 * Math.sin(t * 2);
      s += `<g transform="translate(160 60) scale(${sis.toFixed(3)}) translate(-160 -60)">` + sek(S, [ [66,22],[72,70],[100,86],[150,66],[205,74],[226,110],[246,128],[258,96],[262,22],[160,12] ], {d: 'accent-soft', c: 'accent', w: 1.5, op: 0.9}) + '</g>';
      for (let k = 0; k < 9; k++) { const x = 90 + (k * 19) % 160, y = 26 + (k * 13) % 36 + 4 * Math.sin(t * 2 + k); s += S.daire(x, y, 2.6, {dolgu: 'accent', renk: 'accent', w: 1}); }
      [ [ [0,32],[84,50] ], [ [0,86],[66,92] ], [ [6,140],[70,128] ] ].forEach(tr => { s += S.cizgi(tr, {renk: 'muted', w: 7}) + S.cizgi(tr, {renk: 'chip', w: 3}); });
    }
    s += hat(S, [ [62,20],[70,70],[100,88],[150,68],[205,76],[226,120],[232,160],[246,140],[258,100],[268,20] ], {c: 'muted', w: 1.4, k: '4 4'});
    s += kemik(S, [ [300,15],[318,80],[314,150],[296,200],[264,240],[238,258] ], 16);
    const rek = [ [262,20],[264,80],[258,130],[245,170],[226,215],[204,262] ];
    s += hat(S, rek, {c: 'muted', w: 30}) + hat(S, rek, {c: 'crit-soft', w: 26}) + hat(S, rek, {c: 'muted', w: 1.5, k: '2 6'});
    s += sek(S, [ [118,92],[104,128],[118,160],[160,176],[204,160],[218,120],[196,82],[150,74] ], {d: 'warn-soft', c: 'warn', w: 2});
    s += sek(S, [ [200,166],[222,150],[238,140],[236,152],[216,174] ], {d: 'clin-soft', c: 'clin', w: 1.5});
    s += sek(S, [ [134,174],[130,198],[150,218],[178,216],[192,194],[184,174],[160,168] ], {d: 'clin-soft', c: 'clin', w: 2});
    s += hat(S, [ [160,172],[160,200],[156,222],[150,236] ], {c: 'warn', w: 3});
    s += sek(S, [ [90,144],[102,160],[102,196],[90,208],[78,196],[76,160] ], {d: 'chip', c: 'muted', w: 2});
    const acik = mod === 'acik';
    PLEKSUS.forEach(pl => { s += hat(S, pl, {c: 'basic', w: acik ? 2.6 * nab : 2, op: acik ? 1 : 0.55}); });
    s += P(S, 'M' + VEN.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L'), {c: 'basic', w: 3, op: acik ? 1 : 0.3});
    const orsi = mod === 'orsi';
    s += g(sek(S, [ [100,242],[86,262],[92,286],[112,294],[132,286],[136,262],[124,244] ], {d: 'crit-soft', c: orsi ? 'clin' : 'muted', w: orsi ? 2.4 : 1.6})
      + sek(S, elips(112, 271, 12, 15), {d: orsi ? 'clin-soft' : 'paper', c: 'clin', w: 1.8})
      + hat(S, [ [112,256],[100,240],[86,218],[74,196],[64,172] ], {c: 'clin', w: orsi ? 3.4 : 2.4}), orsi ? null : 0.6);
    if (acik) {
      s += hat(S, [ [44,70],[48,140] ], {c: 'crit', w: 3, k: '6 4'});
      for (let k = 0; k < 5; k++) { const q = S.boyunca(VEN, ((t * 0.22) + k / 5) % 1); s += S.daire(q[0], q[1], 4.2, {dolgu: 'paper', renk: 'basic', w: 1.8}); }
    }
    if (orsi) s += hat(S, [ [92,286],[112,294],[132,286] ], {c: 'crit', w: 3, k: '6 4'});
    s += hale(S.t(160, 128, 'Bladder', {a: 'middle', c: 'k b'}) + S.t(161, 200, 'Prostate', {a: 'middle', c: 'k b'})
      + S.t(266, 92, 'Rectum', {a: 'middle', c: 'k', r: 84}) + S.t(74, 200, 'Pubis', {a: 'end', c: 'k'})
      + S.t(148, 290, 'Testis', {c: 'k'}) + (acik ? S.t(6, 106, 'Incision', {c: 'k b', renk: 'crit'}) + S.t(98, 20, 'To the heart', {c: 'k', renk: 'basic'}) : '')
      + (mod === 'robot' ? S.t(170, 46, 'CO₂', {a: 'middle', c: 'b', renk: 'accent'}) : ''));
    s += S.cizgi([ [66,226],[106,200] ], {renk: 'basic', w: 1.2}) + hale(S.t(4, 234, 'Venous plexus', {c: 'k', renk: 'basic'}));
    return s;
  }
  const PROSTAT_PANEL = {
    acik: {o: {ad: 'Typical blood loss &lt; 500 mL', min: 0, max: 1000, bant: [0, 500], isaret: [500]},
      l: [{tip: 'halka', renk: 'basic', ad: 'Air → venous air embolism'}, {renk: 'basic', ad: 'Afterwards DVT and PE'}, {tip: 'cizgi', kesik: true, renk: 'crit', ad: 'Lower midline incision'}, {renk: 'accent', ad: 'Neuraxial block: T6'}]},
    robot: {o: {ad: 'Head-down tilt > 30°', min: 0, max: 45, bant: [30, 45], br: 'crit', isaret: [30]},
      l: [{renk: 'accent', ad: 'CO₂ pneumoperitoneum'}, {tip: 'cizgi', renk: 'muted', ad: 'Trocars'}, {renk: 'crit', ad: 'Avoid N₂O: it can distend the bowel'}, {renk: 'basic', ad: 'Head and neck oedema, IOP ↑'}]},
    orsi: {o: {ad: 'Procedure duration (min)', min: 0, max: 60, bant: [20, 45], br: 'clin', isaret: [20, 45]},
      l: [{tip: 'cizgi', kesik: true, renk: 'crit', ad: 'Single midline scrotal incision'}, {renk: 'clin', ad: 'Both testes removed'}, {renk: 'accent', ad: 'General anaesthesia with an LMA or spinal anaesthesia'}]}
  };
  VIZ.kl12b_prostat = el => SEKIL.sahne(el, {
    baslik: 'Prostatectomy and orchidectomy on a sagittal pelvic section', vb: [640, 312], vbDar: [380, 520], hareket: true,
    secenek: {id: 'm', ad: 'Select the procedure', liste: [{d: 'acik', ad: 'Open retropubic'}, {d: 'robot', ad: 'Robotic'}, {d: 'orsi', ad: 'Bilateral orchidectomy'}]},
    ciz: (S, t, p) => yer(S, 300, pelvisSagittal(S, t, p.m), (x, y, w) => olcek(S, x, y, w, PROSTAT_PANEL[p.m].o) + lej(S, x, y + 82, PROSTAT_PANEL[p.m].l)),
    metin: p => KL12B_DALLAR.prostat[{acik: 0, robot: 1, orsi: 2}[p.m]][3]
  });

  /* ---------- 3) TURBT: koter → obturator siniri → adduksiyon ---------- */
  const SINIR = kr([ [72,10],[86,60],[96,110],[98,140],[90,180],[70,210],[48,236],[24,262] ]);
  const SINIR_ALT = SINIR.slice(SINIR.findIndex(q => q[1] >= 128));
  function mesaneKoronal(S, t, mod) {
    const c = t % 3.2, koter = c < 0.7, yanit = mod !== 'nmb' && c > 1.8 && c < 2.9;
    let s = '';
    [false, true].forEach(sag => {
      const m = pts => sag ? ayna(pts, 360) : pts;
      s += kemik(S, m([ [26,8],[40,60],[52,110],[60,150],[64,184] ]), 16);
      s += hat(S, m(elips(58, 214, 18, 26)), {c: 'muted', w: 13}) + P(S, dd(m(elips(58, 214, 18, 26)), true), {c: 'chip', w: 9});
      s += sek(S, m([ [62,118],[80,134],[88,180],[74,206],[64,178] ]), {d: 'crit-soft', c: 'crit', w: 1, op: 0.55});
    });
    s += hat(S, ayna([ [72,10],[86,60],[96,110],[98,140],[90,180],[70,210],[48,236],[24,262] ], 360), {c: 'accent', w: 2.4, op: 0.4});
    s += sek(S, [ [112,118],[118,82],[180,70],[242,82],[248,118],[238,170],[180,200],[122,170] ], {d: 'warn-soft', c: 'warn', w: 2.5});
    s += sek(S, elips(180, 214, 30, 17), {d: 'clin-soft', c: 'clin', w: 1.8}) + hat(S, [ [180,198],[180,232],[180,268] ], {c: 'warn', w: 3});
    s += sek(S, [ [115,114],[124,108],[133,114],[136,126],[131,138],[120,142],[114,132] ], {d: 'crit-soft', c: 'crit', w: 2});
    s += P(S, 'M' + SINIR.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L'), {c: 'accent', w: 3.2});
    s += S.cizgi([ [216,272],[140,130] ], {renk: 'muted', w: 10}) + S.cizgi([ [216,272],[140,130] ], {renk: 'chip', w: 6});
    s += `<path d="M135 136 A7 7 0 1 1 145 124" style="fill:none;stroke:${S.renk(koter ? 'crit' : 'muted')};stroke-width:2.4"/>`;
    if (koter) for (let k = 0; k < 7; k++) { const a = k * 0.9 + t * 9; s += S.cizgi([ [138 + 6 * Math.cos(a), 128 + 6 * Math.sin(a)], [138 + 15 * Math.cos(a), 128 + 15 * Math.sin(a)] ], {renk: 'accent', w: 2}); }
    if (c > 0.5 && c < 1.85) { const q = S.boyunca(SINIR_ALT, Math.min(1, (c - 0.5) / 1.3)); s += S.daire(q[0], q[1], 9, {dolgu: 'accent-soft', renk: 'accent', w: 1}) + S.daire(q[0], q[1], 4.5, {dolgu: 'accent', renk: 'accent'}); }
    if (yanit) s += S.ok([ [8,226],[22,250],[60,262] ], {renk: 'crit', w: 3.5}) + hale(S.t(4, 214, 'Adduction', {c: 'k b', renk: 'crit'}));
    if (mod === 'nmb' && c > 1.8) s += S.cizgi([ [16,252],[34,270] ], {renk: 'ok', w: 3}) + S.cizgi([ [34,252],[16,270] ], {renk: 'ok', w: 3}) + hale(S.t(61, 265, 'No response', {c: 'k b', renk: 'ok'}));
    s += hale(S.t(195, 142, 'Bladder', {a: 'middle', c: 'k b'}) + S.t(140, 104, 'Tumour', {c: 'k', renk: 'crit'})
      + S.t(102, 30, 'Obturator nerve', {c: 'k b', renk: 'accent'}) + S.t(222, 256, 'Resectoscope', {c: 'k'}) + S.t(214, 220, 'Prostate', {c: 'k'}));
    return s;
  }
  function kasIzi(S, x, y, w, t, mod) {
    const c = t % 3.2, h = 56, X = v => x + v / 3.2 * w;
    let pts = [], s = S.t(x, y, 'Adductor muscle response', {c: 'k b'});
    for (let v = 0; v <= 3.2; v += 0.02) {
      let a = v < 0.7 ? 2.5 * Math.sin(v * 140) : 0;
      if (mod !== 'nmb' && v > 1.8 && v < 2.9) a += 22 * Math.sin((v - 1.8) / 1.1 * Math.PI) * (0.75 + 0.25 * Math.sin(v * 90));
      pts.push([X(v), y + 14 + h / 2 - a]);
    }
    s += S.kutu(x, y + 12, w, h + 4, {dolgu: 'paper', renk: 'line', r: 6});
    s += S.cizgi(pts, {renk: 'line', w: 1.4}) + S.cizgi(pts.filter(q => q[0] <= X(c)), {renk: mod === 'nmb' ? 'ok' : 'crit', w: 2});
    s += S.t(x + 4, y + h + 32, 'cautery', {c: 'k m'}) + S.t(X(1.85), y + h + 32, 'nerve → muscle', {c: 'k m'});
    return s;
  }
  VIZ.kl12b_mesane = el => SEKIL.sahne(el, {
    baslik: 'Obturator nerve stimulation in lateral wall TURBT', vb: [640, 290], vbDar: [380, 540], hareket: true,
    secenek: {id: 'm', ad: 'Anaesthesia', liste: [{d: 'spinal', ad: 'Spinal'}, {d: 'ga', ad: 'General, no muscle relaxant'}, {d: 'nmb', ad: 'General + neuromuscular block'}]},
    ciz: (S, t, p) => yer(S, 278, mesaneKoronal(S, t, p.m), (x, y, w) => kasIzi(S, x, y, w, t, p.m)
      + lej(S, x, y + 120, [{tip: 'cizgi', renk: 'accent', ad: 'Obturator nerve'}, {renk: 'crit', ad: 'Lateral wall tumour'}, {tip: 'cizgi', renk: 'muted', ad: 'Resectoscope with diathermy'}, {renk: 'warn', ad: 'Significant fluid absorption: rare'}])),
    metin: p => ({
      spinal: 'A tumour on the lateral wall may lie next to the obturator nerve. Under spinal anaesthesia, diathermy current stimulates this nerve and the legs suddenly adduct. [[K7 s. 1315]]',
      ga: 'In general anaesthesia without a muscle relaxant, the same stimulation produces adduction, and the patient\'s knee may strike the surgeon. [[K7 s. 1315]]',
      nmb: 'For this reason, unlike TURP, TURBT is performed more often with general anaesthesia and neuromuscular block. [[K7 s. 1315]] Absorption of a significant amount of irrigation fluid is rare in TURBT. [[K7 s. 1316]]'
    })[p.m]
  });

  /* ---------- 4) Üriner diversiyon: konduit, idrar teması ve serum ---------- */
  const BOBREK = [ [60,14],[80,22],[84,44],[76,56],[82,74],[70,88],[48,84],[38,52],[44,24] ];
  const URL = kr([ [78,58],[96,90],[116,120],[126,146] ]), URR = kr(ayna([ [78,58],[100,90],[146,120],[220,140],[234,148] ], 360));
  const KONDUIT = kr([ [124,152],[170,148],[220,156],[270,150],[322,152],[340,152] ]);
  function diversiyon(S, t, p) {
    const hiz = 0.05 + 0.05 * p.akim, k = (6 - p.akim) / 5, jej = p.seg === 'jej';
    let s = sek(S, [ [150,166],[300,166],[236,238],[204,238] ], {d: 'accent-soft', c: 'accent', w: 1, op: 0.6});
    [ [168,168],[214,170],[262,168] ].forEach(q => { s += hat(S, [ [220,238],[ (q[0] + 220) / 2, 205 ], q], {c: 'crit', w: 2, op: 0.8}); });
    s += sek(S, BOBREK, {d: 'crit-soft', c: 'muted', w: 2}) + sek(S, ayna(BOBREK, 360), {d: 'crit-soft', c: 'muted', w: 2});
    s += P(S, 'M' + URL.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L'), {c: 'warn', w: 3}) + P(S, 'M' + URR.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L'), {c: 'warn', w: 3});
    s += hat(S, [ [329,96],[329,222] ], {c: 'muted', w: 16}) + hat(S, [ [329,96],[329,222] ], {c: 'crit-soft', w: 12});
    s += hat(S, KONDUIT.slice(0, -8), {c: 'crit', w: jej ? 26 : 32}) + hat(S, KONDUIT.slice(0, -8), {c: 'crit-soft', w: jej ? 22 : 28});
    s += S.daire(124, 152, jej ? 12 : 15, {dolgu: 'crit-soft', renk: 'crit', w: 2}) + hat(S, KONDUIT.slice(0, -8), {c: 'warn-soft', w: 8});
    for (let x = 140; x < 316; x += 12) s += S.cizgi([ [x, 152 - (jej ? 10 : 13)], [x + 4, 152 - (jej ? 5 : 7)] ], {renk: 'crit', w: 1.2});
    s += sek(S, elips(342, 152, 6, 13), {d: 'crit-soft', c: 'crit', w: 1.6}) + sek(S, [ [346,132],[358,140],[358,212],[350,222],[344,214],[344,170] ], {d: 'none', c: 'muted', w: 1.4, op: 0.8});
    s += yolda(S, URL, t, hiz, 3, 3.2, 'warn') + yolda(S, URR, t, hiz * 0.8, 4, 3.2, 'warn') + yolda(S, KONDUIT, t, hiz * 0.7, 6, 3.6, 'warn');
    const iyon = jej ? [ ['Na⁺', 'basic', -1], ['Cl⁻', 'clin', -1], ['K⁺', 'crit', 1] ] : [ ['Cl⁻', 'clin', 1] ];
    iyon.forEach(([ad, r, yon], i) => {
      const x = (jej ? 172 + i * 52 : 222), y0 = yon > 0 ? 164 : 200, y1 = yon > 0 ? 200 : 164;
      s += S.ok([ [x - 14, y0], [x - 14, y1] ], {renk: r, w: 1.2 + 3 * k});
      const u = ((t * (0.35 + 0.3 * k)) + i * 0.33) % 1, y = S.lerp(y0, y1, u);
      s += g(hale(S.t(x - 8, y + 5, ad, {c: 'k b', renk: r})), (0.3 + 0.7 * k).toFixed(2));
    });
    s += hale(S.t(60, 108, 'Kidney', {a: 'middle', c: 'k'}) + S.t(226, 132, jej ? 'Jejunal conduit' : 'Ileal/colonic conduit', {a: 'middle', c: 'k b'})
      + S.t(338, 120, 'Stoma', {a: 'middle', c: 'k'}) + S.t(220, 252, 'Mesentery preserved', {a: 'middle', c: 'k m'}));
    return s;
  }
  function serum(S, x, y, w, p) {
    const k = (6 - p.akim) / 5, jej = p.seg === 'jej', L = 10 + 34 * k, y0 = y + 66;
    const yon = jej ? {Na: -1, Cl: -1, K: 1, pH: -1} : {Na: 0, Cl: 1, K: 0, pH: -1};
    let s = S.t(x, y, 'Expected changes in serum electrolytes', {c: 'k b'}) + S.cizgi([ [x, y0], [x + w, y0] ], {renk: 'line', w: 1.4});
    [ ['Na', 'Na⁺', 'basic'], ['Cl', 'Cl⁻', 'clin'], ['K', 'K⁺', 'crit'], ['pH', 'pH', 'accent'] ].forEach(([id, ad, r], i) => {
      const cx = x + w * (i + 0.5) / 4, v = yon[id];
      s += v ? S.ok([ [cx, y0], [cx, y0 - v * L] ], {renk: r, w: 5}) : S.cizgi([ [cx - 10, y0], [cx + 10, y0] ], {renk: 'muted', w: 4});
      s += S.t(cx, y0 + 66, ad, {a: 'middle', c: 'b', renk: r});
    });
    const temas = p.akim <= 2 ? 'long' : p.akim >= 4 ? 'short' : 'mid';
    return s + lej(S, x, y + 164, [{renk: 'warn', ad: 'Urine–mucosa contact: ' + temas, b: true}, {tip: 'halka', renk: 'warn', ad: 'Aim: hydration, brisk urine flow'}]);
  }
  VIZ.kl12b_diversiyon = el => SEKIL.sahne(el, {
    baslik: 'Urine contact and electrolytes in an ileal or jejunal conduit', vb: [640, 262], vbDar: [380, 500], hareket: true,
    secenek: {id: 'seg', ad: 'Bowel segment', liste: [{d: 'jej', ad: 'Jejunum'}, {d: 'ile', ad: 'Ileum or colon'}]},
    param: [{id: 'akim', ad: 'Urine flow (relative)', min: 1, max: 5, adim: 1, deger: 2}],
    ciz: (S, t, p) => yer(S, 256, diversiyon(S, t, p), (x, y, w) => serum(S, x, y, w, p)),
    metin: p => (p.akim <= 2 ? 'As flow slows, urine stays in contact with the bowel mucosa for longer. [[K7 s. 1317]] ' : 'Brisk urine flow and temporary ureteric stents shorten the contact. [[K7 s. 1317]] ') + KL12B_DALLAR.diversiyon[p.seg === 'jej' ? 0 : 1][3]
  });

  /* ---------- karar ağacı (testis, derlenme vakası) ---------- */
  // düğüm: {tip:'eylem'|'karar', x, yy (geniş ekran konumu), w/h ya da hw/hh, sat: satırlar}
  const ey = (x, y, w, h, sat) => ({tip: 'eylem', x, yy: y, w, h, sat});
  const ka = (x, y, hw, hh, sat) => ({tip: 'karar', x, yy: y, hw, hh, sat});
  function agacCiz(S, A, sec) {
    const D = {};
    Object.keys(A.dugum).forEach(id => { const n = A.dugum[id]; D[id] = Object.assign({}, n, {y: n.yy, satir: n.sat}); });
    return agac2(S, {dugum: D, kenar: A.kenar, yollar: A.yollar}, sec);
  }
  function agac2(S, A, sec) {
    const yol = A.yollar[sec], D = A.dugum;
    const secK = (a, b) => { const i = yol.indexOf(a); return i >= 0 && yol[i + 1] === b; };
    const yarim = n => n.tip === 'karar' ? n.hh : n.h / 2;
    const dugum = (n, x, y, on, dar) => {
      const sat = n.satir, lh = 15, ty = y + 5 - (sat.length - 1) * lh / 2;
      const yazi = S.t(x, ty, sat, {a: 'middle', c: 'k b', lh});
      if (n.tip === 'karar') {
        const hw = dar ? Math.max(n.hw, 96) : n.hw, hh = n.hh;
        return g(P(S, `M${x} ${y - hh}L${x + hw} ${y}L${x} ${y + hh}L${x - hw} ${y}Z`, {d: on ? 'accent-soft' : 'paper', c: on ? 'accent' : 'line', w: on ? 2.2 : 1.4}) + yazi, on ? null : 0.76);
      }
      const w = dar ? 250 : n.w, h = n.h;
      return g(S.kutu(x - w / 2, y - h / 2, w, h, {dolgu: on ? 'clin-soft' : 'paper', renk: on ? 'clin' : 'line', w: on ? 2 : 1.4, r: 12}) + yazi, on ? null : 0.76);
    };
    let s = '';
    if (!S.dar) {
      A.kenar.forEach(([a, b, e]) => {
        const na = D[a], nb = D[b], on = secK(a, b), r = on ? 'accent' : 'muted';
        let pts, lx, ly, la = 'middle';
        if (na.tip === 'karar' && Math.abs(nb.x - na.x) > 4) {
          const sx = na.x + Math.sign(nb.x - na.x) * na.hw;
          pts = [ [sx, na.y], [nb.x, na.y], [nb.x, nb.y - yarim(nb)] ];
          lx = (sx + nb.x) / 2; ly = na.y - 10;
          if (a === 'hac' || a === 'evr') {
            const side = Math.sign(nb.x - na.x);
            pts = [ [na.x + side*na.hw,na.y], [na.x+side*106,na.y], [na.x+side*106,211], [nb.x,211], [nb.x,nb.y-yarim(nb)] ];
            lx = na.x + side*115;
          }
        } else {
          pts = [ [na.x, na.y + yarim(na)], [nb.x, nb.y - yarim(nb)] ];
          lx = na.x + 7; ly = (pts[0][1] + pts[1][1]) / 2 + 5; la = 'start';
        }
        s += S.ok(pts, {renk: r, w: on ? 2.6 : 1.4});
        if (e) s += hale(S.t(lx, ly, e, {a: la, c: 'k' + (on ? ' b' : ''), renk: on ? 'accent' : 'muted'}));
      });
      Object.keys(D).forEach(id => { s += dugum(D[id], D[id].x, D[id].y, yol.includes(id), false); });
      return s;
    }
    const cx = 140; let y = 8;
    yol.forEach((id, i) => {
      const n = D[id], h = yarim(n) * 2, ny = y + h / 2;
      s += dugum(n, cx, ny, true, true);
      if (n.tip === 'karar') {
        const alt = A.kenar.filter(([a, b]) => a === id && b !== yol[i + 1]).map(k => k[2]);
        if (alt.length) {
          const sx = cx + Math.max(n.hw, 96);
          s += S.ok([ [sx, ny], [sx + 18, ny] ], {renk: 'muted', w: 1.3});
          s += g(S.t(sx + 22, ny + 5 - (alt.length - 1) * 8, alt, {c: 'k', lh: 16}), 0.6);
        }
      }
      y += h;
      if (i < yol.length - 1) {
        const k = A.kenar.find(([a, b]) => a === id && b === yol[i + 1]);
        s += S.ok([ [cx, y], [cx, y + 30] ], {renk: 'accent', w: 2.6});
        if (k && k[2]) s += hale(S.t(cx + 8, y + 20, k[2], {c: 'k b', renk: 'accent'}));
        y += 30;
      }
    });
    return s;
  }

  /* ---------- 5) Testis tümörü: histoloji ve evreye göre tedavi yolu ---------- */
  const TESTIS = {
    dugum: {
      kok: ey(320, 24, 250, 34, ['Radical inguinal orchidectomy']),
      his: ka(320, 94, 74, 28, ['Histology?']),
      hac: ka(160, 172, 86, 32, ['Bulky or', 'AFP raised?']),
      evr: ka(480, 172, 66, 28, ['Stage?']),
      rt: ey(80, 252, 146, 44, ['Retroperitoneal', 'radiotherapy']),
      kt1: ey(240, 252, 146, 44, ['First', 'chemotherapy']),
      izl: ey(400, 252, 146, 44, ['RPLND', 'or surveillance']),
      kt2: ey(560, 252, 146, 44, ['First', 'chemotherapy']),
      nuk: ey(80, 318, 146, 34, ['Chemotherapy at relapse']),
      rez: ey(240, 318, 146, 34, ['Residual: RPLND']),
      rp2: ey(560, 318, 146, 34, ['Then RPLND'])
    },
    kenar: [ ['kok', 'his'], ['his', 'hac', 'Seminoma'], ['his', 'evr', 'Nonseminoma'], ['hac', 'rt', 'No'], ['hac', 'kt1', 'Yes'],
      ['evr', 'izl', 'Low'], ['evr', 'kt2', 'High'], ['rt', 'nuk'], ['kt1', 'rez'], ['kt2', 'rp2'] ],
    yollar: {sem: ['kok', 'his', 'hac', 'rt', 'nuk'], semB: ['kok', 'his', 'hac', 'kt1', 'rez'], nsD: ['kok', 'his', 'evr', 'izl'], nsY: ['kok', 'his', 'evr', 'kt2', 'rp2']}
  };
  const testisAyar = {
    baslik: 'Decision path after orchidectomy in testicular tumour', vb: [640, 388], vbDar: [380, 400],
    secenek: {id: 'y', ad: 'Disease', liste: [{d: 'sem', ad: 'Seminoma'}, {d: 'semB', ad: 'Bulky seminoma / AFP ↑'}, {d: 'nsD', ad: 'Low-stage nonseminoma'}, {d: 'nsY', ad: 'High-stage nonseminoma'}]},
    ciz: (S, t, p) => agacCiz(S, TESTIS, p.y)
      + (/semB|nsY/.test(p.y) ? S.rozet(S.dar ? 140 : 320, S.dar ? 384 : 364, 'Bleomycin: O₂ and fluid ↓', {dolgu: 'crit-soft', renk: 'crit'}) : ''),
    metin: p => ({
      sem: KL12B_DALLAR.testis[2][3],
      semB: 'In bulky seminoma, or with raised alpha-fetoprotein (AFP), which is generally associated with nonseminoma, chemotherapy is the first choice, and RPLND is usually performed for residual tumour. [[K7 s. 1318]] In a patient who has received bleomycin, the lowest FiO₂ that keeps SpO₂ above 90% is chosen and fluid overload is avoided. [[K7 s. 1318]]',
      nsD: KL12B_DALLAR.testis[0][3],
      nsY: KL12B_DALLAR.testis[1][3]
    })[p.y]
  };
  VIZ.kl12b_testis = el => SEKIL.adim(el, {
    baslik:testisAyar.baslik, vb:testisAyar.vb, vbDar:testisAyar.vbDar, oto:false,
    adimlar:testisAyar.secenek.liste.map(({ad,d}) => ({
      ad, metin:testisAyar.metin({y:d}), ciz:S=>testisAyar.ciz(S,0,{y:d})
    }))
  });

  /* ---------- 6) Böbrek tümörü: ablasyon ya da radikal nefrektomi ---------- */
  const BOB_SAG = [ [82,92],[100,96],[108,112],[104,130],[100,150],[106,172],[104,194],[88,210],[62,206],[46,180],[42,140],[52,104] ];
  function bobrek(S, t, mod) {
    const nef = mod === 'nef', ret = nef ? 0.5 + 0.5 * Math.sin(t * 1.6) : 0;
    let s = '';
    if (nef) s += sek(S, [ [82,48],[30,58],[16,130],[22,190],[40,232],[96,236],[126,206],[124,150],[126,100],[112,62] ], {d: 'crit-soft', c: 'crit', w: 2.4, k: '7 5', op: 0.9});
    s += sek(S, [ [82,58],[40,70],[28,140],[36,200],[70,226],[112,214],[118,150],[116,90] ], {d: 'accent-soft', c: 'accent', w: 1, op: 0.55});
    s += boru(S, [ [206,0],[206,280] ], 'crit', 18);
    const ivcW = 22 - 9 * ret;
    s += hat(S, [ [160,0],[160,280] ], {c: 'basic', w: ivcW}) + hat(S, [ [160,0],[160,280] ], {c: 'basic-soft', w: ivcW - 4});
    if (nef) s += P(S, `M${172 + 10 - 4 * ret} 120 q14 0 22 -8 M${172 + 10 - 4 * ret} 120 v40 q14 0 22 8`, {c: 'muted', w: 4}) ;
    s += hat(S, [ [206,150],[150,140],[106,140] ], {c: 'crit', w: 6}) + hat(S, [ [206,146],[240,140],[262,138] ], {c: 'crit', w: 6});
    s += boru(S, [ [104,158],[132,152],[160,150] ], 'basic', 12) + boru(S, [ [262,150],[226,146],[190,144],[164,144] ], 'basic', 12);
    s += sek(S, BOB_SAG, {d: 'crit-soft', c: 'muted', w: 2}) + sek(S, ayna(BOB_SAG, 364).map(([x, y]) => [x, y - 8]), {d: 'crit-soft', c: 'muted', w: 2});
    s += sek(S, [ [66,92],[82,60],[100,90] ], {d: 'warn-soft', c: 'warn', w: 1.6}) + sek(S, [ [264,84],[282,52],[298,82] ], {d: 'warn-soft', c: 'warn', w: 1.6});
    s += hat(S, [ [98,200],[112,240],[122,280] ], {c: 'warn', w: 3}) + hat(S, [ [266,192],[252,240],[244,280] ], {c: 'warn', w: 3});
    if (nef) {
      s += sek(S, [ [40,150],[62,136],[88,146],[96,174],[86,200],[60,208],[36,196],[30,172] ], {d: 'clin-soft', c: 'clin', w: 2.2});
      for (let k = 0; k < 4; k++) s += hat(S, [ [40 + k * 14, 160 + (k % 2) * 8], [50 + k * 14, 176], [44 + k * 14, 192 - (k % 2) * 6] ], {c: 'crit', w: 1.6, op: 0.8});
      s += yolda(S, kr([ [206,146],[150,140],[106,140] ]), t, 0.6, 3, 3, 'crit') + yolda(S, kr([ [104,158],[132,152],[160,150] ]), t, 0.6, 3, 3, 'basic');
    } else {
      const u = (t % 5) / 5, r = 8 + 16 * Math.min(1, u * 1.4);
      s += sek(S, elips(60, 184, 13, 12), {d: 'clin-soft', c: 'clin', w: 2});
      s += S.daire(60, 184, r, {dolgu: 'basic-soft', renk: 'basic', w: 1.6}).replace('opacity:1', 'opacity:0.75');
      s += S.cizgi([ [0,272],[58,186] ], {renk: 'muted', w: 5}) + S.cizgi([ [0,272],[58,186] ], {renk: 'chip', w: 2});
    }
    s += hale(S.t(160, 268, 'IVC', {a: 'middle', c: 'k b', renk: 'basic'}) + S.t(206, 268, 'Aorta', {a: 'middle', c: 'k b', renk: 'crit'})
      + S.t(286, 140, 'Kidney', {a: 'middle', c: 'k'}) + S.t(84, 44, 'Adrenal', {a: 'middle', c: 'k'})
      + (nef ? S.t(14, 252, 'Gerota\'s fascia', {c: 'k b', renk: 'crit'}) : S.t(4, 254, 'Probe', {c: 'k b'}) + S.t(84, 226, 'Ablation', {c: 'k b', renk: 'basic'})));
    return s;
  }
  VIZ.kl12b_bobrek = el => SEKIL.sahne(el, {
    baslik: 'Kidney tumour in the retroperitoneum: ablation or radical nephrectomy', vb: [640, 300], vbDar: [380, 560], hareket: true,
    secenek: {id: 'm', ad: 'Procedure', liste: [{d: 'abl', ad: 'Percutaneous ablation'}, {d: 'nef', ad: 'Radical nephrectomy'}]},
    ciz: (S, t, p) => yer(S, 284, bobrek(S, t, p.m), (x, y, w) => p.m === 'abl'
      ? olcek(S, x, y, w, {ad: 'Procedure duration (h)', min: 0, max: 4, bant: [2, 3], br: 'warn', isaret: [2, 3]})
        + lej(S, x, y + 82, [{tip: 'cizgi', renk: 'muted', ad: 'Cryo/RF probe (US or CT)'}, {renk: 'basic', ad: 'Ablation zone'}, {renk: 'accent', ad: 'No movement: ETT + relaxant'}, {renk: 'warn', ad: 'Urinary catheter if over 2–3 h'}, {renk: 'crit', ad: 'RF: pacemaker and ICD precautions'}])
      : lej(S, x, y, [{tip: 'cizgi', kesik: true, renk: 'crit', ad: 'Contents of Gerota\'s fascia en bloc', b: true}, {renk: 'clin', ad: 'Large, highly vascular mass'}, {renk: 'crit', ad: '2 large-bore venous lines + arterial line'}, {tip: 'halka', renk: 'basic', ad: 'Caval retraction → BP ↓'}, {renk: 'accent', ad: 'Epidural LA: after the bleeding'}, {renk: 'warn', ad: 'Warm, monitor core temperature'}], 28)),
    metin: p => KL12B_DALLAR.bobrek[p.m === 'abl' ? 0 : 1][3]
  });

  /* ---------- 7) Mayo sınıflaması (K7 Şekil 32–4 konusu) ---------- */
  const REF = {renal: 226, iki: 198, hep: 110, dia: 70};
  const UC = [212, 158, 84, 22];
  const KAT = ['I', 'II', 'III', 'IV'];
  const BOB_M = [ [60,200],[84,208],[92,230],[86,248],[94,268],[80,292],[52,292],[36,262],[38,222] ];
  function mayo(S, t, i) {
    const u = Math.min(1, t / 2), e = 1 - Math.pow(1 - u, 3), uc = S.lerp(232, UC[i], e), hw = i === 2 ? 8 : 5.5;
    let s = sek(S, [ [10,100],[60,76],[140,72],[200,76],[236,90],[222,110],[172,132],[142,168],[100,178],[50,166],[18,140] ], {d: 'accent-soft', c: 'accent', w: 1.4, op: 0.85});
    s += hat(S, [ [4,100],[50,72],[120,64],[160,70],[210,64],[280,64],[340,80],[358,96] ], {c: 'crit', w: 5, op: 0.55});
    s += sek(S, [ [122,48],[110,24],[132,6],[176,4],[200,22],[192,48] ], {d: 'basic-soft', c: 'basic', w: 2});
    s += boru(S, [ [212,74],[212,300] ], 'crit', 18);
    s += hat(S, [ [60,150],[100,128],[150,112] ], {c: 'basic', w: 4, op: 0.8}) + hat(S, [ [80,96],[150,108] ], {c: 'basic', w: 4, op: 0.8}) + hat(S, [ [220,96],[190,104],[170,110] ], {c: 'basic', w: 4, op: 0.8});
    s += boru(S, [ [160,44],[160,300] ], 'basic', 22);
    s += sek(S, BOB_M, {d: 'crit-soft', c: 'muted', w: 2}) + sek(S, ayna(BOB_M, 364), {d: 'crit-soft', c: 'muted', w: 2});
    s += boru(S, [ [86,238],[120,232],[152,226] ], 'basic', 12) + boru(S, [ [276,238],[240,232],[200,226],[168,224] ], 'basic', 12);
    s += sek(S, [ [44,206],[62,198],[78,208],[80,226],[66,240],[46,236],[38,220] ], {d: 'clin-soft', c: 'clin', w: 2});
    s += hat(S, [ [72,224],[100,234],[130,228],[154,226] ], {c: 'clin', w: 6});
    s += P(S, `M${160 - hw} 234L${160 - hw} ${uc + hw}Q${160 - hw} ${uc} 160 ${uc}Q${160 + hw} ${uc} ${160 + hw} ${uc + hw}L${160 + hw} 234Z`, {d: 'clin-soft', c: 'clin', w: 2});
    [ [REF.renal, 'Renal vein entry'], [REF.iki, '2 cm from entry'], [REF.hep, 'Hepatic veins'], [REF.dia, 'Diaphragm'] ].forEach(([y, ad]) => {
      s += S.cizgi([ [174, y], [352, y] ], {renk: 'muted', w: 1.2, kesik: true}) + hale(S.t(354, y - 5, ad, {a: 'end', c: 'k m'}));
    });
    const bant = [ [REF.iki, REF.renal], [REF.hep, REF.iki], [REF.dia, REF.hep], [6, REF.dia] ];
    bant.forEach(([a, b], k) => { s += hale(S.t(140, (a + b) / 2 + 6, KAT[k], {a: 'end', c: 'b', renk: k === i ? 'accent' : 'muted'})); });
    s += S.cizgi([ [146, bant[i][0] + 2], [146, bant[i][1] - 2] ], {renk: 'accent', w: 3});
    s += hale(S.t(214, 30, 'Right atrium', {c: 'k'}) + S.t(60, 290, 'Tumour', {a: 'middle', c: 'k b', renk: 'clin'}) + S.t(26, 124, 'Liver', {c: 'k m'}));
    return s;
  }
  function mayoPanel(S, x, y, w, i) {
    const d = KL12B_DALLAR.mayo[i];
    let s = `<text x="${x}" y="${y + 10}" class="sk-t sk-b" style="font-size:26px;fill:var(--accent-ink)">Level ${KAT[i]}</text>`;
    s += S.t(x, y + 36, d[1], {c: 'k b'}) + S.t(x, y + 56, d[2].replace('<', '&lt;'), {c: 'k'});
    return s + lej(S, x, y + 92, [
      {renk: 'accent', ad: 'Track the upper end with TOE'},
      {renk: 'crit', ad: 'Prepare for massive transfusion', soluk: i < 1},
      {renk: 'basic', ad: 'Central line: with care', soluk: i < 3},
      {renk: 'clin', ad: 'PA catheter may dislodge the thrombus', soluk: i < 3},
      {renk: 'muted', ad: 'CPB if needed', soluk: i < 3}]);
  }
  VIZ.kl12b_mayo = el => SEKIL.sahne(el, {
    baslik: 'Upper end of the tumour thrombus in the Mayo classification', vb: [640, 314], vbDar: [380, 560], hareket: true, sure: 2.4, dongu: false,
    secenek: {id: 'dal', ad: 'Level', liste: KL12B_DALLAR.mayo.map(([ad]) => ({d: ad, ad: 'Level ' + ad}))},
    ciz: (S, t, p) => { const i = KAT.indexOf(p.dal); return yer(S, 300, mayo(S, t, i), (x, y, w) => mayoPanel(S, x, y, w, i)); },
    metin: p => KL12B_DALLAR.mayo.find(([ad]) => ad === p.dal)[3]
  });

  /* ---------- 8) Böbrek nakli: iliak fossada greft ve reperfüzyon ---------- */
  const GREFT = [ [70,40],[100,46],[118,72],[108,92],[116,112],[108,140],[82,156],[56,140],[48,96],[54,58] ];
  const RA = kr([ [110,92],[150,86],[184,88],[204,90] ]), RV = kr([ [112,108],[150,116],[190,122],[212,122] ]), URT = kr([ [106,124],[118,170],[150,212],[210,232],[262,226] ]);
  const klemp = (S, x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${S.kutu(-18, -4, 36, 8, {dolgu: 'muted', renk: 'ink', r: 3})}${S.cizgi([ [18,0],[40,-10] ], {renk: 'ink', w: 3})}${S.cizgi([ [18,0],[40,10] ], {renk: 'ink', w: 3})}</g>`;
  function nakil(S, t, f) {
    const yerde = f !== 'haz', akar = f === 'rep' || f === 'isk';
    let s = sek(S, [ [4,40],[46,12],[120,6],[196,18],[160,84],[124,170],[108,244],[70,268],[24,246],[8,150] ], {d: 'chip', c: 'muted', w: 1.6, op: 0.7})
      + kemik(S, [ [196,18],[160,84],[124,170],[108,244] ], 6) + kemik(S, [ [160,280],[220,272],[262,268] ], 10);
    s += sek(S, [ [250,210],[270,190],[320,184],[352,204],[352,250],[300,264],[256,250] ], {d: 'warn-soft', c: 'warn', w: 2});
    s += boru(S, [ [274,0],[238,70],[194,150],[144,240],[132,262] ], 'basic', 20) + boru(S, [ [250,0],[214,70],[170,150],[120,240],[108,262] ], 'crit', 15);
    if (yerde) {
      s += hat(S, RA.map(q => q), {c: 'crit', w: 7}) + boru(S, [ [212,122],[190,122],[150,116],[112,108] ], 'basic', 11);
      s += P(S, 'M' + URT.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L'), {c: 'warn', w: 3});
    }
    const renk = f === 'klemp' ? 'chip' : 'crit-soft';
    s += yerde ? sek(S, GREFT, {d: renk, c: f === 'rep' ? 'crit' : 'muted', w: 2, op: f === 'isk' ? 0.75 : 1}) : sek(S, GREFT, {d: 'none', c: 'muted', w: 2, k: '6 5'});
    if (f === 'klemp') { s += klemp(S, 232, 38, -30) + klemp(S, 176, 154, -30); s += S.rozet(84, 196, 'Heparin', {dolgu: 'crit-soft', renk: 'crit'}); }
    if (akar) {
      s += yolda(S, RA.slice().reverse(), t, 0.5, 3, 3, 'crit') + yolda(S, RV, t, 0.4, 3, 3, 'basic');
      s += yolda(S, kr([ [250,0],[214,70],[170,150],[120,240] ]), t, 0.3, 4, 3, 'crit');
      if (f === 'rep') s += yolda(S, URT, t, 0.35, 5, 3.4, 'warn') + yolda(S, RV, t, 0.4, 2, 4.5, 'accent', 'crit');
      else s += yolda(S, URT, t, 0.08, 1, 3.4, 'warn');
    }
    s += hale(S.t(84, 104, 'Graft', {a: 'middle', c: 'k b'}) + S.t(302, 232, 'Bladder', {a: 'middle', c: 'k'})
      + S.t(14, 232, 'Iliac fossa', {c: 'k m'}) + S.t(356, 18, 'External iliac', {a: 'end', c: 'k'}) + S.t(356, 36, 'artery and vein', {a: 'end', c: 'k'}));
    return s;
  }
  function ekg(S, x, y, w, sivri) {
    const pts = [], atim = 70;
    for (let b = 0; b * atim < w; b++) {
      const o = x + b * atim, Y = y;
      pts.push([o, Y], [o + 8, Y], [o + 12, Y - 4], [o + 16, Y], [o + 22, Y], [o + 25, Y + 4], [o + 29, Y - 26], [o + 33, Y + 8], [o + 36, Y]);
      if (sivri) pts.push([o + 42, Y], [o + 48, Y - 20], [o + 54, Y], [o + 70, Y]);
      else pts.push([o + 42, Y], [o + 47, Y - 6], [o + 53, Y - 7], [o + 59, Y], [o + 70, Y]);
    }
    return S.cizgi(pts.filter(q => q[0] <= x + w), {renk: sivri ? 'crit' : 'ok', w: 2});
  }
  const NAKIL_L = {
    haz: [{renk: 'ok', ad: 'K⁺ &lt; 5.5 mEq/L', b: true}, {renk: 'basic', ad: '24–48 h for dialysis'}, {renk: 'accent', ad: 'Coagulopathy corrected'}, {renk: 'warn', ad: 'Urinary catheter'}],
    klemp: [{renk: 'crit', ad: 'Heparin before the clamp', b: true}, {renk: 'basic', ad: 'Graft flushed with cold Ringer\'s lactate'}, {renk: 'warn', ad: 'Mannitol: osmotic diuresis'}],
    rep: [{renk: 'warn', ad: 'Brisk urine flow: good graft function', b: true}, {tip: 'halka', renk: 'crit', ad: 'Preservation fluid K⁺ → peaked T wave'}, {renk: 'accent', ad: 'More marked in a small recipient'}],
    isk: [{renk: 'warn', ad: 'Oliguria first, then diuresis', b: true}, {renk: 'accent', ad: 'Adjust fluid accordingly'}, {renk: 'basic', ad: 'Furosemide or additional mannitol'}]
  };
  VIZ.kl12b_nakil = el => SEKIL.sahne(el, {
    baslik: 'Kidney graft in the iliac fossa: from clamp to reperfusion', vb: [640, 310], vbDar: [380, 565], hareket: true,
    secenek: {id: 'f', ad: 'Stage', liste: [{d: 'haz', ad: 'Preparation'}, {d: 'klemp', ad: 'Clamp and anastomosis'}, {d: 'rep', ad: 'Reperfusion'}, {d: 'isk', ad: 'Prolonged ischaemia'}]},
    ciz: (S, t, p) => yer(S, 298, nakil(S, t, p.f), (x, y, w) =>
      olcek(S, x, y, w, {ad: p.f === 'rep' ? 'K⁺ at reperfusion (mEq/L)' : 'Serum K⁺ (mEq/L)', min: 3, max: 7, bant: [3, 5.5], isaret: [5.5], ok: p.f === 'rep' ? [5.5, 6.8] : null})
      + S.t(x, y + 74, 'ECG', {c: 'k b'}) + ekg(S, x + 40, y + 98, w - 40, p.f === 'rep') + lej(S, x, y + 140, NAKIL_L[p.f])),
    metin: p => ({
      haz: KL12B_DALLAR.nakil[0][3],
      klemp: KL12B_DALLAR.nakil[1][3] + ' Mannitol helps start an osmotic diuresis after reperfusion. [[K7 s. 1324]]',
      rep: KL12B_DALLAR.nakil[2][3],
      isk: 'If graft ischaemia time has been prolonged, oliguria may be seen before the diuretic phase, and intravenous fluid is adjusted accordingly. [[K7 s. 1325]] Furosemide or additional mannitol may be needed. [[K7 s. 1325]]'
    })[p.f]
  });

  /* ---------- 9) Derlenmede hipotansiyon: muayeneden tedaviye ---------- */
  // Her iki kararın alternatifleri dar ekranda da görünür.
  function siviYolu(S, dal) {
    const x = S.dar ? 103 : 185, z = S.w - x;
    const yazi = (a,b,l,r) => S.t(a,b,l,{a:'middle',c:'k b',renk:r});
    const karar = (y,ad,etkin) => P(S, `M${x} ${y-40}l98 40 -98 40 -98 -40Z`,
      {d:etkin?'accent-soft':'paper',c:etkin?'accent':'muted',w:2}) + yazi(x,y+5,ad);
    const sonuc = (a,b,l,on) => S.kutu(a-96,b-27,192,54,{dolgu:on?'clin-soft':'paper',renk:on?'clin':'line',w:on?2.5:1.4})
      + yazi(a,b-4,l);
    const ok = (pts,a,b,ad,on) => {
      const r = on?'accent':'muted';
      return S.ok(pts,{renk:r,w:on?3:1.5}) + yazi(a,b,ad,r);
    };
    const dene = dal !== 'kon';
    return yazi(S.w/2,21,'O₂ and frequent BP checks','clin')
      + karar(81,'Fluid overload?',true)
      + ok([ [x+98,81],[z,81],[z,122] ],z,71,'Yes',!dene)
      + sonuc(z,151,['Inotrope and','IV furosemide'],!dene)
      + ok([ [x,121],[x,158] ],x+33,145,'No',dene)
      + sonuc(x,187,['300–500 mL crystalloid','or 250 mL colloid'],dene)
      + S.ok([ [x,214],[x,240] ],{renk:dene?'accent':'muted'})
      + karar(282,'Rapid response?',dene)
      + ok([ [x+98,282],[z,282],[z,342] ],z,272,'No',dal==='yok')
      + ok([ [x,322],[x,358] ],x+28,345,'Yes',dal==='yan')
      + sonuc(z,371,['Reassess echo','and bleeding'],dal==='yok')
      + sonuc(x,387,['Likely hypovolaemia','Consider another bolus'],dal==='yan');
  }
  function vakaOlcum(S) {
    // İki ayrı gözlem. Basınç aralıklarını ortak ölçekte, kalp hızını ayrı göster.
    const y = v => 374 - 1.7*v, merkez = {a:'middle',c:'b'};
    let s = S.t(S.w/2,63,'Heart rate',{...merkez,renk:'clin',c:'k b'});
    for (let v=0; v<=120; v+=20) {
      s += S.cizgi([ [42,y(v)], [S.w-16,y(v)] ],{w:v?1:1.6,renk:v?'line':'muted'})
        + S.t(33,y(v)+5,String(v),{a:'end',c:'k m'});
    }
    for (const [i,sys,dia,kh] of [ [0,80,35,140],[1,110,60,90] ]) {
      const x = S.w*(i?0.74:0.26), w = S.w*.32;
      s += S.t(x,26,i?'After treatment':'Initial assessment',merkez)
        + S.t(x,91,kh+'/min',{...merkez,renk:'clin'})
        + S.kutu(x-w/2,105,w,10,{r:5,renk:'none',dolgu:'clin-soft'})
        + S.kutu(x-w/2,105,w*kh/140,10,{r:5,renk:'none',dolgu:'clin'})
        + S.kutu(x-18,y(sys),36,y(dia)-y(sys),{r:4,dolgu:'basic-soft',renk:'basic'})
        + S.cizgi([ [x,y(sys)],[x,y(dia)] ],{w:3,renk:'basic'});
      for (const v of [sys,dia]) s += S.cizgi([ [x-22,y(v)],[x+22,y(v)] ],{w:4,renk:'basic'})
        + S.t(x+30,y(v)+5,String(v),{c:'b',renk:'basic'});
    }
    return s + S.t(S.w/2,406,'Systolic and diastolic pressure (mmHg)',{a:'middle',c:'b k'});
  }
  VIZ.kl12b_vaka = el => SEKIL.adim(el, {
    baslik:'Fluid therapy for hypotension after TURP',vb:[640,428],vbDar:[410,428],oto:false,
    adimlar:[
      {ad:'Fluid overload',ciz:S=>siviYolu(S,'kon'),metin:'Crackles, jugular venous distension and an S3 suggest fluid overload. [[K7 s. 1326]] '+KL12B_DALLAR.vaka[1][3]},
      {ad:'Response present',ciz:S=>siviYolu(S,'yan'),metin:KL12B_DALLAR.vaka[0][3]+' A rise in cardiac output also indicates a positive response. [[K7 s. 1327]]'},
      {ad:'No response',ciz:S=>siviYolu(S,'yok'),metin:'Ventricular dysfunction on echocardiography calls for an inotrope. Significant bleeding with anaemia and hypotension requires transfusion. [[K7 s. 1327]]'},
      {ad:'Clinical course',ciz:vakaOlcum,metin:KL12B_DALLAR.vaka[2][3]+' The first readings were taken when shivering began. [[K7 s. 1325]] The second readings were taken after a fluid bolus and a dopamine infusion. [[K7 s. 1329]]'}
    ]
  });

  VIZ.kl12b_nakil_res = el => SEKIL.cizim(el, {
    baslik: 'Kidney transplant placement and vascular anastomoses',
    giris: 'Examine the position of the kidney graft in the iliac fossa, its vascular connections and the entry of the ureter into the bladder. [[K7 s. 1324–1325]]',
    gorunumler: [{
      ad: 'Anterior pelvic view', resim: '../img/klinik/12b-nakil.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 225, y: 413, ad: 'Graft kidney', metin: 'The transplanted kidney is placed retroperitoneally in the iliac fossa. [[K7 s. 1324]]' },
        { x: 688, y: 337, ad: 'Renal artery–iliac artery anastomosis', metin: 'The renal vessels are anastomosed to the iliac vessels; heparin is given before temporary clamping of the iliac vessels. [[K7 s. 1324]]' },
        { x: 749, y: 457, ad: 'Renal vein–iliac vein anastomosis', metin: 'The renal vessels are anastomosed to the iliac vessels; after the vascular clamp is released, potassium in the preservation fluid can cause hyperkalaemia. [[K7 s. 1324–1325]]' },
        { x: 691, y: 890, ad: 'Graft ureter → bladder', metin: 'The ureter is anastomosed to the bladder; brisk urine flow after the arterial anastomosis generally indicates good graft function. [[K7 s. 1324–1325]]' },
        { x: 818, y: 853, ad: 'Bladder', metin: 'The graft ureter is connected to the bladder. [[K7 s. 1324]] A failed graft may be removed for resistant hypertension or chronic infection. [[K7 s. 1324]]' },
        { x: 108, y: 163, ad: 'Iliac fossa', metin: 'The donor kidney is placed retroperitoneally in the iliac fossa. [[K7 s. 1324]]' }
      ]
    }]
  });
})();
