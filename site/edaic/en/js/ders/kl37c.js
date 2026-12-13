/* Ders 37c: Pediatrik KPB: prime/hematokrit, α-stat/pH-stat, DHSA, organ koruma, MUF. Tarifler: docs/tasarim/kl37c.md
   Kalp kesitinde hastanın sağı resmin solundadır. "Şematik" büyüklüklere sayı yazılmaz. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const N = (v) => (Math.round(v * 10) / 10).toString();
  const tr = (v, d = 0) => v.toFixed(d);
  const RM = () => !!(window.VIZ_YARDIM && window.VIZ_YARDIM.RM);

  /* ---------- renk ve doku ---------- */
  const CRIT = 'var(--crit)', MAVI = 'var(--c-basic)', CLIN = 'var(--c-clin)', WARN = 'var(--warn)', ACC = 'var(--accent)', INK = 'var(--ink)', PAP = 'var(--paper)', MUT = 'var(--muted)', CHIP = 'var(--chip)', OK = 'var(--ok)';
  const kar = (a, y, b) => `color-mix(in srgb, ${a} ${Math.round(Math.max(0, Math.min(100, y)))}%, ${b})`;
  const ac = (c, y) => kar(c, y, PAP);
  const koyu = (c, y = 62) => kar(c, y, INK);
  const kan = (u) => kar(CRIT, u * 100, MAVI);
  const KAS = kar(CRIT, 34, CHIP), KASK = kar(CRIT, 42, MUT), DOKU = kar(CRIT, 12, CHIP);
  const PRIME = kar(MAVI, 17, PAP), UF = kar(WARN, 34, PAP);
  const yol = (d, o = {}) => `<path d="${d}" style="fill:${o.dolgu || 'none'};stroke:${o.renk || 'none'};stroke-width:${o.w || 2};stroke-linecap:${o.uc || 'round'};stroke-linejoin:round${o.op != null ? `;opacity:${Math.round(o.op * 100) / 100}` : ''}${o.kesik ? `;stroke-dasharray:${o.kesik}` : ''}"/>`;
  const dik = (x, y, w, h, r, dolgu, renk, sw = 2, op) => `<rect x="${N(x)}" y="${N(y)}" width="${N(Math.max(0, w))}" height="${N(Math.max(0, h))}" rx="${r}" style="fill:${dolgu || 'none'};stroke:${renk || 'none'};stroke-width:${sw}${op != null ? `;opacity:${op}` : ''}"/>`;
  const elips = (x, y, rx, ry, dolgu, renk, sw = 1.6, a = 0, op) => `<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(rx)}" ry="${N(ry)}"${a ? ` transform="rotate(${Math.round(a)} ${N(x)} ${N(y)})"` : ''} style="fill:${dolgu || 'none'};stroke:${renk || 'none'};stroke-width:${sw}${op != null ? `;opacity:${Math.round(op * 100) / 100}` : ''}"/>`;
  const g = (x, y, k, ic) => `<g transform="translate(${N(x)} ${N(y)}) scale(${Math.round(k * 1000) / 1000})">${ic}</g>`;
  const rasgele = (n, tohum) => { let s = tohum; return Array.from({ length: n }, () => [0, 0, 0].map(() => { s = (s * 16807) % 2147483647; return s / 2147483647; })); };

  const bellek = new Map();
  const egri = (P) => {
    const key = P.join(';'); if (bellek.has(key)) return bellek.get(key);
    const s = [];
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c;
      for (let k = 0; k < 8; k++) {
        const u = k / 8, h = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u);
        s.push([h(0), h(1)]);
      }
    }
    s.push(P[P.length - 1]);
    if (bellek.size > 500) bellek.clear();
    bellek.set(key, s); return s;
  };
  /* iki kenarlı, içi sıvı dolu boru */
  const boru = (S, P, w, c, o = {}) => {
    const d = S.d(o.duz ? P : egri(P));
    return yol(d, { renk: o.duvar || koyu(c), w: w + (o.et || 5), uc: 'butt' }) + yol(d, { renk: o.ici || ac(c, 84), w, uc: 'butt' })
      + (w > 6 ? `<g transform="translate(${N(-w * 0.18)} ${N(-w * 0.16)})">${yol(d, { renk: PAP, w: w * 0.17, uc: 'butt', op: 0.35 })}</g>` : '');
  };
  const hortum = (S, P, c, w = 9) => boru(S, P, w, c, { duz: 1, duvar: MUT, et: 4.5, ici: c });
  /* yönü gösteren ok uçları; f: birikimli evre */
  const akim = (S, P, f, o = {}) => {
    const p = o.duz ? P : egri(P), n = o.n || 4, r = o.r ?? 4; let s = '';
    if (r < 0.6) return '';
    for (let k = 0; k < n; k++) {
      const u = 0.03 + 0.94 * (((f + k / n) % 1 + 1) % 1);
      const a = S.boyunca(p, u), b = S.boyunca(p, Math.min(1, u + 0.015)), e = S.boyunca(p, Math.max(0, u - 0.015));
      const q = (Math.atan2(b[1] - e[1], b[0] - e[0]) * 180) / Math.PI;
      s += `<path d="M${N(-r * 0.7)} ${N(-r)}L${N(r * 0.6)} 0L${N(-r * 0.7)} ${N(r)}" transform="translate(${N(a[0])} ${N(a[1])}) rotate(${Math.round(q)})" style="fill:none;stroke:${o.renk || PAP};stroke-width:${N(r * 0.55)};stroke-linecap:round;stroke-linejoin:round"/>`;
    }
    return s;
  };
  /* bikonkav eritrosit */
  const disk = (x, y, r, a = 0, c = CRIT) => elips(x, y, r, r * 0.6, c, koyu(c, 70), 1, a) + elips(x, y, r * 0.46, r * 0.22, koyu(c, 74), null, 0, a, 0.7);
  /* yatay cam gösterge (0…1) */
  const gosterge = (S, x, y, w, v, c, ad, o = {}) => {
    const L = (w - 6) * Math.max(0.02, Math.min(1, v));
    return S.t(x, y, ad, { c: 'b k' }) + dik(x, y + 8, w, 15, 7.5, CHIP, MUT, 1.5) + dik(x + 3, y + 11, L, 9, Math.min(4.5, L / 2), c) + yol(`M${N(x + 8)} ${y + 12.5} H${N(x + w - 8)}`, { renk: PAP, w: 1.6, op: 0.45 })
      + (o.hedef != null ? yol(`M${N(x + 3 + (w - 6) * o.hedef)} ${y + 4} V${y + 27}`, { renk: INK, w: 2.4 }) : '');
  };
  const et = (S, x, y, tx, ty, yazi, o = {}) => yol(`M${N(x)} ${N(y)}L${N(tx)} ${N(ty)}`, { renk: INK, w: 1.2, op: 0.7 }) + elips(x, y, 2.6, 2.6, INK) + S.t(tx + (o.a === 'end' ? -5 : o.a === 'middle' ? 0 : 5), ty + (o.a === 'middle' ? (o.alt ? 15 : -5) : 5), yazi, { c: 'b k', a: o.a });

  /* ---------- cihaz parçaları ---------- */
  const pompa = (x, y, r, aci, c, yon = 1) => {
    const yay = `M${-r} 0 A${r} ${r} 0 0 0 ${r} 0`;
    return `<g transform="translate(${x} ${y}) scale(${yon} 1)">` + elips(0, 0, r + 7, r + 7, CHIP, MUT, 2.4) + yol(yay, { renk: koyu(c), w: 12, uc: 'butt' }) + yol(yay, { renk: c, w: 8, uc: 'butt' })
      + `<g transform="rotate(${Math.round(-aci % 360)})">${dik(-r + 4, -5, 2 * r - 8, 10, 5, MUT)}${elips(-r + 5, 0, 7, 7, PAP, INK, 2)}${elips(r - 5, 0, 7, 7, PAP, INK, 2)}</g>${elips(0, 0, 4.5, 4.5, INK)}</g>`;
  };
  const rezervuar = (x, y, w, h, v, c) => {
    const ys = y + h * (1 - 0.92 * Math.max(0.03, Math.min(1, v))), e = (yy) => (w * 0.14 * (yy - y)) / h;
    return yol(`M${x} ${y} H${x + w} L${N(x + w * 0.86)} ${y + h - 8} Q${N(x + w / 2)} ${y + h + 10} ${N(x + w * 0.14)} ${y + h - 8} Z`, { dolgu: CHIP, renk: MUT, w: 2.4 })
      + yol(`M${N(x + 3 + e(ys))} ${N(ys)} H${N(x + w - 3 - e(ys))} L${N(x + w * 0.86 - 3)} ${y + h - 9} Q${N(x + w / 2)} ${y + h + 6} ${N(x + w * 0.14 + 3)} ${y + h - 9} Z`, { dolgu: c })
      + dik(x - 4, y - 7, w + 8, 9, 4, MUT) + [0.25, 0.5, 0.75].map((k) => yol(`M${N(x + e(y + h * k) + 3)} ${N(y + h * k)} h${N(w * 0.16)}`, { renk: INK, w: 1.3, op: 0.6 })).join('');
  };
  const oksijenator = (x, y, w, h, c) => dik(x, y, w, h, 11, c, MUT, 2.6) + Array.from({ length: 7 }, (_, i) => yol(`M${N(x + w * (0.14 + i * 0.12))} ${y + 14} V${y + h - 14}`, { renk: PAP, w: 2.2, op: 0.75 })).join('') + dik(x - 3, y - 2, w + 6, 13, 5, MUT) + dik(x - 3, y + h - 11, w + 6, 13, 5, MUT);
  const torba = (x, y, w, h, v, c) => yol(`M${x + w / 2} ${y - 9} v9`, { renk: MUT, w: 3 }) + dik(x, y, w, h, 8, CHIP, MUT, 2) + dik(x + 3, y + 3 + (h - 6) * (1 - v), w - 6, (h - 6) * v, 6, c) + dik(x + w / 2 - 4, y + h, 8, 9, 2, MUT) + yol(`M${x + 8} ${y + 10} V${y + h - 12}`, { renk: PAP, w: 2, op: 0.5 });
  const sise = (x, y, w, h, v) => yol(`M${x + w * 0.3} ${y - 10} H${x + w * 0.7} V${y} Q${x + w} ${y + 4} ${x + w} ${y + 16} V${y + h - 6} Q${x + w} ${y + h} ${x + w - 6} ${y + h} H${x + 6} Q${x} ${y + h} ${x} ${y + h - 6} V${y + 16} Q${x} ${y + 4} ${x + w * 0.3} ${y} Z`, { dolgu: CHIP, renk: MUT, w: 2 }) + dik(x + 3, y + h - 3 - (h - 22) * v, w - 6, (h - 22) * v, 4, UF, koyu(WARN, 60), 0.8);
  const manometre = (x, y, r, v) => {
    const a = (-130 + 260 * v) * Math.PI / 180, p = (d, q) => [x + q * Math.sin(d), y - q * Math.cos(d)], yy = (a1, a2) => { const [x1, y1] = p(a1 * Math.PI / 180, r - 6), [x2, y2] = p(a2 * Math.PI / 180, r - 6); return `M${N(x1)} ${N(y1)} A${r - 6} ${r - 6} 0 0 1 ${N(x2)} ${N(y2)}`; }, u = p(a, r - 9);
    return elips(x, y, r, r, PAP, MUT, 3) + yol(yy(-130, -50), { renk: OK, w: 4, uc: 'butt' }) + yol(yy(-50, 50), { renk: OK, w: 4, uc: 'butt' }) + yol(yy(50, 130), { renk: CRIT, w: 4, uc: 'butt' }) + yol(`M${x} ${y} L${N(u[0])} ${N(u[1])}`, { renk: INK, w: 2.6 }) + elips(x, y, 3.4, 3.4, INK);
  };
  /* arteriyol enine kesiti: k = kasılma (0…1) */
  const arteriyol = (x, y, R, k, c) => {
    const ic = R * (0.84 - 0.56 * k); let s = elips(x, y, R, R, KAS, KASK, 2.2);
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, r = (R + ic) / 2; s += elips(x + r * Math.cos(a), y + r * Math.sin(a), R * 0.17, Math.max(1, (R - ic) * 0.2), KASK, null, 0, (a * 180) / Math.PI + 90, 0.75); }
    let d = ''; for (let i = 0; i <= 36; i++) { const a = (i * Math.PI) / 18, r = ic * (1 + (0.02 + 0.07 * k) * Math.cos(a * 9)); d += (i ? 'L' : 'M') + N(x + r * Math.cos(a)) + ' ' + N(y + r * Math.sin(a)); }
    return s + yol(d + 'Z', { dolgu: ac(c, 84), renk: koyu(c), w: 1.8 });
  };

  /* ---------- kalp: koronal kesit, 340 × 380 birim ---------- */
  const YK = {
    svc: [[56, -14], [56, 60], [60, 135]], ivc: [[20, 366], [20, 300], [21, 240], [48, 192]],
    pa: [[104, 230], [98, 190], [104, 158], [124, 137], [152, 116], [186, 94], [230, 88]],
    ao: [[206, 230], [210, 190], [204, 160], [184, 138], [150, 116], [128, 92], [122, 62], [138, 30], [175, 14]],
    ark: [[160, 19], [188, 12], [225, 13], [275, 30], [303, 70], [306, 120]], inen: [[306, 112], [306, 240], [306, 366]],
    karotis: [[188, 16], [187, -6], [190, -40]], inom: [[146, 28], [138, 6], [130, -22]]
  };
  const RVD = 'M64 216 L140 216 C146 250 152 290 168 322 C118 312 70 276 64 216 Z', LVD = 'M172 216 L254 216 C262 262 240 304 204 328 C180 304 170 262 172 216 Z';
  const RAD = 'M40 122 C22 140 20 190 42 205 L138 205 C142 180 142 145 138 128 C110 114 62 110 40 122 Z', LAD = 'M156 128 C151 146 151 180 156 205 L260 205 C280 190 280 142 262 126 C235 114 180 114 156 128 Z';
  const olc = (d, cx, cy, kx, ky) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => `${N(cx + (x - cx) * kx)} ${N(cy + (y - cy) * ky)}`);
  /* o: boy (ventrikül doluluğu, 1 olağan), b (kasılma 0…1), gergin (0…1), doluluk (damar dolgunluğu 0…1), beyin (beyin dalı genişliği) */
  function kalp(S, o) {
    const k = (o.boy || 1) * (1 - 0.07 * (o.b || 0)), dol = o.doluluk ?? 1, vw = 10 + 10 * dol, A = kan(1), V = kan(0);
    const rv = olc(RVD, 140, 216, k, 1 + (k - 1) * 0.5), lv = olc(LVD, 172, 216, k, 1 + (k - 1) * 0.5), kasR = o.gergin ? kar(WARN, 70 * o.gergin, KAS) : KAS;
    let s = boru(S, YK.ivc, vw, V) + boru(S, YK.inen, 22, A);
    s += yol(rv, { renk: KASK, w: 20, dolgu: KASK }) + yol(lv, { renk: KASK, w: 34, dolgu: KASK }) + yol(olc('M140 216 L172 216 L196 318 L168 318 Z', 156, 216, k, 1 + (k - 1) * 0.5), { renk: KASK, w: 10, dolgu: KASK });
    s += yol(rv, { renk: kasR, w: 16, dolgu: kasR }) + yol(lv, { renk: kasR, w: 30, dolgu: kasR }) + yol(olc('M140 216 L172 216 L196 314 L168 316 Z', 156, 216, k, 1 + (k - 1) * 0.5), { renk: kasR, w: 7, dolgu: kasR });
    s += yol(RAD, { renk: KASK, w: 9 }) + yol(LAD, { renk: KASK, w: 9 }) + yol('M147 124 L147 208', { renk: KAS, w: 17, uc: 'butt' }) + yol(RAD, { dolgu: ac(V, 80) }) + yol(LAD, { dolgu: ac(A, 80) }) + yol(rv, { dolgu: ac(V, 80) }) + yol(lv, { dolgu: ac(A, 80) });
    s += yol(`M${N(140 - 52 * k)} 262 l14 -8 M${N(140 - 34 * k)} 288 l12 -14`, { renk: KAS, w: 5 }) + yol(`M${N(172 + 64 * k)} 288 l-12 -16 M${N(172 + 14 * k)} 290 l8 -16`, { renk: KAS, w: 6 });
    const kap = (x1, x2, c) => yol(`M${x1} 198 H${x2} V222 H${x1} Z`, { dolgu: ac(c, 80) }) + yol(`M${x1 - 1} 209 q4 8 ${N((x2 - x1) * 0.34)} 14 M${x2 + 1} 209 q-4 8 ${N(-(x2 - x1) * 0.34)} 14`, { renk: INK, w: 2.4 });
    s += kap(82, 120, V) + kap(198, 236, A);
    s += boru(S, YK.inom, 11, A) + boru(S, YK.karotis, o.beyin || 11, A) + boru(S, [[226, 16], [230, -6], [234, -22]], 9, A) + boru(S, YK.ark, 23, A) + boru(S, YK.ao, 23, A) + boru(S, YK.pa, 22, V) + boru(S, YK.svc, vw, V);
    return s;
  }

  /* ikinci düğme takımı; yenilemek için etkin seçenek düğmesi tıklanır */
  const yenile = (el) => { const a = el.querySelector('[data-s][aria-pressed="true"]'); if (a) a.click(); };
  function ekGrup(el, ad, liste, fn) {
    const k = document.createElement('div'); k.className = 'seg'; k.setAttribute('role', 'group'); k.setAttribute('aria-label', ad);
    k.innerHTML = liste.map(([d, y, on]) => `<button type="button" data-x="${d}" aria-pressed="${!!on}">${y}</button>`).join('');
    el.querySelector('.sk-ust').appendChild(k);
    k.addEventListener('click', (e) => { const b = e.target.closest('[data-x]'); if (b) fn(b.dataset.x, b, k); });
    return k;
  }
  const tekSec = (k, b) => k.querySelectorAll('button').forEach((z) => z.setAttribute('aria-pressed', z === b));
  const sozcuk = (el, id, s) => { const o = el.querySelector(`[data-o="${id}"]`); if (o && o.textContent !== s) o.textContent = s; };
  /* birikimli zaman: kaydırıcı hızı değiştirince evre sıçramaz */
  const saat = () => { let son = 0; return (t) => { const d = t - son; son = t; return d > 0 && d < 0.5 ? d : 0; }; };

  /* ---------- 1. çalışma aralıkları ---------- */
  VIZ.kl37c_sinir = (el) => {
    const R = [
      { ad: 'Temperature (°C)', a: 10, b: 37, t: [10, 20, 30, 37], e: [25, 30], c: [15, 20], nk: 18, m: `Hypothermia is usually 15–20 °C in children and 25–30 °C in adults. The temperature shown for deep hypothermia is 18 °C ${K8('918–919')}.` },
      { ad: 'Prime / blood volume (%)', a: 0, b: 300, t: [0, 100, 200, 300], e: [25, 33], c: [150, 300], m: `In children the prime is 150–300% of blood volume; in adults 25–33% ${K8(918)}.` },
      { ad: 'Perfusion pressure (mm Hg)', a: 0, b: 90, t: [0, 30, 60, 90], e: [50, 80], c: [20, 50], m: `20–50 mm Hg in children, 50–80 mm Hg in adults. In children it can be as low as 20–30 mm Hg ${K8(918)}.` },
      { ad: 'Pump flow (mL/kg/min)', a: 0, b: 200, t: [0, 50, 100, 150, 200], e: [50, 65], c: [0, 200], nk: 0, m: `In children flow ranges from arrest (0) up to 200 mL/kg/min; in adults it is 50–65 mL/kg/min ${K8(918)}.` }
    ];
    let sec = 1;
    const simge = [
      (x, y) => dik(x - 5, y - 20, 10, 30, 5, PAP, MUT, 2) + elips(x, y + 13, 9, 9, CRIT, MUT, 2) + dik(x - 2, y - 6, 4, 16, 2, CRIT),
      (x, y) => torba(x - 13, y - 14, 26, 32, 0.55, CRIT),
      (x, y) => manometre(x, y, 19, 0.35),
      (x, y) => g(x, y, 0.62, pompa(0, 0, 24, 30, CRIT))
    ];
    const son = SEKIL.sahne(el, {
      baslik: 'Bypass ranges in adults and children', vb: [640, 388], vbDar: [360, 404],
      secenek: { id: 'h', ad: 'Patient', liste: [{ d: 'i', ad: 'Both' }, { d: 'c', ad: 'Child' }, { d: 'e', ad: 'Adult' }] },
      ciz: (S, t, p) => {
        const x0 = S.dar ? 46 : 84, W = S.w - x0 - (S.dar ? 16 : 24), adim = S.dar ? 97 : 93; let s = '';
        R.forEach((r, i) => {
          const on = i === sec, y = 32 + i * adim, h = on ? 38 : 30, X = (v) => x0 + ((v - r.a) / (r.b - r.a)) * W, yari = (h - 4) / 2;
          let q = `<rect x="0" y="${y - 24}" width="${S.w}" height="${adim - 4}" rx="10" style="fill:${on ? 'var(--accent-soft)' : 'transparent'};opacity:.55"/>` + g(S.dar ? 17 : 40, y + 18, S.dar ? 0.76 : 1, simge[i](0, 0)) + S.t(x0, y - 7, r.ad, { c: 'b k' });
          q += dik(x0 - 6, y, W + 12, h, h / 2, CHIP, MUT, 1.8) + r.t.map((v) => yol(`M${N(X(v))} ${y + h + 2} v6`, { renk: MUT, w: 1.5 }) + S.t(X(v), y + h + 21, String(v), { a: 'middle', c: 'k m' })).join('');
          const bant = (v, c, yy, hh, yz) => {
            const a = X(v[0]), b = X(v[1]), yt = `${v[0]}–${v[1]}`, ty = yy + hh / 2 + 5;
            const uz = (v[1] - r.a) / (r.b - r.a) > 0.8, bas = (v[0] - r.a) / (r.b - r.a) < 0.15;
            return dik(a, yy, b - a, hh, Math.min(hh / 2, (b - a) / 2), c) + yol(`M${N(a + 5)} ${N(yy + hh * 0.28)} H${N(b - 5)}`, { renk: PAP, w: 1.6, op: b - a > 16 ? 0.4 : 0 })
              + (uz && bas ? S.t((a + b) / 2, ty, yt, { a: 'middle', c: 'b k kl37c-ters' }).replace('class="sk-t', 'class="sk-t kl37c-ters') : S.t(uz ? a - 7 : b + 7, ty, yt, { a: uz ? 'end' : undefined, c: 'b k', renk: yz }));
          };
          const iki = p.h === 'i';
          if (p.h !== 'c') q += bant(r.e, MUT, y + 2, iki ? yari : h - 4, 'muted');
          if (p.h !== 'e') { q += bant(r.c, ACC, iki ? y + 2 + yari : y + 2, iki ? yari : h - 4, 'accent'); if (r.nk != null) q += elips(X(r.nk), iki ? y + 2 + yari * 1.5 : y + h / 2, 4.6, 4.6, PAP, INK, 2); }
          s += `<g data-r="${i}" role="button" tabindex="0" aria-label="${r.ad}" style="cursor:pointer">${q}</g>`;
        });
        return s;
      },
      metin: () => `<b>${R[sec].ad}.</b> ${R[sec].m} <span class="kl37c-lj"><i style="background:var(--accent)"></i>Child <i style="background:var(--muted)"></i>Adult</span>`
    });
    const sc = (e) => { const r = e.target.closest('[data-r]'); if (!r) return; sec = +r.dataset.r; yenile(el); };
    el.addEventListener('click', sc);
    el.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-r]')) { e.preventDefault(); sc(e); } });
    return son;
  };

  /* ---------- 2. kapiller yatak ---------- */
  VIZ.kl37c_kapiller = (el) => {
    const dk = saat(); let f = 0;
    const giris = [[-12, 150], [50, 150], [118, 150]], cikis = [[382, 150], [450, 150], [512, 150]];
    const KOL = [[[112, 146], [150, 96], [200, 44], [250, 48], [300, 40], [350, 98], [388, 146]], [[112, 150], [165, 118], [215, 116], [262, 126], [325, 112], [388, 150]], [[112, 152], [160, 184], [212, 190], [262, 178], [320, 190], [388, 152]], [[112, 156], [150, 210], [200, 258], [252, 252], [302, 262], [350, 206], [388, 156]]];
    const HUC = [[82, 72, 0], [160, 34, 0], [250, 14, 0], [342, 34, 0], [424, 74, 0], [196, 82, 1], [250, 84, 1], [306, 78, 1], [204, 152, 2], [256, 152, 2], [310, 150, 2], [196, 224, 3], [250, 216, 3], [306, 226, 3], [80, 230, 3], [160, 278, 3], [250, 290, 3], [344, 272, 3], [424, 226, 3]];
    return SEKIL.sahne(el, {
      baslik: 'Red cell flow in the capillary bed', vb: [640, 400], vbDar: [360, 400], hareket: true,
      secenek: { id: 'h', ad: 'Haematocrit', liste: [{ d: 'y', ad: 'High haematocrit' }, { d: 'o', ad: 'Medium' }, { d: 'd', ad: 'Low' }] },
      param: [{ id: 's', ad: 'Temperature', min: 18, max: 37, adim: 1, deger: 18, birim: '°C' }],
      ciz: (S, t, p) => {
        const so = (37 - p.s) / 19, q = 1 - 0.56 * so * { y: 1.6, o: 0.72, d: 0.4 }[p.h], n = { y: 8, o: 5, d: 2 }[p.h], O2 = { y: 0.95, o: 0.68, d: 0.3 }[p.h], dur = q < 0.4;
        f += dk(t) * 0.22 * q; if (RM()) f = 0.13;
        let s = `<defs><linearGradient id="kl37c-kap" gradientUnits="userSpaceOnUse" x1="110" y1="0" x2="390" y2="0"><stop offset="0" style="stop-color:${ac(CRIT, 48)}"/><stop offset="1" style="stop-color:${ac(MAVI, 52)}"/></linearGradient></defs>`;
        s += dik(0, 0, 500, 304, 14, DOKU);
        HUC.forEach(([x, y, k], i) => {
          const ac1 = dur && (k === 1 || k === 2) ? 1 : 0, w = 24 + (i % 3) * 3, h = 13 + (i % 2) * 3, c = ac1 ? kar(MUT, 34, PAP) : kar(CRIT, 26, PAP);
          s += yol(`M${x - w} ${y} C${x - w} ${y - h} ${x - 6} ${y - h - 3} ${x + 4} ${y - h} C${x + w} ${y - h + 2} ${x + w + 3} ${y + 4} ${x + w - 6} ${y + h - 2} C${x + 6} ${y + h + 3} ${x - w + 2} ${y + h} ${x - w} ${y} Z`, { dolgu: c, renk: ac1 ? MUT : KASK, w: 1.5 }) + elips(x, y, 7, 5, ac1 ? MUT : kar(CLIN, 60, MUT), null, 0, 0, 0.75);
        });
        const D = (P) => S.d(egri(P)), w = 17;
        s += yol(D(giris), { renk: koyu(CRIT), w: 41, uc: 'butt' }) + yol(D(cikis), { renk: koyu(MAVI), w: 49, uc: 'butt' }) + KOL.map((P) => yol(D(P), { renk: KASK, w: w + 6, uc: 'butt' })).join('');
        s += yol(D(giris), { renk: ac(CRIT, 48), w: 35, uc: 'butt' }) + yol(D(cikis), { renk: ac(MAVI, 52), w: 43, uc: 'butt' }) + KOL.map((P) => yol(D(P), { renk: 'url(#kl37c-kap)', w, uc: 'butt' })).join('');
        KOL.forEach((P, i) => {
          const E = egri(P), kapali = dur && i === 1, m = kapali ? 17 : n;
          for (let k = 0; k < m; k++) {
            const u = kapali ? 0.22 + k * 0.034 : 0.04 + 0.92 * ((f * (1 + i * 0.09) + k / m + i * 0.13) % 1), a = S.boyunca(E, u), b = S.boyunca(E, Math.min(1, u + 0.01));
            const yn = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
            s += kapali ? disk(a[0], a[1], 8, yn + 90, kan(0.35)) : disk(a[0], a[1], 7.6, yn + 14 * Math.sin(k * 2 + i), kan(1 - 0.85 * u));
          }
        });
        [[giris, 1], [cikis, 0.05]].forEach(([P, u]) => { for (let k = 0; k < n + 3; k++) { const a = S.boyunca(P, ((f * 0.8 + k / (n + 3)) % 1)); s += disk(a[0], a[1] + [-9, 8, 0][k % 3], 7.6, k * 40, kan(u)); } });
        const K = S.dar ? 0.72 : 0.96, ox = S.dar ? 0 : 80; let z = g(ox, 4, K, s);
        z += S.t(ox + 8 * K, 4 + 122 * K, 'Arteriole', { c: 'b k' }) + S.t(ox + 494 * K, 4 + 118 * K, 'Venule', { c: 'b k', a: 'end' });
        if (dur) z += et(S, ox + 250 * K, 4 + 122 * K, ox + 272 * K, S.dar ? 246 : 320, 'Obstructed capillary', { a: 'middle', alt: 1 });
        const gy = S.dar ? 290 : 356;
        return z + (S.dar ? gosterge(S, 14, gy, 332, q, ACC, 'Microcirculatory flow') + gosterge(S, 14, gy + 52, 332, O2, CRIT, 'O₂-carrying capacity') : gosterge(S, 80, gy, 224, q, ACC, 'Microcirculatory flow') + gosterge(S, 336, gy, 224, O2, CRIT, 'O₂-carrying capacity'));
      },
      metin: (p) => p.h === 'd' ? `<b>Very dilute blood.</b> Flow is good, but O₂-carrying capacity has fallen; perfusion pressure falls too ${K8(919)}.`
        : p.s > 28 || (p.h === 'y' && 1 - 0.56 * (37 - p.s) / 19 * 1.6 >= 0.4) ? `<b>${p.s} °C.</b> In the diagram the capillaries are open. Cool the blood and watch the effect of viscosity ${K8(919)}.`
          : p.h === 'y' ? `<b>Cold, thick blood.</b> With non-pulsatile flow, small vessels may become obstructed and tissue perfusion may fall ${K8(919)}.` : `<b>Cold, but diluted.</b> Dilution lowers viscosity and flow returns ${K8(919)}.`
    });
  };

  /* ---------- 3. düşük hacimli devre (resim) ---------- */
  VIZ.kl37c_devre = (el) => SEKIL.cizim(el, {
    baslik: 'Low-volume paediatric CPB circuit',
    giris: `In a low-volume circuit the prime does not exceed the blood volume of a small neonate ${K8(918)}. Tap a number or a name.`,
    gorunumler: [{ ad: 'Circuit', resim: '../img/klinik/37c-devre.webp', en: 1024, boy: 683, noktalar: [
      { x: 92, y: 150, ad: 'Venous line', metin: `Drainage rate is determined by the height difference between patient and oxygenator, and by cannula and line diameter ${K8(921)}.` },
      { x: 143, y: 433, ad: 'Venous reservoir', metin: `Its level falls if excess ultrafiltrate is removed ${K8(925)}. In some cases drainage is assisted by vacuum ${K8(921)}.` },
      { x: 541, y: 364, ad: 'Arterial roller pump', metin: `In the neonate it is started first; the venous clamp is released afterwards ${K8(921)}.` },
      { x: 808, y: 372, ad: 'Small-volume oxygenator', metin: `A small oxygenator reduces the prime volume ${K8(918)}. Inhalational anaesthetic can be given from a vaporiser attached to it ${K8(924)}.` },
      { x: 944, y: 230, ad: 'Short, narrow-bore arterial line', metin: `Smaller tubing, less prime ${K8(918)}. High line pressure suggests malposition or kinking of the arterial cannula ${K8(921)}.` },
      { x: 304, y: 387, ad: 'Ultrafilter', metin: `It is connected to the venous line or to the reservoir ${K8(925)}.` },
      { x: 255, y: 88, ad: 'Cardiotomy suction line', metin: `It can also be used to decompress a distended ventricle ${K8(921)}.` }
    ] }]
  });

  /* ---------- 4. hematokrit hesabı ---------- */
  const silindir = (x, w, yb, H, kat) => {
    const ry = w * 0.1; let s = '', y = yb;
    s += yol(`M${x} ${N(yb - H - 12)} V${yb} A${w / 2} ${N(ry)} 0 0 0 ${x + w} ${yb} V${N(yb - H - 12)}`, { dolgu: CHIP, renk: 'none' });
    kat.forEach(([h, c]) => { if (h < 0.4) return; const u = y - h; s += yol(`M${x + 1} ${N(u)} V${N(y)} A${w / 2 - 1} ${N(ry)} 0 0 0 ${x + w - 1} ${N(y)} V${N(u)} Z`, { dolgu: c }) + elips(x + w / 2, u, w / 2 - 1, ry, ac(c, 82), koyu(c, 80), 0.8); y = u; });
    return s + yol(`M${x} ${N(yb - H - 12)} V${yb} A${w / 2} ${N(ry)} 0 0 0 ${x + w} ${yb} V${N(yb - H - 12)}`, { renk: MUT, w: 2.4 }) + elips(x + w / 2, yb - H - 12, w / 2, ry, null, MUT, 2) + yol(`M${x + w * 0.16} ${N(yb - H)} V${yb - 8}`, { renk: PAP, w: 3, op: 0.35 });
  };
  const hesap = (p) => { const bv = p.kg * p.ml, top = bv + p.pr; return { bv, top, son: (bv * p.h) / top, ek: Math.max(0, (top * p.i) / 100 - (bv * p.h) / 100) }; };
  VIZ.kl37c_hct = (el) => SEKIL.sahne(el, {
    baslik: 'Haematocrit after priming and red cells to add', vb: [640, 330], vbDar: [360, 340],
    secenek: { id: 'g', ad: 'View', liste: [{ d: 's', ad: 'Volumes' }, { d: 'e', ad: 'Prime–haematocrit curve' }] },
    param: [{ id: 'kg', ad: 'Weight', min: 2, max: 50, adim: 1, deger: 4, birim: 'kg' }, { id: 'ml', ad: 'Blood volume', min: 65, max: 90, adim: 1, deger: 80, birim: 'mL/kg' }, { id: 'pr', ad: 'Prime volume', min: 150, max: 1500, adim: 10, deger: 320, birim: 'mL' }, { id: 'h', ad: 'Patient\'s haematocrit', min: 25, max: 60, adim: 1, deger: 40, birim: '%' }, { id: 'i', ad: 'Desired haematocrit', min: 20, max: 40, adim: 1, deger: 30, birim: '%' }],
    ciz: (S, t, p) => {
      const r = hesap(p), sigmaz = r.ek > p.pr, D = S.dar, PL = kar(WARN, 26, PAP); let s = '';
      if (sigmaz) r.ek = 0; // Sabit prime hacminde olanaksız eklemeyi çizme.
      if (p.g === 'e') {
        const L = D ? 48 : 66, T = 20, W = S.w - L - 20, H = S.h - T - 56, X = (v) => L + (v / 1500) * W, Y = (v) => T + H * (1 - v / 60);
        s += dik(L, Y(30), W, Y(25) - Y(30), 0, 'var(--ok-soft)') + S.t(L + W - 6, Y(27.5) + 5, 'target 25–30%', { a: 'end', c: 'k', renk: 'ok' });
        [0, 20, 40, 60].forEach((v) => { s += `<line x1="${L}" x2="${L + W}" y1="${N(Y(v))}" y2="${N(Y(v))}" class="sk-izgara"/>` + S.t(L - 8, Y(v) + 5, v + '\x25', { a: 'end', c: 'k m' }); });
        [0, 500, 1000, 1500].forEach((v) => { s += S.t(X(v), T + H + 18, String(v), { a: v === 1500 ? 'end' : 'middle', c: 'k m' }); });
        s += `<path d="M${L} ${T}V${T + H}H${L + W}" class="sk-eksen"/>` + S.t(L + W / 2, S.h - 10, 'Bloodless prime volume (mL)', { a: 'middle', c: 'k' });
        s += S.cizgi(Array.from({ length: 101 }, (_, k) => [X(k * 15), Y((r.bv * p.h) / (r.bv + k * 15))]), { renk: 'crit', w: 3.4 });
        s += S.cizgi([[X(p.pr), T + H], [X(p.pr), Y(r.son)]], { renk: 'muted', w: 1.6, kesik: true });
        if (r.ek > 0) s += S.ok([[X(p.pr), Y(r.son)], [X(p.pr), Y(p.i)]], { renk: 'clin', w: 3.4 }) + S.t(X(p.pr) + (p.pr > 750 ? -6 : 6), Y(p.i) - 7, `+${tr(r.ek, 1)} mL red cells`, { c: 'b k', renk: 'clin', a: p.pr > 750 ? 'end' : undefined });
        return s + elips(X(p.pr), Y(r.son), 7, 7, CRIT, PAP, 2.4) + S.t(X(p.pr) + (p.pr > 1200 ? -10 : 11), Y(r.son) + 20, tr(r.son, 1) + '\x25', { c: 'b', renk: 'crit', a: p.pr > 1200 ? 'end' : undefined });
      }
      const yb = D ? 282 : 272, H = 212, o = H / r.top, w = D ? 50 : 84, x1 = D ? 8 : 34, x2 = D ? 74 : 160, x3 = D ? 154 : 316, w3 = D ? 64 : 106;
      s += silindir(x1, w, yb, H, [[r.bv * o * p.h / 100, CRIT], [r.bv * o * (1 - p.h / 100), PL]]) + silindir(x2, w, yb, H, [[p.pr * o, PRIME]]);
      s += silindir(x3, w3, yb, H, [[H * r.son / 100, CRIT], [r.ek * o, CLIN], [H * (1 - r.son / 100) - r.ek * o, kar(PL, (100 * r.bv) / r.top, PRIME)]]);
      s += S.t((x1 + w + x2) / 2, yb - 96, '+', { a: 'middle', c: 'b' }) + S.ok([[x2 + w + (D ? 5 : 16), yb - 100], [x3 - (D ? 5 : 16), yb - 100]], { renk: 'ink', w: 2.6 });
      const al = (x, w0, a, v) => S.t(x + w0 / 2, yb + 26, [a, v], { a: 'middle', c: 'b k', lh: 16 });
      s += al(x1, w, 'Patient', `${tr(r.bv)} mL`) + al(x2, w, 'Prime', `${tr(p.pr)} mL`) + al(x3, w3, 'On bypass', `${tr(r.top)} mL`);
      const xc = x3 + w3 + (D ? 8 : 14), Y = (v) => yb - (H * v) / 100;
      s += dik(xc, Y(30), 13, Y(25) - Y(30), 2, OK) + yol(`M${xc} ${Y(0)} V${N(Y(60))}`, { renk: INK, w: 1.8 }) + [0, 10, 20, 30, 40, 50, 60].map((v) => yol(`M${xc} ${N(Y(v))} h${v % 20 ? 5 : 9}`, { renk: INK, w: 1.5 })).join('');
      const iy = Y(p.i), fark = iy - Y(r.son), sy = Y(r.son) + (Math.abs(fark) < 20 ? (fark <= 0 ? (20 + fark) / 2 : -(20 - fark) / 2) : 0), iyy = iy - (Math.abs(fark) < 20 ? (fark <= 0 ? (20 + fark) / 2 : -(20 - fark) / 2) : 0), lx = xc + (D ? 18 : 34);
      s += yol(`M${xc + 13} ${N(Y(r.son))} L${lx} ${N(sy)}`, { renk: CRIT, w: 2.2 }) + S.t(lx + 4, sy + 5, `${tr(r.son, 1)}% ${D ? 'bloodless' : 'with bloodless prime'}`, { c: 'b k', renk: 'crit' }) + yol(`M${xc + 13} ${N(iy)} L${lx} ${N(iyy)}`, { renk: CLIN, w: 2.2 }) + S.t(lx + 4, iyy + 5, `${p.i}% target`, { c: 'b k', renk: 'clin' });
      return s + S.t(lx + (D ? -8 : 4), D ? 50 : 62, sigmaz ? ['Target', 'does not fit'] : r.ek > 0 ? [`+${tr(r.ek, 1)} mL`, 'red cells'] : ['0 mL', 'red cells'], { c: 'b', renk: 'clin', lh: 20 });
    },
    metin: (p) => {
      const r = hesap(p), son = r.son; let m = `<b>With bloodless prime, ${tr(r.son, 1)}%.</b> ${tr(r.bv)} × ${p.h} / ${tr(r.top)} ${K8(920)}. `;
      if (r.ek > p.pr) return m + `<b>This volume is insufficient to reach the target.</b> The pure red cells required (${tr(r.ek, 1)} mL) exceed the total prime volume ${K8(920)}.`;
      m += r.ek > 0 ? `For ${p.i}%, <b>${tr(r.ek, 1)} mL of pure red cells</b> are required ${K8(920)}. ` : `The ${p.i}% threshold is already met, so <b>no red cells are needed</b> ${K8(920)}. `;
      if (son < 20) m += `Without adding red cells to the prime, the recommended minimum of 20–25% cannot be maintained ${K8(919)}.`;
      else if (son >= 25 && son <= 30) m += `The result is within the 25–30% target range ${K8(920)}.`;
      return m;
    }
  });

  /* ---------- 5. α-stat / pH-stat ---------- */
  const BEYIN = 'M20 112 C6 84 18 46 56 28 C98 4 176 0 222 28 C260 48 276 92 258 122 C250 136 232 138 214 136 C190 150 150 152 126 142 C104 160 62 158 46 142 C32 138 24 126 20 112 Z';
  const SULKUS = 'M48 124 C84 116 118 108 168 88 M146 6 C150 30 130 46 132 70 C133 84 124 90 122 98 M112 8 C116 30 100 44 102 64 C104 78 96 84 94 94 M78 20 C84 36 70 50 74 68 M50 40 C62 50 56 62 64 74 M28 72 C44 72 50 84 46 98 M180 12 C176 30 190 44 182 62 C178 72 184 80 192 84 M214 28 C206 44 216 58 210 74 M240 52 C226 60 236 80 222 96 M258 92 C240 94 232 108 214 112 M62 140 C92 132 130 126 178 110 M128 140 C150 134 176 130 200 122';
  const BEYINDAMAR = ['M118 168 C112 146 106 128 112 112 C118 98 112 84 106 60 C104 46 110 34 106 20', 'M112 112 C136 100 152 92 160 72 C166 54 158 40 164 20', 'M112 112 C148 108 182 104 204 84 C216 70 222 60 226 44', 'M112 114 C92 108 70 100 56 82 C46 70 44 58 46 48', 'M116 124 C140 130 170 124 190 130 C212 130 226 118 240 112'];
  VIZ.kl37c_gaz = (el) => {
    let has = 'b', f = 0, g1 = 0.25, so = 0; const dk = saat(); let sonT = 0;
    const son = SEKIL.sahne(el, {
      baslik: 'CO₂ addition, cerebral vessel and cooling', vb: [640, 420], vbDar: [360, 438], hareket: true, sure: 14,
      secenek: { id: 'g', ad: 'Gas management', liste: [{ d: 'a', ad: 'α-stat' }, { d: 'p', ad: 'pH-stat' }] },
      ciz: (S, t, p) => {
        const ph = p.g === 'p', D = S.dar, d = dk(t); if (t < sonT) so = 0; sonT = t;
        g1 += ((ph ? 1 : 0.25) - g1) * (RM() ? 1 : Math.min(1, d * 1.6)); so = RM() ? 0.75 : 1 - Math.exp(-t * 0.12); f += d * (0.1 + 0.16 * g1);
        const k = D ? 0.76 : 1, O = (x, y) => [x * k, y * k], bx = D ? 98 : 262, by = D ? 12 : 22, bk = D ? 0.93 : 1.22; let s = '';
        // gaz karıştırıcı: iki akış ölçer
        const rot = (x, v, c) => dik(x, 34, 22, 92, 7, CHIP, MUT, 2) + yol(`M${x + 8} 118 L${x + 6} 44 M${x + 14} 118 L${x + 16} 44`, { renk: MUT, w: 1.4 }) + yol(`M${x + 5} ${N(114 - 62 * v)} h12 l-3 8 h-6 Z`, { dolgu: c, renk: koyu(c), w: 1.2 }) + elips(x + 11, 138, 8, 8, c, MUT, 2) + yol(`M${x + 11} 138 L${N(x + 11 + 7 * Math.sin(v * 4))} ${N(138 - 7 * Math.cos(v * 4))}`, { renk: PAP, w: 2 });
        const cv = (g1 - 0.25) / 0.75;
        let z = rot(22, 0.72, OK) + rot(66, cv * 0.5, WARN) + hortum(S, [[33, 146], [33, 166], [55, 166], [55, 190]], ac(OK, 55), 6) + hortum(S, [[77, 146], [77, 166], [55, 166]], cv > 0.05 ? ac(WARN, 60) : CHIP, 6);
        if (cv > 0.05) z += [0, 1, 2].map((i) => { const q = S.boyunca([[77, 148], [77, 166], [55, 166], [55, 188]], (t * 0.5 + i / 3) % 1); return elips(q[0], q[1], 2.6, 2.6, koyu(WARN, 75)); }).join('');
        z += oksijenator(24, 190, 62, 122, kan(0.75)); s += g(0, 0, k, z);
        // arter hattı: bebekte düz, erişkinde plaklı aort
        const ha = has === 'b' ? (D ? 11 : 15) : (D ? 18 : 25), bas = O(55, 312), uc = [bx + 118 * bk, by + 166 * bk], AH = [bas, [bas[0] + 6 * k, bas[1] + (D ? 20 : 34)], [D ? 110 : 190, bas[1] + (D ? 30 : 46)], [uc[0] - (D ? 30 : 46), bas[1] + (D ? 14 : 22)], [uc[0] - 2, uc[1] + (D ? 46 : 60)], uc];
        // beyin
        const bc = kar(kar(CRIT, 36, PAP), 100 * (1 - so), kar(MAVI, 44, PAP)); let b = yol('M160 140 C164 168 170 182 168 202 L192 202 C196 178 196 160 190 140 Z', { dolgu: bc, renk: KASK, w: 2 });
        b += elips(222, 148, 40, 25, bc, KASK, 2, -8) + [0, 1, 2, 3].map((i) => yol(`M${186 + i * 2} ${142 + i * 7} C${206 + i * 2} ${134 + i * 7} ${236 - i} ${132 + i * 7} ${258 - i * 4} ${140 + i * 5}`, { renk: KASK, w: 1.2, op: 0.7 })).join('') + yol(BEYIN, { dolgu: bc, renk: KASK, w: 2.6 }) + yol(SULKUS, { renk: kar(KASK, 80, INK), w: 2, op: 0.6 });
        s += boru(S, AH, ha, CRIT) ;
        b += BEYINDAMAR.map((y, i) => yol(y, { renk: koyu(CRIT), w: (i ? 2.6 : 4) + 3.6 * g1, op: 0.9 }) + yol(y, { renk: ac(CRIT, 86), w: (i ? 1 : 2.2) + 3.4 * g1 })).join('');
        s += g(bx, by, bk, b);
        s += akim(S, AH, f, { n: 5, r: 2.2 + 2.6 * g1 });
        if (has === 'e') {
          const E = egri(AH); [0.3, 0.42, 0.55, 0.66].forEach((u, i) => { const q = S.boyunca(E, u), q2 = S.boyunca(E, u + 0.01), a = (Math.atan2(q2[1] - q[1], q2[0] - q[0]) * 180) / Math.PI; s += `<g transform="translate(${N(q[0])} ${N(q[1])}) rotate(${Math.round(a)}) scale(1 ${i % 2 ? -1 : 1})">${yol(`M-17 ${N(ha / 2)} C-10 ${N(ha * 0.08)} 6 ${N(ha * 0.02)} 17 ${N(ha / 2)} Z`, { dolgu: kar(WARN, 60, PAP), renk: koyu(WARN, 70), w: 1.4 })}</g>`; });
          const n = ph ? 7 : 3; for (let i = 0; i < n; i++) { const u = (f * 1.1 + i / n) % 1; let q; if (u < 0.6) q = S.boyunca(E, 0.4 + u); else { const yy = [[112, 112], [[106, 40], [160, 60], [212, 74], [56, 82]][i % 4]], z1 = S.boyunca(yy, (u - 0.6) / 0.4); q = [bx + z1[0] * bk, by + z1[1] * bk]; } s += dik(q[0] - 3.5, q[1] - 3.5, 7, 7, 2, WARN, INK, 1.3); }
        }
        // büyütülmüş kortikal arteriyol
        const ax = D ? 306 : 560, ay = D ? 262 : 322, R = D ? 38 : 50, kk = [bx + 222 * bk, by + 60 * bk];
        s += yol(`M${N(kk[0])} ${N(kk[1])} L${N(ax - R * 0.72)} ${N(ay - R * 0.72)} M${N(kk[0] + 6)} ${N(kk[1])} L${N(ax + R * 0.6)} ${N(ay - R * 0.82)}`, { renk: INK, w: 1.2, op: 0.5, kesik: '4 3' }) + elips(kk[0] + 3, kk[1], 8, 8, null, INK, 1.8) + arteriyol(ax, ay, R, 0.95 - 0.9 * g1, CRIT);
        s += S.t(D ? 354 : ax, ay + R + 17, 'Cortical arteriole', { a: D ? 'end' : 'middle', c: 'b k' });
        s += S.t(33 * k, 22 * k + (D ? 2 : 4), 'O₂', { a: 'middle', c: 'b k' }) + S.t(77 * k, 22 * k + (D ? 2 : 4), 'CO₂', { a: 'middle', c: 'b k', renk: ph ? 'warn' : 'muted' }) + S.t(D ? 72 : 98, D ? 196 : 258, 'Oxygenator', { c: 'b k' });
        if (has === 'e') s += S.t(D ? 108 : 196, D ? 298 : 398, 'Atheromatous plaque', { a: 'middle', c: 'b k' });
        const gy = D ? 340 : 0;
        return s + (D ? gosterge(S, 12, gy, 336, g1 * 0.9, CRIT, 'Cerebral blood flow') + gosterge(S, 12, gy + 48, 336, 1 - 0.85 * so, WARN, 'Brain temperature') : gosterge(S, 124, 60, 124, g1 * 0.9, CRIT, 'Cerebral blood flow') + gosterge(S, 124, 118, 124, 1 - 0.85 * so, WARN, 'Brain temperature'));
      },
      metin: (p) => has === 'e' ? `<b>Adult, ${p.g === 'p' ? 'pH-stat' : 'α-stat'}.</b> ${p.g === 'p' ? 'Increased flow may carry more microemboli to the brain. ' : 'Lower flow may carry fewer emboli. '}Microemboli are considered the main risk in adults ${K8('919–920')}.`
        : p.g === 'p' ? `<b>Infant, pH-stat.</b> CO₂ is added and CBF rises; cerebral oxygenation may improve. At 2 and 4 years the difference was unclear ${K8(920)}.` : `<b>Infant, α-stat.</b> No CO₂ is added and CBF is lower ${K8(920)}.`
    });
    ekGrup(el, 'Patient', [['b', 'Infant', 1], ['e', 'Adult with atherosclerosis']], (d, b, k) => { has = d; tekSec(k, b); yenile(el); });
    return son;
  };

  /* ---------- 6. kanül yerleri (resim) ---------- */
  VIZ.kl37c_kanul = (el) => SEKIL.cizim(el, {
    baslik: 'Bicaval and aortic cannulation in the neonatal heart',
    giris: `Cannulae easily obstruct the pliable neonatal vessels ${K8(920)}. Tap a number or a name.`,
    gorunumler: [{ ad: 'Front view', resim: '../img/klinik/37c-kanul.webp', en: 1024, boy: 1024, noktalar: [
      { x: 264, y: 365, ad: 'SVC cannula', metin: `SVC obstruction causes cerebral oedema, reduced CBF and inadequate cooling of the brain ${K8(920)}.` },
      { x: 255, y: 820, ad: 'IVC cannula', metin: `IVC obstruction causes ascites and low perfusion of the mesentery, kidneys and liver ${K8(920)}.` },
      { x: 546, y: 218, ad: 'Tip of the aortic cannula', metin: `The direction of the tip may divert flow downwards or steal it from the brain by the Venturi effect ${K8(921)}.` },
      { x: 546, y: 98, ad: 'Innominate artery', metin: `If the cannula slips in here, blood goes to the right side of the brain; a large flow difference arises between the hemispheres ${K8(921)}.` },
      { x: 739, y: 311, ad: 'Ductus arteriosus', metin: `A large PDA shunts systemic blood to the lungs; it is controlled immediately before or after starting bypass ${K8(921)}.` },
      { x: 648, y: 493, ad: 'Main pulmonary artery', metin: `In aortic atresia or interrupted aortic arch the arterial cannula may be placed here ${K8(921)}.` },
      { x: 272, y: 577, ad: 'Right atrium', metin: `Bicaval cannulation reduces the blood returning here and improves intracardiac visibility ${K8(919)}.` },
      { x: 259, y: 96, ad: 'Internal jugular catheter', metin: `SVC pressure is monitored from here ${K8('920–921')}.` }
    ] }]
  });

  /* ---------- 7. baypasa giriş ---------- */
  VIZ.kl37c_basla = (el) => {
    let D0, sonT = 0, durum = 'n', dugme = null; const dk = saat();
    const sifir = () => { D0 = { pompa: false, klemp: false, po: 0, hac: 0.66, rez: 0.4, boy: 1, hiz: 1, basinc: 0.12, fa: 0, fv: 0, fk: 0, aci: 0, alarm: false, ters: false, sure: 0 }; };
    const adim = (d) => {
      const s = D0, yan = durum === 'a', buk = durum === 'v'; s.sure += s.pompa ? d : 0;
      if (yan && s.pompa && s.basinc > 0.9) { s.pompa = false; s.alarm = true; }
      const hedef = s.pompa ? (s.klemp ? (buk ? 0.45 : 1) : 0.4) : 0; s.po += (hedef - s.po) * Math.min(1, d * 1.2);
      s.basinc += ((yan && s.pompa ? 1.05 : yan && s.alarm ? 0.78 : 0.12 + 0.3 * s.po) - s.basinc) * Math.min(1, d * 1.1);
      const qa = yan ? 0 : s.po * Math.min(1, Math.max(0, s.rez - 0.04) * 12), qv = (s.klemp ? (buk ? 0.22 : 1) : 0) * Math.min(1, s.hac / 0.62);
      let dh = (qa - qv) * 0.11 * d; dh = Math.max(dh, -(1 - s.rez), 0.06 - s.hac); dh = Math.min(dh, s.rez - 0.04); s.hac += dh; s.rez -= dh;
      const bosal = s.klemp && qv > 0.5; s.boy += ((buk && s.pompa && s.klemp ? 1.17 : bosal ? (s.po > 0.5 ? 0.76 : 0.6) : 1) - s.boy) * Math.min(1, d * 0.7);
      s.hiz = Math.max(0, s.hiz - (s.po > 0.6 && s.klemp && !yan && !buk ? d * 0.16 : 0)); s.ters = s.klemp && s.hac < 0.5 && qa < 0.5 * qv + 0.1;
      s.fk += d * 6.4 * s.hiz; s.fa += d * 0.2 * qa; s.fv += d * 0.3 * qv; s.aci += d * 190 * s.po; s.qa = qa; s.qv = qv;
    };
    sifir();
    const esle = () => { if (dugme) dugme.querySelectorAll('button').forEach((b) => { const on = b.dataset.x === 'p' ? D0.pompa : D0.klemp; b.setAttribute('aria-pressed', on); b.textContent = b.dataset.x === 'p' ? (on ? 'Stop the arterial pump' : 'Start the arterial pump') : (on ? 'Close the venous clamp' : 'Open the venous clamp'); }); };
    const son = SEKIL.sahne(el, {
      baslik: 'Sequence for initiating bypass in neonates', vb: [640, 446], vbDar: [360, 330], hareket: true,
      secenek: { id: 'd', ad: 'Situation', liste: [{ d: 'n', ad: 'Cannulae in place' }, { d: 'a', ad: 'Aortic cannula malpositioned' }, { d: 'v', ad: 'Venous cannula kinked' }] },
      ciz: (S, t, p) => {
        if (p.d !== durum || t < sonT) { durum = p.d; if (!RM() || !D0.elle) sifir(); D0.elle = false; esle(); } sonT = t;
        const oncePompa = D0.pompa; adim(dk(t)); if (oncePompa !== D0.pompa) esle();
        const s0 = D0, D = S.dar, k = D ? 0.57 : 1, A = kan(1), V = kan(0), HX = (x, y) => [345 + 0.78 * x, 78 + 0.78 * y]; let s = '';
        const VH = durum === 'v' ? [[396, 205], [364, 205], [352, 184], [342, 226], [330, 205], [262, 205], [262, 232]] : [[396, 205], [262, 205], [262, 232]];
        const AH = [[62, 208], [62, 34], [415, 34], [415, 105], [434, 130]], prc = kar(CRIT, 34, PRIME);
        s += g(345, 78, 0.78, kalp(S, { boy: s0.boy, b: Math.max(0, Math.sin(s0.fk)) * (s0.hiz > 0.02 ? 1 : 0), gergin: S.clamp((s0.boy - 1) / 0.17, 0, 1), doluluk: S.clamp(s0.hac / 0.66, 0.1, 1.1) }));
        s += hortum(S, VH, V, 12) + akim(S, VH, s0.fv, { duz: 1, n: 5, r: s0.qv > 0.03 ? 2 + 2.6 * s0.qv : 0 });
        s += hortum(S, [[262, 314], [262, 346], [194, 346]], V, 10) + hortum(S, [[146, 346], [62, 346], [62, 312]], V, 10) + rezervuar(230, 236, 64, 80, s0.rez, V) + oksijenator(36, 208, 52, 104, kan(0.6));
        s += pompa(170, 346, 24, s0.aci, V, -1) + hortum(S, AH, s0.sure > 1.5 ? A : prc, 9) + akim(S, AH, s0.fa, { duz: 1, n: 8, r: s0.qa > 0.02 ? 1.6 + 2.6 * s0.qa : 0 });
        s += yol('M415 106 L434 130', { renk: INK, w: 13 }) + yol('M416 107 L433 129', { renk: ac(A, 84), w: 8 });
        if (durum === 'a') { const q = HX(106, 74); s += elips(q[0] + 4, q[1] + 2, 13, 22, kar(CRIT, 70, INK), INK, 2, -14, 0.5 + 0.5 * S.clamp((s0.basinc - 0.2) / 0.5, 0, 1)); }
        // klemp: iki çeneli pens
        const ac1 = s0.klemp ? 16 : 0; s += `<g transform="translate(300 205)">${[-1, 1].map((y) => `<g transform="rotate(${y * ac1} 0 34)">${yol(`M${y * 4} -14 L${y * 3} 14 L${y * 9} 36`, { renk: INK, w: 5 })}${elips(y * 12, 42, 6, 7, null, INK, 3)}</g>`).join('')}${elips(0, 20, 3.4, 3.4, MUT, INK, 1.4)}</g>`;
        s += yol('M200 34 V46', { renk: MUT, w: 5 }) + manometre(200, 68, 24, S.clamp(s0.basinc, 0, 1));
        const y0 = D ? 4 : 0; let z = g(0, y0, k, s); const L = (x, y, yz, o = {}) => S.t(x * k, y0 + y * k, yz, { c: 'b k', ...o });
        z += L(232, 72, 'Line pressure') + L(94, D ? 238 : 230, 'Oxygenator') + L(222, D ? 282 : 276, 'Reservoir', { a: 'end' }) + L(170, D ? 402 : 306, 'Arterial pump', { a: 'middle' }) + L(300, D ? 180 : 182, 'Venous clamp', { a: 'middle' });
        if (s0.boy > 1.08) z += S.rozet(D ? 286 : 520, D ? 236 : 396, 'Ventricle distending', { dolgu: 'warn-soft', renk: 'warn', w: 138 });
        const c = s0.hac < 0.36 ? CRIT : ACC, gy = D ? 272 : 408;
        return z + gosterge(S, D ? 14 : 36, gy, D ? 332 : 340, s0.hac, c, 'Patient\'s intravascular volume' + (s0.ters ? ': falling rapidly' : ''));
      },
      metin: () => {
        const s = D0;
        if (durum === 'a') return s.klemp ? `<b>Blood loss.</b> The venous line was opened with no aortic flow: intravascular volume is falling. This is why aortic flow is confirmed first ${K8(921)}.` : s.alarm ? `<b>High line pressure.</b> Because the venous clamp was not opened, blood stayed in the patient. Correct the position of the cannula ${K8(921)}.` : `Start the arterial pump first and watch the line pressure ${K8(921)}.`;
        if (s.ters || (s.klemp && !s.pompa)) return `<b>Drainage exceeded aortic flow.</b> Intravascular volume fell suddenly. Arterial pump first, then the venous clamp ${K8(921)}.`;
        if (durum === 'v' && s.klemp && s.pompa) return `<b>Inadequate venous return.</b> The ventricle is distending: reduce pump flow, reposition the venous cannula and vent if necessary ${K8(921)}.`;
        if (s.pompa && s.rez <= 0.05) return `<b>The fluid level in the reservoir is falling.</b> If venous return is inadequate, reduce pump flow ${K8(921)}.`;
        if (s.pompa && !s.klemp) return `<b>Aortic flow confirmed;</b> now the venous clamp ${K8(921)}.`;
        if (s.pompa && s.klemp) return s.hiz > 0.05 ? `<b>Flow is being increased.</b> As the 18–22 °C prime reaches the myocardium, the heart slows ${K8(921)}.` : `<b>The heart has stopped and emptied.</b> Check the connections, myocardial perfusion and decompression ${K8(921)}.`;
        return `The venous line is clamped and the pump is stopped. Which comes first in the neonate? Choose a button ${K8(921)}.`;
      }
    });
    dugme = ekGrup(el, 'Going on bypass', [['p', 'Start the arterial pump'], ['k', 'Open the venous clamp']], (d) => {
      if (d === 'p') { D0.pompa = !D0.pompa; if (D0.pompa) { D0.sure = 0; if (durum === 'a') D0.basinc = Math.min(D0.basinc, 0.5); } } else D0.klemp = !D0.klemp;
      esle(); if (RM()) { for (let i = 0; i < 90; i++) adim(0.1); D0.elle = true; esle(); yenile(el); } else if (/Oynat/.test((el.querySelector('.sk-oyn') || {}).textContent || '')) el.querySelector('.sk-oyn').click();
    });
    return son;
  };

  /* ---------- 8. sitokrom aa₃ ve CMRO₂ ---------- */
  VIZ.kl37c_cyt = (el) => {
    const Z = ['I', 'IA', 'II', 'III', 'IV', 'V'], CY = [-0.02, -0.10, -0.05, -0.37, -0.14, -0.17], CM = [1.19, null, 0.18, 0.27, 0.72, 0.75], cyA = [0, 0, 0, 1, 0, 1], cmA = [0, 0, 1, 1, 1, 1];
    const son = SEKIL.sahne(el, {
      baslik: 'DHCA: cytochrome aa₃ and cerebral O₂ consumption', vb: [640, 400], vbDar: [360, 400],
      secenek: { id: 'z', ad: 'Time of measurement', liste: Z.map((z) => ({ d: z, ad: z })) },
      ciz: (S, t, p) => {
        const L = S.dar ? 54 : 70, W = S.w - L - 14, aT = 34, aH = 120, bT = 196, bH = 146, kol = W / 6, sec = Z.indexOf(p.z), cw = Math.min(54, kol * 0.6); let s = '';
        s += dik(L + sec * kol + 2, aT - 8, kol - 4, bT + bH - aT + 12, 8, 'var(--accent-soft)', null, 0, 0.7);
        [0, -0.1, -0.2, -0.3, -0.4, -0.5].forEach((v) => { const y = aT + (-v / 0.5) * aH; s += `<line x1="${L}" x2="${L + W}" y1="${y}" y2="${y}" class="sk-izgara"/>` + S.t(L - 8, y + 5, v ? '−' + tr(-v, 1) : '0', { a: 'end', c: 'k m' }); });
        [0, 0.4, 0.8, 1.2].forEach((v) => { const y = bT + bH - (v / 1.4) * bH; s += `<line x1="${L}" x2="${L + W}" y1="${N(y)}" y2="${N(y)}" class="sk-izgara"/>` + S.t(L - 8, y + 5, tr(v, v ? 1 : 0), { a: 'end', c: 'k m' }); });
        s += S.t(L, 16, 'Cytochrome aa₃ (relative change)', { c: 'b k', renk: 'warn' }) + S.t(L, bT - 12, 'CMRO₂ (no unit in the source)', { c: 'b k', renk: 'basic' });
        s += yol(`M${L} ${aT} H${L + W}`, { renk: INK, w: 2 }) + yol(`M${L} ${bT + bH} H${L + W}`, { renk: INK, w: 2 });
        Z.forEach((z, i) => {
          const x = L + (i + 0.5) * kol, on = i === sec, h1 = (-CY[i] / 0.5) * aH; let q = dik(L + i * kol, aT - 8, kol, bT + bH - aT + 34, 0, 'transparent');
          q += yol(`M${N(x - cw / 2)} ${aT} V${N(aT + h1)} H${N(x + cw / 2)} V${aT} Z`, { dolgu: kar(WARN, on ? 100 : 62, PAP), renk: koyu(WARN), w: on ? 2.4 : 1.2 }) + (cyA[i] ? S.t(x, aT + h1 + 18, '*', { a: 'middle', c: 'b' }) : '');
          if (CM[i] == null) q += S.t(x, bT + bH - 10, '?', { a: 'middle', c: 'b m' });
          else { const h2 = (CM[i] / 1.4) * bH; q += yol(`M${N(x - cw / 2)} ${bT + bH} V${N(bT + bH - h2)} H${N(x + cw / 2)} V${bT + bH} Z`, { dolgu: kar(MAVI, on ? 100 : 58, PAP), renk: koyu(MAVI), w: on ? 2.4 : 1.2 }) + (cmA[i] ? S.t(x, bT + bH - h2 - 4, '*', { a: 'middle', c: 'b' }) : ''); }
          s += `<g data-z="${z}" style="cursor:pointer">${q}${S.t(x, bT + bH + 20, z, { a: 'middle', c: on ? 'b' : 'k' })}</g>`;
        });
        return s + S.t(L + W / 2, S.h - 8, 'Time of measurement   (* significantly different from control)', { a: 'middle', c: 'k m' });
      },
      metin: (p) => {
        const i = Z.indexOf(p.z), a = `<b>Measurement ${p.z}.</b> Cytochrome aa₃ about −${tr(-CY[i], 2)}${cyA[i] ? '*' : ''}, CMRO₂ ${CM[i] == null ? 'uncertain (lower bar ≈0.20 but its colour is the same as the cytochrome series)' : 'about ' + tr(CM[i], 2) + (cmA[i] ? '*' : '')}. `;
        return a + (p.z === 'III' ? `Lowest cytochrome aa₃ value: the relative amount of oxidised enzyme has fallen ${K8(922)}.` : p.z === 'V' ? `CMRO₂ does not return to baseline even at measurement V ${K8(922)}.` : `CMRO₂ falls after measurement I and does not return to baseline even at measurement V ${K8(922)}.`);
      }
    });
    el.addEventListener('click', (e) => { const z = e.target.closest('[data-z]'); if (z) { const b = [...el.querySelectorAll('button[data-s]')].find((q) => q.dataset.s === z.dataset.z); if (b) b.click(); } });
    return son;
  };

  /* ---------- 9. iskemik nöronda glukoz ---------- */
  const altigen = (x, y, r, c = ACC) => { let d = ''; for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; d += (i ? 'L' : 'M') + N(x + r * Math.cos(a)) + ' ' + N(y + r * Math.sin(a)); } return yol(d + 'Z', { dolgu: ac(c, 78), renk: koyu(c), w: 1.6 }); };
  const enzim = (x, y, k, c) => g(x, y, k, yol('M-30 -8 C-34 -30 -8 -36 4 -28 C26 -34 38 -14 32 4 C38 22 16 34 0 28 C-18 36 -36 22 -30 6 C-18 8 -18 -8 -30 -8 Z', { dolgu: ac(c, 45), renk: koyu(c), w: 2 }) + yol('M-12 -18 C-2 -24 10 -20 14 -10 M-10 16 C2 22 14 16 18 6', { renk: koyu(c), w: 1.4, op: 0.5 }));
  const ATP = (x, y, r, dolu = 1) => elips(x, y, r, r * 0.62, dolu ? CLIN : CHIP, koyu(CLIN), 1.3) + [0, 1, dolu ? 2 : -1].filter((i) => i >= 0).map((i) => elips(x + r * 1.15 + i * r * 0.78, y, r * 0.42, r * 0.42, dolu ? WARN : CHIP, koyu(WARN), 1)).join('');
  VIZ.kl37c_glukoz = (el) => {
    const dk = saat(); let f = 0, durum = null;
    return SEKIL.sahne(el, {
      baslik: 'Glycolysis, ATP and lactate in the ischaemic neuron', vb: [640, 396], vbDar: [360, 470], hareket: true, sure: 16, dongu: false,
      secenek: { id: 'o', ad: 'Oxygen', liste: [{ d: 'i', ad: 'Ischaemia' }, { d: 'v', ad: 'O₂ present' }] },
      param: [{ id: 'g', ad: 'Glucose', min: 1, max: 3, adim: 1, deger: 3 }],
      ciz: (S, t, p) => {
        sozcuk(el, 'g', ['low', 'normal', 'high'][p.g - 1]);
        const D = S.dar, isk = p.o === 'i', hiz = [0.045, 0.06, 0.1][p.g - 1], tt = RM() ? 12 : t, hav = isk ? Math.max(0.05, 0.9 - hiz * tt) : 0.88, lak = isk ? Math.min(18, Math.floor(tt * [0.35, 0.8, 1.5][p.g - 1])) : 0, fren = isk && p.g > 1 ? S.clamp((lak - 6) / 8, 0, 1) : 0;
        if (durum !== p.o + p.g) durum = p.o + p.g; f += dk(t) * 0.16 * (1 - 0.75 * fren);
        // yerleşim
        const P = D ? { zar: 84, gl: [116, 84], e1: [116, 180], ara: [210, 196], e2: [264, 240], lk: [236, 330], hv: [20, 250, 112, 92], mt: [98, 408] } : { zar: 104, gl: [104, 130], e1: [222, 130], ara: [330, 130], e2: [400, 130], lk: [500, 92], hv: [160, 238, 150, 104], mt: [470, 292] };
        let s = dik(0, 0, S.w, S.h, 12, kar(MAVI, 7, PAP)) + (D ? yol(`M-6 ${P.zar} C80 ${P.zar - 8} 260 ${P.zar + 10} 366 ${P.zar - 4} V476 H-6 Z`, { dolgu: kar(WARN, 9, PAP) }) : yol(`M${P.zar} -6 C${P.zar - 10} 100 ${P.zar + 10} 280 ${P.zar - 4} 402 H646 V-6 Z`, { dolgu: kar(WARN, 9, PAP) }));
        // çift katlı zar
        const n = D ? 26 : 29; for (let i = 0; i < n; i++) { const u = 7 + i * 14; if (Math.abs(u - (D ? P.gl[0] : P.gl[1])) < 19) continue; const e = D ? 4 * Math.sin(u / 40) : 4 * Math.sin(u / 50); [-1, 1].forEach((y) => { s += D ? yol(`M${u - 2} ${N(P.zar + e + y * 9)} V${N(P.zar + e + y * 1.5)} M${u + 2} ${N(P.zar + e + y * 9)} V${N(P.zar + e + y * 1.5)}`, { renk: MUT, w: 1.3 }) + elips(u, P.zar + e + y * 11, 4.6, 4.6, kar(WARN, 46, PAP), MUT, 1.2) : yol(`M${N(P.zar + e + y * 9)} ${u - 2} H${N(P.zar + e + y * 1.5)} M${N(P.zar + e + y * 9)} ${u + 2} H${N(P.zar + e + y * 1.5)}`, { renk: MUT, w: 1.3 }) + elips(P.zar + e + y * 11, u, 4.6, 4.6, kar(WARN, 46, PAP), MUT, 1.2); }); }
        // glukoz taşıyıcısı
        s += `<g transform="translate(${P.gl[0]} ${P.gl[1]})${D ? ' rotate(90)' : ''}">${yol('M-19 -11 C-12 -24 12 -24 19 -11 C10 -7 -10 -7 -19 -11 Z M-19 11 C-12 24 12 24 19 11 C10 7 -10 7 -19 11 Z', { dolgu: ac(OK, 60), renk: koyu(OK), w: 2 })}</g>`;
        // dışarıdaki glukoz
        const dis = [3, 6, 11][p.g - 1]; for (let i = 0; i < dis; i++) { const a = D ? [24 + (i * 73) % 316, 18 + (i * 29) % 44] : [20 + (i * 31) % 58, 34 + (i * 67) % 330]; if (D && a[0] > 280 && a[1] > 36) continue; s += altigen(a[0] + 2 * Math.sin(t + i), a[1] + 2 * Math.cos(t * 1.2 + i), 9); }
        const YOL = [D ? [P.gl[0], 30] : [34, P.gl[1]], P.gl, P.e1, P.ara, P.e2, [P.lk[0], P.lk[1] + (D ? -16 : 24)]];
        s += yol(S.d(YOL.slice(2)), { renk: INK, w: 2, op: 0.35, kesik: '2 6' });
        s += enzim(P.e1[0], P.e1[1], 1, CLIN) + enzim(P.e2[0], P.e2[1], 0.82, OK);
        const m = [1, 2, 4][p.g - 1]; for (let i = 0; i < m; i++) { const u = (f + i / m) % 1, q = S.boyunca(YOL, u); if (u < 0.56) s += altigen(q[0], q[1], 9) + (u > 0.36 ? elips(q[0] - 9, q[1] - 8, 3.6, 3.6, WARN, koyu(WARN), 1) + elips(q[0] + 9, q[1] + 8, 3.6, 3.6, WARN, koyu(WARN), 1) : ''); else s += elips(q[0] - 6, q[1], 5, 5, isk ? CRIT : OK, INK, 1) + elips(q[0] + 6, q[1] + 3, 5, 5, isk ? CRIT : OK, INK, 1); }
        // ATP havuzu
        const [hx, hy, hw, hh] = P.hv; s += yol(`M${hx} ${hy} V${hy + hh - 14} Q${hx} ${hy + hh} ${hx + 14} ${hy + hh} H${hx + hw - 14} Q${hx + hw} ${hy + hh} ${hx + hw} ${hy + hh - 14} V${hy}`, { dolgu: CHIP, renk: koyu(CLIN), w: 2.4 });
        const ks = D ? 3 : 4, top = ks * 5, dolu = Math.round(hav * top); for (let i = 0; i < top; i++) { const c = i % ks, r = Math.floor(i / ks); if (i < dolu) s += ATP(hx + 16 + c * ((hw - 20) / ks), hy + hh - 13 - r * ((hh - 12) / 5), 7); }
        // 2 ATP yatırımı
        const kol = D ? [[58, 246], [62, 212], [92, 190]] : [[222, 232], [222, 200], [222, 166]]; s += S.ok(kol, { renk: 'clin', w: 3 }) + S.t(D ? 12 : 234, D ? 206 : 206, '2 ATP', { c: 'b', renk: 'clin' });
        // laktat birikimi
        for (let i = 0; i < lak; i++) { const c = i % 6, r = Math.floor(i / 6); s += elips(P.lk[0] - 40 + c * 17 + (r % 2) * 5, P.lk[1] + (D ? 0 : 28) + r * 14, 5.6, 5.6, CRIT, koyu(CRIT), 1.2) + elips(P.lk[0] - 33 + c * 17 + (r % 2) * 5, P.lk[1] + (D ? 4 : 32) + r * 14, 4, 4, ac(CRIT, 70), koyu(CRIT), 1); }
        // frenleme: laktattan fosforilasyona T uçlu çizgi
        if (fren > 0) { const F = D ? [[200, 322], [160, 300], [132, 222]] : [[500, 70], [440, 34], [300, 34], [236, 88]], a = F[F.length - 2], b = F[F.length - 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]); s += `<g style="opacity:${N(0.3 + 0.7 * fren)}">` + yol(S.d(egri(F)), { renk: CRIT, w: 2 + 3 * fren }) + yol(`M${N(b[0] + 14 * Math.sin(an))} ${N(b[1] - 14 * Math.cos(an))} L${N(b[0] - 14 * Math.sin(an))} ${N(b[1] + 14 * Math.cos(an))}`, { renk: CRIT, w: 5 }) + '</g>' + S.t(D ? 172 : 370, D ? 276 : 24, 'frenleme', { c: 'b k', renk: 'crit', a: D ? undefined : 'middle' }); }
        // mitokondri
        const mc = isk ? MUT : CRIT; s += `<g transform="translate(${P.mt[0]} ${P.mt[1]})" style="opacity:${isk ? 0.5 : 1}">` + elips(0, 0, 74, 34, ac(mc, 26), koyu(mc), 2.6) + yol('M-62 0 C-58 -22 -50 -24 -46 -2 C-44 18 -36 18 -32 -4 C-28 -30 -18 -28 -16 -2 C-14 24 -4 24 0 0 C4 -30 14 -28 16 -2 C18 24 28 22 32 -2 C36 -26 44 -22 47 0 C50 16 58 14 61 0', { renk: koyu(mc, 75), w: 3 }) + '</g>';
        if (!isk) { for (let i = 0; i < 5; i++) { const u = (t * 0.2 + i / 5) % 1, q = D ? [[330, 470 - 10], [P.mt[0] + 60, P.mt[1]]] : [[630, 360], [P.mt[0] + 66, P.mt[1] + 8]], a = S.boyunca(q, u); s += elips(a[0] - 3, a[1], 4, 4, MAVI) + elips(a[0] + 3, a[1], 4, 4, MAVI); } const YA = D ? [[60, 388], [50, 366], [56, 346]] : [[396, 292], [356, 292], [316, 292]]; s += S.ok(YA, { renk: 'clin', w: 3 }); const YP = D ? [[264, 262], [262, 350], [176, 400]] : [[410, 154], [440, 200], [462, 254]]; s += S.ok(YP, { renk: 'ok', w: 2.6 }); }
        s += S.t(D ? 12 : 10, D ? 14 : 20, D ? '' : 'Glucose', { c: 'b k' }) + (D ? S.t(352, 60, 'Glucose', { c: 'b k', a: 'end' }) : '');
        s += S.t(D ? 158 : 222, D ? 164 : 84, 'Phosphorylation', { c: 'b k', a: D ? undefined : 'middle' }) + S.t(hx + (D ? 0 : hw / 2), hy + hh + 18, 'ATP pool', { c: 'b k', a: D ? undefined : 'middle' });
        if (isk) s += S.t(D ? 246 : 500, D ? 392 : 186, 'Lactate', { c: 'b k', a: 'middle', renk: 'crit' });
        return s + S.t(P.mt[0] + (D ? 84 : 0), P.mt[1] + (D ? 22 : 54), isk ? 'Mitochondrion: no O₂' : 'Mitochondrion', { c: 'b k', a: D ? undefined : 'middle' });
      },
      metin: (p) => p.o === 'v' ? `<b>Comparison: O₂ present.</b> The diagram shows the baseline state. Select ischaemia and watch the effect of the 2 ATP spent as glycolysis begins ${K8(922)}.`
        : p.g === 1 ? `<b>Ischaemia, low glucose.</b> Fuel is limited. Neonates have limited glycogen stores and a low capacity for gluconeogenesis ${K8(923)}.`
          : `<b>Ischaemia, ${p.g === 3 ? 'high' : 'normal'} glucose.</b> Phosphorylation consumes 2 ATP before ATP production begins: the pool ${p.g === 3 ? 'is depleted rapidly' : 'is depleted'}. Accumulating lactate inhibits glycolysis ${K8(922)}.`
    });
  };

  /* ---------- 10. alveolokapiller membran ---------- */
  VIZ.kl37c_akciger = (el) => {
    const A = { h: false, l: false, s: false }; let f = 0, e1 = 0.12, s1 = 0, l1 = 0, h1 = 0; const dk = saat();
    const PR = rasgele(22, 77), SU = rasgele(46, 1234);
    const son = SEKIL.sahne(el, {
      baslik: 'Alveolocapillary membrane after CPB', vb: [640, 420], vbDar: [360, 330], hareket: true,
      secenek: { id: 'm', ad: 'MUF', liste: [{ d: 'y', ad: 'No MUF' }, { d: 'v', ad: 'MUF performed' }] },
      ciz: (S, t, p) => {
        const D = S.dar, d = dk(t), muf = p.m === 'v', y = RM() ? 1 : Math.min(1, d * 1.8); f += d * 0.07 * (1 - 0.45 * l1);
        const he = (0.1 + (A.h ? 0.38 : 0) + (A.l ? 0.42 : 0)) * (muf ? 0.35 : 1); e1 += (he - e1) * y; s1 += ((A.s ? 1 : 0) - s1) * y; l1 += ((A.l ? (muf ? 0.45 : 1) : 0) - l1) * y; h1 += ((A.h ? (muf ? 0.35 : 1) : 0) - h1) * y;
        const rx = 262 - 84 * s1, ry = 176 - 52 * s1 - 26 * e1, cy = 24, kw = 66 - 20 * l1, KP = [[-20, 196], [90, 252], [210, 284], [320, 292], [430, 284], [550, 252], [660, 196]], E = egri(KP), ust = (u, o) => { const a = S.boyunca(E, u), b = S.boyunca(E, Math.min(1, u + 0.01)), c = S.boyunca(E, Math.max(0, u - 0.01)), q = Math.atan2(b[1] - c[1], b[0] - c[0]); return [a[0] + o * Math.sin(q), a[1] - o * Math.cos(q), (q * 180) / Math.PI]; };
        let s = dik(0, 0, 640, 352, 12, DOKU);
        // interstisyel su
        s += dik(0, 0, 640, 352, 12, MAVI, null, 0, N(0.4 * e1 * 10) / 10);
        // alveol: epitel + sürfaktan
        let al = ''; for (let i = 0; i <= 72; i++) { const a = (i / 72) * Math.PI, dg = 1 + 0.05 * s1 * Math.sin(a * 13); al += (i ? 'L' : 'M') + N(320 + rx * dg * Math.cos(a)) + ' ' + N(cy + ry * dg * Math.sin(a)); }
        s += yol(`${al} V-10 H${N(320 + rx)} Z`, { dolgu: kar(MAVI, 6, PAP), renk: KASK, w: 11 }) + yol(`${al} V-10 H${N(320 + rx)} Z`, { dolgu: kar(MAVI, 6, PAP), renk: KAS, w: 7 });
        s += yol(al, { renk: kar(WARN, 70, PAP), w: 4.5, op: 1 - 0.88 * s1, kesik: s1 > 0.5 ? '10 22' : null });
        [0.25, 0.5, 0.74].forEach((u) => { const a = u * Math.PI; s += elips(320 + rx * 1.02 * Math.cos(a), cy + ry * 1.03 * Math.sin(a), 15, 5.5, kar(CLIN, 55, MUT), KASK, 1.2, (Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 180) / Math.PI); });
        // kapiller
        s += yol(S.d(E), { renk: ac(kan(0.4), 44), w: kw, uc: 'butt' });
        [1, -1].forEach((y2) => { for (let k = 0; k < 9; k++) { const a = 0.005 + k * 0.111, b = a + 0.106 - 0.034 * (y2 > 0 ? l1 : 0); s += yol(S.d(Array.from({ length: 9 }, (_, j) => ust(S.lerp(a, b, j / 8), y2 * (kw / 2 + 3)).slice(0, 2))), { renk: koyu(KAS, 78), w: 8 }) + (() => { const q = ust((a + b) / 2, y2 * (kw / 2 + 3)); return elips(q[0], q[1], 12, 4.6, kar(CLIN, 55, MUT), koyu(KAS, 60), 1, q[2]); })(); } });
        // plazma proteini, eritrosit
        const np = Math.round(22 - 14 * h1); for (let i = 0; i < np; i++) { const q = ust((f * 0.9 + PR[i][0]) % 1, (PR[i][1] - 0.5) * (kw - 14)); s += elips(q[0], q[1], 4.4, 3.2, WARN, koyu(WARN, 70), 1, i * 40); }
        for (let i = 0; i < 9; i++) { const q = ust((f + i / 9) % 1, [-0.14, 0.16, 0][i % 3] * kw); s += disk(q[0], q[1], 13, q[2] + (i % 2 ? 24 : -20), kan(0.2 + 0.75 * ((f + i / 9) % 1))); }
        // lökosit, granül, trombosit
        if (l1 > 0.03) { const n = l1 > 0.6 ? 3 : 1; [0.33, 0.56, 0.75].slice(0, n).forEach((u, j) => { const q = ust(u, kw / 2 - 13); s += `<g style="opacity:${N(Math.min(1, l1 * 1.6))}">` + elips(q[0], q[1], 17, 15, kar(CLIN, 18, PAP), koyu(CLIN), 1.8) + elips(q[0] - 5, q[1] - 3, 6, 5, CLIN) + elips(q[0] + 4, q[1] - 2, 5.4, 5, CLIN) + elips(q[0], q[1] + 5, 5, 4.4, CLIN); for (let k = 0; k < 6; k++) { const w = (t * 0.5 + k / 6 + j * 0.2) % 1; s += elips(q[0] - 14 + k * 6, q[1] - 14 - 30 * w, 2.4, 2.4, CRIT, null, 0, 0, 1 - w); } s += '</g>'; }); [0.44, 0.455, 0.47, 0.482, 0.45, 0.466].forEach((u, i) => { const q = ust(u, -kw / 2 + 5 + (i > 3 ? 8 : 0)); s += elips(q[0], q[1], 5.6, 3.6, kar(CLIN, 70, PAP), koyu(CLIN), 1.1, i * 25, l1); }); }
        // dokudaki su damlaları ve sızma okları
        const ns = Math.round(46 * e1); for (let i = 0; i < ns; i++) { const a = (0.12 + 0.76 * SU[i][0]) * Math.PI, r1 = 1.07 + 0.1 * SU[i][1] + 0.1 * e1 * SU[i][2], q = [320 + rx * r1 * Math.cos(a), cy + (ry + 10) * r1 * Math.sin(a)]; s += yol(`M${N(q[0])} ${N(q[1] - 6)} C${N(q[0] + 5)} ${N(q[1])} ${N(q[0] + 4)} ${N(q[1] + 5)} ${N(q[0])} ${N(q[1] + 5)} C${N(q[0] - 4)} ${N(q[1] + 5)} ${N(q[0] - 5)} ${N(q[1])} ${N(q[0])} ${N(q[1] - 6)} Z`, { dolgu: MAVI, renk: PAP, w: 0.8 }); }
        if (e1 > 0.2) [0.28, 0.5, 0.72].forEach((u, i) => { const a = ust(u + 0.02, kw / 2 - 2), b = ust(u + 0.02, kw / 2 + 24 + 12 * e1 + 3 * Math.sin(t * 3 + i)); s += S.ok([a.slice(0, 2), b.slice(0, 2)], { renk: 'basic', w: 2 + 4 * e1 }); });
        const k = D ? 0.5625 : 1; let z = `<svg x="0" y="0" width="${N(640 * k)}" height="${N(352 * k)}" viewBox="0 0 640 352">${s}</svg>`;
        z += S.t(320 * k, 66 * k, 'Alveolus', { a: 'middle', c: 'b k' }) + S.t(D ? 10 : 16, 340 * k, 'Capillary', { c: 'b k' }) + S.t(630 * k, 340 * k, 'Interstitium', { c: 'b k', a: 'end' }) + yol(`M${N(588 * k)} ${N(318 * k - (D ? 6 : 0))} L${N(566 * k)} ${N(196 * k)}`, { renk: INK, w: 1.1, op: 0.6 });
        const G = [['Lung water', e1 * 1.05, MAVI], ['Compliance', 0.9 - 0.36 * s1 - 0.42 * e1, OK], ['PVR', 0.2 + 0.62 * l1 + 0.1 * s1, CRIT], ['A–a gradient', 0.14 + 0.4 * s1 + 0.42 * e1, WARN]];
        return z + G.map((q, i) => D ? gosterge(S, 10 + (i % 2) * 176, 236 + Math.floor(i / 2) * 54 + 8, 162, q[1], q[2], q[0]) : gosterge(S, 10 + i * 158, 386, 144, q[1], q[2], q[0])).join('');
      },
      metin: (p) => {
        const m = []; if (A.h) m.push(`<b>Haemodilution:</b> oncotic pressure has fallen and water leaks out of the vessels ${K8(924)}.`); if (A.l) m.push(`<b>Leucocytes and complement:</b> membrane damage and mediators raise PVR ${K8(924)}.`); if (A.s) m.push(`<b>Surfactant loss:</b> atelectasis and ventilation–perfusion mismatch ${K8(924)}.`);
        if (p.m === 'v') m.push(`<b>MUF:</b> lung water and pulmonary morbidity fall ${K8(924)}.`);
        return m.length ? m.join(' ') : `Thin membrane, little water: gas crosses easily. Reveal each layer of injury in turn, then select MUF ${K8('923–924')}.`;
      }
    });
    ekGrup(el, 'Damage layers', [['h', 'Haemodilution'], ['l', 'Leucocytes and complement'], ['s', 'Surfactant loss']], (d, b) => { A[d] = !A[d]; b.setAttribute('aria-pressed', A[d]); yenile(el); });
    return son;
  };

  /* ---------- 11. stres yanıtı ---------- */
  VIZ.kl37c_stres = (el) => {
    const F = (x, d) => (0.1 + 0.16 / (1 + Math.exp(-(x - 0.9) * 4)) + 0.6 * Math.exp(-(((x - 3.5) / 0.62) ** 2))) * (1 - 0.62 * d) * 100;
    return SEKIL.grafik(el, {
      baslik: 'Stress response during the stages of CPB', vb: [640, 360], vbDar: [360, 400],
      x: { min: 0, max: 5, ad: 'CPB stage' }, y: { min: 0, max: 100, ad: 'Stress response (relative, schematic)' },
      param: [{ id: 'd', ad: 'Depth of anaesthesia', min: 0, max: 1, adim: 0.05, deger: 0.1 }],
      bolgeler: () => [{ x1: 3, x2: 4, renk: 'warn-soft' }],
      egriler: [{ f: (x) => F(x, 0), renk: 'muted', kesik: true, w: 2, goster: (p) => p.d > 0.2 }, { f: (x, p) => F(x, p.d), renk: 'crit', w: 4 }],
      ek: (S, p, X, Y) => {
        sozcuk(el, 'd', p.d < 0.34 ? 'light' : p.d < 0.67 ? 'moderate' : 'deep');
        const dz = ['Initiation', 'Cooling', ['Deep', 'hypothermia'], ['Re-', 'warming'], ['CPB', 'end']]; let s = dz.map((a, i) => S.t(X(i + 0.5), Y(0) + 16, a, { a: 'middle', c: 'k m', lh: 14 })).join('') + [1, 2, 3, 4].map((v) => `<line x1="${N(X(v))}" x2="${N(X(v))}" y1="${N(Y(100))}" y2="${N(Y(0))}" class="sk-izgara"/>`).join('');
        const R = S.dar ? 36 : 46, ax = S.dar ? X(0.8) : X(0.95), ay = Y(78), T = F(3.5, p.d) / 86;
        s += arteriyol(ax, ay, R, S.clamp(1.25 * T - 0.28, 0, 0.95), MAVI) + S.t(ax, ay + R + 16, S.dar ? ['Pulmonary', 'arteriole'] : 'Pulmonary arteriole', { a: 'middle', c: 'b k', lh: 14 });
        s += yol(`M${N(X(3.5))} ${N(Y(F(3.5, p.d)))} C${N(X(2.8))} ${N(Y(F(3.5, p.d)) - 22)} ${N(X(2))} ${N(ay)} ${N(ax + R + 8)} ${N(ay)}`, { renk: CRIT, w: 1 + 4 * T, kesik: '7 6', op: 0.7 }) + elips(X(3.5), Y(F(3.5, p.d)), 6, 6, CRIT, PAP, 2);
        return s;
      },
      okuma: (p) => p.d < 0.34 ? `<b>Light anaesthesia.</b> Catecholamine peak on rewarming: pulmonary and systemic hypertension, myocardial damage ${K8(924)}.` : `<b>${p.d < 0.67 ? 'Moderate' : 'Deep'} anaesthesia.</b> The response is attenuated; it may not need to be abolished completely ${K8(924)}. The dashed line shows light anaesthesia.`
    });
  };

  /* ---------- 12. intramiyokardiyal hava ---------- */
  VIZ.kl37c_hava = (el) => {
    const gri = (y) => `color-mix(in srgb, white ${Math.round(y)}%, black)`;
    const ZEM = rasgele(210, 9), KASN = rasgele(230, 41), HAV = rasgele(150, 303), RVH = rasgele(48, 808);
    const ZEMIN = ZEM.map(([a, r, c]) => { const q = (-0.72 + 1.44 * a), R = 60 + 320 * Math.sqrt(r); return `<ellipse cx="${N(320 + R * Math.sin(q))}" cy="${N(8 + R * Math.cos(q))}" rx="${N(2 + 5 * c)}" ry="1.4" transform="rotate(${Math.round((-q * 180) / Math.PI)} ${N(320 + R * Math.sin(q))} ${N(8 + R * Math.cos(q))})" style="fill:${gri(22 + 18 * c)}"/>`; }).join('');
    const yz = (x, y, s, a) => `<text x="${N(x)}" y="${N(y)}" class="sk-t kl37c-eko"${a ? ` text-anchor="${a}"` : ''}>${s}</text>`;
    return SEKIL.sahne(el, {
      baslik: 'Echocardiography, short axis: intramyocardial air', vb: [640, 446], vbDar: [360, 372], hareket: true,
      secenek: { id: 'z', ad: 'Time', liste: [{ d: 'o', ad: 'Before treatment' }, { d: 's', ad: 'After phenylephrine' }] },
      ciz: (S, t, p) => {
        const k = p.z === 'o' ? 0 : RM() ? 1 : S.clamp(t / 4, 0, 1), h = 1 - k, b = RM() ? 0.3 : Math.max(0, Math.sin(t * 5.5)), cx = 356, cy = 214;
        // açı: 180° septum tarafı (RV solda)
        const sep = (a) => Math.exp(-(((Math.abs(a - Math.PI)) / 0.78) ** 2)), ic = (a) => (72 - 17 * b * (1 - 0.85 * h * sep(a))) * (1 - 0.36 * h * sep(a)), dis = (a) => ic(a) + 27 + 6 * b * (1 - 0.8 * h * sep(a));
        const hal = (fn) => { let d = ''; for (let i = 0; i <= 60; i++) { const a = (i * Math.PI) / 30, r = fn(a); d += (i ? 'L' : 'M') + N(cx + r * Math.cos(a)) + ' ' + N(cy + r * Math.sin(a)); } return d + 'Z'; };
        const rvd = (o) => { let d = ''; for (let i = 0; i <= 30; i++) { const a = 1.9 + (i / 30) * 2.48, r = 152 - 10 * b * (1 - 0.6 * h) + o; d += (i ? 'L' : 'M') + N(cx - 8 + r * Math.cos(a)) + ' ' + N(cy + r * 0.86 * Math.sin(a)); } return d; };
        let s = '<defs><clipPath id="kl37c-sek"><path d="M320 8 L64 276 A370 370 0 0 0 576 276 Z"/></clipPath><radialGradient id="kl37c-ekg" gradientUnits="userSpaceOnUse" cx="320" cy="8" r="370"><stop offset="0" style="stop-color:' + gri(34) + '"/><stop offset="0.5" style="stop-color:' + gri(17) + '"/><stop offset="1" style="stop-color:' + gri(9) + '"/></radialGradient></defs>';
        s += dik(0, 0, 640, 388, 12, gri(3)) + `<g clip-path="url(#kl37c-sek)">` + dik(0, 0, 640, 390, 0, 'url(#kl37c-ekg)') + ZEMIN;
        s += yol(rvd(0) + `L${cx} ${cy} Z`, { dolgu: gri(5) }) + yol(rvd(0), { renk: gri(40), w: 17, uc: 'butt' }) + yol(rvd(-9), { renk: gri(62), w: 2 });
        s += yol(hal(dis), { dolgu: gri(39), renk: gri(58), w: 2 }) + yol(hal(ic), { dolgu: gri(4), renk: gri(74), w: 2.6 });
        KASN.forEach(([u, r, c]) => { const a = u * 2 * Math.PI, q = S.lerp(ic(a) + 3, dis(a) - 3, r); s += elips(cx + q * Math.cos(a), cy + q * Math.sin(a), 1.5 + 2.4 * c, 1.2, gri(34 + 40 * c), null, 0, (a * 180) / Math.PI + 90); });
        s += elips(cx + 38 - 4 * b, cy - 30, 9, 7, gri(44)) + elips(cx + 34 - 4 * b, cy + 36, 9, 7, gri(44));
        if (h > 0.01) { s += `<g style="opacity:${N(h * 10) / 10}">`; HAV.forEach(([u, r, c], i) => { const a = Math.PI + (u + HAV[(i + 7) % 150][0] - 1) * 1.15, q = S.lerp(ic(a) + 2, dis(a) - 2, r), y = 0.65 + 0.35 * Math.sin(t * 7 + i); s += elips(cx + q * Math.cos(a), cy + q * Math.sin(a), 1.3 + 2.3 * c, 1.2 + 1.6 * c, gri(86 + 14 * c), null, 0, 0, y); }); RVH.forEach(([u, r, c], i) => { const a = 2.2 + u * 1.7, q = 144 - 10 * b * 0.4 + 15 * r; s += elips(cx - 8 + q * Math.cos(a), cy + q * 0.86 * Math.sin(a), 1.3 + 2.2 * c, 1.2 + 1.5 * c, gri(88 + 12 * c), null, 0, 0, 0.65 + 0.35 * Math.sin(t * 6 + i)); }); s += '</g>'; }
        s += '</g>' + yol('M320 8 L64 276 A370 370 0 0 0 576 276 Z', { renk: gri(32), w: 1.2 }) + [1, 2, 3].map((i) => yol(`M${N(320 + 256 * i / 3.4)} ${N(8 + 268 * i / 3.4)} l8 -7`, { renk: gri(70), w: 1.6 })).join('');
        const K = S.dar ? 0.76 : 1, ox = S.dar ? -63 : 0; let z = `<svg x="0" y="0" width="${S.w}" height="${N(388 * K)}" viewBox="${N(-ox / K)} 0 ${N(S.w / K)} 388">${s}</svg>`; const L = (x, y) => [ox + x * K, y * K];
        z += yz(...L(cx + 6, cy + 6), 'LV', 'middle') + yz(...L(cx - 118, cy + 6), 'RV', 'middle');
        const ci = (a, c2, s2) => { const A = L(...a), B = L(...c2); return `<path d="M${N(A[0])} ${N(A[1])}L${N(B[0])} ${N(B[1])}" style="stroke:white;stroke-width:1.4"/>` + s2; };
        const sr = (ic(Math.PI) + dis(Math.PI)) / 2; z += ci([cx - sr, cy + 14], [290, 346], yz(...L(290, 366), 'Septum', 'middle'));
        if (h > 0.3) z += S.dar ? ci([cx - sr + 4, cy - 34], [190, 62], yz(8, 20, 'Intramyocardial', '') + yz(8, 36, 'hava', '')) + `<path d="M${N(L(190, 62)[0])} ${N(L(190, 62)[1])}L60 42" style="stroke:white;stroke-width:1.4"/>` : ci([cx - sr + 4, cy - 34], [176, 70], yz(20, 64, 'Intramyocardial air', ''));
        return z + gosterge(S, S.dar ? 12 : 150, S.dar ? 324 : 412, S.dar ? 336 : 340, 0.3 + 0.5 * k, CLIN, 'Systemic and coronary perfusion pressure');
      },
      metin: (p) => p.z === 'o' ? `<b>Before treatment.</b> Dense, snowy echogenic area: air in the septum and right ventricular wall; the septum is flattened ${K8(925)}.` : `<b>After phenylephrine.</b> Phenylephrine raised systemic and coronary perfusion pressure; the air cleared and wall motion returned to normal ${K8(925)}.`
    });
  };

  /* ---------- 13. içi boş lif ---------- */
  VIZ.kl37c_lif = (el) => {
    const M = {
      p: { ad: 'Prime', h: [0.6, 0.46], c: [0.4, 0.52], m: [0.85, 0.3], k: [0.9, 0.4], kay: 'Blood prime', torba: 0, t: `<b>Prime ultrafiltration.</b> The patient is not yet connected; mediators in the donor blood are removed, and pH and electrolytes are brought to a safe level ${K8(925)}.` },
      c: { ad: 'Conventional', h: [0.85, 0.42], c: [0.35, 0.68], m: [0.8, 0.5], k: [0.45, 0.45], kay: 'Reservoir', torba: 0, t: `<b>Conventional.</b> Water is removed without fluid replacement, concentrating the blood. Excessive removal lowers the fluid level in the reservoir ${K8(925)}.` },
      s: { ad: 'Zero-balance', h: [0.65, 0.65], c: [0.45, 0.45], m: [0.85, 0.28], k: [0.45, 0.45], kay: 'Reservoir', torba: 'Crystalloid', t: `<b>Zero-balance.</b> The ultrafiltrate is replaced with an equal volume of crystalloid; net volume does not change, and mediators are removed ${K8('925–926')}.` },
      d: { ad: 'Dilutional', h: [0.65, 0.52], c: [0.45, 0.56], m: [0.8, 0.45], k: [0.95, 0.4], kay: 'Reservoir', torba: 'Normal saline', t: `<b>Dilutional.</b> Half of the ultrafiltrate is replaced with normal saline; dilution lowers the elevated potassium concentration ${K8('925–926')}.` },
      m: { ad: 'Modified', h: [0.85, 0.45], c: [0.35, 0.74], m: [0.8, 0.35], k: [0.45, 0.45], kay: 'Circuit blood', torba: 0, t: `<b>Modified (MUF).</b> The patient has been separated from CPB; the patient's blood and the circuit blood are concentrated together ${K8(926)}. The ultrafiltrate contains C3a, C5a, IL-6, IL-8, TNF and endothelin ${K8(927)}.` }
    };
    const RB = rasgele(26, 55), PT = rasgele(16, 88), KM = rasgele(26, 500);
    return SEKIL.sahne(el, {
      baslik: 'Cross-section of a haemofilter fibre and the five ultrafiltration methods', vb: [640, 440], vbDar: [360, 372], hareket: true, sure: 14, dongu: false,
      secenek: { id: 'y', ad: 'Method', liste: Object.keys(M).map((d) => ({ d, ad: M[d].ad })) },
      ciz: (S, t, p) => {
        const q = M[p.y], u = RM() ? 1 : S.clamp(t / 9, 0, 1), v = (a) => S.lerp(a[0], a[1], u), x1 = 196, x2 = 592, y0 = 166, r = 37, cK = kar(CRIT, 78, PAP); let s = '';
        // kaynak: rezervuar ve giriş hattı
        s += hortum(S, [[64, 218], [64, 250], [136, 250], [136, 166], [198, 166]], cK, 15) + rezervuar(26, 118, 76, 100, v(q.h), cK);
        if (p.y === 'm') s += hortum(S, [[146, 26], [146, 166]], cK, 12) + boru(S, [[100, 26], [150, 20], [200, 28]], 24, CRIT) + akim(S, [[146, 34], [146, 160]], t * 0.3, { duz: 1, n: 4, r: 4 });
        if (q.torba) { s += torba(32, 22, 64, 62, 0.95 - (p.y === 'd' ? 0.3 : 0.6) * u, PRIME) + yol('M64 92 V110', { renk: MUT, w: 5 }); for (let i = 0; i < 2; i++) { const w = (t * (p.y === 's' ? 0.9 : 0.5) + i / 2) % 1; s += elips(64, 112 + w * 60, 4, 6, ACC, PAP, 1); } }
        s += akim(S, [[64, 222], [64, 250], [136, 250], [136, 166], [190, 166]], t * 0.22, { duz: 1, n: 5, r: 4.5 });
        // dış kılıf, ultrafiltrat haznesi
        s += dik(x1, 88, x2 - x1, 164, 20, CHIP, MUT, 3) + dik(x1 + 8, 96, x2 - x1 - 16, 148, 14, UF, null, 0, 0.75) + hortum(S, [[x2 - 6, 166], [642, 166]], koyu(cK, 88), 15);
        // komşu lifler (üstte, altta)
        [102, 230].forEach((y) => { s += dik(x1 + 6, y - 5, x2 - x1 - 12, 12, 3, kar(CRIT, 46, PAP), MUT, 1.4, 0.55); });
        // lif lümeni
        s += `<defs><linearGradient id="kl37c-lfg" x1="0" x2="1" y1="0" y2="0"><stop offset="0" style="stop-color:${ac(CRIT, 26)}"/><stop offset="1" style="stop-color:${ac(CRIT, p.y === 's' ? 32 : p.y === 'd' ? 47 : 62)}"/></linearGradient></defs>` + dik(x1, y0 - r, x2 - x1, 2 * r, 0, 'url(#kl37c-lfg)');
        for (let x = x1 + 4; x < x2 - 4; x += 19) [-1, 1].forEach((y) => { s += dik(x, y0 + (y > 0 ? r - 3 : -r - 10), 13.5, 13, 4, kar(MUT, 46, PAP), koyu(MUT, 80), 1.3); });
        s += dik(x1 - 10, 82, 18, 176, 6, MUT) + dik(x2 - 8, 82, 18, 176, 6, MUT);
        // hücre ve protein lümende kalır
        const sx = (a) => S.lerp(x1 + 20, x2 - 20, a); RB.forEach(([a, b, c], i) => { const w = (t * 0.09 + a) % 1; s += disk(sx(w ** 1.0), y0 + (b - 0.5) * (2 * r - 26), 12, c * 180, kan(0.55 + 0.2 * c)); });
        PT.forEach(([a, b], i) => { s += elips(sx((t * 0.09 + a) % 1), y0 + (b - 0.5) * (2 * r - 18), 5.4, 4, WARN, koyu(WARN, 65), 1.2, i * 33); });
        // küçük moleküller: gözenekten geçer, emme portuna gider
        const cb = (tip) => Math.round(13 * v(tip === 'k' ? q.k : q.m)); let im = 0, ik = 0; const LM = cb('m'), LK = cb('k');
        KM.forEach(([a, b, c], i) => { const tip = i % 2 ? 'k' : 'm'; if (tip === 'k' ? ik++ >= LK : im++ >= LM) return; const w = (t * 0.085 + a) % 1, xg = x1 + 27.8 + 19 * Math.round(2 + 12 * c) + 8.5, yb = y0 + (b - 0.5) * 40, y3 = b > 0.35 ? 1 : -1, Y2 = y3 > 0 ? 222 : 110; const P = S.boyunca([[x1 + 18, yb], [xg - 16, yb], [xg - 9, y0 + y3 * (r - 6)], [xg - 9, y0 + y3 * (r + 13)], [xg + 14, Y2], [534, Y2], [548, 244], [548, 300]], w); s += tip === 'k' ? elips(P[0], P[1], 5, 5, INK, PAP, 1.2) : yol(`M${N(P[0])} ${N(P[1] - 6)} l5.5 9.5 h-11 Z`, { dolgu: CLIN, renk: PAP, w: 1 }); });
        for (let i = 0; i < 12; i++) { const w = (t * 0.22 + i / 12) % 1, xg = x1 + 17.8 + 19 * (2 + (i * 5) % 17), y3 = i % 3 ? 1 : -1; s += elips(xg, y0 + y3 * (r - 12 + 34 * w), 2.4, 3.2, MAVI, null, 0, 0, 1 - w * 0.7); }
        // emme portu ve toplama şişesi
        s += yol('M548 250 V300', { renk: MUT, w: 16, uc: 'butt' }) + yol('M548 248 V302', { renk: UF, w: 11, uc: 'butt' }) + sise(516, 306, 64, 62, 0.12 + 0.75 * u) + yol('M580 318 H622', { renk: MUT, w: 7 }) + S.ok([[592, 318], [626, 318]], { renk: 'ink', w: 2 });
        const D = S.dar, k = D ? 0.5625 : 1; let z = `<svg x="0" y="0" width="${N(640 * k)}" height="${N(374 * k)}" viewBox="0 0 640 374">${s}</svg>`; const L = (x, y, yy, o = {}) => S.t(x * k, y * k, yy, { c: 'b k', ...o });
        z += L(D ? 6 : 26, D ? 290 : 276, q.kay) + L(D ? 500 : 506, D ? 352 : 346, 'Ultrafiltrate', { a: 'end' }) + L(632, D ? 300 : 308, 'Suction', { a: 'end' }) + L(394, 76, 'Hollow fibre, porous membrane', { a: 'middle' });
        if (q.torba) z += L(102, D ? 46 : 44, q.torba); if (p.y === 'm') z += L(212, 34, 'From the aortic cannula');
        // lejant
        const lj = [['Red cells', (x, y) => disk(x, y, 8, 0)], ['Protein', (x, y) => elips(x, y, 5.4, 4, WARN, koyu(WARN, 65), 1.2)], ['Mediator', (x, y) => yol(`M${x} ${y - 6} l5.5 9.5 h-11 Z`, { dolgu: CLIN })], ['K⁺', (x, y) => elips(x, y, 5, 5, INK)]];
        const lx = D ? [12, 100, 180, 280] : [34, 128, 212, 316], ly = D ? 232 : 342; lj.forEach((a, i) => { z += a[1](lx[i] + 4, ly) + S.t(lx[i] + 17, ly + 5, a[0], { c: 'k' }); });
        const G = [['Blood volume', v(q.h), MAVI], ['Haematocrit', v(q.c), CRIT], ['Mediator', v(q.m), CLIN], ['Potassium', v(q.k), INK]];
        return z + G.map((a, i) => D ? gosterge(S, 10 + (i % 2) * 176, 280 + Math.floor(i / 2) * 56, 162, a[1], a[2], a[0]) : gosterge(S, 10 + i * 158, 396, 144, a[1], a[2], a[0])).join('');
      },
      metin: (p) => M[p.y].t
    });
  };

  /* ---------- 14. MUF devresi ---------- */
  VIZ.kl37c_muf = (el) => {
    const dk = saat(); let f = 0, fk = 0, aci = 0;
    return SEKIL.sahne(el, {
      baslik: 'Modified ultrafiltration circuit', vb: [640, 470], vbDar: [360, 400], hareket: true,
      secenek: { id: 'y', ad: 'Method', liste: [{ d: 'a', ad: 'Arteriovenous' }, { d: 'v', ad: 'Venovenous' }] },
      param: [{ id: 'q', ad: 'Relative blood flow', min: 1, max: 3, adim: 1, deger: 1 }, { id: 't', ad: 'Duration', min: 0, max: 20, adim: 1, deger: 6, birim: 'min' }],
      ciz: (S, t, p) => {
        sozcuk(el, 'q', ['slow', 'moderate', 'fast'][p.q - 1]);
        const D = S.dar, d = dk(t), av = p.y === 'a', c = (p.q - 1) / 2, A = kan(1), V = kan(0), kc = av ? A : V, il = S.clamp(p.t / 20, 0, 1) * (0.82 + 0.3 * c), hct = S.clamp(0.4 + 0.42 * il, 0, 0.9), kb = kar(kc, 55 + 40 * il, PAP);
        f += d * (0.06 + 0.12 * c); fk += d * 7.2; aci += d * (60 + 170 * c); if (RM()) f = 0.1;
        const HX = (x, y) => [345 + 0.78 * x, 94 + 0.78 * y], cal = av ? c : 0; let s = '';
        s += g(345, 94, 0.78, kalp(S, { b: Math.max(0, Math.sin(fk)), beyin: 13 }));
        // beyin dalı: akım inceliyor
        const KR = [...YK.karotis].map((q) => HX(...q)); s += akim(S, KR, t * 0.5, { n: 2, r: 5.2 - 3.6 * cal });
        if (av) { const GERI = [[250, 20], [200, 8], [160, 17], [138, 30], [124, 52], [116, 64]].map((q) => HX(...q)); s += akim(S, GERI, t * 0.35, { n: 4, r: 1.6 + 4.6 * c, renk: INK }); }
        else s += akim(S, [[150, 112], [128, 88], [124, 56], [140, 30], [188, 13], [250, 20]].map((q) => HX(...q)), t * 0.4, { n: 4, r: 4.4 });
        const AH = av ? [[434, 146], [415, 121], [415, 34], [144, 34], [144, 330]] : [[389, 104], [389, 34], [144, 34], [144, 330]];
        s += hortum(S, AH, ac(kc, 88), 10) + akim(S, AH, f, { duz: 1, n: 8, r: 3.8 }) + (av ? yol('M415 122 L434 146', { renk: INK, w: 13 }) + yol('M416 123 L433 145', { renk: ac(A, 84), w: 8 }) : yol('M389 92 V116', { renk: INK, w: 13 }) + yol('M389 93 V115', { renk: ac(V, 84), w: 8 }));
        // rezervuar → oksijenatör → filtre hattı
        s += hortum(S, [[56, 188], [56, 216]], V, 9) + hortum(S, [[56, 312], [56, 326], [142, 326]], ac(CRIT, 70), 9) + akim(S, [[56, 316], [56, 326], [142, 326]], f * 1.2, { duz: 1, n: 3, r: 3.4 });
        s += torba(34, 14, 44, 46, 0.9 - 0.5 * il, PRIME) + yol('M56 70 V90', { renk: MUT, w: 4 }) + elips(56, 100 + ((t * 0.7) % 1) * 24, 3.6, 5, ACC, PAP, 1) + rezervuar(22, 100, 68, 88, 0.62, kar(CRIT, 52, PRIME)) + oksijenator(30, 214, 52, 98, kan(0.8));
        s += hortum(S, [[196, 330], [196, 342], [268, 342], [268, 300]], kb, 10) + pompa(170, 330, 26, aci, ac(kc, 88));
        // ultrafiltre: lif demeti
        s += dik(246, 124, 44, 176, 12, UF, MUT, 2.6) + [254, 261, 268, 275, 282].map((x) => yol(`M${x} 136 V288`, { renk: kb, w: 4 })).join('') + dik(243, 118, 50, 16, 6, MUT) + dik(243, 290, 50, 16, 6, MUT);
        const DV = [[268, 118], [268, 92], [330, 92], [330, 222], [396, 222]]; s += hortum(S, DV, koyu(kb, 92), 10) + akim(S, [[196, 342], [268, 342], [268, 304]], f, { duz: 1, n: 2, r: 3.8 }) + akim(S, DV, f, { duz: 1, n: 5, r: 3.8 });
        s += yol('M290 262 H318 V356', { renk: MUT, w: 10 }) + yol('M290 262 H318 V358', { renk: UF, w: 6 }); for (let i = 0; i < 3; i++) { const q = S.boyunca([[292, 262], [318, 262], [318, 360]], (t * 0.5 + i / 3) % 1); s += elips(q[0], q[1], 2.6, 3.6, koyu(WARN, 80)); }
        s += sise(290, 366, 56, 52, 0.08 + 0.85 * S.clamp(p.t / 20, 0, 1));
        const k = D ? 0.5625 : 1; let z = `<svg x="0" y="0" width="${N(640 * k)}" height="${N(424 * k)}" viewBox="0 0 640 424">${s}</svg>`; const L = (x, y, yy, o = {}) => S.t(x * k, y * k, yy, { c: 'b k', ...o });
        z += L(84, D ? 18 : 32, 'Crystalloid') + L(170, D ? 392 : 386, 'Roller pump', { a: 'middle' }) + L(236, 206, 'Ultrafilter', { a: 'end' }) + L(354, D ? 408 : 400, 'Ultrafiltrate') + L(498, 40, 'To the brain') + L(6, D ? 358 : 350, 'Oxygenator');
        z += L(D ? 306 : 250, 22, av ? 'From the aortic cannula' : 'From the vein', { a: 'middle' });
        const gy = D ? 272 : 440, bit = p.t >= 15;
        return z + gosterge(S, 14, gy, D ? 332 : 290, hct, CRIT, 'Haematocrit (line: target 40%)', { hedef: 0.78 }) + (() => { const x = D ? 14 : 336, w = D ? 332 : 290, y = D ? gy + 58 : gy, X = (v) => x + 3 + (w - 6) * v / 20; return S.t(x, y, `Time${bit ? ': usual end-point range' : ' (dk)'}`, { c: 'b k' }) + dik(x, y + 8, w, 15, 7.5, CHIP, MUT, 1.5) + dik(X(15), y + 10, X(20) - X(15), 11, 5, ac(OK, 60)) + dik(x + 3, y + 12, Math.max(3, X(p.t) - x - 3), 7, 3.5, INK, null, 0, 0.75) + (D ? [0, 15, 20].map((v) => S.t(X(v), y + 40, String(v), { a: v === 20 ? 'end' : v ? 'middle' : undefined, c: 'k m' })).join('') : ''); })();
      },
      metin: (p) => p.t >= 15 ? `<b>End-point.</b> 15–20 minutes or a haematocrit of about 40%. Stop MUF earlier if the patient becomes haemodynamically unstable ${K8(926)}.`
        : p.y === 'v' ? `<b>Venovenous.</b> Blood is taken from the vein, concentrated and returned to the atrium ${K8(926)}.`
          : p.q === 3 ? `<b>High flow.</b> Diastolic run-off into the aortic cannula may steal blood from the brain ${K8(926)}.` : `<b>The slower the flow,</b> the more gradual the volume shift and, most likely, the better it is tolerated ${K8(926)}.`
    });
  };

  /* ---------- 15. MUF verileri ---------- */
  VIZ.kl37c_mufveri = (el) => SEKIL.sahne(el, {
    baslik: 'MUF: systolic blood pressure and cerebral O₂ consumption', vb: [640, 350], vbDar: [360, 370],
    secenek: { id: 'v', ad: 'Data', liste: [{ d: 'k', ad: 'Systolic blood pressure' }, { d: 'o', ad: 'Cerebral O₂ consumption' }] },
    ciz: (S, t, p) => {
      const L = S.dar ? 46 : 66, T = 42, W = S.w - L - 16, H = S.h - T - 62, kb = p.v === 'k', a = kb ? 50 : 0, b = kb ? 110 : 3.5, Y = (v) => T + H * (1 - (v - a) / (b - a)); let s = '';
      (kb ? [50, 70, 90, 110] : [0, 1, 2, 3]).forEach((v) => { s += `<line x1="${L}" x2="${L + W}" y1="${N(Y(v))}" y2="${N(Y(v))}" class="sk-izgara"/>` + S.t(L - 8, Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
      s += S.t(L - (S.dar ? 34 : 0), 18, kb ? 'Systolic blood pressure (mm Hg)' : 'CMRO₂ (mL/100 g/min) · animal data', { c: 'b k' }) + `<path d="M${L} ${T}V${T + H}H${L + W}" class="sk-eksen"/>`;
      if (kb) {
        const cw = Math.min(82, W * 0.17); [['MUF', [76, 96]], ['No MUF', [75, 76]]].forEach(([ad, v], i) => {
          const m = L + W * (0.27 + i * 0.48); v.forEach((q, j) => { const x = m + (j ? 4 : -cw - 4); s += yol(`M${N(x)} ${T + H} V${N(Y(q))} H${N(x + cw)} V${T + H} Z`, { dolgu: j ? ACC : kar(MUT, 55, PAP), renk: j ? koyu(ACC) : MUT, w: 1.6 }) + S.t(x + cw / 2, Y(q) - 8, q + (j && !i ? ' *' : ''), { a: 'middle', c: 'b' }); });
          s += S.t(m, T + H + 20, ad, { a: 'middle', c: 'b k' });
          if (!i) s += S.ok([[m - 4 - cw / 2, Y(84)], [m + 4 + cw * 0.04, Y(94)]], { renk: 'ok', w: 3 });
        });
        s += dik(L + (S.dar ? -30 : 20), S.h - 24, 14, 12, 2, kar(MUT, 55, PAP), MUT, 1.2) + S.t(L + (S.dar ? -10 : 40), S.h - 13, 'At separation', { c: 'k' }) + dik(L + (S.dar ? 66 : 130), S.h - 24, 14, 12, 2, ACC) + S.t(L + (S.dar ? 86 : 150), S.h - 13, 'After 15 min', { c: 'k' }) + S.t(S.w - 14, S.h - 13, '* P < 0.001', { c: 'k m', a: 'end' });
      } else {
        const X = (i) => L + W * (S.dar ? [0.08, 0.31, 0.54] : [0.12, 0.43, 0.74])[i]; ['I', 'II', 'III'].forEach((z, i) => { s += S.t(X(i), T + H + 20, z, { a: 'middle', c: 'b k' }); });
        [['Control', [2.5, 2.7, 2.0], MUT, '7 5', -6], ['Transfusion', [2.4, 2.0, 1.7], MAVI, '2 6', 12], ['MUF', [2.4, 2.4, 3.1], ACC, null, 5]].forEach(([ad, v, c, kes, dy]) => {
          s += yol(S.d(v.map((q, i) => [X(i), Y(q)])), { renk: c, w: ad === 'MUF' ? 4.2 : 3, kesik: kes }) + v.map((q, i) => elips(X(i), Y(q), 5.5, 5.5, c, PAP, 2)).join('') + S.t(X(2) + 11, Y(v[2]) + dy, `${tr(v[2], 1)}${ad === 'MUF' ? '*' : ''} ${ad}`, { c: 'b k', renk: ad === 'MUF' ? 'accent' : ad === 'Control' ? 'muted' : 'basic' });
        });
        s += S.t(L + W / 2, S.h - 13, 'Stage (before and after DHCA)', { a: 'middle', c: 'k' });
      }
      return s;
    },
    metin: (p) => p.v === 'k' ? `At 15 minutes systolic pressure rose by about 20 mm Hg in the MUF group and by about 1 mm Hg in the other ${K8(926)}. The axis starts at 50 mm Hg.` : `In piglets, at stage III the CMRO₂ of the MUF group was significantly higher than in the control and transfusion groups (*) ${K8('926–927')}. The source does not define the stages separately.`
  });
})();
