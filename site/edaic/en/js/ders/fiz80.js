/* Bölüm 80 · Hipotalamus ve hipofiz — şematik, nitel modeller. */
(function () {
  'use strict';
  const D80_VIZ = window.VIZ;
  const D80_REF = window.VIZ_YARDIM.REF || ((s) => s);
  const D80_RM = window.VIZ_YARDIM.RM;
  const D80_sec = (id, ad, liste) => ({ id, ad, liste: liste.map((ad, i) => ({ d: String(i), ad })) });
  const D80_box = (S, x, y, w, h, yazi, renk = 'basic') => S.kutu(x, y, w, h, { yazi, renk, dolgu: renk + '-soft', yc: 'k', lh: 18 });
  const D80_txt = (S, x, y, s, renk = 'ink') => S.t(x, y, s, { a: 'middle', renk, c: 'k', lh: 18 });
  const D80_flow = (S, pts, t, renk = 'basic', n = 4) => S.ok(pts, { renk }) + S.akis(pts, t, { renk, n });
  const D80_minus = (S, pts) => S.ok(pts, { renk: 'crit', kesik: true }) + D80_txt(S, pts.at(-1)[0] - 9, pts.at(-1)[1] - 6, '−', 'crit');
  function D80_scene(el, cfg) {
    const metin = cfg.metin;
    return SEKIL.sahne(el, { ...cfg, metin: (p, t) => D80_REF(metin(p, t)) });
  }
  function D80_steps(el, cfg) {
    const stop = SEKIL.adim(el, { ...cfg, adimlar: cfg.adimlar.map(a => ({ ...a, metin: D80_REF(a.metin) })) });
    if (D80_RM) el.querySelector('[data-i="' + (cfg.adimlar.length - 1) + '"]').click();
    return stop;
  }

  const D80_types = [
    { ad: 'Peptide', depo: 'Stored in granules', reseptor: 'Membrane', src: ['Granules', 'Release by exocytosis'], ex: ['Short: TRH, ADH, ACTH, insulin', 'Long: GH, PRL', 'Glycopeptide: LH, FSH, TSH'], metin: '<b>Peptide hormones.</b> They are stored in granules and released by exocytosis, then bind to cell-surface receptors. Choose another class. [[K1 s. 391]]' },
    { ad: 'Steroid', depo: 'Not stored', reseptor: 'Cytosol → nucleus', src: ['Cholesterol → synthesis', 'Immediate release'], ex: ['Aldosterone, testosterone,', 'oestrogen, cortisol'], metin: '<b>Steroids.</b> Synthesised from cholesterol when needed; lipid soluble, they cross the membrane. The complex formed with the cytosolic receptor influences gene transcription in the nucleus. [[K1 s. 391]]' },
    { ad: 'Eicosanoid', depo: 'Not stored', reseptor: 'Complex', src: ['Membrane phospholipids → synthesis', 'Immediate release'], ex: ['Prostaglandins, thromboxanes,', 'leukotrienes'], metin: '<b>Eicosanoids.</b> Synthesised from membrane phospholipids when needed and released immediately; their functions are wide-ranging and their mechanisms complex. [[K1 s. 391]]' },
    { ad: 'Catecholamine / serotonin', depo: 'Stored in granules', reseptor: 'Membrane', src: ['Granules', 'Release'], ex: ['Phenylalanine / tyrosine → catecholamine', 'Tryptophan → serotonin'], metin: '<b>Catecholamines and serotonin.</b> Derived from a single amino acid, stored in granules, act through a cell membrane receptor. [[K1 s. 391]]' },
    { ad: 'Thyroxine', depo: 'Retained in thyroglobulin', reseptor: 'Nucleus', src: ['Thyroglobulin', 'retains it'], ex: ['Tyrosine → thyroxine', 'Chapter 81'], metin: '<b>Thyroxine.</b> It is derived from tyrosine, is stored within thyroglobulin and binds to a nuclear receptor. The store is not drawn as an intracellular granule. [[K1 s. 391]]' }
  ];
  D80_VIZ.f80_tur = el => D80_scene(el, {
    baslik: 'Hormone storage and receptor site in the target', vb: [640, 370], vbDar: [360, 550], hareket: true, sure: 4,
    secenek: D80_sec('s', 'Hormone class', D80_types.map(a => a.ad)),
    metin: p => D80_types[+p.s].metin,
    ciz: (S, t, p) => {
      const i = +p.s, a = D80_types[i], c = S.w / 2, narrow = S.dar;
      const sx = narrow ? 55 : 16, sy = narrow ? 35 : 60, sw = narrow ? 250 : 238;
      const cx = narrow ? c : 510, cy = narrow ? 300 : 143, rr = 82;
      let s = D80_txt(S, sx + sw / 2, sy - 12, i === 4 ? 'Source of secretion and store' : 'Secreting cell');
      s += D80_box(S, sx, sy, sw, 86, a.src);
      if (i === 0 || i === 3) for (let k = 0; k < 5; k++) s += S.daire(sx + 55 + k * 25, sy + 72, 4, { dolgu: 'basic', renk: 'basic' });
      if (i === 4) s += S.kutu(sx + 12, sy + 12, sw - 24, 60, { renk: 'basic', dolgu: 'none', kesik: true });
      const path = narrow ? [[c, 126], [c, 202]] : [[260, 143], [420, 143]];
      s += S.cizgi(path, { renk: 'basic-soft', w: 23 }) + D80_flow(S, path, t);
      s += D80_txt(S, narrow ? c + 61 : 335, narrow ? 168 : 113, 'Blood');
      s += S.daire(cx, cy, rr, { renk: 'accent', dolgu: 'accent-soft' }) + D80_txt(S, cx, cy - 98, 'Target cell');
      s += S.daire(cx + 18, cy + 25, 34, { renk: 'clin', dolgu: 'clin-soft' }) + D80_txt(S, cx + 18, cy + 30, 'Nucleus');
      if (i === 0 || i === 3) {
        const rx = narrow ? cx : cx - rr, ry = narrow ? cy - rr : cy;
        s += S.cizgi([[rx - 10, ry - 8], [rx - 10, ry + 8], [rx + 10, ry + 8], [rx + 10, ry - 8]], { renk: 'accent', w: 3 });
        s += S.daire(rx, ry, 4, { dolgu: 'basic' }) + D80_txt(S, cx, cy - 48, 'Membrane receptor');
      } else if (i === 1 || i === 4) {
        const route = [[cx - 80, cy - 12], [cx - 25, cy - 12], [cx + 18, cy + 1]];
        s += D80_flow(S, route, t, 'accent', 2) + D80_txt(S, cx, cy - 48, i === 1 ? 'Cytosolic receptor' : 'Nuclear receptor');
        s += S.daire(cx + 18, cy + 1, 5, { dolgu: 'accent' });
        if (i === 1) s += D80_txt(S, cx, cy + 67, 'Gene transcription');
      } else s += D80_txt(S, cx, cy - 38, ['?', 'Complex mechanism']);
      const y = narrow ? 414 : 262;
      s += D80_txt(S, c, y, [a.depo, 'Receptor: ' + a.reseptor]);
      s += D80_txt(S, c, y + 52, a.ex, 'muted');
      return s;
    }
  });

  const D80_functions = [
    ['Autonomic', ['Limbic system → hypothalamus', 'Medulla oblongata → sympathetic response'], 'Relays input from the limbic system to the medulla oblongata; emotional stress such as fear initiates a sympathetic response.'],
    ['Temperature', ['Peripheral + central thermoreceptors', 'Heat loss ⇄ heat gain'], 'Integrates thermoreceptor signals and balances the heat loss and heat gain centres (Chapter 89).'],
    ['Hunger', ['Feeding ⇄ satiety centre', 'Glucose, cholecystokinin,', 'glucagon, leptin (adipose tissue)'], 'The feeding and satiety centres are influenced by glucose, cholecystokinin, glucagon and leptin.'],
    ['Body water', ['Thirst → water intake', 'Osmoreceptor → ADH → kidney'], 'The thirst centre controls intake, and osmoreceptors control renal excretion through ADH (Chapter 69).'],
    ['Sleep–wake', ['Anterior → sleep', 'Posterior → wakefulness', 'Circadian rhythm'], 'The anterior hypothalamus causes sleep and the posterior hypothalamus causes wakefulness; circadian rhythms may originate here.'],
    ['Behaviour', ['Punishment centre ⇄ reward centre'], 'The punishment and reward centres regulate behaviour.'],
    ['Sexual function', ['Pulsatile GnRH → gonadotropins', 'LH surge → ovulation'], 'The pulsatile release of gonadotropins and the gonadotropin surge that triggers ovulation.'],
    ['Pituitary', ['Portal vein → anterior lobe', 'Nerve connection → posterior lobe'], 'The anterior lobe is controlled by hormones released into the portal vein, and the posterior lobe directly by nerves.']
  ];
  D80_VIZ.f80_islev = el => D80_scene(el, {
    baslik: 'The eight functions of the hypothalamus', vb: [640, 480], vbDar: [360, 520],
    secenek: D80_sec('i', 'Touch a function', D80_functions.map(a => a[0])),
    metin: p => '<b>' + D80_functions[+p.i][0] + '.</b> ' + D80_functions[+p.i][2] + ' [[K1 s. 391–392]]',
    ciz: (S, t, p) => {
      const c = S.w / 2, i = +p.i, row = S.dar ? 190 : 178;
      let s = D80_box(S, c - 66, 10, 132, 30, 'Thalamus');
      s += D80_box(S, c - 88, 54, 176, 42, 'Hypothalamus');
      s += S.cizgi([[c, 96], [c, 120]], { renk: 'clin', w: 6 }) + D80_box(S, c - 54, 120, 108, 30, 'Pituitary', 'clin');
      const width = S.dar ? 156 : 260, gap = 14, start = c - width - gap / 2;
      D80_functions.forEach((a, k) => {
        const x = start + (k % 2) * (width + gap), y = row + Math.floor(k / 2) * 48;
        if (k === i) s += S.ok([[c, 154], [c, 168], [x + width / 2, 168], [x + width / 2, y]], { renk: 'basic' });
        s += D80_box(S, x, y, width, 36, a[0], k === i ? 'basic' : 'accent');
      });
      const y = row + 214;
      s += D80_txt(S, c, y, D80_functions[i][1]);
      if (i === 6) {
        s += S.cizgi([[c - 120, y + 67], [c - 110, y + 49], [c - 100, y + 67], [c - 80, y + 67], [c - 70, y + 49], [c - 60, y + 67]], { renk: 'basic' });
        s += S.cizgi([[c + 15, y + 67], [c + 60, y + 67], [c + 78, y + 40], [c + 95, y + 67], [c + 120, y + 67]], { renk: 'accent' });
      }
      return s;
    }
  });

  const D80_anatomyText = [
    ['Position', 'The pituitary lies in the sella turcica; it is roofed by the diaphragma sellae, a fold of dura, and the stalk passes through the central opening. [[K1 s. 392]]'],
    ['Anatomical relations', 'Above are the stalk, the optic chiasm and the third ventricle; on either side are the cavernous sinuses with III, IV, VI, V1, V2 and the ICA. [[K1 s. 392]]'],
    ['Two origins', 'The anterior lobe and pars intermedia develop from Rathke\'s pouch in the oral ectoderm, and the posterior lobe from a neural extension of the hypothalamus; the connection through the stalk is retained. [[K1 s. 392]]'],
    ['Long portal vein', 'The superior hypophyseal artery (a branch of the ICA) supplies the first capillary network. The long portal veins connect this network to the capillary network of the anterior lobe, carry the hypothalamic hormones and provide most of the lobe\'s blood. [[K1 s. 392]]'],
    ['Short portal vein', 'The inferior hypophyseal artery (a branch of the ICA) supplies the posterior lobe. The short portal veins carry some blood from the posterior lobe to the anterior lobe. [[K1 s. 392–393]]'],
    ['Venous return', 'Venous blood from both lobes drains into the cavernous sinuses. All the vascular routes are shown together. [[K1 s. 393]]']
  ];
  function D80_anatomy(S, i, t) {
    const c = S.w / 2, a = c - 72, b = c + 60;
    let s = D80_box(S, c - 82, 24, 164, 42, 'Hypothalamus');
    s += S.cizgi([[b, 66], [b, 211]], { renk: 'clin', w: 13 });
    s += D80_txt(S, c - 38, 104, 'Pituitary stalk');
    s += S.cizgi([[c - 140, 163], [b - 14, 163]], { renk: 'line', w: 5 }) + S.cizgi([[b + 14, 163], [c + 142, 163]], { renk: 'line', w: 5 });
    s += D80_txt(S, c - 36, 151, 'Diaphragma sellae');
    s += D80_box(S, c - 132, 211, 142, 78, ['Anterior', 'lobe'], 'accent');
    s += D80_box(S, c + 26, 211, 102, 78, ['Posterior', 'lobe'], 'clin');
    s += S.kutu(c + 15, 218, 6, 63, { dolgu: 'warn', renk: 'warn' });
    s += S.cizgi([[c - 143, 220], [c - 143, 307], [c + 140, 307], [c + 140, 220]], { renk: 'line', w: 7 });
    s += D80_txt(S, c, 333, 'Sella turcica (sphenoid)');
    s += D80_txt(S, c, 360, 'Thin strip: pars intermedia', 'muted');
    if (i === 1) {
      // Komşuluklar ayrı koronal ek şemada; sagital ve koronal düzlem karıştırılmaz.
      s += D80_box(S, c - 88, 386, 176, 30, 'Third ventricle');
      s += S.cizgi([[c - 30, 429], [c + 30, 449]], { renk: 'clin', w: 4 }) + S.cizgi([[c + 30, 429], [c - 30, 449]], { renk: 'clin', w: 4 });
      s += D80_txt(S, c, 472, 'Optic chiasm');
      s += D80_box(S, c - 45, 492, 90, 40, 'Pituitary', 'accent');
      s += D80_box(S, c - 166, 486, 113, 62, ['III, IV, VI', 'V1, V2, ICA']);
      s += D80_box(S, c + 53, 486, 113, 62, ['III, IV, VI', 'V1, V2, ICA']);
      s += D80_txt(S, c, 575, ['Cavernous sinus on either side', 'Additional coronal diagram']);
    } else if (i === 2) {
      s += D80_flow(S, [[a, 420], [a, 293]], t, 'accent', 3);
      s += D80_txt(S, c, 450, ['Roof of pharynx → Rathke\'s pouch', '(oral ectoderm)', 'Anterior lobe + pars intermedia']);
      s += D80_flow(S, [[b, 72], [b, 202]], t, 'clin', 3);
      s += D80_txt(S, c, 533, ['Neural ectoderm → posterior lobe', 'Connection with the hypothalamus persists']);
    } else if (i >= 3) {
      s += D80_flow(S, [[c - 153, 76], [c - 153, 125], [c - 72, 125]], t, 'crit', 3);
      s += S.cizgi([[c - 74, 117], [c - 30, 117], [c - 74, 130], [c - 30, 130]], { renk: 'basic', w: 3 });
      s += D80_flow(S, [[c - 50, 68], [c - 50, 112]], t, 'basic', 2);
      s += D80_flow(S, [[a, 135], [a, 203], [a, 223]], t, 'basic', 5);
      s += S.cizgi([[a - 38, 278], [a + 50, 278], [a - 38, 270]], { renk: 'basic', w: 3 });
      s += D80_txt(S, c, 405, ['ICA → superior hypophyseal artery', 'First capillary network → long portal vein', '→ capillary network of the anterior lobe']);
      if (i >= 4) {
        s += D80_flow(S, [[c + 152, 183], [c + 152, 274], [c + 114, 274]], t, 'crit', 3);
        s += D80_flow(S, [[c + 44, 286], [c + 44, 297], [c - 20, 297], [c - 20, 285]], t, 'basic', 3);
        s += D80_txt(S, c, 477, ['ICA → inferior hypophyseal artery', 'Posterior lobe → short portal vein', '→ anterior lobe']);
      }
      if (i === 5) {
        s += D80_flow(S, [[c - 132, 247], [c - 165, 247], [c - 165, 315]], t, 'basic', 2);
        s += D80_flow(S, [[c + 128, 247], [c + 168, 247], [c + 168, 315]], t, 'basic', 2);
        s += D80_txt(S, c, 558, ['Venous return from both lobes', '→ cavernous sinuses']);
      }
    }
    return s;
  }
  D80_VIZ.f80_kan = el => D80_steps(el, { baslik: 'Pituitary anatomy and blood supply routes', vb: [640, 610], vbDar: [360, 610], hareket: true,
    adimlar: D80_anatomyText.map((a, i) => ({ ad: a[0], metin: a[1], ciz: (S, t) => D80_anatomy(S, i, t) })) });

  const D80_axes = [ ['CRH', 'ACTH', ['Adrenal cortex', 'Zona fasciculata'], 'Cortisol'], ['TRH', 'TSH', ['Thyroid'], 'T3 / T4'], ['GnRH', 'FSH / LH', ['Gonad'], 'Oestrogen / testosterone'] ];
  D80_VIZ.f80_geri = el => D80_scene(el, {
    baslik: 'Short and long negative feedback loops', vb: [640, 540], vbDar: [360, 540], hareket: true, sure: 6,
    secenek: D80_sec('e', 'Endocrine axis', ['HPA', 'HPT', 'HPG']),
    param: [{ id: 'p', ad: 'Peripheral hormone level (relative model)', min: 0.2, max: 2, adim: 0.1, deger: 1, birim: '× reference' }],
    metin: p => p.p > 1.05 ? '<b>Excess peripheral hormone.</b> Long-loop feedback lowers both hypothalamic and anterior pituitary hormone levels. In the short loop, the anterior pituitary hormone inhibits hypothalamic secretion. [[K1 s. 393]]' : p.p < 0.95 ? '<b>Low peripheral hormone level.</b> Long-loop inhibition weakens, so hypothalamic and anterior pituitary hormone levels rise. The short loop limits this hypothalamic response. [[K1 s. 393]]' : '<b>Balance.</b> The hypothalamic hormone stimulates the anterior lobe, the anterior lobe hormone stimulates the peripheral gland, and the peripheral hormone suppresses the two levels above it. Change the peripheral hormone level. [[K1 s. 393–394]]',
    ciz: (S, t, p) => {
      const c = S.w / 2, a = D80_axes[+p.e], levels = [2 / (1 + p.p), 2 / (1 + p.p), p.p];
      const labels = [['Hypothalamus', a[0]], ['Anterior lobe', a[1]], a[2], ['Target tissue']];
      let s = '';
      labels.forEach((text, i) => {
        const y = 32 + i * 115;
        s += D80_box(S, c - 98, y, 196, 55, text, ['basic', 'accent', 'ok', 'clin'][i]);
        if (i < 3) {
          s += D80_flow(S, [[c, y + 58], [c, y + 67], [c + (i === 2 ? 100 : 0), y + 67], [c + (i === 2 ? 100 : 0), y + 103], [c, y + 103], [c, y + 108]], t, 'ok', Math.max(1, Math.round(levels[i] * 3)));
          s += S.kutu(c + 109, y + 7, 10, 42, { dolgu: 'paper' });
          s += S.kutu(c + 109, y + 49 - levels[i] * 20, 10, levels[i] * 20, { dolgu: 'ok', renk: 'ok', r: 2 });
          if (i === 2) s += D80_txt(S, c, y + 84, a[3]);
        }
      });
      s += D80_minus(S, [[c + 25, 220], [c + 145, 220], [c + 145, 59], [c + 99, 59]]);
      s += D80_minus(S, [[c - 30, 335], [c - 145, 335], [c - 145, 60], [c - 100, 60]]);
      s += D80_minus(S, [[c - 145, 175], [c - 100, 175]]);
      s += S.t(c + 164, 146, 'Short loop', { a: 'middle', r: -90, renk: 'crit' });
      s += S.t(c - 158, 206, 'Long loop', { a: 'middle', r: -90, renk: 'crit' });
      s += D80_txt(S, c, 461, ['Short: anterior hormone → hypothalamus (−)', 'Long: peripheral hormone → two upper levels (−)', 'Bars: qualitative hormone level'], 'muted');
      return s;
    }
  });

  const D80_hormones = [
    { ad: 'TSH', tip: 'Glycoprotein', up: ['TRH (+)'], down: ['T3 (−)', 'Somatostatin (moderate suppression)'], hedef: ['Thyroid → T3 (active), T4 (precursor)', 'Synthesis and release ↑'], extra: ['Stimulating: TSH, FSH, LH, ACTH'], metin: 'A glycoprotein; it increases the synthesis and release of active T3 and its precursor T4 in the thyroid. TRH stimulates TSH secretion. T3 inhibits it, and somatostatin also has a moderate inhibitory effect.', page: '393' },
    { ad: 'LH', tip: 'Glycoprotein', up: ['Pulsatile GnRH (+)'], down: ['Testosterone / oestrogen (−)'], hedef: ['Female: LH surge → ovulation', 'Then corpus luteum development', 'Male: Leydig cell → testosterone'], extra: ['Together with FSH: gonadotropin'], metin: 'In women, the LH surge triggers ovulation. LH then promotes development of the corpus luteum. In men, LH stimulates testosterone secretion by Leydig cells. Pulsatile GnRH stimulates it, and testosterone or oestrogen suppresses it.', page: '393' },
    { ad: 'FSH', tip: 'Glycoprotein', up: ['Pulsatile GnRH (+)'], down: ['Testosterone / oestrogen (−)'], hedef: ['Female: follicle development', 'and oestrogen synthesis', 'Male: sperm maturation'], extra: ['Together with LH: gonadotropin'], metin: 'It supports oestrogen synthesis and follicle development in women and sperm maturation in men. Pulsatile GnRH stimulates it, and testosterone or oestrogen suppresses it.', page: '393' },
    { ad: 'ACTH', tip: 'Small peptide', up: ['CRH (+)'], down: ['Cortisol (−)'], hedef: ['Adrenal cortex: zona fasciculata', '→ cortisol'], extra: ['Atlas note: POMC → ACTH and α-MSH', 'Addison\'s: ACTH ↑ → pigmentation'], metin: 'CRH stimulates it and cortisol suppresses it; it makes the zona fasciculata secrete cortisol. [[K1 s. 393]] <b>Atlas note:</b> ACTH and α-MSH are cleaved from the common precursor POMC; increased ACTH is important in Addison pigmentation.', page: null },
    { ad: 'GH', tip: 'Protein · anabolic', up: ['GHRH (+)'], down: ['Somatostatin (−)', 'IGF-1 (−)'], hedef: ['Fat cell → lipolysis → fatty acids ↑', 'Liver → IGF-1 → cell growth', 'Most effects through IGF-1'], extra: ['Pulsatile; especially at night', '↑ stress, hypoglycaemia, exercise', 'Basal level very low'], metin: 'It causes lipolysis directly; most of its effects occur through IGF-1 released from the liver. GHRH stimulates it, and somatostatin and IGF-1 suppress it. It is released in pulses at night and rises with stress, hypoglycaemia and exercise.', page: '393–394' },
    { ad: 'PRL', tip: 'Protein', up: ['No stimulating', 'hypothalamic hormone'], down: ['Tonic inhibition by dopamine (−)'], hedef: ['Breast: development in pregnancy', 'Milk production after delivery'], extra: ['↑ Suckling, sexual intercourse, stress, seizure', '↑ Adenoma: secretion', '↑ Stalk compression: dopamine cannot get through'], metin: 'Dopamine tonically inhibits prolactin secretion. No hypothalamic hormone stimulates it. Suckling, sexual intercourse, stress, epileptic seizures and a tumour (secretion or stalk compression) increase it.', page: '394' },
    { ad: 'α-MSH', tip: 'Pars intermedia', up: ['Pars intermedia'], down: ['No control axis is defined', 'on this card'], hedef: ['Skin pigmentation'], extra: ['Atlas note: POMC is a common precursor', 'In the adult, the pars intermedia', 'is almost absent'], metin: 'The book gives it as an additional hormone of the pars intermedia and associates it with the pigmentation of pregnancy / Addison\'s disease. [[K1 s. 394]] <b>Atlas note:</b> In the adult the pars intermedia is almost absent; increased ACTH is the main factor in Addison pigmentation.', page: null }
  ];
  D80_VIZ.f80_on = el => D80_scene(el, {
    baslik: 'Anterior pituitary hormones: stimuli, inhibitors and targets', vb: [640, 560], vbDar: [360, 560],
    secenek: D80_sec('h', 'Hormone', D80_hormones.map(a => a.ad === 'α-MSH' ? 'α-MSH · pars intermedia' : a.ad)),
    metin: p => { const a = D80_hormones[+p.h]; return '<b>' + a.ad + '.</b> ' + a.metin + (a.page ? ' [[K1 s. ' + a.page + ']]' : ''); },
    ciz: (S, t, p) => {
      const a = D80_hormones[+p.h], i = +p.h, c = S.w / 2;
      let s = D80_txt(S, c, 23, ['Direct action: PRL, GH', 'Gland-stimulating: TSH, FSH, LH, ACTH']);
      s += D80_box(S, c - 150, 65, 300, 50, a.up, i === 5 ? 'basic' : 'ok');
      if (i !== 5 && i !== 6) s += S.ok([[c, 117], [c, 157]], { renk: 'ok' });
      if (i === 5) s += S.cizgi([[c - 90, 122], [c + 90, 122]], { renk: 'muted' });
      s += D80_box(S, c - 110, 160, 220, 60, [a.ad, a.tip], i === 6 ? 'warn' : 'accent');
      s += D80_box(S, c - 150, 245, 300, 52, a.down, i === 6 ? 'basic' : 'crit');
      if (i !== 6) s += D80_minus(S, [[c + 152, 272], [c + 166, 272], [c + 166, 190], [c + 112, 190]]);
      s += S.ok([[c - 120, 190], [c - 166, 190], [c - 166, 353], [c - 151, 353]], { renk: 'ok' });
      s += D80_box(S, c - 150, 320, 300, 86, a.hedef, 'ok');
      if ([0, 1, 2, 3, 4].includes(i)) s += D80_minus(S, [[c + 152, 363], [c + 166, 363], [c + 166, 272], [c + 151, 272]]);
      s += D80_txt(S, c, 446, a.extra, 'muted');
      return s;
    }
  });

  const D80_posterior = [
    ['Synthesis', 'ADH and oxytocin are made in neurones in the hypothalamus and packaged into vesicles. [[K1 s. 394]]'],
    ['Axonal transport', 'The vesicles are transported along axons to the posterior lobe and stored in the nerve endings. [[K1 s. 394]]'],
    ['Release', 'An action potential from the hypothalamus triggers release of the granule contents into the systemic circulation. The posterior lobe does not make hormones; it only releases them. [[K1 s. 394]]'],
    ['ADH: kidney', 'ADH inserts aquaporin and UT-A1 into the collecting duct cell membrane. Water and urea are reabsorbed by separate routes; UT-A1 is not a water channel (Chapter 69). [[K1 s. 395]]'],
    ['ADH feedback', 'A rise in osmolarity triggers ADH release; when water reabsorption lowers the osmolarity, ADH falls. Stress increases it, and alcohol suppresses it and causes diuresis. [[K1 s. 395]]'],
    ['ADH: vessel', 'At normal levels it contributes little to tone. At high levels it is a powerful vasoconstrictor; in hypovolaemic shock it helps maintain blood pressure. [[K1 s. 395]]'],
    ['Oxytocin', 'A small peptide resembling ADH; it plays a role in uterine contraction in labour, milk let-down in breastfeeding, mother–infant bonding and trust. [[K1 s. 395]]']
  ];
  D80_VIZ.f80_arka = el => D80_steps(el, {
    baslik: 'Synthesis, transport and effects of the posterior lobe hormones', vb: [640, 600], vbDar: [360, 600], hareket: true,
    adimlar: D80_posterior.map((a, i) => ({ ad: a[0], metin: a[1], ciz: (S, t) => {
      const c = S.w / 2;
      let s = D80_box(S, c - 132, 16, 264, 66, ['Hypothalamus: synthesis', 'ADH and oxytocin']);
      [c - 42, c + 42].forEach((x, k) => {
        const col = k ? 'clin' : 'basic', path = [[x, 83], [x, 207]];
        s += S.daire(x, 77, 5, { dolgu: col, renk: col });
        s += S.cizgi(path, { renk: col, w: 3 });
        if (i >= 1) s += S.akis(path, t, { renk: col, n: 3 });
        s += S.daire(x, 213, 12, { dolgu: col + '-soft', renk: col });
        if (i >= 2) s += D80_flow(S, [[x, 226], [x, 259]], t, col, 2);
      });
      s += D80_txt(S, c + 98, 135, ['Stalk', 'Axons']);
      s += S.kutu(c - 77, 190, 154, 47, { dolgu: 'none', renk: 'clin', kesik: true });
      s += D80_txt(S, c, 180, 'Posterior lobe: store');
      s += S.cizgi([[c - 140, 267], [c + 140, 267]], { renk: 'basic-soft', w: 19 });
      if (i >= 2) s += D80_flow(S, [[c - 137, 267], [c + 137, 267]], t, 'basic');
      s += D80_txt(S, c, 298, 'Capillary → systemic circulation');
      if (i === 0) s += D80_txt(S, c, 365, ['Hormones are made in the neuronal cell body', 'Packaged into vesicles']);
      if (i === 1) s += D80_txt(S, c, 365, ['Transport along the axon', 'Storage in the nerve ending']);
      if (i === 2) {
        s += D80_flow(S, [[c - 12, 87], [c - 12, 205]], t, 'warn', 1);
        s += D80_txt(S, c, 365, ['Action potential → release', 'The posterior lobe does not synthesise hormones']);
      }
      if (i === 3) {
        s += D80_txt(S, c, 339, 'Collecting duct');
        s += D80_box(S, c - 70, 363, 140, 150, ['Cell', '→ blood'], 'clin');
        s += D80_txt(S, c - 125, 390, 'Lumen');
        s += D80_txt(S, c + 116, 390, 'Blood');
        ['Aquaporin', 'UT-A1'].forEach((label, k) => {
          const y = 422 + k * 62;
          s += S.kutu(c - 77, y - 12, 14, 24, { renk: 'clin', dolgu: 'paper' });
          s += D80_flow(S, [[c - 145, y], [c - 80, y]], t, 'basic', 2);
          s += D80_flow(S, [[c + 72, y], [c + 150, y]], t, 'basic', 2);
          s += D80_txt(S, c, y - 17, label);
          s += D80_txt(S, c - 124, y + 23, k ? 'Urea' : 'Water');
        });
        s += D80_txt(S, c, 557, 'Water reabsorption ↑');
      }
      if (i === 4) {
        const phase = D80_RM ? 1 : (t % 8) / 8, high = phase < 0.5;
        s += D80_box(S, c - 148, 330, 296, 45, high ? 'Osmolarity ↑ → ADH ↑' : 'Osmolarity ↓ → ADH ↓');
        s += S.ok([[c, 378], [c, 404]], { renk: 'ok' });
        s += D80_box(S, c - 148, 410, 296, 46, 'Water reabsorption ↑', 'ok');
        s += D80_minus(S, [[c + 150, 434], [c + 165, 434], [c + 165, 351], [c + 149, 351]]);
        s += D80_txt(S, c, 488, 'Plasma osmolarity (qualitative)');
        s += S.kutu(c - 100, 503, 200, 14, { dolgu: 'paper' });
        s += S.kutu(c - 100, 503, high ? 170 : 70, 14, { dolgu: 'basic', renk: 'basic' });
        s += D80_txt(S, c, 547, ['Stress → ADH ↑', 'Alcohol → ADH ↓ → diuresis']);
      }
      if (i === 5) {
        s += D80_txt(S, c, 338, 'Normal ADH: small contribution to tone');
        s += S.cizgi([[c - 130, 355], [c + 130, 355]], { renk: 'clin', w: 5 }) + S.cizgi([[c - 130, 397], [c + 130, 397]], { renk: 'clin', w: 5 });
        s += D80_flow(S, [[c - 120, 376], [c + 120, 376]], t, 'crit');
        s += D80_txt(S, c, 439, ['High ADH: strong constriction', 'Hypovolaemic shock']);
        s += S.cizgi([[c - 130, 479], [c - 40, 490], [c + 40, 490], [c + 130, 479]], { renk: 'clin', w: 5 });
        s += S.cizgi([[c - 130, 521], [c - 40, 510], [c + 40, 510], [c + 130, 521]], { renk: 'clin', w: 5 });
        s += D80_flow(S, [[c - 120, 500], [c + 120, 500]], t, 'crit');
        s += D80_txt(S, c, 560, 'Helps maintain blood pressure');
      }
      if (i === 6) {
        s += D80_box(S, c - 152, 326, 304, 60, ['Cervical stretch', '→ uterine smooth muscle contracts'], 'clin');
        s += D80_box(S, c - 152, 402, 304, 70, ['Suckling → myoepithelium contracts', '→ milk squeezed into the ducts', 'Milk production: PRL; let-down: oxytocin'], 'clin');
        s += D80_box(S, c - 152, 490, 304, 58, ['Mother–infant bonding, trust', '‘Cuddle hormone’'], 'clin');
      }
      return s;
    } }))
  });

  D80_VIZ.f80_adenom = el => D80_scene(el, {
    baslik: 'The four presentations of pituitary adenoma', vb: [640, 600], vbDar: [360, 600],
    secenek: D80_sec('s', 'Secretory status', ['Secreting', 'Non-secreting']),
    param: [{ id: 'b', ad: 'Tumour size (qualitative model)', min: 0, max: 1, adim: 0.05, deger: 0.15 }],
    metin: p => p.b >= 0.6 ? '<b>Mass effect.</b> Compression of the chiasm can cause bitemporal hemianopia; of cranial nerves, palsy; of the third ventricle, obstructive hydrocephalus. The size thresholds belong to this drawing only. [[K1 s. 395]]' : p.b >= 0.35 ? '<b>Hyposecretion.</b> Compression of normal cells can cause hypothyroidism, adrenocortical insufficiency or infertility. Most large tumours are non-secreting. In this model, secretory status and tumour size can be selected independently. [[K1 s. 395]]' : p.s === '0' ? '<b>Small secreting tumour.</b> Noticed early because of hormone excess; e.g. excess PRL causes galactorrhoea. Increase the tumour size. [[K1 s. 395]]' : '<b>Incidental finding.</b> An adenoma can be found on a CT or MRI done for another reason. [[K1 s. 395]]',
    ciz: (S, t, p) => {
      const c = S.w / 2, r = 6 + p.b * 70, ch = p.b >= 0.6, cav = p.b >= 0.75, vent = p.b >= 0.9;
      let s = D80_txt(S, c, 22, 'Coronal view of the surrounding structures');
      s += D80_box(S, c - 45, 87, 90, 24, '', vent ? 'crit' : 'basic');
      s += D80_txt(S, c, 67, 'Third ventricle');
      s += S.kutu(c - 90, 122, 180, 10, { renk: ch ? 'crit' : 'clin', dolgu: ch ? 'crit-soft' : 'clin-soft' });
      s += S.t(c - 164, 117, 'Optic chiasm', { c: 'k', renk: ch ? 'crit' : 'clin' });
      s += D80_box(S, c - 162.5, 157, 104, 114, ['Cavernous', 'sinus', 'III, IV, VI', 'V1, V2, ICA'], cav ? 'crit' : 'basic');
      s += D80_box(S, c + 58.5, 157, 104, 114, ['Cavernous', 'sinus', 'III, IV, VI', 'V1, V2, ICA'], cav ? 'crit' : 'basic');
      s += S.daire(c, 180, 54, { dolgu: 'accent-soft', renk: p.b >= 0.35 ? 'crit' : 'accent', w: 4 });
      s += S.daire(c, 180, r, { dolgu: 'warn-soft', renk: 'warn', w: 3 });
      s += S.cizgi([[c - 56, 220], [c - 56, 270], [c + 56, 270], [c + 56, 220]], { renk: 'line', w: 5 });
      s += D80_txt(S, c, 295, 'Pituitary tissue / tumour');
      s += D80_txt(S, c, 325, p.s === '0' ? 'Secreting: hormone excess may persist' : 'Non-secreting: no hormone excess');
      if (p.b < 0.35) s += D80_txt(S, c, 365, p.s === '0' ? ['Hypersecretion', 'Example: PRL ↑ → galactorrhoea'] : ['May cause no symptoms', 'Incidental finding on CT / MRI']);
      else s += D80_txt(S, c, 358, ['Tissue compression → risk of hyposecretion', 'Hypothyroidism / adrenal insufficiency', '/ infertility']);
      if (ch) {
        [c - 42, c + 42].forEach((x, k) => {
          s += S.daire(x, 420, 24, { renk: 'clin', dolgu: 'paper' });
          // Dış temporal yarılar; görme alanı, göz anatomisi değildir.
          s += '<path d="M' + x + ' 396 A24 24 0 0 ' + (k ? '1 ' : '0 ') + x + ' 444 Z" style="fill:var(--crit);opacity:.7"/>';
        });
        s += D80_txt(S, c, 466, 'Bitemporal hemianopia');
      }
      if (cav) s += D80_txt(S, c, 490, 'Risk of cranial nerve palsy', 'crit');
      if (vent) s += D80_txt(S, c, 515, 'Risk of obstructive hydrocephalus', 'crit');
      s += D80_txt(S, c, 549, ['Trans-sphenoidal surgery', 'Cushing\'s / acromegaly', 'Acromegaly: difficult airway'], 'muted');
      return s;
    }
  });
})();
