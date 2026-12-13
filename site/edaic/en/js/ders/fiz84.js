/* Bölüm 84 · Pediatrik fizyoloji — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = window.REF || ((s) => s);

  /* 1) Hava yolu farkları ve yaşa göre ETT hesaplayıcı */
  VIZ.f84_havayolu = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 350],
    baslik: 'Paediatric airway and ETT size',
    secenek: { id: 'm', ad: 'View', liste: [{ d: 'ett', ad: 'ETT size by age' }, { d: 'anat', ad: 'Anatomical differences' }] },
    param: [{ id: 'yas', ad: 'Child\'s age', min: 1, max: 10, adim: 1, deger: 4, birim: 'yr' }],
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 540, bx = cx - bw / 2;
      let s = '';
      if (p.m === 'ett') {
        const kafsiz = (p.yas / 4 + 4).toFixed(2);
        const kafli = (p.yas / 4 + 3.5).toFixed(2);
        const r = 10 + p.yas * 1.4;
        if (!S.dar) {
          s += S.kutu(bx, 28, 256, 152, { dolgu: 'basic-soft', renk: 'basic', r: 12 });
          s += S.t(bx + 128, 56, 'Uncuffed ETT: (age/4) + 4', { a: 'middle', c: 'b k', renk: 'basic' });
          s += S.daire(bx + 128, 108, r, { dolgu: 'paper', renk: 'basic', w: 2.5 });
          s += S.t(bx + 128, 113, kafsiz + ' mm', { a: 'middle', c: 'b k' });
          s += S.t(bx + 128, 162, 'Slight air leak at positive pressure', { a: 'middle', c: 'k m' });

          s += S.kutu(bx + 284, 28, 256, 152, { dolgu: 'accent-soft', renk: 'accent', r: 12 });
          s += S.t(bx + 412, 56, 'Cuffed ETT: (age/4) + 3.5', { a: 'middle', c: 'b k', renk: 'accent' });
          s += S.daire(bx + 412, 108, r + 6, { dolgu: 'warn-soft', renk: 'warn', w: 1.5 });
          s += S.daire(bx + 412, 108, r - 3, { dolgu: 'paper', renk: 'accent', w: 2.5 });
          s += S.t(bx + 412, 113, kafli + ' mm', { a: 'middle', c: 'b k' });
          s += S.t(bx + 412, 162, 'Low-pressure cuff · narrower internal diameter', { a: 'middle', c: 'k m' });
        } else {
          s += S.kutu(bx, 20, bw, 110, { dolgu: 'basic-soft', renk: 'basic', r: 12, yazi: ['Uncuffed ETT: (age/4) + 4', kafsiz + ' mm · slight air leak'], yc: 'b k', lh: 22 });
          s += S.kutu(bx, 146, bw, 110, { dolgu: 'accent-soft', renk: 'accent', r: 12, yazi: ['Cuffed ETT: (age/4) + 3.5', kafli + ' mm · low-pressure cuff (R ↑)'], yc: 'b k', lh: 22 });
        }
        s += S.rozet(cx, S.dar ? 302 : 232, S.dar ? 'Cricoid oedema → R ∝ 1/r⁴ (rises rapidly)' : 'Hagen–Poiseuille (R ∝ 1/r⁴): slight oedema at the cricoid ring multiplies resistance', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 336 : 485 });
      } else {
        const items = [
          ['Neutral head position', 'Large occiput · short neck · large tongue · U-shaped epiglottis', 'basic'],
          ['Obligate nasal breathing', 'First 4 months: risk of nasal obstruction from secretions or an NG tube', 'warn'],
          ['Larynx C3 / C4 · Trachea ~4 cm', 'Similar right and left bronchial angles · secure the ETT to the maxilla', 'accent'],
          ['Narrowest point: cricoid ring', 'Loosely attached pseudostratified epithelium → prone to oedema', 'crit'],
        ];
        items.forEach(([h, sub, col], i) => {
          const y = 16 + i * (S.dar ? 80 : 66);
          s += S.kutu(bx, y, bw, S.dar ? 70 : 56, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 19 });
        });
      }
      return s;
    },
    metin: (p) => {
      const kafsiz = (p.yas / 4 + 4).toFixed(2);
      const kafli = (p.yas / 4 + 3.5).toFixed(2);
      return REF(p.m === 'ett'
        ? `<b>ETT by age (${p.yas} years).</b> Uncuffed ETT = (age/4) + 4 = ${kafsiz} mm; modern low-pressure high-volume cuffed ETT = (age/4) + 3.5 = ${kafli} mm (half a size smaller, higher resistance). [[K1 s. 418–419]]`
        : '<b>Anatomical differences.</b> Large occiput (neutral position), obligate nasal breathing (<4 months), U-shaped epiglottis, C3/C4 larynx, trachea as short as 4 cm and the cricoid ring as the narrowest point. [[K1 s. 418]]');
    },
  });

  /* 2) Solunum rezervi: yenidoğan vs erişkin */
  VIZ.f84_solunum = (el) => SEKIL.sahne(el, {
    vb: [640, 280], vbDar: [380, 340],
    baslik: 'Comparison of neonatal and adult respiratory physiology',
    secenek: { id: 'm', ad: 'Focus', liste: [{ d: 'o2', ad: 'O₂ consumption and ventilation' }, { d: 'frc', ad: 'FRC, CC and fatigue' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      if (p.m === 'o2') {
        const barW = S.dar ? 130 : 210, xBar = S.dar ? 170 : 270;
        const rows = [
          ['Neonatal O₂ consumption', '6 mL/kg/min', 1.0, 'crit'],
          ['Adult O₂ consumption', '3 mL/kg/min', 0.5, 'basic'],
          ['Tidal volume (both)', '6–8 mL/kg', 0.65, 'ok'],
        ];
        rows.forEach(([ad, val, fr, col], i) => {
          const y = 32 + i * 58;
          s += S.t(bx + 4, y + 17, S.dar ? ad.replace('O₂ consumption', 'V̇O₂') : ad, { c: 'b k' });
          s += S.kutu(xBar, y, barW, 24, { dolgu: 'bg', renk: 'line', r: 6 });
          s += S.kutu(xBar, y, barW * fr, 24, { dolgu: col + '-soft', renk: col, r: 6 });
          s += S.t(xBar + barW + 8, y + 17, val, { c: 'b k', renk: col });
        });
        s += S.rozet(cx, S.dar ? 256 : 236, S.dar ? 'Higher respiratory rate → higher V̇A' : 'Tidal volume is similar; a higher respiratory rate meets the increased V̇A requirement', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 320 : 475 });
      } else {
        const items = [
          ['Soft horizontal ribs', 'Chest wall compliance ↑ · No bucket-handle movement → intercostal recession', 'warn'],
          ['Low FRC and effect of GA', 'Vocal cord adduction and inspiratory tone are lost under GA', 'crit'],
          ['CC > FRC (neonate)', 'Small airway closure → marked V̇/Q̇ mismatch', 'accent'],
          ['Paucity of type I muscle fibres', 'Diaphragm and intercostals tire quickly under high workload', 'basic'],
        ];
        items.forEach(([h, sub, col], i) => {
          const y = 16 + i * (S.dar ? 78 : 64);
          s += S.kutu(bx, y, bw, S.dar ? 68 : 54, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 19 });
        });
      }
      return s;
    },
    metin: (p) => REF(p.m === 'o2'
      ? '<b>O₂ consumption and ventilation.</b> The neonate\'s O₂ consumption is twice the adult\'s (6 vs 3 mL/kg/min); because VT is similar (6–8 mL/kg), a higher respiratory rate provides the increased V̇A. [[K1 s. 419]]'
      : '<b>FRC, CC and fatigue.</b> Soft ribs lower FRC, CC > FRC creates V̇/Q̇ mismatch, and the paucity of type I fibres tires the respiratory muscles quickly; desaturation under GA is very rapid. [[K1 s. 419]]'),
  });

  /* 3) Kardiyovasküler: yaşla KH ve SKB eğrisi */
  VIZ.f84_kardiyo = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Typical heart rate and systolic blood pressure by age',
    x: { min: 0, max: 18, ad: 'Age (years)', adimlar: [0, 1, 5, 10, 15, 18] },
    y: { min: 40, max: 140, ad: 'HR (beats/min) · SBP (mmHg)', adimlar: [60, 80, 100, 120, 140] },
    yatay: () => [{ y: 60, ad: 'Neonate <60/min = CPR', renk: 'crit' }],
    egriler: [
      {
        renk: 'accent', w: 3, ad: 'Heart rate (120→75)', adYer: 0.42,
        f: (x) => 75 + 45 * Math.exp(-x / 6.5),
      },
      {
        renk: 'basic', w: 3, ad: 'Systolic BP (70→120)', adYer: 0.68,
        f: (x) => 120 - 50 * Math.exp(-x / 6.5),
      },
    ],
    noktalar: () => [
      { x: 0, y: 120, renk: 'accent' },
      { x: 0, y: 70, renk: 'basic' },
    ],
    ek: (S, p, X, Y) => S.rozet(X(11.5), Y(130), S.dar ? 'Cardiac index +30–60% · Fixed SV' : 'Neonatal cardiac index +30–60% · Fixed SV (HR-dependent cardiac output)', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 255 : 375 }),
    okuma: () => REF('<b>HR and SBP with age.</b> Typical heart rate falls from 120/min in the neonate to 75/min in the adult, while systolic pressure rises from 70 mmHg to 120 mmHg; because of the fixed SV, an HR <60/min in the neonate is an indication for CPR, and in hypoxic bradycardia the first treatment is O₂ + ventilation. [[K1 s. 419–420]]'),
  });

  /* 4) SSS, böbrek, hematoloji ve karaciğer (4 adım) */
  VIZ.f84_organlar = (el) => SEKIL.adim(el, {
    vb: [640, 270], vbDar: [380, 320], hareket: false, oto: false,
    baslik: 'Maturation of the CNS, kidneys, blood and liver in children',
    adimlar: [
      {
        ad: 'CNS and spinal cord',
        metin: REF('The anterior fontanelle and sutures partly compensate for raised ICP; the immature BBB increases sensitivity to opioids/barbiturates; the spinal cord ends at L3 (neonate) → L2/3 (1 year) → L1/2 (~8 years). [[K1 s. 420]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 24, bw, 62, { dolgu: 'basic-soft', renk: 'basic', yazi: S.dar ? ['Anterior fontanelle + sutures (compensation for raised ICP)', 'Immature BBB: increased sensitivity to opioids and barbiturates'] : ['Anterior fontanelle + suture separation (compensation for raised ICP)', 'Immature BBB → passage of bilirubin, opioids, barbiturates ↑'], yc: 'b k', lh: 19 });
          s += S.kutu(bx, 108, bw, 66, { dolgu: 'accent-soft', renk: 'accent', yazi: S.dar ? ['Spinal cord: L3 → L2/3 (1 y) → L1/2 (8 y)', 'LA penetration ↑ · hypotension uncommon'] : ['Spinal cord termination: L3 (neonate) → L2/3 (1 year) → L1/2 (~8 years)', 'Incomplete myelination: LA penetration ↑ · hypotension uncommon with block'], yc: 'b k', lh: 19 });
          return s;
        },
      },
      {
        ad: 'Kidney (2 years)',
        metin: REF('Renal function reaches the adult level at 2 years; infant GFR is half the adult\'s (65 vs 120 mL/min), urinary concentrating ability is limited in the first week, and preterm neonates cannot excrete a Na⁺ load. [[K1 s. 420]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 24, bw, 62, { dolgu: 'warn-soft', renk: 'warn', yazi: S.dar ? ['Infant GFR ~65 vs 120 (1.73 m²)', 'Adult renal function ~2 years'] : ['Infant GFR ~65 vs adult 120 mL/min (1.73 m²)', 'Adult renal function at ~2 years'], yc: 'b k', lh: 19 });
          s += S.kutu(bx, 108, bw, 72, { dolgu: 'crit-soft', renk: 'crit', yazi: S.dar ? ['Limited urinary concentrating ability in the first week', 'Preterm neonates cannot excrete a large Na⁺ load'] : ['Limited urinary concentrating ability in the first week → limited water conservation', 'Preterm neonates cannot increase Na⁺ excretion with excess crystalloid'], yc: 'b k', lh: 19 });
          return s;
        },
      },
      {
        ad: 'Haematology',
        metin: REF('Hb ~180 g/L at birth (+10–20 g/L due to haemoconcentration) → 100 g/L at month 3; blood volume 90 → 80 → 70 mL/kg; vitamin K (F II, VII, IX, X) is given prophylactically. [[K1 s. 420]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 20, bw, 62, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Hb: ~180 g/L (+10–20) → 100 g/L at month 3 → puberty', 'Blood volume: 90 (neonate) → 80 (6 months) → 70 mL/kg (1 year)'], yc: 'b k', lh: 19 });
          s += S.kutu(bx, 104, bw, 70, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Vitamin K deficiency (little placental transfer, low in breast milk)', 'Factors II, VII, IX, X ↓ → prophylactic vitamin K'], yc: 'b k', lh: 19 });
          return s;
        },
      },
      {
        ad: 'Liver',
        metin: REF('Insufficient glucuronosyltransferase raises unconjugated bilirubin and creates a risk of kernicterus; drugs metabolised by phase 1–2 reactions (barbiturates, opioids) have prolonged effects. [[K1 s. 420]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 24, bw, 66, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Low glucuronosyltransferase → unconjugated bilirubin ↑', 'Crossing the immature BBB → risk of kernicterus'], yc: 'b k', lh: 19 });
          s += S.kutu(bx, 112, bw, 64, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Slow phase 1 and 2 metabolism → prolonged effects of barbiturates and opioids', '(The book states adult function at 3 months; see Atlas note)'], yc: 'b k', lh: 19 });
          return s;
        },
      },
    ],
  });

  /* 5) Sıvı bölmeleri (TBW/ECF) ve metabolizma/ısı */
  VIZ.f84_metab = (el) => SEKIL.sahne(el, {
    vb: [640, 280], vbDar: [380, 340],
    baslik: 'Fluid compartments, BMR and thermoregulation by age',
    secenek: { id: 'm', ad: 'Focus', liste: [{ d: 'sivi', ad: 'Fluid compartments (TBW and ECF)' }, { d: 'isi', ad: 'BMR and thermoregulation' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      if (p.m === 'sivi') {
        const barW = S.dar ? 130 : 210, xBar = S.dar ? 170 : 265;
        const rows = [
          ['Preterm TBW', '85%', 0.85, 'accent'],
          ['Term neonate TBW', '75%', 0.75, 'basic'],
          ['Adult TBW', '60%', 0.60, 'muted'],
          ['Neonate / Adult ECF', '40% / 20%', 0.40, 'warn'],
        ];
        rows.forEach(([ad, val, fr, col], i) => {
          const y = 24 + i * 50;
          s += S.t(bx + 4, y + 17, S.dar ? ad.replace('Term neonate', 'Term neonate').replace('Neonate / Adult', 'Neonate / Adult') : ad, { c: 'b k' });
          s += S.kutu(xBar, y, barW, 22, { dolgu: 'bg', renk: 'line', r: 5 });
          s += S.kutu(xBar, y, barW * fr, 22, { dolgu: col + '-soft', renk: col, r: 5 });
          s += S.t(xBar + barW + 8, y + 17, val, { c: 'b k', renk: col });
        });
        s += S.rozet(cx, S.dar ? 268 : 244, S.dar ? 'Rapid dehydration when fasted (evaporation + V̇E)' : 'Rapid dehydration when fasted: high surface/weight ratio, high V̇E, low concentrating ability', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 336 : 515 });
      } else {
        const items = [
          ['BMR: 50 vs 25 kcal/kg/day', 'Gas exchange ≤25% of BMR · Risk of hypoglycaemia (IV glucose)', 'warn'],
          ['Non-shivering thermogenesis', 'Uncoupled oxidation in brown fat → O₂ consumption ↑', 'accent'],
          ['Main heat loss under GA: radiation', 'Hypothermia → acidosis, respiratory depression, CO ↓ (warm theatre)', 'crit'],
        ];
        items.forEach(([h, sub, col], i) => {
          const y = 24 + i * (S.dar ? 94 : 78);
          s += S.kutu(bx, y, bw, S.dar ? 80 : 66, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 20 });
        });
      }
      return s;
    },
    metin: (p) => REF(p.m === 'sivi'
      ? '<b>Fluid compartments.</b> Total body water reaches 85% in preterm neonates and 75% in the term neonate (adult 60%), and ECF reaches 40% in the neonate (adult 20%); dehydration when fasted is very rapid. [[K1 s. 421]]'
      : '<b>BMR and thermoregulation.</b> The neonatal BMR is twice the adult\'s (50 vs 25 kcal/kg/day); non-shivering thermogenesis in brown fat increases O₂ consumption, and the main heat loss under GA is radiation. [[K1 s. 420–421]]'),
  });

  /* 6) Yaşa göre volatil MAC seyri */
  VIZ.f84_pk = (el) => SEKIL.grafik(el, {
    vb: [640, 300], vbDar: [380, 320],
    baslik: 'Volatile anaesthetic MAC by age',
    x: { min: 0, max: 16, ad: 'Age (years · 0: birth, 0.5: infant, 15: adolescent)', adimlar: [0, 1, 4, 8, 12, 16] },
    y: { min: 80, max: 165, ad: 'Relative to adult MAC (%)', adimlar: [100, 125, 150] },
    yatay: () => [{ y: 100, ad: 'Adult MAC (100%)', renk: 'muted' }],
    egriler: [
      {
        renk: 'accent', w: 3, ad: 'Volatile anaesthetic MAC', adYer: 0.55,
        f: (x) => (x < 0.5 ? 100 + 100 * x : 100 + 50 * Math.exp(-(x - 0.5) / 5.5)),
      },
    ],
    noktalar: () => [{ x: 0, y: 100, renk: 'basic' }, { x: 0.5, y: 150, renk: 'warn' }],
    ek: (S, p, X, Y) => S.t(X(1.3), Y(155), 'Infant +50%', { c: 'b k', renk: 'warn' }) + S.rozet(X(S.dar ? 8.8 : 10.2), Y(136), S.dar ? 'Small FRC + high V̇A → rapid inhalational induction' : 'Small FRC + high CBF and V̇A → rapid gas induction and emergence', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 240 : 385 }),
    okuma: () => REF('<b>Volatile anaesthetic MAC by age.</b> MAC is the same as the adult\'s at birth, rises by 50% in infancy and falls gradually to the adult level by adolescence; a small FRC, high CBF and high V̇A speed up gas induction. [[K1 s. 421]]'),
  });
})();
