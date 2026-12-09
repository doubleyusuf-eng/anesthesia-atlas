(function () {
  'use strict';
  const VIZ = window.VIZ;
  const seyir = [
    { ad: 'Sudden death', renk: 'clin', f: x => .89 * Math.min(1, (1 - x) * 38),
      bilgi: 'Function stays high for a long time. The final change is sudden and severe.' },
    { ad: 'Terminal illness', renk: 'accent', f: x => .84 * (1 - x ** 6),
      bilgi: 'Preserved function is followed by a loss that accelerates and progresses steadily in the final phase of the disease.' },
    { ad: 'Organ failure', renk: 'warn', f: x => (.85 - .47 * x - .23 * Math.sin(3 * Math.PI * x) ** 8) * Math.min(1, (1 - x) * 14),
      bilgi: 'In COPD or heart failure, each marked fall represents a decompensation. Between crises, function can be partly regained.' },
    { ad: 'Frailty', renk: 'basic', f: x => .29 - .23 * x,
      bilgi: 'Function is limited from the outset. The decline is slow and the change before death is less marked.' }
  ];

  function paneller(S) {
    const w = S.dar ? 180 : 320, h = S.dar ? 124 : 128;
    const grafikler = seyir.map((s, i) => {
      const sol = (i % 2) * w + 14, ust = Math.floor(i / 2) * h;
      const x = u => sol + 8 + u * (w - 42);
      const y = v => ust + h - 24 - v * (h - 52);
      const iz = Array.from({ length: 121 }, (_, k) => [x(k / 120), y(s.f(k / 120))]);
      return S.t(sol + 6, ust + 19, s.ad, { c: 'b', renk: s.renk })
        + S.cizgi([ [x(0), y(1)], [x(0), y(0)], [x(1), y(0)] ], { renk: 'muted', w: 1 })
        + S.cizgi(iz, { renk: s.renk, w: 3 })
        + S.daire(x(1), y(s.f(1)), 3, { dolgu: s.renk, renk: s.renk })
        + S.t(x(1), y(0) + 17, 'Death', { a: 'end', c: 'k m' });
    });
    return '<g class="ag02b-paneller">' + grafikler.join('') + '</g>';
  }

  VIZ.ag02b_yorunge = (el) => SEKIL.grafik(el, {
    baslik: 'Change in functional status over time', vb: [640, 265], vbDar: [360, 255],
    x: { min: 0, max: 1, ad: 'Time' }, y: { min: 0, max: 1, ad: 'Level of function' },
    secenek: { id: 'tip', ad: 'Trajectory', liste: [{ d: 'tumu', ad: 'All' }, ...seyir.map((s, i) => ({ d: String(i), ad: s.ad }))] },
    egriler: seyir.map((s, i) => ({ f: s.f, renk: s.renk, w: 4, goster: p => Number(p.tip) === i })),
    ek: (S, p, X, Y) => p.tip === 'tumu' ? paneller(S) : S.t(X(0) + 6, Y(.98) + 5, 'High', { c: 'k m' })
      + S.t(X(0) + 6, Y(.02) - 4, 'Low', { c: 'k m' })
      + S.daire(X(1), Y(seyir[p.tip].f(1)), 4, { dolgu: seyir[p.tip].renk })
      + S.t(X(1), Y(0) + 20, 'Death', { a: 'end', c: 'k' }),
    okuma: p => (p.tip === 'tumu' ? 'On the vertical axis, function increases from bottom to top. Time runs from left to right. Select a trajectory to enlarge its axes and curve.' : seyir[p.tip].bilgi) + ' [[K8 C2 s. 75–76]]'
  });

  VIZ.ag02b_agri = (el) => SEKIL.cizim(el, {
    baslik: 'Cross-section of a subcutaneous infusion line',
    giris: 'Follow the line from the external connection to its tip under the skin. [[K8 C2 s. 77]]',
    gorunumler: [{ ad: 'Tissue cross-section', resim: '../img/agri/02b-infuzyon.webp', en: 1024, boy: 683, noktalar: [
      { x: 239, y: 110, ad: 'Infusion line', metin: 'It can reduce repeated cannulation attempts in a patient who cannot take oral drugs and has difficult vascular access. [[K8 C2 s. 77]]' },
      { x: 802, y: 415, ad: 'Tip under the skin', metin: 'The opioid is delivered from this tip into the subcutaneous tissue. The most appropriate dose conversion ratio when changing the route of administration is debated. [[K8 C2 s. 77]]' },
      { x: 553, y: 470, ad: 'Subcutaneous adipose tissue', metin: 'The subcutaneous route can also be used for some antiemetics, neuroleptics and fluids. [[K8 C2 s. 77]]' }
    ] }]
  });

  VIZ.ag02b_semptom = (el) => SEKIL.cizim(el, {
    baslik: 'Cortex, brainstem and gastrointestinal tract in emesis',
    giris: 'Motion, anxiety and gastric stasis can trigger the same symptom through different pathways. [[K8 C2 s. 81]]',
    gorunumler: [{ ad: 'Brain and stomach', resim: '../img/agri/02b-emezis.webp', en: 1024, boy: 525, noktalar: [
      { x: 221, y: 62, ad: 'Cerebral cortex', metin: 'Anxiety can trigger nausea via the cortical pathway. Figure 52.12 links this pathway with GABA. [[K8 C2 s. 81]]' },
      { x: 361, y: 431, ad: 'Brainstem', metin: 'The chemoreceptor trigger zone (dopamine, serotonin) responds to drugs and biochemical changes, and the vestibular nucleus (histamine, acetylcholine) to motion. Raised intracranial pressure is also an input in the figure. Histamine, acetylcholine and serotonin play a role in the vomiting centre. [[K8 C2 s. 81]]' },
      { x: 904, y: 350, ad: 'Gastrointestinal tract', metin: 'Gastric stasis, constipation and bowel obstruction can stimulate gastrointestinal input. Dopamine and serotonin are involved in this pathway. [[K8 C2 s. 81]]' }
    ] }]
  });

  VIZ.ag02b_olum = (el) => SEKIL.grafik(el, {
    baslik: 'Observed time from extubation to death',
    vb: [640, 185], vbDar: [360, 190],
    x: { min: 0, max: 934, ad: 'Time after extubation (minutes)', adimlar: [0, 300, 600, 900] },
    y: { min: 0, max: 1, ad: '' },
    secenek: { id: 'gorunum', ad: 'Time', liste: [
      { d: 'ortalama', ad: 'Range and mean' }, { d: 'aralik', ad: 'Range only' }
    ] },
    ek: (S, p, X, Y) => {
      const sol = X(4), sag = X(934), orta = X(153), y = 75;
      const uc = x => S.cizgi([ [x, y - 9], [x, y + 9] ], { renk: 'basic', w: 3 });
      let iz = S.cizgi([ [X(0), Y(0)], [sag, Y(0)] ], { renk: 'muted', w: 1 })
        + S.cizgi([ [sol, y], [sag, y] ], { renk: 'basic', w: 5 })
        + uc(sol) + uc(sag)
        + S.t(sol, y + 32, 'Shortest: 4', { c: 'b', renk: 'basic' })
        + S.t(sag, y + 32, 'Longest: 934', { a: 'end', c: 'b', renk: 'basic' });
      if (p.gorunum === 'ortalama') {
        iz += S.cizgi([ [orta, y - 27], [orta, y] ], { renk: 'clin' })
          + S.daire(orta, y, 6, { dolgu: 'clin', renk: 'paper', w: 2 })
          + S.t(orta, y - 35, 'Mean: 153', { a: 'middle', c: 'b', renk: 'clin' });
      }
      return iz;
    },
    okuma: p => (p.gorunum === 'ortalama'
      ? 'In 74 patients the mean time was 153 minutes. The mean lies closer to the short end of the observed range.'
      : 'In the series, the earliest death was seen 4 minutes after extubation and the latest 934 minutes after. The two ends of the line show these observations.') + ' [[K8 C2 s. 84]]'
  });

  VIZ.ag02b_pediatri = (el) => SEKIL.cizim(el, {
    baslik: 'Paediatric palliative care conversation',
    giris: 'In the interview, the child\'s question, the parent\'s observation and the clinician\'s assessment provide different information. [[K8 C2 s. 85]]',
    gorunumler: [{ ad: 'Child and family', resim: '../img/agri/02b-pediatri.webp', en: 1024, boy: 683, noktalar: [
      { x: 477, y: 248, ad: 'The child\'s question', metin: 'A ten-year-old child may wonder about the details of the dying process. The content of the explanation is determined by the child\'s developmental level. [[K8 C2 s. 85]]' },
      { x: 211, y: 249, ad: 'The parent\'s observation', metin: 'In retrospective interviews, parents reported that pain, fatigue and breathlessness caused their children severe distress. [[K8 C2 s. 85]]' },
      { x: 836, y: 246, ad: 'The clinician\'s assessment', metin: 'Neurological findings have been reported more commonly in paediatric patients. Estimating prognosis and deciding whether to stop treatment are also difficult for the clinician. [[K8 C2 s. 85]]' }
    ] }]
  });
})();
