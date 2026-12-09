/* Bölüm 85 · Yaşlanma fizyolojisi — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = window.REF || ((s) => s);

  /* 1) Yaşla akciğer hacimleri (CC vs FRC) ve toplam solunum kompliyansı */
  VIZ.f85_solunum = (el) => { const C = {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Lung volumes and closing capacity with ageing',
    secenek: { id: 'm', ad: 'Graph', liste: [{ d: 'hacim', ad: 'Volumes (CC vs FRC)' }, { d: 'komp', ad: 'Pressure–volume (compliance)' }] },
    x: { min: 20, max: 80, ad: 'Age (years)', adimlar: [20, 30, 45, 60, 80] },
    y: { min: 0, max: 6.2, ad: 'Volume (L, schematic)', adimlar: [0, 2, 4, 6] },
    yatay: (p) => (p.m === 'hacim' ? [{ y: 5.8, ad: 'TLC (~constant)', renk: 'muted' }] : []),
    dikey: (p) => (p.m === 'hacim' ? [{ x: 45, ad: '45 years: supine CC > FRC', renk: 'crit' }] : []),
    egriler: [
      {
        renk: 'crit', w: 3, ad: 'Closing capacity (CC)', adYer: 0.72,
        goster: (p) => p.m === 'hacim',
        f: (x) => 1.6 + 0.036 * (x - 20),
      },
      {
        renk: 'basic', w: 3, ad: 'FRC (supine)', adYer: 0.25,
        goster: (p) => p.m === 'hacim',
        f: (x) => 2.3 + 0.008 * (x - 20),
      },
      {
        renk: 'warn', w: 2.5, kesik: true, ad: 'RV (increases)', adYer: 0.75,
        goster: (p) => p.m === 'hacim',
        f: (x) => 1.2 + 0.017 * (x - 20),
      },
      {
        renk: 'ok', w: 3, ad: '20 years (steeper slope)', adYer: 0.65,
        goster: (p) => p.m === 'komp',
        f: (x) => 1.2 + 4.4 / (1 + Math.exp(-(x - 44) / 9)),
      },
      {
        renk: 'crit', w: 3, ad: '70 years (flatter = lower total compliance)', adYer: 0.55,
        goster: (p) => p.m === 'komp',
        f: (x) => 2.1 + 3.1 / (1 + Math.exp(-(x - 48) / 14)),
      },
    ],
    /* x ekseni görünüme göre: hacim = yaş; kompliyans = intraplevral basınç (şematik, sayısız) */
    bolgeler: (p) => { C.x.ad = p.m === 'komp' ? 'Intrapleural pressure (schematic; more negative to the right)' : 'Age (years)'; C.x.adimlar = p.m === 'komp' ? [] : [20, 30, 45, 60, 80]; return []; },
    noktalar: (p) => (p.m === 'hacim' ? [{ x: 45, y: 2.5, renk: 'crit' }] : []),
    okuma: (p) => REF(p.m === 'hacim'
      ? '<b>Lung volumes (20–80 years).</b> With loss of elastic fibres, RV, FRC and especially closing capacity (CC) increase; in the supine position CC exceeds FRC at about 45 years of age, causing V̇/Q̇ mismatch. [[K1 s. 422–423]]'
      : '<b>Total respiratory compliance (schematic).</b> Although loss of alveolar elastic fibres increases lung compliance, total respiratory compliance (slope) falls with age because of the stiffening chest wall, and RV rises. [[K1 s. 422–423]]'),
  }; return SEKIL.grafik(el, C); };

  /* 2) Kardiyovasküler mekanizmalar */
  VIZ.f85_kardiyo = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 350], hareket: true, sure: 6,
    baslik: 'Cardiovascular changes in the elderly',
    secenek: {
      id: 'm', ad: 'Mechanism',
      liste: [
        { d: 'aort', ad: 'Stiff aorta and wave' },
        { d: 'lv', ad: 'LVH, AF and venous stiffness' },
        { d: 'beta', ad: 'β-response and CO (−1%/year)' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      if (p.m === 'aort') {
        s += S.kutu(bx, 22, bw, 62, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Stiffened aorta → Systolic hypertension', 'The LV generates a higher pressure for the same stroke volume'], yc: 'b k', lh: 19 });
        s += S.akis([[bx + 30, 122], [bx + bw - 30, 122]], t, { renk: 'warn', n: 4, hiz: 0.75, r: 4.5 });
        s += S.akis([[bx + bw - 30, 146], [bx + 30, 146]], t, { renk: 'crit', n: 4, hiz: 0.75, r: 4.5 });
        s += S.rozet(cx, 134, S.dar ? 'Fast reflection → late systole!' : 'The faster reflected wave returns to the heart in late systole', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 250 : 370 });
        s += S.kutu(bx, 184, bw, 66, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Afterload ↑ → Left ventricular hypertrophy (LVH)', 'Aortic valve calcification → aortic stenosis'], yc: 'b k', lh: 19 });
      } else if (p.m === 'lv') {
        s += S.kutu(bx, 24, bw, 88, { dolgu: 'crit-soft', renk: 'crit', yazi: ['LVH → Stiff ventricle → Diastolic dysfunction', 'Filling depends on atrial contraction → AF quickly causes LV failure'], yc: 'b k', lh: 20 });
        s += S.kutu(bx, 138, bw, 92, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Stiffening veins → Venous compliance ↓', 'RV preload buffering impaired → hypotension in mild hypovolaemia'], yc: 'b k', lh: 20 });
      } else {
        const items = [
          ['Reduced β-adrenergic sensitivity', 'Maximum HR ↓ (resting HR constant) · Ephedrine effect ↓', 'warn'],
          ['Baroreceptor response weakens', 'The rapid HR response to changes in blood pressure is impaired → postural hypotension', 'basic'],
          ['Cardiac output: falls ~1% per year', 'β-response ↓ + myocyte function ↓ → LV contractility ↓', 'crit'],
        ];
        items.forEach(([h, sub, col], i) => {
          const y = 20 + i * (S.dar ? 96 : 80);
          s += S.kutu(bx, y, bw, S.dar ? 82 : 68, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 20 });
        });
      }
      return s;
    },
    metin: (p) => {
      if (p.m === 'aort') return REF('<b>Stiff aorta and systolic hypertension.</b> The aorta cannot distend, and the faster reflected pressure wave returns to the heart in late systole, increasing LV afterload. [[K1 s. 424]]');
      if (p.m === 'lv') return REF('<b>LVH, AF and venous stiffness.</b> Because diastolic relaxation is impaired, AF readily causes LV failure; because of stiffening veins, hypotension develops quickly in mild hypovolaemia. [[K1 s. 424]]');
      return REF('<b>Loss of β-response and CO.</b> Resting HR is unchanged but maximum HR falls, postural hypotension is common, and cardiac output falls by about 1% per year. [[K1 s. 424]]');
    },
  });

  /* 3) SSS, böbrek, karaciğer, endokrin (4 adım) */
  VIZ.f85_organlar = (el) => SEKIL.adim(el, {
    vb: [640, 260], vbDar: [380, 310], hareket: false, oto: false,
    baslik: 'Ageing of the CNS, kidney, liver and endocrine system',
    adimlar: [
      {
        ad: 'CNS',
        metin: REF('With cell loss, brain weight and CMRO₂ fall (CBF −10–20%); hearing loss is very common, visual impairment affects ~1/3, and cognitive impairment affects 20% of those over 80 years of age. [[K1 s. 424]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          return S.kutu(bx, 24, bw, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: S.dar ? ['Neuronal loss → CMRO₂ ↓ → CBF −10–20%', 'Parkinson\'s (DA) · dementia (cholinergic)'] : ['Neuronal loss → CMRO₂ ↓ → CBF −10–20%', 'Dopaminergic loss (Parkinson\'s) · Cholinergic loss (dementia)'], yc: 'b k', lh: 19 })
            + S.kutu(bx, 114, bw, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Hearing loss very common · Visual impairment ~1/3', '>80 years: cognitive impairment affects 20% of patients'], yc: 'b k', lh: 19 });
        },
      },
      {
        ad: 'Kidney',
        metin: REF('From 30 years of age, progressive loss of glomeruli and fall in RPF reduce GFR and creatinine clearance; in elderly men, obstructive nephropathy due to prostatism is common. [[K1 s. 424–425]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          return S.kutu(bx, 28, bw, 66, { dolgu: 'accent-soft', renk: 'accent', yazi: ['From 30 years of age: glomerular loss and RPF ↓', 'GFR and creatinine clearance decline gradually'], yc: 'b k', lh: 19 })
            + S.kutu(bx, 116, bw, 62, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Elderly men: prostatism → obstructive nephropathy common', yc: 'b k' });
        },
      },
      {
        ad: 'Liver',
        metin: REF('Because liver size and blood flow are reduced, hepatic drug clearance falls; synthesis of albumin and plasma cholinesterase decreases. [[K1 s. 425]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          return S.kutu(bx, 28, bw, 66, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Liver size ↓ · Hepatic blood flow ↓', 'Hepatic drug clearance decreases'], yc: 'b k', lh: 19 })
            + S.kutu(bx, 116, bw, 66, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Plasma protein synthesis ↓: albumin ↓ (free drug ↑)', 'Plasma cholinesterase ↓ (longer duration of action of mivacurium)'], yc: 'b k', lh: 19 });
        },
      },
      {
        ad: 'Endocrine',
        metin: REF('Peripheral insulin resistance increases and insulin secretion in response to hyperglycaemia is impaired; hence diabetes mellitus is common in the elderly. [[K1 s. 425]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          return S.kutu(bx, 48, bw, 88, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Peripheral insulin resistance ↑ + insulin secretion ↓', 'Diabetes mellitus is common in the elderly'], yc: 'b k', lh: 22 });
        },
      },
    ],
  });

  /* 4) Kas-iskelet, deri ve termoregülasyon */
  VIZ.f85_kasisi = (el) => SEKIL.sahne(el, {
    vb: [640, 270], vbDar: [380, 340],
    baslik: 'Musculoskeletal system, skin and thermoregulation in the elderly',
    secenek: { id: 'm', ad: 'Focus', liste: [{ d: 'kas', ad: 'Sarcopenia, skin and regional anaesthesia' }, { d: 'isi', ad: 'Heat balance and compartments' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      const list = p.m === 'kas'
        ? [
            ['Sarcopenia: −6 kg of muscle by age 80', 'Motor neuron loss → sarcoplasmic Ca²⁺ ↓ (proposed mechanism)', 'warn'],
            ['Thin skin and fragile veins', 'Difficult venous access · extravasation · pressure sore risk', 'crit'],
            ['Arthritis and calcified ligaments', S.dar ? 'Regional anaesthesia difficult · larger-calibre needle · PDPH uncommon' : 'Positioning and regional anaesthesia difficult · larger-calibre spinal needle · PDPH very uncommon', 'ok'],
          ]
        : [
            ['Hypothermia risk (BMR −1%/year)', 'Reduced vasoconstriction · inadequate shivering / reserve', 'basic'],
            ['Hyperthermia risk', 'Sweating response is impaired with age', 'crit'],
            ['Changing compartments and proteins', 'Blood volume ↓ · body fat percentage ↑ · albumin ↓ → free drug ↑', 'accent'],
          ];
      list.forEach(([h, sub, col], i) => {
        const y = 20 + i * (S.dar ? 96 : 76);
        s += S.kutu(bx, y, bw, S.dar ? 82 : 64, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 20 });
      });
      return s;
    },
    metin: (p) => REF(p.m === 'kas'
      ? '<b>Musculoskeletal system and skin.</b> Thin skin and fragile veins make venous access difficult; 6 kg of muscle is lost by 80 years of age (sarcopenia); calcified ligaments make regional anaesthesia harder, but PDPH is much less common. [[K1 s. 425]]'
      : '<b>Heat balance and compartments.</b> BMR falls by 1% per year and vasoconstriction/sweating are impaired; reduced blood volume, increased fat and low plasma protein alter drug distribution. [[K1 s. 425]]'),
  });

  /* 5) Yaşlanmanın 3 kuramı */
  VIZ.f85_kuram = (el) => SEKIL.sahne(el, {
    vb: [640, 230], vbDar: [380, 290],
    baslik: 'The three main theories of ageing',
    secenek: { id: 'k', ad: 'Theory', liste: [{ d: 'tel', ad: 'Telomere' }, { d: 'ros', ad: 'Free radical' }, { d: 'mut', ad: 'Somatic mutation' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
      if (p.k === 'tel') {
        return S.kutu(bx, 24, bw, 58, { dolgu: 'basic-soft', renk: 'basic', yazi: 'Chromosome ends: non-coding telomeres protect the DNA', yc: 'b k' })
          + S.ok([[cx, 84], [cx, 118]], { renk: 'warn', w: 2.2 })
          + S.kutu(bx, 122, bw, 72, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Telomeres wear away with age → coding DNA is damaged', 'DNA damage response → cell apoptosis'], yc: 'b k', lh: 20 });
      }
      if (p.k === 'ros') {
        return S.kutu(bx, 24, bw, 58, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Normal metabolism → Reactive oxygen species (ROS)', yc: 'b k' })
          + S.ok([[cx, 84], [cx, 118]], { renk: 'crit', w: 2.2 })
          + S.kutu(bx, 122, bw, 72, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Accumulating oxidative stress', 'Cellular ageing and damage'], yc: 'b k', lh: 20 });
      }
      return S.kutu(bx, 24, bw, 58, { dolgu: 'accent-soft', renk: 'accent', yazi: 'Cell divisions → Random somatic mutations', yc: 'b k' })
        + S.ok([[cx, 84], [cx, 118]], { renk: 'crit', w: 2.2 })
        + S.kutu(bx, 122, bw, 72, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Inefficient cells accumulate with age', 'Progressive organ dysfunction'], yc: 'b k', lh: 20 });
    },
    metin: (p) => {
      if (p.k === 'tel') return REF('<b>Telomere theory.</b> As the non-coding telomeres at the ends of chromosomes wear away, coding DNA is damaged and cells undergo apoptosis. [[K1 s. 425]]');
      if (p.k === 'ros') return REF('<b>Free radical theory.</b> Reactive oxygen species (ROS), a by-product of normal metabolism, lead to cellular ageing through oxidative stress. [[K1 s. 425]]');
      return REF('<b>Somatic mutation theory.</b> Random mutations accumulating during division increase the number of inefficient cells, causing progressive loss of organ function. [[K1 s. 425]]');
    },
  });

  /* 6) Yaşlıda anestezi farmakolojisi */
  VIZ.f85_farm = (el) => SEKIL.sahne(el, {
    vb: [640, 270], vbDar: [380, 340],
    baslik: 'Behaviour of anaesthetic drugs in the elderly',
    secenek: {
      id: 'g', ad: 'Drug group',
      liste: [
        { d: 'iv', ad: 'IV induction and vasopressors' },
        { d: 'inh', ad: 'Inhalational anaesthetics (MAC −30%)' },
        { d: 'nmb', ad: 'Muscle relaxants' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      const rows = p.g === 'iv'
        ? [
            ['IV induction: DOSE ↓ · give SLOWLY', S.dar ? 'Free drug ↑ · prolonged arm–brain circulation time' : 'Low Vd + low protein → free drug ↑ · prolonged arm–brain circulation time', 'crit'],
            ['Benzodiazepines: effect prolonged', 'Increased body fat stores + reduced clearance → drug accumulation and prolonged postoperative effects', 'warn'],
            ['Phenylephrine (α) > Ephedrine (α/β)', S.dar ? 'β-response ↓ → ephedrine less effective, phenylephrine effective' : 'Because the β-response is reduced, ephedrine becomes less effective; phenylephrine remains effective', 'ok'],
          ]
        : p.g === 'inh'
          ? [
              ['MAC falls by up to 30%', 'Lower end-tidal concentration for the same depth of anaesthesia', 'accent'],
              ['Gas induction may be prolonged', 'Reduced alveolar diffusion + increased V̇/Q̇ mismatch', 'warn'],
            ]
          : [
              ['Dose unchanged · Delayed onset', 'Intubating conditions develop later because of low CO', 'basic'],
              ['Atracurium: duration UNCHANGED', 'Plasma esterase + Hofmann elimination (organ-independent)', 'ok'],
              ['Mivacurium / aminosteroids: action may last longer', 'Reduced cholinesterase (minimal effect on suxamethonium duration) · reduced hepatic/renal clearance', 'warn'],
            ];
      let s = '';
      rows.forEach(([h, sub, col], i) => {
        const y = 20 + i * (S.dar ? 96 : 76);
        s += S.kutu(bx, y, bw, S.dar ? 82 : 64, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 20 });
      });
      return s;
    },
    metin: (p) => {
      if (p.g === 'iv') return REF('<b>IV induction and vasopressors.</b> The induction dose is reduced because of the high free drug level and it is given slowly because of the prolonged arm–brain circulation time; phenylephrine remains effective while the effect of ephedrine is reduced. [[K1 s. 426]]');
      if (p.g === 'inh') return REF('<b>Inhalational anaesthetics.</b> MAC falls by up to 30%; reduced alveolar diffusion and increased V̇/Q̇ mismatch may prolong inhalational induction. [[K1 s. 426]]');
      return REF('<b>Muscle relaxants.</b> The dose of non-depolarising agents is unchanged, but low CO delays onset. The duration of action is unchanged for atracurium but may increase for aminosteroids and mivacurium. [[K1 s. 426]]');
    },
  });
})();
