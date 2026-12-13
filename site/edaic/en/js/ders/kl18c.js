(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const yol = (S, d, dolgu, cizgi, w = 1.8, ekstra = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ekstra}"/>`;
  const karar = (S, cx, cy, hw, hh, yazi, acik) =>
    yol(S, `M${cx - hw} ${cy}L${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}Z`, acik ? 'accent-soft' : 'paper', acik ? 'accent' : 'muted', acik ? 2.4 : 1.6)
    + S.t(cx, cy + 5 - ((yazi.length - 1) * 16) / 2, yazi, { a: 'middle', c: 'b k', lh: 16 });
  const eylem = (S, x, y, w, h, yazi, ren, acik, lh = 16) =>
    S.kutu(x, y, w, h, { yazi, yc: 'k', lh, renk: acik ? ren : 'line', dolgu: acik ? ren + '-soft' : 'paper', w: acik ? 2.2 : 1.4 });
  const dal = (S, pts, acik, ren = 'accent') => S.ok(pts, { renk: acik ? ren : 'muted', w: acik ? 3 : 1.4, soluk: !acik });
  const bebek = (S, x, y, col) =>
    S.daire(x, y, 12, { dolgu: 'warn-soft', renk: col, w: 2.4 })
    + `<circle cx="${S.f(x - 4)}" cy="${S.f(y - 2)}" r="1.7" style="fill:${S.renk('ink')}"/><circle cx="${S.f(x + 4)}" cy="${S.f(y - 2)}" r="1.7" style="fill:${S.renk('ink')}"/>`
    + `<path d="M${S.f(x - 5)} ${S.f(y + 4)}Q${S.f(x)} ${S.f(y + 8)} ${S.f(x + 5)} ${S.f(y + 4)}" style="fill:none;stroke:${S.renk('ink')};stroke-width:1.4;stroke-linecap:round"/>`;

  /* ---------- 1) Doğum zaman eşikleri: iki zaman çizelgesi ---------- */
  function serit(S, o) {
    const X = (v) => o.x0 + ((o.x1 - o.x0) * v) / o.max;
    const e = X(o.esik), R = S.renk, v = Math.min(o.deger * o.u, o.max);
    const zon = v <= o.esik ? 'ok' : o.sag;
    let s = `<defs><clipPath id="${o.id}"><rect x="${o.x0}" y="${o.y}" width="${o.x1 - o.x0}" height="${o.h}" rx="9"/></clipPath></defs>`;
    s += `<g style="opacity:${o.soluk ? 0.3 : 1}"><g clip-path="url(#${o.id})">`
      + `<rect x="${o.x0}" y="${o.y}" width="${S.f(e - o.x0)}" height="${o.h}" style="fill:${R('ok-soft')}"/>`
      + `<rect x="${S.f(e)}" y="${o.y}" width="${S.f(o.x1 - e)}" height="${o.h}" style="fill:${R(o.sag + '-soft')}"/></g>`
      + `<rect x="${o.x0}" y="${o.y}" width="${o.x1 - o.x0}" height="${o.h}" rx="9" style="fill:none;stroke:${R('muted')};stroke-width:1.4"/>`;
    s += `<line x1="${S.f(e)}" x2="${S.f(e)}" y1="${o.y - 6}" y2="${o.y + o.h + 6}" style="stroke:${R(o.sag)};stroke-width:2.4;stroke-dasharray:5 3"/>`;
    o.adimlar.forEach((a) => {
      const bold = a === o.esik;
      s += `<line x1="${S.f(X(a))}" x2="${S.f(X(a))}" y1="${o.y + o.h}" y2="${o.y + o.h + 5}" style="stroke:${R('muted')};stroke-width:1.2"/>`
        + S.t(X(a), o.y + o.h + 20, String(a), { a: 'middle', c: bold ? 'b k' : 'k m', renk: bold ? o.sag : undefined });
    });
    s += S.t(o.x1, o.y + o.h + 36, 'minute', { a: 'end', c: 'k m' });
    s += S.cizgi([[X(0) + 4, o.y + o.h / 2], [X(v), o.y + o.h / 2]], { renk: zon, w: 4 });
    s += bebek(S, X(v), o.y + o.h / 2, zon);
    s += S.t(X(v), o.y - 12, S.f(o.deger * Math.min(o.u, 1)) + ' min', { a: 'middle', c: 'b k', renk: zon });
    return s + '</g>';
  }

  VIZ.kl18c_secim = (el) => SEKIL.sahne(el, {
    baslik: 'Delivery time thresholds: induction-to-delivery and uterine incision-to-delivery',
    vb: [640, 316],
    vbDar: [360, 440],
    hareket: true,
    secenek: {
      id: 'teknik',
      ad: 'Anaesthesia',
      liste: [
        { d: 'ga', ad: 'General anaesthesia' },
        { d: 'rej', ad: 'Regional (spinal / epidural)' }
      ]
    },
    param: [
      { id: 'ind', ad: 'Induction → delivery', min: 2, max: 20, adim: 1, deger: 8, birim: 'min' },
      { id: 'ins', ad: 'Uterine incision → delivery', min: 0.5, max: 8, adim: 0.5, deger: 2, birim: 'min' }
    ],
    ciz: (S, t, p) => {
      const d = S.dar, ga = p.teknik === 'ga';
      const u = Math.min(1, (t % 7) / 4.5);
      const x0 = d ? 18 : 24, x1 = d ? 342 : 616;
      const A = { S, id: 'kl18c-kA', x0, x1, h: 30, max: 20, esik: 10, adimlar: [0, 5, 10, 15, 20], sag: 'warn', deger: p.ind, u, soluk: !ga };
      const B = { S, id: 'kl18c-kB', x0, x1, h: 30, max: 8, esik: 3, adimlar: [0, 1, 2, 3, 4, 5, 6, 7, 8], sag: 'crit', deger: p.ins, u };
      const aOk = p.ind <= 10, bOk = p.ins <= 3;
      const ya = d ? 62 : 66, yb = d ? 196 : 176;
      let s = S.t(x0, ya - 32, 'Induction → delivery' + (ga ? '' : ' (general anaesthesia only)'), { c: 'b' })
        + serit(S, { ...A, y: ya })
        + S.t(x0, yb - 32, 'Uterine incision → delivery (any technique)', { c: 'b' })
        + serit(S, { ...B, y: yb });
      const av = !ga ? ['Not applicable to regional anaesthesia', '(threshold applies to GA induction)'] : aOk ? ['≤10 min: drug-induced fetal depression', 'is usually clinically insignificant'] : ['>10 min: clinical insignificance', 'cannot be assumed'];
      const bv = bOk ? ['≤3 min: within threshold', 'Apgar scores and pH preserved'] : ['>3 min: Apgar scores', 'and pH are lower'];
      if (d) {
        s += S.kutu(14, 290, 332, 62, { yazi: av, yc: 'k b', renk: !ga ? 'line' : aOk ? 'ok' : 'warn', dolgu: !ga ? 'paper' : aOk ? 'ok-soft' : 'warn-soft', soluk: !ga })
          + S.kutu(14, 364, 332, 62, { yazi: bv, yc: 'k b', renk: bOk ? 'ok' : 'crit', dolgu: bOk ? 'ok-soft' : 'crit-soft' });
      } else {
        s += S.kutu(24, 244, 290, 58, { yazi: av, yc: 'k b', renk: !ga ? 'line' : aOk ? 'ok' : 'warn', dolgu: !ga ? 'paper' : aOk ? 'ok-soft' : 'warn-soft', soluk: !ga })
          + S.kutu(326, 244, 290, 58, { yazi: bv, yc: 'k b', renk: bOk ? 'ok' : 'crit', dolgu: bOk ? 'ok-soft' : 'crit-soft' });
      }
      return s;
    },
    metin: (p) => {
      const rej = p.teknik === 'rej'
        ? 'Regional anaesthesia reduces fetal exposure to depressant drugs [[K7 s. 1625]]; the induction threshold is meaningful only for general anaesthesia. '
        : 'With general anaesthesia, if delivery occurs within <code>10 min</code> of induction, drug-related neonatal depression is generally clinically insignificant [[K7 s. 1626]]. ';
      return rej + 'Regardless of the type of anaesthesia, infants delivered more than <code>3 min</code> after uterine incision have lower Apgar scores and pH [[K7 s. 1626]].';
    }
  });

  VIZ.kl18c_lud = (el) => SEKIL.cizim(el, {
    baslik: 'Left uterine displacement (LUD) and aortocaval decompression in caesarean delivery',
    giris: 'Tap the numbered points to examine how a wedge under the right hip shifts the uterus to the left and relieves vascular compression [[K7 s. 1626, 1633]].',
    gorunumler: [
      {
        ad: 'Axial L3–L4 section',
        resim: '../img/klinik/18c-lud.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 180, y: 560, ad: 'Wedge under right hip', metin: 'A wedge placed under the patient\'s right hip tilts the trunk to the left and provides left uterine displacement (LUD) [[K7 s. 1626, 1633]].' },
          { x: 429, y: 443, ad: 'Inferior vena cava (decompressed)', metin: 'In the supine pregnant woman the uterus is displaced to the left; a right hip wedge achieves this [[K7 s. 1626, 1633]]. The physiology of caval compression is covered in the lesson on maternal physiology in pregnancy (schematic).' },
          { x: 649, y: 511, ad: 'Abdominal aorta', metin: 'The aorta lies in front of and slightly to the left of the vertebral column (schematic section); the uterus is displaced to the left to reduce aortocaval compression [[K7 s. 1626, 1633]].' },
          { x: 610, y: 300, ad: 'Gravid uterus displaced to the left', metin: 'After spinal injection the patient lies supine with the uterus displaced to the left and 40%–50% supplemental oxygen should be given [[K7 s. 1626]].' },
          { x: 520, y: 471, ad: 'Lumbar vertebral body', metin: 'The great vessels lie in front of the lumbar vertebral body; with the wedge the pelvis is raised on the right (schematic section) [[K7 s. 1633]].' },
          { x: 830, y: 675, ad: 'Operating table level', metin: 'In regional anaesthesia a slight Trendelenburg position may help to reach the T4 sensory level; excessive Trendelenburg may impair gas exchange [[K7 s. 1626]].' }
        ]
      }
    ]
  });

  VIZ.kl18c_hava_res = (el) => SEKIL.cizim(el, {
    baslik: 'Flat supine and ramped positions in the obese pregnant woman',
    giris: 'Compare the chin-neck relationship in the upper panel with the position produced when the shoulders are supported in the lower panel [[K7 s. 1629–1630]].',
    gorunumler: [{
      ad: 'Side view', resim: '../img/klinik/18c-rampa.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 88, y: 105, ad: 'Head · flat', metin: 'Flat supine positioning may restrict head extension [[K7 s. 1630]].' },
        { x: 149, y: 196, ad: 'Atlanto-occipital region · flat', metin: 'Extension may remain limited at this joint at the base of the skull [[K7 s. 1629–1630]].' },
        { x: 256, y: 312, ad: 'Flat table under the shoulders', metin: 'In the upper panel there is no additional support raising the shoulders [[K7 s. 1630]].' },
        { x: 214, y: 177, ad: 'Neck · flat', metin: 'A short neck is one of the findings that predict difficult intubation [[K7 s. 1629]].' },
        { x: 661, y: 103, ad: 'Gravid abdomen · flat', metin: 'The abdominal contour can be seen in both positions. The variable being compared is the position of the head and neck [[K7 s. 1629–1630]].' },
        { x: 89, y: 471, ad: 'Head · ramped', metin: 'When the shoulders are elevated, the head extends more easily [[K7 s. 1630]].' },
        { x: 150, y: 561, ad: 'Atlanto-occipital region · ramped', metin: 'The raised chin shows extension at the base of the skull [[K7 s. 1630]].' },
        { x: 162, y: 672, ad: 'Support under the shoulders', metin: 'A folded sheet elevates the shoulders [[K7 s. 1630]].' },
        { x: 218, y: 551, ad: 'Neck · ramped', metin: 'The head is extended while the cervical spine is in slight flexion [[K7 s. 1629–1630]].' },
        { x: 661, y: 518, ad: 'Gravid abdomen · ramped', metin: 'There is no support at abdominal level. The ramp elevates the upper trunk [[K7 s. 1630]].' }
      ]
    }]
  });

  VIZ.kl18c_alg_res = (el) => SEKIL.cizim(el, {
    baslik: 'Obstetric difficult airway trolley',
    giris: 'Examine the equipment kept ready for a difficult airway [[K7 s. 1629–1631]].',
    gorunumler: [{
      ad: 'Equipment on the trolley', resim: '../img/klinik/18c-havayolu-arabasi.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 277, y: 91, ad: 'Video laryngoscope', metin: 'A laryngoscope with a screen is kept ready for difficult intubation [[K7 s. 1629–1630]].' },
        { x: 478, y: 145, ad: 'Short-handled laryngoscope', metin: 'Large breasts may restrict movement of a long handle. A short handle and different blades are kept ready [[K7 s. 1629]].' },
        { x: 258, y: 254, ad: '6 mm tube with stylet', metin: 'At least one spare 6 mm endotracheal tube is prepared with a stylet in place [[K7 s. 1629]].' },
        { x: 484, y: 260, ad: 'Magill forceps', metin: 'Helps to guide the tube during nasal intubation [[K7 s. 1629]].' },
        { x: 603, y: 278, ad: 'Laryngeal mask airway (LMA)', metin: 'Can be used for ventilation in failed intubation [[K7 s. 1631]].' },
        { x: 741, y: 285, ad: 'Intubating LMA', metin: 'This laryngeal mask is designed for intubation [[K7 s. 1629]].' },
        { x: 186, y: 351, ad: 'Fibreoptic bronchoscope', metin: 'When a difficult airway is anticipated, awake fibreoptic intubation may be considered [[K7 s. 1630]].' },
        { x: 460, y: 341, ad: 'Transtracheal jet ventilation set', metin: 'Difficult airway equipment should allow transtracheal jet ventilation [[K7 s. 1630]].' },
        { x: 669, y: 367, ad: 'Oesophageal-tracheal Combitube', metin: 'An airway device that can be kept immediately accessible when needed [[K7 s. 1629–1630]].' },
        { x: 630, y: 469, ad: 'Cricothyrotomy set', metin: 'When ventilation cannot be achieved, a surgical airway may be needed [[K7 s. 1631]].' }
      ]
    }]
  });

  /* ---------- 3) Rampa (omuz yükseltme) pozisyonu: yandan görünüm ---------- */
  VIZ.kl18c_hava = (el) => SEKIL.sahne(el, {
    baslik: 'Ramped (shoulder-elevated) position in the obese pregnant woman',
    vb: [640, 270],
    vbDar: [360, 330],
    param: [{ id: 'e', ad: 'Shoulder elevation', min: 0, max: 100, adim: 5, deger: 0, birim: '%' }],
    ciz: (S, t, p) => {
      const d = S.dar, e = p.e / 100, h = 38 * e, ang = 26 * e, f = S.f;
      const cilt = 'warn-soft';
      const govde = [
        // masa
        S.kutu(30, 214, 590, 16, { dolgu: 'chip', renk: 'muted', r: 4 }),
        // omuz altı destek (rampa)
        h > 0.5 ? yol(S, `M204 214L204 ${f(214 - h)}L338 ${f(214 - h)}L374 214Z`, 'basic-soft', 'basic', 2) : '',
        // boyun
        `<path d="M150 184L228 ${f(178 - h)}" style="fill:none;stroke:${S.renk('muted')};stroke-width:33;stroke-linecap:round"/>`,
        `<path d="M150 184L228 ${f(178 - h)}" style="fill:none;stroke:${S.renk(cilt)};stroke-width:29;stroke-linecap:round"/>`,
        // gövde
        yol(S, `M214 ${f(214 - h)}L214 ${f(178 - h)}C214 ${f(160 - h)} 244 ${f(152 - h)} 282 ${f(150 - h * 0.9)}C340 ${f(148 - h * 0.6)} 384 138 440 134C500 132 540 146 580 160C602 168 618 172 626 178L626 214L384 214C364 214 354 ${f(214 - h)} 338 ${f(214 - h)}Z`, 'clin-soft', 'clin', 2),
        // başın başlangıç (düz) konumu, soluk
        e > 0.05 ? `<circle cx="118" cy="176" r="33" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.2;stroke-dasharray:4 4;opacity:.7"/>` : '',
        // baş (atlanto-oksipital eklem etrafında dönüyor)
        `<g transform="rotate(${f(-ang)} 150 184)">`
          + yol(S, 'M108 146Q118 124 128 146Z', cilt, 'muted', 1.6)
          + S.daire(118, 176, 33, { dolgu: cilt, renk: 'muted', w: 1.8 })
          + yol(S, 'M138 192C146 202 160 200 162 188C163 180 154 176 146 180Z', cilt, 'muted', 1.6)
          + `<circle cx="104" cy="170" r="2.4" style="fill:${S.renk('ink')}"/>`
          + `</g>`,
        // atlanto-oksipital eklem işareti
        `<circle cx="150" cy="184" r="6" style="fill:${S.renk('accent')};stroke:${S.renk('paper')};stroke-width:2"/>`
      ].join('');
      const durum = e < 0.2 ? { y: 'A · Flat supine', d: 'crit-soft', r: 'crit' } : e >= 0.6 ? { y: 'B · Ramped', d: 'ok-soft', r: 'ok' } : { y: 'Intermediate position', d: 'warn-soft', r: 'warn' };
      const bar = (x, y, w, ad, v, col) =>
        S.t(x, y, ad, { c: 'k b' })
        + `<rect x="${x}" y="${y + 6}" width="${w}" height="10" rx="5" style="fill:${S.renk('paper')};stroke:${S.renk('muted')};stroke-width:1.2"/>`
        + (v > 0.02 ? `<rect x="${x}" y="${y + 6}" width="${f(w * v)}" height="10" rx="5" style="fill:${S.renk(col)}"/>` : '');
      const ext = e >= 0.6 ? 'ok' : 'clin';
      if (d) {
        return `<g transform="translate(0,14) scale(0.5625)">${govde}</g>`
          + S.rozet(180, 172, durum.y, { dolgu: durum.d, renk: durum.r })
          + bar(24, 206, 312, 'Cervical flexion', e, 'clin')
          + bar(24, 252, 312, 'Atlanto-occipital extension', e, ext)
          + S.t(24, 306, 'Pale circle: head position when flat supine', { c: 'k m' });
      }
      return govde
        + S.rozet(110, 30, durum.y, { dolgu: durum.d, renk: durum.r })
        + S.t(150, 258, 'A–O joint', { a: 'middle', c: 'k m' })
        + S.t(272, 258, 'support under shoulders', { a: 'middle', c: 'k m' })
        + bar(400, 22, 216, 'Cervical flexion', e, 'clin')
        + bar(400, 66, 216, 'Atlanto-occipital extension', e, ext);
    },
    metin: (p) => (p.e < 20
      ? 'In the flat supine position head extension is restricted, and intubation becomes difficult in an obese pregnant woman with a short neck [[K7 s. 1630]]. Drag the slider to the right to raise the shoulders.'
      : 'When the shoulders are elevated, the cervical spine comes into slight flexion, extension at the atlanto-occipital joint increases and intubation becomes easier [[K7 s. 1630]]. Because large breasts may obstruct a standard laryngoscope handle, a short-handled laryngoscope and a video laryngoscope are kept ready [[K7 s. 1629–1631]].')
  });

  /* ---------- 4) Başarısız entübasyon algoritması (Şekil 41–3 mantığı) ---------- */
  VIZ.kl18c_alg = (el) => SEKIL.adim(el, {
    baslik: 'Obstetric failed intubation algorithm',
    vb: [640, 340],
    vbDar: [360, 396],
    oto: false,
    ortak: (S, i) => {
      const d = S.dar;
      const yol0 = i <= 1; // ventilasyon yeterli dalı
      const etk = (x, y, a, ak) => S.t(x, y, a, { c: 'b k', renk: ak ? 'accent' : 'muted', a: 'middle' });
      if (!d) {
        return eylem(S, 150, 6, 340, 44, ['Failed intubation:', 'cricoid pressure + ventilation by mask or LMA'], 'warn', true)
          + dal(S, [ [320, 50], [320, 74] ], true)
          + karar(S, 320, 110, 124, 36, ['Ventilation by mask / LMA', 'adequate?'], true)
          + dal(S, [ [196, 110], [165, 110], [165, 158] ], yol0, 'ok') + etk(180, 102, 'Yes', yol0)
          + karar(S, 165, 194, 120, 36, ['Fetal distress', 'present?'], yol0)
          + dal(S, [ [45, 194], [45, 266] ], i === 0, 'basic') + etk(30, 236, 'No', i === 0)
          + dal(S, [ [285, 194], [285, 266] ], i === 1, 'crit') + etk(300, 236, 'Yes', i === 1)
          + eylem(S, 2, 266, 166, 68, ['Wake the patient:', 'awake intubation or', 'regional anaesthesia'], 'basic', i === 0, 15)
          + eylem(S, 174, 266, 166, 68, ['O2 + sevoflurane,', 'cricoid pressure, deliver;', 'consider intubation via LMA'], 'crit', i === 1, 15)
          + dal(S, [ [444, 110], [530, 110], [530, 156] ], i === 2, 'crit') + etk(480, 102, 'No', i === 2)
          + eylem(S, 430, 156, 200, 56, ['Non-surgical rescue:', 'TTJV · Combitube'], 'warn', i === 2)
          + dal(S, [ [530, 212], [530, 266] ], i === 2, 'crit') + etk(560, 244, 'if not', i === 2)
          + eylem(S, 430, 266, 200, 68, ['Surgical airway:', 'cricothyrotomy / tracheostomy', 'deliver the baby'], 'crit', i === 2, 15);
      }
      return eylem(S, 2, 4, 236, 44, ['Failed intubation:', 'cricoid pressure + mask/LMA'], 'warn', true)
        + dal(S, [ [120, 48], [120, 70] ], true)
        + karar(S, 120, 106, 100, 36, ['Ventilation by mask/LMA', 'adequate?'], true)
        + dal(S, [ [120, 142], [120, 176] ], yol0, 'ok') + etk(146, 164, 'Yes', yol0)
        + karar(S, 120, 212, 100, 36, ['Fetal distress', 'present?'], yol0)
        + dal(S, [ [20, 212], [20, 292] ], i === 0, 'basic') + etk(46, 262, 'No', i === 0)
        + dal(S, [ [220, 212], [220, 292] ], i === 1, 'crit') + etk(196, 262, 'Yes', i === 1)
        + eylem(S, 2, 292, 176, 100, ['Wake the patient:', 'awake intubation', 'or regional', 'anestezi'], 'basic', i === 0, 15)
        + eylem(S, 184, 292, 174, 100, ['O2 + sevoflurane,', 'cricoid pressure, deliver;', 'consider intubation', 'via the LMA'], 'crit', i === 1, 15)
        + dal(S, [ [220, 106], [258, 106] ], i === 2, 'crit') + etk(240, 94, 'No', i === 2)
        + eylem(S, 258, 72, 100, 68, ['Non-surgical', 'kurtarma:', 'TTJV, Combitube'], 'warn', i === 2, 15)
        + dal(S, [ [308, 140], [308, 176] ], i === 2, 'crit')
        + eylem(S, 258, 176, 100, 84, ['Cricothyrotomy', 'or tracheostomy,', 'deliver the baby'], 'crit', i === 2, 15);
    },
    adimlar: [
      { ad: 'Adequate ventilation, no distress', metin: 'If ventilation by mask or LMA with cricoid pressure is adequate and there is no fetal distress, the patient is woken up; awake intubation (topical/regional) or regional anaesthesia is performed [[K7 s. 1631]].' },
      { ad: 'Adequate ventilation, distress present', metin: 'If ventilation is adequate but there is fetal distress, delivery is started: use a potent volatile agent with oxygen (sevoflurane may be least likely to depress ventilation). After delivery, add N2O and reduce the volatile agent concentration. The Fastrach (intubating LMA) should be available. The figure suggests using it [[K7 s. 1629–1631]].' },
      { ad: 'Inadequate ventilation', metin: 'If ventilation cannot be achieved with a mask or LMA either, transtracheal jet ventilation or immediate cricothyrotomy / tracheostomy is required [[K7 s. 1631]]; the Combitube is among the equipment to be kept ready [[K7 s. 1630]]. Delivery of the baby is part of the scenario shown in the figure.' }
    ]
  });

  /* ---------- 5) 10 adımlık GA: anestezi kaydı çizelgesi ---------- */
  const FAZ = [
    { k: '1–3', ad: 'Preparation', o2: '100% O2', vol: 0, vl: '', n2o: 0, nl: '', ilac: ['LUD wedge', 'Na citrate'], dr: ['LUD wedge, Na citrate'] },
    { k: '4–5', ad: 'Induction', o2: '', vol: 0.5, vl: '', ramp: true, n2o: 0, nl: '', ilac: ['Propofol 2 mg/kg', '(or ketamine 1–2)', 'Suxamethonium 1.5 mg/kg'], dr: ['Propofol 2 mg/kg', 'Suxamethonium 1.5 mg/kg'] },
    { k: '6', ad: 'Until delivery', o2: '50% air', vol: 1, vl: '≤1 MAC', n2o: 0, nl: '', ilac: ['PaCO2 ≥25', 'intermediate-acting', 'relaxant'], dr: ['keep PaCO2 ≥25', 'intermediate-acting relaxant'] },
    { k: '6–7', ad: 'After delivery', o2: '50% air', vol: 0.75, vl: '0,75 MAC', n2o: 0.7, nl: '≤70%', ilac: ['Oxytocin 0.3–1 IU', '(1 min) → 5–10 IU/h', '× 4 h'], dr: ['Oxytocin 0.3–1 IU', '→ 5–10 IU/h × 4 h'] },
    { k: '8', ad: 'Atony', o2: '', vol: 0.75, vl: '0,75 MAC', n2o: 0, nl: '', ilac: ['if no atony', 'skipped'], dr: ['skipped if no atony'], at: ['opioid +', 'methylergometrine', '0.2 mg or', 'PGF2α 0.25 mg'], atd: ['opioid + methylergometrine', '0.2 mg / PGF2α 0.25 mg'] },
    { k: '9–10', ad: 'Emergence', o2: '', vol: 0, vl: '', n2o: 0, nl: '', ilac: ['aspiration', 'full reversal', 'awake', 'extubation'], dr: ['gastric suction', 'awake extubation'] }
  ];
  VIZ.kl18c_rsi = (el) => SEKIL.sahne(el, {
    baslik: 'General anaesthesia for caesarean delivery in 10 steps: anaesthetic record chart',
    vb: [640, 326],
    vbDar: [360, 416],
    hareket: true,
    secenek: { id: 'atoni', ad: 'Uterus', liste: [{ d: 'yok', ad: 'Contracting normally' }, { d: 'var', ad: 'Atony (not contracting)' }] },
    param: [{ id: 'faz', ad: 'Stage', min: 1, max: 6, adim: 1, deger: 1, birim: '/6' }],
    ciz: (S, t, p) => {
      const d = S.dar, a = +p.faz - 1, atoni = p.atoni === 'var', f = S.f, R = S.renk;
      const veri = FAZ.map((z, k) => {
        if (k === 4 && atoni) return { ...z, vol: 0, vl: 'stop', ilac: z.at, dr: z.atd };
        return z;
      });
      const nb = 2 + Math.sin(t * 4) * 0.8;
      if (d) {
        let s = '';
        veri.forEach((z, k) => {
          const y = 6 + k * 67, ak = k === a;
          s += S.kutu(4, y, 352, 61, { dolgu: ak ? 'accent-soft' : 'paper', renk: ak ? 'accent' : 'line', w: ak ? nb : 1.2, r: 8 });
          s += S.t(12, y + 22, 'Step ' + z.k, { c: 'b k', renk: ak ? 'accent' : undefined }) + S.t(12, y + 42, z.ad, { c: 'k b' });
          const bar = (yy, ad, v, ren) => S.t(124, yy, ad, { c: 'k m' })
            + `<rect x="124" y="${yy + 10}" width="84" height="8" rx="4" style="fill:${R('paper')};stroke:${R('muted')};stroke-width:1"/>`
            + (v > 0 ? `<rect x="124" y="${yy + 10}" width="${f(84 * v)}" height="8" rx="4" style="fill:${R(ren)}"/>` : '');
          s += bar(y + 15, 'Volatile ' + z.vl, z.vol, 'clin') + bar(y + 39, 'N2O ' + z.nl, z.n2o, 'basic');
          s += S.t(222, y + 22, z.dr, { c: 'k', lh: 15 });
        });
        return s;
      }
      const cw = [70, 125, 100, 130, 95, 80], cx = [];
      let acc = 20; cw.forEach((w) => { cx.push(acc); acc += w; });
      let s = `<rect x="${cx[a]}" y="4" width="${cw[a]}" height="312" rx="8" style="fill:${R('accent-soft')};opacity:.55"/>`;
      const lane = (y, h, ad) => S.t(20, y - 6, ad, { c: 'k m' }) + `<rect x="20" y="${y}" width="600" height="${h}" rx="8" style="fill:none;stroke:${R('line')};stroke-width:1.2"/>`;
      s += lane(70, 26, 'Oxygen') + lane(114, 48, 'Volatile agent') + lane(182, 48, 'Nitrous oxide') + lane(250, 66, 'Drug / uterotonic');
      veri.forEach((z, k) => {
        const x = cx[k], w = cw[k], ak = k === a;
        s += S.kutu(x + 2, 6, w - 4, 42, { yazi: ['Step ' + z.k, z.ad], yc: 'k b', renk: ak ? 'accent' : 'line', dolgu: ak ? 'accent-soft' : 'paper', w: ak ? nb : 1.2, r: 8, lh: 15 });
        if (k) s += `<line x1="${x}" x2="${x}" y1="70" y2="316" style="stroke:${R('line')};stroke-width:1;stroke-dasharray:3 4"/>`;
        if (z.o2) s += S.t(x + w / 2, 87, z.o2, { a: 'middle', c: 'k b', renk: 'ok' });
        if (z.vol > 0) {
          const bh = 28 * z.vol;
          if (z.ramp) s += yol(S, `M${x} 162L${x + w} ${f(162 - 28)}L${x + w} 162Z`, 'clin-soft', 'clin', 1.4, ';stroke-dasharray:4 3');
          else s += `<rect x="${x + 8}" y="${f(162 - bh)}" width="${w - 16}" height="${f(bh)}" rx="4" style="fill:${R('clin-soft')};stroke:${R('clin')};stroke-width:1.6"/>`;
        }
        if (z.vl) s += S.t(x + w / 2, 134, z.vl, { a: 'middle', c: 'k b', renk: z.vl === 'stop' ? 'crit' : 'clin' });
        if (z.n2o > 0) {
          const bh = 28 * z.n2o;
          s += `<rect x="${x + 8}" y="${f(230 - bh)}" width="${w - 16}" height="${f(bh)}" rx="4" style="fill:${R('basic-soft')};stroke:${R('basic')};stroke-width:1.6"/>`;
          s += S.t(x + w / 2, 202, z.nl, { a: 'middle', c: 'k b', renk: 'basic' });
        }
        s += S.t(x + w / 2, 268 - ((z.ilac.length - 1) * 14) / 2 + (z.ilac.length < 3 ? 6 : 0), z.ilac, { a: 'middle', c: 'k' + (k === 4 && atoni ? ' b' : ''), lh: 14, renk: k === 4 && atoni ? 'crit' : undefined });
      });
      return s;
    },
    metin: (p) => {
      const a = +p.faz, atoni = p.atoni === 'var';
      const m = [
        'The patient lies supine with a wedge under the right hip to displace the uterus to the left; 30 mL 0.3 M sodium citrate should have been given 30–45 min before induction, denitrogenation with 100% O2 for 3–5 min is performed while the monitors are attached, and the surgical field is draped [[K7 s. 1629, 1633]].',
        'When the surgeons are ready, propofol 2 mg/kg (ketamine 1–2 mg/kg in hypovolaemia) + suxamethonium 1.5 mg/kg is given with cricoid pressure; surgery does not start until tracheal tube placement is confirmed, and hyperventilation to a PaCO2 <25 mm Hg is avoided [[K7 s. 1633]].',
        'Until the baby is delivered, up to 1 MAC volatile agent in 50% air / O2; an intermediate-acting relaxant is used (the block may be prolonged in women receiving magnesium) [[K7 s. 1633]].',
        'After delivery, up to 70% N2O is added and the volatile is reduced to 0.75 MAC (preserves amnesia, does not impair uterine contraction). In a low-risk elective case, a slow 0.3–1 IU oxytocin bolus over 1 min is given, followed by a 5–10 IU/h infusion for 4 h [[K7 s. 1633]].',
        atoni
          ? 'If the uterus does not contract readily, an opioid is given and the halogenated agent is stopped; methylergometrine 0.2 mg (in 100 mL normal saline over 10 min) or 15-methyl PGF2α 0.25 mg IM may be added [[K7 s. 1633–1634]].'
          : 'If the uterus is contracting well, this step is skipped; if it does not contract, an opioid is given and the halogenated agent is stopped, and methylergometrine or 15-methyl PGF2α is added [[K7 s. 1633–1634]]. For atony, select "Atony" from the box above.',
        'Before emergence the stomach is aspirated with an orogastric tube; neuromuscular block is fully reversed, the gastric tube is removed and the patient is extubated fully awake [[K7 s. 1634]].'
      ];
      return `<b>Stage ${a}.</b> ${m[a - 1]}`;
    }
  });

  /* ---------- 6) Acil sezaryen karar ağacı ---------- */
  VIZ.kl18c_acil = (el) => SEKIL.adim(el, {
    baslik: 'Emergency caesarean delivery: true emergency or is there extra time?',
    vb: [640, 344],
    vbDar: [360, 424],
    oto: false,
    ortak: (S, i) => {
      const d = S.dar;
      const GA = i === 0 || i === 2, RJ = i === 1;
      const etk = (x, y, a, ak) => S.t(x, y, a, { c: 'b k', renk: ak ? 'accent' : 'muted', a: 'middle' });
      if (!d) {
        return eylem(S, 130, 6, 380, 38, ['Emergency caesarean: immediate communication with the obstetrician'], 'warn', true)
          + dal(S, [ [320, 44], [320, 62] ], true)
          + karar(S, 320, 98, 132, 36, ['Mother and/or fetus', 'in immediate danger?'], true)
          + dal(S, [ [452, 98], [536, 98], [536, 150] ], i === 0, 'crit') + etk(494, 90, 'Yes', i === 0)
          + dal(S, [ [188, 98], [150, 98], [150, 132] ], i !== 0, 'accent') + etk(168, 90, 'No', i !== 0)
          + karar(S, 150, 170, 128, 38, ['Is there extra time?', 'Confirm FHR in the operating theatre'], i !== 0)
          + dal(S, [ [150, 208], [150, 252] ], RJ, 'ok') + etk(172, 236, 'Yes', RJ)
          + dal(S, [ [278, 170], [370, 170], [370, 196], [436, 196] ], i === 2, 'crit') + etk(322, 162, 'No', i === 2)
          + eylem(S, 436, 150, 200, 92, ['Rapid GA (RSI)', '4 maximal breaths of 100% O2', 'ketamine 1 mg/kg (hypovolaemia)', 'Video laryngoscope ready'], 'crit', GA, 16)
          + eylem(S, 2, 252, 300, 86, ['Rapid regional anaesthesia', 'Epidural: 3% chloroprocaine or', 'alkalinised 2% lidocaine', 'or spinal'], 'ok', RJ, 16)
          + S.kutu(316, 262, 320, 70, { dolgu: 'paper', renk: 'muted', kesik: true, r: 8, yazi: ['Regional anaesthesia particularly favoured:', 'difficult airway / high aspiration risk', 'May be problematic in severe hypovolaemia'], yc: 'k', lh: 15 });
      }
      return eylem(S, 10, 4, 340, 44, ['Emergency caesarean:', 'immediate communication with the obstetrician'], 'warn', true)
        + dal(S, [ [110, 48], [110, 64] ], true)
        + karar(S, 110, 100, 104, 36, ['Immediate', 'danger?'], true)
        + dal(S, [ [214, 100], [232, 100] ], i === 0, 'crit') + etk(200, 88, 'Yes', i === 0)
        + eylem(S, 232, 60, 126, 128, ['Rapid GA (RSI)', '4 maximal breaths', '100% O2', 'ketamine 1 mg/kg', '(hipovolemide)', 'VL ready'], 'crit', GA, 16)
        + dal(S, [ [110, 136], [110, 170] ], i !== 0, 'accent') + etk(134, 158, 'No', i !== 0)
        + karar(S, 110, 206, 104, 36, ['Extra time', 'present?'], i !== 0)
        + dal(S, [ [214, 206], [290, 206], [290, 190] ], i === 2, 'crit') + etk(252, 226, 'No', i === 2)
        + dal(S, [ [110, 242], [110, 276] ], RJ, 'ok') + etk(134, 266, 'Yes', RJ)
        + eylem(S, 4, 276, 352, 58, ['Rapid regional: epidural 3% chloroprocaine', 'or alkalinised 2% lidocaine; or spinal'], 'ok', RJ, 17)
        + S.kutu(4, 346, 352, 66, { dolgu: 'paper', renk: 'muted', kesik: true, r: 8, yazi: ['Regional anaesthesia particularly favoured: difficult airway', 'or high aspiration risk; may be problematic', 'in severe hypovolaemia or hypotension'], yc: 'k', lh: 15 });
    },
    adimlar: [
      { ad: 'True emergency', metin: 'If the mother, the fetus or both are in immediate danger (massive haemorrhage, cord prolapse, severe fetal distress), general anaesthesia is chosen: 4 maximal breaths of 100% O2 while the monitors are attached, ketamine 1 mg/kg instead of propofol in a hypotensive/hypovolaemic patient; a video laryngoscope and alternative airway equipment are kept ready [[K7 s. 1634]].' },
      { ad: 'Time available: regional', metin: 'If immediate delivery is not essential and monitoring in the operating theatre shows that there is extra time, epidural (3% chloroprocaine or alkalinised 2% lidocaine) or spinal may be appropriate; it is especially advocated in a difficult airway or high aspiration risk, and may be problematic in severe hypovolaemia/hypotension [[K7 s. 1634–1635]].' },
      { ad: 'No time: GA', metin: 'Fetal heart rate patterns have a high false-positive rate; scalp pH or fetal pulse oximetry and continued monitoring in the operating theatre may reduce unnecessary general anaesthesia, but if there is no extra time, rapid GA is performed [[K7 s. 1634–1635]].' }
    ]
  });
})();
