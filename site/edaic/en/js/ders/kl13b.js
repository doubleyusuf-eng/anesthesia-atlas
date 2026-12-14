(() => {
  'use strict';
  const VIZ = window.VIZ;
  const YL = KL13B_YOLLAR;

  /* ---------- ortak yardımcılar ---------- */
  const P = (S, d, dolgu, renk, w, ek) => `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w == null ? 2 : w};stroke-linejoin:round;stroke-linecap:round${ek ? ';' + ek : ''}"/>`;
  const boru = (S, d, r, w) => P(S, d, 'none', r, w) + P(S, d, 'none', r + '-soft', Math.max(1.5, w - 4));
  const sol = (s, o) => `<g style="opacity:${o}">${s}</g>`;
  const lab = (S, x, y, s, o) => S.t(x, y, s, { c: 'k', ...(o || {}) });
  const isaret = (S, x1, y1, x2, y2) => S.cizgi([ [x1, y1], [x2, y2] ], { renk: 'muted', w: 1.2 });
  const elips = (S, x, y, rx, ry, dolgu, renk, w) => `<ellipse cx="${S.f(x)}" cy="${S.f(y)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(dolgu)};stroke:${S.renk(renk || 'none')};stroke-width:${w || 1.2}"/>`;
  const dalga = (x, y1, y2, gen, adim) => { let d = `M${x} ${y1}`; let k = 0; for (let y = y1; y > y2; y -= adim) { d += ` Q${x + (k % 2 ? gen : -gen)} ${y - adim / 2} ${x} ${y - adim}`; k++; } return d; };
  // Panel: geniş ekranda sağda (x 422, en 210), dar ekranda çizimin altında (en 384).
  const panel = (S, H) => (S.dar ? { x: 8, y: H + 8, w: 384 } : { x: 422, y: 16, w: 210 });
  const vbP = (H, PH, HG) => ({ vb: [640, HG || H], vbDar: [400, H + PH] });
  function metre(S, x, y, w, ad, u, o = {}) {
    const r = o.renk || 'accent';
    let s = lab(S, x, y, ad, { c: 'k b' });
    s += S.kutu(x, y + 8, w, 12, { r: 6, dolgu: 'paper', renk: 'line' });
    s += S.kutu(x, y + 8, Math.max(4, w * S.clamp(u, 0, 1)), 12, { r: 6, dolgu: r, renk: r });
    if (o.esik != null) {
      const ex = x + w * o.esik;
      s += S.cizgi([ [ex, y + 3], [ex, y + 25] ], { renk: 'ink', w: 2.2 });
      if (o.esikAd) s += lab(S, ex, y + 38, o.esikAd, { a: 'middle', c: 'k b' });
    }
    if (o.uclar) s += lab(S, x, y + 38, o.uclar[0], { c: 'k m' }) + lab(S, x + w, y + 38, o.uclar[1], { a: 'end', c: 'k m' });
    return s;
  }

  /* ---------- 1) Lobülden siroza: fibrozis, portal akım, işlev ---------- */
  const LC = [200, 130], LR = 106, LA = LR * Math.cos(Math.PI / 6);
  const hx = (k, r = LR) => [LC[0] + r * Math.cos(k * Math.PI / 3), LC[1] + r * Math.sin(k * Math.PI / 3)];
  const kenar = (deg) => LA / Math.cos((((deg % 60) + 60) % 60 - 30) * Math.PI / 180);
  const radyal = (deg, r) => [LC[0] + r * Math.cos(deg * Math.PI / 180), LC[1] + r * Math.sin(deg * Math.PI / 180)];
  function lobul(S, t, durum) {
    const fib = durum.fib, solgun = durum.solgun || 1;
    const altig = [0, 1, 2, 3, 4, 5].map((k) => hx(k));
    const dAlt = 'M' + altig.map((p) => p.map(S.f).join(' ')).join('L') + 'Z';
    let s = P(S, dAlt, 'paper', 'line', 1.5);
    let kord = '';
    for (let a = 10; a < 360; a += 20) kord += S.cizgi([radyal(a, 22), radyal(a, kenar(a) - 7)], { renk: 'clin-soft', w: 11 });
    s += sol(kord, solgun);
    let akim = '';
    for (let a = 0; a < 360; a += 20) {
      const yol = [radyal(a, kenar(a) - 4), radyal(a, 18)];
      akim += S.akis(yol, t, { renk: 'basic', n: a % 60 ? 1 : 2, hiz: durum.hiz, r: 2.8 });
    }
    s += akim;
    if (fib > 0) {
      s += P(S, dAlt, 'none', 'warn', 2 + 12 * fib, 'opacity:.85');
      s += sol(S.cizgi([altig[3], radyal(180, 20)], { renk: 'warn', w: 9 }) + S.cizgi([altig[1], radyal(60, 20)], { renk: 'warn', w: 9 }), fib);
      const nod = [[150, 95], [252, 102], [218, 182]].map(([x, y], i) => P(S, `M${x - 26} ${y} C${x - 26} ${y - 22} ${x + 22} ${y - 28} ${x + 27} ${y - 2} C${x + 30} ${y + 20} ${x - 8} ${y + 30 + i * 2} ${x - 26} ${y} Z`, 'clin-soft', 'clin', 2)).join('');
      s += sol(nod, S.clamp((fib - 0.4) / 0.6, 0, 1));
    }
    s += S.daire(LC[0], LC[1], 15, { dolgu: 'basic-soft', renk: 'basic', w: 2 });
    altig.forEach(([x, y], k) => {
      const ox = (x - LC[0]) * 0.08, oy = (y - LC[1]) * 0.08;
      const pv = k === 3 && durum.pvBuyuk ? 11 : 7;
      s += S.daire(x + ox, y + oy, pv, { dolgu: 'basic-soft', renk: 'basic', w: 1.8 })
        + S.daire(x + ox + 9, y + oy - 7, 3.8, { dolgu: 'crit-soft', renk: 'crit', w: 1.5 })
        + S.daire(x + ox - 8, y + oy - 8, 3.4, { dolgu: 'ok-soft', renk: 'ok', w: 1.5 });
    });
    s += isaret(S, 214, 122, 318, 70) + lab(S, 322, 74, 'Central vein');
    s += isaret(S, hx(3)[0] - 4, hx(3)[1] + 10, 26, 172) + lab(S, 6, 188, 'Portal tract');
    s += isaret(S, 238, 150, 318, 214) + lab(S, 322, 218, ['Sinusoidal', 'flow']);
    if (fib > 0.5) s += isaret(S, 280, 66, 318, 30) + lab(S, 322, 34, ['Fibrous', 'septum'], { renk: 'warn', c: 'k b' });
    return s;
  }
  const H1 = 262;
  VIZ.kl13b_hasar = (el) => SEKIL.adim(el, {
    ...vbP(H1, 128), baslik: 'Development of cirrhosis in the liver lobule', hareket: true, oto: false,
    adimlar: YL.hasar.map(([ad, , , metin], i) => ({
      ad, metin,
      ciz(S, t) {
        const pn = panel(S, H1);
        const fib = i === 0 ? S.clamp(t / 3, 0, 1) : 1;
        let s = lobul(S, t, { fib, hiz: i === 0 ? 0.35 - 0.2 * fib : 0.12, pvBuyuk: i > 0, solgun: i === 2 ? 0.4 : 1 });
        let m = '';
        if (i === 0) {
          m += metre(S, pn.x, pn.y + 14, pn.w, 'Fibrosis', 0.15 + 0.75 * fib, { renk: 'warn' });
          m += metre(S, pn.x, pn.y + 54, pn.w, 'Regular hepatocyte cords', 0.95 - 0.6 * fib, { renk: 'clin' });
        } else if (i === 1) {
          s += P(S, 'M86 140 C60 170 40 200 18 236', 'none', 'basic', 9) + P(S, 'M86 140 C60 170 40 200 18 236', 'none', 'basic-soft', 5);
          s += S.akis([ [86, 140], [60, 175], [40, 205], [18, 236] ], t, { renk: 'basic', n: 3, hiz: 0.5, r: 3.2 });
          s += lab(S, 26, 256, 'Collateral → varix', { c: 'k b', renk: 'basic' });
          m += metre(S, pn.x, pn.y + 14, pn.w, 'Resistance to portal flow', 0.88, { renk: 'warn' });
          m += metre(S, pn.x, pn.y + 54, pn.w, 'Flow through the sinusoid', 0.3, { renk: 'basic' });
          m += metre(S, pn.x, pn.y + 94, pn.w, 'Portal pressure', 0.85, { renk: 'crit' });
        } else {
          const by = [ [92, 118], [110, 30], [290, 22], [330, 56], [392, 92] ];
          s += S.cizgi(by, { renk: 'clin', w: 2, kesik: true }) + S.akis(by, t, { renk: 'clin', n: 5, hiz: 0.25, r: 3.6 });
          s += lab(S, 120, 18, 'Toxins not cleared', { c: 'k b', renk: 'clin' });
          m += metre(S, pn.x, pn.y + 14, pn.w, 'Synthesis (albumin, factors)', 0.3, { renk: 'clin' });
          m += metre(S, pn.x, pn.y + 54, pn.w, 'Metabolism and clearance', 0.28, { renk: 'clin' });
          m += metre(S, pn.x, pn.y + 94, pn.w, 'Toxin load, endothelial damage', 0.85, { renk: 'crit' });
        }
        return s + m;
      },
    })),
  });

  /* ---------- 2) Portal sistem ve varis kanamasında seçenekler ---------- */
  const H2 = 312;
  const KARACIGER = 'M182 112 C200 62 268 30 338 32 C378 34 396 58 394 92 C392 132 368 160 330 168 C290 176 242 162 212 146 C194 137 180 126 182 112 Z';
  const MIDE = 'M107 96 C82 72 50 96 54 136 C58 186 120 206 176 192 C200 186 214 174 222 162 L213 151 C200 163 180 170 160 161 C140 152 133 122 133 96 Z';
  const DALAK = 'M22 214 C12 238 26 270 56 268 C72 266 68 246 60 238 C70 228 68 210 54 204 C40 198 28 202 22 214 Z';
  function portal(S, t, o) {
    let s = '';
    s += boru(S, 'M354 0 L354 312', 'basic', 16);
    s += P(S, KARACIGER, 'clin-soft', 'clin', 2.2, 'opacity:.92');
    s += boru(S, 'M302 92 C320 80 336 70 352 62', 'basic', 7) + boru(S, 'M328 124 C338 104 346 92 352 84', 'basic', 7);
    s += boru(S, 'M282 152 C268 136 254 122 238 110', 'basic', 6) + boru(S, 'M282 152 C298 134 310 116 322 100', 'basic', 6);
    s += P(S, 'M107 0 L107 96 L133 96 L133 0', 'warn-soft', 'warn', 2.2);
    s += P(S, MIDE, 'warn-soft', 'warn', 2.2);
    if (o.kanMide) s += sol(P(S, 'M62 150 C70 186 120 200 170 190 C150 178 110 176 62 150 Z', 'crit-soft', 'crit', 1.5), o.kanMide);
    s += P(S, DALAK, 'crit-soft', 'crit', 2);
    s += boru(S, 'M62 236 C112 240 170 240 232 234', 'basic', 12);
    s += boru(S, 'M236 312 C232 286 232 258 232 234', 'basic', 13);
    s += boru(S, 'M232 234 C246 206 262 180 282 152', 'basic', 16);
    s += boru(S, 'M190 238 C180 192 150 152 126 104', 'basic', 7);
    s += P(S, 'M262 162 C282 212 298 252 300 284', 'none', 'basic', 5) + P(S, 'M262 162 C282 212 298 252 300 284', 'none', 'basic-soft', 2);
    for (let a = 0; a < 360; a += 45) { const r1 = 7, r2 = 22; const c = Math.cos(a * Math.PI / 180), z = Math.sin(a * Math.PI / 180); s += P(S, `M${300 + r1 * c} ${290 + r1 * z} Q${300 + (r1 + r2) / 2 * c + 4 * z} ${290 + (r1 + r2) / 2 * z - 4 * c} ${300 + r2 * c} ${290 + r2 * z}`, 'none', 'basic', 2.5); }
    const vw = o.varis;
    s += P(S, dalga(113, 94, 24, 5, 14), 'none', 'basic', vw) + P(S, dalga(127, 94, 30, 5, 14), 'none', 'basic', vw);
    s += S.akis([ [236, 310], [232, 234], [282, 152] ], t, { renk: 'basic', n: 3, hiz: o.hiz, r: 3 });
    s += S.akis([ [62, 236], [232, 234] ], t, { renk: 'basic', n: 3, hiz: o.hiz, r: 3 });
    s += S.akis([ [190, 238], [160, 172], [126, 104] ], t, { renk: 'basic', n: 2, hiz: o.hiz * 1.2, r: 2.6 });
    s += lab(S, 140, 16, 'Oesophagus') + isaret(S, 110, 52, 92, 40) + lab(S, 90, 36, 'Varix', { a: 'end', c: 'k b', renk: 'basic' });
    s += lab(S, 74, 134, 'Stomach') + lab(S, 8, 296, 'Spleen') + lab(S, 248, 214, 'Portal vein', { c: 'k b' }) + lab(S, 80, 256, 'Splenic vein');
    s += lab(S, 250, 76, 'Liver', { c: 'b' }) + lab(S, 346, 14, 'IVC', { a: 'end' }) + lab(S, 272, 304, 'Periumbilical', { a: 'end' });
    return s;
  }
  VIZ.kl13b_kanama = (el) => SEKIL.adim(el, {
    ...vbP(H2, 150), baslik: 'Portosystemic collaterals and options in variceal bleeding', hareket: true, oto: false,
    adimlar: YL.kanama.map(([ad, , , metin], i) => ({
      ad, metin,
      ciz(S, t) {
        const pn = panel(S, H2);
        const kanar = i === 0 || i === 3 || (i === 1 && t < 2.5);
        let s = portal(S, t, { varis: i === 2 ? 3 : 5.5, hiz: i === 2 ? 0.55 : 0.25, kanMide: i === 1 ? 0.5 : i === 2 ? 0.2 : 0.8 });
        if (kanar) s += S.akis([ [118, 70], [120, 96], [112, 130], [96, 160] ], t, { renk: 'crit', n: 4, hiz: 0.6, r: 3.6 });
        let m = '';
        if (i === 0) {
          const u = 0.35 + 0.45 * S.clamp((t % 6) / 6, 0, 1);
          m += metre(S, pn.x, pn.y + 14, pn.w, 'Intravascular volume', u, { renk: 'basic' });
          m += S.rozet(pn.x + 92, pn.y + 62, 'IV fluid + blood products', { w: 184 });
          m += S.rozet(pn.x + 92, pn.y + 96, 'Stomach: blood and food', { w: 184, dolgu: 'crit-soft', renk: 'crit' });
        } else if (i === 1) {
          const y = Math.min(62, 10 + t * 26);
          s += P(S, `M120 -4 L120 ${y}`, 'none', 'ink', 9) + P(S, `M120 -4 L120 ${y}`, 'none', 'muted', 5) + S.daire(120, y + 2, 4, { dolgu: 'accent', renk: 'paper', w: 1 });
          if (t > 2.5) s += elips(S, 115, 60, 7, 3, 'none', 'ink', 2.4);
          ['Sclerotherapy', 'Electrocoagulation', 'Haemoclip', 'Banding'].forEach((a, k) => { m += S.rozet(pn.x + (S.dar ? (k % 2) * 194 + 92 : 92), pn.y + 12 + (S.dar ? Math.floor(k / 2) * 32 : k * 30), a, { w: 180 }); });
          m += S.rozet(pn.x + 92, pn.y + (S.dar ? 84 : 132), 'Unipolar cautery: pacemaker / ICD', { w: 184, dolgu: 'warn-soft', renk: 'warn' });
        } else if (i === 2) {
          s += P(S, 'M282 152 C300 124 326 92 352 66', 'none', 'muted', 11) + P(S, 'M282 152 C300 124 326 92 352 66', 'none', 'paper', 7, 'stroke-dasharray:3 3');
          s += S.akis([ [282, 152], [300, 124], [326, 92], [352, 66], [354, 0] ], t, { renk: 'basic', n: 4, hiz: 0.5, r: 3.2 });
          s += lab(S, 330, 150, 'TIPS', { c: 'b', renk: 'accent' });
          m += metre(S, pn.x, pn.y + 14, pn.w, 'Portal pressure', 0.38, { renk: 'crit' });
          m += metre(S, pn.x, pn.y + 54, pn.w, 'Further bleeding', 0.3, { renk: 'crit' });
          m += metre(S, pn.x, pn.y + 94, pn.w, 'Frequency of encephalopathy', 0.72, { renk: 'clin' });
        } else {
          const x = pn.x + pn.w / 2, y = pn.y + 34;
          m += P(S, `M${x} ${y - 28} l70 28 -70 28 -70 -28 Z`, 'accent-soft', 'accent', 2) + lab(S, x, y - 2, ['Liver', 'reserve?'], { a: 'middle', c: 'k b', lh: 15 });
          const ay = y + 52, w2 = pn.w / 2 - 6;
          m += S.ok([ [x - 70, y], [pn.x + w2 / 2, y], [pn.x + w2 / 2, ay] ], { renk: 'ok' }) + S.ok([ [x + 70, y], [pn.x + pn.w - w2 / 2, y], [pn.x + pn.w - w2 / 2, ay] ], { renk: 'crit' });
          m += S.kutu(pn.x, ay, w2, 50, { yazi: ['Low risk:', 'shunt'], yc: 'k b', dolgu: 'ok-soft', renk: 'ok' });
          m += S.kutu(pn.x + pn.w - w2, ay, w2, 72, { yazi: ['High risk:', 'ablation,', 'transection,', 'devask.'], yc: 'k b', lh: 15, dolgu: 'crit-soft', renk: 'crit' });
        }
        return s + m;
      },
    })),
  });

  /* ---------- 3) Balon tamponadı ---------- */
  const H3 = 300;
  VIZ.kl13b_tamponad = (el) => SEKIL.sahne(el, {
    ...vbP(H3, 104), baslik: 'Balloon tamponade with a Sengstaken–Blakemore tube', hareket: true, sure: 9,
    ciz(S, t) {
      const pn = panel(S, H3);
      const ug = S.clamp((t - 2) / 2, 0, 1), ue = S.clamp((t - 4.5) / 2, 0, 1);
      let s = P(S, 'M170 0 L172 150 C160 168 120 172 100 196 C80 226 96 280 160 292 C230 300 320 280 360 232 C380 206 372 186 352 182 C330 180 320 200 290 210 C260 220 236 192 228 150 L230 0 Z', 'warn-soft', 'warn', 2.6);
      s += P(S, 'M182 0 L183 150 M218 0 L217 150', 'none', 'warn', 1, 'opacity:.35');
      const vg = 5 * (1 - 0.75 * ue), vw = 5 - 2 * ue;
      s += P(S, dalga(180, 150, 70, vg, 13), 'none', 'basic', vw) + P(S, dalga(220, 150, 70, vg, 13), 'none', 'basic', vw);
      const kan = 1 - S.clamp((t - 4.5) / 1.5, 0, 1);
      if (kan > 0) s += sol(S.akis([ [184, 110], [198, 150], [190, 200], [170, 250] ], t, { renk: 'crit', n: 5, hiz: 0.5, r: 3.8 }), kan);
      const rg = 4 + 36 * ug, gy = 158 + rg * 0.85;
      s += P(S, 'M200 -6 L200 248', 'none', 'muted', 8) + P(S, 'M200 -6 L200 248', 'none', 'paper', 3);
      s += elips(S, 200, 251, 4, 6, 'muted', 'muted') + [232, 240].map((y) => S.daire(200, y, 1.6, { dolgu: 'ink', renk: 'ink', w: 0.5 })).join('');
      s += `<ellipse cx="200" cy="${S.f(gy)}" rx="${S.f(rg * 1.15)}" ry="${S.f(rg)}" style="fill:${S.renk('paper')};fill-opacity:.72;stroke:${S.renk('muted')};stroke-width:2"/>`;
      const ew = 4 + 22 * ue;
      s += `<rect x="${S.f(200 - ew)}" y="68" width="${S.f(2 * ew)}" height="${S.f(80)}" rx="${S.f(ew)}" style="fill:${S.renk('paper')};fill-opacity:.72;stroke:${S.renk('muted')};stroke-width:2"/>`;
      s += P(S, 'M200 -6 L200 248', 'none', 'muted', 4);
      s += lab(S, 236, 20, 'Oesophagus') + isaret(S, 178, 120, 120, 104) + lab(S, 116, 100, 'Varix', { a: 'end', c: 'k b', renk: 'basic' });
      s += isaret(S, 200 + ew, 92, 262, 76) + lab(S, 266, 80, ['Oesophageal', 'balloon']);
      s += isaret(S, 200 + rg, gy, 290, 250) + lab(S, 294, 262, ['Gastric', 'balloon']);
      s += lab(S, 110, 240, 'Stomach');
      const faz = t < 2 ? 'Balloons deflated' : t < 4.5 ? 'Gastric balloon inflating' : t < 6.5 ? 'Oesophageal balloon inflating' : 'Tamponade';
      let m = S.rozet(pn.x + 100, pn.y + 12, faz, { w: 200 });
      m += metre(S, pn.x, pn.y + 44, pn.w, 'Bleeding from a varix', 0.15 + 0.75 * kan, { renk: 'crit' });
      m += lab(S, pn.x, pn.y + 88, ['Other non-surgical options:', 'vasopressin, somatostatin,', 'propranolol'], { c: 'k m', lh: 16 });
      return s + m;
    },
    metin: (p, t) => (t < 4.5
      ? 'Besides vasopressin, somatostatin and propranolol, the book lists balloon tamponade with a Sengstaken–Blakemore tube among the non-surgical options. [[K7 s. 1379]]'
      : 'While tamponade is maintained, blood loss is replaced with intravenous fluid and blood products. If bleeding does not stop or recurs, emergency surgery may be needed. [[K7 s. 1379]]'),
  });

  /* ---------- 4) Child sınıflaması: ölçütler ve mortalite ---------- */
  const GR = ['A', 'B', 'C'], GRR = ['ok', 'warn', 'crit'], MORT = [5, 10, 50];
  const bilG = (v) => (v < 2 ? 0 : v <= 3 ? 1 : 2), albG = (v) => (v > 3.5 ? 0 : v >= 3 ? 1 : 2);
  function olcek(S, x, y, w, ad, min, max, bant, v, birim, isaretler) {
    const X = (q) => x + ((q - min) / (max - min)) * w;
    let s = lab(S, x, y, ad, { c: 'k b' });
    bant.forEach(([a, b, g]) => { s += `<rect x="${S.f(X(a))}" y="${y + 10}" width="${S.f(X(b) - X(a))}" height="20" style="fill:${S.renk(GRR[g] + '-soft')};stroke:${S.renk(GRR[g])};stroke-width:1"/>` + lab(S, (X(a) + X(b)) / 2, y + 25, GR[g], { a: 'middle', c: 'k b', renk: GRR[g] }); });
    isaretler.forEach((q) => { s += lab(S, X(q), y + 46, String(q), { a: 'middle', c: 'k m' }); });
    const mx = X(S.clamp(v, min, max));
    s += P(S, `M${S.f(mx)} ${y + 8} l-7 -10 h14 Z`, 'ink', 'ink', 1) + S.cizgi([ [mx, y + 8], [mx, y + 32] ], { renk: 'ink', w: 2.4 });
    s += lab(S, x + w, y, `${String(v.toFixed(1))} ${birim}`, { a: 'end', c: 'k a' });
    return s;
  }
  const KLIN = { A: 'No ascites · no encephalopathy · excellent nutrition', B: 'Ascites controlled · minimal encephalopathy · good nutrition', C: 'Ascites hard to control · coma · poor nutrition' };
  VIZ.kl13b_rezerv = (el) => SEKIL.sahne(el, {
    vb: [640, 250], vbDar: [400, 452], baslik: 'Child classification: criteria and mortality',
    secenek: { id: 'k', ad: 'Clinical picture', liste: [{ d: 'A', ad: 'No ascites' }, { d: 'B', ad: 'Ascites controlled' }, { d: 'C', ad: 'Ascites hard to control' }] },
    param: [{ id: 'bil', ad: 'Bilirubin', min: 0.5, max: 5, adim: 0.1, deger: 1.6, birim: 'mg/dL' }, { id: 'alb', ad: 'Albumin', min: 2, max: 4.5, adim: 0.1, deger: 3.2, birim: 'g/dL' }],
    ciz(S, t, p) {
      const w = S.dar ? 384 : 370, x = 8;
      const gB = bilG(p.bil), gA = albG(p.alb), gK = GR.indexOf(p.k);
      let s = olcek(S, x, 20, w, 'Serum bilirubin (mg/dL)', 0.5, 5, [ [0.5, 2, 0], [2, 3, 1], [3, 5, 2] ], p.bil, 'mg/dL', [2, 3]);
      s += olcek(S, x, 94, w, 'Serum albumin (g/dL)', 2, 4.5, [ [2, 3, 2], [3, 3.5, 1], [3.5, 4.5, 0] ], p.alb, 'g/dL', [3, 3.5]);
      s += lab(S, x, 170, 'Ascites · encephalopathy · nutrition', { c: 'k b' });
      s += S.kutu(x, 180, w, 30, { r: 8, dolgu: GRR[gK] + '-soft', renk: GRR[gK] }) + lab(S, x + 10, 200, `${p.k}: ${KLIN[p.k]}`, { c: 'k' });
      // mortalite çubukları
      const cx = S.dar ? 62 : 446, cy = S.dar ? 264 : 36, ch = S.dar ? 140 : 166, cw = S.dar ? 320 : 180;
      const Y = (v) => cy + ch - (v / 60) * ch;
      s += lab(S, cx - 46, cy - 20, 'Mortality in the table (%)', { c: 'k b' });
      [0, 20, 40, 60].forEach((v) => { s += `<line x1="${cx}" x2="${cx + cw}" y1="${S.f(Y(v))}" y2="${S.f(Y(v))}" class="sk-izgara"/>` + lab(S, cx - 6, Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
      const secili = new Set([gB, gA, gK]);
      GR.forEach((g, k) => {
        const bx = cx + 14 + k * (cw / 3), bw = cw / 3 - 26, on = secili.has(k);
        s += `<rect x="${S.f(bx)}" y="${S.f(Y(MORT[k]))}" width="${S.f(bw)}" height="${S.f(Y(0) - Y(MORT[k]))}" rx="3" style="fill:${S.renk(on ? GRR[k] : GRR[k] + '-soft')};stroke:${S.renk(GRR[k])};stroke-width:1.5"/>`;
        if (k === 0) s += S.cizgi([ [bx, Y(2)], [bx + bw, Y(2)] ], { renk: 'paper', w: 1.5, kesik: true });
        s += lab(S, bx + bw / 2, Y(MORT[k]) - 8, k === 0 ? '2–5' : String(MORT[k]), { a: 'middle', c: 'k b' }) + lab(S, bx + bw / 2, Y(0) + 18, GR[k], { a: 'middle', c: 'b', renk: GRR[k] });
      });
      return s;
    },
    metin(p) {
      const gB = bilG(p.bil), gA = albG(p.alb), gK = GR.indexOf(p.k), en = Math.max(gB, gA, gK);
      return `<b>Bilirubin Group ${GR[gB]}, albumin Group ${GR[gA]}, clinical picture Group ${GR[gK]}.</b> The table shows these criteria together; the coloured bars mark the groups into which the selected values fall. Group ${GR[en]} row: ${YL.rezerv[en][3]}`;
    },
  });

  /* ---------- 5) Pulmoner arteriyol: HPS genişleme, POPH daralma ---------- */
  const H5 = 232;
  function arteriyol(S, t, hps) {
    const yc = 116, lum = hps ? 34 : 6, duv = hps ? 4 : 18;
    let s = '';
    const ay = yc - lum - duv - 30, by = yc + lum + duv + 30;
    [60, 140, 220, 300].forEach((x, k) => {
      s += P(S, `M${x - 34} ${ay + 6} C${x - 40} ${ay - 30} ${x + 30} ${ay - 36} ${x + 34} ${ay + 2} C${x + 30} ${ay + 26} ${x - 26} ${ay + 30} ${x - 34} ${ay + 6} Z`, 'accent-soft', 'accent', 1.6);
      s += P(S, `M${x - 32} ${by - 4} C${x - 36} ${by + 30} ${x + 34} ${by + 34} ${x + 34} ${by} C${x + 32} ${by - 26} ${x - 28} ${by - 28} ${x - 32} ${by - 4} Z`, 'accent-soft', 'accent', 1.6);
      if (k === 3) s += lab(S, 392, ay + 6, 'Alveolus', { a: 'end', c: 'k b', renk: 'accent' });
    });
    if (!hps) s += `<rect x="20" y="${yc - lum - duv}" width="360" height="${2 * (lum + duv)}" rx="6" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.6"/>`;
    s += `<rect x="20" y="${yc - lum}" width="360" height="${2 * lum}" style="fill:${S.renk('paper')}"/>`;
    s += P(S, `M20 ${yc - lum - (hps ? 0 : duv)} L380 ${yc - lum - (hps ? 0 : duv)} M20 ${yc + lum + (hps ? 0 : duv)} L380 ${yc + lum + (hps ? 0 : duv)}`, 'none', hps ? 'crit' : 'warn', hps ? 3.5 : 2);
    s += P(S, `M20 ${yc - 12} L380 ${yc - 12} M20 ${yc + 12} L380 ${yc + 12}`, 'none', 'muted', 1.4, 'stroke-dasharray:5 4');
    const satir = hps ? [-26, -13, 0, 13, 26] : [0];
    const hiz = hps ? 60 : 22;
    satir.forEach((off, r) => {
      for (let k = 0; k < 7; k++) {
        const x = 24 + ((t * hiz + k * 52 + r * 19) % 352);
        const kenarda = Math.abs(off) >= 20 || !hps;
        const oks = kenarda ? S.clamp((x - 90) / 120, 0, 1) : 0;
        s += elips(S, x, yc + off, hps ? 5.5 : 4, hps ? 3.6 : 2.8, oks > 0.5 ? 'crit' : 'basic', 'paper', 1);
      }
    });
    s += S.ok([ [24, yc - lum - duv - 8 > 0 ? yc : yc], [60, yc] ], { renk: 'muted', w: 1.4 });
    if (hps) {
      s += S.rozet(330, yc, 'Shunt', { w: 52, dolgu: 'basic-soft', renk: 'basic' });
      s += lab(S, 20, H5 - 4, 'Dashed line: normal lumen', { c: 'k m' });
    } else {
      s += lab(S, 200, yc - lum - duv + 13, 'Medial hyperplasia, fibrosis', { a: 'middle', c: 'k b', renk: 'warn' });
      s += S.rozet(46, yc - 44, 'P ↑', { dolgu: 'crit-soft', renk: 'crit', w: 46 });
      s += lab(S, 20, H5 - 4, 'Dashed line: normal lumen', { c: 'k m' });
    }
    return s;
  }
  function kisaEksen(S, x, y, poph) {
    const rv = poph ? 74 : 42;
    let s = P(S, `M${x - 14} ${y - 32} C${x - rv} ${y - 40} ${x - rv} ${y + 40} ${x - 14} ${y + 32} Z`, 'basic-soft', 'basic', 3);
    s += poph ? P(S, `M${x - 16} ${y - 28} A28 28 0 1 1 ${x - 16} ${y + 28} Z`, 'crit-soft', 'crit', 6) : S.daire(x + 10, y, 28, { dolgu: 'crit-soft', renk: 'crit', w: 6 });
    s += lab(S, x - rv - 4, y + 5, 'RV', { a: 'end', c: 'k b', renk: 'basic' }) + lab(S, x + 10, y + 5, 'LV', { a: 'middle', c: 'k b', renk: 'crit' });
    return s;
  }
  VIZ.kl13b_akciger = (el) => SEKIL.sahne(el, {
    ...vbP(H5, 170), baslik: 'Dilatation and constriction in the pulmonary arteriole', hareket: true, sure: 60,
    secenek: { id: 'yanit', ad: 'Select the vascular response', liste: [{ d: 'genis', ad: 'HPS: dilatation' }, { d: 'dar', ad: 'POPH: constriction' }] },
    ciz(S, t, p) {
      const hps = p.yanit === 'genis', pn = panel(S, H5);
      let s = arteriyol(S, t, hps);
      let m = lab(S, pn.x, pn.y + 6, 'Short-axis view of the right and left ventricles', { c: 'k b' });
      m += kisaEksen(S, pn.x + (S.dar ? 120 : 120), pn.y + 62, !hps);
      m += metre(S, pn.x, pn.y + 118, pn.w, hps ? 'Arterial oxygenation' : 'Pulmonary vascular resistance', hps ? 0.45 : 0.85, { renk: hps ? 'basic' : 'warn' });
      if (S.dar) m += S.rozet(pn.x + 300, pn.y + 62, hps ? 'A–a > 15 mmHg' : 'RV load ↑', { w: 140, dolgu: hps ? 'basic-soft' : 'crit-soft', renk: hps ? 'basic' : 'crit' });
      else m += S.rozet(pn.x + 105, pn.y + 160, hps ? 'A–a > 15 mmHg' : 'Right ventricular load ↑', { w: 200, dolgu: hps ? 'basic-soft' : 'crit-soft', renk: hps ? 'basic' : 'crit' });
      return s + m;
    },
    metin: (p) => YL.akciger[p.yanit === 'genis' ? 0 : 1][3],
  });

  /* ---------- 6) HPS tanısında dört inceleme ---------- */
  const H6 = 236;
  function yatak(S, aci) {
    const hx0 = 150, hy = 170, r = aci * Math.PI / 180;
    let s = P(S, 'M60 186 L340 186 M80 186 L80 214 M320 186 L320 214', 'none', 'muted', 5);
    s += P(S, `M${hx0} ${hy} L330 ${hy} L330 182 L${hx0} 182 Z`, 'chip', 'muted', 2);
    const bx = hx0 - 96 * Math.cos(r), by = hy - 96 * Math.sin(r);
    s += P(S, `M${hx0} ${hy} L${S.f(bx)} ${S.f(by)} L${S.f(bx + 12 * Math.sin(r))} ${S.f(by + 12 * Math.cos(r))} L${hx0} 182 Z`, 'chip', 'muted', 2);
    s += S.daire(hx0, 182, 5, { dolgu: 'muted', renk: 'muted' });
    return s;
  }
  function pleth(S, x0, y0, w, amp, t) {
    const pts = [];
    for (let x = 0; x <= w; x += 4) { const ph = ((x / 46) + t * 1.1) % 1; pts.push([x0 + x, y0 - amp * (ph < 0.25 ? Math.sin(ph / 0.25 * Math.PI / 2) : Math.exp(-(ph - 0.25) * 4.2) * (1 + 0.15 * Math.sin((ph - 0.25) * 18)))]); }
    return S.cizgi(pts, { renk: 'accent', w: 2.4 });
  }
  function eko(S, t) {
    const atim = Math.floor(t) % 9, k = 1 - 0.035 * Math.max(0, Math.sin((t % 1) * Math.PI * 2));
    let s = P(S, 'M200 10 L64 186 A220 220 0 0 0 336 186 Z', 'chip', 'line', 1.5);
    const g = (d) => `<g transform="translate(200 100) scale(${S.f(k)}) translate(-200 -100)">${d}</g>`;
    let kalp = '';
    const SVd = 'M196 36 C160 48 140 88 146 120 L196 120 Z', SOLV = 'M204 36 C246 46 264 88 258 120 L204 120 Z';
    const SAd = 'M196 128 C150 128 144 172 172 178 C186 181 196 176 196 170 Z', SOLA = 'M204 128 C252 128 258 172 230 178 C216 181 204 176 204 170 Z';
    [SVd, SOLV, SAd, SOLA].forEach((d) => { kalp += P(S, d, 'paper', 'muted', 6); });
    const kab = (cx, cy, rx, ry, n, tohum) => { let q = ''; for (let i = 0; i < n; i++) { const a = (i * 2.4 + tohum + t * 0.6) % (Math.PI * 2), rr = ((i * 37) % 10) / 10; q += S.daire(cx + Math.cos(a) * rx * rr, cy + Math.sin(a) * ry * rr, 2.6, { dolgu: 'accent', renk: 'paper', w: 0.8 }); } return q; };
    if (atim >= 1) kalp += kab(172, 90, 18, 22, 12, 1) + kab(174, 152, 16, 14, 8, 2);
    if (atim >= 5) kalp += kab(230, 90, 18, 22, Math.min(12, (atim - 4) * 5), 3) + kab(228, 152, 16, 14, Math.min(8, (atim - 4) * 3), 4);
    s += g(kalp);
    s += lab(S, 160, 60, 'RV', { a: 'middle', c: 'k b' }) + lab(S, 240, 60, 'LV', { a: 'middle', c: 'k b' }) + lab(S, 168, 200, 'RA', { a: 'middle', c: 'k b' }) + lab(S, 232, 200, 'LA', { a: 'middle', c: 'k b' });
    return { s, atim };
  }
  function akcigerler(S, t) {
    const sag = 'M190 50 C150 40 112 80 104 140 C98 186 120 204 150 200 C176 196 190 180 190 160 Z';
    const sol2 = 'M210 50 C250 40 288 80 296 140 C302 186 280 204 250 200 C224 196 210 180 210 160 Z';
    let s = P(S, sag, 'accent-soft', 'accent', 2) + P(S, sol2, 'accent-soft', 'accent', 2);
    for (let i = 0; i < 26; i++) { const x = 120 + (i * 53) % 160, y = 80 + (i * 29) % 110; if (x > 186 && x < 214) continue; s += S.daire(x, y, 2.4, { dolgu: 'clin', renk: 'clin', w: 0.5 }); }
    s += boru(S, 'M200 48 C200 30 200 22 200 8', 'basic', 8);
    s += S.akis([ [200, 150], [200, 48], [200, 6] ], t, { renk: 'clin', n: 3, hiz: 0.3, r: 3 });
    s += lab(S, 214, 18, 'Systemic circulation → brain', { c: 'k b' });
    return s;
  }
  VIZ.kl13b_kontrast = (el) => SEKIL.sahne(el, {
    ...vbP(H6, 120), baslik: 'HPS: screening and demonstration of the shunt', hareket: true, sure: 9,
    secenek: { id: 'i', ad: 'Test', liste: YL.kontrast.map(([ad], i) => ({ d: String(i), ad })) },
    ciz(S, t, p) {
      const i = +p.i, pn = panel(S, H6);
      let s = '', m = '';
      if (i === 0) {
        const u = S.clamp((t % 9 - 1) / 3, 0, 1);
        s += yatak(S, 60 * u) + `<rect x="236" y="30" width="150" height="72" rx="8" style="fill:${S.renk('paper')};stroke:${S.renk('muted')};stroke-width:2"/>` + pleth(S, 244, 84, 134, 32 - 10 * u, t);
        s += lab(S, 244, 24, 'Pulse oximetry', { c: 'k b' }) + lab(S, 40, 140, u < 0.5 ? 'Supine' : 'Seated', { c: 'b' });
        m += metre(S, pn.x, pn.y + 14, pn.w, 'SpO₂ (room air)', 0.78 - 0.3 * u, { renk: u > 0.6 ? 'crit' : 'ok', esik: 0.6, esikAd: '96%' });
        m += S.rozet(pn.x + 100, pn.y + 80, 'Seated <96% → investigate', { w: 200 });
      } else if (i === 1) {
        s += P(S, 'M60 70 C40 20 140 10 150 60 C160 100 70 120 60 70 Z', 'accent-soft', 'accent', 2) + lab(S, 70, 24, 'Alveolus', { c: 'k m' });
        s += boru(S, 'M20 150 C80 150 120 150 300 150', 'basic', 18) + boru(S, 'M20 150 C60 190 160 200 300 180', 'basic', 14);
        s += S.akis([ [20, 150], [300, 150] ], t, { renk: 'crit', n: 5, hiz: 0.3, r: 3.4 }) + S.akis([ [20, 150], [60, 185], [160, 196], [300, 180] ], t, { renk: 'basic', n: 4, hiz: 0.3, r: 3.4 });
        s += S.ok([ [100, 104], [100, 138] ], { renk: 'accent' }) + lab(S, 110, 124, 'O₂', { c: 'k b', renk: 'accent' }) + lab(S, 160, 218, 'Blood passing through the shunt', { c: 'k b', renk: 'basic' });
        const cx = 330;
        s += `<rect x="${cx}" y="36" width="24" height="150" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.5"/><rect x="${cx + 34}" y="76" width="24" height="110" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.5"/>`;
        s += lab(S, cx + 12, 200, 'PAO₂', { a: 'middle', c: 'k b' }) + lab(S, cx + 46, 200, 'PaO₂', { a: 'middle', c: 'k b' });
        s += S.ok([ [cx + 64, 36], [cx + 64, 76] ], { renk: 'ink', cift: true, w: 1.6 });
        m += metre(S, pn.x, pn.y + 14, pn.w, 'Alveolar–arterial O₂ gradient', 0.62, { renk: 'crit', esik: 0.375, esikAd: '15 mmHg', uclar: ['0', '40'] });
        m += S.rozet(pn.x + 100, pn.y + 80, 'Gradient >15 mmHg', { w: 200 });
      } else if (i === 2) {
        const e = eko(S, t); s += e.s;
        const sayac = Math.max(0, e.atim - 1);
        m += lab(S, pn.x, pn.y + 6, `Beats after contrast on the right: ${sayac}`, { c: 'k b' });
        const dw = pn.w / 9;
        for (let k = 1; k <= 9; k++) { const x = pn.x + (k - 0.5) * dw; if (k >= 4 && k <= 6) m += `<rect x="${S.f(x - dw / 2)}" y="${pn.y + 16}" width="${S.f(dw)}" height="28" style="fill:${S.renk('accent-soft')}"/>`; m += S.daire(x, pn.y + 30, 7, { dolgu: k <= sayac ? 'accent' : 'paper', renk: 'accent', w: 1.5 }); }
        m += lab(S, pn.x + 4.5 * dw, pn.y + 62, 'In the left heart after 4–6 beats', { a: 'middle', c: 'k b', renk: 'accent' });
        m += lab(S, pn.x, pn.y + 88, 'Agitated saline: right heart first', { c: 'k m' });
      } else {
        s += akcigerler(S, t);
        m += metre(S, pn.x, pn.y + 14, pn.w, 'Brain uptake (Tc-99m MAA)', 0.6, { renk: 'clin', esik: 0.4, esikAd: '6%', uclar: ['0%', '15%'] });
        m += S.rozet(pn.x + 100, pn.y + 80, '>6% → AV communication', { w: 200 });
      }
      return s + m;
    },
    metin: (p) => YL.kontrast[+p.i][3],
  });

  /* ---------- 7) POPH: debi–basınç ilişkisi ---------- */
  VIZ.kl13b_poph = (el) => SEKIL.grafik(el, {
    vb: [640, 340], vbDar: [380, 400], baslik: 'POPH: pulmonary artery pressure as cardiac output rises',
    x: { min: 2, max: 12, ad: 'Cardiac output (L/min)', adimlar: [2, 4, 6, 8, 10, 12] },
    y: { min: 0, max: 70, ad: 'mPAP (mmHg)', adimlar: [0, 25, 35, 45, 70] },
    param: [
      { id: 'pvr', ad: 'Pulmonary vascular resistance', min: 100, max: 600, adim: 10, deger: 400, birim: 'dyn·s·cm⁻⁵' },
      { id: 'paop', ad: 'PAOP', min: 6, max: 16, adim: 1, deger: 10, birim: 'mmHg' },
      { id: 'co', ad: 'Cardiac output', min: 3, max: 11, adim: 0.5, deger: 5, birim: 'L/min' },
    ],
    egriler: [
      { f: (x, p) => p.paop + 240 * x / 80, renk: 'muted', kesik: true, w: 2, ad: 'PVR 240', adYer: 0.55 },
      { f: (x, p) => p.paop + p.pvr * x / 80, renk: 'clin', ad: 'Patient', adYer: 0.3 },
    ],
    ek: (S, p, X, Y) => {
      const bant = (a, b, r) => `<rect x="${S.f(X(2))}" y="${S.f(Y(b))}" width="${S.f(X(12) - X(2))}" height="${S.f(Y(a) - Y(b))}" style="fill:${S.renk(r)};opacity:.35"/>`;
      return bant(25, 35, 'ok-soft') + bant(35, 45, 'warn-soft') + bant(45, 70, 'crit-soft')
        + S.t(X(12) - 4, Y(30) + 5, 'Mild', { a: 'end', c: 'k m' }) + S.t(X(12) - 4, Y(40) + 5, 'Moderate', { a: 'end', c: 'k m' }) + S.t(X(12) - 4, Y(52) + 5, 'Severe', { a: 'end', c: 'k m' })
        + S.cizgi([ [X(2), Y(p.paop)], [X(12), Y(p.paop)] ], { renk: 'basic', w: 1.5, kesik: true }) + S.t(X(2) + 6, Y(p.paop) - 6, 'PAOP', { c: 'k', renk: 'basic' });
    },
    noktalar: (p) => [{ x: p.co, y: Math.min(70, p.paop + p.pvr * p.co / 80), renk: 'clin' }],
    okuma(p) {
      const mpap = p.paop + p.pvr * p.co / 80, tpg = mpap - p.paop;
      const sinif = mpap <= 25 ? 'below the POPH pressure criterion' : mpap <= 35 ? 'mild (25–35 mmHg)' : mpap <= 45 ? 'moderate (35–45 mmHg)' : 'severe (>45 mmHg)';
      return `<b>mPAP ≈ ${S0f(mpap)} mmHg: ${sinif}; transpulmonary gradient ${S0f(tpg)} mmHg${tpg > 12 ? ' (>12: obstruction to flow)' : ''}.</b> The lines are drawn from the relation PVR = 80 × (mPAP − PAOP) / output. The book's criteria are mPAP >25 mmHg, PVR >240 dyn·s·cm⁻⁵ and a normal wedge pressure; a transpulmonary gradient >12 mmHg reflects an obstruction to flow. [[K7 s. 1383–1384]] Raise the output: when output rises with reperfusion of the new graft, pressure rises too at the same resistance. ${YL.poph[mpap <= 35 ? 0 : mpap <= 45 ? 1 : 2][3]}`;
    },
  });
  const S0f = (v) => (Math.round(v * 10) / 10).toString();

  /* ---------- 8) Diürez: günlük kilo kaybı sınırı ---------- */
  VIZ.kl13b_diurez = (el) => SEKIL.grafik(el, {
    vb: [640, 330], vbDar: [380, 380], baslik: 'Total weight loss during diuresis',
    secenek: { id: 'd', ad: 'Finding', liste: [{ d: 'asit', ad: 'Ascites alone' }, { d: 'odem', ad: 'Ascites + peripheral oedema' }] },
    x: { min: 0, max: 7, ad: 'Day', adimlar: [0, 1, 2, 3, 4, 5, 6, 7] },
    y: { min: 0, max: 8, ad: 'Total weight loss (kg)', adimlar: [0, 2, 4, 6, 8] },
    param: [
      { id: 'hiz', ad: 'Daily weight loss', min: 0.1, max: 1.5, adim: 0.1, deger: 0.8, birim: 'kg/day' },
      { id: 'na', ad: 'Serum Na⁺', min: 120, max: 140, adim: 1, deger: 134, birim: 'mEq/L' },
    ],
    egriler: [
      { f: (x, p) => (p.d === 'asit' ? 0.5 : 1) * x, renk: 'ok', kesik: true, ad: 'Upper limit', adYer: 0.95 },
      { f: (x, p) => p.hiz * x, renk: 'clin', ad: 'Patient', adYer: 0.6 },
    ],
    ek: (S, p, X, Y) => {
      const s = p.d === 'asit' ? 0.5 : 1;
      return `<path d="M${S.f(X(0))} ${S.f(Y(0))}L${S.f(X(7))} ${S.f(Y(Math.min(8, 7 * s)))}L${S.f(X(7))} ${S.f(Y(8))}L${S.f(X(Math.min(7, 8 / s)))} ${S.f(Y(8))}Z" style="fill:${S.renk('crit-soft')};opacity:.45"/>`
        + S.t(X(1.2), Y(7), 'Risk of intravascular volume depletion', { c: 'k b', renk: 'crit' })
        + (p.na < 130 ? S.rozet(X(5.2), Y(1.2), 'Water <1.5 L/day', { dolgu: 'warn-soft', renk: 'warn', w: 130 }) : '');
    },
    noktalar: (p) => [{ x: 7, y: Math.min(8, 7 * p.hiz), renk: 'clin' }],
    okuma(p) {
      const sinir = p.d === 'asit' ? 0.5 : 1, a = p.hiz > sinir + 1e-9;
      return `<b>${String(p.hiz.toFixed(1))} kg/day ${a ? 'exceeds the upper limit' : 'is within the limit'} (maximum ${p.d === 'asit' ? '0.5' : '1'} kg/day).</b> ${YL.diurez[p.d === 'asit' ? 0 : 1][3]}${p.na < 130 ? ' ' + YL.diurez[2][3] : ''}`;
    },
  });

  /* ---------- 9) Hepatorenal sendrom ---------- */
  const H9 = 272;
  const BOBREK = 'M300 108 C346 108 370 142 368 174 C366 212 340 240 302 238 C276 236 262 216 264 198 C266 188 250 184 248 174 C250 162 266 158 264 148 C262 126 276 108 300 108 Z';
  const HRS = [
    { spl: 9, ren: 9, gfr: 0.7, idr: 0.6, na: 0.6, n: 4 },
    { spl: 17, ren: 4, gfr: 0.4, idr: 0.35, na: 0.8, n: 2 },
    { spl: 17, ren: 3.5, gfr: 0.22, idr: 0.12, na: 0.95, n: 1 },
    { spl: 11, ren: 7, gfr: 0.5, idr: 0.45, na: 0.75, n: 3 },
    { spl: 13, ren: 5, gfr: 0.15, idr: 0.08, na: 0.85, n: 1 },
  ];
  VIZ.kl13b_bobrek = (el) => SEKIL.adim(el, {
    ...vbP(H9, 130), baslik: 'Vascular response and the kidney in hepatorenal syndrome', hareket: true, oto: false,
    adimlar: YL.bobrek.map(([ad, , , metin], i) => ({
      ad, metin,
      ciz(S, t) {
        const h = HRS[i], pn = panel(S, H9);
        let s = boru(S, 'M50 0 L50 272', 'crit', 24);
        s += boru(S, 'M60 56 C110 56 150 54 190 58', 'crit', h.spl);
        s += P(S, 'M188 46 C216 14 248 14 258 44 C268 74 298 74 308 44 C318 14 348 14 358 44 C368 74 388 78 394 62', 'none', 'warn', 22) + P(S, 'M188 46 C216 14 248 14 258 44 C268 74 298 74 308 44 C318 14 348 14 358 44 C368 74 388 78 394 62', 'none', 'warn-soft', 16);
        s += S.akis([ [60, 56], [190, 58], [230, 30], [300, 60] ], t, { renk: 'crit', n: h.spl > 12 ? 6 : 3, hiz: 0.45, r: 3 });
        s += lab(S, 196, 104, 'Splanchnic vessels', { c: 'k b' });
        s += boru(S, 'M60 172 C120 172 200 172 250 172', 'crit', h.ren);
        s += S.akis([ [60, 172], [250, 172] ], t, { renk: 'crit', n: Math.max(1, Math.round(h.ren / 2)), hiz: 0.35, r: 2.6 });
        s += P(S, BOBREK, 'clin-soft', 'clin', 2.4);
        s += P(S, 'M262 170 C286 160 300 150 316 146', 'none', 'crit', Math.max(1.5, h.ren * 0.45));
        for (let k = 0; k < 6; k++) s += S.daire(322 + 7 * Math.cos(k), 140 + 7 * Math.sin(k), 4.5, { dolgu: 'crit-soft', renk: 'crit', w: 1.2 });
        const tub = 'M328 150 C350 170 330 190 320 206 C310 220 290 214 270 200';
        s += P(S, tub, 'none', i === 4 ? 'crit' : 'warn', 4, i === 4 ? 'stroke-dasharray:4 5' : '');
        s += S.akis([ [328, 150], [340, 176], [322, 204], [284, 208], [266, 196] ], t, { renk: 'warn', n: h.n, hiz: 0.3, r: 2.8 });
        s += P(S, 'M266 200 C252 222 250 246 252 272', 'none', 'warn', 6) + S.akis([ [266, 200], [252, 230], [252, 272] ], t, { renk: 'warn', n: h.n, hiz: 0.4, r: 3 });
        s += lab(S, 120, 162, 'Renal artery', { c: 'k b' }) + lab(S, 372, 120, 'Kidney', { a: 'end', c: 'b' }) + lab(S, 248, 264, 'Urine', { a: 'end', c: 'k' }) + lab(S, 8, 268, 'Aorta', { c: 'k m' });
        if (i === 1 || i === 2) s += S.rozet(130, 82, 'Vasodilatation', { w: 128, dolgu: 'basic-soft', renk: 'basic' }) + S.rozet(150, 200, 'Vasoconstriction', { w: 150, dolgu: 'crit-soft', renk: 'crit' });
        if (i === 2) s += S.ok([ [300, 214], [300, 232], [210, 232] ], { renk: 'clin', w: 1.6 }) + lab(S, 120, 250, 'Na⁺ reabsorption ↑', { c: 'k b', renk: 'clin' });
        if (i === 0) ['Bleeding', 'Diuresis', 'Sepsis', 'Surgery'].forEach((a, k) => { s += S.rozet(112 + (k % 2) * 82, 134 + Math.floor(k / 2) * 76, a, { w: 74, dolgu: 'warn-soft', renk: 'warn' }); });
        if (i === 3) s += S.rozet(150, 120, 'Albumin + vasoconstrictor', { w: 200, dolgu: 'ok-soft', renk: 'ok' });
        if (i === 4) s += S.rozet(150, 120, 'ATN → liver–kidney transplant', { w: 214, dolgu: 'crit-soft', renk: 'crit' });
        let m = metre(S, pn.x, pn.y + 14, pn.w, 'Glomerular filtration', h.gfr, { renk: 'basic' });
        m += metre(S, pn.x, pn.y + 54, pn.w, 'Urine output', h.idr, { renk: 'warn' });
        m += metre(S, pn.x, pn.y + 94, pn.w, 'Sodium retention', h.na, { renk: 'clin' });
        return s + m;
      },
    })),
  });

  /* ---------- 10) Hepatik ensefalopati: bağırsaktan beyne amonyak ---------- */
  const H10 = 252;
  VIZ.kl13b_beyin = (el) => SEKIL.sahne(el, {
    ...vbP(H10, 150), baslik: 'Ammonia from the gut and its treatment', hareket: true, sure: 60,
    secenek: { id: 'b', ad: 'Condition', liste: YL.beyin.map(([ad], i) => ({ d: String(i), ad })) },
    ciz(S, t, p) {
      const i = +p.b, pn = panel(S, H10);
      let s = '';
      const BAG = 'M6 196 C60 176 120 214 200 196 C280 178 330 214 394 196';
      s += P(S, BAG, 'none', 'warn', 52) + P(S, BAG, 'none', 'warn-soft', 46) + P(S, BAG, 'none', 'paper', 26);
      s += P(S, 'M232 104 C226 64 262 28 312 24 C352 20 392 40 390 78 C388 106 362 120 320 118 C290 116 260 124 232 104 Z', 'crit-soft', 'crit', 2.2);
      for (let k = 0; k < 7; k++) s += S.daire(258 + (k * 23) % 120, 52 + (k * 17) % 50, 9, { dolgu: 'crit-soft', renk: 'crit', w: 1.2 });
      s += boru(S, 'M150 176 C160 150 190 130 236 104', 'basic', 12);
      s += boru(S, 'M190 128 C150 110 90 80 40 30', 'basic', 9);
      s += lab(S, 300, 140, 'Cirrhotic liver', { a: 'middle', c: 'k b' }) + lab(S, 56, 16, 'Systemic circulation → brain', { c: 'k b' }) + lab(S, 60, 122, 'Portosystemic', { c: 'k m' }) + lab(S, 60, 138, 'shunt', { c: 'k m' }) + lab(S, 196, 246, 'Gut lumen', { a: 'middle', c: 'k m' });
      const bakteri = i === 2 ? 0.25 : 1;
      let bk = '';
      for (let k = 0; k < 7; k++) { const x = 30 + k * 52, y = 196 + Math.sin(k + 1) * 3; bk += `<rect x="${x - 7}" y="${S.f(y - 3.5)}" width="14" height="7" rx="3.5" style="fill:${S.renk('ok')};opacity:${bakteri}" transform="rotate(${(k * 40) % 90 - 45} ${x} ${S.f(y)})"/>`; if (i === 2) bk += S.cizgi([ [x - 7, y - 7], [x + 7, y + 7] ], { renk: 'crit', w: 2 }); }
      s += bk;
      if (i === 0) s += S.akis([ [10, 192], [390, 196] ], t, { renk: 'crit', n: 9, hiz: 0.05, r: 4 });
      if (i === 1) { s += S.akis([ [10, 198], [390, 198] ], t, { renk: 'basic', n: 9, hiz: 0.2, r: 3 }); s += S.ok([ [40, 228], [40, 210] ], { renk: 'basic' }) + S.ok([ [330, 228], [330, 210] ], { renk: 'basic' }); }
      const nh = i === 0 ? 4 : 1;
      s += S.akis([ [150, 192], [150, 176], [190, 130], [236, 104] ], t, { renk: 'clin', n: nh, hiz: 0.25, r: 3.6 });
      s += S.akis([ [190, 128], [120, 96], [40, 30] ], t + 1.3, { renk: 'clin', n: nh, hiz: 0.25, r: 3.6 });
      s += lab(S, 150, 164, 'NH₃', { a: 'end', c: 'k b', renk: 'clin' });
      const doz = i === 1 ? 'Lactulose 30–50 mL · every 8 h' : i === 2 ? 'Neomycin 500 mg · every 6 h' : 'Digested blood: nitrogen load ↑';
      const u = [0.9, 0.42, 0.38][i];
      let m = metre(S, pn.x, pn.y + 14, pn.w, 'Bacterial ammonia production', u, { renk: 'clin' });
      m += metre(S, pn.x, pn.y + 54, pn.w, 'Entering the systemic circulation', u - 0.05, { renk: 'clin' });
      m += S.rozet(pn.x + pn.w / 2, pn.y + 96, doz, { w: pn.w });
      m += S.rozet(pn.x + pn.w / 2, pn.y + 128, 'Avoid benzodiazepines', { w: pn.w, dolgu: 'crit-soft', renk: 'crit' });
      return s + m;
    },
    metin: (p) => YL.beyin[+p.b][3],
  });

  /* ---------- 11) İndüksiyon: dallanan karar ---------- */
  function karar(S, x, y, hw, yazi, on) {
    return P(S, `M${x} ${y - 38} L${x + hw} ${y} L${x} ${y + 38} L${x - hw} ${y} Z`, on ? 'accent-soft' : 'paper', on ? 'accent' : 'muted', 2) + S.t(x, y - 4, yazi, { a: 'middle', c: 'k b', lh: 15 });
  }
  const eylem = (S, x, y, w, h, yazi, on) => S.kutu(x, y, w, h, { yazi, yc: 'k b', lh: 15, renk: on ? 'accent' : 'line', dolgu: on ? 'accent-soft' : 'paper' });
  VIZ.kl13b_induksiyon = (el) => SEKIL.adim(el, {
    vb: [640, 300], vbDar: [400, 432], baslik: 'Anaesthetic technique according to the clinical situation', oto: false,
    ortak(S, i) {
      const k = (on) => ({ renk: on ? 'accent' : 'muted', w: on ? 3 : 1.5 });
      const D1 = ['Active bleeding, instability,', 'full stomach or ascites?'], D2 = ['Coagulopathy or', 'thrombocytopenia?'];
      const A1 = ['Preoxygenation,', 'rapid sequence induction (cricoid pressure) or', 'awake intubation'], A2 = ['Regional anaesthesia:', 'avoid hypotension'], A3 = ['General: propofol +', 'iso/sevoflurane, O₂–air'];
      if (!S.dar) {
        return karar(S, 330, 48, 128, D1, true)
          + S.ok([ [202, 48], [110, 48], [110, 108] ], k(i === 2)) + S.t(196, 40, 'Yes', { a: 'end', c: 'k b' })
          + eylem(S, 8, 110, 212, 68, A1, i === 2)
          + S.ok([ [330, 86], [330, 120] ], k(i !== 2)) + S.t(338, 108, 'No', { c: 'k b' })
          + karar(S, 330, 160, 118, D2, i !== 2)
          + S.ok([ [448, 160], [534, 160], [534, 220] ], k(i === 0)) + S.t(454, 152, 'No', { c: 'k b' })
          + eylem(S, 436, 222, 196, 52, A2, i === 0)
          + S.ok([ [330, 198], [330, 220] ], k(i === 1)) + S.t(338, 214, 'Yes', { c: 'k b' })
          + eylem(S, 226, 222, 196, 52, A3, i === 1)
          + S.t(8, 294, 'Whichever route: preserve hepatic artery perfusion', { c: 'k b', renk: 'clin' });
      }
      return karar(S, 200, 44, 150, D1, true)
        + S.ok([ [200, 82], [200, 100] ], k(i === 2)) + S.t(208, 96, 'Yes', { c: 'k b' })
        + eylem(S, 8, 102, 372, 62, A1, i === 2)
        + S.ok([ [350, 44], [392, 44], [392, 180], [200, 180], [200, 194] ], k(i !== 2)) + S.t(356, 36, 'No', { c: 'k b' })
        + karar(S, 200, 232, 140, D2, i !== 2)
        + S.ok([ [200, 270], [200, 284] ], k(i === 1)) + S.t(208, 282, 'Yes', { c: 'k b' })
        + eylem(S, 8, 286, 372, 46, A3, i === 1)
        + S.ok([ [340, 232], [392, 232], [392, 368], [382, 368] ], k(i === 0)) + S.t(346, 224, 'No', { c: 'k b' })
        + eylem(S, 8, 344, 372, 46, A2, i === 0)
        + S.t(8, 420, ['Whichever route: preserve hepatic artery', 'perfusion'], { c: 'k b', renk: 'clin', lh: 16 });
    },
    adimlar: YL.induksiyon.map(([ad, , , metin]) => ({ ad, metin })),
  });

  /* ---------- 12) İntraoperatif izlem: monitör ve torbalar ---------- */
  const H12 = 252;
  function arterDalga(S, x0, y0, w, amp, deg, t) {
    const pts = [];
    for (let x = 0; x <= w; x += 3) {
      const ph = ((x / 44) + t * 1.2) % 1, sol = 1 + deg * Math.sin(((x / 44) + t * 1.2) / 4 * Math.PI * 2);
      const v = ph < 0.14 ? ph / 0.14 : ph < 0.4 ? 1 - (ph - 0.14) * 1.4 + (ph > 0.33 ? 0.12 : 0) : 0.62 * Math.exp(-(ph - 0.4) * 2);
      pts.push([x0 + x, y0 - amp * sol * v]);
    }
    return S.cizgi(pts, { renk: 'crit', w: 2.2 });
  }
  function torba(S, x, y, w, h, u, r, ad) {
    let s = P(S, `M${x + w / 2} ${y - 22} L${x + w / 2} ${y}`, 'none', 'muted', 3);
    s += S.kutu(x, y, w, h, { r: 12, dolgu: 'paper', renk: 'muted' });
    const fh = (h - 8) * S.clamp(u, 0, 1);
    s += `<rect x="${x + 4}" y="${S.f(y + h - 4 - fh)}" width="${w - 8}" height="${S.f(fh)}" rx="8" style="fill:${S.renk(r)}"/>`;
    return s + lab(S, x + w / 2, y + h + 18, ad, { a: 'middle', c: 'k b' });
  }
  VIZ.kl13b_izlem = (el) => SEKIL.sahne(el, {
    ...vbP(H12, 132), baslik: 'Intraoperative monitoring finding and response', hareket: true, sure: 10,
    secenek: { id: 'z', ad: 'Intraoperative finding', liste: YL.izlem.map(([ad], i) => ({ d: String(i), ad })) },
    ciz(S, t, p) {
      const i = +p.z, pn = panel(S, H12), u = S.clamp(t / 4.5, 0, 1), dz = S.clamp((t - 5) / 3, 0, 1);
      const bozuk = u * (1 - dz);
      let s = S.kutu(6, 8, 286, 206, { r: 14, dolgu: 'chip', renk: 'muted' }) + S.kutu(18, 20, 262, 160, { r: 6, dolgu: 'paper', renk: 'line' });
      s += P(S, 'M120 214 L110 236 M178 214 L188 236 M96 238 L202 238', 'none', 'muted', 4);
      s += lab(S, 26, 38, 'Arterial line', { c: 'k b', renk: 'crit' }) + lab(S, 26, 116, 'Pleth', { c: 'k b', renk: 'accent' });
      const artAmp = i === 2 ? 42 * (1 - 0.45 * bozuk) : 40, deg = i === 2 ? 0.28 * bozuk : 0.04;
      s += arterDalga(S, 74, 96, 196, artAmp, deg, t);
      s += pleth(S, 74, 168, 196, i === 0 ? 34 * (1 - 0.35 * bozuk) : 34, t);
      const spo2 = i === 0 ? 0.85 - 0.4 * bozuk : 0.85;
      s += lab(S, 30, 200, 'SpO₂', { c: 'k b' }) + S.kutu(72, 190, 196, 12, { r: 6, dolgu: 'paper', renk: 'line' }) + S.kutu(72, 190, 196 * spo2, 12, { r: 6, dolgu: spo2 < 0.6 ? 'crit' : 'ok', renk: spo2 < 0.6 ? 'crit' : 'ok' });
      const idr = i === 1 ? 0.12 + 0.5 * dz : 0.35 + 0.2 * S.clamp(t / 10, 0, 1);
      s += torba(S, 304, 48, 40, 110, idr, 'warn-soft', 'Urine');
      if (i === 2) s += torba(S, 352, 48, 40, 110, 0.15 + 0.8 * u, 'warn', 'Ascites');
      else s += torba(S, 352, 48, 40, 110, 0.6, 'basic-soft', 'IV');
      if (i === 1 && dz > 0) s += S.akis([ [324, 10], [324, 48] ], t, { renk: 'warn', n: 2, hiz: 0.6, r: 3 });
      const mud = [['PEEP', 'Do not give N₂O'], ['Mannitol', 'Adequate fluid replacement'], ['IV albumin', 'Colloid']][i];
      if (t > 5) s += S.rozet(150, 232, `Response: ${mud[0]}`, { w: 160, dolgu: 'ok-soft', renk: 'ok' });
      let m = metre(S, pn.x, pn.y + 14, pn.w, 'Arterial pressure', i === 2 ? 0.75 - 0.4 * bozuk : 0.72, { renk: 'crit' });
      m += metre(S, pn.x, pn.y + 54, pn.w, 'Oxygenation', spo2, { renk: 'ok' });
      m += metre(S, pn.x, pn.y + 94, pn.w, 'Urine output', i === 1 ? 0.15 + 0.5 * dz : 0.6, { renk: 'warn' });
      return s + m;
    },
    metin: (p) => YL.izlem[+p.z][3],
  });

  /* ---------- 13) Masif asit (resim) ---------- */
  VIZ.kl13b_tamponad_res = el => SEKIL.cizim(el, {
    baslik: 'Anatomical position of the Sengstaken–Blakemore tube',
    giris: 'Examine how the oesophageal and gastric balloons sit against the varices and the cardia. [[K7 s. 1378–1379]]',
    gorunumler: [{ ad: 'Sectional view', resim: '../img/klinik/13b-tamponad.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 502, y: 260, ad: 'Inflated oesophageal balloon', metin: 'Balloon tamponade with a Sengstaken–Blakemore tube is one of the non-surgical options in variceal bleeding; in the drawing the balloon lies in the segment of the oesophagus containing the varices. [[K7 s. 1379]]' },
        { x: 550, y: 345, ad: 'Oesophageal varices', metin: 'Bleeding oesophageal varices can leave the patient acutely hypovolaemic and hypotensive. [[K7 s. 1379]]' },
        { x: 645, y: 595, ad: 'Gastric balloon and cardia', metin: 'The round balloon of the tube in the stomach lies at the level of the cardia (drawing; the function of the balloons is not detailed in the book). [[K7 s. 1379]]' },
        { x: 575, y: 832, ad: 'Perforated gastric tip', metin: 'The distal tip of the tube lies in the stomach; the stomach may be full of blood and food. [[K7 s. 1379]]' }
      ] }],
  });

  VIZ.kl13b_asit = el => SEKIL.cizim(el, {
    baslik: 'Diaphragm and lung base in massive ascites',
    giris: 'Start with the fluid in the peritoneal cavity, then examine the diaphragm and lung base to see how respiratory mechanics change. [[K7 s. 1384–1385]]',
    gorunumler: [{ ad: 'Anterior view', resim: '../img/klinik/13b-asit.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 708, y: 601, ad: 'Ascites in the peritoneal cavity', metin: 'A large volume of ascites causes a restrictive ventilatory defect and increases the work of breathing. [[K7 s. 1384]]' },
        { x: 402, y: 322, ad: 'Raised diaphragm', metin: 'The diaphragm, pushed upwards by ascites, reduces lung volumes, especially functional residual capacity. [[K7 s. 1384]]' },
        { x: 666, y: 310, ad: 'Lung base', metin: 'As the diaphragm rises, the tendency to atelectasis increases, and atelectasis may not be obvious on clinical examination. [[K7 s. 1384–1385]]' },
      ] }],
  });
})();
