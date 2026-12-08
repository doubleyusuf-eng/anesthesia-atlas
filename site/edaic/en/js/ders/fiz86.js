/* Bölüm 86 · Obezite fizyolojisi — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = window.REF || ((s) => s);

  /* 1) Etkileşimli VKİ ve DSÖ sınıfı hesaplayıcısı */
  VIZ.f86_bmi = (el) => SEKIL.sahne(el, {
    vb: [640, 260], vbDar: [380, 320],
    baslik: 'Interactive calculator for the WHO BMI classification',
    param: [
      { id: 'kg', ad: 'Weight', min: 45, max: 165, adim: 1, deger: 100, birim: 'kg' },
      { id: 'cm', ad: 'Height', min: 150, max: 200, adim: 1, deger: 170, birim: 'cm' },
    ],
    ciz: (S, t, p) => {
      const bmi = p.kg / Math.pow(p.cm / 100, 2);
      const bStr = bmi.toFixed(1);
      let sinif = 'Healthy weight', col = 'ok';
      if (bmi < 18.5) { sinif = 'Underweight (<18.5)'; col = 'basic'; }
      else if (bmi < 25) { sinif = 'Healthy weight (18.5–24.9)'; col = 'ok'; }
      else if (bmi < 30) { sinif = 'Overweight (25.0–29.9)'; col = 'warn'; }
      else if (bmi < 35) { sinif = 'Class I obesity (30.0–34.9)'; col = 'warn'; }
      else if (bmi < 40) { sinif = 'Class II obesity (35.0–39.9)'; col = 'crit'; }
      else { sinif = 'Class III obesity (>40.0)'; col = 'crit'; }

      const cx = S.w / 2, bw = S.dar ? 340 : 540, bx = cx - bw / 2;
      let s = '';
      s += S.kutu(bx, 18, bw, 76, { dolgu: col + '-soft', renk: col, r: 12, yazi: [`BMI = ${bStr} kg/m²`, sinif], yc: 'b', lh: 24 });

      const yBar = 122, minB = 15, maxB = 50;
      const segs = [
        [15, 18.5, 'basic-soft', 'basic'],
        [18.5, 25, 'ok-soft', 'ok'],
        [25, 30, 'warn-soft', 'warn'],
        [30, 35, 'warn-soft', 'warn'],
        [35, 40, 'crit-soft', 'crit'],
        [40, 50, 'crit-soft', 'crit'],
      ];
      segs.forEach(([a, b, d, r]) => {
        const x1 = bx + ((a - minB) / (maxB - minB)) * bw;
        const x2 = bx + ((b - minB) / (maxB - minB)) * bw;
        s += S.kutu(x1, yBar, x2 - x1, 24, { dolgu: d, renk: r, r: 3 });
      });
      const px = bx + (S.clamp(bmi, minB, maxB) - minB) / (maxB - minB) * bw;
      s += S.cizgi([[px, yBar - 8], [px, yBar + 32]], { renk: 'ink', w: 3 });
      [18.5, 25, 30, 35, 40].forEach((v) => {
        const vx = bx + ((v - minB) / (maxB - minB)) * bw;
        s += S.t(vx, yBar + 46, String(v), { a: 'middle', c: 'k m' });
      });
      s += S.rozet(cx, S.dar ? 236 : 216, S.dar ? 'Innate immunity → TNF-α and IL-6 ↑' : 'Obesity → innate immune stimulation → TNF-α and IL-6 (low-grade inflammation)', { dolgu: 'accent-soft', renk: 'accent', w: S.dar ? 310 : 515 });
      return s;
    },
    metin: (p) => {
      const bmi = p.kg / Math.pow(p.cm / 100, 2);
      const bStr = bmi.toFixed(1);
      const sinif = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy weight' : bmi < 30 ? 'Overweight' : bmi < 35 ? 'Class I obesity' : bmi < 40 ? 'Class II obesity' : 'Class III obesity';
      return REF(`<b>BMI ${bStr} kg/m² · ${sinif}.</b> Change the weight (${p.kg} kg) and height (${p.cm} cm) values to explore the WHO obesity classes. [[K1 s. 427]]`);
    },
  });

  /* 2) Solunum, sol kalp ve sağ kalp / VTE */
  VIZ.f86_solkvs = (el) => SEKIL.sahne(el, {
    vb: [640, 270], vbDar: [380, 340], hareket: true, sure: 6,
    baslik: 'Respiratory and cardiovascular changes in obesity',
    secenek: {
      id: 's', ad: 'System',
      liste: [
        { d: 'sol', ad: 'Respiration and desaturation' },
        { d: 'solk', ad: 'Left heart and coronary arteries' },
        { d: 'sagk', ad: 'Right heart and VTE' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      const rows = p.s === 'sol'
        ? [
            ['FRC ↓ + thoracic compliance ↓', S.dar ? 'CC > FRC → atelectasis · V̇/Q̇ ↓' : 'CC > FRC → atelectasis and V̇/Q̇ mismatch · work of breathing ↑', 'crit'],
            ['O₂ consumption ↑ + CO₂ production ↑', S.dar ? 'Rapid desaturation → pre-oxygenation with HFNO' : 'Rapid desaturation at induction → pre-oxygenation (HFNO)', 'warn'],
            ['OSA and 2× asthma risk', S.dar ? 'Head-elevating pillow is critical' : 'Upper airway collapse and difficult laryngoscopy → head-elevating pillow', 'basic'],
          ]
        : p.s === 'solk'
          ? [
              ['Blood volume ↑ · stroke volume ↑ → CO ↑', 'Adaptation to increased tissue mass and metabolic demand', 'basic'],
              ['Systemic HT + SV ↑ → LV hypertrophy', 'LV workload increases markedly', 'crit'],
              ['Ischaemic heart disease (HT, DM, dyslipidaemia)', S.dar ? 'Inactivity masks symptoms' : 'Symptoms of significant coronary stenosis may be masked by inactivity', 'warn'],
            ]
          : [
              ['Hypoxaemia/hypercapnia (OSA, V̇/Q̇) → HPV', 'Pulmonary vascular resistance and pulmonary artery pressure ↑', 'warn'],
              ['Pulmonary hypertension → Cor pulmonale', 'RV workload ↑ → RV hypertrophy and failure', 'crit'],
              ['Venous thromboembolism (VTE) risk ↑', S.dar ? 'Intermittent calf compression during and after surgery' : 'Intra- and postoperative intermittent calf compression until the patient is mobile', 'ok'],
            ];
      let s = '';
      rows.forEach(([h, sub, col], i) => {
        const y = 20 + i * (S.dar ? 96 : 76);
        s += S.kutu(bx, y, bw, S.dar ? 82 : 64, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 20 });
      });
      return s;
    },
    metin: (p) => {
      if (p.s === 'sol') return REF('<b>Respiration and rapid desaturation.</b> Increased O₂ consumption and reduced FRC (CC > FRC) combine to cause rapid desaturation at induction; high-flow nasal oxygen (HFNO) is particularly useful for pre-oxygenation. [[K1 s. 427]]');
      if (p.s === 'solk') return REF('<b>Left heart and coronary arteries.</b> A higher SV increases CO, LVH develops with systemic hypertension, and physical inactivity may mask significant coronary stenosis. [[K1 s. 427–428]]');
      return REF('<b>Right heart and VTE.</b> HPV may progress to pulmonary hypertension and cor pulmonale; for the increased VTE risk, intermittent calf compression is needed until the patient is mobile. [[K1 s. 428]]');
    },
  });

  /* 3) Leptin döngüsü, direnci ve pratik zorluklar */
  VIZ.f86_leptin = (el) => SEKIL.sahne(el, {
    vb: [640, 250], vbDar: [380, 310],
    baslik: 'Leptin negative feedback loop and leptin resistance in obesity',
    secenek: { id: 'm', ad: 'State', liste: [{ d: 'norm', ad: 'Normal leptin cycle' }, { d: 'obez', ad: 'Leptin resistance in obesity' }, { d: 'pratik', ad: 'Practical aspects and monitoring' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
      if (p.m === 'norm') {
        return S.kutu(bx, 22, bw, 56, { dolgu: 'basic-soft', renk: 'basic', yazi: 'Fat cells (adipocytes) → leptin secretion ↑', yc: 'b k' })
          + S.ok([[cx, 80], [cx, 114]], { renk: 'ok', w: 2.2 })
          + S.kutu(bx, 118, bw, S.dar ? 66 : 58, { dolgu: 'ok-soft', renk: 'ok', yazi: S.dar ? ['Hypothalamus: suppresses hunger (satiety)', 'Fat stores stay in balance'] : 'Hypothalamus: suppresses hunger (satiety) → fat stores in balance', yc: 'b k', lh: 19 })
          + S.rozet(cx, S.dar ? 236 : 214, S.dar ? 'Appetite suppressors: leptin, CCK · Stimulant: ghrelin' : 'Appetite suppressors: leptin, CCK · Appetite stimulant: ghrelin (gut)', { dolgu: 'accent-soft', renk: 'accent', w: S.dar ? 320 : 440 });
      }
      if (p.m === 'obez') {
        return S.kutu(bx, 22, bw, 56, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Increased fat mass → paradoxically HIGH leptin', yc: 'b k' })
          + S.ok([[cx, 80], [cx, 114]], { renk: 'crit', w: 2.2, kesik: true })
          + S.kutu(bx, 118, bw, 62, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Hypothalamus is RESISTANT to circulating leptin', 'No feeling of satiety → excess energy intake continues'], yc: 'b k', lh: 19 });
      }
      return S.kutu(bx, 20, bw, 64, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Vascular access, regional anaesthesia, surgical access and tourniquet fitting are difficult', 'Upper arm NIBP unreliable → forearm/calf cuff or arterial line'], yc: 'b k', lh: 19 })
        + S.kutu(bx, 106, bw, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: ['More staff for positioning and transfer', 'Intubation pillow · hover mattress · bariatric table/bed'], yc: 'b k', lh: 19 });
    },
    metin: (p) => {
      if (p.m === 'norm') return REF('<b>Normal leptin cycle.</b> As the number of fat cells increases, they secrete more leptin. Leptin acts on the hypothalamus to suppress hunger and maintain fat stores. [[K1 s. 428]]');
      if (p.m === 'obez') return REF('<b>Leptin resistance in obesity.</b> Circulating leptin levels are paradoxically high, but hypothalamic resistance prevents the usual feeling of satiety. [[K1 s. 428]]');
      return REF('<b>Practical aspects and monitoring.</b> If an upper arm cuff is unreliable, a forearm/calf cuff or an invasive arterial line is used; extra staff and bariatric equipment are needed for positioning and transfer. [[K1 s. 428]]');
    },
  });

  /* 4) Farmakokinetik (4 adım) */
  VIZ.f86_pk = (el) => SEKIL.adim(el, {
    vb: [640, 240], vbDar: [380, 290], hareket: false, oto: false,
    baslik: 'Absorption, distribution, metabolism and volatiles in obesity',
    adimlar: [
      {
        ad: 'Absorption',
        metin: REF('Gastric emptying may be faster or slower; subcutaneous absorption is reduced because of poor perfusion; IM administration with short needles may fail and IV access becomes difficult. [[K1 s. 428]]'),
        ciz: (S) => {
          if (S.dar) {
            const items = [
              ['Oral · Stomach', 'Gastric emptying ↑ or ↓', 'warn'],
              ['Subcutaneous (SC)', 'Poor perfusion → absorption ↓', 'basic'],
              ['Intramuscular (IM)', 'May fail with a short needle', 'crit'],
              ['Intravenous (IV)', 'Difficult vascular access', 'accent'],
            ];
            return items.map(([bas, alt, col], i) => {
              const y = 16 + i * 66;
              return S.kutu(20, y, 340, 56, { dolgu: col + '-soft', renk: col, r: 10, yazi: [bas, alt], yc: 'b k', lh: 19 });
            }).join('');
          }
          return S.kutu(28, 22, 282, 88, { dolgu: 'warn-soft', renk: 'warn', r: 10, yazi: ['Oral · Stomach', 'Gastric emptying ↑ or ↓'], yc: 'b k', lh: 22 })
            + S.kutu(330, 22, 282, 88, { dolgu: 'basic-soft', renk: 'basic', r: 10, yazi: ['Subcutaneous (SC)', 'Poor perfusion → absorption ↓'], yc: 'b k', lh: 22 })
            + S.kutu(28, 128, 282, 88, { dolgu: 'crit-soft', renk: 'crit', r: 10, yazi: ['Intramuscular (IM)', 'May fail with a short needle'], yc: 'b k', lh: 22 })
            + S.kutu(330, 128, 282, 88, { dolgu: 'accent-soft', renk: 'accent', r: 10, yazi: ['Intravenous (IV)', 'Difficult vascular access'], yc: 'b k', lh: 22 });
        },
      },
      {
        ad: 'Distribution and dose',
        metin: REF('IBW/LBM is used for lipophilic boluses (midazolam, fentanyl, propofol, thiopental) and LBM for hydrophilic non-depolarising agents; suxamethonium is dosed by TBW and remifentanil PK is similar. [[K1 s. 428–429]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
          return S.kutu(bx, 20, bw, 64, { dolgu: 'basic-soft', renk: 'basic', yazi: S.dar ? ['Lipophilic bolus → IBW or LBM', '(propofol, fentanil, midazolam)'] : ['Lipophilic bolus (propofol, fentanyl, midazolam, thiopental)', 'Vd ↑ → IBW or LBM instead of TBW'], yc: 'b k', lh: 19 })
            + S.kutu(bx, 102, bw, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: S.dar ? ['Non-depolarising agents (hydrophilic) → LBM', 'Suxamethonium: TBW · similar remifentanil kinetics'] : ['Hydrophilic non-depolarising agents → LBM', 'Exception: suxamethonium TBW · remifentanil PK similar'], yc: 'b k', lh: 19 });
        },
      },
      {
        ad: 'Metabolism and elimination',
        metin: REF('Fatty liver may increase or decrease hepatic clearance; comorbidities such as diabetic/hypertensive nephropathy affect renal elimination. [[K1 s. 429]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          return S.kutu(bx, 24, bw, 60, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Fatty infiltration of the liver → hepatic clearance ↑ or ↓', yc: 'b k' })
            + S.kutu(bx, 104, bw, 60, { dolgu: 'crit-soft', renk: 'crit', yazi: 'Diabetic / hypertensive nephropathy → renal elimination may be impaired', yc: 'b k' });
        },
      },
      {
        ad: 'Volatiles',
        metin: REF('Recovery time with volatile anaesthetics is similar in obese and non-obese patients; desflurane, the least lipophilic, has only a small advantage over isoflurane, the most lipophilic. [[K1 s. 429]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          return S.kutu(bx, 34, bw, 88, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Similar recovery times in obese and non-obese patients', 'Desflurane (least lipophilic) vs isoflurane: only a small advantage'], yc: 'b k', lh: 22 });
        },
      },
    ],
  });

  /* 5) TCI modelleri: James LBM formülünün yüksek VKİ'de paradoksal düşüşü */
  VIZ.f86_tci = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Behaviour of the James LBM formula at high BMI in the Schnider and Minto TCI models',
    secenek: { id: 'c', ad: 'Sex (James LBM)', liste: [{ d: 'e', ad: 'Male (threshold BMI 42)' }, { d: 'k', ad: 'Female (threshold BMI 37)' }] },
    x: { min: 20, max: 56, ad: 'BMI (kg/m²)', adimlar: [20, 30, 37, 42, 50, 56] },
    y: { min: 30, max: 85, ad: 'Calculated LBM (kg)', adimlar: [30, 45, 60, 75] },
    dikey: (p) => [p.c === 'e' ? { x: 42, ad: 'BMI 42 (M)', renk: 'crit' } : { x: 37, ad: 'BMI 37 (F)', renk: 'crit' }],
    egriler: [
      {
        renk: 'accent', w: 3, ad: 'James LBM (male, 175 cm)', adYer: 0.34,
        goster: (p) => p.c === 'e',
        f: (bmi) => { const h = 1.75, w = bmi * h * h; return 1.1 * w - 128 * Math.pow(w / 175, 2); },
      },
      {
        renk: 'clin', w: 3, ad: 'James LBM (female, 165 cm)', adYer: 0.3,
        goster: (p) => p.c === 'k',
        f: (bmi) => { const h = 1.65, w = bmi * h * h; return 1.07 * w - 148 * Math.pow(w / 165, 2); },
      },
    ],
    ek: (S, p, X, Y) => S.rozet(X(S.dar ? 40 : 45), Y(40), S.dar ? 'LBM ↓ → Schnider overdose / Minto underdose' : 'Paradoxical LBM ↓ → Schnider (propofol overdose) · Minto (remifentanil underdose)', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 275 : 405 }),
    okuma: (p) => REF(p.c === 'e'
      ? '<b>Male patient (threshold BMI 42 kg/m²).</b> The James formula used in the Schnider and Minto models estimates LBM accurately up to a BMI of 42. Above this threshold, the estimate falls paradoxically, leading to propofol overdosing with Schnider and remifentanil underdosing with Minto. [[K1 s. 429]]'
      : '<b>Female patient (threshold BMI 37 kg/m²).</b> In women with a BMI above 37, the LBM estimate from the James formula begins to fall paradoxically. For safe TIVA using the Schnider and Minto models, processed EEG should guide titration of the infusions. [[K1 s. 429]]'),
  });
})();
