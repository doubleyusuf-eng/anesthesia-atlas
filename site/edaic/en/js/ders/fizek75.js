/* Ek75: K2 s. 320–324; tüm nicel olmayan çizimler şematiktir. */
(function () {
  'use strict';
  const DEK75_VIZ = window.VIZ;
  const DEK75_REF = (s) => window.VIZ_YARDIM.REF(s);
  const DEK75_Y = (S, x, y, renk = 'accent', star = false) =>
    S.cizgi([[x - 7, y - 12], [x, y - 4], [x + 7, y - 12]], { renk, w: 3 }) +
    S.cizgi([[x, y - 4], [x, y + 10]], { renk, w: 3 }) + (star ? S.t(x + 10, y - 7, '✦', { renk }) : '');
  const DEK75_AK = (S, pts, t, renk = 'accent') => S.ok(pts, { renk }) + S.akis(pts, t, { renk, n: 3, r: 3 });
  const DEK75_BOX = (S, x, y, w, h, text, renk = 'accent') => S.kutu(x, y, w, h, { yazi: text, renk, dolgu: renk === 'muted' ? 'paper' : renk + '-soft' });
  // Dikey akış, uzun Türkçe etiketleri dar ekranda da aynı satır sayısıyla korur.
  const DEK75_FLOW = (S, rows, t, start = 24, gap = 94) => rows.map((r, i) => {
    const y = start + i * gap, x = (S.w - 280) / 2;
    return DEK75_BOX(S, x, y, 280, 56, r[0], r[1] || 'accent') +
      (i < rows.length - 1 ? DEK75_AK(S, [ [S.w / 2, y + 58], [S.w / 2, y + gap - 3]], t, r[1] || 'accent') : '');
  }).join('');
  const DEK75_ADIM = (el, cfg) => {
    cfg.adimlar = cfg.adimlar.map(a => ({ ...a, metin: DEK75_REF(a.metin) }));
    const stop = SEKIL.adim(el, cfg);
    if (window.VIZ_YARDIM.RM) el.querySelector(`[data-i="${cfg.adimlar.length - 1}"]`).click();
    return stop;
  };

  DEK75_VIZ.fek75_ret = el => DEK75_ADIM(el, {
    baslik: 'Sensitisation, cellular and humoral destruction in graft rejection',
    vb: [640, 490], vbDar: [360, 490], hareket: true,
    adimlar: [
      { ad: 'Sensitisation', metin: 'The host\'s lymphocytes meet the donor\'s foreign antigens. HLA class II interacts with helper T cells and class I with cytotoxic T cells; macrophages release IL-1. [[K2 s. 320]]', ciz: (S, t) => {
        const c = S.w / 2, l = c - 84, r = c + 84;
        return DEK75_BOX(S, c - 160, 18, 320, 80, ['Graft cell (donor)', 'Surface antigens'], 'clin') +
          S.rozet(l, 112, 'HLA II', { renk: 'basic', dolgu: 'basic-soft' }) + S.rozet(r, 112, 'HLA I') +
          DEK75_AK(S, [[l, 128], [l, 210]], t, 'basic') + DEK75_AK(S, [[r, 128], [r, 210]], t, 'crit') +
          S.daire(l, 254, 43, { renk: 'basic', dolgu: 'basic-soft' }) + S.t(l, 250, ['Helper', 'T'], { a: 'middle', c: 'b' }) +
          S.daire(r, 254, 43, { renk: 'crit', dolgu: 'crit-soft' }) + S.t(r, 250, ['Cytotoxic', 'T'], { a: 'middle', c: 'b' }) +
          S.t(c, 324, 'Host lymphocytes', { a: 'middle' }) +
          DEK75_BOX(S, c - 120, 363, 240, 58, ['Macrophage → IL-1', 'Contributes to sensitisation'], 'warn');
      } },
      { ad: 'IL-2', metin: 'Antigen and macrophage-derived IL-1 stimulate helper T lymphocytes to release IL-2. IL-2 activates cytotoxic T lymphocytes; the host is ready to attack the graft. [[K2 s. 320]]', ciz: (S, t) => DEK75_FLOW(S, [
        [['Graft antigen', '+ IL-1 from macrophage'], 'clin'], ['Helper T lymphocyte', 'basic'], ['IL-2 release', 'basic'], [['Cytotoxic T', 'ACTIVATED'], 'crit']
      ], t) },
      { ad: 'Cellular destruction', metin: 'Cytotoxic T cells are directly toxic to graft cells. Lymphokines from helper T cells stimulate macrophage attack. IL-1 from macrophages activates helper T cells; TNF and IFN-γ increase HLA class II expression in the graft. [[K2 s. 320]]', ciz: (S, t) => {
        const c = S.w / 2;
        let s = DEK75_BOX(S, c - 155, 12, 310, 50, 'Cytotoxic T', 'crit');
        s += DEK75_AK(S, [[c, 64], [c, 109]], t, 'crit') + S.t(c + 10, 91, 'Directly toxic', { c: 'k', renk: 'crit' });
        s += DEK75_BOX(S, c - 155, 113, 310, 68, ['Graft damage', 'HLA II ↑'], 'clin');
        for (let k = 0; k < 5; k++) s += S.daire(c - 44 + 22 * k, 184, 6, { renk: 'basic', dolgu: 'basic-soft' });
        s += DEK75_AK(S, [[c - 90, 271], [c - 90, 198]], t, 'warn');
        s += S.t(c - 78, 236, 'Attack', { c: 'k' });
        s += DEK75_BOX(S, c - 155, 275, 130, 62, ['Macrophage', 'IL-1'], 'warn');
        s += DEK75_BOX(S, c + 25, 275, 130, 62, ['Helper T', 'lymphokine'], 'basic');
        s += DEK75_AK(S, [[c + 23, 292], [c - 23, 292]], t, 'basic');
        s += DEK75_AK(S, [[c - 23, 326], [c + 23, 326]], t, 'warn');
        s += DEK75_AK(S, [[c + 90, 274], [c + 90, 198]], t, 'basic');
        s += S.t(c + 90, 219, ['TNF', 'IFN-γ'], { a: 'middle', c: 'k' });
        return s + S.t(c, 396, ['IL-1 → helper T → cytokines', 'HLA II expression increases in the graft'], { a: 'middle', c: 'k' });
      } },
      { ad: 'Humoral destruction', metin: 'Soluble antigens from the graft stimulate B lymphocytes to secrete antibody. The antibodies activate complement; additional cell damage occurs in the graft. [[K2 s. 320]]', ciz: (S, t) => {
        const c = S.w / 2;
        return DEK75_FLOW(S, [ [['Graft', 'Soluble antigen'], 'clin'], ['B lymphocyte', 'ok'], ['Antibody → complement', 'warn'], [['Graft membrane', 'Cell damage'], 'crit'] ], t) +
          DEK75_Y(S, c - 103, 240, 'ok') + DEK75_Y(S, c + 103, 240, 'ok') +
          S.daire(c - 100, 328, 17, { renk: 'warn' }) +
          S.cizgi([[c + 100, 311], [c + 91, 323], [c + 105, 333], [c + 96, 349]], { renk: 'crit', w: 3 });
      } },
      { ad: 'Routes of rejection', metin: 'Tissue rejection can occur through cytotoxic lymphocytes, helper T cytokines, complement and NK cells. The arrows show the host\'s effector pathways directed at the graft. [[K2 s. 320]]', ciz: (S, t) => {
        const c = S.w / 2;
        return [ ['1 · Cytotoxic', 'lymphocyte', 'crit'], ['2 · Helper T', 'cytokines', 'basic'], ['3 · Complement', '', 'warn'], ['4 · NK cell', '', 'muted'] ].map((a, i) => {
          const x = c - 160, y = 24 + i * 98;
          return DEK75_BOX(S, x, y, 220, 64, a.slice(0, 2), a[2]) +
            DEK75_AK(S, [[x + 222, y + 32], [c + 91, y + 32]], t, a[2]);
        }).join('') + DEK75_BOX(S, c + 95, 24, 68, 358, ['Graft', 'cell', '↓', 'Damage'], 'clin');
      } }
    ]
  });

  const DEK75_TIME = z => Math.pow(1576800, z / 100);
  const DEK75_FMT = m => {
    const [n, u] = m < 60 ? [m, 'dk'] : m < 1440 ? [m / 60, 'hour'] : m < 10080 ? [m / 1440, 'days'] : m < 43200 ? [m / 10080, 'week'] : m < 525600 ? [m / 43200, 'ay'] : [m / 525600, 'years'];
    return n.toLocaleString('en-GB', { maximumFractionDigits: n < 10 ? 1 : 0 }) + ' ' + u;
  };
  const DEK75_BANDS = [
    ['Hyperacute', 1, 60, 'crit', 'Pre-formed cytotoxic antibodies bind to endothelial HLA I → complement and coagulation → microvascular thrombosis → graft infarction.'],
    ['Accelerated', 1, 5760, 'warn', 'Within the first 4 days, a cellular and humoral response in a recipient previously sensitised to donor antigens.'],
    ['Acute rejection', 1, 43200, 'accent', 'T lymphocyte-mediated rejection in the first month.'],
    ['Chronic rejection', 86400, 1576800, 'basic', 'Cellular and/or antibody response over months–years; arteriolar narrowing, ischaemia and slow loss of function.'],
    ['Acute GVHR', 1, 40320, 'clin', 'In the first 4 weeks, active donor lymphocytes attack the recipient (e.g. bone marrow transplantation): dermatitis, jaundice, hepatosplenomegaly and severe infection.'],
    ['Chronic GVHR', 144000, 1576800, 'clin', 'From 100 days onwards, hepatitis, pericarditis, myositis and death from opportunistic infection may occur.']
  ];
  DEK75_VIZ.fek75_zaman = el => {
    const stop = SEKIL.sahne(el, {
      baslik: 'Logarithmic timeline of transplant reactions', vb: [640, 480], vbDar: [360, 730],
      param: [{ id: 'z', ad: 'Time after transplantation', min: 0, max: 100, adim: 1, deger: 5 }],
      ciz: (S, t, p) => {
        const m = DEK75_TIME(p.z), log = v => Math.log(v) / Math.log(1576800);
        let s = S.t(S.w / 2, 24, DEK75_FMT(m), { a: 'middle', c: 'b' });
        const ticks = [[1, '1 dk'], [60, '1 sa'], [1440, '1 day'], [5760, '4 days'], [40320, '4 weeks'], [144000, '100 days'], [525600, '1 year']];
        if (S.dar) {
          const Y = v => 88 + 440 * log(v);
          s += S.t(113, 52, 'HVGR', { c: 'b' }) + S.t(260, 52, 'GVHR', { c: 'b' });
          s += S.t(170, 70, ['Host', '↓ greft'], { a: 'middle', c: 'k' }) + S.t(294, 70, ['Graft', '↓ konak'], { a: 'middle', c: 'k' });
          s += S.cizgi([[91, 88], [91, 528]], { renk: 'line' });
          ticks.forEach(([v, ad]) => { s += S.t(83, Y(v) + 5, ad, { a: 'end', c: 'k' }) + S.cizgi([[88, Y(v)], [340, Y(v)]], { renk: 'line', w: 1 }); });
          DEK75_BANDS.forEach((b, i) => {
            const x = 109 + i * 37, active = m >= b[1] && m <= b[2];
            s += S.kutu(x, Y(b[1]), 22, Math.max(3, Y(b[2]) - Y(b[1])), { renk: b[3], dolgu: b[3] + '-soft', soluk: !active, kesik: i === 5, w: active ? 3 : 1.5 });
            s += S.t(x + 11, 552, String(i + 1), { a: 'middle', c: 'b', renk: b[3] });
          });
          s += S.cizgi([[92, Y(m)], [340, Y(m)]], { renk: 'ink', w: 2 });
          DEK75_BANDS.forEach((b, i) => { s += S.t(16 + (i % 2) * 174, 582 + Math.floor(i / 2) * 24, `${i + 1} ${b[0]}`, { c: 'k', renk: b[3] }); });
        } else {
          const X = v => 155 + 454 * log(v);
          s += S.t(18, 55, 'HVGR : host → graft', { c: 'b' });
          DEK75_BANDS.forEach((b, i) => {
            const y = 72 + i * 40 + (i > 3 ? 34 : 0), active = m >= b[1] && m <= b[2];
            if (i === 4) s += S.t(18, y - 10, 'GVHR : graft → host', { c: 'b' });
            s += S.t(18, y + 17, b[0], { c: 'k' });
            s += S.kutu(X(b[1]), y, Math.max(4, X(b[2]) - X(b[1])), 23, { renk: b[3], dolgu: b[3] + '-soft', soluk: !active, kesik: i === 5, w: active ? 3 : 1.5 });
          });
          ticks.forEach(([v, ad], i) => { s += S.cizgi([[X(v), 342], [X(v), 349]], { renk: 'muted' }) + S.t(X(v), 366 + (i % 2) * 19, ad, { a: 'middle', c: 'k' }); });
          s += S.cizgi([[X(m), 65], [X(m), 338]], { renk: 'ink' });
        }
        const y = S.dar ? 650 : 402;
        const active = DEK75_BANDS.filter(b => m >= b[1] && m <= b[2]);
        const hasGVHR = active.some(b => b[0].includes('GVHR'));
        s += DEK75_BOX(S, 18, y, S.w - 36, 62, m <= 60 ? ['Microthrombus → infarction', 'Host → graft'] : m >= 86400 ? ['Narrowing arteriole → ischaemia', hasGVHR ? 'HVGR + GVHR possible' : 'Host → graft'] : hasGVHR ? ['Distinguish the two directions', 'HVGR: host → graft; GVHR: the reverse'] : ['Schematic time range', 'Bands show neither diagnostic criteria nor probabilities'], 'clin');
        return s;
      },
      metin: p => {
        const active = DEK75_BANDS.filter(b => DEK75_TIME(p.z) >= b[1] && DEK75_TIME(p.z) <= b[2]);
        return DEK75_REF(`<b>${DEK75_FMT(DEK75_TIME(p.z))}.</b><br>` + (active.length ? active.map(b => `<b>${b[0]}:</b> ${b[4]} [[K2 s. 320]]`).join('<br>') : 'In the book\'s classification, no new type begins in this range; chronic rejection develops over months. [[K2 s. 320]]'));
      }
    });
    // Kitin sayısal çıktısını logaritmik eksenin gerçek zaman birimine çevir.
    const sync = () => {
      const input = el.querySelector('[data-k="z"]'), out = el.querySelector('[data-o="z"]');
      out.textContent = DEK75_FMT(DEK75_TIME(+input.value));
      input.setAttribute('aria-valuetext', out.textContent);
    };
    el.addEventListener('input', sync); sync();
    return () => { el.removeEventListener('input', sync); stop(); };
  };

  DEK75_VIZ.fek75_test = el => DEK75_ADIM(el, {
    baslik: 'Working principles of immunological tests', vb: [640, 570], vbDar: [360, 570], hareket: true,
    adimlar: [
      { ad: 'Skin prick', metin: 'A very small amount of allergen enters the dermis and reacts with IgE bound to mast cells; a wheal and flare develop within minutes. It is the main test for investigating allergy to muscle relaxants, induction agents, local anaesthetics, latex and antibiotics. [[K2 s. 321]]', ciz: (S, t) => {
        const c = S.w / 2;
        let s = S.kutu(18, 155, S.w - 36, 45, { dolgu: 'clin-soft' }) + S.kutu(18, 201, S.w - 36, 254, { dolgu: 'basic-soft' });
        s += S.t(28, 184, 'Epidermis', { c: 'k' }) + S.t(28, 229, 'Dermis', { c: 'k' });
        s += S.daire(c + 28, 154, 45, { dolgu: 'crit-soft', renk: 'crit' });
        s += S.cizgi([[c - 12, 155], [c, 138], [c + 25, 130], [c + 48, 139], [c + 65, 155]], { renk: 'clin', dolgu: 'clin-soft', w: 3 });
        s += S.t(c, 35, ['Wheal (oedema)', 'Flare (erythema)'], { a: 'middle', c: 'b' });
        s += S.ok([[c + 95, 66], [c + 48, 115]], { renk: 'crit' });
        s += S.cizgi([[c - 55, 89], [c - 18, 205]], { renk: 'ink', w: 3 }) + S.t(c - 72, 77, 'Needle', { c: 'k' });
        s += DEK75_AK(S, [[c - 18, 207], [c + 16, 267]], t) + S.t(c + 32, 242, 'Allergen', { c: 'k' });
        s += S.daire(c + 20, 309, 34, { renk: 'warn', dolgu: 'warn-soft' });
        s += DEK75_Y(S, c + 20, 274) + S.t(c + 63, 284, 'IgE', { c: 'k' });
        for (let i = 0; i < 8; i++) {
          const angle = i * Math.PI / 4, r = 43 + 9 * (0.5 + 0.5 * Math.sin(t));
          s += S.daire(c + 20 + r * Math.cos(angle), 309 + r * Math.sin(angle), 3, { renk: 'warn', dolgu: 'warn' });
        }
        s += S.t(c, 378, 'Mast cell → granule release', { a: 'middle', c: 'k' });
        return s + DEK75_BOX(S, 34, 401, S.w - 68, 37, 'Blood vessel: vasodilatation', 'crit') + S.t(c, 495, 'Local response: within minutes', { a: 'middle' });
      } },
      { ad: 'Intradermal / patch', metin: 'The intradermal test provokes an IgE-, IgG- or T lymphocyte-mediated response with a measured amount of allergen. In the patch test, the allergen reacts with sensitised T lymphocytes; lymphokines produce allergic contact dermatitis. [[K2 s. 321]]', ciz: (S, t) => {
        const c = S.w / 2;
        return S.t(c, 25, 'Intradermal', { a: 'middle', c: 'b' }) +
          DEK75_FLOW(S, [[['Measured dose of allergen', 'Injection into the dermis'], 'accent'], ['IgE · IgG · T lymphocyte response', 'basic']], t, 44, 92) +
          S.t(c, 245, 'Patch (on the skin surface)', { a: 'middle', c: 'b' }) +
          DEK75_FLOW(S, [[['Allergen patch', 'Sensitised T lymphocyte'], 'clin'], ['Lymphokine release', 'basic'], ['Allergic contact dermatitis', 'crit']], t, 265, 88);
      } },
      { ad: 'Electrophoresis', metin: 'Serum electrophoresis separates proteins into albumin, α1, α2, β and immunoglobulin (γ) regions. Total IgE is measured by the radioimmunosorbent test; it is rarely useful in diagnosing anaphylaxis in anaesthesia. [[K2 s. 321]]', ciz: S => {
        const X = u => 30 + (S.w - 60) * u, gauss = (u, c, w, a) => a * Math.exp(-Math.pow((u - c) / w, 2));
        const pts = Array.from({ length: 181 }, (_, i) => { const u = i / 180; return [X(u), 330 - gauss(u, .16, .11, 65) - gauss(u, .43, .045, 42) - gauss(u, .58, .04, 52) - gauss(u, .70, .035, 38) - gauss(u, .88, .04, 220)]; });
        let s = S.t(S.w / 2, 30, ['Separation of serum proteins', 'Peak height is schematic'], { a: 'middle' }) + S.cizgi([[30, 330], [S.w - 25, 330]], { renk: 'muted' }) + S.cizgi(pts, { renk: 'accent', w: 3 });
        [[.16, 'γ'], [.43, 'β1'], [.58, 'α2'], [.70, 'α1'], [.88, 'Albumin']].forEach(([x, label]) => { s += S.t(X(x), label === 'Albumin' ? 91 : 355, label, { a: 'middle', c: 'b' }); });
        return s + S.t(X(.16), 385, 'IgG · IgA · IgM', { a: S.dar ? 'start' : 'middle', c: 'k' }) + DEK75_BOX(S, 20, 435, S.w - 40, 70, ['Total IgE ≠ specific IgE', 'Rarely useful in diagnosing anaphylaxis'], 'warn');
      } },
      { ad: 'RAST', metin: 'Specific IgE is measured by RAST. In a solid–liquid system, an insoluble allergen is incubated first with specific antibody in the patient\'s serum, then with radiolabelled anti-human IgE. Washing removes unbound material. [[K2 s. 321]]', ciz: (S, t) => {
        let s = DEK75_FLOW(S, [[['Polystyrene disc', 'Surface-bound allergen'], 'clin'], [['+ Patient serum', 'Specific IgE binds'], 'accent'], [['Washing', 'Unbound antibody is removed'], 'muted'], [['+ Radiolabelled anti-IgE', 'Attaches to bound IgE'], 'basic']], t, 16, 112);
        const c = S.w / 2;
        s += S.kutu(c - 80, 493, 160, 15, { dolgu: 'clin-soft', renk: 'clin' });
        s += S.daire(c, 486, 6, { dolgu: 'clin', renk: 'clin' }) + DEK75_Y(S, c, 468) + DEK75_Y(S, c, 439, 'basic', true);
        return s + S.t(c + 37, 454, '✦ label', { c: 'k' });
      } },
      { ad: 'ELISA / RIA', metin: 'Immunodiffusion measures the precipitating antigen–antibody complex. In indirect ELISA, the patient\'s antibody binds to the antigen, then an enzyme-linked secondary antibody binds to the patient\'s antibody; the substrate gives a coloured product (peroxidase / alkaline phosphatase). In RIA, unlabelled sample antigen competes with radiolabelled antigen; the amount is found from a standard curve. [[K2 s. 321–322]]', ciz: (S, t) => {
        const c = S.w / 2;
        let s = S.t(c, 24, 'Indirect ELISA', { a: 'middle', c: 'b' });
        s += DEK75_BOX(S, c - 155, 43, 310, 95, ['Plate antigen → patient antibody', '→ enzyme-linked secondary antibody', '→ substrate → colour'], 'accent');
        s += S.kutu(c - 130, 159, 62, 40, { dolgu: Math.sin(t) > 0 ? 'accent' : 'accent-soft', renk: 'accent' }) + S.t(c - 50, 183, 'Spectrophotometer', { c: 'k' });
        s += S.t(c, 237, 'RIA: competition for binding', { a: 'middle', c: 'b' });
        s += DEK75_BOX(S, c - 155, 253, 310, 60, ['Sample antigen + ✦ antigen', 'Binds to antibody on the solid matrix'], 'basic');
        s += S.t(c, 345, 'Bound labelled antigen ↑', { a: 'middle', c: 'k' });
        s += S.ok([[c - 115, 477], [c - 115, 362]], { renk: 'muted' }) + S.ok([[c - 115, 477], [c + 130, 477]], { renk: 'muted' });
        const pts = Array.from({ length: 61 }, (_, i) => [c - 105 + i * 3.7, 467 - 94 * Math.exp(-i / 19)]);
        return s + S.cizgi(pts, { renk: 'basic', w: 3 }) + S.t(c, 510, 'Unlabelled sample antigen →', { a: 'middle', c: 'k' });
      } },
      { ad: 'Complement', metin: 'In radial immunodiffusion, specific antiserum is in the agar and the patient\'s serum is placed in wells. Complement may rise in acute inflammation; it may fall in deficiency and consumption, and in liver/kidney disease. In allergy, C3 or C4 falls; C3a, C4a and C5a rise. Tissue immune complexes are assessed by immunohistochemistry and radiolabelled C1q; they are not routinely measured in serum. [[K2 s. 322]]', ciz: S => {
        const c = S.w / 2;
        let s = S.t(c, 26, ['Agar + specific antiserum', 'Patient serum in the wells'], { a: 'middle', c: 'b' }) + S.kutu(c - 152, 78, 304, 142, { dolgu: 'clin-soft', renk: 'clin' });
        [18, 29, 43].forEach((r, i) => { const x = c - 95 + i * 95; s += S.daire(x, 149, r, { renk: 'basic', dolgu: 'clin-soft' }) + S.daire(x, 149, 5, { dolgu: 'basic', renk: 'basic' }); });
        return s + S.t(c, 252, 'Larger precipitation ring → higher level', { a: 'middle', c: 'k' }) +
          S.t(c, 294, ['↑ Acute inflammation', '↓ Genetic deficiency · consumption', '↓ Liver / kidney disease'], { a: 'middle', lh: 25 }) +
          DEK75_BOX(S, c - 155, 380, 310, 65, ['In allergy C3 / C4 ↓', 'C3a · C4a · C5a ↑'], 'warn') +
          S.t(c, 488, ['Immune complex: tissue staining', 'and radiolabelled C1q'], { a: 'middle', c: 'k' });
      } },
      { ad: 'Lymphocytes', metin: 'T and B lymphocytes are identified with monoclonal antibodies. The number and percentage of T subsets allow follow-up, e.g. in acquired immunodeficiency. Function is assessed by measuring mitogen-stimulated proliferation through tritiated thymidine uptake (DNA synthesis). [[K2 s. 322–323]]', ciz: (S, t) => {
        const c = S.w / 2;
        let s = DEK75_BOX(S, c - 155, 15, 310, 130, ['T lymphocyte: monoclonal antibody', 'Helper / cytotoxic: number and %', 'Mitogen: phytohaemagglutinin', 'and concanavalin A'], 'basic');
        s += DEK75_BOX(S, c - 155, 165, 310, 130, ['B: fluorescent / enzyme-linked antibody', 'Plasma cell: PCA1 · PC1', 'Mitogen: staphylococcal protein A', 'and pokeweed'], 'ok');
        s += DEK75_AK(S, [[c, 298], [c, 339]], t, 'basic');
        for (let i = 0; i < 4; i++) s += S.daire(c - 69 + i * 46, 365, 17, { renk: 'basic', dolgu: 'basic-soft' });
        return s + S.t(c, 414, ['Mitogen → cell proliferation', 'Tritiated thymidine uptake', '= DNA synthesis'], { a: 'middle', lh: 25 });
      } },
      { ad: 'Mediators', metin: 'In vitro histamine release from basophils is limited to research laboratories; it does not trigger anaphylaxis but cannot exclude non-immune release. Histamine rises transiently. Tryptase, the neutral protease in mast cell granules, stays raised for 1–5 hours and indicates mast cell activation. [[K2 s. 323]]', ciz: S => {
        const X = x => 45 + x * (S.w - 70) / 6, Y = y => 323 - 180 * y;
        let s = S.t(S.w / 2, 26, 'Relative level (schematic)', { a: 'middle', c: 'b' }) + S.kutu(X(1), 78, X(5) - X(1), 245, { dolgu: 'accent-soft', renk: 'line' });
        s += S.t((X(1) + X(5)) / 2, 107, 'Tryptase: 1–5 h', { a: 'middle', renk: 'accent' });
        const a = [], b = [];
        for (let i = 0; i <= 120; i++) { const x = i / 20; a.push([X(x), Y(Math.exp(-Math.pow((x - .24) / .19, 2)))]); b.push([X(x), Y(x < 1 ? .75 * x : x <= 5 ? .75 : .75 * Math.exp(-3 * (x - 5)))]); }
        s += S.cizgi(a, { renk: 'warn', w: 3 }) + S.cizgi(b, { renk: 'accent', w: 3 });
        s += S.cizgi([[45, 78], [45, 323], [S.w - 25, 323]], { renk: 'muted' });
        for (let i = 0; i <= 6; i++) s += S.t(X(i), 349, String(i), { a: 'middle', c: 'k' });
        return s + S.t(S.w / 2, 380, 'Hours after the reaction', { a: 'middle', c: 'k' }) + S.t(S.w / 2, 414, 'Histamine: early, brief rise', { a: 'middle', c: 'k', renk: 'warn' }) + DEK75_BOX(S, 20, 451, S.w - 40, 76, ['Histamine release from basophils', 'In vitro test: research only'], 'warn');
      } }
    ]
  });

  const DEK75_SMOOTH = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  const DEK75_DIP = (x, start) => x <= start ? 0 : x <= 4 ? DEK75_SMOOTH((x - start) / (4 - start)) : Math.exp(-(x - 4) / 2.5);
  const DEK75_CURVES = [
    { renk: 'basic', f: (x, p) => 100 - (15 + 45 * p.s) * DEK75_DIP(x, 1.5) },
    { renk: 'crit', f: (x, p) => x <= 2 ? 100 + 30 * (.5 + p.s) * Math.pow(Math.sin(Math.PI * x / 2), 2) : 100 - .8 * (15 + 45 * p.s) * DEK75_DIP(x, 2) },
    { renk: 'warn', kesik: true, f: (x, p) => 100 - .6 * (15 + 45 * p.s) * p.s * Math.exp(-Math.pow((x - 3) / 2, 2)) },
    { renk: 'muted', f: x => x <= 2 ? 75 : 100 - 25 * Math.exp(-(x - 2) / 2.5) }
  ];
  DEK75_VIZ.fek75_anes = el => SEKIL.grafik(el, {
    baslik: 'Transient immune suppression increases with surgical stress', vb: [640, 450], vbDar: [380, 490],
    x: { min: 0, max: 10, ad: 'Time (schematic)', adimlar: [0, 2, 10] },
    y: { min: 0, max: 150, ad: 'Activity relative to baseline (%)', adimlar: [0, 50, 100, 150] },
    param: [{ id: 's', ad: 'Surgical stress (0 mild · 1 major)', min: 0, max: 1, adim: .05, deger: .5 }],
    egriler: DEK75_CURVES, yatay: () => [{ y: 100, ad: 'baseline' }],
    bolgeler: () => [{ x1: 0, x2: 2, renk: 'clin-soft' }, { x1: 2, x2: 10, renk: 'paper' }],
    noktalar: p => [{ x: 1, y: DEK75_CURVES[1].f(1, p), renk: 'crit' }, { x: 4, y: DEK75_CURVES[1].f(4, p), renk: 'crit' }, { x: 4, y: DEK75_CURVES[0].f(4, p), renk: 'basic' }],
    ek: (S, p, X, Y) => {
      let s = S.t(X(2.3), Y(140), ['0–2: anaesthesia / surgery', '2–10: postoperative'], { c: 'k' });
      ['T cell count / function', 'NK activity', 'Phagocytosis', 'Ciliary activity / barriers'].forEach((ad, i) => {
        const y = Y(37 - i * 9);
        s += S.cizgi([[X(2.4), y - 4], [X(3.2), y - 4]], { renk: DEK75_CURVES[i].renk, kesik: i === 2, w: 3 }) + S.t(X(3.5), y, ad, { c: 'k' });
      });
      return s;
    },
    okuma: p => DEK75_REF(`<b>${p.s >= .7 ? 'Major' : p.s <= .3 ? 'Mild' : 'Moderate'} surgical stress.</b> Ciliary activity decreases and physicochemical barriers weaken. Suppression of phagocytosis increases with stress. Raised cortisol reduces the number and function of T lymphocytes. NK cell numbers initially rise through recruitment from the extravascular space, lymph nodes and spleen. Suppressor monocytes then reduce NK cell activity. The effects are reversible. [[K2 s. 323]]`)
  });

  const DEK75_DRUGS = [
    ['Propanidid', 540, 1700, 'warn', 'Induction agents: propanidid (1/540–1/1700) and althesin (1/900–1/1100) have caused reactions much more often than thiopental (1/14 000).'],
    ['Althesin', 900, 1100, 'warn', 'Induction agent; 1/900–1/1100. A historical comparison together with propanidid.'],
    ['Gelatin products', 1000, 1000, 'clin', '1/1000. Haemaccel causes direct histamine release from mast cells without complement activation or IgE production.'],
    ['Muscle relaxants', 1200, 1200, 'crit', 'The most common cause of life-threatening reactions; up to 1/1200 exposures. Most are IgE-mediated; the most common agent is suxamethonium. Alcuronium and atracurium cause reactions more often than pancuronium and vecuronium.'],
    ['Penicillin', 2500, 10000, 'accent', 'The antibiotic most often responsible for intraoperative allergic reactions; mortality ≈10% in those affected. The β-lactam ring opens; the penicilloyl group binds to plasma protein and IgE is made.'],
    ['All anaesthetic cases', 5000, 25000, 'ink', 'Anaphylaxis in 1/5000–1/25 000 anaesthetic cases; mortality 3.4%. The drug–host protein complex initiates the immune response.'],
    ['Plasma proteins', 10000, 10000, 'clin', 'Reaction rate for plasma protein products is 1/10 000.'],
    ['Thiopental', 14000, 14000, 'basic', 'Reported reaction rate 1/14 000; rarer than with propanidid and althesin.'],
    ['Local anaesthetics', null, null, 'muted', 'True allergy is rare and IgE-mediated; IgE-mediated allergy to the preservative methylparaben has also been reported.'],
    ['Protamine', null, null, 'muted', 'IgE-, IgG- or complement-mediated reaction: anaphylaxis, or acute pulmonary hypertension and right ventricular failure. Rate not given.']
  ];
  DEK75_VIZ.fek75_alerji = el => {
    const list = [3, 0, 1, 2, 4, 5, 6, 7, 8, 9].map(i => ({ d: String(i), ad: DEK75_DRUGS[i][0] }));
    const stop = SEKIL.sahne(el, {
      baslik: 'Reported rates of drug reactions; select a row or button', vb: [640, 605], vbDar: [360, 910],
      secenek: { id: 'ilac', ad: 'Select a drug or reaction', liste: list },
      ciz: (S, t, p) => {
        const lo = S.dar ? 25 : 210, hi = S.w - 25;
        const X = n => lo + Math.log(n / 500) / Math.log(50) * (hi - lo);
        let s = S.t(S.w / 2, 24, 'Common ← 1 / N cases → Rare', { a: 'middle', c: 'b' });
        [500, 1000, 5000, 10000, 25000].forEach((n, i) => {
          s += S.cizgi([[X(n), 42], [X(n), S.dar ? 705 : 420]], { renk: 'line', w: 1 });
          s += S.t(X(n), 52 + (i % 2) * 19, String(n).replace('10000', '10 thousand').replace('25000', '25 thousand'), { a: 'middle', c: 'k' });
        });
        DEK75_DRUGS.slice(0, 8).forEach((d, i) => {
          const y = (S.dar ? 117 : 112) + i * (S.dar ? 81 : 41), sel = +p.ilac === i;
          const value = i === 3 ? 'up to 1 in 1200' : d[1] === d[2] ? `1/${d[1]}` : `1/${d[1]}–1/${d[2]}`;
          // Gerçek HTML düğmeleri klavyeyle seçim sağlar; geniş SVG satırı dokunma hedefidir.
          s += `<g data-i="${i}" style="cursor:pointer"><title>${d[0]}: ${value}</title>`;
          s += S.kutu(8, y - (S.dar ? 32 : 22), S.w - 16, S.dar ? 70 : 38, { dolgu: sel ? 'accent-soft' : 'paper', renk: sel ? 'accent' : 'line', w: sel ? 2 : 1 });
          s += S.t(S.dar ? 19 : 18, S.dar ? y - 10 : y - 4, d[0], { c: 'b k' });
          s += S.t(S.dar ? S.w - 18 : 18, S.dar ? y + 12 : y + 12, value, { a: S.dar ? 'end' : 'start', c: 'k' });
          const yy = S.dar ? y + 25 : y;
          [500, 1000, 5000, 10000, 25000].forEach(n => { s += S.cizgi([[X(n), yy - 6], [X(n), yy + 6]], { renk: 'line', w: 1 }); });
          s += S.cizgi([[X(d[1]), yy], [X(d[2]), yy]], { renk: d[3], w: sel ? 7 : 4 });
          s += S.daire(X(d[1]), yy, 4, { renk: d[3], dolgu: d[3] });
          if (d[1] !== d[2]) s += S.daire(X(d[2]), yy, 4, { renk: d[3], dolgu: d[3] });
          if (i === 3) s += S.t(X(1200) + 10, yy - 5, 'highest reported rate', { c: 'k', renk: 'crit' });
          s += '</g>';
        });
        const y = S.dar ? 761 : 456;
        s += '<g data-i="8" style="cursor:pointer">' + DEK75_BOX(S, 12, y, S.w - 24, 48, ['Local anaesthetic: true allergy rare'], 'muted') + '</g>';
        return s + '<g data-i="9" style="cursor:pointer">' + DEK75_BOX(S, 12, y + 61, S.w - 24, 70, ['Protamine: IgE / IgG / complement', 'Anaphylaxis or pulmonary hypertension', '+ right ventricular failure'], 'muted') + '</g>';
      },
      metin: p => { const i = +p.ilac, d = DEK75_DRUGS[i]; return DEK75_REF(`<b>${d[0]}.</b> ${d[4]} [[K2 s. ${i === 4 ? '323–324' : '323'}]]`); }
    });
    const pick = e => { const row = e.target.closest('g[data-i]'); if (row) el.querySelector(`button[data-s="${row.dataset.i}"]`).click(); };
    el.addEventListener('click', pick);
    return () => { el.removeEventListener('click', pick); stop(); };
  };
})();
