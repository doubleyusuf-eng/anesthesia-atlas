/* Klinik 36a şekilleri: 2 resim (cizim), 5 mekanizma (sahne), 4 eğri (grafik). Kaynak: K8 C2 s. 808–816 */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const { RM } = window.VIZ_YARDIM;
  const K = (s) => `[[K8 C2 s. ${s}]]`;
  const f = (v) => (Math.round(v * 10) / 10).toString();
  const vir = (v, n = 1) => v.toFixed(n);
  const hf = (v) => vir(v, v % 1 ? 1 : 0);
  const R = (k) => { const v = Math.sin((k + 1) * 12.9898) * 43758.5453; return v - Math.floor(v); };
  const lerp = (a, b, u) => a + (b - a) * u;
  const kis = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const yum = (u) => { u = kis(u); return u * u * (3 - 2 * u); };
  const st = (o) => { const r = window.SEKIL.renk; return `style="fill:${r(o.dolgu)};stroke:${r(o.renk)};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linecap:round;stroke-linejoin:round${o.kesik ? ';stroke-dasharray:' + (o.kesik === true ? '5 5' : o.kesik) : ''}"`; };
  const P = (d, o = {}) => `<path d="${d}" ${st(o)}/>`;
  const E = (x, y, rx, ry, o = {}) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" ${st(o)}${o.r ? ` transform="rotate(${f(o.r)} ${f(x)} ${f(y)})"` : ''}/>`;
  const G = (x, y, s, ic) => `<g transform="translate(${f(x)} ${f(y)})${s !== 1 ? ` scale(${s})` : ''}">${ic}</g>`;
  const ilac = (x, y, o = {}) => E(x, y, o.r || 4.6, o.r || 4.6, { dolgu: o.renk || 'clin', renk: 'paper', w: 1.2, op: o.op });
  const imlec = (x1, y1, x2, y2) => P(`M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`, { renk: 'muted', w: 1.1 }) + E(x2, y2, 2.2, 2.2, { dolgu: 'muted' });

  /* ---------- 1. omurga: resim ---------- */
  VIZ.kl36a_omurga = (el) => SEKIL.cizim(el, {
    baslik: 'Midline section of the neonatal and adult lumbosacral spine',
    giris: `First find the tip of the cord and dural sac in the neonate, then switch to the adult view. ${K(808)}`,
    gorunumler: [
      { ad: 'Neonate', resim: '../img/klinik/36a-omurga-yenidogan.webp', en: 1024, boy: 1536, noktalar: [
        { x: 486, y: 638, ad: 'Conus medullaris', metin: `Ends at L3 or L4 in the neonate. The risk of direct cord trauma is higher; avoid epidural approaches above L3 where possible. ${K('808, 810')}` },
        { x: 385, y: 1185, ad: 'Tip of the dural sac', metin: `Ends at S3 or S4. The dura can be punctured accidentally; check for CSF leakage with every approach, including the caudal approach. ${K('808, 810')}` },
        { x: 300, y: 468, ad: 'Cartilaginous vertebral body', metin: `Offers little resistance to a sharp needle; the ossification centre can be damaged. Use a short needle with a short bevel. Do not force it if you encounter resistance. ${K('809–810')}` },
        { x: 319, y: 1008, ad: 'Unfused sacral space', metin: `The spaces between the sacral vertebrae are open. An intervertebral sacral epidural approach can be used throughout childhood. ${K(810)}` },
        { x: 381, y: 1281, ad: 'Sacral hiatus', metin: `Does not grow; it becomes relatively smaller with age. After 6–8 years it is harder to find and caudal blocks fail more often. ${K(810)}` },
        { x: 478, y: 999, ad: 'Epidural fat', metin: `Very fluid up to 6–7 years; local anaesthetic spreads widely, longitudinally and circumferentially. ${K('809, 811')}` },
        { x: 262, y: 208, ad: 'Single spinal curve', metin: `There is a single curve at birth; before 6 months the epidural needle is kept in the same direction at every level. Cervical lordosis forms at 3–6 months, lumbar lordosis at 8–9 months. ${K('809–810')}` },
        { x: 354, y: 904, ad: 'Level of Tuffier’s line: L5–S1', metin: `In the infant the line crosses the spine at or below L5; it passes through the L5–S1 space rather than L4–L5. ${K(810)}` }
      ] },
      { ad: 'Adult', resim: '../img/klinik/36a-omurga-eriskin.webp', en: 1024, boy: 1536, noktalar: [
        { x: 399, y: 366, ad: 'Conus medullaris', metin: `Ends at L1. This level is not reached until the end of the first year. ${K(808)}` },
        { x: 412, y: 1094, ad: 'Tip of the dural sac', metin: `Ends at S2; in the neonate it is at S3 or S4. ${K(808)}` },
        { x: 211, y: 619, ad: 'Lumbar lordosis', metin: `Begins to form at 8–9 months. After 6 months the direction of the epidural needle changes according to the spinal curves. ${K('809–810')}` },
        { x: 215, y: 838, ad: 'Level of Tuffier’s line: L4–L5', metin: `Once the iliac crests have ossified and grown, the line passes through the L4–L5 space. ${K(810)}` },
        { x: 337, y: 1155, ad: 'Fused sacrum', metin: `The open sacral spaces of the child are absent here. ${K(810)}` },
        { x: 383, y: 1271, ad: 'Sacral hiatus', metin: `Relatively small; it becomes harder to find after 6–8 years. ${K(810)}` }
      ] }
    ]
  });

  /* ---------- 2. miyelin ve epidural yayılım ---------- */
  function aksonPaneli(S, t, yet, kons) {
    const n = yet ? 8 : 3, d = yet ? 6 : 4, ust = 196, alt = 254, sol = 134, sag = 186;
    const esik = yet ? 2 : 1, tam = kons >= esik;
    const dolu = tam ? 3 : kons >= 1.5 ? 2 : 1;
    const tOn = yet ? 5 : 2, tOff = yet ? 14 : 8, blok = t >= tOn && t < tOff;
    let s = P(`M0 ${ust}H320V${alt}H0Z`, { dolgu: 'basic-soft' });
    /* miyelin: dış sarım boğuma en yakın biter */
    [[0, sol, 1], [320, sag, -1]].forEach(([x0, xe, y]) => {
      [[ust, -1], [alt, 1]].forEach(([ym, v]) => {
        const h = n * d + 3;
        s += P(`M${x0} ${ym}V${ym + v * h}H${xe - y * 12}Q${xe} ${ym + v * h} ${xe} ${ym}Z`, { dolgu: 'warn-soft' });
        for (let k = 0; k < n; k++) {
          const x = xe - y * (n - 1 - k) * 4.5, yy = ym + v * (k + 1) * d;
          s += P(`M${x0} ${yy}H${f(x - y * 9)}Q${f(x)} ${yy} ${f(x)} ${ym + v * 2}`, { renk: 'warn', w: yet ? 2.4 : 1.6, op: 0.85 });
        }
      });
    });
    /* akson zarı: çift çizgi */
    [ust, alt].forEach((y) => { s += P(`M0 ${y}H320`, { renk: 'basic', w: 5 }) + P(`M0 ${y}H320`, { renk: 'paper', w: 1.6 }); });
    /* aksiyon potansiyeli: ilerleyen depolarizasyon */
    const u = RM ? 0.4 : (t * 0.55) % 1, dur = blok && tam;
    const px = dur ? Math.min(u * 320, 138) : u * 320;
    const pop = dur ? kis(1 - (u * 320 - 120) / 60) : blok && px > 160 ? 0.4 : 1;
    s += E(px, 225, 34, 22, { dolgu: 'accent', op: 0.25 * pop }) + E(px, 225, 20, 14, { dolgu: 'accent', op: 0.65 * pop }) + P(`M${f(px - 8)} 225h14m-5 -5l5 5l-5 5`, { renk: 'paper', w: 2.2, op: pop });
    /* sodyum kanalları */
    const kx = [145, 160, 175];
    kx.forEach((x) => [ust, alt].forEach((y) => { s += `<rect x="${x - 6.5}" y="${y - 10}" width="5" height="20" rx="2.5" ${st({ dolgu: 'basic', renk: 'paper', w: 0.8 })}/><rect x="${x + 1.5}" y="${y - 10}" width="5" height="20" rx="2.5" ${st({ dolgu: 'basic', renk: 'paper', w: 0.8 })}/>`; }));
    /* ilaç parçacıkları */
    const N = Math.round(kons * 7), depo = yet ? Math.min(8, Math.round(kons * 4)) : 2;
    for (let k = 0; k < N; k++) {
      const sx = 22 + R(k) * 276, sy = 50 + R(k + 40) * 62, w = RM ? 0 : Math.sin(t * 1.6 + k) * 4;
      let x = sx + w, y = sy + (RM ? 0 : Math.cos(t * 1.3 + k * 2) * 3), op = 1;
      if (k < dolu) {
        const a = yum((t - tOn * 0.35) / (tOn * 0.65)), c = yum((t - tOff) / 1.6), hx = kx[(k + 1) % 3];
        x = lerp(x, hx, a); y = lerp(y, ust, a);
        if (c > 0) { y = lerp(ust, 60, c); op = 1 - c; }
      } else if (k < dolu + depo) {
        const j = k - dolu, sg = j % 2, mx = sg ? 204 + R(k + 9) * 100 : 14 + R(k + 9) * 100, my = ust - 4 - R(k + 70) * (n * d - 6);
        const a = yum((t - 0.6) / (tOn * 0.8)), rel = yum((t - (yet ? 8 + j * 0.6 : 5 + j)) / 1.6);
        x = lerp(x, mx, a); y = lerp(y, my, a);
        if (rel > 0) { x = lerp(mx, 160, rel); y = lerp(my, ust - 16, rel); op = 1 - rel * 0.9; }
      } else op = kis(1 - (t - tOff + 3) / 4, 0.12, 1);
      s += ilac(x, y, { op });
    }
    /* süre çubuğu */
    const X = (v) => 10 + (v / 17) * 300;
    s += `<rect x="10" y="346" width="300" height="9" rx="4.5" ${st({ dolgu: 'line' })}/><rect x="${f(X(tOn))}" y="346" width="${f(X(tOff) - X(tOn))}" height="9" rx="4.5" ${st({ dolgu: 'clin', op: tam ? 1 : 0.35 })}/>`;
    s += P(`M${f(X(Math.min(t, 17)))} 340v21`, { renk: 'ink', w: 2.4 });
    s += S.t(10, 375, 'drug given', { c: 'k m' }) + S.t(310, 375, tam ? 'block duration' : 'incomplete block', { a: 'end', c: 'b k', renk: 'clin' });
    s += S.t(10, 18, 'Nerve fibre, node of Ranvier', { c: 'b' });
    s += imlec(262, 138, 250, ust - (yet ? 24 : 7)) + S.t(264, 134, 'Myelin', { c: 'k' });
    s += imlec(100, 322, 143, alt + 8) + S.t(96, 326, 'Sodium channel', { c: 'k', a: 'end' });
    return s;
  }
  function epiduralPaneli(S, t, yet) {
    const cx = 145, cy = 172;
    let s = S.t(0, 18, 'Epidural space, transverse section', { c: 'b' });
    const kemik = { dolgu: yet ? 'chip' : 'basic-soft', renk: 'muted', w: 1.8 };
    /* vertebra: gövde, pedikül, transvers ve spinöz çıkıntı */
    s += P('M88 78C86 44 112 34 145 34S204 44 202 78C203 100 206 108 218 126C240 124 262 128 276 140C282 150 272 158 258 156C238 154 228 168 218 190C204 222 172 232 160 250C156 272 156 292 152 302Q145 310 138 302C134 292 134 272 130 250C118 232 86 222 72 190C62 168 52 154 32 156C18 158 8 150 14 140C28 128 50 124 72 126C84 108 87 100 88 78Z', kemik);
    s += yet ? P('M100 62q45 -14 90 0M100 76q45 -12 90 0M104 90q40 -8 82 0', { renk: 'muted', w: 1, op: 0.5 }) : E(cx, 70, 26, 15, { dolgu: 'chip', renk: 'muted', w: 1.3 });
    s += E(cx, cy, 62, 50, { dolgu: 'paper', renk: 'muted', w: 1.8 });
    /* sinir kökleri ve gevşek kılıf */
    const kok = (y) => [[cx + y * 26, cy + 4], [cx + y * 62, cy + 14], [cx + y * 100, cy + 40], [cx + y * 136, cy + 84]];
    [-1, 1].forEach((y) => { const k = kok(y), d = `M${k[0]}Q${k[1]} ${k[2]}T${k[3]}`; s += P(d, { renk: 'muted', w: yet ? 19 : 27 }) + P(d, { renk: 'paper', w: yet ? 16 : 24 }) + P(d, { renk: 'warn', w: 10 }) + P(d, { renk: 'warn-soft', w: 6.5 }); });
    /* yağ: çocukta gevşek damlacık, erişkinde sık lobül */
    const ny = yet ? 22 : 26;
    for (let k = 0; k < ny; k++) { const a = (k / ny) * 6.283, q = k % 2 ? 0.84 : 0.7, o = RM || yet ? 0 : Math.sin(t + k) * 1.5; if (Math.abs(Math.sin(a) - 0.12) < 0.2) continue; s += E(cx + Math.cos(a) * 62 * q + o, cy + Math.sin(a) * 50 * q, yet ? 7.6 : 4.4, yet ? 6.6 : 4.4, { dolgu: 'warn-soft', renk: 'warn', w: yet ? 1.4 : 0.9 }); }
    /* dural kese ve kauda equina */
    s += E(cx, cy, 33, 25, { dolgu: 'basic-soft', renk: 'basic', w: 2.6 });
    for (let k = 0; k < 12; k++) { const a = k * 2.4, q = 5 + k * 1.5; s += E(cx + Math.cos(a) * q * 1.15, cy + Math.sin(a) * q * 0.85, 2.7, 2.7, { dolgu: 'warn-soft', renk: 'warn', w: 1 }); }
    /* ilaç */
    const ac = yum(t / (yet ? 4 : 2.5)), yay = yet ? 0.75 : 3.0, n = yet ? 13 : 28;
    for (let k = 0; k < n; k++) { const a = Math.PI / 2 + ((k / (n - 1)) * 2 - 1) * yay * ac, q = 0.64 + R(k + 5) * 0.26, o = RM ? 0 : Math.sin(t * 1.4 + k) * 0.02; s += ilac(cx + Math.cos(a + o) * 62 * q, cy + Math.sin(a + o) * 50 * q, { r: 3.8 }); }
    if (!yet && ac > 0.8) [-1, 1].forEach((y) => { const b = kok(y).map((p, i) => [p[0], p[1] + (i ? 9 : 4)]); const eg = []; for (let i = 0; i <= 10; i++) { const u = i / 10; eg.push([lerp(b[0][0] + y * 22, b[3][0], u), lerp(b[0][1] + 10, b[3][1] - 8, u * u * 0.5 + u * 0.5)]); } s += S.akis(eg, t, { renk: 'clin', n: 6, hiz: 0.16, r: 3.8 }); });
    s += imlec(232, 66, 187, 140) + S.t(234, 62, 'Epidural', { c: 'k' }) + S.t(234, 78, 'fat', { c: 'k' });
    s += imlec(50, 72, 119, 158) + S.t(48, 66, 'Dura', { a: 'middle', c: 'k' });
    s += imlec(232, 292, 254, 226) + S.t(228, 306, 'Root sheath', { a: 'middle', c: 'k' });
    s += S.t(cx, 342, yet ? 'Narrow spread, little leakage along the root' : 'Spreads widely, leaks along the roots', { a: 'middle', c: 'b k', renk: 'clin' });
    if (!yet) s += S.t(cx, 362, 'volume: up to 1.25 mL/kg', { a: 'middle', c: 'k' });
    return s;
  }
  VIZ.kl36a_miyelin = (el) => SEKIL.sahne(el, {
    baslik: 'Myelin thickness and epidural spread, infant and adult', vb: [640, 380], vbDar: [360, 776], hareket: true, sure: 17,
    secenek: { id: 'y', ad: 'Patient', liste: [{ d: 'i', ad: 'Infant' }, { d: 'e', ad: 'Adult' }] },
    param: [{ id: 'c', ad: 'Relative concentration', min: 1, max: 4, adim: 0.5, deger: 1, birim: 'fold' }],
    ciz: (S, t, p) => { const z = RM ? 7 : t, e = p.y === 'e'; return G(S.dar ? 20 : 6, 0, 1, aksonPaneli(S, z, e, p.c)) + (S.dar ? P('M20 388H340', { renk: 'line' }) : '') + G(S.dar ? 35 : 344, S.dar ? 402 : 0, 1, epiduralPaneli(S, z, e)); },
    metin: (p) => p.y === 'i'
      ? `<b>Infant.</b> Thin myelin retains little drug: the block starts quickly and wears off early. A dilute solution is enough for the block. Fluid fat and loose sheaths allow the drug to spread further and leak along the roots. ${K('809, 811')}`
      : `<b>Adult, ${vir(p.c)}-fold.</b> ${p.c >= 2 ? 'In the model, conduction stops.' : 'In the model the block is incomplete; at least twice the concentration is needed for the same quality as in the infant.'} Drug retained in the myelin is released later and prolongs the effect. ${K(809)}`
  });

  /* ---------- 3. dorsal boynuz ---------- */
  VIZ.kl36a_agri = (el) => SEKIL.sahne(el, {
    baslik: 'Synapse between the C fibre and the dorsal horn neuron in the neonate', vb: [640, 400], vbDar: [360, 450], hareket: true, sure: 6,
    param: [{ id: 'h', ad: 'After birth', min: 0, max: 4, adim: 0.5, deger: 0, birim: 'weeks' }],
    ciz: (S, t, p) => {
      const g = kis(p.h / 2), D = S.dar, u = RM ? 1 : t / 6;
      const C = D ? { bx: 92, by: 150, brx: 46, bry: 44, pl: 160, sx: 232, sr: 40, kom: [[326, 92], [326, 214]], iz: 290, ix: 34, iw: 306 }
        : { bx: 226, by: 150, brx: 66, bry: 52, pl: 318, sx: 418, sr: 54, kom: [[572, 88], [572, 214]], iz: 296, ix: 60, iw: 550 };
      const sure = lerp(0.78, 0.26, g), ates = u > 0.12 && u < 0.12 + sure, par = RM ? 0.5 : ates ? 0.55 + 0.45 * Math.abs(Math.sin(t * 14)) : 0.08;
      let s = '';
      /* komşu nöronlar ve taşma */
      const noron = (x, y, r, op) => { let d = ''; for (let k = 0; k < 6; k++) { const a = k * 1.047 + 0.4, b = a + 0.5; d += `${k ? 'L' : 'M'}${f(x + Math.cos(a - 0.22) * r)} ${f(y + Math.sin(a - 0.22) * r)}L${f(x + Math.cos(a) * r * 2)} ${f(y + Math.sin(a) * r * 1.9)}L${f(x + Math.cos(a + 0.2) * r)} ${f(y + Math.sin(a + 0.2) * r)}Q${f(x + Math.cos(b) * r * 0.78)} ${f(y + Math.sin(b) * r * 0.78)} `; const c = a + 1.047 - 0.22; d += `${f(x + Math.cos(c) * r)} ${f(y + Math.sin(c) * r)}`; } return P(d + 'Z', { dolgu: 'basic-soft', renk: 'basic', w: 1.8 }) + (op ? P(d + 'Z', { dolgu: 'crit', op }) : '') + E(x, y, r * 0.42, r * 0.42, { dolgu: 'paper', renk: 'basic', w: 1.4 }); };
      const tas = par * 0.7 * (1 - g);
      C.kom.forEach(([x, y]) => { s += noron(x, y, D ? 13 : 20, tas); });
      /* dorsal boynuz nöronu: soma, dendrit, sinaps sonrası zar */
      const { sx, sr, by, pl } = C, pb = 62;
      const gov = `M${pl} ${by - pb}C${pl + 14} ${by - pb + 4} ${pl + 22} ${by - sr} ${sx - 10} ${by - sr}C${sx + 10} ${by - sr} ${sx + sr * 0.7} ${by - sr - 8} ${sx + sr * 1.15} ${by - sr - 24}L${sx + sr * 1.3} ${by - sr - 14}C${sx + sr} ${by - sr * 0.6} ${sx + sr} ${by - 14} ${sx + sr * 1.7} ${by - 7}L${sx + sr * 1.7} ${by + 7}C${sx + sr} ${by + 14} ${sx + sr} ${by + sr * 0.6} ${sx + sr * 1.3} ${by + sr + 14}L${sx + sr * 1.15} ${by + sr + 24}C${sx + sr * 0.7} ${by + sr + 8} ${sx + 10} ${by + sr} ${sx - 10} ${by + sr}C${pl + 22} ${by + sr} ${pl + 14} ${by + pb - 4} ${pl} ${by + pb}Q${pl + 7} ${by} ${pl} ${by - pb}Z`;
      s += P(gov, { dolgu: 'basic-soft', renk: 'basic', w: 2.4 }) + P(gov, { dolgu: 'crit', op: par * lerp(0.6, 0.28, g) }) + E(sx, by, sr * 0.4, sr * 0.4, { dolgu: 'paper', renk: 'basic', w: 1.8 }) + E(sx, by, 5, 5, { dolgu: 'basic' });
      /* C lifi: ince miyelinsiz akson ve uç */
      const ak = `M0 ${by - 9}C${C.bx * 0.35} ${by - 12} ${C.bx - C.brx * 1.25} ${by - 8} ${C.bx - C.brx * 0.7} ${by - C.bry * 0.75}C${C.bx - 4} ${by - C.bry * 1.15} ${C.bx + C.brx} ${by - C.bry} ${C.bx + C.brx} ${by}C${C.bx + C.brx} ${by + C.bry} ${C.bx - 4} ${by + C.bry * 1.15} ${C.bx - C.brx * 0.7} ${by + C.bry * 0.75}C${C.bx - C.brx * 1.25} ${by + 8} ${C.bx * 0.35} ${by + 12} 0 ${by + 9}`;
      s += P(ak, { dolgu: 'clin-soft', renk: 'clin', w: 2.4 });
      if (u < 0.14 && !RM) s += E((u / 0.14) * C.bx, by, 16, 7, { dolgu: 'clin', op: 0.6 });
      for (let k = 0; k < 9; k++) { const a = k * 2.4, q = 0.22 + 0.5 * Math.sqrt(k / 9), x = C.bx + 4 + Math.cos(a) * C.brx * q, y = by + Math.sin(a) * C.bry * q; s += E(x, y, 7.5, 7.5, { dolgu: 'paper', renk: 'clin', w: 1.5 }) + [[-2, -1.5], [2.4, -1], [0, 2.6]].map(([i, j]) => E(x + i, y + j, 1.5, 1.5, { dolgu: 'crit' })).join(''); }
      /* substans P: aralığa salınım */
      const ara = C.bx + C.brx + 2, nP = 18;
      for (let k = 0; k < nP; k++) { const v = RM ? R(k) : kis((u - 0.12 - R(k) * 0.12) / 0.14); const op = RM ? 1 : v <= 0 ? 0 : u < 0.12 + sure ? 1 : kis(1 - (u - 0.12 - sure) / 0.1); if (op > 0) s += E(lerp(ara, pl - 7, v), by + (R(k + 30) * 2 - 1) * lerp(24, 54, v), 2.8, 2.8, { dolgu: 'crit', op }); }
      /* reseptörler: 12 → 5 */
      const nr = Math.round(lerp(12, 5, g));
      for (let k = 0; k < nr; k++) { const y = by - 55 + (110 * k) / (nr - 1), x = pl + 3 - Math.abs(y - by) * 0.035; s += P(`M${f(x + 9)} ${f(y)}H${f(x - 1)}M${f(x - 6)} ${f(y - 3.8)}Q${f(x - 1)} ${f(y - 3.4)} ${f(x - 1)} ${f(y)}Q${f(x - 1)} ${f(y + 3.4)} ${f(x - 6)} ${f(y + 3.8)}`, { renk: 'basic', w: 2.2 }); }
      /* inhibitör lif: üstten iner, olgunlaştıkça dolar */
      const iy = by - sr - 13, inh = `M${sx - 4} 28C${sx - 16} 46 ${sx + 6} ${iy - 26} ${sx - 6} ${iy - 9}`;
      s += P(inh, { renk: 'ok', w: lerp(2, 7, g), op: lerp(0.45, 1, g), kesik: g < 1 ? '6 7' : 0 }) + P(`M${sx - 24} ${iy + 10}Q${sx - 24} ${iy - 10} ${sx - 6} ${iy - 10}T${sx + 12} ${iy + 10}Q${sx - 6} ${iy + 6} ${sx - 24} ${iy + 10}Z`, { dolgu: g < 1 ? 'paper' : 'ok', renk: 'ok', w: 2, op: lerp(0.5, 1, g) });
      if (g > 0.4) s += S.akis([[sx - 4, 30], [sx - 5, iy - 10]], t, { renk: 'ok', n: 2, hiz: 0.5, r: 3 });
      /* yanıt izi */
      const { iz, ix, iw } = C, tab = iz + 78, son = RM ? 1 : u;
      const T = (v) => ix + v * iw;
      s += P(`M${ix} ${tab}H${ix + iw}`, { renk: 'line', w: 1.5 });
      let d = `M${ix} ${tab}`;
      for (let v = 0.13; v < 0.12 + sure && v < son; v += lerp(0.018, 0.028, g)) { const q = (v - 0.12) / sure, h = lerp(62, 38, g) * Math.pow(1 - q, 0.45); d += `L${f(T(v) - 2.5)} ${tab}L${f(T(v))} ${f(tab - h)}L${f(T(v) + 2)} ${tab + 4}L${f(T(v) + 4)} ${tab}`; }
      s += P(d + `L${f(T(son))} ${tab}`, { renk: 'crit', w: 1.8 });
      s += P(`M${f(T(0.1))} ${tab + 18}v-11m-4 5l4 -5l4 5`, { renk: 'clin', w: 2 }) + S.t(T(0.1) + 10, tab + 21, 'stimulus', { c: 'k', renk: 'clin' });
      s += S.t(ix, iz - 4, 'Neuronal response', { c: 'b k' }) + S.t(ix + iw, tab + 21, 'time', { a: 'end', c: 'k m' });
      /* etiketler */
      s += S.t(D ? 6 : 14, by - 22, 'C fibre', { c: 'b k', renk: 'clin' });
      s += imlec(D ? 112 : 250, by + 80, ara + 8, by + 40) + S.t(D ? 106 : 244, by + 96, 'Substance P', { a: 'middle', c: 'k' });
      s += imlec(pl + 34, by + 94, pl + 2, by + 52) + S.t(pl + 38, by + 108, 'Receptor', { a: D ? 'start' : 'start', c: 'k' });
      s += S.t(sx - 2, 18, 'Inhibitory pathway', { a: 'middle', c: 'b k', renk: 'ok' });
      s += D ? S.t(354, 52, 'Neighbouring neuron', { a: 'end', c: 'k m' }) : S.t(572, 38, 'Neighbouring neuron', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => p.h < 2
      ? `<b>${p.h ? hf(p.h) + ' wk' : 'At birth'}.</b> Receptors are abundant and inhibitory control is immature. Abundant substance P probably depolarises surrounding neurons as well; the response is exaggerated and prolonged. ${K(809)}`
      : `<b>Week ${hf(p.h)}.</b> Substance P receptors have decreased and inhibitory control has developed; the exaggerated response fades. The connection of the C fibre does not mature before the second week. ${K(809)}`
  });

  /* ---------- 4. kapillerde bağlanma ---------- */
  const agp = (x, y, r, dolu) => { const a = `M${f(-r * 0.36)} ${f(-r * 0.93)}L${f(-r * 0.26)} ${f(-r * 0.1)}Q0 ${f(r * 0.2)} ${f(r * 0.26)} ${f(-r * 0.1)}L${f(r * 0.36)} ${f(-r * 0.93)}A${r} ${r} 0 1 1 ${f(-r * 0.36)} ${f(-r * 0.93)}Z`; return G(x, y, 1, [[150, 1.55], [90, 1.6], [30, 1.55]].map(([d, q]) => { const c = Math.cos(d * 0.01745), v = Math.sin(d * 0.01745); return P(`M${f(c * r * 0.9)} ${f(v * r * 0.9)}L${f(c * r * q)} ${f(v * r * q)}`, { renk: 'basic', w: 1.6 }) + E(c * r * q, v * r * q, 2.2, 2.2, { dolgu: 'basic' }); }).join('') + P(a, { dolgu: 'basic', renk: 'paper', w: 1.2 }) + (dolu ? ilac(0, -r * 0.28) : '')); };
  const hsa = (x, y, dolu) => G(x, y, 1, P('M-17 -5C-15 -15 -5 -13 0 -8C5 -13 15 -15 17 -5C19 5 8 12 0 14C-8 12 -19 5 -17 -5Z', { dolgu: 'ok', renk: 'paper', w: 1.2 }) + (dolu ? ilac(0, -11) : ''));
  const alyuvar = (x, y, b, ac, dolu) => G(x, y, b, `<g transform="rotate(${ac})">` + P('M-25 0C-26 -12 -13 -12 0 -8C13 -12 26 -12 25 0C26 12 13 12 0 8C-13 12 -26 12 -25 0Z', { dolgu: 'crit', op: 0.82 }) + E(0, 0, 11, 4.5, { dolgu: 'crit-soft', op: 0.55 }) + '</g>' + (dolu ? ilac(0, 0, { r: 4.6 / b }) : ''));
  const KAN = { y: { ad: 'Neonate', ery: 9, b: 1.2, eb: 4, a: 3, h: 3, hb: 2, agp: '0.2–0.3 g/L' }, i: { ad: 'Infant', ery: 3, b: 0.95, eb: 2, a: 5, h: 3, hb: 2, agp: 'lower than in the adult' }, e: { ad: 'Adult', ery: 6, b: 0.95, eb: 4, a: 8, h: 6, hb: 3, agp: '0.7–1.0 g/L' } };
  VIZ.kl36a_baglanma = (el) => SEKIL.sahne(el, {
    baslik: 'Local anaesthetic binding in the capillaries', vb: [640, 370], vbDar: [360, 420], hareket: true,
    secenek: { id: 'y', ad: 'Age', liste: [{ d: 'y', ad: 'Neonate' }, { d: 'i', ad: 'Infant' }, { d: 'e', ad: 'Adult' }] },
    param: [{ id: 's', ad: 'Stress, infection (schematic)', min: 0, max: 3, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      const D = S.dar, W = S.w, q = KAN[p.y], na = Math.min(q.a + p.s, 15 - q.eb - q.hb), v1 = D ? 138 : 128, v2 = D ? 318 : 292, bos = Math.max(1, 16 - q.eb - na - q.hb);
      let s = '';
      /* hedef doku: nöron ve kalp kası */
      const et = kis(bos / 9);
      s += P(`M0 34H${W}V${v1 - 14}H0Z`, { dolgu: 'chip', op: 0.6 }) + P(`M0 34H${W}V${v1 - 14}H0Z`, { dolgu: 'crit', op: et * 0.14 });
      const nx = D ? 62 : 120, ny = 76;
      s += P(`M${nx - 24} ${ny - 8}L${nx - 50} ${ny - 24}L${nx - 18} ${ny - 18}L${nx - 8} ${ny - 34}L${nx + 4} ${ny - 18}Q${nx + 20} ${ny - 16} ${nx + 26} ${ny - 4}L${D ? nx + 84 : nx + 170} ${ny - 3}V${ny + 3}L${nx + 25} ${ny + 5}Q${nx + 14} ${ny + 18} ${nx} ${ny + 17}L${nx - 16} ${ny + 30}L${nx - 16} ${ny + 13}L${nx - 48} ${ny + 14}Z`, { dolgu: 'basic-soft', renk: 'basic', w: 1.8 }) + E(nx, ny, 8, 8, { dolgu: 'paper', renk: 'basic' });
      const mx = D ? 198 : 400, mw = D ? 156 : 224;
      [[0, 0], [14, 26]].forEach(([dx, dy]) => { s += `<rect x="${mx - dx + 8}" y="${48 + dy}" width="${mw - 14}" height="22" rx="7" ${st({ dolgu: 'crit-soft', renk: 'crit', w: 1.4 })}/>`; for (let k = 1; k * 9 < mw - 22; k++) s += P(`M${mx - dx + 10 + k * 9} ${51 + dy}v16`, { renk: 'crit', w: 1.2, op: 0.4 }); s += E(mx - dx + mw / 2, 59 + dy, 10, 5, { dolgu: 'crit', op: 0.6 }); });
      s += S.t(nx - 40, 24, 'Brain', { c: 'b k' }) + S.t(mx + 8, 24, 'Heart muscle', { c: 'b k' });
      /* kapiller: endotel duvarı, yassı çekirdekler */
      s += P(`M0 ${v1}H${W}V${v2}H0Z`, { dolgu: 'crit-soft', op: 0.5 });
      [v1, v2].forEach((y) => { const hc = D ? 120 : 160; for (let x = -30; x < W; x += hc) s += P(`M${x + 3} ${y + 4}C${x + hc * 0.3} ${y + 4} ${x + hc * 0.35} ${y - 7} ${x + hc / 2} ${y - 7}S${x + hc * 0.7} ${y + 4} ${x + hc - 3} ${y + 4}L${x + hc - 3} ${y - 4}C${x + hc * 0.75} ${y - 5} ${x + hc * 0.68} ${y - 13} ${x + hc / 2} ${y - 13}S${x + hc * 0.25} ${y - 5} ${x + 3} ${y - 4}Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1.4 }) + E(x + hc / 2, y - 9, 12, 3.6, { dolgu: 'crit', op: 0.7 }); });
      /* akan hücre ve proteinler: üç şerit */
      const H = v2 - v1, kay = (x0, hiz) => { const L = W + 90; return ((x0 * L + (RM ? 0 : t * hiz)) % L) - 45; };
      const ys = [0.27, 0.53, 0.79];
      for (let k = 0; k < q.ery; k++) s += alyuvar(kay(k / q.ery + 0.04, 26), v1 + H * (ys[(k * 2) % 3] + (R(k) - 0.5) * 0.05), q.b * (D ? 0.85 : 1), (R(k + 4) - 0.5) * 46, k < q.eb);
      for (let k = 0; k < na; k++) s += agp(kay(k / na + 0.1, 17), v1 + H * ([0.22, 0.7, 0.46][k % 3] + 0.03), D ? 10 : 12, true);
      for (let k = 0; k < q.h; k++) s += hsa(kay(k / q.h + 0.19, 14), v1 + H * [0.84, 0.36, 0.6][k % 3], k < q.hb);
      /* serbest ilaç duvarı geçer */
      for (let k = 0; k < bos; k++) { const u = RM ? (k + 0.5) / bos : (t * 0.13 + k / bos) % 1, x0 = 24 + (W - 48) * ((k + 0.5) / bos); s += ilac(x0 + Math.sin(u * 5 + k) * 9, lerp(v1 + H * 0.6, 56, yum(u)), { r: 5.2, op: u > 0.9 ? (1 - u) * 10 : 1 }); }
      /* gösterge: gerçek şekillerle */
      const ly = v2 + 34;
      const L = D ? [[18, ly], [190, ly], [18, ly + 40], [190, ly + 40]] : [[24, ly + 8], [222, ly + 8], [340, ly + 8], [490, ly + 8]];
      s += agp(L[0][0] + 4, L[0][1], 10, true) + S.t(L[0][0] + 26, L[0][1] + 5, D ? 'AGP' : `AGP ${q.agp}`, { c: 'k' });
      s += G(L[1][0], L[1][1], 1, hsa(0, 0, true)) + S.t(L[1][0] + 24, L[1][1] + 5, 'Albumin', { c: 'k' });
      s += alyuvar(L[2][0] + 4, L[2][1], 0.8, 0, true) + S.t(L[2][0] + 30, L[2][1] + 5, 'Red cell', { c: 'k' });
      s += ilac(L[3][0], L[3][1], { r: 5.2 }) + S.t(L[3][0] + 14, L[3][1] + 5, 'Free drug', { c: 'b k', renk: 'clin' });
      if (D) s += S.t(W / 2, v2 + 98, `AGP: ${q.agp}`, { a: 'middle', c: 'b k', renk: 'basic' });
      return s;
    },
    metin: (p) => (p.y === 'y' ? `<b>Neonate.</b> AGP is 0.2–0.3 g/L and albumin is low as well. Haematocrit can exceed 70%; the large red cells trap the drug and lower C<sub>max</sub> after a single dose, then release it and prolong the half-life.`
      : p.y === 'i' ? '<b>Infant.</b> AGP does not reach adult levels before 1 year. In physiological anaemia the red cell store also shrinks; once the proteins are saturated the protection decreases.'
        : '<b>Adult.</b> AGP is 0.7–1.0 g/L. Its affinity for local anaesthetics is 5000–10 000 times that of albumin; little free drug remains. Red cells retain 20–30% of the total dose.')
      + (p.s ? ' AGP rises with stress and may reduce the free drug, but this rise is not a reason to increase the dose.' : '') + ` ${K(811)}`
  });

  /* ---------- 5. emilim ---------- */
  const dor = (t, T) => (t <= 0 ? 0 : (t / T) * Math.exp(1 - t / T));
  const EM = { b: { ad: 'Bupivacaine', T: 30 }, l: { ad: 'Levobupivacaine, under 3 months', T: 50 }, r: { ad: 'Ropivacaine, infant', T: 120 } };
  VIZ.kl36a_emilim = (el) => SEKIL.grafik(el, {
    baslik: 'Plasma level after caudal injection', vb: [640, 350], vbDar: [380, 380],
    x: { min: 0, max: 240, ad: 'After injection (min)', adimlar: [0, 30, 60, 120, 180, 240] }, y: { min: 0, max: 1.25, ad: 'Relative plasma level', adimlar: [] },
    secenek: { id: 'i', ad: 'Drug', liste: [{ d: 'r', ad: 'Ropivacaine, infant' }, { d: 'l', ad: 'Levobupivacaine, < 3 months' }, { d: 'b', ad: 'Bupivacaine' }] },
    param: [{ id: 'c', ad: 'Leaving recovery', min: 30, max: 240, adim: 5, deger: 90, birim: 'min' }],
    bolgeler: (p) => [{ x1: 0, x2: p.c, renk: 'ok-soft' }, { x1: p.c, x2: 240, renk: 'warn-soft' }],
    egriler: ['b', 'l', 'r'].flatMap((k) => [{ f: (x) => dor(x, EM[k].T), renk: 'muted', kesik: true, w: 1.8, goster: (p) => p.i !== k }, { f: (x) => dor(x, EM[k].T), renk: 'clin', w: 3.6, goster: (p) => p.i === k }]),
    noktalar: (p) => [{ x: EM[p.i].T, y: 1, renk: 'crit' }],
    ek: (S, p, X, Y) => {
      const T = EM[p.i].T, gec = p.c < T, yx = X(p.c), yak = T > 100 ? Math.abs(p.c - T) < 42 : p.c > T && p.c < T + 60;
      const al = []; for (let k = 0; k <= 60; k++) { const x = lerp(p.c, 240, k / 60); al.push([X(x), Y(dor(x, T))]); }
      return S.cizgi([[yx, Y(0)], ...al, [X(240), Y(0)]], { dolgu: 'warn', renk: 'none', soluk: true, w: 0 })
        + S.cizgi([[yx, Y(0)], [yx, Y(1.25)]], { renk: 'ink', w: 2.2 }) + (p.c > 45 ? S.t(yx - 7, Y(1.17), 'Recovery', { a: 'end', c: 'b k' }) : '') + (p.c < 205 ? S.t(yx + 7, Y(1.17), 'On the ward', { c: 'b k' }) : '')
        + S.t(yak ? yx + 8 : X(T) + (T > 100 ? 0 : 12), Y(1.05), `T<tspan dy="4" style="font-size:.75em">max</tspan><tspan dy="-4"> ${T} min</tspan>`, { a: !yak && T > 100 ? 'middle' : 'start', c: 'b k', renk: 'crit' }) + (gec ? S.rozet(X(p.c) + (X(240) - X(p.c)) / 2, Y(0.1), 'peak on the ward', { dolgu: 'paper', renk: 'crit' }) : '');
    },
    okuma: (p) => { const e = EM[p.i]; return `<b>${e.ad}: T<sub>max</sub> ${p.i === 'r' ? 'up to 2 hours' : p.i === 'b' ? 'about 30 min' : '50 min (30 min in older children)'}.</b> ${p.c < e.T ? 'In this example the peak occurs after the child leaves recovery.' : p.c === e.T ? 'In this example discharge from recovery coincides with the peak.' : 'In this example the peak occurs before discharge from recovery.'}${p.i === 'l' ? ' In children under 2 years of age given a caudal dose of 2 mg/kg, C<sub>max</sub> is 0.41–2.42 µg/mL.' : ''} ${K(811)}`; }
  });

  /* ---------- 6. tekrar dozu ---------- */
  const siringa = (x, y, h, oran, verildi, sol) => {
    const w = 24, dol = oran * h * 0.84, al = y + h, pis = verildi ? al - 4 : al - dol;
    let s = P(`M${x} ${al + 10}V${al + 30}`, { renk: 'muted', w: 2 }) + P(`M${x - 5} ${al}h10l-2 11h-6Z`, { dolgu: 'muted' });
    s += `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="4" ${st({ dolgu: 'paper', renk: 'ink', w: 1.8 })}/>`;
    if (!verildi) s += `<rect x="${x - w / 2 + 2}" y="${f(pis)}" width="${w - 4}" height="${f(dol - 2)}" rx="2" ${st({ dolgu: 'clin', op: sol ? 0.35 : 0.9 })}/>`;
    for (let k = 1; k < 6; k++) s += P(`M${x + w / 2} ${f(al - (k / 6) * h * 0.84)}h${k === 3 || k === 2 ? -10 : -6}`, { renk: 'ink', w: 1 });
    s += `<rect x="${x - w / 2 + 2}" y="${f(pis - 7)}" width="${w - 4}" height="7" rx="2" ${st({ dolgu: 'ink' })}/>`;
    s += P(`M${x} ${f(pis - 7)}V${f(pis - h * 0.84 - 4)}M${x - 11} ${f(pis - h * 0.84 - 4)}h22`, { renk: 'muted', w: 3.4 }) + P(`M${x - w / 2 - 6} ${y}h${w + 12}`, { renk: 'ink', w: 3 });
    return s;
  };
  const TK = { l3: { g: 'Lidocaine, mepivacaine, prilocaine', T: 20, d: [[0, 1, '1'], [30, 1 / 3, '⅓'], [60, 1 / 6, '⅙']] }, l2: { g: 'Lidocaine, mepivacaine, prilocaine, chloroprocaine', T: 20, d: [[0, 1, '1'], [60, 0.5, '½']] }, b3: { g: 'Bupivacaine, levobupivacaine, ropivacaine', T: 30, d: [[0, 1, '1'], [45, 1 / 3, '⅓'], [90, 1 / 6, '⅙']] }, b2: { g: 'Bupivacaine, levobupivacaine, ropivacaine', T: 30, d: [[0, 1, '1'], [90, 0.5, '½']] } };
  VIZ.kl36a_tekrar = (el) => SEKIL.sahne(el, {
    baslik: 'Timing and amount of epidural repeat doses', vb: [640, 446], vbDar: [360, 446],
    secenek: { id: 'k', ad: 'Drug group and second dose', liste: [{ d: 'l3', ad: 'Lidocaine group · ⅓' }, { d: 'l2', ad: 'Lidocaine group · ½' }, { d: 'b3', ad: 'Bupivacaine group · ⅓' }, { d: 'b2', ad: 'Bupivacaine group · ½' }] },
    param: [{ id: 't', ad: 'Elapsed time', min: 0, max: 210, adim: 5, deger: 70, birim: 'min' }],
    ciz: (S, _, p) => {
      const D = S.dar, q = TK[p.k], l = D ? 34 : 56, sg = D ? 340 : 616, X = (v) => l + (v / 210) * (sg - l), y0 = 222, Y = (c) => y0 - c * 88;
      const top = (x, tam) => q.d.reduce((a, [z, m]) => a + (tam ? 1 : m) * dor(x - z, q.T), 0);
      const yol = (bit, tam) => { const r = []; for (let x = 0; x <= bit + 0.01; x += 1.5) r.push([X(x), Y(top(x, tam))]); return r; };
      let s = `<rect x="${l}" y="${f(Y(1.1))}" width="${sg - l}" height="${f(Y(0.9) - Y(1.1))}" ${st({ dolgu: 'ok-soft' })}/>`;
      s += P(`M${l} 14V${y0}H${sg}`, { renk: 'ink', w: 1.6 }) + S.t(D ? 14 : 24, 124, 'Plasma level', { a: 'middle', c: 'k', r: -90 });
      s += S.cizgi(yol(210, true), { renk: 'crit', w: 2, kesik: true });
      s += S.cizgi(yol(210), { renk: 'clin', w: 2, soluk: true });
      if (p.t) { const a = yol(p.t); s += S.cizgi([[X(0), y0], ...a, [a[a.length - 1][0], y0]], { renk: 'none', dolgu: 'clin-soft', w: 0 }) + S.cizgi(a, { renk: 'clin', w: 3.6 }); }
      s += S.t(sg - 4, Y(1) + 5, 'Initial peak concentration range', { a: 'end', c: 'b k', renk: 'ok' });
      s += S.t(sg - 4, 22, 'Full dose each time', { a: 'end', c: 'b k', renk: 'crit' });
      const ay = 376, sy = 282;
      s += P(`M${l} ${ay}H${sg}`, { renk: 'ink', w: 2.4 });
      for (let v = 0; v <= 210; v += 30) s += P(`M${f(X(v))} ${ay}v6`, { renk: 'ink', w: 1.4 });
      q.d.forEach(([z, m, ad], k) => { const ver = p.t >= z; s += P(`M${f(X(z))} ${ay - 8}V${f(Y(0))}`, { renk: 'line', w: 1.2, kesik: '3 4' }); s += siringa(X(z), sy, 64, m, ver && !(k === 0 && p.t === 0), false); s += S.t(X(z), ay + 40, ad, { a: 'middle', c: 'b', renk: 'clin' }); s += S.t(X(z), ay + 22, D ? `${z}` : `${z}. dk`, { a: 'middle', c: 'b k' }); });
      s += P(`M${f(X(p.t))} 30V${ay + 4}`, { renk: 'accent', w: 2.2 }) + E(X(p.t), ay, 5, 5, { dolgu: 'accent', renk: 'paper' });
      s += S.t((l + sg) / 2, ay + 62, D ? 'Earliest minute and ratio to the first dose' : 'Earliest time and ratio to the first dose', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => { const q = TK[p.k], s = q.d.find(([z]) => z > p.t), yarim = p.k.endsWith('2'); return `<b>${q.g}.</b> The second dose is ${yarim ? 'half' : 'one third'} of the first dose, given no earlier than ${q.d[1][0]} minutes after the first dose. ${yarim ? 'The third dose is unclear in the source.' : 'After the same interval the third dose is one sixth of the first dose.'} ${s ? `The next injection in the diagram is ${s[0] - p.t} minutes away.` : 'The time of the last injection shown has been reached.'} ${K('811–812')}`; }
  });

  /* ---------- 7. infüzyon ---------- */
  const IN = { k: { ad: 'Under 4 months', b: 0.2, r: 0.2 }, o: { ad: 'Infant older than 4 months', b: 0.25, r: 0.25 }, a: { ad: 'Adolescent', b: 0.3, r: 0.4 } };
  VIZ.kl36a_infuzyon = (el) => SEKIL.grafik(el, {
    baslik: 'Plasma level plateau during continuous infusion', vb: [640, 360], vbDar: [380, 400],
    x: { min: 0, max: 72, ad: 'Infusion duration (hours)', adimlar: [0, 24, 48, 72] }, y: { min: 0, max: 3.4, ad: 'Relative plasma level', adimlar: [] },
    secenek: { id: 'h', ad: 'Patient', liste: [{ d: 'k', ad: '< 4 months' }, { d: 'o', ad: '> 4 months, infant' }, { d: 'a', ad: 'Adolescent' }] },
    param: [{ id: 'v', ad: 'Rate', min: 0.1, max: 0.5, adim: 0.05, deger: 0.2, birim: 'mg/kg/h' }],
    ek: (S, p, X, Y) => {
      const satir = (y, ad, renk, kesik) => S.cizgi([[X(2), y], [X(9), y]], { renk, kesik, w: 3 }) + S.t(X(11), y + 5, ad, { c: 'b k', renk });
      return satir(Y(3.15), 'Ropivacaine', 'ok', false)
        + satir(Y(2.88), p.h === 'a' ? 'Bupivacaine, levobupivacaine' : 'Racemic bupivacaine', 'clin', p.h === 'o');
    },
    egriler: [
      { f: (x, p) => (1 - Math.exp(-x / 6)) * p.v / IN[p.h].r, renk: 'ok', w: 3.4 },
      { f: (x, p) => 1.6 * (1 - Math.exp(-x / 45)) * p.v / IN[p.h].b, renk: 'clin', w: 3.4, goster: (p) => p.h === 'k' },
      { f: (x, p) => 1.6 * (1 - Math.exp(-x / 45)) * p.v / IN[p.h].b, renk: 'clin', w: 2.6, kesik: true, goster: (p) => p.h === 'o' },
      { f: (x, p) => (1 - Math.exp(-x / 6)) * p.v / IN[p.h].b, renk: 'clin', w: 3.4, goster: (p) => p.h === 'a' }
    ],
    dikey: () => [{ x: 24 }, { x: 48 }],
    okuma: (p) => {
      const g = IN[p.h], as = p.h === 'a' ? (p.v > 0.4001 ? 'The selected rate exceeds the recommended rates for both groups.' : p.v > 0.3001 ? 'Above the stated rate for bupivacaine and levobupivacaine.' : 'The approximate rates in the book are not exceeded.') : p.v > g.b + 0.0001 ? 'This rate is above the limit.' : 'The upper limit is not exceeded.';
      return `<b>${g.ad}.</b> ${p.h === 'a' ? 'Approximate rates (mg/kg/h) are 0.3 for bupivacaine and levobupivacaine and 0.4 for ropivacaine.' : `Bupivacaine or equivalent at most ${vir(g.b, p.h === 'o' ? 2 : 1)} mg/kg/h.`} ${as} ${p.h !== 'a' ? 'The curve for levobupivacaine was not drawn because the plateau data are contradictory.' : ''} ${p.h === 'k' ? 'The plasma concentration of racemic bupivacaine continues to rise even at 48 hours and can cause toxicity even at a rate within the limit; the book prefers levobupivacaine or ropivacaine.' : p.h === 'o' ? 'In some infants up to 9 months of age, plasma concentrations of racemic bupivacaine may fail to reach a plateau.' : 'The aim is a steady state at 24 hours. Each curve is drawn according to the drug’s own recommended rate.'} ${K(812)}`;
    }
  });

  /* ---------- 8. CYP ---------- */
  const enzim = (x, y, ak, dik, o = {}) => G(x, y, o.s || 1, `<g transform="rotate(${dik ? 90 : 0})">` + P('M-27 -10C-8 -8 -8 8 -27 10C-30 24 -12 31 4 28C24 27 34 14 31 -2C30 -20 14 -30 -4 -28C-18 -28 -30 -22 -27 -10Z', ak > 0.6 ? { dolgu: o.renk || 'accent', renk: 'ink', w: 1.8 } : ak > 0.25 ? { dolgu: 'accent-soft', renk: o.renk || 'accent', w: 1.8 } : { dolgu: 'paper', renk: 'muted', w: 1.6, kesik: '4 4' }) + P('M8 -18C20 -14 24 -2 18 10M0 18q8 4 14 0', { renk: ak > 0.6 ? 'paper' : 'muted', w: 1.8, op: 0.6 }) + '</g>');
  VIZ.kl36a_cyp = (el) => SEKIL.sahne(el, {
    baslik: 'Amino-amide metabolism in the hepatocyte', vb: [640, 420], vbDar: [360, 600], hareket: true,
    secenek: { id: 'k', ad: 'Drug and age', liste: [{ d: 'bb', ad: 'Bupivacaine, infant' }, { d: 'by', ad: 'Bupivacaine, adult' }, { d: 'rb', ad: 'Ropivacaine/levobupivacaine, infant' }, { d: 'ry', ad: 'Ropivacaine/levobupivacaine, adult' }] },
    ciz: (S, t, p) => {
      const D = S.dar, bebek = p.k[1] === 'b', bupi = p.k[0] === 'b';
      const ak = bebek ? [0.1, 1, 0.4] : [1, 0.1, 1], fz = bebek ? [0.35, 1] : [1, 1];
      const en = D ? [[66, 232], [180, 232], [294, 232]] : [[262, 92], [262, 210], [262, 328]], f2 = D ? [[104, 410], [256, 410]] : [[452, 132], [452, 290]];
      let s = '';
      /* sinüzoid, hepatosit, safra kanalikülü */
      if (D) {
        s += P('M0 4H360V62H0Z', { dolgu: 'crit-soft' }) + P('M0 4H360', { renk: 'crit', w: 3 }) + P('M0 64H360', { renk: 'crit', w: 4, kesik: '26 12' });
        s += P('M26 80H334Q350 80 350 98V500Q350 518 334 518H26Q10 518 10 500V98Q10 80 26 80Z', { dolgu: 'chip', renk: 'muted', w: 2.2 });
        s += P('M0 536H360V590H0Z', { dolgu: 'ok-soft' }) + P('M0 536H360M0 590H360', { renk: 'ok', w: 2.6 });
      } else {
        s += P('M4 0H72V420H4Z', { dolgu: 'crit-soft' }) + P('M4 0V420', { renk: 'crit', w: 3 }) + P('M74 0V420', { renk: 'crit', w: 4, kesik: '30 13' });
        s += P('M112 12H528L554 40V380L528 408H112L90 380V40Z', { dolgu: 'chip', renk: 'muted', w: 2.4 });
        s += P('M572 0H634V420H572Z', { dolgu: 'ok-soft' }) + P('M572 0V420M634 0V420', { renk: 'ok', w: 2.6 });
      }
      for (let k = 0; k < 4; k++) { const u = ((k / 4) + (RM ? 0.1 : t * 0.05)) % 1; s += D ? alyuvar(u * 420 - 30, k % 2 ? 24 : 44, 0.72, 12 * k) : alyuvar(k % 2 ? 28 : 50, u * 480 - 30, 0.72, 70 + 12 * k); }
      /* çekirdek ve mitokondri */
      const [cx, cy, cr] = D ? [123, 136, 26] : [140, 352, 32];
      s += E(cx, cy, cr, cr, { dolgu: 'basic-soft', renk: 'basic', w: 2 }) + E(cx, cy, cr - 4, cr - 4, { renk: 'basic', w: 1, kesik: '8 4' }) + E(cx + 6, cy - 5, 8, 8, { dolgu: 'basic', op: 0.6 });
      (D ? [[50, 484, -10], [318, 470, 70]] : [[500, 376, -8], [380, 40, 10]]).forEach(([x, y, a]) => { s += `<g transform="translate(${x} ${y}) rotate(${a})">` + E(0, 0, 25, 12, { dolgu: 'warn-soft', renk: 'warn', w: 1.6 }) + P('M-18 0l5 -7l5 14l5 -14l5 14l5 -14l5 14l5 -10', { renk: 'warn', w: 1.3 }) + '</g>'; });
      /* endoplazmik retikulum: enzimlerin gömülü olduğu kıvrımlı zar */
      [-1, 0, 1].forEach((k) => { let d = ''; if (D) { for (let x = 22; x <= 338; x += 4) d += `${d ? 'L' : 'M'}${x} ${f(232 + k * 17 + Math.sin(x / 13 + k) * 3.5)}`; } else for (let y = 46; y <= 392; y += 4) d += `${d ? 'L' : 'M'}${f(262 + k * 17 + Math.sin(y / 13 + k) * 3.5)} ${y}`; s += P(d, { renk: 'basic', w: 9, op: 0.35 }) + P(d, { renk: 'paper', w: 4.5, op: 0.8 }); });
      /* yollar */
      const gir = (i) => (D ? [[en[i][0], 34], [en[i][0], en[i][1] - 20]] : [[40, en[i][1] - 8], [100, en[i][1]], [en[i][0] - 20, en[i][1]]]);
      const ara = (i, j) => (D ? [[en[i][0], en[i][1] + 72], [en[i][0], 322], [f2[j][0], 362], [f2[j][0], f2[j][1] - 20]] : [[en[i][0] + 22, en[i][1]], [350, en[i][1]], [400, f2[j][1]], [f2[j][0] - 20, f2[j][1]]]);
      const cik = (j) => (D ? [[f2[j][0], f2[j][1] + 68], [f2[j][0], 556]] : [[f2[j][0] + 22, f2[j][1]], [600, f2[j][1]]]);
      const ana = bupi ? (bebek ? 1 : 0) : 2, yavas = !bupi && bebek;
      const aktif = [ana].concat(!bupi ? [0] : []);
      aktif.forEach((i) => [0, 1].forEach((j) => { s += S.cizgi(ara(i, j), { renk: 'muted', w: i === ana ? 2 : 1, kesik: true, soluk: fz[j] < 0.5 || i !== ana }); }));
      [0, 1].forEach((j) => { s += S.cizgi(cik(j), { renk: 'muted', w: 2, kesik: true, soluk: fz[j] < 0.5 }); });
      en.forEach(([x, y], i) => { s += enzim(x, y, ak[i], D, {}); });
      f2.forEach(([x, y], j) => { s += enzim(x, y, fz[j], D, { renk: 'ok', s: 0.92 }); });
      /* moleküller */
      s += S.akis(gir(ana), t, { renk: 'clin', n: yavas ? 2 : 5, hiz: yavas ? 0.1 : 0.28, r: 5.2 });
      if (aktif.length > 1) s += S.akis(gir(0), t, { renk: 'clin', n: 1, hiz: bebek ? 0.05 : 0.2, r: 5.2 });
      if (yavas) for (let k = 0; k < 9; k++) { const a = k % 3, b = Math.floor(k / 3), w = RM ? 0 : Math.sin(t * 2 + k) * 1.5, [x, y] = en[2]; s += D ? ilac(x - 13 + a * 13 + w, y - 46 - b * 13, { r: 5.2 }) : ilac(x - 52 - b * 13, y - 13 + a * 13 + w, { r: 5.2 }); }
      [0, 1].forEach((j) => { const az = fz[j] < 0.5; s += S.akis(ara(ana, j), t, { renk: 'accent', n: yavas ? 1 : az ? 1 : 3, hiz: yavas ? 0.08 : az ? 0.12 : 0.24, r: 4.6 }) + S.akis(cik(j), t, { renk: 'ok', n: yavas || az ? 1 : 3, hiz: yavas ? 0.08 : az ? 0.12 : 0.3, r: 4.6 }); });
      /* etiketler */
      const ad = ['CYP3A4', 'CYP3A7', 'CYP1A2'], dz = (a) => (a > 0.6 ? 'high' : 'low');
      en.forEach(([x, y], i) => { s += D ? S.t(x, y + 48, ad[i], { a: 'middle', c: 'b k' }) + S.t(x, y + 64, dz(ak[i]), { a: 'middle', c: 'k m' }) : S.t(x, y + 46, `${ad[i]} <tspan style="font-weight:400">${dz(ak[i])}</tspan>`, { a: 'middle', c: 'b k' }); });
      ['Glucuronide', 'Sulphate'].forEach((a, j) => { const [x, y] = f2[j]; s += D ? S.t(x, y + 44, a, { a: 'middle', c: 'b k' }) + S.t(x, y + 60, fz[j] < 0.5 ? 'immature' : 'effective', { a: 'middle', c: 'k m' }) : S.t(x, y + 46, a, { a: 'middle', c: 'b k' }) + S.t(x, y + 62, fz[j] < 0.5 ? 'immature' : 'effective', { a: 'middle', c: 'k m' }); });
      if (D) s += S.t(20, 98, 'Hepatocyte', { c: 'b k' }) + S.t(20, 190, 'Phase I', { c: 'b k', renk: 'accent' }) + S.t(180, 378, 'Phase II', { a: 'middle', c: 'b k', renk: 'ok' }) + S.rozet(60, 24, 'Sinusoid', { dolgu: 'paper', renk: 'crit' }) + S.rozet(180, 576, 'Excretion', { dolgu: 'paper', renk: 'ok' });
      else s += S.t(114, 34, 'Hepatocyte', { c: 'b k' }) + S.t(262, 34, 'Phase I', { a: 'middle', c: 'b k', renk: 'accent' }) + S.t(452, 84, 'Phase II', { a: 'middle', c: 'b k', renk: 'ok' }) + S.rozet(40, 18, 'Sinusoid', { dolgu: 'paper', renk: 'crit', w: 70 }) + S.rozet(603, 18, 'Excretion', { dolgu: 'paper', renk: 'ok', w: 58 });
      return s;
    },
    metin: (p) => ({
      bb: `<b>Bupivacaine, infant.</b> CYP3A4 is lacking; the highly active fetal CYP3A7 works with almost the same efficiency. Glucuronide conjugation is immature, but sulphoconjugation is fairly effective. ${K(813)}`,
      by: `<b>Bupivacaine, adult.</b> Mainly metabolised by CYP3A4. The phase II product is water soluble, non-toxic and easily excreted. ${K(813)}`,
      rb: `<b>Ropivacaine and levobupivacaine, infant.</b> CYP1A2 is not fully functional before the third year: clearance falls and T<sub>max</sub> is delayed. C<sub>max</sub> rises only with ropivacaine and stays within acceptable limits. ${K(813)}`,
      ry: `<b>Ropivacaine and levobupivacaine, adult.</b> Both are metabolised mainly by CYP1A2 and to a lesser extent by CYP3A4. ${K(813)}`
    }[p.k])
  });

  /* ---------- 9. serbest düzey ---------- */
  const SB = { b: { ad: 'Bupivacaine', alt: 0.3, ust: 0.5, y: 0.05, e: 0.3, g: 'Neonate' }, l: { ad: 'Levobupivacaine', alt: 0.3, ust: 0.5, y: 0.05, e: 0.6, g: 'Infant' }, r: { ad: 'Ropivacaine', alt: 0.06, ust: 0.06, y: 0.06, e: 0.6, g: 'Infant' } };
  VIZ.kl36a_serbest = (el) => SEKIL.grafik(el, {
    baslik: 'From total plasma level to free level', vb: [640, 370], vbDar: [380, 400],
    x: { min: 0, max: 5, ad: 'Total level (µg/mL)', adimlar: [0, 1, 2, 3, 4, 5] }, y: { min: 0, max: 1.5, ad: 'Free level (µg/mL)', adimlar: [0, 0.3, 0.6, 0.9, 1.2, 1.5] },
    secenek: { id: 'i', ad: 'Drug', liste: [{ d: 'b', ad: 'Bupivacaine' }, { d: 'l', ad: 'Levobupivacaine' }, { d: 'r', ad: 'Ropivacaine' }] },
    param: [{ id: 't', ad: 'Total level', min: 0, max: 5, adim: 0.1, deger: 2, birim: 'µg/mL' }],
    egriler: [
      { f: (x, p) => (x * SB[p.i].ust > 1.5 ? NaN : x * SB[p.i].ust), renk: 'clin', w: 2.6, goster: (p) => p.i !== 'r' },
      { f: (x, p) => x * SB[p.i].alt, renk: 'clin', w: 2.6, goster: (p) => p.i !== 'r' },
      { f: (x, p) => x * SB[p.i].y, renk: 'basic', w: 3.2 }
    ],
    ek: (S, p, X, Y) => {
      const q = SB[p.i]; let s = `<rect x="${f(X(0))}" y="${f(Y(1.5))}" width="${f(X(5) - X(0))}" height="${f(Y(q.e) - Y(1.5))}" ${st({ dolgu: 'crit', op: 0.08 })}/>`;
      if (p.i !== 'r') { s += S.cizgi([[X(0), Y(0)], [X(3), Y(1.5)], [X(5), Y(1.5)]], { dolgu: 'clin', renk: 'none', soluk: true, w: 0 }); }
      s += P(`M${f(X(p.t))} ${f(Y(0))}V${f(Y(1.5))}`, { renk: 'ink', w: 1.6, kesik: '4 4' });
      s += P(`M${f(X(0))} ${f(Y(q.e))}H${f(X(5))}`, { renk: 'crit', w: 2, kesik: '7 5' }) + S.t(X(5) - 5, Y(q.e) - 7, `threshold ${vir(q.e)}`, { a: 'end', c: 'b k', renk: 'crit' });
      if (p.i !== 'r') {
        const a = Math.min(p.t * q.alt, 1.5), b = Math.min(p.t * q.ust, 1.5);
        s += P(`M${f(X(p.t))} ${f(Y(a))}V${f(Y(b))}`, { renk: 'clin', w: 9 });
        s += S.t(X(3.7), Y(1.3), q.g, { a: 'middle', c: 'b k', renk: 'clin' }) + S.t(X(4.3), Y(0.07), 'Adult', { a: 'middle', c: 'b k', renk: 'basic' });
      } else s += S.t(X(3.4), Y(0.4), 'Same in infant and adult', { a: 'middle', c: 'b k', renk: 'basic' });
      return s;
    },
    noktalar: (p) => [{ x: p.t, y: p.t * SB[p.i].y, renk: 'basic' }],
    okuma: (p) => {
      const q = SB[p.i], a = p.t * q.alt, b = p.t * q.ust, y = p.t * q.y;
      const on = p.i === 'r' ? `In both the infant and the adult the free level is ${vir(y, 2)} µg/mL: 94% is bound in both.` : `${q.g === 'Infant' ? 'In the infant' : 'In the neonate'}, the free concentration is ${vir(a, 2)}–${vir(b, 2)} compared with ${vir(y, 2)} µg/mL in the adult.`;
      const ee = b > q.e + 1e-9 ? (a > q.e + 1e-9 ? ' The calculated range is above the adult threshold.' : ' The upper end of the calculated range exceeds the adult threshold.') : Math.abs(b - q.e) < 1e-9 ? ' The upper value equals the adult threshold.' : ' The calculated value is below the adult threshold.';
      return `<b>${q.ad}, total ${vir(p.t)} µg/mL.</b> ${on}${ee} This model uses data from adult volunteers and does not establish safety in children${p.i === 'b' ? '; total levels above 4 µg/mL without clinical signs have also been reported' : ''}. ${K('813–814')}`;
    }
  });

  /* ---------- 10. epidural morfin ---------- */
  const dorukSaat = 10 / 60;
  const egim = (p) => (3.3 - 1) / p.e;
  VIZ.kl36a_opioid = (el) => SEKIL.grafik(el, {
    baslik: 'Plasma and CSF levels after epidural morphine', vb: [640, 370], vbDar: [380, 400],
    x: { min: 0, max: 30, ad: 'After epidural morphine (hours)', adimlar: [0, 6, 12, 18, 24, 30] }, y: { min: 0, max: 3.7, ad: 'Relative level (log, schematic)', adimlar: [] },
    param: [{ id: 'e', ad: 'Fall to threshold in CSF', min: 12, max: 24, adim: 1, deger: 18, birim: 'hours' }],
    bolgeler: () => [{ x1: 12, x2: 24, renk: 'accent-soft' }],
    egriler: [
      { f: (x, p) => { const v = 3.3 * (1 - Math.exp(-x / 0.25)) - egim(p) * x; return v < 0 ? NaN : v; }, renk: 'basic', w: 3.6 },
      { f: (x, p) => { const v = x < dorukSaat ? (0.72 * x) / dorukSaat : 0.72 - egim(p) * (x - dorukSaat); return v < 0 ? NaN : v; }, renk: 'crit', w: 3 }
    ],
    noktalar: (p) => [{ x: dorukSaat, y: 0.72, renk: 'crit' }, { x: p.e, y: 1, renk: 'basic' }],
    ek: (S, p, X, Y) => {
      const a = []; for (let k = 0; k <= 60; k++) { const x = (p.e * k) / 60; a.push([X(x), Y(Math.max(1, 3.3 * (1 - Math.exp(-x / 0.25)) - egim(p) * x))]); }
      return S.cizgi([[X(0), Y(1)], ...a, [X(p.e), Y(1)]], { dolgu: 'basic', renk: 'none', w: 0, soluk: true })
        + P(`M${f(X(0))} ${f(Y(1))}H${f(X(30))}`, { renk: 'ink', w: 1.8, kesik: '7 5' })
        + S.t(X(30) - 4, Y(1) - 9, S.dar ? '≈ 10 ng/mL' : 'minimum effective concentration ≈ 10 ng/mL', { a: 'end', c: 'b k' })
        + P(`M${f(X(p.e))} ${f(Y(1))}V${f(Y(0))}`, { renk: 'basic', w: 1.6, kesik: '4 4' })
        + S.t(X(18), Y(3.45), S.dar ? ['Time to fall', 'below the threshold'] : 'Time to fall below the threshold', { a: 'middle', c: 'k' })
        + S.t(X(4.4), Y(3.3 - egim(p) * 3) - 8, 'CSF', { c: 'b', renk: 'basic' })
        + S.t(X(dorukSaat) + 12, Y(0.72) - 2, 'Plasma, peak at 10 min', { c: 'b k', renk: 'crit' });
    },
    okuma: (p) => `<b>In the model the CSF level falls to the threshold at ${p.e} hours.</b> The plasma peak comes at 10 minutes but is far too low for analgesia; it takes 12–24 hours for the CSF level to fall below the effective threshold. With morphine overdose the respiratory depression is delayed and progressive: watch for generalised itching, sedation and bradypnoea. ${K(814)}`
  });

  /* ---------- 11. teknik seçimi: resim ---------- */
  const tek = (x, y, ad, yer, kol, yr, us, kat) => ({ x, y, ad, metin: `${yer} Ease ${kol}, benefit–risk ${yr}, ultrasound feasibility ${us}, catheter ${kat}. ${K(816)}` });
  VIZ.kl36a_teknik = (el) => SEKIL.cizim(el, {
    baslik: 'Block sites in the child, front and back',
    giris: `The numbers show approximate surface regions. The needle entry site cannot be determined from this diagram. The more plus signs, the more favourable the assessment. ${K(816)}`,
    gorunumler: [
      { ad: 'Front', resim: '../img/klinik/36a-cocuk-blok.webp', en: 1024, boy: 683, kirp: [0, 0, 512, 683], noktalar: [
        tek(242, 60, 'Superficial trigeminal', 'Facial blocks.', '++++', '++++', 'low', 'no'),
        tek(290, 75, 'Suprazygomatic maxillary', 'Facial blocks.', '+++', '+++', 'low', 'rarely'),
        tek(277, 130, 'Interscalene', 'Upper limb.', '++', '++', 'low', 'rarely'),
        tek(224, 157, 'Subclavicular', 'Upper limb.', '+++', '+++', 'low', 'yes'),
        tek(318, 190, 'Axillary', 'Upper limb.', '++++', '++++', 'easy', 'rarely'),
        tek(239, 263, 'Rectus sheath', 'Trunk.', '++++', '+++', 'easy', 'no'),
        tek(299, 259, 'Transversus abdominis plane (TAP)', 'Trunk.', '++++', '+++', 'easy', 'rarely'),
        tek(215, 296, 'Ilioinguinal–iliohypogastric', 'Trunk.', '++++', '+++', 'easy', 'rarely'),
        tek(289, 329, 'Femoral', 'Lower limb.', '+++', '++++', 'easy', 'yes'),
        tek(256, 354, 'Penile', 'Trunk.', '++++', '++++', 'low', 'no')
      ] },
      { ad: 'Back', resim: '../img/klinik/36a-cocuk-blok.webp', en: 1024, boy: 683, kirp: [512, 0, 512, 683], noktalar: [
        tek(768, 200, 'Thoracic epidural', 'Central.', '+++', '+++', 'difficult', 'yes'),
        tek(797, 225, 'Thoracic paravertebral', 'Trunk.', '++', '+', 'difficult', 'yes'),
        tek(768, 267, 'Lumbar epidural', 'Central.', '+++', '+++', 'difficult', 'yes'),
        tek(803, 282, 'Psoas compartment', 'Lower limb.', '+++', '++', 'difficult', 'rarely'),
        tek(768, 322, 'Caudal', 'Central.', '+++', '++++', 'easy', 'rarely'),
        tek(732, 370, 'Subgluteal sciatic', 'Lower limb.', '+++', '++++', 'easy', 'yes'),
        tek(727, 477, 'Popliteal sciatic', 'Lower limb.', '+++', '++++', 'easy', 'yes')
      ] }
    ]
  });
})();
