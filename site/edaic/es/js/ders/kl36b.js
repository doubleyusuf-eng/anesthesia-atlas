/* Ders 36b: Pediatrik rejyonal güvenlik — şekiller (K8 C2 s. 817–823) */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const R = (r) => SEKIL.renk(r);
  const V = (n) => `var(--kl36b-${n})`;
  const n1 = (v) => (Math.round(v * 10) / 10).toString();
  const tr = (v, b = 1) => (Math.round(v * 10 ** b) / 10 ** b).toString().replace('.', ',');
  const kes = (v, a, b) => Math.max(a, Math.min(b, v));
  const k8 = (s) => ` [[K8 C2 s. ${s}]]`;
  const TAU = Math.PI * 2;

  /* ---- küçük çizim yardımcıları ---- */
  const yol = (d, f = 'none', s = 'none', w = 1.6, o = 1, ek = '') => `<path d="${d}" style="fill:${R(f)};stroke:${R(s)};stroke-width:${w};opacity:${o};stroke-linejoin:round;stroke-linecap:round;${ek}"/>`;
  const elp = (x, y, a, b, f = 'none', s = 'none', w = 1.6, o = 1) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(Math.max(0, a))}" ry="${n1(Math.max(0, b))}" style="fill:${R(f)};stroke:${R(s)};stroke-width:${w};opacity:${o}"/>`;
  const dik = (x, y, w, h, f, s = 'none', r = 0, sw = 1.6, o = 1) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${r}" style="fill:${R(f)};stroke:${R(s)};stroke-width:${sw};opacity:${o}"/>`;
  const gr = (x, y, ic, s = 1, s2 = s, o = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s} ${s2})" style="opacity:${o}">${ic}</g>`;
  const hale = (ic) => `<g class="kl36b-h">${ic}</g>`;
  const isik = (ic) => `<g class="kl36b-e">${ic}</g>`;
  const etk = (S, x, y, s, hedef, a = 'middle') => (hedef ? S.cizgi([[x + (hedef[2] || 0), y + (hedef[3] != null ? hedef[3] : -13)], [hedef[0], hedef[1]]], { renk: 'ink', w: 1.1 }) + S.daire(hedef[0], hedef[1], 2.4, { dolgu: 'ink', w: 0.5 }) : '') + hale(S.t(x, y, s, { a, c: 'k' }));
  /* iğne: kök (hub) x1,y1 → uç x2,y2 */
  const igne = (x1, y1, x2, y2, w = 4, o = {}) => {
    const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1), h = w / 2;
    const ciplak = o.yalitim ? 13 : 0;
    return `<g transform="translate(${n1(x1)} ${n1(y1)}) rotate(${n1(ang)})" style="opacity:${o.op || 1}">`
      + yol(`M16 ${-h}H${n1(L - w * 1.8)}L${n1(L)} ${h}H16Z`, V('metal'), V('metalkenar'), 1)
      + (o.yalitim ? dik(16, -h - 1.2, L - 16 - ciplak, w + 2.4, 'clin', 'none', 1) : '')
      + yol(`M-12 -6H4L18 ${-h - 0.8}V${h + 0.8}L4 6H-12Z`, o.hub || 'clin', 'ink', 1.1) + dik(-16, -8, 5, 16, o.hub || 'clin', 'ink', 1.5, 1.1) + '</g>';
  };
  const sinir = (x, y, r) => elp(x, y, r, r * 0.92, V('sinir'), V('sinirkenar'), 1.5) + [[-0.4, -0.3], [0.38, -0.34], [-0.28, 0.4], [0.42, 0.34], [0.02, 0.02]].map(([a, b]) => elp(x + a * r, y + b * r, r * 0.22, r * 0.22, 'paper', V('sinirkenar'), 0.8, 0.9)).join('');
  const damar = (x, y, a, b, tur) => elp(x, y, a, b, V(tur), 'ink', 1) + elp(x, y, a, b, 'none', V(tur), Math.max(2, a * 0.28), 1) + elp(x - a * 0.2, y - b * 0.2, a * 0.5, b * 0.4, 'paper', 'none', 0, 0.22);
  const capraz = (x, y, r) => yol(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, 'none', 'crit', 5);
  const rast = (i) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const bakteri = (P, t) => P.map(([x, y], i) => `<g transform="translate(${n1(x + 3 * Math.sin(t * 1.7 + i * 2))} ${n1(y + 3 * Math.cos(t * 1.3 + i))}) rotate(${(i * 57 + t * 25) % 360})">${dik(-4.5, -2.1, 9, 4.2, 'ok', 'ink', 2.1, 0.9)}</g>`).join('');

  /* ikinci seçenek dizisi: kit tek "secenek" taşıdığı için dış düğme grubu; durum d.v'de */
  const ikili = (el, ek, kur) => {
    const d = { v: ek.liste[0].d };
    el.innerHTML = `<div class="kl36b-ek"><div class="seg" role="group" aria-label="${ek.ad}">${ek.liste.map((o, i) => `<button type="button" data-e="${o.d}" aria-pressed="${i === 0}">${o.ad}</button>`).join('')}</div></div><div class="kl36b-ic"></div>`;
    const ic = el.querySelector('.kl36b-ic');
    const son = SEKIL.sahne(ic, kur(d));
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-e]'); if (!b) return;
      d.v = b.dataset.e;
      el.querySelectorAll('[data-e]').forEach((z) => z.setAttribute('aria-pressed', z === b));
      const r = ic.querySelector('input[data-k]');
      if (r) r.dispatchEvent(new Event('input', { bubbles: true })); else ic.querySelector('[data-s][aria-pressed="true"]').click();
    });
    return son;
  };

  /* ---- EKG ---- */
  const gz = (u, c, w, a) => a * Math.exp(-((u - c) * (u - c)) / (2 * w * w));
  const yum = (u, a, b) => { const v = kes((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
  const atim = (u, o = {}) => {
    const T = o.T ?? 0.24, st = o.st || 0;
    if (o.genis) return gz(u, 0.1, 0.025, 0.1) + gz(u, 0.25, 0.022, -0.14) + gz(u, 0.32, 0.038, 0.85) + gz(u, 0.42, 0.04, -0.34) + gz(u, 0.66, 0.06, -0.26);
    return gz(u, 0.08, 0.02, 0.13) + gz(u, 0.175, 0.007, -0.12) + gz(u, 0.2, 0.011, 1) + gz(u, 0.228, 0.01, -0.22) + st * (yum(u, 0.22, 0.26) - yum(u, 0.38, 0.46)) + gz(u, 0.37, 0.036, T);
  };
  const mod = (a, b) => ((a % b) + b) % b;
  const EKG = {
    n: (x) => atim(mod(x, 0.62)),
    q: (x) => atim(mod(x, 1.25), { genis: true }),
    t: (x) => { const z = Math.sin(TAU * x / 3.6); return Math.sin(TAU * 3.7 * x) * (0.14 + 0.82 * Math.abs(z)) * 0.9 + 0.12 * z; },
    v: (x) => 0.36 * Math.sin(TAU * 4.3 * x + 1.6 * Math.sin(TAU * 0.61 * x)) + 0.24 * Math.sin(TAU * 6.1 * x + 1.1 * Math.sin(TAU * 0.37 * x)) + 0.16 * Math.sin(TAU * 2.3 * x + 2),
    a: (x) => 0.025 * Math.sin(TAU * 0.31 * x) + 0.012 * Math.sin(TAU * 0.83 * x)
  };
  const monitor = (id, x, y, w, h, ic) => {
    let iz = '';
    for (let a = x + 24; a < x + w - 10; a += 20) iz += `M${a} ${y + 10}V${y + h - 10}`;
    for (let b = y + 24; b < y + h - 10; b += 20) iz += `M${x + 10} ${b}H${x + w - 10}`;
    return dik(x, y, w, h, V('govde'), 'ink', 14, 1.6) + dik(x + 9, y + 9, w - 18, h - 18, V('ekran'), 'ink', 7, 1)
      + `<clipPath id="${id}"><rect x="${x + 9}" y="${y + 9}" width="${w - 18}" height="${h - 18}" rx="7"/></clipPath><g clip-path="url(#${id})">${yol(iz, 'none', V('izgara'), 1)}${ic}</g>`;
  };
  const trase = (x, y, w, gen, fn, t, sn = 4, renk = V('iz')) => {
    const N = Math.round(w / 1.3), P = [];
    for (let i = 0; i <= N; i++) P.push(`${n1(x + w * i / N)} ${n1(y - gen * fn(t - sn + sn * i / N))}`);
    return yol('M' + P.join('L'), 'none', renk, 2.2);
  };

  /* ================= 1. engel: nöroaksiyel ve periferik ================= */
  const ENGEL = {
    koag: { ad: 'Coagulopatía grave', sol: 1, sag: ['Sopesar', 'warn'], m: 'Contraindicación absoluta para el bloqueo neuroaxial. En el bloqueo periférico es menos peligrosa; evite los sitios donde no se pueda comprimir (infraclavicular, psoas).' },
    sepsis: { ad: 'Septicemia', sol: 1, sag: ['Sopesar', 'warn'], m: 'Contraindicación absoluta para el bloqueo neuroaxial. La septicemia no contraindica de forma absoluta el bloqueo periférico si se espera un beneficio claro.' },
    hipo: { ad: 'Hipovolemia sin tratar', sol: 1, sag: ['Es posible', 'ok'], m: 'La hipovolemia no tratada es una contraindicación absoluta para el bloqueo neuroaxial. En el bloqueo periférico el efecto hemodinámico es mínimo; aun así, es preferible corregirla antes.' },
    deri: { ad: 'Lesión cutánea', sol: 1, sag: ['Sopesar', 'warn'], m: 'Una lesión en el punto de entrada contraindica el bloqueo neuroaxial sea cual sea su causa. En el bloqueo periférico se tiene en cuenta la infección local, sobre todo si se va a colocar un catéter.' },
    kib: { ad: 'Tumor y aumento de la presión intracraneal', sol: 1, sag: ['No es una contraindicación absoluta', 'basic'], m: 'La hipertensión intracraneal asociada a un tumor intracraneal contraindica de forma absoluta el bloqueo neuroaxial. En el bloqueo periférico, la única contraindicación médica absoluta es la alergia verdadera al anestésico local.' },
    alerji: { ad: 'Alergia verdadera', sol: 1, sag: ['No realizar', 'crit'], m: 'La alergia verdadera al anestésico local es una contraindicación absoluta en ambos bloqueos; es muy rara incluso con los aminoésteres.' }
  };
  const belKesit = (S, t, d) => {
    const b = d === 'koag' ? 34 * (0.35 + 0.65 * kes(t / 3, 0, 1)) : 0;
    const it = (y) => b * Math.exp(-(((y - 88) / 34) ** 2));
    const ys = []; for (let y = -5; y <= 245; y += 10) ys.push(y);
    const dura = ys.map((y) => [165 + it(y), y]);
    const D = (P) => 'M' + P.map((p) => n1(p[0]) + ' ' + n1(p[1])).join('L');
    let s = dik(40, 0, 272, 240, V('bag'));
    s += dik(40, 0, 14, 240, V('deri')) + yol('M54 0V240', 'none', V('kemikkenar'), 1) + dik(54, 0, 24, 240, V('yag'));
    for (let i = 0; i < 16; i++) s += elp(60 + (i % 2) * 11, 8 + i * 15, 5, 6, 'none', V('kemikkenar'), 0.6, 0.4);
    for (let i = 0; i < 14; i++) s += yol(`M82 ${i * 18 + 2}L144 ${i * 18 - 8}`, 'none', V('kemikkenar'), 0.6, 0.35);
    s += dik(149, 0, 17, 240, V('yag')) + dik(143, 0, 6, 240, V('kemikkenar'), 'none', 0, 0, 0.6);
    [-48, 28, 104, 180].forEach((y) => { s += yol(`M147 ${y}L104 ${y + 5}Q83 ${y + 8} 84 ${y + 24}Q86 ${y + 42} 104 ${y + 38}L147 ${y + 30}Z`, V('hueso'), V('kemikkenar'), 1.5) + yol(`M140 ${y + 8}L106 ${y + 13}Q94 ${y + 18} 100 ${y + 30}L138 ${y + 24}`, 'none', V('kemikkenar'), 0.8, 0.35); });
    s += yol(D(dura) + 'L226 245L226 -5Z', d === 'kib' ? V('ven') : V('bos'), 'none', 0, d === 'kib' ? 0.45 : 1);
    if (b) s += yol(D([[149, 44], ...ys.filter((y) => y >= 44 && y <= 134).map((y) => [165 + it(y), y]), [149, 134]]) + 'Z', V('arteria'), 'none');
    [180, 189, 198, 207, 216].forEach((x, i) => { s += yol(D(ys.map((y) => [x + it(y) * (1 - (x - 160) / 66) + 1.6 * Math.sin(y / 17 + i * 2 + t * 0.6), y])), 'none', V('sinirkenar'), 4, 0.9) + yol(D(ys.map((y) => [x + it(y) * (1 - (x - 160) / 66) + 1.6 * Math.sin(y / 17 + i * 2 + t * 0.6), y])), 'none', V('sinir'), 2.4); });
    s += yol(D(dura), 'none', V('dura'), 3.2) + yol('M226 -5V245', 'none', V('dura'), 2.4);
    [-58, 20, 98, 176].forEach((y) => { s += dik(231, y - 2, 50, 64, V('hueso'), V('kemikkenar'), 6, 1.5) + dik(233, y + 63, 46, 12, V('disk'), V('kemikkenar'), 5, 0.8); for (let i = 0; i < 7; i++) s += elp(239 + rast(i + y) * 34, y + 6 + rast(i * 3 + y) * 48, 2, 1.4, V('kemikkenar'), 'none', 0, 0.25); });
    const r = d === 'hipo' ? 6 - 1.2 * Math.sin(t * 4) : 11;
    s += dik(301 - r - 2.5, -2, 2 * r + 5, 244, V('kaskoyu')) + dik(301 - r, -2, 2 * r, 244, V('arteria'));
    s += S.akis([[301, 240], [301, 0]].reverse(), t, { renk: V('deri'), n: d === 'hipo' ? 2 : 6, hiz: d === 'hipo' ? 0.16 : 0.35, r: 3 });
    if (d === 'sepsis') s += bakteri([[300, 40], [302, 90], [299, 140], [302, 205]], t);

    if (d === 'deri') s += [[47, 92, 8, 17], [46, 78, 5, 6], [49, 110, 5, 7]].map(([x, y, a, c]) => elp(x, y, a, c, 'crit', 'ink', 0.8, 0.9)).join('') + [86, 94, 101].map((y) => elp(44, y, 3, 3, V('yag'), 'crit', 1)).join('');
    const govde = `<clipPath id="kl36b-bel"><rect x="40" y="0" width="272" height="240" rx="12"/></clipPath><g clip-path="url(#kl36b-bel)">${s}</g>` + dik(40, 0, 272, 240, 'none', 'ink', 12, 1.4);
    let u = igne(14, 94, 157, 84, 5);
    if (d === 'alerji') u += capraz(60, 90, 17);
    return govde + u + etk(S, 98, 262, 'apófisis espinosa', [104, 212]) + etk(S, 168, 282, 'espacio epidural', [157, 222, -11]) + etk(S, 206, 262, 'LCR', [203, 228]) + etk(S, 292, 262, 'aorta', [301, 226, 4]);
  };
  const kolKesit = (S, t, d) => {
    let s = elp(175, 122, 130, 106, V('deri'), 'ink', 1.6) + elp(175, 122, 122, 98, V('yag'), V('kemikkenar'), 0.8) + elp(178, 122, 108, 84, V('músculo'), V('kemikkenar'), 1.6);
    s += yol('M112 70Q190 22 262 76Q272 104 238 110Q190 90 150 100Q124 96 112 70Z', V('músculo'), V('kaskoyu'), 1.2) + yol('M106 166Q150 148 200 158Q250 148 272 150Q250 200 178 205Q130 198 106 166Z', V('músculo'), V('kaskoyu'), 1.2);
    for (let i = 0; i < 46; i++) { const a = rast(i) * TAU, r = Math.sqrt(rast(i + 60)); const x = 188 + Math.cos(a) * r * 82, y = 122 + Math.sin(a) * r * 72; if (x > 152) s += elp(x, y, 4.5, 2.4, 'none', V('kaskoyu'), 0.7, 0.4); }
    s += elp(218, 126, 27, 25, V('hueso'), V('kemikkenar'), 2) + elp(218, 126, 15, 14, V('yag'), V('kemikkenar'), 1);
    s += elp(107, 122, 44, 40, V('yag'), V('kemikkenar'), 1, 0.95);
    const hr = d === 'koag' ? 11 * (0.4 + 0.6 * kes(t / 3, 0, 1)) : 0;
    if (hr) s += elp(112, 124, 13 + hr, 12 + hr * 0.85, V('arteria'), V('kaskoyu'), 1, 0.6);
    const ar = d === 'hipo' ? 11.5 : 13;
    s += damar(112, 124, ar + Math.sin(t * 7) * 0.7, ar + Math.sin(t * 7) * 0.7, 'arteria') + damar(88, 141, d === 'hipo' ? 11 : 13, d === 'hipo' ? 6.5 : 9, 'ven') + sinir(98, 98, 10) + sinir(118, 151, 8.5) + sinir(137, 136, 8.5);
    if (d === 'sepsis') s += bakteri([[108, 119], [116, 129], [84, 140], [93, 143]], t);
    if (d === 'deri') s += elp(57, 80, 8, 12, 'crit', 'ink', 0.8, 0.9) + [[53, 75], [58, 83], [55, 89]].map(([x, y]) => elp(x, y, 2.6, 2.6, V('yag'), 'crit', 1)).join('');
    if (d === 'koag') { const z = 3 * Math.sin(t * 3); s += `<g transform="translate(${n1(46 + z)} 138) rotate(-8)">` + dik(-16, -24, 22, 48, 'paper', 'ink', 4, 1.3) + yol('M-16 -12H6M-16 0H6M-16 12H6M-9 -24V24M-2 -24V24', 'none', 'line', 1) + '</g>' + S.ok([[2, 138], [27, 138]], { renk: 'ink', w: 3 }) + hale(S.t(12, 124, 'compresión', { a: 'middle', c: 'k b' })); }
    let u = igne(16, 52, 90, 92, 4);
    if (d === 'alerji') u += capraz(44, 67, 16);
    return s + u + etk(S, 128, -4, 'nervio', [100, 92, -4, 5]) + etk(S, 62, 252, 'vena', [86, 146]) + etk(S, 104, 252, 'arteria', [111, 132]) + hale(S.t(218, 131, 'húmero', { a: 'middle', c: 'k' }));
  };
  VIZ.kl36b_engel = (el) => SEKIL.sahne(el, {
    baslik: 'Aguja en cortes transversales de la columna lumbar y del brazo', vb: [660, 336], vbDar: [350, 676], hareket: true,
    secenek: { id: 'd', ad: 'Situación', liste: Object.keys(ENGEL).map((d) => ({ d, ad: ENGEL[d].ad })) },
    ciz: (S, t, p) => {
      const E = ENGEL[p.d], x2 = S.dar ? 10 : 345, y2 = S.dar ? 396 : 50;
      const ust = (x, y, ad, r, k) => S.t(x, y + 5, ad, { c: 'b' }) + S.rozet(x + 200, y, r, { dolgu: k + '-soft', renk: k, w: r.length * 8.2 + 20 });
      return ust(S.dar ? 30 : 42, 16, 'Neuroaxial', 'No realizar', 'crit') + gr(S.dar ? 10 : 2, 38, belKesit(S, t, p.d))
        + ust(S.dar ? 30 : 385, S.dar ? 358 : 16, 'Periférico', E.sag[0], E.sag[1]) + gr(x2, y2, kolKesit(S, t, p.d));
    },
    metin: (p) => `<b>${ENGEL[p.d].ad}.</b> ${ENGEL[p.d].m}${k8(817)}`
  });

  /* ================= 2. kompartman ================= */
  const bacak = (S, t, s, alci, P) => {
    const cx = 170, cy = 160, e = alci ? 5 * s : 20 * s;
    const halka = (a, b, k) => { let d = ''; for (let i = 0; i <= 72; i++) { const q = i / 72 * TAU, f = 1 + (k * e / 140) * Math.exp(-(((q > Math.PI ? q - TAU : q) + 0.62) ** 2) / 0.22); d += (i ? 'L' : 'M') + n1(cx + a * f * Math.cos(q)) + ' ' + n1(cy + b * f * Math.sin(q)); } return d + 'Z'; };
    let o = '';
    if (alci) { o += yol(halka(160, 138, 0), V('alci'), 'ink', 1.6); for (let i = 0; i < 60; i++) { const q = i / 60 * TAU; o += yol(`M${n1(cx + 146 * Math.cos(q))} ${n1(cy + 124 * Math.sin(q))}L${n1(cx + 157 * Math.cos(q + 0.09))} ${n1(cy + 135 * Math.sin(q + 0.09))}`, 'none', 'muted', 0.9, 0.6); } }
    o += yol(halka(142, 120, 0.9), V('deri'), 'ink', 1.5) + yol(halka(135, 113, 0.9), V('yag'), V('kemikkenar'), 0.7) + yol(halka(120, 99, 0.95), V('músculo'), V('hueso'), 5) + yol(halka(120, 99, 0.95), 'none', V('kemikkenar'), 1.4);
    for (let i = 0; i < 90; i++) { const a = 0.1 + rast(i) * 3.5, r = Math.sqrt(rast(i + 200)) * 0.9; o += elp(cx + 118 * r * Math.cos(a), cy + 97 * r * Math.sin(a), 5, 2.6, 'none', V('kaskoyu'), 0.8, 0.45); }
    /* septumlar */
    const sep = (d) => yol(d, 'none', V('kemikkenar'), 5.5) + yol(d, 'none', V('hueso'), 3);
    o += sep('M106 140Q150 214 246 182') + sep('M256 178Q272 190 276 202') + sep('M260 158Q276 152 288 148') + sep('M172 140L234 164');
    /* ön bölme */
    const on = `M184 106Q${n1(212 + e * 0.4)} ${n1(60 - e)} ${n1(258 + e * 0.8)} ${n1(92 - e * 0.8)}Q${n1(286 + e * 0.7)} ${n1(124 - e * 0.2)} 264 148Q248 144 234 156L178 134Z`;
    o += yol(on, V('músculo'), V('hueso'), 6) + yol(on, 'none', 'crit', 2.4 + 3 * P, 0.25 + 0.75 * P) + yol(on, 'none', V('kemikkenar'), 1.2);
    /* kemikler */
    o += yol('M112 94Q152 74 182 100Q184 128 150 150Q114 150 106 124Q104 104 112 94Z', V('hueso'), V('kemikkenar'), 2) + yol('M122 102Q150 90 168 106Q166 126 146 136Q122 136 118 120Z', V('yag'), V('kemikkenar'), 1) + elp(247, 170, 16, 15, V('hueso'), V('kemikkenar'), 2) + elp(247, 170, 7, 6.5, V('yag'), V('kemikkenar'), 0.8);
    /* arka damar-sinir demeti */
    o += damar(166, 176, 7, 7, 'arteria') + damar(182, 180, 7, 5.5, 'ven') + sinir(150, 173, 7);
    /* kılcallar */
    const w = 5 * (1 - 0.78 * P), kil = [[[203, 122], [206, 100], [226, 92], [246, 104], [247, 124]], [[203, 124], [214, 110], [232, 108], [245, 128]], [[204, 128], [218, 124], [232, 124], [244, 132]]];
    kil.forEach((k, i) => { o += S.cizgi(k, { renk: V('kaskoyu'), w: w + 2 }) + S.cizgi(k, { renk: V('deri'), w }); if (P < 0.93) o += S.akis(k, t, { renk: i % 2 ? V('arteria') : V('ven'), n: Math.max(1, Math.round(4 * (1 - P))), hiz: P > 0.6 ? 0.1 : P > 0.3 ? 0.22 : 0.4, r: 2.6 }); });
    o += damar(202, 126, 8, 8, 'arteria') + damar(246, 131, 9 * (1 - 0.55 * P), 9 * (1 - 0.85 * P), 'ven') + sinir(221, 142, 6.5);
    return o;
  };
  VIZ.kl36b_kompartman = (el) => SEKIL.sahne(el, {
    baslik: 'Medición de la presión intracompartimental en un corte transversal de la pierna', vb: [660, 340], vbDar: [386, 520], hareket: true,
    secenek: { id: 'a', ad: 'Yeso', liste: [{ d: 'no', ad: 'Sin yeso' }, { d: 'var', ad: 'Yeso cerrado' }] },
    param: [{ id: 's', ad: 'Tumefacción del compartimento', min: 0, max: 4, adim: 1, deger: 1 }],
    ciz: (S, t, p) => {
      const s = p.s / 4, al = p.a === 'var', P = kes(al ? 0.05 + 0.95 * s ** 0.5 : 0.05 + 0.8 * s ** 1.7, 0, 1);
      const M = S.dar ? [14, 356, 350, 150] : [372, 168, 276, 150];
      const boru = S.dar ? [[322, 34], [352, 26], [374, 50], [374, 270], [352, 310]] : [[322, 34], [366, 22], [412, 34], [432, 62]];
      const b = boru[boru.length - 1];
      let o = bacak(S, t, s, al, P);
      o += S.cizgi(boru, { renk: 'ink', w: 7 }) + S.cizgi(boru, { renk: V('cam'), w: 4.6 });
      o += igne(322, 34, 230, 98, 3.4, { hub: 'basic' });
      /* üç yollu musluk + basınç ölçer */
      const c = S.dar ? [[b[0] - 18, b[1] + 8], [b[0] - 104, b[1] + 4]] : [[b[0] + 16, b[1] + 12], [b[0] + 78, b[1] + 22]];
      const [mx, my] = c[0], [qx, qy] = c[1];
      o += S.cizgi([b, [mx, my], [qx, qy]], { renk: 'ink', w: 7 }) + S.cizgi([b, [mx, my], [qx, qy]], { renk: V('cam'), w: 4.6 });
      o += dik(mx - 5, my - 20, 10, 18, V('cam'), 'ink', 2, 1.3) + elp(mx, my, 9, 9, 'basic', 'ink', 1.4) + dik(mx - 3, my, 6, 17, 'basic', 'ink', 2, 1.2);
      o += dik(qx - 24, qy - 15, 48, 30, V('cam'), 'ink', 7, 1.6) + dik(qx - 13, qy - 8, 26, 16, 'basic', 'ink', 3, 1.1) + yol(`M${qx} ${qy + 15}Q${qx + 4} ${(qy + M[1]) / 2 + 10} ${M[0] + M[2] / 2} ${M[1]}`, 'none', 'ink', 3.4);
      const yk = M[1] + M[3] - 24 - P * (M[3] - 74);
      o += monitor('kl36b-kmon', M[0], M[1], M[2], M[3], trase(M[0] + 9, yk, M[2] - 18, 5, (x) => Math.sin(TAU * x * 1.3) * 0.7 + 0.3 * Math.sin(TAU * x * 2.6), t, 5, P > 0.6 ? V('izkir') : V('iz')) + isik(S.t(M[0] + 22, M[1] + 30, 'presión intracompartimental', { c: 'k' })));
      o += etk(S, 206, al ? 15 : 24, 'arteria', [203, 119, -2, 5]) + etk(S, al ? 336 : 324, 138, 'vena', [248, 131, 0, -5], 'start') + etk(S, al ? 336 : 324, 190, 'nervio', [225, 144, 0, -5], 'start');
      o += etk(S, 4, 22, 'fascia', [86, 92, 24, 5], 'start') + hale(S.t(168, 230, 'músculo', { a: 'middle', c: 'k' })) + hale(S.t(141, 118, 'tibia', { a: 'middle', c: 'k' }));
      o += S.dar ? hale(S.t(250, 14, 'cánula venosa', { c: 'k' }) + S.t(qx - 34, qy + 8, 'manómetro', { a: 'end', c: 'k' }) + S.t(366, 228, 'vía IV', { a: 'end', c: 'k' })) : hale(S.t(268, 14, 'cánula venosa', { c: 'k' }) + S.t(378, 14, 'vía IV', { c: 'k' }) + S.t(qx + 32, qy + 4, 'manómetro', { c: 'k' }));
      return o;
    },
    metin: (p) => {
      const a = p.s === 0 ? '<b>Sin tumefacción.</b> Los capilares están abiertos y el flujo continúa.' : p.s < 3 ? '<b>Ha comenzado la tumefacción.</b> El dolor intenso aparece tanto si el síndrome progresa como si no; por sí solo no permite saber si progresa.' : '<b>Compartimento tenso, flujo reducido.</b> El dolor insoportable es un signo tardío; en el niño de riesgo se necesita monitorizar la presión.';
      return `${a} ${p.a === 'var' ? 'El yeso cerrado limita la expansión; evitarlo es una de las medidas.' : 'Una analgesia adecuada no impide el diagnóstico precoz.'} La monitorización invasiva se realiza si el riesgo es alto: fractura desplazada de húmero, clavo intramedular en la tibia o el radio, hipervolemia.${k8(817)}`;
    }
  });

  /* ================= 3. sırt (resim) ================= */
  VIZ.kl36b_sirt = (el) => SEKIL.cizim(el, {
    baslik: 'Hallazgos que hacen sospechar una médula anclada',
    giris: `Toque un número o un nombre. Mirar la espalda antes del bloqueo puede sugerir una médula anclada oculta.${k8(817)}`,
    gorunumler: [
      { ad: 'Espalda', resim: '../img/klinik/36b-sirt.webp', en: 1024, boy: 1024, noktalar: [
        { x: 507, y: 366, ad: 'Línea de las espinosas', metin: `Examine primero esta línea y después su extremo inferior: las pistas están por debajo de la línea.${k8(817)}` },
        { x: 507, y: 690, ad: 'Mechón de pelo', metin: `Un mechón de pelo por debajo de la línea hace sospechar una médula anclada.${k8(817)}` },
        { x: 666, y: 696, ad: 'Lesión cutánea distrófica', metin: `Una piel distrófica en la misma región despierta la misma sospecha.${k8(817)}` },
        { x: 298, y: 536, ad: 'Sonda de ecografía', metin: `El diagnóstico puede hacerse con ayuda de la ecografía.${k8(817)}` }] },
      { ad: 'Canal vertebral', resim: '../img/klinik/36b-gergin-omurilik.webp', en: 1024, boy: 1024, noktalar: [
        { x: 258, y: 232, ad: 'Extremo medular normal', metin: `Compare el extremo de la médula del ejemplo de la izquierda con el de la derecha. El esquema no sirve para determinar el nivel.${k8(817)}` },
        { x: 249, y: 551, ad: 'Filum terminale laxo', metin: `Compare la línea fina y ondulada de la izquierda con la línea recta de la derecha.${k8(817)}` },
        { x: 769, y: 575, ad: 'Médula traccionada hacia abajo', metin: `La médula anclada se diagnostica mal con frecuencia. Una alteración leve del esfínter o una disestesia perineal pueden hacer sospecharla.${k8(817)}` },
        { x: 783, y: 698, ad: 'Filum tenso', metin: `En el ejemplo de la derecha, siga la línea gruesa que baja desde el extremo de la médula. En la médula anclada puede preferirse un método de analgesia distinto del epidural.${k8(817)}` }] }]
  });

  /* ================= 4. LAST: EKG ================= */
  const LAST = {
    n: ['Normal', 'QRS estrecho; sin bloqueo de canales.'],
    q: ['Ensanchamiento del QRS y bradicardia', 'Canales de Na⁺ y K⁺ bloqueados: la conducción ventricular alterada es el signo principal de toxicidad. También pueden verse taquicardia o bloqueo auriculoventricular.'],
    t: ['Torsade de pointes', 'La amplitud crece y decrece alrededor de la línea de base. Tras la torsade y la bradicardia puede aparecer FV o asistolia.'],
    v: ['Fibrilación ventricular', 'Ondas irregulares, sin latido eficaz. Puede desarrollarse tras la torsade y la bradicardia.'],
    a: ['Asistolia', 'Sin actividad eléctrica. Puede desarrollarse tras la torsade y la bradicardia.']
  };
  const zar = (S, t, blok) => { /* 300 x 150: hücre zarı, Na ve K kanalı, lokal anestezik */
    let s = dik(0, 0, 300, 52, V('bos'), 'none', 0, 0, 0.7) + dik(0, 98, 300, 52, V('deri'), 'none', 0, 0, 0.45);
    for (let x = 6; x < 300; x += 11) { if ((x > 62 && x < 118) || (x > 182 && x < 238)) continue; s += yol(`M${x - 2} 58V73M${x + 2} 58V73M${x - 2} 92V77M${x + 2} 92V77`, 'none', V('kemikkenar'), 1.3) + elp(x, 55, 5, 5, V('yag'), V('kemikkenar'), 1) + elp(x, 95, 5, 5, V('yag'), V('kemikkenar'), 1); }
    const kanal = (cx, renk) => yol(`M${cx - 26} 46Q${cx - 12} 44 ${cx - 9} 58Q${cx - 5} 75 ${cx - 9} 92Q${cx - 12} 106 ${cx - 26} 104Q${cx - 33} 75 ${cx - 26} 46Z`, renk, 'ink', 1.4) + yol(`M${cx + 26} 46Q${cx + 12} 44 ${cx + 9} 58Q${cx + 5} 75 ${cx + 9} 92Q${cx + 12} 106 ${cx + 26} 104Q${cx + 33} 75 ${cx + 26} 46Z`, renk, 'ink', 1.4);
    s += kanal(90, 'basic') + kanal(210, 'ok');
    const ion = (x, y, r) => elp(x, y, 5, 5, r, 'paper', 1);
    if (!blok) s += S.akis([[90, 12], [90, 140]], t, { renk: 'basic', n: 5, hiz: 0.55, r: 5 }) + S.akis([[210, 140], [210, 12]], t, { renk: 'ok', n: 4, hiz: 0.4, r: 5 });
    else { for (let i = 0; i < 6; i++) s += ion(62 + i * 11 + 3 * Math.sin(t * 2 + i), 16 + (i % 2) * 12 + 2 * Math.cos(t * 2 + i), 'basic') + ion(184 + i * 11 + 3 * Math.sin(t * 2 + i), 122 + (i % 2) * 12, 'ok');
      [90, 210].forEach((x) => { s += elp(x, 92, 10, 9, 'clin', 'ink', 1.4) + yol(`M${x} 101q7 6 2 12q-5 5 3 11`, 'none', 'clin', 3.4); }); }
    return `<clipPath id="kl36b-zar"><rect width="300" height="150" rx="10"/></clipPath><g clip-path="url(#kl36b-zar)">${s}</g>` + dik(0, 0, 300, 150, 'none', 'ink', 10, 1.3) + hale(S.t(130, 22, 'Na⁺', { c: 'b' }) + S.t(246, 22, 'K⁺', { c: 'b' }) + S.t(8, 22, 'ext.', { c: 'k' }) + S.t(8, 142, 'int.', { c: 'k' }) + (blok ? S.t(150, 128, 'fármaco', { a: 'middle', c: 'b k', renk: 'clin' }) : ''));
  };
  VIZ.kl36b_last = (el) => ikili(el, { ad: 'Consciencia', liste: [{ d: 'uyanik', ad: 'Despierto' }, { d: 'ga', ad: 'Anestesia general' }] }, (d) => ({
    baslik: 'ECG en la toxicidad por anestésicos locales', vb: [660, 366], vbDar: [360, 544], hareket: true,
    secenek: { id: 'e', ad: 'Ritmo', liste: [{ d: 'n', ad: 'Normal' }, { d: 'q', ad: 'QRS ancho' }, { d: 't', ad: 'Torsade' }, { d: 'v', ad: 'FV' }, { d: 'a', ad: 'Asistolia' }] },
    ciz: (S, t, p) => {
      const W = S.dar ? 352 : 652, blok = p.e !== 'n', ga = d.v === 'ga';
      let s = monitor('kl36b-lmon', 4, 4, W, 186, trase(13, p.e === 'n' || p.e === 'q' ? 138 : 108, W - 18, p.e === 't' ? 62 : 78, EKG[p.e], t, S.dar ? 3 : 5) + isik(S.t(24, 34, LAST[p.e][0], { c: 'b' })));
      s += gr(S.dar ? 12 : 4, 208, zar(S, t, blok), S.dar ? 1.12 : 1);
      /* erken nörolojik uyarı lambaları */
      const x0 = S.dar ? 12 : 336, y0 = S.dar ? 404 : 208, ad = ['Acúfenos', 'Debilidad', 'Sabor metálico'];
      s += S.t(x0, y0 + 14, 'Síntomas precoces (ejemplo de QRS ancho)', { c: 'b' });
      ad.forEach((a, i) => {
        const y = y0 + 46 + i * 38, yan = p.e === 'q' && !ga, z = yan ? 0.55 + 0.45 * Math.sin(t * 5 + i) ** 2 : 0;
        if (yan) s += elp(x0 + 16, y, 17, 17, 'warn', 'none', 0, 0.35 * z);
        s += elp(x0 + 16, y, 12, 12, V('govde'), 'ink', 1.6) + elp(x0 + 16, y, 8.5, 8.5, yan ? 'warn' : V('ekran'), 'ink', 1, yan ? 1 : 0.55) + elp(x0 + 13, y - 3, 2.6, 2, 'white', 'none', 0, 0.6) + S.t(x0 + 42, y + 5, a, { c: blok && !ga ? 'b' : 'm' });
        if (blok && ga) s += yol(`M${x0 + 38} ${y}H${x0 + 48 + a.length * 7.6}`, 'none', 'crit', 2.2);
      });
      if (blok && ga) s += S.rozet(x0 + (S.dar ? 270 : 252), y0 + 84, 'enmascarado', { dolgu: 'crit-soft', renk: 'crit' });
      return s;
    },
    metin: (p) => `<b>${LAST[p.e][0]}.</b> ${LAST[p.e][1]} ${p.e === 'n' ? '' : d.v === 'ga' ? 'Con anestesia general se enmascaran los síntomas neurológicos precoces; vigile el ECG.' : 'En el niño, los signos cardiacos comienzan a la vez que los síntomas neurológicos; no los espere.'}${k8(818)}`
  }));

  /* ================= 5. tedavi ================= */
  const hucre = (S, i, kg, t) => { /* 158 x 290 */
    const ad = ['Oxígeno / masaje', 'Adrenalina', 'Desfibrilación', 'Lípidos al 20%'][i];
    let s = S.t(79, 18, ad, { a: 'middle', c: 'b' }), doz = '', alt = '';
    if (i === 0) {
      const k = 1 - 0.14 * Math.max(0, Math.sin(t * 2.4));
      s += yol('M44 176Q22 180 18 202Q22 222 46 222Q70 222 72 202Q70 182 44 176Z', V('cam'), 'ink', 1.5, 0.95) + elp(45, 203, 34, 11, 'basic-soft', 'ink', 1.4, 0.8); /* maske */
      s += dik(37, 152, 15, 27, V('cam'), 'ink', 3, 1.4) + dik(33, 138, 30, 18, 'basic', 'ink', 5, 1.4); /* valf */
      s += `<g transform="translate(94 ${128}) scale(1 ${k})">` + yol('M-32 10Q-30 -24 4 -26Q40 -26 42 2Q40 28 6 28Q-22 30 -32 10Z', 'basic-soft', 'ink', 1.7) + yol('M-18 -14Q-12 8 -16 22M-2 -24Q4 2 0 28M16 -24Q22 2 18 27', 'none', 'basic', 1.4, 0.8) + '</g>';
      s += yol('M134 124Q150 112 148 78Q146 48 120 46Q98 48 100 74Q104 96 130 116Z', V('cam'), 'ink', 1.3, 0.85) + yol('M138 136Q152 150 146 176Q140 206 152 226', 'none', 'ok', 4);
      s += S.akis([[152, 226], [141, 196], [148, 166], [138, 136], [96, 128], [48, 146], [45, 200]], t, { renk: 'ok', n: 6, hiz: 0.25, r: 3.4 });
      doz = 'De inmediato'; alt = 'empezar con reanimación';
    } else if (i === 1) {
      const it = 14 * Math.max(0, Math.sin(t * 0.9));
      s += `<g transform="translate(79 136) rotate(-52)">` + yol('M-64 0H-92', 'none', V('metalkenar'), 2.4) + yol('M-64 -5L-52 -6V6L-64 5Z', V('cam'), 'ink', 1.2) + dik(-52, -14, 78, 28, V('cam'), 'ink', 4, 1.6) + dik(-50, -12, 46 - it, 24, 'clin', 'none', 2, 0, 0.75) + dik(-4 - it, -12, 8, 24, 'ink', 'ink', 2, 1) + dik(4 - it, -4, 62, 8, V('govde'), 'ink', 1, 1.2) + dik(64 - it, -14, 6, 28, V('govde'), 'ink', 2, 1.4) + dik(24, -20, 5, 40, V('cam'), 'ink', 2, 1.4) + yol('M-40 -14V-5M-30 -14V-8M-20 -14V-5M-10 -14V-8M0 -14V-5M10 -14V-8', 'none', 'ink', 1.1) + '</g>';
      doz = `${kg}–${kg * 2} µg`; alt = '1–2 µg/kg, bolo pequeño';
    } else if (i === 2) {
      const z = mod(t, 2.4) < 0.25;
      s += dik(22, 50, 114, 84, 'warn', 'ink', 12, 1.8) + yol('M50 50V40Q50 34 58 34H100Q108 34 108 40V50', 'none', 'ink', 5) + dik(32, 60, 62, 44, V('ekran'), 'ink', 4, 1.3);
      s += `<clipPath id="kl36b-defi"><rect x="32" y="60" width="62" height="44" rx="4"/></clipPath><g clip-path="url(#kl36b-defi)">${trase(32, 82, 62, 18, EKG.v, t, 1.6)}</g>`;
      s += elp(115, 72, 9, 9, V('govde'), 'ink', 1.4) + yol('M115 72L120 66', 'none', 'ink', 2) + elp(115, 96, 9, 9, z ? 'crit' : 'crit-soft', 'ink', 1.4) + yol('M117 89L111 97H115L113 103L119 95H115Z', 'ink', 'none') + dik(34, 112, 90, 12, 'warn-soft', 'ink', 3, 1);
      s += yol('M50 134Q44 158 42 172M108 134Q114 158 116 172', 'none', 'ink', 3) + [42, 116].map((x) => dik(x - 25, 170, 50, 46, V('yag'), 'ink', 12, 1.5) + dik(x - 18, 177, 36, 32, V('metal'), V('metalkenar'), 8, 1.2)).join('');
      if (z) s += yol('M70 188L80 184L76 194L90 190', 'none', 'crit', 3);
      doz = `${kg * 2}–${kg * 4} J`; alt = 'Si persiste la FV, 2–4 J/kg';
    } else {
      const olcek = kg <= 10 ? 100 : kg <= 20 ? 200 : 400, Y = (v) => 222 - v / olcek * 178, a = kg * 2, b = kg * 5, c = kg * 10;
      s += dik(30, 34, 58, 192, V('cam'), 'ink', 6, 1.6) + dik(32, Y(b), 54, 222 - Y(b) + 2, V('lipid'), 'none', 3, 0, 0.75) + dik(32, Y(a), 54, 222 - Y(a) + 2, V('lipid'), V('metalkenar'), 3, 0.8) + elp(59, Y(b), 27, 3.5, V('lipid'), V('metalkenar'), 1);
      for (let k = 0; k <= 10; k++) s += yol(`M30 ${n1(222 - k * 17.8)}H${k % 5 ? 38 : 46}`, 'none', 'ink', 1.1) + (k % 5 ? '' : S.t(28, 227 - k * 17.8, String(olcek * k / 10), { a: 'end', c: 'k m' }));
      s += yol(`M28 ${n1(Y(c))}H92`, 'none', 'crit', 3) + dik(20, 226, 78, 7, V('govde'), 'ink', 3, 1.4);
      const ys = [Y(a), Y(b), Y(c)]; if (ys[0] - ys[1] < 17) ys[1] = ys[0] - 17; if (ys[1] - ys[2] < 17) ys[2] = ys[1] - 17;
      [[a, 'ink'], [b, 'ink'], [c, 'crit']].forEach(([v, r], k) => { s += yol(`M90 ${n1(Y(v))}L97 ${n1(ys[k])}`, 'none', r, 1.2) + S.t(100, ys[k] + 5, `${v} mL`, { c: 'b k', renk: r }); });
      doz = `${a}–${b} mL`; alt = `total máximo ${c} mL`;
    }
    return s + `<g class="kl36b-buyuk">${S.t(79, 260, doz, { a: 'middle', c: 'b' })}</g>` + S.t(79, 281, alt, { a: 'middle', c: 'k m' });
  };
  const SIRA = [['hepsi', 'Todo'], ['0', 'Oxígeno + masaje'], ['1', 'Adrenalina'], ['2', 'Descarga'], ['3', 'Lípido']];
  VIZ.kl36b_tedavi = (el) => SEKIL.sahne(el, {
    baslik: 'Dosis de reanimación en K8', vb: [676, 296], vbDar: [350, 600], hareket: true,
    secenek: { id: 'a', ad: 'Medidas terapéuticas en K8', liste: SIRA.map(([d, ad]) => ({ d, ad })) },
    param: [{ id: 'kg', ad: 'Peso', min: 3, max: 40, adim: 1, deger: 8, birim: 'kg' }],
    ciz: (S, t, p) => [0, 1, 2, 3].map((i) => gr(S.dar ? 6 + (i % 2) * 176 : 6 + i * 168, S.dar ? Math.floor(i / 2) * 304 : 0, hucre(S, i, p.kg, t), 1, 1, p.a === 'hepsi' || +p.a === i ? 1 : 0.22)).join(''),
    metin: (p) => {
      const k = p.kg;
      return '<b>Cálculo de K8 · Las dosis de ASRA 2020 son distintas.</b> ' + ({
        hepsi: `<b>${k} kg.</b> La reanimación empieza de inmediato; el tratamiento específico es Intralipid 20% administrado rápidamente.`,
        0: '<b>Oxigenación y, si es necesario, compresiones cardiacas.</b> Inicie estas medidas sin esperar a la emulsión lipídica.',
        1: `<b>Adrenalina ${k}–${2 * k} µg.</b> Bolos pequeños y crecientes, empezando por 1–2 µg/kg.`,
        2: `<b>Desfibrilación ${2 * k}–${4 * k} J.</b> 2–4 J/kg si la fibrilación ventricular persiste.`,
        3: `<b>Intralipid 20% ${2 * k}–${5 * k} mL.</b> Bolo rápido de 2–5 mL/kg. K8 indica que el bolo puede repetirse si no se recupera la función cardiaca. La línea roja es el límite de 10 mL/kg (${10 * k} mL).`
      })[p.a] + k8(818);
    }
  });

  /* ================= 6. oran ================= */
  const ORAN = [
    { d: 'ing', ad: 'Auditoría británica', n: '10.633 epidural', s: 818, r: [['Colocación / mantenimiento', 53, '56 eventos', 'clin'], ['Infusión, sobre todo úlceras por presión', 38, '40 eventos', 'warn']] },
    { d: 'fra', ad: 'Estudio francés', n: '31.132 bloqueos', s: 819, r: [['Todos los bloqueos', 12, '0,12%', 'clin'], ['Primeros 6 meses', 40, '0,4%', 'crit'], ['Tras los primeros 6 meses', 10, '0,1%', 'basic']] },
    { d: 'pran', ad: 'PRAN', n: '100.000 bloqueos', s: 819, r: [['Déficit transitorio', 2.4, '', 'warn'], ['Toxicidad sistémica', 0.76, '', 'crit'], ['Déficit permanente', 0, 'sin casos descritos', 'ok']] }
  ];
  VIZ.kl36b_oran = (el) => SEKIL.sahne(el, {
    baslik: 'Tasa de eventos por 10.000 bloqueos', vb: [660, 400], vbDar: [370, 520],
    secenek: { id: 'c', ad: 'Estudio', liste: [{ d: 'hepsi', ad: 'Todo' }, ...ORAN.map((o) => ({ d: o.d, ad: o.ad }))] },
    ciz: (S, t, p) => {
      if (p.c === 'hepsi') {
        const x0 = S.dar ? 22 : 236, x1 = S.dar ? 318 : 596, X = (v) => x0 + (Math.log10(v) + 1) / 3 * (x1 - x0), sat = S.dar ? 41 : 30;
        let y = 14, s = '', iz = '';
        ORAN.forEach((o) => {
          s += S.t(S.dar ? x0 : 6, y + 6, `${o.ad} <tspan style="font-weight:500;fill:var(--muted)">· ${o.n}</tspan>`, { c: 'b' }); y += S.dar ? 24 : 26;
          o.r.forEach(([ad, v, , r]) => {
            const yy = S.dar ? y + 17 : y;
            s += S.dar ? S.t(x0, y + 4, ad, { c: 'k' }) : S.t(x0 - 14, y + 5, ad, { a: 'end', c: 'k' });
            s += yol(`M${x0} ${yy}H${x1}`, 'none', 'line', 1);
            if (v) s += yol(`M${x0} ${yy}H${n1(X(v))}`, 'none', r, 9, 0.85) + elp(X(v), yy, 8, 8, r, 'paper', 2) + hale(S.t(X(v) + 13, yy + 5, tr(v, 2), { c: 'b' }));
            else s += hale(S.t(x0 + 13, yy + 5, 'No notificado', { c: 'b' }));
            y += sat;
          });
          y += 10;
        });
        [0.1, 1, 10, 100].forEach((v) => { iz += yol(`M${n1(X(v))} 34V${y - 12}`, 'none', 'line', 1.2, 1, 'stroke-dasharray:3 4') + S.t(X(v), y + 4, tr(v), { a: 'middle', c: 'k m' }); });
        return iz + s + S.t((x0 + x1) / 2, y + 26, 'Eventos por 10.000 bloqueos (log)', { a: 'middle', c: 'k' });
      }
      const o = ORAN.find((z) => z.d === p.c), iki = o.r.length === 2, b = S.dar ? 150 : 200, gap = S.dar ? 28 : 18;
      let s = `<defs><pattern id="kl36b-nk" width="${b / 50}" height="${b / 50}" patternUnits="userSpaceOnUse">${[0, 1, 2, 3].map((k) => `<circle cx="${n1(b / 200 + (k % 2) * b / 100)}" cy="${b / 200 + (k > 1 ? b / 100 : 0)}" r="${b / 330}" style="fill:var(--muted);opacity:.42"/>`).join('')}</pattern></defs>`;
      s += S.t(S.dar ? 22 : 12, S.dar ? 20 : 44, `${o.ad} · ${o.n}`, { c: 'b' });
      o.r.forEach(([ad, v, ek, r], k) => {
        const x = S.dar ? 22 + (k % 2) * (b + gap) : (iki ? 110 : 12) + k * (b + gap), y = S.dar ? 40 + Math.floor(k / 2) * 262 : 68, n = v ? Math.max(1, Math.round(v)) : 0;
        s += gr(x, y, dik(-4, -4, b + 8, b + 8, 'paper', 'line', 6, 1.4) + `<rect width="${b}" height="${b}" style="fill:url(#kl36b-nk)"/>` + Array.from({ length: n }, (_, i) => elp(b * (4.5 + 8 * ((i * 37 + k) % 12)) / 100, b * (4.5 + 8 * Math.floor(((i * 37 + k) % 144) / 12)) / 100, S.dar ? 3.6 : 4.4, S.dar ? 3.6 : 4.4, r, 'paper', 1)).join(''));
        const A = S.dar && ad.startsWith('Infusión') ? ['Infusión,', 'sobre todo úlceras por presión'] : [ad];
        s += `<g class="kl36b-buyuk">${S.t(x, y + b + 28, tr(v, 2), { c: 'b' })}</g>` + S.t(x + b, y + b + 27, ek, { a: 'end', c: 'k m' }) + S.t(x, y + b + 49, A, { c: 'k' });
      });
      return s;
    },
    metin: (p) => ({
      hepsi: `<b>Cada barra indica la tasa por 10.000 bloqueos.</b> Seleccione un estudio: ¿cuántos de los 10.000 puntos son eventos?${k8('818–819')}`,
      ing: `<b>Cada cuadrado representa 10.000 epidurales.</b> De los 96 eventos, 56 se relacionaron con la colocación o el mantenimiento y 40 con la técnica de infusión. Tras un error de programación de la bomba, un niño presentó signos permanentes del síndrome de la cola de caballo.${k8(818)}`,
      fra: `<b>Cada cuadrado representa 10.000 bloqueos.</b> Los eventos no dejaron secuelas. En menores de 6 meses la frecuencia fue mayor; en el bloqueo periférico fue seis veces menor que en el neuroaxial.${k8(819)}`,
      pran: `<b>Cada cuadrado representa 10.000 bloqueos; el número de puntos está redondeado.</b> La mayoría de los casos de toxicidad sistémica se dieron en lactantes. La frecuencia de déficit neurológico transitorio no difirió entre el bloqueo periférico y el neuroaxial.${k8(819)}`
    })[p.c]
  });

  /* ================= 7. iğne ================= */
  const IGNE = {
    quincke: { ad: 'Quincke', a: 9, b: 34, bas: 238, son: 400, dis: 'M-480 -11H-36L0 11H-480Z', ic: 'M-480 -5H-31L-10 5H-480Z' },
    kalem: { ad: 'Punta de lápiz', a: 46, b: 66, bas: 238, son: 400, dis: 'M-480 -11H-34Q-10 -8 0 0Q-10 8 -34 11H-480Z', ic: 'M-480 -5H-66V-12H-46V-5Q-38 0 -46 5H-480Z' },
    tuohy: { ad: 'Tuohy', a: 5, b: 31, bas: 200, son: 290, dis: 'M-480 -11H-36L-1 -17Q4 9 -36 11H-480Z', ic: 'M-480 -5H-38L-31 -12.5L-5 -16.5Q-6 4 -36 5H-480Z' },
    crawford: { ad: 'Crawford', a: 5, b: 22, bas: 200, son: 290, dis: 'M-480 -11H-22L0 11H-480Z', ic: 'M-480 -8H-21L-5 8H-480Z' }
  };
  const ort = (a, b, c, d) => Math.max(0, Math.min(b, d) - Math.max(a, c));
  const igneHal = (p) => {
    const I = IGNE[p.u], uc = I.bas + (I.son - I.bas) * p.i / 100, L = I.b - I.a, h1 = uc - I.b, h2 = uc - I.a;
    const eski = p.u === 'tuohy' || p.u === 'crawford';
    const lig = ort(h1, h2, -999, 215) / L, epi = ort(h1, h2, 215, 301) / L, sub = eski ? 0 : ort(h1, h2, 301, 319) / L, bos = eski ? 0 : ort(h1, h2, 319, 999) / L;
    return { I, uc, h1, h2, lig, epi, sub, bos, eski };
  };
  VIZ.kl36b_igne = (el) => SEKIL.sahne(el, {
    baslik: 'Punta de la aguja y posición del orificio respecto a la duramadre', vb: [640, 330], vbDar: [396, 350], hareket: true,
    secenek: { id: 'u', ad: 'Punta', liste: Object.keys(IGNE).map((d) => ({ d, ad: IGNE[d].ad })) },
    param: [{ id: 'i', ad: 'Avance', min: 0, max: 100, adim: 1, deger: 42, birim: '%' }],
    ciz: (S, t, p) => {
      const H = igneHal(p), kau = p.u === 'crawford', y = 150, ust = 34, alt = 262;
      let s = dik(0, ust, 190, alt - ust, kau ? V('yag') : V('bag'));
      for (let i = 0; i < 17; i++) s += kau ? elp(16 + rast(i) * 160, ust + 10 + rast(i + 40) * 205, 15, 12, 'none', V('kemikkenar'), 0.8, 0.35) : yol(`M0 ${ust + i * 14}Q90 ${ust + 8 + i * 14} 190 ${ust - 2 + i * 14}`, 'none', V('kemikkenar'), 0.9, 0.35);
      s += dik(190, ust, 25, alt - ust, V('hueso'), V('kemikkenar'), 0, 1.4); for (let i = 0; i < 15; i++) s += yol(`M192 ${ust + 4 + i * 16}L213 ${ust + 12 + i * 16}`, 'none', V('kemikkenar'), 0.8, 0.5);
      s += dik(215, ust, 86, alt - ust, V('yag')); for (let i = 0; i < 26; i++) s += elp(222 + (i % 5) * 18, ust + 12 + Math.floor(i / 5) * 42 + (i % 2) * 18, 9, 10, 'none', V('kemikkenar'), 0.8, 0.35);
      s += yol(`M262 ${alt}Q250 225 270 205Q286 190 276 180`, 'none', V('ven'), 8, 0.8);
      s += dik(319, ust, 260, alt - ust, V('bos')) + dik(308, ust, 9, alt - ust, V('bos'), 'none', 0, 0, 0.4);
      [204, 222, 240].forEach((yy, i) => { const q = `M322 ${yy}Q400 ${yy - 9 + 3 * Math.sin(t + i)} 460 ${yy}T579 ${yy - 4}`; s += yol(q, 'none', V('sinirkenar'), 9) + yol(q, 'none', V('sinir'), 6.5); });
      [60, 78].forEach((yy, i) => { const q = `M322 ${yy}Q420 ${yy + 8 + 3 * Math.sin(t * 0.8 + i)} 579 ${yy}`; s += yol(q, 'none', V('sinirkenar'), 8) + yol(q, 'none', V('sinir'), 5.5); });
      s += dik(301, ust, 7, alt - ust, V('dura')) + dik(316.5, ust, 2.5, alt - ust, V('dura'), 'none', 0, 0, 0.75) + dik(579, ust, 6, alt - ust, V('dura')) + dik(592, ust, 70, alt - ust, V('hueso'), V('kemikkenar'), 0, 1.4);
      /* ilaç havuzları */
      const orta = (H.h1 + H.h2) / 2, g = 0.88 + 0.12 * Math.sin(t * 2);
      const havuz = (x, yy, a, b, f) => f > 0.02 ? elp(x, yy, a, b, 'clin', 'none', 0, 0.42) + elp(x, yy, a * 0.6, b * 0.6, 'clin', 'none', 0, 0.35) : '';
      const stile = H.eski && H.lig > 0;
      if (!stile) s += havuz(258, 112, (10 + 26 * H.epi) * g, (12 + 52 * H.epi) * g, H.epi) + (H.sub > 0.02 ? dik(308, 148 - 100 * H.sub * g, 8.5, 100 * H.sub * g + 10, 'clin', 'none', 4, 0, 0.75) : '') + havuz(Math.max(368, orta + 30), 118, (12 + 34 * H.bos) * g, (8 + 34 * H.bos) * g, H.bos);
      /* iğne */
      s += `<g transform="translate(${n1(H.uc)} ${y})">` + yol(H.I.dis, V('metal'), V('metalkenar'), 1.6) + yol(H.I.ic, stile ? V('metalkenar') : 'clin', V('metalkenar'), 1, stile ? 1 : 0.85) + '</g>';
      if (!stile) {
        if (H.lig < 0.98) s += S.akis([[H.h1 - 170, y], [H.h1, y]], t, { renk: 'clin-soft', n: 5, hiz: 0.5, r: 3 });
        if (H.epi > 0.02) s += S.akis([[kes(orta, 222, 296), y - 14], [258, 78]], t, { renk: 'clin', n: 1 + Math.round(4 * H.epi), hiz: 0.6, r: 4 });
        if (H.sub > 0.02) s += S.akis([[312, y - 14], [312, 60]], t, { renk: 'clin', n: 3, hiz: 0.5, r: 3.4 });
        if (H.bos > 0.02) s += S.akis([[Math.max(326, orta), y - 14], [Math.max(368, orta + 30), 100]], t, { renk: 'clin', n: 1 + Math.round(4 * H.bos), hiz: 0.6, r: 4 });
      }
      /* uç–delik ölçüsü */
      s += yol(`M${n1(H.h1)} ${y + 13}V${y + 40}M${n1(H.uc)} ${y + 13}V${y + 40}`, 'none', 'ink', 1.2, 1, 'stroke-dasharray:3 3') + S.ok([[H.h1, y + 35], [H.uc, y + 35]], { renk: 'crit', w: 2.2, cift: H.I.b > 25 }) + hale(S.t(H.uc + 6, y + 40, 'punta–orificio', { c: 'b k', renk: 'crit' }));
      const x0 = S.dar ? 176 : 0, vw = S.dar ? 396 : 640;
      const cerceve = `<clipPath id="kl36b-ig"><rect x="${x0 + 2}" y="${ust}" width="${vw - 4}" height="${alt - ust}" rx="12"/></clipPath><g clip-path="url(#kl36b-ig)">${s}</g>` + dik(x0 + 2, ust, vw - 4, alt - ust, 'none', 'ink', 12, 1.5);
      let e = '';
      if (!S.dar) e += S.t(95, 20, kau ? 'subcutáneo' : 'tejido conjuntivo', { a: 'middle', c: 'k' });
      e += etk(S, S.dar ? 180 : 202, 296, kau ? 'membrana sacrococcígea' : 'ligamento amarillo', [202, 254, S.dar ? 22 : 0], S.dar ? 'start' : 'middle') + S.t(258, 20, kau ? 'espacio caudal' : 'espacio epidural', { a: 'middle', c: 'k' }) + etk(S, S.dar ? 398 : 340, 296, 'dura', [305, 254, -10]) + etk(S, 372, 320, 'espacio subdural', [312, 254, -40]) + S.t(450, 20, kau ? 'saco dural' : 'LCR', { a: 'middle', c: 'k' });
      return gr(-x0, 0, cerceve + e);
    },
    metin: (p) => {
      const H = igneHal(p);
      if (p.u === 'tuohy') return `<b>Tuohy.</b> ${H.lig > 0 ? 'El orificio aún no ha atravesado por completo el ligamento.' : 'El orificio está en el espacio epidural; la punta se detiene antes de tocar la duramadre.'} Suele ser de 17–21 G y 50–90 mm. En el recién nacido y el lactante resulta más adecuada la de 25 mm y 21 G, pero es difícil de conseguir.${k8(819)}`;
      if (p.u === 'crawford') return `<b>Crawford.</b> ${H.lig > 0 ? 'El fiador mantiene cerrada la luz; atraviese la membrana con él colocado.' : 'Se retira el fiador y el fármaco pasa al espacio caudal.'} En el bloqueo caudal se usa una aguja de bisel corto con la luz cerrada por el fiador, o una cánula con introductor.${k8(819)} Se recomienda una longitud de 25–30 mm y un bisel de 45°.${k8(820)}`;
      const d = H.h1 >= 319 ? 'Todo el orificio está en el LCR.' : H.h2 <= 215 ? 'El orificio aún no ha llegado al espacio epidural.' : H.h1 < 215 ? 'El orificio está en parte en el tejido conjuntivo.' : H.h2 <= 301 ? 'El orificio está en el espacio epidural y no ha llegado al LCR.' : H.h2 <= 319 ? 'El orificio todavía no se abre al LCR.' : 'El orificio está en parte en el LCR; el fármaco puede escaparse.';
      return p.u === 'quincke' ? `<b>Quincke.</b> ${d} Interesa que la distancia entre la punta y el orificio sea corta.${k8(819)}` : `<b>Punta de lápiz.</b> ${d} No es superior en el lactante ni en el niño pequeño; preocupa que la difusión subdural reduzca el éxito.${k8(819)}`;
    }
  });

  /* ================= 8. maksimum doz ================= */
  const ILAC = {
    bupi: { ad: 'Bupivacaína', s: [2, 150], e: [3, 200], k: [0.125, 0.5, 0.125, 0.25] },
    levo: { ad: 'Levobupivacaína', s: [3, 200], e: [4, 250], k: [0.125, 0.5, 0.125, 0.25] },
    ropi: { ad: 'Ropivacaína', s: [3, 300], e: null, k: [0.1, 1, 0.1, 0.2] },
    lido: { ad: 'Lidocaína', s: [5, 400], e: [10, 700], k: [0.25, 2, 0.25, 1] },
    mepi: { ad: 'Mepivacaína', s: [5, 400], e: null, k: [0.25, 2, 0.25, 1] },
    kloro: { ad: 'Cloroprocaína', s: [7, 0], e: [10, 0], k: [2, 3, 0.5, 2] },
    prok: { ad: 'Procaína', s: [7, 0], e: [10, 0], k: [1, 2, 0.5, 1] }
  };
  const hacim = (ml) => tr(Math.floor(ml * 100 + 1e-9) / 100, 2);
  const dozHes = (p, epi) => { const I = ILAC[p.l], q = epi ? I.e : I.s; if (!q) return null; const ham = p.kg * q[0], sinir = !!q[1] && ham >= q[1], mg = sinir ? q[1] : ham; return { mg, sinir, q, mL: mg / (p.c * 10) }; };
  VIZ.kl36b_doz = (el) => {
    const kons = { id: 'c', ad: 'Concentración', min: 0.125, max: 0.5, adim: 0.125, deger: 0.25, birim: '%', ondalik: 3 };
    const son = ikili(el, { ad: 'Adrenalina', liste: [{ d: 's', ad: 'Sin adrenalina' }, { d: 'e', ad: 'Con adrenalina' }] }, (d) => ({
      baslik: 'Dosis máxima de anestésico local según el peso', vb: [660, 400], vbDar: [372, 440],
      secenek: { id: 'l', ad: 'Fármaco', liste: Object.keys(ILAC).map((k) => ({ d: k, ad: ILAC[k].ad })) },
      param: [{ id: 'kg', ad: 'Peso', min: 2, max: 80, adim: 1, deger: 10, birim: 'kg' }, kons],
      ciz: (S, t, p) => {
        const epi = d.v === 'e', D = dozHes(p, epi), W = S.w;
        /* enjektör */
        const ml = D ? D.mL : 0, ol = [5, 10, 20, 50, 100, 200, 300].find((v) => v >= ml) || 300;
        const bx = S.dar ? 48 : 92, bw = S.dar ? 208 : 380, X = (v) => bx + 6 + v / ol * (bw - 14), px = X(ml), by = 46, bh = 46;
        let s = yol(`M${bx - 16} ${by + bh / 2}H4`, 'none', V('metalkenar'), 3) + yol(`M${bx} ${by + 13}L${bx - 18} ${by + 17}V${by + bh - 17}L${bx} ${by + bh - 13}Z`, V('cam'), 'ink', 1.5);
        const kol = bx + bw + 16 + (px - bx) * 0.4;
        s += dik(px + 9, by + 16, kol - px - 9, 14, V('govde'), 'ink', 2, 1.3);
        s += dik(kol - 2, by - 2, 8, bh + 4, V('govde'), 'ink', 3, 1.5);
        s += dik(bx, by, bw, bh, V('cam'), 'ink', 5, 1.8, 0.75) + dik(bx + 2, by + 2, px - bx - 2, bh - 4, 'clin', 'none', 3, 0, 0.7) + dik(px, by + 2, 10, bh - 4, 'ink', 'ink', 3, 1) + dik(bx + bw - 2, by - 12, 7, bh + 24, V('cam'), 'ink', 3, 1.5);
        for (let k = 0; k <= 10; k++) s += yol(`M${n1(X(ol * k / 10))} ${by}v${k % 5 ? 9 : 16}`, 'none', 'ink', 1.4) + (k % 5 ? '' : S.t(X(ol * k / 10), by - 9, String(ol * k / 10).replace('.', ','), { a: 'middle', c: 'k m' }));
        if (!D) s = `<g style="opacity:.3">${s}</g>` + capraz(bx + bw / 2, by + bh / 2, 26) + hale(S.t(bx + bw / 2, by + bh + 30, 'la forma con adrenalina no es adecuada', { a: 'middle', c: 'b', renk: 'crit' }));
        else s += `<g class="kl36b-buyuk">${S.t(bx, by + bh + 30, `${hacim(ml)} mL`, { c: 'b', renk: 'clin' })}</g>` + S.t(bx + (S.dar ? 111 : 122), by + bh + 29, `≈ ${tr(D.mg)} mg ÷ ${tr(p.c * 10, 2)} mg/mL`, { c: 'k' });
        /* grafik */
        const I = ILAC[p.l], g = { l: 48, r: W - (S.dar ? 14 : 24), t: 152, b: S.h - 44 }, tepe = Math.max(...[I.s, I.e].filter(Boolean).map((q) => q[1] || q[0] * 80)) * 1.12;
        const GX = (v) => g.l + v / 80 * (g.r - g.l), GY = (v) => g.b - v / tepe * (g.b - g.t), ad = tepe > 600 ? 200 : tepe > 280 ? 100 : 50;
        for (let v = 0; v <= tepe; v += ad) s += yol(`M${g.l} ${n1(GY(v))}H${g.r}`, 'none', 'line', 1) + S.t(g.l - 7, GY(v) + 5, String(v), { a: 'end', c: 'k m' });
        for (let v = 0; v <= 80; v += 20) s += S.t(GX(v), g.b + 18, String(v), { a: 'middle', c: 'k m' });
        s += yol(`M${g.l} ${g.t - 4}V${g.b}H${g.r}`, 'none', 'ink', 1.6) + S.t(g.l + 8, g.t + 4, 'dosis máxima (mg)', { c: 'k' }) + S.t((g.l + g.r) / 2, S.h - 6, 'kilo (kg)', { a: 'middle', c: 'k' });
        const egri = (q, r, sec, yz) => { const kk = q[1] ? Math.min(80, q[1] / q[0]) : 80, P = [[GX(0), GY(0)], [GX(kk), GY(q[0] * kk)]]; if (kk < 80) P.push([GX(80), GY(q[1])]); const orta = kk * 0.6; return S.cizgi(P, { renk: r, w: sec ? 4 : 2.4, kesik: !sec, soluk: false }) + hale(S.t(GX(orta) + (yz ? 10 : -10), GY(q[0] * orta) + (yz ? 16 : -6), `${q[0]} mg/kg`, { a: yz ? 'start' : 'end', c: sec ? 'b k' : 'k m' })) + (kk < 80 && sec ? hale(S.t(GX(80), GY(q[1]) - 9, `máximo ${q[1]} mg`, { a: 'end', c: 'b k', renk: 'crit' })) : ''); };
        if (I.e) s += egri(I.e, epi ? 'clin' : 'muted', epi, false);
        s += egri(I.s, epi ? 'muted' : 'clin', !epi, true);
        if (D) s += yol(`M${n1(GX(p.kg))} ${g.b}V${n1(GY(D.mg))}H${g.l}`, 'none', 'ink', 1.2, 1, 'stroke-dasharray:4 4') + elp(GX(p.kg), GY(D.mg), 7, 7, D.sinir ? 'crit' : 'clin', 'paper', 2);
        return s;
      },
      metin: (p) => {
        const I = ILAC[p.l], D = dozHes(p, d.v === 'e');
        if (!D) return `<b>${I.ad}.</b> La forma con adrenalina no es adecuada${p.l === 'ropi' ? ', no recomendada' : ''}; no se calcula para esta opción.${k8(820)}`;
        return `<b>${I.ad}, ${d.v === 'e' ? 'con adrenalina' : 'sin adrenalina'}: cálculo de K8 ${tr(D.mg)} mg, ${hacim(D.mL)} mL.</b> ${D.sinir ? `El cálculo por peso ya no es válido; ${D.q[1]} mg es el límite absoluto.` : `${p.kg} kg × ${D.q[0]} mg/kg.`}${p.l === 'mepi' ? ' El intervalo de K8 es 5–7 mg/kg. La curva y el cálculo usan el límite inferior.' : ''}${k8(820)}`;
      }
    }));
    /* ilaç değişince konsantrasyon kaydırıcısı o ilacın aralığına geçer */
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-s]'); if (!b) return;
      const k = ILAC[b.dataset.s].k, r = el.querySelector('input[data-k="c"]');
      kons.adim = k[2]; kons.ondalik = k[2] === 0.125 ? 3 : k[2] === 0.25 ? 2 : 1;
      r.min = k[0]; r.max = k[1]; r.step = k[2]; r.value = k[3];
      r.dispatchEvent(new Event('input', { bubbles: true }));
    });
    return son;
  };

  /* ================= 9. sinir stimülatörü ================= */
  const STIM = { uzak: { ad: 'Lejos', r: 106, esik: Infinity }, kilif: { ad: 'En la vaina', r: 66, esik: 0.5 }, fas: { ad: 'En el fascículo', r: 26, esik: 0.1 } };
  const kasCiz = (S, k) => { /* 250 x 130: biseps benzeri kas + tendon + eklem */
    const kis = 22 * k, sis = 15 * k, a = 24 * k;
    let s = `<g transform="translate(196 92) rotate(${n1(-a)})">` + yol('M0 -9Q30 -7 52 -9Q62 -8 60 0Q62 8 52 9Q28 7 0 9Z', V('hueso'), V('kemikkenar'), 1.6) + '</g>';
    s += yol('M6 84Q2 92 8 100Q40 96 180 98Q196 104 202 92Q200 78 184 80Q60 88 20 82Q10 78 6 84Z', V('hueso'), V('kemikkenar'), 1.6);
    const x2 = 168 - kis;
    s += yol(`M${n1(x2)} ${n1(58 - sis * 0.2)}Q190 70 ${n1(214 - kis * 0.2)} ${n1(86 - a * 0.36)}`, 'none', V('kemikkenar'), 8) + yol(`M${n1(x2)} ${n1(58 - sis * 0.2)}Q190 70 ${n1(214 - kis * 0.2)} ${n1(86 - a * 0.36)}`, 'none', V('hueso'), 5.5) + yol('M36 58L14 84', 'none', V('kemikkenar'), 8) + yol('M36 58L14 84', 'none', V('hueso'), 5.5);
    const m = (36 + x2) / 2, ust = 30 - sis, al = 78 + sis * 0.25;
    s += yol(`M34 58Q${n1(m - 30)} ${n1(ust - 8)} ${n1(m)} ${n1(ust)}Q${n1(m + 36)} ${n1(ust - 4)} ${n1(x2 + 2)} 58Q${n1(m + 30)} ${n1(al)} ${n1(m)} ${n1(al)}Q${n1(m - 34)} ${n1(al)} 34 58Z`, V('músculo'), V('kaskoyu'), 1.8);
    for (let i = 1; i < 6; i++) { const q = i / 6; s += yol(`M40 58Q${n1(m)} ${n1(2 * (ust + (al - ust) * q) - 58)} ${n1(x2 - 4)} 58`, 'none', V('kaskoyu'), 1.1, 0.6); }
    return s;
  };
  VIZ.kl36b_stim = (el) => SEKIL.sahne(el, {
    baslik: 'Neuroestimulador: distancia y umbral de corriente', vb: [660, 350], vbDar: [370, 600], hareket: true,
    secenek: { id: 'y', ad: 'Punta', liste: Object.keys(STIM).map((d) => ({ d, ad: STIM[d].ad })) },
    param: [{ id: 'a', ad: 'Corriente', min: 0.1, max: 2.5, adim: 0.1, deger: 2.5, birim: 'mA' }],
    ciz: (S, t, p) => {
      const Y = STIM[p.y], var_ = p.a >= Y.esik - 1e-6, f = mod(t, 0.5), uy = f < 0.1, cx = 168, cy = 222;
      const tx = cx + 0.646 * Y.r, ty = cy - 0.763 * Y.r;
      let d = dik(0, 48, 356, 290, V('músculo')) + dik(0, 48, 356, 44, V('yag')) + dik(0, 48, 356, 14, V('deri')) + yol('M0 92Q180 98 356 91', 'none', V('hueso'), 4);
      for (let i = 0; i < 70; i++) d += elp(rast(i) * 356, 108 + rast(i + 90) * 220, 8, 4, 'none', V('kaskoyu'), 0.8, 0.35);
      for (let i = 0; i < 22; i++) d += elp(8 + i * 16.5, 76 + (i % 2) * 7, 7, 6, 'none', V('kemikkenar'), 0.7, 0.35);
      d += elp(cx, cy, 84, 70, V('yag'), V('hueso'), 5) + elp(cx, cy, 84, 70, 'none', V('kemikkenar'), 1.6) + damar(cx - 66, cy + 8, 9, 9, 'arteria') + elp(cx, cy, 62, 50, V('bag'), V('sinirkenar'), 2.4);
      [[187, 202, 15], [150, 200, 13], [170, 239, 15], [206, 232, 12], [134, 231, 12]].forEach(([x, y, r], i) => { const z = var_ && uy; d += elp(x, y, r, r * 0.94, z ? 'warn' : V('sinir'), V('sinirkenar'), 2); for (let k = 0; k < 9; k++) { const q = k * 2.4 + i, rr = r * 0.72 * Math.sqrt((k + 0.5) / 9); d += elp(x + rr * Math.cos(q), y + rr * Math.sin(q), 1.8, 1.8, 'paper', V('sinirkenar'), 0.6); } });
      const hr = 24 * p.a;
      d += elp(tx, ty, hr, hr, 'accent', 'accent', 1.4, uy ? 0.45 : 0.16) + elp(tx, ty, hr * 0.55, hr * 0.55, 'accent', 'none', 0, uy ? 0.4 : 0.12);
      let s = `<clipPath id="kl36b-st"><rect x="0" y="48" width="356" height="290" rx="10"/></clipPath><g clip-path="url(#kl36b-st)">${d}</g>` + dik(0, 48, 356, 290, 'none', 'ink', 10, 1.4);
      /* elektrot ve teller */
      const C = S.dar ? [186, 474] : [420, 190];
      s += yol(S.dar ? `M44 38Q44 6 90 8H352Q364 8 364 30V440Q364 462 350 474` : `M44 38Q44 6 90 8H392Q404 8 404 30V224Q404 240 ${C[0]} 240`, 'none', 'crit', 2.6) + dik(20, 38, 50, 12, V('govde'), 'ink', 5, 1.4) + elp(45, 38, 7, 5, V('metal'), 'ink', 1.3);
      s += yol(S.dar ? `M330 24Q350 24 352 60V440Q352 458 340 474` : `M330 24H380Q390 24 390 40V250Q390 262 ${C[0]} 262`, 'none', 'ink', 2.6);
      s += igne(318, 30, tx, ty, 4.4, { yalitim: true });
      /* kas */
      const kas = var_ ? Math.max(0, Math.sin(Math.PI * kes(f / 0.3, 0, 1))) : 0;
      s += gr(S.dar ? -2 : 420, S.dar ? 356 : 26, kasCiz(S, kas), S.dar ? 0.72 : 0.90);
      s += S.t(S.dar ? 8 : 424, S.dar ? 452 : 156, var_ ? 'hay contracción' : 'sin respuesta', { c: 'b', renk: var_ ? 'ink' : 'muted' });
      /* cihaz */
      s += gr(C[0], C[1], dik(0, 0, S.dar ? 168 : 226, S.dar ? 116 : 146, V('govde'), 'ink', 12, 1.8) + dik(12, 12, S.dar ? 94 : 124, 48, V('ekran'), 'ink', 6, 1.3) + `<g class="kl36b-e kl36b-buyuk">${S.t(S.dar ? 20 : 26, 43, tr(p.a) + ' mA', { c: 'b' })}</g>`
        + `<g transform="translate(${S.dar ? 137 : 180} 36) rotate(${n1(-130 + 260 * p.a / 2.5)})">` + elp(0, 0, 21, 21, V('metalkenar'), 'ink', 1.6) + elp(0, 0, 15, 15, V('metal'), 'ink', 1) + yol('M0 -3V-18', 'none', 'crit', 3.4) + '</g>'
        + elp(S.dar ? 150 : 204, S.dar ? 84 : 100, 6, 6, uy ? 'ok' : V('ekran'), 'ink', 1.3)
        + yol('M14 94h12v-18h9v18h26v-18h9v18h26v-18h9v18h12', 'none', 'ink', 2) + (S.dar ? S.t(14, 110, '1–5 Hz', { c: 'k' }) : S.t(14, 116, '50–100 µs · 1–5 Hz', { c: 'k' })));
      s += hale(S.t(78, 42, 'electrodo +', { c: 'k' })) + etk(S, 12, 130, 'vaina perineural', [100, 178, 46, 5], 'start') + etk(S, 12, 326, 'nervio', [127, 250, 34, -5], 'start') + etk(S, 250, 326, 'fascículo', [210, 236, 12, -13], 'start');
      return S.dar ? gr(4, 0, s, 0.99) : s;
    },
    metin: (p) => {
      const A = tr(p.a) + ' mA';
      if (p.y === 'uzak') return `<b>Lejos, ${A}.</b> Aún no hay respuesta muscular. En K8, la intensidad inicial es de 2–2,5 mA.${k8(821)}`;
      const v = p.a >= STIM[p.y].esik - 1e-6;
      if (p.y === 'kilif') return `<b>Dentro de la vaina, ${A}.</b> ${!v ? 'La respuesta desapareció por debajo de 0,5 mA: este hallazgo por sí solo no es una garantía.' : p.a <= 0.8 ? 'La respuesta persiste con 0,5–0,8 mA: la punta está a aproximadamente 1 mm del nervio o dentro de la vaina, en un lugar adecuado.' : 'Hay respuesta; compruebe la posición reduciendo la corriente.'}${k8(821)}`;
      return `<b>Dentro del fascículo, ${A}.</b> ${p.a < 0.2 ? 'La respuesta persiste incluso por debajo de 0,2 mA: es probable una posición intrafascicular; retire la aguja.' : p.a < 0.5 ? 'La respuesta persiste por debajo de 0,5 mA: retire la aguja.' : 'Con esta corriente no se distingue de la posición correcta; reduzca la corriente.'} La desaparición de la respuesta no es una garantía absoluta: en adultos, el umbral intraneural fue superior a 0,2 mA e inferior a 0,5 mA en el 54%, y superior a 0,5 mA en el 10%.${k8(821)}`;
    }
  });

  /* ================= 10. ultrason: kaudal ================= */
  const benek = (() => { let s = ''; for (let i = 0; i < 420; i++) { const x = 6 + rast(i) * 528, y = 22 + rast(i + 500) * 226; s += `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(2 + rast(i + 900) * 5)}" ry="${n1(0.7 + rast(i + 1300))}" style="fill:${V('us2')};opacity:${n1(0.1 + rast(i + 1700) * 0.22)}"/>`; } return s; })();
  VIZ.kl36b_us = (el) => SEKIL.sahne(el, {
    baslik: 'Vista ecográfica longitudinal del espacio caudal', vb: [660, 384], vbDar: [376, 452], hareket: true,
    secenek: { id: 'y', ad: 'Posición de la aguja', liste: [{ d: 'ep', ad: 'Epidural caudal' }, { d: 'da', ad: 'Subcutáneo' }] },
    param: [{ id: 's', ad: 'Líquido inyectado', min: 0, max: 100, adim: 5, deger: 50, birim: '%' }],
    ciz: (S, t, p) => {
      const q = p.s / 100, ep = p.y === 'ep', k = ep ? 30 * q : 0, na = 1.2 * Math.sin(t * 6);
      /* yerel alan 540 x 250 */
      let s = dik(0, 0, 540, 250, V('ekran')) + benek;
      const par = (d, w, o = 1) => yol(d, 'none', V('us2'), w + 5, 0.22 * o) + yol(d, 'none', V('us2'), w, 0.95 * o);
      s += dik(0, 0, 540, 16, V('us2'), 'none', 0, 0, 0.75) + par('M0 34Q270 40 540 32', 1.6, 0.6) + par('M0 52Q200 60 380 56T540 50', 1.2, 0.45);
      /* sakrum arka duvarı (laminalar) + gölge */
      [[6, 84, 88], [112, 88, 92], [218, 92, 98]].forEach(([x, a, b]) => { s += par(`M${x} ${a + 6}Q${x + 14} ${a - 8} ${x + 44} ${a - 4}T${x + 84} ${b + 2}`, 5); });
      /* epidural boşluk ve sıvı */
      const sag = 'L476 141L360 122L300 106L0 98Z', du = (x) => 112 + x * 0.035 + k * Math.min(1, (x + 120) / 300), uc = 318 - 10 * (ep ? q : 0);
      const kese = `M0 ${n1(du(0))}Q140 ${n1(du(150))} 220 ${n1(du(225))}Q${n1(uc - 24)} ${n1(du(260) + 4)} ${n1(uc)} ${n1(168 + k * 0.4)}Q${n1(uc - 40)} 190 200 188Q90 184 0 182Z`;
      s += yol('M0 98L300 106L360 122L476 141Q420 190 330 200L0 196Z', V('us1'), 'none', 0, 0.55);
      if (ep && q) s += yol('M0 98L300 106L360 122L476 141Q420 186 330 197L0 193Z', V('sivi'), 'none', 0, 0.18 + 0.4 * q);
      s += yol(kese, 'black', 'none', 0, 0.97);
      [0, 1, 2, 3].forEach((i) => { s += yol(`M0 ${n1(130 + i * 13 + k * 0.6 + na)}Q130 ${n1(134 + i * 11 + k * 0.6)} ${n1(uc - 50 - i * 12)} ${n1(158 + i * 6 + k * 0.4 + na)}`, 'none', V('us2'), 2, 0.55); });
      const arka = `M0 ${n1(du(0))}Q140 ${n1(du(150))} 220 ${n1(du(225))}Q${n1(uc - 24)} ${n1(du(260) + 4)} ${n1(uc)} ${n1(168 + k * 0.4)}`;
      if (ep && q) s += yol('M0 112Q140 117.2 220 120Q294 125 318 168', 'none', V('isik'), 1.5, 0.7, 'stroke-dasharray:5 5');
      s += par(arka, 3) + par(`M${n1(uc)} ${n1(168 + k * 0.4)}Q${n1(uc - 40)} 190 200 188Q90 184 0 182`, 1.8, 0.7);
      /* sakrum ön duvarı */
      [[0, 206, 92], [104, 210, 92], [208, 212, 92], [312, 208, 80], [404, 194, 70]].forEach(([x, y, w], i) => { s += par(`M${x} ${y}Q${x + w / 2} ${y + 7 - i * 2} ${x + w} ${y - (i > 2 ? 12 : 0)}`, 5) + yol(`M${x} ${y + 8}L${x + w} ${y + 8 - (i > 2 ? 12 : 0)}V252H${x}Z`, 'black', 'none', 0, 0.6); });
      s += par('M302 100Q330 104 362 120T480 142', 7) ;
      /* iğne */
      const u = ep ? [378, 152] : [446, 84], g0 = [540, ep ? 64 : 22];
      if (!ep && q) s += elp(u[0] - 12, u[1] + 2, 16 + 52 * q, 8 + 20 * q, V('sivi'), V('isik'), 1, 0.6);
      s += yol(`M${g0[0]} ${g0[1]}L${u[0]} ${u[1]}`, 'none', V('isik'), 4) + yol(`M${g0[0]} ${g0[1] + 9}L${u[0] + 14} ${u[1] + 8}M${g0[0]} ${g0[1] + 17}L${u[0] + 34} ${u[1] + 13}`, 'none', V('isik'), 1.4, 0.35);
      if (q) s += S.akis(ep ? [u, [340, 140], [300, 116], [40, 104]] : [u, [u[0] - 20 - 30 * q, u[1] + 4]], t, { renk: V('sivi'), n: ep ? 7 : 3, hiz: 0.22, r: 3.2 });
      const sx = S.dar ? 0.67 : 1.17, sy = S.dar ? 1.06 : 1.02, ox = S.dar ? 7 : 14, oy = S.dar ? 78 : 74, N = (x, y) => [ox + x * sx, oy + y * sy];
      let o = `<clipPath id="kl36b-usc"><rect width="540" height="250" rx="8"/></clipPath>`;
      /* prob */
      const pw = S.dar ? 190 : 260, pm = S.dar ? 188 : 340;
      o += yol(`M${pm - pw / 2} ${oy - 4}V${oy - 22}Q${pm - pw / 2} ${oy - 34} ${pm - 34} ${oy - 42}Q${pm - 24} ${oy - 60} ${pm - 20} ${oy - 74}H${pm + 20}Q${pm + 24} ${oy - 60} ${pm + 34} ${oy - 42}Q${pm + pw / 2} ${oy - 34} ${pm + pw / 2} ${oy - 22}V${oy - 4}Z`, V('govde'), 'ink', 1.8) + dik(pm - pw / 2 + 4, oy - 14, pw - 8, 11, V('metalkenar'), 'ink', 3, 1) + S.t(pm, oy - 24, 'Sonda lineal de 25 mm', { a: 'middle', c: 'k' });
      o += `<g transform="translate(${ox} ${oy}) scale(${sx} ${sy})"><g clip-path="url(#kl36b-usc)">${s}</g></g>` + dik(ox, oy, 540 * sx, 250 * sy, 'none', 'ink', 8, 1.8);
      /* etiketler */
      const et = (x, y, ad, hx, hy, a = 'middle', dx = 0) => { const h = N(hx, hy); return yol(`M${n1(x + dx)} ${y - 13}L${n1(h[0])} ${n1(h[1])}`, 'none', 'ink', 1.1) + elp(h[0], h[1], 3, 3, 'accent', 'ink', 1) + S.t(x, y, ad, { a, c: 'k' }); };
      const alt = oy + 250 * sy;
      o += isik(S.t(ox + 8, oy + 42 * sy, 'subcutáneo', { c: 'k' }) + S.t(ox + 8, oy + 158 * sy + k * 0.6, 'saco dural', { c: 'k' }) + S.t(N(528, 236)[0], N(528, 236)[1], 'caudal', { a: 'end', c: 'k' }) + S.t(ox + 8, N(0, 236)[1], 'craneal', { c: 'k' }));
      o += S.dar ? et(76, alt + 24, 'duramadre posterior', 140, 117 + k * 0.79) + et(196, alt + 50, 'espacio epidural', 340, 166) + et(260, alt + 74, 'membrana sacrococcígea', 430, 139, 'middle', 50)
        : et(150, alt + 26, 'duramadre posterior', 140, 117 + k * 0.79) + et(330, alt + 26, 'espacio epidural', 344, 166) + et(530, alt + 26, 'membrana sacrococcígea', 430, 139);
      return o;
    },
    metin: (p) => p.y === 'ep'
      ? (p.s === 0 ? `<b>La aguja está en el espacio caudal.</b> Todavía no se ha inyectado líquido.${k8(822)}` : `<b>La duramadre posterior se desplazó hacia delante.</b> Al inyectar suero salino o anestésico local, este desplazamiento es un indicador de éxito. La línea discontinua es la posición inicial.${k8(822)}`)
      : p.s === 0 ? `<b>La aguja está en el tejido subcutáneo.</b> Todavía no se ha inyectado líquido.${k8(822)}` : `<b>La duramadre sigue en su sitio y el líquido se acumula bajo la piel.</b> No se observa el desplazamiento anterior esperado que indicaría el éxito del bloqueo.${k8(822)}`
  });

  /* ================= 11. test dozu ================= */
  const testDoz = (kg) => { const mL = Math.min(0.1 * kg, 3); return { mL, a: 0.5 * kg, b: kg, i1: 0.05 * kg, i2: 0.1 * kg }; };
  VIZ.kl36b_test = (el) => SEKIL.sahne(el, {
    baslik: 'Dosis de prueba con adrenalina y ECG', vb: [660, 384], vbDar: [366, 514], hareket: true, sure: 20, dongu: false,
    secenek: { id: 'y', ad: 'Punta', liste: [{ d: 'dis', ad: 'Extravascular' }, { d: 'ic', ad: 'Intravascular' }] },
    param: [{ id: 'kg', ad: 'Peso', min: 2, max: 40, adim: 1, deger: 8, birim: 'kg' }],
    ciz: (S, t, p) => {
      const ic = p.y === 'ic', sn = Math.min(60, t * 3), D = testDoz(p.kg), mw = S.dar ? 358 : 500;
      const et = (x) => ic ? yum(x, 5, 9) : 0, r0 = 1.5, r1 = 2.35;
      const faz = (x) => r0 * x + (ic ? (r1 - r0) * Math.max(0, x < 10 ? 0 : x < 13 ? (x - 10) ** 2 / 6 : x - 11.5) : 0);
      const ekg = (x) => { const h = ic && x > 10 ? r0 + (r1 - r0) * kes((x - 10) / 3, 0, 1) : r0, u = mod(faz(x), 1) / h, c = Math.min(1, (1 / h) / 0.58); return atim(u / c, { T: 0.22 + 0.5 * et(x), st: 0.24 * et(x) }); };
      let s = monitor('kl36b-tmon', 4, 4, mw, 160, trase(13, 126, mw - 18, 76, ekg, t, S.dar ? 3 : 4.2) + isik(S.t(24, 32, et(t) > 0.5 ? 'ST ↑  T ↑' : 'ECG', { c: 'b' })));
      /* süre halkası */
      const hx = S.dar ? 66 : 582, hy = S.dar ? 236 : 84, hr = 50, A = (v) => [hx + hr * Math.sin(v / 60 * TAU), hy - hr * Math.cos(v / 60 * TAU)], yay = (a, b, c, w, o) => { const u = A(a), z = A(Math.min(b, a + 59.99)); return b > a ? yol(`M${n1(u[0])} ${n1(u[1])}A${hr} ${hr} 0 ${b - a > 30 ? 1 : 0} 1 ${n1(z[0])} ${n1(z[1])}`, 'none', c, w, o) : ''; };
      s += yay(0, 60, 'line', 12, 1) + yay(30, 59.9, 'warn', 12, 0.45) + yay(0, sn, 'accent', 6, 1) + `<g class="kl36b-buyuk">${S.t(hx, hy + 4, String(Math.round(sn)), { a: 'middle', c: 'b' })}</g>` + S.t(hx, hy + 22, 's', { a: 'middle', c: 'k m' });
      /* doku: 380 x 190 */
      let d = dik(0, 0, 90, 190, V('bag')) + dik(90, 0, 18, 190, V('hueso'), V('kemikkenar'), 0, 1.2) + dik(108, 0, 182, 190, V('yag')) + dik(290, 0, 7, 190, V('dura')) + dik(297, 0, 90, 190, V('bos'));
      for (let i = 0; i < 11; i++) d += yol(`M0 ${i * 19}Q50 ${i * 19 + 7} 90 ${i * 19}`, 'none', V('kemikkenar'), 0.9, 0.35);
      for (let i = 0; i < 50; i++) d += elp(118 + (i % 8) * 23 + (Math.floor(i / 8) % 2) * 11, 14 + Math.floor(i / 8) * 29, 11, 13, 'none', V('kemikkenar'), 0.8, 0.35);
      [318, 338, 358].forEach((x, i) => { d += yol(`M${x} 0Q${x + 8} 90 ${x} 190`, 'none', V('sinirkenar'), 8) + yol(`M${x} 0Q${x + 8} 90 ${x} 190`, 'none', V('sinir'), 5.5); });
      const vy = [[222, -6], [214, 40], [232, 84], [246, 130], [228, 200]], vd = 'M222 -6C208 30 222 60 234 86C252 124 244 160 228 200';
      d += yol(vd, 'none', V('dura'), 46) + yol(vd, 'none', V('ven'), 41) + yol(vd, 'none', V('ven'), 26, 0.5, 'filter:brightness(1.25);') + S.akis(vy, t, { renk: V('ven'), n: 6, hiz: 0.22, r: 4, ters: true });
      const tx = ic ? 236 : 180, dz = Math.min(1, sn / 12);
      if (!ic) d += elp(tx - 4, 98, 10 + 26 * dz, 8 + 30 * dz, 'clin', 'none', 0, 0.45);
      d += `<g transform="translate(${tx} 96)">` + yol('M-300 -9H-28L-1 -14Q3 7 -28 9H-300Z', V('metal'), V('metalkenar'), 1.5) + yol('M-300 -4H-30L-24 -10L-5 -13Q-6 3 -28 4H-300Z', 'clin', V('metalkenar'), 0.8, 0.85) + '</g>';
      if (sn < 14) d += S.akis([[0, 96], [tx - 22, 96]], t, { renk: 'clin-soft', n: 6, hiz: 0.5, r: 3 });
      if (ic && sn < 14) d += S.akis([[232, 82], [214, 40], [222, -6]], t, { renk: 'clin', n: 7, hiz: 0.45, r: 4.6 });
      const gx = S.dar ? 4 : 4, gy = S.dar ? 312 : 180, gs = S.dar ? 0.942 : 1;
      s += gr(gx, gy, `<clipPath id="kl36b-tc"><rect width="380" height="170" rx="10"/></clipPath><g clip-path="url(#kl36b-tc)">${d}</g>` + dik(0, 0, 380, 170, 'none', 'ink', 10, 1.4) + etk(S, 150, 192, 'espacio epidural', [140, 150]) + etk(S, 250, 192, 'vena', [238, 152, -4]) + etk(S, 326, 192, 'LCR', [308, 156, -6]), gs);
      /* enjektör ve dozlar */
      const ex = S.dar ? 150 : 420, ey = S.dar ? 190 : 196, bw = S.dar ? 130 : 160, dol = D.mL / 3 * (bw - 14) * (1 - Math.min(1, sn / 14));
      const pis = ex + 4 + dol, kol = ex + bw + 12 + dol * 0.35;
      s += yol(`M${ex - 12} ${ey + 17}H${ex - 26}`, 'none', V('metalkenar'), 3) + dik(ex - 12, ey + 11, 13, 12, V('cam'), 'ink', 2, 1.3) + dik(pis + 6, ey + 13, kol - pis - 6, 8, V('govde'), 'ink', 1, 1.2) + dik(kol - 2, ey, 6, 34, V('govde'), 'ink', 2, 1.4) + dik(ex, ey, bw, 34, V('cam'), 'ink', 4, 1.6, 0.8) + dik(ex + 2, ey + 2, dol + 2, 30, 'clin', 'none', 2, 0, 0.75) + dik(pis, ey + 2, 8, 30, 'ink', 'ink', 2, 1) + dik(ex + bw - 2, ey - 8, 6, 50, V('cam'), 'ink', 2, 1.4);
      for (let k = 0; k <= 3; k++) s += yol(`M${n1(ex + 4 + k / 3 * (bw - 14))} ${ey}v11`, 'none', 'ink', 1.4) + S.t(ex + 4 + k / 3 * (bw - 14), ey + 51, String(k), { a: 'middle', c: 'k m' });
      const yy = ey + (S.dar ? 80 : 86);
      s += `<g class="kl36b-buyuk">${S.t(ex - 6, yy, tr(D.mL) + ' mL', { c: 'b', renk: 'clin' })}</g>` + S.t(ex + 66, yy - 1, p.kg > 30 ? '(máximo)' : '', { c: 'k', renk: 'crit' }) + S.t(ex - 6, yy + 22, p.kg > 30 ? 'adrenalina 0,5–1 µg/kg' : `adrenalina ${tr(D.a)}–${tr(D.b)} µg`, { c: 'k' });
      /* kan basıncı */
      const bp = ic ? et(t - 2.5) : 0;
      if (!S.dar) s += S.t(ex - 6, yy + 56, 'presión arterial', { c: 'k' }) + (bp ? S.ok([[ex + 92, yy + 60], [ex + 92, yy + 58 - 8 - 22 * bp]], { renk: bp > 0.4 ? 'crit' : 'muted', w: 4 }) : '');
      else s += gr(0, 0, S.t(ex + 138, yy, 'KB', { c: 'k' }) + (bp ? S.ok([[ex + 176, yy + 22], [ex + 176, yy + 2 - 24 * bp]], { renk: bp > 0.4 ? 'crit' : 'muted', w: 4 }) : ''));
      return s;
    },
    metin: (p, t) => {
      const D = testDoz(p.kg), iz = ` Si la adrenalina está contraindicada, isoprenalina ${tr(D.i1, 2)}–${tr(D.i2, 2)} µg.`;
      if (p.y === 'dis') return `<b>Extravascular.</b> El ECG no cambia; aun así, vigile durante 30–60 s.${iz}${k8(823)}`;
      return (t < 5.1 ? '<b>Intravascular, primeros segundos.</b> El trazado aún es normal; no aparte la vista del ECG.' : '<b>Interrumpa el procedimiento.</b> La elevación del ST o el aumento de la onda T sugieren inyección intravascular; después sube la presión arterial, a veces con taquicardia.') + k8(823);
    }
  });

  /* ================= 12. taburculuk kararı ================= */
  VIZ.kl36b_taburcu = (el) => SEKIL.adim(el, {
    baslik: 'Criterios de recuperación motora tras una inyección única',
    vb: [620, 348], vbDar: [370, 380], oto: false,
    adimlar: [
      { ad: 'Sin bloqueo', metin: `Si cumple los demás criterios de alta, el niño suele poder salir de la URPA en un plazo de 30 minutos.${k8(823)}` },
      { ad: 'Tranquilo, con su familia', metin: `Aunque esté acompañado por su familia, el niño tranquilo debe recuperar al menos en parte la función motora.${k8(823)}` },
      { ad: 'Inquieto', metin: `En el niño inquieto no basta la recuperación parcial. Para salir de la URPA debe recuperar por completo la función motora.${k8(823)}` }
    ],
    ortak: (S, i) => {
      const x = S.dar ? 96 : 158, z = S.w - x, w = S.dar ? 168 : 228;
      const r = S.dar ? 90 : 130, h = 55, y = 64, b = S.dar ? 212 : 194, son = S.h - 62;
      const karar = (cy, ad, aktif) =>
        yol(`M${x} ${cy-h}l${r} ${h}l-${r} ${h}l-${r} -${h}Z`, aktif ? 'basic-soft' : 'paper', aktif ? 'basic' : 'muted', 2) +
        S.t(x, cy - 4, ad, { a: 'middle', c: 'b' });
      const dal = (pts, tx, ty, ad, aktif) => {
        const renk = aktif ? 'clin' : 'muted';
        return S.ok(pts, { renk, w: aktif ? 3.5 : 1.6, kesik: !aktif }) +
          S.t(tx, ty, ad, { a: 'middle', c: 'b k', renk });
      };
      const hedef = (cx, cy, metin, n) => S.kutu(cx-w/2, cy-26, w, 52, {
        yazi: metin, dolgu: i === n ? 'clin-soft' : 'paper', renk: i === n ? 'clin' : 'line', w: i === n ? 3 : 1.5
      });
      const sag = (cy, ad, n) => dal([ [x+r, cy], [z, cy], [z, cy+15] ], (x+r+z)/2, cy-9, ad, i === n);
      return karar(y, ['¿Hay bloqueo', 'motor?'], true) +
        sag(y, 'No', 0) + hedef(z, y+43, ['En general', 'alta en 30 min'], 0) +
        dal([ [x, y+h], [x, b-h-2] ], x+28, (y+b)/2+5, 'Sí', i !== 0) +
        karar(b, ['¿Niño', 'inquieto?'], i !== 0) +
        sag(b, 'Sí', 2) + hedef(z, b+43, ['Esperar recuperación', 'completa'], 2) +
        dal([ [x, b+h], [x, son-2] ], x+32, (b+h+son)/2+5, 'No', i === 1) +
        hedef(x, son+26, ['Con su familia', 'al menos parcial'], 1);
    }
  });
})();
