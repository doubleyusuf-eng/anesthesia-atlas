/* Klinik 33a şekilleri. Kaynak: K8 C1 s. 996, 1016–1018, 1078–1079, 1083–1084. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K = (s) => ` [[K8 C1 s. ${s}]]`;

  /* ---- ortak çizim parçaları ---- */
  const TR = { basic: 'c-basic', 'basic-soft': 'c-basic-soft', clin: 'c-clin', 'clin-soft': 'c-clin-soft' };
  const c = (r) => `var(--${TR[r] || r})`;                       // tema rengi
  const v = (r) => `var(--kl33a-${r})`;                          // doku rengi (iki temada aynı)
  const mx = (a, y, b) => `color-mix(in srgb, ${a} ${Math.round(y)}%, ${b})`;
  const n1 = (x) => Math.round(x * 10) / 10;
  const kis = (x, a, b) => Math.max(a, Math.min(b, x));
  const ara = (a, b, u) => a + (b - a) * kis(u, 0, 1);
  const yol = (d, o = {}) => `<path d="${d}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.5};stroke-linecap:${o.uc || 'round'};stroke-linejoin:round;opacity:${o.op ?? 1}${o.k ? `;stroke-dasharray:${o.k}` : ''}"/>`;
  const el2 = (x, y, rx, ry, o = {}) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.5};opacity:${o.op ?? 1}"/>`;
  const g = (x, y, ic, o = {}) => `<g transform="translate(${n1(x)} ${n1(y)})${o.r ? ` rotate(${n1(o.r)})` : ''}${o.s ? ` scale(${o.s})` : ''}"${o.op != null ? ` opacity="${o.op}"` : ''}>${ic}</g>`;
  const rz = (S, x, y, s, o) => `<g class="kl33a-rz">${S.rozet(x, y, s, o)}</g>`;
  const rast = (i) => { const q = Math.sin(i * 127.1 + 11.7) * 43758.5453; return q - Math.floor(q); };
  const don = (x) => ((x % 1) + 1) % 1;
  const boru = (d, w, o = {}) => yol(d, { s: o.duvar || c('muted'), w: w + 6, uc: o.uc || 'butt', op: o.op }) + yol(d, { s: o.ic || c('paper'), w, uc: o.uc || 'butt' });

  const eritrosit = (x, y, s = 1, r = 0) => g(x, y, el2(0, 0, 10, 6.4, { f: v('kan'), s: v('kan-k'), w: 1 }) + el2(0, 0, 5, 2.4, { f: v('kan-k'), op: 0.55 }), { s, r });
  const damla = (x, y, s = 1, f = v('su'), k = c('basic')) => g(x, y, yol('M0 -8C3 -3 6 0 6 4A6 6 0 0 1 -6 4C-6 0 -3 -3 0 -8Z', { f, s: k, w: 1 }), { s });
  const antikor = (x, y, renk, s = 1, r = 0) => g(x, y, yol('M0 10V0L-7 -9M0 0L7 -9', { s: c(renk), w: 3.4 }) + yol('M-10.5 -5.5L-6 0M10.5 -5.5L6 0', { s: c(renk), w: 2 }), { s, r });
  /* serum/kan torbası: üst ortası (x, y), 84 × 120 */
  const torba = (x, y, sivi, ic = '') => g(x, y,
    yol('M-10 -2Q0 -12 10 -2', { s: c('muted'), w: 2 })
    + yol('M-34 0H34Q42 0 42 10V96Q42 112 22 114L8 120H-8L-22 114Q-42 112 -42 96V10Q-42 0 -34 0Z', { f: mx('white', 72, c('paper')), s: c('muted'), w: 2 })
    + yol('M-37 24Q-18 20 0 24T37 24V95Q37 107 20 109L6 114H-6L-20 109Q-37 107 -37 95Z', { f: sivi })
    + ic + yol('M-30 12V88', { s: 'white', w: 3, op: 0.45 }) + yol('M-5 120H5V132H-5Z', { f: c('muted') }));
  /* kas/sinir: miyelinli lif, yatay; hasar 0–1 */
  const sinirLifi = (x, y, L, hasar, t = 0) => {
    let s = yol(`M0 0H${L}`, { s: mx(c('crit'), hasar * 100, v('sinir-k')), w: 5 });
    const n = Math.round(L / 34);
    for (let i = 0; i < n; i++) {
      const x0 = i * 34 + 3, bozuk = hasar > 0.5 && i % 2 === 1;
      s += bozuk
        ? yol(`M${x0 + 2} -9Q${x0 + 9} -5 ${x0 + 11} -8L${x0 + 8} 8Q${x0 + 4} 5 ${x0 + 1} 9ZM${x0 + 20} -6L${x0 + 27} -9V8L${x0 + 18} 6Z`, { f: mx(c('crit'), 55, v('nerve')), s: c('crit'), w: 1.2 })
        : `<rect x="${x0}" y="-11" width="28" height="22" rx="9" style="fill:${mx(c('crit'), hasar * 35, v('nerve'))};stroke:${hasar > 0.5 ? c('crit') : v('sinir-k')};stroke-width:1.3"/>` + yol(`M${x0 + 6} -6H${x0 + 22}`, { s: 'white', w: 2.5, op: 0.5 });
    }
    if (hasar <= 0.5) s += el2(don(t * 0.35) * L, 0, 6, 6, { f: c('basic'), s: 'white', w: 1.5 });
    return g(x, y, s);
  };

  /* ============ 1) Hem yolu ============ */
  const HEM = {
    aip: { ad: 'Acute intermittent porphyria', idrar: 'ALA + PBG', evet: true, b: 0, yer: 'between PBG and uroporphyrinogen (I and III)' },
    pkt: { ad: 'Porphyria cutanea tarda', idrar: 'Uroporphyrin', evet: false, b: 1, yer: 'between uroporphyrinogen and coproporphyrinogen (I and III)' },
    kop: { ad: 'Hereditary coproporphyria', idrar: 'ALA + PBG', evet: true, b: 2, yer: 'between coproporphyrinogen III and protoporphyrinogen' },
    var: { ad: 'Variegate porphyria', idrar: 'ALA + PBG', evet: true, b: 3, yer: 'between protoporphyrinogen and protoporphyrin' }
  };
  const molekul = (tip, x, y, op = 1, s = 1) => {
    let q = '';
    if (tip === 'ala') q = yol('M-9 2L-4.5 -2.5L0 2L4.5 -2.5L9 2', { s: c('basic'), w: 2.4 }) + el2(-9, 2, 2.4, 2.4, { f: c('basic') }) + el2(9, 2, 2.4, 2.4, { f: c('crit') });
    else if (tip === 'pbg') q = yol('M0 -7L6.7 -2.2L4.1 5.7H-4.1L-6.7 -2.2Z', { f: c('basic-soft'), s: c('basic'), w: 2 });
    else {
      const pr = tip === 'proto', r = c(pr ? 'crit' : 'accent'), f = c(pr ? 'crit-soft' : 'accent-soft');
      for (let i = 0; i < 4; i++) q += g(0, 0, yol('M0 -9.5L3.9 -6.6L2.4 -2H-2.4L-3.9 -6.6Z', { f, s: r, w: 1.4 }), { r: i * 90 + 45 });
      if (pr) q += el2(0, 0, 3.4, 3.4, { f: r }) + el2(0, 0, 9.6, 9.6, { s: r, w: 1 });
    }
    return g(x, y, q, { op, s });
  };
  VIZ.kl33a_hem = (el) => SEKIL.sahne(el, {
    baslik: 'Sites of blockage in the haem synthesis pathway', vb: [760, 420], vbDar: [360, 660], hareket: true,
    secenek: { id: 'h', ad: 'Type of porphyria', liste: Object.keys(HEM).map((d) => ({ d, ad: HEM[d].ad })) },
    ciz: (S, t, p) => {
      const H = HEM[p.h], D = S.dar;
      // düğümler akış eksenindeki konum; iki kol çapraz eksende
      const A = D ? { bas: 12, ala: 36, pbg: 88, cat: 116, uro: 196, kop: 300, pgen: 400, pro: 488, son: 516, orta: 118, I: 36, III: 200 }
        : { bas: 16, ala: 48, pbg: 132, cat: 166, uro: 280, kop: 432, pgen: 580, pro: 710, son: 748, orta: 150, I: 84, III: 222 };
      const blok = D ? [156, 252, 352, 446] : [214, 357, 506, 649];
      const P = (a, k) => (D ? [k, a] : [a, k]);
      const dz = (pts) => 'M' + pts.map((q) => q.join(' ')).join('L');
      const iPts = [P(A.bas, A.orta), P(A.cat, A.orta), P(A.cat + 24, A.I), P(A.kop + 34, A.I)];
      const uPts = [P(A.bas, A.orta), P(A.cat, A.orta), P(A.cat + 24, A.III), P(A.son, A.III)];
      let s = '', alt = '', ust = '';
      // yan oluklar
      const oluk = [['I', 'uro'], ['III', 'uro'], ['I', 'kop'], ['III', 'kop']];
      oluk.forEach(([k, d]) => {
        const a = A[d], x0 = D ? A[k] : a, y0 = D ? a + 24 : A[k], akt = p.h === 'pkt' && d === 'uro';
        const q = D ? [[x0, y0], [x0 + 34, y0]] : [[x0, y0], [x0, y0 + 42]];
        alt += boru(dz(q), 8, { duvar: akt ? c('crit') : c('muted'), op: akt ? 1 : 0.55 });
        if (akt) for (let j = 0; j < 2; j++) { const u = don(t * 0.45 + j / 2), m = S.boyunca(q, 0.25 + u * 0.75); ust += molekul('gen', m[0], m[1], 1 - u * 0.3, 0.62); }
        const ad = (d === 'uro' ? 'Uroporphyrin ' : 'Coproporphyrin ') + k;
        ust += D ? S.t(x0 + 40, y0 + 5, ad, { c: akt ? 'b k' : 'k m', renk: akt ? 'crit' : null }) : S.t(x0, y0 + 57, ad, { a: 'middle', c: akt ? 'b k' : 'k m', renk: akt ? 'crit' : null });
      });
      // ana borular (önce bütün duvarlar, sonra bütün lümenler: birleşme yerleri açık kalır)
      const dI = dz(iPts), dU = dz(uPts);
      s += alt + [dI, dU].map((d) => yol(d, { s: c('muted'), w: 30, uc: 'round' })).join('') + [dI, dU].map((d) => yol(d, { s: mx(c('basic'), 9, c('paper')), w: 24, uc: 'round' })).join('');
      s += [dI, dU].map((d) => g(D ? -7 : 0, D ? 0 : -8, yol(d, { s: 'white', w: 2, op: 0.22 }))).join('');
      // moleküller
      const eks = (m) => (D ? m[1] : m[0]);
      const tip = (a) => (a < (A.ala + A.pbg) / 2 + 4 ? 'ala' : a < blok[0] ? 'pbg' : a < blok[3] ? 'gen' : 'proto');
      const kol = (pts, ad) => {
        const blk = ad === 'III' || H.b < 2 ? blok[H.b] : null, n = ad === 'III' ? 13 : 9;
        let q = '';
        for (let k = 0; k < n; k++) {
          const m = S.boyunca(pts, don(t * 0.055 + k / n)), a = eks(m);
          if (ad === 'I' && a < A.cat) continue;                 // ortak giriş bir kez çizilir
          if (blk && a > blk - 14) { if (a > blk + 14 && k % 3 === 0) q += molekul(tip(a), m[0], m[1], 0.35); continue; }
          q += molekul(tip(a), m[0], m[1]);
        }
        if (blk) {                                               // vana önünde birikim
          for (let j = 0; j < 8; j++) {
            const a = blk - 15 - Math.floor(j / 2) * (D ? 10 : 12), kay = j % 2 ? 6 : -6, gor = kis(t * 1.1 - j * 0.35, 0, 1);
            if (a < A.cat + 18) continue;
            const m = P(a, A[ad] + kay); q += molekul(tip(a), m[0], m[1], gor, 0.82);
          }
        }
        return q;
      };
      s += kol(iPts, 'I') + kol(uPts, 'III');
      if (H.b === 0) for (let j = 0; j < 6; j++) { const m = P(A.cat - 2 - Math.floor(j / 2) * 13, A.orta + (j % 2 ? 6 : -6)); s += molekul('pbg', m[0], m[1], kis(t - j * 0.3, 0, 1), 0.85); }
      // kapalı vanalar
      (H.b < 2 ? ['I', 'III'] : ['III']).forEach((k) => {
        const m = P(blok[H.b], A[k]);
        s += g(m[0], m[1], `<rect x="-4.5" y="-16" width="9" height="32" rx="2" style="fill:${c('crit')};stroke:${c('paper')};stroke-width:1.2"/>` + yol('M0 -16V-23', { s: c('crit'), w: 3 }) + yol('M-9 -24H9', { s: c('crit'), w: 5 }), { r: D ? -90 : 0 });
      });
      s += ust;
      const e = (d, k, ad) => (D ? S.t(A[k] + 24, A[d] - 4, ad, { c: 'b k' }) : S.t(A[d], A[k] - 34, ad, { a: 'middle', c: 'b k' }));
      s += e('ala', 'orta', 'ALA') + e('pbg', 'orta', 'PBG') + e('uro', 'I', 'Uroporphyrinogen I') + e('kop', 'I', 'Coproporphyrinogen I')
        + e('uro', 'III', 'Uroporphyrinogen III') + e('kop', 'III', 'Coproporphyrinogen III') + e('pgen', 'III', 'Protoporphyrinogen') + e('pro', 'III', 'Protoporphyrin');
      // sonuç: idrar kabı, sinir hücresi, ilaç
      const yb = D ? 548 : 322, X = D ? [60, 180, 300] : [66, 318, 606];
      const kap = yol('M-30 0H30L25 70Q24 76 17 76H-17Q-24 76 -25 70Z', { f: mx('white', 55, c('paper')), s: c('muted'), w: 2 }) + yol('M-28 22Q-14 18 0 22T28 22L24.5 69Q23 73 17 73H-17Q-23 73 -24.5 69Z', { f: v('idrar') }) + `<rect x="-34" y="-7" width="68" height="9" rx="3" style="fill:${c('basic')}"/>`
        + (p.h === 'pkt' ? molekul('gen', -11, 40) + molekul('gen', 11, 46) + molekul('gen', -3, 61, 1, 0.8) : molekul('ala', -11, 36) + molekul('pbg', 11, 38) + molekul('pbg', -9, 55) + molekul('ala', 10, 58));
      s += g(X[0], yb + (D ? 0 : 2), kap, { s: D ? 0.85 : 1 });
      const h = H.evet ? 1 : 0, hc = H.evet ? mx(c('crit'), 45, v('nerve')) : v('nerve'), hk = H.evet ? c('crit') : v('sinir-k');
      const noron = yol('M0 -14Q-6 -30 -20 -36M-4 -15Q0 -30 6 -38M-13 -4Q-28 -8 -38 -2M-12 8Q-24 18 -34 22M-2 14Q-4 28 -12 34', { s: hk, w: 3.4 }) + yol('M-15 0Q-13 -16 2 -16Q18 -13 22 0Q16 15 0 16Q-14 14 -15 0Z', { f: hc, s: hk, w: 1.8 }) + el2(1, 0, 6, 6, { f: hk }) + sinirLifi(22, 0, D ? 34 : 104, h, t);
      s += g(X[1] - (D ? 6 : 24), yb + (D ? 34 : 40), noron, { s: D ? 0.88 : 1 });
      const sir = `<rect x="-26" y="-9" width="46" height="18" rx="2" style="fill:${mx('white', 60, c('paper'))};stroke:${c('muted')};stroke-width:1.8"/>` + `<rect x="-8" y="-7.5" width="27" height="15" style="fill:${H.evet ? c('crit') : c('ok')};opacity:.75"/>` + yol('M20 0H28M28 0H48M-8 -8V8M-8 0H-42M-42 -9V9M-26 -13V13', { s: c('muted'), w: 2 }) + yol('M2 -8V-3M9 -8V-3M16 -8V-3', { s: c('ink'), w: 1.2 });
      s += g(X[2], yb + (D ? 34 : 40), sir, { r: -28, s: D ? 0.95 : 1 });
      const ren = H.evet ? 'crit' : 'ok', cv = H.evet ? 'evet' : 'no';
      if (D) s += S.t(60, 634, ['In urine', H.idrar], { a: 'middle', c: 'b k' }) + S.t(180, 634, ['Neurological sequelae', `<tspan style="fill:${c(ren)}">${cv}</tspan>`], { a: 'middle', c: 'b k' }) + S.t(300, 634, ['Drug sensitivity', `<tspan style="fill:${c(ren)}">${cv}</tspan>`], { a: 'middle', c: 'b k' });
      else s += S.t(110, 356, 'In urine', { c: 'k m' }) + S.t(110, 375, H.idrar, { c: 'b' }) + S.t(438, 356, 'Neurological sequelae', { c: 'k m' }) + S.t(438, 375, cv, { c: 'b', renk: ren }) + S.t(658, 356, 'Drug sensitivity', { c: 'k m' }) + S.t(658, 375, cv, { c: 'b', renk: ren });
      return s;
    },
    metin: (p) => { const H = HEM[p.h]; return `<b>${H.ad}.</b> The block lies ${H.yer}. In urine, ${p.h === 'pkt' ? 'uroporphyrin is found' : 'ALA and PBG are found'}. Risk of neurological sequelae and drug sensitivity: ${H.evet ? 'present' : 'absent'}${K(1083)}.${p.h === 'pkt' ? ' ALA and PBG, which are associated with neurological sequelae, are not seen in this type' + K(1084) + '.' : ''}`; }
  });

  /* ============ 2) ALA sentetaz ============ */
  const ALAS = {
    b: { ad: 'Baseline', ac: 0.35, sev: 0.3, m: 'The diagram shows ALA and PBG levels before enzyme induction for comparison' },
    i: { ad: 'Inducing drugs', ac: 1, sev: 1, m: 'Unsafe drugs such as barbiturates, phenytoin and carbamazepine can exacerbate the disease: ALA synthase is induced and the pool upstream of the block overflows' },
    p: { ad: 'Propofol', ac: 0.35, sev: 0.3, m: 'Miller lists propofol among the drugs reported to be safe. The diagram shows an example in which no attack develops' },
    a: { ad: 'Fasting / infection / menstruation', ac: 0.35, sev: 0.78, m: 'An attack can develop during these periods. Miller does not state how they affect the enzyme; the question mark indicates this' },
    g: { ad: 'Glucose given', ac: 0.1, sev: 0.12, m: 'Glucose suppresses ALA synthase activity and can help prevent or terminate an attack' }
  };
  VIZ.kl33a_alas = (el) => SEKIL.sahne(el, {
    baslik: 'ALA synthase in the liver cell', vb: [700, 400], vbDar: [360, 560], hareket: true,
    secenek: { id: 'd', ad: 'Status', liste: Object.keys(ALAS).map((d) => ({ d, ad: ALAS[d].ad })) },
    ciz: (S, t, p) => {
      const D = S.dar, Q = ALAS[p.d], k = D ? 0.8 : 1, ox = D ? 0 : 0, oy = D ? 112 : 10;
      const T = (x, y, s, o) => S.t(ox + x * k, oy + y * k, s, o);
      const sev = ara(0.3, Q.sev, t / 3), ac = ara(0.35, Q.ac, t / 1.5);
      let h = '';
      // hepatosit: köşeli hücre, çift zar, çekirdek, endoplazmik retikulum
      h += yol('M40 8H400Q440 12 444 50L440 330Q436 372 396 376H52Q12 372 10 332L8 52Q10 12 40 8Z', { f: mx(v('mukoza'), 22, c('paper')), s: v('mukoza-k'), w: 3 });
      h += yol('M44 16H396Q432 20 435 52L432 328Q428 364 394 367H56Q21 364 19 330L17 54Q19 20 44 16Z', { s: v('mukoza-k'), w: 1.2, op: 0.6 });
      h += el2(82, 292, 48, 44, { f: mx(c('basic'), 28, c('paper')), s: c('basic'), w: 2 }) + el2(92, 298, 13, 12, { f: c('basic'), op: 0.7 });
      h += yol('M30 218Q50 206 72 218T116 216M34 232Q54 220 76 232T122 230', { s: v('mukoza-k'), w: 2.4, op: 0.5 });
      // mitokondri: dış zar + kristalı iç zar
      h += yol('M86 34H352Q412 38 412 96Q410 154 350 158H92Q36 154 34 96Q36 38 86 34Z', { f: mx(v('kan'), 24, c('paper')), s: v('kan-k'), w: 2.6 });
      h += yol('M90 44H118V92Q124 102 130 92V44H162V78Q168 88 174 78V44H350Q402 48 402 96Q400 144 350 148H346V112Q340 102 334 112V148H160V116Q154 106 148 116V148H94Q46 144 44 96Q46 50 90 44Z', { f: mx(v('kan'), 12, c('paper')), s: v('kan-k'), w: 1.6 });
      // enzim = musluk gövdesi
      h += boru('M196 92H262Q280 92 280 110V176', 22, { duvar: c('clin'), ic: mx(v('su'), 35, c('paper')) });
      h += `<rect x="214" y="72" width="38" height="40" rx="8" style="fill:${c('clin')}"/>`;
      h += g(233, 92, yol(`M0 0V-${36}`, { s: c('clin'), w: 6 }) + g(0, -36, yol('M-19 0H19', { s: c('clin'), w: 8 }) + el2(0, 0, 5, 5, { f: c('paper') }), { r: ac * 80 }));
      h += `<rect x="228" y="${n1(81 - ac * 14)}" width="10" height="22" rx="2" style="fill:${c('paper')};opacity:.85"/>`;
      // havuz: blokajlı boru
      const y0 = 350, yS = y0 - 20 - sev * 92;
      h += yol('M196 232V330Q196 350 218 350H340Q362 350 362 330V232', { f: mx('white', 30, c('paper')) });
      h += yol(`M199 ${n1(yS)}Q${240} ${n1(yS - 4 * Math.sin(t * 2))} 280 ${n1(yS)}T359 ${n1(yS)}V330Q359 347 340 347H218Q199 347 199 330Z`, { f: mx(c('basic'), 32, c('paper')) });
      for (let i = 0; i < 26; i++) {
        const yy = 338 - Math.floor(i / 6) * 22; if (yy < yS + 8) break;
        h += molekul(i % 3 ? 'ala' : 'pbg', 214 + (i % 6) * 26 + (Math.floor(i / 6) % 2) * 8, yy + 2 * Math.sin(t * 2 + i), 1, 0.82);
      }
      h += yol('M196 232V330Q196 350 218 350H340Q362 350 362 330V232', { s: c('muted'), w: 4 });
      h += yol('M362 318H424M362 338H424', { s: c('muted'), w: 3 }) + `<rect x="376" y="310" width="10" height="36" rx="2" style="fill:${c('crit')}"/>`;
      // damlalar
      const nd = Math.max(1, Math.round(ac * 6));
      for (let i = 0; i < nd; i++) { const u = don(t * 0.5 + i / nd); h += molekul('ala', 280 + (i % 2 ? 4 : -4), ara(176, yS - 4, u * u), 1, 0.9); }
      // taşma
      if (sev > 0.7) for (let i = 0; i < 5; i++) { const u = don(t * 0.22 + i / 5); const X = D ? ara(340, 300, u) : ara(366, 520, u), Y = D ? ara(228, 440, u) : ara(226, 250 + i * 8, u); h += molekul(i % 2 ? 'ala' : 'pbg', X, Y, 0.95, 0.9); }
      let s = g(ox, oy, h, { s: k });
      const ha = kis((sev - 0.55) * 3, 0, 1);
      s += D ? sinirLifi(60, 484, 240, ha, t) : g(560, 384, sinirLifi(0, 0, 238, ha, t), { r: -90 });
      s += D ? S.t(180, 520, 'nerve fibre', { a: 'middle', c: 'b k', renk: ha > 0.5 ? 'crit' : null }) : S.t(582, 290, 'nerve fibre', { c: 'b k', renk: ha > 0.5 ? 'crit' : null });
      if (ha > 0.5) s += D ? S.t(180, 538, 'neurological symptom', { a: 'middle', c: 'k', renk: 'crit' }) : S.t(582, 309, 'neurological symptom', { c: 'k', renk: 'crit' });
      s += T(D ? 60 : 60, 182, 'mitochondrion', { c: 'k m' }) + T(304, 82, 'ALA synthase', { a: 'start', c: 'b k', renk: 'clin' }) + T(190, 262, ['ALA', 'PBG'], { a: 'end', c: 'b k' }) + T(382, 300, 'block', { a: 'middle', c: 'b k', renk: 'crit' });
      // dış etken
      const ex = D ? 70 : 600, ey = D ? 48 : 62;
      const hedef = D ? [187, 136] : [262, 66];
      if (p.d === 'i') {
        const hap = g(-34, 4, yol('M-18 -9H0V9H-18A9 9 0 0 1 -18 -9Z', { f: c('crit') }) + yol('M0 -9H18A9 9 0 0 1 18 9H0Z', { f: c('paper'), s: c('crit'), w: 1.6 }), { r: -30 });
        const sir = g(24, 2, `<rect x="-20" y="-8" width="38" height="16" rx="2" style="fill:${c('paper')};stroke:${c('muted')};stroke-width:1.8"/><rect x="-4" y="-6.5" width="21" height="13" style="fill:${c('crit')};opacity:.7"/>` + yol('M18 0H42M-4 0H-32M-32 -8V8', { s: c('muted'), w: 2 }), { r: 30 });
        s += g(ex, ey - 10, hap + sir) + (D ? S.t(134, 26, ['barbiturates, phenytoin,', 'carbamazepine (+)'], { c: 'b k' }) : S.t(ex, 100, ['barbiturates, phenytoin,', 'carbamazepine (+)'], { a: 'middle', c: 'b k' }));
        s += D ? S.ok([[110, 62], [160, 82], hedef], { renk: 'crit', w: 3 }) : S.ok([[540, 52], [450, 34], [254, 64]], { renk: 'crit', w: 3 });
      } else if (p.d === 'p') {
        s += g(ex, 8, torba(0, 4, 'white'), { s: 0.62 })
          + S.t(D ? 115 : 600, D ? 46 : 120, 'propofol', { a: D ? 'start' : 'middle', c: 'b k' });
      } else if (p.d === 'g') {
        s += g(ex, D ? 8 : 12, torba(0, 4, mx(v('su'), 45, 'white')), { s: D ? 0.62 : 0.72 });
        s += D ? S.t(112, 48, 'glucose (−)', { c: 'b' }) : S.t(ex + 24, 60, 'glucose (−)', { c: 'b' });
        s += D ? S.ok([[70, 92], [110, 106], hedef], { renk: 'ok', w: 3 }) : S.ok([[560, 80], [450, 34], [254, 64]], { renk: 'ok', w: 3 });
      } else if (p.d === 'a') {
        s += g(ex - 38, ey - 6, yol('M-24 -2H24Q22 20 0 22Q-22 20 -24 -2Z', { f: mx('white', 60, c('paper')), s: c('muted'), w: 2 }) + el2(0, -2, 24, 6, { f: mx(c('muted'), 20, c('paper')), s: c('muted'), w: 1.6 }));
        s += g(ex + 22, ey - 8, `<rect x="-5" y="-26" width="10" height="38" rx="5" style="fill:${c('paper')};stroke:${c('muted')};stroke-width:1.8"/><rect x="-2" y="-14" width="4" height="26" style="fill:${c('crit')}"/>` + el2(0, 16, 8, 8, { f: c('crit'), s: c('muted') }));
        s += D ? S.t(122, 28, ['fasting, infection,', 'menstruation'], { c: 'b k' }) : S.t(ex, 104, ['fasting, infection,', 'menstruation'], { a: 'middle', c: 'b k' });
        s += rz(S, D ? 254 : 480, D ? 92 : 62, '?', { dolgu: 'warn-soft', renk: 'warn', w: 28 });
      }
      return s;
    },
    metin: (p) => `<b>${ALAS[p.d].ad}.</b> ${ALAS[p.d].m}${K(1084)}.`
  });

  /* ============ 3) Herediter anjiyoödem ============ */
  const kalkan = (x, y, s = 1) => g(x, y, yol('M0 -11L9 -7V1Q8 9 0 13Q-8 9 -9 1V-7Z', { f: c('ok'), s: c('paper'), w: 1.4 }) + yol('M-4 1L-1 5L5 -3', { s: c('paper'), w: 2 }), { s });
  const bradi = (x, y, s = 1, r = 0) => g(x, y, [0, 1, 2, 3].map((i) => el2(i * 5 - 7.5, i % 2 ? -2 : 2, 3.3, 3.3, { f: c('crit'), s: c('paper'), w: 0.8 })).join(''), { s, r });
  const HAO = {
    s: ['Healthy', () => [8, 3, 0]],
    a: ['HAE attack', (t) => [2, 16, ara(0.15, 1, t / 4)]],
    e: ['Attack + adrenaline / antihistamine / steroid', () => [2, 16, 1]],
    c: ['Attack + C1-INH', (t) => [ara(2, 9, t / 4), ara(16, 4, (t - 1) / 5), ara(1, 0.3, (t - 2) / 8)]],
    t: ['Attack + FFP', (t) => [ara(2, 7, t / 4), ara(16, 6, (t - 1) / 6), ara(1, 0.42, (t - 2) / 8)]]
  };
  VIZ.kl33a_hao = (el) => SEKIL.sahne(el, {
    baslik: 'Bradykinin in the capillary and laryngeal oedema', vb: [700, 400], vbDar: [360, 640], hareket: true,
    secenek: { id: 'd', ad: 'Status', liste: Object.keys(HAO).map((d) => ({ d, ad: HAO[d][0] })) },
    ciz: (S, t, p) => {
      const D = S.dar, [nC, nB, od] = HAO[p.d][1](t), W = D ? 360 : 420, yU = 150, yA = 244;
      let s = '';
      // doku + damar
      s += `<rect x="0" y="112" width="${W}" height="172" rx="14" style="fill:${mx(v('mukoza'), 30, c('paper'))}"/>`;
      for (let i = 0; i < 9; i++) s += yol(`M${8 + i * 46} ${i % 2 ? 128 : 270}q16 ${-5 - od * 4} 32 0`, { s: v('mukoza-k'), w: 1.6, op: 0.4 });
      s += `<rect x="0" y="${yU}" width="${W}" height="${yA - yU}" style="fill:${mx(v('kan'), 24, c('paper'))}"/>`;
      const ara1 = 2 + od * 13, hw = 70;
      for (let i = -1; i < W / hw + 1; i++) for (const [y, yon] of [[yU, -1], [yA, 1]]) {
        const x0 = i * hw + (yon > 0 ? 32 : 0) + ara1 / 2, x1 = x0 + hw - ara1, o = yon * 13;
        if (x1 < 24 || x0 > W - 24) continue;
        const a = Math.max(0, x0), b = Math.min(W, x1), m = (x0 + x1) / 2;
        s += yol(`M${n1(a)} ${y}Q${n1(a + 4)} ${y + o * 0.6} ${n1((a + m) / 2)} ${y + o * 0.7}Q${n1(m)} ${y + o * 1.5} ${n1((m + b) / 2)} ${y + o * 0.7}Q${n1(b - 4)} ${y + o * 0.6} ${n1(b)} ${y}Z`, { f: v('vessel'), s: v('mukoza-k'), w: 1.4 });
        if (m > 14 && m < W - 14) s += el2(m, y + o * 0.52, 10, 4, { f: c('basic'), op: 0.75 });
      }
      for (let i = 0; i < 6; i++) { const x = don(t * 0.07 + i / 6) * (W + 40) - 20; if (x > 10 && x < W - 10) s += eritrosit(x, 178 + (i % 3) * 20, 1, 10 + i * 25); }
      const yay = (n, ciz, off) => { let q = ''; for (let i = 0; i < Math.ceil(n); i++) { const x = don(rast(i + off) + t * 0.035) * (W - 36) + 18; q += g(0, 0, ciz(x, yU + 18 + rast(i + off + 40) * (yA - yU - 36), i), { op: kis(n - i, 0, 1) }); } return q; };
      s += yay(nB, (x, y, i) => bradi(x, y, 1, i * 37), 3) + yay(nC, (x, y) => kalkan(x, y, 1), 70);
      // sızan sıvı
      if (od > 0.1) { const n = Math.round(od * 12); for (let i = 0; i < n; i++) { const u = don(t * 0.3 + rast(i)), ust = i % 2, kx = (1 + Math.floor(rast(i + 9) * (W / hw - 1))) * hw + (ust ? 0 : 32); if (kx < W - 8) s += damla(kx + Math.sin(u * 4 + i) * 5, ust ? yU - 4 - u * 26 : yA + 6 + u * 24, 0.75); } }
      // infüzyon
      if (p.d === 'c' || p.d === 't') {
        s += g(54, 10, torba(0, 4, p.d === 't' ? mx(v('idrar'), 60, 'white') : mx(c('ok'), 18, 'white')), { s: 0.62 }) + yol(`M54 92V${yU + 22}`, { s: c('muted'), w: 4 }) + yol(`M54 ${yU - 14}V${yU + 26}`, { s: c('ink'), w: 2 });
        for (let i = 0; i < 3; i++) s += kalkan(54, 92 + don(t * 0.3 + i / 3) * 84, 0.55);
        if (p.d === 't') { for (let i = 0; i < 5; i++) s += g(don(rast(i + 200) + t * 0.035) * (W - 36) + 18, yU + 20 + rast(i + 230) * 56, yol('M0 -7L7 0L0 7L-7 0Z', { f: c('warn'), s: c('paper'), w: 1.2 })); }
        s += S.t(90, 40, p.d === 't' ? 'Fresh frozen plasma' : 'C1-INH', { c: 'b' });
        if (p.d === 't') s += S.t(90, 62, 'C1-INH + other complement components', { c: 'k m' }) + rz(S, D ? 202 : 208, 88, 'only if no other treatment is available', { dolgu: 'warn-soft', renk: 'warn' });
        else s += S.t(90, 62, 'oedema may subside', { c: 'k m' });
      } else if (p.d === 'e') {
        [0, 1, 2].forEach((i) => { s += g(34 + i * 34, 52, yol('M-8 -14H8V26Q8 30 4 30H-4Q-8 30 -8 26Z', { f: mx('white', 50, c('paper')), s: c('muted'), w: 1.8 }) + yol('M-6 4H6V26Q6 28 4 28H-4Q-6 28 -6 26Z', { f: c(['basic', 'clin', 'accent'][i]), op: 0.7 }) + yol('M-9 -20H9V-13H-9Z', { f: c('muted') })); });
        s += S.t(126, 48, 'oedema may persist', { c: 'b k', renk: 'crit' }) + S.t(126, 68, 'often ineffective', { c: 'k m' });
      } else s += S.t(0, 98, 'capillary and surrounding tissue', { c: 'k m' });
      // gösterge
      const yg = 312;
      s += kalkan(14, yg) + S.t(30, yg + 5, 'C1-INH', { c: 'b k' }) + bradi(108, yg) + S.t(126, yg + 5, 'bradykinin', { c: 'b k' }) + damla(216, yg) + S.t(230, yg + 5, 'leaking fluid', { c: 'b k' });
      if (p.d === 't') s += D ? g(14, yg + 26, yol('M0 -7L7 0L0 7L-7 0Z', { f: c('warn') })) + S.t(30, yg + 31, 'other complement components', { c: 'k' }) : g(318, yg, yol('M0 -7L7 0L0 7L-7 0Z', { f: c('warn') })) + S.t(331, yg + 5, 'complement', { c: 'k' });
      // larinks girişi (laringoskopik bakış: epiglot üstte, aritenoidler altta)
      const cx = D ? 180 : 566, cy = D ? 490 : 186, e = od;
      let L = el2(0, 0, 122, 122, { f: v('thick') }) + el2(0, 0, 116, 116, { f: v('mukoza') });
      L += yol('M-92 -20Q-70 -74 0 -78Q70 -74 92 -20Q96 40 52 84Q0 104 -52 84Q-96 40 -92 -20Z', { f: mx(v('mukoza-k'), 42, v('mukoza')) });
      const a = ara(25, 5, e);   // glottis yarı genişliği
      L += yol(`M0 -42Q${n1(a * 0.8)} 4 ${n1(a)} 40Q0 ${n1(50 - e * 4)} ${n1(-a)} 40Q${n1(-a * 0.8)} 4 0 -42Z`, { f: v('thick') });
      if (a > 12) for (let i = 0; i < 3; i++) L += yol(`M${n1(-a * 0.5)} ${14 + i * 10}Q0 ${9 + i * 10} ${n1(a * 0.5)} ${14 + i * 10}`, { s: mx(v('mukoza'), 50, v('thick')), w: 2, op: 0.7 });
      [-1, 1].forEach((y) => {
        L += yol(`M0 -44Q${n1(y * a * 0.8)} 4 ${n1(y * a)} 42L${n1(y * (a + 11))} 40Q${n1(y * (a * 0.8 + 13))} -4 ${y * 5} -44Z`, { f: '#F6EFE2', s: v('mukoza-k'), w: 0.8 });
        const w = ara(20, 42, e);
        L += yol(`M${y * 6} -50Q${n1(y * (a + 16))} -20 ${n1(y * (a + 12))} 34Q${n1(y * (a + 12 + w))} 44 ${n1(y * (a + 16 + w))} 0Q${n1(y * (a + 8 + w))} -46 ${y * 30} -62Z`, { f: mx('white', e * 34, v('mukoza')), s: v('mukoza-k'), w: 1.6 });
        L += yol(`M${n1(y * (a + 22))} -18Q${n1(y * (a + 30 + e * 10))} 4 ${n1(y * (a + 22))} 26`, { s: 'white', w: ara(2, 7, e), op: 0.38 });
        L += el2(y * (a * 0.7 + 12), 60, ara(14, 23, e), ara(13, 21, e), { f: mx('white', e * 34, v('mukoza')), s: v('mukoza-k'), w: 1.6 }) + el2(y * (a * 0.7 + 14) - 3, 54, 5, 3, { f: 'white', op: 0.5 });
      });
      const ep = ara(0, 14, e);
      L += yol(`M-58 -58Q-40 ${n1(-40 + ep)} 0 ${n1(-38 + ep)}Q40 ${n1(-40 + ep)} 58 -58Q46 ${n1(-92 - ep * 0.4)} 0 ${n1(-94 - ep * 0.4)}Q-46 ${n1(-92 - ep * 0.4)} -58 -58Z`, { f: mx('white', 20 + e * 25, v('mukoza')), s: v('mukoza-k'), w: 2 }) + yol(`M-34 -72Q0 -84 34 -72`, { s: 'white', w: 4, op: 0.4 });
      s += g(cx, cy, L, { s: D ? 0.98 : 1 });
      s += S.t(D ? 306 : cx, D ? 382 : 52, 'laryngeal inlet', { a: 'middle', c: 'k m' }) + S.t(cx, cy + 144, od < 0.1 ? 'airway patent' : p.d === 'a' ? 'airway narrowing' : od > 0.6 ? 'airway narrow' : 'oedema subsiding', { a: 'middle', c: 'b', renk: od < 0.1 ? 'ok' : od > 0.6 ? 'crit' : 'warn' });
      return s;
    },
    metin: (p) => ({
      s: 'C1-INH is sufficient and bradykinin is low; vascular permeability does not increase',
      a: 'C1-INH is low or dysfunctional. Excess bradykinin increases vascular permeability; subcutaneous tissue and submucosa swell, and airway oedema can lead to an unexpected difficult airway',
      e: 'In an acute HAE attack, adrenaline, antihistamines and corticosteroids are often ineffective',
      c: 'C1-INH replacement is given. If oedema develops, the C1-INH dose can be repeated',
      t: 'FFP contains C1-INH and has been used successfully in attacks. Because it also carries the other complement components, it can theoretically worsen the attack; it is given only if no other treatment is available'
    })[p.d].replace(/^/, `<b>${HAO[p.d][0]}.</b> `) + K(1079) + '.'
  });

  /* ============ 4) IgA eksikliği ============ */
  const NOKTA700 = (() => { let a = ''; for (let r = 0; r < 20; r++) for (let k = 0; k < 35; k++) if (!(r === 8 && k === 22)) a += `M${k * 5.4} ${r * 5.4}h.01`; return a; })();
  VIZ.kl33a_iga = (el) => SEKIL.sahne(el, {
    baslik: 'Frequency of selective IgA deficiency', vb: [530, 240], vbDar: [360, 270],
    secenek: { id: 'd', ad: 'Clinical clue', liste: [
      { d: 's', ad: 'Respiratory tract' }, { d: 'b', ad: 'Gastrointestinal tract' }, { d: 'e', ad: 'Connective tissue' }
    ] },
    ciz: (S, t, p) => {
      const D = S.dar;
      const ag = yol(NOKTA700, { s: c('muted'), w: 3.1 })
        + el2(22 * 5.4, 8 * 5.4, 3.5, 3.5, { f: c('crit'), s: c('paper'), w: 0.8 });
      const satir = { s: 'Sinusitis, otitis', b: 'Diarrhoea, malabsorption', e: 'RA, Sjogren syndrome, SLE' }[p.d];
      return g(16, 17, ag, { s: D ? 1.78 : 1.6 })
        + S.t(D ? 180 : 420, D ? 224 : 94, ['About 1 in 700', 'IgA &lt; 5 mg/dL'], { a: 'middle', c: 'b', renk: 'crit', lh: 19 })
        + S.t(D ? 180 : 265, D ? 264 : 218, satir, { a: 'middle', c: 'b k' });
    },
    metin: (p) => ({
      s: 'Recurrent infections may appear as sinusitis or otitis',
      b: 'In gastrointestinal tract infections, diarrhoea, malabsorption or both may be seen',
      e: 'If rheumatoid arthritis, Sjogren syndrome or systemic lupus erythematosus is present, consider selective IgA deficiency'
    })[p.d] + K(1079) + '.'
  });

  /* ============ 5) Kistik fibroz ============ */
  VIZ.kl33a_kf = (el) => SEKIL.sahne(el, {
    baslik: 'Chloride and water in the airway epithelium', vb: [700, 440], vbDar: [360, 640], hareket: true,
    secenek: { id: 'd', ad: 'Status', liste: [{ d: 's', ad: 'Healthy' }, { d: 'k', ad: 'Cystic fibrosis' }] },
    ciz: (S, t, p) => {
      const D = S.dar, kf = p.d === 'k', u = kf ? kis(t / 2.5, 0, 1) : 0, k = D ? 0.82 : 1, W = 440;
      const yTop = 232, su = ara(34, 9, u), muk = ara(22, 92, u), ySu = yTop - su, yM = ySu - muk;
      let h = `<rect x="0" y="20" width="${W}" height="212" style="fill:${mx(v('su'), 9, c('paper'))}"/>`;
      // mukus
      h += yol(`M0 ${n1(yM)}${[0, 1, 2, 3].map((i) => `Q${i * 110 + 28} ${n1(yM - 5 - u * 9 * (i % 2 ? 1 : -0.4))} ${i * 110 + 55} ${n1(yM)}T${i * 110 + 110} ${n1(yM)}`).join('')}V${n1(ySu)}H0Z`, { f: mx(v(kf ? 'mukus-k' : 'mucus'), ara(45, 62, u), mx(v('mucus'), 50, c('paper'))), s: v('mukus-k'), w: 1.5 });
      for (let i = 0; i < 5; i++) { const x = kf ? 30 + i * 90 : don(i / 5 + t * 0.08) * W; h += yol(`M${n1(x)} ${n1(yM + 8)}q12 ${4 + u * 8} 24 0`, { s: v('mukus-k'), w: 1.8, op: 0.55 }); }
      // su katmanı
      h += `<rect x="0" y="${n1(ySu)}" width="${W}" height="${n1(su)}" style="fill:${mx(v('su'), 55, c('paper'))}"/>`;
      // hücreler
      for (let i = 0; i < 7; i++) {
        const x = i * 63, goblet = i === 3;
        h += yol(`M${x + 1} ${yTop}H${x + 62}L${x + 58} 384H${x + 5}Z`, { f: mx(v('mukoza'), goblet ? 48 : 30, c('paper')), s: v('mukoza-k'), w: 1.6 });
        h += el2(x + 31, 344, 13, 18, { f: mx(c('basic'), 55, c('paper')), s: c('basic'), w: 1.4 });
        if (goblet) { for (let j = 0; j < 12; j++) h += el2(x + 14 + (j % 3) * 17 + (Math.floor(j / 3) % 2) * 4, 250 + Math.floor(j / 3) * 17, 7.5, 7, { f: v('mucus'), s: v('mukus-k'), w: 1 }); continue; }
        for (let j = 0; j < 8; j++) {
          const eg = kf ? 11 + j % 3 * 2 : 8 * Math.sin(t * 5 - (x + j * 7) * 0.045), uz = kf ? ara(26, 9, u) : 26, xx = x + 7 + j * 7;
          h += yol(`M${xx} ${yTop}Q${xx} ${n1(yTop - uz * 0.6)} ${n1(xx + eg)} ${n1(yTop - uz)}`, { s: v('mukoza-k'), w: 2.2 });
        }
        if (i === 1 || i === 4 || i === 5) {          // klorür kanalı: iki yarım silindir, arası gözenek
          const ac = kf ? 1.5 : 6, r = kf ? c('muted') : c('clin');
          h += g(x + 31, yTop, yol(`M${-ac} -11Q${-ac - 11} -12 ${-ac - 11} 0T${-ac} 13ZM${ac} -11Q${ac + 11} -12 ${ac + 11} 0T${ac} 13Z`, { f: r, s: c('paper'), w: 1.2 }) + (kf ? yol('M-9 -9L9 11M9 -9L-9 11', { s: c('crit'), w: 3 }) : ''));
          for (let j = 0; j < 3; j++) {
            const q = don(t * 0.28 + j / 3 + i * 0.17), yy = kf ? 260 + j * 18 + 3 * Math.sin(t * 2 + j) : ara(306, yTop - su + 6, q), xx = x + 31 + (kf ? (j - 1) * 13 : Math.sin(q * 9) * 3);
            h += g(xx, yy, el2(0, 0, 8, 8, { f: c('ok'), s: c('paper'), w: 1.4 }) + yol('M-3.6 0H3.6', { s: c('paper'), w: 2 }));
            if (!kf) h += damla(x + 48 + (j % 2) * 4, ara(300, yTop - 6, don(q + 0.5)), 0.72);
          }
        }
      }
      h += `<rect x="0" y="384" width="${W}" height="9" rx="3" style="fill:${v('mukoza-k')};opacity:.7"/>`;
      if (kf) for (let i = 0; i < 9; i++) h += g(30 + (i * 47) % 400, yM + 22 + (i * 19) % 55, `<rect x="-9" y="-4" width="18" height="8" rx="4" style="fill:${c('crit')};stroke:${c('paper')};stroke-width:1"/>` + yol('M9 0q5 -4 9 0t8 0', { s: c('crit'), w: 1.4 }), { r: i * 53, op: u });
      let s = g(0, 0, h, { s: k });
      const T = (x, y, q, o) => S.t(x * k, y * k, q, o);
      s += T(8, kf ? 46 : 60, 'airway lumen', { c: 'k m' }) + T(432, kf ? yM - 14 : yM - 12, kf ? 'thick, viscous mucus' : 'thin mucus', { a: 'end', c: 'b k' }) + T(220, kf ? ySu - 5 : ySu + 21, kf ? 'water layer thin' : 'water layer', { a: 'middle', c: 'b k', renk: 'basic' });
      s += g(10 * k + 4, (D ? 336 : 414), el2(0, 0, 8, 8, { f: c('ok') }) + yol('M-3.6 0H3.6', { s: c('paper'), w: 2 })) + S.t(10 * k + 18, (D ? 341 : 419), 'chloride (Cl⁻)', { c: 'b k' }) + damla(D ? 128 : 136, D ? 336 : 414) + S.t(D ? 142 : 150, D ? 341 : 419, 'su', { c: 'b k' });
      s += g(D ? 190 : 198, D ? 336 : 414, yol('M-2.5 -8Q-11 -9 -11 0T-2.5 9ZM2.5 -8Q11 -9 11 0T2.5 9Z', { f: c(kf ? 'muted' : 'clin') })) + S.t(D ? 207 : 215, D ? 341 : 419, kf ? 'impaired chloride transport' : 'chloride channel', { c: 'b k' });
      // bronş enine kesiti
      const bx = D ? 92 : 570, by = D ? 462 : 116;
      const dal = (r, gen, n, faz = 0) => { let q = ''; for (let i = 0; i <= 72; i++) { const a = (i / 72) * 2 * Math.PI, rr = r + gen * Math.sin(a * n + faz) + (kf ? 5 * Math.sin(a * 2 + 1) : 0); q += (i ? 'L' : 'M') + n1(Math.cos(a) * rr) + ' ' + n1(Math.sin(a) * rr); } return q + 'Z'; };
      let B = yol(dal(ara(66, 78, u), 0, 1), { f: mx(v('mukoza'), 45, c('paper')), s: v('mukoza-k'), w: 2 });
      for (let i = 0; i < 4; i++) B += g(0, 0, yol(`M-20 ${-57 - 8 * u}Q0 ${-68 - 8 * u} 20 ${-57 - 8 * u}Q22 ${-50 - 8 * u} 16 ${-48 - 8 * u}Q0 ${-56 - 8 * u} -16 ${-48 - 8 * u}Q-22 ${-50 - 8 * u} -20 ${-57 - 8 * u}Z`, { f: v('bone'), s: v('kemik-k'), w: 1.2 }), { r: i * 90 + 30 });
      B += yol(dal(ara(42, 58, u), ara(2.6, 4, u), 11), { f: v('mukoza'), s: v('mukoza-k'), w: 2 }) + yol(dal(ara(35, 49, u), ara(2.6, 4, u), 11), { f: v('thick') });
      if (kf) B += yol(dal(ara(10, 46, u), 4, 11), { f: mx(v('mucus'), 80, v('mukus-k')), s: v('mukus-k') }) + yol('M-30 -10Q-10 -24 8 -12T34 -8M-28 14Q-8 4 8 16T32 18', { s: v('mukus-k'), w: 3, op: 0.6 }) + el2(14, 2, 8, 5, { f: v('thick') });
      s += g(bx, by, B, { s: D ? 0.95 : 1 }) + S.t(bx, D ? 562 : 216, kf ? ['bronchiectasis:', 'dilated and filled with mucus'] : ['bronchial cross-section:', 'lumen patent'], { a: 'middle', c: 'b k' });
      // ter bezi
      const tx = D ? 270 : 570, ty = D ? 392 : 272;
      let G = yol('M-76 0Q-40 -5 0 0T76 0V26H-76Z', { f: v('ten'), s: v('ten-k'), w: 1.5 }) + `<rect x="-76" y="26" width="152" height="92" rx="4" style="fill:${mx(v('ten'), 45, c('paper'))}"/>`;
      const ter = 'M0 0C-6 12 7 18 0 30V58C0 70 -34 66 -32 80S34 74 32 88S-30 88 -26 98S20 104 26 98';
      G += yol(ter, { s: v('mukoza-k'), w: 12 }) + yol(ter, { s: mx(v('su'), 50, 'white'), w: 6 });
      for (let i = 0; i < 4; i++) { const q = don(t * 0.2 + i / 4); G += el2(0, ara(60, 2, q), 2.6, 2.6, { f: c('ok') }); }
      G += damla(0, -12, 1.7);
      if (kf) [-4, 3].forEach((x, i) => { G += el2(x, -12 + i * 6, 2.6, 2.6, { f: c('ok') }); }); else G += el2(0, -9, 2.4, 2.4, { f: c('ok') });
      s += g(tx, ty, G, { s: D ? 0.95 : 1 }) + (D ? S.t(tx, 524, 'sweat gland', { a: 'middle', c: 'k m' }) : S.t(tx + 84, ty + 70, 'sweat gland', { a: 'start', c: 'k m' }));
      if (kf) s += D ? rz(S, 246, 612, 'sweat chloride ≥ 60 mmol/L', { dolgu: 'crit-soft', renk: 'crit', w: 218 }) : rz(S, 574, 414, 'sweat chloride ≥ 60 mmol/L', { dolgu: 'crit-soft', renk: 'crit' });
      return s;
    },
    metin: (p) => (p.d === 's'
      ? `<b>Healthy.</b> The diagram shows the fluid and mucus on the airway surface. In cystic fibrosis, chloride and water transport by the epithelium is altered${K(996)}.`
      : `<b>Cystic fibrosis.</b> Chloride and water transport in the epithelium is altered${K(996)}. The peripheral airways become obstructed with mucus; bronchitis, bronchiectasis and bronchiolectasis often coexist${K(1078)}. A sweat chloride concentration ≥ 60 mmol/L together with compatible clinical findings supports the diagnosis${K(996)}.`)
  });

  /* ============ 6) C1–C2 aralığı ============ */
  VIZ.kl33a_servikal = (el) => SEKIL.sahne(el, {
    baslik: 'Anterior and posterior intervals at C1–C2', vb: [640, 476], vbDar: [360, 462],
    param: [{ id: 'on', ad: 'Anterior atlantodental interval', min: 2, max: 14, adim: 1, deger: 3, birim: 'mm' }, { id: 'ark', ad: 'Posterior interval', min: 10, max: 22, adim: 1, deger: 18, birim: 'mm' }],
    ciz: (S, t, p) => {
      const D = S.dar, k = D ? 0.9 : 1, ox = D ? -112 : 0, oy = D ? 66 : 62, mm = 6;
      const a1 = 250 - p.on * mm, d2 = 316, p1 = d2 + p.ark * mm, kO = p.on > 9, kA = p.ark < 14;
      const om = Math.min(62, p.ark * mm - 22), mer = (d2 + p1) / 2, N = 372;
      const X = (x) => ox + x * k, Y = (y) => oy + y * k;
      const kem = { f: v('bone'), s: v('kemik-k'), w: 2 };
      let h = '';
      // ön yumuşak doku, klivus, oksiput
      h += yol('M118 6Q104 120 122 230T128 370H244Q232 320 238 270Q248 200 244 150L214 60Q206 20 190 6Z', { f: mx(v('mukoza'), 34, c('paper')) });
      h += yol('M196 8Q232 14 262 52Q268 64 258 68Q226 52 190 34Z', kem) + yol('M470 8Q440 30 430 60Q432 74 448 70Q474 50 512 40V8Z', kem);
      // kanal ve omurilik
      const kanal = `M280 8Q276 70 ${d2 + 2} 112V240L318 368H426L428 232Q${n1(p1 - 2)} 200 ${n1(p1)} 152Q${n1(p1 - 2)} 110 436 64V8Z`;
      h += yol(kanal, { f: mx(v('su'), 30, c('paper')), s: mx(v('su'), 70, c('muted')), w: 1.4 });
      const sol = (yy) => `${yy}`;
      const w0 = 31, w1 = om / 2;
      const omur = `M${N - 38} 8Q${N - 34} 90 ${n1(mer - w1)} 140Q${n1(mer - w1)} 152 ${n1(mer - w1)} 164Q${N - w0} 214 ${N - w0} 260V${sol(368)}H${N + w0}V260Q${N + w0} 214 ${n1(mer + w1)} 164Q${n1(mer + w1)} 152 ${n1(mer + w1)} 140Q${N + 34} 90 ${N + 38} 8Z`;
      const ez = kA ? 1 : 0;
      h += yol(omur, { f: mx(c('crit'), ez * 22, v('nerve')), s: ez ? c('crit') : v('sinir-k'), w: 2 }) + yol(`M${N} 12Q${N} 100 ${n1(mer)} 152Q${N} 210 ${N} 366`, { s: v('sinir-k'), w: 2, op: 0.55 });
      if (ez) h += yol(`M${n1(mer - w1 + 3)} 140L${n1(mer + w1 - 3)} 148L${n1(mer - w1 + 3)} 156L${n1(mer + w1 - 3)} 164`, { s: c('crit'), w: 2 });
      // dens + C2 gövdesi, disk, C3
      h += yol('M250 240Q258 200 251 168Q246 116 283 104Q320 116 316 168Q310 200 318 240Q330 262 326 296Q284 306 240 296Q236 262 250 240Z', kem) + yol('M262 130Q280 112 302 130M256 262Q284 256 312 262M258 280Q284 274 312 280', { s: v('kemik-k'), w: 1.3, op: 0.6 });
      h += yol('M240 299Q284 309 326 299L326 315Q284 321 240 315Z', { f: mx(v('su'), 45, v('bone')), s: v('kemik-k'), w: 1.2 }) + yol('M240 318Q284 324 326 318L328 368H238Z', kem);
      // C2 ve C3 arka elemanları
      h += yol('M430 228Q470 218 520 246Q540 262 526 276Q480 280 434 268Q424 248 430 228Z', kem) + yol('M428 306Q470 304 506 326Q516 338 504 346Q466 348 430 340Z', kem);
      // enine bağ (dens arkası), C1 arkları
      h += yol(`M${d2 + 2} 132Q${d2 + 8} 152 ${d2 + 2} 172`, { s: v('vessel'), w: 5 });
      if (p.on > 3) h += yol(`M250 138Q${n1((250 + a1) / 2)} 146 ${n1(a1)} 138V168Q${n1((250 + a1) / 2)} 160 250 168Z`, { f: mx(v('kan'), 18, c('paper')) });
      h += yol(`M${n1(a1)} 128Q${n1(a1 + 4)} 152 ${n1(a1)} 176Q${n1(a1 - 18)} 186 ${n1(a1 - 34)} 168Q${n1(a1 - 42)} 152 ${n1(a1 - 34)} 136Q${n1(a1 - 18)} 120 ${n1(a1)} 128Z`, kem);
      h += yol(`M${n1(p1)} 134Q${n1(p1 + 26)} 126 ${n1(p1 + 56)} 140Q${n1(p1 + 66)} 154 ${n1(p1 + 54)} 168Q${n1(p1 + 24)} 176 ${n1(p1)} 170Q${n1(p1 - 5)} 152 ${n1(p1)} 134Z`, kem);
      let s = g(ox, oy, h, { s: k });
      // kumpas
      const olc = (x0, x1, y, yy, kr) => { const r = kr ? 'crit' : 'basic'; return S.cizgi([[X(x0), Y(y - 8)], [X(x0), Y(yy)]], { renk: r, w: 2 }) + S.cizgi([[X(x1), Y(y - 8)], [X(x1), Y(yy)]], { renk: r, w: 2 }) + S.cizgi([[X(x0), Y(y)], [X(x1), Y(y)]], { renk: r, w: 4 }); };
      s += olc(a1, 250, 96, 150, kO) + olc(d2, p1, 96, 150, kA);
      const yl = D ? 46 : 44, o1 = X((a1 + 250) / 2), o2 = X(mer);
      s += S.cizgi([[o1, yl + 6], [o1, Y(96)]], { renk: kO ? 'crit' : 'basic', w: 1.5, kesik: true }) + S.cizgi([[o2, yl + 6], [o2, Y(96)]], { renk: kA ? 'crit' : 'basic', w: 1.5, kesik: true });
      s += S.t(o1, yl - 18, ['anterior interval', `${p.on} mm`], { a: 'middle', c: 'b', renk: kO ? 'crit' : 'basic', lh: 18 });
      s += S.t(o2, yl - 18, ['posterior interval', `${p.ark} mm`], { a: 'middle', c: 'b', renk: kA ? 'crit' : 'basic', lh: 18 });
      s += S.t(X(a1 - 17), Y(157), 'C1', { a: 'middle', c: 'b k' }) + S.t(X(p1 + 30), Y(157), 'C1', { a: 'middle', c: 'b k' }) + S.t(X(283), Y(200), 'dens', { a: 'middle', c: 'b k' }) + S.t(X(283), Y(280), 'C2', { a: 'middle', c: 'b k' }) + S.t(X(283), Y(350), 'C3', { a: 'middle', c: 'b k' }) + S.t(X(N + 5), Y(305), 'spinal cord', { a: 'middle', c: 'b k', r: -90 });
      s += S.t(D ? 4 : X(96), D ? 14 : 18, '← anterior', { c: 'k m' }) + S.t(D ? 356 : X(540), D ? 14 : 18, 'posterior →', { a: 'end', c: 'k m' });
      const ks = kO || kA;
      s += rz(S, D ? 180 : 312, D ? 430 : 458, ks ? 'Neurology / neurosurgery consultation' : 'Miller’s criteria for referral not met', { dolgu: ks ? 'crit-soft' : 'ok-soft', renk: ks ? 'crit' : 'ok' });
      return s;
    },
    metin: (p) => `Anterior interval ${p.on} mm (threshold &gt; 9 mm), posterior interval ${p.ark} mm (threshold &lt; 14 mm). ${p.on > 9 || p.ark < 14 ? 'One measurement meets the referral criterion: <b>neurology or neurosurgery consultation is needed</b>' : 'Neither measurement meets the referral criterion'}${K(1016)}. The duration, severity and symptoms of the disease are not related to subluxation; the absence of symptoms does not exclude subluxation${K(1016)}.`
  });

  /* ============ 7) Ankilozan spondilit (resim) ============ */
  VIZ.kl33a_as = (el) => SEKIL.cizim(el, {
    baslik: 'Flexible spine and advanced kyphosis in a supine patient',
    giris: 'Compare the chin-to-chest distance in advanced kyphosis with that in a patient with a flexible spine.' + K(1017),
    gorunumler: [
      { ad: 'Advanced kyphosis', resim: '../img/klinik/33a-as.webp', en: 1024, boy: 1024, kirp: [0, 512, 1024, 512], noktalar: [
        { x: 160, y: 696, ad: 'Cervical vertebrae', metin: 'The affected spine loses mobility. Kyphosis can be so advanced that the patient cannot look forward' + K(1017) + '.' },
        { x: 370, y: 747, ad: 'Rib cage', metin: 'Restricted chest wall movement or pulmonary fibrosis causes restrictive lung disease. Saturation is measured on room air; if respiratory failure is suspected, a chest X-ray and PFTs are requested' + K(1017) + '.' },
        { x: 561, y: 774, ad: 'Lumbar spine', metin: 'With severe spinal involvement, neuraxial anaesthesia usually fails. A peripheral nerve block is an option' + K(1017) + '.' }] },
      { ad: 'Airway in advanced kyphosis', resim: '../img/klinik/33a-as.webp', en: 1024, boy: 1024, kirp: [58, 498, 340, 306], noktalar: [
        { x: 234, y: 700, ad: 'Chin', metin: 'In this posture, mask ventilation, direct laryngoscopy and intubation are very difficult' + K(1017) + '.' },
        { x: 199, y: 704, ad: 'Larynx', metin: 'The possibility of awake fibreoptic intubation is discussed with the patient before surgery' + K(1017) + '.' }] },
      { ad: 'Flexible spine (comparison)', resim: '../img/klinik/33a-as.webp', en: 1024, boy: 1024, kirp: [0, 0, 1024, 512], noktalar: [
        { x: 109, y: 326, ad: 'Head support', metin: 'Comparison view: the head rests on a thin pillow. In advanced kyphosis the patient cannot look forward' + K(1017) + '.' },
        { x: 211, y: 244, ad: 'Larynx', metin: 'Comparison view: the chin is away from the chest. In advanced kyphosis, direct laryngoscopy and intubation are very difficult' + K(1017) + '.' },
        { x: 391, y: 210, ad: 'Rib cage', metin: 'Comparison view: the chest wall moves freely. In AS, joint fixation and kyphosis can restrict this movement' + K(1017) + '.' },
        { x: 585, y: 270, ad: 'Lumbar spine', metin: 'Comparison view: the vertebrae are separate. With severe AS involvement, neuraxial anaesthesia usually fails' + K(1017) + '.' }] }]
  });

  /* ============ 8) Antifosfolipid antikoru ============ */
  VIZ.kl33a_sle = (el) => SEKIL.sahne(el, {
    baslik: 'aPTT and thrombosis with antiphospholipid antibodies', vb: [700, 400], vbDar: [360, 620], hareket: true, sure: 14,
    secenek: { id: 'd', ad: 'Antibody', liste: [{ d: 'y', ad: 'No antibody' }, { d: 'v', ad: 'Antiphospholipid antibody present' }] },
    ciz: (S, t, p) => {
      const D = S.dar, va = p.d === 'v', tp = va ? 6.2 : 2.6, pih = kis((t - tp) / 0.8, 0, 1);
      let s = '';
      // sitratlı tüp
      const tx = D ? 84 : 72, ty = 46;
      let T = `<rect x="-30" y="-26" width="60" height="30" rx="5" style="fill:${c('basic')}"/>` + yol('M-22 -20V-2M-12 -20V-2M0 -20V-2M12 -20V-2M22 -20V-2', { s: 'white', w: 1.6, op: 0.35 });
      T += yol('M-24 4V176Q-24 202 0 202T24 176V4Z', { f: mx('white', 55, c('paper')), s: c('muted'), w: 2.4 }) + yol(`M-21 ${46}Q0 ${46 + 5 * (1 - pih) * Math.sin(t * 3)} 21 46V176Q21 199 0 199T-21 176Z`, { f: mx(v('idrar'), 62, 'white') });
      if (pih > 0) { T += yol('M-19 92Q-8 84 4 92T19 90V176Q19 197 0 197T-19 176Z', { f: mx(v('mukus-k'), 55, v('solgun')), op: pih }); for (let i = 0; i < 9; i++) T += yol(`M-17 ${102 + i * 10}Q${-6 + rast(i) * 12} ${92 + i * 11} 17 ${100 + i * 10}`, { s: v('mukus-k'), w: 1.5, op: pih * 0.8 }); }
      if (va) for (let i = 0; i < 6; i++) T += antikor(-12 + (i % 3) * 12, 62 + i * 21 + 3 * Math.sin(t * 1.5 + i), 'crit', 0.7, i * 55);
      T += yol('M-16 14V168', { s: 'white', w: 4, op: 0.5 });
      s += g(tx, ty, T);
      // kronometre
      const kx = D ? 216 : 172, ky = D ? 112 : 112, a = kis(t / tp, 0, 1) * (va ? 300 : 126), w = (a * Math.PI) / 180;
      s += g(kx, ky, `<rect x="-7" y="-56" width="14" height="12" rx="2" style="fill:${c('muted')}"/>` + yol('M30 -36L37 -43', { s: c('muted'), w: 6 }) + el2(0, 0, 44, 44, { f: c('paper'), s: c('muted'), w: 5 })
        + (a > 1 ? yol(`M0 0L0 -34A34 34 0 ${a > 180 ? 1 : 0} 1 ${n1(34 * Math.sin(w))} ${n1(-34 * Math.cos(w))}Z`, { f: c(va ? 'crit-soft' : 'ok-soft') }) : '') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => g(0, 0, yol('M0 -38V-33', { s: c('ink'), w: 1.8 }), { r: i * 30 })).join('')
        + g(0, 0, yol('M0 6V-31', { s: c(va ? 'crit' : 'ok'), w: 3 }), { r: a }) + el2(0, 0, 4, 4, { f: c('ink') }));
      s += S.t(kx, ky + 68, va ? 'aPTT prolonged' : 'aPTT not prolonged', { a: 'middle', c: 'b', renk: va ? 'crit' : 'ok' }) + S.t(kx, ky + 88, pih > 0.5 ? 'clot formed in the tube' : 'awaiting clot', { a: 'middle', c: 'k m' }) + S.t(tx, 274, 'in the tube', { a: 'middle', c: 'b' });
      // damarlar
      const k = D ? 0.86 : 1, ox = D ? 0 : 262, oy = D ? 296 : 0;
      let h = '';
      const damar = (y, ren, ven) => { const ic = ven ? mx(c('basic'), 30, v('kan')) : v('kan'); let q = yol(`M0 ${y}H262Q290 ${y} 306 ${y - 4}`, { s: ven ? mx(c('basic'), 45, v('vessel')) : v('vessel'), w: ven ? 64 : 62, uc: 'butt' }) + yol(`M0 ${y}H262Q290 ${y} 306 ${y - 4}`, { s: mx(ic, 34, c('paper')), w: ven ? 52 : 42, uc: 'butt' });
        if (ven) q += yol(`M60 ${y - 26}Q92 ${y - 18} 96 ${y - 4}Q80 ${y - 10} 60 ${y - 18}ZM60 ${y + 26}Q92 ${y + 18} 96 ${y + 4}Q80 ${y + 10} 60 ${y + 18}Z`, { f: v('vessel'), s: v('mukoza-k'), w: 1 }); return q; };
      h += damar(108, '', true) + damar(292, '', false);
      const tr = va ? kis((t - 1) / 4, 0, 1) : 0, kop = va ? kis((t - 5.5) / 3, 0, 1) : 0;
      const akan = (y, gen, n, hiz) => { for (let i = 0; i < n; i++) { const x = don(t * hiz + i / n) * 284 + 8, dar = va && x > 106 && x < 196 ? 1 - tr * 0.55 : 1; h += eritrosit(x, y + (((i * 37) % 10) / 10 - 0.5) * gen * dar - (va && x > 100 && x < 200 ? tr * gen * 0.42 : 0), 0.85, i * 40); } };
      akan(108, 34, va ? 8 : 11, va ? 0.06 : 0.13); akan(292, 24, va ? 7 : 10, va ? 0.08 : 0.18);
      const tromb = (x, y, o) => g(x, y, yol(`M-48 0Q-44 ${-20 * o} -18 ${-24 * o}Q2 ${-36 * o} 22 ${-24 * o}Q44 ${-18 * o} 50 0Z`, { f: v('kan-k'), s: c('crit'), w: 1.6 }) + yol(`M-34 ${-6 * o}Q-10 ${-20 * o} 16 ${-12 * o}T40 ${-5 * o}M-20 ${-18 * o}Q4 ${-26 * o} 24 ${-16 * o}`, { s: v('solgun'), w: 1.4, op: 0.65 }));
      if (tr > 0.02) h += tromb(150, 134, tr) + tromb(150, 313, tr * 0.82);
      // akciğer (iki lob çizgisi, dallanan damar)
      let A = yol('M6 -62C-16 -56 -42 -20 -50 22C-54 52 -46 66 -30 64C-8 58 18 56 34 66C48 70 52 54 48 24C44 -22 30 -62 6 -62Z', { f: mx(v('mukoza'), 62, c('paper')), s: v('mukoza-k'), w: 2.2 }) + yol('M-44 -2Q0 10 46 40', { s: v('mukoza-k'), w: 1.5, op: 0.6 });
      const pd = 'M-48 6Q-24 2 -8 2M-8 2Q8 -8 12 -40M-8 2Q12 6 32 4M-8 2Q4 22 24 44M12 -14L26 -26M14 5L30 22M2 14L-12 40M8 -24L0 -40';
      A += yol(pd, { s: mx(c('basic'), 55, v('kan')), w: 5 });
      if (kop > 0.95) A += yol('M18 40L50 30Q52 56 46 66Q36 68 26 60Z', { f: v('kan-k'), op: 0.55 });
      h += g(354, 102, A);
      // beyin (yandan) ve besleyen arter
      let B = yol('M-50 12C-60 -18 -38 -46 -4 -48C34 -50 58 -26 54 4C52 22 36 28 18 28C8 40 -14 36 -22 28C-40 32 -48 24 -50 12Z', { f: mx(v('mukoza'), 42, v('solgun')), s: v('mukoza-k'), w: 2 }) + yol('M-36 -18Q-24 -30 -14 -18T8 -22M-40 2Q-26 -8 -14 2T14 -4Q26 -14 40 -6M-20 -38Q-8 -44 2 -34M20 -38Q22 -26 36 -26M-30 18Q-14 8 0 16T30 14', { s: v('mukoza-k'), w: 2, op: 0.75 }) + yol('M20 30Q34 26 46 32Q46 46 30 48Q16 44 20 30Z', { f: mx(v('mukoza'), 60, v('solgun')), s: v('mukoza-k'), w: 1.6 }) + yol('M22 36H42M22 41H40', { s: v('mukoza-k'), w: 1 }) + yol('M4 32Q8 50 14 60H26Q20 46 20 34Z', { f: v('solgun'), s: v('mukoza-k'), w: 1.6 });
      if (kop > 0.95) B += yol('M-2 -46Q22 -50 38 -34Q30 -14 8 -12Z', { f: v('kan-k'), op: 0.55 });
      h += g(356, 282, B);
      if (kop > 0.02) { const m = S.boyunca([[198, 118], [306, 106], [346, 104], [366, 128], [376, 142]], kop), m2 = S.boyunca([[198, 296], [306, 288], [340, 278], [366, 256]], kop); h += [m, m2].map((q) => g(q[0], q[1], yol('M-9 2Q-7 -8 2 -7T9 2Q4 8 -3 7T-9 2Z', { f: v('kan-k'), s: c('crit'), w: 1.4 }))).join(''); }
      s += g(ox, oy, h, { s: k });
      const L = (x, y, q, o) => S.t(ox + x * k, oy + y * k, q, o);
      s += L(0, 62, 'ven', { c: 'b k', renk: 'basic' }) + L(0, 248, 'artery', { c: 'b k', renk: 'crit' });
      s += L(150, 166, tr > 0.5 ? 'venous thrombosis' : 'flow unobstructed', { a: 'middle', c: 'b k', renk: tr > 0.5 ? 'crit' : 'ok' }) + L(150, 348, tr > 0.5 ? 'arterial thrombosis' : 'flow unobstructed', { a: 'middle', c: 'b k', renk: tr > 0.5 ? 'crit' : 'ok' });
      s += L(D ? 362 : 358, 190, kop > 0.95 ? 'pulmonary embolism' : 'lung', { a: 'middle', c: 'b k', renk: kop > 0.95 ? 'crit' : null }) + L(356, 364, kop > 0.95 ? 'stroke' : 'brain', { a: 'middle', c: 'b k', renk: kop > 0.95 ? 'crit' : null });
      if (!D) s += S.t(412, 34, 'in the vessel', { a: 'middle', c: 'b' }); else s += S.t(150, 320, 'in the vessel', { a: 'middle', c: 'b' });
      return s;
    },
    metin: (p) => (p.d === 'y'
      ? `<b>No antibody.</b> Comparison case: the aPTT is not prolonged by an antibody. The diagram shows an example in which no thrombosis develops${K(1017)}.`
      : `<b>Antiphospholipid antibody present.</b> The aPTT is typically prolonged, yet the risk of thrombosis persists. Possible consequences include pulmonary embolism, stroke, and recurrent venous or arterial thrombosis${K(1017)}.`)
  });

  /* ============ 9) Sistemik skleroz (resim) ============ */
  VIZ.kl33a_ssk = (el) => SEKIL.cizim(el, {
    baslik: 'Findings in systemic sclerosis that matter for anaesthesia',
    giris: 'Tap a number: each point changes the preoperative plan.' + K(1018),
    gorunumler: [{ ad: 'Front', resim: '../img/klinik/33a-skleroz.webp', en: 1024, boy: 1536, noktalar: [
      { x: 507, y: 285, ad: 'Mouth', metin: 'Patients may have limited mouth opening, poor dentition and oropharyngeal lesions. Discuss awake fibreoptic intubation with the patient' + K(1018) + '.' },
      { x: 507, y: 386, ad: 'Neck', metin: 'Neck movement may be limited; look for this specifically in the airway examination' + K(1018) + '.' },
      { x: 512, y: 540, ad: 'Oesophagus', metin: 'Dysphagia and reflux may occur; reflux raises the risk of aspiration' + K(1018) + '.' },
      { x: 371, y: 744, ad: 'Lung base', metin: 'If interstitial lung disease is suspected, request a chest X-ray and PFTs' + K(1018) + '.' },
      { x: 549, y: 711, ad: 'Right ventricle', metin: 'Pulmonary hypertension is the leading cause of death. On echo, right ventricular size, function and estimated systolic pressure are assessed' + K(1018) + '.' },
      { x: 167, y: 939, ad: 'Forearm', metin: 'Skin involvement, oedema and contracture make vascular access and regional block difficult. Discuss central venous access in advance; interventional radiology is sometimes needed' + K(1018) + '.' },
      { x: 87, y: 1333, ad: 'Fingers', metin: 'One of the most frequent skin manifestations is Raynaud’s phenomenon. The calcium channel blocker given for it is continued' + K(1018) + '.' },
      { x: 662, y: 943, ad: 'Kidney', metin: 'In diffuse systemic sclerosis, severe hypertension and end-stage renal disease may occur; check the creatinine level' + K(1018) + '.' }] }]
  });

  /* ============ 10) Raynaud ============ */
  const RAY = [[0, 'onset', 16, 1], [12, 'onset', 16, 1], [26, 'solukluk', 2.5, 0], [42, 'solukluk', 2.5, 0], [54, 'siyanoz', 5, 0.18], [68, 'siyanoz', 5, 0.18], [82, 'redness', 22, 1.15], [100, 'redness', 22, 1.15]];
  const rayHal = (z, ilac) => {
    let i = 0; while (i < RAY.length - 2 && z > RAY[i + 1][0]) i++;
    const a = RAY[i], b = RAY[i + 1], u = kis((z - a[0]) / (b[0] - a[0]), 0, 1), q = (j) => ara(a[j], b[j], u);
    const et = z < 18 ? 'onset' : z < 48 ? 'solukluk' : z < 75 ? 'siyanoz' : 'redness';
    const ten = (e) => ({ 'onset': v('ten'), solukluk: v('solgun'), siyanoz: v('purple'), 'redness': mx(v('kan'), 48, v('ten')) }[e]);
    let renk = mx(ten(b[1]), u * 100, ten(a[1])), cap = q(2), amp = q(3);
    if (ilac) { renk = mx(renk, 45, v('ten')); cap = ara(16, cap, 0.45); amp = ara(1, amp, 0.45); }
    return { et, renk, cap, amp };
  };
  VIZ.kl33a_raynaud = (el) => SEKIL.sahne(el, {
    baslik: 'Digital artery and pulse oximetry trace during an attack of Raynaud’s phenomenon', vb: [700, 380], vbDar: [360, 470], hareket: true,
    secenek: { id: 'i', ad: 'Treatment', liste: [{ d: 'y', ad: 'Without treatment' }, { d: 'k', ad: 'Calcium channel blocker' }] },
    param: [{ id: 'z', ad: 'Attack phase (schematic)', min: 0, max: 100, adim: 1, deger: 34, birim: '%' }],
    ciz: (S, t, p) => {
      const D = S.dar, H = rayHal(p.z, p.i === 'k'), k = D ? 0.8 : 1, oy = D ? 4 : 20;
      const cilt = 'M0 62C60 54 120 62 176 58S290 54 340 66C392 78 424 104 424 138C424 176 388 202 340 208C290 214 250 206 200 212S70 216 0 210Z';
      let h = `<clipPath id="kl33a-parmak"><path d="${cilt}"/></clipPath>` + yol(cilt, { f: H.renk, s: v('ten-k'), w: 2.6 });
      h += yol('M0 74C60 66 120 74 176 70S290 66 338 78C382 88 412 110 412 138C412 170 380 192 338 197C290 202 250 195 200 200S70 204 0 198Z', { f: mx('white', 24, H.renk) });
      h += yol('M120 58Q126 70 122 80M130 57Q136 68 132 78M128 212Q132 202 128 194M260 56Q264 64 260 72M256 210Q260 202 256 196', { s: v('ten-k'), w: 1.8, op: 0.7 });
      // tırnak
      h += yol('M318 62Q360 62 416 98Q422 104 416 108Q366 78 320 76Q312 70 318 62Z', { f: mx('white', 55, H.renk), s: v('ten-k'), w: 1.8 }) + yol('M306 58Q320 60 324 78', { s: v('ten-k'), w: 2 });
      // kemikler: orta ve distal falanks, eklem kıkırdağı
      h += yol('M0 94Q40 104 80 102Q112 98 124 90Q136 92 136 114Q136 138 124 140Q110 132 80 130Q40 130 0 138Z', { f: v('bone'), s: v('kemik-k'), w: 1.8 });
      h += yol('M146 92Q160 88 176 98Q206 108 236 104Q248 96 258 92Q268 96 268 114Q266 132 256 134Q240 128 210 128Q176 130 158 138Q146 138 144 114Z', { f: v('bone'), s: v('kemik-k'), w: 1.8 });
      h += yol('M278 94Q292 88 304 98Q336 104 362 104Q384 108 384 118Q382 130 360 128Q330 124 304 130Q290 138 278 134Q274 114 278 94Z', { f: v('bone'), s: v('kemik-k'), w: 1.8 });
      h += yol('M20 112H96M164 114H240M296 114H350', { s: v('kemik-k'), w: 2, op: 0.35, k: '3 5' });
      // dijital arter + pulpa dalları
      const ar = 'M0 168C80 160 160 172 240 166S340 168 372 158Q396 148 400 132', dal = 'M330 166Q352 180 378 178M352 163Q376 170 398 160M300 167Q312 184 336 190';
      const kan = mx(v('kan'), 100 - kis((1 - H.amp) * 60, 0, 60), H.et === 'siyanoz' ? c('basic') : v('kan-k'));
      h += '<g clip-path="url(#kl33a-parmak)">' + yol(ar, { s: v('vessel'), w: 28 }) + yol(dal, { s: v('vessel'), w: 7 }) + yol(ar, { s: mx('white', 40, v('vessel')), w: Math.max(H.cap + 1.5, 4) }) + yol(ar, { s: kan, w: H.cap }) + yol(dal, { s: kan, w: Math.max(1, H.cap * 0.22) });
      h += yol(ar, { s: v('mukoza-k'), w: 1.2, op: 0.5, k: '1 7' });
      if (H.cap > 4.5) for (let i = 0; i < 8; i++) { const m = S.boyunca([[4, 168], [80, 165], [160, 168], [240, 166], [330, 166], [372, 158], [398, 136]], don(t * (H.cap > 9 ? 0.14 : 0.03) + i / 8)); h += eritrosit(m[0], m[1], Math.min(0.95, H.cap / 17), i * 20); }
      h += '</g>';
      // spazm okları
      if (H.cap < 8) [70, 180, 280].forEach((x) => { h += yol(`M${x} 136V148M${x - 4} 143L${x} 149L${x + 4} 143M${x} 200V188M${x - 4} 193L${x} 187L${x + 4} 193`, { s: c('crit'), w: 2.4 }); });
      // klips prob (yandan)
      h += yol('M330 24H436Q452 24 452 40V56Q436 60 420 92Q380 60 330 52Q320 48 320 38T330 24Z', { f: mx(c('muted'), 55, c('paper')), s: c('ink'), w: 1.6 }) + yol('M330 242H436Q452 242 452 226V198Q440 190 424 178Q392 212 330 216Q320 220 320 230T330 242Z', { f: mx(c('muted'), 55, c('paper')), s: c('ink'), w: 1.6 }) + yol('M444 50Q470 130 444 204', { s: c('ink'), w: 5 });
      h += `<rect x="354" y="52" width="26" height="9" rx="3" transform="rotate(14 367 56)" style="fill:${c('crit')}"/><rect x="354" y="205" width="26" height="9" rx="3" transform="rotate(-10 367 209)" style="fill:${c('basic')}"/>` + yol('M365 64L362 202M372 66L370 201', { s: c('crit'), w: 2, op: 0.55, k: '5 5' });
      let s = g(0, oy, h, { s: k });
      // kablo + monitör
      const mx1 = D ? 20 : 500, my = D ? 262 : 92, mw = D ? 320 : 190, mh = D ? 110 : 130;
      s += D ? yol(`M354 ${oy + 172}Q352 ${oy + 220} 330 262`, { s: c('ink'), w: 3 }) : yol('M452 52Q480 40 496 70T520 94', { s: c('ink'), w: 3 });
      s += `<rect x="${mx1}" y="${my}" width="${mw}" height="${mh}" rx="10" style="fill:${mx(c('muted'), 45, c('paper'))};stroke:${c('ink')};stroke-width:1.8"/><rect x="${mx1 + 9}" y="${my + 9}" width="${mw - 18}" height="${mh - 30}" rx="4" style="fill:#10151A"/>` + el2(mx1 + mw - 18, my + mh - 11, 4.5, 4.5, { f: H.amp > 0.5 ? c('ok') : c('crit') });
      let d = ''; const x0 = mx1 + 12, gw = mw - 24, yb = my + mh - 36, A = mh - 66;
      for (let i = 0; i <= 90; i++) { const f = don((i / 90) * (D ? 4.4 : 3) - t * 0.9), yk = Math.exp(-((f - 0.22) ** 2) / 0.008) + 0.42 * Math.exp(-((f - 0.47) ** 2) / 0.012); const gr = H.amp < 0.3 ? Math.sin(i * 2.7 + t * 9) * 1.6 : 0; d += (i ? 'L' : 'M') + n1(x0 + (i / 90) * gw) + ' ' + n1(yb - yk * A * Math.min(1.1, H.amp) + gr); }
      s += yol(d, { s: '#5FD0F0', w: 2.4 });
      s += S.t(mx1 + mw / 2, my + mh + 22, H.amp > 0.5 ? 'pulse oximetry trace being recorded' : H.amp > 0.1 ? 'trace weak, reading difficult' : 'trace lost', { a: 'middle', c: 'b k', renk: H.amp > 0.5 ? 'ok' : 'crit' });
      // aşama çubuğu
      const bx = D ? 14 : 14, bw = D ? 332 : 440, by = D ? 424 : 318, R = [[0, 18, v('ten'), ''], [18, 48, v('solgun'), 'pallor'], [48, 75, v('purple'), 'cyanosis'], [75, 100, mx(v('kan'), 48, v('ten')), 'redness']];
      R.forEach(([a, b, f, ad]) => { s += `<rect x="${n1(bx + (a / 100) * bw)}" y="${by}" width="${n1(((b - a) / 100) * bw)}" height="16" style="fill:${f};stroke:${c('paper')};stroke-width:1.5"/>` + S.t(bx + ((a + b) / 200) * bw, by + 34, ad, { a: 'middle', c: ad === H.et ? 'b' : 'k m' }); });
      const px = bx + (p.z / 100) * bw; s += yol(`M${n1(px)} ${by - 1}l-7 -11h14Z`, { f: c('ink') });
      s += S.t(8, D ? 34 : 34, 'digital artery: ' + (H.cap < 8 ? 'in spasm' : H.cap > 17.5 ? 'opened' : H.cap < 14 ? 'partly narrowed' : 'open'), { c: 'b k', renk: H.cap < 8 ? 'crit' : null });
      return s;
    },
    metin: (p) => {
      const H = rayHal(p.z, p.i === 'k');
      const m = { 'onset': 'Cold or emotional stress triggers an exaggerated vascular response' + K(1018), solukluk: 'The artery contracts and the finger turns white' + K(1018) + '. Vasospasm can make it difficult to obtain a pulse oximetry reading' + K(1017), siyanoz: 'Pallor is followed by cyanosis; the finger turns purple' + K(1018) + '. Vasospasm can make the reading difficult' + K(1017), 'redness': 'In the final phase blood flow returns and the finger turns red' + K(1018) }[H.et];
      return `<b>${H.et[0].toLocaleUpperCase('tr') + H.et.slice(1)}.</b> ${m}.${p.i === 'k' ? ' Calcium channel blockers are helpful in many patients and are continued in the perioperative period' + K(1018) + '; the reduction in the figure is schematic.' : ''}`;
    }
  });

  /* ============ 11) Marfan (resim) ============ */
  VIZ.kl33a_marfan = (el) => SEKIL.cizim(el, {
    baslik: 'External and internal findings in Marfan syndrome',
    giris: 'Examine the skeletal findings and the cardiac and pulmonary risks.' + K(1018),
    gorunumler: [
      { ad: 'Skeleton and external appearance', resim: '../img/klinik/33a-marfan.webp', en: 1024, boy: 683, kirp: [0, 0, 512, 683], noktalar: [
        { x: 256, y: 246, ad: 'Spine', metin: 'Scoliosis is among the skeletal findings' + K(1018) + '.' },
        { x: 118, y: 391, ad: 'Fingers', metin: 'Arachnodactyly: the fingers are long. Tall stature is also typical' + K(1018) + '.' }] },
      { ad: 'Face', resim: '../img/klinik/33a-marfan.webp', en: 1024, boy: 683, kirp: [179, 0, 142, 123], noktalar: [
        { x: 261, y: 48, ad: 'Eye', metin: 'Ectopia lentis, strabismus and glaucoma may occur' + K(1018) + '.' },
        { x: 249, y: 81, ad: 'Chin', metin: 'Airway assessment includes checking for retrognathia and a high-arched palate' + K(1018) + '.' }] },
      { ad: 'Internal appearance', resim: '../img/klinik/33a-marfan.webp', en: 1024, boy: 683, kirp: [653, 92, 220, 191], noktalar: [
        { x: 756, y: 166, ad: 'Ascending aorta', metin: 'The ascending aorta dilates; the patient is at risk of aortic dissection' + K(1018) + '.' },
        { x: 764, y: 189, ad: 'Aortic valve', metin: 'Listen carefully for the diastolic murmur of aortic regurgitation. If heard, request echocardiography and a chest X-ray' + K(1018) + '.' },
        { x: 788, y: 197, ad: 'Mitral valve', metin: 'Mitral prolapse and regurgitation may occur; arrhythmia may accompany them' + K(1018) + '.' },
        { x: 795, y: 142, ad: 'Lung apex', metin: 'Spontaneous pneumothorax may develop' + K(1018) + '.' }] }]
  });

  /* ============ 12) Alkol yoksunluğu ============ */
  const EG = {
    tr: (x) => (x < 6 ? 0 : x < 18 ? 42 * (1 - Math.cos(((x - 6) / 12) * Math.PI)) / 2 : 12 + 30 * Math.exp(-(x - 18) / 46)),
    no: (x) => 74 * Math.exp(-(((x - 30) / 5.2) ** 2)),
    dt: (x) => (x < 72 ? 0 : 92 / (1 + Math.exp(-(x - 79) / 2.6)))
  };
  VIZ.kl33a_yoksunluk = (el) => SEKIL.sahne(el, {
    baslik: 'Timing of symptoms in alcohol withdrawal', vb: [700, 450], vbDar: [360, 560], hareket: true,
    param: [{ id: 's', ad: 'After the last drink', min: 0, max: 96, adim: 1, deger: 30, birim: 'hours' }],
    ciz: (S, t, p) => {
      const D = S.dar, l = D ? 34 : 50, r = D ? 10 : 16, W = S.w - l - r, y0 = D ? 262 : 258, Hh = D ? 214 : 222, h = p.s;
      const X = (x) => l + (x / 96) * W, Y = (y) => y0 - (y / 100) * Hh;
      let s = '';
      [[6, 8, 'accent-soft'], [24, 36, 'warn-soft'], [72, 96, 'crit-soft']].forEach(([a, b, f]) => { s += `<rect x="${n1(X(a))}" y="${y0 - Hh}" width="${n1(X(b) - X(a))}" height="${Hh}" style="fill:${c(f)};opacity:.8"/>`; });
      [0, 24, 48, 72, 96].forEach((x) => { s += yol(`M${n1(X(x))} ${y0 - Hh}V${y0 + 5}`, { s: c('line'), w: 1 }) + S.t(X(x), y0 + 21, String(x), { a: x === 96 ? 'end' : 'middle', c: 'k m' }); });
      s += yol(`M${l} ${y0 - Hh}V${y0}H${l + W}`, { s: c('ink'), w: 1.6 }) + S.t(l + W / 2, y0 + 40, 'time since the last drink (hours)', { a: 'middle', c: 'k' }) + S.t(D ? 18 : 26, y0 - Hh / 2, 'symptom severity (schematic)', { a: 'middle', c: 'k', r: -90 });
      const egri = (f, ren, a, b) => { let d = `M${n1(X(a))} ${y0}`, e = ''; for (let i = 0; i <= 70; i++) { const x = a + ((b - a) * i) / 70, q = `${n1(X(x))} ${n1(Y(f(x)))}`; d += 'L' + q; e += (i ? 'L' : 'M') + q; } return yol(d + `L${n1(X(b))} ${y0}Z`, { f: mx(c(ren), 20, 'transparent') }) + yol(e, { s: c(ren), w: 3.2 }); };
      s += egri(EG.tr, 'accent', 6, 96) + egri(EG.no, 'warn', 24, 36) + egri(EG.dt, 'crit', 72, 96);
      s += D ? S.t(X(42), Y(52), ['tremor', 'begins at 6–8 h'], { c: 'b k', renk: 'accent' }) + S.t(X(37), Y(86), ['hallucination, seizure', '24–36 h'], { a: 'start', c: 'b k', renk: 'warn' }) + S.t(X(95), Y(113), 'delirium tremens', { a: 'end', c: 'b k', renk: 'crit' }) + S.t(X(95), Y(104), 'around 72 h', { a: 'end', c: 'b k', renk: 'crit' })
        : S.t(X(42), Y(46), ['tremor', 'begins at 6–8 h'], { c: 'b k', renk: 'accent' }) + S.t(X(22.5), Y(88), ['hallucination, seizure', '24–36 h'], { a: 'end', c: 'b k', renk: 'warn', lh: 17 }) + S.t(X(71), Y(90), ['delirium tremens', 'around 72 h'], { a: 'end', c: 'b k', renk: 'crit' });
      const tr = EG.tr(h), no = h >= 24 && h <= 36 ? EG.no(h) : 0, dt = EG.dt(h), en = Math.max(tr, no, dt);
      s += yol(`M${n1(X(h))} ${y0 - Hh}V${y0}`, { s: c('ink'), w: 1.8, k: '5 4' }) + el2(X(h), Y(en), 6.5, 6.5, { f: c('ink'), s: c('paper'), w: 2 });
      // üç iz: el titremesi, EEG, nabız
      const iz = [
        ['hand tremor', tr > 1 || dt ? 'accent' : 'muted', (x) => Math.sin(x * 46 - t * 26) * Math.min(1, (tr + dt * 0.4) / 46) * (0.75 + 0.25 * Math.sin(x * 7)), tr > 1 ? 'var' : 'none'],
        ['EEG: seizure', no ? 'warn' : 'muted', (x) => (no ? Math.pow(Math.abs(Math.sin(x * 13 - t * 5)), 8) * 1.7 - 0.6 + 0.12 * Math.sin(x * 60) : 0.13 * Math.sin(x * 33 - t * 8) + 0.1 * Math.sin(x * 71 - t * 11)), no ? 'may occur' : 'not in this example'],
        ['pulse', dt ? 'crit' : 'basic', (x) => { const f = don(x * (dt ? 7.5 : 3.6) - t * (dt ? 2.6 : 1.1)); return 1.5 * Math.exp(-((f - 0.25) ** 2) / 0.009) + 0.5 * Math.exp(-((f - 0.55) ** 2) / 0.012) - 0.7; }, dt ? 'fast' : 'baseline']
      ];
      iz.forEach(([ad, ren, f, dr], i) => {
        const w = D ? 230 : 206, x0 = D ? 122 : l - 30 + i * 226, yy = D ? 318 + i * 78 : 340, hh = D ? 62 : 66;
        s += `<rect x="${x0}" y="${yy}" width="${w}" height="${hh}" rx="6" style="fill:#10151A;stroke:${c('muted')};stroke-width:1.4"/>`;
        let d = ''; for (let j = 0; j <= 120; j++) d += (j ? 'L' : 'M') + n1(x0 + 5 + (j / 120) * (w - 10)) + ' ' + n1(yy + hh / 2 - f(j / 120) * (hh * 0.36));
        s += yol(d, { s: { accent: '#F2C964', warn: '#FFB44D', crit: '#FF6B7A', basic: '#7FA6F5', muted: '#9AA3AD' }[ren], w: 2 });
        s += D ? S.t(4, yy + 28, ad, { c: 'b k' }) + S.t(4, yy + 47, dr, { c: 'b k', renk: ren === 'muted' ? null : ren }) : S.t(x0, yy + hh + 21, `${ad}: <tspan style="fill:${c(ren)}">${dr}</tspan>`.replace('seizure: ', 'seizure '), { c: 'b k' });
      });
      return s;
    },
    metin: (p) => {
      const h = p.s;
      const m = h < 6 ? 'In the course described by Miller, tremor usually begins at 6–8 hours'
        : h < 24 ? 'Tremor begins and usually resolves within days or weeks'
        : h <= 36 ? 'Hallucinations and seizures can occur in this interval. The seizures are generalised tonic-clonic; <b>a focal seizure should prompt a search for another cause</b>'
        : h < 72 ? 'Tremor may persist. In a patient with tremor, hallucinations or seizures, be alert for delirium tremens'
        : 'Delirium tremens usually develops around 72 hours: perceptual distortions, insomnia, psychomotor disturbance, autonomic hyperactivity. <b>Give a benzodiazepine and look for a coexisting life-threatening illness</b>';
      return `<b>Hour ${h}, possible finding.</b> ${m}${K(1083)}. This is one possible course; not every patient passes through all the stages.`;
    }
  });
})();
