/* Bölüm 74 · Anemi ve polisitemi — özgün, şematik çizimler. */
(function () {
  'use strict';
  const D74_VIZ = window.VIZ;
  const D74_RM = window.VIZ_YARDIM.RM;
  const D74_sec = (id, ad, labels) => ({ id, ad, liste: labels.map((ad, i) => ({ d: String(i), ad })) });
  const D74_kutu = (S, x, y, w, h, text, col = 'accent', active = true) =>
    S.kutu(x, y, w, h, { renk: active ? col : 'line', dolgu: active ? col + '-soft' : 'paper' }) +
    S.t(x + w / 2, y + h / 2 + 5 - (Array.isArray(text) ? (text.length - 1) * 9 : 0), text, { a: 'middle', c: 'k', lh: 18 });
  const D74_akis = (S, pts, t, n = 4, col = 'accent', w = 2) =>
    S.ok(pts, { renk: col, w }) + (n > 0 ? S.akis(pts, t, { n, renk: col, r: 3 }) : '');
  const D74_hucre = (S, x, y, type, active = true) => {
    let s = S.daire(x, y, 20, { dolgu: type > 2 ? 'crit-soft' : 'basic-soft', renk: active ? 'accent' : 'line', w: active ? 3 : 1.5 });
    if (type < 4) s += S.daire(x, y, type < 3 ? 11 : 8, { dolgu: 'muted', renk: 'muted' });
    if (type === 4) for (let j = 0; j < 5; j++) s += S.daire(x + (j % 3 - 1) * 9, y + (Math.floor(j / 3) - 0.5) * 10, 2, { dolgu: 'muted', renk: 'muted' });
    if (type === 5) s += S.daire(x, y, 10, { dolgu: 'paper', renk: 'crit' });
    return s;
  };
  const D74_eritroMetin = [
    'The common pluripotent haematopoietic stem cell differentiates into myeloid precursors committed to erythropoiesis. [[K1 s. 356]]',
    'The precursor first becomes the burst-forming unit, erythroid (BFU-E), then the colony-forming unit, erythroid (CFU-E). Both are targets of EPO. [[K1 s. 356]]',
    'Erythroblasts need B12 and folate for DNA synthesis; Hb synthesis starts early. Globin is synthesised in the cytoplasm and iron-containing haem in the mitochondria. [[K1 s. 356]]',
    'The penultimate cell: it has no nucleus but continues to make Hb with the remaining ribosomal RNA. [[K1 s. 356]]',
    'After 1–2 days in the circulation it loses its RNA and the ability to make Hb, and becomes a mature erythrocyte. [[K1 s. 356]]',
    'Hypoxaemia stimulates EPO secretion, mainly by the kidneys. The liver supplies ≈10%, a contribution that becomes important in end-stage renal failure. EPO stimulates BFU-E and CFU-E. The resulting increase in O₂-carrying capacity corrects hypoxaemia through negative feedback. [[K1 s. 356]]'
  ];
  D74_VIZ.f74_eritropoez = el => SEKIL.adim(el, {
    baslik: 'Steps of erythropoiesis and EPO negative feedback', vb: [640, 650], vbDar: [360, 950], hareket: true, oto: false,
    adimlar: ['Stem cell', 'BFU-E → CFU-E', 'Erythroblast', 'Reticulocyte', 'Erythrocyte', 'EPO loop'].map((ad, i) => ({ ad, metin: D74_eritroMetin[i] })),
    ortak: (S, i, t) => {
      const names = ['Stem cell', 'BFU-E', 'CFU-E', 'Erythroblast', 'Reticulocyte', 'Erythrocyte'];
      const pts = names.map((_, j) => S.dar ? [55, 58 + j * 57] : [55 + j * 105, 72]);
      let s = S.kutu(20, 14, S.dar ? 302 : 495, S.dar ? 303 : 106, { kesik: true });
      s += S.t(S.dar ? 305 : 260, 34, 'Bone marrow', { a: S.dar ? 'end' : 'middle', c: 'k m' });
      names.forEach((n, j) => {
        const [x, y] = pts[j], active = i === 5 || (i === 1 ? j === 1 || j === 2 : j === (i > 1 ? i + 1 : i));
        if (j) s += S.ok(S.dar ? [[x, y - 36], [x, y - 23]] : [[x - 82, y], [x - 25, y]], { renk: 'muted' });
        s += D74_hucre(S, x, y, j, active);
        s += S.t(S.dar ? 88 : x, S.dar ? y + 5 : 110, n, { a: S.dar ? 'start' : 'middle', c: 'k', renk: active ? 'ink' : 'muted' });
      });
      s += S.t(S.dar ? 230 : 580, S.dar ? 347 : 34, 'Circulation', { a: 'middle', c: 'k m' });
      const y = S.dar ? 390 : 155;
      if (i === 2) {
        const cw = S.dar ? 300 : 580, half = (cw - 30) / 2;
        s += S.kutu(30, y, cw, 118, { dolgu: 'crit-soft', renk: 'crit', r: 24 });
        s += S.t(30 + cw / 2, y + 21, 'Erythroblast', { a: 'middle', c: 'b k' });
        s += D74_kutu(S, 40, y + 31, half, 48, ['Globin', 'Cytoplasm'], 'basic');
        s += D74_kutu(S, 50 + half, y + 31, half, 48, ['Haem + Fe', 'Mitochondrion'], 'warn');
        s += S.t(30 + cw / 2, y + 105, 'B12 + folate → DNA', { a: 'middle', c: 'k' });
      } else if (i === 3 || i === 4) {
        const u = D74_RM ? 1 : S.clamp(t / 2, 0, 1), x = 80 + (i === 4 ? u * (S.dar ? 180 : 440) : 0);
        s += D74_hucre(S, x, y + 35, 5);
        if (i === 3) {
          s += '<g opacity="' + (1 - u) + '">' + S.daire(x + u * 65, y + 35, 9, { dolgu: 'muted' }) + '</g>';
          s += S.t(S.dar ? 180 : 330, y + 88, ['Nucleus extruded', 'Hb synthesis continues with rRNA'], { a: 'middle', c: 'k' });
        } else s += S.t(S.dar ? 180 : 320, y + 88, ['Enters circulation → 1–2 days', 'RNA lost, Hb synthesis stops'], { a: 'middle', c: 'k' });
        s += '<g opacity="' + (i === 3 ? 1 : 1 - u) + '">';
        for (let j = 0; j < 5; j++) s += S.daire(x - 10 + j * 5, y + 30 + (j % 2) * 10, 2, { dolgu: 'muted' });
        s += '</g>';
      } else s += D74_kutu(S, 30, y, S.dar ? 300 : 580, 95, i === 5 ? ['EPO → BFU-E and CFU-E', 'Erythrocyte production ↑'] : ['Erythrocyte production', 'Follow the cell sequence step by step']);
      const top = S.dar ? 540 : 305, cx = S.dar ? 180 : 320, w = S.dar ? 250 : 340;
      const rows = [['Hypoxaemia'], ['Kidney ≈90%', 'Liver ≈10%'], ['EPO → BFU-E and CFU-E'], ['O₂-carrying capacity ↑']];
      s += '<g opacity="' + (i === 5 ? 1 : 0.55) + '">';
      rows.forEach((r, j) => {
        s += D74_kutu(S, cx - w / 2, top + j * 78, w, 54, r, j === 3 ? 'ok' : 'accent');
        if (j) s += D74_akis(S, [[cx, top + (j - 1) * 78 + 54], [cx, top + j * 78]], i === 5 ? t : 0, i === 5 ? 2 : 0);
      });
      s += S.ok([[cx - w / 2, top + 261], [24, top + 261], [24, top + 27], [cx - w / 2, top + 27]], { renk: 'ok' });
      s += S.rozet(24, top + 145, '−', { renk: 'ok', dolgu: 'ok-soft', w: 28 });
      s += S.t(cx, top + 318, 'Negative feedback', { a: 'middle', c: 'k', renk: 'ok' });
      return s + '</g>';
    }
  });

  const D74_neden = [
    { items: [['Production = loss', 'Hb constant']], metin: 'While production matches loss, Hb stays constant. Anaemia develops when loss exceeds production. [[K1 s. 356]]' },
    { items: [['Iron deficiency', 'Microcytic, hypochromic'], ['B12 / folate deficiency', 'Megaloblastic'], ['End-stage renal disease', 'EPO ↓ · normocytic'], ['Chronic disease', 'IL-6 → hepcidin ↑']], metin: 'The bone marrow cannot make enough erythrocytes; the appearance of the erythrocyte gives a clue to the cause. [[K1 s. 356]]' },
    { items: [['Spherocytosis'], ['Sickle cell'], ['G6PD deficiency → MetHb'], ['ABO-incompatible transfusion', 'Intravascular haemolysis'], ['Autoimmune'], ['Mechanical: CPB, valve']], metin: 'Erythrocytes are destroyed within the vessels, or more often in the spleen; red cell lifespan is shortened. [[K1 s. 356–357]]' },
    { items: [['Acute: postpartum haemorrhage'], ['Chronic: colon carcinoma,', 'menstruation'], ['Intensive care: repeated', 'arterial blood sampling']], metin: 'Loss may be acute or chronic; in intensive care even blood sampling can cause significant blood loss. [[K1 s. 357]]' }
  ];
  D74_VIZ.f74_nedenler = el => {
    let previous = '0', from = 0, angle = 0;
    return SEKIL.sahne(el, {
      baslik: 'Balance of production and loss in anaemia', vb: [640, 440], vbDar: [360, 720], hareket: true,
      secenek: D74_sec('neden', 'Cause of anaemia', ['Balance', 'Inadequate production', 'Haemolysis', 'Bleeding']),
      metin: p => D74_neden[+p.neden].metin,
      ciz: (S, t, p) => {
        if (previous !== p.neden) { from = angle; previous = p.neden; }
        const paused = el.querySelector?.('.sk-oyn')?.getAttribute('aria-pressed') === 'false';
        angle = S.lerp(from, p.neden === '0' ? 0 : 18, D74_RM || paused ? 1 : S.clamp(t / 0.4, 0, 1));
        const cx = S.dar ? 180 : 155, y = 145, a = angle * Math.PI / 180;
        let s = S.t(cx, 30, p.neden === '0' ? 'Production = loss' : 'Production &lt; loss', { a: 'middle', c: 'b' });
        s += S.cizgi([[cx, y], [cx - 25, 260], [cx + 25, 260], [cx, y]], { dolgu: 'basic-soft', renk: 'basic' });
        const ends = [-1, 1].map(sign => [cx + sign * 102 * Math.cos(a), y + sign * 102 * Math.sin(a)]);
        s += S.cizgi(ends, { w: 5, renk: 'ink' });
        ends.forEach(([x, yy], j) => {
          s += S.cizgi([[x, yy], [x, yy + 35]], { renk: j ? 'crit' : 'basic' });
          s += D74_kutu(S, x - 47, yy + 35, 94, 46, j ? 'Loss' : 'Production', j ? 'crit' : 'basic');
          s += S.t(x, yy - 18, j ? (p.neden === '2' ? 'Destruction ↑' : p.neden === '3' ? 'Bleeding ↑' : 'Loss') : (p.neden === '1' ? 'Marrow ↓' : 'Marrow'), { a: 'middle', c: 'k' });
        });
        const h = p.neden === '0' ? 53 : 24;
        s += S.kutu(cx - 12, 48, 24, 60) + S.kutu(cx - 10, 106 - h, 20, h, { dolgu: p.neden === '0' ? 'ok' : 'crit', renk: 'line', r: 2 });
        s += S.t(cx + 22, 85, 'Hb', { c: 'k' });
        s += S.t(cx, 291, p.neden === '2' ? ['Usually: destruction in the spleen', 'Less often: intravascular'] : p.neden === '3' ? 'Blood is lost from the body' : 'Bone marrow → erythrocyte', { a: 'middle', c: 'k' });
        const x = S.dar ? 25 : 320, top = S.dar ? 335 : 26, w = S.dar ? 310 : 300;
        D74_neden[+p.neden].items.forEach((v, j) => { s += D74_kutu(S, x, top + j * 61, w, 53, v, p.neden === '0' ? 'ok' : 'warn'); });
        return s;
      }
    });
  };

  const D74_sonuc = [
    { title: 'Hypovolaemia', labels: [[0, 'Tachycardia'], [2, 'Hypotension'], [3, 'Oliguria']], metin: 'In acute blood loss the picture is one of hypovolaemia: tachycardia, hypotension, oliguria. [[K1 s. 357]]' },
    { title: 'Mild chronic anaemia', labels: [[4, 'Lethargy'], [1, 'Exertional dyspnoea']], metin: 'Mild chronic anaemia causes lethargy and exertional dyspnoea; what matters most is the underlying cause (e.g. colon carcinoma). [[K1 s. 357]]' },
    { title: 'Severe chronic anaemia', labels: [[0, ['Cardiac output ↑', 'Palpitations']]], metin: 'When O₂-carrying capacity falls, cardiac output must rise; the patient notices palpitations. [[K1 s. 357]]' },
    { title: 'Arterial disease + anaemia', labels: [[0, 'Angina'], [5, 'Claudication'], [0, ['High-output', 'heart failure']]], metin: 'In those with pre-existing coronary or peripheral arterial disease, angina or claudication occurs; high-output heart failure may develop. [[K1 s. 357]]' }
  ];
  D74_VIZ.f74_sonuc = el => SEKIL.sahne(el, {
    baslik: 'Organ manifestations of anaemia', vb: [640, 380], vbDar: [360, 400],
    secenek: D74_sec('durum', 'Patient group', ['Acute blood loss', 'Chronic · mild', 'Chronic · severe', 'Coronary / peripheral arterial disease']),
    metin: p => D74_sonuc[+p.durum].metin,
    ciz: (S, t, p) => {
      const cx = S.dar ? 76 : 160, d = D74_sonuc[+p.durum], x = S.dar ? 154 : 340, w = S.dar ? 192 : 275;
      let s = S.t(S.dar ? 180 : 320, 28, d.title, { a: 'middle', c: 'b' });
      s += S.daire(cx, 78, 24, { renk: 'line', dolgu: 'basic-soft' });
      s += S.kutu(cx - 36, 110, 72, 150, { dolgu: 'basic-soft', r: 24 });
      s += S.cizgi([[cx - 24, 260], [cx - 27, 340]], { renk: 'line', w: 18 });
      s += S.cizgi([[cx + 24, 260], [cx + 27, 340]], { renk: 'line', w: 18 });
      const organs = [[cx + 10, 162], [cx - 19, 142], [cx, 200], [cx + 23, 226], [cx, 78], [cx + 27, 303]];
      organs.forEach(([a, b], j) => { s += S.daire(a, b, j === 1 ? 12 : 8, { dolgu: d.labels.some(l => l[0] === j) ? 'crit' : 'line', renk: 'paper' }); });
      d.labels.forEach(([j, label], k) => {
        const yy = 90 + k * 91;
        s += S.cizgi([organs[j], [x - 13 - k * 5, organs[j][1]], [x - 13 - k * 5, yy + 31], [x, yy + 31]], { renk: 'warn', w: 1.5 });
        s += D74_kutu(S, x, yy, w, 62, label, 'warn');
      });
      return s;
    }
  });

  const D74_pbm = [
    ['Before', 'The most common cause of preoperative anaemia is iron deficiency; red cell mass is optimised with intravenous iron. [[K1 s. 357]]'],
    ['During', 'Blood loss is minimised; if blood products are needed, thromboelastography guides their use. [[K1 s. 357]]'],
    ['After', 'NICE threshold 70 g/L, or 80 g/L in cardiovascular disease; single-unit strategy in a stable patient without active bleeding. [[K1 s. 357]]'],
    ['Why?', 'Both perioperative anaemia and transfusion are independent risk factors for poor postoperative outcome; patient blood management reduces unnecessary transfusion. [[K1 s. 357]]']
  ];
  D74_VIZ.f74_pbm = el => SEKIL.adim(el, {
    baslik: 'Patient blood management and the Hb thresholds given in the book', vb: [640, 780], vbDar: [360, 1000], oto: false,
    adimlar: D74_pbm.map(([ad, metin]) => ({ ad, metin })),
    ortak: (S, i) => {
      const cols = [
        ['Before surgery', 'Optimise', 'red cell mass', 'Most common: iron deficiency', 'IV iron'],
        ['Surgery', 'Minimally invasive surgery', 'Topical haemostatics', 'Tranexamic acid', 'Cell salvage', 'Thromboelastography', 'guides blood product use'],
        ['After surgery', 'Threshold: 70 g/L', 'In cardiovascular', 'disease: 80 g/L*', 'Stable, not bleeding:', 'single unit']
      ];
      let s = S.t(S.dar ? 180 : 320, 27, i === 3 ? ['Anaemia = independent risk', 'Transfusion = independent risk'] : 'Patient blood management', { a: 'middle', c: 'b', lh: 22 });
      cols.forEach((v, j) => {
        const x = S.dar ? 25 : 10 + j * 210, y = S.dar ? 65 + j * 164 : 72, w = S.dar ? 310 : 200;
        s += D74_kutu(S, x, y, w, S.dar ? 150 : 194, v, 'accent', i === j || i === 3);
        if (S.dar && j < 2) s += S.ok([[180, y + 150], [180, y + 162]], { renk: 'muted' });
      });
      const top = S.dar ? 605 : 350, axis = S.dar ? 58 : 150;
      const Y = hb => top + (160 - hb) * 2.5;
      s += S.t(axis, top - 20, 'Hb (g/L)', { c: 'b' });
      s += S.cizgi([[axis, top], [axis, top + 300]], { renk: 'ink' });
      [[130, ['WHO men'], 0], [120, ['WHO women', '(not pregnant)'], 0], [80, ['K1: cardiovascular', 'disease*'], 2], [70, ['K1: NICE threshold'], 2]].forEach(([hb, label, step], j) => {
        const yy = Y(hb), ly = top + [49, 104, 180, 258][j], active = i === step || i === 3;
        s += S.cizgi([[axis - 8, yy], [axis + 13, yy], [axis + 35, ly], [axis + 48, ly]], { renk: active ? 'accent' : 'muted' });
        s += S.t(axis - 14, yy + 5, String(hb), { a: 'end', c: 'k b', renk: active ? 'accent' : 'muted' });
        s += S.t(axis + 53, ly + 5, label, { c: 'k' });
      });
      if (i === 2 || i === 3) s += D74_kutu(S, S.dar ? 245 : 460, top + 265, S.dar ? 90 : 130, 40, '1 unit', 'crit');
      s += S.t(S.dar ? 180 : 320, top + 343, ['* Thresholds in K1; for the current distinction see', 'the Atlas note below.'], { a: 'middle', c: 'k m' });
      return s;
    }
  });

  D74_VIZ.f74_dongu = el => SEKIL.sahne(el, {
    baslik: 'Iron absorption, recycling and distribution in the body', vb: [640, 900], vbDar: [360, 920], hareket: true, sure: 8,
    metin: () => 'Of the 15 mg taken in the diet, only 1–2 mg is absorbed; the bone marrow uses 20 mg a day, and transferrin carries iron from broken-down erythrocytes back to the marrow to make up the difference. There is no excretory route. [[K1 s. 357–358]]',
    ciz: (S, t) => {
      const cx = S.dar ? 180 : 300, w = S.dar ? 244 : 300, left = cx - w / 2;
      let s = D74_kutu(S, left, 12, w, 48, 'Diet: 15 mg/day');
      s += D74_akis(S, [[cx, 60], [cx, 82]], t, 2);
      s += D74_kutu(S, left, 82, w, 76, ['Duodenum', 'Pregnancy / iron deficiency:', 'absorption up to ×2']);
      s += S.ok([[left, 120], [20, 120], [20, 174], [left, 174]], { renk: 'muted' });
      s += S.t(left + 8, 177, ['13–14 mg/day', 'in the faeces'], { c: 'k m' });
      s += D74_akis(S, [[cx + 85, 158], [cx + 85, 213]], t, 2);
      s += D74_kutu(S, left, 213, w, 70, ['1–2 mg/day absorbed', 'Plasma: transferrin–Fe³⁺']);
      s += D74_akis(S, [[cx, 283], [cx, 338]], t, 7, 'crit', 5);
      s += S.t(cx + 17, 315, '20 mg/day', { c: 'k' });
      s += D74_kutu(S, left, 338, w, 48, 'Bone marrow', 'crit');
      s += D74_akis(S, [[cx, 386], [cx, 420]], t, 5, 'crit', 4);
      s += D74_kutu(S, left, 420, w, 48, 'Erythrocytes (Hb)', 'crit');
      s += D74_akis(S, [[cx, 468], [cx, 502]], t, 5, 'crit', 4);
      s += D74_kutu(S, left, 502, w, 48, 'End of life: destruction', 'crit');
      const rx = S.dar ? 337 : 530;
      s += D74_akis(S, [[cx + w / 2, 526], [rx, 526], [rx, 248], [cx + w / 2, 248]], t, 12, 'crit', 5);
      s += S.t(rx + 17, 390, 'Recycling', { a: 'middle', c: 'k', r: -90, renk: 'crit' });
      s += S.ok([[left, 249], [35, 249], [35, 600], [left, 600]], { cift: true, renk: 'basic' });
      s += D74_kutu(S, left, 573, w, 60, ['Liver store', 'Ferritin, haemosiderin'], 'basic');
      s += S.t(cx, 665, '× No regulated excretory route', { a: 'middle', c: 'k m' });
      const by = S.dar ? 720 : 710, bx = S.dar ? 25 : 80, bw = S.dar ? 310 : 480;
      s += S.t(S.dar ? 180 : 320, by - 20, 'Total body iron: 3–5 g', { a: 'middle', c: 'b' });
      // Temsili %65 / %10 / %25 toplamı 100'dür; etiketler kitabın aralıklarını korur.
      [[0, 0.65, 'crit'], [0.65, 0.10, 'warn'], [0.75, 0.25, 'basic']].forEach(([start, frac, col]) => { s += S.kutu(bx + start * bw, by, frac * bw, 20, { dolgu: col, renk: col, r: 0 }); });
      const labels = [['Hb: 60–70%', 'crit'], ['Myoglobin + enzymes: 5–10%', 'warn'], ['Liver store: 20–30%', 'basic']];
      labels.forEach(([l, c], j) => { s += S.t(bx, by + 47 + j * 26, l, { c: 'k', renk: c }); });
      s += S.t(bx, by + 137, ['Enzymes: cytochromes,', 'catalase, peroxidase'], { c: 'k m' });
      return s;
    }
  });

  const D74_hepsidinMetin = [
    '<b>Low hepcidin.</b> Ferroportin is open: Fe²⁺ passes into the circulation, is oxidised to Fe³⁺ in plasma, binds to transferrin and is carried to the bone marrow. This is the case when stores are low; in hereditary haemochromatosis hepcidin is inappropriately low and iron accumulates. [[K1 s. 358]]',
    '<b>Intermediate hepcidin.</b> Some ferroportin channels are closed, so absorption varies with iron stores. This regulation was once thought to reside in the mucosa (mucosal block theory). [[K1 s. 358]]',
    '<b>High hepcidin.</b> Hepcidin binds to ferroportin and blocks it: Fe²⁺ stays in the cell in ferritin and is lost when the mucosal cell is shed. In anaemia of chronic disease, IL-6 increases hepcidin levels, producing this effect. [[K1 s. 356, 358]]'
  ];
  D74_VIZ.f74_enterosit = el => SEKIL.sahne(el, {
    baslik: 'Effect of hepcidin and gastric acid on iron absorption in the enterocyte', vb: [640, 880], vbDar: [360, 880], hareket: true, sure: 8,
    param: [{ id: 'hepsidin', ad: 'Hepcidin level (qualitative)', min: 0, max: 100, adim: 1, deger: 20 }],
    secenek: D74_sec('asit', 'Gastric acid', ['Normal gastric acid', 'Proton pump inhibitor']),
    metin: p => D74_hepsidinMetin[p.hepsidin <= 33 ? 0 : p.hepsidin <= 66 ? 1 : 2] + (p.asit === '1' ? ' When gastric acid falls, Fe³⁺ cannot be reduced and precipitates in the duodenum; duodenal Fe²⁺ falls and iron deficiency develops. This is why iron preparations are ferrous salts. [[K1 s. 358]]' : ''),
    ciz: (S, t, p) => {
      // Zarlar yatay: dar ekranda da aynı apikal → bazolateral sıra korunur.
      const cx = S.dar ? 180 : 320, left = S.dar ? 25 : 80, w = S.dar ? 310 : 480;
      const a = cx - (S.dar ? 76 : 130), b = cx + (S.dar ? 76 : 130), high = p.hepsidin > 66, ppi = p.asit === '1';
      const shed = high ? (D74_RM ? 1 : S.clamp((t - 6) / 2, 0, 1)) : 0;
      let s = S.t(cx, 27, 'LUMEN', { a: 'middle', c: 'b' });
      s += S.t(a, 64, 'Haem', { a: 'middle', c: 'b' });
      s += S.t(b, 64, 'Fe³⁺', { a: 'middle', c: 'b' });
      s += D74_akis(S, [[a, 76], [a, 240]], t, 4);
      s += D74_akis(S, [[b, 76], [b, 170]], t, ppi ? 1 : 6, 'basic');
      s += D74_kutu(S, b - (S.dar ? 73 : 105), 90, S.dar ? 146 : 210, 60, ppi ? ['Less acid', 'Reduction ↓'] : ['Acid chyme', 'Enzymatic reduction'], 'basic');
      s += S.t(b, 188, 'Fe²⁺', { a: 'middle', c: 'b' });
      s += D74_akis(S, [[b, 198], [b, 255]], t, ppi ? 1 : 5, 'basic');
      s += D74_kutu(S, a - (S.dar ? 73 : 105), 102, S.dar ? 146 : 210, 60, ['Haem carrier', 'protein']);
      if (ppi) {
        for (let j = 0; j < 7; j++) s += S.daire(cx - 20 + j * 6, 204 + (j % 2) * 7, 3, { dolgu: 'muted', renk: 'muted' });
        s += S.t(cx, 232, 'Fe³⁺: precipitates above pH 3', { a: 'middle', c: 'k m' });
      }
      s += S.t(left, 274, 'Apical membrane', { c: 'k m' });
      s += '<g transform="translate(0 ' + (-shed * 35) + ')" opacity="' + (1 - shed * 0.65) + '">';
      s += S.kutu(left, 284, w, 230, { dolgu: 'basic-soft', renk: 'basic', r: 25 });
      s += S.t(cx, 312, 'DUODENAL ENTEROCYTE', { a: 'middle', c: 'b k' });
      s += S.t(a, 342, 'Fe released', { a: 'middle', c: 'k' });
      s += S.t(b, 342, 'Fe²⁺', { a: 'middle', c: 'b' });
      s += S.ok([[a, 350], [cx, 382]], { renk: 'basic' }) + S.ok([[b, 350], [cx, 382]], { renk: 'basic' });
      const n = 3 + Math.round(p.hepsidin / 6);
      for (let j = 0; j < n; j++) s += S.daire(cx - 35 + (j % 7) * 11, 389 + Math.floor(j / 7) * 11, 4, { dolgu: 'warn', renk: 'warn' });
      s += S.t(cx, 445, 'Ferritin: intracellular store', { a: 'middle', c: 'k' });
      s += '</g>';
      s += D74_kutu(S, cx - 70, 486, 140, 44, 'Ferroportin', high ? 'warn' : 'ok');
      s += S.t(left, 555, 'Basolateral membrane → BLOOD', { c: 'k b' });
      const path = [[cx, 531], [cx, 566], [left + w - 6, 566], [left + w - 6, 615], [cx, 615], [cx, 619]], count = Math.ceil(10 * (1 - p.hepsidin / 100));
      s += D74_akis(S, path, t, count, high ? 'muted' : 'ok', 2);
      const bound = Math.round(p.hepsidin / 17);
      for (let j = 0; j < bound; j++) s += S.daire(cx - 48 + j * 19, 531, 5, { dolgu: 'warn', renk: 'warn' });
      s += S.t(S.dar ? 180 : 320, 589, ['Liver → hepcidin: ' + (p.hepsidin <= 33 ? 'low' : p.hepsidin <= 66 ? 'medium' : 'high')], { a: 'middle', c: 'k', renk: 'warn' });
      s += S.ok([[left + 10, 595], [left + 10, 509], [cx - 73, 509]], { renk: 'warn' });
      s += D74_kutu(S, left, 625, w, 68, ['Fe²⁺ → Fe³⁺ (oxidation)', 'Fe³⁺ + transferrin'], 'ok');
      s += D74_akis(S, [[cx, 693], [cx, 723]], t, count, 'ok');
      s += D74_kutu(S, left, 727, w, 62, ['Carried to the bone marrow', 'Excess stored in intracellular ferritin'], 'ok');
      if (high) s += S.t(cx, 824, ['Mucosal cell is shed into the lumen:', 'retained iron is lost in the faeces'], { a: 'middle', c: 'k', renk: 'warn' });
      return s;
    }
  });

  const D74_vis = h => 0.35 * Math.exp(4 * h);
  const D74_esik = p => p.cins === '0' ? 0.51 : 0.48;
  D74_VIZ.f74_viskozite = el => SEKIL.grafik(el, {
    baslik: 'Viscosity rises as haematocrit rises: a qualitative model', vb: [640, 500], vbDar: [360, 480],
    x: { min: 0.25, max: 0.70, ad: 'Haematocrit', adimlar: [0.3, 0.4, 0.5, 0.6, 0.7] },
    y: { min: 0, max: 6, ad: 'Relative viscosity (qualitative)', adimlar: [0, 2, 4, 6] },
    param: [{ id: 'hct', ad: 'Haematocrit', min: 0.30, max: 0.70, adim: 0.01, deger: 0.45 }],
    secenek: D74_sec('cins', 'Sex', ['Male', 'Female']),
    egriler: [{ f: D74_vis, renk: 'crit' }],
    dikey: p => [{ x: D74_esik(p), ad: '', renk: 'warn' }],
    bolgeler: p => [{ x1: D74_esik(p), x2: 0.70, renk: 'warn-soft' }],
    noktalar: p => [{ x: p.hct, y: D74_vis(p.hct), renk: 'accent' }],
    ek: (S, p, X, Y) => {
      const x = X(0.27), y = Y(5.8), w = S.dar ? 134 : 245, color = p.hct > D74_esik(p) ? 'crit' : 'basic';
      let s = S.kutu(x, y, w, 141, { dolgu: 'paper' });
      s += S.t(x + w / 2, y + 22, 'Vessel', { a: 'middle', c: 'k' });
      s += S.kutu(x + 10, y + 33, w - 20, 29, { renk: 'crit', dolgu: 'crit-soft' });
      for (let j = 0; j < Math.round(p.hct * 20); j++) s += S.daire(x + 17 + (j % 7) * (w - 37) / 6, y + 41 + Math.floor(j / 7) * 13, 3, { dolgu: 'crit', renk: 'crit' });
      s += S.t(x + w / 2, y + 84, ['Resistance ∝', 'viscosity'], { a: 'middle', c: 'k' });
      s += S.kutu(x + 10, y + 120, (w - 20) * D74_vis(p.hct) / 6, 9, { dolgu: color, renk: color, r: 2 });
      s += S.t(X(0.69), Y(0.55), ['Threshold: > ' + D74_esik(p).toFixed(2), 'Polycythaemia →'], { a: 'end', c: 'k', renk: 'warn' });
      return s;
    },
    okuma: p => '<b>Haematocrit ' + p.hct.toFixed(2) + '.</b> ' + (p.hct > D74_esik(p) ? 'Polycythaemia: viscosity and flow resistance rise, venous flow slows, and the work of the heart increases.' : 'Polycythaemia threshold not exceeded.') + ' Resistance ∝ viscosity (Hagen–Poiseuille; other factors constant). In primary polycythaemia (PRV), hypercoagulability and, in some patients, thrombocytosis are added to slow venous flow; the risk of venous and arterial thrombosis rises. In secondary polycythaemia viscosity rises, but the risk of thrombosis does not appear to be increased. [[K1 s. 358]]'
  });

  const D74_prv = [
    ['Thrombosis', 'In PRV the perioperative risk of arterial and venous thrombosis is raised: stroke, pulmonary embolism, myocardial infarction, hepatic and portal vein thrombosis. [[K1 s. 359]]'],
    ['Bleeding', 'Paradoxically, platelet function is often impaired and the risk of bleeding is also high. [[K1 s. 359]]'],
    ['Elective', 'Before elective surgery, Hb is brought down to a normal level by venesection or by drugs such as hydroxycarbamide. [[K1 s. 359]]'],
    ['Emergency', 'Before emergency surgery, venesection is performed and the whole blood withdrawn is replaced with an equal volume of crystalloid. [[K1 s. 359]]'],
    ['Neuraxial block', 'Because coagulation and platelet function may be impaired, neuraxial block is relatively contraindicated. [[K1 s. 359]]']
  ];
  D74_VIZ.f74_prv = el => SEKIL.adim(el, {
    baslik: 'PRV risks and surgical preparation', vb: [640, 470], vbDar: [360, 710], hareket: true, oto: false,
    adimlar: D74_prv.map(([ad, metin]) => ({ ad, metin })),
    ortak: (S, i, t) => {
      const cx = S.dar ? 120 : 110, top = S.dar ? 300 : 40, x = S.dar ? 25 : 265, w = S.dar ? 310 : 350;
      const u = D74_RM ? 1 : S.clamp(t / (i === 3 ? 1 : 3), 0, 1), h = i === 2 || i === 3 ? S.lerp(160, 90, u) : 160;
      let s = S.daire(cx, 53, 23, { dolgu: 'basic-soft', renk: 'basic' });
      s += S.kutu(cx - 36, 86, 72, 100, { dolgu: 'basic-soft' });
      s += S.cizgi([[cx - 20, 188], [cx - 20, 246]], { renk: 'basic', w: 15 }) + S.cizgi([[cx + 20, 188], [cx + 20, 246]], { renk: 'basic', w: 15 });
      s += S.t(cx, 275, 'PRV', { a: 'middle', c: 'b' });
      const bx = cx + 75;
      s += S.kutu(bx, 62, 25, 170) + S.kutu(bx + 2, 230 - h, 21, h, { dolgu: h < 95 ? 'ok' : 'crit', renk: 'line', r: 2 });
      s += S.t(bx + 12, 38, 'Hct', { a: 'middle', c: 'k b' });
      s += S.t(bx + 12, 257, h < 95 ? 'Normal' : 'High', { a: 'middle', c: 'k' });
      if (i === 0) {
        s += S.t(x + w / 2, top, 'Arterial + venous thrombosis', { a: 'middle', c: 'b' });
        const labels = ['Stroke', 'Pulmonary embolism', 'Myocardial infarction', ['Hepatic / portal', 'vein thrombosis']];
        s += S.cizgi([[x + 12, top + 28], [x + 12, top + 290]], { renk: 'crit', w: 4 });
        labels.forEach((l, j) => {
          s += S.daire(x + 12, top + 45 + j * 76, 6, { dolgu: 'crit', renk: 'crit' });
          s += S.cizgi([[x + 12, top + 45 + j * 76], [x + 35, top + 45 + j * 76]], { renk: 'crit' });
          s += D74_kutu(S, x + 35, top + 18 + j * 76, w - 35, 56, l, 'crit');
        });
      } else if (i === 1) {
        for (let j = 0; j < 5; j++) {
          s += S.daire(x + 45 + j * 46, top + 45, 14, { dolgu: 'line', renk: 'muted' });
          s += S.cizgi([[x + 35 + j * 46, top + 35], [x + 55 + j * 46, top + 55]], { renk: 'crit' });
        }
        s += D74_kutu(S, x, top + 100, w, 95, ['Platelet function impaired', 'Paradox: bleeding risk ↑'], 'warn');
        s += S.cizgi([[x + w / 2, top + 220], [x + w / 2 - 14, top + 250], [x + w / 2, top + 265], [x + w / 2 + 14, top + 250], [x + w / 2, top + 220]], { dolgu: 'crit', renk: 'crit' });
      } else if (i === 2) {
        s += D74_kutu(S, x, top + 20, w, 110, ['Before elective surgery', 'Venesection or hydroxycarbamide', 'Hb brought down to normal'], 'ok');
        s += D74_kutu(S, x, top + 175, w, 80, ['Even if Hct falls to normal,', 'thrombotic risk may persist'], 'warn');
      } else if (i === 3) {
        s += D74_kutu(S, x, top, w, 65, ['Venesection', 'Whole blood out'], 'crit');
        s += D74_akis(S, [[x + w / 2, top + 127], [x + w / 2, top + 67]], t, 5, 'crit');
        s += D74_kutu(S, x, top + 130, w, 50, 'Patient / intravascular', 'accent');
        s += D74_akis(S, [[x + w / 2, top + 243], [x + w / 2, top + 183]], t, 5, 'basic');
        s += D74_kutu(S, x, top + 246, w, 65, ['Same volume of crystalloid', 'Given to the patient'], 'basic');
        s += S.cizgi([[x + 15, top + 340], [x + w - 15, top + 340]], { renk: 'ok', w: 4 });
        s += S.t(x + w / 2, top + 368, 'Volume replaced = volume removed', { a: 'middle', c: 'k' });
      } else {
        for (let j = 0; j < 6; j++) s += S.kutu(x + w / 2 - 18, top + j * 25, 36, 19, { dolgu: 'basic-soft', renk: 'basic' });
        s += D74_kutu(S, x, top + 180, w, 105, ['Neuraxial block', 'Relatively contraindicated', 'Coagulation + platelet function'], 'warn');
      }
      return s;
    }
  });
})();
