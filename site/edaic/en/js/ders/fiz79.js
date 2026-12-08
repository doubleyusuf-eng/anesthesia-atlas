/* Bölüm 79 · Stres yanıtı — nitel, etkileşimli SEKIL modelleri. */
(function () {
  'use strict';
  const D79_VIZ = window.VIZ;
  const D79_RM = window.VIZ_YARDIM.RM;
  const D79_agirlik = ['', 'Mild', 'Moderate', 'Severe'];
  function D79_satir(text, limit) {
    return String(text).split('\n').flatMap(line => {
      const out = []; let row = '';
      line.split(' ').forEach(word => {
        if (row && (row + ' ' + word).length > limit) { out.push(row); row = word; }
        else row += (row ? ' ' : '') + word;
      });
      out.push(row); return out;
    });
  }
  function D79_kart(S, x, y, w, text, renk = 'accent', h) {
    const lines = D79_satir(text, Math.floor((w - 22) / (S.dar ? 8.1 : 7.5)));
    const height = h || Math.max(42, lines.length * 19 + 20);
    return { h: height, s: S.kutu(x, y, w, height, { renk, dolgu: renk + '-soft' }) + S.t(x + w / 2, y + height / 2 + 5 - (lines.length - 1) * 9.5, lines, { a: 'middle', lh: 19 }) };
  }
  function D79_yol(S, pts, t, renk, active = true, n = 4) {
    return S.ok(pts, { renk, soluk: !active }) + (active ? S.akis(pts, t, { renk, n, hiz: 0.22 }) : '');
  }
  function D79_adim(el, cfg) {
    const clean = SEKIL.adim(el, cfg);
    if (D79_RM) el.querySelector('[data-i="' + (cfg.adimlar.length - 1) + '"]').click();
    return clean;
  }

  D79_VIZ.f79_tetik = el => D79_adim(el, {
    baslik: 'Neural and cytokine pathways from injury to the hypothalamus',
    vb: [640, 540], vbDar: [360, 600], hareket: true,
    adimlar: [
      ['Stressor', 'Trauma, burns, surgery and critical illness trigger the stress response. The magnitude of the response is related to the magnitude of the stressor.'],
      ['Neural pathway', 'Autonomic and sensory afferents carry impulses from the site of injury to the hypothalamus.'],
      ['Local inflammation', 'Cytokine release, complement activation, leucocyte recruitment, platelet activation and the coagulation cascade make up the local response.'],
      ['Cytokine spillover', 'IL-6, interferons and TNF spill over into the systemic circulation and stimulate the hypothalamus.'],
      ['Response begins', 'The hypothalamus activates the sympathetic system and the pituitary; metabolic, immune and haematological responses follow.']
    ].map(([ad, metin], i) => ({ ad, metin: metin + ' [[K1 s. 387]]', ciz: (S, t) => {
      const cx = S.w / 2, bottom = S.dar ? 340 : 280;
      const left = cx - 125, right = cx + 125;
      let s = D79_kart(S, cx - 95, 20, 190, 'Hypothalamus', 'accent', 44).s;
      const nerve = [[left, bottom], [left, 86], [cx - 65, 64]];
      const blood = [[right, bottom], [right, 86], [cx + 65, 64]];
      s += S.cizgi(blood, { renk: 'crit-soft', w: 16 });
      s += D79_yol(S, nerve, t, 'basic', i === 1 || i === 4);
      s += D79_yol(S, blood, t, 'crit', i === 3 || i === 4);
      if (i !== 4) s += S.t(left + 12, 113, ['Autonomic and', 'duysal', 'afferentler'], { lh: 19 });
      s += S.t(right - 12, 195, ['Systemic', 'circulation', 'IL-6 · TNF', 'Interferons'], { a: 'end', lh: 19 });
      const labels = i === 2 ? ['Site of injury', 'Cytokine release', 'Complement activation', 'Leucocyte recruitment', 'Platelet activation', 'Coagulation cascade'] : ['Site of injury', 'Trauma · Burns', 'Surgery · Critical illness'];
      s += D79_kart(S, cx - 155, bottom, 310, labels.join('\n'), 'crit', i === 2 ? 154 : 90).s;
      if (i !== 2) s += S.cizgi([[cx - 136, bottom + 12], [cx - 143, bottom + 24], [cx - 133, bottom + 33]], { renk: 'crit', kesik: true });
      if (i === 0) s += S.t(cx, bottom + 120, ['Small stressor → small response', 'Large stressor → large response'], { a: 'middle', lh: 21 });
      if (i === 4) {
        s += D79_kart(S, cx - 105, 91, 210, 'Sympathetic outflow ↑\nPituitary hormones', 'warn', 62).s;
        s += S.ok([[cx, 64], [cx, 91]], { renk: 'accent' });
        s += S.t(cx, bottom + 120, ['Metabolic · Immune', 'Haematological response'], { a: 'middle', lh: 21 });
      }
      return s;
    } }))
  });

  function D79_eksenCiz(S, t, step) {
    const w = S.dar ? 316 : 284, x1 = 22, x2 = S.dar ? 22 : 334;
    let s = D79_kart(S, S.w / 2 - 100, 12, 200, 'Hypothalamus', 'accent', 44).s;
    function column(x, y, title, rows, renk, active) {
      let g = D79_kart(S, x, y, w, title, renk, 42).s;
      const path = S.dar ? [[12, 56], [12, y + 21], [x, y + 21]] : [ [S.w / 2, 56], [S.w / 2, 66], [x + w / 2, 66], [x + w / 2, y]];
      g += D79_yol(S, path, t, renk, active);
      y += 62;
      rows.forEach(text => {
        const box = D79_kart(S, x + 20, y, w - 20, text, renk);
        g += D79_yol(S, [[x + 8, y - 20], [x + 8, y + box.h / 2], [x + 20, y + box.h / 2]], t, renk, active, 2);
        g += box.s; y += box.h + 16;
      });
      return g;
    }
    s += column(x1, 80, 'Sympathetic system ↑', [
      'Adrenal medulla\nAdrenaline ↑ (systemic)',
      'Sympathetic nerve endings\nSome noradrenaline spills over into the circulation',
      'Kidney: renin ↑\n→ Angiotensin II\n→ Adrenal cortex\n→ Aldosterone ↑',
      'Pancreas (Langerhans)\nα: glucagon ↑\nβ: insulin ↓'
    ], 'warn', step !== 1);
    s += column(x2, S.dar ? 550 : 80, 'Pituitary', [
      'ACTH → Adrenal cortex\n→ Cortisol ↑\nStress hormone',
      'GH ↑',
      'ADH ↑ → Collecting duct\nWater reabsorption ↑',
      'Other pituitary hormones: unchanged (according to the book)'
    ], 'accent', step !== 0);
    const y = S.dar ? 1000 : 560;
    if (step === 2) {
      s += D79_kart(S, S.w / 2 - 150, y, 300, 'Aldosterone + cortisol\nMineralocorticoid effect\n↓\nKidney: Na⁺ and water\nreabsorption ↑', 'basic').s;
      s += S.ok([ [S.w / 2, y - 25], [S.w / 2, y]], { renk: 'basic', w: 3 });
    }
    return s;
  }
  D79_VIZ.f79_eksen = el => D79_adim(el, {
    baslik: 'Hormones of the sympathetic and pituitary arms', vb: [640, 700], vbDar: [360, 1140], hareket: true,
    adimlar: [
      ['Sympathetic arm', 'Adrenaline and glucagon rise, noradrenaline spillover increases and renin–angiotensin–aldosterone system activity increases. Insulin falls.'],
      ['Pituitary arm', 'ACTH increases cortisol; GH and ADH increase. ADH increases water reabsorption in the collecting duct.'],
      ['Convergence in the kidney', 'The mineralocorticoid effect of aldosterone and cortisol increases Na⁺ and water reabsorption.']
    ].map(([ad, metin], i) => ({ ad, metin: metin + ' [[K1 s. 387]]', ciz: (S, t) => D79_eksenCiz(S, t, i) }))
  });

  D79_VIZ.f79_metab = el => {
    const clean = SEKIL.sahne(el, {
      baslik: 'Qualitative effects of trauma severity and time on glucose, protein and fat',
      vb: [640, 770], vbDar: [360, 930], hareket: true,
      param: [
        { id: 'a', ad: 'Severity of trauma', min: 1, max: 3, adim: 1, deger: D79_RM ? 3 : 2 },
        { id: 'h', ad: 'After injury', min: 0, max: 48, adim: 1, deger: D79_RM ? 24 : 6, birim: 'saat' }
      ],
      ciz: (S, t, p) => {
        const x = 20, w = S.w - 40, cx = S.w / 2;
        let s = D79_kart(S, x, 15, w, 'Carbohydrate', 'warn', 42).s;
        s += S.t(cx, 82, ['Insulin ↓ · Glucagon ↑', 'Anti-insulin: catecholamines,', 'cortisol and, less so, GH'], { a: 'middle', lh: 21 });
        const bh = p.h > 0 ? p.a * 18 : 0;
        s += S.kutu(x + 12, 145, 35, 64, { renk: 'warn' });
        if (bh) s += S.kutu(x + 15, 206 - bh, 29, bh, { renk: 'warn', dolgu: 'warn', r: 2 });
        s += S.t(x + 65, 165, ['Plasma glucose', 'Hyperglycaemia ∝ severity', D79_agirlik[p.a] + ' travma'], { lh: 21 });
        s += D79_kart(S, x, 235, w, 'Protein', 'clin', 42).s;
        s += S.t(cx, 300, ['Cortisol: breakdown and gluconeogenesis ↑', 'GH: anabolic effect predominates;', 'may limit muscle breakdown'], { a: 'middle', lh: 21 });
        const active = p.h >= 12, shrink = active ? p.a * 6 : 0;
        s += D79_kart(S, x + shrink / 2, 365 + shrink / 2, 100 - shrink, 'Muscle', 'clin', 54 - shrink).s;
        s += D79_kart(S, S.w - 132, 365, 112, 'Liver', 'clin', 54).s;
        const path = [[x + 100, 392], [S.w - 132, 392]];
        s += D79_yol(S, path, t * (p.h <= 14 ? 0.35 : 1), 'clin', active, p.a + 1);
        s += S.t(cx, 354, 'Amino acids', { a: 'middle' });
        const state = p.h === 0 ? 'Moment of injury' : p.h < 12 ? 'Protein anabolism suppressed' : p.h <= 14 ? '12–14 h: muscle breakdown begins' : 'Muscle breakdown continues';
        s += S.t(cx, 446, state, { a: 'middle' });
        if (active) {
          s += S.ok([ [S.w - 76, 419], [S.w - 76, 470], [cx, 470], [cx, 486]], { renk: 'clin' });
          s += D79_kart(S, x, 486, w, 'Gluconeogenesis + acute-phase proteins\nNitrogen excreted > nitrogen taken in\nNegative nitrogen balance', 'clin', 88).s;
        }
        const y = S.dar ? 605 : 600;
        s += D79_kart(S, x, y, w, 'Fat', 'accent', 42).s;
        s += S.t(cx, y + 66, ['Glucagon ↑ · Insulin ↓', 'Catecholamines, cortisol and GH ↑'], { a: 'middle', lh: 21 });
        s += D79_kart(S, x, y + 105, 110, 'Adipose tissue', 'accent', 44).s;
        s += D79_yol(S, [[x + 110, y + 127], [S.w - 130, y + 127]], t, 'accent', p.h > 0, p.a + 1);
        s += D79_kart(S, S.w - 130, y + 100, 110, 'Lipolysis\nKetogenesis', 'accent', 54).s;
        return s;
      },
      metin: p => p.h === 0 ? '<b>Moment of injury.</b> Advance the clock. [[K1 s. 387]]' : '<b>' + D79_agirlik[p.a] + ' travma, ' + p.h + '. saat.</b> ' + (p.h < 12 ? 'Glucose is raised; protein anabolism is suppressed and muscle breakdown has not yet started.' : p.h <= 14 ? 'The transition interval in which muscle breakdown begins; amino acid flux starts.' : 'Amino acids are used for gluconeogenesis and acute-phase protein synthesis. Nitrogen balance becomes more negative as trauma severity increases.') + ' [[K1 s. 387–388]]'
    });
    const label = () => { el.querySelector('[data-o="a"]').textContent = D79_agirlik[+el.querySelector('[data-k="a"]').value]; };
    el.addEventListener('input', label); label();
    return () => { el.removeEventListener('input', label); clean(); };
  };

  const D79_zararlar = [
    { ad: 'Cardiovascular', root: 'Catecholamines + angiotensin II ↑', chain: ['Vasoconstriction, hypertension and tachycardia', 'Myocardial work ↑', 'Ischaemia in a susceptible patient'] },
    { ad: 'Hyperglycaemia', root: 'Glucose ↑', branches: ['Wound healing impaired; wound infection ↑', 'In the critically ill: associated with mortality, hospital-acquired infection, the need for renal replacement therapy and polyneuropathy'], note: 'Tight control in the book: 4.4–6.1 mmol/L; risk of hypoglycaemia. Do not use as a current target; see the Atlas note.' },
    { ad: 'Protein catabolism', root: 'Negative nitrogen balance\nMajor surgery: muscle loss up to 0.5 kg per day', branches: ['Weakness → immobility → venous thromboembolism', 'Respiratory muscle loss → respiratory failure', 'Cardiac muscle loss in severe malnutrition → arrhythmia'], note: 'According to the book there is no method to prevent it; carbohydrate loading and low-dose glucose may reduce the loss.' },
    { ad: 'Electrolytes', root: 'Aldosterone + cortisol\nMineralocorticoid effect', chain: ['Na⁺ and water retention; K⁺ excretion ↑', 'Hypokalaemia', 'Muscle weakness, arrhythmia, ileus'] },
    { ad: 'Fluid overload', root: 'Excess ADH + excess mineralocorticoid activity + IV fluid', chain: ['Fluid overload'], branches: ['Left ventricular failure in a susceptible patient', 'Wound dehiscence and anastomotic leak'] },
    { ad: 'Thromboembolism', root: 'Procoagulant state', chain: ['Deep vein thrombosis (DVT)', 'Pulmonary embolism'] },
    { ad: 'Immunity', root: 'Cortisol', branches: ['According to the book: CD8⁺ T cell division ↑ → CD4⁺ helper T cell division ↓ → increased susceptibility to pathogens', 'Inflammation ↓: capillary permeability, prostaglandin synthesis (phospholipase inhibition), cytokine release and leucocyte migration ↓'] }
  ];
  D79_VIZ.f79_zarar = el => {
    const clean = SEKIL.sahne(el, {
      baslik: 'Explore the harms of the stress response by selecting a system', vb: [640, 820], vbDar: [360, 1050],
      secenek: { id: 's', ad: 'System', liste: D79_zararlar.map((z, i) => ({ d: String(i), ad: (i + 1) + ' · ' + z.ad })) },
      ciz: (S, t, p) => {
        const cx = S.dar ? 180 : 95, y0 = 10;
        let s = S.daire(cx, y0 + 25, 22, { renk: 'line' });
        s += S.kutu(cx - 35, y0 + 52, 70, 95, { renk: 'line', dolgu: 'paper', r: 20 });
        s += S.cizgi([[cx - 40, 65], [cx - 60, 130]], { renk: 'line', w: 13 });
        s += S.cizgi([[cx + 40, 65], [cx + 60, 130]], { renk: 'line', w: 13 });
        s += S.cizgi([[cx - 17, 150], [cx - 23, 218]], { renk: 'line', w: 18 });
        s += S.cizgi([[cx + 17, 150], [cx + 23, 218]], { renk: 'line', w: 18 });
        const points = [[-16, 83], [17, 119], [-23, 173], [-65, 116], [65, 116], [23, 210], [22, 57]];
        points.forEach(([dx, dy], i) => {
          s += '<g data-f79-system="' + i + '" role="button" tabindex="0" aria-label="' + D79_zararlar[i].ad + '" aria-pressed="' + (p.s === String(i)) + '" style="cursor:pointer">';
          s += S.daire(cx + dx, dy, 17, { renk: 'crit', dolgu: p.s === String(i) ? 'crit-soft' : 'paper' });
          s += S.t(cx + dx, dy + 5, String(i + 1), { a: 'middle', c: 'b' }) + '</g>';
        });
        s += S.t(cx, 250, 'Tap a node', { a: 'middle' });
        const z = D79_zararlar[+p.s], x = S.dar ? 24 : 200, w = S.dar ? 312 : 416;
        let y = S.dar ? 280 : 16;
        const root = D79_kart(S, x, y, w, z.root, 'crit'); s += root.s; y += root.h;
        (z.chain || []).forEach(text => {
          s += S.ok([[x + w / 2, y], [x + w / 2, y + 22]], { renk: 'crit' }); y += 22;
          const b = D79_kart(S, x, y, w, text, 'crit'); s += b.s; y += b.h;
        });
        if (z.branches) {
          const start = y; y += 24;
          z.branches.forEach(text => {
            const b = D79_kart(S, x + 20, y, w - 20, text, 'crit');
            s += S.ok([[x + 8, start], [x + 8, y + b.h / 2], [x + 20, y + b.h / 2]], { renk: 'crit' });
            s += b.s; y += b.h + 16;
          });
        }
        if (z.note) s += D79_kart(S, x, y + 20, w, z.note, 'warn').s;
        return s;
      },
      metin: p => '<b>' + D79_zararlar[+p.s].ad + '.</b> Arrows show cause and effect; separate branches show parallel consequences. [[K1 s. 388]]'
    });
    const select = event => {
      const target = event.target.closest('[data-f79-system]');
      if (!target || (event.type === 'keydown' && !['Enter', ' '].includes(event.key))) return;
      event.preventDefault();
      const button = el.querySelector('[data-s="' + target.dataset.f79System + '"]');
      button.click(); button.focus();
    };
    el.addEventListener('click', select); el.addEventListener('keydown', select);
    return () => { el.removeEventListener('click', select); el.removeEventListener('keydown', select); clean(); };
  };

  const D79_yontem = [
    ['lomber', 'Neuraxial block (lumbar)', 'A neuraxial block performed before surgery interrupts afferent input; it does not affect cytokines. Pain, ileus and, especially in lower limb surgery, thromboembolism are reduced.'],
    ['yok', 'None', 'Both pathways stimulate the hypothalamus.'],
    ['torakal', 'Thoracic epidural', 'Lumbar autonomic nerves are not reliably blocked; the book describes it as less effective than a lumbar epidural.'],
    ['opioid', 'High-dose fentanyl', 'The hypothalamic–pituitary–adrenal axis is suppressed. The response may be abolished in abdominal and pelvic surgery; the need for postoperative ventilation increases.'],
    ['etomidat', 'Etomidate', 'Inhibition of 11-β-hydroxylase reduces cortisol and aldosterone synthesis. An induction dose can suppress steroid synthesis for up to 8 hours. Other general anaesthetics have little effect on the stress response.'],
    ['isitma', 'Intraoperative warming', 'Maintaining normothermia reduces the magnitude of the stress response.'],
    ['lap', 'Laparoscopy', 'Laparoscopy and other minimally invasive procedures cause less cytokine release than equivalent open surgery.']
  ];
  D79_VIZ.f79_azalt = el => SEKIL.sahne(el, {
    baslik: 'Sites of action of methods that reduce the stress response', vb: [640, 870], vbDar: [360, 970], hareket: true,
    secenek: { id: 'y', ad: 'Method', liste: D79_yontem.map(([d, ad]) => ({ d, ad })) },
    ciz: (S, t, p) => {
      const cx = S.w / 2, left = cx - 125, right = cx + 125;
      let s = D79_kart(S, cx - 120, 15, 240, 'Surgical injury', 'crit', 44).s;
      const paths = [[[cx - 80, 59], [left, 90], [left, 215], [cx - 70, 245]], [[cx + 80, 59], [right, 90], [right, 215], [cx + 70, 245]]];
      s += D79_yol(S, paths[0], t, 'basic', p.y !== 'lomber', p.y === 'torakal' ? 1 : 5);
      s += D79_yol(S, paths[1], t, 'crit', true, p.y === 'lap' ? 1 : 5);
      s += S.t(cx, 105, ['Afferent nerve (left)', 'Cytokines (right)'], { a: 'middle', lh: 22 });
      if (['lomber', 'torakal'].includes(p.y)) {
        s += S.t(left, 161, '✕', { a: 'middle', c: 'b', renk: 'ok' });
        s += S.t(cx, 184, p.y === 'lomber' ? ['Neural input blocked', 'Cytokine pathway open'] : ['Partial block', 'Lumbar autonomic nerves', 'not reliably blocked'], { a: 'middle', lh: 19 });
      }
      if (p.y === 'lap') s += S.t(cx, 184, ['Less cytokine', 'release'], { a: 'middle', lh: 20 });
      s += D79_kart(S, cx - 120, 245, 240, 'Hypothalamus', 'accent', 44).s;
      s += D79_yol(S, [[cx, 289], [cx, 334]], t, 'accent', p.y !== 'opioid');
      if (p.y === 'opioid') s += S.t(cx, 316, '✕ Axis suppressed', { a: 'middle', renk: 'ok' });
      s += D79_kart(S, cx - 120, 334, 240, 'Pituitary → ACTH\n→ Cortisol pathway', 'accent', 64).s;
      s += D79_yol(S, [[cx, 398], [cx, 435]], t, 'accent', p.y !== 'opioid');
      s += D79_kart(S, cx - 150, 435, 300, 'Adrenal cortex\n11-β-hydroxylase\n' + (p.y === 'etomidat' ? 'Etomidate: synthesis inhibition' : 'Steroid synthesis'), p.y === 'etomidat' ? 'ok' : 'accent', 86).s;
      if (p.y === 'etomidat') s += S.t(cx + 128, 480, '✕', { a: 'middle', renk: 'ok', c: 'b' });
      s += D79_yol(S, [[cx, 521], [cx, 553]], t, 'accent', p.y !== 'etomidat' && p.y !== 'opioid');
      s += D79_kart(S, cx - 150, 553, 300, 'Cortisol and aldosterone synthesis\nAldosterone secretion is also stimulated\nvia the renin–angiotensin pathway', 'accent', 86).s;
      const note = p.y === 'etomidat' ? 'Induction dose: up to 8 hours' : p.y === 'opioid' ? 'Need for postoperative\nventilation ↑' : p.y === 'lomber' ? 'Pain ↓ · Ileus ↓\nThromboembolism ↓' : p.y === 'isitma' ? 'Normothermia maintained' : p.y === 'torakal' ? 'Less effective than lumbar block' : p.y === 'lap' ? 'Minimally invasive surgery' : 'Both initiating pathways open';
      s += D79_kart(S, cx - 150, 660, 300, note, p.y === 'opioid' ? 'warn' : 'ok').s;
      // K1 yöntemler arasında sayısal etki büyüklüğü vermediği için sahte oran çizilmez.
      const result = p.y === 'yok' ? 'Stress response continues' : p.y === 'etomidat' ? 'Steroid synthesis reduced' : p.y === 'opioid' ? 'Response suppressed*' : 'Stress response reduced';
      s += S.t(cx, 790, result, { a: 'middle', c: 'b', renk: 'warn' });
      s += S.t(cx, 818, p.y === 'opioid' ? ['*High dose; in abdominal/pelvic', 'surgery (book)'] : ['Qualitative display;', 'no ratio between methods is given.'], { a: 'middle', lh: 20 });
      return s;
    },
    metin: p => '<b>' + D79_yontem.find(x => x[0] === p.y)[1] + '.</b> ' + D79_yontem.find(x => x[0] === p.y)[2] + ' [[K1 s. 388–389]]'
  });
})();
