(() => {
  'use strict';
  const VIZ = window.VIZ;
  /* Ortak küçük çizim yardımcıları (yalnız bu ders) */
  const P = (S, d, fill, stroke, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const EL = (S, cx, cy, rx, ry, fill, stroke, w = 1.6, ek = '') =>
    `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w}${ek}"/>`;
  const yz = (v) => String(v) + '\x25';
  const cip = (S, x, y, s, dolgu = 'accent-soft', renk = 'accent') =>
    S.rozet(x, y, s, { dolgu, renk, w: s.replace(/<[^>]+>/g, '').length * (S.dar ? 8.9 : 7.7) + 18 });
  // Halka dilimi: a0–a1 tepeden saat yönünde tur kesri.
  const dilim = (cx, cy, r0, r1, a0, a1) => {
    const pt = (r, a) => [cx + r * Math.sin(2 * Math.PI * a), cy - r * Math.cos(2 * Math.PI * a)].map((v) => v.toFixed(1)).join(' ');
    const L = a1 - a0 > 0.5 ? 1 : 0;
    return `M${pt(r1, a0)}A${r1} ${r1} 0 ${L} 1 ${pt(r1, a1)}L${pt(r0, a1)}A${r0} ${r0} 0 ${L} 0 ${pt(r0, a0)}Z`;
  };
  const etiket = (S, x1, y1, x2, y2, s, o = {}) =>
    S.cizgi([ [x1, y1], [x2, y2] ], { renk: o.renk || 'muted', w: 1.2 }) + S.daire(x1, y1, 2.6, { dolgu: o.renk || 'ink', renk: 'paper', w: 1 })
    + S.t(x2 + (o.a === 'end' ? -4 : o.a === 'middle' ? 0 : 4), y2 + (o.dy ?? 5), s, { a: o.a, c: o.c || 'k b', renk: o.yrenk });

  /* 1) Ölüm ve beyin hasarı: Şekil 54–3B görünümü, mekanizma ve standart altı bakım */
  VIZ.kl27b_mortalite = (el) => {
    function trend(S) {
      const l = S.dar ? 56 : 64, r = 18, tp = 30, b = S.dar ? 74 : 56, W = S.w - l - r, H = S.h - tp - b;
      const X = (y) => l + ((y - 1975) / (2003 - 1975)) * W, Y = (v) => tp + H - (v / 60) * H;
      let s = '';
      for (const v of [0, 20, 40, 60]) s += S.cizgi([ [l, Y(v)], [l + W, Y(v)] ], { renk: 'line', w: 1 }) + S.t(l - 8, Y(v) + 5, yz(v), { a: 'end', c: 'k m' });
      for (const y of (S.dar ? [1975, 1985, 1995] : [1975, 1980, 1985, 1990, 1995, 2000])) s += S.t(X(y), Y(0) + 22, String(y), { a: 'middle', c: 'k m' });
      s += S.t(l + W / 2, Y(0) + (S.dar ? 50 : 46), 'Year of injury', { a: 'middle', c: 'k b' });
      s += S.t(16, tp + H / 2, 'Proportion of claims involving death or brain damage', { a: 'middle', c: 'k b', r: -90 });
      s += S.cizgi([ [X(1985), Y(60)], [X(1985), Y(0)] ], { renk: 'muted', w: 1.4, kesik: true })
        + S.t(X(1985) + 6, Y(56) + 4, S.dar ? ['Retrospective', 'data: 1985→'] : ['Retrospective data', 'collection starts in 1985'], { c: 'k m', lh: 15 });
      s += P(S, `M${X(1975)} ${Y(56)} L${X(2000)} ${Y(27)} L${X(2000)} ${Y(0)} L${X(1975)} ${Y(0)} Z`, 'clin-soft', 'none', 0, ';opacity:.55')
        + S.cizgi([ [X(1975), Y(56)], [X(2000), Y(27)] ], { renk: 'clin', w: 3, kesik: true });
      s += S.daire(X(1975), Y(56), 7, { dolgu: 'clin', renk: 'paper', w: 2 }) + S.daire(X(2000), Y(27), 7, { dolgu: 'clin', renk: 'paper', w: 2 });
      s += S.t(X(1975) + 12, Y(56) - 8, '1975 · 56%', { c: 'b', renk: 'clin' }) + S.t(X(2000) - (S.dar ? 4 : 0), Y(27) + (S.dar ? 30 : -14), '2000 · 27%', { a: S.dar ? 'end' : 'middle', c: 'b', renk: 'clin' });
      s += cip(S, l + W - (S.dar ? 74 : 128), Y(S.dar ? 8 : 7), S.dar ? '2,613 / 6,750' : '6,750 claims · 2,613 severe outcomes', 'paper', 'line');
      if (!S.dar) s += S.t(X(1993), Y(28), 'intervening years: trend only', { a: 'middle', c: 'k m' });
      return s;
    }
    function mek(S) {
      const base = S.h - (S.dar ? 78 : 62), sc = (S.h - (S.dar ? 190 : 150)) / 52, bw = S.dar ? 46 : 60;
      let s = S.cizgi([ [16, base], [S.w - 16, base] ], { renk: 'ink', w: 1.5 });
      s += S.daire(24, 24, 7, { dolgu: 'basic', renk: 'basic' }) + S.t(38, 29, 'Respiratory', { c: 'k b' })
        + S.daire(S.dar ? 170 : 160, 24, 7, { dolgu: 'clin', renk: 'clin' }) + S.t(S.dar ? 184 : 174, 29, 'Cardiovascular', { c: 'k b' });
      const gr = [
        { x: S.w * 0.29, ad: S.dar ? ['Start of', 'study'] : ['Start of study'], v: [50, 27], et: ['>50%', '27%'] },
        { x: S.w * 0.73, ad: S.dar ? ['1980’lerin', 'sonu'] : ['Late 1980s'], v: [38, 38], et: ['equal', 'equal'], kesik: true },
      ];
      gr.forEach((g) => {
        g.v.forEach((v, i) => {
          const x = i ? g.x + 5 : g.x - bw - 5, h = v * sc, renk = i ? 'clin' : 'basic';
          s += P(S, `M${x} ${base} V${base - h + 6} Q${x} ${base - h} ${x + 6} ${base - h} H${x + bw - 6} Q${x + bw} ${base - h} ${x + bw} ${base - h + 6} V${base} Z`,
            renk + '-soft', renk, 2, g.kesik ? ';stroke-dasharray:6 5' : '');
          s += S.t(x + bw / 2, base - h - (i === 0 && !g.kesik ? 30 : 9), g.et[i], { a: 'middle', c: 'b', renk });
          if (i === 0 && !g.kesik) s += S.ok([ [x + bw / 2, base - h + 2], [x + bw / 2, base - h - 22] ], { renk: 'basic', w: 2 });
        });
        s += S.t(g.x, base + 22, g.ad, { a: 'middle', c: 'k b', lh: 17 });
      });
      s += S.t(S.w * 0.73, base + (S.dar ? 60 : 42), 'no value given', { a: 'middle', c: 'k m' });
      return s;
    }
    function bakim(S) {
      const c = S.dar ? 13.5 : 16, top = S.dar ? 62 : 52;
      const kume = (x0, n, renk, ad) => {
        let s = S.t(x0 + 5 * c, top - 14, ad, { a: 'middle', c: 'b', renk });
        for (let i = 0; i < 100; i++) {
          const r = Math.floor(i / 10), k = i % 10;
          s += S.daire(x0 + k * c + c / 2, top + r * c + c / 2, c * 0.36, { dolgu: i < n ? renk : 'paper', renk: i < n ? renk : 'line', w: 1 });
        }
        return s + S.t(x0 + 5 * c, top + 10 * c + 30, yz(n), { a: 'middle', c: 'b', renk }) + S.t(x0 + 5 * c, top + 10 * c + 50, 'substandard', { a: 'middle', c: 'k m' });
      };
      const gap = S.dar ? 30 : 110, x0 = (S.w - (20 * c + gap)) / 2;
      return kume(x0, 64, 'basic', 'Respiratory') + kume(x0 + 10 * c + gap, 28, 'clin', S.dar ? 'Cardiovasc.' : 'Cardiovascular')
        + S.t(S.w / 2, S.h - 10, 'each dot = one claim in a group of 100', { a: 'middle', c: 'k m' });
    }
    const M = {
      trend: 'In 1975, 56 of every 100 closed claims involved death or brain damage, whereas by 2000 this share had fallen to 27. [[K7 s. 2331]] The line joins the two end values; the intervening years show only the trend. Retrospective data collection began in 1985. [[K7 s. 2333]]',
      mek: 'In the early years, more than half of death or brain damage claims involved a respiratory event. [[K7 s. 2331]] Among the events leading to the same severe outcomes, the share of cardiovascular causes was 27%. [[K7 s. 2331–2332]] By the late 1980s the respiratory share had fallen, and the two groups contributed equally to severe brain damage or death (the book gives no value; the bars show equality). [[K7 s. 2332]]',
      bakim: 'Reviewers judged care substandard in 64% of claims in which a respiratory complication contributed to severe damage and in 28% of claims in which the main mechanism was cardiovascular. [[K7 s. 2332]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Death and brain damage in closed claims', vb: [600, 310], vbDar: [360, 400],
      secenek: { id: 'g', ad: 'View', liste: [{ d: 'trend', ad: 'Share by year' }, { d: 'mek', ad: 'Mechanism' }, { d: 'bakim', ad: 'Substandard care' }] },
      ciz: (S, t, p) => (p.g === 'trend' ? trend(S) : p.g === 'mek' ? mek(S) : bakim(S)),
      metin: (p) => M[p.g],
    });
  };

  /* 2) Juguler ven–karotis kesiti (GPT Image) */
  VIZ.kl27b_juguler = (el) => SEKIL.cizim(el, {
    baslik: 'Section of the jugular vein and carotid artery',
    giris: 'Touch a number or name: distinguish the target vein from the artery right next to it. [[K7 s. 2333]]',
    gorunumler: [{ ad: 'Neck section', resim: '../img/klinik/27b-juguler.webp', en: 1024, boy: 683, noktalar: [
      { x: 263, y: 393, ad: 'Internal jugular vein', metin: 'In central venous procedures, more than one method, including ultrasound, should be used to confirm that the target is the internal jugular vein. [[K7 s. 2333]]' },
      { x: 484, y: 387, ad: 'Catheter in the vein', metin: 'The small ring is the cross-section of the catheter inside the jugular vein. [[K7 s. 2333]]' },
      { x: 766, y: 427, ad: 'Carotid artery', metin: 'In central venous access claims, carotid puncture is among the causes of injury. [[K7 s. 2333]] In claims involving inadvertent cannulation of the carotid, stroke and brain damage have been reported. [[K7 s. 2333]]' },
    ] }],
  });

  /* 2b) İntravenöz kateter dosyalarında sonuçlar (Şekil 54–4) */
  VIZ.kl27b_iv = (el) => {
    const V = [
      ['Skin loss / necrosis', 28, 'crit'], ['Swelling, inflammation, infection', 17, 'warn'], ['Nerve damage', 17, 'basic'],
      ['Fasciotomy scar', 16, 'crit'], ['Air embolism', 8, 'clin'], ['Other', 6, 'muted'], ['Unfounded claim', 6, 'muted'], ['Burn from treatment of IV infiltration', 3, 'warn'],
    ];
    return SEKIL.sahne(el, {
      baslik: '127 intravenous catheter claims', vb: [600, 300], vbDar: [360, 470],
      secenek: { id: 'v', ad: 'Emphasis', liste: [{ d: 'hep', ad: 'All outcomes' }, { d: 'doku', ad: 'Tissue damage' }] },
      ciz(S, t, p) {
        const doku = (r) => ['crit', 'warn'].includes(r[2]);
        const l = S.dar ? 20 : 250, top = S.dar ? 34 : 28, sat = S.dar ? 53 : 32, W = S.w - l - (S.dar ? 50 : 60);
        let s = '';
        for (const g of [0, 10, 20, 30]) {
          const x = l + (g / 30) * W;
          s += S.cizgi([ [x, top - 6], [x, top + V.length * sat - 8] ], { renk: 'line', w: 1 }) + S.t(x, top + V.length * sat + 12, yz(g), { a: 'middle', c: 'k m' });
        }
        V.forEach((r, i) => {
          const y = top + i * sat + (S.dar ? 22 : 0), w = (r[1] / 30) * W, sol = p.v === 'doku' && !doku(r);
          s += S.t(S.dar ? l : l - 10, S.dar ? y - 7 : y + 15, r[0], { a: S.dar ? undefined : 'end', c: 'k b', renk: sol ? 'muted' : undefined });
          const dolgu = sol || r[2] === 'muted' ? 'line' : r[2] + '-soft', cizgi = sol ? 'line' : r[2] === 'muted' ? 'muted' : r[2];
          s += `<path d="M${l} ${y} H${l + w - 5} Q${l + w} ${y} ${l + w} ${y + 5} V${y + 15} Q${l + w} ${y + 20} ${l + w - 5} ${y + 20} H${l} Z" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:1.6"/>`;
          s += S.t(l + w + 8, y + 15, yz(r[1]), { c: 'b', renk: sol ? 'muted' : undefined });
        });
        return s;
      },
      metin: (p) => (p.v === 'doku'
        ? 'The tissue damage view highlights skin loss or necrosis (28%), swelling/inflammation/infection (17%), fasciotomy scars (16%) and burns from treatment of IV infiltration (3%). This grouping is specific to the figure. [[K7 s. 2334]] Limb injury from extravasation accounted for 91% of peripheral IV catheter claims. [[K7 s. 2333]]'
        : 'The bars show the proportion of the 127 intravenous catheter claims involving each outcome. Skin loss or necrosis was the most common outcome. [[K7 s. 2334]]'),
    });
  };

  /* 3) Obstetri: üç veri kaynağı, üç ayrı ölçüm */
  VIZ.kl27b_obstetri = (el) => {
    function surv(S) {
      const bx = S.dar ? 40 : 60, base = S.dar ? 206 : S.h - 58, sc = (S.dar ? 140 : 180) / 3.5, bw = S.dar ? 70 : 76;
      let s = S.t(bx - 20, 24, S.dar ? 'Maternal deaths / million live births' : 'Anaesthesia-related maternal deaths / million live births', { c: 'k b' });
      s += S.cizgi([ [bx - 20, base], [bx + 2 * bw + 80, base] ], { renk: 'ink', w: 1.5 });
      [['1979–1990', 2.9, 'warn'], ['1991–2002', 1.2, 'ok']].forEach(([ad, v, r], i) => {
        const x = bx + i * (bw + 40), h = v * sc;
        s += P(S, `M${x} ${base} V${base - h + 6} Q${x} ${base - h} ${x + 6} ${base - h} H${x + bw - 6} Q${x + bw} ${base - h} ${x + bw} ${base - h + 6} V${base} Z`, r + '-soft', r, 2);
        s += S.t(x + bw / 2, base - h - 9, String(v), { a: 'middle', c: 'b', renk: r }) + S.t(x + bw / 2, base + 20, ad, { a: 'middle', c: 'k b' });
      });
      s += S.ok([ [bx + bw - 4, base - 2.9 * sc - 4], [bx + bw + 46, base - 1.2 * sc - 22] ], { renk: 'muted', w: 1.6 });
      const cx = S.dar ? 180 : 460, cy = S.dar ? 340 : 160, r1 = S.dar ? 74 : 92, r0 = S.dar ? 46 : 58, a = 86 / 5946;
      s += P(S, dilim(cx, cy, r0, r1, a, 1), 'basic-soft', 'basic', 1.5) + P(S, dilim(cx, cy, r0, r1 + 12, 0, a), 'crit', 'crit', 1.5);
      s += S.t(cx, cy - 2, '5,946', { a: 'middle', c: 'b' }) + S.t(cx, cy + 17, S.dar ? 'death' : 'pregnancy-related death', { a: 'middle', c: 'k m' });
      s += etiket(S, cx + 3, cy - r1 - 10, cx + (S.dar ? 40 : 46), cy - r1 - (S.dar ? 28 : 34), S.dar ? '86 · 1.6%' : '86 anaesthesia-related · 1.6%', { renk: 'crit', yrenk: 'crit' });
      return s;
    }
    function dogum(S) {
      const x0 = 20, x1 = S.w - 20, W = x1 - x0, y = S.dar ? 60 : 64;
      let s = S.t(x0, y - 14, S.dar ? '957,471 deliveries (NY, 2002–2005)' : '957,471 deliveries · New York, 2002–2005', { c: 'k b' });
      s += P(S, `M${x0} ${y} H${x1} V${y + 30} H${x0} Z`, 'basic-soft', 'basic', 1.5);
      const sw = Math.max(4, W * 0.0046);
      s += P(S, `M${x1 - sw} ${y} H${x1} V${y + 30} H${x1 - sw} Z`, 'crit', 'crit', 1);
      const bx0 = S.dar ? 110 : 330, by = S.dar ? 132 : 128;
      s += P(S, `M${x1 - sw} ${y + 30} L${bx0} ${by} H${x1} L${x1} ${y + 30} Z`, 'crit-soft', 'none', 0, ';opacity:.6');
      s += P(S, `M${bx0} ${by} H${x1} V${by + 40} H${bx0} Z`, 'crit-soft', 'crit', 1.6) + S.t((bx0 + x1) / 2, by + 26, '4,438 complications · 0.5%', { a: 'middle', c: 'b', renk: 'crit' });
      const ly = by + (S.dar ? 74 : 70), lx = S.dar ? 20 : 330, lh = S.dar ? 46 : 28;
      [['1', S.dar ? ['Neuraxial', '(e.g. post-dural puncture headache)'] : 'Neuraxial (e.g. post-dural puncture headache)'], ['2', S.dar ? ['Systemic', '(aspiration, cardiac event)'] : 'Systemic (aspiration, cardiac event)'], ['+', S.dar ? ['Dosing error,', 'inadvertent overdose'] : 'Dosing error, inadvertent overdose']]
        .forEach(([n, ad], i) => { s += S.daire(lx + 10, ly + i * lh - 5, 10, { dolgu: 'crit-soft', renk: 'crit' }) + S.t(lx + 10, ly + i * lh, n, { a: 'middle', c: 'k b' }) + S.t(lx + 28, ly + i * lh, ad, { c: 'k', lh: 17 }); });
      const cy = S.dar ? S.h - 30 : by + 8;
      s += S.t(S.dar ? 20 : 30, S.dar ? cy - 30 : cy, 'More common in:', { c: 'k b' });
      (S.dar ? [['Caesarean section', 68], ['Rural', 172], ['Comorbidity', 280]] : [['Caesarean section', 90], ['Rural area', 120], ['Comorbidity', 120]])
        .forEach(([ad, x], i) => { s += S.dar ? cip(S, x, cy, ad, 'warn-soft', 'warn') : cip(S, 30 + 60, cy + 32 + i * 34, ad, 'warn-soft', 'warn'); });
      return s;
    }
    function dava(S) {
      const bx = S.dar ? 70 : 80, base = S.dar ? 250 : S.h - 52, sc = (S.dar ? 180 : 190) / 450, bw = S.dar ? 76 : 86;
      let s = S.t(bx - 50, 24, 'ASA closed obstetric claims', { c: 'k b' });
      for (const v of [0, 200, 400]) s += S.cizgi([ [bx - 14, base - v * sc], [bx + 2 * bw + 70, base - v * sc] ], { renk: 'line', w: 1 }) + S.t(bx - 20, base - v * sc + 5, String(v), { a: 'end', c: 'k m' });
      [['Before 1990', 190, 'muted'], ['1990–2003', 426, 'basic']].forEach(([ad, v, r], i) => {
        const x = bx + i * (bw + 50), h = v * sc;
        s += P(S, `M${x} ${base} V${base - h + 6} Q${x} ${base - h} ${x + 6} ${base - h} H${x + bw - 6} Q${x + bw} ${base - h} ${x + bw} ${base - h + 6} V${base} Z`, r === 'muted' ? 'line' : r + '-soft', r, 2);
        s += S.t(x + bw / 2, base - h - 9, String(v), { a: 'middle', c: 'b' }) + S.t(x + bw / 2, base + 20, ad, { a: 'middle', c: 'k b' });
      });
      const cx = S.dar ? 180 : 470;
      s += cip(S, cx, S.dar ? 310 : 110, 'Proportion of claims involving maternal or fetal death ↓', 'ok-soft', 'ok') + cip(S, cx, S.dar ? 350 : 160, 'Maternal nerve injury ↑', 'warn-soft', 'warn');
      if (!S.dar) s += S.ok([ [bx + 2 * bw + 60, 150], [cx - 92, 135] ], { renk: 'muted', w: 1.4 });
      return s;
    }
    const M = {
      surv: 'Of 5,946 deaths with a reported causal relationship to pregnancy in the USA between 1991 and 2002, 86 were thought to be anaesthesia-related. [[K7 s. 2334]] The book gives this share as about 1.6%. [[K7 s. 2334]] The bars show anaesthesia-related maternal deaths per million live births. [[K7 s. 2334–2335]]',
      dogum: 'In New York State, anaesthesia-related complications were reported in 4,438 of 957,471 deliveries between 2002 and 2005 (0.5%). [[K7 s. 2335]] Complications were more common with caesarean section, rural residence and comorbidity; neuraxial complications were the most common, followed by systemic ones. [[K7 s. 2335]]',
      dava: 'In the ASA analysis reported in 2009, 426 claims from 1990–2003 were compared with 190 claims from before 1990. [[K7 s. 2335]] In the later period, the share of claims related to maternal or fetal death fell, and the number of maternal nerve injury claims rose. [[K7 s. 2335]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Three data sources in obstetric anaesthesia', vb: [600, 300], vbDar: [360, 440],
      secenek: { id: 'k', ad: 'Source', liste: [{ d: 'surv', ad: 'Mortality surveillance' }, { d: 'dogum', ad: 'Birth records' }, { d: 'dava', ad: 'Closed claims' }] },
      ciz: (S, t, p) => (p.k === 'surv' ? surv(S) : p.k === 'dogum' ? dogum(S) : dava(S)),
      metin: (p) => M[p.k],
    });
  };

  /* 4) Periferik blok davaları: sonuca göre halka grafik */
  VIZ.kl27b_bolgesel = (el) => {
    const D = [['gec', 'Temporary injury', 56, 'basic'], ['kal', 'Permanent injury', 36, 'warn'], ['olum', 'Death', 8, 'crit']];
    const M = {
      gec: 'Of 6,894 claims reviewed, 159 were related to peripheral nerve block. [[K7 s. 2336]] In 56% of this subgroup, the injury was temporary. [[K7 s. 2336]]',
      kal: '36% of peripheral nerve block claims involved permanent damage, and nerve injury was most often seen in the brachial plexus. [[K7 s. 2336]]',
      olum: '8% of claims related to peripheral block concerned events resulting in death. [[K7 s. 2336]] In addition to eye injury after retrobulbar block, cardiac arrest was also the subject of claims. [[K7 s. 2336]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Outcome in peripheral block claims', vb: [600, 290], vbDar: [360, 420],
      secenek: { id: 's', ad: 'Outcome', liste: D.map((d) => ({ d: d[0], ad: d[1] })) },
      ciz(S, t, p) {
        const cx = S.dar ? 180 : 165, cy = S.dar ? 128 : 145, r1 = S.dar ? 100 : 110, r0 = S.dar ? 60 : 66;
        let s = '', a = 0;
        D.forEach(([id, ad, v, r]) => {
          const a1 = a + v / 100, sec = p.s === id, am = (a + a1) / 2, dx = sec ? 10 * Math.sin(2 * Math.PI * am) : 0, dy = sec ? -10 * Math.cos(2 * Math.PI * am) : 0;
          s += P(S, dilim(cx + dx, cy + dy, r0, r1, a + 0.003, a1 - 0.003), sec ? r : r + '-soft', r, sec ? 2.5 : 1.5);
          const lx = cx + dx + (r0 + r1) / 2 * Math.sin(2 * Math.PI * am), ly = cy + dy - (r0 + r1) / 2 * Math.cos(2 * Math.PI * am);
          s += S.t(lx, ly + 5, yz(v), { a: 'middle', c: 'b', renk: sec ? 'paper' : r });
          a = a1;
        });
        s += S.t(cx, cy, '159', { a: 'middle', c: 'b' }) + S.t(cx, cy + 19, 'block claims', { a: 'middle', c: 'k m' });
        const lx = S.dar ? 30 : 330, ly = S.dar ? 262 : 70;
        D.forEach(([id, ad, v, r], i) => {
          const y = ly + i * (S.dar ? 30 : 38), sec = p.s === id;
          s += S.daire(lx + 8, y - 5, 8, { dolgu: sec ? r : r + '-soft', renk: r }) + S.t(lx + 24, y, `${yz(v)} ${ad.toLowerCase()}`, { c: sec ? 'b' : '', renk: sec ? r : undefined });
        });
        const ny = ly + (S.dar ? 104 : 140);
        s += S.cizgi([ [lx, ny - 22], [S.w - 20, ny - 22] ], { renk: 'line', w: 1 });
        s += S.t(lx, ny, S.dar ? '159 of 6,894 claims' : '159 of 6,894 closed claims', { c: 'k' }) + S.t(lx, ny + 22, S.dar ? 'Most common: brachial plexus' : 'Most common nerve injury: brachial plexus', { c: 'k b' });
        return s;
      },
      metin: (p) => M[p.s],
    });
  };

  /* 5) Pediatri: Şekil 54–5 eğilim görünümü + arrest kaydı */
  VIZ.kl27b_cocuk = (el) => {
    const L = [
      { id: 'sol', ad: 'Respiratory event', a: ['1970s', 51], b: ['1990–2000', 23], r: 'basic' },
      { id: 'izl', ad: 'Preventable by monitoring', a: ['1970s', 63], b: ['1990s', 16], r: 'accent' },
      { id: 'ilac', ad: 'Drug-related arrest', a: ['1994–1997', 37], b: ['1998–2004', 18], r: 'clin' },
    ];
    const M = {
      sol: 'The proportion of paediatric claims involving respiratory events fell from 51% in the 1970s to 23% in 1990–2000. [[K7 s. 2337]]',
      izl: 'The share of events that reviewers thought could be prevented by better monitoring fell from 63% in the 1970s to 16% in the 1990s. [[K7 s. 2337]]',
      ilac: 'In perioperative arrest registries, the share of events considered drug-related was 37% in 1994–1997 and 18% in 1998–2004. [[K7 s. 2338]] Here the denominator is reported arrests. [[K7 s. 2338]]',
      arrest: 'Of 193 arrests reported to the registry between 1998 and 2004, 41% were cardiovascular (mostly during surgery) and 27% were respiratory (more often after surgery). [[K7 s. 2338]]',
    };
    function egim(S, p) {
      const xL = S.dar ? 96 : 170, xR = S.dar ? 266 : 400, tp = S.dar ? 64 : 40, base = S.h - (S.dar ? 70 : 60), Y = (v) => base - (v / 70) * (base - tp);
      let s = '';
      for (const v of [0, 20, 40, 60]) s += S.cizgi([ [xL - 40, Y(v)], [xR + 30, Y(v)] ], { renk: 'line', w: 1 }) + S.t(xL - 48, Y(v) + 5, yz(v), { a: 'end', c: 'k m' });
      s += S.cizgi([ [xL, tp - 10], [xL, base] ], { renk: 'muted', w: 1.4 }) + S.cizgi([ [xR, tp - 10], [xR, base] ], { renk: 'muted', w: 1.4 });
      const sira = L.filter((l) => l.id !== p.g).concat(L.filter((l) => l.id === p.g));
      sira.forEach((l) => {
        const sec = l.id === p.g;
        s += S.cizgi([ [xL, Y(l.a[1])], [xR, Y(l.b[1])] ], { renk: l.r, w: sec ? 4 : 2, soluk: !sec })
          + S.daire(xL, Y(l.a[1]), sec ? 7 : 4, { dolgu: l.r, renk: 'paper', w: 2, soluk: !sec }) + S.daire(xR, Y(l.b[1]), sec ? 7 : 4, { dolgu: l.r, renk: 'paper', w: 2, soluk: !sec });
        if (sec) {
          s += S.t(xL - 12, Y(l.a[1]) + 5, yz(l.a[1]), { a: 'end', c: 'b', renk: l.r }) + S.t(xR + 12, Y(l.b[1]) + 5, yz(l.b[1]), { c: 'b', renk: l.r });
          s += S.t(xL, base + 22, l.a[0], { a: 'middle', c: 'k b' }) + S.t(xR, base + 22, l.b[0], { a: 'middle', c: 'k b' });
          s += S.dar ? S.t(S.w / 2, 26, l.ad, { a: 'middle', c: 'b', renk: l.r }) : S.t(xR + 60, Y(l.b[1]) + 5, l.ad, { c: 'b', renk: l.r });
        }
      });
      return s + S.t((xL + xR) / 2, base + (S.dar ? 50 : 46), 'early period → late period', { a: 'middle', c: 'k m' });
    }
    function arrest(S) {
      const bx = S.dar ? 140 : 190, sc = S.dar ? 4 : 5;
      let s = S.t(20, 26, '193 arrest · 1998–2004', { c: 'b' });
      [['Cardiovascular', 41, 'clin', S.dar ? 'hypovolaemia, hyperkalaemia' : 'most common: hypovolaemia, hyperkalaemia'], ['Respiratory', 27, 'basic', S.dar ? 'laringospazm' : 'most common: laryngospasm']].forEach(([ad, v, r, alt], i) => {
        const y = 60 + i * (S.dar ? 76 : 66);
        s += S.t(bx - 10, y + 19, S.dar && i === 0 ? 'Cardiovasc.' : ad, { a: 'end', c: 'b' })
          + P(S, `M${bx} ${y} H${bx + v * sc - 6} Q${bx + v * sc} ${y} ${bx + v * sc} ${y + 6} V${y + 22} Q${bx + v * sc} ${y + 28} ${bx + v * sc - 6} ${y + 28} H${bx} Z`, r + '-soft', r, 2)
          + S.t(bx + v * sc + 8, y + 19, yz(v), { c: 'b', renk: r }) + S.t(S.dar ? 20 : bx, y + 48, alt, { c: 'k m' });
      });
      const ty = S.dar ? 290 : 232, x0 = 20, x1 = S.w - 20, xm = (x0 + x1) / 2;
      s += P(S, `M${x0} ${ty} H${xm} V${ty + 26} H${x0} Z`, 'clin-soft', 'clin', 1.4) + P(S, `M${xm} ${ty} H${x1} V${ty + 26} H${xm} Z`, 'basic-soft', 'basic', 1.4);
      s += S.t((x0 + xm) / 2, ty + 18, 'During surgery', { a: 'middle', c: 'k b' }) + S.t((xm + x1) / 2, ty + 18, 'After surgery', { a: 'middle', c: 'k b' });
      s += S.ok([ [(x0 + xm) / 2, ty - 26], [(x0 + xm) / 2, ty - 3] ], { renk: 'clin', w: 2.5 }) + S.ok([ [(xm + x1) / 2, ty - 26], [(xm + x1) / 2, ty - 3] ], { renk: 'basic', w: 2.5 });
      if (S.dar) s += S.t((x0 + xm) / 2, ty + 52, 'CV arrest', { a: 'middle', c: 'k', renk: 'clin' }) + S.t((xm + x1) / 2, ty + 52, 'solunumsal', { a: 'middle', c: 'k', renk: 'basic' });
      return s;
    }
    return SEKIL.sahne(el, {
      baslik: 'Trend in paediatric claims and in the arrest registry', vb: [600, 300], vbDar: [360, 380],
      secenek: { id: 'g', ad: 'Measure', liste: L.map((l) => ({ d: l.id, ad: l.ad })).concat([{ d: 'arrest', ad: 'Cause of arrest' }]) },
      ciz: (S, t, p) => (p.g === 'arrest' ? arrest(S) : egim(S, p)),
      metin: (p) => M[p.g],
    });
  };

  /* 6) Ameliyathane dışı ve MAC: uzak yer, sedasyon ve yangın üçgeni */
  VIZ.kl27b_bakim = (el) => {
    function yer(S) {
      const bx = S.dar ? 60 : 80, base = S.dar ? 230 : S.h - 52, sc = (S.dar ? 170 : 190) / 60, bw = S.dar ? 90 : 96;
      let s = S.t(20, 24, 'Share of claims involving death', { c: 'k b' }) + S.cizgi([ [bx - 20, base], [bx + 2 * bw + 70, base] ], { renk: 'ink', w: 1.5 });
      [['Remote location', 54, 'crit'], ['Operating theatre', 29, 'basic']].forEach(([ad, v, r], i) => {
        const x = bx + i * (bw + 40), h = v * sc;
        s += P(S, `M${x} ${base} V${base - h + 6} Q${x} ${base - h} ${x + 6} ${base - h} H${x + bw - 6} Q${x + bw} ${base - h} ${x + bw} ${base - h + 6} V${base} Z`, r + '-soft', r, 2)
          + S.t(x + bw / 2, base - h - 9, yz(v), { a: 'middle', c: 'b', renk: r }) + S.t(x + bw / 2, base + 20, ad, { a: 'middle', c: 'k b' });
      });
      const cx = S.dar ? 180 : 470, y0 = S.dar ? 290 : 90, dy = S.dar ? 36 : 44;
      s += cip(S, cx, y0, 'Endoscopy unit', 'paper', 'line') + cip(S, cx, y0 + dy, 'Cardiac cath. lab', 'paper', 'line')
        + cip(S, cx, y0 + 2 * dy, 'Technique: most often MAC', 'accent-soft', 'accent');
      return s;
    }
    function sed(S, t, asiri) {
      const fx = 20, fy = 40, fw = S.dar ? 320 : 360, fh = S.dar ? 150 : 170, per = asiri ? 5 : 3.6;
      const A = (tau) => (asiri ? Math.max(0, 1 - Math.max(0, tau) / 4.5) * 0.75 : 1);
      const v = (tau) => { const ph = (((tau % per) + per) % per) / per; return A(tau) * (1 - Math.cos(2 * Math.PI * ph)) / 2; };
      let s = P(S, `M${fx} ${fy} H${fx + fw} V${fy + fh} H${fx} Z`, 'paper', 'line', 1.6);
      for (let k = 1; k < 4; k++) s += S.cizgi([ [fx, fy + (fh * k) / 4], [fx + fw, fy + (fh * k) / 4] ], { renk: 'line', w: 0.8 });
      const pts = [];
      for (let i = 0; i <= 120; i++) { const x = fx + (i / 120) * fw, tau = t - 7 * (1 - i / 120); pts.push([x, fy + fh - 18 - v(tau) * (fh - 40)]); }
      s += S.cizgi(pts, { renk: asiri ? 'crit' : 'ok', w: 2.6 }) + S.daire(pts[120][0], pts[120][1], 4, { dolgu: asiri ? 'crit' : 'ok', renk: 'paper', w: 1.5 });
      s += S.t(fx + 8, fy - 10, 'Breathing trace (schematic)', { c: 'k b' });
      const durum = !asiri ? ['Adequate ventilation', 'ok'] : t < 2.5 ? ['Hypoventilation', 'warn'] : ['Apnoea · respiratory arrest', 'crit'];
      // Akciğerler: her solukta hacim değişir
      const lx = S.dar ? 180 : 490, ly = S.dar ? 300 : 140, k = 1 + 0.13 * v(t);
      const lob = (yon) => `M${lx + yon * 8} ${ly - 46} C${lx + yon * 14} ${ly - 60} ${lx + yon * 52} ${ly - 46} ${lx + yon * 58} ${ly + 6} C${lx + yon * 60} ${ly + 40} ${lx + yon * 44} ${ly + 52} ${lx + yon * 22} ${ly + 44} C${lx + yon * 12} ${ly + 40} ${lx + yon * 8} ${ly + 20} ${lx + yon * 8} ${ly - 46} Z`;
      s += `<g transform="translate(${lx} ${ly}) scale(${k.toFixed(3)}) translate(${-lx} ${-ly})">` + P(S, lob(-1), asiri && t > 2.5 ? 'line' : 'basic-soft', 'basic', 2) + P(S, lob(1), asiri && t > 2.5 ? 'line' : 'basic-soft', 'basic', 2) + '</g>';
      s += P(S, `M${lx} ${ly - 86} V${ly - 52} M${lx} ${ly - 52} Q${lx - 4} ${ly - 46} ${lx - 10} ${ly - 42} M${lx} ${ly - 52} Q${lx + 4} ${ly - 46} ${lx + 10} ${ly - 42}`, 'none', 'basic', 5);
      s += cip(S, lx, ly + (S.dar ? 76 : 84), durum[0], durum[1] + '-soft', durum[1]);
      return s;
    }
    function yangin(S, t) {
      const A = S.dar ? [180, 70] : [300, 58], B = S.dar ? [70, 290] : [160, 230], C = S.dar ? [262, 290] : [440, 230];
      const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3 + 8];
      let s = P(S, `M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${C[0]} ${C[1]} Z`, 'warn-soft', 'warn', 2, ';stroke-dasharray:7 6;fill-opacity:.35');
      // Oksijen: örtü altına akan ek O2
      const o2 = [ [A[0] + 70, A[1] - 34], [A[0] + 30, A[1] - 30], [A[0] + 6, A[1] - 10], [A[0], A[1] + 8] ];
      s += S.cizgi(o2, { renk: 'basic', w: 7 }) + S.cizgi(o2, { renk: 'basic-soft', w: 3 }) + S.akis(o2, t, { renk: 'basic', n: 4, hiz: 0.5 });
      s += S.t(A[0] + (S.dar ? -14 : 80), A[1] - (S.dar ? 44 : 30), 'Supplemental oxygen', { a: S.dar ? 'end' : undefined, c: 'b', renk: 'basic' });
      // Yakıt: örtü kıvrımı ve biriken antiseptik
      s += P(S, `M${B[0] - 44} ${B[1] - 2} Q${B[0] - 30} ${B[1] - 30} ${B[0] - 14} ${B[1] - 6} Q${B[0]} ${B[1] - 34} ${B[0] + 16} ${B[1] - 6} Q${B[0] + 30} ${B[1] - 30} ${B[0] + 44} ${B[1] - 2} Z`, 'accent-soft', 'accent', 2)
        + EL(S, B[0], B[1] + 6, 40, 8, 'warn-soft', 'warn', 1.6);
      s += S.t(B[0], B[1] + 36, S.dar ? ['Drapes,', 'antiseptik'] : 'Drapes + pooled antiseptic', { a: 'middle', c: 'b', renk: 'accent', lh: 17 });
      // Tutuşturucu: koter kalemi ve kıvılcım
      s += P(S, `M${C[0] + 46} ${C[1] - 40} L${C[0] + 6} ${C[1] - 6} L${C[0]} ${C[1] - 2} L${C[0] + 4} ${C[1] - 8} L${C[0] + 40} ${C[1] - 46} Z`, 'paper', 'ink', 2)
        + S.cizgi([ [C[0] + 43, C[1] - 43], [C[0] + 70, C[1] - 60] ], { renk: 'muted', w: 3 });
      const kv = 0.6 + 0.4 * Math.abs(Math.sin(t * 9));
      s += `<g style="opacity:${kv.toFixed(2)}">` + S.cizgi([ [C[0], C[1] - 2], [C[0] - 8, C[1] + 4], [C[0] - 4, C[1] + 8], [C[0] - 14, C[1] + 14] ], { renk: 'crit', w: 2.4 }) + '</g>';
      s += S.t(C[0], C[1] + 36, 'Diathermy', { a: 'middle', c: 'b', renk: 'crit' });
      // Alev
      const f = 1 + 0.07 * Math.sin(t * 7);
      s += `<g transform="translate(${G[0]} ${G[1]}) scale(${f.toFixed(3)} ${(2 - f).toFixed(3)})">`
        + P(S, 'M0 22 C-22 22 -26 0 -12 -14 C-8 -4 -4 -2 -2 -8 C0 -22 6 -30 4 -42 C18 -28 26 -10 22 4 C20 16 12 22 0 22 Z', 'warn', 'crit', 2)
        + P(S, 'M0 18 C-10 18 -12 6 -4 -2 C-2 4 2 4 4 0 C10 6 10 18 0 18 Z', 'paper', 'none', 0) + '</g>';
      return s + S.t(G[0], G[1] + 44, 'Surgical fire', { a: 'middle', c: 'k b', renk: 'crit' });
    }
    const M = {
      yer: 'Anaesthesia claims from remote locations were more often associated with death than those in the operating theatre (54% versus 29%). [[K7 s. 2339]]',
      sed1: 'The regular breathing trace is for comparison; the book gives no breathing pattern for appropriate sedation (schematic). In practice outside the operating theatre, the risks are hypoventilation and oversedation. [[K7 s. 2339]]',
      sed2: 'When monitored anaesthesia care (MAC) claims were examined separately, oversedation and respiratory arrest were common causes. [[K7 s. 2339]] In the drawing the breaths become shallow and then stop; this course is schematic.',
      yangin: 'A surgical fire can occur when supplemental oxygen, surgical drapes, pooled flammable antiseptic solution and diathermy come together. [[K7 s. 2339]] The ASA database also includes claims for burns from operating theatre fires. [[K7 s. 2339]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Anaesthesia outside the operating theatre and monitored anaesthesia care', vb: [600, 290], vbDar: [360, 420], hareket: true, sure: 7,
      secenek: { id: 'm', ad: 'Risk', liste: [{ d: 'yer', ad: 'Remote location' }, { d: 'sed1', ad: 'Appropriate sedation' }, { d: 'sed2', ad: 'Oversedation' }, { d: 'yangin', ad: 'Fire' }] },
      ciz: (S, t, p) => (p.m === 'yer' ? yer(S) : p.m === 'yangin' ? yangin(S, t) : sed(S, t, p.m === 'sed2')),
      metin: (p) => M[p.m],
    });
  };

  /* 7) Kaza zinciri ve savunma katmanları */
  VIZ.kl27b_ekipman = (el) => {
    const K = [
      { id: 'kontrol', ad: ['Workstation', 'check'], m: 'For most faults detected during the mandatory preoperative anaesthesia workstation check, harm to the patient can be reduced or prevented. [[K7 s. 2340]]' },
      { id: 'ilac', ad: ['Drug selection', 'and label'], m: 'Keep in the work area only the ampoules and syringes needed for that patient. [[K7 s. 2341]] Dilute each drug to the same concentration by the same method every time, and label it clearly. [[K7 s. 2341]]' },
      { id: 'tarama', ad: ['Regular', 'checks'], m: 'Throughout the anaesthetic, reassess the patient, the monitors and the surgical field in a regular sequence. [[K7 s. 2341]] Check the patient’s position frequently for pressure or stretch. [[K7 s. 2341]]' },
      { id: 'devir', ad: ['Standard', 'handover'], m: 'In a 2018 retrospective cohort, postoperative adverse events were more common in cases in which care was handed over during surgery. [[K7 s. 2341]] Reducing the number of handovers and standardising the necessary handovers is recommended. [[K7 s. 2341]]' },
    ];
    return SEKIL.sahne(el, {
      baslik: 'At which layer does the accident chain stop?', vb: [600, 290], vbDar: [360, 450], hareket: true, sure: 5,
      secenek: { id: 'k', ad: 'Effective defence', liste: [{ d: 'yok', ad: 'No defence' }].concat(K.map((k) => ({ d: k.id, ad: k.ad.join(' ') }))) },
      ciz(S, t, p) {
        const ki = K.findIndex((k) => k.id === p.k), u = Math.min(t / 3.2, 1), dar = S.dar;
        let s = '';
        const yol0 = dar ? [160, 50] : [40, 140], yol1 = dar ? [160, 395] : [520, 140];
        s += S.cizgi([yol0, yol1], { renk: 'muted', w: 1.4, kesik: true }) + S.t(dar ? 160 : 40, dar ? 34 : 112, 'Hazard', { a: dar ? 'middle' : undefined, c: 'k b', renk: 'crit' });
        const poz = K.map((_, i) => (dar ? 110 + i * 72 : 160 + i * 100));
        poz.forEach((q, i) => {
          const aktif = i === ki, d = aktif ? 'ok' : 'basic';
          if (dar) {
            s += P(S, `M70 ${q - 9} L252 ${q - 9} L242 ${q + 9} L60 ${q + 9} Z`, d + '-soft', d, aktif ? 3 : 1.6);
            if (!aktif) s += EL(S, 160, q, 13, 5, 'paper', 'basic', 1.2);
            s += EL(S, [96, 214, 112, 200][i], q, 9, 4, 'paper', 'basic', 1) + S.t(262, q - 2, K[i].ad, { c: 'k b', renk: aktif ? 'ok' : undefined, lh: 16 });
          } else {
            s += P(S, `M${q - 14} 60 L${q + 14} 46 L${q + 14} 214 L${q - 14} 228 Z`, d + '-soft', d, aktif ? 3 : 1.6);
            if (!aktif) s += EL(S, q, 140, 6, 13, 'paper', 'basic', 1.2);
            s += EL(S, q, [82, 192, 96, 180][i], 5, 10, 'paper', 'basic', 1) + S.t(q, 252, K[i].ad, { a: 'middle', c: 'k b', renk: aktif ? 'ok' : undefined, lh: 16 });
          }
        });
        const durX = ki >= 0 ? poz[ki] - 22 : null;
        let x, y;
        if (dar) { x = 160; y = S.lerp(yol0[1], ki >= 0 ? durX + 4 : yol1[1] - 18, u); } else { y = 140; x = S.lerp(yol0[0], ki >= 0 ? durX : yol1[0] - 30, u); }
        s += S.daire(x, y, 8, { dolgu: 'crit', renk: 'paper', w: 2 });
        if (u >= 1 && ki >= 0) for (let a = 0; a < 8; a++) { const c = Math.cos(a * Math.PI / 4), z = Math.sin(a * Math.PI / 4); s += S.cizgi([ [x + 12 * c, y + 12 * z], [x + 19 * c, y + 19 * z] ], { renk: 'ok', w: 2.4 }); }
        const zarar = u >= 1 && ki < 0;
        s += cip(S, dar ? 160 : 548, dar ? 418 : 140, 'Patient harm', zarar ? 'crit' : 'crit-soft', 'crit');
        return s;
      },
      metin: (p) => (p.k === 'yok'
        ? 'When chance circumstances, wrong decisions and technical errors follow one another, the accident chain reaches the patient. [[K7 s. 2340]] Choose a defence layer.'
        : K.find((k) => k.id === p.k).m),
    });
  };

  /* 8) Hava yolu araçları (GPT Image) */
  VIZ.kl27b_cihaz = (el) => SEKIL.cizim(el, {
    baslik: 'Airway devices',
    giris: 'Touch a number or name: see the possible mechanism of injury. [[K7 s. 2342]]',
    gorunumler: [{ ad: 'Tube and laryngeal mask', resim: '../img/klinik/27b-cihaz.webp', en: 1024, boy: 512, noktalar: [
      { x: 478, y: 227, ad: 'Endotracheal tube', metin: 'Excessive movement of the tube placed in the trachea is among the possible mechanisms of tracheal injury. [[K7 s. 2342]] An apparently easy procedure does not rule out injury. [[K7 s. 2342]]' },
      { x: 844, y: 151, ad: 'Tracheal tube cuff', metin: 'Overinflation of the cuff can damage the trachea through pressure necrosis. [[K7 s. 2342]]' },
      { x: 948, y: 110, ad: 'Tube tip', metin: 'Endotracheal tubes placed with a stylet in particular carry a risk of airway injury. [[K7 s. 2342]]' },
      { x: 819, y: 405, ad: 'Laryngeal mask', metin: 'Laryngeal mask insertion is also among the everyday procedures that can injure the airway. [[K7 s. 2342]] Difficulty swallowing after the procedure may indicate either a self-limiting injury or a more serious one. [[K7 s. 2342]]' },
    ] }],
  });

  /* 9) Faringoözofageal perforasyon: aksiyel kesitte seyir */
  VIZ.kl27b_perforasyon = (el) => {
    const E = [
      { id: 'g', ad: 'Procedure', cip: [['Repeated attempts', 'crit'], ['Difficult intubation', 'warn'], ['Over 60 years', 'warn'], ['Female', 'warn']],
        m: 'Mediastinitis should be kept in mind after multiple failed airway attempts. [[K7 s. 2333]] The most favourable time to limit the damage is the period when early intervention is possible. [[K7 s. 2333]] Pharyngo-oesophageal perforation is associated with difficult intubation, age over 60 years and female sex. [[K7 s. 2342]]' },
      { id: 'i', ad: 'Initial symptom', cip: [['Sore throat', 'warn'], ['Neck pain', 'warn'], ['Cough', 'warn']],
        m: 'The initial symptoms of perforation may include a sore throat, neck pain or cough. [[K7 s. 2342]] The absence of obvious findings at the end of the procedure does not exclude symptoms appearing later. [[K7 s. 2342]]' },
      { id: 'k', ad: 'Delayed', cip: [['Fever', 'crit'], ['Dysphagia', 'crit'], ['Dyspnoea', 'crit'], ['Subcutaneous emphysema', 'crit'], ['Pneumothorax', 'crit'], ['Mediastinitis · abscess · pneumonia', 'crit']],
        m: 'Fever, difficulty swallowing and shortness of breath may follow the initial symptoms as mediastinitis, an abscess or pneumonia develops. [[K7 s. 2342]] Subcutaneous emphysema and pneumothorax may also appear later. [[K7 s. 2342]]' },
    ];
    return SEKIL.sahne(el, {
      baslik: 'Progression of perforation in a cross-section of the trachea and oesophagus', vb: [600, 320], vbDar: [360, 470], hareket: true, sure: 6,
      secenek: { id: 'e', ad: 'Stage', liste: E.map((e) => ({ d: e.id, ad: e.ad })) },
      ciz(S, t, p) {
        const ei = E.findIndex((e) => e.id === p.e), cx = S.dar ? 170 : 170, cy = S.dar ? 140 : 158;
        let s = EL(S, cx, cy + 6, 118, 112, 'clin-soft', 'line', 1.4, ';fill-opacity:.35');
        if (ei === 2) s += EL(S, cx - 12, cy + 26, 62 + 4 * Math.sin(t * 2), 46 + 3 * Math.sin(t * 2), 'crit-soft', 'crit', 1.4, ';stroke-dasharray:5 4;fill-opacity:.8');
        // Trakea: önde C biçimli kıkırdak, arkada membranöz duvar
        const ty = cy - 45;
        s += S.daire(cx, ty, 40, { dolgu: 'paper', renk: 'paper', w: 0 }) + P(S, dilim(cx, ty, 33, 42, 0.6, 1.4), 'basic-soft', 'basic', 2)
          + P(S, `M${cx - 22} ${ty + 30} Q${cx} ${ty + 24} ${cx + 22} ${ty + 30}`, 'none', 'muted', 3);
        // Özofagus: kas duvarı ve katlanmış mukoza
        const oy = cy + 18;
        s += EL(S, cx, oy, 38, 21, 'clin-soft', 'clin', 2.5) + EL(S, cx, oy, 24, 10, 'paper', 'clin', 1)
          + P(S, `M${cx - 20} ${oy} Q${cx - 10} ${oy - 6} ${cx - 2} ${oy} Q${cx + 8} ${oy + 6} ${cx + 18} ${oy}`, 'none', 'clin', 2);
        // Omurga gövdesi
        s += P(S, `M${cx - 38} ${cy + 60} Q${cx} ${cy + 50} ${cx + 38} ${cy + 60} Q${cx + 46} ${cy + 82} ${cx + 30} ${cy + 98} Q${cx} ${cy + 104} ${cx - 30} ${cy + 98} Q${cx - 46} ${cy + 82} ${cx - 38} ${cy + 60} Z`, 'chip', 'ink', 2.4);
        // Yırtık ve sızan hava
        const yx = cx - 30, yy = oy + 12;
        s += P(S, `M${yx + 6} ${yy - 6} L${yx} ${yy - 1} L${yx + 4} ${yy + 2} L${yx - 4} ${yy + 8}`, 'none', 'crit', 3);
        if (ei >= 1) {
          for (let k = 0; k < (ei === 2 ? 9 : 5); k++) {
            const a = (150 + k * 22) * Math.PI / 180, d = 10 + ((t * 14 + k * 11) % (ei === 2 ? 80 : 44));
            s += S.daire(yx + d * Math.cos(a), yy - d * Math.sin(a) * 0.8, 3.4, { dolgu: 'paper', renk: 'basic', w: 1.3 });
          }
        }
        s += etiket(S, cx + 30, ty - 20, cx + 66, ty - 44, 'Trachea') + etiket(S, cx + 34, oy, cx + 66, oy - 2, 'Oesophagus')
          + etiket(S, cx + 30, cy + 88, cx + 62, cy + 104, 'Spine') + etiket(S, yx - 2, yy + 6, yx - 34, yy + 40, 'Tear', { a: 'end', renk: 'crit', yrenk: 'crit' });
        if (ei === 2) s += S.t(cx - 80, cy - 40, 'Mediastinitis', { a: 'end', c: 'k b', renk: 'crit' });
        s += S.t(cx, cy - 112, 'anterior', { a: 'middle', c: 'k m' }) + S.t(cx, cy + 136, 'posterior', { a: 'middle', c: 'k m' });
        // Zaman çizgisi ve bulgular
        const x0 = S.dar ? 40 : 350, x1 = S.dar ? 320 : 570, ly = S.dar ? 300 : 40;
        s += S.cizgi([ [x0, ly], [x1, ly] ], { renk: 'line', w: 3 });
        E.forEach((e, i) => {
          const x = S.lerp(x0, x1, i / 2), on = i <= ei;
          s += S.daire(x, ly, i === ei ? 9 : 6, { dolgu: on ? (i === 2 ? 'crit' : 'warn') : 'paper', renk: i === 2 ? 'crit' : 'warn', w: 2 })
            + S.t(x, ly + 24, e.ad, { a: 'middle', c: i === ei ? 'k b' : 'k m' });
        });
        E[ei].cip.forEach(([ad, r], i) => {
          if (S.dar) s += cip(S, i % 2 ? 268 : 92, 352 + Math.floor(i / 2) * 34, ad.replace('Mediastinitis · abscess · pneumonia', 'Mediastinitis, abscess'), r + '-soft', r);
          else s += cip(S, 460, 102 + i * 32, ad, r + '-soft', r);
        });
        return s;
      },
      metin: (p) => E.find((e) => e.id === p.e).m,
    });
  };

  /* 10) Ulnar sinir: pronasyon ve supinasyonda dirsek kesiti (Şekil 54–6) */
  VIZ.kl27b_noropati = (el) => SEKIL.sahne(el, {
    baslik: 'The ulnar nerve in the cubital tunnel: pronation and supination', vb: [600, 300], vbDar: [360, 420], hareket: true, sure: 6,
    secenek: { id: 'q', ad: 'Forearm', liste: [{ d: 'pron', ad: 'Pronation' }, { d: 'sup', ad: 'Supination' }] },
    ciz(S, t, p) {
      const pron = p.q === 'pron', cx = S.dar ? 180 : 210, cy = S.dar ? 150 : 140;
      const aci = pron ? -45 : 135, rad = aci * Math.PI / 180, pu = 0.5 + 0.5 * Math.sin(t * 3);
      const rot = ([x, y]) => [cx + x * Math.cos(rad) - y * Math.sin(rad), cy + x * Math.sin(rad) + y * Math.cos(rad)];
      const tahtaY = cy + 80;
      let s = `<g transform="translate(${cx} ${cy}) rotate(${aci.toFixed(1)})">`
        + EL(S, 0, 0, 90, 80, 'clin-soft', 'clin', 2)
        + P(S, 'M-60 -40 C-30 -70 30 -70 62 -36 M-70 30 C-40 70 40 72 72 34', 'none', 'clin', 1, ';opacity:.45')
        + P(S, 'M-52 -18 C-52 -44 38 -50 50 -24 C58 -4 40 14 10 12 C-10 10 -20 18 -38 15 C-52 12 -52 -4 -52 -18 Z', 'chip', 'ink', 2.6)
        + P(S, 'M-48 -4 C-74 -10 -86 12 -70 24 C-62 30 -52 24 -44 12 Z', 'chip', 'ink', 2.6)
        + P(S, 'M-8 24 C-14 50 20 62 36 46 C46 32 30 18 12 20 C2 21 -4 21 -8 24 Z', 'chip', 'ink', 2.6)
        + P(S, 'M-36 -14 C-30 -34 24 -36 34 -20 C38 -8 24 2 6 2 C-14 2 -36 4 -36 -14 Z', 'paper', 'muted', 1, ';stroke-dasharray:2 3')
        + P(S, 'M-70 25 Q-58 62 -12 48', 'none', 'muted', 2.6) + '</g>';
      const [nx, ny] = rot([-36, 38]);
      const bas2 = pron;
      s += EL(S, nx, ny, bas2 ? 12 + 1.5 * pu : 9.5, bas2 ? 7 - 1.5 * pu : 9.5, 'warn', bas2 ? 'crit' : 'warn', 2) + S.daire(nx, ny, 2.2, { dolgu: 'paper', renk: 'paper', w: 0 });
      // Kol tahtası ve ped
      s += P(S, `M${cx - 150} ${tahtaY} H${cx + 150} V${tahtaY + 18} H${cx - 150} Z`, 'line', 'muted', 1.6)
        + P(S, `M${cx - 150} ${tahtaY - 4} H${cx + 150}`, 'none', 'accent', 4);
      s += S.t(cx + (S.dar ? 0 : 150), tahtaY + (S.dar ? 38 : 40), 'Arm board and pad', { a: S.dar ? 'middle' : 'end', c: 'k m' });
      if (bas2) for (const dx of [-16, 0, 16]) s += S.ok([ [nx + dx, tahtaY + 2], [nx + dx * 0.4, ny + 12 + 3 * pu] ], { renk: 'crit', w: 2.2 });
      // Etiketler: geniş ekranda poza göre sabit yerler, dar ekranda numara + lejant
      const Y = [
        { pt: [0, -26], ad: 'Humerus', pr: [-110, -72, 'end'], su: [110, 56] },
        { pt: [-64, 8], ad: 'Medial epicondyle', pr: [-118, 34, 'end'], su: [112, -84] },
        { pt: [14, 38], ad: 'Olecranon', pr: [118, 4], su: [-118, -14, 'end'] },
        { pt: [-36, 38], ad: 'Ulnar nerve', pr: [118, 56], su: [-60, -112, 'end'], renk: pron ? 'crit' : 'ok' },
      ];
      Y.forEach((e, i) => {
        const [x, y] = rot(e.pt);
        if (S.dar) {
          const [lx, ly] = rot(e.pt.map((v) => v * 1.0));
          s += S.daire(lx, ly, 10, { dolgu: 'paper', renk: e.renk || 'ink', w: 1.6 }) + S.t(lx, ly + 5, String(i + 1), { a: 'middle', c: 'k b', renk: e.renk });
          s += S.t(i % 2 ? 196 : 24, 372 + Math.floor(i / 2) * 26, `${i + 1} ${e.ad}`, { c: 'k b', renk: e.renk });
        } else {
          const q = pron ? e.pr : e.su;
          s += etiket(S, x, y, cx + q[0], cy + q[1], e.ad, { a: q[2], yrenk: e.renk });
        }
      });
      const kx = S.dar ? 180 : 490, ky = S.dar ? 300 : 70;
      s += cip(S, kx, ky, pron ? 'Tunnel faces the board' : 'Olecranon on the board', pron ? 'crit-soft' : 'ok-soft', pron ? 'crit' : 'ok')
        + cip(S, kx, ky + 34, pron ? 'Nerve under external pressure' : 'Nerve away from pressure', pron ? 'crit-soft' : 'ok-soft', pron ? 'crit' : 'ok');
      return s;
    },
    metin: (p) => (p.q === 'pron'
      ? 'With the forearm in pronation, the cubital tunnel faces the arm board and the ulnar nerve may be subjected to external pressure. [[K7 s. 2343]] Ulnar neuropathy has also been reported in many patients in whom additional padding of the elbow was documented. [[K7 s. 2343]]'
      : 'When the forearm is held in supination, this problem does not arise. [[K7 s. 2343]] In the drawing the section rotates and the tunnel moves away from the board (schematic).'),
  });

  /* 11) Basıya açık yapılar: fibula başı, kompartman, göz küresi */
  VIZ.kl27b_temas = (el) => {
    // Bacak aksiyel kesiti (ön yukarıda, dış sağda): tibia, fibula, dört kompartman ve septumlar
    function bacak(S, cx, cy, o = {}) {
      const T = (x, y) => `${S.f(cx + x)} ${S.f(cy + y)}`;
      const sis = o.sis || 0;
      let s = EL(S, cx, cy, 94, 80, 'warn-soft', 'clin', 2, ';fill-opacity:.55');
      const on = `M${T(-20, -64)} L${T(-2, -24)} L${T(36, 0)} L${T(46, -4)} L${T(72, -46)} Q${T(36, -84)} ${T(-18, -76)} Z`;
      const dis = `M${T(50, -4)} L${T(72, -46)} Q${T(102, -2)} ${T(78, 40)} L${T(54, 16)} Q${T(58, 6)} ${T(50, -4)} Z`;
      const derin = `M${T(-46, -22)} L${T(-2, -22)} L${T(36, 4)} L${T(40, 16)} Q${T(-20, 36)} ${T(-46, -22)} Z`;
      const yuz = `M${T(-50, -20)} Q${T(-20, 40)} ${T(40, 18)} L${T(54, 18)} L${T(78, 42)} Q${T(10, 102)} ${T(-62, 50)} Q${T(-92, 10)} ${T(-56, -36)} Z`;
      const kr = sis > 0.55 ? 'crit' : 'clin';
      s += P(S, dis, 'clin-soft', 'clin', 1.6) + P(S, derin, 'clin-soft', 'clin', 1.6) + P(S, yuz, 'clin-soft', 'clin', 1.6);
      const k = 1 + 0.13 * sis;
      s += `<g transform="translate(${S.f(cx + 30)} ${S.f(cy - 40)}) scale(${k.toFixed(3)}) translate(${S.f(-cx - 30)} ${S.f(-cy + 40)})">`
        + P(S, on, o.on ? kr + '-soft' : 'clin-soft', o.on ? kr : 'clin', o.on ? 2.2 : 1.6)
        + S.daire(cx + 14, cy - 16, Math.max(1.5, 5 - 3.2 * sis), { dolgu: 'crit', renk: 'crit', w: 1 }) + '</g>';
      // Kemikler: kortikal kenar + ilik
      s += P(S, `M${T(-22, -68)} Q${T(-12, -60)} ${T(0, -26)} Q${T(-22, -14)} ${T(-50, -24)} Q${T(-38, -52)} ${T(-22, -68)} Z`, 'chip', 'ink', 2.6)
        + P(S, `M${T(-22, -54)} Q${T(-14, -44)} ${T(-10, -30)} Q${T(-24, -24)} ${T(-38, -28)} Q${T(-32, -44)} ${T(-22, -54)} Z`, 'paper', 'muted', 1, ';stroke-dasharray:2 3')
        + S.daire(cx + 46, cy + 6, 11, { dolgu: 'chip', renk: 'ink', w: 2.4 }) + S.daire(cx + 46, cy + 6, 5, { dolgu: 'paper', renk: 'muted', w: 0.8 });
      s += S.cizgi([ [cx - 2, cy - 24], [cx + 36, cy + 1] ], { renk: 'ink', w: 1.4 });
      return s;
    }
    function fibula(S, t) {
      const cx = S.dar ? 165 : 200, cy = S.dar ? 150 : 148, pu = 0.5 + 0.5 * Math.sin(t * 3);
      let s = bacak(S, cx, cy);
      // Ortak peroneal sinir fibula boynunu dıştan, deri altında sarar
      s += P(S, `M${cx + 40} ${cy + 40} Q${cx + 70} ${cy + 34} ${cx + 74} ${cy + 8} Q${cx + 74} ${cy - 14} ${cx + 62} ${cy - 22}`, 'none', 'warn', 6)
        + P(S, `M${cx + 40} ${cy + 40} Q${cx + 70} ${cy + 34} ${cx + 74} ${cy + 8} Q${cx + 74} ${cy - 14} ${cx + 62} ${cy - 22}`, 'none', 'crit', 1.2, ';stroke-dasharray:3 3');
      const bx = cx + 92 - 3 * pu;
      s += P(S, `M${bx} ${cy - 34} h30 v84 h-30 Z`, 'line', 'muted', 1.6);
      for (const dy of [-16, 8, 32]) s += S.ok([ [bx + 4, cy + dy], [cx + 80, cy + dy * 0.7] ], { renk: 'crit', w: 2.2 });
      s += etiket(S, cx - 26, cy - 50, cx - 70, cy - 98, 'Tibia', { a: 'end' }) + etiket(S, cx + 46, cy + 6, cx - 4, cy + 112, 'Fibular head', { a: 'end' })
        + etiket(S, cx + 72, cy + 24, S.dar ? cx + 52 : cx + 150, cy + 106, ['Common peroneal', 'nerve'], { a: S.dar ? 'middle' : undefined, renk: 'crit', yrenk: 'crit', dy: S.dar ? 22 : 5 })
        + S.t(bx + 38, cy + 10, S.dar ? '' : 'Leg holder', { c: 'k b' });
      s += S.t(cx, cy - 92, 'anterior', { a: 'middle', c: 'k m' }) + S.t(cx + 100, cy - 92, 'lateral →', { a: 'middle', c: 'k m' });
      return s;
    }
    function komp(S, t) {
      const cx = S.dar ? 160 : 180, cy = S.dar ? 126 : 150, u = (Math.sin(t * 0.9 - 1.6) + 1) / 2;
      let s = bacak(S, cx, cy, { on: true, sis: u });
      s += etiket(S, cx + 34, cy - 44, cx + 70, cy - 98, 'Anterior', { yrenk: u > 0.55 ? 'crit' : undefined })
        + etiket(S, cx + 74, cy, cx + 112, cy - 30, 'Lateral') + etiket(S, cx + 4, cy + 6, cx - 70, cy + 104, 'Deep posterior', { a: 'end' })
        + etiket(S, cx + 30, cy + 56, cx + 76, cy + 104, 'Superficial posterior') + etiket(S, cx - 26, cy - 50, cx - 76, cy - 96, 'Tibia', { a: 'end' });
      // Basınç göstergesi (şematik)
      const gx = S.dar ? 110 : 390, gy = S.dar ? 270 : 56, gh = S.dar ? 76 : 150, gw = 26;
      const bar = (x, v, r, ad) => P(S, `M${x} ${gy} h${gw} v${gh} h${-gw} Z`, 'paper', 'line', 1.4) + P(S, `M${x} ${gy + gh * (1 - v)} h${gw} V${gy + gh} h${-gw} Z`, r + '-soft', r, 1.6)
        + S.t(x + gw / 2, gy + gh + 22, ad, { a: 'middle', c: 'k b', lh: 16 });
      s += bar(gx, 0.25 + 0.6 * u, 'crit', ['Compartment', 'pressure']) + bar(gx + 110, 0.8 - 0.6 * u, 'ok', ['Perfusion', 'pressure']);
      s += S.t(gx + 68, gy - 14, 'schematic', { a: 'middle', c: 'k m' });
      return s;
    }
    function goz(S, t) {
      const cx = S.dar ? 200 : 250, cy = S.dar ? 150 : 145, pu = (Math.sin(t * 1.4) + 1) / 2, sk = 1 - 0.07 * pu;
      let s = `<g transform="translate(${cx} ${cy}) scale(${sk.toFixed(3)} 1)">`
        + S.daire(0, 0, 72, { dolgu: 'paper', renk: 'ink', w: 2.6 })
        + P(S, dilim(0, 0, 64, 69, 0.08, 0.42), pu > 0.5 ? 'line' : 'crit-soft', pu > 0.5 ? 'muted' : 'crit', 1.4)
        + P(S, 'M-62 -34 Q-92 0 -62 34', 'basic-soft', 'basic', 2)
        + EL(S, -44, 0, 12, 24, 'basic-soft', 'basic', 1.6)
        + P(S, 'M-56 -30 L-52 -12 M-56 30 L-52 12', 'none', 'ink', 3) + '</g>';
      s += P(S, `M${cx + 66} ${cy - 10} L${cx + 140} ${cy - 16} L${cx + 140} ${cy + 16} L${cx + 66} ${cy + 10} Z`, 'warn-soft', 'warn', 1.6);
      const px = cx - 72 * sk - 28;
      s += P(S, `M${px - 30} ${cy - 70} Q${px + 6} ${cy - 66} ${px + 4} ${cy} Q${px + 6} ${cy + 66} ${px - 30} ${cy + 70} Z`, 'accent-soft', 'accent', 1.8);
      for (const dy of [-34, 0, 34]) s += S.ok([ [px - 18, cy + dy], [px + 8 + 6 * pu, cy + dy * 0.9] ], { renk: 'crit', w: 2.2 });
      s += etiket(S, cx + 40, cy - 52, cx + 96, cy - 92, 'Retina', { renk: 'crit', yrenk: 'crit' }) + etiket(S, cx + 110, cy, cx + (S.dar ? 120 : 150), cy + 46, ['Optic', 'nerve'], { a: S.dar ? 'middle' : undefined, dy: S.dar ? 20 : 5 })
        + etiket(S, cx - 44, cy + 10, cx - 6, cy + 100, 'Lens') + etiket(S, cx - 80, cy - 26, cx - 70, cy - 98, 'Cornea')
        + S.t(px - 14, cy + 96, S.dar ? 'Pressure' : 'Head support', { a: 'middle', c: 'k b', renk: 'accent' });
      return s;
    }
    const M = {
      fib: 'In lithotomy, continuous pressure on the upper lateral aspect of the fibula endangers the common peroneal nerve. [[K7 s. 2346]] In the lateral decubitus position as well, protect the superficial nerve around the fibula in the leg from continuous pressure. [[K7 s. 2346]]',
      komp: 'In lithotomy, assess both external pressure and perfusion pressure to prevent limb compartment syndrome. [[K7 s. 2346]] As compartment pressure rises, perfusion falls; the gauge is schematic.',
      goz: 'In a prone patient, taping the eyelids or lubricating the eye is a precaution against corneal abrasion. [[K7 s. 2346]] In the prone and sitting positions, external pressure on the eyeball can cause retinal ischaemia; check for pressure on the eye. [[K7 s. 2346]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Three structures vulnerable to pressure', vb: [600, 290], vbDar: [360, 400], hareket: true, sure: 7,
      secenek: { id: 'y', ad: 'Structure', liste: [{ d: 'fib', ad: 'Fibular head' }, { d: 'komp', ad: 'Compartment' }, { d: 'goz', ad: 'Eyeball' }] },
      ciz: (S, t, p) => (p.y === 'fib' ? fibula(S, t) : p.y === 'komp' ? komp(S, t) : goz(S, t)),
      metin: (p) => M[p.y],
    });
  };

  /* 12) Lateral dekübitusta göğüs rulosu (GPT Image) */
  VIZ.kl27b_pozisyon = (el) => SEKIL.cizim(el, {
    baslik: 'Chest support in the lateral decubitus position',
    giris: 'Touch a number or name: the position of the roll and the areas protected. [[K7 s. 2344]]',
    gorunumler: [{ ad: 'View from behind', resim: '../img/klinik/27b-pozisyon.webp', en: 1024, boy: 525, noktalar: [
      { x: 515, y: 407, ad: 'Chest roll', metin: 'The roll should lie caudal to the axilla, under the rib cage. [[K7 s. 2344]] Placing it directly in the axilla may compress the brachial plexus. [[K7 s. 2344]]' },
      { x: 313, y: 370, ad: 'Dependent shoulder', metin: 'The support is chosen large enough to relieve the pressure of the bed on the dependent shoulder. [[K7 s. 2344]] The final position is checked before the drapes are placed. [[K7 s. 2344]]' },
      { x: 235, y: 233, ad: 'Head and neck', metin: 'In most patients the head and neck should be kept neutral. [[K7 s. 2344]] Stretch and direct pressure at the neck, shoulder or axilla can put the brachial plexus at risk. [[K7 s. 2346]]' },
    ] }],
  });

  /* 13–14) Resimler: Dirsek pronasyon/supinasyon & Litotomi (Gemini) */
  VIZ.kl27b_dirsek = (el) => SEKIL.cizim(el, {
    baslik: 'The ulnar nerve in forearm pronation and supination on the arm board',
    giris: 'In forearm pronation the cubital tunnel is in direct contact with the pad; in supination the elbow rests on the olecranon and the nerve is away from pressure. [[K7 s. 2343]]',
    gorunumler: [
      {
        ad: 'Pronation · under pressure', resim: '../img/klinik/27b-dirsek-pron.webp', en: 1024, boy: 683,
        noktalar: [
          { x: 342, y: 312, ad: '1. Medial epicondyle', metin: 'The ulnar nerve passes behind the medial epicondyle in the cubital tunnel; the book\'s figure shows external compression of the nerve within the tunnel. [[K7 s. 2343]]' },
          { x: 291, y: 336, ad: '2. Ulnar nerve (cubital tunnel)', metin: 'In forearm pronation the tunnel turns towards the arm board and the nerve remains exposed to external pressure. [[K7 s. 2343]]' },
          { x: 376, y: 357, ad: '3. Olecranon', metin: 'Together with the medial epicondyle, the olecranon bounds the cubital tunnel; in pronation the tunnel faces the arm board. [[K7 s. 2343]]' },
          { x: 560, y: 445, ad: '4. Arm board pad', metin: 'Padding alone is not sufficient; ulnar neuropathy has also been seen in patients in whom additional padding of the elbow was documented. [[K7 s. 2343]]' },
          { x: 775, y: 385, ad: '5. Palm direction (pronation)', metin: 'With the palm facing down (pronation), the cubital tunnel faces the arm board and the ulnar nerve is exposed to external pressure. [[K7 s. 2343]]' }
        ]
      },
      {
        ad: 'Supination · away from pressure', resim: '../img/klinik/27b-dirsek-sup.webp', en: 1024, boy: 683, kirp: [144, 180, 748, 358],
        noktalar: [
          { x: 282, y: 372, ad: '1. Medial epicondyle', metin: 'In supination the cubital tunnel moves away from the arm board; the book states that this position prevents the problem. [[K7 s. 2343]]' },
          { x: 312, y: 343, ad: '2. Ulnar nerve (cubital tunnel)', metin: 'Supination helps prevent direct external pressure on the ulnar nerve in the cubital tunnel. [[K7 s. 2343]]' },
          { x: 354, y: 357, ad: '3. Olecranon', metin: 'In supination the elbow rests on the olecranon and the ulnar nerve stays away from external pressure (schematic). [[K7 s. 2343]]' },
          { x: 560, y: 438, ad: '4. Arm board pad', metin: 'With the arm on an arm board, abduction should not exceed 90°, and the forearm should be comfortably supported in supination. [[K7 s. 2343–2344]]' },
          { x: 732, y: 345, ad: '5. Palm direction (supination)', metin: 'The palm facing up is protective against ulnar neuropathy in the arm board position. [[K7 s. 2343]]' }
        ]
      }
    ]
  });

  VIZ.kl27b_litotomi = (el) => SEKIL.cizim(el, {
    baslik: 'Fibular head and common peroneal nerve in high lithotomy',
    giris: 'Prolonged contact with the leg-holder post or a hard edge can compress the common peroneal nerve at the fibular neck. [[K7 s. 2344]][[K7 s. 2346]]',
    gorunumler: [{
      ad: 'Side view · lithotomy', resim: '../img/klinik/27b-litotomi.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 374, y: 348, ad: '1. Fibular head', metin: 'The fibular head and neck on the proximal lateral aspect of the knee should be padded against external pressure. [[K7 s. 2344]][[K7 s. 2346]]' },
        { x: 422, y: 326, ad: '2. Common peroneal nerve', metin: 'The nerve winding superficially around the fibular neck is easily trapped between the bone and the leg-holder post; the risk increases with lithotomy longer than 2 hours. [[K7 s. 2344]]' },
        { x: 405, y: 535, ad: '3. Leg-holder post', metin: 'The final position is assessed before draping; there should be no continuous external pressure on the knee, ankle and heel. [[K7 s. 2344]]' },
        { x: 278, y: 282, ad: '4. Knee (no continuous pressure)', metin: 'Continuous external pressure on the knee, ankle and heel should be avoided. [[K7 s. 2344]]' },
        { x: 738, y: 372, ad: '5. Heel / ankle', metin: 'Continuous external pressure on the ankle and heel should be avoided, and these areas should be protected with additional padding if necessary. [[K7 s. 2344]]' },
        { x: 568, y: 386, ad: '6. Calf compartment', metin: 'In compartment syndrome, perfusion pressure must be maintained and external pressure relieved; the book mentions lithotomy in particular. [[K7 s. 2346]]' }
      ]
    }]
  });
})();
