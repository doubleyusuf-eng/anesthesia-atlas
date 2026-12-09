(() => {
  'use strict';
  /* Ortak çizim yardımcıları (yalnız bu ders) */
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w ?? 2};opacity:${o.o ?? 1};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const E = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.o ?? 1}"/>`;
  const g = (x, y, ic, ek = '') => `<g transform="translate(${x} ${y})${ek}">${ic}</g>`;
  const op = (o, ic) => `<g opacity="${o}">${ic}</g>`;
  const yuv = (x, y, w, h, r) => `M${x + r} ${y} h${w - 2 * r} a${r} ${r} 0 0 1 ${r} ${r} v${h - 2 * r} a${r} ${r} 0 0 1 ${-r} ${r} h${-(w - 2 * r)} a${r} ${r} 0 0 1 ${-r} ${-r} v${-(h - 2 * r)} a${r} ${r} 0 0 1 ${r} ${-r} Z`;
  const boru = (S, d, renk, w) => P(S, d, { s: renk, w }) + P(S, d, { s: renk + '-soft', w: w - 5 });
  const TAU = Math.PI * 2;
  /* omurilik kesiti: ak madde + kelebek biçimli gri madde (dorsal boynuzlar üstte) */
  const kelebek = (S, cx, cy, k) => `<g transform="translate(${cx} ${cy}) scale(${k})">`
    + E(S, 0, 0, 60, 44, { f: 'basic-soft', s: 'basic', w: 1.6 / k })
    + P(S, 'M0 -18 C-12 -40 -26 -44 -30 -36 C-32 -26 -18 -14 -12 -6 C-22 8 -30 26 -24 36 C-16 40 -6 20 0 10 C6 20 16 40 24 36 C30 26 22 8 12 -6 C18 -14 32 -26 30 -36 C26 -44 12 -40 0 -18 Z', { f: 'muted', s: 'muted', w: 1 / k, o: 0.22 })
    + `</g>`;

  /* ---------- 1) Derlenme: hipotermi → titreme → kardiyovasküler yük ---------- */
  const DER = [
    { amp: 3.2, hiz: 1.9, n: 12, bar: 0.95, rz: ['O₂ consumption ↑', 'accent'], kalp: ['clin-soft', 'clin'] },
    { amp: 1.1, hiz: 1.6, n: 6, bar: 0.35, rz: ['Poor thermoregulation', 'warn'], kalp: ['crit-soft', 'crit'] },
    { amp: 0, hiz: 1.1, n: 3, bar: 0.06, rz: ['Hypoxia ⊣ shivering', 'warn'], kalp: ['paper', 'muted'] }
  ];
  const termo = (S, t) => {
    let s = P(S, 'M30 20 a12 12 0 0 1 24 0 V168 a22 22 0 1 1 -24 0 Z', { f: 'paper', s: 'ink', w: 2 })
      + P(S, 'M36 128 h12 V172 a15 15 0 1 1 -12 0 Z', { f: 'basic' });
    for (let y = 40; y <= 160; y += 20) s += P(S, `M54 ${y} h7`, { s: 'muted', w: 1.4 });
    const sh = (t * 6) % 6;
    [60, 95, 130].forEach((y) => { s += S.ok([ [62 + sh, y], [66 + sh, y - 4], [70 + sh, y], [74 + sh, y - 4], [80 + sh, y] ], { renk: 'warn', w: 1.6 }); });
    return s + S.t(42, 228, 'Heat loss', { a: 'middle', c: 'sk-b sk-k' });
  };
  const kas = (S, t, d) => {
    const dy = d.amp * Math.sin(TAU * 9 * t), dx = d.amp * 0.5 * Math.sin(TAU * 6 * t);
    let m = P(S, 'M8 76 L34 74 C80 28 196 28 236 74 L262 76 L262 84 L236 86 C196 132 80 132 34 86 L8 84 Z', { f: 'clin-soft', s: 'clin', w: 2 });
    for (let x = 46; x <= 224; x += 11) {
      const h = 34 * Math.sin(Math.PI * (x - 34) / 202) + 2;
      m += P(S, `M${x} ${80 - h} Q${x + 3} 80 ${x} ${80 + h}`, { s: 'clin', w: 1, o: 0.35 });
    }
    m += P(S, 'M40 80 C100 68 170 68 230 80 M44 82 C100 94 170 94 228 82', { s: 'clin', w: 1, o: 0.5 });
    const kap = [ [15, 166], [90, 160], [180, 170], [255, 164] ];
    let s = `<g transform="translate(${S.f(dx)} ${S.f(dy)})">${m}</g>`
      + boru(S, 'M15 166 C90 156 180 176 255 164', 'crit', 16)
      + S.akis(kap, t, { renk: 'accent', n: d.n, hiz: 0.25, r: 3.2 });
    [80, 135, 190].forEach((x) => { s += S.ok([ [x, 154], [x, 126] ], { renk: 'accent', w: 1.6, soluk: d.amp < 1 }); });
    s += S.rozet(135, 80, d.rz[0], { dolgu: d.rz[1] + '-soft', renk: d.rz[1] })
      + S.t(135, 16, 'Skeletal muscle', { a: 'middle', c: 'sk-b' })
      + S.t(135, 196, 'Capillary blood · O₂', { a: 'middle', c: 'sk-k sk-m' })
      + S.t(8, 223, 'Shivering', { c: 'sk-b sk-k' })
      + P(S, 'M72 212 H262 V226 H72 Z', { f: 'paper', s: 'line', w: 1.2 })
      + P(S, `M72 212 H${72 + 190 * d.bar} V226 H72 Z`, { f: 'clin', o: 0.75 });
    return s;
  };
  const kalp = (S, t, d, ix) => {
    const ph = (t * d.hiz) % 1, sc = 1 + 0.05 * Math.pow(Math.max(0, Math.sin(TAU * ph)), 4);
    const h = P(S, 'M38 52 C14 62 6 104 28 136 C48 166 84 186 100 196 C118 172 146 138 146 100 C146 66 124 44 98 48 C80 38 56 40 38 52 Z', { f: 'crit-soft', s: 'crit', w: 2 })
      + P(S, 'M82 62 C92 104 100 150 102 192', { s: 'crit', w: 1.2, o: 0.5, k: '5 4' })
      + boru(S, 'M66 50 C62 18 84 4 108 8 C124 12 132 26 130 44', 'crit', 14)
      + boru(S, 'M92 54 C96 36 106 28 120 26', 'basic', 12);
    let s = `<g transform="translate(76 110) scale(${S.f(sc)}) translate(-76 -110)">${h}</g>`
      + S.t(76, 222, 'Heart', { a: 'middle', c: 'sk-b' });
    const cipler = ['Catecholamines ↑', 'Cardiac output ↑', 'HR ↑', 'BP ↑', 'ICP ↑', 'IOP ↑'];
    s += op(ix === 2 ? 0.35 : 1, cipler.map((c, j) => S.rozet(212, 26 + j * 32, c, { dolgu: d.kalp[0], renk: d.kalp[1], w: 112 })).join(''));
    if (ix === 1) s += S.rozet(212, 222, 'CV morbidity ↑', { dolgu: 'crit-soft', renk: 'crit', w: 124 });
    return s;
  };
  VIZ.kl24c_derlenme = el => SEKIL.sahne(el, {
    baslik: 'Hypothermia, shivering and cardiovascular load', vb: [640, 248], vbDar: [360, 490], hareket: true, sure: 8,
    secenek: { id: 'd', ad: 'Patient', liste: KL24C.derlenme.map(([ad], i) => ({ d: String(i), ad })) },
    ciz(S, t, p) {
      const ix = +p.d, d = DER[ix];
      return S.dar
        ? g(0, 10, termo(S, t)) + g(88, 10, kas(S, t, d)) + g(20, 252, kalp(S, t, d, ix))
        : g(0, 10, termo(S, t)) + g(95, 10, kas(S, t, d)) + g(365, 10, kalp(S, t, d, ix));
    },
    metin: p => KL24C.derlenme[+p.d][3]
  });

  /* ---------- 2) Multimodal analjezi: ağrı yolu ve etki yerleri ---------- */
  const SINIR = [ [60, 198], [95, 186], [135, 168], [175, 148], [205, 128], [236, 108] ];
  const CIKAN = [ [236, 108], [262, 128], [294, 134], [312, 112], [318, 76], [300, 46] ];
  const PG = [ [44, 186], [50, 198], [64, 190], [40, 206], [58, 210], [70, 202], [48, 216], [66, 218], [36, 194], [74, 188] ];
  const yol = (S, t, i) => {
    const a = j => (j === i ? 1 : 0.28);
    const n = [ [4, 4, 3], [7, 1, 1], [7, 7, 2], [7, 7, 2] ][i];
    let s = P(S, 'M244 46 C236 18 268 2 298 5 C326 8 342 24 336 46 Z', { f: 'basic-soft', s: 'basic' })
      + P(S, 'M256 38 q8 -9 16 0 t16 0 t16 0 t16 0', { s: 'basic', w: 1.2, o: 0.6 })
      + S.t(290, 24, 'Brain', { a: 'middle', c: 'sk-k sk-b' })
      + kelebek(S, 262, 140, 1)
      + P(S, 'M0 166 Q27 160 55 166 T110 166 L110 176 Q82 182 55 176 T0 176 Z', { f: 'warn-soft', s: 'warn', w: 1.4 })
      + P(S, 'M0 176 Q27 182 55 176 T110 176 L110 226 L0 226 Z', { f: 'clin-soft', s: 'clin', w: 1.2, o: 0.8 })
      + P(S, 'M46 164 L55 200 L64 164', { s: 'crit', w: 2.4 })
      + S.cizgi(SINIR, { renk: 'warn', w: 3 }) + S.cizgi(CIKAN, { renk: 'warn', w: 2.5 });
    PG.slice(0, i === 0 ? 3 : 10).forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="3" style="fill:${S.renk('crit')};opacity:.7"/>`; });
    s += S.akis(SINIR.slice(0, 3), t, { renk: 'crit', n: n[0], hiz: 0.5, r: 3.5 })
      + S.akis(SINIR.slice(2), t, { renk: 'crit', n: n[1], hiz: 0.5, r: 3.5 })
      + S.akis(CIKAN, t, { renk: 'crit', n: n[2], hiz: 0.4, r: 3.5 });
    s += op(a(1), E(S, 135, 168, 18, 12, { f: 'accent-soft', s: 'accent', o: 0.85 }));
    if (i >= 2) s += E(S, 240, 112, 15, 13, { f: 'accent-soft', s: 'accent', o: 0.7 });
    s += op(a(0), S.rozet(52, 146, 'NSAIDs', { dolgu: 'clin-soft', renk: 'clin' }))
      + op(a(1), S.rozet(118, 118, 'Paracetamol + block', { dolgu: 'accent-soft', renk: 'accent' }))
      + op(a(2), S.rozet(196, 84, 'Ketamine', { dolgu: 'clin-soft', renk: 'clin' }))
      + op(a(3), S.rozet(262, 216, 'Opioid (PCA)', { dolgu: 'clin-soft', renk: 'clin' }))
      + S.t(200, 198, 'Spinal cord', { a: 'end', c: 'sk-k sk-m' })
      + S.t(55, 246, 'Surgical wound', { a: 'middle', c: 'sk-k sk-m' });
    return s;
  };
  const yuk = (S, t, i) => {
    const azal = [ [1, 1, 1], [0, 0, 0], [1, 0, 0], [1, 1, 1] ][i];
    let s = S.t(0, 14, 'Opioid requirement', { c: 'sk-b sk-k' })
      + P(S, 'M0 24 H280 V42 H0 Z', { f: 'paper', s: 'muted', w: 1.2, k: '5 4' })
      + P(S, `M0 24 H${i === 3 ? 280 : 162} V42 H0 Z`, { f: 'clin-soft', s: 'clin', w: 1.4 })
      + S.t(8, 38, i === 3 ? 'Given by PCA' : 'decreases', { c: 'sk-k sk-b' })
      + S.t(276, 58, 'dashed line: opioid alone', { a: 'end', c: 'sk-k sk-m' })
      + S.t(0, 84, 'Opioid adverse effects', { c: 'sk-b sk-k' });
    const ad = ['PONV', 'Sedation', 'Urinary retention'], yer = [ [34, 104], [128, 104], [84, 132] ];
    ad.forEach((c, j) => { s += S.rozet(yer[j][0], yer[j][1], c + (azal[j] ? ' ↓' : ''), azal[j] ? { dolgu: 'ok-soft', renk: 'ok' } : { dolgu: 'crit-soft', renk: 'crit' }); });
    const bas = i === 3 && (t % 2) < 0.35;
    s += op(i === 3 ? 1 : 0.3,
      P(S, yuv(0, 150, 110, 84, 10), { f: 'paper', s: 'ink' })
      + P(S, yuv(10, 160, 90, 24, 5), { f: 'basic-soft', s: 'basic', w: 1.2 })
      + S.t(55, 177, 'PCA', { a: 'middle', c: 'sk-b sk-k' })
      + P(S, yuv(12, 196, 86, 14, 3), { f: 'paper', s: 'muted', w: 1.2 })
      + P(S, 'M12 196 H62 V210 H12 Z', { f: 'accent-soft' })
      + P(S, 'M62 196 V210 M62 203 H104', { s: 'muted', w: 2 })
      + P(S, 'M110 214 C130 214 136 226 150 226', { s: 'muted', w: 2 })
      + P(S, yuv(150, 206, 24, 34, 7), { f: 'paper', s: 'ink' })
      + `<circle cx="162" cy="218" r="6" style="fill:${S.renk(bas ? 'accent' : 'accent-soft')};stroke:${S.renk('accent')}"/>`
      + boru(S, 'M110 168 H272', 'basic', 9)
      + (i === 3 ? S.akis([ [110, 168], [272, 168] ], t, { renk: 'clin', n: 4, hiz: 0.4, r: 3 }) : '')
      + S.t(272, 190, 'IV line', { a: 'end', c: 'sk-k sk-m' })
      + S.t(184, 230, 'Demand button', { c: 'sk-k sk-m' }));
    return s;
  };
  VIZ.kl24c_ilac = el => SEKIL.sahne(el, {
    baslik: 'Multimodal analgesia: sites of action along the pain pathway', vb: [640, 262], vbDar: [360, 512], hareket: true,
    secenek: { id: 'i', ad: 'Selection', liste: KL24C.ilac.map(([ad], i) => ({ d: String(i), ad })) },
    ciz(S, t, p) {
      const i = +p.i;
      return S.dar ? g(8, 4, yol(S, t, i)) + g(34, 262, yuk(S, t, i)) : g(0, 8, yol(S, t, i)) + g(350, 14, yuk(S, t, i));
    },
    metin: p => KL24C.ilac[+p.i][3]
  });

  /* ---------- 3) PCA: istem dozu ve kilit süresi (zaman çizelgesi simülasyonu) ---------- */
  const PCA = [ [1, 'mg', 7], [20, 'µg', 5], [5, 'µg', 5] ];
  const pcaSim = (ara, kilit, simdi) => {
    const r = []; let son = -1e9;
    for (let m = 0; m <= 30 + 1e-9; m += ara) {
      if (m > simdi) break;
      const ok = m - son >= kilit - 1e-9; if (ok) son = m;
      r.push({ m, ok });
    }
    return r;
  };
  const pompa = (S, t, ix, kilitli, bas) => {
    const [doz, birim, kilit] = PCA[ix];
    return P(S, yuv(5, 10, 130, 165, 12), { f: 'paper', s: 'ink' })
      + P(S, yuv(17, 22, 106, 48, 6), { f: 'basic-soft', s: 'basic', w: 1.2 })
      + S.t(70, 42, `${doz} ${birim}`, { a: 'middle', c: 'sk-b' })
      + S.t(70, 62, `lockout ${kilit} min`, { a: 'middle', c: 'sk-k' })
      + `<circle cx="26" cy="90" r="6" style="fill:${S.renk(kilitli ? 'warn' : 'ok')}"/>`
      + S.t(38, 95, kilitli ? 'Locked out' : 'Ready', { c: 'sk-k sk-b' })
      + P(S, yuv(17, 112, 106, 22, 4), { f: 'paper', s: 'muted', w: 1.2 })
      + P(S, 'M17 112 H96 V134 H17 Z', { f: 'accent-soft' })
      + P(S, 'M96 108 V138 M96 123 H130', { s: 'muted', w: 2.4 })
      + P(S, 'M135 140 C155 140 162 156 153 172', { s: 'muted', w: 2 })
      + P(S, yuv(140, 172, 26, 34, 7), { f: 'paper', s: 'ink' })
      + `<circle cx="153" cy="185" r="6" style="fill:${S.renk(bas ? 'accent' : 'accent-soft')};stroke:${S.renk('accent')}"/>`
      + S.t(70, 160, 'PCA pump', { a: 'middle', c: 'sk-k sk-m' });
  };
  const cizelge = (S, W, ix, ara, simdi) => {
    const [, , kilit] = PCA[ix];
    const x0 = 12, x1 = W - 12, X = m => x0 + (x1 - x0) * m / 30, y0 = 140;
    const r = pcaSim(ara, kilit, simdi);
    let s = '';
    r.filter(z => z.ok).forEach(({ m }) => {
      s += P(S, `M${S.f(X(m))} 56 H${S.f(X(Math.min(m + kilit, simdi, 30)))} V${y0} H${S.f(X(m))} Z`, { f: 'warn-soft', o: 0.65 });
    });
    s += S.cizgi([ [x0, y0], [x1, y0] ], { renk: 'ink', w: 1.5 });
    for (let m = 0; m <= 30; m += 5) s += S.cizgi([ [X(m), y0], [X(m), y0 + 5] ], { renk: 'ink', w: 1.2 }) + S.t(X(m), y0 + 20, String(m), { a: 'middle', c: 'sk-k sk-m' });
    s += S.t(x1, y0 + 36, 'minute', { a: 'end', c: 'sk-k sk-m' }) + S.t(x0, 16, 'Demands', { c: 'sk-k sk-b' });
    r.forEach(({ m, ok }) => {
      const x = X(m);
      s += ok
        ? P(S, `M${S.f(x - 4)} 60 H${S.f(x + 4)} V${y0} H${S.f(x - 4)} Z`, { f: 'ok', s: 'ok', w: 1 }) + `<circle cx="${S.f(x)}" cy="34" r="6" style="fill:${S.renk('accent')}"/>`
        : `<circle cx="${S.f(x)}" cy="34" r="6" style="fill:${S.renk('paper')};stroke:${S.renk('muted')};stroke-width:1.4"/>` + P(S, `M${S.f(x - 3)} 31 l6 6 m0 -6 l-6 6`, { s: 'crit', w: 1.6 });
    });
    s += S.cizgi([ [X(simdi), 24], [X(simdi), y0] ], { renk: 'accent', w: 1.5, kesik: true });
    const lx = [x0, x0 + (S.dar ? 112 : 140), x0 + (S.dar ? 224 : 290)];
    s += P(S, `M${lx[0]} 168 h8 v12 h-8 Z`, { f: 'ok' }) + S.t(lx[0] + 13, 179, 'dose delivered', { c: 'sk-k' })
      + P(S, `M${lx[1]} 168 h14 v12 h-14 Z`, { f: 'warn-soft', s: 'warn', w: 1 }) + S.t(lx[1] + 19, 179, 'lockout interval', { c: 'sk-k' })
      + `<circle cx="${lx[2] + 6}" cy="174" r="6" style="fill:${S.renk('paper')};stroke:${S.renk('muted')}"/>` + S.t(lx[2] + 16, 179, 'reddedildi', { c: 'sk-k' });
    return s;
  };
  VIZ.kl24c_pca = el => SEKIL.sahne(el, {
    baslik: 'PCA: demand dose and lockout interval', vb: [640, 200], vbDar: [360, 410], hareket: true, sure: 32, dongu: true,
    secenek: { id: 'a', ad: 'Adjuvant', liste: KL24C.pca.map(([ad], i) => ({ d: String(i), ad })) },
    param: [ { id: 'ara', ad: 'Interval between patient button presses', min: 1, max: 12, adim: 1, deger: 3, birim: 'min' } ],
    ciz(S, t, p) {
      const ix = +p.a, simdi = Math.min(t, 30), kilit = PCA[ix][2];
      const r = pcaSim(p.ara, kilit, simdi), sonOk = r.filter(z => z.ok).pop();
      const kilitli = !!sonOk && simdi - sonOk.m < kilit, bas = r.length && simdi - r[r.length - 1].m < 0.4;
      return S.dar
        ? g(92, 4, pompa(S, t, ix, kilitli, bas)) + g(10, 222, cizelge(S, 340, ix, p.ara, simdi))
        : g(5, 12, pompa(S, t, ix, kilitli, bas)) + g(200, 8, cizelge(S, 430, ix, p.ara, simdi));
    },
    metin: (p, t) => {
      const ix = +p.a, [doz, birim, kilit] = PCA[ix], simdi = Math.min(t, 30);
      const r = pcaSim(p.ara, kilit, simdi), v = r.filter(z => z.ok).length;
      return KL24C.pca[ix][3] + `<br><b>Simulation (min ${Math.floor(simdi)}):</b> the patient presses every ${p.ara} min; ${v} of ${r.length} button presses triggered a dose (total ${S_f(v * doz)} ${birim}). The pump gave no dose for the ${r.length - v} presses during lockout (${kilit} min). [[K7 s. 2119]]`;
    }
  });
  const S_f = v => String(+v.toFixed(1));

  /* ---------- 4) Rejyonal teknik: torakal epidural, yara kateteri, periferik blok ---------- */
  const omurga = (S, t, i) => {
    let s = '';
    for (let k = 0; k < 4; k++) {
      const y = 26 + k * 60;
      s += P(S, `M28 ${y} Q68 ${y + 5} 108 ${y} L110 ${y + 48} Q68 ${y + 43} 26 ${y + 48} Z`, { f: 'paper', s: 'muted', w: 1.6 });
      if (k < 3) s += P(S, `M26 ${y + 48} Q68 ${y + 43} 110 ${y + 48} L110 ${y + 60} Q68 ${y + 65} 26 ${y + 60} Z`, { f: 'basic-soft', s: 'basic', w: 1 });
      s += P(S, `M182 ${y + 6} L204 ${y} L282 ${y + 46} L274 ${y + 60} L200 ${y + 34} L182 ${y + 34} Z`, { f: 'paper', s: 'muted', w: 1.6 });
    }
    s += P(S, 'M168 20 H182 V270 H168 Z', { f: 'warn-soft', o: 0.55 })
      + S.cizgi([ [124, 20], [124, 270] ], { renk: 'basic', w: 1.6 }) + S.cizgi([ [168, 20], [168, 270] ], { renk: 'basic', w: 1.6 })
      + P(S, 'M136 20 C134 100 138 180 136 270 L156 270 C158 180 154 100 156 20 Z', { f: 'basic-soft', s: 'basic', w: 1.6 })
      + P(S, 'M290 16 C296 80 286 170 292 276 L300 276 L300 16 Z', { f: 'warn-soft', s: 'warn', w: 1.2 });
    const ph = (t % 4) / 4, sol = i === 0 ? 1 : 0.35;
    s += op(sol, E(S, 175, 100, 7, 18 + 24 * ph, { f: 'accent-soft', s: 'accent', w: 1, o: 0.85 })
      + S.cizgi([ [300, 186], [262, 164], [222, 146], [190, 132], [176, 124], [175, 70] ], { renk: 'accent', w: 3, kesik: i === 0 ? false : true }));
    if (i === 2) s += P(S, 'M186 118 L226 158 M226 118 L186 158', { s: 'crit', w: 5 });
    const rz = [ ['Thoracic epidural', 'accent'], ['Epidural benefit uncertain', 'warn'], ['Epidural contraindicated', 'crit'] ][i];
    return s + S.t(68, 14, 'Vertebral body', { a: 'middle', c: 'sk-k' }) + S.t(146, 14, 'Spinal cord', { a: 'middle', c: 'sk-k' })
      + S.t(240, 14, 'Spinous process', { a: 'middle', c: 'sk-k' }) + S.rozet(150, 290, rz[0], { dolgu: rz[1] + '-soft', renk: rz[1] });
  };
  const sinir = (S, cx, cy, r, ph) => {
    let d = '';
    for (let k = 0; k <= 36; k++) { const a = k / 36 * TAU, rr = r * (1 + 0.06 * Math.sin(3 * a) + 0.03 * Math.cos(5 * a)); d += (k ? 'L' : 'M') + S.f(cx + rr * Math.cos(a)) + ' ' + S.f(cy + rr * Math.sin(a)); }
    let s = `<circle cx="${cx}" cy="${cy}" r="${S.f(r * (1.12 + 0.3 * ph))}" style="fill:none;stroke:${S.renk('accent-soft')};stroke-width:${S.f(r * 0.28)};opacity:.9"/>`
      + P(S, d + 'Z', { f: 'warn-soft', s: 'warn', w: 1.6 });
    [ [-0.38, -0.3, 0.27], [0.24, -0.42, 0.24], [0.45, 0.08, 0.25], [0.02, 0.02, 0.24], [-0.42, 0.28, 0.23], [0.1, 0.5, 0.22] ].forEach(([x, y, q]) => {
      const fx = cx + x * r, fy = cy + y * r, fr = q * r;
      s += `<circle cx="${S.f(fx)}" cy="${S.f(fy)}" r="${S.f(fr)}" style="fill:${S.renk('paper')};stroke:${S.renk('basic')};stroke-width:1.4"/>`;
      [ [-0.4, -0.2], [0.35, -0.3], [0, 0.4], [0.3, 0.3], [-0.35, 0.3] ].forEach(([ax, ay]) => { s += `<circle cx="${S.f(fx + ax * fr)}" cy="${S.f(fy + ay * fr)}" r="${S.f(fr * 0.16)}" style="fill:${S.renk('basic')};opacity:.45"/>`; });
    });
    return s;
  };
  const sinirPanel = (S, t) => {
    const ph = (t % 4) / 4;
    return sinir(S, 140, 150, 78, ph)
      + P(S, 'M292 18 L222 96', { s: 'muted', w: 7 }) + P(S, 'M292 18 L222 96', { s: 'paper', w: 3 })
      + P(S, 'M222 96 L216 108 L230 100 Z', { f: 'muted', s: 'muted', w: 1 })
      + S.t(286, 52, 'Needle', { a: 'end', c: 'sk-k sk-m' }) + S.t(150, 14, 'Peripheral nerve (cross-section)', { a: 'middle', c: 'sk-k' })
      + S.t(140, 262, 'Ring of local anaesthetic', { a: 'middle', c: 'sk-k', renk: 'accent' })
      + S.rozet(150, 290, 'Single injection / continuous', { dolgu: 'accent-soft', renk: 'accent' });
  };
  const kesit = (S, t, i) => {
    let s = '';
    if (i === 3) {
      const ph = (t % 4) / 4;
      return P(S, 'M0 40 H300 V250 H0 Z', { f: 'clin-soft', o: 0.3 }) + sinir(S, 82, 145, 50, ph) + sinir(S, 218, 150, 46, (ph + 0.3) % 1)
        + S.t(150, 22, 'In some procedures', { a: 'middle', c: 'sk-k sk-m' })
        + S.rozet(150, 290, 'Multiple nerve blocks', { dolgu: 'accent-soft', renk: 'accent' });
    }
    s += P(S, 'M0 62 Q75 68 150 62 T300 62 L300 86 L0 86 Z', { f: 'clin-soft', o: 0.85 })
      + P(S, 'M0 86 H300 V150 H0 Z', { f: 'warn-soft', o: 0.6 })
      + P(S, 'M0 150 H300 V200 H0 Z', { f: 'crit-soft', o: 0.65 })
      + P(S, 'M0 160 H300 M0 170 H300 M0 180 H300 M0 190 H300', { s: 'crit', w: 1, o: 0.3 })
      + P(S, 'M0 200 H300 V205 H0 Z', { f: 'basic-soft', s: 'basic', w: 1 })
      + E(S, 90, 232, 50, 16, { f: 'clin-soft', s: 'clin', o: 0.5 }) + E(S, 212, 236, 52, 15, { f: 'clin-soft', s: 'clin', o: 0.5 })
      + P(S, 'M0 52 Q75 46 150 52 T300 52 L300 62 Q225 68 150 62 T0 62 Z', { f: 'warn-soft', s: 'warn', w: 1.2 })
      + S.cizgi([ [0, 150], [300, 150] ], { renk: 'muted', w: 2 });
    for (let k = 0; k < 6; k++) s += `<circle cx="${200 + (k % 3) * 34}" cy="${104 + Math.floor(k / 3) * 28}" r="9" style="fill:${S.renk('paper')};stroke:${S.renk('warn')};opacity:.85"/>`;
    s += S.t(6, 80, 'Skin', { c: 'sk-k' }) + S.t(6, 124, 'Subcutaneous tissue', { c: 'sk-k' }) + S.t(6, 182, 'Muscle · fascia', { c: 'sk-k' }) + S.t(6, 222, 'Peritoneum', { c: 'sk-k sk-m' });
    if (i === 1) {
      [100, 150, 250].forEach((x) => { s += P(S, yuv(x - 8, 20, 16, 188, 3), { f: 'line', s: 'muted', w: 1.4 }) + P(S, yuv(x - 14, 10, 28, 16, 4), { f: 'muted', s: 'muted', w: 1 }); });
    } else {
      s += P(S, 'M118 46 L140 206 L160 206 L182 46 Z', { f: 'paper', s: 'crit', w: 2 });
    }
    if (i === 2) {
      s += S.cizgi([ [300, 70], [272, 84], [250, 120], [232, 140], [64, 140] ], { renk: 'accent', w: 4 });
      for (let k = 0; k < 8; k++) {
        const x = 80 + k * 20, y = 144 + ((t * 10 + k * 4) % 12);
        s += `<circle cx="${x}" cy="140" r="1.6" style="fill:${S.renk('paper')}"/><circle cx="${x}" cy="${S.f(y)}" r="2.6" style="fill:${S.renk('accent')};opacity:.8"/>`;
      }
    }
    const rz = [ ['Open surgery: long incision', 'crit'], ['Minimally invasive: port sites', 'basic'], ['Multi-hole catheter within the wound', 'accent'] ][i];
    return s + S.rozet(150, 290, rz[0], { dolgu: rz[1] + '-soft', renk: rz[1] });
  };
  VIZ.kl24c_blok = el => SEKIL.sahne(el, {
    baslik: 'Regional technique according to surgical context', vb: [640, 310], vbDar: [360, 620], hareket: true, sure: 8,
    secenek: { id: 'b', ad: 'Surgical context', liste: KL24C.blok.map(([ad], i) => ({ d: String(i), ad })) },
    ciz(S, t, p) {
      const i = +p.b, sol = i === 3 ? sinirPanel(S, t) : omurga(S, t, i), sag = kesit(S, t, i);
      return S.dar ? g(30, 2, sol) + g(30, 312, sag) : g(10, 4, sol) + g(330, 4, sag);
    },
    metin: p => KL24C.blok[+p.b][3]
  });

  /* ---------- 5) Mobilizasyon: yatak → sandalye → yürüteç ---------- */
  const servisAraclari = (S) =>
    P(S, yuv(14, 50, 18, 110, 6), { f: 'line', s: 'muted' }) + P(S, yuv(214, 82, 16, 78, 6), { f: 'line', s: 'muted' })
    + P(S, 'M24 150 H222 V160 H24 Z', { f: 'muted', s: 'muted' })
    + P(S, yuv(30, 104, 186, 24, 8), { f: 'paper', s: 'muted' })
    + P(S, 'M84 102 H214 V126 Q150 134 84 126 Z', { f: 'basic-soft', s: 'basic', w: 1.4 })
    + E(S, 60, 100, 24, 9, { f: 'paper', s: 'muted' })
    + P(S, 'M44 160 V176 M204 160 V176 M96 92 H184 M100 92 V104 M180 92 V104', { s: 'muted', w: 3 })
    + `<circle cx="44" cy="182" r="8" style="fill:${S.renk('muted')}"/><circle cx="204" cy="182" r="8" style="fill:${S.renk('muted')}"/>`
    + P(S, 'M286 140 L282 190 M364 140 L368 190 M281 106 V140 M369 106 V140', { s: 'warn', w: 5 })
    + P(S, yuv(286, 40, 78, 84, 14), { f: 'basic-soft', s: 'basic' }) + P(S, yuv(280, 118, 90, 22, 8), { f: 'basic-soft', s: 'basic' })
    + P(S, yuv(270, 96, 22, 10, 4), { f: 'warn-soft', s: 'warn' }) + P(S, yuv(358, 96, 22, 10, 4), { f: 'warn-soft', s: 'warn' })
    + P(S, 'M444 78 L434 186 M500 78 L510 186 M440 78 H504 M439 128 H505', { s: 'muted', w: 5 })
    + P(S, yuv(434, 72, 16, 12, 5), { f: 'ink', s: 'ink', w: 1 }) + P(S, yuv(494, 72, 16, 12, 5), { f: 'ink', s: 'ink', w: 1 })
    + P(S, 'M429 184 h10 v8 h-10 Z M505 184 h10 v8 h-10 Z', { f: 'ink' })
    + S.ok([ [536, 176], [612, 176] ], { renk: 'muted', kesik: true, w: 2 })
    + S.cizgi([ [0, 192], [620, 192] ], { renk: 'line', w: 2 });
  const akciger = (S, t) => {
    const b = 0.5 + 0.5 * Math.sin(TAU * t / 4), sc = 0.9 + 0.18 * b;
    return `<g transform="translate(130 4) scale(${S.f(sc)})">`
      + P(S, 'M-8 -2 C-30 -12 -42 10 -40 28 C-38 40 -20 42 -8 34 Z', { f: 'basic-soft', s: 'basic' })
      + P(S, 'M8 -2 C30 -12 42 10 40 28 C38 40 20 42 8 34 Z', { f: 'basic-soft', s: 'basic' })
      + P(S, 'M0 -26 V-6 M0 -6 L-10 4 M0 -6 L10 4', { s: 'basic', w: 3 }) + `</g>`;
  };
  const HK = { yatak: [130, 90], sandalye: [325, 108], yurutec: [472, 60], koridor: [596, 150] };
  const hastaYeri = (i, t) => {
    const u = Math.min(1, (t % 7) / 4), L = (a, b, q) => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q - Math.sin(Math.PI * q) * 30];
    if (i === 0) return L(HK.yatak, HK.sandalye, u);
    if (i === 1) return u < 0.5 ? L(HK.sandalye, HK.yurutec, u * 2) : L(HK.yurutec, HK.koridor, u * 2 - 1);
    return HK.yatak;
  };
  VIZ.kl24c_hareket = el => SEKIL.sahne(el, {
    baslik: 'Ward goal: bed, chair, walking frame', vb: [640, 290], vbDar: [360, 232], hareket: true, sure: 7,
    secenek: { id: 'h', ad: 'Goal', liste: KL24C.hareket.map(([ad], i) => ({ d: String(i), ad })) },
    ciz(S, t, p) {
      const i = +p.h, k = S.dar ? 0.55 : 1, ox = S.dar ? 10 : 10, oy = S.dar ? 72 : 32;
      const m = (x, y) => [ox + k * x, oy + k * (y + 30)];
      const [hx, hy] = hastaYeri(i, t), pu = (t % 1.5) / 1.5;
      let ic = servisAraclari(S)
        + `<circle cx="${S.f(hx)}" cy="${S.f(hy)}" r="${S.f(13 + 12 * pu)}" style="fill:none;stroke:${S.renk('accent')};stroke-width:2;opacity:${S.f(1 - pu)}"/>`
        + `<circle cx="${S.f(hx)}" cy="${S.f(hy)}" r="13" style="fill:${S.renk('accent')};stroke:${S.renk('paper')};stroke-width:3"/>`;
      if (i === 2) ic += akciger(S, t);
      let s = `<g transform="translate(${ox} ${oy}) scale(${k}) translate(0 30)">${ic}</g>`;
      [ ['Bed', 122], ['Chair', 325], ['Walking frame', 472] ].forEach(([ad, x]) => { const [a, b] = m(x, 214); s += S.t(a, b, ad, { a: 'middle', c: 'sk-k sk-b' }); });
      const zaman = ['Afternoon / evening of the day of surgery', 'Same day or next day', 'In-bed exercise and deep breathing'][i];
      s += S.rozet(S.dar ? 180 : 320, 18, zaman, { dolgu: i === 2 ? 'basic-soft' : 'accent-soft', renk: i === 2 ? 'basic' : 'accent' });
      if (i === 1) s += S.rozet(S.dar ? 110 : 250, 48, 'Leg weakness?', { dolgu: 'warn-soft', renk: 'warn' }) + S.rozet(S.dar ? 265 : 420, 48, 'Light-headedness?', { dolgu: 'warn-soft', renk: 'warn' });
      const [cx, cy] = m(HK.yatak[0], HK.yatak[1] - 50);
      if (i !== 2 && !S.dar) s += S.t(cx, cy + 8, '● patient', { a: 'middle', c: 'sk-k sk-m', renk: 'accent' });
      return s;
    },
    metin: p => KL24C.hareket[+p.h][3]
  });

  /* ---------- 6) İleus: dört mekanizma ve önlem (peristaltizm animasyonu) ---------- */
  const ONLEM = ['Thoracic epidural LA', 'Minimally invasive surgery', 'Multimodal, opioid-sparing analgesia', 'Goal-directed fluid therapy'];
  VIZ.kl24c_ileus = el => SEKIL.sahne(el, {
    baslik: 'Four pathways that suppress bowel motility', vb: [640, 300], vbDar: [360, 400], hareket: true, sure: 8,
    secenek: { id: 'm', ad: 'Mechanism', liste: KL24C.ileus.map(([ad], i) => ({ d: String(i), ad })) },
    ciz(S, t, p) {
      const i = +p.m, faz = (t % 8) < 4 ? 0 : 1, akt = faz === 1;
      const L = 20, R = S.w - 20, C = S.dar ? 250 : 200, hl = 24, th = (i === 3 && !akt) ? 24 : 12;
      const v = akt ? 120 : 26, amp = akt ? 16 : 5, span = R - L + 160, c = L - 80 + ((t * v) % span);
      const gg0 = x => amp * Math.exp(-(((x - c) / 34) ** 2)), ofs = x => 10 * Math.sin((x - L) / 85);
      const gg = gg0;
      const xs = []; for (let x = L; x <= R + 0.1; x += 6) xs.push(x);
      const yolY = (f) => xs.map((x, j) => (j ? 'L' : 'M') + S.f(x) + ' ' + S.f(f(x))).join(' ');
      const geri = (f) => xs.slice().reverse().map(x => 'L' + S.f(x) + ' ' + S.f(f(x))).join(' ');
      let s = P(S, yolY(x => C - hl + gg(x) + ofs(x)) + ' ' + geri(x => C + hl - gg(x) + ofs(x)) + ' Z', { f: 'warn-soft', o: 0.45 })
        + P(S, yolY(x => C - hl - th + gg(x) + ofs(x)) + ' ' + geri(x => C - hl + gg(x) + ofs(x)) + ' Z', { f: 'clin-soft', s: 'clin', w: 1.5 })
        + P(S, yolY(x => C + hl - gg(x) + ofs(x)) + ' ' + geri(x => C + hl + th - gg(x) + ofs(x)) + ' Z', { f: 'clin-soft', s: 'clin', w: 1.5 });
      let kv = '';
      for (let x = L + 6; x < R; x += 9) kv += `M${S.f(x)} ${S.f(C - hl + gg(x) + ofs(x))} v4 M${S.f(x)} ${S.f(C + hl - gg(x) + ofs(x))} v-4 `;
      s += P(S, kv, { s: 'clin', w: 1.4, o: 0.55 })
        + S.akis(xs.filter((x, j) => j % 4 === 0).map(x => [x, C + ofs(x)]), t, { renk: 'warn', n: 9, hiz: akt ? 0.16 : 0.03, r: 5 });
      const ust = C - hl - th;
      if (i === 0) {
        const kx = S.dar ? 70 : 90, ky = S.dar ? 120 : 92, lif = [ [kx + 30, ky + 10], [kx + 90, ky + 30], [kx + 150, ust - 20], [kx + 170, ust + 2] ];
        s += kelebek(S, kx, ky, 0.55) + S.t(kx, ky - 34, 'Spinal cord', { a: 'middle', c: 'sk-k sk-m' })
          + S.cizgi(lif, { renk: 'crit', w: 2.2 }) + P(S, `M${kx + 160} ${ust + 2} h20`, { s: 'crit', w: 3 })
          + (akt ? E(S, kx, ky, 46, 36, { f: 'accent-soft', s: 'accent', o: 0.55 }) : S.akis(lif, t, { renk: 'crit', n: 5, hiz: 0.6, r: 3.5 }))
          + S.t(kx + 100, ky + 10, 'Sympathetic fibre', { c: 'sk-k sk-m' });
      } else if (i === 1) {
        const n = akt ? 5 : 22;
        for (let k = 0; k < n; k++) { const x = L + 40 + ((k * 53) % (R - L - 80)), y = (k % 2 ? C + hl + th / 2 : C - hl - th / 2) + ((k * 7) % 5 - 2); s += `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="3.6" style="fill:${S.renk('crit')};opacity:.75"/>`; }
        const mx = S.w / 2;
        s += akt ? [-60, 0, 60].map(d => P(S, `M${mx + d} ${ust - 46} V${ust - 4}`, { s: 'muted', w: 6 })).join('')
          : P(S, `M${mx - 70} ${ust - 30} C${mx - 30} ${ust - 20} ${mx + 30} ${ust - 20} ${mx + 70} ${ust - 30}`, { s: 'crit', w: 3 });
      } else if (i === 2) {
        const vy = ust - 50, dam = [ [L, vy], [R, vy] ], n = akt ? 3 : 10;
        s += boru(S, `M${L} ${vy} H${R}`, 'crit', 16);
        for (let k = 0; k < n; k++) {
          const u = ((t * 0.12 + k / n) % 1), x = L + 10 + u * (R - L - 20), dus = Math.max(0, (u * n * 3) % 1);
          const y = vy + 10 + dus * (ust - vy - 14);
          s += `<polygon points="${[0, 1, 2, 3, 4, 5].map(q => S.f(x + 5 * Math.cos(q * Math.PI / 3)) + ',' + S.f(y + 5 * Math.sin(q * Math.PI / 3))).join(' ')}" style="fill:${S.renk('clin')};stroke:${S.renk('paper')}"/>`;
        }
        for (let x = L + 30; x < R - 10; x += 60) s += P(S, `M${x} ${ust + 2} v-8 l-5 -6 M${x} ${ust - 6} l5 -6`, { s: 'basic', w: 2 });
        s += S.t(L + 4, vy - 14, 'Blood: systemic opioid', { c: 'sk-k sk-m' }) + S.t(R, ust - 12, 'μ receptors', { a: 'end', c: 'sk-k sk-m' });
        void dam;
      } else {
        const bx = S.dar ? 40 : 60, by = S.dar ? 74 : 60;
        s += P(S, `M${bx - 18} ${by - 24} h36 v34 q0 14 -18 18 q-18 -4 -18 -18 Z`, { f: 'basic-soft', s: 'basic' })
          + P(S, `M${bx} ${by + 28} v10 M${bx - 5} ${by + 38} h10 v14 h-10 Z`, { s: 'basic', w: 1.6 })
          + P(S, `M${bx} ${by + 52} C${bx} ${ust - 10} ${bx + 80} ${ust - 30} ${bx + 120} ${ust - 4}`, { s: 'basic', w: 2 })
          + S.akis([ [bx, by + 40], [bx, by + 52] ], t, { renk: 'basic', n: akt ? 1 : 3, hiz: 0.8, r: 2.6 });
        if (!akt) for (let k = 0; k < 14; k++) { const x = L + 30 + k * ((R - L - 60) / 13); s += `<circle cx="${S.f(x)}" cy="${S.f(k % 2 ? C + hl + th / 2 : C - hl - th / 2)}" r="3" style="fill:${S.renk('basic')};opacity:.7"/>`; }
        s += S.t(bx + 26, by - 10, 'IV fluid', { c: 'sk-k sk-m' });
      }
      const neden = KL24C.ileus[i][1];
      s += S.rozet(S.w / 2, 20, akt ? 'Countermeasure: ' + ONLEM[i] : neden, akt ? { dolgu: 'ok-soft', renk: 'ok' } : { dolgu: 'crit-soft', renk: 'crit' });
      const by2 = S.dar ? 340 : 270, bx0 = S.dar ? L : L + 150;
      s += S.t(L, S.dar ? by2 - 10 : by2 + 12, 'Bowel motility', { c: 'sk-k sk-b' })
        + P(S, `M${bx0} ${by2} H${R} V${by2 + 14} H${bx0} Z`, { f: 'paper', s: 'line', w: 1.2 })
        + P(S, `M${bx0} ${by2} H${S.f(bx0 + (R - bx0) * (akt ? 0.85 : 0.25))} V${by2 + 14} H${bx0} Z`, { f: akt ? 'ok' : 'crit', o: 0.7 })
        + S.t(R, by2 + (S.dar ? 36 : 34), i === 3 && !akt ? 'wall oedema: thick wall' : (akt ? 'peristalsis returns' : 'peristalsis suppressed'), { a: 'end', c: 'sk-k sk-m' });
      return s;
    },
    metin: p => KL24C.ileus[+p.m][3]
  });

  /* ---------- 7) ERAS programı: kurulum ve sürekli iyileştirme döngüsü ---------- */
  const EVRE = [
    { renk: 'basic', dugum: ['Literature', 'Local data', 'Team', 'Site visit', 'Team training'] },
    { renk: 'clin', dugum: ['Protocol', 'Care plan', 'Start with one procedure'] },
    { renk: 'ok', dugum: ['Assess', 'Prepare', 'Educate the patient', 'Stress-reducing surgery', 'Pain management', 'Nutrition', 'Physiotherapy'] },
    { renk: 'accent', dugum: ['Discharge instructions', 'Follow-up', 'Review outcomes', 'Add a new procedure'] }
  ];
  const DUG = []; EVRE.forEach((e, j) => e.dugum.forEach(ad => DUG.push({ ad, j })));
  const ACI = (() => { const bos = 0.8, top = DUG.length + EVRE.length * bos, r = []; let k = 0;
    DUG.forEach((d, n) => { if (n && DUG[n - 1].j !== d.j) k += bos; r.push(-90 + (k + 0.4) * 360 / top); k += 1; }); return r; })();
  const halka = (S, i, t) => {
    const cx = S.dar ? 180 : 180, cy = S.dar ? 178 : 172, r = S.dar ? 128 : 132;
    const pt = (a, rr = r) => [cx + rr * Math.cos(a * Math.PI / 180), cy + rr * Math.sin(a * Math.PI / 180)];
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:${S.renk('line')};stroke-width:10"/>`;
    EVRE.forEach((e, j) => {
      const ids = DUG.map((d, n) => d.j === j ? n : -1).filter(n => n >= 0);
      const a0 = ACI[ids[0]] - 6, a1 = ACI[ids[ids.length - 1]] + 6, [x0, y0] = pt(a0), [x1, y1] = pt(a1);
      s += P(S, `M${S.f(x0)} ${S.f(y0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${S.f(x1)} ${S.f(y1)}`, { s: e.renk, w: 10, o: j === i ? 1 : 0.3 });
      const am = a1 + 9, [ax, ay] = pt(am), tx = -Math.sin(am * Math.PI / 180), ty = Math.cos(am * Math.PI / 180);
      s += S.ok([ [ax - tx * 10, ay - ty * 10], [ax + tx * 2, ay + ty * 2] ], { renk: 'muted', w: 2 });
    });
    DUG.forEach((d, n) => {
      const [x, y] = pt(ACI[n]), on = d.j === i;
      s += `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="12" style="fill:${S.renk(on ? EVRE[d.j].renk : 'paper')};stroke:${S.renk(EVRE[d.j].renk)};stroke-width:2"/>`
        + S.t(x, y + 5, String(n + 1), { a: 'middle', c: 'sk-k sk-b', renk: on ? 'paper' : 'ink' });
    });
    const ids = DUG.map((d, n) => d.j === i ? n : -1).filter(n => n >= 0), u = (t % 4) / 4;
    const [tx, ty] = pt(ACI[ids[0]] + (ACI[ids[ids.length - 1]] - ACI[ids[0]]) * u, r - 24);
    s += `<circle cx="${S.f(tx)}" cy="${S.f(ty)}" r="6" style="fill:${S.renk(EVRE[i].renk)}"/>`
      + S.t(cx, cy - 6, KL24C.program[i][0], { a: 'middle', c: 'sk-b' })
      + S.t(cx, cy + 16, `stage ${i + 1}/4 · cycle`, { a: 'middle', c: 'sk-k sk-m' });
    return s;
  };
  const liste = (S, i) => {
    const x = S.dar ? 24 : 360, y0 = S.dar ? 338 : 54, e = EVRE[i];
    let s = S.t(x, y0, KL24C.program[i][0] + ' stage: steps', { c: 'sk-b' });
    DUG.forEach((d, n) => {
      if (d.j !== i) return;
      const k = e.dugum.indexOf(d.ad), y = y0 + 30 + k * 28;
      s += `<circle cx="${x + 11}" cy="${y - 5}" r="11" style="fill:${S.renk(e.renk)}"/>` + S.t(x + 11, y, String(n + 1), { a: 'middle', c: 'sk-k sk-b', renk: 'paper' })
        + S.t(x + 30, y, d.ad, {});
    });
    if (i === 3) s += S.t(x, y0 + 30 + 4 * 28 + 6, '→ back to step 1: literature and local data', { c: 'sk-k', renk: 'accent' });
    return s;
  };
  VIZ.kl24c_program = el => SEKIL.adim(el, {
    baslik: 'Setting up an ERAS programme and the continuous improvement cycle',
    vb: [640, 350], vbDar: [360, 560], oto: false, hareket: true,
    ortak: (S, i, t) => halka(S, i, t) + liste(S, i),
    adimlar: KL24C.program.map(([ad, , , metin]) => ({ ad, metin }))
  });

  /* ---------- 8) Servis resmi (GPT Image, var olan) ---------- */
  VIZ.kl24c_servis = el => SEKIL.cizim(el, {
    baslik: 'Bedside set-up for early mobilisation',
    giris: 'Easy access to a chair and walking frame beside the bed supports sitting, standing and walking, and helps reduce the risk of falls. [[K7 s. 2122]]',
    gorunumler: [{ ad: 'Ward', resim: '../img/klinik/24c-servis.webp', en: 1024, boy: 581, noktalar: [
      { x: 229, y: 265, ad: 'Bed', metin: 'In a patient who cannot get out of bed, support physical exercise and deep breathing exercises in bed. [[K7 s. 2122]]' },
      { x: 505, y: 365, ad: 'Chair', metin: 'On the afternoon or evening of the day of surgery, encourage the patient to sit in a comfortable chair. [[K7 s. 2122]]' },
      { x: 899, y: 349, ad: 'Walking frame', metin: 'Keep the walking frame ready near the bed and support walking the same day or the next day. [[K7 s. 2122]]' }
    ] }]
  });

  /* ---------- 9) Rejyonal analjezi kateterleri + yatak içi egzersiz (resimler) ---------- */
  VIZ.kl24c_blok_resim = el => SEKIL.cizim(el, {
    baslik: 'Postoperative catheter and pump analgesia',
    giris: 'Thoracic epidural, wound infusion catheter and continuous peripheral nerve block set-ups (shown together in one picture). [[K7 s. 2120–2121]]',
    gorunumler: [{ ad: 'Catheters and pumps', resim: '../img/klinik/24c-rejyonal.webp', en: 1024, boy: 687, noktalar: [
      { x: 250, y: 402, ad: '1. Thoracic epidural catheter', metin: 'The thoracic epidural catheter is the yellow line passing over the shoulder; its connection to the pump is schematic in this picture. Low-dose LA is given at the thoracic level, with no lower limb motor block. [[K7 s. 2120]]' },
      { x: 358, y: 108, ad: '2. Epidural infusion pump (LA + lipophilic opioid)', metin: 'Long-acting LA (ropivacaine 0.2%, bupivacaine 0.0625–0.125%, levobupivacaine 0.1–0.125%) is given with a lipophilic opioid as a continuous infusion or patient-controlled epidural analgesia (PCEA). [[K7 s. 2120]]' },
      { x: 535, y: 312, ad: '3. Midline laparotomy dressing', metin: 'In open abdominal surgery thoracic epidural analgesia is useful; the midline incision dressing is where the wound catheters exit. [[K7 s. 2120–2121]]' },
      { x: 578, y: 410, ad: '4. Wound infusion catheters', metin: 'Wound infusion can improve postoperative analgesia; it is an option when epidural analgesia is contraindicated. [[K7 s. 2121]]' },
      { x: 626, y: 488, ad: '5. Elastomeric pump', metin: 'A balloon pump connected to the wound catheters delivers local anaesthetic continuously; efficacy depends on the type and dose of LA, catheter site and mode of delivery. [[K7 s. 2121]]' },
      { x: 650, y: 392, ad: '6. Perineural catheter (groin)', metin: 'Single-shot and continuous peripheral nerve blocks are commonly used in orthopaedic surgery; they improve analgesia and patient satisfaction and reduce opioid requirement. [[K7 s. 2120]]' }
    ] }]
  });

  VIZ.kl24c_hareket_resim = el => SEKIL.cizim(el, {
    baslik: 'In-bed exercise, deep breathing and preparation for mobilisation',
    giris: 'The patient who cannot get out of bed does physical and deep breathing exercises in bed. A chair and walking frame are within reach. [[K7 s. 2122]]',
    gorunumler: [{ ad: 'In-bed care', resim: '../img/klinik/24c-yatak-egzersiz.webp', en: 1024, boy: 687, noktalar: [
      { x: 160, y: 295, ad: '1. Head-up bed', metin: 'Routine bed rest is avoided; raising the head of the bed helps the patient move into a sitting position. [[K7 s. 2122]]' },
      { x: 406, y: 226, ad: '2. Deep breathing exercise (spirometer)', metin: 'A patient who cannot get up is taught and encouraged to do deep breathing exercises in bed (the spirometer is an example in the picture and is not mentioned in the book). [[K7 s. 2122]]' },
      { x: 688, y: 412, ad: '3. In-bed leg exercise', metin: 'A patient who cannot get out of bed is taught physical exercise in bed (leg movement is an example). [[K7 s. 2122]]' },
      { x: 686, y: 240, ad: '4. Chair beside the bed', metin: 'A comfortable chair is kept ready beside the bed; the patient is seated on the afternoon or evening after surgery. [[K7 s. 2122]]' },
      { x: 902, y: 365, ad: '5. Walking frame', metin: 'The walking frame is kept ready beside the bed; walking starts the same day or the next day, and the risk of falls is reduced. [[K7 s. 2122]]' }
    ] }]
  });
})();
