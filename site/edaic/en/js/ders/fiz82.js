/* Bölüm 82 · Gebelikte maternal fizyoloji — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = window.REF || ((s) => s);

  /* 1) Gebelik hormonlarının haftalara göre şematik seyri */
  VIZ.f82_endokrin = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Main hormone levels by week of pregnancy',
    secenek: {
      id: 'h', ad: 'Hormone',
      liste: [
        { d: 'hcg', ad: 'β-hCG' },
        { d: 'hpl', ad: 'hPL' },
        { d: 'prog', ad: 'Progesterone' },
        { d: 'ost', ad: 'Oestriol' },
      ],
    },
    x: { min: 0, max: 40, ad: 'Week of pregnancy', adimlar: [0, 10, 20, 30, 40] },
    y: { min: 0, max: 100, ad: 'Relative level (schematic)', adimlar: [0, 50, 100] },
    dikey: () => [{ x: 10, ad: 'wk 10: placenta takes over', renk: 'muted' }],
    egriler: [
      {
        renk: 'accent', w: 3, ad: 'β-hCG', adYer: 0.56,
        f: (x) => (x < 2 ? 0 : 88 * Math.pow((x - 2) / 8, 1.6) * Math.exp(1.6 * (1 - (x - 2) / 8)) + 10 * (1 - Math.exp(-x / 6))),
        goster: (p) => p.h === 'hcg',
      },
      {
        renk: 'warn', w: 3, ad: 'hPL (peak near term)', adYer: 0.72,
        f: (x) => (x < 4 ? 0 : 95 * Math.pow((x - 4) / 36, 1.5)),
        goster: (p) => p.h === 'hpl',
      },
      {
        renk: 'ok', w: 3, ad: 'Progesterone', adYer: 0.72,
        f: (x) => 12 + 82 * Math.pow(x / 40, 1.35),
        goster: (p) => p.h === 'prog',
      },
      {
        renk: 'clin', w: 3, ad: 'Oestriol (fetal DHEAS)', adYer: 0.68,
        f: (x) => 6 + 90 * Math.pow(x / 40, 2.0),
        goster: (p) => p.h === 'ost',
      },
    ],
    noktalar: (p) => {
      if (p.h === 'hcg') return [{ x: 10, y: 96, ad: 'Peak at wk 10', renk: 'accent' }];
      if (p.h === 'hpl') return [{ x: 38, y: 88, ad: 'Peak at term', renk: 'warn' }];
      if (p.h === 'prog') return [{ x: 10, y: 24, ad: 'Placenta takes over', renk: 'ok' }];
      return [{ x: 38, y: 87, ad: 'Uteroplacental flow ↑', renk: 'clin' }];
    },
    okuma: (p) => {
      if (p.h === 'hcg') return REF('<b>β-hCG.</b> Detectable from week 2 of pregnancy, it doubles every 2 days and peaks at week 10; it then falls as the placenta takes over steroid synthesis, and the corpus luteum regresses. [[K1 s. 405]]');
      if (p.h === 'hpl') return REF('<b>Human placental lactogen (hPL).</b> It rises as the fetus and placenta grow and peaks near term; it increases lipolysis and reduces peripheral insulin sensitivity, thereby providing the fetus with plentiful glucose. [[K1 s. 405]]');
      if (p.h === 'prog') return REF('<b>Progesterone.</b> It is secreted by the corpus luteum in early pregnancy and by the placenta in the 2nd–3rd trimesters. It relaxes the myometrium, forms the cervical mucus plug and stimulates the respiratory centre. [[K1 s. 405–407]]');
      return REF('<b>Oestriol.</b> It is the dominant oestrogen in pregnancy and is produced from the fetal adrenal precursor DHEAS. It increases uteroplacental blood flow, uterine growth, oxytocin sensitivity and the risk of thromboembolism. [[K1 s. 406]]');
    },
  });

  /* 2) Solunum değişiklikleri ve genel anestezi riskleri */
  VIZ.f82_solunum = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 350],
    baslik: 'Respiratory system changes in pregnancy',
    secenek: {
      id: 's', ad: 'View',
      liste: [
        { d: 'vent', ad: 'Ventilation and gases' },
        { d: 'frc', ad: 'Lung volumes (FRC)' },
        { d: 'ga', ad: 'Difficult airway and O₂ reserve' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 336 : 520, bx = cx - bw / 2;
      let s = '';
      if (p.s === 'vent') {
        const satir = [
          ['Minute ventilation (V̇E)', '+%50', 0.85, 'ok'],
          ['Tidal volume (VT)', '+%40', 0.68, 'accent'],
          ['Respiratory rate (RR)', '+%10', 0.17, 'basic'],
          ['O₂ consumption (at term)', '+%20', 0.34, 'warn'],
        ];
        const barW = S.dar ? 120 : 210, xBar = S.dar ? 196 : 290;
        satir.forEach(([ad, val, fr, col], i) => {
          const y = 38 + i * 52;
          s += S.t(bx + 6, y + 18, S.dar ? ad.replace('Minute ventilation ', '') : ad, { c: 'b k' });
          s += S.kutu(xBar, y, barW, 24, { dolgu: 'bg', renk: 'line', r: 6 });
          s += S.kutu(xBar, y, barW * fr, 24, { dolgu: col + '-soft', renk: col, r: 6 });
          s += S.t(xBar + barW + 8, y + 17, val, { c: 'b k', renk: col });
        });
        s += S.rozet(cx, S.dar ? 286 : 258, S.dar ? 'PaCO₂ 4.3 kPa · HCO₃⁻ 20 mmol/L' : 'Progesterone-induced hyperventilation: PaCO₂ 4.3 kPa · HCO₃⁻ 20 mmol/L', { dolgu: 'basic-soft', renk: 'basic', w: S.dar ? 305 : 445 });
      } else if (p.s === 'frc') {
        const barW = S.dar ? 150 : 240, xBar = S.dar ? 168 : 260;
        const rows = [
          ['Non-pregnant FRC', '%100', 1.0, 'muted'],
          ['Pregnant · upright', '−%20', 0.8, 'warn'],
          ['Pregnant · supine', 'ek −%30', 0.56, 'crit'],
          ['Vital capacity', 'Unchanged', 1.0, 'ok'],
        ];
        rows.forEach(([ad, val, fr, col], i) => {
          const y = 36 + i * 50;
          s += S.t(bx + 6, y + 18, ad, { c: 'b k' });
          s += S.kutu(xBar, y, barW, 24, { dolgu: 'bg', renk: 'line', r: 6 });
          s += S.kutu(xBar, y, barW * fr, 24, { dolgu: col + '-soft', renk: col, r: 6 });
          s += S.t(xBar + barW + 8, y + 17, val, { c: 'b k', renk: col });
        });
        s += S.rozet(cx, S.dar ? 284 : 256, S.dar ? 'Lung C unchanged · Chest wall C −20%' : 'Lung compliance unchanged · Chest wall compliance −20% · AP diameter +2–3 cm', { dolgu: 'accent-soft', renk: 'accent', w: S.dar ? 330 : 515 });
      } else {
        if (!S.dar) {
          s += S.kutu(bx, 34, 248, 166, { dolgu: 'crit-soft', renk: 'crit', r: 12 });
          s += S.t(bx + 124, 64, 'Difficult airway: ~1/250 (8×)', { a: 'middle', c: 'b k', renk: 'crit' });
          s += S.t(bx + 124, 96, ['• Mucosal/laryngeal oedema', '• Vascularity ↑ (bleeding)', '• Large breasts, short neck', '• Incorrect cricoid pressure'], { a: 'middle', c: 'k', lh: 22 });
          s += S.kutu(bx + 272, 34, 248, 166, { dolgu: 'warn-soft', renk: 'warn', r: 12 });
          s += S.t(bx + 396, 64, 'Rapid desaturation', { a: 'middle', c: 'b k', renk: 'warn' });
          s += S.t(bx + 396, 102, ['O₂ consumption +20%', '+', 'O₂ store (FRC) ↓'], { a: 'middle', c: 'b k', lh: 24 });
          s += S.rozet(cx, 246, 'Preparation: ≥3 min preoxygenation · good positioning · equipment ready', { dolgu: 'ok-soft', renk: 'ok', w: 460 });
        } else {
          s += S.kutu(bx, 18, bw, 134, { dolgu: 'crit-soft', renk: 'crit', r: 12 });
          s += S.t(cx, 44, 'Difficult airway: ~1/250 (8×)', { a: 'middle', c: 'b k', renk: 'crit' });
          s += S.t(cx, 72, ['Oedema · mucosal bleeding', 'Large breasts · short neck', 'Incorrect cricoid pressure'], { a: 'middle', c: 'k', lh: 22 });
          s += S.kutu(bx, 166, bw, 94, { dolgu: 'warn-soft', renk: 'warn', r: 12 });
          s += S.t(cx, 194, 'Rapid desaturation', { a: 'middle', c: 'b k', renk: 'warn' });
          s += S.t(cx, 224, 'O₂ consumption +20% + FRC ↓', { a: 'middle', c: 'k' });
          s += S.rozet(cx, 304, '≥3 min preoxygenation · good positioning', { dolgu: 'ok-soft', renk: 'ok', w: 320 });
        }
      }
      return s;
    },
    metin: (p) => {
      if (p.s === 'vent') return REF('<b>Ventilation and gases.</b> Progesterone stimulates the respiratory centre in the medulla: V̇E rises by 50% (VT +40%, respiratory rate +10%). PaCO₂ typically falls to 4.3 kPa and HCO₃⁻ to 20 mmol/L. [[K1 s. 407]]');
      if (p.s === 'frc') return REF('<b>Lung volumes.</b> The diaphragm is pushed up but its contraction is not restricted; FRC falls by 20% upright and a further 30% supine (mainly through a fall in RV), while vital capacity is unchanged. [[K1 s. 407]]');
      return REF('<b>Risks of general anaesthesia.</b> A difficult airway is encountered in about 1 in 250 obstetric patients (8 times the rate in the general population); because of increased O₂ consumption and reduced FRC, desaturation is very rapid. [[K1 s. 407]]');
    },
  });

  /* 3) Kalp debisi profili ve fizyolojik anemi */
  VIZ.f82_kardiyo = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Cardiac output and blood volume in pregnancy and labour',
    secenek: {
      id: 'm', ad: 'Indicator',
      liste: [{ d: 'co', ad: 'Cardiac output (CO %)' }, { d: 'kan', ad: 'Blood volume and physiological anaemia' }],
    },
    x: { min: 0, max: 5, ad: 'Stage (0: Before · 3: 3rd trim · 4: Labour · 5: Early PP)', adimlar: [0, 1, 2, 3, 4, 5] },
    y: { min: 80, max: 195, ad: 'Relative to the non-pregnant baseline (%, schematic)', adimlar: [100, 125, 150, 175] },
    yatay: () => [{ y: 100, ad: 'Non-pregnant (100%)', renk: 'muted' }],
    egriler: [
      {
        renk: 'crit', w: 3, ad: 'Cardiac output (CO)', adYer: 0.32,
        goster: (p) => p.m === 'co',
        f: (x) => {
          const pts = [100, 125, 140, 150, 165, 175];
          const i = Math.min(4, Math.floor(x)), u = x - i;
          return pts[i] + (pts[i + 1] - pts[i]) * u;
        },
      },
      {
        renk: 'basic', w: 3, ad: 'Plasma (+45%)', adYer: 0.45,
        goster: (p) => p.m === 'kan',
        f: (x) => 100 + 45 * Math.min(1, x / 3.2),
      },
      {
        renk: 'crit', w: 3, ad: 'Red cells (+20–30%)', adYer: 0.52,
        goster: (p) => p.m === 'kan',
        f: (x) => 100 + 25 * Math.min(1, x / 3.2),
      },
    ],
    noktalar: (p) => (p.m === 'co'
      ? [{ x: 3, y: 150, renk: 'warn' }, { x: 5, y: 175, renk: 'crit' }]
      : [{ x: 3.2, y: 145, renk: 'basic' }]),
    ek: (S, p, X, Y) => (p.m === 'co'
      ? S.t(X(3), Y(158), '3rd trim +50%', { a: 'middle', c: 'b k', renk: 'warn' }) + S.t(X(4.85), Y(184), 'PP +60–80%', { a: 'end', c: 'b k', renk: 'crit' })
      : S.t(X(3.5), Y(155), 'Physiological anaemia (Hb ~120 g/L)', { a: 'middle', c: 'b k', renk: 'basic' })),
    okuma: (p) => REF(p.m === 'co'
      ? '<b>Cardiac output (CO).</b> Starting from week 4 it rises to +50% in the 3rd trimester (SVR −20%, HR +25%, SV +30%; contractility unchanged) and higher in labour; the 500 mL postpartum autotransfusion increases it by a further 60–80%. [[K1 s. 408]]'
      : '<b>Physiological anaemia.</b> Total blood volume rises by about 40%; because plasma volume (+45%, RAAS) increases much more than red cell mass (+20–30%, EPO), Hb falls from a typical 150 g/L to ~120 g/L and Hct to ~0.35. [[K1 s. 408]]'),
  });

  /* 4) Aortokaval bası: supin uyanık, anestezi altında, yana eğim */
  VIZ.f82_aortokaval = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 350], hareket: true, sure: 6,
    baslik: 'Aortocaval compression in pregnancy and the effect of position',
    secenek: {
      id: 'dur', ad: 'Position and state',
      liste: [
        { d: 'uyanik', ad: 'Supine (awake)' },
        { d: 'anes', ad: 'Supine (under anaesthesia)' },
        { d: 'yan', ad: 'Lateral tilt / full lateral' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 540, bx = cx - bw / 2;
      const basi = p.dur !== 'yan';
      const utX = basi ? cx : cx + (S.dar ? 100 : 130); /* sola yer değiştirme: kesit ayaktan bakılır (hastanın solu ekranın sağı) */
      let s = '';
      s += S.daire(utX, 92, S.dar ? 48 : 54, { dolgu: 'warn-soft', renk: 'warn', w: 2 });
      s += S.t(utX, 88, ['Gravid uterus', '(≥ 20 weeks)'], { a: 'middle', c: 'b k', lh: 16 });

      const vy = 176;
      s += S.kutu(cx - (S.dar ? 92 : 120), vy - 18, S.dar ? 78 : 96, 36, { dolgu: basi ? 'crit-soft' : 'basic-soft', renk: basi ? 'crit' : 'basic', yazi: 'IVC', yc: 'b' });
      s += S.kutu(cx + (S.dar ? 14 : 24), vy - 18, S.dar ? 78 : 96, 36, { dolgu: basi ? 'crit-soft' : 'ok-soft', renk: basi ? 'crit' : 'ok', yazi: 'Aorta', yc: 'b' });

      if (basi) {
        s += S.ok([[cx, 144], [cx - 34, 158]], { renk: 'crit', w: 2.2 });
        s += S.ok([[cx, 144], [cx + 34, 158]], { renk: 'crit', w: 2.2 });
      } else {
        s += S.akis([[cx - (S.dar ? 53 : 72), 214], [cx - (S.dar ? 53 : 72), 146]], t, { renk: 'basic', n: 3, hiz: 0.65, r: 4 });
        s += S.akis([[cx + (S.dar ? 53 : 72), 146], [cx + (S.dar ? 53 : 72), 214]], t, { renk: 'ok', n: 3, hiz: 0.65, r: 4 });
      }

      if (p.dur === 'uyanik') {
        s += S.rozet(cx, 240, S.dar ? 'Partial compensation: sympathetic outflow ↑ + collaterals' : 'Compensation: sympathetic outflow (SVR/HR ↑) + azygos, paravertebral, epidural veins', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 344 : 535 });
        if (S.dar) s += S.t(cx, 286, 'Azygos, paravertebral and epidural veins', { a: 'middle', c: 'k m' });
      } else if (p.dur === 'anes') {
        s += S.rozet(cx, 242, S.dar ? 'No sympathetic response → severe hypotension!' : 'Anaesthesia removes the sympathetic response → risk of severe hypotension / arrest', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 336 : 475 });
        s += S.t(cx, S.dar ? 286 : 276, 'Non-autoregulated placental blood flow rapidly deteriorates', { a: 'middle', c: 'b k', renk: 'crit' });
      } else {
        s += S.rozet(cx, 242, S.dar ? 'IVC and aorta uncompressed · Venous return normal' : 'Great vessel compression lifted → venous return and placental perfusion preserved', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 330 : 485 });
        s += S.t(cx, S.dar ? 286 : 276, 'Only the full lateral position reliably relieves compression', { a: 'middle', c: 'k m' });
      }
      return s;
    },
    metin: (p) => {
      if (p.dur === 'uyanik') return REF('<b>Supine (awake pregnant woman).</b> IVC compression reduces venous return and aortic compression reduces uteroplacental flow; most awake pregnant women partly compensate through increased sympathetic outflow and collaterals of the azygos, paravertebral and epidural veins. [[K1 s. 408]]');
      if (p.dur === 'anes') return REF('<b>Supine (general anaesthesia or neuraxial block).</b> Sympathetic compensation is lost; severe hypotension, cardiac arrest and inadequate fetal gas exchange can develop rapidly. [[K1 s. 408]]');
      return REF('<b>Lateral tilt / full lateral position.</b> A wedge or table tilt (including during CPR) usually relieves the compression; only the full lateral position reliably relieves it. [[K1 s. 408–409]]');
    },
  });

  /* 5) Gİ reflü ve hematolojik değişiklikler (4 adım) */
  VIZ.f82_gihem = (el) => SEKIL.adim(el, {
    vb: [640, 270], vbDar: [380, 320], hareket: false, oto: false,
    baslik: 'Gastrointestinal and haematological changes in pregnancy',
    adimlar: [
      {
        ad: 'Reflux and barrier pressure',
        metin: REF('Progesterone lowers LOS tone, the uterus reduces the gastro-oesophageal angle and in the 3rd trimester raises intragastric pressure, increasing the risk of reflux. [[K1 s. 409]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          let s = '';
          s += S.kutu(cx - 145, 28, 290, 52, { dolgu: 'warn-soft', renk: 'warn', yazi: ['LOS tone ↓ (progesterone)', 'Gastro-oesophageal angle narrows'], yc: 'b k', lh: 18 });
          s += S.ok([[cx, 152], [cx, 84]], { renk: 'crit', w: 2.5 });
          s += S.kutu(cx - 145, 154, 290, 56, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Intragastric pressure ↑ (3rd trimester)', 'Barrier pressure falls markedly'], yc: 'b k', lh: 18 });
          s += S.rozet(cx, 240, 'After the 1st trimester RSI + non-particulate antacid', { dolgu: 'accent-soft', renk: 'accent', w: S.dar ? 328 : 350 });
          return s;
        },
      },
      {
        ad: 'Gastric emptying and pH',
        metin: REF('Gastric emptying is unaffected in normal pregnancy, but is markedly delayed in labour and slowed by opioids; after week 15 placental gastrin increases gastric volume and lowers pH. [[K1 s. 409]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          let s = '';
          if (!S.dar) {
            s += S.kutu(40, 42, 260, 118, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Normal pregnancy', 'Gastric emptying UNCHANGED', '(but with gastrin volume ↑, pH ↓)'], yc: 'b k', lh: 20 });
            s += S.kutu(340, 42, 260, 118, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Labour + opioid', 'Gastric emptying DELAYED', 'Acid aspiration (Mendelson) ↑'], yc: 'b k', lh: 20 });
          } else {
            s += S.kutu(20, 26, 340, 88, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Normal pregnancy: emptying unchanged', 'Wk 15 placental gastrin → pH ↓'], yc: 'b k', lh: 20 });
            s += S.kutu(20, 132, 340, 88, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Labour + opioid: emptying delayed', 'Risk of Mendelson’s syndrome ↑'], yc: 'b k', lh: 20 });
          }
          s += S.rozet(cx, S.dar ? 264 : 216, 'Acidic contents worsen lung injury on aspiration', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 344 : 390 });
          return s;
        },
      },
      {
        ad: 'Leucocytes and platelets',
        metin: REF('With an increase in neutrophils and monocytes, WCC after week 12 is often 6000–16,000/mm³ (up to 30,000/mm³ in labour); platelets fall through haemodilution and shortened lifespan (lower limit at term 115×10⁹/L). [[K1 s. 409]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          let s = '';
          s += S.kutu(cx - (S.dar ? 164 : 220), 34, S.dar ? 328 : 440, 72, { dolgu: 'basic-soft', renk: 'basic', yazi: ['WCC ↑ (neutrophils + monocytes)', 'Wk 12: 6000–16,000 · Labour: ≤30,000/mm³'], yc: 'b k', lh: 20 });
          s += S.kutu(cx - (S.dar ? 164 : 220), 126, S.dar ? 328 : 440, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Platelets ↓ (haemodilution + short lifespan)', 'Normal lower limit at term: 115 × 10⁹/L'], yc: 'b k', lh: 20 });
          return s;
        },
      },
      {
        ad: 'Hypercoagulability',
        metin: REF('Fibrinogen and clotting factors VII, X, XII rise while fibrinolysis falls; this balance markedly increases the risk of venous thromboembolism. [[K1 s. 409]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          let s = '';
          s += S.kutu(cx - (S.dar ? 158 : 210), 34, S.dar ? 316 : 420, 62, { dolgu: 'crit-soft', renk: 'crit', yazi: 'Fibrinogen ↑ · Factors VII, X, XII ↑', yc: 'b k' });
          s += S.kutu(cx - (S.dar ? 158 : 210), 114, S.dar ? 316 : 420, 56, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Fibrinolysis ↓', yc: 'b k' });
          s += S.rozet(cx, 214, 'Venous thromboembolism (VTE) risk ↑', { dolgu: 'crit-soft', renk: 'crit', w: 300 });
          return s;
        },
      },
    ],
  });

  /* 6) Renal fizyoloji */
  VIZ.f82_renal = (el) => SEKIL.sahne(el, {
    vb: [640, 270], vbDar: [380, 330], hareket: true, sure: 5,
    baslik: 'Renal blood flow, GFR and tubular limits in pregnancy',
    secenek: { id: 'r', ad: 'Focus', liste: [{ d: 'gfr', ad: 'RBF / GFR (+50%) and urine' }, { d: 'anatomi', ad: 'Ureteric dilatation and uric acid' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      if (p.r === 'gfr') {
        s += S.kutu(bx, 20, bw, S.dar ? 64 : 56, { dolgu: 'ok-soft', renk: 'ok', yazi: S.dar ? ['RBF and GFR +50%', 'Serum creatinine and urea ↓'] : 'RBF +50% · GFR +50% → Serum creatinine and urea ↓', yc: 'b k', lh: 19 });
        s += S.akis([[cx, 82], [cx, 128]], t, { renk: 'ok', n: 3, hiz: 0.6, r: 4.5 });
        if (!S.dar) {
          s += S.kutu(bx, 134, 248, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Glycosuria', 'Tubular reabsorption cannot keep up', 'Urine dipstick unreliable'], yc: 'b k', lh: 19 });
          s += S.kutu(bx + 272, 134, 248, 96, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Proteinuria threshold ↑', 'Normal: ≤300 mg/24 h', '(Non-pregnant: ≤150 mg/24 h)'], yc: 'b k', lh: 19 });
        } else {
          s += S.kutu(bx, 132, bw, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Glycosuria: reabsorption cannot keep up', 'Urine dipstick unreliable for diabetes'], yc: 'b k', lh: 19 });
          s += S.kutu(bx, 222, bw, 76, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Normal urinary protein excretion: ≤300 mg/24 h', '(Non-pregnant: 150 mg · ↑ in pre-eclampsia)'], yc: 'b k', lh: 19 });
        }
      } else {
        s += S.kutu(bx, 28, bw, 86, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Dilatation of the ureters and renal pelvis', 'Mechanical compression + progesterone → UTI / pyelonephritis ↑'], yc: 'b k', lh: 20 });
        s += S.kutu(bx, 138, bw, 94, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Changes in uric acid levels', 'Early pregnancy: ↓ (GFR ↑) · 3rd trim: ↑ (reabsorption ↑)', 'Hyperuricaemia is associated with pre-eclampsia'], yc: 'b k', lh: 20 });
      }
      return s;
    },
    metin: (p) => REF(p.r === 'gfr'
      ? '<b>RBF and GFR (+50%).</b> Reflecting the increase in cardiac output, they lower serum creatinine and urea; because tubular reabsorption cannot keep up, glycosuria and proteinuria of up to 300 mg/24 h may be seen. [[K1 s. 409–410]]'
      : '<b>Ureteric dilatation and uric acid.</b> Mechanical compression and progesterone dilate the ureters, making UTI/pyelonephritis more frequent; uric acid falls in early pregnancy and rises in the 3rd trimester. [[K1 s. 409]]'),
  });

  /* 7) SSS, epidural/BOS basıncı ve hepatik proteinler */
  VIZ.f82_cnshep = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 350],
    baslik: 'Epidural and CSF pressure, MAC and hepatic proteins in pregnancy',
    secenek: { id: 'k', ad: 'System', liste: [{ d: 'epi', ad: 'Epidural and CSF pressure' }, { d: 'mac', ad: 'MAC, liver and relaxin' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      if (p.k === 'epi') {
        const rows = [
          ['Epidural pressure outside pregnancy', '−1 cmH₂O', 0.08, 'muted'],
          ['Pregnant (at rest)', '+1 cmH₂O', 0.14, 'basic'],
          ['1st stage of labour', '+4–10 cmH₂O', 0.25, 'warn'],
          ['2nd stage of labour (pushing)', '+60 cmH₂O', 0.86, 'crit'],
          ['CSF pressure (2nd stage)', '≤70 cmH₂O', 1.0, 'accent'],
        ];
        const barW = S.dar ? 105 : 190, xBar = S.dar ? 185 : 275;
        rows.forEach(([ad, val, fr, col], i) => {
          const y = 26 + i * 46;
          s += S.t(bx + 4, y + 17, ad, { c: 'b k' });
          s += S.kutu(xBar, y, barW, 22, { dolgu: 'bg', renk: 'line', r: 5 });
          s += S.kutu(xBar, y, barW * fr, 22, { dolgu: col + '-soft', renk: col, r: 5 });
          s += S.t(xBar + barW + 6, y + 17, val, { c: 'b k', renk: col });
        });
        s += S.rozet(cx, S.dar ? 296 : 266, S.dar ? 'Epidural vein engorgement → venous cannulation ↑' : 'Epidural veins engorged by IVC compression make inadvertent venous cannulation more frequent', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 340 : 495 });
      } else {
        const items = [
          ['MAC of volatile agents: −30–40%', 'Progesterone and placental β-endorphins are thought to play a role', 'accent'],
          ['Albumin: 35 → 25 g/L · ALP ↑', 'Haemodilution; ALP is of hepatic + placental origin', 'basic'],
          ['Plasma cholinesterase: −25%', 'Reduced synthesis + haemodilution → longer duration of suxamethonium action', 'crit'],
          ['Ligamentous laxity (relaxin)', 'Careful positioning of back/joints in general anaesthesia', 'warn'],
        ];
        items.forEach(([h, sub, col], i) => {
          const y = 18 + i * (S.dar ? 78 : 66);
          s += S.kutu(bx, y, bw, S.dar ? 68 : 56, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 19 });
        });
      }
      return s;
    },
    metin: (p) => REF(p.k === 'epi'
      ? '<b>Epidural and CSF pressure.</b> Epidural veins engorged by IVC compression raise epidural pressure from −1 to +1 cmH₂O, to +4–10 in the 1st stage of labour and to +60 cmH₂O with pushing in the 2nd stage (CSF pressure to 70 cmH₂O). [[K1 s. 410]]'
      : '<b>MAC, liver and relaxin.</b> MAC falls by 30–40%; albumin falls to ~25 g/L and plasma cholinesterase by 25% (the effect of suxamethonium is prolonged); placental relaxin loosens ligaments. [[K1 s. 410]]'),
  });
})();
