(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1}${o.kesik ? ';stroke-dasharray:5 4' : ''};stroke-linejoin:round;stroke-linecap:round"/>`;
  const elips = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1}${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const gs = (u, c, w, a) => a * Math.exp(-(((u - c) / w) ** 2));
  const ekgF = (u) => gs(u, 0.15, 0.035, 0.12) + gs(u, 0.3, 0.008, -0.12) + gs(u, 0.33, 0.011, 1) + gs(u, 0.365, 0.01, -0.25) + gs(u, 0.6, 0.06, 0.28);
  const plethF = (u) => gs(u, 0.3, 0.09, 1) + gs(u, 0.52, 0.07, 0.3);
  const solF = (u) => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);
  const yumus = (u) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
  /* dalga izi: x0→x1, taban y, genlik a, bir döngü L px, faz px */
  function iz(S, x0, x1, y, a, L, faz, fn, o) {
    const pts = [];
    for (let x = x0; x <= x1; x += 2) { let u = ((x - x0 + faz) / L) % 1; if (u < 0) u += 1; pts.push([x, y - a * fn(u)]); }
    return S.cizgi(pts, o);
  }
  /* termometre: x orta, y üst, h tüp boyu, oran 0..1 */
  function termometre(S, x, y, h, oran, renk) {
    let s = S.kutu(x - 7, y, 14, h + 6, { r: 7, dolgu: 'paper', renk: 'ink', w: 1.5 });
    const hm = Math.max(4, oran * (h - 8));
    s += S.kutu(x - 3.5, y + h - hm, 7, hm + 10, { r: 3, dolgu: renk, renk: 'none', w: 0 });
    s += S.daire(x, y + h + 12, 12, { dolgu: renk, renk: 'ink', w: 1.5 });
    for (let k = 1; k < 6; k++) s += S.cizgi([[x + 7, y + (h * k) / 6], [x + 12, y + (h * k) / 6]], { renk: 'muted', w: 1.2 });
    return s;
  }
  /* enjektör: gövde x→x+L, eksen y, itme 0..1 (piston ilerler), renk sıvı */
  function siringa(S, x, y, L, itme, renk) {
    const px = x + 6 + itme * (L - 26);
    let s = S.kutu(x, y - 11, L, 22, { r: 3, dolgu: 'paper', renk: 'none', w: 0 });
    s += S.kutu(px, y - 9, x + L - px - 1, 18, { r: 2, dolgu: renk + '-soft', renk: 'none', w: 0 });
    s += S.kutu(px - 5, y - 10, 7, 20, { r: 2, dolgu: 'ink', renk: 'ink', w: 1 });
    const rx = px - 5 - L * 0.62;
    s += S.cizgi([[rx, y], [px - 5, y]], { renk: 'muted', w: 4 });
    s += S.cizgi([[rx, y - 12], [rx, y + 12]], { renk: 'ink', w: 3.5 });
    s += S.kutu(x, y - 11, L, 22, { r: 3, dolgu: 'none', renk: 'ink', w: 1.6 });
    s += S.cizgi([[x, y - 18], [x, y + 18]], { renk: 'ink', w: 3 });
    for (let k = 1; k < 8; k++) s += S.cizgi([[x + (L * k) / 8, y - 11], [x + (L * k) / 8, y - 5]], { renk: 'muted', w: 1 });
    s += S.kutu(x + L, y - 5, 12, 10, { r: 2, dolgu: 'line', renk: 'ink', w: 1.2 });
    s += S.cizgi([[x + L + 12, y], [x + L + 48, y]], { renk: 'muted', w: 1.4 });
    return s;
  }
  /* orofaringeal (Guedel) airway: x,y flanş ortası, k ölçek */
  function guedel(S, x, y, k, renk) {
    let s = S.kutu(x - 15 * k, y - 4 * k, 30 * k, 8 * k, { r: 3, dolgu: renk, renk: 'ink', w: 1.3 });
    const d = `M${S.f(x)} ${S.f(y + 4 * k)}L${S.f(x)} ${S.f(y + 14 * k)}C${S.f(x)} ${S.f(y + 48 * k)} ${S.f(x + 40 * k)} ${S.f(y + 58 * k)} ${S.f(x + 50 * k)} ${S.f(y + 28 * k)}`;
    s += yol(S, d, { renk: 'ink', w: 12 * k });
    s += yol(S, d, { renk: renk, w: 9 * k });
    s += yol(S, d, { renk: 'paper', w: 2.4 * k });
    return s;
  }
  /* sedye (hasta yok): ox,oy sol üst, k ölçek, aci derece (baş bölümü) */
  function sedye(S, ox, oy, k, aci) {
    let g = '';
    g += yol(S, 'M0 62L220 62', { renk: 'ink', w: 3 });
    g += yol(S, 'M34 62L26 92M186 62L194 92', { renk: 'ink', w: 3 });
    g += `<circle cx="26" cy="99" r="8" style="fill:${S.renk('muted')};stroke:${S.renk('ink')};stroke-width:1.5"/><circle cx="194" cy="99" r="8" style="fill:${S.renk('muted')};stroke:${S.renk('ink')};stroke-width:1.5"/>`;
    g += yol(S, 'M96 54L96 62M160 54L160 62', { renk: 'ink', w: 2.5 });
    g += yol(S, 'M92 38L220 38L220 54L92 54Z', { dolgu: 'basic-soft', renk: 'basic', w: 1.8 });
    g += yol(S, 'M118 26L210 26M126 26L126 38M200 26L200 38', { renk: 'muted', w: 2.4 });
    g += `<g transform="rotate(${S.f(aci)} 92 46)">${yol(S, 'M0 38L92 38L92 54L0 54Z', { dolgu: 'basic-soft', renk: 'basic', w: 1.8 })}${elips(S, 26, 31, 22, 8, { dolgu: 'paper', renk: 'muted', w: 1.4 })}</g>`;
    g += `<circle cx="92" cy="46" r="3" style="fill:${S.renk('ink')}"/>`;
    return `<g transform="translate(${S.f(ox)} ${S.f(oy)}) scale(${k})">${g}</g>`;
  }

  /* ---------- 1) PACU varış, izlem ve devir basamakları ---------- */
  const IZ_AD = ['Arrival', 'Periodic monitoring', 'Handover (5 items)', 'O₂ and regional anaesthesia'];
  const IZ_METIN = [
    'On arrival in the PACU, airway patency, vital signs, oxygenation and level of consciousness are assessed; temperature is measured at least once, and pain, nausea or vomiting, hydration and output (urine, drainage and bleeding) are assessed. [[K7 s. 2428]]',
    'Blood pressure, heart rate and respiratory rate are measured at least every 5 min for the first 15 min or until stable, then every 15 min; SpO₂ and ECG are monitored continuously in all patients, and in awake patients head lift and hand grip strength are checked. [[K7 s. 2428]]',
    'Once the initial vital signs have been recorded, the anaesthesia practitioner gives the nurse a 5-item handover report: preoperative history and communication problems, intraoperative events, expected problems, PACU medication needs and postoperative orders. [[K7 s. 2428–2429]]',
    'On emergence from general anaesthesia, all patients receive supplemental O₂ and SpO₂ monitoring; raising the head of the bed before the patient responds may cause obstruction, so the airway adjunct is left in place. After regional anaesthesia, regression of sensory and motor block is recorded. The arm is protected after a brachial plexus block, and blood pressure and bladder function are monitored after a neuraxial block. [[K7 s. 2429]]'
  ];

  /* 1a: başucu monitörü + ilk değerlendirme */
  function izVaris(S, t) {
    const dar = S.dar;
    const mx = dar ? 10 : 18, my = dar ? 8 : 14, mw = dar ? 340 : 366, mh = dar ? 206 : 236;
    let s = S.kutu(mx, my, mw, mh, { r: 14, dolgu: 'chip', renk: 'muted', w: 2 });
    const sx = mx + 12, sy = my + 12, sw = mw - 24, sh = mh - 40;
    s += S.kutu(sx, sy, sw, sh, { r: 6, dolgu: 'paper', renk: 'line', w: 1.4 });
    s += S.daire(mx + mw - 26, my + mh - 14, 6, { dolgu: 'line', renk: 'muted', w: 1.2 }) + S.daire(mx + mw - 46, my + mh - 14, 4, { dolgu: 'ok', renk: 'ok', w: 1 });
    const tx1 = sx + sw - (dar ? 104 : 120), rh = sh / 4, faz = t * 90;
    const kanal = [
      { ad: 'ECG', not: 'continuous', renk: 'ok', fn: ekgF, a: 0.62, L: 70 },
      { ad: 'SpO₂', not: 'continuous', renk: 'basic', fn: plethF, a: 0.5, L: 70 },
      { ad: 'BP · HR · RR', not: 'intermittent', renk: 'clin', fn: solF, a: 0.36, L: 120 },
      { ad: 'Temp', not: 'at least 1 reading', renk: 'warn', fn: null }
    ];
    kanal.forEach((k, i) => {
      const yc = sy + rh * i + rh * 0.62;
      s += S.t(sx + 8, sy + rh * i + 16, k.ad, { c: 'b k', renk: k.renk });
      if (k.fn) s += iz(S, sx + 8, tx1 - 8, yc + 6, rh * k.a, k.L, faz * (k.fn === solF ? 0.4 : 1), k.fn, { renk: k.renk, w: 2 });
      else { const hx = sx + 60, hy = yc - 2; s += S.kutu(hx, hy - 6, 110, 12, { r: 6, dolgu: 'paper', renk: 'ink', w: 1.4 }) + S.kutu(hx + 2, hy - 3, 60, 6, { r: 3, dolgu: 'warn', renk: 'none', w: 0 }) + S.daire(hx, hy, 9, { dolgu: 'warn', renk: 'ink', w: 1.4 }); for (let k = 1; k < 6; k++) s += S.cizgi([[hx + k * 18, hy - 6], [hx + k * 18, hy - 11]], { renk: 'muted', w: 1 }); }
      if (i) s += S.cizgi([[sx + 4, sy + rh * i], [sx + sw - 4, sy + rh * i]], { renk: 'line', w: 1 });
      s += S.t(sx + sw - 10, yc + 2, k.not, { a: 'end', c: 'k m' });
    });
    s += S.cizgi([[tx1, sy + 4], [tx1, sy + sh - 4]], { renk: 'line', w: 1 });
    const ad1 = ['Airway', 'Vital signs', 'Oxygenation', 'Level of consciousness'];
    const ad2 = dar ? ['Temp (≥1)', 'Pain · PONV', 'Hydration', 'Urine · drain output · bleeding'] : ['Temp (at least 1 measurement)', 'Pain · nausea/vomiting', 'Hydration', 'Urine · drain output · bleeding'];
    const ak = Math.floor(t / 1.1) % 9;
    const roz = (x, y, ad, on, renk, w) => S.rozet(x, y, ad, { w, dolgu: on ? renk + '-soft' : 'paper', renk: on ? renk : 'line', yazi: on ? 'ink' : 'muted' });
    if (dar) {
      s += S.t(92, 238, 'Immediately', { a: 'middle', c: 'b', renk: 'crit' }) + S.t(268, 238, 'Then', { a: 'middle', c: 'b', renk: 'clin' });
      ad1.forEach((a, i) => { s += roz(92, 264 + i * 34, a, ak >= i + 1, 'crit', 166); });
      ad2.forEach((a, i) => { s += roz(268, 264 + i * 34, a, ak >= i + 5, 'clin', 166); });
      s += S.t(180, 410, 'Once initial vital signs are recorded → handover report', { a: 'middle', c: 'k m' });
    } else {
      s += S.t(510, 30, 'Immediately on arrival', { a: 'middle', c: 'b', renk: 'crit' });
      ad1.forEach((a, i) => { s += roz(510, 56 + i * 28, a, ak >= i + 1, 'crit', 190); });
      s += S.t(510, 172, 'Then check', { a: 'middle', c: 'b', renk: 'clin' });
      ad2.forEach((a, i) => { s += roz(510, 198 + i * 26, a, ak >= i + 5, 'clin', 190); });
    }
    return s;
  }

  /* 1b: ölçüm çizelgesi 0–60 dk */
  function izCizelge(S, t) {
    const dar = S.dar;
    const xa = dar ? 22 : 150, xb = dar ? 342 : 616;
    const X = (m) => xa + (m / 60) * (xb - xa);
    const rows = dar
      ? { kb: 146, sp: 210, ek: 268, isi: 330, nm: 392 }
      : { kb: 96, sp: 140, ek: 182, isi: 224, nm: 262 };
    let s = '';
    const yh = dar ? 104 : 50;
    s += S.cizgi([[xa, yh], [xb, yh]], { renk: 'muted', w: 1.4 });
    for (let m = 0; m <= 60; m += 5) {
      const buyuk = m % 15 === 0;
      s += S.cizgi([[X(m), yh - (buyuk ? 6 : 3)], [X(m), yh + (buyuk ? 6 : 3)]], { renk: 'muted', w: 1.2 });
      if (buyuk) s += S.t(X(m), yh - 10, m + (m === 60 ? ' min' : ''), { a: m === 60 ? 'end' : 'middle', c: 'k m' });
      if (buyuk) s += S.cizgi([[X(m), yh + 8], [X(m), rows.nm + 12]], { renk: 'line', w: 1, kesik: true });
    }
    const etiket = (y, a) => (dar ? S.t(xa, y - 22, a, { c: 'b k' }) : S.t(20, y + 5, a, { c: 'b k' }));
    /* üst ayraç */
    if (dar) {
      s += S.t(xa, 24, '0–15 min: at least every 5 min', { c: 'b k', renk: 'accent' });
      s += S.t(xa, 46, 'then: every 15 min (if stable)', { c: 'b k', renk: 'basic' });
      s += S.t(xa, 68, 'if unstable, continue at 5-min intervals', { c: 'k m' });
    } else {
      s += S.cizgi([[X(0), 70], [X(0), 64], [X(15), 64], [X(15), 70]], { renk: 'accent', w: 1.6 });
      s += S.cizgi([[X(15) + 4, 70], [X(15) + 4, 64], [X(60), 64], [X(60), 70]], { renk: 'basic', w: 1.6 });
    }
    /* KB/KH/SS */
    s += etiket(rows.kb, 'BP · HR · RR');
    const cur = Math.min(60, (t * 7.5) % 68);
    const olc = [0, 5, 10, 15, 30, 45, 60];
    olc.forEach((m) => {
      const renk = m <= 15 ? 'accent' : 'basic';
      const yak = Math.abs(cur - m) < 1.2;
      s += S.daire(X(m), rows.kb, yak ? 9 : 6.5, { dolgu: cur >= m ? renk : 'paper', renk, w: 2 });
    });
    [20, 25].forEach((m) => { s += S.daire(X(m), rows.kb, 5, { dolgu: 'paper', renk: 'muted', w: 1.4, soluk: true }); });
    if (!dar) {
      s += S.t(X(7.5), rows.kb - 16, 'at least every 5 min', { a: 'middle', c: 'k', renk: 'accent' });
      s += S.t(X(45), rows.kb - 16, 'every 15 min (once stable)', { a: 'middle', c: 'k', renk: 'basic' });
      s += S.t(X(22.5), rows.kb + 22, 'continues if not stable', { a: 'middle', c: 'k m' });
    }
    /* SpO2 ve EKG */
    s += etiket(rows.sp, 'SpO₂ · continuous');
    s += iz(S, xa, X(cur), rows.sp + 8, 16, dar ? 26 : 34, 0, plethF, { renk: 'basic', w: 1.8 });
    s += etiket(rows.ek, 'ECG · continuous');
    s += iz(S, xa, X(cur), rows.ek + 8, 20, dar ? 26 : 34, 0, ekgF, { renk: 'ok', w: 1.8 });
    /* Isı */
    s += etiket(rows.isi, dar ? 'Temp · at least 1 measurement' : 'Temp');
    s += termometre(S, dar ? xa + 200 : X(4), rows.isi - (dar ? 32 : 20), 26, 0.5, 'warn');
    if (!dar) s += S.t(X(4) + 18, rows.isi + 6, 'at least 1 measurement', { c: 'k', renk: 'warn' });
    /* nöromüsküler */
    s += etiket(rows.nm, dar ? 'If awake: head lift, grip' : 'Neuromuscular');
    s += S.cizgi([[X(8), rows.nm], [xb, rows.nm]], { renk: 'clin', w: 3, kesik: true });
    if (!dar) s += S.t(X(8), rows.nm - 10, 'on waking: head lift and grip strength', { c: 'k', renk: 'clin' });
    /* imleç */
    s += S.cizgi([[X(cur), yh + 4], [X(cur), rows.nm + 14]], { renk: 'crit', w: 2 });
    s += S.rozet(X(cur), rows.nm + 30, Math.round(cur) + ' min', { w: 58, dolgu: 'crit-soft', renk: 'crit' });
    return s;
  }

  /* 1c: devir raporu: kayıt formu + 5 başlık */
  const DEVIR = [
    ['Preop history', 'mental status and communication barriers related to language, hearing, vision or intellectual disability'],
    ['Intraop events', 'type of anaesthesia, surgery, blood loss, fluids, antibiotics/drugs, complications'],
    ['Expected problems', 'anticipated postoperative problems'],
    ['PACU medication needs', 'e.g. antibiotic'],
    ['Postop orders', 'analgesia, PONV, epidural/perineural catheter care, fluids/blood, ventilation, chest X-ray after CVC insertion']
  ];
  function izDevir(S, t) {
    const dar = S.dar;
    let s = '';
    /* üst akış: ameliyathane → varış → ilk bulgular → devir */
    const ist = dar ? ['Theatre', 'PACU', 'First', 'Handover'] : ['Operating theatre', 'Arrival in PACU', 'First vital signs', 'Handover report'];
    const ist2 = dar ? ['hane', 'arrival', 'bulgular', 'raporu'] : null;
    const xs = dar ? [40, 133, 226, 320] : [70, 230, 400, 570], yf = dar ? 24 : 30;
    s += S.cizgi([[xs[0], yf], [xs[3], yf]], { renk: 'line', w: 4 });
    const u = (t % 6) / 6;
    s += S.cizgi([[xs[0], yf], [S.lerp(xs[0], xs[3], Math.min(1, u * 1.2)), yf]], { renk: 'accent', w: 4 });
    xs.forEach((x, i) => {
      s += S.daire(x, yf, 8, { dolgu: i === 3 ? 'accent' : 'paper', renk: 'accent', w: 2 });
      s += S.t(x, yf + 26, ist[i], { a: 'middle', c: 'k' + (i === 3 ? ' b' : '') });
      if (ist2) s += S.t(x, yf + 44, ist2[i], { a: 'middle', c: 'k' + (i === 3 ? ' b' : '') });
    });
    /* kayıt formu */
    const fx = dar ? 14 : 28, fy = dar ? 92 : 82, fw = dar ? 160 : 270, fh = dar ? 250 : 214;
    s += yol(S, `M${fx} ${fy}L${fx + fw - 20} ${fy}L${fx + fw} ${fy + 20}L${fx + fw} ${fy + fh}L${fx} ${fy + fh}Z`, { dolgu: 'paper', renk: 'ink', w: 1.6 });
    s += yol(S, `M${fx + fw - 20} ${fy}L${fx + fw - 20} ${fy + 20}L${fx + fw} ${fy + 20}`, { dolgu: 'line', renk: 'ink', w: 1.2 });
    for (let k = 0; k < 3; k++) s += S.cizgi([[fx + 12, fy + 12 + k * 8], [fx + fw * (k === 0 ? 0.7 : 0.55), fy + 12 + k * 8]], { renk: 'muted', w: 2 });
    const cx = fx + 10, cy = fy + 42, cw = fw - 20, ch = dar ? 64 : 62;
    s += S.kutu(cx, cy, cw, ch, { r: 2, dolgu: 'paper', renk: 'line', w: 1 });
    for (let k = 1; k < 8; k++) s += S.cizgi([[cx + (cw * k) / 8, cy], [cx + (cw * k) / 8, cy + ch]], { renk: 'line', w: 0.8 });
    for (let k = 1; k < 4; k++) s += S.cizgi([[cx, cy + (ch * k) / 4], [cx + cw, cy + (ch * k) / 4]], { renk: 'line', w: 0.8 });
    for (let k = 0; k < 10; k++) {
      const x = cx + 8 + (k * (cw - 16)) / 9, ys = cy + 14 + 4 * Math.sin(k * 0.9), yd = cy + 34 + 3 * Math.sin(k * 0.9 + 1);
      s += yol(S, `M${S.f(x - 4)} ${S.f(ys - 4)}L${S.f(x)} ${S.f(ys)}L${S.f(x + 4)} ${S.f(ys - 4)}`, { renk: 'crit', w: 1.4 });
      s += yol(S, `M${S.f(x - 4)} ${S.f(yd + 4)}L${S.f(x)} ${S.f(yd)}L${S.f(x + 4)} ${S.f(yd + 4)}`, { renk: 'crit', w: 1.4 });
      s += S.daire(x, cy + ch - 12 + 3 * Math.cos(k), 1.8, { dolgu: 'basic', renk: 'basic', w: 0.5 });
    }
    const dy = cy + ch + 14;
    for (let k = 0; k < 3; k++) {
      s += S.kutu(cx, dy + k * 14 - 4, 14, 7, { r: 1, dolgu: 'clin-soft', renk: 'clin', w: 1 });
      s += S.cizgi([[cx + 20, dy + k * 14], [cx + cw * (0.55 - k * 0.08), dy + k * 14]], { renk: 'muted', w: 1.6 });
    }
    for (let k = 0; k < 4; k++) s += S.cizgi([[cx + cw - 30 + k * 6, dy - 4], [cx + cw - 30 + k * 6, dy + 26]], { renk: 'basic', w: 1.6 });
    const oy = fy + fh - (dar ? 56 : 46);
    s += S.kutu(cx, oy, cw, dar ? 44 : 36, { r: 3, dolgu: 'accent-soft', renk: 'accent', w: 1 });
    for (let k = 0; k < (dar ? 3 : 2); k++) {
      s += S.kutu(cx + 6, oy + 7 + k * 13, 7, 7, { r: 1, dolgu: 'paper', renk: 'accent', w: 1 });
      s += S.cizgi([[cx + 18, oy + 11 + k * 13], [cx + cw * 0.7, oy + 11 + k * 13]], { renk: 'muted', w: 1.4 });
    }
    s += S.cizgi([[cx, dy + 36], [cx + cw * 0.8, dy + 36]], { renk: 'muted', w: 1.4 });
    /* pinler */
    const pin = [[fx + fw * 0.75, fy + 20], [cx + cw * 0.5, cy + ch * 0.5], [cx + cw * 0.62, dy + 36], [cx + 7, dy + 14], [cx + cw * 0.85, oy + (dar ? 22 : 18)]];
    const ak = Math.floor(t / 1.8) % 5;
    pin.forEach((p, i) => {
      const on = i === ak;
      s += S.daire(p[0], p[1], on ? 12 : 10, { dolgu: on ? 'accent' : 'paper', renk: 'accent', w: 2 });
      s += S.t(p[0], p[1] + 5, String(i + 1), { a: 'middle', c: 'b k', renk: on ? 'paper' : 'accent' });
    });
    /* lejant */
    const lx = dar ? 186 : 320, ly = dar ? 104 : 96, lh = dar ? 46 : 36;
    DEVIR.forEach((d, i) => {
      const on = i === ak, y = ly + i * lh;
      s += S.daire(lx + 10, y, 10, { dolgu: on ? 'accent' : 'paper', renk: 'accent', w: 1.6 });
      s += S.t(lx + 10, y + 5, String(i + 1), { a: 'middle', c: 'b k', renk: on ? 'paper' : 'accent' });
      if (dar) {
        const a = d[0].split(' ');
        s += S.t(lx + 26, y - 4, a.slice(0, Math.ceil(a.length / 2)).join(' '), { c: 'k' + (on ? ' b' : ''), renk: on ? 'ink' : 'muted' });
        s += S.t(lx + 26, y + 14, a.slice(Math.ceil(a.length / 2)).join(' '), { c: 'k' + (on ? ' b' : ''), renk: on ? 'ink' : 'muted' });
      } else {
        s += S.t(lx + 28, y + 1, d[0], { c: on ? 'b' : '', renk: on ? 'ink' : 'muted' });
        if (on) {
          const w = d[1].split(' '); const l1 = []; const l2 = [];
          w.forEach((x) => { (l1.join(' ').length + x.length < 42 && !l2.length ? l1 : l2).push(x); });
          s += S.t(lx, 268, [l1.join(' '), l2.join(' ')].filter(Boolean), { c: 'k', renk: 'accent', lh: 17 });
        }
      }
    });
    if (dar) {
      const d = DEVIR[ak][1];
      const w = d.split(' '); const L = [[]];
      w.forEach((x) => { const c = L[L.length - 1]; if ((c.join(' ') + ' ' + x).length > 38) L.push([x]); else c.push(x); });
      s += S.t(14, 372, (ak + 1) + '. ' + DEVIR[ak][0], { c: 'b', renk: 'accent' });
      s += S.t(14, 394, L.map((l) => l.join(' ')), { c: 'k', lh: 18 });
    }
    return s;
  }

  /* 1d: O2 + baş pozisyonu ve rejyonal blok gerilemesi */
  function izO2(S, t) {
    const dar = S.dar;
    let s = '';
    const faz = (t % 9) / 9, uyanik = faz > 0.45;
    const aci = uyanik ? 26 * yumus((faz - 0.45) / 0.2) : 0;
    /* genel anestezi paneli */
    const ox = dar ? 30 : 24, oy = dar ? 70 : 92, k = dar ? 1.15 : 1.2;
    s += S.t(dar ? 14 : 20, 22, 'After general anaesthesia', { c: 'b', renk: 'basic' });
    s += S.t(dar ? 14 : 20, 42, 'All patients: supplemental O₂ + SpO₂ monitoring', { c: 'k' });
    s += sedye(S, ox, oy, k, aci);
    /* duvar O2 akım ölçeri + hortum + maske */
    const fx = dar ? 300 : 314, fyy = dar ? 60 : 60;
    s += S.kutu(fx - 8, fyy, 16, 52, { r: 8, dolgu: 'paper', renk: 'ink', w: 1.5 });
    s += S.daire(fx, fyy + 16 + 6 * Math.sin(t * 3), 4.5, { dolgu: 'ok', renk: 'ink', w: 1 });
    s += S.daire(fx, fyy + 62, 6, { dolgu: 'ok-soft', renk: 'ink', w: 1.4 });
    const hx = ox + (92 - 64 * Math.cos((aci * Math.PI) / 180)) * k, hy = oy + (46 - 64 * Math.sin((aci * Math.PI) / 180) - 22) * k;
    s += yol(S, `M${fx} ${fyy + 68}C${fx} ${fyy + 110} ${S.f(hx + 60)} ${S.f(hy - 70)} ${S.f(hx + 12)} ${S.f(hy - 4)}`, { renk: 'ok', w: 2.4 });
    s += yol(S, `M${S.f(hx - 2)} ${S.f(hy + 10)}Q${S.f(hx + 12)} ${S.f(hy - 18)} ${S.f(hx + 26)} ${S.f(hy + 10)}Z`, { dolgu: 'ok-soft', renk: 'ok', w: 1.6 });
    s += S.akis([[fx, fyy + 68], [fx - 10, fyy + 96], [hx + 48, hy - 40], [hx + 12, hy - 4]], t, { renk: 'ok', n: 4, hiz: 0.5, r: 3 });
    /* Guedel */
    const gx = dar ? 40 : 40, gy = dar ? 196 : 232;
    s += guedel(S, gx, gy, dar ? 0.7 : 0.75, uyanik ? 'line' : 'clin');
    const metin = uyanik ? ['Awake, protecting the airway:', 'back raised, deep breathing/coughing'] : ['No response: do not raise the head,', 'oral/nasal airway stays in place'];
    s += S.t(gx + 50, gy + 14, metin, { c: 'k' + (uyanik ? '' : ' b'), renk: uyanik ? 'ok' : 'clin', lh: 17 });
    s += S.t(gx + 50, gy + 52, 'Titrate O₂ carefully in patients with CO₂ retention', { c: 'k m' });
    /* rejyonal paneli */
    const rx0 = dar ? 46 : 372, rx1 = dar ? 340 : 616, ry0 = dar ? 316 : 66, ry1 = dar ? 400 : 178;
    if (!dar) s += S.cizgi([[338, 14], [338, 290]], { renk: 'line', w: 1.2 });
    s += S.t(dar ? 14 : 352, dar ? 284 : 22, 'After regional anaesthesia', { c: 'b', renk: 'ok' });
    s += S.t(dar ? 14 : 352, dar ? 304 : 42, 'Sensory / motor level recorded at intervals', { c: 'k' });
    s += S.ok([[rx0, ry1], [rx0, ry0 - 6]], { renk: 'muted', w: 1.4 });
    s += S.ok([[rx0, ry1], [rx1, ry1]], { renk: 'muted', w: 1.4 });
    s += S.t(rx0 - 6, ry0 + 4, 'high', { a: 'end', c: 'k m' }) + S.t(rx0 - 6, ry1, 'none', { a: 'end', c: 'k m' });
    s += S.t(rx1, ry1 + 18, 'time', { a: 'end', c: 'k m' });
    const duyu = (u) => ry0 + 6 + (ry1 - ry0 - 10) * yumus(u * 1.05);
    const motor = (u) => ry0 + 14 + (ry1 - ry0 - 18) * yumus(u * 1.25);
    const ilerle = (t % 9) / 9;
    const pts1 = [], pts2 = [];
    for (let u = 0; u <= ilerle + 1e-9; u += 0.02) { pts1.push([S.lerp(rx0 + 4, rx1 - 10, u), duyu(u)]); pts2.push([S.lerp(rx0 + 4, rx1 - 10, u), motor(u)]); }
    if (pts1.length > 1) { s += S.cizgi(pts1, { renk: 'basic', w: 2.4 }); s += S.cizgi(pts2, { renk: 'clin', w: 2.4, kesik: true }); }
    for (let u = 0; u <= ilerle; u += 0.125) {
      const x = S.lerp(rx0 + 4, rx1 - 10, u);
      s += S.daire(x, duyu(u), 4, { dolgu: 'basic', renk: 'paper', w: 1 }) + S.daire(x, motor(u), 4, { dolgu: 'clin', renk: 'paper', w: 1 });
    }
    s += S.t(rx1 - 4, ry0 + 4, 'sensation', { a: 'end', c: 'k b', renk: 'basic' }) + S.t(rx1 - 4, ry0 + 22, 'motor', { a: 'end', c: 'k b', renk: 'clin' });
    const rz = dar ? [[180, 448, 'Brachial plexus block: padding · reminders', 'warn']] : [[494, 210, 'Brachial plexus block: arm padding · reminders', 'warn'], [494, 240, 'Spinal/epidural: monitor BP closely · urinary catheter may be needed', 'crit'], [494, 270, 'Deep sedation / unstable: supplemental O₂', 'basic']];
    rz.forEach((r) => { s += S.rozet(r[0], r[1], r[2], { w: dar ? 330 : 270, dolgu: r[3] + '-soft', renk: r[3] }); });
    return s;
  }

  VIZ.kl28b_izlem = (el) => SEKIL.adim(el, {
    baslik: 'PACU arrival, routine monitoring and handover steps',
    vb: [640, 300], vbDar: [360, 466], oto: false, hareket: true,
    adimlar: [
      { ad: IZ_AD[0], metin: IZ_METIN[0], ciz: izVaris },
      { ad: IZ_AD[1], metin: IZ_METIN[1], ciz: izCizelge },
      { ad: IZ_AD[2], metin: IZ_METIN[2], ciz: izDevir },
      { ad: IZ_AD[3], metin: IZ_METIN[3], ciz: izO2 }
    ]
  });

  /* ---------- 2) Opioid yolları: analjezi ve solunum depresyonu zaman eğrileri ---------- */
  const sig = (x) => 1 / (1 + Math.exp(-x));
  const AN_YOL = {
    iv: {
      ad: 'IV morphine / hydromorphone', xmax: 60, birim: 'min', tik: [0, 15, 30, 45, 60],
      an: (x) => (1 - Math.exp(-x / 1.6)) * Math.exp(-x / 75),
      dep: (x) => 0.78 * (x / 25) * Math.exp(1 - x / 25),
      bant: [20, 30, 'crit', 'peak respiratory depression at 20–30 min', 'alt'],
      isaret: [[3, 'ok', 'peak analgesia within minutes']],
      cihaz: 'sir', ilac: ['Hydromorphone 0.25–0.5 mg IV', '(child 0.015–0.02 mg/kg)', 'Morphine 2–4 mg IV', '(child 0.025–0.05 mg/kg)'],
      not: 'Titrate in small doses · observe ≥20–30 min after last dose',
      metin: 'The analgesic effect of intravenous opioids peaks within minutes; however, with morphine and hydromorphone, maximum respiratory depression may not appear until 20–30 min later. At least 20–30 min of observation is required before discharge. [[K7 s. 2430–2431]][[K7 s. 2435]]'
    },
    im: {
      ad: 'IM opioid', xmax: 90, birim: 'min', tik: [0, 15, 30, 45, 60, 75, 90],
      an: (x) => 0.85 * sig((x - 10) / 2.5) * Math.exp(-x / 160),
      an2: (x) => 0.85 * sig((x - 22) / 3.5) * Math.exp(-x / 160),
      dep: (x) => 0.7 * (x / 60) * Math.exp(1 - x / 60),
      bant: [10, 20, 'ok', 'onset 10–20 min or longer'],
      dikey: [60, 'crit', 'respiratory depression may be delayed by up to 1 hour'],
      cihaz: 'sir', ilac: ['Intramuscular opioid:', 'delayed and variable onset', 'delayed respiratory depression'],
      not: 'Route has drawbacks · IV titration is safe',
      metin: 'Intramuscular administration of opioids is disadvantageous because of delayed and variable onset of action (10–20 min or longer) and the risk of respiratory depression delayed by up to 1 hour. [[K7 s. 2431]]'
    },
    epf: {
      ad: 'Epidural fentanyl / sufentanil', xmax: 1, birim: '', tik: [],
      an: (x) => 0.9 * (1 - Math.exp(-x / 0.12)) * (1 - 0.35 * x),
      cihaz: 'kat', ilac: ['Fentanyl 50–100 mcg or', 'sufentanil 10–20 mcg', '+ 5–10 mL 0.1% bupivacaine'],
      not: 'The book gives no time for this route · no additional LA after Exparel',
      metin: 'A bolus of fentanyl (50–100 mcg) or sufentanil (10–20 mcg) with 5–10 mL of 0.1% bupivacaine through an epidural catheter can provide excellent pain relief in adults. [[K7 s. 2431]]'
    },
    epm: {
      ad: 'Epidural morphine', xmax: 24, birim: 'h', tik: [0, 6, 12, 18, 24],
      an: (x) => 0.85 * (1 - Math.exp(-x / 0.8)) * Math.exp(-x / 40),
      dep: (x) => 0.42 * (x / 8) * Math.exp(1 - x / 8),
      bant: [0, 24, 'warn', 'close respiratory monitoring for 24 h'],
      cihaz: 'kat', ilac: ['Morphine 3–5 mg epidural', 'delayed respiratory depression'],
      not: 'Details: epidural opioids (Chapter 48)',
      metin: 'Epidural morphine (3–5 mg) provides effective analgesia; however, because of the risk of delayed respiratory depression it requires close monitoring for 24 hours after administration. [[K7 s. 2431]]'
    }
  };

  function epiduralKat(S, x, y, w, t) {
    /* filtre diski + konnektör + kıvrımlı kateter; solunda enjektör bağlı */
    let s = siringa(S, x, y, w * 0.42, 0.25 + 0.6 * ((t % 4) / 4), 'clin');
    const fx = x + w * 0.42 + 64;
    s += S.daire(fx, y, 15, { dolgu: 'paper', renk: 'ink', w: 1.6 }) + S.daire(fx, y, 8, { dolgu: 'clin-soft', renk: 'clin', w: 1.2 });
    const kp = [[fx + 15, y], [fx + 40, y], [fx + 60, y + 22], [fx + 40, y + 44], [x + 20, y + 44], [x, y + 60]];
    s += S.cizgi(kp, { renk: 'clin', w: 3 });
    s += S.akis(kp, t, { renk: 'clin', n: 4, hiz: 0.3, r: 3 });
    return s;
  }

  function analjeziCiz(S, t, p) {
    const d = AN_YOL[p.y], dar = S.dar;
    const X0 = dar ? 52 : 64, X1 = dar ? 360 : 400, Y0 = dar ? 52 : 50, Y1 = dar ? 214 : 214;
    const X = (x) => X0 + (x / d.xmax) * (X1 - X0), Y = (v) => Y1 - v * (Y1 - Y0);
    let s = '';
    /* gösterge */
    s += S.cizgi([[X0, 20], [X0 + 22, 20]], { renk: 'ok', w: 3 }) + S.t(X0 + 28, 25, 'Analgesia', { c: 'k b', renk: 'ok' });
    if (d.dep) s += S.cizgi([[X0 + 110, 20], [X0 + 132, 20]], { renk: 'crit', w: 3 }) + S.t(X0 + 138, 25, 'Respiratory depression', { c: 'k b', renk: 'crit' });
    /* bant */
    if (d.bant) {
      s += S.kutu(X(d.bant[0]), Y0 - 6, X(d.bant[1]) - X(d.bant[0]), Y1 - Y0 + 6, { r: 0, dolgu: d.bant[2] + '-soft', renk: 'none', w: 0 });
      const bx = (X(d.bant[0]) + X(d.bant[1])) / 2;
      s += S.t(Math.min(X1 - 4, Math.max(X0 + 4, bx)), d.bant[4] ? Y1 - 12 : Y0 + 8, d.bant[3], { a: bx > X1 - 90 ? 'end' : bx < X0 + 90 ? 'start' : 'middle', c: 'k b', renk: d.bant[2] });
    }
    /* eksenler */
    s += S.ok([[X0, Y1], [X0, Y0 - 12]], { renk: 'muted', w: 1.4 }) + S.ok([[X0, Y1], [X1 + 8, Y1]], { renk: 'muted', w: 1.4 });
    s += S.t(X0 - 8, Y0 + 2, 'effect', { a: 'end', c: 'k m' });
    d.tik.forEach((v) => {
      s += S.cizgi([[X(v), Y1], [X(v), Y1 + 5]], { renk: 'muted', w: 1.2 });
      if (!dar || d.tik.length <= 5 || v % 30 === 0) s += S.t(X(v), Y1 + 20, String(v), { a: 'middle', c: 'k m' });
    });
    s += S.t(X1, Y1 + (d.tik.length ? 38 : 20), d.birim ? 'time (' + d.birim + ')' : 'time (the book gives no times)', { a: 'end', c: 'k m' });
    /* eğriler */
    const N = 90, pts = (fn) => Array.from({ length: N + 1 }, (_, i) => { const x = (i / N) * d.xmax; return [X(x), Y(fn(x))]; });
    if (d.an2) {
      const a1 = pts(d.an), a2 = pts(d.an2).reverse();
      s += yol(S, S.d(a1.concat(a2)) + 'Z', { dolgu: 'ok-soft', renk: 'none', w: 0 });
      s += S.cizgi(pts(d.an2), { renk: 'ok', w: 2, kesik: true });
    }
    s += S.cizgi(pts(d.an), { renk: 'ok', w: 3 });
    if (d.dep) s += S.cizgi(pts(d.dep), { renk: 'crit', w: 3 });
    if (d.isaret) d.isaret.forEach((m) => { s += S.t(X(m[0]) + 14, Y0 - 8, m[2], { c: 'k b', renk: m[1] }); });
    if (d.dikey) {
      s += S.cizgi([[X(d.dikey[0]), Y0 + 14], [X(d.dikey[0]), Y1]], { renk: d.dikey[1], w: 1.8, kesik: true });
      s += S.t(X(d.dikey[0]) - 4, Y0 + 30, d.dikey[2], { a: 'end', c: 'k b', renk: d.dikey[1] });
    }
    /* zaman imleci */
    const u = Math.min(1, (t % 9) / 8), xc = u * d.xmax;
    s += S.cizgi([[X(xc), Y0 - 4], [X(xc), Y1]], { renk: 'accent', w: 1.4 });
    s += S.daire(X(xc), Y(d.an(xc)), 6, { dolgu: 'ok', renk: 'paper', w: 1.6 });
    if (d.dep) s += S.daire(X(xc), Y(d.dep(xc)), 6, { dolgu: 'crit', renk: 'paper', w: 1.6 });
    /* cihaz paneli */
    const px = dar ? 18 : 436, py = dar ? 286 : 64;
    if (!dar) s += S.cizgi([[422, 14], [422, 286]], { renk: 'line', w: 1.2 });
    s += S.t(px, py - 18 + (dar ? 0 : 0), d.ad, { c: 'b', renk: 'clin' });
    if (d.cihaz === 'sir') s += siringa(S, px + (dar ? 72 : 60), py + 22, dar ? 170 : 110, 0.15 + 0.7 * u, 'clin');
    else s += epiduralKat(S, px + (dar ? 60 : 50), py + 18, dar ? 200 : 140, t);
    const iy = py + (d.cihaz === 'kat' ? 98 : 64);
    s += S.t(px, iy, d.ilac, { c: 'k', lh: 18 });
    s += S.t(px, iy + d.ilac.length * 18 + 8, dar ? d.not : d.not.split(' · '), { c: 'k m', lh: 16 });
    return s;
  }

  VIZ.kl28b_analjezi = (el) => SEKIL.sahne(el, {
    baslik: 'Time curve of analgesia and respiratory depression by route of opioid administration',
    vb: [640, 300], vbDar: [380, 470], hareket: true, sure: 9,
    secenek: { id: 'y', ad: 'Route of administration', liste: Object.keys(AN_YOL).map((d) => ({ d, ad: AN_YOL[d].ad })) },
    ciz: analjeziCiz,
    metin: (p) => AN_YOL[p.y].metin
  });

  /* ---------- 3) Ajitasyon algoritması, hipotermi ve titreme mekanizması ---------- */
  const AJ_AD = ['Agitation: dangers', 'Specific treatment', 'Hypothermia and metabolic demand', 'Treatment of shivering'];
  const AJ_METIN = [
    'Before full emergence, pain can cause restlessness or agitation; however, hypoxaemia, respiratory/metabolic acidosis, hypotension, bladder distension and surgical complications such as occult intra-abdominal bleeding must be excluded first. [[K7 s. 2431]]',
    'In central anticholinergic delirium due to atropine/hyoscine (scopolamine), IV physostigmine 1–2 mg (child 0.05 mg/kg) is most effective. If systemic causes and pain are excluded, intermittent IV midazolam 0.5–1 mg (child 0.05 mg/kg) is given for persistent agitation; in a child, parental contact is calming. [[K7 s. 2431–2432]]',
    'The main cause of hypothermia is redistribution of heat from the core to the periphery; anaesthetics reduce vasoconstriction. Severe shivering increases O₂ consumption, CO₂ production and cardiac output; it can cause hyperthermia (38–39 °C) and metabolic acidosis; sepsis, allergy and transfusion reaction are excluded. [[K7 s. 2434–2435]]',
    'Hypothermia is treated with a forced-air warming device (a warming lamp or blanket is less effective). Small doses of IV pethidine (10–25 mg) reduce or stop shivering; in intubated/sedated patients, a small dose of muscle relaxant can be used until normothermia is achieved. [[K7 s. 2435]]'
  ];

  /* karar ağacı çizici: dugum {x,y,w,h,tip:'k'|'e'|'b',yazi,renk}, kenar [a,b,etiket,nokta-dizisi?] */
  function agac(S, D, K, t, akisYol) {
    let s = '';
    K.forEach((k) => {
      const pts = k[3];
      s += S.ok(pts, { renk: k[4] || 'muted', w: 1.8, kesik: !!k[5] });
      if (k[2]) { const m = S.boyunca(pts, 0.5); s += S.t(m[0] + (k[6] ?? 6), m[1] + (k[8] ?? -5), k[2], { c: 'k b', renk: k[4] || 'muted', a: k[7] }); }
    });
    D.forEach((n) => {
      if (n.tip === 'k') {
        s += yol(S, `M${n.x} ${n.y - n.h / 2}L${n.x + n.w / 2} ${n.y}L${n.x} ${n.y + n.h / 2}L${n.x - n.w / 2} ${n.y}Z`, { dolgu: n.renk + '-soft', renk: n.renk, w: 1.8 });
        const L = n.yazi; s += S.t(n.x, n.y + 5 - ((L.length - 1) * 16) / 2, L, { a: 'middle', c: 'k b', lh: 16 });
      } else if (n.tip === 'b') {
        s += S.rozet(n.x, n.y, n.yazi, { w: n.w, dolgu: n.renk + '-soft', renk: n.renk });
      } else {
        s += S.kutu(n.x - n.w / 2, n.y - n.h / 2, n.w, n.h, { r: 10, dolgu: n.renk + '-soft', renk: n.renk, w: 2, yazi: n.yazi, yc: 'b k', lh: 17 });
      }
    });
    if (akisYol) s += S.akis(akisYol, t, { renk: 'accent', n: 1, hiz: 0.14, r: 6 });
    return s;
  }

  function ajTani(S, t) {
    const dar = S.dar;
    let D, K, A;
    if (dar) {
      D = [
        { x: 180, y: 22, w: 300, tip: 'b', yazi: 'Restlessness / agitation in the PACU', renk: 'accent' },
        { x: 98, y: 108, w: 176, h: 100, tip: 'k', yazi: ['Hypoxaemia,', 'asidoz,', 'hypotension?'], renk: 'crit' },
        { x: 290, y: 108, w: 124, h: 68, tip: 'e', yazi: ['Correct the', 'systemic', 'disturbance'], renk: 'crit' },
        { x: 98, y: 238, w: 176, h: 100, tip: 'k', yazi: ['Bladder', 'distansiyonu,', 'occult bleeding?'], renk: 'warn' },
        { x: 290, y: 238, w: 124, h: 68, tip: 'e', yazi: ['Surgical /', 'mesane', 'treat the cause'], renk: 'warn' },
        { x: 98, y: 340, w: 176, h: 46, tip: 'e', yazi: ['Treat pain'], renk: 'ok' }
      ];
      K = [
        [0, 1, '', [[98, 34], [98, 56]]],
        [1, 2, 'yes', [[186, 108], [226, 108]], 'crit', false, 0, 'middle', -8],
        [1, 3, 'no', [[98, 158], [98, 186]], 'muted', false, 8],
        [3, 4, 'yes', [[186, 238], [226, 238]], 'warn', false, 0, 'middle', -8],
        [3, 5, 'no', [[98, 288], [98, 315]], 'muted', false, 8]
      ];
      A = [[98, 34], [98, 108], [98, 238], [98, 340]];
    } else {
      D = [
        { x: 190, y: 22, w: 300, tip: 'b', yazi: 'Restlessness / agitation in the PACU', renk: 'accent' },
        { x: 190, y: 96, w: 230, h: 84, tip: 'k', yazi: ['Hypoxaemia, acidosis,', 'hypotension?'], renk: 'crit' },
        { x: 470, y: 96, w: 220, h: 44, tip: 'e', yazi: 'Correct the systemic disturbance', renk: 'crit' },
        { x: 190, y: 202, w: 230, h: 84, tip: 'k', yazi: ['Bladder distension,', 'occult bleeding?'], renk: 'warn' },
        { x: 470, y: 202, w: 220, h: 44, tip: 'e', yazi: ['Surgical / bladder', 'treat the cause'], renk: 'warn' },
        { x: 190, y: 280, w: 260, h: 36, tip: 'e', yazi: 'Treat pain (before full emergence)', renk: 'ok' }
      ];
      K = [
        [0, 1, '', [[190, 34], [190, 54]]],
        [1, 2, 'yes', [[305, 96], [360, 96]], 'crit', false, 0, 'middle'],
        [1, 3, 'no', [[190, 138], [190, 160]], 'muted', false, 8],
        [3, 4, 'yes', [[305, 202], [360, 202]], 'warn', false, 0, 'middle'],
        [3, 5, 'no', [[190, 244], [190, 262]], 'muted', false, 8]
      ];
      A = [[190, 34], [190, 96], [190, 202], [190, 280]];
    }
    let s = agac(S, D, K, t, A);
    const kx = dar ? 14 : 380, ky = dar ? 392 : 262;
    s += S.t(kx, ky, dar ? ['Contributing: anxiety and fear,', 'anticholinergic, phenothiazine, ketamine'] : ['Contributing: anxiety and fear,', 'anticholinergic, phenothiazine, ketamine'], { c: 'k m', lh: 17 });
    return s;
  }

  function ajTedavi(S, t) {
    const dar = S.dar;
    let D, K, A;
    if (dar) {
      D = [
        { x: 180, y: 22, w: 320, tip: 'b', yazi: 'Systemic causes and pain excluded', renk: 'accent' },
        { x: 98, y: 108, w: 176, h: 100, tip: 'k', yazi: ['Atropine /', 'skopolamin', 'deliryumu?'], renk: 'clin' },
        { x: 290, y: 108, w: 124, h: 84, tip: 'e', yazi: ['Physostigmine', '1–2 mg IV', '(child', '0.05 mg/kg)'], renk: 'clin' },
        { x: 98, y: 238, w: 176, h: 90, tip: 'k', yazi: ['Is the patient', 'a child?'], renk: 'ok' },
        { x: 290, y: 238, w: 124, h: 68, tip: 'e', yazi: ['Parent:', 'hug,', 'loving words'], renk: 'ok' },
        { x: 180, y: 346, w: 330, h: 56, tip: 'e', yazi: ['Persistent agitation: midazolam', '0.5–1 mg IV (child 0.05 mg/kg)'], renk: 'basic' },
        { x: 180, y: 410, w: 330, tip: 'b', yazi: 'If severe, limb protection', renk: 'warn' }
      ];
      K = [
        [0, 1, '', [[98, 34], [98, 56]]],
        [1, 2, 'yes', [[186, 108], [226, 108]], 'clin', false, 0, 'middle', -8],
        [1, 3, 'no', [[98, 158], [98, 191]], 'muted', false, 8],
        [3, 4, 'yes', [[186, 238], [226, 238]], 'ok', false, 0, 'middle', -8],
        [3, 5, 'no', [[98, 283], [98, 316]], 'muted', false, 8],
        [4, 5, 'if agitation persists', [[290, 272], [290, 316]], 'muted', true, 6]
      ];
      A = [[98, 34], [98, 108], [98, 238], [98, 330]];
    } else {
      D = [
        { x: 180, y: 22, w: 320, tip: 'b', yazi: 'Systemic causes and pain excluded', renk: 'accent' },
        { x: 180, y: 96, w: 230, h: 84, tip: 'k', yazi: ['Atropine / hyoscine', 'delirium afterwards?'], renk: 'clin' },
        { x: 470, y: 96, w: 240, h: 46, tip: 'e', yazi: ['Physostigmine 1–2 mg IV', '(child 0.05 mg/kg)'], renk: 'clin' },
        { x: 470, y: 150, w: 240, tip: 'b', yazi: 'If severe, limb protection', renk: 'warn' },
        { x: 180, y: 202, w: 230, h: 76, tip: 'k', yazi: ['Is the patient a child?'], renk: 'ok' },
        { x: 470, y: 202, w: 240, h: 46, tip: 'e', yazi: ['Parent / attendant:', 'hug, loving words'], renk: 'ok' },
        { x: 250, y: 282, w: 460, h: 40, tip: 'e', yazi: 'Persistent agitation: midazolam 0.5–1 mg IV (child 0.05 mg/kg)', renk: 'basic' }
      ];
      K = [
        [0, 1, '', [[180, 34], [180, 54]]],
        [1, 2, 'yes', [[295, 96], [350, 96]], 'clin', false, 0, 'middle'],
        [1, 4, 'no', [[180, 138], [180, 164]], 'muted', false, 8],
        [4, 5, 'yes', [[295, 202], [350, 202]], 'ok', false, 0, 'middle'],
        [4, 6, 'no', [[180, 240], [180, 262]], 'muted', false, 8],
        [5, 6, 'if agitation persists', [[470, 225], [470, 262]], 'muted', true, 6]
      ];
      A = [[180, 34], [180, 96], [180, 202], [180, 282]];
    }
    return agac(S, D, K, t, A);
  }

  /* ısı bölmeleri: çekirdek + periferik kabuk, şant damarları */
  function ajHipotermi(S, t) {
    const dar = S.dar;
    const faz = (t % 10) / 10, anes = faz > 0.3, u = anes ? yumus((faz - 0.3) / 0.25) : 0;
    const cx = dar ? 150 : 190, cy = dar ? 168 : 182, rx = dar ? 136 : 166, ry = dar ? 98 : 114;
    const crx = rx * 0.56, cry = ry * 0.55;
    let s = '';
    s += S.t(dar ? 14 : 20, 22, anes ? 'Under anaesthesia' : 'Awake: peripheral vasoconstriction', { c: 'b', renk: anes ? 'crit' : 'basic' });
    s += S.t(dar ? 14 : 20, 42, anes ? 'sympathetic tone ↓ → vasodilatation → heat to periphery' : 'heat retained in the core', { c: 'k' });
    s += elips(S, cx, cy, rx, ry, { dolgu: 'basic-soft', renk: 'clin', w: 4 });
    s += elips(S, cx, cy, rx - 12, ry - 10, { renk: 'clin', w: 1, kesik: true, op: 0.6 });
    s += elips(S, cx, cy, crx, cry, { dolgu: 'crit-soft', renk: 'crit', w: 2 });
    s += S.t(cx, cy + 5, 'Core', { a: 'middle', c: 'b', renk: 'crit' });
    s += S.t(cx, cy - ry + 34, 'Peripheral compartment', { a: 'middle', c: 'k b', renk: 'basic' });
    const wv = 2.5 + 7 * u;
    [20, 160, 200, 340, 90].forEach((a, i) => {
      const r = (a * Math.PI) / 180, c = Math.cos(r), sn = Math.sin(r);
      const p0 = [cx + crx * c, cy + cry * sn], p2 = [cx + (rx - 16) * c, cy + (ry - 14) * sn];
      const pm = [S.lerp(p0[0], p2[0], 0.5) - 14 * sn, S.lerp(p0[1], p2[1], 0.5) + 14 * c];
      const pts = [p0, pm, p2];
      s += S.cizgi(pts, { renk: 'crit', w: wv + 3 });
      s += S.cizgi(pts, { renk: 'crit-soft', w: wv });
      if (anes) s += S.akis(pts, t + i * 0.3, { renk: 'warn', n: 3, hiz: 0.35, r: 3.5 });
    });
    if (!anes) for (let k = 0; k < 5; k++) { const a = t * 0.8 + (k * Math.PI * 2) / 5; s += S.daire(cx + crx * 0.6 * Math.cos(a), cy + 18 + cry * 0.35 * Math.sin(a), 3.5, { dolgu: 'warn', renk: 'paper', w: 1 }); }
    const tx = dar ? 330 : 400, ty = dar ? 86 : 78;
    s += termometre(S, tx, ty, dar ? 130 : 160, 0.78 - 0.33 * u, 'crit');
    s += S.t(tx, ty - 10, 'core temperature', { a: 'middle', c: 'k m' });
    const lx = dar ? 14 : 440, ly = dar ? 300 : 84, lh = 28;
    s += S.t(lx, ly, 'Contributing factors', { c: 'b', renk: 'warn' });
    ['Cold operating theatre', 'Large wound left open for a prolonged period', 'Unwarmed IV fluid', 'Dry high-flow gas'].forEach((a, i) => {
      const y = ly + 26 + i * lh;
      s += yol(S, `M${lx + 2} ${y - 4}q4 -6 8 0t8 0t8 0`, { renk: 'warn', w: 2 });
      s += S.ok([[lx + 22, y - 4], [lx + 30, y - 4]], { renk: 'warn', w: 2 });
      s += S.t(lx + 38, y + 1, a, { c: 'k' });
    });
    const ny = ly + 26 + 4 * lh + 8;
    s += S.t(lx, ny, dar ? ['Volatile, spinal, epidural: vasoconstrictor', 'response ↓ · shivering threshold ↓', 'Hypothermia: ischaemia, arrhythmia, coagulopathy,', 'prolonged muscle relaxant effect'] : ['Volatile, spinal, epidural:', 'vasoconstrictor response ↓, shivering threshold ↓', 'Hypothermia: myocardial ischaemia, arrhythmia,', 'coagulopathy, prolonged relaxant effect'], { c: 'k m', lh: 17 });
    return s;
  }

  function ajTitreme(S, t) {
    const dar = S.dar;
    const faz = (t % 10) / 10, tedavi = faz > 0.5, u = tedavi ? yumus((faz - 0.5) / 0.25) : 0;
    const titre = 1 - u;
    let s = '';
    s += S.t(dar ? 14 : 20, 22, tedavi ? 'Treatment: warm air + pethidine' : 'Shivering: effort to generate heat', { c: 'b', renk: tedavi ? 'ok' : 'crit' });
    /* kas lifleri */
    const mx = dar ? 20 : 28, mw = dar ? 186 : 228, my = dar ? 48 : 52;
    for (let f = 0; f < 3; f++) {
      const jit = titre * 2.2 * Math.sin(t * 38 + f * 2), y = my + f * 26 + jit;
      const kis = titre * 4 * (0.5 + 0.5 * Math.sin(t * 38 + f));
      s += S.kutu(mx + kis, y, mw - 2 * kis, 22, { r: 11, dolgu: 'clin-soft', renk: 'clin', w: 1.6 });
      for (let k = 1; k < 18; k++) { const x = mx + kis + ((mw - 2 * kis) * k) / 18; s += S.cizgi([[x, y + 4], [x, y + 18]], { renk: 'clin', w: 1, soluk: k % 2 === 0 }); }
    }
    s += S.t(mx + mw / 2, my + 96, 'Skeletal muscle', { a: 'middle', c: 'k m' });
    /* sıcaklık */
    const tx = dar ? 260 : 292, ty = dar ? 50 : 52;
    s += termometre(S, tx, ty, dar ? 92 : 110, 0.45 + 0.4 * titre, titre > 0.5 ? 'crit' : 'warn');
    if (titre > 0.5) s += dar ? S.t(tx + 18, ty + 14, ['38–39 °C', 'metabolik', 'asidoz'], { c: 'k b', renk: 'crit', lh: 16 }) : S.t(20, 42, 'if severe, 38–39 °C hyperthermia + metabolic acidosis', { c: 'k b', renk: 'crit' });
    s += S.t(tx, ty + (dar ? 130 : 148), 'if severe', { a: 'middle', c: 'k m' });
    /* barlar */
    const by = dar ? 270 : 262, bh = dar ? 80 : 86, bw = dar ? 40 : 40;
    const bx = dar ? [40, 118, 196] : [46, 126, 206];
    const bl = [['O₂', 'consumption'], ['CO₂', 'production'], ['Cardiac', 'output']];
    bx.forEach((x, i) => {
      const v = 0.3 + 0.62 * titre + titre * 0.05 * Math.sin(t * 6 + i);
      s += S.kutu(x, by - bh, bw, bh, { r: 3, dolgu: 'paper', renk: 'line', w: 1 });
      s += S.kutu(x, by - bh * v, bw, bh * v, { r: 3, dolgu: titre > 0.5 ? 'crit-soft' : 'ok-soft', renk: titre > 0.5 ? 'crit' : 'ok', w: 1.4 });
      s += S.t(x + bw / 2, by + 18, bl[i], { a: 'middle', c: 'k', lh: 15 });
    });
    s += S.cizgi([[bx[0] - 6, by - bh * 0.3], [bx[2] + bw + 6, by - bh * 0.3]], { renk: 'muted', w: 1, kesik: true });
    s += S.t(bx[2] + bw + 10, by - bh * 0.3 + 4, 'basal', { c: 'k m' });
    /* basınçlı sıcak hava cihazı */
    const ux = dar ? 18 : 340, uy = dar ? 352 : 66;
    s += S.t(ux, uy - 10, 'Forced-air warming', { c: 'b', renk: 'warn' });
    s += S.kutu(ux, uy, 74, 54, { r: 6, dolgu: 'paper', renk: 'ink', w: 1.6 });
    for (let k = 0; k < 4; k++) s += S.cizgi([[ux + 10, uy + 12 + k * 9], [ux + 44, uy + 12 + k * 9]], { renk: 'muted', w: 1.4 });
    s += S.daire(ux + 59, uy + 26, 8, { dolgu: 'warn-soft', renk: 'warn', w: 1.4 });
    const bxx = dar ? 160 : 456, byy = dar ? 362 : 122, bww = dar ? 186 : 172;
    const hortum = [[ux + 74, uy + 30], [ux + 96, uy + 38], [bxx - 18, byy + 6], [bxx + 6, byy + 18]];
    s += S.cizgi(hortum, { renk: 'muted', w: 9 });
    s += S.cizgi(hortum, { renk: 'line', w: 5, kesik: true });
    if (tedavi) s += S.akis(hortum, t, { renk: 'warn', n: 4, hiz: 0.6, r: 3 });
    let bat = `M${bxx} ${byy}L${bxx + bww} ${byy}L${bxx + bww} ${byy + 40}`;
    for (let k = 8; k > 0; k--) bat += `Q${S.f(bxx + (bww * (k - 0.5)) / 8)} ${byy + 52} ${S.f(bxx + (bww * (k - 1)) / 8)} ${byy + 40}`;
    s += yol(S, bat + 'Z', { dolgu: tedavi ? 'warn-soft' : 'paper', renk: 'warn', w: 1.8 });
    for (let k = 1; k < 8; k++) s += S.cizgi([[bxx + (bww * k) / 8, byy + 4], [bxx + (bww * k) / 8, byy + 38]], { renk: 'warn', w: 1, soluk: true });
    s += S.t(bxx + bww / 2, byy + 72, dar ? 'lamp/blanket less effective' : 'lamp / blanket less effective', { a: 'middle', c: 'k m' });
    /* meperidin */
    const sx = dar ? 110 : 400, sy = dar ? 474 : 238;
    s += S.t(dar ? 14 : 340, sy - 22, 'Pethidine 10–25 mg IV', { c: 'b k', renk: 'clin' });
    s += siringa(S, sx, sy, dar ? 130 : 150, tedavi ? 0.2 + 0.7 * u : 0.15, 'clin');
    s += S.rozet(dar ? 180 : 485, dar ? 512 : 282, 'Intubated + sedated: small-dose muscle relaxant', { w: dar ? 340 : 296, dolgu: 'basic-soft', renk: 'basic' });
    if (dar) s += S.t(14, 538, ['Exclude: bacteraemia/sepsis, drug allergy,', 'transfusion reaction'], { c: 'k b', renk: 'crit', lh: 17 });
    else s += S.rozet(320, 326, 'Exclude: bacteraemia / sepsis · drug allergy · transfusion reaction', { w: 500, dolgu: 'crit-soft', renk: 'crit' });
    return s;
  }

  VIZ.kl28b_ajit_titreme = (el) => SEKIL.adim(el, {
    baslik: 'Management of postoperative agitation and mechanisms of hypothermia and shivering',
    vb: [640, 340], vbDar: [360, 566], oto: false, hareket: true,
    adimlar: [
      { ad: AJ_AD[0], metin: AJ_METIN[0], ciz: ajTani },
      { ad: AJ_AD[1], metin: AJ_METIN[1], ciz: ajTedavi },
      { ad: AJ_AD[2], metin: AJ_METIN[2], ciz: ajHipotermi },
      { ad: AJ_AD[3], metin: AJ_METIN[3], ciz: ajTitreme }
    ]
  });

  /* ---------- 4) Apfel PONV skoru eğrisi (SEKIL.grafik) ---------- */
  const APFEL = [10, 21, 39, 61, 79];
  const apfelY = (x) => {
    const i = Math.min(3, Math.max(0, Math.floor(x)));
    const f = x - i;
    return APFEL[i] + (APFEL[i + 1] - APFEL[i]) * f;
  };
  const APFEL_ONERI = [
    ['0 factors · Low risk (10%)', 'Routine prophylaxis for everyone is debatable; it appears cost-effective in groups such as day-case patients.'],
    ['1 factor · Low–moderate risk (21%)', 'The decision on prophylaxis depends on the patient group; in day-case patients, prophylaxis for everyone appears cost-effective.'],
    ['2 factors · Moderate–high risk (39%)', 'More than one risk factor: prophylaxis should be given; 2–3 agents acting on different receptors are more effective than a single agent.'],
    ['3 factors · High risk (61%)', 'Multi-agent prophylaxis (e.g. 5-HT₃ antagonist + dexamethasone); propofol anaesthesia reduces the incidence of PONV.'],
    ['4 factors · Very high risk (79%)', '2–3 agents acting on different receptors; opioids increase the risk, propofol reduces it.']
  ];
  const APFEL_ETKEN = ['Female sex', 'Non-smoking', 'PONV / motion sickness', 'Postop opioid'];

  VIZ.kl28b_apfel = (el) => SEKIL.grafik(el, {
    baslik: 'PONV probability and prophylaxis by number of Apfel risk factors',
    vb: [640, 340], vbDar: [380, 390],
    x: { min: 0, max: 4, ad: 'Number of Apfel risk factors', adimlar: [0, 1, 2, 3, 4] },
    y: { min: 0, max: 100, ad: 'Estimated PONV probability (%)', adimlar: [0, 20, 40, 60, 80, 100] },
    param: [{ id: 'r', ad: 'Number of Apfel risk factors', min: 0, max: 4, adim: 1, deger: 2, birim: 'agent' }],
    bolgeler: () => [
      { x1: 0, x2: 1, renk: 'ok-soft', ad: 'Low' },
      { x1: 1, x2: 2, renk: 'warn-soft', ad: 'Moderate' },
      { x1: 2, x2: 4, renk: 'crit-soft', ad: 'High risk' }
    ],
    egriler: [{ f: apfelY, renk: 'accent', w: 3, ad: 'Apfel curve', adYer: 0.87 }],
    dikey: (p) => [{ x: p.r, renk: p.r >= 3 ? 'crit' : p.r >= 2 ? 'warn' : 'ok' }],
    noktalar: (p) => [{ x: p.r, y: APFEL[p.r], ad: APFEL[p.r] + '\x25', renk: p.r >= 3 ? 'crit' : p.r >= 2 ? 'warn' : 'ok' }],
    ek: (S, p, X, Y) => {
      const col = p.r >= 3 ? 'crit' : p.r >= 2 ? 'warn' : 'ok';
      let s = '';
      APFEL_ETKEN.forEach((a, k) => {
        const on = k < p.r;
        const w = S.dar ? a.length * 9 + 20 : a.length * 7.6 + 34;
        const x = S.dar ? X(0.08) + w / 2 : X(k % 2 ? 1.28 : 0.1) + w / 2;
        const y = S.dar ? Y(95 - k * 10) : Y(k < 2 ? 94 : 84);
        s += S.rozet(x, y, (on ? '✓ ' : '') + a, { w: w + (on ? 14 : 0), dolgu: on ? col + '-soft' : 'paper', renk: on ? col : 'line', yazi: on ? 'ink' : 'muted' });
      });
      return s;
    },
    okuma: (p) => `<b>${APFEL_ONERI[p.r][0]}.</b> ${APFEL_ONERI[p.r][1]} In patients with more than one risk factor, combining two or three agents acting on different receptors is more effective than a single agent. [[K7 s. 2432–2434]]`
  });

  /* ---------- 5) Modifiye Aldrete: radar + toplam göstergesi + fizyolojik izler ---------- */
  VIZ.kl28b_aldrete = (el) => {
    const viz = el.closest('.viz');
    if (viz) viz.classList.add('kl28b-ald');
    return SEKIL.sahne(el, {
      baslik: 'Modified Aldrete recovery score: five criteria and total',
      vb: [640, 340], vbDar: [380, 610], hareket: true,
      secenek: { id: 'tip', ad: 'Aldrete scoring system', liste: [{ d: 'mod', ad: 'Modified (SpO₂)' }, { d: 'ozg', ad: 'Original (Colour)' }] },
      param: ALD.map((o) => ({ id: o.id, ad: o.adMod, min: 0, max: 2, adim: 1, deger: 2, birim: 'score' })),
      ciz: aldreteCiz,
      metin: (p) => {
        const top = ALD.reduce((a, o) => a + p[o.id], 0);
        const mod = p.tip === 'mod';
        const dur = ALD.map((o) => `${mod ? o.adMod : o.adOzg}: ${(mod ? o.mod : o.ozg)[p[o.id]]} (${p[o.id]})`).join(' · ');
        return `<b>Total Aldrete score: ${top}/10.</b> ${dur}. The ideal target is 10 points; at least 9 points are required for PACU discharge. Patients to be transferred to intensive care do not have to meet all the criteria. [[K7 s. 2436]]`;
      }
    });
  };
  const ALD = [
    { id: 'oks', adMod: 'Oxygenation', adOzg: 'Colour', mod: ['SpO₂ <90% with O₂', 'SpO₂ >90% with O₂', 'SpO₂ >92% on room air'], ozg: ['Cyanotic', 'Pale / dusky', 'Pink'] },
    { id: 'sol', adMod: 'Respiration', adOzg: 'Respiration', mod: ['Apnoea', 'Dyspnoeic, shallow, limited', 'Breathes deeply, coughs freely'], ozg: ['Apnoea / obstruction', 'Shallow but adequate', 'Breathes deeply, coughs'] },
    { id: 'dol', adMod: 'Circulation', adOzg: 'Circulation', mod: ['BP more than 50 mmHg above or below normal', 'BP ±20–50 mmHg from normal', 'BP within ±20 mmHg of normal'], ozg: ['BP deviates >50% from normal', 'BP deviates 20–50% from normal', 'BP deviates ≤20% from normal'] },
    { id: 'bil', adMod: 'Consciousness', adOzg: 'Consciousness', mod: ['Not responding', 'Rousable to voice', 'Fully awake'], ozg: ['No response', 'Rousable', 'Awake, oriented'] },
    { id: 'akt', adMod: 'Activity', adOzg: 'Activity', mod: ['No movement', 'Two limbs', 'All limbs'], ozg: ['No movement', 'Two limbs', 'All limbs'] }
  ];
  const RENKV = ['crit', 'warn', 'ok'];

  function aldreteCiz(S, t, p) {
    const dar = S.dar, mod = p.tip === 'mod';
    const top = ALD.reduce((a, o) => a + p[o.id], 0);
    const tc = top === 10 ? 'ok' : top >= 9 ? 'accent' : 'crit';
    let s = '';
    /* radar */
    const cx = dar ? 190 : 178, cy = dar ? 142 : 172, R = dar ? 88 : 98;
    const aci = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const rr = (v) => R * (0.2 + 0.4 * v);
    const pt = (i, r) => [cx + r * Math.cos(aci(i)), cy + r * Math.sin(aci(i))];
    [0, 1, 2].forEach((v) => { s += yol(S, S.d([0, 1, 2, 3, 4].map((i) => pt(i, rr(v)))) + 'Z', { dolgu: v === 2 ? 'chip' : 'none', renk: 'line', w: 1.2, kesik: v < 2 }); });
    ALD.forEach((o, i) => { s += S.cizgi([[cx, cy], pt(i, rr(2) + 6)], { renk: 'line', w: 1 }); });
    s += yol(S, S.d(ALD.map((o, i) => pt(i, rr(p[o.id])))) + 'Z', { dolgu: tc + '-soft', renk: tc, w: 2.4 });
    ALD.forEach((o, i) => {
      const v = p[o.id], q = pt(i, rr(v));
      s += S.daire(q[0], q[1], 6, { dolgu: RENKV[v], renk: 'paper', w: 1.5 });
      const l = pt(i, rr(2) + 16), c = Math.cos(aci(i));
      const a = Math.abs(c) < 0.3 ? 'middle' : c > 0 ? 'start' : 'end';
      const ly = l[1] + (Math.sin(aci(i)) > 0.5 ? 14 : Math.sin(aci(i)) < -0.5 ? -4 : 5);
      s += S.t(l[0], ly, (mod ? o.adMod : o.adOzg) + ' ' + v, { a, c: 'k b', renk: RENKV[v] });
    });
    /* toplam göstergesi */
    const gx = dar ? 190 : 488, gy = dar ? 352 : 118, gr = dar ? 76 : 78;
    const ga = (v) => Math.PI + (v / 10) * Math.PI;
    const yay = (v1, v2) => { const a1 = ga(v1), a2 = ga(v2); return `M${S.f(gx + gr * Math.cos(a1))} ${S.f(gy + gr * Math.sin(a1))}A${gr} ${gr} 0 0 1 ${S.f(gx + gr * Math.cos(a2))} ${S.f(gy + gr * Math.sin(a2))}`; };
    s += yol(S, yay(0, 8.95), { renk: 'crit-soft', w: 16 }) + yol(S, yay(9.05, 9.95), { renk: 'accent-soft', w: 16 });
    s += yol(S, yay(0, top), { renk: tc, w: 6 });
    [0, 5, 9, 10].forEach((v) => {
      const a = ga(v), x = gx + (gr + 18) * Math.cos(a), y = gy + (gr + 18) * Math.sin(a);
      s += S.cizgi([[gx + (gr - 10) * Math.cos(a), gy + (gr - 10) * Math.sin(a)], [gx + (gr + 9) * Math.cos(a), gy + (gr + 9) * Math.sin(a)]], { renk: v === 9 ? 'accent' : 'muted', w: v === 9 ? 2.4 : 1.2 });
      s += S.t(x, y + 5, String(v), { a: v === 0 ? 'end' : v >= 9 ? 'start' : 'middle', c: 'k' + (v === 9 ? ' b' : ' m'), renk: v === 9 ? 'accent' : undefined });
    });
    const na = ga(top);
    s += S.cizgi([[gx, gy], [gx + (gr - 18) * Math.cos(na), gy + (gr - 18) * Math.sin(na)]], { renk: 'ink', w: 3 });
    s += S.daire(gx, gy, 6, { dolgu: 'ink', renk: 'ink' });
    s += S.t(gx, gy - 24, top + '/10', { a: 'middle', c: 'b', renk: tc });
    const durum = top === 10 ? 'Ideal: discharge from PACU' : top >= 9 ? 'Minimum threshold (≥9) met' : 'Threshold (≥9) not met';
    s += S.t(gx, gy + 24, durum, { a: 'middle', c: 'k b', renk: tc });
    /* fizyolojik izler */
    const tx0 = dar ? 22 : 352, tx1 = dar ? 358 : 626;
    const ry = dar ? [432, 494, 556] : [186, 236, 286];
    const vo = p.oks, vs = p.sol, vd = p.dol;
    s += S.t(tx0, ry[0], (mod ? 'SpO₂ · ' : 'Colour · ') + (mod ? ALD[0].mod : ALD[0].ozg)[vo], { c: 'k b', renk: RENKV[vo] });
    if (mod) s += iz(S, tx0, tx1, ry[0] + 34, [6, 12, 20][vo], 56, t * 70, plethF, { renk: RENKV[vo], w: 2 });
    else {
      const sw = [['basic', 'mavi'], ['line', 'soluk'], ['crit-soft', 'pembe']][vo];
      s += S.kutu(tx0, ry[0] + 10, 60, 24, { r: 12, dolgu: sw[0], renk: 'ink', w: 1 });
    }
    s += S.t(tx0, ry[1], 'Respiration · ' + (mod ? ALD[1].mod : ALD[1].ozg)[vs], { c: 'k b', renk: RENKV[vs] });
    if (vs === 0) s += S.cizgi([[tx0, ry[1] + 24], [tx1, ry[1] + 24]], { renk: 'crit', w: 2 });
    else s += iz(S, tx0, tx1, ry[1] + 32, vs === 2 ? 22 : 8, vs === 2 ? 110 : 46, t * (vs === 2 ? 40 : 70), solF, { renk: RENKV[vs], w: 2 });
    s += S.t(tx0, ry[2], (mod ? ALD[2].mod : ALD[2].ozg)[vd], { c: 'k b', renk: RENKV[vd] });
    const bx = (v) => S.lerp(tx0 + 10, tx1 - 10, (v + 70) / 140), byy = ry[2] + 22;
    s += S.kutu(bx(-70), byy - 7, bx(70) - bx(-70), 14, { r: 7, dolgu: 'crit-soft', renk: 'none', w: 0 });
    s += S.kutu(bx(-50), byy - 7, bx(50) - bx(-50), 14, { r: 0, dolgu: 'warn-soft', renk: 'none', w: 0 });
    s += S.kutu(bx(-20), byy - 7, bx(20) - bx(-20), 14, { r: 0, dolgu: 'ok-soft', renk: 'none', w: 0 });
    [-50, -20, 0, 20, 50].forEach((v) => { s += S.cizgi([[bx(v), byy - 9], [bx(v), byy + 9]], { renk: 'muted', w: 1 }); s += S.t(bx(v), byy + 24, (v > 0 ? '+' : '') + v + (mod ? '' : '%'), { a: 'middle', c: 'k m' }); });
    const sap = [60, 35, 10][vd] * (0.85 + 0.15 * Math.sin(t * 1.5));
    s += S.daire(bx(sap), byy, 7, { dolgu: RENKV[vd], renk: 'paper', w: 1.6 });
    return s;
  }

})();
