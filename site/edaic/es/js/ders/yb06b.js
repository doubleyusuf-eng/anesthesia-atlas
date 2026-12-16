/* Yoğun bakım 06b — ECMO mekaniği. Bütün şekiller SEKIL kitiyle; ortak kalp, damar, hortum, pompa ve oksijenatör çizimleri üstte. */
(function () {
  'use strict';
  const VIZ = window.VIZ, SEKIL = window.SEKIL;
  const K = (s) => `[[K8 C2 s. ${s}]]`;
  const n1 = (v) => Math.round(v * 10) / 10;
  const kis = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ara = (a, b, u) => a + (b - a) * u;

  /* ---------- renk ---------- */
  const INK = 'var(--ink)', KAGIT = 'var(--paper)', SOLUK = 'var(--muted)', KIRMIZI = 'var(--crit)', MAVI = 'var(--c-basic)', VURGU = 'var(--accent)', UYARI = 'var(--warn)', MOR = 'var(--c-clin)', IYI = 'var(--ok)';
  const mix = (a, p, b) => `color-mix(in srgb, ${a} ${Math.round(p)}%, ${b})`;
  const kan = (o) => (o >= 0.99 ? KIRMIZI : o <= 0.01 ? MAVI : mix(KIRMIZI, o * 100, MAVI));
  const acik = (c, p = 45) => mix(c, p, KAGIT);
  const KAS = mix(KIRMIZI, 34, KAGIT), KASC = mix(KIRMIZI, 62, INK), PLASTIK = mix(INK, 14, KAGIT), PLASTIKC = mix(INK, 55, KAGIT);

  /* ---------- temel çizim ---------- */
  const P = (d, o = {}) => `<path d="${d}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.5};opacity:${o.o ?? 1};stroke-linecap:${o.uc || 'round'};stroke-linejoin:round${o.da ? ';stroke-dasharray:' + o.da : ''}"/>`;
  const C = (x, y, r, o = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(Math.max(0, r))}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.5};opacity:${o.o ?? 1}"/>`;
  const E = (x, y, rx, ry, o = {}) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}"${o.r ? ` transform="rotate(${n1(o.r)} ${n1(x)} ${n1(y)})"` : ''} style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.5};opacity:${o.o ?? 1}"/>`;
  const R = (x, y, w, h, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${o.r ?? 4}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.5};opacity:${o.o ?? 1}"/>`;
  const G = (x, y, k, s, o) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"${o != null ? ` style="opacity:${o}"` : ''}>${s}</g>`;
  const D = (p) => 'M' + p.map((q) => n1(q[0]) + ' ' + n1(q[1])).join('L');
  /* noktalardan geçen yumuşak eğri (Catmull–Rom örneklemesi) */
  function egri(p, m = 9) {
    const o = [];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
      for (let k = 0; k < m; k++) {
        const u = k / m, u2 = u * u, u3 = u2 * u;
        o.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * u + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * u2 + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * u3)));
      }
    }
    o.push(p[p.length - 1]);
    return o;
  }
  /* damar ağı: önce bütün duvarlar, sonra bütün lümenler; birleşme yerleri temiz kalır. L: [{p, w, c}] */
  function damar(L, duvar = 5) {
    return L.map((d) => P(D(d.p), { s: mix(d.c, 70, INK), w: d.w + duvar, uc: d.uc || 'butt' })).join('')
      + L.map((d) => P(D(d.p), { s: acik(d.c, 50), w: d.w, uc: d.uc || 'butt' })).join('')
      + L.map((d) => (d.w < 8 ? '' : `<g transform="translate(${n1(-d.w * 0.2)} ${n1(-d.w * 0.12)})">${P(D(d.p), { s: KAGIT, w: d.w * 0.16, o: 0.5, uc: 'butt' })}</g>`)).join('');
  }
  /* saydam hortum / kanül */
  function hortum(p, w, c, o = {}) {
    const d = D(p);
    return (o.yeni ? P(d, { s: VURGU, w: w + 11, o: 0.35 }) : '') + P(d, { s: PLASTIKC, w: w + 3.2, uc: 'butt' }) + P(d, { s: KAGIT, w: w + 0.6, uc: 'butt' }) + P(d, { s: acik(c, 78), w: w - 1.6, uc: 'butt' })
      + (o.tel ? P(d, { s: PLASTIKC, w: w, o: 0.28, da: '1.2 5', uc: 'butt' }) : '')
      + `<g transform="translate(${n1(-w * 0.2)} ${n1(-w * 0.16)})">${P(d, { s: KAGIT, w: Math.max(0.8, w * 0.16), o: 0.6, uc: 'butt' })}</g>`;
  }
  const er = (x, y, r, c, a = 0) => E(x, y, r, r * 0.72, { f: c, s: mix(c, 70, INK), w: 0.7, r: a }) + E(x, y, r * 0.42, r * 0.26, { f: mix(c, 65, KAGIT), r: a });
  /* yol boyunca akan eritrositler; hiz: saniyede yolun kaçta kaçı */
  function akan(S, p, t, o) {
    const n = Math.round(o.n ?? 5); let s = '';
    for (let k = 0; k < n; k++) {
      let u = (((t * (o.hiz ?? 0.2) + k / n) % 1) + 1) % 1; if (o.ters) u = 1 - u;
      const q = S.boyunca(p, u), j = o.yay ? Math.sin(k * 2.4 + 1) * o.yay : 0;
      s += er(q[0] + j, q[1] + j * 0.4, o.r || 4, typeof o.c === 'function' ? o.c(k, u) : o.c, k * 47);
    }
    return s;
  }
  const okBas = (a, b, c, w = 2.4, b0 = 8) => {
    const g = Math.atan2(b[1] - a[1], b[0] - a[0]), u = (da) => [b[0] - b0 * Math.cos(g + da), b[1] - b0 * Math.sin(g + da)];
    return P(D([a, [b[0] - 4 * Math.cos(g), b[1] - 4 * Math.sin(g)]]), { s: c, w }) + P(D([b, u(0.5), u(-0.5)]) + 'Z', { f: c });
  };

  /* ---------- kalp: 200 × 200 yerel alan, dört odacıklı kesit; hastanın sağı solda ---------- */
  function kalp(o = {}) {
    const cR = o.cR || MAVI, cL = o.cL || KIRMIZI, lv = o.lv || 1, ks = o.kas || 0, rv = o.rv || 1, ak = o.ak ?? 0.6;
    const dis = 1 + (lv - 1) * 0.75, ic = lv * (1 - 0.2 * ks);
    const olc = (x, y, k, s) => `<g transform="translate(${x} ${y}) scale(${n1(k * 100) / 100}) translate(${-x} ${-y})">${s}</g>`;
    let s = olc(96, 112, dis, P('M52 58C28 64 14 94 22 124C30 154 62 174 96 186C122 196 148 200 162 182C186 152 190 112 176 86C168 70 152 60 130 62C112 52 80 50 52 58Z', { f: KAS, s: KASC, w: 2.2 })
      + P('M104 182C132 188 158 172 170 140', { s: KASC, w: 1.2, o: 0.35 }) + P('M34 138C48 156 70 168 92 176', { s: KASC, w: 1.2, o: 0.35 }));
    s += E(54, 90, 25, 25, { f: acik(cR, 55), s: mix(cR, 65, INK), w: 1.8 });
    s += olc(84, 138, rv, P('M42 122C58 113 84 113 95 120C99 140 110 160 121 174C92 173 56 154 42 122Z', { f: acik(cR, 55), s: mix(cR, 65, INK), w: 1.8 }));
    s += E(142, 85, 25, 16, { f: acik(cL, 50), s: mix(cL, 65, INK), w: 1.8 });
    s += olc(142, 138, ic, P('M117 111C129 104 154 104 165 111C172 130 168 158 149 176C131 164 120 138 117 111Z', { f: acik(cL, 55), s: mix(cL, 65, INK), w: 1.8 })
      + P('M165 150C158 146 155 138 156 132M128 148C134 144 137 138 137 133', { s: KASC, w: 2.4, o: 0.6 }));
    /* kapakçıklar: triküspit ve mitral */
    s += P(`M44 115L${n1(55 - 4 * ks)} ${n1(126 - 8 * ks)}M80 115L${n1(68 + 4 * ks)} ${n1(126 - 8 * ks)}`, { s: KAGIT, w: 4 }) + P(`M44 115L${n1(55 - 4 * ks)} ${n1(126 - 8 * ks)}M80 115L${n1(68 + 4 * ks)} ${n1(126 - 8 * ks)}`, { s: INK, w: 1.8 });
    s += P(`M130 103L${n1(138 + 4 * ks)} ${n1(117 - 9 * ks)}M160 103L${n1(152 - 4 * ks)} ${n1(117 - 9 * ks)}`, { s: KAGIT, w: 4 }) + P(`M130 103L${n1(138 + 4 * ks)} ${n1(117 - 9 * ks)}M160 103L${n1(152 - 4 * ks)} ${n1(117 - 9 * ks)}`, { s: INK, w: 1.8 });
    if (o.aort !== false) {
      s += damar([{ p: egri([[122, 116], [116, 88], [108, 56], [106, 40]]), w: 15, c: o.cA || cL }], 4);
      s += P(`M113 106L${n1(119 - 5 * ak)} ${n1(102 - 7 * ak)}M127 103L${n1(120 + 5 * ak)} ${n1(101 - 7 * ak)}`, { s: INK, w: 2 });
    }
    if (o.pa !== false) s += damar([{ p: egri([[88, 122], [92, 92], [112, 60], [146, 44]]), w: 13, c: cR }], 4);
    return s;
  }

  /* ---------- cihazlar ---------- */
  function pompa(x, y, r, aci, c = MAVI) {
    let s = P(`M${n1(x + r * 0.2)} ${n1(y - r)}L${n1(x + r * 1.25)} ${n1(y - r)}L${n1(x + r * 1.25)} ${n1(y - r * 0.5)}L${n1(x + r * 0.85)} ${n1(y - r * 0.5)}Z`, { f: PLASTIK, s: PLASTIKC, w: 1.8 });
    s += C(x, y, r, { f: PLASTIK, s: PLASTIKC, w: 2.2 }) + C(x, y, r * 0.8, { f: acik(c, 42), s: mix(c, 60, INK), w: 1.2 });
    let k = '';
    for (let i = 0; i < 6; i++) k += `<g transform="rotate(${i * 60})">${P(`M${n1(r * 0.16)} 0C${n1(r * 0.36)} ${n1(-r * 0.04)} ${n1(r * 0.58)} ${n1(r * 0.12)} ${n1(r * 0.68)} ${n1(r * 0.36)}`, { s: PLASTIKC, w: r * 0.11 })}</g>`;
    s += `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(aci % 360)})">${k}</g>`;
    return s + C(x, y, r * 0.2, { f: KAGIT, s: PLASTIKC, w: 2 }) + P(`M${n1(x - r * 0.62)} ${n1(y - r * 0.55)}A${n1(r * 0.84)} ${n1(r * 0.84)} 0 0 1 ${n1(x)} ${n1(y - r * 0.86)}`, { s: KAGIT, w: 2.4, o: 0.75 });
  }
  function oksi(x, y, r, o = {}) {
    const g = o.giren ?? 0, c = o.cikan ?? 1, N = Math.max(5, Math.round(r / 7));
    let s = R(x - 5, y - r - 9, 10, 14, { r: 2, f: PLASTIK, s: PLASTIKC }) + R(x - 5, y + r - 5, 10, 14, { r: 2, f: PLASTIK, s: PLASTIKC });
    s += P(`M${x} ${n1(y - r)}L${n1(x + r)} ${y}L${x} ${n1(y + r)}L${n1(x - r)} ${y}Z`, { f: PLASTIK, s: PLASTIKC, w: 3 });
    const q = r * 0.86, dil = 8;
    for (let i = 0; i < dil; i++) {
      const a = -q + (2 * q * i) / dil, b = -q + (2 * q * (i + 1)) / dil, ha = q - Math.abs(a), hb = q - Math.abs(b);
      s += P(`M${n1(x + a)} ${n1(y - ha)}L${n1(x + b)} ${n1(y - hb)}L${n1(x + b)} ${n1(y + hb)}L${n1(x + a)} ${n1(y + ha)}Z`, { f: acik(kan(ara(g, c, (i + 0.5) / dil)), 58) });
    }
    for (let i = 1; i < N; i++) { const dy = -q + (2 * q * i) / N, h = q - Math.abs(dy) - 2; if (h > 2) s += P(`M${n1(x - h)} ${n1(y + dy)}H${n1(x + h)}`, { s: KAGIT, w: 2.6, o: 0.85 }) + P(`M${n1(x - h)} ${n1(y + dy + 1.4)}H${n1(x + h)}`, { s: PLASTIKC, w: 0.7, o: 0.8 }); }
    if (o.fibrin) [[-0.42, 0.08], [-0.2, -0.28], [0.05, 0.2], [0.22, -0.1], [-0.12, 0.46], [0.36, 0.22], [0.02, -0.5]].forEach(([a, b], i) => { s += E(x + a * r, y + b * r, r * (0.12 + 0.03 * (i % 3)), r * 0.08, { f: mix(UYARI, 45, SOLUK), s: mix(UYARI, 55, INK), w: 1, r: i * 31 }); });
    return s + P(`M${n1(x - r * 0.78)} ${n1(y - r * 0.12)}L${n1(x - r * 0.1)} ${n1(y - r * 0.8)}`, { s: KAGIT, w: 2.4, o: 0.6 });
  }
  function manometre(S, x, y, r, v, o = {}) {
    let s = C(x, y, r, { f: KAGIT, s: PLASTIKC, w: 4 });
    for (let i = -4; i <= 4; i++) { const a = (i * 30 - 90) * Math.PI / 180, b = i % 2 ? 0.74 : 0.66; s += P(D([[x + Math.cos(a) * r * 0.84, y + Math.sin(a) * r * 0.84], [x + Math.cos(a) * r * b, y + Math.sin(a) * r * b]]), { s: SOLUK, w: i ? 1.3 : 2.4 }); }
    const a = (v * 105 - 90) * Math.PI / 180, c = o.soluk ? SOLUK : Math.abs(v) > 0.2 ? KIRMIZI : IYI;
    if (!o.soluk && Math.abs(v) > 0.2) { const b = [x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5]; s += P(`M${x} ${n1(y - r * 0.5)}A${n1(r * 0.5)} ${n1(r * 0.5)} 0 0 ${v > 0 ? 1 : 0} ${n1(b[0])} ${n1(b[1])}`, { s: KIRMIZI, w: 3, o: 0.4 }); }
    s += P(D([[x - Math.cos(a) * r * 0.16, y - Math.sin(a) * r * 0.16], [x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72]]), { s: c, w: 3, o: o.soluk ? 0.45 : 1 });
    return s + C(x, y, r * 0.1, { f: c });
  }
  /* akciğer: 60 × 90 yerel alan (hastanın sağ akciğeri); ayna = sol akciğer */
  function akciger(x, y, k, o = {}) {
    const c = o.kotu ? mix(SOLUK, 45, KAGIT) : mix(KIRMIZI, 22, KAGIT);
    let s = P('M38 2C20 5 4 40 2 72C1 89 14 91 30 85C44 80 55 82 56 70C57 50 56 20 50 8C47 1 43 0 38 2Z', { f: c, s: mix(KIRMIZI, 42, INK), w: 1.8 });
    s += P('M5 52C20 49 34 44 56 30M22 50C30 60 42 66 56 66', { s: mix(KIRMIZI, 42, INK), w: 1, o: 0.6 });
    s += P('M57 42C46 40 36 34 30 20M46 39C36 46 26 54 14 70M42 42C42 54 40 64 34 76M33 28C28 32 22 34 18 40', { s: KAGIT, w: 2.4, o: 0.85 });
    if (o.kotu) [[16, 64], [28, 72], [40, 70], [22, 48], [36, 54], [46, 58], [30, 34], [44, 24], [12, 78], [48, 46]].forEach(([a, b], i) => { s += E(a, b, 4 + (i % 3), 3.2, { f: acik(MAVI, 55), s: mix(MAVI, 55, INK), w: 0.7 }); });
    return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${o.ayna ? -k : k} ${k})">${s}</g>`;
  }
  const cubuk = (x, y, w, h, v, c = VURGU) => R(x, y, w, h, { r: h / 2, f: mix(INK, 8, KAGIT), s: PLASTIKC }) + R(x + 2, y + 2, Math.max(h - 4, (w - 4) * kis(v)), h - 4, { r: h / 2 - 2, f: c }) + P(`M${x + h / 2} ${y + 4.5}H${n1(x + Math.max(h, (w - 4) * kis(v)) - h / 2)}`, { s: KAGIT, w: 1.8, o: 0.45 });
  const halka = (x, y, r, t, c = UYARI) => C(x, y, r + 3 * Math.sin(t * 5), { s: c, w: 3.5, o: 0.9 }) + C(x, y, r + 8 + 4 * Math.sin(t * 5), { s: c, w: 1.5, o: 0.4 });
  /* arter dalgası: 0..1 faz, 0..1 yükseklik */
  const dalga = (f) => { f = ((f % 1) + 1) % 1; return f < 0.14 ? Math.sin((f / 0.14) * Math.PI / 2) : f < 0.4 ? 1 - 0.5 * ((f - 0.14) / 0.26) : f < 0.48 ? 0.5 + 0.1 * Math.sin(((f - 0.4) / 0.08) * Math.PI) : 0.5 * (1 - (f - 0.48) / 0.52); };
  function monitor(S, x, y, w, h, ad, c, f, t) {
    const p = []; for (let i = 0; i <= 110; i++) p.push([x + 10 + ((w - 20) * i) / 110, y + h - 10 - (h - 20) * kis(f(i / 110 * 3.2 + t * 0.9), 0, 1)]);
    let s = R(x, y, w, h, { r: 8, f: mix(INK, 5, KAGIT), s: PLASTIKC, w: 2.4 });
    for (let i = 1; i < 4; i++) s += P(`M${x + 8} ${n1(y + (h * i) / 4)}H${x + w - 8}`, { s: SOLUK, w: 0.7, o: 0.35 });
    return s + P(D(p), { s: c, w: 2.6 }) + S.t(x + 2, y - 7, ad, { c: 'b k' });
  }
  const vurus = (t) => Math.max(0, Math.sin(t * 0.9 * 2 * Math.PI)) ** 1.2;

  /* ---------- birden çok seçenek grubu olan sahne ---------- */
  function sahneEk(el, cfg) {
    const q = {}; cfg.ek.forEach((g) => { q[g.id] = g.liste[0].d; });
    const kapat = SEKIL.sahne(el, { ...cfg, ciz: (S, t, p) => cfg.ciz(S, t, { ...p, ...q }), metin: (p, t) => cfg.metin({ ...p, ...q }, t) });
    const ust = el.querySelector('.sk-ust'), ilk = ust.firstElementChild;
    const grup = (ad, ic) => { const d = document.createElement('div'); d.className = 'yb06b-grup'; d.innerHTML = `<span>${ad}</span>`; if (typeof ic === 'string') d.insertAdjacentHTML('beforeend', ic); else d.append(ic); return d; };
    ust.append(grup(cfg.secenek.ad, ilk));
    cfg.ek.forEach((g) => ust.append(grup(g.ad, `<div class="seg" role="group" aria-label="${g.ad}">${g.liste.map((o, i) => `<button type="button" data-yb="${g.id}" data-yd="${o.d}" aria-pressed="${!i}">${o.ad}</button>`).join('')}</div>`)));
    const tik = (e) => { const b = e.target.closest('[data-yb]'); if (!b) return; q[b.dataset.yb] = b.dataset.yd; el.querySelectorAll(`[data-yb="${b.dataset.yb}"]`).forEach((z) => z.setAttribute('aria-pressed', z === b)); el.querySelector('[data-s][aria-pressed="true"]').click(); };
    el.addEventListener('click', tik);
    return () => { el.removeEventListener('click', tik); kapat(); };
  }

  /* ========== 1. POMPA ========== */
  const pompaQ = (p) => kis((0.35 + 0.65 * p.d) * (0.1 + 0.9 * p.v) * (0.35 + 0.65 * p.c) * (1 - 0.5 * p.a));
  VIZ.yb06b_pompa = (el) => SEKIL.sahne(el, {
    vb: [640, 310], vbDar: [360, 425], hareket: true, baslik: 'Flujo entre vena, bomba, oxigenador y arteria',
    param: [{ id: 'd', ad: 'rpm relativas', min: 0, max: 1, adim: 0.05, deger: 0.5 }, { id: 'v', ad: 'Llenado venoso', min: 0, max: 1, adim: 0.05, deger: 0.6 }, { id: 'a', ad: 'Presión arterial', min: 0, max: 1, adim: 0.05, deger: 0.4 }, { id: 'c', ad: 'Ø int. de cánula', min: 0, max: 1, adim: 0.05, deger: 0.5 }],
    ciz: (S, t, p) => {
      const dar = S.dar, Q = pompaQ(p), vx = dar ? 52 : 74, ax = dar ? 308 : 574, kw = 7 + 8 * p.c, ema = p.v < 0.25 ? 1 : 0;
      const px = dar ? 122 : 262, py = dar ? 330 : 196, pr = dar ? 34 : 40, ox = dar ? 226 : 420, oy = dar ? 322 : 140, or = dar ? 46 : 54;
      let s = '';
      /* ven: dolumla genişleyen duvar, boşken kanüle yapışır */
      const hw = 13 + 19 * p.v, ic = (y) => Math.max(kw / 2 + 2, hw * (1 - ema * 0.75 * Math.exp(-(((y - 128) / 34) ** 2))) + ema * Math.sin(t * 26 + y * 0.2) * 0.9);
      const sol = [], sag = []; for (let y = 32; y <= 236; y += 6) { sol.push([vx - ic(y), y]); sag.push([vx + ic(y), y]); }
      s += P(D(sol.concat(sag.slice().reverse())) + 'Z', { f: acik(MAVI, 42) }) + P(D(sol), { s: mix(MAVI, 70, INK), w: 3.4 }) + P(D(sag), { s: mix(MAVI, 70, INK), w: 3.4 });
      s += akan(S, [[vx - hw * 0.62, 36], [vx - hw * 0.55, 112]], t, { n: Math.round(1 + 4 * p.v), hiz: 0.12 + 0.5 * Q, c: MAVI, r: 4.4 }) + akan(S, [[vx + hw * 0.62, 232], [vx + hw * 0.55, 118]], t + 0.4, { n: Math.round(1 + 4 * p.v), hiz: 0.12 + 0.5 * Q, c: MAVI, r: 4.4 });
      /* arter basıncı akışı etkiler */
      const aw = 30, dv = 6;
      s += damar([{ p: [[ax, 32], [ax, 236]], w: aw, c: KIRMIZI }], dv);
      const inf = egri(dar ? [[vx, 112], [vx, 200], [vx + 4, 270], [vx + 30, 322], [px - pr + 4, py + 2]] : [[vx, 112], [vx, 200], [vx + 24, 262], [vx + 100, 268], [px - pr + 6, py + 8]]);
      const ara1 = egri(dar ? [[px + pr * 1.2, py - pr * 0.75], [px + pr * 1.6, py - 18], [ox - or + 2, oy]] : [[px + pr * 1.2, py - pr * 0.75], [px + 72, 158], [ox - or + 2, oy]]);
      const ouf = egri(dar ? [[ox + or - 2, oy], [ax - 14, 312], [ax, 262], [ax, 200], [ax, 108]] : [[ox + or - 2, oy], [520, 168], [550, 226], [ax, 226], [ax, 108]]);
      s += hortum(inf, kw, MAVI, { tel: 1 }) + hortum(ara1, kw, MAVI) + hortum(ouf, Math.min(kw, aw - 4), KIRMIZI, { tel: 1 });
      for (let i = 0; i < 4; i++) s += C(vx + (i % 2 ? 2 : -2), 118 + i * 11, 1.9, { f: INK });
      s += akan(S, inf, t, { n: 9, hiz: 0.04 + 0.42 * Q, c: MAVI, r: 3.4 }) + akan(S, ara1, t, { n: 3, hiz: 0.1 + 1.1 * Q, c: MAVI, r: 3.4 }) + akan(S, ouf, t, { n: 9, hiz: 0.04 + 0.42 * Q, c: KIRMIZI, r: 3.4 });
      s += pompa(px, py, pr, t * (90 + 620 * p.d)) + oksi(ox, oy, or);
      if (p.d > 0.75) { for (let i = 0; i < 9; i++) { const g = i * 0.7 + t * 5, r = pr * (0.45 + 0.3 * ((i * 37) % 10) / 10), x = px + Math.cos(g) * r, y = py + Math.sin(g) * r; s += P(`M${n1(x - 4)} ${n1(y + 2)}L${n1(x + 1)} ${n1(y - 4)}L${n1(x + 4)} ${n1(y + 3)}Z`, { f: KIRMIZI, s: KAGIT, w: 0.8 }); } s += S.t(px, dar ? 408 : 142, 'Riesgo de hemólisis', { a: 'middle', c: 'b k', renk: 'crit' }); }
      s += S.t(vx, 19, 'Vena: precarga', { a: 'middle', c: 'b k' }) + S.t(ax, 19, 'Arteria: poscarga', { a: 'middle', c: 'b k' });
      s += dar ? S.t(74, 258, 'Cánula de drenaje', { c: 'k' }) + S.t(288, 284, 'Retorno', { a: 'end', c: 'k' }) : S.t(112, 296, 'Cánula de drenaje', { c: 'k' }) + S.t(512, 104, 'Cánula de retorno', { a: 'middle', c: 'k' });
      s += S.t(px + (dar ? 0 : 6), dar ? 388 : 256, 'Bomba', { a: 'middle', c: 'k' }) + S.t(ox, dar ? 392 : 220, 'Oxigenador', { a: 'middle', c: 'k' });
      const gx = dar ? 100 : 350, gy = dar ? 128 : 264, gw = dar ? 160 : 220;
      s += S.t(gx + gw / 2, gy - 9, 'Flujo de ECMO', { a: 'middle', c: 'b' }) + cubuk(gx, gy, gw, 18, Q, KIRMIZI) + S.t(gx, gy + 34, 'bajo', { c: 'k m' }) + S.t(gx + gw, gy + 34, 'alto', { a: 'end', c: 'k m' });
      return s;
    },
    metin: (p) => (p.v < 0.25 ? `<b>Precarga baja.</b> La pared de la vena se adhiere a la cánula y el flujo cae. En lugar de subir la velocidad, corrija la precarga. ${K('1142, 1147')}`
      : p.d > 0.75 ? `<b>Velocidad alta.</b> El flujo puede aumentar, pero también el riesgo de hemólisis. Mantenga la precarga y reduzca la poscarga para lograr el mismo flujo con una velocidad menor. ${K(1142)}`
        : p.a > 0.65 ? `<b>Hipertensión.</b> A la misma velocidad la poscarga aumentó y el flujo disminuyó. ${K(1142)}`
          : p.c < 0.25 ? `<b>Cánula estrecha.</b> A la misma velocidad el flujo es bajo. El diámetro interno de la cánula, junto con el volumen venoso, es el principal determinante del flujo. ${K(1142)}`
            : `En la consola solo se modifica la velocidad; el flujo lo determinan conjuntamente el llenado, la poscarga y el diámetro de la cánula. La mayoría de los centros empieza con 2,2–2,4 L/min/m². ${K(1142)}`)
  });

  /* ========== 2. OKSİJENATÖR ========== */
  function dugme(S, x, y, r, u, ad, deger) {
    const a = (-130 + 260 * u - 90) * Math.PI / 180; let s = '';
    for (let i = 0; i <= 8; i++) { const g = (-130 + 32.5 * i - 90) * Math.PI / 180; s += P(D([[x + Math.cos(g) * (r + 3), y + Math.sin(g) * (r + 3)], [x + Math.cos(g) * (r + 7), y + Math.sin(g) * (r + 7)]]), { s: SOLUK, w: 1.6 }); }
    s += C(x, y, r, { f: mix(INK, 26, KAGIT), s: PLASTIKC, w: 2 }) + C(x, y, r * 0.72, { f: KAGIT, s: PLASTIKC, w: 1 }) + P(D([[x + Math.cos(a) * r * 0.2, y + Math.sin(a) * r * 0.2], [x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92]]), { s: VURGU, w: 4 });
    return s + S.t(x, y - r - 13, ad, { a: 'middle', c: 'b k' }) + S.t(x, y + r + 19, deger, { a: 'middle', c: 'k' });
  }
  VIZ.yb06b_oksijenator = (el) => SEKIL.sahne(el, {
    vb: [640, 355], vbDar: [360, 490], hareket: true, baslik: 'Intercambio de gases en el oxigenador de membrana',
    secenek: { id: 'm', ad: 'Membrana', liste: [{ d: 'y', ad: 'Membrana nueva' }, { d: 'f', ad: 'Fibrina acumulada' }] },
    param: [{ id: 'o', ad: 'FiO₂ de barrido', min: 21, max: 100, adim: 1, deger: 60, birim: '%' }, { id: 'g', ad: 'Flujo de barrido', min: 1, max: 5, adim: 0.5, deger: 3, birim: 'L/min' }],
    ciz: (S, t, p) => {
      const dar = S.dar, fb = p.m === 'f', fo = (p.o - 21) / 79, vr = fb ? 0.4 : 1, cik = (0.45 + 0.55 * fo) * (fb ? 0.6 : 1), gk = ((p.g - 1) / 4 * 0.75 + 0.25) * vr;
      const x0 = dar ? 34 : 196, x1 = dar ? 326 : 596, y0 = dar ? 176 : 62, y1 = y0 + 238, sat = [0, 1, 2, 3].map((i) => y0 + 46 + i * 50);
      let s = `<defs><linearGradient id="yb06b-oks-g" x1="0" x2="1"><stop offset="0" style="stop-color:${acik(MAVI, 48)}"/><stop offset=".3" style="stop-color:${acik(kan(cik * 0.35), 48)}"/><stop offset="1" style="stop-color:${acik(kan(cik), 50)}"/></linearGradient><linearGradient id="yb06b-oks-t" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${mix(IYI, 22, KAGIT)}"/><stop offset=".35" style="stop-color:var(--paper)"/><stop offset="1" style="stop-color:${mix(IYI, 34, KAGIT)}"/></linearGradient></defs>`;
      /* gaz karıştırıcı ve hortumu */
      const gh = dar ? [[300, 100], [338, 118], [338, 200], [338, y1 - 30]] : [[75, 84], [80, 38], [130, 30], [560, 30], [608, 42], [612, 100], [612, y1 - 30]];
      s += hortum(egri(gh), 9, mix(IYI, 55, KAGIT));
      s += dar ? R(14, 8, 300, 112, { r: 12, f: PLASTIK, s: PLASTIKC, w: 2.2 }) : R(10, 78, 132, 222, { r: 12, f: PLASTIK, s: PLASTIKC, w: 2.2 });
      s += dugme(S, dar ? 92 : 76, dar ? 62 : 138, 22, fo, 'FiO₂', Math.round(p.o) + '\x25') + dugme(S, dar ? 232 : 76, dar ? 62 : 244, 22, (p.g - 1) / 4, 'Flujo de gas', String(p.g).replace('.', ',') + ' L/min');
      /* gövde */
      s += R(x0 - 8, y0 - 8, x1 - x0 + 16, y1 - y0 + 16, { r: 14, f: PLASTIK, s: PLASTIKC, w: 2.4 }) + `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="8" style="fill:url(#yb06b-oks-g)"/>`;
      /* kan: tübüllerin çevresinden geçen eritrositler */
      const hiz = fb ? 0.05 : 0.1;
      [0, 1, 2, 3, 4].forEach((r) => { const n = dar ? 6 : 9; for (let k = 0; k < n; k++) { const u = (t * hiz + (k + (r % 2) * 0.5) / n) % 1, y = (r ? sat[r - 1] + 25 : y0 + 12) + Math.sin(u * 14 + r) * 4; if (r) s += er(x0 + 8 + u * (x1 - x0 - 16), y, 6.2, kan(kis(cik * Math.min(1, u * 1.5))), k * 40 + t * 20); } });
      /* tübüller, içlerinde sağdan sola gaz */
      sat.forEach((y, j) => {
        s += `<rect x="${x0 - 10}" y="${y - 11}" width="${x1 - x0 + 20}" height="22" rx="11" style="fill:url(#yb06b-oks-t);stroke:${PLASTIKC};stroke-width:1.8"/>` + E(x1 + 8, y, 4, 9, { f: mix(IYI, 40, KAGIT), s: PLASTIKC, w: 1.2 });
        const nO = Math.round((dar ? 3 : 5) * (0.4 + 0.6 * fo) + fo * 2), nC = Math.round((dar ? 5 : 8) * gk);
        for (let k = 0; k < nO + 2; k++) { const u = (t * 0.14 + k / (nO + 2) + j * 0.07) % 1; s += C(x1 - u * (x1 - x0), y - 4, 2.8, { f: KAGIT, s: KIRMIZI, w: 1.8 }); }
        const gO = Math.round(nO * vr);
        for (let k = 0; k < gO; k++) { const u = (t * 0.45 + k * 0.37 + j * 0.2) % 1, x = x0 + 30 + ((k + 0.5) / gO) * (x1 - x0 - 60) + u * 12, yon = (k + j) % 2 ? 1 : -1; s += C(x, y + yon * (6 + u * 18), 3, { f: KAGIT, s: KIRMIZI, w: 1.9, o: 1 - u * 0.6 }); }
        for (let k = 0; k < nC; k++) { const u = (t * (0.2 + 0.35 * gk) + k * 0.29 + j * 0.13) % 1, x = x0 + 18 + ((k + 0.2) / nC) * (x1 - x0 - 50), yon = (k + j) % 2 ? -1 : 1; s += u < 0.5 ? C(x, y + yon * (25 - u * 40), 3, { f: MOR }) : C(x - (u - 0.5) * 60, y + 4, 3, { f: MOR, o: 1.6 - u }); }
        if (fb) for (let k = 0; k < 5; k++) s += P(`M${n1(x0 + 24 + k * (x1 - x0 - 60) / 4.4 + j * 9)} ${y - 13}q6 -9 14 -3q9 -5 13 3q6 7 -3 9q-13 5 -22 0q-9 -3 -2 -9Z`, { f: mix(UYARI, 42, SOLUK), s: mix(UYARI, 50, INK), w: 1, o: 0.95 });
      });
      s += S.t(x0 + 6, y0 + 20, 'Entra sangre', { c: 'b k' }) + S.t(x1 - 6, y0 + 20, p.o >= 100 && !fb ? (dar ? 'PO₂ normalmente >300 mmHg' : 'Salida de sangre: PO₂ habitualmente >300 mmHg') : 'Sale sangre', { a: 'end', c: 'b k' });
      s += dar ? S.t(26, 146, 'Gas de barrido', { c: 'k' }) + okBas([124, 142], [300, 142], IYI, 2) : S.t(300, 20, 'Gas de barrido', { a: 'middle', c: 'k' }) + okBas([352, 15], [420, 15], IYI, 2);
      /* basınç farkı ve lejant */
      const by = y1 + 24, kal = fb ? 8 : 2.6;
      s += okBas([x0 + 4, by], [x1 - 4, by], fb ? KIRMIZI : SOLUK, kal, fb ? 20 : 9) + S.t((x0 + x1) / 2, by + (fb ? 24 : 20), fb ? 'Gradiente de presión ↑' : 'Gradiente de presión', { a: 'middle', c: 'k' });
      const lx = dar ? 34 : 20, ly = dar ? 480 : 330;
      return s + C(lx, ly - 5, 5, { f: KAGIT, s: KIRMIZI, w: 2.2 }) + S.t(lx + 10, ly, 'O₂', { c: 'b k' }) + C(lx + 52, ly - 5, 5, { f: MOR }) + S.t(lx + 62, ly, 'CO₂', { c: 'b k' });
    },
    metin: (p) => (p.m === 'f' ? `<b>Fibrina y coágulo.</b> La diferencia de presión a través de la membrana aumenta. ${K('1143, 1147')} La PO₂ postoxigenador desciende o la PCO₂ sube; considere cambiar el oxigenador. ${K('1147–1148')}`
      : p.o >= 100 ? `<b>O₂ al 100%.</b> La PO₂ tras el oxigenador suele ser >300 mmHg. La eliminación de CO₂, en cambio, se ajusta con el flujo de gas. ${K(1143)}`
        : `<b>Dos mandos distintos.</b> La FiO₂ gobierna el O₂ que pasa a la sangre y el flujo de gas (rango habitual 1–5 L/min) el CO₂ que se elimina. ${K(1143)}`)
  });

  /* ========== 3. VV: ŞANT VE RESİRKÜLASYON ========== */
  VIZ.yb06b_vv = (el) => {
    const hesap = (p) => { const qe = Math.min(p.q, p.e * (1 - p.r / 100)); return { qe, f: qe / p.q, g: p.e - qe }; };
    const kapat = SEKIL.sahne(el, {
      vb: [640, 410], vbDar: [360, 560], hareket: true, baslik: 'Mezcla de sangre en la aurícula derecha en la ECMO VV',
      secenek: { id: 'k', ad: 'Cánula', liste: [{ d: 'iki', ad: 'Dos cánulas' }, { d: 'av', ad: 'Avalon (doble luz)' }] },
      param: [{ id: 'q', ad: 'Gasto cardiaco', min: 3, max: 10, adim: 0.5, deger: 6, birim: 'L/min' }, { id: 'e', ad: 'Flujo de ECMO', min: 2, max: 6, adim: 0.5, deger: 4, birim: 'L/min' }, { id: 'r', ad: 'Mínima recirculación', min: 0, max: 50, adim: 5, deger: 30, birim: '%' }],
      ciz: (S, t, p) => {
        const { qe, f, g } = hesap(p), av = p.k === 'av', cP = kan(f), dogal = Math.max(0, p.q - qe);
        let s = akciger(350, 16, 1.5, { ayna: true, kotu: true });
        s += damar([{ p: [[112, 0], [112, 140]], w: 46, c: MAVI }, { p: [[112, 410], [112, 240]], w: 50, c: MAVI }], 6);
        s += damar([{ p: egri([[228, 214], [240, 160], [246, 112], [282, 84]]), w: 30, c: cP }, { p: egri([[262, 98], [290, 110], [312, 132]]), w: 12, c: cP }, { p: egri([[276, 86], [296, 66], [308, 48]]), w: 12, c: cP }], 6);
        /* sağ ventrikül ve sağ atriyum: kas duvarı + boşluk */
        s += P('M170 182C210 160 268 184 276 240C282 300 246 356 196 356C172 350 160 300 158 250Z', { f: KAS, s: KASC, w: 2.4 }) + P('M180 200C212 180 252 198 258 244C262 292 232 336 198 338C180 318 174 284 172 252Z', { f: acik(cP, 44), s: mix(cP, 60, INK), w: 1.6 });
        s += P('M202 336C206 316 214 304 226 296M236 318C234 304 238 292 246 284', { s: KASC, w: 4, o: 0.55 });
        s += P('M52 190C50 142 84 122 118 124C156 126 184 152 184 194C184 238 152 262 112 260C74 258 54 232 52 190Z', { f: acik(kan(f * 0.75), 40), s: KASC, w: 6 });
        s += P('M92 127H134', { s: acik(MAVI, 46), w: 9, uc: 'butt' }) + P('M90 258H134', { s: acik(MAVI, 46), w: 10, uc: 'butt' }) + P('M178 204V246', { s: acik(cP, 44), w: 16, uc: 'butt' });
        s += P('M172 203L200 214M172 247L200 238', { s: KAGIT, w: 6 }) + P('M172 203L200 214M172 247L200 238', { s: INK, w: 2.6 });
        s += damar([{ p: egri([[232, 212], [240, 172], [244, 140]]), w: 28, c: cP }], 0);
        const son = [[178, 226], [214, 256], [232, 210], [242, 150], [252, 108], [290, 84]];
        const jet = av ? egri([[124, 190], [150, 208], ...son]) : egri([[122, 152], [146, 190], ...son]);
        const geri = av ? egri([[124, 190], [140, 222], [130, 252], [116, 276]]) : egri([[122, 152], [86, 176], [82, 220], [104, 252]]);
        /* kanüller */
        if (av) {
          s += hortum([[106, 0], [106, 300]], 12, MAVI, { tel: 1 }) + hortum([[119, 0], [119, 200]], 11, KIRMIZI, { tel: 1 });
          [44, 60, 76, 92, 268, 280, 292].forEach((y) => { s += E(106, y, 3.6, 4.6, { f: INK }); });
          s += E(123, 190, 4.6, 7.5, { f: KIRMIZI, s: INK, w: 1.6 }) + P('M99 300Q106 312 113 300Z', { f: PLASTIK, s: PLASTIKC });
        } else {
          s += hortum([[104, 410], [106, 250]], 15, MAVI, { tel: 1 }) + hortum([[122, 0], [122, 150]], 14, KIRMIZI, { tel: 1 });
          [258, 270, 282, 294].forEach((y, i) => { s += E(105 + (i % 2 ? 3 : -3), y, 2.8, 3.8, { f: INK }); });
        }
        /* akımlar */
        
        if (dogal > 0.001) s += akan(S, egri([[94, 4], [88, 110], [100, 160], [150, 214], ...son]), t, { n: 3 + dogal * 1.2, hiz: 0.16, c: MAVI, r: 5 }) + akan(S, egri([[130, 406], [130, 280], [146, 236], ...son]), t + 1, { n: 3 + dogal * 1.2, hiz: 0.16, c: MAVI, r: 5 });
        s += akan(S, jet, t, { n: 3 + qe * 2.4, hiz: 0.2, c: KIRMIZI, r: 5, yay: 3 });
        if (g > 0.001) s += P(D(geri), { s: KIRMIZI, w: 2 + g * 5, o: 0.35 }) + akan(S, geri, t, { n: 1 + g * 4, hiz: 0.5, c: KIRMIZI, r: 4.4 }) + okBas(geri[geri.length - 4], geri[geri.length - 1], KIRMIZI, 3, 11);
        s += akan(S, av ? [[106, 280], [106, 4]] : [[106, 254], [104, 408]], t, { n: 8, hiz: 0.1 * p.e, c: (k) => (k % 8 < Math.round(g / p.e * 8) ? KIRMIZI : MAVI), r: 3.6 }) + akan(S, av ? [[119, 4], [121, 190]] : [[122, 4], [122, 148]], t, { n: 6, hiz: 0.13 * p.e, c: KIRMIZI, r: 3.6 });
        s += S.t(80, 24, 'VCS', { a: 'end', c: 'b k' }) + S.t(80, 398, 'VCI', { a: 'end', c: 'b k' }) + S.t(4, 184, ['Aurícula', 'derecha'], { c: 'b k' }) + S.t(216, 378, 'Ventrículo derecho', { a: 'middle', c: 'b k' }) + S.t(194, 120, ['Arteria', 'pulmonar'], { a: 'middle', c: 'b k' }) + S.t(254, 172, 'Tricúspide', { c: 'k' }) + S.t(296, 14, 'Pulmón', { a: 'middle', c: 'b k' });
        s += av ? S.t(142, 24, 'Cánula Avalon', { c: 'k' }) : S.t(142, 24, 'Retorno (VYI dcha.)', { c: 'k' }) + S.t(144, 400, 'Drenaje (femoral)', { c: 'k' });
        s += P('M256 176L200 206', { s: SOLUK, w: 1 });
        /* pulmoner artere giden kanın büyütülmüş kesiti */
        const dar = S.dar, cx = dar ? 72 : 490, cy = dar ? 482 : 112, cr = dar ? 60 : 84;
        s += C(cx, cy, cr, { f: acik(cP, 24), s: mix(cP, 60, INK), w: 6 });
        const N = 37, kir = Math.round(N * f); let k = 0, h = '';
        for (let hal = 0; hal < 4; hal++) for (let i = 0; i < (hal ? hal * 6 : 1); i++, k++) { const a = (i / (hal * 6 || 1)) * 2 * Math.PI + hal * 0.3 + t * 0.12, r = hal * cr * 0.265; h += er(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cr * 0.115, (k * 23) % N < kir ? KIRMIZI : MAVI, k * 30); }
        s += h;
        const bx = dar ? 148 : 386, by = dar ? 446 : 250, bw = dar ? 200 : 236;
        s += S.t(dar ? 148 : cx, dar ? 424 : 18, 'Sangre a la arteria pulmonar', { a: dar ? undefined : 'middle', c: 'b k' });
        s += S.t(bx, by + 12, `Del circuito: ${Math.round(f * 100)}%`, { c: 'k' }) + cubuk(bx, by + 20, bw, 16, f, KIRMIZI);
        s += S.t(bx, by + 60, `Reaspirada: ${Math.round(100 * g / p.e)}%`, { c: 'b k' }) + S.t(bx, by + 79, `Flujo efectivo: ${(+qe.toFixed(3)).toString().replace('.', ',')} L/min`, { c: 'k m' });
        return s;
      },
      metin: (p) => { const { qe } = hesap(p); return (p.k === 'av' ? `<b>Avalon.</b> Los orificios de aspiración están en las venas cavas y el chorro de retorno se dirige a la válvula tricúspide; la recirculación es mínima. ${K('1144, 1146')} ` : '') + (p.r > 0 && qe < p.q ? `<b>Recirculación.</b> La sangre da vueltas en el circuito y la proporción que llega al paciente disminuye. ${K(1143)} ` : '') + (qe >= p.q ? `En el modelo toda la sangre que va al ventrículo derecho pasó por el circuito. ${K(1143)}` : p.q >= p.e ? `El gasto nativo alcanzó o superó el flujo del circuito; la sangre restante atraviesa el pulmón como un cortocircuito. ${K(1143)}` : `El flujo de ECMO es mayor que el gasto, pero al restar la recirculación el flujo efectivo no basta. ${K(1143)}`); }
    });
    /* kanül değişince resirkülasyon kaydırıcısı temsili değere gider */
    const tik = (e) => { const b = e.target.closest('[data-s]'); if (!b) return; const k = el.querySelector('input[data-k="r"]'); k.value = b.dataset.s === 'av' ? 5 : 30; k.dispatchEvent(new Event('input', { bubbles: true })); };
    el.addEventListener('click', tik);
    return () => { el.removeEventListener('click', tik); kapat(); };
  };

  /* ========== 4. HARLEQUIN ========== */
  const H4 = (() => {
    const ao = egri([[172, 262], [166, 214], [178, 174], [212, 152], [246, 166], [258, 212], [259, 300], [257, 394]], 10);
    let L = 0; const kum = ao.map((q, i) => { if (i) L += Math.hypot(q[0] - ao[i - 1][0], q[1] - ao[i - 1][1]); return L; });
    const s = kum.map((v) => v / L);
    const yer = (x, y) => { let b = 0, m = 1e9; ao.forEach((q, i) => { const d = Math.hypot(q[0] - x, q[1] - y); if (d < m) { m = d; b = i; } }); return s[b]; };
    return { ao, s, sBr: yer(184, 168), sSK: yer(210, 152), sSS: yer(238, 160), sBo: yer(259, 345) };
  })();
  const harOx = (p) => {
    const iyi = p.ak === 'bueno', lv = iyi ? 1 : p.c === 'vav' ? 0.88 : 0, m = ara(0, 0.66, p.e), mer = p.c === 'mer';
    const ox = (s) => (mer || !p.e ? 1 : ara(lv, 1, kis((s - m) / 0.09 + 0.5)));
    return { lv, m, ox, mer, sag: ox(H4.sBr), sk: ox(H4.sSK), sol: ox(H4.sSS), kor: ox(0.02) };
  };
  const oAd = (o) => (o > 0.7 ? 'O₂ alto' : o < 0.3 ? 'O₂ bajo' : 'O₂ mixto');
  function siringa(x, y, w, c) {
    return R(x + 14, y, w - 40, 22, { r: 4, f: KAGIT, s: PLASTIKC, w: 2 }) + R(x + 16, y + 2, (w - 44) * 0.78, 18, { r: 3, f: acik(c, 80) }) + R(x + 16 + (w - 44) * 0.78, y + 1, 6, 20, { r: 1, f: PLASTIKC })
      + P(`M${n1(x + 22 + (w - 44) * 0.78)} ${y + 11}H${x + w - 6}M${x + w - 6} ${y + 2}V${y + 20}`, { s: PLASTIKC, w: 4 }) + P(`M${x} ${y + 11}H${x + 14}`, { s: PLASTIKC, w: 3 }) + [0.2, 0.4, 0.6].map((u) => P(`M${n1(x + 16 + (w - 44) * u)} ${y + 3}v6`, { s: INK, w: 1, o: 0.6 })).join('') + P(`M${x + 18} ${y + 5}h${n1((w - 44) * 0.6)}`, { s: KAGIT, w: 2, o: 0.5 });
  }
  VIZ.yb06b_harlequin = (el) => sahneEk(el, {
    vb: [640, 500], vbDar: [360, 600], hareket: true, baslik: 'Nube de mezcla en la ECMO VA femoral',
    secenek: { id: 'ak', ad: 'Pulmón nativo', liste: [{ d: 'kotu', ad: 'Malo' }, { d: 'bueno', ad: 'Bueno' }] },
    ek: [{ id: 'c', ad: 'Solución', liste: [{ d: 'ninguna', ad: 'Ninguna' }, { d: 'vav', ad: 'VAV' }, { d: 'mer', ad: 'Central' }] }],
    param: [{ id: 'e', ad: 'Eyección del VI', min: 0, max: 1, adim: 0.05, deger: 0.7 }],
    ciz: (S, t, p) => {
      const H = harOx(p), { ox, m, mer } = H, ao = H4.ao, dar = S.dar, kotu = p.ak === 'kotu';
      let s = akciger(52, 206, 1.15, { kotu }) + akciger(346, 206, 1.15, { kotu, ayna: true });
      /* pulmoner ven → sol atriyum */
      s += damar([{ p: egri([[300, 252], [240, 250], [196, 248]]), w: 9, c: kan(H.lv) }], 3);
      /* beyin */
      const bey = (c, k) => `<g transform="translate(176 46) scale(${k} 1)">${P('M1 -36C22 -42 44 -28 48 -8C52 12 44 28 26 32C16 34 6 32 1 28Z', { f: acik(c, 42), s: mix(c, 60, INK), w: 2 })}${P('M8 -24C18 -30 26 -24 22 -16C34 -20 40 -8 32 -4M6 -6C16 -10 22 -2 16 4C26 0 36 8 28 16M8 14C14 10 20 16 16 24', { s: mix(c, 60, INK), w: 1.5, o: 0.7 })}</g>`;
      s += bey(kan(H.sag), -1) + bey(kan(H.sk), 1);
      /* dallar ve aorta */
      const dal = [
        { p: egri([[184, 170], [172, 146], [160, 130]]), w: 13, c: kan(H.sag) }, { p: egri([[160, 132], [154, 104], [156, 76]]), w: 8, c: kan(H.sag) },
        { p: egri([[162, 132], [112, 124], [62, 136], [30, 178], [24, 258]]), w: 9, c: kan(H.sag) }, { p: egri([[208, 156], [202, 116], [194, 76]]), w: 8, c: kan(H.sk) },
        { p: egri([[236, 164], [258, 136], [310, 130], [350, 168], [358, 258]]), w: 9, c: kan(H.sol) },
        { p: egri([[258, 346], [236, 350], [214, 358]]), w: 6, c: kan(ox(H4.sBo)) }, { p: egri([[258, 346], [282, 350], [304, 358]]), w: 6, c: kan(ox(H4.sBo)) },
        { p: egri([[257, 390], [232, 424], [212, 462], [208, 500]]), w: 15, c: KIRMIZI }, { p: egri([[257, 390], [282, 424], [302, 462], [306, 500]]), w: 15, c: KIRMIZI }];
      s += E(208, 366, 14, 21, { f: acik(kan(ox(H4.sBo)), 58), s: mix(KIRMIZI, 55, INK), w: 1.8, r: 12 }) + E(310, 366, 14, 21, { f: acik(kan(ox(H4.sBo)), 58), s: mix(KIRMIZI, 55, INK), w: 1.8, r: -12 });
      s += G(99, 195, 0.62, kalp({ cL: kan(H.lv), aort: false, pa: false, kas: p.e * vurus(t) })) + damar(dal, 4);
      s += P(D(ao), { s: mix(INK, 55, KIRMIZI), w: 30, uc: 'butt' });
      for (let i = 0; i < ao.length - 1; i++) s += P(D([ao[i], ao[Math.min(ao.length - 1, i + 1)]]), { s: acik(kan(ox(H4.s[i])), 56), w: 24, uc: i ? 'round' : 'butt' });
      s += `<g transform="translate(-5 -2)">${P(D(ao), { s: KAGIT, w: 3, o: 0.4, uc: 'butt' })}</g>`;
      /* koronerler */
      s += P('M164 250C146 248 136 262 142 284M180 250C198 254 204 270 196 296M190 262C186 276 180 284 176 296', { s: INK, w: 5, o: 0.5 }) + P('M164 250C146 248 136 262 142 284M180 250C198 254 204 270 196 296M190 262C186 276 180 284 176 296', { s: kan(H.kor), w: 3.2 });
      /* karşılaşan iki akım */
      const im = Math.max(0, H4.s.findIndex((v) => v >= m)), on = ao.slice(0, im + 1), arka = ao.slice(im).reverse();
      if (!mer) {
        if (p.e > 0) s += akan(S, on, t, { n: 2 + m * 14, hiz: 0.12 + 0.2 / (0.4 + m), c: kan(H.lv), r: 4.6, yay: 5 });
        s += akan(S, arka, t, { n: 3 + (1 - m) * 12, hiz: 0.22, c: KIRMIZI, r: 4.6, yay: 5 });
        if (p.e) {
          const q = ao[im];
        for (let i = 0; i < 6; i++) s += C(q[0] + Math.cos(i + t * 0.8) * 11, q[1] + Math.sin(i * 1.05 + t * 0.8) * 9, 13, { f: mix(MOR, 60, KAGIT), o: 0.34 });
        s += C(q[0], q[1], 25, { s: MOR, w: 2, o: 0.8 });
        const u = [294, kis(q[1], 196, 320)];
        s += P(D([[q[0] + 25, q[1]], [u[0] - 2, u[1] - 5]]), { s: MOR, w: 1.6 }) + S.t(u[0], u[1], ['Nube', 'de mezcla'], { c: 'b k', renk: 'clin' });
        }
        s += hortum(egri([[128, 500], [176, 494], [208, 468], [234, 424]]), 9, KIRMIZI, { tel: 1 }) + akan(S, egri([[128, 500], [176, 494], [208, 468], [234, 424]]), t, { n: 5, hiz: 0.5, c: KIRMIZI, r: 3 }) + S.t(120, 490, 'Retorno de ECMO', { a: 'end', c: 'b k' });
      } else {
        const mk = egri([[70, 500], [66, 380], [84, 300], [118, 216], [166, 208]]);
        s += hortum(mk, 10, KIRMIZI, { tel: 1 }) + akan(S, mk, t, { n: 8, hiz: 0.3, c: KIRMIZI, r: 3.2 }) + akan(S, ao.slice(8), t, { n: 14, hiz: 0.2, c: KIRMIZI, r: 4.6, yay: 5 }) + S.t(82, 412, ['Cánula central:', 'aorta ascendente'], { c: 'b k' });
      }
      if (p.c === 'vav') {
        const vk = egri([[112, -4], [120, 90], [126, 180], [130, 246]]);
        s += hortum(vk, 8, KIRMIZI, { yeni: 1, tel: 1 }) + akan(S, vk, t, { n: 6, hiz: 0.25, c: KIRMIZI, r: 2.8 });
        s += R(98, 48, 38, 9, { r: 3, f: UYARI, s: INK, w: 1.4 }) + R(98, 62, 38, 9, { r: 3, f: UYARI, s: INK, w: 1.4 }) + S.t(90, 48, ['rama VAV,', 'pinzamiento parcial'], { a: 'end', c: 'b k' });
      }
      [[24, 252, H.sag], [358, 252, H.sol], [306, 486, 1]].forEach(([x, y, o], i) => { s += C(x, y, 9, { f: kan(o), s: KAGIT, w: 2 }) + S.t(x, y + 5, String(i + 1), { a: 'middle', c: 'b k' }); });
      s += S.t(236, 30, 'Cerebro', { c: 'b k' }) + S.t(166, 332, 'Coronarias', { a: 'middle', c: 'b k' }) + S.t(326, 406, 'Riñón', { a: 'middle', c: 'k' });
      s = dar ? G(0, 0, 0.945, s) : s;
      const orn = [['1 · Radial derecha', H.sag], ['2 · Radial izquierda', H.sol], ['3 · Femoral', 1]];
      if (dar) orn.forEach(([ad, o], i) => { const x = 8 + i * 119; s += siringa(x, 494, 104, kan(o)) + S.t(x + 50, 540, ad, { a: 'middle', c: 'b k' }) + S.t(x + 50, 558, oAd(o), { a: 'middle', c: 'k' }); });
      else { s += S.t(420, 120, 'Sangre de tres puntos', { c: 'b' }); orn.forEach(([ad, o], i) => { const y = 146 + i * 92; s += siringa(420, y, 170, kan(o)) + S.t(434, y + 42, ad, { c: 'b k' }) + S.t(434, y + 60, oAd(o), { c: 'k' }); }); }
      return s;
    },
    metin: (p) => {
      const H = harOx(p);
      if (p.c === 'mer') return `<b>Canulación central.</b> La cánula arterial está en la aorta ascendente; la parte superior del cuerpo recibe sangre oxigenada. Requiere esternotomía o toracotomía. ${K(1144)}`;
      if (p.c === 'vav') return `<b>VAV.</b> Parte del flujo de retorno va a la aurícula derecha y entra sangre oxigenada en la circulación pulmonar. Pinzamiento parcial: el flujo vuelve a la rama sistémica. ${K(1144)}`;
      if (!p.e) return `En el modelo el ventrículo izquierdo no eyecta sangre. El circuito aporta el flujo aórtico. ${K(1143)}`;
      if (p.ak === 'bueno') return `Buena función pulmonar: la sangre eyectada por el ventrículo izquierdo también está oxigenada y la posición de la nube no deja hipóxica la parte superior del cuerpo. ${K(1144)}`;
      if (H.sag < 0.3 && H.sol > 0.7) return `<b>Nube en el arco.</b> La sangre radial derecha tiene poco oxígeno y la radial izquierda mucho. La muestra izquierda no refleja la sangre coronaria ni cerebral. ${K('1144, 1148')}`;
      if (H.sol < 0.3) return `<b>Síndrome de arlequín.</b> Una eyección potente desplazó la nube en sentido distal; las arterias coronarias y cerebrales reciben sangre del pulmón enfermo y la parte inferior del cuerpo está bien oxigenada. ${K(1144)}`;
      if (H.sag <= 0.7 || H.sol <= 0.7) return `La nube está cerca de las ramas del arco. Las muestras radiales derecha e izquierda pueden diferir. ${K('1144, 1148')}`;
      return `Eyección débil: la sangre de la ECMO llega al arco y la nube queda cerca del corazón. Es la situación deseada. ${K(1144)}`;
    }
  });

  /* ========== 5. SOL VENTRİKÜL DİSTANSİYONU ========== */
  VIZ.yb06b_lv = (el) => sahneEk(el, {
    vb: [640, 350], vbDar: [360, 520], hareket: true, baslik: 'Carga del ventrículo izquierdo en la ECMO VA',
    secenek: { id: 'd', ad: 'Situación', liste: [{ d: 'den', ad: 'Equilibrado' }, { d: 'dis', ad: 'Dilatado' }, { d: 'bueno', ad: 'En recuperación' }] },
    ek: [{ id: 'b', ad: 'Descarga', liste: [{ d: 'ninguna', ad: 'Ninguna' }, { d: 'imp', ad: 'Impella' }, { d: 'vent', ad: 'Drenaje' }] }],
    ciz: (S, t, p) => {
      const bos = p.b !== 'ninguna', dis = p.d === 'dis', v = vurus(t), guc = dis ? 0.12 : p.d === 'bueno' ? 1 : 0.5;
      const lv = (dis ? (bos ? 1.03 : 1.32) : bos ? 0.92 : 1), kn = bos ? (dis ? 0.1 : 0) : dis ? 1 : 0;
      const aoP = egri([[148, 222], [140, 176], [132, 126], [152, 76], [220, 48], [298, 62], [342, 122], [348, 220], [348, 350]]);
      let s = '';
      /* alveol kümesi */
      [[268, 176], [242, 160], [296, 162], [270, 144], [246, 194], [294, 196], [270, 210]].forEach(([x, y], i) => {
        s += C(x, y, 17, { f: mix(KIRMIZI, 10, KAGIT), s: mix(KIRMIZI, 50, INK), w: 1.8 });
        if (kn > 0.05) { const h = 17 * (0.35 + 0.75 * kn) * (0.85 + 0.1 * (i % 3)), yy = y + 16 - h, yar = Math.sqrt(Math.max(0, 256 - (yy - y) ** 2)); s += P(`M${n1(x - yar)} ${n1(yy)}Q${x} ${n1(yy + 2 * Math.sin(t * 2 + i))} ${n1(x + yar)} ${n1(yy)}A16 16 0 ${yy < y ? 1 : 0} 1 ${n1(x - yar)} ${n1(yy)}Z`, { f: acik(MAVI, 60) }); }
      });
      const pv = egri([[262, 226], [238, 216], [214, 200], [180, 190]]);
      s += damar([{ p: aoP, w: 25, c: KIRMIZI }], 6) + damar([{ p: pv, w: 10 + 5 * kn, c: KIRMIZI }], 4);
      s += G(10, 92, 1.15, kalp({ lv, kas: guc * v, ak: guc * v * 1.1, pa: false, rv: 1 + 0.08 * kn, aort: false }));
      const ko = aoP.slice(0, 14);
      s += damar([{ p: ko, w: 25, c: KIRMIZI }], 6) + damar([{ p: aoP.slice(12, 24), w: 25, c: KIRMIZI, uc: 'round' }], 0);
      const ac = guc * v * 8; s += P(`M135 214L${n1(146 - ac)} ${n1(208 - ac)}M161 210L${n1(150 + ac)} ${n1(206 - ac)}`, { s: INK, w: 2.8 });
      /* pulmoner arter */
      const pa = egri([[112, 232], [116, 196], [140, 152], [186, 140], [238, 150]]);
      s += damar([{ p: pa, w: 15 + 4 * kn, c: MAVI }], 4) + akan(S, pa, t, { n: 4, hiz: 0.22, c: MAVI, r: 3.8 });
      /* retrograd ECMO akımı ve ventrikülün attığı kan */
      s += akan(S, aoP.slice(dis ? 16 : p.d === 'bueno' ? 43 : 21).reverse(), t, { n: 13, hiz: 0.14, c: KIRMIZI, r: 4.6, yay: 5 });
      if (!dis) s += akan(S, aoP.slice(0, p.d === 'bueno' ? 44 : 22), t, { n: p.d === 'bueno' ? 8 : 4, hiz: 0.5, c: KIRMIZI, r: 4.4, yay: -4 });
      s += akan(S, pv, t, { n: 4, hiz: dis && !bos ? 0.06 : 0.25, c: KIRMIZI, r: 3.6 });
      if (p.b === 'imp') {
        const im = egri([[174, 258], [158, 234], [146, 206], [138, 170], [134, 124], [154, 80], [220, 52], [296, 66], [338, 124], [342, 220], [342, 350]]);
        s += P(D(im.slice(27)), { s: INK, w: 4 }) + P(D(im.slice(0, 28)), { s: KAGIT, w: 13 }) + P(D(im.slice(0, 28)), { s: VURGU, w: 10 }) + P(D(im.slice(1, 5)), { s: KAGIT, w: 5, da: '2 4' }) + P(D(im.slice(23, 27)), { s: KAGIT, w: 5, da: '2 4' }) + akan(S, im.slice(2, 26), t, { n: 5, hiz: 0.9, c: KIRMIZI, r: 3.4 });
        s += S.t(112, 124, 'Impella', { a: 'end', c: 'b k' });
      }
      if (p.b === 'vent') {
        const vn = egri([[196, 194], [226, 218], [244, 262], [246, 300], [246, 352]]);
        s += hortum(vn, 9, KIRMIZI, { yeni: 1, tel: 1 }) + akan(S, vn, t, { n: 6, hiz: 0.4, c: KIRMIZI, r: 3 }) + S.t(262, 306, ['Drenaje:', 'a la bomba'], { c: 'b k' });
      }
      s += S.t(232, 92, ['Flujo retrógrado', 'de ECMO'], { a: 'middle', c: 'b k' }) + okBas([316, 118], [290, 96], KIRMIZI, 2.4) + S.t(98, 338, dis && !bos ? 'VI distendido' : 'Ventrículo izquierdo', { a: 'middle', c: 'b k' }) + S.t(306, 252, kn > 0.5 ? 'Líquido alveolar' : 'Alvéolos', { a: 'middle', c: 'k' });
      const dar = S.dar; if (dar) s = G(0, 0, 0.95, s);
      const a = dis ? 0.05 : p.d === 'bueno' ? 0.55 : 0.22, pm = bos ? (dis ? 0.3 : 0.2) : dis ? 0.66 : 0.25;
      const mx = dar ? 8 : 400, my = dar ? 372 : 50, mw = dar ? 164 : 230, mh = dar ? 108 : 108;
      s += monitor(S, mx, my, mw, mh, 'Presión arterial', KIRMIZI, (f) => 0.42 - a * 0.35 + a * dalga(f), t);
      s += monitor(S, dar ? 188 : mx, dar ? my : my + 158, mw, mh, dar ? 'Presión AP' : 'Presión de la arteria pulmonar', dis && !bos ? UYARI : MAVI, (f) => pm + 0.16 * dalga(f), t);
      return s;
    },
    metin: (p) => (p.b === 'imp' ? `<b>Impella.</b> Lleva la sangre del ventrículo izquierdo a la aorta y el ventrículo se reduce. ${K(1144)} La presión de la arteria pulmonar se utiliza para vigilar el efecto de este tratamiento. ${K(1148)}`
      : p.b === 'vent' ? `<b>Drenaje del ventrículo izquierdo.</b> Suele colocarse en la aurícula izquierda o en una vena pulmonar; la sangre se aspira hacia el lado de drenaje del circuito. ${K('1144, 1147')}`
        : p.d === 'dis' ? `<b>Distensión.</b> El flujo retrógrado aumenta la poscarga, la válvula aórtica se abre poco y el trazado arterial se aplana. ${K('1143–1144')} El aumento de la presión de la arteria pulmonar puede ser el primer signo. ${K(1148)} Primero, inotrópicos y presión sistémica baja. Si no bastan, Impella o drenaje ventricular. ${K(1144)}`
          : p.d === 'bueno' ? `<b>Ventrículo en recuperación.</b> Como la sangre venosa llena el circuito, la pulsatilidad del trazado arterial procede por completo de la eyección del ventrículo izquierdo; crece a medida que el ventrículo mejora. ${K(1143)}`
            : `El ventrículo logra eyectar contra el flujo retrógrado: la onda es pequeña pero existe y la presión de la arteria pulmonar no ha subido. ${K('1143, 1148')}`)
  });

  /* ========== 6–7. RESİMLER ========== */
  VIZ.yb06b_avalon = (el) => SEKIL.cizim(el, {
    baslik: 'Cánula de doble luz en la vena yugular interna derecha', giris: `Una sola cánula, dos vías: la sangre se extrae de las venas cavas y regresa a la aurícula derecha. Pulse un número. ${K(1146)}`,
    gorunumler: [{ ad: 'Vista frontal', resim: '../img/yogun/06b-avalon.webp', en: 1024, boy: 1536, noktalar: [
      { x: 390, y: 327, ad: 'Acceso por la vena yugular interna derecha', metin: `Basta un único acceso vascular; mejora la comodidad y facilita la movilización y puede reducir el riesgo de infección inguinal. ${K(1146)}` },
      { x: 410, y: 617, ad: 'Orificios de aspiración de la vena cava superior', metin: `Extraen la sangre venosa de la parte superior del cuerpo. Los orificios de aspiración están en las venas cavas, no en la aurícula derecha. ${K(1146)}` },
      { x: 397, y: 879, ad: 'Orificio de retorno en la AD', metin: `La sangre oxigenada se libera en la aurícula por este orificio lateral. ${K(1146)}` },
      { x: 505, y: 944, ad: 'Chorro dirigido a la válvula tricúspide', metin: `Cuando el chorro se dirige a la válvula, la recirculación es mínima. La posición de los orificios y la dirección del chorro se confirman con ETE. ${K(1146)}` },
      { x: 407, y: 1290, ad: 'Orificio de aspiración de la vena cava inferior', metin: `Extrae la sangre venosa de la parte inferior del cuerpo. La punta de la cánula está aquí. ${K(1146)}` },
      { x: 386, y: 214, ad: 'Dos luces separadas', metin: `Una es de drenaje y la otra de retorno. El principal límite de la cánula es el mayor diámetro interno alcanzable de la luz de drenaje, que determina el flujo. ${K(1146)}` }] }]
  });
  VIZ.yb06b_distal = (el) => SEKIL.cizim(el, {
    baslik: 'ECMO VA femoral y cánula de perfusión distal', giris: `La cánula grande apunta hacia arriba y la pequeña hacia la pierna. Pulse un número. ${K(1146)}`,
    gorunumler: [{ ad: 'Vista frontal', resim: '../img/yogun/06b-distal.webp', en: 1024, boy: 1536, noktalar: [
      { x: 451, y: 341, ad: 'Cánula arterial de la ECMO', metin: `Su punta está en la arteria ilíaca común; dirige la sangre hacia la aorta. ${K(1146)}` },
      { x: 251, y: 687, ad: 'Acceso a la a. femoral común', metin: `La cánula puede estrechar la luz del vaso y reducir el flujo hacia la pierna. ${K('1146, 1151')}` },
      { x: 213, y: 990, ad: 'Cánula de perfusión distal', metin: `Se coloca distal a la cánula de ECMO y se dirige hacia la parte inferior de la pierna. ${K(1146)}` },
      { x: 248, y: 1240, ad: 'Arteria femoral superficial', metin: `Lo más habitual es usar la arteria femoral; también se han descrito la femoral superficial y la tibial posterior. ${K(1146)}` },
      { x: 748, y: 730, ad: 'Vena femoral y cánula venosa', metin: `El objetivo de la cánula es la unión de la vena cava inferior con la aurícula derecha. ${K(1146)} Colocar la cánula venosa en la otra pierna evita que la reducción de la perfusión arterial y la congestión venosa coincidan en la misma pierna. ${K(1146)}` },
      { x: 326, y: 834, ad: 'Línea de conexión', metin: `Es un lugar donde se describen coágulos con frecuencia; una caída brusca del flujo sugiere obstrucción. En esta rama puede colocarse una sonda de flujo independiente. ${K(1148)}` }] }]
  });

  /* ========== 8. DÖNÜŞÜM ALGORİTMASI ========== */
  /* küçük kalp + kanül şeması, 124 × 132 yerel alan; yeni eklenen kanül vurgulu */
  function mini(mod) {
    const ao = egri([[67, 80], [63, 56], [70, 34], [90, 26], [108, 42], [110, 80], [110, 132]]), sag = ['RV', 'RVAD', 'VPA'].includes(mod);
    let s = damar([{ p: [[35, 0], [36, 64]], w: 13, c: MAVI }, { p: [[27, 132], [32, 80]], w: 13, c: MAVI }, { p: ao, w: 12, c: KIRMIZI }], 3);
    s += G(12, 28, 0.46, kalp({ aort: false, pa: false, lv: mod === 'BOS' ? 1.15 : 1, rv: sag ? 1.12 : 1 }));
    s += damar([{ p: ao.slice(0, 16), w: 12, c: KIRMIZI }], 3) + damar([{ p: egri([[52, 84], [54, 68], [62, 56], [82, 50]]), w: 7, c: MAVI }], 3);
    if (sag) s += P('M30 84C38 100 52 108 68 110', { s: UYARI, w: 4, o: 0.85 });
    const inf = (y) => hortum([[26, 132], [31, 84]], 6, MAVI, { yeni: y }), rij = (y) => hortum([[35, 0], [37, 66]], 6, KIRMIZI, { yeni: y }), art = (y) => hortum([[110, 132], [110, 84]], 6, KIRMIZI, { yeni: y });
    if (mod === 'VV') s += inf() + rij();
    if (mod === 'VV-VAV') s += inf() + rij() + art(1);
    if (['VA', 'BOS', 'VA-VAV'].includes(mod)) s += inf() + art();
    if (mod === 'VA-VAV') s += rij(1);
    if (mod === 'MER') s += inf() + hortum(egri([[44, 0], [50, 24], [64, 46]]), 6, KIRMIZI, { yeni: 1 });
    if (mod === 'BOS') { const im = egri([[80, 96], [68, 74], [64, 54], [71, 34], [90, 26], [107, 42], [107, 80]]); s += P(D(im), { s: VURGU, w: 9, o: 0.35 }) + P(D(im), { s: INK, w: 2.4 }) + P(D(im.slice(0, 20)), { s: VURGU, w: 5 }) + hortum(egri([[84, 66], [98, 84], [96, 132]]), 5, KIRMIZI, { yeni: 1 }); }
    if (mod === 'RVAD' || mod === 'VPA') { s += hortum(egri([[34, 70], [14, 84], [10, 104]]), 6, MAVI, { yeni: 1 }) + hortum(egri([[12, 112], [2, 60], [8, 12], [50, 12], [72, 48]]), 6, mod === 'VPA' ? KIRMIZI : MAVI, { yeni: 1 }) + pompa(12, 114, 11, 20); if (mod === 'VPA') s += oksi(6, 40, 13); }
    return s;
  }
  const eskenar = (S, x, y, w, h, yazi, c = VURGU) => P(`M${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}L${x - w / 2} ${y}Z`, { f: mix(c, 14, KAGIT), s: c, w: 2 }) + S.t(x, y + 5 - (yazi.length - 1) * 8, yazi, { a: 'middle', c: 'b k', lh: 16 });
  const yol = (S, p, ad, ax, ay) => S.ok(p, { renk: 'muted', w: 2 }) + (ad ? S.t(ax, ay, ad, { a: 'middle', c: 'b k', renk: 'accent' }) : '');
  const ikiDal = (simdi, simdiAd, soru, e, h) => (S) => {
    if (S.dar) return G(6, 66, 0.86, mini(simdi)) + S.t(62, 196, simdi === 'RV' ? ['Ventrículo derecho', 'insuficiente'] : simdiAd, { a: 'middle', c: 'b k' }) + yol(S, [[116, 130], [134, 130]]) + eskenar(S, 244, 130, 216, 104, soru)
      + yol(S, [[216, 170], [100, 226], [100, 250]], 'Sí', 178, 220) + yol(S, [[262, 174], [262, 250]], 'No', 286, 222)
      + G(34, 262, 1.05, mini(e[0])) + G(208, 262, 1.05, mini(h[0])) + S.t(94, 424, e[1], { a: 'middle', c: 'k' }) + S.t(268, 424, h[1], { a: 'middle', c: 'k' });
    return G(10, 130, 1.15, mini(simdi)) + S.t(82, 304, simdiAd, { a: 'middle', c: 'b k' }) + yol(S, [[158, 205], [180, 205]]) + eskenar(S, 288, 205, 212, 112, soru)
      + yol(S, [[288, 149], [288, 130], [408, 130]], 'Sí', 340, 122) + yol(S, [[288, 261], [288, 310], [408, 310]], 'No', 340, 302)
      + G(414, 66, 0.98, mini(e[0])) + G(414, 244, 0.98, mini(h[0])) + S.t(544, 110, e[1], { c: 'k' }) + S.t(544, 290, h[1], { c: 'k' });
  };
  const vaDal = (S) => {
    if (S.dar) return G(6, 62, 0.78, mini('VA')) + S.t(54, 180, 'VA femoral', { a: 'middle', c: 'b k' }) + yol(S, [[104, 118], [122, 118]]) + eskenar(S, 226, 118, 206, 88, ['¿O₂ bajo en la', 'radial derecha?'])
      + yol(S, [[196, 150], [196, 186]], 'Sí', 172, 176) + S.t(178, 264, 'o', { a: 'middle', c: 'k' }) + yol(S, [[329, 118], [350, 118], [350, 392], [284, 392]], 'Además', 326, 160)
      + G(44, 192, 0.86, mini('VA-VAV')) + G(204, 192, 0.86, mini('MER')) + S.t(98, 322, ['VAV: VYI dcha.', 'retorno extra'], { a: 'middle', c: 'k' }) + S.t(260, 322, ['Canulación', 'central'], { a: 'middle', c: 'k' })
      + eskenar(S, 174, 392, 222, 84, ['¿Distensión del VI', 'pese a inotrópicos?']) + yol(S, [[110, 418], [110, 452]], 'Sí', 86, 448) + yol(S, [[238, 418], [238, 478]], 'No', 264, 458)
      + G(20, 456, 0.84, mini('BOS')) + S.t(126, 526, ['Impella', 'o drenaje'], { c: 'k' }) + S.t(246, 498, 'Seguir vigilando', { a: 'middle', c: 'b k' });
    return G(4, 84, 0.98, mini('VA')) + S.t(64, 236, 'VA femoral', { a: 'middle', c: 'b k' }) + yol(S, [[126, 132], [146, 132]]) + eskenar(S, 244, 132, 196, 92, ['¿O₂ bajo en', 'la radial', 'derecha?'])
      + yol(S, [[342, 132], [386, 132]], 'Sí', 362, 122) + S.t(511, 132, 'o', { a: 'middle', c: 'k' }) + yol(S, [[244, 178], [244, 236]], 'Además', 270, 212)
      + G(392, 68, 0.9, mini('VA-VAV')) + G(518, 68, 0.9, mini('MER')) + S.t(448, 204, ['VAV: VYI dcha.', 'retorno extra'], { a: 'middle', c: 'k' }) + S.t(574, 204, ['Canulación', 'central'], { a: 'middle', c: 'k' })
      + eskenar(S, 244, 286, 196, 98, ['¿Se dilata', 'el VI pese a', 'inotrópicos?']) + yol(S, [[342, 286], [396, 286]], 'Sí', 366, 276) + yol(S, [[244, 335], [244, 360]], 'No', 270, 350)
      + G(404, 236, 0.98, mini('BOS')) + S.t(534, 290, ['Impella o', 'drenaje', 'del VI'], { c: 'k' }) + S.t(244, 378, 'Seguir vigilando', { a: 'middle', c: 'b k' });
  };
  VIZ.yb06b_donusum = (el) => SEKIL.adim(el, {
    vb: [640, 390], vbDar: [360, 570], oto: false, baslik: 'Algoritmo para cambiar el modo de canulación',
    ortak: (S, i) => { const x = S.dar ? 180 : 320; return eskenar(S, x, 30, 196, 52, ['¿Modo actual?']) + S.ok([[x - 98, 30], [S.dar ? 56 : 68, 30], [S.dar ? 56 : 68, S.dar ? 60 : i === 1 ? 80 : 126]], { renk: 'accent', w: 2 }); },
    adimlar: [
      { ad: 'VV', metin: `Si aparece insuficiencia derecha, izquierda o biventricular, se añade una cánula arterial femoral o subclavia: VAV (híbrido). La cánula adicional puede aumentar el sangrado y la coagulación; vigile su flujo. ${K(1147)}`, ciz: ikiDal('VV', 'VV', ['¿Deterioro por', 'insuf. cardiaca?'], ['VV-VAV', ['VAV: añadir', 'cánula arterial']], ['VV', ['Continuar VV']]) },
      { ad: 'VA femoral', metin: `Ante hipoxia de la parte superior del cuerpo se considera VAV o canulación central. En ambos casos se evalúa además el ventrículo izquierdo (VI). Si hay distensión sin respuesta a inotrópicos, pueden usarse Impella o drenaje ventricular. ${K('1144, 1147')} La cánula adicional puede aumentar el sangrado y la coagulación; vigile su flujo. ${K(1147)}`, ciz: vaDal },
      { ad: 'Solo corazón dcho.', metin: `Si la función pulmonar es adecuada, puede no necesitarse oxigenador: Impella, TandemHeart o DAVD quirúrgico. Si no lo es, ECMO V-PA (injerto en la arteria pulmonar) o Protek Duo. ${K('1145, 1147')}`, ciz: ikiDal('RV', 'Insuficiencia del VD', ['¿Función pulmonar', 'suficiente?'], ['RVAD', ['DAVD temporal,', 'sin oxigenador']], ['VPA', ['ECMO V-PA o', 'Protek Duo']]) }]
  });

  /* ========== 9. DEVRE BASINÇLARI ========== */
  const ARIZA = {
    n: { p1: 0, d: 0, p3: 0, q: 0.75 }, h: { p1: -0.75, d: null, p3: null, q: 0.3, yer: 'ven' }, i: { p1: -0.75, d: null, p3: null, q: 0.35, yer: 'inf' },
    o: { p1: null, d: 0.75, p3: null, q: null, yer: 'oks' }, u: { p1: null, d: null, p3: 0.75, q: 0.35, yer: 'out' }
  };
  VIZ.yb06b_basinc = (el) => SEKIL.sahne(el, {
    vb: [640, 340], vbDar: [360, 450], hareket: true, baslik: 'Tres puntos de medición de presión en el circuito de ECMO',
    secenek: { id: 'a', ad: 'Fallo', liste: [{ d: 'n', ad: 'Normal' }, { d: 'h', ad: 'Hipovolemia' }, { d: 'i', ad: 'Drenaje obstruido' }, { d: 'o', ad: 'Coágulo en el oxigenador' }, { d: 'u', ad: 'Resist. retorno' }] },
    ciz: (S, t, p) => {
      const A = ARIZA[p.a], dar = S.dar, y = dar ? 270 : 226, vx = dar ? 24 : 32, ax = dar ? 336 : 608, px = dar ? 112 : 196, pr = dar ? 27 : 34, ox = dar ? 216 : 372, or = dar ? 38 : 48, r = dar ? 31 : 37;
      const dx = dar ? [44, 135, 226, 316] : [96, 272, 388, 508], dy = dar ? 92 : 94, hipo = p.a === 'h', Q = A.q ?? 0.75, ak = hipo ? 0.12 + 0.2 * Math.max(0, Math.sin(t * 3)) : Q;
      const tit = (x) => (hipo ? Math.sin(t * 32 + x * 0.25) * 3.2 : 0), xs = []; for (let i = 0; i <= 14; i++) { const x = ara(vx, px - pr + 3, i / 14); xs.push([x, y + tit(x) * Math.sin((i / 14) * Math.PI)]); }
      const dsol = [[px + pr * 1.2, y - pr * 0.75], [ox - or - 12, y - pr * 0.45], [ox - or + 3, y]], dsag = [[ox + or - 3, y], [ax, y]];
      let s = '';
      s += damar([{ p: [[vx, y - 70], [vx, y + 70]], w: hipo ? 15 : 28, c: MAVI }, { p: [[ax, y - 70], [ax, y + 70]], w: 24, c: KIRMIZI }], p.a === 'u' ? 11 : 6);
      /* basınç hatları */
      const tap = dar ? [72, 160, 290] : [128, 284, 470];
      const hat = (x0, y0, x1, y1) => P(`M${x0} ${y0}V${(y0 + y1) / 2}H${x1}V${y1}`, { s: PLASTIKC, w: 3 }) + C(x0, y0, 4, { f: KAGIT, s: PLASTIKC, w: 2 });
      s += hat(tap[0], y, dx[0], dy + r) + hat(tap[1], y - pr * 0.6, dx[1], dy + r) + hat(tap[2], y, dx[3], dy + r);
      s += hortum(xs, 14, MAVI, { tel: 1 }) + hortum(dsol, 12, MAVI) + hortum(dsag, 14, KIRMIZI, { tel: 1 });
      s += akan(S, xs, t, { n: 6, hiz: 0.45 * ak, c: MAVI, r: 4 }) + akan(S, dsag, t, { n: 8, hiz: 0.35 * ak, c: KIRMIZI, r: 4 });
      s += pompa(px, y, pr, t * 420) + oksi(ox, y, or, { fibrin: p.a === 'o' });
      if (p.a === 'i') for (let i = 0; i < 5; i++) s += E(vx + 10 + i * 5, y + (i % 2 ? 3 : -3), 7, 5, { f: mix(KIRMIZI, 55, INK), s: INK, w: 0.8 });
      if (p.a === 'u') for (let i = 0; i < 5; i++) s += E(ax - 12 - i * 5, y + (i % 2 ? 3 : -3), 7, 5, { f: mix(KIRMIZI, 55, INK), s: INK, w: 0.8 });
      const yer = { ven: [vx + 8, y], inf: [vx + 18, y], oks: [ox, y], out: [ax - 20, y] }[A.yer]; if (yer) s += halka(yer[0], yer[1], A.yer === 'oks' ? or + 4 : 25, t);
      /* problar */
      const prob = (x, ad, u) => R(x - 10, y - 15, 20, 30, { r: 4, f: mix(VURGU, 34, KAGIT), s: VURGU, w: 2 }) + P(`M${x} ${y - 9}V${y + 9}`, { s: VURGU, w: 2 }) + S.t(x, y + u, ad, { a: 'middle', c: 'k' });
      s += prob(dar ? 56 : 92, 'Detector de aire', dar ? 92 : 40) + prob(dar ? 274 : 520, 'Sonda de flujo', dar ? 92 : 40);
      s += S.t(px, y + pr + 20, 'Bomba', { a: 'middle', c: 'k' }) + (dar ? '' : S.t(ox, y + or + 24, 'Oxigenador', { a: 'middle', c: 'k' }));
      /* göstergeler; kitabın yön bildirmediği ibre soluk */
      const don = (v) => (v == null ? 0 : v), g = [[A.p1, ['Venosa', '(P1)']], [p.a === 'n' ? 0 : null, ['Entrada del', 'oxigenador (P2)']], [A.d, ['Gradiente de presión', '(P2 − P3)']], [A.p3, ['Salida del', 'oxigenador (P3)']]];
      s += P(`M${dx[1] + r} ${dy}H${dx[2] - r}M${dx[2] + r} ${dy}H${dx[3] - r}`, { s: SOLUK, w: 1.6, da: '4 4' });
      g.forEach(([v, ad], i) => { s += manometre(S, dx[i], dy, r, don(v) + (hipo && !i ? 0.06 * Math.sin(t * 18) : 0), { soluk: v == null }) + S.t(dx[i], dy - r - 27, ad, { a: 'middle', c: 'b k', lh: 16 }); });
      const bx = dar ? 110 : 210, by = dar ? 396 : 306, bw = dar ? 200 : 220;
      return s + S.t(bx - 10, by + 14, 'Flujo', { a: 'end', c: 'b k' }) + `<g style="opacity:${A.q == null ? 0.35 : 1}">${cubuk(bx, by, bw, 17, ak, KIRMIZI)}</g>`;
    },
    metin: (p) => ({
      n: `<b>Normal.</b> La bomba genera presión negativa en el lado venoso; la diferencia de presión a ambos lados del oxigenador, a igual flujo, refleja el cambio en la resistencia de la membrana. ${K(1147)}`,
      h: `<b>Hipovolemia.</b> La presión venosa es más negativa y los orificios de drenaje aspiran la pared de la vena: la línea vibra y el flujo disminuye o se detiene. ${K(1147)}`,
      i: `<b>Cánula de drenaje obstruida o mal colocada.</b> La presión venosa es más negativa. Una cánula pequeña también exige una presión más negativa para el mismo flujo. ${K(1147)}`,
      o: `<b>Fibrina o coágulo en el oxigenador.</b> La diferencia de presión a través del oxigenador aumenta. ${K('1143, 1147')} Revise la gasometría postoxigenador. ${K('1147–1148')}`,
      u: `<b>Resistencia de retorno.</b> La obstrucción de la cánula o una presión arterial alta elevan la presión de retorno. ${K(1147)} Al aumentar la poscarga, el flujo disminuye. ${K(1142)}`
    }[p.a]) + (p.a === 'n' ? '' : ' Indicador atenuado: el libro no especifica la dirección del cambio.')
  });

  /* ========== 10. ANTİKOAGÜLASYON ========== */
  const heparin = (x, y, k = 1) => { let s = P(D([0, 1, 2, 3, 4].map((i) => [x + i * 17 * k, y + (i % 2 ? 7 : 0) * k])), { s: mix(UYARI, 70, INK), w: 3 * k }); for (let i = 0; i < 5; i++) { const cx = x + i * 17 * k, cy = y + (i % 2 ? 7 : 0) * k, h = []; for (let j = 0; j < 6; j++) h.push([cx + Math.cos(j * Math.PI / 3) * 8 * k, cy + Math.sin(j * Math.PI / 3) * 8 * k]); s += P(D(h) + 'Z', { f: mix(UYARI, 45, KAGIT), s: mix(UYARI, 70, INK), w: 1.6 }); } return s; };
  const at3 = (x, y, o = 1) => P(`M${x - 26} ${y - 6}C${x - 24} ${y - 26} ${x + 12} ${y - 28} ${x + 22} ${y - 14}L${x + 34} ${y - 4}L${x + 24} ${y + 8}C${x + 12} ${y + 24} ${x - 22} ${y + 22} ${x - 26} ${y - 6}Z`, { f: mix(IYI, 42, KAGIT), s: mix(IYI, 70, INK), w: 2, o }) + P(`M${x - 14} ${y - 8}c6 -8 16 -8 22 -2M${x - 12} ${y + 6}c8 5 16 4 22 -2`, { s: mix(IYI, 70, INK), w: 1.4, o: 0.6 * o });
  const enzim = (x, y, c, aci) => { const r = 25, a = 0.5 + aci; return P(`M${x} ${y}L${n1(x - r * Math.cos(a))} ${n1(y - r * Math.sin(a))}A${r} ${r} 0 1 1 ${n1(x - r * Math.cos(a))} ${n1(y + r * Math.sin(a))}Z`, { f: mix(c, 45, KAGIT), s: mix(c, 70, INK), w: 2 }) + P(`M${x + 4} ${y - 14}c8 2 12 8 12 14`, { s: KAGIT, w: 2.4, o: 0.7 }); };
  const TEST = {
    tem: ['', '', ''], hem: ['e', 'b', 'y'], tro: ['e', 'h', 'y'], fak: ['e', 'e', 'y'], hip: ['e', 'b', 'b'], at: ['b', 'b', 'b']
  };
  VIZ.yb06b_antikoag = (el) => SEKIL.sahne(el, {
    vb: [640, 400], vbDar: [360, 520], hareket: true, baslik: 'Efecto de la heparina y tres pruebas de control',
    secenek: { id: 'n', ad: '¿Qué cambió?', liste: [{ d: 'tem', ad: 'Basal' }, { d: 'hem', ad: 'Hemodilución' }, { d: 'tro', ad: 'Trombocitopenia' }, { d: 'fak', ad: 'Déficit de factores' }, { d: 'hip', ad: 'Hipotermia' }, { d: 'at', ad: 'AT3 baja' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, n = p.n, W = dar ? 350 : 630, H = dar ? 262 : 204, az = n === 'at', sal = (i) => Math.sin(t * 1.3 + i * 1.7) * 3;
      let s = R(5, 22, W, H, { r: 22, f: acik(n === 'hem' ? mix(KIRMIZI, 35, MAVI) : KIRMIZI, n === 'hem' ? 7 : 16), s: PLASTIKC, w: 5 }) + P(`M28 31H${W - 20}`, { s: KAGIT, w: 3, o: 0.7 });
      /* eritrosit ve trombositler */
      const ne = n === 'hem' ? 5 : 13; for (let i = 0; i < ne; i++) s += `<g style="opacity:.3">${er(5 + ((i * 97 + t * 14) % (W - 30)) + 14, 42 + ((i * 61) % (H - 40)), 9, KIRMIZI, i * 40 + t * 12)}</g>`;
      const nt = n === 'tro' ? 2 : n === 'hem' ? 4 : 9; for (let i = 0; i < nt; i++) { const x = 20 + ((i * 131 + t * 9) % (W - 30)), y = 38 + ((i * 83) % (H - 34)); s += P(`M${n1(x - 6)} ${n1(y)}l3 -4l3 -1l1 -3l2 4l5 2l-3 3l1 4l-5 -2l-5 2Z`, { f: mix(MOR, 50, KAGIT), s: mix(MOR, 60, INK), w: 1, o: 0.85 }); }
      /* 1: heparin + AT3 */
      const ax = dar ? 44 : 40, ay = dar ? 74 : 92;
      s += heparin(ax, ay + sal(1), 1) + S.t(ax + 34, ay - 20, 'HNF', { a: 'middle', c: 'b k' });
      s += dar ? at3(228, ay + 2 + sal(2), az ? 0.22 : 1) + S.t(226, ay - 31, az ? 'AT3 baja' : 'AT3', { a: 'middle', c: 'b k' }) + S.t(150, ay + 8, '+', { a: 'middle', c: 'b' }) : at3(76, ay + 70 + sal(2), az ? 0.22 : 1) + S.t(76, ay + 112, az ? 'AT3 baja' : 'AT3', { a: 'middle', c: 'b k' }) + S.t(76, ay + 36, '+', { a: 'middle', c: 'b' });
      const ok0 = dar ? [[178, 104], [178, 128]] : [[150, 124], [196, 124]]; s += okBas(ok0[0], ok0[1], az ? SOLUK : IYI, 3, 10);
      /* 2: kompleks ve hedef enzimler */
      const sat = dar ? [[90, 164], [90, 232]] : [[300, 78], [300, 172]], faz = az ? 0 : 1;
      [['Trombina (IIa)', MOR], ['Factor Xa', VURGU]].forEach(([ad, c], i) => {
        const [x, y] = sat[i], yy = y + sal(3 + i) * 0.5, ex = x + (dar ? 62 : 70);
        if (faz) s += heparin(x - 46, yy - 22, 0.78) + at3(x, yy + 2) + enzim(ex, yy, c, -0.05);
        else s += enzim(ex - 10, yy, c, 0.15 + 0.18 * Math.sin(t * 5 + i));
        s += S.t(ex + 34, yy - 4, ad, { c: 'b k' }) + S.t(ex + 34, yy + 14, faz ? 'inhibido' : 'poco efecto', { c: 'k', renk: faz ? 'ok' : 'crit' });
      });
      /* 3: sonuç: akışkan kan ya da fibrin ağı */
      const fx = dar ? 304 : 556, fy = dar ? 206 : 124;
      if (az) { let a = ''; for (let i = 0; i < 11; i++) a += P(`M${fx - 46} ${n1(fy - 44 + i * 9)}Q${fx} ${n1(fy + Math.sin(i * 2.3) * 44)} ${fx + 46} ${n1(fy + 46 - i * 9)}`, { s: mix(UYARI, 60, INK), w: 1.8, o: 0.85 }); for (let i = 0; i < 8; i++) a += er(fx + Math.cos(i * 2.2) * 26, fy + Math.sin(i * 1.7) * 26, 8, KIRMIZI, i * 50); s += (dar ? G(fx * 0.32, fy * 0.32, 0.68, a) : a) + S.t(fx, fy + (dar ? 52 : 72), 'Riesgo de coágulos', { a: 'middle', c: 'b k', renk: 'crit' }); }
      else if (!dar) s += akan(S, [[500, 92], [622, 92]], t, { n: 4, hiz: 0.25, c: KIRMIZI, r: 8 }) + akan(S, [[500, 126], [622, 126]], t + 1, { n: 4, hiz: 0.2, c: KIRMIZI, r: 8 }) + S.t(560, 164, 'Menos riesgo de coágulos', { a: 'middle', c: 'k' });
      if (n === 'hip') { const tx = dar ? 326 : 608, ty = dar ? 50 : 168; s += R(tx - 5, ty - 14, 10, 40, { r: 5, f: KAGIT, s: INK, w: 1.8 }) + C(tx, ty + 30, 8, { f: MAVI, s: INK, w: 1.8 }) + R(tx - 2, ty + 12, 4, 16, { r: 1, f: MAVI }) + S.t(tx - 14, ty + 8, 'Temp. ↓', { a: 'end', c: 'b k', renk: 'basic' }); }
      if (n === 'fak') s += S.t(dar ? 340 : 620, dar ? 128 : 206, 'Factores disminuidos', { a: 'end', c: 'b k', renk: 'clin' });
      /* deney tüpleri */
      const T = [['TCA', 0], ['TTPa', 1], ['Anti-Xa', 2]], by = dar ? 312 : 252;
      T.forEach(([ad, i]) => {
        const x = dar ? 62 + i * 118 : 116 + i * 205, d = TEST[n][i], c = d === 'e' ? UYARI : d === 'y' ? IYI : SOLUK, op = d === 'b' ? 0.4 : 1, yuz = d === 'e' ? Math.sin(t * 4) * 6 : 0;
        let q = d === 'e' ? halka(x, by + 54, 42, t * 0.6) : '';
        q += P(`M${x - 15} ${by + 8}V${by + 82}A15 15 0 0 0 ${x + 15} ${by + 82}V${by + 8}Z`, { f: KAGIT, s: PLASTIKC, w: 2.4 }) + P(`M${x - 13} ${n1(by + 42 - yuz)}L${x + 13} ${n1(by + 42 + yuz)}V${by + 82}A13 13 0 0 1 ${x - 13} ${by + 82}Z`, { f: acik(KIRMIZI, n === 'hem' ? 45 : 78) });
        q += R(x - 18, by, 36, 13, { r: 4, f: mix([MAVI, MOR, IYI][i], 70, KAGIT), s: INK, w: 1.2 }) + P(`M${x - 8} ${by + 20}V${by + 80}`, { s: KAGIT, w: 3, o: 0.55 });
        s += `<g style="opacity:${op}">${q}</g>` + S.t(x, by + 118, ad, { a: 'middle', c: 'b' }) + S.t(x, by + 137, d === 'e' ? 'Se altera' : d === 'y' ? 'No se altera' : d === 'h' ? (dar ? ['Puede reducirse', 'el objetivo'] : 'El objetivo puede reducirse') : d === 'b' ? (dar ? ['No se indica', 'en el libro'] : 'No se indica en el libro') : i ? '' : '180–220 s', { a: 'middle', c: 'k', renk: d === 'e' ? 'warn' : d === 'y' ? 'ok' : 'muted' });
      });
      return s;
    },
    metin: (p) => ({
      tem: `La HNF forma un complejo con la AT3; el complejo inhibe la trombina y el factor Xa. Bolo de 50–100 U/kg. ${K(1148)} El objetivo de TCA suele ser 1,5 veces lo normal, 180–220 s. ${K(1149)}`,
      hem: `<b>Hemodilución.</b> Afecta al TCA independientemente de la heparina; el anti-Xa no se ve afectado por la dilución. ${K(1149)}`,
      tro: `<b>Trombocitopenia.</b> El TCA se ve afectado y el anti-Xa no. Si se vigila con TTPa, el objetivo puede reducirse. ${K(1149)}`,
      fak: `<b>Déficit de factores.</b> El TCA y el TTPa se ven afectados; la coagulopatía no afecta al anti-Xa. ${K(1149)}`,
      hip: `<b>Hipotermia.</b> Afecta al TCA. ${K(1149)}`,
      at: `<b>AT3 baja.</b> El efecto de la heparina puede disminuir: pueden formarse coágulos incluso con dosis altas de heparina. El tratamiento es plasma fresco congelado o AT3 recombinante. ${K(1148)}`
    }[p.n])
  });

  /* ========== 11. RAMPA DENEMESİ ========== */
  function rampaVA(el) {
    return SEKIL.sahne(el, {
      vb: [640, 360], vbDar: [360, 560], hareket: true, baslik: 'Prueba de rampa VA',
      secenek: { id: 'h', ad: 'Paciente', liste: [{ d: 'hazir', ad: 'Ventrículo listo' }, { d: 'degil', ad: 'No preparado' }] },
      param: [{ id: 'q', ad: 'Flujo de ECMO', min: 2, max: 4, adim: 0.1, deger: 4, birim: 'L/min' }],
      ciz: (S, t, p) => {
        const dar = S.dar, d = (4 - p.q) / 2, hz = p.h === 'hazir', v = vurus(t), lv = hz ? 1 : 1.06 + 0.26 * d;
        const ao = egri([[142, 170], [134, 124], [126, 84], [146, 44], [204, 26], [256, 46], [272, 110], [272, 290]]);
        let s = damar([{ p: ao, w: 22, c: KIRMIZI }], 5) + G(6, 48, 1.12, kalp({ aort: false, pa: false, lv, kas: (hz ? 0.95 : 0.25) * v })) + damar([{ p: ao.slice(0, 22), w: 22, c: KIRMIZI }], 5) + damar([{ p: ao.slice(19, 27), w: 22, c: KIRMIZI, uc: 'round' }], 0);
        const ac = (hz ? 8 : 2.5) * v; s += P(`M131 164L${n1(141 - ac)} ${n1(160 - ac)}M153 161L${n1(143 + ac)} ${n1(158 - ac)}`, { s: INK, w: 2.6 });
        /* doğal debi ve retrograd akım; akış azalınca buluşma yeri distale kayar */
        s += akan(S, ao.slice(0, Math.round(hz ? 20 + 24 * d : 16)), t, { n: hz ? 4 + 6 * d : 2, hiz: hz ? 0.4 : 0.15, c: KIRMIZI, r: 4.2, yay: 4 }) + akan(S, ao.slice(Math.round(hz ? 24 + 22 * d : 20)).reverse(), t, { n: 2 + p.q * 2.2, hiz: 0.05 * p.q, c: KIRMIZI, r: 4.2, yay: 4 });
        /* femoral kanül ve bacağa giden kol */
        const ka = egri([[232, 356], [252, 336], [270, 300], [272, 250]]), dk = egri([[244, 346], [286, 342], [300, 322], [312, 336], [316, 360]]);
        s += damar([{ p: egri([[272, 288], [290, 310], [306, 330], [314, 362]]), w: 15, c: KIRMIZI }], 4) + hortum(ka, 10, KIRMIZI, { tel: 1 }) + akan(S, ka, t, { n: 5, hiz: 0.16 * p.q, c: KIRMIZI, r: 3.2 }) + hortum(dk, 5, KIRMIZI) + akan(S, dk, t, { n: Math.round(1 + p.q * 1.6), hiz: 0.1 * p.q, c: KIRMIZI, r: 2.3 });
        s += S.t(118, 308, hz ? 'VI se contrae bien' : d > 0.4 ? 'VI en dilatación' : 'VI débil', { a: 'middle', c: 'b k' }) + S.t(222, 340, ['Perfusión distal:', 'el flujo también cae'], { a: 'end', c: 'k' });
        const mx = dar ? 8 : 356, my = dar ? 388 : 34, mw = dar ? 166 : 274, mh = dar ? 86 : 92;
        s += monitor(S, mx, my, mw, mh, 'Presión arterial', KIRMIZI, (f) => (hz ? 0.34 + 0.5 * dalga(f) : 0.46 - 0.34 * d + 0.1 * dalga(f)), t) + monitor(S, dar ? 186 : mx, dar ? my : my + 126, mw, mh, 'Presión de llenado', hz || d < 0.3 ? MAVI : UYARI, (f) => (hz ? 0.2 + 0.03 * d : 0.26 + 0.5 * d) + 0.07 * Math.sin(f * 6.28), t);
        /* akış göstergesi 0–4; 2'nin altı taralı */
        const gx = dar ? 24 : 366, gy = dar ? 510 : 306, gw = dar ? 310 : 250, X = (q) => gx + (gw * q) / 4;
        s += R(gx, gy, gw, 16, { r: 4, f: mix(INK, 8, KAGIT), s: PLASTIKC }) + R(gx, gy, X(p.q) - gx, 16, { r: 4, f: acik(KIRMIZI, 72) });
        for (let i = 0; i < 11; i++) { const x = gx + 3 + (i * (gw / 2 - 12)) / 10; s += P(`M${n1(x)} ${gy + 15}l8 -14`, { s: INK, w: 1.6, o: 0.65 }); }
        s += P(`M${X(2)} ${gy - 5}V${gy + 21}`, { s: UYARI, w: 3.5 }) + P(`M${n1(X(p.q) - 7)} ${gy - 9}h14l-7 10Z`, { f: VURGU }) + S.t(X(1), gy + 33, 'Bajo el límite K8', { a: 'middle', c: 'k' }) + S.t(X(2) + 4, gy + 33, '2', { c: 'b k' }) + S.t(X(4), gy + 33, '4 L/min', { a: 'end', c: 'k' });
        return s;
      },
      metin: (p) => (p.q > 3.6 ? `Empiece a reducir el soporte con el control deslizante. La congestión pulmonar debe haberse resuelto y la anticoagulación ser adecuada. ${K('1149–1150')}`
        : p.h === 'hazir' ? `<b>Respuesta deseada.</b> La presión arterial y la pulsatilidad son estables, no hay aumento significativo de la presión de llenado y la función ventricular se conserva. ${K(1149)} El flujo de la rama de perfusión distal también disminuye. ${K(1150)}`
          : `<b>No se cumplieron los criterios de la prueba.</b> La presión media baja, la presión de llenado sube y el ventrículo se dilata. La respuesta deseada es una presión estable y una función ventricular conservada. ${K(1149)}`)
    });
  }
  function rampaVV(el) {
    return SEKIL.sahne(el, {
      vb: [640, 360], vbDar: [360, 520], hareket: true, baslik: 'Prueba de rampa VV',
      param: [{ id: 'o', ad: 'FiO₂ de barrido', min: 21, max: 100, adim: 1, deger: 100, birim: '%' }, { id: 'g', ad: 'Flujo de barrido', min: 0, max: 5, adim: 0.1, deger: 4, birim: 'L/min' }],
      ciz: (S, t, p) => {
        const dar = S.dar, kapak = p.g < 0.05, fo = kapak ? 0 : (p.o - 21) / 79, gz = p.g / 5, ox = dar ? 190 : 258, oy = dar ? 148 : 168, r = dar ? 70 : 84;
        let s = '';
        /* rotametre: 0–5 L/dk, 0,8 çizgisi */
        const rx = dar ? 44 : 70, ry = dar ? 34 : 50, rh = dar ? 190 : 220, Y = (g) => ry + rh - (rh * g) / 5;
        s += P(`M${rx - 9} ${ry + rh}L${rx - 15} ${ry}H${rx + 15}L${rx + 9} ${ry + rh}Z`, { f: mix(IYI, 12, KAGIT), s: PLASTIKC, w: 2.4 }) + R(rx - 17, ry + rh, 34, 16, { r: 4, f: PLASTIK, s: PLASTIKC, w: 2 }) + R(rx - 19, ry - 13, 38, 13, { r: 4, f: PLASTIK, s: PLASTIKC, w: 2 });
        for (let i = 0; i <= 5; i++) s += P(`M${rx - 14} ${n1(Y(i))}h9`, { s: INK, w: 1.5 }) + S.t(rx - 21, Y(i) + 5, String(i), { a: 'end', c: 'k m' });
        s += P(`M${rx - 18} ${n1(Y(0.8))}H${rx + 24}`, { s: KIRMIZI, w: 3 }) + S.t(rx + 28, Y(0.8) + 5, '0,8', { c: 'b k', renk: 'crit' });
        s += C(rx, Y(p.g), 8, { f: VURGU, s: INK, w: 1.5 });
        /* gaz hattı */
        const gh = egri([[rx, ry - 12], [rx + 20, ry - 24], [ox - 40, ry - 24], [ox, oy - r - 30], [ox, oy - r - 8]]);
        s += hortum(gh, 9, kapak ? SOLUK : mix(IYI, 55, KAGIT));
        if (!kapak) for (let k = 0; k < 8; k++) { const q = S.boyunca(gh, (t * (0.06 + 0.4 * gz) + k / 8) % 1); s += C(q[0], q[1], 3, { f: KAGIT, s: k / 8 < 0.3 + 0.7 * fo ? KIRMIZI : SOLUK, w: 1.8 }); }
        /* sabit kan akımı */
        const gi = [[ox - r - (dar ? 14 : 70), oy], [ox - r + 4, oy]], ci = [[ox + r - 4, oy], [dar ? 354 : ox + r + 70, oy]], cik = kapak ? 0 : 0.3 + 0.7 * fo;
        s += hortum(gi, 15, MAVI, { tel: 1 }) + hortum(ci, 15, kan(cik), { tel: 1 }) + akan(S, gi, t, { n: dar ? 2 : 4, hiz: 0.5, c: MAVI, r: 4.2 }) + akan(S, ci, t, { n: 5, hiz: 0.42, c: kan(cik), r: 4.2 }) + oksi(ox, oy, r, { cikan: cik });
        for (let k = 0; k < Math.round(1 + 8 * gz) * (kapak ? 0 : 1); k++) { const u = (t * 0.4 + k / 9) % 1; s += C(ox - 22 + (k * 17) % 46, oy + r * 0.3 + u * (r * 0.95), 3.6, { f: MOR, o: 1 - u * 0.7 }); }
        if (kapak) s += R(ox - 15, oy - r - 24, 30, 20, { r: 5, f: KIRMIZI, s: INK, w: 2 }) + P(`M${ox - 9} ${oy - r - 14}h18`, { s: KAGIT, w: 3 }) + S.t(ox + 22, oy - r - 10, 'Tapón', { c: 'b k', renk: 'crit' });
        const sy = oy + r + (dar ? 32 : 42);
        s += S.t(rx - (dar ? 34 : 40), ry + rh + 36, 'Gas de barrido', { c: 'b k' }) + (kapak ? '' : S.t(ox + (dar ? 16 : 0), sy, 'Salida de CO₂', { a: 'middle', c: 'k', renk: 'clin' }));
        /* kilitli kan akışı */
        const kx = dar ? 196 : 190, ky = dar ? 290 : 322; s += R(kx - 9, ky - 8, 18, 14, { r: 3, f: VURGU, s: INK, w: 1.2 }) + P(`M${kx - 5} ${ky - 8}v-5a5 5 0 0 1 10 0v5`, { s: INK, w: 2.2 }) + S.t(kx + 15, ky + 4, 'Flujo sanguíneo fijo', { c: 'b k' });
        /* doğal akciğer: membran payı azaldıkça akciğer üstlenir */
        const ax = dar ? 74 : 444, ay = dar ? 318 : 84, k = dar ? 1.5 : 1.45, op = 1 - 0.8 * fo, cp = kis(1 - gz * 0.95, 0.1, 1);
        s += P(`M${ax + 60 * k + 8} ${ay - 18}V${ay + 46}M${ax + 60 * k + 8} ${ay + 44}L${ax + 60 * k - 8} ${ay + 64}M${ax + 60 * k + 8} ${ay + 44}L${ax + 60 * k + 24} ${ay + 64}`, { s: PLASTIKC, w: 12 }) + P(`M${ax + 60 * k + 8} ${ay - 18}V${ay + 46}`, { s: KAGIT, w: 7, da: '5 3', uc: 'butt' }) + akciger(ax, ay, k) + akciger(ax + 120 * k + 16, ay, k, { ayna: true });
        const oy2 = ay + 56 * k, lx = ax + 24 * k, rx2 = ax + 96 * k + 12;
        s += okBas([lx, ay - 18], [lx, oy2], KIRMIZI, 2 + 7 * op, 10 + 8 * op) + okBas([rx2, oy2], [rx2, ay - 18], MOR, 2 + 7 * cp, 10 + 8 * cp) + S.t(lx - 12, ay - 8, 'O₂', { a: 'end', c: 'b k', renk: 'crit' }) + S.t(rx2 + 12, ay - 8, 'CO₂', { c: 'b k', renk: 'clin' });
        return s + S.t(ax + 60 * k + 8, ay + 90 * k + 26, 'Pulmones del paciente', { a: 'middle', c: 'b k' });
      },
      metin: (p) => (p.g < 0.05 ? `<b>Prueba del «tapón».</b> El gas de barrido se cortó por completo. Puede dañar el oxigenador; si la prueba fracasa, puede ser necesario cambiar el oxigenador. ${K(1150)}`
        : p.g < 0.8 ? `<b>Por debajo de 0,8 L/min.</b> El libro describe este nivel solo durante unos minutos. ${K(1150)}`
          : p.o < 40 || p.g < 2 ? `La contribución de la membrana disminuyó y se pone a prueba el intercambio de gases del pulmón. El flujo sanguíneo no cambia. ${K(1150)}`
            : `Como la bomba no apoya al corazón, no se modifica el flujo sanguíneo. Reduzca el soporte de O₂ con la FiO₂ y la eliminación de CO₂ con el flujo de gas. ${K(1150)}`)
    });
  }
  VIZ.yb06b_rampa = (el) => {
    el.innerHTML = '<div class="yb06b-grup"><span>Soporte</span><div class="seg" role="group" aria-label="Tipo de soporte"><button type="button" data-ym="va" aria-pressed="true">VA: reducir el flujo sanguíneo</button><button type="button" data-ym="vv" aria-pressed="false">VV: reducir el gas</button></div></div>';
    let kapat = () => {}, ic = null;
    const kur = (m) => { kapat(); if (ic) ic.remove(); ic = document.createElement('div'); el.append(ic); kapat = (m === 'va' ? rampaVA : rampaVV)(ic); };
    const tik = (e) => { const b = e.target.closest('[data-ym]'); if (!b) return; el.querySelectorAll('[data-ym]').forEach((z) => z.setAttribute('aria-pressed', z === b)); kur(b.dataset.ym); };
    el.addEventListener('click', tik);
    kur('va');
    return () => { el.removeEventListener('click', tik); kapat(); };
  };

  /* ========== 12. KOMPLİKASYON ORANLARI ========== */
  const SERI = {
    vv: { ad: 'Vaquer, 1042 pacientes', k: '1150', g: 'ECMO VV en SDRA: 12 estudios, 2000–2015.', v: [['Complicación médica', 40, UYARI, 'Se notificó en el 40% de los pacientes que recibieron VV por SDRA.'], ['Hemorragia', 29, KIRMIZI, 'Se notificó en el 29% de los pacientes.'], ['Infección', 17, IYI, 'Se notificó en el 17% de los pacientes.'], ['Hemorragia intracerebral', 5, MOR, 'Se notificó en el 5% de los pacientes; es un ejemplo del daño neurológico, uno de los principales problemas de todos los modos.']] },
    va: { ad: 'Cheng, 1866 pacientes', k: '1150–1151', g: 'ECMO VA en parada cardiaca o shock cardiogénico, 2005–2012.', v: [['Lesión renal aguda', 55, UYARI, 'La tasa más alta de la serie: 55%.'], ['Diálisis', 46, UYARI, 'Para la diálisis se notifica una tasa distinta, del 46%.'], ['Hemorragia mayor', 40, KIRMIZI, 'Se observó en el 40% de los pacientes; la tasa de retoracotomía en la ECMO central tras cardiotomía es similar.'], ['Infección significativa', 30, IYI, 'Se observó en el 30% de los pacientes.'], ['Isquemia del miembro inferior', 17, MAVI, 'Complicación vascular de la cánula femoral: 17%.'], ['Fasciotomía (compartimental)', 10, MAVI, 'Síndrome compartimental que requiere fasciotomía: 10%.'], ['Amputación', 5, MAVI, 'Amputación de extremidad inferior: 5%.']] },
    el: { ad: 'ELSO 2016, hemorragia', k: '1150', g: 'Tasa de hemorragia en el registro ELSO.', v: [['VV', 32, KIRMIZI, 'Hemorragia en VV: 32%.'], ['Cardiaca del adulto', 42, KIRMIZI, 'En el soporte cardiaco del adulto la hemorragia es del 42%; también son más frecuentes la insuficiencia renal y la hiperbilirrubinemia.']] }
  };
  VIZ.yb06b_oranlar = (el) => {
    let sec = -1, son = 'vv';
    const kapat = SEKIL.sahne(el, {
      vb: [640, 330], vbDar: [360, 400], hareket: false, baslik: 'Tasas de complicaciones de la ECMO, porcentaje',
      secenek: { id: 's', ad: 'Serie', liste: [{ d: 'vv', ad: 'VV en SDRA · 1042' }, { d: 'va', ad: 'VA en parada/shock · 1866' }, { d: 'el', ad: 'ELSO 2016 · hemorragia' }] },
      ciz: (S, t, p) => {
        if (p.s !== son) { son = p.s; sec = -1; }
        const V = SERI[p.s].v, dar = S.dar, x0 = dar ? 12 : 196, x1 = dar ? 318 : 596, y0 = 14, y1 = dar ? 356 : 288, X = (v) => x0 + ((x1 - x0) * v) / 60, bolu = (y1 - y0) / V.length, h = Math.min(dar ? 20 : 26, bolu * 0.62);
        let s = '';
        [0, 10, 20, 30, 40, 50, 60].forEach((v) => { s += P(`M${n1(X(v))} ${y0}V${y1}`, { s: SOLUK, w: 0.9, o: v ? 0.35 : 0.9 }) + (dar && v % 20 ? '' : S.t(X(v), y1 + 18, v + '\x25', { a: 'middle', c: 'k m' })); });
        V.forEach(([ad, v, c], i) => {
          const cy = y0 + bolu * (i + 0.5) + (dar ? 9 : 0), on = i === sec;
          s += `<g class="yb06b-cubuk" data-c="${i}" role="button" tabindex="0" aria-label="${ad}, ${v} por ciento" aria-pressed="${on}">${R(0, cy - bolu / 2 - (dar ? 9 : 0), dar ? 360 : 640, bolu, { r: 6, f: on ? mix(VURGU, 12, KAGIT) : 'transparent' })}`
            + P(`M${x0} ${n1(cy - h / 2)}H${n1(X(v) - 4)}q4 0 4 4v${n1(h - 8)}q0 4 -4 4H${x0}Z`, { f: acik(c, sec < 0 || on ? 82 : 42) }) + (dar ? S.t(x0, cy - h / 2 - 6, ad, { c: 'b k' }) : S.t(x0 - 10, cy + 5, ad, { a: 'end', c: 'k' })) + S.t(X(v) + 7, cy + 5, v + '\x25', { c: 'b' }) + '</g>';
        });
        return s + S.t((x0 + x1) / 2, y1 + 37, 'Tasa notificada (%)', { a: 'middle', c: 'k m' });
      },
      metin: (p) => { const Z = SERI[p.s], q = p.s === son && sec >= 0 ? Z.v[sec] : null; return q ? `<b>${q[0]}.</b> ${q[3]} ${K(Z.k)}` : `<b>${Z.ad}.</b> ${Z.g} Pulse una barra para ver el detalle. ${K(Z.k)}`; }
    });
    const sect = (e) => { const g = e.target.closest('[data-c]'); if (!g) return; if (e.type === 'keydown') { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); } const i = +g.dataset.c; sec = sec === i ? -1 : i; el.querySelector('[data-s][aria-pressed="true"]').click(); const y = el.querySelector(`[data-c="${i}"]`); if (y && e.type === 'keydown') y.focus(); };
    el.addEventListener('click', sect); el.addEventListener('keydown', sect);
    return () => { el.removeEventListener('click', sect); el.removeEventListener('keydown', sect); kapat(); };
  };
})();
