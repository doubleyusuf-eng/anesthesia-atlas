(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const P = (S, d, dolgu, renk, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const G = (tr, ic) => `<g transform="${tr}">${ic}</g>`;
  const ease = (x) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
  const frac = (v) => v - Math.floor(v);
  const rnd = (k) => frac(Math.sin(k * 12.9898 + 4.1) * 43758.5453);
  const kutup = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const n1 = (v) => v.toFixed(0);

  /* halka dilimi (açı derece, saat yönü) */
  function dilim(cx, cy, r0, r1, a0, a1) {
    const [x1, y1] = kutup(cx, cy, r1, a0), [x2, y2] = kutup(cx, cy, r1, a1);
    const [x3, y3] = kutup(cx, cy, r0, a1), [x4, y4] = kutup(cx, cy, r0, a0);
    return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r1} ${r1} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L${x3.toFixed(1)} ${y3.toFixed(1)} A${r0} ${r0} 0 0 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
  }
  /* oluklu solunum hortumu */
  const hortum = (S, d, w = 9) => P(S, d, 'none', 'muted', w) + P(S, d, 'none', 'paper', w - 3, ';stroke-dasharray:2 3');
  /* içi boş boru (transfer hortumu, infüzyon seti) */
  const boru = (S, d, renk = 'muted', w = 7) => P(S, d, 'none', renk, w) + P(S, d, 'none', 'paper', w - 4);

  /* ---------- 1) PDSA çarkı (Şekil 54–9) ---------- */
  const PDSA = [
    { k: 'P', ad: 'Planla', en: 'Plan' },
    { k: 'D', ad: 'Uygula', en: 'Do' },
    { k: 'S', ad: 'İncele', en: 'Study' },
    { k: 'A', ad: 'Önlem al', en: 'Act' }
  ];
  const PDSA_METIN = [
    'Planla: döngü iyileştirmenin önce planlanmasıyla başlar [[K7 s. 2362–2363]]. Kitabın kalite bölümünde bu aşamaya yakın görev, meslektaş değerlendirme komitelerinin olası sorunları ortaya çıkmadan belirleyip önlemesidir (basamak eşlemesi şematiktir). [[K7 s. 2362]]',
    'Uygula: planlanan iyileştirme sahada uygulanır [[K7 s. 2362–2363]]. Komitelerin görevleri arasında bölüm politikalarını oluşturmak, uygun çalışan anestezi ekipmanını sağlamak ve klinik yetki standartlarını uygulatmak vardır (eşleme şematiktir). [[K7 s. 2362]]',
    'İncele: sonuçlar değerlendirilir [[K7 s. 2362–2363]]. Kalite iyileştirme sistemi komplikasyonları, standartlara uyumu ve kalite göstergelerini tarafsız ve sürekli gözden geçirir. [[K7 s. 2362]]',
    'Önlem al: sonuç standartlaştırılır ve yeni çevrime geçilir [[K7 s. 2362–2363]]. PDSA sonuçları standartlaştırmak ve israfı azaltmak, yalın yönetim ise değişkenliği en aza indirerek en az israfla en iyi sonucu almak için kullanılır. [[K7 s. 2362–2363]]'
  ];
  const SAPMA = [0.6, -0.9, 0.3, 0.95, -0.4, -0.75, 0.8, -0.2, 0.5, -0.6, 0.15, -0.95, 0.7, -0.35];

  function pdsaCiz(S, i, t) {
    const d = S.dar;
    const Gm = d
      ? { ax: 24, ay: 262, bx: 346, by: 150, r: 50, s0: 78, cik: [20, 296, 320, 150] }
      : { ax: 20, ay: 284, bx: 420, by: 150, r: 56, s0: 72, cik: [446, 36, 182, 232] };
    const ux = Gm.bx - Gm.ax, uy = Gm.by - Gm.ay, L = Math.hypot(ux, uy);
    const u = [ux / L, uy / L], n = [u[1], -u[0]];
    const yer = (s, h) => [Gm.ax + u[0] * s + n[0] * h, Gm.ay + u[1] * s + n[1] * h];
    const aci = Math.atan2(uy, ux) * 180 / Math.PI;
    const q = Math.PI * Gm.r / 2;
    const e = ease(t / 1.4);
    const s = Gm.s0 + q * (i === 0 ? 0 : i - 1 + e);
    const C = yer(s, Gm.r);
    const don = ((s - Gm.s0) / Gm.r) * 180 / Math.PI;
    let o = '';

    /* rampa */
    o += P(S, `M${Gm.ax} ${Gm.ay} L${Gm.bx} ${Gm.by} L${Gm.bx} ${Gm.ay} Z`, 'basic-soft', 'basic', 1.6);
    const ry = yer(L * 0.62, -20);
    o += S.t(ry[0], ry[1], 'Sürekli iyileştirme →', { a: 'middle', c: 'k b', renk: 'basic', r: aci });

    /* takoz: Önlem al basamağında kazanımı sabitler */
    const kS = i < 3 ? Gm.s0 : Gm.s0 + 3 * q * e;
    const r = Gm.r;
    const k1 = yer(kS - 1.35 * r, 0), k2 = yer(kS - 0.85 * r, 0.4 * r), k3 = yer(kS - 0.4 * r, 0);
    o += P(S, `M${k1[0]} ${k1[1]} L${k2[0]} ${k2[1]} L${k3[0]} ${k3[1]} Z`, 'clin-soft', 'clin', 1.8);
    const kl = yer(kS - 0.9 * r, -15);
    o += S.t(kl[0], kl[1], 'Standart', { a: 'middle', c: 'k b', renk: 'clin', r: aci });

    /* çark */
    o += S.daire(C[0], C[1], r, { dolgu: 'paper', renk: 'muted', w: 7 });
    const r0 = r * 0.4, r1 = r * 0.86;
    PDSA.forEach((p, j) => {
      const a0 = -90 + 90 * j + don + 2, a1 = a0 + 86;
      const on = j === i, gecti = j < i;
      o += P(S, dilim(C[0], C[1], r0, r1, a0, a1), on ? 'accent-soft' : gecti ? 'clin-soft' : 'paper', on ? 'accent' : 'line', on ? 2.4 : 1.3);
      const m = kutup(C[0], C[1], (r0 + r1) / 2, a0 + 43);
      o += S.t(m[0], m[1] + 5, p.k, { a: 'middle', c: 'b', renk: on ? 'accent' : 'muted' });
      /* saat yönü ok başı */
      const uc = kutup(C[0], C[1], (r0 + r1) / 2, a1 + 5);
      const b1 = kutup(C[0], C[1], (r0 + r1) / 2 - 6, a1 - 4), b2 = kutup(C[0], C[1], (r0 + r1) / 2 + 6, a1 - 4);
      o += P(S, `M${uc[0]} ${uc[1]} L${b1[0]} ${b1[1]} L${b2[0]} ${b2[1]} Z`, on ? 'accent' : 'muted', 'none', 0);
    });
    o += S.daire(C[0], C[1], r0 - 3, { dolgu: 'clin-soft', renk: 'clin', w: 1.4 });
    o += S.daire(C[0], C[1], 4, { dolgu: 'clin', renk: 'clin', w: 1 });
    o += S.rozet(Math.max(C[0], 84), C[1] - r - 20, `${i + 1} · ${PDSA[i].ad} (${PDSA[i].en})`, { dolgu: 'accent-soft', renk: 'accent' });

    /* değişkenlik grafiği: her çevrimde dağılım daralır (şematik) */
    const [px, py, pw, ph] = Gm.cik;
    o += S.kutu(px, py, pw, ph, { dolgu: 'paper', renk: 'line', w: 1.2 });
    o += S.t(px + 10, py + 20, 'Bakım değişkenliği', { c: 'k b' });
    const my = py + ph / 2 + 2, maxY = ph / 2 - 38;
    const oran = [1, 0.72, 0.48, 0.28];
    const yay = maxY * (i === 0 ? oran[0] : oran[i - 1] + (oran[i] - oran[i - 1]) * e);
    o += `<rect x="${px + 8}" y="${(my - yay).toFixed(1)}" width="${pw - 16}" height="${(2 * yay).toFixed(1)}" rx="4" style="fill:${S.renk('clin-soft')};opacity:.75"/>`;
    o += S.cizgi([[px + 8, my], [px + pw - 8, my]], { renk: 'clin', w: 1.4, kesik: true });
    o += S.t(px + pw - 10, my - 5, 'hedef', { a: 'end', c: 'k', renk: 'clin' });
    const pts = SAPMA.map((z, k) => [px + 16 + k * (pw - 32) / (SAPMA.length - 1), my + z * yay * 0.9]);
    o += S.cizgi(pts, { renk: 'accent', w: 1.3 });
    pts.forEach(([x, y]) => { o += S.daire(x, y, 3.4, { dolgu: 'accent', renk: 'paper', w: 1 }); });
    o += S.t(px + pw / 2, py + ph - 10, 'Değer = Kalite / Maliyet', { a: 'middle', c: 'k b', renk: 'clin' });
    return o;
  }

  VIZ.kl27d_pdsa = (el) => SEKIL.adim(el, {
    baslik: 'PDSA çarkı: iyileştirme rampası ve değişkenlik',
    vb: [640, 300],
    vbDar: [360, 460],
    hareket: true,
    oto: false,
    adimlar: PDSA.map((p, i) => ({ ad: p.ad, metin: PDSA_METIN[i], ciz: (S, t) => pdsaCiz(S, i, t) }))
  });

  /* ---------- 2) Atık gaz uzaklaştırma ve eser gaz düzeyi ---------- */
  function gazOda(S, t, acik) {
    const lvl = acik ? 0 : ease(t / 8);
    let o = S.kutu(6, 14, 388, 272, { dolgu: 'paper', renk: 'line', w: 2, r: 4 });
    o += `<rect x="8" y="16" width="384" height="268" rx="3" style="fill:${S.renk('warn-soft')};opacity:${(0.85 * lvl).toFixed(2)}"/>`;
    /* tavan hava girişi ve alt egzoz menfezi */
    o += S.kutu(130, 12, 80, 10, { dolgu: 'line', renk: 'muted', w: 1, r: 2 });
    for (let k = 0; k < 6; k++) o += S.cizgi([[138 + k * 13, 14], [134 + k * 13, 21]], { renk: 'paper', w: 1.5 });
    o += S.t(216, 32, 'Havalandırma', { c: 'k m' });
    o += S.akis([[150, 26], [140, 130]], t, { renk: 'basic', n: 3, hiz: 0.25, r: 2.6 });
    o += S.akis([[190, 26], [200, 130]], t, { renk: 'basic', n: 3, hiz: 0.25, r: 2.6 });
    o += S.kutu(6, 222, 10, 44, { dolgu: 'line', renk: 'muted', w: 1, r: 2 });
    for (let k = 0; k < 5; k++) o += S.cizgi([[7, 228 + k * 8], [15, 226 + k * 8]], { renk: 'paper', w: 1.4 });
    o += S.akis([[150, 250], [20, 244]], t, { renk: 'basic', n: 4, hiz: 0.22, r: 2.6 });
    o += S.cizgi([[6, 286], [394, 286]], { renk: 'muted', w: 2 });

    /* anestezi cihazı */
    o += S.kutu(252, 116, 86, 156, { dolgu: 'paper', renk: 'ink', w: 1.6, r: 6 });
    o += S.kutu(262, 124, 50, 26, { dolgu: 'basic-soft', renk: 'basic', w: 1.1, r: 3 });
    [270, 284, 298].forEach((x, k) => {
      o += S.kutu(x - 3, 127, 7, 20, { dolgu: 'paper', renk: 'basic', w: 0.9, r: 2 });
      o += S.daire(x + 0.5, 142 - k * 5, 2.4, { dolgu: 'clin', renk: 'clin', w: 0.6 });
    });
    o += S.cizgi([[252, 154], [338, 154]], { renk: 'ink', w: 1.4 });
    o += S.kutu(316, 158, 18, 36, { dolgu: 'clin-soft', renk: 'clin', w: 1.2, r: 5 });
    o += S.daire(325, 168, 5, { dolgu: 'paper', renk: 'clin', w: 1.2 });
    o += S.kutu(262, 202, 66, 26, { dolgu: 'paper', renk: 'line', w: 1.1, r: 3 });
    o += S.kutu(262, 234, 66, 26, { dolgu: 'paper', renk: 'line', w: 1.1, r: 3 });
    o += S.daire(264, 278, 7, { dolgu: 'muted', renk: 'ink', w: 1 }) + S.daire(326, 278, 7, { dolgu: 'muted', renk: 'ink', w: 1 });

    /* absorban kanister, APL valfi ve rezervuar balon */
    o += S.kutu(240, 182, 12, 8, { dolgu: 'line', renk: 'ink', w: 1, r: 1 });
    o += S.kutu(222, 170, 22, 25, { dolgu: 'ok-soft', renk: 'ok', w: 1.3, r: 4 });
    o += S.kutu(222, 197, 22, 25, { dolgu: 'ok-soft', renk: 'ok', w: 1.3, r: 4 });
    o += S.kutu(227, 156, 12, 14, { dolgu: 'line', renk: 'ink', w: 1.2, r: 2 });
    o += S.daire(233, 152, 5, { dolgu: 'clin-soft', renk: 'ink', w: 1.2 });
    o += S.t(220, 150, 'APL', { a: 'end', c: 'k b' });
    const nefes = 1 + 0.1 * Math.sin(t * Math.PI / 2);
    o += G(`translate(233 250) scale(${nefes.toFixed(3)} 1) translate(-233 -250)`,
      P(S, 'M229 222 h8 v8 C255 236 259 262 245 274 C238 280 228 280 221 274 C207 262 211 236 229 230 Z', 'clin-soft', 'clin', 1.4));

    /* solunum hortumları, Y parçası ve maske */
    const kol1 = 'M222 182 C170 182 122 160 78 170';
    const kol2 = 'M222 208 C170 208 122 196 78 184';
    o += hortum(S, kol1) + hortum(S, kol2);
    o += P(S, 'M66 168 H80 V186 H66 Z', 'line', 'ink', 1.2);
    o += P(S, 'M66 166 L42 154 Q30 177 42 200 L66 188 Z', 'basic-soft', 'basic', 1.6);
    o += P(S, 'M42 154 Q30 177 42 200', 'none', 'basic', 4);
    o += S.akis([[222, 182], [170, 182], [122, 166], [80, 170]], t, { renk: 'clin', n: 4, hiz: 0.3, r: 2.4 });
    o += S.akis([[80, 184], [122, 196], [170, 208], [222, 208]], t, { renk: 'clin', n: 4, hiz: 0.3, r: 2.4 });

    /* atık gaz sistemi: transfer hortumu → arayüz → duvar vakumu */
    const sol = acik ? false : true;
    o += boru(S, acik ? 'M233 146 V96 H340' : 'M233 146 V124', 'muted', 8);
    if (!acik) {
      o += S.daire(233, 122, 4, { dolgu: 'paper', renk: 'crit', w: 1.6 });
    }
    const arayuz = S.kutu(340, 70, 24, 82, { dolgu: 'paper', renk: 'ink', w: 1.5, r: 6, soluk: sol })
      + S.kutu(345, 152, 14, 20, { dolgu: 'clin-soft', renk: 'clin', w: 1, r: 5, soluk: sol });
    o += arayuz;
    for (let k = 0; k < 3; k++) o += S.daire(346 + k * 6, 76, 1.6, { dolgu: 'muted', renk: 'muted', w: 0.6, soluk: sol });
    o += `<g style="opacity:${acik ? 1 : 0.3}">${boru(S, acik ? 'M352 70 V50 H384' : 'M352 70 V50 H384', 'muted', 8)}</g>`;
    o += S.kutu(384, 40, 10, 22, { dolgu: 'line', renk: 'ink', w: 1.2, r: 2 });
    o += S.t(380, 34, 'Vakum', { a: 'end', c: 'k m' });
    o += S.t(334, 68, ['Atık gaz', 'arayüzü'], { a: 'end', c: 'k', renk: acik ? 'ink' : 'muted', lh: 14 });

    if (acik) {
      o += S.akis([[233, 146], [233, 96], [352, 96], [352, 50], [390, 50]], t, { renk: 'warn', n: 8, hiz: 0.22, r: 3 });
      o += S.rozet(108, 66, 'Gaz vakuma gider', { dolgu: 'ok-soft', renk: 'ok' });
    } else {
      const N = 36, gorunen = Math.min(N, Math.floor(t * 4.5));
      for (let k = 0; k < gorunen; k++) {
        const yas = Math.min(1, (t - k / 4.5) / 3.5);
        const tx = 24 + rnd(k) * 352, ty = 40 + rnd(k + 50) * 230;
        const x = 233 + (tx - 233) * ease(yas) + 4 * Math.sin(t * 1.3 + k);
        const y = 120 + (ty - 120) * ease(yas) + 4 * Math.cos(t * 1.1 + k * 2);
        o += S.daire(x, y, 3, { dolgu: 'warn', renk: 'paper', w: 0.8 });
      }
      o += S.rozet(108, 66, 'Gaz odaya yayılır', { dolgu: 'crit-soft', renk: 'crit' });
    }
    return o;
  }

  function gazOlcer(S, t, acik) {
    const lvl = acik ? 0 : ease(t / 8);
    const top = 36, bot = 250;
    const olcer = (x, ad, lo, hi, taban, son, ticks, isaret) => {
      const Y = (v) => bot - (Math.log10(v) - lo) / (hi - lo) * (bot - top);
      const v = Math.pow(10, Math.log10(taban) + (Math.log10(son) - Math.log10(taban)) * lvl);
      const asim = v > taban * 1.05;
      let o = S.t(x + 13, top - 16, ad, { a: 'middle', c: 'b k' });
      o += S.kutu(x, top, 26, bot - top, { dolgu: 'paper', renk: 'ink', w: 1.5, r: 13 });
      const yv = Y(v);
      o += S.kutu(x + 4, yv, 18, Math.max(8, bot - 4 - yv), { dolgu: asim ? 'crit-soft' : 'ok-soft', renk: asim ? 'crit' : 'ok', w: 1.4, r: 8 });
      ticks.forEach(([tv, ta]) => {
        o += S.cizgi([[x - 5, Y(tv)], [x, Y(tv)]], { renk: 'muted', w: 1 });
        o += S.t(x - 8, Y(tv) + 4, ta, { a: 'end', c: 'k m' });
      });
      isaret.forEach(([iv, ia, ir]) => {
        o += S.cizgi([[x - 2, Y(iv)], [x + 30, Y(iv)]], { renk: ir, w: 2 });
        o += S.t(x + 34, Y(iv) + 4, ia, { c: 'k b', renk: ir });
      });
      return o;
    };
    return olcer(36, 'N₂O (ppm)', 0, 4, 25, 3000,
      [[1, '1'], [10, '10'], [100, '100'], [1000, '1000'], [10000, '10⁴']],
      [[25, '25 OSHA', 'ok'], [3000, '3000', 'crit']])
      + olcer(150, 'Volatil (ppm)', -1, 2, 0.5, 50,
        [[0.1, '0,1'], [1, '1'], [10, '10'], [100, '100']],
        [[0.5, '0,5', 'ok'], [2, '2', 'ok'], [30, '30 koku', 'warn'], [50, '50', 'crit']])
      + S.t(115, 276, 'log ölçek', { a: 'middle', c: 'k m' });
  }

  VIZ.kl27d_gaz = (el) => SEKIL.sahne(el, {
    baslik: 'Atık gaz uzaklaştırma ve ameliyathane eser gaz düzeyi',
    vb: [640, 300],
    vbDar: [360, 560],
    hareket: true,
    secenek: {
      id: 'mod',
      ad: 'Atık gaz uzaklaştırma durumu',
      liste: [
        { d: 'acik', ad: 'Scavenging çalışıyor' },
        { d: 'kapali', ad: 'Scavenging yok' }
      ]
    },
    ciz: (S, t, p) => {
      const acik = p.mod === 'acik';
      return S.dar
        ? G('scale(0.9)', gazOda(S, t, acik)) + G('translate(65 278)', gazOlcer(S, t, acik))
        : gazOda(S, t, acik) + G('translate(408 12)', gazOlcer(S, t, acik));
    },
    metin: (p) => (p.mod === 'acik'
      ? 'APL valfinden çıkan gaz transfer hortumu ve arayüz üzerinden vakuma gider; oda havalandırması kalanı uzaklaştırır. OSHA üst sınırları azot protoksit için 25 ppm altı, halojenli ajanlar için 0,5 ppm (tek başına kullanılıyorsa 2 ppm) düzeyindedir; çalışanların çoğu volatil kokusunu 30 ppm altında algılayamaz. [[K7 s. 2364]]'
      : 'Atık gaz uzaklaştırma sistemi çalışmadığında ameliyathanede azot protoksit 3000 ppm, volatil ajanlar ise 50 ppm düzeyine çıkabilir; bunlar OSHA sınırlarının (25 ve 0,5 ppm) çok üzerindedir; çoğu kişi volatil ajan kokusunu 30 ppm’in altında algılayamaz. [[K7 s. 2364]]')
  });

  /* ---------- 3) İğne batması: içi boş ve dolu iğne ---------- */
  function deri(S) {
    let o = P(S, 'M0 110 Q50 104 100 110 T200 110 T300 110 T400 110 V290 H0 Z', 'crit-soft', 'none', 0);
    o += `<rect x="0" y="198" width="400" height="92" style="fill:${S.renk('paper')}"/>`;
    for (let r = 0; r < 3; r++) {
      for (let k = 0; k < 13; k++) {
        const x = 14 + k * 31 + (r % 2) * 15, y = 214 + r * 28;
        o += `<ellipse cx="${x}" cy="${y}" rx="14" ry="12" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:0.8"/>`;
      }
    }
    o += P(S, 'M0 198 Q100 192 200 198 T400 198', 'none', 'crit', 1);
    o += P(S, 'M0 110 Q50 104 100 110 T200 110 T300 110 T400 110 V124 Q350 130 300 124 T200 124 T100 124 T0 124 Z', 'warn-soft', 'warn', 1.2);
    o += P(S, 'M300 196 V150 Q300 136 314 136 Q328 136 328 150 V196', 'none', 'crit', 6);
    o += P(S, 'M300 196 V150 Q300 136 314 136 Q328 136 328 150 V196', 'none', 'crit-soft', 2.5);
    o += S.t(8, 121, 'Epidermis', { c: 'k m' }) + S.t(8, 150, 'Dermis', { c: 'k m' }) + S.t(8, 284, 'Deri altı', { c: 'k m' });
    return o;
  }

  function igneSahne(S, t, bos) {
    const fz = t % 6;
    const ilerle = fz < 1.5 ? ease(fz / 1.5) : fz < 2.5 ? 1 : fz < 4 ? 1 - ease((fz - 2.5) / 1.5) : 0;
    const birakti = fz >= 2.6;
    const yogun = birakti ? ease((fz - 2.6) / 1.2) : 0;
    let o = deri(S);
    if (bos) {
      const T1 = [150, 190], dx = -0.766, dy = 0.643;
      const tip = [T1[0] - dx * 135 * (1 - ilerle), T1[1] - dy * 135 * (1 - ilerle)];
      const ic = P(S, 'M0 5 L26 -5 L120 -5 L120 5 Z', 'line', 'ink', 1.1)
        + `<rect x="13" y="-2.2" width="107" height="4.4" style="fill:${S.renk('crit')}"/>`
        + S.kutu(120, -11, 28, 22, { dolgu: 'clin-soft', renk: 'clin', w: 1.3, r: 3 })
        + S.kutu(148, -7, 12, 14, { dolgu: 'clin-soft', renk: 'clin', w: 1.1, r: 2 });
      o += G(`translate(${tip[0].toFixed(1)} ${tip[1].toFixed(1)}) rotate(-40)`, ic);
      for (let k = 0; k < 11; k++) {
        const a = rnd(k + 7) * Math.PI * 2, rr = 4 + rnd(k + 19) * 13;
        o += `<circle cx="${(T1[0] + Math.cos(a) * rr).toFixed(1)}" cy="${(T1[1] + Math.sin(a) * rr * 0.8).toFixed(1)}" r="3" style="fill:${S.renk('crit')};opacity:${yogun.toFixed(2)}"/>`;
      }
      o += S.t(14, 40, 'İçi boş (hipodermik) iğne', { c: 'b k' });
    } else {
      const cx = 200, cy = 100, R = 76;
      const tipA = -12 + 166 * ilerle, kuyruk = tipA - 150;
      const a0 = kutup(cx, cy, R, kuyruk), a1 = kutup(cx, cy, R, tipA);
      const yayD = `M${a0[0].toFixed(1)} ${a0[1].toFixed(1)} A${R} ${R} 0 0 1 ${a1[0].toFixed(1)} ${a1[1].toFixed(1)}`;
      o += P(S, yayD, 'none', 'ink', 6) + P(S, yayD, 'none', 'line', 3.4);
      const f0 = kutup(cx, cy, R, tipA - 55);
      o += P(S, `M${f0[0].toFixed(1)} ${f0[1].toFixed(1)} A${R} ${R} 0 0 1 ${a1[0].toFixed(1)} ${a1[1].toFixed(1)}`, 'none', 'crit', 1.3, ';opacity:.85');
      const u1 = kutup(cx, cy, R, tipA + 6);
      const y1 = kutup(cx, cy, R - 4, tipA - 3), y2 = kutup(cx, cy, R + 4, tipA - 3);
      o += P(S, `M${u1[0].toFixed(1)} ${u1[1].toFixed(1)} L${y1[0].toFixed(1)} ${y1[1].toFixed(1)} L${y2[0].toFixed(1)} ${y2[1].toFixed(1)} Z`, 'ink', 'ink', 1);
      const ip = kutup(cx, cy, R + 22, kuyruk - 30);
      o += P(S, `M${a0[0].toFixed(1)} ${a0[1].toFixed(1)} Q${ip[0].toFixed(1)} ${ip[1].toFixed(1)} ${(ip[0] + 40).toFixed(1)} ${(ip[1] - 18).toFixed(1)}`, 'none', 'clin', 1.4);
      [[200, 174], [210, 180]].forEach(([x, y]) => {
        o += `<circle cx="${x}" cy="${y}" r="2.2" style="fill:${S.renk('crit')};opacity:${yogun.toFixed(2)}"/>`;
      });
      o += S.t(14, 40, 'Dolu (cerrahi) iğne', { c: 'b k' });
    }
    return o;
  }

  function igneKesit(S, bos) {
    let o = S.t(115, 16, 'İğne kesiti', { a: 'middle', c: 'b k' });
    o += S.kutu(10, 28, 100, 140, { dolgu: bos ? 'accent-soft' : 'paper', renk: bos ? 'accent' : 'line', w: bos ? 2 : 1.1 });
    o += S.kutu(120, 28, 100, 140, { dolgu: bos ? 'paper' : 'accent-soft', renk: bos ? 'line' : 'accent', w: bos ? 1.1 : 2 });
    o += S.daire(60, 70, 26, { dolgu: 'line', renk: 'ink', w: 1.4 }) + S.daire(60, 70, 14, { dolgu: 'crit', renk: 'ink', w: 1 });
    o += P(S, 'M170 46 Q196 92 170 94 Q144 92 170 46 Z', 'none', 'crit', 4);
    o += P(S, 'M170 46 Q196 92 170 94 Q144 92 170 46 Z', 'line', 'ink', 1.4);
    o += S.t(60, 116, 'İçi boş', { a: 'middle', c: 'b k' }) + S.t(60, 132, 'lümen kan taşır', { a: 'middle', c: 'k m' });
    o += S.t(170, 116, 'Dolu', { a: 'middle', c: 'b k' }) + S.t(170, 132, 'yüzey filmi', { a: 'middle', c: 'k m' });
    o += P(S, 'M60 142 Q71 156 60 162 Q49 156 60 142 Z', 'crit', 'crit', 1);
    o += P(S, 'M170 150 Q175 156 170 159 Q165 156 170 150 Z', 'crit', 'crit', 1);

    /* serokonversiyon aralığı (log) */
    const X = (v) => 16 + (Math.log10(v) + 1) / 3 * 196;
    o += S.t(115, 186, 'Tek batmada serokonversiyon', { a: 'middle', c: 'b k' });
    o += S.kutu(X(0.3), 210, X(30) - X(0.3), 18, { dolgu: 'crit-soft', renk: 'crit', w: 1.4, r: 9 });
    o += S.cizgi([[16, 238], [212, 238]], { renk: 'muted', w: 1.2 });
    [[0.1, '0,1'], [1, '1'], [10, '10'], [100, '100']].forEach(([v, a]) => {
      o += S.cizgi([[X(v), 234], [X(v), 242]], { renk: 'muted', w: 1 }) + S.t(X(v), 256, a, { a: 'middle', c: 'k m' });
    });
    o += S.t(X(0.3), 224 - 20, '%0,3', { a: 'middle', c: 'k b', renk: 'crit' }) + S.t(X(30), 204, '%30', { a: 'middle', c: 'k b', renk: 'crit' });
    o += S.t(115, 276, '% (log ölçek)', { a: 'middle', c: 'k m' });
    return o;
  }

  VIZ.kl27d_enf = (el) => SEKIL.sahne(el, {
    baslik: 'İğne batmasında inokülum: içi boş ve dolu iğne',
    vb: [640, 300],
    vbDar: [360, 560],
    hareket: true,
    secenek: { id: 'igne', ad: 'İğne tipi', liste: [{ d: 'bos', ad: 'İçi boş (hipodermik)' }, { d: 'dolu', ad: 'Dolu (cerrahi)' }] },
    ciz: (S, t, p) => {
      const bos = p.igne === 'bos';
      return S.dar
        ? G('scale(0.9)', igneSahne(S, t, bos)) + G('translate(65 274)', igneKesit(S, bos))
        : igneSahne(S, t, bos) + G('translate(410 10)', igneKesit(S, bos));
    },
    metin: (p) => (p.igne === 'bos'
      ? 'İçi boş (hipodermik) iğnenin lümeni kan taşır; olası inokülum daha büyük olduğundan dolu cerrahi iğneden daha risklidir. Tek iğne batması sonrası serokonversiyon %0,3–%30 arasındadır; organizmanın enfektivitesi, viremi derecesi, inokülum büyüklüğü ve çalışanın bağışıklığı belirler. [[K7 s. 2365]]'
      : 'Dolu (cerrahi) iğnede lümen yoktur; olası inokülum içi boş iğneden küçüktür. Eldivenler ve iğnesiz ya da korumalı sistemler bazı yaralanma türlerini azaltır. Batmada ilk iş yarayı temizlemek ve kurumdaki yetkiliyi bilgilendirmektir. [[K7 s. 2365]]')
  });

  /* ---------- 4) Madde kötüye kullanımı: ölüm riski ve rehabilitasyon ---------- */
  const RR = [
    { ad: 'Tüm ilaçla ilişkili ölümler', a: [2.65, 1.42, 4.91], b: [2.87, 1.71, 4.84] },
    { ad: 'İlaçla ilişkili intiharlar', a: [1.48, 0.69, 3.20], b: [2.88, 1.45, 5.71] },
    { ad: 'İntiharlar', a: [1.25, 0.79, 1.97], b: [1.60, 1.07, 2.39] }
  ];
  const vir = (v) => v.toFixed(2).replace('.', ',');

  function orman(S, t) {
    const d = S.dar;
    const x0 = d ? 30 : 250, x1 = d ? 330 : 600;
    const X = (v) => x0 + (Math.log2(v) + 1) / 4 * (x1 - x0);
    const satY = d ? [96, 196, 296] : [72, 142, 212];
    const eksY = d ? 346 : 252;
    const e = ease(t / 1.2);
    let o = '';
    o += S.kutu(d ? 30 : 250, 14, 12, 12, { dolgu: 'basic', renk: 'basic', r: 2 }) + S.t(d ? 48 : 268, 25, '1987 öncesi', { c: 'k' });
    o += S.kutu(d ? 170 : 380, 14, 12, 12, { dolgu: 'clin', renk: 'clin', r: 2 }) + S.t(d ? 188 : 398, 25, '1987 ve sonrası', { c: 'k' });
    o += S.cizgi([[X(1), 40], [X(1), eksY]], { renk: 'muted', w: 1.5, kesik: true });
    o += S.t(X(1) + 4, 50, 'eşit risk', { c: 'k m' });
    RR.forEach((r, k) => {
      const y = satY[k];
      if (d) o += S.t(30, y - 24, r.ad, { c: 'k b' });
      else o += S.t(14, y + 5, r.ad, { c: 'k b' });
      [['a', 'basic', -11], ['b', 'clin', 11]].forEach(([anahtar, renk, dy]) => {
        const [m, lo, hi] = r[anahtar];
        const xl = X(m) + (X(lo) - X(m)) * e, xh = X(m) + (X(hi) - X(m)) * e;
        o += S.cizgi([[xl, y + dy], [xh, y + dy]], { renk, w: 2 });
        o += S.cizgi([[xl, y + dy - 5], [xl, y + dy + 5]], { renk, w: 1.6 }) + S.cizgi([[xh, y + dy - 5], [xh, y + dy + 5]], { renk, w: 1.6 });
        o += S.kutu(X(m) - 5, y + dy - 5, 10, 10, { dolgu: renk, renk: 'paper', w: 1, r: 1.5 });
        o += S.t(xh + 6, y + dy + 4, vir(m), { c: 'k', renk });
      });
    });
    o += S.cizgi([[x0, eksY], [x1, eksY]], { renk: 'ink', w: 1.3 });
    [0.5, 1, 2, 4, 8].forEach((v) => {
      o += S.cizgi([[X(v), eksY], [X(v), eksY + 5]], { renk: 'ink', w: 1.1 }) + S.t(X(v), eksY + 19, String(v).replace('.', ','), { a: 'middle', c: 'k m' });
    });
    o += S.t((x0 + x1) / 2, eksY + 38, 'Göreli oran (log ölçek, %95 GA)', { a: 'middle', c: 'k' });
    return o;
  }

  function waffle(S, x, y, c, dolu, renk, t) {
    const n = Math.round(dolu * ease(t / 2));
    let o = '';
    for (let k = 0; k < 100; k++) {
      const sx = x + (k % 10) * (c + 2), sy = y + Math.floor(k / 10) * (c + 2);
      o += `<rect x="${sx}" y="${sy}" width="${c}" height="${c}" rx="2" style="fill:${S.renk(k < n ? renk : 'paper')};stroke:${S.renk(k < n ? renk : 'line')};stroke-width:1"/>`;
    }
    return o;
  }

  function rehab(S, t) {
    const d = S.dar;
    const c = d ? 11 : 13, w = 10 * (c + 2);
    const w1 = d ? 24 : 40, w2 = d ? 196 : 240, wy = d ? 70 : 64;
    let o = '';
    o += S.t(w1, wy - 34, '≈%70 başarı', { c: 'b', renk: 'ok' }) + S.t(w1, wy - 14, d ? 'Bazı yönlendirme prog.' : 'Bazı yönlendirme programları', { c: 'k m' });
    o += S.t(w2, wy - 34, '≥%25 nüks', { c: 'b', renk: 'crit' }) + S.t(w2, wy - 14, d ? 'Çoğu rehab. programı' : 'Çoğu rehabilitasyon programı', { c: 'k m' });
    o += waffle(S, w1, wy, c, 70, 'ok-soft', t) + waffle(S, w2, wy, c, 25, 'crit-soft', t);
    o += S.t(w1 + w / 2, wy + w + 18, '100 hastanın 70’i', { a: 'middle', c: 'k' });
    o += S.t(w2 + w / 2, wy + w + 18, 'en az 25’i', { a: 'middle', c: 'k' });

    /* zaman çizgisi: müdahaleden uzun izleme */
    const durak = ['Planlı müdahale', 'Resmi rehabilitasyon', 'Uzun izlem'];
    const alt = ['uzman, işyeri sağlığı', 'program', 'destek grubu · idrar testi · naltrekson'];
    if (d) {
      const y = 290, xs = [30, 150, 270];
      o += S.cizgi([[30, y], [330, y]], { renk: 'accent', w: 2.4 });
      o += S.cizgi([[330, y], [350, y]], { renk: 'accent', w: 2.4, kesik: true });
      xs.forEach((x, k) => {
        o += S.daire(x, y, 7, { dolgu: 'accent-soft', renk: 'accent', w: 2 });
        o += S.t(x, k === 1 ? y + 24 : y - 16, durak[k], { a: k === 0 ? 'start' : k === 2 ? 'end' : 'middle', c: 'k b' });
      });
      o += S.t(330, y + 46, 'destek grubu · idrar testi · naltrekson', { a: 'end', c: 'k m' });
      o += S.t(330, y + 66, 'Nüks yıllar sonra bile görülebilir', { a: 'end', c: 'k b', renk: 'crit' });
      const nx = 210 + 110 * frac(t / 5);
      o += S.daire(nx, y, 4, { dolgu: 'crit', renk: 'paper', w: 1 });
    } else {
      const x = 470, ys = [52, 118, 184];
      o += S.cizgi([[x, 40], [x, 236]], { renk: 'accent', w: 2.4 });
      o += S.cizgi([[x, 236], [x, 270]], { renk: 'accent', w: 2.4, kesik: true });
      ys.forEach((y, k) => {
        o += S.daire(x, y, 7, { dolgu: 'accent-soft', renk: 'accent', w: 2 });
        o += S.t(x + 14, y + 4, durak[k], { c: 'k b' });
        o += S.t(x + 14, y + 20, k === 2 ? ['destek grubu', 'idrar testi · naltrekson'] : alt[k], { c: 'k m', lh: 14 });
      });
      o += S.t(x + 14, 256, ['Nüks yıllar sonra', 'bile görülebilir'], { c: 'k b', renk: 'crit', lh: 14 });
      const ny = 200 + 64 * frac(t / 5);
      o += S.daire(x, ny, 4, { dolgu: 'crit', renk: 'paper', w: 1 });
    }
    return o;
  }

  VIZ.kl27d_madde = (el) => SEKIL.sahne(el, {
    baslik: 'İlaçla ilişkili ölüm riski ve rehabilitasyon sonuçları',
    vb: [640, 300],
    vbDar: [360, 400],
    hareket: true,
    secenek: { id: 'v', ad: 'Görünüm', liste: [{ d: 'rr', ad: 'Ölüm riski (Tablo 54–9)' }, { d: 'reh', ad: 'Rehabilitasyon' }] },
    ciz: (S, t, p) => (p.v === 'rr' ? orman(S, t) : rehab(S, t)),
    metin: (p) => (p.v === 'rr'
      ? 'Anesteziyologlarda ilaçla ilişkili ölüm göreli oranı 1987 öncesi 2,65, sonrası 2,87’dir ve iki güven aralığı da 1’in sağında kalır. İlaçla ilişkili intihar (2,88) ve intihar (1,60) yalnız 1987 sonrasında 1’i dışlar. Parenteral opioid erişimi bu iki kattan fazla riske olasılıkla katkıda bulunur. [[K7 s. 2363]]'
      : 'Amaç resmi rehabilitasyondur: bazı yönlendirme programları ≈%70 başarı, çoğu program en az %25 nüks bildirir. Uzun süreli uyum destek grupları, rastgele idrar testleri ve oral naltreksonla sürer; nüks yıllar sonra bile görülebildiğinden izlem uzun tutulur. [[K7 s. 2366–2367]]')
  });

  /* ---------- 5) İyonizan radyasyonda ters kare yasası ---------- */
  function tersKare(S, d, X, Y) {
    const x0 = X(2.2), x1 = X(3.95), yu = Y(96), ya = Y(46);
    const ym = (yu + ya) / 2;
    const c = Math.min(22, (ya - yu) / 4.3);
    const k = (x1 - x0 - 24) / 4;
    const sx = x0 + 8;
    let o = '';
    const duz = (dist, opak) => {
      const px = sx + k * dist, yan = dist * c;
      let s = `<polygon points="${px - 6},${(ym - yan / 2 - 4).toFixed(1)} ${px + 6},${(ym - yan / 2 + 4).toFixed(1)} ${px + 6},${(ym + yan / 2 + 4).toFixed(1)} ${px - 6},${(ym + yan / 2 - 4).toFixed(1)}" style="fill:${S.renk('crit-soft')};fill-opacity:${opak.toFixed(2)};stroke:${S.renk('crit')};stroke-width:1.2"/>`;
      for (let g = 1; g < dist; g++) {
        const gy = ym - yan / 2 + g * c;
        s += S.cizgi([[px - 6, gy - 4], [px + 6, gy + 4]], { renk: 'crit', w: 0.7 });
      }
      return s;
    };
    const uzak = sx + k * d, yan = d * c;
    o += S.cizgi([[sx, ym], [uzak, ym - yan / 2]], { renk: 'crit', w: 1, kesik: true });
    o += S.cizgi([[sx, ym], [uzak, ym + yan / 2]], { renk: 'crit', w: 1, kesik: true });
    o += duz(1, 1);
    if (d > 1.05) o += duz(d, 1 / (d * d));
    o += S.daire(sx, ym, 6, { dolgu: 'crit', renk: 'paper', w: 1.4 });
    o += S.t(sx, ym - 12, 'Kaynak', { a: 'middle', c: 'k m' });
    o += S.t(sx + k, ym + c / 2 + 16, '1 m', { a: 'middle', c: 'k b' });
    if (d > 1.05) o += S.t(uzak, yu - 8, `${String(d).replace('.', ',')} m: ${(d * d).toFixed(2).replace('.', ',').replace(/,00$/, '')}× alan`, { a: 'middle', c: 'k b', renk: 'crit' });
    return o;
  }

  VIZ.kl27d_rad = (el) => SEKIL.grafik(el, {
    baslik: 'İyonizan radyasyonda ters kare yasası',
    vb: [640, 320],
    vbDar: [380, 350],
    x: { min: 1, max: 4, ad: 'Radyasyon kaynağından uzaklık (m)', adimlar: [1, 2, 3, 4] },
    y: { min: 0, max: 110, ad: '1 m’ye göre göreli doz (%)', adimlar: [0, 25, 50, 75, 100] },
    param: [{ id: 'd', ad: 'Uzaklık', min: 1, max: 4, adim: 0.5, deger: 2, birim: 'm' }],
    egriler: [{ f: (x) => 100 / (x * x), ad: 'Doz ∝ 1 / d²', renk: 'crit', adYer: 0.16 }],
    dikey: (p) => [{ x: p.d, renk: 'accent' }],
    yatay: (p) => [{ y: 100 / (p.d * p.d), renk: 'accent' }],
    noktalar: (p) => {
      const y = 100 / (p.d * p.d);
      const pts = [{ x: p.d, y, ad: `%${y.toFixed(1).replace('.', ',')}`, renk: 'accent' }];
      if (p.d < 3.9) pts.push({ x: 4, y: 6.25, renk: 'ok' });
      return pts;
    },
    ek: (S, p, X, Y) => tersKare(S, p.d, X, Y),
    okuma: (p) => {
      const y = 100 / (p.d * p.d);
      const dStr = p.d.toFixed(1).replace('.', ',');
      const yStr = y.toFixed(2).replace('.', ',');
      return `Aynı ışın demeti ${dStr} m’de 1 m’dekinin ${(p.d * p.d).toFixed(2).replace('.', ',')} katı alana yayılır; göreli doz 1 m’dekinin %${yStr}’i kadardır. Ters kare yasasına göre 4 m’de maruziyet 1 m’dekinin on altıda birine (%6,25) düşer. Dozu azaltmanın üç ana yolu süreyi kısaltmak, bariyer kullanmak ve uzaklaşmaktır; önerilen en yüksek mesleki tüm vücut maruziyeti 5 rem/yıldır ve maruz kalma bir rozetle izlenir. [[K7 s. 2367–2368]]`;
    }
  });

  /* ---------- 6) Olgu: etiket hatası, β₁/α₁ mekanizması ve monitör ---------- */
  const OL_AD = ['Başvuru', '“Nitrogliserin”', 'Metoprolol', 'VT → VF', 'Etiket hatası'];
  const OL_METIN = [
    '73 yaşındaki hastada 1 ay önce KKY ile komplike Mİ öyküsü ve sigmoid volvulus vardır; başvuruda KB 160/90 mmHg, nabız 110 atım/dk’dır. Strangülasyon venöz tıkanmadan arteriyel oklüzyon, iskemi, perforasyon, sepsis ve çoklu organ yetmezliğine ilerleyebilir; yakın Mİ ve KKY nedeniyle arter kateteri yararlıdır. [[K7 s. 2368]]',
    'Laparotomide ST yükselmesi üzerine “nitrogliserin” infüzyonu başlanır; KH 130 atım/dk, KB 220/140 mmHg olur. Torbadaki epinefrin kalpte β₁ (hız) ve arteriol düz kasında α (vazokonstriksiyon) uyarısı yapar. Ayırıcı tanıda feokromositoma, malign hipertermi ve tiroit fırtınası düşünülür. [[K7 s. 2368–2369]]',
    'IV metoprolol 1 mg artımlarla verilir: β₁ reseptörlerini bloke ederek KH’yi 115 atım/dk’ya düşürür, ancak α aracılı vazokonstriksiyonu antagonize etmediği için KB 220/140 mmHg kalır. [[K7 s. 2369]]',
    'Ritim birden ventriküler taşikardiye döner ve KB ciddi düşer; amiodaron verilip defibrilatör hazırlanırken VF gelişir. Nedeni aşırı epinefrin dozudur; sağ ventrikülde kalan bir SVK ucu da ventriküler aritmi tetikleyebilir. [[K7 s. 2369]]',
    'İnfüzyon seti “nitrogliserin”, torba ise “epinefrin” etiketlidir. Yanlış etiket, yetersiz hazırlık, teknik aksaklık, bilgi eksiği ve yorgunluk birleşerek kazayı oluşturur; politikalar, kontrol listeleri, kimlik doğrulama ve güvenlik molaları önlemeye yardım eder. [[K7 s. 2369–2370]]'
  ];

  /* hemodinami: [KH, sistolik, diyastolik] */
  function hemo(i, t) {
    const e = ease(t / 2);
    if (i === 0) return [110, 160, 90];
    if (i === 1) return [110 + 20 * e, 160 + 60 * e, 90 + 50 * e];
    if (i === 2) return [130 - 15 * e, 220, 140];
    return null;
  }
  const gauss = (x, m, s) => Math.exp(-((x - m) * (x - m)) / (2 * s * s));
  function ekg(zaman, i, hr, tt) {
    if (i >= 3) {
      const vf = i === 4 || (tt % 8) >= 4;
      if (!vf) { const s = Math.sin(2 * Math.PI * frac(zaman * 3)); return 0.85 * Math.sign(s) * Math.pow(Math.abs(s), 0.7); }
      return 0.32 * Math.sin(2 * Math.PI * 5.3 * zaman) + 0.22 * Math.sin(2 * Math.PI * 7.9 * zaman + 1) + 0.14 * Math.sin(2 * Math.PI * 3.1 * zaman + 2);
    }
    const f = frac(zaman * hr / 60);
    const st = i >= 1 ? 0.24 * Math.exp(-Math.pow((f - 0.35) / 0.08, 4)) : 0;
    return 0.14 * gauss(f, 0.12, 0.03) - 0.12 * gauss(f, 0.235, 0.008) + gauss(f, 0.25, 0.011) - 0.3 * gauss(f, 0.27, 0.01) + st + 0.3 * gauss(f, 0.46, 0.05);
  }
  function abp(zaman, i, h, tt) {
    let hr, sys, dia;
    if (i >= 3) {
      const vf = i === 4 || (tt % 8) >= 4;
      if (vf) return 24 + 2 * Math.sin(zaman * 9);
      hr = 180; sys = 70; dia = 42;
    } else { [hr, sys, dia] = h; }
    const f = frac(zaman * hr / 60 - 0.3);
    const v = f < 0.12 ? Math.sin((f / 0.12) * Math.PI / 2) : Math.exp(-(f - 0.12) * 3.2) + 0.08 * gauss(f, 0.36, 0.02);
    return dia + (sys - dia) * Math.min(1, v);
  }

  function infuzyon(S, i, t) {
    const akar = i >= 1;
    const hata = i === 4;
    let o = S.cizgi([[60, 8], [60, 300]], { renk: 'muted', w: 3 }) + S.cizgi([[60, 12], [100, 12]], { renk: 'muted', w: 3 });
    o += P(S, 'M100 12 V20', 'none', 'muted', 2);
    o += P(S, 'M74 22 H126 Q138 22 138 34 V96 Q138 112 114 116 H86 Q62 112 62 96 V34 Q62 22 74 22 Z', 'basic-soft', 'basic', 1.6);
    o += P(S, 'M66 46 H134 V96 Q134 108 112 112 H88 Q66 108 66 96 Z', 'paper', 'none', 0, ';opacity:.45');
    if (akar) {
      o += S.kutu(68, 54, 64, 22, { dolgu: 'paper', renk: hata ? 'crit' : 'line', w: hata ? 2.4 : 1 });
      o += S.t(100, 69, 'Epinefrin', { a: 'middle', c: 'k b', renk: hata ? 'crit' : 'muted' });
    }
    o += S.kutu(94, 118, 12, 30, { dolgu: 'paper', renk: 'ink', w: 1.2, r: 4 });
    if (akar) { const dy = (t * 1.6) % 1; o += S.daire(100, 124 + dy * 16, 2.4, { dolgu: 'basic', renk: 'basic', w: 0.5 }); }
    o += boru(S, 'M100 148 V184', 'line', 6);
    o += S.cizgi([[100, 166], [96, 166]], { renk: hata ? 'crit' : 'muted', w: 1.2 });
    if (akar) {
      o += S.kutu(6, 156, 90, 22, { dolgu: 'paper', renk: hata ? 'crit' : 'line', w: hata ? 2.4 : 1 });
      o += S.t(51, 171, 'Nitrogliserin', { a: 'middle', c: 'k b', renk: hata ? 'crit' : 'ink' });
    }
    if (hata) o += S.rozet(34, 132, '≠', { dolgu: 'crit-soft', renk: 'crit', w: 30 });
    o += S.kutu(40, 184, 110, 78, { dolgu: 'paper', renk: 'ink', w: 1.6, r: 8 });
    o += S.kutu(50, 194, 62, 30, { dolgu: akar ? 'ok-soft' : 'line', renk: akar ? 'ok' : 'muted', w: 1.1, r: 3 });
    if (akar) o += S.cizgi([[56, 214], [66, 214], [70, 204], [74, 220], [78, 210], [104, 210]], { renk: 'ok', w: 1.3 });
    for (let k = 0; k < 6; k++) o += S.daire(122 + (k % 2) * 14, 198 + Math.floor(k / 2) * 12, 4, { dolgu: 'line', renk: 'muted', w: 0.8 });
    o += S.kutu(50, 232, 90, 20, { dolgu: 'line', renk: 'muted', w: 0.8, r: 3 });
    o += boru(S, 'M100 262 V290 H168', 'line', 6);
    if (akar) o += S.akis([[100, 262], [100, 290], [168, 290]], t, { renk: 'crit', n: 4, hiz: 0.35, r: 2.6 });
    return o;
  }

  const epi = (S, x, y) => P(S, `M${x} ${y - 5} L${x + 5} ${y} L${x} ${y + 5} L${x - 5} ${y} Z`, 'crit', 'paper', 1);
  const meto = (S, x, y) => S.kutu(x - 4.5, y - 4.5, 9, 9, { dolgu: 'basic', renk: 'paper', w: 1, r: 1.5 });

  function mekanizma(S, i, t) {
    let o = '';
    /* kalp kası hücresi: β₁ */
    o += S.t(16, 22, 'Kalp kası · β₁', { c: 'b k' });
    o += S.t(222, 22, i === 0 ? 'KH taban' : i === 1 ? 'KH ↑' : i === 2 ? 'KH ↓' : 'Aritmi', { a: 'end', c: 'k b', renk: i === 0 ? 'muted' : i === 2 ? 'basic' : 'crit' });
    o += `<rect x="14" y="110" width="210" height="36" rx="6" style="fill:${S.renk('crit-soft')};opacity:.6"/>`;
    for (let x = 18; x <= 222; x += 8) {
      o += S.daire(x, 98, 3, { dolgu: 'warn-soft', renk: 'warn', w: 0.7 }) + S.daire(x, 110, 3, { dolgu: 'warn-soft', renk: 'warn', w: 0.7 });
    }
    [62, 120, 178].forEach((x, k) => {
      o += P(S, `M${x - 10} 122 V92 Q${x - 10} 80 ${x - 5} 80 L${x - 3} 88 H${x + 3} L${x + 5} 80 Q${x + 10} 80 ${x + 10} 92 V122 Z`, 'clin-soft', 'clin', 1.4);
      if (i === 1) {
        const e = ease((t - k * 0.25) / 1.2);
        o += epi(S, x + (k - 1) * 14 * (1 - e), 40 + 46 * e);
      } else if (i >= 2) {
        o += meto(S, x, 86);
        o += epi(S, x + 10 * Math.sin(t * 2 + k), 52 + 8 * Math.sin(t * 3 + k * 2));
      }
    });
    o += S.t(16, 140, 'β₁ reseptörü', { c: 'k m' });

    /* arteriol: α */
    o += S.t(16, 178, 'Arteriol · α', { c: 'b k' });
    const w = i === 0 ? 22 : i === 1 ? 22 - 11 * ease(t / 1.5) : 11;
    o += S.t(222, 178, i === 0 ? 'Normal çap' : 'Vazokonstriksiyon', { a: 'end', c: 'k b', renk: i === 0 ? 'muted' : 'crit' });
    const cy = 250, dis = 40;
    const ic = (s) => {
      let d = `M14 ${cy + s * dis}`;
      for (let x = 14; x <= 224; x += 10) d += ` L${x} ${(cy + s * (w + (i === 0 ? 0 : 1.6 * Math.sin(x / 9)))).toFixed(1)}`;
      return d + ` L224 ${cy + s * dis} Z`;
    };
    o += P(S, ic(-1), 'crit-soft', 'crit', 1.3) + P(S, ic(1), 'crit-soft', 'crit', 1.3);
    for (let k = 0; k < 7; k++) {
      const x = 26 + k * 30;
      const ky = (w + dis) / 2;
      o += `<ellipse cx="${x}" cy="${cy - ky}" rx="12" ry="${(Math.max(3, (dis - w) / 2 - 3)).toFixed(1)}" style="fill:${S.renk('paper')};opacity:.55;stroke:${S.renk('crit')};stroke-width:.7"/>`;
      o += `<ellipse cx="${x + 14}" cy="${cy + ky}" rx="12" ry="${(Math.max(3, (dis - w) / 2 - 3)).toFixed(1)}" style="fill:${S.renk('paper')};opacity:.55;stroke:${S.renk('crit')};stroke-width:.7"/>`;
    }
    o += S.akis([[16, cy], [222, cy]], t, { renk: 'crit', n: i === 0 ? 6 : 4, hiz: i === 0 ? 0.45 : 0.2, r: Math.max(2, w / 5) });
    [62, 120, 178].forEach((x, k) => {
      o += P(S, `M${x - 7} ${cy - dis} V${cy - dis - 10} L${x - 3} ${cy - dis - 14} V${cy - dis - 8} H${x + 3} V${cy - dis - 14} L${x + 7} ${cy - dis - 10} V${cy - dis} Z`, 'clin-soft', 'clin', 1.2);
      if (i >= 1) {
        const e = i === 1 ? ease((t - k * 0.25) / 1.2) : 1;
        o += epi(S, x, cy - dis - 24 + 12 * e);
      }
    });
    o += S.t(16, 306, 'α reseptörü', { c: 'k m' });
    o += epi(S, 104, 302) + S.t(112, 306, 'epinefrin', { c: 'k m' }) + meto(S, 176, 302) + S.t(184, 306, 'meto.', { c: 'k m' });
    return o;
  }

  function monitor(S, i, t) {
    const h = hemo(i, t);
    let o = S.kutu(4, 10, 192, 240, { dolgu: 'paper', renk: 'ink', w: 4, r: 10 });
    o += S.t(14, 32, 'EKG', { c: 'k b', renk: 'ok' });
    o += S.t(14, 128, 'Arter', { c: 'k b', renk: 'crit' });
    /* EKG */
    const N = 110, W = 172, x0 = 14;
    const hr = h ? h[0] : 0;
    const e1 = [];
    for (let k = 0; k <= N; k++) e1.push([x0 + (k / N) * W, 80 - 34 * ekg(t - (1 - k / N) * 2.6, i, hr || 110, t)]);
    o += S.cizgi(e1, { renk: 'ok', w: 1.6 });
    if (i === 1 || i === 2) o += S.t(186, 46, 'ST ↑', { a: 'end', c: 'k b', renk: 'warn' });
    /* arter basıncı: 0–240 mmHg */
    const Yp = (v) => 206 - (v / 240) * 74;
    [100, 200].forEach((v) => { o += S.cizgi([[x0, Yp(v)], [x0 + W, Yp(v)]], { renk: 'line', w: 0.8, kesik: true }) + S.t(x0 + W, Yp(v) - 3, String(v), { a: 'end', c: 'k m' }); });
    const a1 = [];
    for (let k = 0; k <= N; k++) a1.push([x0 + (k / N) * W, Yp(abp(t - (1 - k / N) * 2.6, i, h, t))]);
    o += S.cizgi(a1, { renk: 'crit', w: 1.6 });
    /* sayılar */
    let kh, kb;
    if (h) { kh = n1(h[0]); kb = `${n1(h[1])}/${n1(h[2])}`; }
    else { const vf = i === 4 || (t % 8) >= 4; kh = vf ? 'VF' : 'VT'; kb = '↓↓'; }
    o += S.t(14, 236, `KH ${kh}`, { c: 'b', renk: 'ok' });
    o += S.t(186, 236, `KB ${kb}`, { a: 'end', c: 'b', renk: 'crit' });
    return o;
  }

  VIZ.kl27d_olgu = (el) => SEKIL.adim(el, {
    baslik: 'Yanlış etiketli infüzyon: β₁ blokajına paradoks yanıt',
    vb: [640, 320],
    vbDar: [360, 636],
    hareket: true,
    oto: false,
    adimlar: OL_AD.map((ad, i) => ({
      ad,
      metin: OL_METIN[i],
      ciz: (S, t) => (S.dar
        ? G('scale(0.85)', infuzyon(S, i, t)) + G('translate(156 6)', monitor(S, i, t)) + G('translate(48 274) scale(1.1)', mekanizma(S, i, t))
        : infuzyon(S, i, t) + G('translate(180 0)', mekanizma(S, i, t)) + G('translate(432 30)', monitor(S, i, t)))
    }))
  });

  /* ---------- 7–9) Resimler ---------- */
  VIZ.kl27d_floroskopi = (el) => SEKIL.cizim(el, {
    baslik: 'Girişimsel skopide radyasyon korunması: zaman, uzaklık ve bariyer',
    giris: 'Radyasyon dozunu azaltmanın üç yolu süre, bariyer ve uzaklıktır; kurşun cam bölme veya tiroid koruyuculu kurşun önlük zorunludur. [[K7 s. 2367]]',
    gorunumler: [{ ad: 'Skopi odası düzeni', resim: 'img/klinik/27d-floroskopi.webp', en: 1024, boy: 683, noktalar: [
      { x: 545, y: 488, ad: '1. Röntgen tüpü (radyasyon kaynağı)', metin: 'Radyasyon kaynağıdır; doz uzaklığın karesiyle ters orantılı azalır, 4 m’de 1 m’dekinin on altıda biridir. [[K7 s. 2367]]' },
      { x: 536, y: 222, ad: '2. Görüntü yoğunlaştırıcı', metin: 'Floroskopi görüntüleme düzeneğinin parçasıdır; toplam maruziyet süresini sınırlamak dozu azaltır. [[K7 s. 2367]]' },
      { x: 652, y: 240, ad: '3. Taşınabilir kurşun cam bariyer', metin: 'Kurşun cam bölmeler, radyasyona maruz kalan personel için zorunlu bariyerlerdendir. [[K7 s. 2367]]' },
      { x: 125, y: 345, ad: '4. Kurşun önlük', metin: 'Tiroid koruyuculu kurşun önlük, radyasyona maruz kalan tüm personel için zorunludur. [[K7 s. 2367]]' },
      { x: 196, y: 225, ad: '5. Tiroid koruyucu', metin: 'Kurşun önlük tiroid koruyucuyla birlikte giyilir. [[K7 s. 2367]]' },
      { x: 252, y: 342, ad: '6. Kurşun koruyucu gözlük', metin: 'Floroskopi eşliğinde invaziv girişim yapanlar veya bu işlemlere rutin bakım verenler radyasyon korumalı gözlüğü düşünmelidir. [[K7 s. 2367]]' },
      { x: 156, y: 290, ad: '7. Dozimetre rozeti', metin: 'Önerilen en yüksek mesleki tüm vücut maruziyeti 5 rem/yıldır ve bir maruziyet rozetiyle izlenir. [[K7 s. 2368]]' },
      { x: 808, y: 255, ad: '8. Anestezi iş istasyonu (uzaklık)', metin: 'Kaynaktan uzaklaşmak en etkili yöntemlerden biridir; ters kare yasasına göre 4 m’de maruziyet 1 m’dekinin 1/16’sıdır. [[K7 s. 2367]]' }
    ] }]
  });

  VIZ.kl27d_scavenging = (el) => SEKIL.cizim(el, {
    baslik: 'Anestezi cihazında atık gaz uzaklaştırma (scavenging) ve oda havalandırması',
    giris: 'Eser gaz düzeyini düşük tutmak etkin atık gaz toplama ekipmanına, yeterli ameliyathane havalandırmasına ve özenli anestezi tekniğine bağlıdır; şekil bu düzeneği şematik gösterir. [[K7 s. 2364]]',
    gorunumler: [{ ad: 'Cihaz ve atık gaz hattı', resim: 'img/klinik/27d-atik-gaz.webp', en: 1024, boy: 683, noktalar: [
      { x: 388, y: 305, ad: '1. APL valfi', metin: 'Solunum devresindeki fazla gaz ayarlanabilir basınç sınırlama (APL) valfinden atık gaz hattına yönlenir. [[K7 s. 2364]]' },
      { x: 510, y: 326, ad: '2. Transfer hortumu', metin: 'Atık gazı cihazdan scavenging arayüzüne taşıyan hortumdur; etkin toplama ekipmanı eser gaz düzeyini düşük tutar. [[K7 s. 2364]]' },
      { x: 644, y: 385, ad: '3. Atık gaz arayüzü', metin: 'Atık gaz, transfer hortumundan arayüze ve oradan vakuma geçer; etkin toplama eser gaz düzeyini OSHA sınırlarına yaklaştırır. [[K7 s. 2364]]' },
      { x: 896, y: 315, ad: '4. Duvar vakum çıkışı', metin: 'Atık gaz sistemi duvar vakumuna bağlanır; vakum çalışmazsa eser gaz düzeyi 3000 ppm N₂O ve 50 ppm volatile çıkabilir. [[K7 s. 2364]]' },
      { x: 390, y: 488, ad: '5. Rezervuar torba', metin: 'Solunum devresinin balonudur; fazla gaz APL valfinden atık gaz hattına çıkar. [[K7 s. 2364]]' },
      { x: 556, y: 222, ad: '6. Vaporizatör', metin: 'Volatil ajanın kaynağıdır; atık gaz toplanmazsa volatil düzeyi 50 ppm’e çıkabilir (OSHA 0,5 ppm; koku eşiği 30 ppm). [[K7 s. 2364]]' },
      { x: 495, y: 58, ad: '7. Tavan besleme difüzörü', metin: 'Yeterli ameliyathane havalandırması, eser gaz düzeyini düşük tutmanın üç koşulundan biridir. [[K7 s. 2364]]' },
      { x: 888, y: 520, ad: '8. Alt duvar egzoz ızgarası', metin: 'Oda havalandırmasının egzoz ağzıdır; eser gazın uzaklaştırılmasına katkıda bulunur. [[K7 s. 2364]]' }
    ] }]
  });

  VIZ.kl27d_igne = (el) => SEKIL.cizim(el, {
    baslik: 'İğne batması yaralanmasında içi boş ve dolu iğne kesiti farkı',
    giris: 'İçi boş (hipodermik) iğneler, olası daha büyük inokülum nedeniyle dolu (cerrahi) iğnelerden daha büyük risk taşır. [[K7 s. 2365]]',
    gorunumler: [{ ad: 'İğne ve kesit karşılaştırması', resim: 'img/klinik/27d-igne.webp', en: 1024, boy: 683, noktalar: [
      { x: 398, y: 374, ad: '1. Eğimli uç (bevel)', metin: 'İçi boş (hipodermik) iğnenin ucudur; lümen kan taşıyabildiğinden olası inokülum dolu iğneden büyüktür. [[K7 s. 2365]]' },
      { x: 434, y: 388, ad: '2. Kanlı lümen', metin: 'İçi boş iğne, olası daha büyük inokülum nedeniyle dolu (cerrahi) iğneden daha büyük risk taşır. [[K7 s. 2365]]' },
      { x: 138, y: 254, ad: '3. İğne göbeği (hub)', metin: 'İçi boş iğnenin arka ucudur; eldiven ve iğnesiz ya da korumalı iğne sistemleri bazı (hepsi değil) yaralanmaları azaltır. [[K7 s. 2365]]' },
      { x: 680, y: 376, ad: '4. Dolu kıvrık sütür iğnesi', metin: 'Dolu (cerrahi) iğnenin olası inokülumu daha küçüktür; batma sonrası ilk iş yarayı temizlemek ve kurumdaki yetkiliyi bilgilendirmektir. [[K7 s. 2365]]' },
      { x: 842, y: 224, ad: '5. İplik bağlantısı', metin: 'Dolu cerrahi iğnenin ipliğe bağlandığı ucu. [[K7 s. 2365]]' },
      { x: 265, y: 515, ad: '6. İçi boş iğne kesiti', metin: 'Lümen kan taşıyabilir; bu yüzden olası inokülum daha büyüktür. [[K7 s. 2365]]' },
      { x: 745, y: 515, ad: '7. Dolu sütür iğnesi kesiti', metin: 'Dolu kesitte lümen yoktur; olası inokülum içi boş iğneden küçüktür. [[K7 s. 2365]]' }
    ] }]
  });
})();
