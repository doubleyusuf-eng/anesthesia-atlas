/* Bölüm 83 · Fetal fizyoloji — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = window.REF || ((s) => s);

  /* 1) Plasenta mimarisi, işlevleri ve preeklampsi (4 adım) */
  VIZ.f83_plasenta = (el) => SEKIL.adim(el, {
    vb: [640, 270], vbDar: [380, 320], hareket: false, oto: false,
    baslik: 'Structure and functions of the placenta, and pre-eclampsia',
    adimlar: [
      {
        ad: 'Structure and blood flow',
        metin: REF('The maternal decidua and fetal chorion (syncytiotrophoblast and cytotrophoblast) unite. Blood reaches the villi through 2 umbilical arteries and returns through 1 umbilical vein. At term, uterine blood flow is 750 mL/min (~85% to the placenta). [[K1 s. 411]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 22, bw, 62, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mother · Decidua and spiral arteries', 'At term 750 mL/min (10×) · ~85% to placenta'], yc: 'b k', lh: 19 });
          s += S.rozet(cx, 114, S.dar ? 'Chorionic barrier (blood does not mix)' : 'Fetal endothelium + 2 chorionic layers (blood does not mix)', { dolgu: 'paper', renk: 'muted', w: S.dar ? 280 : 370 });
          s += S.kutu(bx, 144, bw, 72, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Fetus · Chorionic villi (heart starts beating in week 5)', '2 umbilical arteries → villous capillaries → 1 umbilical vein'], yc: 'b k', lh: 19 });
          return s;
        },
      },
      {
        ad: 'Endocrine role',
        metin: REF('Syncytiotrophoblast cells synthesise both peptide and steroid hormones: β-hCG, hPL, oestrogen and progesterone. [[K1 s. 411]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 336 : 480, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 26, bw, 54, { dolgu: 'basic-soft', renk: 'basic', yazi: 'Syncytiotrophoblast (placental endocrine cells)', yc: 'b k' });
          s += S.ok([[cx, 82], [cx, 118]], { renk: 'basic', w: 2 });
          if (!S.dar) {
            s += S.kutu(bx, 122, 228, 72, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Peptide hormones', 'β-hCG · hPL'], yc: 'b k', lh: 20 });
            s += S.kutu(bx + bw - 228, 122, 228, 72, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Steroid hormones', 'Oestrogen · Progesterone'], yc: 'b k', lh: 20 });
          } else {
            s += S.kutu(bx, 122, bw, 58, { dolgu: 'accent-soft', renk: 'accent', yazi: 'Peptides: β-hCG · hPL', yc: 'b k' });
            s += S.kutu(bx, 194, bw, 58, { dolgu: 'ok-soft', renk: 'ok', yazi: 'Steroids: Oestrogen · Progesterone', yc: 'b k' });
          }
          return s;
        },
      },
      {
        ad: 'Immune tolerance and IgG',
        metin: REF('Trophoblasts are masked by loss of MHC and a mucoprotein coat; fetal immunity matures 6 months after birth; the fetus relies on maternal IgG, the only class able to cross the placenta (RhD haemolysis, transient MG, anti-Ro heart block risk). [[K1 s. 412]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 22, bw, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Immune tolerance', 'MHC ↓ + mucoprotein coat + chorionic barrier'], yc: 'b k', lh: 19 });
          s += S.kutu(bx, 108, bw, 68, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Only IgG crosses (endocytosis)', 'Fetal immunity matures 6 months after birth'], yc: 'b k', lh: 19 });
          s += S.rozet(cx, 212, S.dar ? 'Risk: anti-RhD · anti-AChR · anti-Ro' : 'Clinical risk: anti-RhD (haemolysis) · anti-AChR (MG) · anti-Ro (heart block)', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 315 : 490 });
          return s;
        },
      },
      {
        ad: 'Pre-eclampsia',
        metin: REF('Possible pathogenesis: spiral artery dysfunction → hypoxic syncytiotrophoblasts release cytokines, eicosanoids and sVEGFR-1 and undergo apoptosis → widespread maternal endothelial/organ damage; the only definitive treatment is delivery. [[K1 s. 411–412]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 18, bw, 46, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Spiral artery dysfunction (placental hypoxia)', yc: 'b k' });
          s += S.ok([[cx, 66], [cx, 88]], { renk: 'crit', w: 2 });
          s += S.kutu(bx, 90, bw, 52, { dolgu: 'crit-soft', renk: 'crit', yazi: S.dar ? 'Cytokines · eicosanoids · sVEGFR-1 ↑' : 'Increased release of cytokines, eicosanoids and sVEGFR-1 · increased apoptosis', yc: 'b k' });
          s += S.ok([[cx, 144], [cx, 166]], { renk: 'crit', w: 2 });
          s += S.kutu(bx, 168, bw, 50, { dolgu: 'crit-soft', renk: 'crit', yazi: 'Maternal endothelial damage · hypertension + proteinuria · HELLP', yc: 'b k' });
          s += S.rozet(cx, 248, 'Only definitive treatment: delivery of the placenta', { dolgu: 'ok-soft', renk: 'ok', w: 325 });
          return s;
        },
      },
    ],
  });

  /* 2) Plasental geçiş ve ilaçlar */
  VIZ.f83_transfer = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 360], hareket: true, sure: 6,
    baslik: 'Transfer of nutrients, antibodies and drugs across the placenta',
    secenek: {
      id: 'm', ad: 'Focus',
      liste: [
        { d: 'besin', ad: '5 transfer mechanisms' },
        { d: 'ilac', ad: 'Anaesthetic drugs' },
        { d: 'tuzak', ad: 'Ion trapping and norpethidine' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 540, bx = cx - bw / 2;
      let s = '';
      if (p.m === 'besin') {
        const rows = [
          ['Simple diffusion', 'O₂, CO₂ (concentration gradient)', 'ok'],
          ['Facilitated diffusion', 'Glucose (insulin-independent GLUT-1, GLUT-3)', 'accent'],
          ['Active transport', 'Amino acids (Na⁺-dependent; serine → glycine)', 'basic'],
          ['Transcytosis / Bulk flow', 'IgG (vesicle) · Water and solutes (osmotic)', 'clin'],
        ];
        rows.forEach(([h, sub, col], i) => {
          const y = 18 + i * (S.dar ? 78 : 64);
          s += S.kutu(bx, y, bw, S.dar ? 68 : 54, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 19 });
        });
      } else if (p.m === 'ilac') {
        s += S.kutu(bx, 18, bw, 56, { dolgu: 'basic-soft', renk: 'basic', yazi: S.dar ? 'Maternal side · Uncharged, lipophilic molecules <500 Da cross' : 'Maternal circulation (<500 Da · uncharged · lipophilic · low protein binding)', yc: 'b k' });
        s += S.kutu(bx, 102, bw, 28, { dolgu: 'paper', renk: 'line', kesik: true, yazi: 'Lipid-rich placental barrier', yc: 'k m' });
        s += S.akis([[cx - 90, 76], [cx - 90, 168]], t, { renk: 'ok', n: 3, hiz: 0.55, r: 4 });
        if (!S.dar) {
          s += S.kutu(bx, 152, 260, 114, { dolgu: 'ok-soft', renk: 'ok', yazi: ['CROSS', 'Atropine · IV anaesthetics', 'Opioids · Lidocaine'], yc: 'b k', lh: 22 });
          s += S.kutu(bx + 280, 152, 260, 114, { dolgu: 'crit-soft', renk: 'crit', yazi: ['DO NOT CROSS (charged)', 'Muscle relaxants', 'Glycopyrronium (NH₄⁺ salt)'], yc: 'b k', lh: 22 });
        } else {
          s += S.kutu(bx, 152, bw, 84, { dolgu: 'ok-soft', renk: 'ok', yazi: ['CROSS: Atropine · IV anaesthetics', 'Opioids · Lidocaine (low protein binding)'], yc: 'b k', lh: 20 });
          s += S.kutu(bx, 250, bw, 84, { dolgu: 'crit-soft', renk: 'crit', yazi: ['DO NOT CROSS (charged molecules)', 'Muscle relaxants · Glycopyrronium'], yc: 'b k', lh: 20 });
        }
      } else {
        s += S.kutu(bx, 20, bw, 60, { dolgu: 'basic-soft', renk: 'basic', yazi: 'Mother: uncharged local anaesthetic or pethidine', yc: 'b k' });
        s += S.akis([[cx, 82], [cx, 134]], t, { renk: 'warn', n: 3, hiz: 0.55, r: 4.5 });
        s += S.kutu(bx, 138, bw, S.dar ? 104 : 88, { dolgu: 'crit-soft', renk: 'crit', yazi: S.dar ? ['Acidaemic fetus: low pH → ionisation', 'Back-diffusion ✗ (ion trapping)', 'Pethidine → norpethidine (accumulates)'] : ['Acidaemic fetus: low pH ionises the local anaesthetic → back-diffusion ✗ (ion trapping)', 'Pethidine is converted in the fetus to norpethidine, a less lipophilic metabolite that cannot diffuse back and therefore accumulates'], yc: 'b k', lh: 21 });
        s += S.rozet(cx, S.dar ? 286 : 256, S.dar ? 'Risk: local anaesthetic toxicity · respiratory depression' : 'Result: fetal local anaesthetic toxicity · respiratory depression and feeding difficulty in the newborn', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 336 : 515 });
      }
      return s;
    },
    metin: (p) => {
      if (p.m === 'besin') return REF('<b>Five transfer mechanisms.</b> Gases cross by simple diffusion, glucose via GLUT-1/3, amino acids by Na⁺-dependent active transport, IgG by transcytosis, and water and small solutes by bulk flow. [[K1 s. 412–413]]');
      if (p.m === 'ilac') return REF('<b>Anaesthetic drugs.</b> Charged muscle relaxants and glycopyrronium do not cross; uncharged atropine, lipophilic IV anaesthetics (rapidly redistributed) and opioids cross easily. [[K1 s. 413]]');
      return REF('<b>Ion trapping and norpethidine.</b> In an acidaemic fetus the low pH ionises the local anaesthetic and prevents back-diffusion; norpethidine, the less lipophilic metabolite of pethidine, also accumulates in the fetus. [[K1 s. 413]]');
    },
  });

  /* 3) HbF vs HbA ayrışma eğrileri ve Çift Bohr etkisi */
  VIZ.f83_gaz = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'HbF and HbA oxyhaemoglobin dissociation curves',
    secenek: { id: 'm', ad: 'Focus', liste: [{ d: 'baz', ad: 'HbF vs HbA (2,3-DPG)' }, { d: 'bohr', ad: 'Double Bohr (CO₂ transfer)' }] },
    x: { min: 0, max: 16, ad: 'PO₂ (kPa)', adimlar: [0, 2.7, 6.7, 10, 13.3] },
    y: { min: 0, max: 100, ad: 'Hb O₂ saturation (%)', adimlar: [0, 25, 50, 75, 100] },
    dikey: () => [
      { x: 2.7, ad: 'UA 2.7', renk: 'crit' },
      { x: 6.7, renk: 'basic' },
    ],
    egriler: [
      {
        renk: 'accent', w: 3,
        f: (x, p) => { const p50 = p.m === 'bohr' ? 2.1 : 2.5; const n = 2.6; return (100 * Math.pow(x, n)) / (Math.pow(x, n) + Math.pow(p50, n)); },
      },
      {
        renk: 'basic', w: 3,
        f: (x, p) => { const p50 = p.m === 'bohr' ? 4.3 : 3.6; const n = 2.7; return (100 * Math.pow(x, n)) / (Math.pow(x, n) + Math.pow(p50, n)); },
      },
    ],
    ek: (S, p, X, Y) => {
      let s = '';
      /* İV 6,7 etiketi eğrilerin altında boş alanda */
      s += S.t(X(6.95), Y(72), 'Intervillous 6.7', { c: 'k', renk: 'basic' });
      /* HbF / HbA etiketleri sağdaki boş alanda kısa renk çizgileriyle */
      const lx = X(S.dar ? 9.4 : 10.2), ly1 = Y(69), ly2 = ly1 + 24;
      const boxW = S.dar ? 124 : 140;
      s += S.kutu(lx - 10, ly1 - 18, boxW, 56, { dolgu: 'paper', renk: 'line', r: 8 });
      s += S.cizgi([[lx, ly1 - 4], [lx + 18, ly1 - 4]], { renk: 'accent', w: 3 });
      s += S.t(lx + 24, ly1, 'HbF (left)', { c: 'b k', renk: 'accent' });
      s += S.cizgi([[lx, ly2 - 4], [lx + 18, ly2 - 4]], { renk: 'basic', w: 3 });
      s += S.t(lx + 24, ly2, 'HbA (right)', { c: 'b k', renk: 'basic' });
      s += (p.m === 'bohr'
        ? S.rozet(X(10.5), Y(24), S.dar ? 'HbF ← left · HbA → right' : 'CO₂ (6.7→4.9 kPa): HbF ← left, HbA → right', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 215 : 325 })
        : S.rozet(X(10.5), Y(24), 'HbF ~18 g/dL at birth', { dolgu: 'ok-soft', renk: 'ok', w: 195 }));
      return s;
    },
    okuma: (p) => REF(p.m === 'baz'
      ? '<b>HbF vs HbA.</b> 2,3-DPG binds to the β-globin of maternal HbA and shifts the curve to the right, but binds weakly to the γ-globin of HbF; with the wide PO₂ gradient of 6.7 → 2.7 kPa, O₂ passes to the fetus. [[K1 s. 413–414]]'
      : '<b>Double Bohr and double Haldane.</b> As CO₂ passes from the fetus (6.7 kPa) to the mother (4.9 kPa), HbF shifts to the left and HbA to the right (double Bohr); HbA, releasing O₂, takes up more CO₂, while HbF, binding O₂, releases CO₂ (double Haldane). [[K1 s. 414]]'),
  });

  /* 4) Fetal dolaşım ve üç şant (4 adım) */
  VIZ.f83_dolasim = (el) => SEKIL.adim(el, {
    vb: [640, 300], vbDar: [380, 350], hareket: true, oto: false,
    baslik: 'Fetal circulation and the path of the three shunts',
    adimlar: [
      {
        ad: 'UV and ductus venosus',
        metin: REF('Oxygenated blood from the placenta (PO₂ 4.0–5.0 kPa, saturation ~80–90%) divides, 40% to the fetal liver and 60% through the ductus venosus directly to the IVC. [[K1 s. 415–416]]'),
        ciz: (S, t) => {
          const cx = S.w / 2, bw = S.dar ? 336 : 480, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(cx - 105, 22, 210, 44, { dolgu: 'ok-soft', renk: 'ok', yazi: 'IVC → Right atrium', yc: 'b k' });
          s += S.akis([[cx - 40, 174], [cx - 40, 68]], t, { renk: 'ok', n: 3, hiz: 0.6, r: 4.5 });
          s += S.rozet(cx - (S.dar ? 75 : 105), 120, 'DV: 60% bypass', { dolgu: 'ok-soft', renk: 'ok', w: 145 });
          s += S.kutu(cx + (S.dar ? 22 : 52), 96, S.dar ? 136 : 165, 50, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Liver', '40% flow'], yc: 'b k', lh: 17 });
          s += S.kutu(bx, 184, bw, 64, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Umbilical vein (from placenta)', 'PO₂ 4.0–5.0 kPa · Saturation ~80–90%'], yc: 'b k', lh: 19 });
          return s;
        },
      },
      {
        ad: 'Eustachian valve and FO',
        metin: REF('The Eustachian valve in the right atrium directs oxygenated blood from the DV through the foramen ovale to the left atrium, left ventricle and ascending aorta (PaO₂ ~3.5 kPa, 65% → brain and heart). [[K1 s. 415–416]]'),
        ciz: (S, t) => {
          const cx = S.w / 2;
          let s = '';
          s += S.kutu(cx - 130, 18, 260, 50, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Ascending aorta → Brain and heart', 'PaO₂ ~3.5 kPa · Saturation 65%'], yc: 'b k', lh: 18 });
          s += S.kutu(cx - (S.dar ? 156 : 210), 118, S.dar ? 130 : 165, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Right atrium', '(Eustachian valve)'], yc: 'b k', lh: 18 });
          s += S.kutu(cx + (S.dar ? 26 : 45), 118, S.dar ? 130 : 165, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Left atrium', '→ Left ventricle'], yc: 'b k', lh: 18 });
          s += S.akis([[cx - 26, 152], [cx + 26, 152]], t, { renk: 'ok', n: 3, hiz: 0.65, r: 4.5 });
          s += S.rozet(cx, 218, 'Foramen ovale (RA → LA)', { dolgu: 'accent-soft', renk: 'accent', w: 230 });
          s += S.ok([[cx + (S.dar ? 90 : 125), 116], [cx + 40, 70]], { renk: 'ok', w: 2.2 });
          return s;
        },
      },
      {
        ad: 'RV, HPV and ductus arteriosus',
        metin: REF('Deoxygenated blood from the SVC and lower IVC (PO₂ ~2.5 kPa, 40%) flows from the RV into the pulmonary artery; because of the high PVR (HPV), only 10% goes to the lungs and 90% passes through the ductus arteriosus to the descending aorta. [[K1 s. 415–416]]'),
        ciz: (S, t) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 18, bw, 52, { dolgu: 'basic-soft', renk: 'basic', yazi: 'SVC + coronary sinus + lower IVC (PO₂ ~2.5 kPa · 40%) → RV → PA', yc: 'b k' });
          if (!S.dar) {
            s += S.kutu(bx, 118, 220, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Lungs: only 10%', 'High PVR (HPV)'], yc: 'b k', lh: 19 });
            s += S.kutu(bx + bw - 245, 118, 245, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Ductus arteriosus: 90%', '→ Descending aorta (PO₂ ~3 kPa, 50%)'], yc: 'b k', lh: 19 });
          } else {
            s += S.kutu(bx, 102, bw, 66, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Lungs: only 10%', '(High PVR / HPV)'], yc: 'b k', lh: 18 });
            s += S.kutu(bx, 184, bw, 72, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Ductus arteriosus: 90% → Descending aorta', '(PO₂ ~3 kPa · 50% → lower body + 2 UA)'], yc: 'b k', lh: 18 });
          }
          s += S.akis([[cx, 72], [cx, S.dar ? 102 : 118]], t, { renk: 'crit', n: 2, hiz: 0.6, r: 4 });
          return s;
        },
      },
      {
        ad: 'Return to the placenta',
        metin: REF('The least-oxygenated blood leaving the descending aorta returns to the placenta through the two umbilical arteries and is oxygenated again. [[K1 s. 415–416]]'),
        ciz: (S, t) => {
          const cx = S.w / 2, bw = S.dar ? 336 : 480, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 28, bw, 58, { dolgu: 'crit-soft', renk: 'crit', yazi: 'Descending aorta (PO₂ ~3 kPa · Saturation 50%)', yc: 'b k' });
          s += S.akis([[cx - 45, 88], [cx - 45, 166]], t, { renk: 'crit', n: 3, hiz: 0.6, r: 4.5 });
          s += S.akis([[cx + 45, 88], [cx + 45, 166]], t, { renk: 'crit', n: 3, hiz: 0.6, r: 4.5 });
          s += S.rozet(cx, 128, '2 umbilical arteries (UA)', { dolgu: 'warn-soft', renk: 'warn', w: 200 });
          s += S.kutu(bx, 172, bw, 66, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Placenta', 'Re-oxygenation and CO₂ removal'], yc: 'b k', lh: 19 });
          return s;
        },
      },
    ],
  });

  /* 5) KTG: erken vs geç deselerasyon */
  VIZ.f83_kalp = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Early and late decelerations on the CTG during labour',
    secenek: { id: 'd', ad: 'Deceleration', liste: [{ d: 'erken', ad: 'Early deceleration' }, { d: 'gec', ad: 'Late deceleration (dangerous)' }] },
    x: { min: 0, max: 120, ad: 'Time (seconds)', adimlar: [0, 30, 60, 90, 120] },
    y: { min: 70, max: 170, ad: 'Fetal HR (beats/min)', adimlar: [80, 110, 140, 160] },
    bolgeler: () => [{ x1: 25, x2: 75, renk: 'warn-soft', ad: 'Uterine contraction' }],
    yatay: () => [
      { y: 110, ad: 'Lower limit (110)', renk: 'muted' },
      { y: 160, ad: 'Upper limit (160)', renk: 'muted' },
    ],
    egriler: [
      {
        renk: 'basic', w: 3, ad: 'Early (vagal)', adYer: 0.42,
        goster: (p) => p.d === 'erken',
        f: (x) => 140 - 30 * Math.exp(-Math.pow((x - 50) / 14, 2)) + 2.5 * Math.sin(x * 0.6),
      },
      {
        renk: 'crit', w: 3, ad: 'Late (hypoxia → baroreceptor)', adYer: 0.68,
        goster: (p) => p.d === 'gec',
        f: (x) => 140 - 46 * Math.exp(-Math.pow((x - 80) / 16, 2)) + 1.5 * Math.sin(x * 0.5),
      },
    ],
    okuma: (p) => REF(p.d === 'erken'
      ? '<b>Early deceleration.</b> A fall in heart rate of parasympathetic origin, caused by mild hypoxaemia or fetal head compression immediately after the onset of a contraction; it can be seen in a healthy fetus. [[K1 s. 416]]'
      : '<b>Late deceleration.</b> In severe hypoxaemia, peripheral chemoreceptors cause vasoconstriction; the resulting hypertension produces delayed bradycardia through the baroreceptor reflex. [[K1 s. 416]]'),
  });

  /* 6) Doğumda geçiş vs geçiş dolaşımı */
  VIZ.f83_dogum = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 360], hareket: true, sure: 6,
    baslik: 'Normal transition at birth and return to the transitional circulation',
    secenek: { id: 'm', ad: 'Scenario', liste: [{ d: 'norm', ad: 'Normal transition at birth' }, { d: 'gecis', ad: 'Transitional circulation (vicious circle)' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 540, bx = cx - bw / 2;
      let s = '';
      if (p.m === 'norm') {
        const steps = [
          ['1 · First breath → Alveolar O₂', 'HPV resolves, PVR falls rapidly · Pulmonary blood flow ↑', 'ok'],
          ['2 · Placenta separates (delayed clamping 40–60 s)', 'SVR ↑ · Venous return to RA ↓ → DV closes in 1–3 h', 'basic'],
          ['3 · LA pressure > RA pressure', 'Flap valve closes the foramen ovale (FO)', 'accent'],
          ['4 · Ductus arteriosus (10 h)', 'PaO₂ ↑ + prostaglandin ↓ + bradykinin → DA closes', 'clin'],
        ];
        steps.forEach(([h, sub, col], i) => {
          const y = 16 + i * (S.dar ? 80 : 66);
          s += S.kutu(bx, y, bw, S.dar ? 70 : 56, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 19 });
        });
      } else {
        s += S.rozet(cx, 34, S.dar ? 'Hypoxia · Hypercapnia · Acidosis · Hypothermia' : 'Triggers: hypoxia · hypercapnia · acidosis · hypothermia', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 340 : 450 });
        s += S.akis([[cx, 54], [cx, 96]], t, { renk: 'crit', n: 2, hiz: 0.65, r: 4.5 });
        s += S.kutu(bx, 98, bw, 58, { dolgu: 'crit-soft', renk: 'crit', yazi: ['HPV → High PVR · RA pressure ↑, LA pressure ↓', 'FO reopens · DA stays open'], yc: 'b k', lh: 19 });
        s += S.akis([[cx, 158], [cx, 198]], t, { renk: 'crit', n: 2, hiz: 0.65, r: 4.5 });
        s += S.kutu(bx, 200, bw, 54, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Right → left shunt → Hypoxaemia and acidosis worsen (vicious circle)', yc: 'b k' });
        s += S.rozet(cx, S.dar ? 304 : 274, S.dar ? 'Treatment: Surfactant · O₂/CPAP/MV · Inhaled NO' : 'Treatment: surfactant (IRDS) · O₂ / CPAP / MV · inhaled NO for PVR', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 340 : 475 });
      }
      return s;
    },
    metin: (p) => REF(p.m === 'norm'
      ? '<b>Normal transition.</b> When O₂ enters the alveoli with the first breath, HPV resolves and PVR falls rapidly; when the placenta separates, SVR rises, and the DV closes in 1–3 h. The FO closes when LA pressure exceeds RA pressure, and the DA closes over the next 10 h. [[K1 s. 416–417]]'
      : '<b>Transitional circulation.</b> Hypoxia, hypercapnia, acidosis and hypothermia raise PVR (HPV in hypoxaemia); the FO reopens, the DA does not close, and the right-to-left shunt creates a vicious circle. Treatment uses surfactant, O₂, CPAP/MV and inhaled NO. [[K1 s. 417]]'),
  });
})();
