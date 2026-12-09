/* Bölüm 78 · Açlık: nitel, etkileşimli şekiller. */
(function () {
  'use strict';
  const D78_VIZ = window.VIZ;
  const D78_RM = window.VIZ_YARDIM.RM;
  const D78_box = (S, x, y, w, h, text, color = 'accent') =>
    S.kutu(x, y, w, h, { yazi: text, renk: color, dolgu: color + '-soft', yc: 'k', lh: 20 });
  const D78_flow = (S, pts, t, color = 'accent', w = 2) =>
    S.ok(pts, { renk: color, w }) + (D78_RM ? '' : S.akis(pts, t, { renk: color, n: 3, r: 3.5 }));
  const D78_steps = (el, cfg) => {
    const stop = SEKIL.adim(el, cfg);
    // Kit hareketi durdurur; azaltılmış harekette özet/son adımı da seç.
    if (D78_RM) el.querySelector('[data-i="' + (cfg.adimlar.length - 1) + '"]').click();
    return stop;
  };

  const D78_hormonText = {
    tok: '<b>Fed.</b> Insulin high, glucagon low: glucose uptake and storage are favoured. Select the starvation state. [[K1 s. 384]]',
    ac: '<b>Starvation.</b> As glucose falls, insulin decreases and glucagon increases. The liver supplies glucose and lipolysis begins in adipose tissue; the priority is glucose for the brain and red blood cells. [[K1 s. 384]]',
    agir: '<b>Prolonged starvation.</b> Insulin very low, glucagon high: gluconeogenesis and ketone production come to the fore; amino acid release from muscle increases. [[K1 s. 384]]'
  };
  D78_VIZ.f78_hormon = (el) => SEKIL.sahne(el, {
    baslik: 'Hormone balance in the fed and starved states', vb: [640, 370], vbDar: [360, 540],
    secenek: { id: 'd', ad: 'State', liste: [{ d: 'tok', ad: 'Fed' }, { d: 'ac', ad: 'Starvation' }, { d: 'agir', ad: 'Prolonged starvation' }] },
    metin: (p) => D78_hormonText[p.d],
    ciz: (S, t, p) => {
      const cx = S.dar ? 180 : 150, y = 112;
      const tilt = p.d === 'tok' ? 22 : p.d === 'ac' ? -22 : -34;
      let s = S.t(cx, 24, 'Relative dominance of the hormones', { a: 'middle', c: 'b k' });
      s += S.cizgi([[cx - 86, y + tilt], [cx + 86, y - tilt]], { w: 4 });
      s += S.cizgi([[cx, y], [cx - 20, y + 44], [cx + 20, y + 44], [cx, y]], { renk: 'muted' });
      s += D78_box(S, cx - 142, y + tilt - 55, 112, 48, ['Insulin', p.d === 'tok' ? 'high' : p.d === 'ac' ? 'low' : 'very low'], 'basic');
      s += D78_box(S, cx + 30, y - tilt - 55, 112, 48, ['Glucagon', p.d === 'tok' ? 'low' : 'high'], 'warn');
      const x = S.dar ? 24 : 330, top = S.dar ? 200 : 22, w = S.dar ? 312 : 286;
      const labels = p.d === 'tok'
        ? [['Liver', 'Glucose is stored'], ['Adipose tissue', 'Storage'], ['Skeletal muscle', 'Glucose uptake']]
        : p.d === 'ac'
          ? [['Liver', 'Glycogenolysis → glucose'], ['Adipose tissue', 'Lipolysis'], ['Skeletal muscle', 'Insulin falls']]
          : [['Liver', 'Gluconeogenesis + ketones'], ['Adipose tissue', 'Fatty acids + glycerol'], ['Skeletal muscle', 'Amino acid release']];
      labels.forEach((a, i) => { s += D78_box(S, x, top + i * 70, w, 56, a, ['accent', 'warn', 'crit'][i]); });
      const gy = S.dar ? 438 : 266;
      s += D78_box(S, 24, gy, S.w - 48, 90,
        [p.d === 'tok' ? 'Plasma glucose → uptake / storage' : 'Plasma glucose is maintained', 'Brain + red blood cells:', 'Glucose requirement continues']);
      const path = [[x + w, top + 28], [x + w + 10, top + 28], [x + w + 10, gy - 12], [x + w - 25, gy - 12], [x + w - 25, gy - 2]];
      s += S.ok(p.d === 'tok' ? path.slice().reverse() : path, { renk: 'accent' });
      return s;
    }
  });

  const D78_evreText = [
    'Glucagon stimulates glycogenolysis in the liver; the glycogen store is exhausted within 48 h. [[K1 s. 384]]',
    'High glucagon and low insulin promote lipolysis. β-oxidation of fatty acids provides most of the energy early on; acetyl-CoA accumulating in the liver is converted to ketones. Glycerol enters gluconeogenesis. [[K1 s. 384]]',
    'Gluconeogenesis increases; its substrates are glycerol, lactate and amino acids. Very low insulin increases ketone production. [[K1 s. 384]]',
    'Tissues adapt to ketones, gluconeogenesis slowly decreases; ketones rise as high as 7 mmol/L and BMR falls. The contribution of amino acids increases. The explanation of the book\'s figure of 100–120 g/day for the brain is in the Atlas note below. [[K1 s. 384]]'
  ];
  D78_VIZ.f78_evre = (el) => D78_steps(el, {
    baslik: 'Changing fuel pathways in starvation', vb: [640, 480], vbDar: [360, 570], hareket: true, sure: 7,
    adimlar: ['24–48 h: glycogen', '24–48 h: fat', 'Following days', 'Following weeks'].map((ad, i) => ({
      ad, metin: D78_evreText[i], ciz: (S, t) => {
        const w = S.w, cx = w / 2, bw = S.dar ? 300 : 450, left = (w - bw) / 2;
        const times = ['24–48 hours', 'Days', 'Weeks'];
        let s = times.map((v, k) => D78_box(S, 8 + k * (w - 16) / 3, 8, (w - 28) / 3, 32, v, k === (i < 2 ? 0 : i - 1) ? 'accent' : 'basic')).join('');
        if (i === 0) {
          s += D78_box(S, left, 65, bw, 90, ['Liver', 'Glycogen → glucose']);
          s += S.kutu(left + 20, 132, bw - 40, 9, { dolgu: 'line', renk: 'line' });
          const remain = D78_RM ? 0 : Math.max(0, 1 - t / 7);
          if (remain) s += S.kutu(left + 20, 132, (bw - 40) * remain, 9, { dolgu: 'accent', renk: 'accent' });
          s += S.t(cx, 181, 'Glycogen exhausted in 48 h', { a: 'middle', c: 'k' });
          s += D78_flow(S, [[cx, 193], [cx, 240]], t);
          s += D78_box(S, left, 248, bw, 56, ['Blood', 'Plasma glucose']);
          s += D78_flow(S, [[cx, 310], [cx, 358]], t);
          s += D78_box(S, left, 366, bw, 64, ['Brain + red blood cells', 'Glucose use']);
        } else if (i === 1) {
          s += D78_box(S, left, 60, bw, 60, ['Adipose tissue: triglyceride', 'Lipolysis → fatty acids + glycerol'], 'warn');
          s += D78_flow(S, [[cx, 123], [cx, 170]], t, 'warn');
          s += D78_box(S, left, 177, bw, 68, ['Fatty acids → β-oxidation', 'Energy + acetyl-CoA ↑'], 'warn');
          s += D78_flow(S, [[cx, 250], [cx, 294]], t, 'warn');
          s += D78_box(S, left, 302, bw, 65, ['Liver mitochondria', 'Acetyl-CoA → ketone bodies'], 'clin');
          s += D78_flow(S, [[cx, 372], [cx, 404]], t, 'clin');
          s += S.t(cx, 429, 'Ketones → blood → tissues', { a: 'middle', c: 'b k', renk: 'clin' });
          s += S.t(cx, S.dar ? 476 : 463, 'Glycerol → gluconeogenesis', { a: 'middle', c: 'k', renk: 'warn' });
        } else {
          const small = (w - 40) / 3;
          [['Fat', 'Glycerol'], ['Blood', 'Lactate'], ['Muscle', 'Amino acids']].forEach((a, k) => {
            const x = 10 + k * (small + 10), col = ['warn', 'accent', 'crit'][k];
            s += D78_box(S, x, 66, small, 64, a, col);
            s += D78_flow(S, [[x + small / 2, 134], [x + small / 2, 157], [cx, 194]], t, col, i === 3 && k === 2 ? 4 : 2);
          });
          s += D78_box(S, left, 202, bw, 66, ['Liver', i === 2 ? 'Gluconeogenesis ↑' : 'Gluconeogenesis decreases']);
          s += D78_flow(S, [[cx - 60, 273], [cx - 60, 313]], t, 'accent', i === 2 ? 4 : 1.5);
          s += D78_flow(S, [[cx + 60, 273], [cx + 60, 313]], t, 'clin', i === 3 ? 5 : 3);
          s += D78_box(S, left, 320, bw, 66, ['Blood → tissues', i === 2 ? 'Glucose + ketones ↑' : 'Ketone use ↑; glucose use continues'], 'clin');
          s += S.t(cx, 414, i === 2 ? 'Insulin: very low' : 'Ketones ≤ 7 mmol/L · BMR ↓', { a: 'middle', c: 'b k' });
          if (i === 3) s += S.t(cx, 441, ['Brain: 100–120 g/day (book)', 'See the Atlas note below.'], { a: 'middle', c: 'k' });
        }
        return s;
      }
    }))
  });

  const D78_muscle = (x) => x <= 50 ? 100 - 0.3 * x : Math.max(0, 85 - 3 * (x - 50));
  const D78_curves = [
    { f: (x) => Math.max(0, 100 * (1 - x / 2)), renk: 'accent' },
    { f: (x) => Math.max(0, 100 * (1 - x / 50)), renk: 'warn' },
    { f: D78_muscle, renk: 'crit' },
    { f: (x) => 72 * Math.min(1, x / 21), renk: 'clin', kesik: true }
  ];
  D78_VIZ.f78_sure = (el) => SEKIL.grafik(el, {
    baslik: 'Schematic fuel stores and ketone trend', vb: [640, 360], vbDar: [380, 400],
    x: { min: 0, max: 70, ad: 'Duration of starvation (days)', adimlar: [0, 10, 20, 30, 40, 50, 60, 70] },
    y: { min: 0, max: 100, ad: 'Store (% of initial amount)', adimlar: [0, 50, 100] },
    param: [{ id: 'g', ad: 'Day', min: 0, max: 70, adim: 1, deger: 1, birim: 'day' }],
    egriler: D78_curves,
    dikey: (p) => [{ x: p.g }], yatay: () => [{ y: 50, renk: 'crit' }],
    bolgeler: () => [{ x1: 40, x2: 60, renk: 'warn-soft' }],
    noktalar: (p) => D78_curves.map((e) => ({ x: p.g, y: e.f(p.g), renk: e.renk })),
    ek: (S, p, X, Y) => {
      // Sabit açıklama alanı eğrilerin altındaki boş bölgede; uçta taşan etiket yok.
      let s = '';
      ['Glycogen', 'Fat', 'Muscle', 'Ketones*'].forEach((label, i) => {
        const x = X(7), y = Y(36) + i * 21;
        s += S.cizgi([[x, y - 4], [x + 24, y - 4]], { renk: D78_curves[i].renk, kesik: i === 3, w: 3 });
        s += S.t(x + 32, y, label, { c: 'k' });
      });
      s += S.t(X(50), Y(96), ['Fat depletion', '40–60 days'], { a: 'middle', c: 'k' });
      s += S.t(X(68), Y(50) + 19, 'Half of initial muscle mass', { a: 'end', c: 'k', renk: 'crit' });
      return s;
    },
    okuma: (p) => {
      let m;
      if (D78_muscle(p.g) <= 50) m = 'The schematic curve shows that half the initial muscle mass remains: the respiratory muscles cannot clear secretions and pneumonia may develop. This day is not a prediction of time of death. [[K1 s. 385]]';
      else if (p.g >= 40) m = 'In a 70-kg man the fat store lasts 40–60 days. The use of muscle amino acids increases. In severe starvation only life-saving movement remains; as sympathetic activity decreases, control of temperature and blood pressure becomes difficult. [[K1 s. 384–385]]';
      else if (p.g >= 21) m = 'Tissues adapt to ketones; ketones reach at most 7 mmol/L and BMR is low. Unnecessary movement decreases. [[K1 s. 384]]';
      else if (p.g > 2) m = 'Glycogen is exhausted; gluconeogenesis and ketone production increase. [[K1 s. 384]]';
      else m = p.g === 2 ? '48 h: liver glycogen is exhausted; lipolysis and β-oxidation provide energy. [[K1 s. 384]]' : 'Liver glycogen falls; lipolysis and β-oxidation provide energy early on. [[K1 s. 384]]';
      return '<b>Day ' + p.g + '.</b> ' + m + '<br><b>*Ketones:</b> the dashed line is a qualitative trend only; it cannot be read from the percentage axis.';
    }
  });

  D78_VIZ.f78_eras = (el) => SEKIL.sahne(el, {
    baslik: 'Preoperative fasting and carbohydrate loading', vb: [640, 440], vbDar: [360, 620],
    secenek: { id: 's', ad: 'Approach', liste: [{ d: 'gel', ad: 'Traditional fasting' }, { d: 'kh', ad: 'Carbohydrate loading' }] },
    metin: (p) => p.s === 'gel'
      ? '<b>Traditional.</b> At least 6 h of fasting, often longer; this is added to the insulin resistance and protein breakdown caused by surgery. [[K1 s. 385]]'
      : '<b>Carbohydrate loading.</b> A carbohydrate drink up to 2 h before surgery: insulin resistance and muscle loss are reduced, and the risk of aspiration is not increased. The protein-sparing effect is thought to depend on insulin preventing protein breakdown. [[K1 s. 385]]',
    ciz: (S, t, p) => {
      const kh = p.s === 'kh', w = S.w;
      let s = S.t(20, 25, 'Night', { c: 'k' }) + S.t(w - 20, 25, 'Induction', { a: 'end', c: 'k' });
      s += S.ok([[24, 44], [w - 24, 44]], { renk: 'muted' });
      s += D78_box(S, 20, 60, w - 40, 66, kh ? ['Carbohydrate drink', 'Up to 2 h before'] : ['Fasting ≥ 6 h', 'Often longer'], kh ? 'ok' : 'basic');
      const bw = S.dar ? 320 : 290;
      const rows = [
        ['Insulin resistance', kh ? 'decreases' : 'increases', kh ? 0.3 : 0.85],
        ['Muscle loss', kh ? 'decreases' : 'increases', kh ? 0.3 : 0.85],
        ['Aspiration risk', kh ? 'does not increase' : 'comparison', 0.5]
      ];
      rows.forEach((r, i) => {
        const y = 156 + 54 * i, col = i === 2 ? 'basic' : kh ? 'ok' : 'crit';
        s += S.t(22, y, r[0], { c: 'k' }) + S.t(20 + bw, y, r[1], { a: 'end', c: 'k', renk: col });
        s += S.kutu(22, y + 10, bw - 4, 10, { dolgu: 'line', renk: 'line' });
        s += S.kutu(22, y + 10, (bw - 4) * r[2], 10, { dolgu: col, renk: col });
      });
      s += S.t(22, 320, ['Hyperglycaemia: a consequence of surgery.', 'The difference with loading is not quantified here.'], { c: 'k' });
      const px = S.dar ? 20 : 334, py = S.dar ? 364 : 146, pw = S.dar ? 320 : 286;
      s += D78_box(S, px, py, pw, 170, ['Enhanced recovery bundle', 'Neuraxial block', 'Early mobilisation', 'Carbohydrate loading', '↓ Length of stay and complications'], 'ok');
      s += S.t(w / 2, S.dar ? 570 : 398, kh ? 'Insulin → suppresses protein breakdown' : 'The indicators are a qualitative comparison', { a: 'middle', c: 'k' });
      return s;
    }
  });

  const D78_refeedText = [
    'Insulin is very low. Go to the next step to see what happens when feeding resumes. [[K1 s. 385]]',
    'Plasma glucose rises; pancreatic β cells release a very large amount of insulin. [[K1 s. 385]]',
    'Insulin increases the cellular uptake of glucose, K⁺, Mg²⁺ and phosphate; plasma levels fall rapidly. The syndrome usually begins a few days after feeding resumes. [[K1 s. 385]]',
    'Excessive Na⁺ and water retention of unknown mechanism increases extracellular fluid volume; it may precipitate left ventricular failure. [[K1 s. 385]]',
    'Carbohydrate raises the RQ. A respiratory system weakened by muscle breakdown must increase alveolar ventilation (V̇A) to eliminate the extra CO₂ produced. [[K1 s. 385]]',
    'Feeding is started slowly and electrolyte disturbances are corrected aggressively. Patients who have gone without food for ≥ 5 days are at risk, including emergency surgical patients and those in intensive care. [[K1 s. 385]]'
  ];
  D78_VIZ.f78_yeniden = (el) => D78_steps(el, {
    baslik: 'Shifts into cells and strain on organs during refeeding', vb: [640, 500], vbDar: [360, 570], hareket: true, sure: 7,
    adimlar: ['In starvation', 'Feeding', 'Shift into cells', 'Fluid and heart', 'Respiration', 'Treatment'].map((ad, i) => ({
      ad, metin: D78_refeedText[i], ciz: (S, t) => {
        const w = S.w, cx = w / 2, cy = 246, radius = S.dar ? 66 : 76;
        let s = D78_box(S, 20, 10, w - 40, 66, ['Pancreatic β cell', i === 0 ? 'Insulin very low' : i === 5 ? 'Feed slowly · correct electrolytes' : 'Feeding → glucose ↑ → insulin ↑'], i === 5 ? 'ok' : 'basic');
        s += D78_flow(S, [[cx, 82], [cx, 141]], i ? t : 0, 'basic', i === 0 ? 1 : 4);
        s += S.t(cx + 10, 117, 'Insulin', { c: 'k', renk: 'basic' });
        s += S.t(20, 155, 'Plasma', { c: 'b k' });
        s += S.daire(cx, cy, radius, { renk: 'basic', dolgu: 'basic-soft' });
        s += S.t(cx, cy - 6, ['Intracellular', i >= 2 ? 'Uptake ↑' : ''], { a: 'middle', c: 'b k' });
        const items = [
          ['Glucose', 20, 172, cx - radius, cy - 28, 'accent'],
          ['K⁺', w - 96, 172, cx + radius, cy - 28, 'crit'],
          ['Mg²⁺', 20, 294, cx - radius, cy + 28, 'crit'],
          ['Phosphate', w - 96, 294, cx + radius, cy + 28, 'crit']
        ];
        items.forEach(([label, x, y, ex, ey, color]) => {
          s += D78_box(S, x, y, 76, 38, label, color);
          if (i >= 2 && i !== 5) s += D78_flow(S, [[x + 38, y < cy ? y + 40 : y - 4], [ex, ey]], t, color);
        });
        const outcome = [
          ['Baseline: low insulin', 'No feeding yet'],
          ['Nutrients → plasma glucose ↑', 'Insulin secretion rises markedly'],
          ['Plasma phosphate ↓ · K⁺ ↓ · Mg²⁺ ↓', 'Hypophosphataemia · hypokalaemia', 'Hypomagnesaemia'],
          ['Na⁺ + water retention', 'Extracellular fluid ↑', 'Risk of left ventricular failure'],
          ['Carbohydrate → RQ ↑ → CO₂ ↑', 'Weak respiratory muscles', 'V̇A must increase'],
          ['Start feeding slowly', 'Replace K⁺ · Mg²⁺ · phosphate', 'Monitor fluid balance and cardiac and respiratory function']
        ][i];
        s += D78_box(S, 20, 370, w - 40, 98, outcome, i === 5 ? 'ok' : i >= 2 ? 'crit' : 'basic');
        if (i === 5) s += S.ok([[35, 366], [35, 342]], { renk: 'ok' }) + S.ok([[w - 35, 366], [w - 35, 342]], { renk: 'ok' });
        if (S.dar) s += S.t(cx, 512, i === 5 ? 'At risk: ≥ 5 days of starvation' : 'Follow the mechanism in the next step', { a: 'middle', c: 'k' });
        return s;
      }
    }))
  });

  const D78_systems = [
    ['sol', 'Respiration', 'Alkalosis · bradypnoea', 'Purging may cause metabolic alkalosis; the respiratory centre partly compensates with bradypnoea.', '[[K1 s. 385]]', 0, 105],
    ['kalp', 'Cardiovascular', 'Blood pressure ↓ · arrhythmia', 'Sympathetic outflow is reduced: hypotension and bradycardia. Electrolytes affect the ECG; perioperative arrhythmias and impaired contractility may occur. Excess fluid may lead to heart failure.', '[[K1 s. 385]]', 12, 123],
    ['sin', 'Gastrointestinal', 'Full stomach', 'Vomiting may cause salivary gland hyperplasia, dental caries, oesophageal stricture and Mallory–Weiss tears. Gastric emptying is prolonged: full stomach, rapid sequence induction. The book states that refeeding syndrome is almost universal.', '[[K1 s. 385]]', 10, 158],
    ['bob', 'Renal', 'Electrolytes · GFR ↓', 'Disturbances of K⁺, Mg²⁺, Ca²⁺ and Cl⁻, especially with diuretic and laxative misuse; glomerular filtration is often impaired.', '[[K1 s. 385–386]]', -18, 176],
    ['isi', 'Temperature', 'Hypothermia', 'Little subcutaneous fat and inadequate shivering predispose to hypothermia. In addition to routine warming, the theatre temperature may need to be raised.', '[[K1 s. 386]]', 38, 90],
    ['poz', 'Positioning', 'Nerve injury', 'Loss of the fat pad predisposes to peripheral nerve injury; careful positioning and padding are needed.', '[[K1 s. 386]]', -57, 158],
    ['ilac', 'Drugs', 'Free drug ↑', 'Low plasma protein increases the free drug fraction: the dose is adjusted for this and for weight. A low BMR and impaired renal function may reduce clearance; hypokalaemia and hypocalcaemia may prolong neuromuscular block.', '[[K1 s. 386]]', 58, 187]
  ];
  D78_VIZ.f78_anoreksi = (el) => {
    el.classList.add('f78-harita');
    return SEKIL.sahne(el, {
    baslik: 'Anaesthetic risks in anorexia by system', vb: [640, 380], vbDar: [360, 530],
    secenek: { id: 's', ad: 'Select a system', liste: D78_systems.map((a) => ({ d: a[0], ad: a[1] })) },
    metin: (p) => { const a = D78_systems.find((v) => v[0] === p.s); return '<b>' + a[1] + '.</b> ' + a[3] + ' ' + a[4]; },
    ciz: (S, t, p) => {
      const cx = S.dar ? 180 : 320;
      let s = S.daire(cx, 42, 23, { renk: 'muted', dolgu: 'basic-soft' });
      s += S.cizgi([[cx - 22, 72], [cx - 30, 134], [cx - 18, 205], [cx + 18, 205], [cx + 30, 134], [cx + 22, 72], [cx - 22, 72]], { renk: 'muted', dolgu: 'basic-soft' });
      s += S.cizgi([[cx - 22, 80], [cx - 57, 158], [cx - 58, 192]], { renk: 'muted', w: 7 });
      s += S.cizgi([[cx + 22, 80], [cx + 57, 158], [cx + 58, 192]], { renk: 'muted', w: 7 });
      s += S.cizgi([[cx - 13, 205], [cx - 24, 267]], { renk: 'muted', w: 9 });
      s += S.cizgi([[cx + 13, 205], [cx + 24, 267]], { renk: 'muted', w: 9 });
      D78_systems.forEach((a, i) => {
        const selected = a[0] === p.s, col = selected ? 'accent' : 'basic';
        s += S.daire(cx + a[5], a[6], selected ? 10 : 5, { renk: col, dolgu: selected ? 'accent' : 'paper' });
        if (!S.dar) {
          const x = i % 2 === 0 ? 12 : 424, y = 14 + Math.floor(i / 2) * 86;
          s += S.cizgi([[cx + a[5], a[6]], [i % 2 === 0 ? x + 204 : x, y + 30]], { renk: col, soluk: !selected });
          s += D78_box(S, x, y, 204, 64, [a[1], a[2]], col);
        } else {
          const x = 10 + (i % 2) * 176, y = 286 + Math.floor(i / 2) * 58;
          s += D78_box(S, x, y, 164, 50, [a[1], a[2]], col);
        }
      });
      return s;
    }
    });
  };
})();
