(function () {
  'use strict';
  const VIZ = window.VIZ;
  const O = () => window.KL07B_OKUMA || KL07B_OKUMA;
  const f = (v) => Math.round(v * 10) / 10;
  const sm = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const rnd = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const ORTA = { a: 'middle' };

  /* ---------- ortak çizim yardımcıları ---------- */
  function P(S, d, o = {}) {
    return `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 2};stroke-linejoin:round;stroke-linecap:round${o.op != null ? ';opacity:' + f(o.op) : ''}${o.kesik ? ';stroke-dasharray:' + o.kesik : ''}"/>`;
  }
  /* Catmull-Rom → Bezier: nokta dizisinden yumuşak kontur */
  function egri(pts, kapali) {
    const n = pts.length;
    const g = (i) => pts[kapali ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    const son = kapali ? n : n - 1;
    for (let i = 0; i < son; i++) {
      const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
      d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
    }
    return d + (kapali ? 'Z' : '');
  }
  /* iki kenarlı damar: koyu duvar + açık lümen */
  const damar = (S, pts, w, renk = 'crit', op) => {
    const d = egri(pts);
    return P(S, d, { renk, w, op }) + P(S, d, { renk: renk + '-soft', w: Math.max(1.5, w - 4), op });
  };
  const harita = (ox, oy, k) => ({ x: (v) => ox + v * k, y: (v) => oy + v * k, p: (a) => a.map((q) => [ox + q[0] * k, oy + q[1] * k]), k });
  const elips = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.5}${o.op != null ? ';opacity:' + f(o.op) : ''}"${o.r ? ` transform="rotate(${o.r} ${f(cx)} ${f(cy)})"` : ''}/>`;
  const nokta = (S, x, y, r, renk, op = 1) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" style="fill:${S.renk(renk)};opacity:${f(op)}"/>`;
  const dikd = (S, x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0, w))}" height="${f(Math.max(0, h))}" rx="${o.r ?? 4}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.5}${o.op != null ? ';opacity:' + f(o.op) : ''}"/>`;
  /* yatay gösterge çubuğu */
  function cubuk(S, x, y, w, deger, renk, ad, sag) {
    return S.t(x, y, ad, { c: 'k b' }) + dikd(S, x, y + 7, w, 10, { r: 5, dolgu: 'line', op: 0.45 })
      + dikd(S, x, y + 7, Math.max(5, w * cl(deger, 0, 1)), 10, { r: 5, dolgu: renk }) + (sag ? S.t(x + w, y, sag, { a: 'end', c: 'k m' }) : '');
  }
  /* küçük durum hapı */
  const hap = (S, x, y, w, ad, acik, renk) => S.kutu(x, y, w, 24, { r: 12, dolgu: acik ? renk + '-soft' : 'paper', renk: acik ? renk : 'line', w: acik ? 2 : 1.2, yazi: ad, yc: acik ? 'k b' : 'k m', lh: 15 });
  /* EEG izi: A genlik (px), fr frekans, patlama: etkinlik oranı (null = sürekli), saf: tek frekans */
  function eegIz(x0, yc, w, t, A, fr, patlama, tohum = 0, saf = false) {
    const pts = [], N = Math.round(w / 1.6);
    for (let i = 0; i <= N; i++) {
      const u = i / N, s = u * 6 + t * 0.9;
      let zarf = 1;
      if (patlama != null) { const ph = (s * 0.42 + tohum * 0.13) % 1; zarf = ph < patlama ? Math.sin(Math.PI * ph / patlama) : 0.03; }
      const y = saf ? Math.sin(s * fr * 6.283 + tohum) * 1.1
        : Math.sin(s * fr * 6.283 + tohum) + 0.45 * Math.sin(s * fr * 2.7 * 6.283 + 1.3 + tohum) + 0.22 * Math.sin(s * fr * 5.3 * 6.283 + 0.4);
      pts.push([x0 + u * w, yc - A * zarf * y]);
    }
    return pts;
  }

  /* ======================= 1) İskemik nöron ======================= */
  const HUCRE = [ [60, 112], [140, 96], [190, 93], [240, 96], [322, 112], [356, 170], [342, 240], [282, 282], [190, 292], [98, 282], [38, 240], [26, 170] ];
  function hucreDurum(p, t) {
    if (p.evre === 'r') return { atp: 0.55, na: 0.75, k: 0.4, ca: 0.85, glu: 0.3, enz: 1, faz: 3, rep: sm(t / 4) };
    const a = p.akim;
    if (a >= 15) return { atp: 1, na: 0.2, k: 0.85, ca: 0.08, glu: 0, enz: 0, faz: -1, rep: 0 };
    if (a >= 10) return { atp: 0.7, na: 0.3, k: 0.75, ca: 0.15, glu: 0, enz: 0, faz: -2, rep: 0 };
    const u = Math.min(1, t / 11);
    return {
      atp: 1 - 0.85 * sm(u / 0.3), na: 0.22 + 0.68 * sm((u - 0.15) / 0.4), k: 0.85 - 0.6 * sm((u - 0.15) / 0.4),
      ca: 0.08 + 0.45 * sm((u - 0.3) / 0.3) + 0.45 * sm((u - 0.62) / 0.25), glu: sm((u - 0.5) / 0.15), enz: sm((u - 0.8) / 0.12),
      faz: u < 0.33 ? 0 : u < 0.62 ? 1 : 2, rep: 0
    };
  }
  function hucreCiz(S, t, p) {
    const D = hucreDurum(p, t), dar = S.dar;
    const m = dar ? harita(13, 4, 0.88) : harita(8, 8, 1), X = m.x, Y = m.y, k = m.k;
    const akim = p.evre === 'r' ? 30 : p.akim;
    let s = '';
    /* kapiller */
    const ky1 = Y(298), ky2 = Y(316), kyo = (ky1 + ky2) / 2;
    s += dikd(S, X(0), ky1, 380 * k, ky2 - ky1, { r: 9 * k, dolgu: 'crit-soft', renk: 'crit', w: 2 });
    if (akim > 0) s += S.akis([ [X(6), kyo], [X(374), kyo] ], t, { renk: 'crit', n: Math.max(1, Math.round(akim / 4)), hiz: 0.03 + akim / 220, r: 3.4 * k + 1 });
    /* presinaptik uç ve veziküller */
    const pre = `M${f(X(168))} ${f(Y(0))}C${f(X(168))} ${f(Y(22))} ${f(X(138))} ${f(Y(26))} ${f(X(138))} ${f(Y(50))}C${f(X(138))} ${f(Y(80))} ${f(X(242))} ${f(Y(80))} ${f(X(242))} ${f(Y(50))}C${f(X(242))} ${f(Y(26))} ${f(X(212))} ${f(Y(22))} ${f(X(212))} ${f(Y(0))}`;
    s += P(S, pre, { dolgu: 'basic-soft', renk: 'basic', w: 2.2 });
    [ [164, 46], [190, 58], [216, 46], [177, 32], [203, 32] ].forEach((v) => { s += `<circle cx="${f(X(v[0]))}" cy="${f(Y(v[1]))}" r="${f(7 * k)}" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.2"/>`; });
    if (D.glu > 0) for (let i = 0; i < 7; i++) { const u = (t * 0.55 + i / 7) % 1; s += nokta(S, X(166 + rnd(i) * 48), Y(74 + u * 22), 2.8 * k + 0.6, 'warn', D.glu); }
    /* hücre gövdesi (reperfüzyonda ödemle büyür) */
    const sis = 1 + 0.05 * D.rep;
    const hp = HUCRE.map((q) => [190 + (q[0] - 190) * sis, 192 + (q[1] - 192) * sis]);
    const hd = egri(m.p(hp), true);
    if (D.rep) s += P(S, egri(m.p(hp.map((q) => [190 + (q[0] - 190) * 1.07, 192 + (q[1] - 192) * 1.07])), true), { renk: 'warn', w: 2, kesik: '5 5', op: D.rep });
    s += P(S, hd, { dolgu: 'paper', renk: 'basic', w: 4 }) + P(S, hd, { dolgu: 'crit-soft', op: D.ca * 0.75 });
    if (D.enz > 0) s += P(S, hd, { renk: 'paper', w: 5, kesik: '3 10', op: D.enz });
    s += elips(S, X(200), Y(186), 30 * k, 22 * k, { dolgu: 'basic-soft', renk: 'basic', op: 0.55 });
    /* mitokondri (ATP kaynağı) */
    s += elips(S, X(110), Y(236), 38 * k, 16 * k, { dolgu: 'ok-soft', renk: 'ok', w: 2, op: 0.35 + 0.65 * D.atp });
    s += P(S, S.d(m.p([ [80, 236], [88, 226], [96, 246], [104, 226], [112, 246], [120, 226], [128, 246], [136, 228] ])), { renk: 'ok', w: 1.4, op: 0.35 + 0.65 * D.atp });
    s += S.rozet(X(110), Y(212), 'ATP', { dolgu: D.atp > 0.5 ? 'ok-soft' : 'crit-soft', renk: D.atp > 0.5 ? 'ok' : 'crit', w: 44 });
    /* endoplazmik depo */
    [0, 1, 2].forEach((i) => { s += P(S, egri(m.p([ [244, 222 + i * 10], [262, 216 + i * 10], [282, 224 + i * 10], [302, 216 + i * 10], [318, 222 + i * 10] ])), { renk: 'clin', w: 5 - i, op: 0.55 }); });
    /* iyonlar */
    const iyon = (n, tohum, renk) => {
      let o = '';
      for (let i = 0; i < n; i++) {
        const a = rnd(tohum + i) * Math.PI * 2, rr = Math.sqrt(rnd(tohum + i + 50));
        o += nokta(S, X(190 + Math.cos(a) * rr * 116 + Math.sin(t * 1.1 + i) * 3), Y(178 + Math.sin(a) * rr * 58 + Math.cos(t * 0.9 + i) * 3), 3.4 * k + 0.6, renk, 0.9);
      }
      return o;
    };
    s += iyon(Math.round(2 + 10 * D.na), 10, 'accent') + iyon(Math.round(2 + 10 * D.k), 30, 'basic') + iyon(Math.round(1 + 12 * D.ca), 70, 'crit');
    /* NMDA reseptörü */
    const ac = D.glu * 4;
    s += dikd(S, X(176 - ac), Y(82), 10 * k, 24 * k, { r: 4 * k, dolgu: 'clin-soft', renk: 'clin', w: 1.8 }) + dikd(S, X(194 + ac), Y(82), 10 * k, 24 * k, { r: 4 * k, dolgu: 'clin-soft', renk: 'clin', w: 1.8 });
    if (D.glu > 0.3) s += S.akis([ [X(190), Y(78)], [X(190), Y(132)] ], t, { renk: 'crit', n: 3, hiz: 0.8, r: 3.2 * k + 0.8 });
    /* pompalar */
    const pompa = (cx, renk, calisir) => dikd(S, X(cx - 10), Y(150), 20 * k, 40 * k, { r: 9 * k, dolgu: calisir ? renk + '-soft' : 'paper', renk: calisir ? renk : 'muted', w: 2.2 })
      + (calisir ? '' : S.cizgi([ [X(cx - 12), Y(152)], [X(cx + 12), Y(188)] ], { renk: 'crit', w: 2.4 }) + S.cizgi([ [X(cx + 12), Y(152)], [X(cx - 12), Y(188)] ], { renk: 'crit', w: 2.4 }));
    const calis = D.atp > 0.5;
    s += pompa(30, 'ok', calis) + pompa(354, 'clin', calis);
    if (calis) {
      s += S.akis([ [X(58), Y(160)], [X(2), Y(160)] ], t, { renk: 'accent', n: 2, hiz: 0.5, r: 3 * k + 0.6 })
        + S.akis([ [X(2), Y(182)], [X(58), Y(182)] ], t, { renk: 'basic', n: 2, hiz: 0.5, r: 3 * k + 0.6 })
        + S.akis([ [X(326), Y(170)], [X(378), Y(170)] ], t, { renk: 'crit', n: 2, hiz: 0.45, r: 3 * k + 0.6 })
        + S.akis([ [X(300), Y(178)], [X(282), Y(222)] ], t, { renk: 'crit', n: 2, hiz: 0.45, r: 3 * k + 0.6 });
    }
    /* reperfüzyon radikalleri */
    if (D.rep) for (let i = 0; i < 8; i++) {
      const u = (t * 0.35 + i / 8) % 1, x = X(60 + rnd(i + 90) * 260), y = Y(300 - u * 150);
      s += `<path d="M${f(x - 5)} ${f(y)}L${f(x + 5)} ${f(y)}M${f(x)} ${f(y - 5)}L${f(x)} ${f(y + 5)}M${f(x - 3.5)} ${f(y - 3.5)}L${f(x + 3.5)} ${f(y + 3.5)}M${f(x + 3.5)} ${f(y - 3.5)}L${f(x - 3.5)} ${f(y + 3.5)}" style="stroke:${S.renk('warn')};stroke-width:2;opacity:${f(D.rep)}"/>`;
    }
    /* etiketler */
    s += S.t(X(250), Y(26), 'Presynaptic terminal', { c: 'k' }) + S.t(X(206), Y(124), 'NMDA', { c: 'k b', renk: 'clin' })
      + S.t(X(46), Y(140), dar ? 'Na⁺/K⁺' : 'Na⁺/K⁺ pump', { c: 'k' }) + S.t(X(338), Y(140), dar ? 'Ca²⁺' : 'Ca²⁺ pump', { a: 'end', c: 'k' })
      + S.t(X(281), Y(276), 'Ca²⁺ store', { ...ORTA, c: 'k m' });
    /* gösterge paneli */
    const px = dar ? 16 : 408, pw = dar ? 328 : 180, py = dar ? Y(320) + 22 : 22;
    const durum = p.evre === 'r' ? ['Flow restored', 'warn'] : p.akim >= 15 ? ['Flow adequate', 'ok'] : p.akim >= 10 ? ['Penumbra: <15', 'warn'] : ['Pump failure: <10', 'crit'];
    s += S.t(px, py, p.evre === 'r' ? 'Capillary flow: restored' : `Capillary flow: ${p.akim} mL/100 g/min`, { c: 'k b' }) + hap(S, px, py + 8, pw, durum[0], true, durum[1]);
    const satirlar = [ ['ATP', D.atp, 'ok'], ['Intracellular Na⁺', D.na, 'accent'], ['Intracellular K⁺', D.k, 'basic'], ['Intracellular Ca²⁺', D.ca, 'crit'] ];
    satirlar.forEach((r, i) => { s += cubuk(S, px, py + 56 + i * 30, pw, r[1], r[2], r[0]); });
    const fazlar = ['Energy deficit', 'Ion · Ca²⁺', 'Glutamate · enzyme', 'Reperfusion'], fy = py + 56 + 4 * 30 + 4;
    fazlar.forEach((ad, i) => {
      const x = dar ? px + (i % 2) * (pw / 2 + 4) : px, y = dar ? fy + Math.floor(i / 2) * 28 : fy + i * 28, w = dar ? pw / 2 - 4 : pw;
      s += hap(S, x, y, w, ad, D.faz === i, i === 3 ? 'warn' : 'crit');
    });
    return s;
  }
  VIZ.kl07b_hucre = (el) => SEKIL.sahne(el, {
    vb: [600, 345], vbDar: [360, 545], hareket: true, sure: 14, baslik: 'From energy deficit to structural damage in the ischaemic neurone',
    secenek: { id: 'evre', ad: 'Stage', liste: [{ d: 'i', ad: 'As flow falls' }, { d: 'r', ad: 'Reperfusion' }] },
    param: [{ id: 'akim', ad: 'Cerebral blood flow', min: 0, max: 40, adim: 1, deger: 30, birim: 'mL/100 g/min' }],
    ciz: hucreCiz,
    metin: (p, t) => {
      if (p.evre === 'r') return O().hucre[3];
      if (p.akim >= 15) return 'Reduce flow with the slider. In the penumbra flow is below 15 mL/100 g/min; below 10 mL/100 g/min the ion pumps cannot keep the cell alive. [[K7 s. 1095–1096]]';
      if (p.akim >= 10) return O().koruma[0];
      return O().hucre[Math.max(0, hucreDurum(p, t).faz)];
    }
  });

  /* ======================= 2) Fokal / global iskemi: aksiyel beyin kesiti ======================= */
  const BEYIN = [ [130, 6], [178, 14], [222, 44], [246, 100], [252, 160], [244, 222], [218, 272], [176, 296], [130, 300], [84, 296], [42, 272], [16, 222], [8, 160], [14, 100], [38, 44], [82, 14] ];
  const blob = (cx, cy, r, tohum) => Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2, rr = r * (0.82 + 0.3 * rnd(tohum + i)); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 1.15]; });
  function korumaCiz(S, t, p) {
    const dar = S.dar, m = dar ? harita(58, 8, 0.94) : harita(24, 12, 1), X = m.x, Y = m.y, k = m.k;
    const mod = p.tip, don = mod === 'a' ? sm(t / 5) : 0;
    const bd = egri(m.p(BEYIN), true);
    let s = `<defs><clipPath id="kl07b-beyin-kirp"><path d="${bd}"/></clipPath></defs>`;
    s += P(S, bd, { dolgu: 'paper', renk: 'ink', w: 2.4 });
    s += `<g clip-path="url(#kl07b-beyin-kirp)">`;
    if (mod === 'g') {
      s += P(S, bd, { dolgu: 'crit-soft', op: 0.55 + 0.15 * Math.sin(t * 2) });
    } else {
      s += P(S, egri(m.p(blob(66, 158, 56, 3)), true), { dolgu: don ? 'ok-soft' : 'warn-soft', renk: don ? 'ok' : 'warn', w: 1.5, kesik: '5 4', op: 0.9 });
      if (don < 1) s += P(S, egri(m.p(blob(66, 158, 56, 3)), true), { dolgu: 'warn-soft', op: (1 - don) * 0.9 });
      s += P(S, egri(m.p(blob(56, 160, 27, 9)), true), { dolgu: 'crit-soft', renk: 'crit', w: 1.6 });
    }
    s += '</g>';
    /* sulkuslar, fissür, ventriküller */
    BEYIN.forEach((q, i) => {
      if (i === 0 || i === 8) return;
      const cx = 130, cy = 153, a = [cx + (q[0] - cx) * 0.94, cy + (q[1] - cy) * 0.94], b = [cx + (q[0] - cx) * 0.8, cy + (q[1] - cy) * 0.8];
      const nx = -(b[1] - a[1]) * 0.35, ny = (b[0] - a[0]) * 0.35;
      s += P(S, egri(m.p([a, [(a[0] + b[0]) / 2 + nx, (a[1] + b[1]) / 2 + ny], b])), { renk: 'muted', w: 1.3, op: 0.55 });
    });
    s += S.cizgi(m.p([ [130, 6], [130, 70] ]), { renk: 'muted', w: 1.6 }) + S.cizgi(m.p([ [130, 236], [130, 300] ]), { renk: 'muted', w: 1.6 });
    const vent = [ [120, 92], [104, 116], [98, 156], [104, 196], [120, 214] ];
    s += P(S, egri(m.p(vent)), { renk: 'muted', w: 5 * k, op: 0.3 }) + P(S, egri(m.p(vent.map((q) => [260 - q[0], q[1]]))), { renk: 'muted', w: 5 * k, op: 0.3 });
    /* MCA ve dalları */
    const mca = [ [124, 152], [100, 148], [74, 144], [50, 150], [30, 156] ], d1 = [ [74, 144], [56, 124], [36, 112] ], d2 = [ [74, 144], [60, 170], [40, 190] ];
    const akYok = mod === 'g';
    [mca, d1, d2].forEach((v) => { s += damar(S, m.p(v), 7 * k + 1.5, 'crit', akYok ? 0.45 : 1); });
    s += damar(S, m.p([ [124, 152], [130, 152], [136, 152] ]), 7 * k + 1.5, 'crit', akYok ? 0.45 : 1);
    if (mod === 't') {
      s += elips(S, X(98), Y(148), 8 * k, 5 * k, { dolgu: 'ink', renk: 'ink', op: 0.85 });
      s += S.akis(m.p([ [134, 152], [104, 148] ]), t, { renk: 'crit', n: 2, hiz: 0.4, r: 2.6 * k + 0.6 });
    } else if (mod === 'a') {
      s += S.cizgi(m.p([ [88, 143], [92, 152], [96, 143], [100, 152], [104, 143], [108, 152] ]), { renk: 'muted', w: 1.4 });
      [mca, d1, d2].forEach((v, i) => { s += S.akis(m.p(i ? v : [ [134, 152], ...v ]), t, { renk: 'crit', n: 3, hiz: 0.35, r: 2.6 * k + 0.6 }); });
    }
    /* panel */
    const px = dar ? 18 : 318, pw = dar ? 324 : 262, py = dar ? Y(300) + 26 : 34;
    s += S.t(px, py, 'Regional flow (mL/100 g/min)', { c: 'k b' });
    const sx = (v) => px + v / 30 * pw, by = py + 44;
    s += dikd(S, sx(0), by, sx(10) - sx(0), 16, { r: 0, dolgu: 'crit-soft' }) + dikd(S, sx(10), by, sx(15) - sx(10), 16, { r: 0, dolgu: 'warn-soft' }) + dikd(S, sx(15), by, sx(30) - sx(15), 16, { r: 0, dolgu: 'ok-soft' });
    s += S.ok([ [sx(0), by + 22], [sx(30), by + 22] ], { renk: 'muted', w: 1.4 });
    [0, 10, 15].forEach((v) => { s += S.cizgi([ [sx(v), by], [sx(v), by + 26] ], { renk: 'ink', w: 1.2 }) + S.t(sx(v), by + 42, String(v), { ...ORTA, c: 'k' }); });
    s += S.t(sx(30), by + 42, 'higher', { a: 'end', c: 'k m' });
    const isaret = (v, ad, renk, sira) => { const x = sx(v); return `<path d="M${f(x)} ${f(by - 2)}l-6 -9h12z" style="fill:${S.renk(renk)}"/>` + S.t(x, by - 14 - sira * 0, ad, { ...ORTA, c: 'k b', renk }); };
    const iy = by + 64;
    if (mod === 'g') {
      s += isaret(3, 'whole brain', 'crit', 0);
      s += dikd(S, px, iy, pw, 64, { r: 10, dolgu: 'paper', renk: 'line' }) + S.t(px + 12, iy + 22, 'Circulatory arrest', { c: 'k b' }) + S.t(px + 12, iy + 50, 'or severe hypoxia', { c: 'k b' });
      const ex = px + pw * 0.58, ew = pw * 0.38;
      s += S.cizgi([ [ex, iy + 20], [ex + ew, iy + 20] ], { renk: 'crit', w: 2 }) + S.t(ex + ew, iy + 54, 'SpO₂ ↓', { a: 'end', c: 'b', renk: 'crit' });
    } else {
      s += isaret(5, 'focus', 'crit', 0) + isaret(12 + 13 * don, don > 0.5 ? 'recovers' : 'penumbra', don > 0.5 ? 'ok' : 'warn', 0);
      const lj = [ ['crit', 'Severely damaged core'], [don > 0.5 ? 'ok' : 'warn', don > 0.5 ? 'Recovering penumbra' : 'Penumbra: viable, function impaired'] ];
      lj.forEach((l, i) => { s += dikd(S, px, iy + i * 28, 18, 18, { r: 4, dolgu: l[0] + '-soft', renk: l[0] }) + S.t(px + 26, iy + 14 + i * 28, l[1], { c: 'k' }); });
      s += S.t(px, iy + 76, mod === 't' ? 'Thrombus in MCA: flow stops' : 'Vessel reopened and stented: flow returns', { c: 'k b', renk: mod === 't' ? 'crit' : 'ok' });
    }
    return s;
  }
  VIZ.kl07b_koruma = (el) => SEKIL.sahne(el, {
    vb: [600, 325], vbDar: [360, 520], hareket: true, sure: 9, baslik: 'Focal and global ischaemia: core, penumbra and flow thresholds',
    secenek: { id: 'tip', ad: 'Ischaemia', liste: [{ d: 't', ad: 'Focal: vessel occluded' }, { d: 'a', ad: 'Focal: flow restored' }, { d: 'g', ad: 'Global' }] },
    ciz: korumaCiz,
    metin: (p) => p.tip === 'g' ? O().koruma[1]
      : p.tip === 'a' ? 'An occluded vessel can sometimes be reopened and stented. [[K7 s. 1096]] If further damage is limited and normal flow returns quickly, the penumbra can recover completely; the severely damaged core remains. [[K7 s. 1096]]'
      : O().koruma[0]
  });

  VIZ.kl07b_koruma_res = (el) => SEKIL.cizim(el, {
    baslik: 'Infarct core and penumbra in focal cerebral ischaemia',
    giris: 'Mark the severely damaged core and the salvageable penumbra after MCA occlusion. [[K7 s. 1096]]',
    gorunumler: [{
      ad: 'Axial brain section',
      resim: '../img/klinik/07b-beyin-penumbra.webp',
      en: 1024, boy: 1372,
      noktalar: [
        { x: 745, y: 645, ad: 'Severely damaged core', metin: 'When blood flow falls below 10 mL/100 g/min the ion pumps fail and irreversible infarction develops. [[K7 s. 1095–1096]]' },
        { x: 740, y: 815, ad: 'Penumbra', metin: 'In this peripheral zone, where flow is below 15 mL/100 g/min, function is lost but the tissue is still viable and can be protected. [[K7 s. 1096]]' },
        { x: 858, y: 572, ad: 'Middle cerebral artery with thrombus', metin: 'If the occluded vessel is reopened and flow quickly returns to normal, the penumbra can recover completely. [[K7 s. 1096]]' },
        { x: 265, y: 695, ad: 'Intact contralateral hemisphere', metin: 'In focal ischaemia the contralateral hemisphere is spared, whereas in global ischaemia the whole brain is affected. [[K7 s. 1096]]' }
      ]
    }]
  });

  /* ======================= 3) Hipotermi ve anestezik: enerji bileşenleri ======================= */
  const ELEK = 0.6, BAZ = 0.4, SESSIZ = 60;
  const elek = (ajan, d) => ELEK * Math.max(ajan === 'd' ? 0.22 : 0, 1 - d / SESSIZ);
  const bazal = (ajan, d) => ajan === 'h' ? BAZ * (1 - 0.55 * d / 100) : BAZ;
  function enerjiEeg(ajan, d) {
    if (d < 35) return { A: 10 + 12 * d / 35, fr: 3 - 1.8 * d / 35, pt: null };
    if (d < SESSIZ || ajan === 'd') return { A: 22, fr: 1.4, pt: ajan === 'd' && d >= SESSIZ ? 0.18 : 0.55 - 0.4 * (d - 35) / 25 };
    return { A: 0.8, fr: 3, pt: null };
  }
  function enerjiCiz(S, t, p) {
    const dar = S.dar, aj = p.ajan, d = p.derin;
    let s = '';
    /* EEG şeridi */
    const ex = 16, ey = 14, ew = dar ? 328 : 318, eh = 92;
    s += dikd(S, ex, ey, ew, eh, { r: 10, dolgu: 'paper', renk: 'line' });
    for (let i = 1; i < 6; i++) s += S.cizgi([ [ex + ew * i / 6, ey + 6], [ex + ew * i / 6, ey + eh - 6] ], { renk: 'line', w: 1 });
    const E = enerjiEeg(aj, d);
    s += S.cizgi(eegIz(ex + 8, ey + eh / 2 + 6, ew - 16, t, E.A, E.fr, E.pt, 2), { renk: 'clin', w: 1.8 });
    const durumAd = d >= SESSIZ ? (aj === 'd' ? 'Burst suppression' : 'Electrical silence') : d >= 35 ? 'Burst suppression' : 'Depression';
    s += S.t(ex + 10, ey + 20, 'EEG', { c: 'k b' }) + S.t(ex + ew - 10, ey + 20, durumAd, { a: 'end', c: 'k b', renk: d >= SESSIZ && aj !== 'd' ? 'crit' : 'warn' });
    /* yığılmış enerji sütunu */
    const cx = dar ? 92 : 384, cw = dar ? 92 : 96, cb = dar ? 340 : 296, ch = dar ? 196 : 250;
    const B = bazal(aj, d), El = elek(aj, d), hB = ch * B, hE = ch * El;
    s += dikd(S, cx, cb - ch, cw, ch, { r: 6, renk: 'muted', w: 1.4, op: 0.8 }) + S.t(cx + cw / 2, cb - ch - 8, 'Baseline', { ...ORTA, c: 'k m' });
    s += dikd(S, cx, cb - hB, cw, hB, { r: 6, dolgu: 'basic-soft', renk: 'basic', w: 2 });
    if (hE > 1) s += dikd(S, cx, cb - hB - hE, cw, hE, { r: 6, dolgu: 'clin-soft', renk: 'clin', w: 2 });
    const lx = cx + cw + 10;
    s += S.cizgi([ [lx, cb - 2], [lx + 6, cb - 2], [lx + 6, cb - hB + 2], [lx, cb - hB + 2] ], { renk: 'basic', w: 1.6 }) + S.t(lx + 12, cb - hB / 2 + 5, 'Basal', { c: 'b', renk: 'basic' });
    s += S.cizgi([ [lx, cb - hB - 2], [lx + 6, cb - hB - 2], [lx + 6, cb - hB - Math.max(hE, 4) + 2], [lx, cb - hB - Math.max(hE, 4) + 2] ], { renk: 'clin', w: 1.6 })
      + S.t(lx + 12, cb - hB - Math.max(hE, 12) / 2 + 5, hE > 1 ? 'Electrical' : 'Electrical: 0', { c: 'b', renk: 'clin' });
    s += S.t(cx + cw / 2, cb + 22, 'Energy requirement', { ...ORTA, c: 'k' });
    /* toplam gereksinim — derinlik eğrisi */
    const gx = dar ? 58 : 66, gy = dar ? 384 : 132, gw = dar ? 284 : 268, gh = dar ? 130 : 140;
    const GX = (v) => gx + v / 100 * gw, GY = (v) => gy + gh - v * gh;
    s += `<path d="M${gx} ${gy}V${gy + gh}H${gx + gw}" class="sk-eksen"/>`;
    s += S.t(gx + gw / 2, gy + gh + 22, 'Dose / depth of cooling →', { ...ORTA, c: 'k' }) + S.t(gx - 10, gy + gh / 2, 'Total', { a: 'middle', c: 'k', r: -90 });
    s += S.cizgi([ [GX(SESSIZ), gy], [GX(SESSIZ), gy + gh] ], { renk: 'muted', w: 1.3, kesik: true }) + S.t(GX(SESSIZ) + 5, gy + 14, 'EEG silent', { c: 'k m' });
    const seri = [ ['a', 'basic'], ['d', 'warn'], ['h', 'ok'] ];
    seri.forEach(([z, r]) => {
      const pts = []; for (let v = 0; v <= 100; v += 2) pts.push([GX(v), GY(bazal(z, v) + elek(z, v))]);
      s += S.cizgi(pts, { renk: r, w: z === aj ? 3.2 : 1.6, soluk: z !== aj });
    });
    s += S.cizgi([ [gx, GY(BAZ)], [gx + gw, GY(BAZ)] ], { renk: 'basic', w: 1, kesik: true }) + S.t(gx + 4, GY(BAZ) + 16, 'basal level', { c: 'k m' });
    s += S.daire(GX(d), GY(B + El), 6, { dolgu: aj === 'h' ? 'ok' : aj === 'd' ? 'warn' : 'basic', renk: 'paper', w: 2 });
    return s;
  }
  VIZ.kl07b_enerji = (el) => SEKIL.sahne(el, {
    vb: [600, 330], vbDar: [360, 545], hareket: true, sure: 60, baslik: 'Electrical and basal energy requirement',
    secenek: { id: 'ajan', ad: 'Method', liste: [{ d: 'a', ad: 'Barbiturate · propofol · isoflurane' }, { d: 'd', ad: 'Desflurane · sevoflurane' }, { d: 'h', ad: 'Hypothermia' }] },
    param: [{ id: 'derin', ad: 'Dose / depth of cooling', min: 0, max: 100, adim: 5, deger: 30, birim: '%' }],
    ciz: enerjiCiz,
    metin: (p) => p.ajan === 'h' ? O().enerji[0]
      : p.ajan === 'd' ? 'Desflurane and sevoflurane can produce burst suppression but cannot produce complete electrical silence. They also do not change the basal energy requirement. [[K7 s. 1097]]'
      : O().enerji[1] + ' Except for barbiturates, the effect of these agents is not uniform across different regions of the brain. [[K7 s. 1097]]'
  });

  /* ======================= 4) EEG: ajan ve doz ======================= */
  const DURUM = [ ['Activation', 'accent'], ['Depression', 'basic'], ['Burst suppression', 'warn'], ['Electrical silence', 'crit'] ];
  function eegDurum(aj, d) {
    const dep = (a, b) => ({ durum: 1, A: 0.6 + 0.9 * (d - a) / (b - a), fr: 1.6 - 1.1 * (d - a) / (b - a) });
    if (aj === 'i' || aj === 'd' || aj === 'p') {
      const b1 = aj === 'p' ? 0.55 : 0.6, b2 = aj === 'p' ? 0.85 : 0.9;
      if (d < 0.15) return { durum: 0, A: 0.38, fr: 2.4 };
      if (d < b1) return dep(0.15, b1);
      if (d < b2 || aj === 'd') return { durum: 2, A: 1.4, fr: 0.9, pt: 0.5 - 0.38 * Math.min(1, (d - b1) / (1 - b1)) };
      return { durum: 3, A: 0.03, fr: 2 };
    }
    if (aj === 'o') return { durum: 1, A: 0.5 + 0.85 * d, fr: 1.55 - 1.15 * d };
    if (aj === 'n') return { durum: 0, A: 0.5 + 0.85 * d, fr: 1.8 + 0.9 * d, yuksek: true };
    return d < 0.5 ? { durum: 0, A: 1.25, fr: 0.85, saf: true, ket: 'teta' } : { durum: 0, A: 1.55, fr: 3.4, ket: 'gama' };
  }
  const EEG_AJAN = {
    i: 'Isoflurane at high dose (>1.2–1.5 MAC) can produce burst suppression, and at higher doses complete electrical silence. [[K7 s. 1097–1099]]',
    d: 'Desflurane and sevoflurane produce burst suppression at >1.2–1.5 MAC but do not produce complete electrical silence. [[K7 s. 1097–1099]]',
    p: 'Barbiturates, etomidate and propofol give a similar pattern; they are the main intravenous agents that can produce burst suppression and electrical silence at high dose. [[K7 s. 1100]]',
    o: 'Opioids cause only dose-dependent EEG depression. [[K7 s. 1100]]',
    n: 'Nitrous oxide increases both frequency and amplitude; this is a high-amplitude activation. [[K7 s. 1099]]',
    kt: 'The unusual activation with ketamine begins with rhythmic, high-amplitude theta activity. [[K7 s. 1100]]',
    kg: 'With ketamine, theta activity is followed by very high-amplitude gamma and low-amplitude beta activity. [[K7 s. 1100]]'
  };
  function eegCiz(S, t, p) {
    const dar = S.dar, aj = p.ajan, d = p.doz / 100, D = eegDurum(aj, d);
    let s = '';
    /* durum hapları */
    DURUM.forEach((r, i) => {
      const w = dar ? 160 : 136, x = dar ? 16 + (i % 2) * 168 : 16 + i * 144, y = dar ? 8 + Math.floor(i / 2) * 30 : 10;
      s += hap(S, x, y, w, r[0], D.durum === i, r[1]);
    });
    /* monitör */
    const my = dar ? 72 : 46, mh = 140, mx = 12, mw = S.w - 24, yc = my + mh / 2;
    s += dikd(S, mx, my, mw, mh, { r: 12, dolgu: 'paper', renk: 'line' });
    for (let i = 1; i < 8; i++) s += S.cizgi([ [mx + mw * i / 8, my + 8], [mx + mw * i / 8, my + mh - 8] ], { renk: 'line', w: 1 });
    s += S.cizgi([ [mx + 10, yc], [mx + mw - 10, yc] ], { renk: 'line', w: 1, kesik: true });
    const A = D.A * 36;
    s += S.cizgi(eegIz(mx + 12, yc, mw - 24, t, A, D.fr * 2.2, D.pt ?? null, 1, !!D.saf), { renk: 'clin', w: 1.9 });
    if (D.ket === 'gama') s += S.cizgi(eegIz(mx + 12, yc, mw - 24, t * 1.3, 6, 6.5, null, 3, true), { renk: 'clin', w: 1, soluk: true });
    s += S.cizgi(eegIz(mx + 12, my + mh - 18, 70, t, 0.45 * 36 * 0.25, 1.6 * 2.2, null, 5), { renk: 'muted', w: 1.2 }) + S.t(mx + 88, my + mh - 13, 'awake', { c: 'k m' });
    /* frekans ve voltaj göstergeleri (uyanık değere göre) */
    const gy = my + mh + 24, gw = dar ? S.w - 32 : (S.w - 48) / 2;
    const gosterge = (x, y, ad, v, taban) => {
      let o = cubuk(S, x, y, gw, v, 'clin', ad);
      const tx = x + gw * taban;
      return o + S.cizgi([ [tx, y + 3], [tx, y + 21] ], { renk: 'ink', w: 2 });
    };
    const frO = D.durum === 3 ? 0 : cl(D.fr / 4, 0, 1), vO = D.durum === 3 ? 0.02 : cl(D.A / 1.8, 0, 1);
    s += gosterge(16, gy, 'Dominant frequency', frO, 1.6 / 4) + gosterge(dar ? 16 : 32 + gw, dar ? gy + 36 : gy, 'Voltage (amplitude)', vO, 0.45 / 1.8);
    /* doz cetveli: ajana göre durum dizilimi */
    const ry = dar ? gy + 92 : gy + 54, rx = 16, rw = S.w - 32;
    let onceki = -1, bas = 0;
    for (let v = 0; v <= 100; v++) {
      const du = eegDurum(aj, v / 100).durum;
      if (du !== onceki || v === 100) { if (onceki >= 0) s += dikd(S, rx + rw * bas / 100, ry, rw * (v - bas) / 100 + (v === 100 ? 0 : 0.5), 12, { r: 0, dolgu: DURUM[onceki][1] + '-soft', renk: DURUM[onceki][1], w: 0.8 }); onceki = du; bas = v; }
    }
    const dx = rx + rw * d;
    s += `<path d="M${f(dx)} ${f(ry - 2)}l-7 -11h14z" style="fill:${S.renk('ink')}"/>`;
    const hacimsel = aj === 'i' || aj === 'd';
    if (hacimsel) {
      [0, 0.5, 1, 1.5, 2].forEach((mac) => { const x = rx + rw * mac / 2; s += S.cizgi([ [x, ry + 12], [x, ry + 18] ], { renk: 'ink', w: 1.2 }) + S.t(x, ry + 34, String(mac), { a: mac === 0 ? 'start' : mac === 2 ? 'end' : 'middle', c: 'k' }); });
      s += S.t(dx, ry - 18, `≈ ${(d * 2).toFixed(1)} MAC`, { a: d < 0.12 ? 'start' : d > 0.88 ? 'end' : 'middle', c: 'k b' });
    } else {
      s += S.t(rx, ry + 34, 'low dose', { c: 'k m' }) + S.t(rx + rw, ry + 34, 'high dose', { a: 'end', c: 'k m' });
    }
    return s;
  }
  VIZ.kl07b_eeg = (el) => SEKIL.sahne(el, {
    vb: [600, 330], vbDar: [360, 380], hareket: true, sure: 60, baslik: 'EEG pattern by anaesthetic agent and dose',
    secenek: { id: 'ajan', ad: 'Agent', liste: [{ d: 'i', ad: 'Isoflurane' }, { d: 'd', ad: 'Desflurane · sevoflurane' }, { d: 'p', ad: 'Propofol · barbiturate · etomidate' }, { d: 'o', ad: 'Opioid' }, { d: 'n', ad: 'N₂O' }, { d: 'k', ad: 'Ketamine' }] },
    param: [{ id: 'doz', ad: 'Dose', min: 0, max: 100, adim: 1, deger: 40, birim: '%' }],
    ciz: eegCiz,
    metin: (p) => {
      const D = eegDurum(p.ajan, p.doz / 100);
      if (p.ajan === 'k') return EEG_AJAN[D.ket === 'teta' ? 'kt' : 'kg'];
      if (p.ajan === 'n') return EEG_AJAN.n;
      return EEG_AJAN[p.ajan] + ' ' + O().eeg[D.durum];
    }
  });

  /* ======================= 5) Uyarılmış potansiyel yolları ======================= */
  const YOL_DUYARLIK = { s: 0.6, m: 0.6, i: 0.1, g: 1 };
  const YOL_TEPE = {
    i: [ [0.05, 0.45], [0.08, -0.3], [0.11, 0.4], [0.14, -0.3], [0.17, 0.55] ],
    s: [ [0.12, 0.35], [0.3, -1], [0.37, 0.9], [0.46, -0.4] ],
    m: [ [0.26, 1.2], [0.31, -1.1], [0.36, 0.4] ],
    g: [ [0.48, -0.5], [0.6, 1.2], [0.74, -0.7] ]
  };
  function korteks(S, m, x0, x1, y) {
    const ust = [], alt = [];
    for (let x = x0; x <= x1; x += 10) { const i = (x - x0) / 10; ust.push([x, y + (i % 2 ? 9 : -3)]); }
    for (let x = x1; x >= x0; x -= 10) { const i = (x - x0) / 10; alt.push([x, y + 22 + (i % 2 ? 6 : -2)]); }
    return P(S, egri(m.p(ust)) + 'L' + egri(m.p(alt)).slice(1) + 'Z', { dolgu: 'basic-soft', renk: 'basic', w: 1.8 });
  }
  function kesit(S, m, vurgu) {
    const X = m.x, Y = m.y, k = m.k;
    let s = '';
    s += elips(S, X(140), Y(200), 92 * k, 64 * k, { dolgu: 'paper', renk: 'basic', w: 2.4 });
    if (vurgu === 'm') s += P(S, `M${f(X(50))} ${f(Y(196))}A${f(90 * k)} ${f(62 * k)} 0 0 1 ${f(X(230))} ${f(Y(196))}Z`, { dolgu: 'clin-soft', op: 0.9 });
    const dk = [ [140, 214], [160, 220], [176, 238], [182, 256], [160, 262], [140, 264], [120, 262], [98, 256], [104, 238], [120, 220] ];
    if (vurgu === 's') s += P(S, egri(m.p(dk), true), { dolgu: 'basic-soft', renk: 'basic', w: 2 });
    const yari = [ [140, 186], [152, 182], [162, 168], [172, 150], [188, 150], [198, 162], [192, 180], [178, 194], [182, 208], [198, 232], [202, 250], [192, 254], [172, 226], [156, 212], [140, 214] ];
    const sol = yari.slice(1, -1).reverse().map((q) => [280 - q[0], q[1]]);
    s += P(S, egri(m.p([...yari, ...sol]), true), { dolgu: 'line', renk: 'muted', w: 1.2, op: 0.85 });
    s += nokta(S, X(140), Y(200), 2.5 * k + 0.5, 'muted') + S.cizgi(m.p([ [140, 136], [140, 156] ]), { renk: 'basic', w: 2 });
    s += nokta(S, X(140), Y(132), 5 * k, 'crit');
    s += S.t(X(22), Y(146), 'Anterior', { c: 'k m' }) + S.t(X(22), Y(262), 'Posterior', { c: 'k m' });
    return s;
  }
  function yolCiz(S, t, p) {
    const dar = S.dar, yol = p.yol, mac = p.mac;
    const m = dar ? harita(40, 4, 1) : harita(12, 8, 1), X = m.x, Y = m.y, k = m.k;
    let s = '', yol1 = [], yol2 = [];
    if (yol === 's' || yol === 'm') {
      s += korteks(S, m, 30, 250, 24) + S.t(X(22), Y(78), yol === 's' ? 'Sensory cortex' : 'Motor cortex', { c: 'k b', renk: 'basic' });
      s += S.cizgi(m.p([ [140, 52], [140, 128] ]), { renk: yol === 's' ? 'basic' : 'clin', w: 2, kesik: true });
      s += kesit(S, m, yol);
      if (yol === 's') {
        s += P(S, egri(m.p([ [272, 314], [244, 290], [212, 262], [190, 250] ])), { renk: 'basic', w: 3 });
        s += S.t(X(176), Y(300), 'Posterior columns', { ...ORTA, c: 'k b', renk: 'basic' }) + S.t(X(276), Y(330), 'Peripheral nerve', { a: 'end', c: 'k' });
        s += `<path d="M${f(X(274))} ${f(Y(298))}l-8 10h7l-5 10 12-13h-7l5-7z" style="fill:${S.renk('warn')}"/>`;
        yol1 = m.p([ [272, 314], [244, 290], [212, 262], [180, 248], [150, 236] ]); yol2 = m.p([ [140, 128], [140, 52] ]);
      } else {
        s += P(S, egri(m.p([ [180, 160], [214, 136], [244, 116] ])), { renk: 'clin', w: 3 });
        s += elips(S, X(258), Y(106), 22 * k, 10 * k, { dolgu: 'crit-soft', renk: 'crit', w: 2, r: -32 });
        [-4, 0, 4].forEach((o) => { s += S.cizgi(m.p([ [246, 113 + o], [270, 99 + o] ]), { renk: 'crit', w: 0.8, soluk: true }); });
        s += S.t(X(272), Y(140), 'Muscle response', { a: 'end', c: 'k b', renk: 'crit' }) + S.t(X(140), Y(300), 'Anterior part of the spinal cord', { ...ORTA, c: 'k b', renk: 'clin' });
        yol1 = m.p([ [140, 52], [140, 128] ]); yol2 = m.p([ [176, 162], [214, 136], [248, 112] ]);
      }
    } else if (yol === 'i') {
      const bs = [ [130, 30], [124, 80], [100, 104], [92, 136], [100, 164], [122, 180], [128, 240], [134, 316], [176, 316], [178, 240], [184, 180], [190, 130], [184, 84], [176, 30] ];
      s += P(S, egri(m.p(bs), true), { dolgu: 'basic-soft', renk: 'basic', w: 2 });
      const sp = []; for (let a = 0; a < 5.5 * Math.PI; a += 0.2) { const r = 3 + a * 1.25; sp.push([46 + Math.cos(a) * r, 226 + Math.sin(a) * r]); }
      s += P(S, egri(m.p(sp)), { renk: 'clin', w: 3.4 });
      s += P(S, egri(m.p([ [68, 214], [84, 192], [104, 170] ])), { renk: 'clin', w: 3 });
      s += P(S, egri(m.p([ [150, 166], [152, 110], [150, 44] ])), { renk: 'basic', w: 3, kesik: '7 5' });
      [12, 20, 28].forEach((r) => { s += P(S, `M${f(X(14 - r * 0.2))} ${f(Y(226 - r))}A${f(r * k)} ${f(r * k)} 0 0 0 ${f(X(14 - r * 0.2))} ${f(Y(226 + r))}`, { renk: 'warn', w: 1.8 }); });
      s += S.t(X(46), Y(270), 'Cochlea', { ...ORTA, c: 'k b', renk: 'clin' }) + S.t(X(58), Y(178), 'Cranial nerve VIII', { a: 'end', c: 'k' })
        + S.t(X(88), Y(130), 'Pons', { a: 'end', c: 'k b', renk: 'basic' }) + S.t(X(196), Y(60), ['Above the pons', 'auditory pathways'], { c: 'k' });
      yol1 = m.p([ [12, 226], [46, 226], [68, 214], [84, 192], [104, 170], [150, 166] ]); yol2 = m.p([ [150, 166], [152, 110], [150, 44] ]);
    } else {
      s += `<circle cx="${f(X(52))}" cy="${f(Y(150))}" r="${f(30 * k)}" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:2"/>`;
      s += elips(S, X(26), Y(150), 6 * k, 15 * k, { dolgu: 'accent-soft', renk: 'accent' }) + P(S, `M${f(X(66))} ${f(Y(126))}A${f(30 * k)} ${f(30 * k)} 0 0 1 ${f(X(66))} ${f(Y(174))}`, { renk: 'clin', w: 3 });
      s += damar(S, m.p([ [82, 152], [104, 156], [122, 160] ]), 9 * k + 2, 'warn');
      s += S.cizgi(m.p([ [116, 150], [134, 170] ]), { renk: 'warn', w: 5 }) + S.cizgi(m.p([ [116, 170], [134, 150] ]), { renk: 'warn', w: 5 });
      s += P(S, egri(m.p(blob(126, 196, 16, 4)), true), { dolgu: 'crit-soft', renk: 'crit', w: 1.6 });
      [ -12, 0, 12 ].forEach((o) => { s += P(S, egri(m.p([ [134, 162], [170, 168 + o], [214, 166 + o * 1.6], [244, 160 + o * 2] ])), { renk: 'clin', w: 2.2, op: 0.8 }); });
      s += P(S, egri(m.p([ [254, 96], [266, 120], [258, 150], [268, 180], [256, 214], [264, 236] ])), { renk: 'basic', w: 14 * k, op: 0.45 }) + P(S, egri(m.p([ [254, 96], [266, 120], [258, 150], [268, 180], [256, 214], [264, 236] ])), { renk: 'basic', w: 2 });
      [5, 12, 19].forEach((r) => { s += S.cizgi(m.p([ [6 - r * 0.2, 150 - r * 1.2], [12, 150 - r * 0.4] ]), { renk: 'warn', w: 1.8 }); });
      s += S.t(X(98), Y(140), 'Optic nerve', { ...ORTA, c: 'k b', renk: 'warn' }) + S.t(X(126), Y(232), 'Pituitary tumour', { ...ORTA, c: 'k', renk: 'crit' })
        + S.t(X(270), Y(84), 'Occipital cortex', { a: 'end', c: 'k b', renk: 'basic' });
      yol1 = m.p([ [4, 150], [24, 150], [82, 152], [124, 160] ]); yol2 = m.p([ [124, 160], [170, 168], [214, 166], [250, 160] ]);
    }
    /* uyarı darbesi */
    const u = (t * 0.32) % 1, ps = u < 0.5 ? S.boyunca(yol1, u / 0.5) : S.boyunca(yol2, (u - 0.5) / 0.5);
    s += `<circle cx="${f(ps[0])}" cy="${f(ps[1])}" r="${f(7 * k)}" style="fill:${S.renk('accent')};stroke:${S.renk('paper')};stroke-width:2"/>`;
    /* kayıt grafiği */
    const gx = dar ? 46 : 336, gy = dar ? 344 : 28, gw = dar ? 298 : 248, gh = dar ? 150 : 176;
    const GX = (v) => gx + v * gw, GY = (v) => gy + gh / 2 - v * gh * 0.36;
    [ [0, 0.25, 'Short'], [0.25, 0.55, 'Intermediate'], [0.55, 1, 'Long'] ].forEach((b, i) => { s += dikd(S, GX(b[0]), gy, GX(b[1]) - GX(b[0]), gh, { r: 0, dolgu: i ? 'basic-soft' : 'accent-soft', op: i ? 0.35 + 0.2 * i : 0.6 }) + S.t((GX(b[0]) + GX(b[1])) / 2, gy + 16, b[2], { ...ORTA, c: 'k m' }); });
    s += `<path d="M${gx} ${gy}V${gy + gh}H${gx + gw}" class="sk-eksen"/>` + S.t(gx + gw / 2, gy + gh + 20, 'Latency (after stimulus) →', { ...ORTA, c: 'k' }) + S.t(gx - 12, gy + gh / 2, 'Amplitude', { ...ORTA, c: 'k', r: -90 });
    const dalga = (mc) => {
      const pts = [], tepe = YOL_TEPE[yol];
      for (let i = 0; i <= 200; i++) {
        const x = i / 200; let y = 0;
        tepe.forEach(([L, a]) => {
          const sd = L < 0.25 ? 0.1 : YOL_DUYARLIK[yol], Lk = L * (1 + sd * mc * 0.14), ak = a * Math.max(0.12, 1 - sd * mc * 0.55), w = yol === 'i' ? 0.014 : 0.03;
          y += ak * Math.exp(-(((x - Lk) / w) ** 2));
        });
        pts.push([GX(x), GY(y)]);
      }
      return pts;
    };
    s += S.cizgi(dalga(0), { renk: 'muted', w: 1.6, kesik: true }) + S.cizgi(dalga(mac), { renk: mac > 0.5 ? 'warn' : 'clin', w: 2.6 });
    s += S.t(gx + gw - 6, gy + gh - 12, `${mac.toFixed(1)} MAC`, { a: 'end', c: 'b', renk: mac > 0.5 ? 'warn' : 'clin' }) + S.t(gx + 6, gy + gh - 12, '- - 0 MAC', { c: 'k m' });
    /* duyarlılık cetveli */
    const ry = gy + gh + 58, rx = gx, rw = gw;
    s += S.ok([ [rx, ry], [rx + rw, ry] ], { renk: 'muted', w: 1.6 }) + S.t(rx, ry - 10, 'Sensitivity to anaesthetics →', { c: 'k b' });
    [ ['i', 0.06, 'Auditory'], ['s', 0.5, 'Somatosensory'], ['g', 0.94, 'Visual'] ].forEach(([z, v, ad]) => {
      const x = rx + rw * v, on = z === yol;
      s += S.daire(x, ry, on ? 7 : 5, { dolgu: on ? 'accent' : 'paper', renk: on ? 'accent' : 'muted', w: 2 }) + S.t(x, ry + 24, ad, { a: v < 0.2 ? 'start' : v > 0.8 ? 'end' : 'middle', c: on ? 'k b' : 'k m' });
    });
    return s;
  }
  VIZ.kl07b_yol = (el) => SEKIL.sahne(el, {
    vb: [600, 345], vbDar: [360, 600], hareket: true, sure: 60, baslik: 'Evoked potential pathways and the effect of volatile anaesthetic on the recording',
    secenek: { id: 'yol', ad: 'Response', liste: [{ d: 's', ad: 'Somatosensory' }, { d: 'm', ad: 'Motor' }, { d: 'i', ad: 'Brainstem auditory' }, { d: 'g', ad: 'Visual' }] },
    param: [{ id: 'mac', ad: 'Volatile anaesthetic', min: 0, max: 1.5, adim: 0.1, deger: 0.5, birim: 'MAC' }],
    ciz: yolCiz,
    metin: (p) => {
      const i = { s: 0, m: 1, i: 2, g: 3 }[p.yol];
      const ek = p.mac > 0.5
        ? ' Volatile concentration above 0.5 MAC: the authors use ≤0.5 MAC during evoked potential monitoring and do not change the concentration. [[K7 s. 1100–1101]]'
        : ' Short-latency responses are least affected by anaesthetics; long-latency cortical responses change even at low doses. [[K7 s. 1100]]';
      return O().yol[i] + ek;
    }
  });

  /* ======================= 6) Karotis klempi: Willis poligonu ve izlem ======================= */
  const AY = (a) => a.map((q) => [300 - q[0], q[1]]);
  const W = {
    cca: [ [92, 338], [92, 300], [94, 272] ], eca: [ [94, 272], [80, 252], [62, 236], [50, 218] ],
    ica: [ [94, 272], [100, 246], [104, 214], [107, 182], [110, 152], [114, 132] ],
    va: [ [128, 338], [134, 292], [142, 248], [150, 226] ], bas: [ [150, 226], [150, 196], [150, 168] ],
    pca: [ [150, 168], [132, 166], [112, 170], [86, 182], [60, 198] ], pcom: [ [114, 132], [118, 150], [124, 166] ],
    mca: [ [114, 132], [92, 128], [66, 122], [40, 126], [22, 138] ], a1: [ [114, 132], [128, 112], [140, 98] ],
    a2: [ [140, 98], [138, 70], [134, 40], [128, 14] ], acom: [ [140, 98], [160, 98] ],
    sant: [ [90, 318], [66, 298], [58, 258], [68, 222], [104, 204] ]
  };
  function klempCiz(S, t, p) {
    const dar = S.dar, yon = p.yon, kol = p.kol, c = cl((kol - 10) / 70, 0, 1), sant = yon === 'sh';
    const m = dar ? harita(30, 6, 1) : harita(14, 8, 1), X = m.x, Y = m.y, k = m.k;
    const perf = sant ? 1 : c;
    let s = '';
    /* aynı taraf hemisfer bölgesi */
    s += P(S, egri(m.p([ [146, 8], [92, 6], [30, 34], [6, 104], [18, 186], [70, 208], [118, 196], [146, 150] ]), true), { dolgu: perf > 0.55 ? 'ok-soft' : perf > 0.3 ? 'warn-soft' : 'crit-soft', op: 0.6 });
    s += P(S, egri(m.p(AY([ [146, 8], [92, 6], [30, 34], [6, 104], [18, 186], [70, 208], [118, 196], [146, 150] ])), true), { dolgu: 'basic-soft', op: 0.35 });
    const dw = 9 * k + 2, kw = 6 * k + 2;
    const ciz = (a, w) => damar(S, m.p(a), w);
    ['cca', 'ica'].forEach((z) => { s += ciz(W[z], dw) + ciz(AY(W[z]), dw); });
    s += ciz(W.eca, kw) + ciz(AY(W.eca), kw) + ciz(W.va, kw) + ciz(AY(W.va), kw) + ciz(W.bas, dw);
    ['pca', 'pcom', 'mca', 'a1', 'a2'].forEach((z) => { s += ciz(W[z], kw) + ciz(AY(W[z]), kw); });
    s += ciz(W.acom, kw);
    /* klempler */
    const klemp = (x, y, r) => `<g transform="rotate(${r} ${f(X(x))} ${f(Y(y))})">${dikd(S, X(x) - 16 * k, Y(y) - 5 * k, 32 * k, 4 * k, { r: 2, dolgu: 'ink' })}${dikd(S, X(x) - 16 * k, Y(y) + 1 * k, 32 * k, 4 * k, { r: 2, dolgu: 'ink' })}</g>`;
    s += klemp(92, 300, 0) + klemp(72, 246, 50);
    if (sant) {
      s += P(S, egri(m.p(W.sant)), { renk: 'clin', w: 6 * k + 2 }) + P(S, egri(m.p(W.sant)), { renk: 'paper', w: 2.4 * k + 1 });
      s += S.akis(m.p([...W.sant, [107, 182], [110, 152], [114, 132], [92, 128], [66, 122], [40, 126]]), t, { renk: 'crit', n: 6, hiz: 0.28, r: 3 * k + 0.8 });
    } else {
      /* geri akım: güdük basıncı ölçümü */
      s += S.cizgi(m.p([ [96, 262], [66, 262], [52, 280] ]), { renk: 'ink', w: 1.6 }) + nokta(S, X(96), Y(262), 3.5, 'ink') + dikd(S, X(38), Y(280), 28 * k, 12 * k, { r: 3, dolgu: 'paper', renk: 'ink', w: 1.4 });
      const n = 1 + Math.round(4 * c), hz = 0.12 + 0.3 * c;
      s += S.akis(m.p([...AY(W.ica).slice(2), [186, 132], [172, 112], [160, 98], [140, 98], [128, 112], [114, 132], [92, 128], [66, 122], [40, 126]]), t, { renk: 'accent', n, hiz: hz * 0.6, r: 3 * k + 0.8 });
      s += S.akis(m.p([ [150, 196], [150, 168], [132, 166], [124, 166], [118, 150], [114, 132], [110, 152], [107, 182], [104, 214], [100, 246] ]), t, { renk: 'accent', n, hiz: hz * 0.7, r: 3 * k + 0.8 });
    }
    s += S.akis(m.p([...AY(W.cca), ...AY(W.ica).slice(1), [208, 128], [234, 122], [260, 126]]), t, { renk: 'crit', n: 5, hiz: 0.22, r: 3 * k + 0.8 });
    s += S.akis(m.p([...W.va, ...W.bas.slice(1), [168, 166], [188, 170], [214, 182]]), t, { renk: 'crit', n: 3, hiz: 0.25, r: 3 * k + 0.8 });
    /* etiketler */
    s += S.t(X(150), Y(120), 'ACom', { ...ORTA, c: 'k b', renk: 'accent' }) + S.t(X(100), Y(156), 'PCom', { a: 'end', c: 'k b', renk: 'accent' })
      + S.t(X(30), Y(116), 'MCA', { c: 'k' }) + S.t(X(124), Y(20), 'ACA', { a: 'end', c: 'k' }) + S.t(X(56), Y(214), 'PCA', { c: 'k' })
      + S.t(X(158), Y(206), 'Basilar', { c: 'k' }) + S.t(X(80), Y(338), 'Right', { a: 'end', c: 'k b' }) + S.t(X(220), Y(330), 'Left', { c: 'k b' })
      + S.t(X(78), Y(318), 'Clamp', { a: 'end', c: 'k b' });
    if (!sant) s += S.t(X(30), Y(258), 'Stump', { ...ORTA, c: 'k b' });
    else s += S.t(X(50), Y(262), 'Shunt', { a: 'end', c: 'k b', renk: 'clin' });
    /* izlem paneli */
    const px = dar ? 16 : 334, pw = dar ? 328 : 252, py = dar ? Y(340) + 22 : 30;
    if (yon === 'g') {
      const sx = (v) => px + v / 80 * pw, by = py + 34;
      s += S.t(px, py, `Stump pressure: ${kol} mmHg`, { c: 'b' });
      s += dikd(S, sx(0), by, sx(25) - sx(0), 18, { r: 0, dolgu: 'crit-soft' }) + dikd(S, sx(25), by, sx(50) - sx(25), 18, { r: 0, dolgu: 'warn-soft' }) + dikd(S, sx(50), by, sx(80) - sx(50), 18, { r: 0, dolgu: 'ok-soft' });
      [0, 25, 50, 80].forEach((v) => { s += S.cizgi([ [sx(v), by], [sx(v), by + 24] ], { renk: 'ink', w: 1.2 }) + S.t(sx(v), by + 40, String(v), { a: v === 0 ? 'start' : v === 80 ? 'end' : 'middle', c: 'k' }); });
      s += `<path d="M${f(sx(kol))} ${f(by - 2)}l-7 -11h14z" style="fill:${S.renk('ink')}"/>`;
      const sat = [ ['<25 mmHg: some surgeons place a shunt', kol < 25, 'crit'], ['25–50: many surgeons use 50 as the threshold', kol >= 25 && kol < 50, 'warn'], ['≥50: above both thresholds', kol >= 50, 'ok'] ];
      sat.forEach((r, i) => { s += hap(S, px, by + 58 + i * 32, pw, r[0], r[1], r[2]); });
      s += S.t(px, by + 168, ['After a previous stroke some surgeons', 'place a shunt regardless of pressure.'], { c: 'k m' });
    } else if (yon === 's') {
      const gx = px + 34, gw = pw - 40, gy = py + 20, gh = 150, dus = cl((60 - kol) * 0.42, 1, 26);
      const GY = (v) => gy + 14 + v / 30 * (gh - 28), GX = (u) => gx + u * gw;
      s += S.t(px, py, 'Cerebral saturation (relative to baseline)', { c: 'k b' });
      s += `<path d="M${f(gx)} ${f(gy)}V${f(gy + gh)}H${f(gx + gw)}" class="sk-eksen"/>`;
      [ [0, 'baseline'], [10, '−10%'], [20, '−20%'] ].forEach(([v, ad]) => { s += S.cizgi([ [gx, GY(v)], [gx + gw, GY(v)] ], { renk: v ? 'warn' : 'muted', w: 1.2, kesik: true }) + S.t(gx - 4, GY(v) + 5, ad, { a: 'end', c: 'k m' }); });
      s += dikd(S, gx, GY(10), gw, GY(20) - GY(10), { r: 0, dolgu: 'warn-soft', op: 0.6 });
      const son = Math.min(1, (t % 8) / 6), pts = [];
      for (let u = 0; u <= son; u += 0.01) pts.push([GX(u), GY(u < 0.35 ? 0 : dus * sm((u - 0.35) / 0.3))]);
      if (pts.length > 1) s += S.cizgi(pts, { renk: dus >= 10 ? 'crit' : 'ok', w: 2.6 });
      s += S.cizgi([ [GX(0.35), gy], [GX(0.35), gy + gh] ], { renk: 'ink', w: 1.4 }) + S.t(GX(0.35) + 4, gy + gh - 6, 'clamp', { c: 'k b' });
      s += hap(S, px, gy + gh + 14, pw, dus >= 10 ? `−${Math.round(dus)}%: consider a shunt` : `−${Math.round(dus)}%: below the threshold`, true, dus >= 10 ? 'crit' : 'ok');
    } else if (yon === 'e') {
      s += S.t(px, py, 'EEG: before and after clamping', { c: 'k b' });
      const ew = pw, kx = px + ew * 0.42;
      const iz = (y, ad, ipsi) => {
        let o = S.t(px, y - 26, ad, { c: 'k' }) + dikd(S, px, y - 20, ew, 44, { r: 8, dolgu: 'paper', renk: 'line' });
        const once = eegIz(px + 6, y + 2, kx - px - 6, t, 8, 3.2, null, ipsi ? 1 : 4);
        const sonra = eegIz(kx, y + 2, px + ew - 6 - kx, t, ipsi ? 8 + 10 * (1 - c) : 8, ipsi ? 3.2 - 2.4 * (1 - c) : 3.2, null, ipsi ? 2 : 5);
        return o + S.cizgi(once, { renk: 'clin', w: 1.5 }) + S.cizgi(sonra, { renk: ipsi && c < 0.4 ? 'crit' : 'clin', w: 1.5 });
      };
      s += iz(py + 50, 'Left hemisphere', false) + iz(py + 124, 'Right hemisphere (clamped side)', true);
      s += S.cizgi([ [kx, py + 24], [kx, py + 152] ], { renk: 'ink', w: 1.6 }) + S.t(kx + 4, py + 166, 'clamp', { c: 'k b' });
      s += hap(S, px, py + 180, pw, c < 0.4 ? 'Marked slowing: consider a shunt' : 'No marked change', true, c < 0.4 ? 'crit' : 'ok');
    } else if (yon === 'u') {
      s += S.t(px, py, 'Awake patient: regional anaesthesia', { c: 'k b' });
      const cx = px + 34, cy = py + 56, u = (t % 6) / 6;
      s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="24" style="fill:none;stroke:${S.renk('line')};stroke-width:6"/>`;
      s += `<path d="M${f(cx)} ${f(cy - 24)}A24 24 0 ${u > 0.5 ? 1 : 0} 1 ${f(cx + 24 * Math.sin(u * 6.283))} ${f(cy - 24 * Math.cos(u * 6.283))}" style="fill:none;stroke:${S.renk('accent')};stroke-width:6;stroke-linecap:round"/>`;
      s += S.t(cx, cy + 5, '2–5 min', { ...ORTA, c: 'k b' }) + S.t(cx + 36, cy - 4, 'Frequent', { c: 'k b' }) + S.t(cx + 36, cy + 16, 'examination', { c: 'k' });
      const gucy = py + 104, guc = cl(0.15 + c * 1.1, 0, 1);
      s += cubuk(S, px, gucy, pw, guc, guc < 0.5 ? 'crit' : 'ok', 'Contralateral hand grip strength');
      s += P(S, `M${f(px)} ${f(gucy + 40)}h${f(pw * 0.62)}a10 10 0 0 1 10 10v20a10 10 0 0 1 -10 10h-${f(pw * 0.62 - 22)}l-10 10v-10a10 10 0 0 1 -10 -10v-20a10 10 0 0 1 10 -10z`, { dolgu: 'accent-soft', renk: 'accent', w: 1.6 });
      s += S.t(px + 12, gucy + 66, 'Verbal contact: consciousness', { c: 'k b' });
      s += hap(S, px, gucy + 98, pw, 'Aphasia · facial droop · hemiparesis', guc < 0.5, 'crit');
    } else {
      s += S.t(px, py, 'Shunt: flow to the same hemisphere', { c: 'k b' });
      s += cubuk(S, px, py + 30, pw, 1, 'ok', 'Ipsilateral perfusion');
      ['Routine shunt', 'Selective shunt', 'No shunt'].forEach((ad, i) => { s += hap(S, px, py + 76 + i * 32, pw, ad, false, 'accent'); });
      s += S.t(px, py + 186, ['No outcome data show which approach', 'is better.'], { c: 'k m' });
    }
    return s;
  }
  VIZ.kl07b_klemp = (el) => SEKIL.sahne(el, {
    vb: [600, 360], vbDar: [360, 600], hareket: true, sure: 60, baslik: 'Collateral flow through the circle of Willis and its assessment during carotid clamping',
    secenek: { id: 'yon', ad: 'Monitoring', liste: [{ d: 'u', ad: 'Awake patient' }, { d: 'g', ad: 'Stump pressure' }, { d: 's', ad: 'Cerebral saturation' }, { d: 'e', ad: 'EEG' }, { d: 'sh', ad: 'Shunt' }] },
    param: [{ id: 'kol', ad: 'Collateral flow (stump pressure)', min: 10, max: 80, adim: 1, deger: 40, birim: 'mmHg' }],
    ciz: klempCiz,
    metin: (p) => ({
      u: O().klemp[0] + ' The patient is monitored for aphasia, facial droop or hemiparesis. [[K7 s. 1102]]',
      g: 'Stump pressure distal to the clamp provides an estimate of collateral perfusion. [[K7 s. 1102]] Some surgeons use a shunt if the patient has had a stroke or if stump pressure is below 25 mmHg; many surgeons take 50 mmHg as the threshold, and its reliability is debated. [[K7 s. 1102]]',
      s: O().klemp[2],
      e: O().klemp[1],
      sh: 'If neurophysiological monitoring shows ischaemia, the surgeon can place a vascular shunt to perfuse the same hemisphere during the repair. [[K7 s. 1104]] Some surgeons shunt everyone and some shunt no one; there are no outcome data showing the best approach. [[K7 s. 1102–1103]]'
    })[p.yon]
  });

  VIZ.kl07b_klemp_res = (el) => SEKIL.cizim(el, {
    baslik: 'Awake right carotid endarterectomy: regional block and neurological monitoring',
    giris: 'Identify the superficial block site for right CEA, the patient’s uncovered face for verbal contact, the squeeze ball in the contralateral left hand and the arterial cannula in the left arm. The drawing is schematic. [[K7 s. 1102–1105]]',
    gorunumler: [{
      ad: 'Awake set-up',
      resim: '../img/klinik/07b-kea-uyanik.webp',
      en: 1024, boy: 687,
      noktalar: [
        { x: 492, y: 256, ad: 'Neck: cervical plexus block / surgical field', metin: 'Regional anaesthesia is usually given as a superficial cervical plexus block. [[K7 s. 1102]]' },
        { x: 430, y: 296, ad: 'Patient awake, face uncovered', metin: 'The awake patient is monitored for aphasia, facial droop or hemiparesis; verbal contact (“cocktail conversation”) is maintained. [[K7 s. 1102]]' },
        { x: 890, y: 575, ad: 'Squeeze ball in the contralateral hand (every 2–5 min)', metin: 'Checking the grip strength of the contralateral left hand every 2–5 minutes allows a new motor deficit to be noticed immediately. [[K7 s. 1102]]' },
        { x: 486, y: 108, ad: 'Cerebral oximetry pads (10–20% fall)', metin: 'A 10–20% fall from baseline on the cerebral saturation monitor suggests placing a shunt. [[K7 s. 1104]]' },
        { x: 828, y: 518, ad: 'Arterial cannula (invasive pressure)', metin: 'Carotid surgery requires invasive arterial pressure monitoring and suitable venous access for vasoactive infusions. [[K7 s. 1105]]' }
      ]
    }]
  });

  /* ======================= 7) Karotis darlığı resmi ======================= */
  VIZ.kl07b_karotis = (el) => SEKIL.cizim(el, {
    baslik: 'Longitudinal view of advanced carotid stenosis',
    giris: KL07B_OKUMA.karotis[0],
    gorunumler: [
      { ad: 'Longitudinal section', resim: '../img/klinik/07b-karotis.webp', en: 1024, boy: 342, noktalar: [
        { x: 470, y: 190, ad: 'Plaque causing the stenosis', metin: KL07B_OKUMA.karotis[1] },
        { x: 520, y: 127, ad: 'Residual lumen', metin: KL07B_OKUMA.karotis[2] }
      ] },
      { ad: 'Bifurcation section', resim: '../img/klinik/07b-karotis-bifurkasyon.webp', en: 1024, boy: 687, noktalar: [
        { x: 412, y: 560, ad: 'Common carotid artery', metin: 'The common carotid below the bifurcation is the reference structure shown for orientation.' },
        { x: 325, y: 280, ad: 'Plaque at the origin of the internal carotid', metin: KL07B_OKUMA.karotis[1] },
        { x: 386, y: 265, ad: '<1 mm residual lumen', metin: KL07B_OKUMA.karotis[2] },
        { x: 575, y: 245, ad: 'External carotid artery', metin: 'The external carotid branch arising at the bifurcation is the reference structure shown for orientation.' },
        { x: 295, y: 95, ad: 'Distal internal carotid', metin: 'In advanced stenosis, hyperperfusion syndrome can develop in the affected hemisphere once flow is restored. [[K7 s. 1105]]' }
      ] }
    ]
  });

  /* ======================= 8) Güçsüzlüğün zamanlaması ======================= */
  const ZY = {
    cca: [ [0, 150], [70, 146], [150, 140] ], eca: [ [150, 140], [196, 166], [246, 184] ],
    ica: [ [150, 140], [220, 118], [300, 100], [362, 96] ],
    d: [ [ [362, 96], [420, 60], [460, 36] ], [ [362, 96], [430, 84], [492, 74] ], [ [362, 96], [440, 112], [510, 122] ], [ [362, 96], [420, 140], [470, 170] ] ]
  };
  function zamanCiz(S, t, p) {
    const dar = S.dar, hp = p.tip === 'h', m = dar ? harita(8, 6, 0.6) : harita(20, 8, 1), X = m.x, Y = m.y, k = m.k;
    const u = (t % 10) / 10;
    let s = '';
    s += P(S, egri(m.p([ [356, 96], [400, 14], [520, 6], [556, 96], [520, 194], [400, 190] ]), true), { dolgu: 'basic-soft', op: 0.35 });
    if (hp) s += P(S, egri(m.p([ [366, 96], [404, 24], [514, 16], [548, 96], [514, 184], [404, 180] ]), true), { dolgu: 'warn-soft', op: 0.25 + 0.55 * sm(u / 0.7) });
    const genis = hp ? 1.6 : 1;
    s += damar(S, m.p(ZY.cca), 18 * k + 2) + damar(S, m.p(ZY.eca), 10 * k + 2) + damar(S, m.p(ZY.ica), 15 * k + 2);
    ZY.d.forEach((d) => { s += damar(S, m.p(d), (6 * genis) * k + 2); });
    /* endarterektomi dikiş hattı */
    for (let i = 0; i < 9; i++) { const a = S.boyunca(m.p([ [150, 140], [220, 118] ]), i / 8); s += S.cizgi([ [a[0] - 3 * k, a[1] - 9 * k], [a[0] + 3 * k, a[1] - 3 * k] ], { renk: 'ink', w: 1.4 }); }
    s += S.t(X(186), Y(96), dar ? 'Suture line' : 'Endarterectomy line', { ...ORTA, c: 'k b' }) + S.t(X(458), Y(212) - (dar ? 0 : 6), 'Same hemisphere', { ...ORTA, c: 'k m' });
    if (hp) {
      s += S.akis(m.p([...ZY.cca, ...ZY.ica.slice(1), [430, 84], [492, 74]]), t, { renk: 'crit', n: 10, hiz: 0.5, r: 3.2 * k + 0.8 });
      s += S.akis(m.p([ [362, 96], [440, 112], [510, 122] ]), t, { renk: 'crit', n: 4, hiz: 0.6, r: 3.2 * k + 0.8 });
      /* ameliyat öncesi darlık eki */
      const ix = dar ? 12 : 30, iy = dar ? 4 : 22;
      s += dikd(S, ix, iy, 140, 44, { r: 8, dolgu: 'paper', renk: 'line' }) + dikd(S, ix + 8, iy + 14, 124, 16, { r: 8, dolgu: 'crit-soft', renk: 'crit' })
        + P(S, `M${ix + 40} ${iy + 15}Q${ix + 70} ${iy + 30} ${ix + 100} ${iy + 15}Z M${ix + 40} ${iy + 29}Q${ix + 70} ${iy + 16} ${ix + 100} ${iy + 29}Z`, { dolgu: 'warn', op: 0.8 });
      s += S.t(ix + 70, iy + 62, 'Before: >95%, lumen <1 mm', { ...ORTA, c: 'k b' });
    } else {
      s += S.akis(m.p([...ZY.cca, ...ZY.ica.slice(1), [440, 112], [510, 122]]), t, { renk: 'crit', n: 5, hiz: 0.3, r: 3.2 * k + 0.8 });
      const yol = m.p([ [196, 124], [260, 108], [300, 100], [362, 96], [430, 84], [470, 78] ]);
      const e = S.boyunca(yol, sm(u / 0.15));
      s += `<path d="M${f(e[0] - 6 * k)} ${f(e[1])}l${f(4 * k)} ${f(-5 * k)} ${f(6 * k)} ${f(1 * k)} ${f(3 * k)} ${f(5 * k)} ${f(-5 * k)} ${f(4 * k)}z" style="fill:${S.renk('warn')};stroke:${S.renk('ink')};stroke-width:1.2"/>`;
      if (u > 0.15) s += P(S, egri(m.p([ [472, 76], [520, 52], [548, 84], [530, 100], [494, 80] ]), true), { dolgu: 'crit-soft', renk: 'crit', w: 1.4, op: sm((u - 0.15) / 0.1) * 0.9 });
      s += S.t(X(250), Y(50), dar ? '' : 'Artery-to-artery embolism', { ...ORTA, c: 'k b', renk: 'warn' });
    }
    /* zaman çizelgesi */
    const tx0 = 20, tx1 = S.w - 20, ty = dar ? Y(210) + 46 : 262, TX = (v) => tx0 + v * (tx1 - tx0);
    s += dikd(S, TX(0), ty - 16, TX(0.26) - TX(0), 32, { r: 6, dolgu: 'accent-soft', op: 0.7 }) + S.t(TX(0.13), ty - 22, 'Recovery', { ...ORTA, c: 'k m' });
    s += S.ok([ [tx0, ty], [tx1, ty] ], { renk: 'ink', w: 1.8 }) + S.t(tx0, ty + 34, 'End of surgery', { c: 'k' }) + S.t(tx1, ty + 34, 'a few hours later', { a: 'end', c: 'k' });
    s += S.cizgi([ [TX(u), ty - 14], [TX(u), ty + 14] ], { renk: 'accent', w: 3 });
    const olay = (v, ad, renk, sira, kesik) => {
      const acik = u >= v, y = ty + 74 + sira * 30;
      return dikd(S, TX(v), y - 10, tx1 - TX(v), 14, { r: 7, dolgu: renk + '-soft', renk, w: 1.4, op: acik ? 1 : 0.25 }) + S.cizgi([ [TX(v), ty + 6], [TX(v), y - 10] ], { renk, w: 1.2, soluk: !acik })
        + S.t(TX(v) + (v > 0.5 ? -6 : 6), y - 16, ad, { a: v > 0.5 ? 'end' : 'start', c: acik ? 'k b' : 'k m', renk: acik ? renk : undefined }) + (kesik ? '' : '');
    };
    if (hp) s += olay(0.62, 'Headache', 'warn', 0) + olay(0.8, 'Hemiparesis in severe cases', 'crit', 1);
    else s += olay(0.16, 'Contralateral weakness (immediate)', 'crit', 0) + S.t(TX(0.16) + 6, ty + 74 + 30, 'More than 95% of these patients are in this group', { c: 'k m' });
    return s;
  }
  VIZ.kl07b_zaman = (el) => SEKIL.sahne(el, {
    vb: [600, 380], vbDar: [360, 340], hareket: true, sure: 10, baslik: 'Embolism and hyperperfusion: mechanism and time of onset',
    secenek: { id: 'tip', ad: 'Cause', liste: [{ d: 'e', ad: 'Embolism: immediately on arrival in recovery' }, { d: 'h', ad: 'Hyperperfusion: hours later' }] },
    ciz: zamanCiz,
    metin: (p) => p.tip === 'h' ? O().zaman[1] : O().zaman[0]
  });
})();
