(function () {
  'use strict';
  const VIZ = window.VIZ;
  const D = (id) => KL01B_DALLAR[id];

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.d || 'none')};stroke:${S.renk(o.r || 'ink')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:5 4' : ''}"/>`;
  const R = (S, x, y, w, h, o = {}) => `<rect x="${S.f(x)}" y="${S.f(y)}" width="${S.f(Math.max(0, w))}" height="${S.f(Math.max(0, h))}" rx="${o.rx ?? 3}" style="fill:${S.renk(o.d || 'paper')};stroke:${S.renk(o.r || 'ink')};stroke-width:${o.w ?? 1.4};opacity:${o.op ?? 1}${o.k ? ';stroke-dasharray:4 3' : ''}"/>`;
  const C = (S, x, y, r, o = {}) => `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="${S.f(r)}" style="fill:${S.renk(o.d || 'paper')};stroke:${S.renk(o.r || 'ink')};stroke-width:${o.w ?? 1.4};opacity:${o.op ?? 1}"/>`;
  const G = (op, s) => `<g style="opacity:${op}">${s}</g>`;
  const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
  const tik = (S, x, y, s, renk) => P(S, `M${x - s} ${y}l${s * 0.7} ${s * 0.7} ${s * 1.4} -${s * 1.5}`, {r: renk || 'ok', w: 2.6});

  // Enjektör: gövde, dereceler, piston, sıvı (u = dolu oran), uç (iğne / ağızdan / burun atomizörü)
  function siringa(S, x, y, L, o = {}) {
    const h = o.h || 14, u = o.u ?? 0.7, c = o.renk || 'clin', uc = o.uc || 'igne';
    const sx = x + 4 + (L - 8) * (1 - u);
    let s = P(S, `M${x - 24} ${y}H${sx}`, {r: 'muted', w: 3}) + P(S, `M${x - 24} ${y - h / 2}V${y + h / 2}`, {r: 'muted', w: 3});
    s += R(S, sx, y - h / 2 + 2, x + L - sx - 1, h - 4, {d: c + '-soft', r: c, w: 0.6, rx: 1});
    s += R(S, sx - 3, y - h / 2 + 1, 4, h - 2, {d: 'ink', r: 'ink', w: 0.4, rx: 1});
    s += R(S, x, y - h / 2, L, h, {d: 'none', r: 'ink', w: 1.4, rx: 3});
    s += P(S, `M${x} ${y - h / 2 - 6}V${y + h / 2 + 6}`, {w: 2.4});
    for (let k = 1; k < 6; k++) s += P(S, `M${x + L * k / 6} ${y - h / 2}v4`, {w: 1, r: 'muted'});
    s += P(S, `M${x + L} ${y - 4}h8l3 2v4l-3 2h-8Z`, {d: 'paper', w: 1.3});
    if (uc === 'igne') s += P(S, `M${x + L + 11} ${y}h${o.igne || 26}`, {w: 1.2, r: 'muted'});
    if (uc === 'agiz') s += R(S, x + L + 11, y - 2.5, 9, 5, {d: 'paper', w: 1.2, rx: 2});
    if (uc === 'burun') s += P(S, `M${x + L + 11} ${y - 3}L${x + L + 26} ${y - 6}A7 7 0 0 1 ${x + L + 26} ${y + 6}L${x + L + 11} ${y + 3}Z`, {d: 'paper', w: 1.3});
    return s;
  }
  const tablet = (S, x, y, c) => C(S, x, y, 12, {d: c + '-soft', r: c}) + P(S, `M${x - 7} ${y}H${x + 7}`, {r: c, w: 1.3});
  const kapsul = (S, x, y, c) => `<g transform="rotate(-25 ${x} ${y})">${R(S, x - 17, y - 8, 34, 16, {d: 'paper', r: c, rx: 8})}<path d="M${x} ${y - 8}h-9a8 8 0 0 0 0 16h9z" style="fill:${S.renk(c + '-soft')};stroke:${S.renk(c)};stroke-width:1.4"/></g>`;
  function sedye(S, x, y, w) {
    return R(S, x + 4, y - 7, w * 0.24, 8, {d: 'paper', r: 'basic', rx: 4}) + R(S, x, y, w, 10, {d: 'basic-soft', r: 'basic', rx: 5})
      + P(S, `M${x + 4} ${y + 17}H${x + w - 4}`, {r: 'muted', w: 2.4})
      + P(S, `M${x + 12} ${y + 10}V${y + 24}M${x + w - 12} ${y + 10}V${y + 24}`, {r: 'muted', w: 2})
      + C(S, x + 12, y + 27, 3.5, {r: 'muted'}) + C(S, x + w - 12, y + 27, 3.5, {r: 'muted'});
  }
  function olcer(S, x, y, w, v, ad, c, o = {}) {
    return S.t(x, y - 9, ad, {c: 'k b'}) + R(S, x, y, w, 13, {d: 'paper', r: 'line', rx: 6.5, op: o.op})
      + R(S, x, y, Math.max(13, w * v), 13, {d: c + '-soft', r: c, rx: 6.5, op: o.op})
      + (o.eksen === false ? '' : S.t(x, y + 30, 'low', {c: 'k m'}) + S.t(x + w, y + 30, 'high', {c: 'k m', a: 'end'}));
  }
  // Belge sayfası: başlık bandı + kıvrık köşe
  function sayfa(S, x, y, w, h, o = {}) {
    const c = o.renk || 'line';
    return P(S, `M${x} ${y}H${x + w - 14}L${x + w} ${y + 14}V${y + h}H${x}Z`, {d: 'paper', r: c, w: o.vurgu ? 2.2 : 1.4, k: o.kesik})
      + P(S, `M${x + w - 14} ${y}V${y + 14}H${x + w}`, {r: c, w: 1.2, k: o.kesik})
      + (o.kesik ? '' : R(S, x + 1, y + 1, w - 16, 20, {d: (o.vurgu ? 'clin' : 'basic') + '-soft', r: 'none', w: 0, rx: 0}));
  }
  const satirCiz = (S, x, y, w, n, ara) => Array.from({length: n}, (_, k) => P(S, `M${x} ${y + k * ara}H${x + w * (k % 3 === 2 ? 0.6 : 0.95)}`, {r: 'line', w: 2.2})).join('');

  /* ---------- 1) Premedikasyon: yer, zaman, yol ve hedeflenen etki ---------- */
  function odalar(S, t) {
    const dar = S.dar, x0 = dar ? 6 : 14, g = dar ? 8 : 18, y = 12, h = dar ? 96 : 92;
    const w = (S.w - 2 * x0 - 2 * g) / 3;
    const ad = dar ? [['Ward', '/ home'], ['Holding', 'area'], ['Operating', 'theatre']] : [['Ward / home'], ['Holding area'], ['Operating theatre']];
    let s = P(S, `M${x0 + w} ${y + h - 20}H${x0 + 2 * w + 2 * g}`, {r: 'line', w: 10, op: 0.7});
    for (let k = 0; k < 3; k++) {
      const x = x0 + k * (w + g);
      s += R(S, x, y, w, h, {d: k === 1 ? 'clin-soft' : 'paper', r: k === 1 ? 'clin' : 'line', rx: 10, w: k === 1 ? 2 : 1.4});
      s += S.t(x + w / 2, y + 20, ad[k], {a: 'middle', c: 'k b', lh: 16});
    }
    const sw = dar ? 62 : 80, u = ease(t / 4.5), sx = S.lerp(x0 + w / 2, x0 + 2 * (w + g) + w / 2, u) - sw / 2;
    s += sedye(S, sx, y + h - 38, sw);
    const cx = x0 + w + g + w / 2;
    if (u > 0.35 && u < 0.75) s += C(S, cx, y + h - 34, 16 + 30 * ((t * 1.3) % 1), {d: 'none', r: 'clin', w: 2, op: 1 - ((t * 1.3) % 1)});
    const ey = y + h + 20;
    s += S.t(x0 + w / 2, ey, dar ? ['Formerly:', 'routine for everyone'] : 'Formerly: routine for everyone', {a: 'middle', c: 'k m', lh: 16});
    s += P(S, `M${x0 + 10} ${ey - 5}H${x0 + w - 10}`, {r: 'muted', w: 1.4});
    s += S.t(cx, ey, dar ? ['Today:', 'by intended effect'] : 'Today: by intended effect', {a: 'middle', c: 'k b', renk: 'clin', lh: 16});
    return s;
  }
  function ilacCihaz(S, t, i, x, y, w) {
    const u = 0.85 - 0.6 * ease((t - 0.8) / 3);
    const L = S.dar ? 130 : 120;
    let s = S.t(x, y, 'Administration', {c: 'k m'});
    if (i === 0) {
      s += S.t(x, y + 26, 'Midazolam · oral or IV', {c: 'k b'}) + siringa(S, x + 26, y + 50, L, {uc: 'agiz', u});
      s += S.t(x, y + 90, 'Dexmedetomidine · nasal', {c: 'k b'}) + siringa(S, x + 26, y + 114, L, {uc: 'burun', u, renk: 'basic'});
      const tx = x + 26 + L + 38;
      for (let k = 0; k < 6; k++) { const a = ((t * 0.9 + k / 6) % 1); s += C(S, tx + a * 26, y + 114 + (k - 2.5) * 4 * a, 1.8, {d: 'basic', r: 'none', w: 0, op: (1 - a) * (u < 0.8 ? 1 : 0)}); }
    } else if (i === 1) {
      s += S.t(x, y + 26, 'Midazolam 1–5 mg IV', {c: 'k b'}) + siringa(S, x + 26, y + 56, L, {uc: 'igne', u, igne: 0});
      const hx = x + 26 + L + 11, kx = Math.min(x + w - 40, hx + 60);
      s += P(S, `M${hx} ${y + 56}C${hx + 30} ${y + 56} ${hx + 10} ${y + 96} ${kx} ${y + 96}`, {r: 'muted', w: 2.4});
      s += P(S, `M${kx - 4} ${y + 88}l14 8 -14 8Z`, {d: 'basic-soft', r: 'basic', w: 1.3}) + P(S, `M${kx + 10} ${y + 96}h22`, {r: 'muted', w: 1.4});
      s += S.t(kx + 6, y + 126, 'IV access', {a: 'middle', c: 'k m'});
      s += S.akis([ [hx, y + 56], [hx + 18, y + 64], [hx + 22, y + 84], [kx, y + 96] ], t, {renk: 'clin', n: 4});
    } else if (i === 2) {
      s += S.t(x, y + 26, 'Fentanyl · small dose', {c: 'k b'}) + siringa(S, x + 26, y + 50, L * 0.75, {uc: 'igne', u});
      s += S.t(x, y + 90, 'Block needle or central line', {c: 'k b'});
      s += R(S, x + 6, y + 107, 22, 14, {d: 'basic-soft', r: 'basic', rx: 3}) + P(S, `M${x + 28} ${y + 114}H${x + 28 + L + 30}`, {r: 'muted', w: 1.6})
        + P(S, `M${x + 6} ${y + 114}c-10 0 -10 16 -22 18`, {r: 'basic', w: 1.6});
    } else if (i === 3) {
      s += S.t(x, y + 26, 'Glycopyrronium bromide or atropine', {c: 'k b'}) + siringa(S, x + 26, y + 56, L, {uc: 'igne', u});
      s += S.t(x, y + 96, 'antimuscarinic · before surgery', {c: 'k m'});
    } else {
      const it = [ ['NSAID', 'tablet', 'clin'], ['Paracetamol', 'tablet', 'basic'], ['Gabapentinoid', 'kapsul', 'accent'], ['Antiemetic', 'tablet', 'warn'] ];
      it.forEach(([ad, tip, c], k) => {
        const px = x + 18 + (k % 2) * (w / 2), py = y + 40 + Math.floor(k / 2) * 52, gor = ease((t - 0.4 - k * 0.6) / 0.6);
        s += G(0.25 + 0.75 * gor, (tip === 'tablet' ? tablet(S, px, py, c) : kapsul(S, px, py, c)) + S.t(px + 22, py + 5, ad, {c: 'k b'}));
      });
      s += S.t(x, y + 150, 'different combinations', {c: 'k m'});
    }
    return s;
  }
  function ilacEtki(S, t, i, x, y, w) {
    const e = ease((t - 1) / 3);
    let s = S.t(x, y, 'Target effect', {c: 'k m'});
    if (i === 0) {
      s += olcer(S, x, y + 46, w, 0.85 - 0.5 * e, 'Separation anxiety', 'warn');
      s += S.rozet(x + 52, y + 112, 'Age 2–10 years', {dolgu: 'clin-soft', renk: 'clin'}) + S.t(x + 112, y + 117, 'child and parent', {c: 'k m'});
    } else if (i === 1) {
      s += olcer(S, x, y + 46, w, 0.15 + 0.45 * e, 'Sedation', 'basic');
    } else if (i === 2) {
      s += olcer(S, x, y + 46, w, 0.8, 'Procedural pain · no opioid', 'warn', {op: 0.45, eksen: false});
      s += olcer(S, x, y + 100, w, 0.8 - 0.45 * e, 'Procedural pain · small dose of an opioid', 'clin');
    } else if (i === 3) {
      const ty = y + 80, th = 26, x1 = x + w;
      s += S.t(x, y + 30, 'Airway lumen and secretions', {c: 'k b'});
      s += P(S, `M${x} ${ty - th}C${x + w * 0.3} ${ty - th - 6} ${x + w * 0.7} ${ty - th + 6} ${x1} ${ty - th}`, {r: 'basic', w: 7, op: 0.35})
        + P(S, `M${x} ${ty + th}C${x + w * 0.3} ${ty + th - 6} ${x + w * 0.7} ${ty + th + 6} ${x1} ${ty + th}`, {r: 'basic', w: 7, op: 0.35});
      for (let k = 0; k < 7; k++) { const rx = x + 14 + k * (w - 28) / 6; s += P(S, `M${rx} ${ty - th - 3}c-9 12 -9 ${2 * th - 6} 0 ${2 * th + 6}`, {r: 'basic', w: 2.6, op: 0.55}); }
      const n = Math.round(9 - 7 * e);
      for (let k = 0; k < 9; k++) {
        const dx = x + 22 + ((k * 37) % (w - 40)), ust = k % 2 === 0, dy = ust ? ty - th + 6 : ty + th - 6;
        s += G(k < n ? 1 : 0, P(S, `M${dx} ${dy}c-6 ${ust ? 6 : -6} -3 ${ust ? 12 : -12} 0 ${ust ? 12 : -12}c3 0 6 ${ust ? -6 : 6} 0 ${ust ? -12 : 12}Z`, {d: 'warn-soft', r: 'warn', w: 1.2}));
      }
      s += S.akis([ [x + 4, ty], [x1 - 4, ty] ], t, {renk: 'basic', n: 6});
    } else {
      s += olcer(S, x, y + 46, w, 0.85 - 0.45 * e, 'Expected postoperative pain', 'warn');
      s += S.t(x, y + 112, '+ antiemetic plan', {c: 'k m'});
    }
    return s;
  }
  VIZ.kl01b_ilac_res = (el) => SEKIL.cizim(el, {
    baslik: 'Premedication in the holding area',
    giris: 'Examine nasal dexmedetomidine, which reduces separation anxiety in children. [[K7 s. 554]]',
    gorunumler: [{ ad: 'Holding area', resim: '../img/klinik/01b-hazirlik.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 490, y: 258, ad: 'Nasal dexmedetomidine', metin: 'For separation anxiety, particularly in children aged 2–10 years, nasal dexmedetomidine or midazolam can be given in the holding area. [[K7 s. 554]]' },
        { x: 310, y: 375, ad: 'Holding area with parent', metin: 'In day-case surgery, sedative drugs are given in the holding area, not on the ward, according to the intended effect. [[K7 s. 554]]' },
        { x: 775, y: 295, ad: 'Drug choice and target', metin: 'In adults, 1–5 mg IV midazolam after IV access, fentanyl for an awake block, and an antimuscarinic for airway surgery can be chosen. [[K7 s. 554]]' }
      ] }]
  });

  VIZ.kl01b_sira_res = (el) => SEKIL.cizim(el, {
    baslik: 'Anaesthesia workstation: monitor, AIMS and paper record',
    giris: 'Compare the physiological monitor, the electronic record system and bedside documentation. [[K7 s. 556–557]]',
    gorunumler: [{ ad: 'Workstation', resim: '../img/klinik/01b-aims.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 435, y: 105, ad: 'Physiological monitor', metin: 'Arterial pressure and heart rate are charted at least every five minutes. [[K7 s. 557]]' },
        { x: 715, y: 125, ad: 'AIMS electronic screen', metin: 'AIMS generates part of the record automatically; however, an artefact can pass as a real measurement and attention can be drawn away from the patient. [[K7 s. 556]]' },
        { x: 535, y: 370, ad: 'Event and procedure note', metin: 'A handwritten record is unsuited to documenting a critical event such as an arrest; a separate text note may be needed, and the timing of events is recorded carefully. [[K7 s. 557]]' },
        { x: 865, y: 345, ad: 'Attention at the bedside', metin: 'If attention shifts to the screen, it can be drawn away from the patient; the record also includes the time, dose and route of each drug, as well as blood loss and urine output. [[K7 s. 556]]' }
      ] }]
  });

  VIZ.kl01b_kanit_res = (el) => SEKIL.cizim(el, {
    baslik: 'Chest radiograph after thoracotomy · Res ipsa loquitur',
    giris: 'Identify the classic radiographic finding that, on its own, allows an inference of negligence. [[K7 s. 559]]',
    gorunumler: [{ ad: 'PA chest radiograph', resim: '../img/klinik/01b-grafi.webp', en: 1024, boy: 1372,
      noktalar: [
        { x: 955, y: 650, ad: 'Thoracotomy line', metin: 'The book\'s example is a chest radiograph taken after thoracotomy. The sutured incision line shows the schematic operative field. [[K7 s. 559]]' },
        { x: 805, y: 535, ad: 'Chest drain', metin: 'The book mentions only the bunch of keys; the drain is a schematic postoperative detail in the picture, and the inference of negligence rests on the keys, not on it. [[K7 s. 559]]' },
        { x: 760, y: 935, ad: 'Bunch of keys in the hemithorax', metin: 'Keys seen in the chest cavity on a radiograph are an example of the res ipsa loquitur doctrine: the finding points to negligence by itself. [[K7 s. 559]]' }
      ] }]
  });

  VIZ.kl01b_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'Premedication: where, by which route and for what purpose', vb: [640, 340], vbDar: [360, 470], hareket: true, sure: 7, dongu: false,
    secenek: {id: 'dal', ad: 'Clinical situation', liste: D('ilac').map((d, k) => ({d: String(k), ad: d[0]}))},
    ciz: (S, t, p) => {
      const i = +p.dal;
      if (S.dar) return odalar(S, t) + ilacCihaz(S, t, i, 18, 176, 324) + ilacEtki(S, t, i, 18, 316, 324);
      return odalar(S, t) + P(S, `M320 166V330`, {r: 'line', w: 1, k: true}) + ilacCihaz(S, t, i, 26, 168, 280) + ilacEtki(S, t, i, 344, 168, 270);
    },
    metin: (p) => D('ilac')[+p.dal][4]
  });

  /* ---------- 2) Preoperatif not: dosyada biriken sayfalar ve son kontrol ---------- */
  function onceCiz(S, i, t) {
    const dar = S.dar;
    const ax0 = dar ? 22 : 40, ax1 = S.w - (dar ? 22 : 40), ay = 30;
    const px = dar ? [ax0 + 10, ax0 + 90, ax0 + 170, ax1] : [ax0 + 20, ax0 + 160, ax0 + 300, ax1];
    let s = P(S, `M${ax0} ${ay}H${ax1}`, {r: 'line', w: 3});
    const kx = px[2] + (ax1 - px[2]) * 0.45;
    s += P(S, `M${kx - 6} ${ay + 8}l6 -16M${kx + 2} ${ay + 8}l6 -16`, {r: 'muted', w: 2});
    px.forEach((x, k) => { s += C(S, x, ay, k <= i ? 6 : 4.5, {d: k === i ? 'clin' : k < i ? 'basic' : 'paper', r: k === i ? 'clin' : 'muted'}); });
    s += S.t(ax0, ay - 12, 'Day of assessment', {c: 'k m'}) + S.t(ax1, ay - 12, 'Induction', {c: 'k b', a: 'end', renk: i === 3 ? 'clin' : 'muted'});
    const pw = dar ? 156 : 132, ph = dar ? 178 : 196;
    const yer = (k) => dar ? [14 + (k % 2) * 176, 58 + Math.floor(k / 2) * 200] : [24 + k * 152, 64];
    const bas = [ ['History · examination'], ['Consultation'], ['Plan · consent'], ['Final check'] ];
    for (let k = 0; k < 4; k++) {
      let [x, y] = yer(k);
      if (k > i) { s += sayfa(S, x, y, pw, ph, {kesik: true}) + S.t(x + pw / 2, y + ph / 2, bas[k][0], {a: 'middle', c: 'k m'}); continue; }
      const gir = k === i ? ease(t / 0.7) : 1;
      y -= (1 - gir) * 14;
      s += `<g style="opacity:${S.f(0.2 + 0.8 * gir)}">` + sayfa(S, x, y, pw, ph, {vurgu: k === i, renk: k === i ? 'clin' : 'line'}) + S.t(x + 8, y + 16, bas[k][0], {c: 'k b'});
      const ix = x + 10, iw = pw - 20, iy = y + 34;
      if (k === 0) {
        [['Drugs · allergy', 0], ['ASA', 1], ['Lab · imaging', 2]].forEach(([ad, r]) => { s += S.t(ix, iy + 10 + r * 30, ad, {c: 'k m'}) + P(S, `M${ix} ${iy + 18 + r * 30}H${ix + iw * 0.85}`, {r: 'line', w: 2}); });
        const ey = iy + 128, ew = iw;
        s += S.t(ix, ey - 16, 'ECG', {c: 'k m'});
        s += P(S, `M${ix} ${ey}h${ew * 0.18}l4 -3 4 3h${ew * 0.06}l3 4 5 -24 5 28 3 -8h${ew * 0.1}q6 -9 12 0h${ew * 0.2}`, {r: 'clin', w: 1.6});
      } else if (k === 1) {
        s += satirCiz(S, ix, iy + 6, iw, 3, 14);
        const fx = ix + 12, fy = iy + 70;
        s += C(S, fx, fy, 5, {d: 'basic', r: 'basic'}) + S.ok([ [fx + 6, fy], [ix + iw - 4, fy] ], {renk: 'muted'})
          + S.ok([ [fx + 5, fy + 4], [ix + iw - 10, fy + 44] ], {renk: 'clin', w: 2.2});
        s += S.t(ix + iw - 4, fy - 9, 'recommendation', {a: 'end', c: 'k m'}) + S.t(ix + 4, fy + 62, dar ? 'different course →' : 'different course →', {c: 'k b', renk: 'clin'})
          + S.t(ix + 4, fy + 82, 'document the reason', {c: 'k b', renk: 'clin'});
      } else if (k === 2) {
        const sec = ['General', 'Regional', 'Sedation', 'Invasive monitoring'];
        sec.forEach((ad, r) => {
          const yy = iy + 4 + r * 24;
          s += R(S, ix, yy, 13, 13, {d: 'paper', r: 'muted', rx: 2}) + S.t(ix + 20, yy + 11, ad, {c: 'k'});
          if (r === 0 || r === 3) s += G(k === i ? ease((t - 0.8 - r * 0.15) / 0.4) : 1, tik(S, ix + 6.5, yy + 6.5, 5, 'clin'));
        });
        const sy = iy + 126, sg = k === i ? ease((t - 1.6) / 1.2) : 1;
        s += P(S, `M${ix} ${sy + 6}H${ix + iw}`, {r: 'muted', w: 1});
        s += P(S, `M${ix + 4} ${sy}c8 -14 12 10 20 -2s10 -10 16 2 10 6 18 -4 8 4 14 2`, {r: 'ink', w: 1.6, op: sg});
        s += S.t(ix, sy + 24, 'patient or representative', {c: 'k m'});
      } else {
        const cx = x + pw / 2, cy = iy + 44, r = 30, ang = (k === i ? t : 1) * 1.2;
        s += C(S, cx, cy, r, {d: 'paper', r: 'clin', w: 2.4});
        for (let h = 0; h < 12; h++) { const a = h * Math.PI / 6; s += P(S, `M${cx + Math.sin(a) * (r - 4)} ${cy - Math.cos(a) * (r - 4)}L${cx + Math.sin(a) * (r - 8)} ${cy - Math.cos(a) * (r - 8)}`, {r: 'muted', w: 1.4}); }
        s += P(S, `M${cx} ${cy}L${cx + Math.sin(ang) * 22} ${cy - Math.cos(ang) * 22}`, {r: 'ink', w: 1.8}) + P(S, `M${cx} ${cy}L${cx + 12} ${cy}`, {r: 'ink', w: 2.6});
        s += tik(S, ix + 10, iy + 108, 7, 'ok') + S.t(ix + 26, iy + 112, 'no change', {c: 'k b'});
        s += S.t(ix, iy + 136, 'even if < 1 min has passed', {c: 'k m'});
      }
      s += '</g>';
    }
    return s;
  }
  VIZ.kl01b_once = (el) => SEKIL.adim(el, {
    baslik: 'Assessment record: from the findings to the check before induction', vb: [640, 280], vbDar: [360, 456], oto: false, hareket: true,
    ortak: (S, i, t) => onceCiz(S, i, t),
    adimlar: D('once').map((d) => ({ad: d[0], metin: d[4]}))
  });

  /* ---------- 3) İntraoperatif anestezi kaydı (zaman ızgarası) ---------- */
  const OLAY = [ [10, 'Ind.'], [18, 'Pos.'], [26, 'Inc.'], [85, 'Ext.'] ];
  const ILAC = [8, 10, 30, 62, 80];
  function sab(m, arrest) {
    if (arrest && m >= 55 && m <= 62) return m < 57 ? 70 : 0;
    if (arrest && m > 62 && m <= 70) return 100;
    if (m < 10) return 132; if (m < 22) return 98; if (m < 34) return 136; if (m < 84) return 120; return 138;
  }
  const kh = (m, arrest) => {
    if (arrest && m >= 55 && m <= 62) return m < 57 ? 42 : 0;
    if (arrest && m > 62 && m <= 70) return 110;
    if (m < 10) return 80; if (m < 22) return 70; if (m < 34) return 90; if (m < 84) return 74; return 92;
  };
  VIZ.kl01b_sira = (el) => SEKIL.sahne(el, {
    baslik: 'Anaesthetic record: rows and 5-minute grid', vb: [640, 372], vbDar: [360, 420], hareket: true, sure: 9,
    secenek: {id: 'dal', ad: 'Record section', liste: D('sira').map((d, k) => ({d: String(k), ad: d[0]}))},
    ciz: (S, t, p) => {
      const i = +p.dal, dar = S.dar, arrest = i === 4;
      const x0 = dar ? 58 : 100, x1 = S.w - (dar ? 8 : 14), X = (m) => x0 + (x1 - x0) * m / 90;
      const rows = [ ['Event', 10, 40], ['Drug', 52, 22], ['Fluid · blood', 78, 22], ['Loss · urine', 104, 22] ];
      const gy0 = 140, gy1 = dar ? 360 : 318, Y = (v) => gy1 - (gy1 - gy0) * (v - 20) / 180;
      const imlec = 90, cur = Math.round(RMx(t) * 90 / 5) * 5;
      const odak = [ [], [1, 2, 3], [0], ['g'], ['g', 0] ][i];
      const op = (k) => (i === 0 || odak.includes(k) ? 1 : 0.3);
      let s = R(S, x0, 6, x1 - x0, gy1 - 6, {d: 'paper', r: 'line', w: 1, rx: 2});
      for (let m = 0; m <= 90; m += 5) s += P(S, `M${X(m)} 6V${gy1}`, {r: 'line', w: m % 15 === 0 ? 1 : 0.5, op: 0.8});
      rows.forEach(([ad, y, h], k) => {
        s += P(S, `M${x0} ${y + h + 2}H${x1}`, {r: 'line', w: 0.8});
        s += S.t(x0 - 6, y + h / 2 + 5, dar ? ad.split(' · ')[0] : ad, {a: 'end', c: 'k b', renk: op(k) === 1 ? 'ink' : 'muted'});
      });
      // olaylar
      let o = '';
      OLAY.forEach(([m, ad], k) => {
        if (m > imlec) return;
        const x = X(m), yy = k % 2 ? 44 : 26;
        o += P(S, `M${x} 12V${yy - 12}`, {r: 'clin', w: 1.6}) + P(S, `M${x} 12l9 4 -9 4Z`, {d: 'clin', r: 'clin', w: 1}) + S.t(x, yy + 2, ad, {a: 'middle', c: 'k b'});
      });
      s += G(op(0), o);
      // ilaçlar, sıvı, kayıp
      let d = '';
      ILAC.forEach((m) => { if (m <= imlec) d += P(S, `M${X(m)} 56l6 7 -6 7 -6 -7Z`, {d: 'clin-soft', r: 'clin', w: 1.3}); });
      d += R(S, X(4), 84, Math.max(0, X(Math.min(imlec, 90)) - X(4)), 10, {d: 'basic-soft', r: 'basic', rx: 5, w: 1});
      if (imlec > 40) d += R(S, X(40), 84, X(Math.min(imlec, 55)) - X(40), 10, {d: 'crit-soft', r: 'crit', rx: 5, w: 1});
      for (let m = 15; m <= imlec; m += 15) d += P(S, `M${X(m)} 108v14`, {r: 'warn', w: 2.4});
      s += G(Math.min(op(1), op(2)), d);
      // monitör ızgarası
      let g = '';
      [40, 80, 120, 160].forEach((v) => { g += P(S, `M${x0} ${Y(v)}H${x1}`, {r: 'line', w: 0.5, k: true}) + S.t(x0 - 6, Y(v) + 5, String(v), {a: 'end', c: 'k m'}); });
      if (arrest && imlec >= 55) g += R(S, X(55), gy0, X(Math.min(imlec, 63)) - X(55), gy1 - gy0, {d: 'crit-soft', r: 'none', w: 0, rx: 0, op: 0.8});
      for (let m = 0; m <= Math.min(imlec, 90); m += 5) {
        const sv = sab(m, arrest), dv = sv * 0.58, hv = kh(m, arrest), x = X(m);
        if (sv > 0) g += P(S, `M${x - 5} ${Y(sv) - 7}L${x} ${Y(sv)}L${x + 5} ${Y(sv) - 7}`, {r: 'crit', w: 1.8}) + P(S, `M${x - 5} ${Y(dv) + 7}L${x} ${Y(dv)}L${x + 5} ${Y(dv) + 7}`, {r: 'crit', w: 1.8});
        if (hv > 0) g += C(S, x, Y(hv), 3, {d: 'basic', r: 'basic', w: 1});
        if (arrest && m >= 57 && m <= 62) g += S.t(x, Y(30), '×', {a: 'middle', c: 'b', renk: 'crit'});
      }
      if (i === 3 && imlec > 45) {
        const xa = X(40), xb = X(45), by = Y(178);
        g += S.ok([ [xa, by], [xb, by] ], {renk: 'accent', cift: true, w: 2}) + S.t((xa + xb) / 2, by - 8, '≤ 5 min', {a: 'middle', c: 'k b', renk: 'accent'});
      }
      s += G(i === 0 || odak.includes('g') ? 1 : 0.35, g);
      if (!dar) s += S.t(x0 - 6, gy0 + 14, ['mmHg', '/min'], {a: 'end', c: 'k m', lh: 15});
      // zaman ekseni ve imleç
      for (let m = 0; m <= 90; m += dar ? 30 : 15) s += S.t(X(m), gy1 + 18, String(m), {a: 'middle', c: 'k m'});
      s += S.t(x1, gy1 + 36, 'minute', {a: 'end', c: 'k m'});
      if (cur < 90 && (i === 3 || i === 4)) {
        const sv = sab(cur, arrest), hv = kh(cur, arrest), sag = cur > (dar ? 45 : 60);
        s += P(S, `M${X(cur)} ${gy0}V${gy1}`, {r: 'accent', w: 1.6, op: 0.8});
        s += S.t(X(cur) + (sag ? -6 : 6), gy1 - 10, sv > 0 ? `min ${cur} · ${sv}/${Math.round(sv * 0.58)} · ${hv}` : `min ${cur} · arrest`, {a: sag ? 'end' : undefined, c: 'k b', renk: 'accent'});
      }
      // seçime özgü işaretler
      if (i === 0) {
        s += R(S, X(0) + 1, 7, X(5) - X(0) - 2, gy1 - 8, {d: 'ok-soft', r: 'none', w: 0, rx: 0, op: 0.6}) + tik(S, X(2.5), 34, 5, 'ok') + tik(S, X(2.5), 66, 5, 'ok');
        s += S.t(X(6), gy0 + 18, dar ? ['Equipment check ✓', 'reassessment ✓'] : 'Equipment check ✓ · reassessment before induction ✓', {c: 'k b', renk: 'ok', lh: 17});
      } else if (i === 1 && imlec > 30) {
        s += S.t(X(31), 50, dar ? 'time·dose·route' : 'time · dose · route', {c: 'k b', renk: 'clin'});
      } else if (i === 2 && imlec > 10) {
        const nx = X(dar ? 34 : 30), ny = gy0 + 10;
        s += sayfa(S, nx, ny, dar ? 92 : 120, 58, {vurgu: true, renk: 'clin'}) + S.t(nx + 6, ny + 15, 'Procedure note', {c: 'k b'}) + S.t(nx + 6, ny + 40, dar ? 'intubation' : 'intubation · catheter', {c: 'k m'});
        s += S.ok([ [nx, ny + 30], [X(10) + 4, 40] ], {renk: 'clin', w: 1.6});
      } else if (i === 4 && imlec > 62) {
        const nx = X(dar ? 66 : 68), ny = gy0 + 4;
        s += sayfa(S, nx, ny, dar ? 78 : 112, 58, {vurgu: true, renk: 'crit'}) + S.t(nx + 6, ny + 15, 'Event note', {c: 'k b'}) + S.t(nx + 6, ny + 40, dar ? 'saatler' : 'times · sequence', {c: 'k m'});
        s += S.t(X(59), gy1 - 8, 'Arrest', {a: 'middle', c: 'k b', renk: 'crit'});
      }
      // gösterge
      if (!dar) s += P(S, `M${x0 - 92} ${gy1 - 30}l4 5 4 -5`, {r: 'crit', w: 1.8}) + S.t(x0 - 78, gy1 - 24, 'KB', {c: 'k m'}) + C(S, x0 - 88, gy1 - 6, 3, {d: 'basic', r: 'basic'}) + S.t(x0 - 78, gy1 - 1, 'KH', {c: 'k m'});
      return s;
    },
    metin: (p) => D('sira')[+p.dal][4]
  });
  const RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function RMx(t) { return RM || t > 90 ? 1 : Math.min(1, t / 8); }

  /* ---------- 4) Derlenme kaydı: devir, çıkış ve 48 saat penceresi ---------- */
  function sonraCiz(S, i, t) {
    const dar = S.dar;
    const seg = dar ? [ [8, 80, 'Operating', ''], [86, 170, 'PACU', ''], [176, 352, 'Ward', ''] ] : [ [16, 136, 'Operating theatre', ''], [144, 296, 'PACU', ''], [304, 624, 'Ward (inpatient)', ''] ];
    let s = '';
    seg.forEach(([a, b, ad, ad2], k) => {
      const on = (i === 0 && k < 2) || (i === 1 && k === 1) || (i === 2 && k === 2);
      s += R(S, a, 10, b - a, 66, {d: on ? 'clin-soft' : 'paper', r: on ? 'clin' : 'line', rx: 8, w: on ? 2 : 1.2});
      s += S.t((a + b) / 2, 30, ad2 ? [ad, ad2] : ad, {a: 'middle', c: 'k b', lh: 15});
    });
    // zaman ekseni (ameliyathane ve PACU ölçeksiz, servis saat ölçekli)
    const ay = 102, w0 = seg[2][0] + 6, w1 = seg[2][1] - 30, H = (h) => w0 + (w1 - w0) * h / 48;
    s += P(S, `M${seg[0][0]} ${ay}H${seg[2][1]}`, {r: 'muted', w: 2});
    s += P(S, `M${seg[1][1] + 1} ${ay - 7}l4 14M${seg[1][1] + 6} ${ay - 7}l4 14`, {r: 'muted', w: 1.6});
    if (i === 2) s += R(S, H(0), ay - 9, H(48) - H(0), 18, {d: 'clin-soft', r: 'clin', rx: 4, w: 1.4});
    [0, 12, 24, 36, 48].forEach((h) => { if (dar && (h === 12 || h === 36)) return; s += P(S, `M${H(h)} ${ay - 4}v8`, {r: 'muted', w: 1.4}) + S.t(H(h), ay + 24, String(h), {a: 'middle', c: 'k m'}); });
    s += S.t(H(48) + (dar ? 4 : 8), ay + 24, 'h', {c: 'k m'});
    // sedye
    const sw = dar ? 50 : 70;
    const sx = i === 0 ? S.lerp(seg[0][0] + 6, seg[1][0] + 14, ease(t / 2.5)) : i === 1 ? seg[1][0] + 14 : S.lerp(seg[2][0] + 8, seg[2][0] + 8 + (dar ? 40 : 90), ease(t / 3));
    s += sedye(S, sx, 46, sw);
    const dy = 146;
    if (i === 0) {
      // hasta başı monitörü: EKG ve pulse oksimetre dalgası akar
      const mx = dar ? 20 : 40, mw = dar ? 320 : 300, mh = dar ? 140 : 128;
      s += R(S, mx, dy, mw, mh, {d: 'ink', r: 'ink', rx: 10, w: 1}) + R(S, mx + 10, dy + 10, mw - 20, mh - 20, {d: 'paper', r: 'line', rx: 4, op: 0.12});
      const ekg = [], pl = [];
      for (let k = 0; k <= 120; k++) {
        const u = k / 120, ph = (u * 4 + t * 0.8) % 1, xx = mx + 18 + u * (mw - 36);
        const e = ph > 0.42 && ph < 0.46 ? -26 : ph > 0.46 && ph < 0.5 ? 10 : ph > 0.2 && ph < 0.3 ? -4 * Math.sin((ph - 0.2) * 31.4) : ph > 0.62 && ph < 0.78 ? -7 * Math.sin((ph - 0.62) * 19.6) : 0;
        ekg.push([xx, dy + 46 + e]);
        pl.push([xx, dy + mh - 30 - 16 * Math.max(0, Math.sin(((u * 4 + t * 0.8 - 0.1) % 1) * Math.PI)) ** 1.5]);
      }
      s += P(S, S.d(ekg), {r: 'ok', w: 1.8}) + P(S, S.d(pl), {r: 'accent', w: 1.8});
      const lx = dar ? mx : mx + mw + 24, ly = dar ? dy + mh + 26 : dy + 14;
      s += S.t(lx, ly, 'Condition at handover is recorded', {c: 'k b'}) + S.t(lx, ly + 22, 'The anaesthetist stays with the patient until', {c: 'k'}) + S.t(lx, ly + 42, 'vital signs are normal and stable', {c: 'k'});
      s += S.t(lx, ly + (dar ? 66 : 74), 'If not stable: handover to another physician', {c: 'k m'});
    } else if (i === 1) {
      const ox = (seg[1][0] + seg[1][1]) / 2, oy = 82;
      const hedef = dar ? [ [50, 'Day case', 'alan'], [135, 'Ward', ''], [220, 'ICU', ''], [305, 'Home', ''] ] : [ [150, 'Day-case area', ''], [290, 'Ward', ''], [430, 'Intensive care', ''], [570, 'Home', ''] ];
      const ty = dy + 70;
      hedef.forEach(([hx, ad, ad2], k) => {
        const yol = [ [ox, oy], [ox, dy + 10], [hx, dy + 30], [hx, ty - 22] ];
        s += S.ok(yol, {renk: 'muted', w: 1.6}) + S.akis(yol, t + k * 0.3, {renk: 'clin', n: 2});
        if (k === 3) s += P(S, `M${hx - 20} ${ty + 4}L${hx} ${ty - 14}L${hx + 20} ${ty + 4}M${hx - 14} ${ty - 2}V${ty + 22}H${hx + 14}V${ty - 2}`, {r: 'basic', w: 2, d: 'basic-soft'});
        else if (k === 2) s += R(S, hx - 20, ty - 12, 40, 28, {d: 'ink', r: 'ink', rx: 4}) + P(S, `M${hx - 15} ${ty + 2}h8l3 -8 4 14 3 -6h12`, {r: 'ok', w: 1.6});
        else s += sedye(S, hx - 24, ty - 2, 48);
        s += S.t(hx, ty + 46, ad2 ? [ad, ad2] : ad, {a: 'middle', c: 'k b', lh: 16});
      });
      s += S.t(dar ? 14 : 24, dy + (dar ? 150 : 150), dar ? ['Discharge note: recovery, complications,', 'final status, destination'] : 'Discharge note: recovery, complications, final status, destination', {c: 'k m', lh: 17});
    } else {
      const hx = H(48 * ((t * 0.12) % 1));
      s += P(S, `M${hx - 9} ${ay - 26}h18v22h-18Z`, {d: 'paper', r: 'clin', w: 1.6}) + P(S, `M${hx - 5} ${ay - 18}h10M${hx - 5} ${ay - 12}h7`, {r: 'clin', w: 1.2});
      const kx = dar ? 20 : 40, ky = dy + 10;
      s += S.t(kx, ky, dar ? 'At least one assessment within 48 h' : 'At least one recovery assessment within 48 hours', {c: 'k b', renk: 'clin'});
      [['General condition', 'basic'], ['Anaesthesia-related complication?', 'warn'], ['Measures taken / treatment', 'clin']].forEach(([ad, c], k) => {
        const yy = ky + 34 + k * 36;
        s += C(S, kx + 10, yy - 5, 9, {d: c + '-soft', r: c}) + tik(S, kx + 10, yy - 5, 4, c) + S.t(kx + 28, yy, ad, {c: 'k'});
      });
      s += S.t(kx, ky + 150, 'The period starts at PACU discharge', {c: 'k m'});
    }
    return s;
  }
  VIZ.kl01b_sonra = (el) => SEKIL.adim(el, {
    baslik: 'Timeline from handover to ward assessment', vb: [640, 318], vbDar: [360, 400], oto: false, hareket: true,
    ortak: (S, i, t) => sonraCiz(S, i, t),
    adimlar: D('sonra').map((d) => ({ad: d[0], metin: d[4]}))
  });

  /* ---------- 5) İhmal iddiası: dört halkalı zincir ---------- */
  function halka(S, cx, cy, w, h, durum, t) {
    const c = durum === 2 ? 'clin' : durum === 1 ? 'basic' : 'muted';
    const pul = durum === 2 ? 1 + 0.6 * Math.sin(t * 4) : 0;
    const rx = Math.min(w, h) / 2;
    return R(S, cx - w / 2, cy - h / 2, w, h, {d: 'none', r: c, w: 10 + pul, rx, op: durum ? 1 : 0.45})
      + R(S, cx - w / 2, cy - h / 2, w, h, {d: 'none', r: durum ? c + '-soft' : 'paper', w: 4, rx});
  }
  function olguCiz(S, i, t) {
    const dar = S.dar, ad = ['Duty', 'Breach', 'Harm', 'Causation'];
    let s = '';
    if (!dar) {
      const xs = [100, 240, 380, 520], y = 46;
      for (let k = 0; k < 3; k++) s += R(S, xs[k] + 46, y - 7, 48, 14, {d: 'none', r: k < i ? 'basic' : 'muted', w: 5, rx: 7, op: k < i ? 1 : 0.45});
      xs.forEach((x, k) => { s += halka(S, x, y, 132, 54, k < i ? 1 : k === i ? 2 : 0, t) + S.t(x, y + 5, ad[k], {a: 'middle', c: 'b', renk: k > i ? 'muted' : 'ink'}); });
      s += S.t(320, 100, 'The plaintiff must show all four together', {a: 'middle', c: 'k m'});
    } else {
      const ys = [30, 88, 146, 204], x = 52;
      for (let k = 0; k < 3; k++) s += R(S, x - 7, ys[k] + 22, 14, 36, {d: 'none', r: k < i ? 'basic' : 'muted', w: 5, rx: 7, op: k < i ? 1 : 0.45});
      ys.forEach((y, k) => { s += halka(S, x, y, 44, 50, k < i ? 1 : k === i ? 2 : 0, t) + S.t(x + 40, y + 6, ad[k], {c: 'b', renk: k > i ? 'muted' : 'ink'}); });
      s += S.t(200, 120, ['All four together', 'must be shown'], {a: 'middle', c: 'k m', lh: 17});
    }
    const x0 = dar ? 16 : 30, y0 = dar ? 262 : 128, w = dar ? 328 : 580;
    s += P(S, `M${x0} ${y0}H${x0 + w}`, {r: 'line', w: 1, k: true});
    if (i === 0) {
      // stetoskop (hekim) ve hasta yatağı arasında mesleki ilişki
      const sx = x0 + (dar ? 40 : 90), sy = y0 + 70, bx = x0 + w - (dar ? 90 : 160);
      s += P(S, `M${sx - 14} ${sy - 40}c0 22 4 30 14 34c10 -4 14 -12 14 -34`, {r: 'basic', w: 2.6}) + C(S, sx - 14, sy - 42, 3, {d: 'basic', r: 'basic'}) + C(S, sx + 14, sy - 42, 3, {d: 'basic', r: 'basic'})
        + P(S, `M${sx} ${sy - 6}c0 24 26 22 26 40`, {r: 'basic', w: 2.6}) + C(S, sx + 26, sy + 42, 9, {d: 'basic-soft', r: 'basic', w: 2.4});
      s += sedye(S, bx, sy - 6, dar ? 74 : 110);
      s += S.t(sx + 4, sy + 74, 'Physician', {a: 'middle', c: 'k b'}) + S.t(bx + (dar ? 37 : 55), sy + 74, 'Patient', {a: 'middle', c: 'k b'});
      const yol = [ [sx + 44, sy + 10], [bx - 12, sy + 10] ];
      s += S.ok(yol, {renk: 'clin', cift: true, w: 2}) + S.akis(yol, t, {renk: 'clin', n: 3}) + S.akis(yol, t + 0.5, {renk: 'clin', n: 3, ters: true});
      s += S.t((sx + 44 + bx - 12) / 2, sy - 2, 'professional relationship', {a: 'middle', c: 'k b', renk: 'clin'});
      s += S.t((sx + 44 + bx - 12) / 2, sy + 34, dar ? ['→ duty to meet the', 'standard of care'] : '→ duty to meet the standard of care', {a: 'middle', c: 'k', lh: 17});
    } else if (i === 1) {
      const ax = x0 + 10, aw = w - 20, ay = y0 + (dar ? 120 : 110), A = (v) => ax + aw * v;
      s += R(S, A(0), ay - 10, A(0.62) - A(0), 20, {d: 'crit-soft', r: 'none', w: 0, rx: 0, op: 0.7});
      s += P(S, `M${A(0)} ${ay}H${A(1)}`, {r: 'ink', w: 2}) + S.t(A(0), ay + 30, 'low', {c: 'k m'}) + S.t(A(1), ay + 30, 'high', {c: 'k m', a: 'end'});
      const esik = [ [0.4, dar ? ['General practitioner', 'beklentisi'] : 'Expected of a general practitioner', 'muted', -58], [0.62, dar ? ['Anaesthetist', 'beklentisi'] : 'Expected of an anaesthetist', 'clin', -30], [0.95, dar ? ['Ideal', '(aranmaz)'] : 'Ideal (not required)', 'muted', -58] ];
      esik.forEach(([v, ad, c, oy]) => { s += P(S, `M${A(v)} ${ay - 14}V${ay + 14}`, {r: c, w: c === 'clin' ? 3 : 1.6, k: v > 0.9}) + S.t(A(v), ay + oy - (dar ? 0 : 0), ad, {a: v > 0.9 ? 'end' : 'middle', c: 'k b', renk: c, lh: 16}); });
      const v = 0.8 - 0.3 * ease((t - 0.6) / 2.4), ihlal = v < 0.62;
      s += P(S, `M${A(v)} ${ay + 14}l-8 14h16Z`, {d: ihlal ? 'crit' : 'ok', r: ihlal ? 'crit' : 'ok', w: 1});
      s += S.t(A(v), ay + 48, ihlal ? 'Care provided: breach' : 'Care provided', {a: 'middle', c: 'k b', renk: ihlal ? 'crit' : 'ok'});
    } else if (i === 2) {
      const gx = x0 + (dar ? 60 : 130), ox = x0 + w - (dar ? 90 : 210), yy = y0 + 70;
      let dal = `M${gx - 50} ${yy}`;
      for (let k = 0; k < 24; k++) dal += `L${gx - 50 + k * 4.3} ${yy + (k % 2 ? -1 : 1) * (6 + 14 * Math.abs(Math.sin(k * 0.9 + t * 3)))}`;
      s += P(S, dal, {r: 'warn', w: 2});
      s += S.t(gx, yy + 54, 'General damages', {a: 'middle', c: 'k b'}) + S.t(gx, yy + 74, 'pain · suffering', {a: 'middle', c: 'k m'});
      const n = 6 - Math.floor(5 * ease((t - 0.5) / 3));
      for (let k = 0; k < 6; k++) s += G(k < n ? 1 : 0.15, `<ellipse cx="${ox}" cy="${yy + 30 - k * 9}" rx="26" ry="7" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.4"/>`);
      s += S.t(ox, yy + 54, 'Special damages', {a: 'middle', c: 'k b'}) + S.t(ox, yy + 74, 'loss of income', {a: 'middle', c: 'k m'});
      s += S.t(x0 + w / 2, y0 + 172, dar ? ['Case: permanent loss,', 'could not return to work'] : 'Case: permanent neuropsychological deficits, could not return to work', {a: 'middle', c: 'k b', renk: 'clin', lh: 17});
    } else {
      const lx = x0 + (dar ? 6 : 10), ex = x0 + w - (dar ? 24 : 40), y1 = y0 + 52, y2 = y0 + 128, mx = dar ? lx + 116 : lx + 230;
      s += S.t(lx, y1 - 22, 'Actual', {c: 'k b'}) + S.t(lx, y2 - 22, 'Without the breach', {c: 'k b'});
      s += C(S, mx, y1, 9, {d: 'crit', r: 'crit'}) + S.t(mx, y1 + 30, 'breach', {a: 'middle', c: 'k m'});
      s += S.ok([ [lx, y1], [mx - 11, y1] ], {renk: 'muted'}) + S.ok([ [mx + 11, y1], [ex - 14, y1] ], {renk: 'clin', w: 3}) + S.akis([ [mx + 11, y1], [ex - 14, y1] ], t, {renk: 'crit', n: 3});
      s += P(S, `M${ex - 10} ${y1 - 12}l12 12 -12 12 -12 -12Z`, {d: 'warn-soft', r: 'warn'}) + S.t(ex, y1 + 30, 'harm', {a: 'middle', c: 'k m'});
      s += S.t((mx + ex) / 2, y1 - 10, 'proximate cause', {a: 'middle', c: 'k b', renk: 'clin'});
      s += C(S, mx, y2, 9, {d: 'paper', r: 'muted', w: 1.6}) + S.ok([ [lx, y2], [ex - 14, y2] ], {renk: 'muted', w: 1.6}) + S.t(ex - 2, y2 + 6, '?', {a: 'middle', c: 'b', renk: 'clin'});
      s += S.t(x0 + w / 2, y0 + 172, 'Burden of proof generally on the plaintiff', {a: 'middle', c: 'k m'});
    }
    return s;
  }
  VIZ.kl01b_olgu = (el) => SEKIL.adim(el, {
    baslik: 'Malpractice claim: a chain with four links', vb: [640, 320], vbDar: [360, 450], oto: false, hareket: true,
    ortak: (S, i, t) => olguCiz(S, i, t),
    adimlar: D('olgu').map((d) => ({ad: d[0], metin: d[4]}))
  });

  /* ---------- 6) Res ipsa loquitur ve kanıtların ağır basması: terazi ---------- */
  function anahtar(S, x, y, r, a) {
    return `<g transform="rotate(${a} ${x} ${y})">${C(S, x, y, r, {d: 'none', r: 'paper', w: 3.4})}${P(S, `M${x + r} ${y}h${r * 3.2}v${r * 0.9}m-${r * 0.9} -${r * 0.9}v${r * 0.7}m-${r * 0.8} -${r * 0.7}v${r * 0.9}`, {r: 'paper', w: 3})}</g>`;
  }
  function terazi(S, cx, cy, L, aci, sol, sag, solAd, sagAd) {
    const a = aci * Math.PI / 180, lx = cx - L * Math.cos(a), ly = cy + L * Math.sin(a), rx = cx + L * Math.cos(a), ry = cy - L * Math.sin(a);
    let s = P(S, `M${cx - 46} ${cy + 168}h92l-14 -14h-64Z`, {d: 'line', r: 'muted', w: 1.4}) + P(S, `M${cx} ${cy}V${cy + 154}`, {r: 'muted', w: 5});
    s += P(S, `M${lx} ${ly}L${rx} ${ry}`, {r: 'ink', w: 5}) + C(S, cx, cy, 7, {d: 'paper', r: 'ink', w: 2});
    const kefe = (x, y, yuk, c, ad) => {
      const by = y + 76;
      let k = P(S, `M${x} ${y}L${x - 46} ${by}M${x} ${y}L${x + 46} ${by}`, {r: 'muted', w: 1.2}) + P(S, `M${x - 52} ${by}Q${x} ${by + 34} ${x + 52} ${by}Z`, {d: c + '-soft', r: c, w: 1.8});
      const hh = 6 + 46 * yuk;
      k += P(S, `M${x - 22} ${by}l5 -${hh}h34l5 ${hh}Z`, {d: c, r: c, w: 1, op: 0.85}) + C(S, x, by - hh - 5, 5, {d: 'none', r: c, w: 2.4});
      return k + S.t(x, by + 46, ad, {a: 'middle', c: 'k b', lh: 16});
    };
    return s + kefe(lx, ly, sol, 'crit', solAd) + kefe(rx, ry, sag, 'basic', sagAd);
  }
  VIZ.kl01b_kanit = (el) => SEKIL.sahne(el, {
    baslik: 'Does the finding speak for itself? Preponderance of the evidence', vb: [640, 340], vbDar: [360, 560],
    secenek: {id: 'dal', ad: 'Event', liste: D('kanit').map((d, k) => ({d: String(k), ad: d[0]}))},
    param: [{id: 'o', ad: 'Probability shown by the plaintiff (arrest case)', min: 10, max: 90, adim: 5, deger: 40, birim: '%'}],
    ciz: (S, t, p) => {
      const i = +p.dal, dar = S.dar;
      const fx = dar ? 90 : 30, fy = 14, fw = 180, fh = 156;
      let s = R(S, fx, fy, fw, fh, {d: 'ink', r: 'ink', rx: 8, w: 1});
      if (i === 0) {
        s += P(S, `M${fx + 86} ${fy + 26}C${fx + 46} ${fy + 30} ${fx + 22} ${fy + 90} ${fx + 30} ${fy + 140}C${fx + 56} ${fy + 146} ${fx + 78} ${fy + 138} ${fx + 84} ${fy + 120}Z`, {d: 'muted', r: 'paper', w: 1, op: 0.35})
          + P(S, `M${fx + 94} ${fy + 26}C${fx + 134} ${fy + 30} ${fx + 158} ${fy + 90} ${fx + 150} ${fy + 140}C${fx + 124} ${fy + 146} ${fx + 102} ${fy + 138} ${fx + 96} ${fy + 120}Z`, {d: 'muted', r: 'paper', w: 1, op: 0.35});
        s += C(S, fx + 132, fy + 82, 7, {d: 'none', r: 'paper', w: 2.6}) + anahtar(S, fx + 132, fy + 89, 6, 70) + anahtar(S, fx + 130, fy + 88, 6, 120) + anahtar(S, fx + 134, fy + 88, 6, 30);
        s += S.t(fx + fw / 2, fy + fh + 22, dar ? 'Radiograph after thoracotomy' : 'Radiograph after thoracotomy', {a: 'middle', c: 'k b'});
      } else {
        const ekg = [];
        for (let k = 0; k <= 80; k++) { const u = k / 80, xx = fx + 12 + u * (fw - 24); const ph = (u * 3) % 1; ekg.push([xx, fy + 60 + (u < 0.5 ? (ph > 0.4 && ph < 0.45 ? -26 : ph > 0.45 && ph < 0.5 ? 8 : 0) : 0)]); }
        s += P(S, S.d(ekg), {r: 'ok', w: 1.8}) + S.t(fx + fw - 14, fy + 112, 'arrest', {a: 'end', c: 'k b', renk: 'crit'});
        s += S.t(fx + fw / 2, fy + fh + 22, dar ? ['Laparoscopic cholecystectomy'] : 'Laparoscopic cholecystectomy', {a: 'middle', c: 'k b'});
      }
      const aci = i === 0 ? 14 : S.clamp((p.o - 50) * 0.35, -14, 14);
      const sol = i === 0 ? 1 : p.o / 100, sag = i === 0 ? 0.1 : 1 - p.o / 100;
      const tx = dar ? 180 : 450, ty = dar ? 260 : 60, L = dar ? 110 : 120;
      s += terazi(S, tx, ty, L, aci, sol, sag, 'Negligence', dar ? ['Other', 'cause'] : ['Outside control', 'cause']);
      const ok = i === 0 || p.o > 50;
      const yy = dar ? 520 : 316;
      s += S.t(tx, yy, i === 0 ? 'The finding alone is enough' : ok ? `${p.o}% > 50%: preponderance` : `${p.o}%: no preponderance`, {a: 'middle', c: 'b', renk: ok ? 'crit' : 'muted'});
      if (!dar) s += S.t(fx + fw / 2, 230, i === 0 ? ['Res ipsa loquitur:', 'the thing speaks for itself'] : ['An arrest alone is', 'not evidence of negligence'], {a: 'middle', c: 'k b', renk: 'clin', lh: 18});
      else s += S.t(tx, 216, i === 0 ? 'Res ipsa loquitur' : 'An arrest alone is not enough', {a: 'middle', c: 'k b', renk: 'clin'});
      return s;
    },
    metin: (p) => {
      const i = +p.dal;
      if (i === 0) return D('kanit')[0][4];
      return D('kanit')[1][4] + ' ' + (p.o > 50
        ? 'The probability on the slider is above 50%: in a civil lawsuit, a preponderance of the evidence is enough, that is, the existence of the link must be more likely than its absence. [[K7 s. 560]]'
        : 'The probability on the slider does not exceed 50%: unless the existence of the link can be shown to be more likely than its absence, causation is not established. [[K7 s. 560]]');
    }
  });
})();
