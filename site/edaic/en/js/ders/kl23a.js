(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = {a: 'middle', c: 'b'};
  const midk = {a: 'middle', c: 'k b'};
  const sec = (id, ad, liste) => ({id, ad, liste: liste.map((a, i) => ({ad: a, d: String(i)}))});
  const ease = u => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
  const r1 = v => Math.round(v * 10) / 10;
  const stil = (S, o) => `fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w ?? 1.6}` +
    (o.fo != null ? ';fill-opacity:' + o.fo : '') + (o.so != null ? ';stroke-opacity:' + o.so : '') +
    (o.o != null ? ';opacity:' + o.o : '') + (o.da ? ';stroke-dasharray:' + o.da : '') + ';stroke-linejoin:round;stroke-linecap:round';
  const P = (S, d, o = {}) => `<path d="${d}" style="${stil(S, o)}"/>`;
  const E = (S, x, y, rx, ry, o = {}) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" style="${stil(S, o)}"/>`;
  const G = (ic, tr) => `<g transform="${tr}">${ic}</g>`;
  // Noktalardan yumuşak eğri (Catmull-Rom → kübik Bezier)
  const yum = pts => {
    let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], e = pts[i + 2] || c;
      d += `C${r1(b[0] + (c[0] - a[0]) / 6)} ${r1(b[1] + (c[1] - a[1]) / 6)} ${r1(c[0] - (e[0] - b[0]) / 6)} ${r1(c[1] - (e[1] - b[1]) / 6)} ${r1(c[0])} ${r1(c[1])}`;
    }
    return d;
  };
  // Sinir: iki tonlu boru (kenar + iç)
  const RS = {normal: ['warn', 'warn-soft'], blok: ['clin', 'clin-soft'], koru: ['muted', 'line'], yan: ['crit', 'crit-soft']};
  const sinir = (S, pts, w, dur = 'normal') => {
    const d = yum(pts), [a, b] = RS[dur];
    return P(S, d, {s: a, w, da: dur === 'koru' ? '7 5' : ''}) + P(S, d, {s: b, w: Math.max(1, w - 3.2)});
  };
  // Sinir kısa eksen kesiti: epinöryum + fasiküller (bal peteği)
  const FAS = [ [-0.42, -0.3, 0.27], [0.12, -0.47, 0.25], [0.5, -0.1, 0.25], [-0.52, 0.26, 0.22], [-0.03, 0.06, 0.27], [0.4, 0.4, 0.23], [-0.12, 0.55, 0.2] ];
  const fasMerkez = (x, y, r, i, ez = 0) => [x + FAS[i][0] * r * (1 + ez * 0.1) * 0.95, y + FAS[i][1] * r * 0.86 * (1 - ez * 0.25) * 0.95];
  function kesit(S, x, y, r, o = {}) {
    const ez = o.ezik || 0, renk = o.renk || 'warn';
    let s = E(S, x, y, r * (1 + ez * 0.1), r * 0.86 * (1 - ez * 0.25), {f: o.soft || 'warn-soft', s: renk, w: o.w || 1.8});
    FAS.forEach((q, i) => {
      const [fx, fy] = fasMerkez(x, y, r, i, ez);
      s += E(S, fx, fy, q[2] * r * (1 - ez * 0.2), q[2] * r * 0.92 * (1 - ez * 0.35),
        {f: (o.fasRenk && o.fasRenk(i)) || renk, fo: o.fo ?? 0.32, s: (o.fasCizgi && o.fasCizgi(i)) || renk, w: 1.2});
    });
    return s;
  }

  /* ---------- 1) Hasta seçimi: risk–yarar terazisi + ağrının süresi ---------- */
  const SECIM = [
    {agir: ['General anaesthesia ↓', 'Stress response ↓'], uzun: false,
      metin: 'In a patient with multiple comorbidities in whom general anaesthesia is riskier, the risk–benefit balance often tips towards a regional technique; the stress response, systemic analgesic requirement and need for general anaesthesia may fall. [[K7 s. 1863]]'},
    {agir: ['Opioid ↓', 'Apnoea · nausea ↓'], uzun: false,
      metin: 'A patient who tolerates opioids poorly, for example because of obstructive sleep apnoea or a high risk of nausea, may benefit from the opioid-sparing effect of regional analgesia. [[K7 s. 1863]]'},
    {agir: ['Prolonged analgesia', 'Opioid ↓'], uzun: true,
      metin: 'In a patient expected to have prolonged postoperative pain, or with chronic pain or opioid tolerance, a continuous peripheral block (perineural infusion) may give the best analgesia. A catheter is reserved for pain that is hard to control with oral analgesics and will outlast the effect of a single injection. [[K7 s. 1863]] [[K7 s. 1873]]'}
  ];
  VIZ.kl23a_secim = el => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 560], baslik: 'Risk–benefit balance and expected duration of pain', hareket: true, sure: 7, dongu: false,
    secenek: sec('kip', 'Patient characteristic', ['Multiple comorbidities', 'Opioid intolerance', 'Prolonged pain / opioid tolerance']),
    ciz(S, t, p) {
      const k = +p.kip, A = SECIM[k], u = ease(t / 1.4);
      const bx = S.dar ? 180 : 160, by = S.dar ? 64 : 70, L = S.dar ? 110 : 100;
      const ang = -(A.uzun ? 13 : 10) * u * Math.PI / 180;
      const sol = [bx - L * Math.cos(ang), by - L * Math.sin(ang)], sag = [bx + L * Math.cos(ang), by + L * Math.sin(ang)];
      let s = '';
      // terazi gövdesi
      s += P(S, `M${bx - 52} ${by + 168}L${bx + 52} ${by + 168}L${bx + 30} ${by + 152}L${bx - 30} ${by + 152}Z`, {f: 'chip', s: 'muted', w: 1.4});
      s += P(S, `M${bx - 5} ${by + 152}L${bx - 3} ${by}L${bx + 3} ${by}L${bx + 5} ${by + 152}Z`, {f: 'line', s: 'muted', w: 1.2});
      s += P(S, `M${r1(sol[0])} ${r1(sol[1])}L${r1(sag[0])} ${r1(sag[1])}`, {s: 'muted', w: 6});
      s += S.daire(bx, by, 7, {renk: 'muted', dolgu: 'paper', w: 2});
      // göstergeler: yay üzerinde ibre
      s += P(S, `M${bx - 22} ${by + 34}A28 28 0 0 1 ${bx + 22} ${by + 34}`, {s: 'line', w: 3});
      s += P(S, `M${bx} ${by}L${r1(bx - 30 * Math.sin(ang))} ${r1(by + 30 * Math.cos(ang))}`, {s: 'accent', w: 2.4});
      const kefe = (e, agir, renk, yazi) => {
        const [x, y] = e, ry = y + 70;
        let q = P(S, `M${r1(x)} ${r1(y)}L${r1(x - 36)} ${r1(ry)}M${r1(x)} ${r1(y)}L${r1(x + 36)} ${r1(ry)}`, {s: 'muted', w: 1.2});
        agir.forEach((ad, i) => {
          const ax = agir.length > 1 ? x + (i ? 17 : -17) : x, dy = (1 - u) * -36;
          q += `<g style="opacity:${r1(0.25 + 0.75 * u)}">` +
            P(S, `M${r1(ax - 14)} ${r1(ry + dy)}L${r1(ax + 14)} ${r1(ry + dy)}L${r1(ax + 10)} ${r1(ry - 20 + dy)}L${r1(ax - 10)} ${r1(ry - 20 + dy)}Z`, {f: renk + '-soft', s: renk, w: 1.6}) +
            P(S, `M${r1(ax - 5)} ${r1(ry - 20 + dy)}Q${r1(ax)} ${r1(ry - 31 + dy)} ${r1(ax + 5)} ${r1(ry - 20 + dy)}`, {s: renk, w: 2}) + '</g>';
        });
        q += P(S, `M${r1(x - 42)} ${r1(ry)}Q${r1(x)} ${r1(ry + 24)} ${r1(x + 42)} ${r1(ry)}Z`, {f: 'paper', s: 'ink', w: 1.6});
        return q + S.t(x, ry + 38, yazi, {a: 'middle', c: 'k b', lh: S.dar ? 18 : 16});
      };
      s += kefe(sol, A.agir, 'clin', A.agir);
      s += kefe(sag, ['r'], 'crit', ['Block risks']);
      s += S.t(sol[0], sol[1] - 12, 'Benefit', {a: 'middle', c: 'k b', renk: 'clin'}) + S.t(sag[0] + (S.dar ? -4 : 8), sag[1] - 12, 'Risk', {a: 'middle', c: 'k b', renk: 'crit'});
      // zaman çizelgesi
      const x0 = S.dar ? 40 : 352, x1 = S.dar ? 340 : 622, y0 = S.dar ? 336 : 46, y1 = S.dar ? 470 : 196;
      const X = v => x0 + v * (x1 - x0), Y = v => y1 - v * (y1 - y0);
      const agri = v => (A.uzun ? 0.95 * Math.exp(-0.9 * v) : 0.95 * Math.exp(-3.2 * v));
      const esik = 0.45, tek = 0.4, kat = 0.9;
      const pts = []; for (let i = 0; i <= 60; i++) pts.push([X(i / 60), Y(agri(i / 60))]);
      // tek enjeksiyon bittikten sonra kontrolsüz ağrı alanı
      if (A.uzun) {
        const bit = Math.log(0.95 / esik) / 0.9, ar = [];
        for (let i = 0; i <= 20; i++) { const v = tek + (bit - tek) * i / 20; ar.push([X(v), Y(agri(v))]); }
        s += P(S, S.d(ar) + `L${r1(X(bit))} ${r1(Y(esik))}L${r1(X(tek))} ${r1(Y(esik))}Z`, {f: 'crit-soft', s: 'crit', w: 1, fo: 0.9});
      }
      s += P(S, `M${r1(X(tek))} ${r1(y0 - 6)}L${r1(X(tek))} ${r1(y1)}`, {s: 'clin', w: 1.2, da: '3 4'});
      s += S.ok([ [x0, y1], [x1 + 8, y1] ], {renk: 'muted', w: 1.4}) + S.ok([ [x0, y1], [x0, y0 - 10] ], {renk: 'muted', w: 1.4});
      s += S.cizgi([ [x0, Y(esik)], [x1, Y(esik)] ], {renk: 'warn', w: 1.6, kesik: true});
      s += S.cizgi(pts, {renk: 'warn', w: 3});
      s += S.cizgi([ [x0, y0 - 24], [x0 + 26, y0 - 24] ], {renk: 'warn', w: 1.6, kesik: true}) + S.t(x0 + 32, y0 - 20, 'Limit of control with oral analgesia', {c: 'k'});
      s += S.t(x0 - 8, (y0 + y1) / 2, 'Expected pain', {a: 'middle', c: 'k m', r: -90});
      // bloklar
      const by1 = y1 + 12, by2 = y1 + 38, h = S.dar ? 22 : 20;
      s += S.kutu(x0, by1, X(tek) - x0, h, {r: 5, renk: 'clin', dolgu: 'clin'}) + S.t(x0 + 6, by1 + h / 2 + 5, 'Single injection', {c: 'k b', renk: 'paper'});
      s += A.uzun ? S.kutu(x0, by2, X(kat) - x0, h, {r: 5, renk: 'clin', dolgu: 'clin-soft'}) + S.t(x0 + 6, by2 + h / 2 + 5, 'Perineural infusion (catheter)', {c: 'k b'})
        : S.kutu(x0, by2, X(kat) - x0, h, {r: 5, renk: 'line', dolgu: 'paper', kesik: true}) + S.t(x0 + 6, by2 + h / 2 + 5, 'Catheter may not be needed', {c: 'k m'});
      s += S.t(x1, by2 + h + 22, 'Time after surgery →', {a: 'end', c: 'k m'});
      // imleç
      const c = Math.min(1, Math.max(0, (t - 1) / 5)), v = agri(c), kapsam = c <= tek || (A.uzun && c <= kat);
      s += S.cizgi([ [X(c), y0 - 4], [X(c), by2 + h] ], {renk: 'accent', w: 1.4});
      s += S.daire(X(c), Y(v), 5.5, {renk: 'paper', dolgu: kapsam ? 'clin' : v > esik ? 'crit' : 'warn', w: 1.6});
      return s;
    },
    metin: p => SECIM[+p.kip].metin
  });

  /* ---------- 2) Blok düzeyi: brakiyal pleksus ve alt ekstremite sinir ağacı ---------- */
  const UST = {
    C5: [ [62, 60], [110, 66], [150, 80] ], C6: [ [62, 98], [110, 92], [150, 80] ], C7: [ [62, 136], [150, 136] ],
    C8: [ [62, 174], [110, 180], [150, 194] ], T1: [ [62, 212], [110, 206], [150, 194] ],
    sl: [ [150, 80], [210, 86], [270, 100] ], sp: [ [150, 80], [212, 114], [270, 145] ], ml: [ [150, 136], [214, 114], [270, 100] ],
    mp: [ [150, 136], [210, 141], [270, 145] ], ip: [ [150, 194], [212, 168], [270, 145] ], im: [ [150, 194], [210, 194], [270, 192] ],
    MC: [ [270, 100], [320, 82], [380, 64], [450, 60] ], AX: [ [270, 145], [318, 126], [372, 102], [450, 98] ],
    RA: [ [270, 145], [360, 148], [450, 140] ], ME1: [ [270, 100], [338, 128], [384, 172] ], ME2: [ [270, 192], [340, 182], [384, 172] ],
    ME: [ [384, 172], [450, 180] ], UL: [ [270, 192], [360, 210], [450, 222] ], MBC: [ [270, 192], [312, 232], [382, 254], [450, 258] ],
    T2: [ [62, 268], [200, 276], [450, 292] ], FR: [ [70, 60], [48, 92], [38, 180], [44, 286] ]
  };
  const KORD = ['sl', 'sp', 'ml', 'mp', 'ip', 'im'];
  const UST_DUR = [
    {C5: 'blok', C6: 'blok', C7: 'blok', FR: 'yan'},
    {sl: 'blok', sp: 'blok', ml: 'blok', mp: 'blok', ip: 'blok', im: 'blok', MC: 'blok', AX: 'blok', RA: 'blok', ME1: 'blok', ME2: 'blok', ME: 'blok', UL: 'blok', MBC: 'blok', T2: 'koru'},
    {RA: 'blok', ME: 'blok', UL: 'blok', MC: 'koru', AX: 'koru', MBC: 'koru', T2: 'koru'}
  ];
  const BULUT = [ [96, 110, 34, 66], [285, 148, 30, 66], [420, 185, 32, 56], [300, 224, 24, 24], [340, 130, 20, 20] ];
  const ALT = {
    FE: [ [62, 80], [140, 86], [200, 96] ], QD: [ [140, 86], [168, 62], [186, 50] ], SA: [ [200, 96], [300, 118], [380, 138], [450, 150] ],
    SI: [ [62, 220], [200, 222], [320, 226] ], TI: [ [320, 226], [390, 216], [450, 206] ], PE: [ [320, 226], [390, 248], [450, 262] ],
    H1: [ [170, 222], [190, 258], [204, 286] ], H2: [ [240, 223], [258, 258], [268, 284] ]
  };
  const HARITA = [
    {kapsam: 'Shoulder · proximal humerus', metin: 'Interscalene injection is for shoulder and proximal humerus surgery. The ipsilateral phrenic nerve is almost always blocked; this matters in severe lung disease or contralateral phrenic palsy, and bilateral interscalene block is always contraindicated. [[K7 s. 1860–1861]]'},
    {kapsam: 'Elbow and distal structures', metin: 'A block at cord level gives dense surgical anaesthesia at and below the elbow; the upper arm and shoulder are not numbed. As with other brachial plexus blocks, the intercostobrachial nerve (T2 dermatome) is spared; a field block can be added for medial upper arm surgery. [[K7 s. 1861]] [[K7 s. 1866]]'},
    {kapsam: 'Forearm · hand (MC separately)', metin: 'With the axillary approach, the axillary, musculocutaneous and medial brachial cutaneous nerves are mostly spared because they leave the plexus proximal to the injection site; the musculocutaneous nerve can be blocked separately for the lateral forearm. [[K7 s. 1861]]'},
    {kapsam: 'Foot · ankle; medial side uncovered', metin: 'A popliteal block gives good coverage for foot and ankle surgery and spares most of the hamstring muscles; being able to lift the foot by flexing the knee makes walking easier. Because the saphenous nerve supplies the medial leg and ankle, no sciatic block fully anaesthetises this area. [[K7 s. 1862]]'},
    {kapsam: 'Complete anaesthesia below the knee', metin: 'Adding a saphenous (or femoral) block to a sciatic block gives complete anaesthesia below the knee. [[K7 s. 1862]]'}
  ];
  VIZ.kl23a_harita = el => SEKIL.sahne(el, {
    vb: [640, 356], vbDar: [360, 402], baslik: 'Block level and nerves covered',
    secenek: sec('kip', 'Block site', ['Interscalene', 'Cord level', 'Axillary', 'Popliteal sciatic', 'Popliteal + saphenous']),
    ciz(S, t, p) {
      const k = +p.kip, dar = S.dar;
      const X = x => (dar ? 10 + (x - 30) * 0.409 : x), sx = dar ? 0.409 : 1;
      const M = pts => pts.map(([x, y]) => [X(x), y]);
      const lx = dar ? 196 : 476, lc = {c: 'k b'};
      let s = '';
      const etiket = (y, ad, dur) => S.t(lx, y + 5, ad, {...lc, renk: dur === 'blok' ? 'clin' : dur === 'koru' ? 'muted' : dur === 'yan' ? 'crit' : 'ink'});
      const bulut = b => E(S, X(b[0]), b[1], b[2] * sx * (dar ? 1.6 : 1), b[3], {f: 'clin', fo: 0.22, s: 'clin', w: 1.4, da: '4 3'});
      if (k < 3) {
        const D = UST_DUR[k];
        // klavikula
        s += P(S, yum([ [X(214), 36], [X(234), 118], [X(222), 238] ]), {s: 'muted', w: 15}) + P(S, yum([ [X(214), 36], [X(234), 118], [X(222), 238] ]), {s: 'paper', w: 11});
        s += S.t(X(222), 26, 'Clavicle', {a: 'middle', c: 'k m'});
        // diyafram
        s += P(S, `M${X(20)} 322Q${X(70)} 286 ${X(130)} 322`, {s: 'crit', w: 3}) + S.t(X(dar ? 140 : 136), 320, 'Diaphragm', {c: 'k m'});
        s += bulut(BULUT[k]);
        for (const ad of ['C5', 'C6', 'C7', 'C8', 'T1']) s += sinir(S, M(UST[ad]), 9, D[ad] || 'normal') + S.t(X(66), UST[ad][0][1] - 8, ad, {c: 'k b'});
        for (const ad of KORD) s += sinir(S, M(UST[ad]), 8, D[ad] || 'normal');
        for (const ad of ['MC', 'AX', 'RA', 'ME1', 'ME2', 'ME', 'UL']) s += sinir(S, M(UST[ad]), 7, D[ad] || 'normal');
        s += sinir(S, M(UST.MBC), 4.5, D.MBC || 'normal') + sinir(S, M(UST.T2), 4.5, D.T2 || 'normal') + sinir(S, M(UST.FR), 4.5, D.FR || 'normal');
        s += S.t(X(66), 262, 'T2', {c: 'k b'}) + S.t(X(28), 200, 'Phrenic', {a: 'middle', c: 'k b', r: -90, renk: D.FR === 'yan' ? 'crit' : 'ink'});
        const ad = dar ? ['Musculocut.', 'Axillary', 'Radial', 'Median', 'Ulnar', 'Med. brach. cut.', 'Intercostobrach.'] :
          ['Musculocutaneous', 'Axillary', 'Radial', 'Median', 'Ulnar', 'Medial brachial cutaneous', 'Intercostobrachial (T2)'];
        [ ['MC', 60], ['AX', 98], ['RA', 140], ['ME', 180], ['UL', 222], ['MBC', 258], ['T2', 292] ].forEach(([n, y], i) => { s += etiket(y, ad[i], D[n]); });
        [ [150, 80], [150, 136], [150, 194], [384, 172] ].forEach(([x, y]) => { s += S.daire(X(x), y, 3.2, {renk: 'warn', dolgu: 'paper', w: 1.4}); });
        if (!dar) s += S.t(X(110), 30, 'Roots', {a: 'middle', c: 'k m'}) + S.t(X(160), 230, 'Trunks', {a: 'middle', c: 'k m'}) + S.t(X(276), 66, 'Cords', {a: 'middle', c: 'k m'});
      } else {
        const blokSa = k === 4;
        s += [ [62, 'Hip'], [330, 'Knee'], [450, 'Ankle'] ].map(([x, a]) => S.cizgi([ [X(x), 40], [X(x), 300] ], {renk: 'line', w: 1.2, kesik: true}) +
          S.t(X(x), 30, a, {a: x === 62 ? 'start' : x === 450 ? 'end' : 'middle', c: 'k m'})).join('');
        s += bulut(BULUT[3]) + (blokSa ? bulut(BULUT[4]) : '');
        s += sinir(S, M(ALT.FE), 8) + sinir(S, M(ALT.QD), 4.5) + sinir(S, M(ALT.SA), 5.5, blokSa ? 'blok' : 'koru');
        s += sinir(S, M(ALT.H1), 4.5, 'koru') + sinir(S, M(ALT.H2), 4.5, 'koru');
        s += sinir(S, M(ALT.SI), 11) + sinir(S, M(ALT.TI), 8, 'blok') + sinir(S, M(ALT.PE), 8, 'blok');
        s += S.daire(X(320), 226, 3.6, {renk: 'warn', dolgu: 'paper', w: 1.4}) + S.daire(X(200), 96, 3.2, {renk: 'warn', dolgu: 'paper', w: 1.4});
        s += S.t(X(66), 66, dar ? 'L2–L4' : 'L2–L4 · femoral', {c: 'k b'}) + S.t(X(66), 206, dar ? 'L4–S3' : 'L4–S3 · sciatic', {c: 'k b'});
        s += S.t(X(222), 306, dar ? 'Hamstring' : 'Hamstring branches (mostly spared)', {a: 'middle', c: 'k', renk: 'muted'});
        s += etiket(150, dar ? 'Saphenous' : 'Saphenous (medial leg)', blokSa ? 'blok' : 'koru') + etiket(206, 'Tibial', 'blok') + etiket(262, dar ? 'Comm. peroneal' : 'Common peroneal', 'blok');
      }
      // lejant + kapsam
      const ly = dar ? 356 : 346, lej = [ ['clin', 'Blocked'], ['muted', 'Spared'], ['crit', 'Side effect'] ];
      lej.forEach(([r, a], i) => {
        const x = (dar ? 12 : 30) + i * (dar ? 86 : 88);
        if (r === 'crit' && k !== 0) return;
        s += S.cizgi([ [x, ly - 4], [x + 22, ly - 4] ], {renk: r, w: 5}) + S.t(x + 28, ly + 1, a, {c: 'k'});
      });
      s += S.rozet(dar ? 180 : 466, dar ? ly + 26 : ly - 4, HARITA[k].kapsam, {dolgu: 'clin-soft', renk: 'clin'});
      return s;
    },
    metin: p => HARITA[+p.kip].metin
  });

  /* ---------- 3) Sinir hasarının olası mekanizmaları (kısa ve uzun eksen) ---------- */
  const RISK = [
    'High injection pressure can cause local ischaemia (in the diagram, vessels compressed under pressure). [[K7 s. 1864]]',
    'A vasoconstrictor can narrow the small vessels supplying the nerve and contribute to local ischaemia. [[K7 s. 1864]]',
    'The local anaesthetic itself can also have a neurotoxic effect. [[K7 s. 1864]]',
    'Direct trauma to nerve tissue by the needle is also among the possible mechanisms. The exact mechanism has not yet been defined. [[K7 s. 1864]]'
  ];
  VIZ.kl23a_risk = el => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 520], baslik: 'Possible mechanisms of nerve injury', hareket: true, sure: 6,
    secenek: sec('kip', 'Mechanism', ['High pressure', 'Vasoconstrictor', 'Neurotoxic effect', 'Direct trauma']),
    ciz(S, t, p) {
      const k = +p.kip, u = ease(t / 3), dar = S.dar;
      const cx = dar ? 180 : 170, cy = dar ? 140 : 140, R = dar ? 92 : 98;
      let s = '';
      // kısa eksen
      const ezik = k === 0 ? 0.45 * u : 0, soluk = k < 2 ? 0.32 - 0.2 * u : 0.32;
      if (k === 1 || k === 2) s += E(S, cx, cy, R * 1.22, R * 1.08, {f: 'clin', fo: 0.16 + 0.1 * u, s: 'clin', w: 1, da: '4 4'});
      s += kesit(S, cx, cy, R, {ezik, fo: soluk,
        fasRenk: i => (k === 2 && u > 0.2 ? 'clin' : null),
        fasCizgi: i => (k === 3 && i === 1 ? 'crit' : null)});
      // vasa nervorum
      const vr = k <= 1 ? 6 - 4 * u : 6;
      [ [-0.78, -0.2], [0.72, 0.38], [0.1, 0.8] ].forEach(([a, b]) => { s += S.daire(cx + a * R, cy + b * R * 0.86 * (1 - ezik * 0.25), vr, {renk: 'crit', dolgu: 'crit-soft', w: 1.6}); });
      if (k === 0) s += E(S, cx, cy - R * 0.62, 14 + 44 * u, 6 + 10 * u, {f: 'clin', fo: 0.55, s: 'clin', w: 1.2});
      if (k === 2) {
        FAS.forEach((q, i) => {
          const [fx, fy] = fasMerkez(cx, cy, R, i);
          const a = Math.atan2(fy - cy, fx - cx), ox = cx + Math.cos(a) * R * 1.15, oy = cy + Math.sin(a) * R;
          for (let j = 0; j < 2; j++) {
            const w = Math.min(1, Math.max(0, u * 1.2 - j * 0.2));
            s += S.daire(S.lerp(ox, fx + (j ? 5 : -5), w), S.lerp(oy, fy + (j ? -4 : 4), w), 3.4, {renk: 'paper', dolgu: 'clin', w: 1});
          }
        });
      }
      if (k === 3) {
        const [fx, fy] = fasMerkez(cx, cy, R, 1);
        s += P(S, `M${r1(fx - 12)} ${r1(fy - 18)}l6 6 -5 5 7 5 -4 6`, {s: 'crit', w: 2});
      }
      // iğne (kısa eksen)
      const hedef = k === 3 ? fasMerkez(cx, cy, R, 1) : k === 0 ? [cx + 4, cy - R * 0.6] : [cx + R * 0.95, cy - R * 0.95];
      const bas = [cx + R * 1.5, cy - R * 1.26], ilk = [S.lerp(bas[0], hedef[0], 0.55), S.lerp(bas[1], hedef[1], 0.55)];
      const uc = k === 3 ? [S.lerp(ilk[0], hedef[0], u), S.lerp(ilk[1], hedef[1], u)] : hedef;
      s += S.cizgi([bas, uc], {renk: 'ink', w: 3}) + S.kutu(bas[0] - 7, bas[1] - 12, 16, 14, {r: 3, renk: 'ink', dolgu: 'chip', w: 1.4});
      s += S.t(cx, cy + R * 1.08 + 20, 'Short-axis section', {a: 'middle', c: 'k m'});
      // uzun eksen
      const ox = dar ? 30 : 350, oy = dar ? 290 : 70, Ln = dar ? 300 : 270, H = 64;
      const yb = oy + 50, ya = yb + H;
      let u2 = '';
      if (k === 1 || k === 2) u2 += E(S, ox + Ln / 2, (yb + ya) / 2, Ln / 2 + 6, H / 2 + 13, {f: 'clin', fo: 0.14 + 0.08 * u, s: 'clin', w: 1, da: '4 4'});
      u2 += P(S, `M${ox} ${yb}L${ox + Ln} ${yb}A9 ${H / 2} 0 0 1 ${ox + Ln} ${ya}L${ox} ${ya}A9 ${H / 2} 0 0 1 ${ox} ${yb}Z`, {f: 'warn-soft', s: 'warn', w: 1.8});
      const bx = ox + Ln * 0.45;
      [0.25, 0.5, 0.75].forEach((f, i) => {
        const y = yb + H * f, pts = [];
        for (let j = 0; j <= 24; j++) {
          const x = ox + 6 + (Ln - 12) * j / 24, d = Math.exp(-Math.pow((x - bx) / 40, 2));
          pts.push([x, y + (k === 0 ? d * 10 * u * (1 - i * 0.3) : 0)]);
        }
        u2 += S.cizgi(pts, {renk: k === 3 && i === 1 ? 'crit' : 'warn', w: 9 - i}) ;
        u2 += `<g style="opacity:${r1(soluk / 0.32)}">` + S.cizgi(pts, {renk: 'warn-soft', w: 5.5 - i}) + '</g>';
      });
      const vw = k <= 1 ? 5 - 3.2 * u : 5;
      u2 += S.cizgi([ [ox, yb - 7], [ox + Ln, yb - 7] ], {renk: 'crit', w: vw + 2}) + S.cizgi([ [ox, yb - 7], [ox + Ln, yb - 7] ], {renk: 'crit-soft', w: Math.max(0.6, vw - 1)});
      [0.3, 0.72].forEach(f => { u2 += S.cizgi([ [ox + Ln * f, yb - 7], [ox + Ln * f + 8, yb + 6] ], {renk: 'crit', w: Math.max(1, vw - 1.5)}); });
      if (k === 0) u2 += E(S, bx, yb + 8, 16 + 44 * u, 4 + 7 * u, {f: 'clin', fo: 0.55, s: 'clin', w: 1.2});
      if (k === 2) for (let j = 0; j < 9; j++) {
        const x = ox + 20 + j * (Ln - 40) / 8, w = Math.min(1, Math.max(0, u * 1.3 - (j % 3) * 0.15));
        u2 += S.daire(x, S.lerp(yb - 20, yb + H * (0.25 + 0.25 * (j % 3)), w), 3.2, {renk: 'paper', dolgu: 'clin', w: 1});
      }
      const nUc = k === 3 ? [bx, S.lerp(yb - 10, yb + H * 0.5, u)] : k === 0 ? [bx, yb + 6] : [bx, yb - 18];
      u2 += S.cizgi([ [bx + 70, oy - 10], nUc ], {renk: 'ink', w: 3}) + S.kutu(bx + 64, oy - 22, 16, 14, {r: 3, renk: 'ink', dolgu: 'chip', w: 1.4});
      u2 += S.t(ox + Ln / 2, ya + 38, 'Long axis', {a: 'middle', c: 'k m'});
      s += u2;
      // lejant
      const ly = dar ? 470 : 280, lx = dar ? 20 : 350, adim = dar ? 112 : 96;
      [ ['warn', 'Fascicle'], ['crit', 'Vessel'], ['clin', 'Local anaesthetic'] ].forEach(([r, a], i) => {
        const x = lx + i * adim;
        s += S.daire(x + 6, ly - 4, 6, {renk: r, dolgu: r + '-soft', w: 1.6}) + S.t(x + 17, ly + 1, a, {c: 'k'});
      });
      s += S.rozet(dar ? 180 : 490, dar ? 500 : 24, ['Pressure → ischaemia', 'Vessel constriction → ischaemia', 'Neurotoxicity', 'Direct trauma'][k],
        {dolgu: k === 2 ? 'clin-soft' : 'crit-soft', renk: k === 2 ? 'clin' : 'crit'});
      return s;
    },
    metin: p => RISK[+p.kip]
  });

  /* ---------- 4) Sinir stimülatörü devresi ve motor yanıt akımı ---------- */
  VIZ.kl23a_uyari = el => SEKIL.sahne(el, {
    vb: [640, 372], vbDar: [360, 270], baslik: 'Nerve stimulator circuit and current for motor response', hareket: true,
    secenek: sec('kip', 'Stimulation frequency', ['1 Hz', '2 Hz']),
    param: [{id: 'i', ad: 'Current at which a motor response is obtained', min: 0.1, max: 1, adim: 0.05, deger: 0.45, birim: 'mA'}],
    ciz(S, t, p) {
      const I = p.i, f = p.kip === '0' ? 1 : 2, dar = S.dar;
      const kk = dar ? 0.53 : 1, tx = dar ? 2 : 0;
      const m = (x, y) => [tx + x * kk, y * kk];
      const ph = (t * f) % 1, darbe = ph < 0.16 ? Math.sin(ph / 0.16 * Math.PI) : 0;
      let g = '';
      // doku katmanları
      const deri = []; for (let x = 160; x <= 632; x += 12) deri.push([x, 126 + 2.5 * Math.sin(x / 34)]);
      g += P(S, S.d(deri) + 'L632 300L160 300Z', {f: 'crit-soft', s: 'none'});
      g += P(S, S.d(deri) + `L632 160${deri.slice().reverse().map(([x, y]) => `L${x} ${r1(y + 30 + 3 * Math.sin(x / 50))}`).join('')}Z`, {f: 'accent-soft', s: 'none'});
      for (let j = 0; j < 7; j++) g += P(S, yum([ [170, 178 + j * 18], [330, 172 + j * 18], [480, 182 + j * 18], [628, 176 + j * 18] ]), {s: 'crit', w: 1, o: 0.22});
      g += S.cizgi(deri, {renk: 'accent', w: 2.4});
      // sinir ve motor dal → kas
      const nx = 400, ny = 228, nr = 27;
      g += sinir(S, [ [nx + 18, ny + 16], [458, 252], [520, 256] ], 4.5);
      const kL = 108 - 22 * darbe, kh = 20 + 9 * darbe, kx = 560 + 11 * darbe, ky = 272;
      g += S.cizgi([ [470, ky], [kx - kL / 2, ky] ], {renk: 'muted', w: 3}) + S.cizgi([ [kx + kL / 2, ky], [630, ky] ], {renk: 'muted', w: 3});
      g += P(S, `M${r1(kx - kL / 2)} ${ky}Q${r1(kx)} ${r1(ky - kh * 2)} ${r1(kx + kL / 2)} ${ky}Q${r1(kx)} ${r1(ky + kh * 2)} ${r1(kx - kL / 2)} ${ky}Z`, {f: 'crit', fo: 0.35 + 0.25 * darbe, s: 'crit', w: 1.8});
      g += kesit(S, nx, ny, nr);
      // iğne: uç sinire uzaklığı yanıt akımıyla değişir (şematik)
      const hub = [330, 74], ux = (nx - hub[0]), uy = (ny - hub[1]), ul = Math.hypot(ux, uy), e = [ux / ul, uy / ul];
      const ara = I >= 0.2 ? 60 * (I - 0.2) / 0.8 : (I - 0.2) / 0.1 * 14;
      const uc = [nx - e[0] * (nr + ara), ny - e[1] * (nr + ara)], yal = [uc[0] - e[0] * 9, uc[1] - e[1] * 9];
      g += E(S, uc[0], uc[1], 10 + 32 * I, 10 + 32 * I, {f: 'accent', fo: 0.1 + 0.32 * darbe, s: 'accent', w: 1, so: 0.2 + 0.6 * darbe});
      g += S.cizgi([hub, yal], {renk: 'ink', w: 4.5}) + S.cizgi([yal, uc], {renk: 'muted', w: 2.6});
      g += S.kutu(hub[0] - 9, hub[1] - 18, 18, 20, {r: 4, renk: 'ink', dolgu: 'chip', w: 1.6});
      // dönüş elektrodu
      g += S.kutu(548, 113, 64, 10, {r: 5, renk: 'ink', dolgu: 'paper', w: 1.4}) + S.daire(580, 109, 4.5, {renk: 'ink', dolgu: 'line'});
      g += P(S, yum([uc, [470, 190], [540, 150], [580, 124] ]), {s: 'accent', w: 1.4, da: '3 5', o: 0.35 + 0.6 * darbe});
      // stimülatör
      g += S.kutu(24, 92, 116, 140, {r: 16, renk: 'ink', dolgu: 'paper', w: 2}) + S.kutu(36, 106, 92, 52, {r: 6, renk: 'line', dolgu: 'chip'});
      g += S.daire(82, 194, 17, {renk: 'ink', dolgu: 'line', w: 1.6}) + S.cizgi([ [82, 194], [82 + 13 * Math.cos(-2.4 + 4.8 * I / 1.2), 194 + 13 * Math.sin(-2.4 + 4.8 * I / 1.2)] ], {renk: 'ink', w: 2.4});
      g += S.daire(52, 92, 5, {renk: 'crit', dolgu: 'crit'}) + S.daire(112, 92, 5, {renk: 'ink', dolgu: 'ink'});
      const kab1 = [ [112, 88], [128, 46], [240, 36], [322, 58] ], kab2 = [ [52, 88], [46, 30], [300, 10], [520, 30], [580, 104] ];
      g += P(S, yum(kab1), {s: 'ink', w: 2}) + P(S, yum(kab2), {s: 'crit', w: 2});
      if (darbe > 0.05) g += S.akis(kab1, t, {renk: 'accent', n: 4, hiz: 1.2, r: 3.5}) + S.akis(kab2, t, {renk: 'accent', n: 6, hiz: 0.9, r: 3.5, ters: true});
      let s = G(g, `translate(${tx} 0) scale(${kk})`);
      // ekran yazısı ve etiketler
      const A = (x, y, yazi, o) => { const [a, b] = m(x, y); return S.t(a, b, yazi, o); };
      const deger = I.toFixed(2);
      if (dar) s += S.rozet(255, 18, `${deger} mA · ${f} Hz`, {dolgu: 'accent-soft'});
      else s += A(82, 130, `${deger} mA`, mid) + A(82, 150, `${f} Hz`, midk);
      if (!dar) {
        s += A(82, 256, 'Stimulator (0–5 mA)', midk) + A(318, 120, 'Insulated needle', {a: 'end', c: 'k b'}) + A(400, 290, 'Nerve', midk) +
          A(580, 146, 'Return electrode', midk) + A(560, 316 - 10, 'Muscle contraction', {a: 'middle', c: 'k b', renk: 'crit'});
      } else {
        s += A(82, 262, 'Stimulator', midk) + A(400, 296, 'Nerve', midk) + A(632, 150, 'Electrode', {a: 'end', c: 'k b'});
      }
      // akım ölçeği
      const bx0 = dar ? 20 : 170, bx1 = dar ? 340 : 620, byy = dar ? 176 : 318, B = v => bx0 + (bx1 - bx0) * v;
      s += S.kutu(B(0), byy, B(0.2) - B(0), 14, {r: 3, renk: 'crit', dolgu: 'crit-soft', w: 1}) +
        S.kutu(B(0.2), byy, B(0.5) - B(0.2), 14, {r: 3, renk: 'ok', dolgu: 'ok-soft', w: 1}) +
        S.kutu(B(0.5), byy, B(1) - B(0.5), 14, {r: 3, renk: 'warn', dolgu: 'warn-soft', w: 1});
      [ [0, '0'], [0.2, '0.2'], [0.5, '0.5'], [1, '1,0 mA'] ].forEach(([v, a]) => { s += S.t(B(v), byy + 32, a, {a: v === 1 ? 'end' : v === 0 ? 'start' : 'middle', c: 'k'}); });
      const cap = dar ? [ [0.1, 'little evidence', 0], [0.35, 'most inject', 1], [0.75, 'direct', 0] ] : [ [0.1, 'little evidence', 0], [0.35, 'most inject', 0], [0.75, 'direct the needle', 0] ];
      cap.forEach(([v, a, sira]) => { s += S.t(B(v), byy + 52 + sira * 20, a, {a: 'middle', c: 'k b', renk: v < 0.2 ? 'crit' : v < 0.5 ? 'ok' : 'warn'}); });
      s += P(S, `M${r1(B(I))} ${byy - 2}l-7 -11h14Z`, {f: 'ink', s: 'ink', w: 1}) + S.cizgi([ [B(I), byy - 2], [B(I), byy + 16] ], {renk: 'ink', w: 2.4});
      return s;
    },
    metin: p => {
      const I = p.i, v = I.toFixed(2);
      const giris = `The stimulator delivers 0–5 mA through a cable on the needle hub, usually at a frequency of 1 or 2 Hz; the insulated needle concentrates the current at its tip and the return electrode completes the circuit. [[K7 s. 1868]] `;
      if (I < 0.2) return giris + `<b>Response at ${v} mA.</b> A twitch below 0.2 mA has been suggested to indicate intraneural placement, but evidence supporting this threshold is scant. [[K7 s. 1868]]`;
      if (I <= 0.5) return giris + `<b>Response at ${v} mA.</b> Most practitioners inject when a motor response is obtained at 0.2–0.5 mA; in adults, for most blocks 30–40 mL is given in divided doses with gentle aspiration between doses. [[K7 s. 1868]]`;
      return giris + `<b>Response at ${v} mA.</b> The needle is often directed until a response is obtained below 0.5 mA; evidence that this value applies to every block is scant. [[K7 s. 1868]]`;
    }
  });

  /* ---------- 5) Sistemik toksisiteye bağlı kollaps: dallanan algoritma ---------- */
  const KOLLAPS = [
    ['Diagnosis', 'Local anaesthetic can cause seizures or circulatory collapse if it is injected intravascularly or absorbed from perivascular tissues. [[K7 s. 1865]] Start supportive measures immediately. [[K7 s. 1865]]'],
    ['Support', 'In cardiovascular collapse, call for help and start cardiopulmonary resuscitation. [[K7 s. 1865]]'],
    ['Drug choice', 'Give adrenaline in reduced, incremental doses and infuse intravenous lipid emulsion. [[K7 s. 1865]]'],
    ['Drugs to avoid', 'Avoid lidocaine as an antiarrhythmic, beta blockers, calcium channel blockers and vasopressin. [[K7 s. 1865]]'],
    ['Refractory collapse', 'If collapse persists despite other interventions, prepare for cardiopulmonary bypass. [[K7 s. 1865]]']
  ];
  VIZ.kl23a_kollaps = el => SEKIL.adim(el, {
    vb: [640, 490], vbDar: [360, 740], baslik: 'Decisions in collapse due to systemic toxicity', oto: false,
    ortak(S, i) {
      const dar = S.dar, cx = dar ? 196 : 230, bw = dar ? 250 : 250, kc = 'k b';
      const on = {n0: i === 0, n1: i === 0, d1: i === 1, n2: i === 1, n3: i === 2 || i === 3, pan: i === 3, d2: i === 4, kpb: i === 4};
      const kutu = (id, y, h, yazi, r = 8) => S.kutu(cx - bw / 2, y, bw, h, {r, yazi, yc: kc, renk: on[id] ? 'accent' : 'line', dolgu: on[id] ? 'accent-soft' : 'paper', w: on[id] ? 2.2 : 1.4});
      const karar = (id, y, yazi) => {
        const hw = dar ? 104 : 112, hh = 38;
        return P(S, `M${cx} ${y - hh}L${cx + hw} ${y}L${cx} ${y + hh}L${cx - hw} ${y}Z`, {f: on[id] ? 'accent-soft' : 'paper', s: on[id] ? 'accent' : 'muted', w: on[id] ? 2.2 : 1.4}) +
          S.t(cx, y - 3, yazi, {a: 'middle', c: kc, lh: 16});
      };
      const ok = (pts, a) => S.ok(pts, {renk: a ? 'accent' : 'muted', w: a ? 2.4 : 1.4});
      const hw = dar ? 104 : 112;
      let s = '';
      s += kutu('n0', 12, 38, 'Seizure or circulatory collapse', 19) + ok([ [cx, 50], [cx, 64] ], on.n1);
      s += kutu('n1', 66, 44, ['Start supportive', 'measures at once']) + ok([ [cx, 110], [cx, 124] ], on.d1);
      s += karar('d1', 164, ['Cardiovascular', 'collapse?']);
      // hayır → desteği sürdür
      const lx = dar ? 34 : 54;
      s += ok([ [cx - hw, 164], [lx, 164], [lx, 228] ], false) + S.t((cx - hw + lx) / 2, 156, 'No', {a: 'middle', c: 'k'});
      s += S.kutu(lx - (dar ? 30 : 46), 230, dar ? 62 : 92, 44, {yazi: ['Continue', 'support'], yc: 'k b', renk: 'line', dolgu: 'paper', w: 1.4});
      s += ok([ [cx, 202], [cx, 226] ], on.n2) + S.t(cx + 8, 219, 'Yes', {c: 'k'});
      s += kutu('n2', 228, 38, 'Call for help · start CPR') + ok([ [cx, 266], [cx, 282] ], on.n3);
      s += kutu('n3', 284, 46, ['Give reduced doses of', 'adrenaline in increments + IV lipid']) + ok([ [cx, 330], [cx, 348] ], on.d2);
      s += karar('d2', 386, ['Other measures', 'failing?']);
      const rx = cx + hw + (dar ? 40 : 44);
      s += ok([ [cx + hw, 386], [rx, 386], [rx, 307], [cx + bw / 2 + 2, 307] ], false) + S.t(cx + hw + 4, 376, 'No', {c: 'k'});
      s += ok([ [cx, 424], [cx, 444] ], on.kpb) + S.t(cx + 8, 438, 'Yes', {c: 'k'});
      s += kutu('kpb', 446, 40, ['Prepare for', 'cardiopulmonary bypass']);
      // ACLS'ten farklar paneli
      const px = dar ? 6 : 404, py = dar ? 500 : 12, pw = dar ? 348 : 230, ph = dar ? 232 : 340;
      s += S.kutu(px, py, pw, ph, {r: 12, renk: on.pan ? 'accent' : 'line', dolgu: 'paper', w: on.pan ? 2.2 : 1.4});
      s += S.t(px + pw / 2, py + 26, 'Differences from standard ALS', {a: 'middle', c: 'b'});
      // şırınga: adrenalin dozu azaltılmış
      const sx = px + 20, sy = py + 54;
      s += S.kutu(sx, sy, 58, 16, {r: 3, renk: 'ink', dolgu: 'paper', w: 1.4}) + S.kutu(sx + 4, sy + 3, 22, 10, {r: 2, renk: 'none', dolgu: 'clin-soft'}) +
        S.cizgi([ [sx + 58, sy + 8], [sx + 76, sy + 8] ], {renk: 'ink', w: 1.6}) + S.cizgi([ [sx - 12, sy + 8], [sx, sy + 8] ], {renk: 'ink', w: 3}) + S.cizgi([ [sx - 12, sy + 1], [sx - 12, sy + 15] ], {renk: 'ink', w: 2});
      s += S.t(sx + 90, sy + 6, ['Adrenaline:', 'reduced dose'], {c: 'k b', lh: 16});
      s += S.t(px + pw / 2, py + (dar ? 118 : 120), 'Avoid', {a: 'middle', c: 'b', renk: 'crit'});
      const ilac = dar ? [ ['Lidocaine'], ['β-blocker'], ['KKB'], ['Vaso-', 'pressin'] ] : [ ['Lidocaine', '(antiarrhythmic)'], ['β-blocker'], ['Calcium', 'channel blocker'], ['Vasopressin'] ];
      ilac.forEach((ad, j) => {
        const x = dar ? px + 44 + j * 86 : px + 62 + (j % 2) * 108, y = dar ? py + 160 : py + 168 + Math.floor(j / 2) * 102;
        s += S.kutu(x - 11, y - 14, 22, 36, {r: 5, renk: 'muted', dolgu: 'chip', w: 1.4}) + S.kutu(x - 6, y - 22, 12, 8, {r: 2, renk: 'muted', dolgu: 'line', w: 1.2}) +
          S.kutu(x - 11, y, 22, 12, {r: 2, renk: 'none', dolgu: 'paper'});
        s += S.daire(x, y + 2, 26, {renk: 'crit', dolgu: 'none', w: 2.6}) + S.cizgi([ [x - 18, y + 20], [x + 18, y - 16] ], {renk: 'crit', w: 2.6});
        s += S.t(x, y + 46, ad, {a: 'middle', c: 'k b', lh: 15});
      });
      return s;
    },
    adimlar: KOLLAPS.map(([ad, metin]) => ({ad, metin}))
  });

  /* ---------- 6) Ultrason probları (resim) ---------- */
  VIZ.kl23a_problar = el => SEKIL.cizim(el, {
    baslik: 'Linear and convex ultrasound probes',
    giris: 'Select a contact surface to explore the relationship between sound returning from the needle and probe geometry. [[K7 s. 1869–1870]]',
    gorunumler: [{ad: 'Contact surfaces', resim: '../img/klinik/23a-problar.webp', en: 1024, boy: 683,
      noktalar: [
        {x: 274, y: 62, ad: 'Linear array', metin: 'A linear probe preserves image geometry; needle visibility falls when the needle advances steeply. [[K7 s. 1869]]'},
        {x: 684, y: 58, ad: 'Convex array', metin: 'For a deep target, a curved array can allow more sound reflected from a steeply angled needle to return to the probe. [[K7 s. 1869–1870]]'}
      ]}]
  });

  /* ---------- 7) Düzlem içi / düzlem dışı: doku bloğu + ekran görüntüsü ---------- */
  const pr = (x, y, z) => [x + 0.45 * z, y - 0.35 * z];
  const ekx = x => 400 + (x - 115) * 2, eky = y => 50 + (y - 175) * 2;
  const benek = (() => { const a = []; for (let k = 0; k < 150; k++) { const h = n => { const v = Math.sin(k * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v); }; a.push([400 + h(1) * 180, 52 + h(2) * 216, 0.8 + h(3) * 1.6, 0.18 + h(4) * 0.4]); } return a; })();
  VIZ.kl23a_duzlem = el => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [360, 626], baslik: 'In-plane and out-of-plane needle approaches', hareket: true, sure: 7,
    secenek: sec('kip', 'Needle approach', ['In-plane', 'Out-of-plane']),
    ciz(S, t, p) {
      const ic = p.kip === '0', dar = S.dar, u = ease(t / 3.4), yay = ease((t - 3.8) / 2.2);
      let L = '';
      // doku bloğu
      const st = (x, y) => `${r1(x)} ${r1(y)}`;
      L += P(S, `M${st(280, 175)}L${st(334, 133)}L${st(334, 253)}L${st(280, 295)}Z`, {f: 'crit-soft', s: 'crit', w: 1.2});
      L += P(S, `M${st(280, 175)}L${st(334, 133)}L${st(334, 253)}L${st(280, 295)}Z`, {f: 'ink', fo: 0.06});
      L += P(S, `M30 175L280 175L280 295L30 295Z`, {f: 'crit-soft', s: 'crit', w: 1.2});
      for (let j = 0; j < 5; j++) L += P(S, yum([ [34, 206 + j * 20], [150, 200 + j * 20], [276, 208 + j * 20] ]), {s: 'crit', w: 1, o: 0.25});
      L += P(S, `M30 175L280 175L280 190L30 190Z`, {f: 'accent-soft', s: 'none'});
      L += P(S, `M30 175L280 175L334 133L84 133Z`, {f: 'accent-soft', s: 'accent', w: 1.4});
      // sinir (kısa eksende kesilen silindir)
      const nf = [170, 245], nb = pr(170, 245, 120);
      L += S.cizgi([nf, nb], {renk: 'warn', w: 32}) + S.cizgi([nf, nb], {renk: 'warn-soft', w: 28});
      L += kesit(S, nf[0], nf[1], 16);
      // ses düzlemi
      const q = [pr(115, 175, 60), pr(205, 175, 60), pr(205, 285, 60), pr(115, 285, 60)];
      L += P(S, 'M' + q.map(v => st(v[0], v[1])).join('L') + 'Z', {f: 'clin', fo: 0.16, s: 'clin', w: 1.4, da: '5 4'});
      const nk = pr(170, 245, 60);
      L += E(S, nk[0], nk[1], 17, 15, {f: 'warn', fo: 0.35, s: 'warn', w: 1.4});
      if (yay > 0) L += E(S, nk[0], nk[1], 17 + 9 * yay, 15 + 8 * yay, {f: 'clin', fo: 0.35, s: 'clin', w: 1});
      // iğne
      let uc, gov, kesisim = null;
      if (ic) {
        const giris = pr(95, 175, 60), son = pr(154, 229, 60), e0 = [giris[0] - son[0], giris[1] - son[1]], el = Math.hypot(e0[0], e0[1]), e = [e0[0] / el, e0[1] / el];
        uc = [S.lerp(giris[0] - e[0] * 0, son[0], 0.1 + 0.9 * u), S.lerp(giris[1], son[1], 0.1 + 0.9 * u)];
        gov = [uc[0] + e[0] * 140, uc[1] + e[1] * 140];
      } else {
        const z = -4 + 70 * u, y = 175 + 0.75 * (z + 4) - 3;
        uc = pr(170, y, z);
        const gz = z - 0.8 * 190, gy = y - 0.6 * 190;
        gov = pr(170, gy, gz);
        if (z >= 60) kesisim = pr(170, 175 + 0.75 * 64 - 3, 60);
      }
      // prob
      const pf = pr(160, 175, 60);
      L += P(S, `M${pf[0] - 45} ${pf[1]}L${pf[0] + 45} ${pf[1]}L${pf[0] + 41} ${pf[1] - 26}L${pf[0] - 41} ${pf[1] - 26}Z`, {f: 'paper', s: 'ink', w: 1.6});
      L += S.cizgi([ [pf[0] - 44, pf[1] - 1], [pf[0] + 44, pf[1] - 1] ], {renk: 'ink', w: 4});
      L += P(S, `M${pf[0] - 27} ${pf[1] - 26}L${pf[0] + 27} ${pf[1] - 26}L${pf[0] + 17} ${pf[1] - 84}L${pf[0] - 17} ${pf[1] - 84}Z`, {f: 'paper', s: 'ink', w: 1.6});
      L += P(S, yum([ [pf[0], pf[1] - 84], [pf[0] + 6, pf[1] - 108], [pf[0] + 30, pf[1] - 128] ]), {s: 'muted', w: 4});
      L += S.cizgi([gov, uc], {renk: 'ink', w: 2.6}) + S.kutu(gov[0] - 7, gov[1] - 7, 14, 14, {r: 3, renk: 'ink', dolgu: 'chip', w: 1.4});
      if (kesisim) L += S.daire(kesisim[0], kesisim[1], 5, {renk: 'paper', dolgu: 'accent', w: 1.4});
      L += S.t(pf[0] + 34, pf[1] - 58, 'Probe', {c: 'k b'}) + S.t(250, 316, 'Sound plane', {c: 'k b', renk: 'clin'}) +
        S.t(150, 316, 'Nerve (short axis)', {a: 'middle', c: 'k b'}) + S.t(gov[0] + (ic ? 12 : -12), gov[1] - 6, 'Needle', {a: ic ? 'start' : 'end', c: 'k b'});
      // ekran
      let R = '';
      R += S.kutu(368, 34, 244, 250, {r: 12, renk: 'muted', dolgu: '#0b0d0e', w: 1.4});
      R += P(S, 'M400 50L580 50L580 270L400 270Z', {f: '#15191b', s: 'none'});
      benek.forEach(([x, y, rr, o]) => { R += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(rr)}" style="fill:#aab4b8;opacity:${r1(o * 10) / 10}"/>`; });
      R += P(S, yum([ [400, 82], [470, 78], [540, 84], [580, 80] ]), {s: '#d9e0e2', w: 2.2, o: 0.75});
      R += P(S, yum([ [400, 150], [470, 146], [540, 152], [580, 148] ]), {s: '#c3cbce', w: 1.4, o: 0.5});
      const nx = ekx(170), ny = eky(245);
      if (yay > 0) R += `<circle cx="${nx}" cy="${ny}" r="${r1(32 + 15 * yay)}" style="fill:#050607;opacity:${r1(0.9 * yay * 10) / 10}"/>`;
      R += `<circle cx="${nx}" cy="${ny}" r="32" style="fill:#4a5357;stroke:#e9eef0;stroke-width:3"/>`;
      FAS.forEach(([a, b, c]) => { R += `<circle cx="${r1(nx + a * 30)}" cy="${r1(ny + b * 30)}" r="${r1(c * 30)}" style="fill:#121517;stroke:#c8d0d2;stroke-width:1.2"/>`; });
      if (ic) {
        const a0 = [ekx(95), eky(175)], a1 = [ekx(S.lerp(95, 154, 0.1 + 0.9 * u)), eky(S.lerp(175, 229, 0.1 + 0.9 * u))];
        if (a1[0] > 400) {
          const k0 = (400 - a0[0]) / (a1[0] - a0[0]), b0 = [400, a0[1] + (a1[1] - a0[1]) * k0];
          R += S.cizgi([b0, a1], {renk: '#f4f7f7', w: 3.4}) + S.daire(a1[0], a1[1], 3.6, {renk: '#ffffff', dolgu: '#ffffff', w: 1});
          R += S.t(a1[0] - 6, a1[1] + 26, 'Needle shaft', {a: 'end', c: 'k b', renk: '#f4f7f7'});
        }
      } else if (kesisim) {
        const kx = ekx(170), ky = eky(175 + 0.75 * 64 - 3);
        R += `<rect x="${kx - 5}" y="${ky + 4}" width="10" height="${r1(270 - ky - 4)}" style="fill:#000;opacity:.45"/>` + S.daire(kx, ky, 4.6, {renk: '#ffffff', dolgu: '#f4f7f7', w: 1});
        R += S.t(kx, ky - 14, 'Crossing point only', {a: 'middle', c: 'k b', renk: '#f4f7f7'});
      }
      R += S.t(nx + 40, ny + 44, 'Nerve', {c: 'k b', renk: '#e9eef0'});
      if (yay > 0.5) R += S.t(490, 262, 'Circumferential spread', {a: 'middle', c: 'k b', renk: '#9fe3da'});
      R += S.t(490, 24, 'Screen image', {a: 'middle', c: 'k m'});
      return dar ? G(L, 'translate(-6 4)') + G(R, 'translate(-310 318)') : L + R;
    },
    metin: p => (p.kip === '0'
      ? 'In the in-plane approach the needle advances parallel to the sound plane; it is used more often because the whole shaft can be followed as it nears the target and passes through surrounding structures. Circumferential spread around the nerve is usually sought, and 10–30 mL is often enough. [[K7 s. 1869]]'
      : 'In the out-of-plane approach the needle is not parallel to the sound plane; on the screen only the point where the needle crosses the plane is seen as a bright dot, and the course of the shaft cannot be followed. The nerve has a honeycomb appearance in short axis. [[K7 s. 1869–1870]]')
  });

  /* ---------- 8) Perinöral kateter ve taşınabilir pompalar (resim) ---------- */
  VIZ.kl23a_kateter = el => SEKIL.cizim(el, {
    baslik: 'Perineural catheter and portable infusion pumps',
    giris: 'In the first view, explore the course of the catheter from the skin entry to the vicinity of the nerve; in the second, the elastomeric and electronic pumps. [[K7 s. 1871–1873]]',
    gorunumler: [
      {ad: 'Tissue section', resim: '../img/klinik/23a-kateter.webp', en: 1024, boy: 683,
        noktalar: [
          {x: 162, y: 186, ad: 'Skin entry', metin: 'The catheter is placed percutaneously. [[K7 s. 1871–1872]]'},
          {x: 654, y: 455, ad: 'Catheter tip', metin: 'Local anaesthetic is given through the catheter adjacent to the nerve, prolonging the block. [[K7 s. 1871–1872]]'},
          {x: 900, y: 484, ad: 'Peripheral nerve', metin: 'The aim is for the catheter tip to stay next to the peripheral nerve. [[K7 s. 1871–1872]]'}
        ]},
      {ad: 'Portable pumps', resim: '../img/klinik/23a-pompalar.webp', en: 1024, boy: 687,
        noktalar: [
          {x: 276, y: 260, ad: 'Elastomeric balloon reservoir', metin: 'The balloon reservoir of a single-use elastomeric pump provides a continuous basal perineural infusion outside hospital. [[K7 s. 1871–1873]]'},
          {x: 250, y: 612, ad: 'Flow restrictor', metin: 'The flow restrictor on the line is a component of the elastomeric pump shown in the diagram; the book introduces the pumps only in general terms and does not mention the restrictor separately. [[K7 s. 1873]]'},
          {x: 712, y: 260, ad: 'Electronic pump body', metin: 'Like the elastomeric pump, the portable electronic pump provides continuous peripheral nerve block in ambulatory patients. [[K7 s. 1871–1873]]'},
          {x: 564, y: 232, ad: 'Patient bolus button', metin: 'Local anaesthetic can be given as bolus doses alone (patient-controlled or automated), as a basal infusion, or as a combination of the two. [[K7 s. 1871]]'},
          {x: 424, y: 412, ad: 'Clamp and connector', metin: 'The thin extension line running from the pump towards the catheter, the clamp and the connector are shown in the diagram. [[K7 s. 1873]]'}
        ]}
    ]
  });

  /* ---------- 8b) Blok haritası anatomik resimler (üst ve alt ekstremite) ---------- */
  VIZ.kl23a_haritaResim = el => SEKIL.cizim(el, {
    baslik: 'Block levels: anatomy of the brachial plexus and lower limb',
    giris: 'In the upper limb, explore the levels from the interscalene groove to the axilla; in the second view, the popliteal sciatic and saphenous nerves. [[K7 s. 1860–1862]]',
    gorunumler: [
      {ad: 'Brachial plexus (upper limb)', resim: '../img/klinik/23a-pleksus-ust.webp', en: 1024, boy: 687, kirp: [52, 0, 920, 687],
        noktalar: [
          {x: 402, y: 162, ad: 'Interscalene groove (roots)', metin: 'The roots lie between the anterior and middle scalene muscles; the interscalene approach targets the shoulder and proximal humerus. [[K7 s. 1860]]'},
          {x: 462, y: 180, ad: 'Phrenic nerve (over anterior scalene)', metin: 'The ipsilateral phrenic nerve is almost always blocked in an interscalene block; bilateral block is contraindicated. [[K7 s. 1860–1861]]'},
          {x: 350, y: 210, ad: 'Trunks (supraclavicular level)', metin: 'The trunks lie above the clavicle; the supraclavicular approach can be chosen for surgery distal to the mid-humerus. [[K7 s. 1860]]'},
          {x: 290, y: 290, ad: 'Cords (infraclavicular level)', metin: 'Below the clavicle, the cords lie around the axillary artery. A block at this level is effective for surgery at and below the elbow. [[K7 s. 1861]]'},
          {x: 230, y: 345, ad: 'Terminal nerves in the axilla', metin: 'In the axillary approach, the terminal nerves around the artery are blocked; the intercostobrachial nerve (T2) is spared. [[K7 s. 1861]]'},
          {x: 176, y: 420, ad: 'Musculocutaneous nerve', metin: 'It leaves proximally, heading for the coracobrachialis muscle, so it is mostly spared in the axillary approach; it is blocked separately for the lateral forearm. [[K7 s. 1861]]'},
          {x: 305, y: 228, ad: 'Clavicle', metin: 'It is the bony boundary separating the supraclavicular (trunk) level from the infraclavicular (cord) level. [[K7 s. 1860–1861]]'}
        ]},
      {ad: 'Lower limb (sciatic and saphenous)', resim: '../img/klinik/23a-bacak-alt.webp', en: 1024, boy: 687, kirp: [196, 0, 640, 687],
        noktalar: [
          {x: 521, y: 215, ad: 'Sciatic nerve (popliteal block site)', metin: 'Blocking the sciatic nerve just before it divides gives good anaesthesia for foot and ankle surgery. [[K7 s. 1861–1862]]'},
          {x: 498, y: 280, ad: 'Tibial nerve', metin: 'The thicker branch arising from the sciatic nerve above the popliteal crease continues down the back of the leg to the foot. [[K7 s. 1861–1862]]'},
          {x: 535, y: 290, ad: 'Common peroneal', metin: 'The thinner lateral branch winds around the neck of the fibula to reach the anterolateral leg. [[K7 s. 1861–1862]]'},
          {x: 478, y: 135, ad: 'Hamstring muscles', metin: 'A popliteal block spares most of the hamstring muscles; it allows the foot to be lifted by flexing the knee and makes walking easier. [[K7 s. 1862]]'},
          {x: 472, y: 358, ad: 'Saphenous nerve (medial knee)', metin: 'The medial leg and ankle are innervated by the saphenous nerve; adding a saphenous (or femoral) block gives complete anaesthesia below the knee. [[K7 s. 1862]]'},
          {x: 472, y: 608, ad: 'In front of the medial malleolus (saphenous territory)', metin: 'The medial leg and ankle are the territory of the saphenous nerve; no sciatic block gives complete anaesthesia in this region. [[K7 s. 1862]]'}
        ]}
    ]
  });

  /* ---------- 9) Perinöral enjeksiyon ile fasyal plan yayılımı (TAP örneği) ---------- */
  VIZ.kl23a_fasya = el => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [360, 340], baslik: 'Perineural and fascial plane spread', hareket: true, sure: 7,
    secenek: sec('kip', 'Target of the local anaesthetic', ['Around the nerve', 'Fascial plane']),
    ciz(S, t, p) {
      const plan = p.kip === '1', dar = S.dar, W = S.w, x0 = 14, x1 = W - 14, u = ease(t / 4.5);
      const dal = (b, ph) => { const a = []; for (let x = x0; x <= x1 + 0.1; x += (x1 - x0) / 30) a.push([x, b + 3 * Math.sin(x / 55 + ph)]); return a; };
      const bant = (ust, alt, o) => P(S, S.d(ust) + alt.slice().reverse().map(([x, y]) => `L${r1(x)} ${r1(y)}`).join('') + 'Z', o);
      const Ly = [ [40, 0], [50, 0.3], [86, 0.8], [122, 1.2], [126, 1.2], [162, 1.7], [184, 1.7], [218, 2.2] ];
      const B = Ly.map(([b, ph]) => dal(b, ph));
      let s = '';
      s += bant(B[0], B[1], {f: 'accent-soft', s: 'accent', w: 1.4});
      s += bant(B[1], B[2], {f: 'warn-soft', s: 'none', fo: 0.8});
      for (let j = 0; j < 9; j++) s += S.daire(x0 + (dar ? 56 : 120) + j * (x1 - x0 - (dar ? 76 : 140)) / 8, 68 + (j % 2) * 6, 9, {renk: 'warn', dolgu: 'none', w: 1});
      const kas = (a, b, egim) => {
        let q = bant(a, b, {f: 'crit-soft', s: 'crit', w: 1.2});
        const y0 = a[0][1] + 4, y1 = b[0][1] - 4;
        for (let x = x0 + 10; x < x1 - 10; x += 18) q += S.cizgi([ [x, y0], [x + egim * (y1 - y0), y1] ], {renk: 'crit', w: 1, soluk: true});
        return q;
      };
      s += kas(B[2], B[3], 0.7) + kas(B[4], B[5], -0.7) + kas(B[6], B[7], 0);
      s += S.cizgi(B[5], {renk: 'muted', w: 1.6}) + S.cizgi(B[6], {renk: 'muted', w: 1.6});
      s += S.cizgi(dal(226, 2.4), {renk: 'muted', w: 1.4, kesik: true});
      // sinirler TAP düzleminde
      const fr = dar ? [0.3, 0.57, 0.84] : [0.22, 0.5, 0.78], ny = 174;
      const nX = fr.map(f => x0 + f * (x1 - x0));
      const hx = plan ? nX[1] + (nX[2] - nX[1]) * 0.42 : nX[1] + 14;
      // yayılım
      if (plan) {
        const a = 18 + (x1 - x0) * 0.46 * u, b = 4 + 6 * u;
        const sl = Math.max(x0 + 4, hx - a), sg = Math.min(x1 - 4, hx + a), sm = (sl + sg) / 2;
        s += P(S, `M${r1(sl)} ${ny}Q${r1(sm)} ${r1(ny - 2.2 * b)} ${r1(sg)} ${ny}Q${r1(sm)} ${r1(ny + 2.2 * b)} ${r1(sl)} ${ny}Z`, {f: 'clin', fo: 0.3, s: 'clin', w: 1.2});
      } else {
        s += S.daire(nX[1], ny, 9 + 9 * u, {renk: 'clin', dolgu: 'clin', w: 1.2}).replace('opacity:1', 'opacity:.75');
      }
      nX.forEach(x => { s += kesit(S, x, ny, 8.5, {w: 1.4}); });
      // iğne
      const bas = [x1 - 8, 8], uc = [hx + 8, ny - 3];
      s += S.cizgi([bas, uc], {renk: 'ink', w: 2.6}) + S.kutu(bas[0] - 7, bas[1] - 4, 14, 12, {r: 3, renk: 'ink', dolgu: 'chip', w: 1.4});
      // katman adları
      const ad = dar ? ['Fat', 'External oblique', 'Internal oblique', 'TAP', 'Transversus abd.'] : ['Subcutaneous fat', 'External oblique', 'Internal oblique', 'TAP plane', 'Transversus abdominis'];
      [ [72, 0], [109, 1], [149, 2], [179, 3], [206, 4] ].forEach(([y, i]) => { s += S.t(x0 + 6, y, ad[i], {c: i === 3 ? 'k a' : 'k b'}); });
      s += S.t(x0 + 6, 244, 'Peritoneum', {c: 'k m'});
      // blok yoğunluğu göstergeleri
      const adlar = dar ? ['T12', 'L1', 'L1'] : ['Subcostal (T12)', 'Ilioinguinal (L1)', 'Iliohypogastric (L1)'];
      const gw = dar ? 70 : 104;
      nX.forEach((x, i) => {
        const ulas = plan ? Math.abs(x - hx) < 18 + (x1 - x0) * 0.46 * u : i === 1;
        const lv = ulas ? (plan ? 0.5 : 1) * Math.min(1, u * 1.3) : 0;
        s += S.t(x, 268, adlar[i], {a: 'middle', c: 'k b'});
        s += S.kutu(x - gw / 2, 278, gw, 12, {r: 6, renk: 'line', dolgu: 'paper', w: 1.2});
        if (lv > 0.01) s += S.kutu(x - gw / 2, 278, gw * lv, 12, {r: 6, renk: 'clin', dolgu: plan ? 'clin-soft' : 'clin', w: 1.2});
      });
      s += S.t(W / 2, 312, dar ? 'Block density in the nerve (schematic)' : 'Block density in each nerve (schematic)', {a: 'middle', c: 'k m'});
      s += S.rozet(W / 2, 22 - (dar ? 0 : 0), plan ? (dar ? 'Large volume · many nerves' : 'Large volume · low concentration · many nerves') : (dar ? 'Around the nerve · single nerve' : 'Directly around the nerve · single nerve'),
        {dolgu: 'clin-soft', renk: 'clin'});
      return s;
    },
    metin: p => (p.kip === '0'
      ? 'When local anaesthetic is deposited directly around a nerve, that nerve is more likely to be blocked. [[K7 s. 1874]]'
      : 'In a fascial plane (in the example, the TAP plane with the subcostal T12, ilioinguinal and iliohypogastric L1 nerves), a single injection reaches several nerves; because of the large volume needed, the concentration is usually reduced and the likelihood of block in a particular nerve falls. It is therefore more suitable when the aim is analgesia. [[K7 s. 1862]] [[K7 s. 1874]]')
  });
})();
