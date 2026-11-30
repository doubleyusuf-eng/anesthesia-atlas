/* Farmakoloji 25b · K3 s. 393–398. Akışlar nitel gösterimdir. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const group = (x, y, svg) => `<g transform="translate(${x} ${y})">${svg}</g>`;
  const shape = (S, d, fill, stroke, width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label = (S, x, y, s, color = 'ink') => S.t(x, y, s, { a: 'middle', c: 'b', renk: color });
  const flow = (S, pts, t, color, n = 3) =>
    S.ok(pts, { renk: color }) + S.akis(pts, t, { renk: color, n, r: 3.7, hiz: 0.32 });
  const scene = (el, title, options, captions, draw) => SEKIL.sahne(el, {
    baslik: title, vb: [460, 245], vbDar: [360, 245], hareket: true,
    secenek: { id: 'mode', ad: title, liste: options.map((ad, i) => ({ ad, d: String(i) })) },
    ciz: (S, t, p) => group((S.w - 360) / 2, 0, draw(S, t, Number(p.mode))),
    metin: p => captions[Number(p.mode)],
  });

  function liverKidney(S) {
    return shape(S, 'M0 22 Q5 0 34 5 Q53 10 77 9 Q72 23 51 25 Q36 26 27 40 Q18 51 2 52 Q-3 39 0 22Z', 'clin-soft', 'clin')
      + shape(S, 'M37 8 Q35 21 28 32', 'none', 'clin', 1.4)
      + shape(S, 'M65 38 C85 32 91 56 78 70 C65 85 51 69 60 61 Q70 56 60 51 Q55 43 65 38Z', 'basic-soft', 'basic')
      + shape(S, 'M65 56 Q77 57 74 78 L74 87', 'none', 'basic');
  }
  VIZ.a25b_biguanid = el => scene(el, 'Laktat üretimi ve klirensi', ['Fizyolojik denge', 'Metformin etkisi'], [
    'Glikolizde oluşan pirüvat laktatla dengededir. Karaciğer ve böbrek laktatı glukoneogenezde kullanabilir. [[K3 s. 393–394]]',
    'Metformin periferik glukoz kullanımını artırır. Laktat üretimi artarken hepatik ve renal glukoneogenezin baskılanması klirensi azaltır. [[K3 s. 393–394]]',
  ], (S, t, drug) => {
    const count = drug ? 7 : 3;
    return shape(S, 'M12 71 C23 55 91 54 112 72 Q124 98 110 128 C90 147 25 144 13 129 Q2 106 12 71Z', 'basic-soft', 'basic')
      + shape(S, 'M20 118 Q36 105 56 116 T102 118 M20 124 Q36 111 56 122 T102 124', 'none', 'basic', 1)
      + label(S, 62, 28, 'Glukoz') + flow(S, [ [61, 36], [61, 76] ], t, 'basic', drug ? 4 : 2)
      + label(S, 62, 99, 'Pirüvat') + label(S, 64, 165, 'Periferik doku')
      + flow(S, [ [113, 96], [166, 96] ], t, 'basic', count)
      + shape(S, 'M145 116 Q191 107 234 115 L234 140 Q188 132 145 141Z', 'clin-soft', 'clin')
      + S.akis([ [148, 129], [230, 127] ], t, { n: count, renk: 'clin', hiz: 0.22 })
      + S.ok([ [168, 99], [180, 113] ], { renk: 'basic' })
      + label(S, 188, 165, 'Laktat') + flow(S, [ [235, 126], [264, 110] ], t, 'clin', drug ? 1 : 3)
      + group(268, 59, liverKidney(S)) + label(S, 300, 176, ['Karaciğer', 've böbrek'])
      + label(S, 180, 227, drug ? 'Üretim ↑   ·   Klirens ↓' : 'Üretim ve klirens dengede', drug ? 'clin' : 'basic');
  });

  // Hücre zarı kesiti. Kanal boşluklarında lipit çizilmez.
  function membrane(S, gaps = []) {
    let svg = shape(S, 'M9 139 Q179 136 351 139 L351 212 Q180 228 9 212Z', 'basic-soft', 'none');
    for (let x = 12; x < 350; x += 8) {
      if (gaps.some(center => Math.abs(x - center) < 16)) continue;
      svg += shape(S, `M${x} 133 l-2 7 3 5 m-1 5 2-4 -2-4`, 'none', 'basic', 1.3)
        + S.daire(x, 131, 2.7, { dolgu: 'basic-soft', renk: 'basic', w: 1 })
        + S.daire(x, 152, 2.7, { dolgu: 'basic-soft', renk: 'basic', w: 1 });
    }
    return svg;
  }
  function receptor(S, x, y, color = 'clin') {
    return group(x, y, shape(S, 'M-18 -21 Q-9 -25 -7 -15 Q0 -2 7 -15 Q11 -25 18 -21 Q21 -10 10 1 L7 22 Q3 28 -2 21 L-6 4 Q-20 -3 -18 -21Z', color + '-soft', color));
  }
  function peptide(S, x, y, color) {
    return group(x, y, shape(S, 'M-8 -2 Q-9 -7 -5 -7 L0 -3 Q6 -6 8 -2 Q10 2 5 4 L1 8 Q-2 10 -5 5Z', color + '-soft', color));
  }
  VIZ.a25b_inkretin = el => scene(el, 'İnkretin sinyalinin iki hedefi', ['GLP-1', 'Agonist', 'Gliptin'], [
    'Endojen GLP-1 β-hücresinde insülin salgısını artırır. DPP-4 hormonu hızla inaktive eder. [[K3 s. 394–395]]',
    'Agonist β-hücresindeki GLP-1 reseptörünü uyarır. Etkisi endojen GLP-1’den daha uzun sürer. [[K3 s. 395]]',
    'Gliptin DPP-4’ü inhibe eder. Endojen GLP-1 daha uzun süre etkili kalır. [[K3 s. 395]]',
  ], (S, t, mode) => {
    const inhibited = mode === 2, agonist = mode === 1;
    const u = (t * 0.32) % 1;
    const color = agonist ? 'clin' : 'basic';
    return membrane(S, [257]) + receptor(S, 257, 135)
      + group(84, 75, shape(S, 'M-25 -12 Q-18 -32 0 -25 Q8 -24 9 -15 L-2 -4 L12 1 Q25 -10 30 5 Q34 23 13 27 Q-7 36 -21 20 Q-34 6 -25 -12Z', 'warn-soft', 'warn'))
      + (inhibited ? peptide(S, 89, 70, 'clin') : '')
      + label(S, 83, 30, inhibited ? 'DPP-4 inhibe' : 'DPP-4', 'warn')
      + (inhibited || agonist ? '' : flow(S, [ [161, 53], [104, 69] ], t, 'basic', 2))
      + label(S, 197, 29, agonist ? 'Agonist' : 'GLP-1', color)
      + S.ok([ [178, 53], [222, 70], [254, 110] ], { renk: color })
      + peptide(S, 178 + u * 76, 51 + u * 57, color)
      + label(S, 261, 179, 'GLP-1 reseptörü') + label(S, 83, 194, 'β-hücresi')
      + label(S, 253, 213, 'İnsülin salgısı ↑', 'basic');
  });

  function channel(S, x, closed) {
    const span = closed ? 4 : 11;
    const half = shape(S, 'M-10 -23 Q-18 -20 -13 -8 L-10 15 Q-10 24 -3 22 Q3 21 1 11 L-1 0 Q1 -8 1 -15 Q2 -23 -10 -23Z', 'clin-soft', 'clin');
    return group(x, 142, group(-span, 0, half) + `<g transform="translate(${span} 0) scale(-1 1)">${half}</g>`
      + (closed ? shape(S, 'M-7 -6 Q0 -12 8 -5 L5 1 -6 2Z', 'clin', 'clin') : ''));
  }
  function granule(S, x, y) {
    return group(x, y, S.daire(0, 0, 10, { dolgu: 'paper', renk: 'basic' })
      + shape(S, 'M-4 -2 L0 -5 5 -1 3 4 -2 5Z', 'basic', 'basic'));
  }
  function secretion(S, t, x) {
    const u = (t * 0.35) % 1;
    return granule(S, x - 22, 188) + granule(S, x, 179 - u * 29)
      + shape(S, `M${x - 11} 131 q2 18 11 18 t11 -18`, 'paper', 'basic')
      + flow(S, [ [x, 137], [x + 1, 105], [x + 15, 79] ], t, 'basic');
  }
  VIZ.a25b_meg_sglt2 = el => scene(el, 'Kanal kapanması ve taşıyıcı inhibisyonu', ['Meglitinid', 'SGLT-2 inhibitörü'], [
    'Meglitinid ATP’ye bağımlı K⁺ kanalını kapatır. Ca²⁺ kanalı açılır ve hücreye giren Ca²⁺ insülin salgısını tetikler. [[K3 s. 395]]',
    'SGLT-2 inhibisyonu proksimal tübülde glukoz geri emilimini azaltır. Daha fazla glukoz tübül sıvısında kalır. [[K3 s. 396]]',
  ], (S, t, renal) => {
    if (!renal) return membrane(S, [62, 174, 288]) + channel(S, 62, true) + channel(S, 174, false)
      + label(S, 64, 52, ['ATP’ye bağımlı', 'K⁺ kanalı']) + label(S, 172, 70, 'Ca²⁺')
      + flow(S, [ [173, 82], [174, 134], [174, 183] ], t, 'clin', 4)
      + label(S, 285, 62, 'İnsülin') + secretion(S, t, 288)
      + label(S, 61, 189, 'Kapalı', 'clin') + label(S, 176, 216, 'β-hücresi');
    let brush = '';
    for (let x = 16; x < 347; x += 10) {
      if (Math.abs(x - 166) > 26) brush += shape(S, `M${x} 130 q-2 -11 0 -23 q3 -5 5 0 l1 23`, 'basic-soft', 'basic', 1.3);
    }
    const carrier = group(166, 139,
      shape(S, 'M-21 -15 Q-27 -30 -13 -26 Q-5 -23 -6 -12 Q-7 -6 0 -4 Q10 -1 11 9 Q12 23 0 22 Q-16 22 -18 11Z', 'clin-soft', 'clin')
      + shape(S, 'M4 -25 Q18 -33 23 -19 Q28 -8 21 3 Q18 12 22 18 Q14 25 10 15 Q7 8 13 0 Q18 -8 7 -12 Q-2 -14 4 -25Z', 'clin-soft', 'clin')
      + peptide(S, 0, -16, 'warn'));
    return membrane(S, [166]) + brush + carrier
      + label(S, 95, 30, 'Tübül lümeni') + label(S, 254, 32, 'Glukoz')
      + flow(S, [ [26, 67], [127, 67], [217, 76], [329, 65] ], t, 'basic', 8)
      + label(S, 60, 178, 'Epitel') + label(S, 203, 181, 'SGLT-2 inhibe', 'clin')
      + label(S, 180, 219, 'Glukoz geri emilimi ↓');
  });

  VIZ.a25b_su_tzd = el => scene(el, 'Salgı ve insülin duyarlılığı', ['Sülfonilüre', 'Pioglitazon'], [
    'Sülfonilüre işlevsel β-hücrelerinden insülin salınmasını sağlar. [[K3 s. 396]]',
    'Pioglitazon çekirdekte PPARγ’yı aktive eder. Glukoz ve lipit metabolizmasında görevli genlerin düzenlenmesi insülin duyarlılığını artırır. Tam etki haftalar alabilir. [[K3 s. 397]]',
  ], (S, t, nuclear) => {
    if (!nuclear) return membrane(S, [200]) + secretion(S, t, 200)
      + granule(S, 150, 177) + granule(S, 244, 192)
      + label(S, 201, 56, 'İnsülin salınımı ↑', 'basic')
      + label(S, 71, 186, 'β-hücresi') + label(S, 202, 232, 'İnsülin granülleri');
    const u = (t * 0.32) % 1;
    let dna = '';
    for (let x = 142; x < 276; x += 6) {
      const y = 10 * Math.sin((x - 142) * Math.PI / 36);
      dna += S.cizgi([ [x, 153 - y], [x, 153 + y] ], { renk: 'basic', w: 1.4 });
    }
    return shape(S, 'M50 127 C48 73 105 53 169 55 C244 49 310 63 315 124 C322 182 256 201 185 197 C103 202 52 179 50 127Z', 'basic-soft', 'basic')
      + shape(S, 'M56 128 C52 80 112 59 169 60 C243 55 303 68 309 125', 'none', 'basic', 1)
      + label(S, 105, 119, 'Çekirdek') + dna
      + shape(S, 'M142 153 q18 -20 36 0 t36 0 t36 0 t28 6 M142 153 q18 20 36 0 t36 0 t36 0 t28 -6', 'none', 'basic')
      + receptor(S, 217, 125) + label(S, 270, 112, 'PPARγ')
      + label(S, 175, 27, 'Pioglitazon', 'clin')
      + S.ok([ [183, 37], [215, 101] ], { renk: 'clin' }) + peptide(S, 183 + u * 32, 38 + u * 62, 'clin')
      + label(S, 202, 179, 'DNA') + label(S, 182, 228, 'İnsülin duyarlılığı ↑', 'basic');
  });

  function decision(S, longer) {
    const mid = S.w / 2, left = mid / 2, right = S.w - left;
    const branch = (x, active, answer, action) => {
      const color = active ? 'clin' : 'muted';
      const start = mid + (x < mid ? -81 : 81);
      return S.ok([ [start, 54], [x, 54], [x, 117] ], { renk: color, w: active ? 3 : 1.5 })
        + label(S, x + (x < mid ? 26 : -25), 95, answer, color)
        + S.kutu(x - 70, 119, 140, 55, { yazi: action, renk: color, dolgu: active ? 'clin-soft' : 'paper', yc: 'k b' });
    };
    return shape(S, `M${mid} 7 l82 47 -82 47 -82 -47Z`, 'basic-soft', 'basic')
      + label(S, mid, 50, ['Birden fazla', 'öğün mü?'])
      + branch(left, !longer, 'Hayır', ['Çoğunlukla', 'VRIII gerekmez'])
      + branch(right, longer, 'Evet', ['Çoğunlukla', 'VRIII gerekir']);
  }
  VIZ.a25b_periop = el => SEKIL.adim(el, {
    baslik: 'Atlanan öğün sayısına göre VRIII gereksinimi', vb: [460, 188], vbDar: [360, 188], oto: false,
    adimlar: [
      { ad: 'Bir öğün', ciz: S => decision(S, false), metin: 'K3’te tek öğün atlandığında VRIII çoğu kez gerekmez. Uzun etkili insülin bir gün önce %20 azaltılabilir. [[K3 s. 397]]' },
      { ad: 'Birden fazla öğün', ciz: S => decision(S, true), metin: 'K3’e göre çoğu hastada VRIII gerekir. VRIII endikeyse hastanın kullandığı uzun etkili insülin %20 azaltılarak infüzyonla birlikte sürdürülür. [[K3 s. 397]]' },
    ],
  });
})();
