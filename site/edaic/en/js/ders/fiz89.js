/* Bölüm 89 · Sıcaklık düzenlenmesi — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = (window.VIZ_YARDIM && window.VIZ_YARDIM.REF) || window.REF || ((s) => s);

  /* 1) İleri besleme ve hipotalamik geri bildirim döngüsü */
  VIZ.f89_duzen = (el) => SEKIL.sahne(el, {
    vb: [640, 310], vbDar: [380, 440],
    baslik: 'Temperature regulation by feed-forward control and hypothalamic negative feedback',
    hareket: true, sure: 6,
    secenek: {
      id: 'mod', ad: 'Regulation mode',
      liste: [
        { d: 'ileri', ad: 'Feed-forward' },
        { d: 'sicak', ad: 'Heat loss (Anterior)' },
        { d: 'soguk', ad: 'Heat conservation (Posterior)' },
      ],
    },
    ciz: (S, t, p) => {
      let s = '';
      const mod = p.mod;
      if (S.dar) {
        if (mod === 'ileri') {
          s += S.kutu(20, 14, 340, 62, { dolgu: 'basic-soft', renk: 'basic', yazi: ['External environmental cue (e.g. snowfall)', 'Before core temperature changes'] });
          s += S.ok([[190, 76], [190, 118]], { renk: 'basic' });
          s += S.akis([[190, 76], [190, 118]], t, { renk: 'basic', n: 2, hiz: 0.6 });
          s += S.kutu(20, 120, 340, 62, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Central nervous system (CNS)', 'Interprets environmental cues and anticipates their effects'] });
          s += S.ok([[190, 182], [190, 224]], { renk: 'accent' });
          s += S.akis([[190, 182], [190, 224]], t, { renk: 'accent', n: 2, hiz: 0.6 });
          s += S.kutu(20, 226, 340, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Preventive behaviour (putting on a coat)', 'Change in body temperature is prevented'] });
          s += S.kutu(20, 312, 340, 108, { dolgu: 'paper', renk: 'line', yazi: ['Core: 36.5–37.5 °C (tightly regulated)', 'Periphery: skin & subcutaneous tissue (difference usually 2–3 °C)', 'In extreme conditions the difference can reach 20 °C'], yc: 'k', lh: 22 });
        } else {
          const isCold = mod === 'soguk';
          const col = isCold ? 'basic' : 'warn';
          s += S.kutu(20, 14, 340, 60, { dolgu: col + '-soft', renk: col, yazi: ['TRP temperature sensors', 'Peripheral and core receptors'] });
          s += S.ok([[190, 74], [190, 114]], { renk: col });
          s += S.akis([[190, 74], [190, 114]], t, { renk: col, n: 2, hiz: 0.55 });
          s += S.kutu(20, 116, 340, 62, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Hypothalamus (set point)', isCold ? 'Posterior hypothalamus active' : 'Anterior hypothalamus active'] });
          s += S.ok([[190, 178], [190, 218]], { renk: col });
          s += S.akis([[190, 178], [190, 218]], t, { renk: col, n: 2, hiz: 0.55 });
          s += S.kutu(20, 220, 340, 96, {
            dolgu: col + '-soft', renk: col,
            yazi: isCold
              ? ['Vasoconstriction · Shivering (up to ×6)', 'Non-shivering thermogenesis (neonate/infant)', 'Behaviour: dressing, turning on heating']
              : ['Sweating (evaporation)', 'Cutaneous vasodilatation', 'Heat loss: radiation · convection · conduction'],
            yc: 'k', lh: 22,
          });
          s += S.kutu(20, 336, 340, 86, {
            dolgu: 'paper', renk: 'line',
            yazi: isCold
              ? ['Heat production: BMR, exercise, shivering, NST', 'BMR cannot be raised to produce heat', 'Shivering increases heat production up to 6-fold']
              : ['5 routes of heat loss: radiation, convection,', 'evaporation (sweat/respiration), conduction,', 'and loss in urine and faeces'],
            yc: 'k', lh: 21,
          });
        }
        return s;
      }

      /* Geniş ekran: 640 x 310 */
      if (mod === 'ileri') {
        s += S.kutu(22, 42, 172, 92, { dolgu: 'basic-soft', renk: 'basic', yazi: ['External environmental cue', 'E.g. snowfall', '(before temperature changes)'], yc: 'k', lh: 20 });
        s += S.ok([[194, 88], [234, 88]], { renk: 'basic' });
        s += S.akis([[194, 88], [234, 88]], t, { renk: 'basic', n: 2, hiz: 0.65 });
        s += S.kutu(236, 42, 170, 92, { dolgu: 'accent-soft', renk: 'accent', yazi: ['CNS interpretation and', 'anticipation', '(feedforward)'], yc: 'b', lh: 20 });
        s += S.ok([[406, 88], [446, 88]], { renk: 'accent' });
        s += S.akis([[406, 88], [446, 88]], t, { renk: 'accent', n: 2, hiz: 0.65 });
        s += S.kutu(448, 42, 170, 92, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Preventive behaviour', 'Putting on a coat', 'Change is prevented'], yc: 'k', lh: 20 });

        s += S.kutu(22, 168, 286, 118, { dolgu: 'paper', renk: 'line', yazi: ['Core temperature: 36.5–37.5 °C', 'Periphery (skin & subcutaneous tissue): less tightly regulated', 'Core–periphery difference usually 2–3 °C', '(up to 20 °C in extreme conditions)'], yc: 'k', lh: 21 });
        s += S.kutu(332, 168, 286, 118, { dolgu: 'paper', renk: 'line', yazi: ['Heat loss: radiation, convection,', 'evaporation (sweat/respiration), conduction,', 'urine and faeces', 'Production: BMR, exercise, shivering, NST'], yc: 'k', lh: 21 });
      } else {
        const isCold = mod === 'soguk';
        const col = isCold ? 'basic' : 'warn';
        s += S.kutu(20, 44, 158, 92, { dolgu: col + '-soft', renk: col, yazi: ['TRP channels', 'Peripheral and core', 'temperature sensors'], yc: 'k', lh: 20 });
        s += S.ok([[178, 90], [218, 90]], { renk: col });
        s += S.akis([[178, 90], [218, 90]], t, { renk: col, n: 3, hiz: 0.5 });

        s += S.kutu(220, 24, 176, 56, { dolgu: isCold ? 'paper' : 'warn-soft', renk: isCold ? 'line' : 'warn', soluk: isCold, yazi: ['Anterior hypothalamus', 'Heat-loss centre'], yc: 'k', lh: 19 });
        s += S.kutu(220, 96, 176, 56, { dolgu: isCold ? 'basic-soft' : 'paper', renk: isCold ? 'basic' : 'line', soluk: !isCold, yazi: ['Posterior hypothalamus', 'Heat conservation / production'], yc: 'k', lh: 19 });

        const yOut = isCold ? 124 : 52;
        s += S.ok([[396, yOut], [434, yOut]], { renk: col });
        s += S.akis([[396, yOut], [434, yOut]], t, { renk: col, n: 2, hiz: 0.55 });

        s += S.kutu(436, 20, 186, 134, {
          dolgu: col + '-soft', renk: col,
          yazi: isCold
            ? ['Vasoconstriction', 'Shivering (up to ×6)', 'Non-shivering thermogenesis', '(neonate / infant)', 'Behavioural changes']
            : ['Sweating', '(evaporation)', 'Cutaneous vasodilatation', 'Heat loss increases'],
          yc: 'k', lh: 21,
        });

        /* Negatif geri bildirim oku */
        s += S.ok([[528, 154], [528, 198], [98, 198], [98, 136]], { renk: 'muted', kesik: true });
        s += S.t(314, 190, 'Negative feedback: core temperature returns to the set point', { a: 'middle', c: 'k m' });

        s += S.kutu(20, 222, 602, 68, {
          dolgu: 'paper', renk: 'line',
          yazi: isCold
            ? ['BMR cannot be increased to raise heat production; shivering, however, can increase heat production up to 6-fold.', 'The posterior hypothalamus also directs behavioural changes (putting on extra clothing, turning on central heating).']
            : ['5 routes of heat loss: radiation, convection, evaporation (sweat and respiration), conduction, and loss in urine and faeces.', 'The anterior hypothalamus increases heat dissipation through sweating and cutaneous vasodilatation.'],
          yc: 'k', lh: 22,
        });
      }
      return s;
    },
    metin: (p) => {
      if (p.mod === 'ileri') return REF('<b>Feed-forward control.</b> The CNS anticipates the effects of environmental conditions and acts before a temperature change occurs (e.g. putting on a coat when it is snowing). Examine hypothalamic feedback in the other two tabs. [[K1 s. 436]]');
      if (p.mod === 'sicak') return REF('<b>Anterior hypothalamus (heat loss).</b> The warm signal from the TRP sensors triggers sweating and cutaneous vasodilatation, increasing heat loss. [[K1 s. 436]]');
      return REF('<b>Posterior hypothalamus (heat conservation and production).</b> It directs vasoconstriction, shivering (which can increase heat production up to 6-fold), non-shivering thermogenesis in the neonate/infant, and behavioural changes. [[K1 s. 436]]');
    },
  });

  /* 2) İntraoperatif hipoterminin üç fazı ve anestezi türleri */
  const fNora = (x) => (x < 0.7 ? 36.8 - 1.15 * (x / 0.7) : x < 1.8 ? 35.65 - 0.35 * ((x - 0.7) / 1.1) : 35.3);
  const fGA = (x) => (x < 0.7 ? 36.8 - 1.65 * Math.pow(x / 0.7, 0.85) : x < 2.7 ? 35.15 - 0.95 * ((x - 0.7) / 2.0) : 34.2);
  const fKomb = (x) => (x < 0.7 ? 36.8 - 1.75 * Math.pow(x / 0.7, 0.85) : 35.05 - 2.35 * ((x - 0.7) / 2.3));

  VIZ.f89_faz = (el) => SEKIL.grafik(el, {
    vb: [640, 345], vbDar: [380, 380],
    baslik: 'Intraoperative hypothermia: change in core temperature over time',
    x: { min: 0, max: 3, ad: 'Time (hours)', adimlar: [0, 1, 2, 3] },
    y: { min: 32, max: 37, ad: 'Core temperature (°C)', adimlar: [32, 33, 34, 35, 36, 37] },
    secenek: {
      id: 'tur', ad: 'Type of anaesthesia',
      liste: [
        { d: 'hepsi', ad: 'All' },
        { d: 'ga', ad: 'General anaesthesia (GA)' },
        { d: 'komb', ad: 'Combined GA + neuraxial' },
      ],
    },
    param: [{ id: 'saat', ad: 'Duration of surgery', min: 0, max: 3, adim: 0.1, deger: 1.5, birim: 'h' }],
    bolgeler: () => [
      { x1: 0, x2: 0.7, renk: 'warn-soft', ad: 'Redistrib.' },
      { x1: 0.7, x2: 2.7, renk: 'basic-soft', ad: 'Linear' },
      { x1: 2.7, x2: 3, renk: 'ok-soft', ad: 'Plateau' },
    ],
    egriler: [
      { f: (x) => fNora(x), renk: 'ok', kesik: true, w: 2.4, goster: (p) => p.tur === 'hepsi' },
      { f: (x) => fGA(x), renk: 'accent', w: 3, goster: (p) => p.tur === 'hepsi' || p.tur === 'ga' },
      { f: (x) => fKomb(x), renk: 'crit', w: 3, goster: (p) => p.tur === 'hepsi' || p.tur === 'komb' },
    ],
    dikey: (p) => [{ x: p.saat, renk: 'muted' }],
    noktalar: (p) => {
      const x = p.saat;
      if (p.tur === 'ga') return [{ x, y: fGA(x), renk: 'accent' }];
      if (p.tur === 'komb') return [{ x, y: fKomb(x), renk: 'crit' }];
      return [
        { x, y: fNora(x), renk: 'ok' },
        { x, y: fGA(x), renk: 'accent' },
        { x, y: fKomb(x), renk: 'crit' },
      ];
    },
    ek: (S, p, X, Y) => {
      let s = '';
      if (p.tur === 'hepsi') {
        s += S.t(X(2.96), Y(35.55), S.dar ? 'Neuraxial' : 'Neuraxial block only', { a: 'end', c: 'b k', renk: 'ok' });
        s += S.t(X(2.96), Y(34.48), S.dar ? 'GA' : 'General anaesthesia (GA)', { a: 'end', c: 'b k', renk: 'accent' });
        s += S.t(X(2.96), Y(32.25), S.dar ? 'GA + neuraxial' : 'Combined GA + neuraxial', { a: 'end', c: 'b k', renk: 'crit' });
      } else if (p.tur === 'ga') {
        s += S.t(X(2.96), Y(34.48), 'GA · plateau occurs', { a: 'end', c: 'b k', renk: 'accent' });
      } else {
        s += S.t(X(2.96), Y(32.25), 'Combined · no plateau', { a: 'end', c: 'b k', renk: 'crit' });
      }
      return s;
    },
    okuma: (p) => {
      const h = p.saat.toFixed(1);
      const faz = p.saat <= 0.7
        ? 'Redistribution phase (30–45 min, 1.5–2.0 °C fall): vasodilator anaesthetic + lowered vasoconstriction threshold.'
        : p.saat <= 2.7
          ? 'Linear phase (2–3 hours, 1 °C fall): radiation, convection and evaporation (highest in open abdominal surgery).'
          : 'Plateau phase: with GA alone, vasoconstriction reduces heat loss until it matches basal metabolic heat production; with combined GA + neuraxial block, vasoconstriction is ineffective, so the fall continues.';
      return REF(`<b>${h} saat.</b> ${faz} [[K1 s. 436–437]]`);
    },
  });

  /* 3) Çekirdek sıcaklık düştükçe organ yanıtları */
  VIZ.f89_etki = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [380, 490],
    baslik: 'Systemic effects of hypothermia as core temperature falls',
    param: [{ id: 'sic', ad: 'Core temperature', min: 20, max: 37, adim: 0.5, deger: 34.5, birim: '°C' }],
    ciz: (S, t, p) => {
      const T = p.sic;
      const dT = Math.max(0, 37 - T);
      const bmr = Math.round(100 * Math.pow(0.94, dT));
      const bmrCol = T >= 36.5 ? 'ok' : T >= 34 ? 'warn' : 'crit';
      const kvsCol = T >= 36.5 ? 'ok' : T > 28 ? 'warn' : 'crit';
      const mssCol = T >= 36.5 ? 'ok' : T > 20.5 ? 'warn' : 'crit';
      const metCol = T >= 36.5 ? 'ok' : 'warn';

      const kvsSatir = T >= 36.5
        ? ['CVS: normal sinus rhythm', 'Normal HR, BP and viscosity']
        : T > 28
          ? ['CVS: HR and BP ↓ · J waves may be seen', 'HbO₂ curve shifts left · viscosity ↑ → LV work ↑', 'Risk of myocardial ischaemia/infarction']
          : ['CVS (<28 °C): severe bradycardia (<30/min)', 'Risk of spontaneous VF (Titanic mechanism)', 'J waves · HbO₂ curve shifts left · viscosity ↑'];

      const mssSatir = T >= 36.5
        ? ['CNS: conscious', 'Normal EEG activity']
        : T > 20.5
          ? ['CNS: mild hypothermia causes confusion', 'and irritability', '(drag left for the 20 °C threshold)']
          : ['CNS (20 °C): EEG may be', 'consistent with brain death'];

      const metSatir = T >= 36.5
        ? ['Metabolic: BMR 100%', 'Normal enzyme activity and glucose uptake']
        : [`Metabolic: BMR ≈ ${bmr}% (−6%/°C)`, 'Cellular glucose uptake ↓ → hyperglycaemia', 'Slower enzyme activity → longer muscle relaxant action'];

      const renSatir = T >= 36.5
        ? ['Renal and blood: normal ADH', 'Normal platelets / coagulation']
        : ['Renal: ADH suppression → cold diuresis', 'Blood: platelet/coagulation dysfunction', '(effects likely minor, per the book)'];

      let s = '';
      if (S.dar) {
        s += S.kutu(18, 12, 344, 62, { dolgu: bmrCol + '-soft', renk: bmrCol, yazi: [`Core: ${T.toFixed(1)} °C · BMR ≈ ${bmr}%`, T >= 36.5 ? 'Normal core range (36.5–37.5 °C)' : T >= 34 ? 'Mild hypothermia (34.0–36.5 °C)' : T > 28 ? 'Deepening hypothermia (<34 °C)' : 'Below critical threshold (≤28 °C)'], yc: 'b', lh: 22 });
        s += S.kutu(18, 88, 344, 92, { dolgu: kvsCol + '-soft', renk: kvsCol, yazi: kvsSatir, yc: 'k', lh: 22 });
        s += S.kutu(18, 192, 344, 86, { dolgu: mssCol + '-soft', renk: mssCol, yazi: mssSatir, yc: 'k', lh: 22 });
        s += S.kutu(18, 290, 344, 88, { dolgu: metCol + '-soft', renk: metCol, yazi: metSatir, yc: 'k', lh: 22 });
        s += S.kutu(18, 390, 344, 88, { dolgu: 'paper', renk: 'line', yazi: renSatir, yc: 'k', lh: 22 });
        return s;
      }

      /* Geniş ekran: 640 x 320 */
      s += S.kutu(20, 14, 600, 56, {
        dolgu: bmrCol + '-soft', renk: bmrCol,
        yazi: [
          `Core temperature: ${T.toFixed(1)} °C  ·  Estimated BMR: ≈ ${bmr}% (−6% / °C)`,
          T >= 36.5 ? 'Normal range (36.5–37.5 °C)' : T >= 34 ? 'Mild hypothermia (34.0–36.5 °C)' : T > 28 ? 'Deepening hypothermia (<34 °C)' : T > 20.5 ? 'Below critical threshold (≤28 °C: severe bradycardia & spontaneous VF)' : '20 °C threshold: EEG may be consistent with brain death',
        ],
        yc: 'b', lh: 21,
      });
      s += S.kutu(20, 86, 292, 102, { dolgu: kvsCol + '-soft', renk: kvsCol, yazi: kvsSatir, yc: 'k', lh: 22 });
      s += S.kutu(328, 86, 292, 102, { dolgu: mssCol + '-soft', renk: mssCol, yazi: mssSatir, yc: 'k', lh: 22 });
      s += S.kutu(20, 202, 292, 102, { dolgu: metCol + '-soft', renk: metCol, yazi: metSatir, yc: 'k', lh: 22 });
      s += S.kutu(328, 202, 292, 102, { dolgu: 'paper', renk: 'line', yazi: renSatir, yc: 'k', lh: 22 });
      return s;
    },
    metin: (p) => {
      const T = p.sic;
      const tStr = T.toFixed(1);
      if (T >= 36.5) return REF(`<b>${tStr} °C (Normal).</b> Core temperature is within 36.5–37.5 °C; drag the slider left to follow the systemic changes at the 34 °C, 28 °C and 20 °C thresholds. [[K1 s. 436–437]]`);
      if (T >= 34) return REF(`<b>${tStr} °C (Mild hypothermia).</b> Confusion/irritability, fall in BMR (6%/°C), hyperglycaemia, slower enzymatic reactions (prolonged muscle relaxant action), cold diuresis, left shift of the HbO₂ curve and increased viscosity are seen. [[K1 s. 437–438]]`);
      if (T > 28) return REF(`<b>${tStr} °C.</b> Heart rate and blood pressure fall, arrhythmias become more frequent and J waves may be seen on the ECG; BMR falls by 6% for every 1 °C fall in core temperature. Go below 28 °C. [[K1 s. 437]]`);
      if (T > 20.5) return REF(`<b>${tStr} °C (≤28 °C threshold).</b> Severe bradycardia (&lt;30 beats/min) is very common and spontaneous ventricular fibrillation (VF) may develop. [[K1 s. 437]]`);
      return REF(`<b>${tStr} °C (20 °C threshold).</b> At this core temperature the electroencephalogram (EEG) may be consistent with brain death. [[K1 s. 437]]`);
    },
  });

  /* 4) Klinik önem: perioperatif sonuçlar ve önleme */
  VIZ.f89_klinik = (el) => SEKIL.adim(el, {
    vb: [640, 270], vbDar: [380, 360],
    baslik: 'Clinical consequences of mild perioperative hypothermia and methods of prevention',
    hareket: true, oto: false,
    adimlar: [
      {
        ad: 'Cardiac risk',
        metin: REF('Mild perioperative hypothermia is associated with myocardial ischaemia, infarction and arrhythmias. [[K1 s. 438]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          if (S.dar) {
            return S.kutu(20, 20, 340, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mild perioperative hypothermia', '(34,0–36,5 °C)'], lh: 22 })
              + S.ok([[cx, 94], [cx, 134]], { renk: 'crit' })
              + S.kutu(20, 136, 340, 108, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Myocardial ischaemia and infarction', 'Arrhythmias', 'Viscosity ↑ · HbO₂ curve shifts left · LV work ↑'], yc: 'k', lh: 24 })
              + S.rozet(cx, 290, 'Perioperative cardiac morbidity ↑', { dolgu: 'crit-soft', renk: 'crit', w: 280 });
          }
          return S.kutu(28, 72, 196, 108, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mild perioperative', 'hypothermia', '(34,0–36,5 °C)'], lh: 22 })
            + S.ok([[224, 126], [278, 126]], { renk: 'crit' })
            + S.kutu(280, 52, 332, 148, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Myocardial ischaemia and infarction', 'Arrhythmias', 'HbO₂ curve shifts left · viscosity ↑ → LV work ↑'], yc: 'k', lh: 26 });
        },
      },
      {
        ad: 'Bleeding & infection',
        metin: REF('Intraoperative blood loss, transfusion requirement and the incidence of postoperative wound infection increase. [[K1 s. 438]]'),
        ciz: (S) => {
          if (S.dar) {
            return S.kutu(20, 24, 340, 136, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Increased intraoperative blood loss', 'and transfusion requirement', '(platelet/coagulation dysfunction)'], yc: 'k', lh: 24 })
              + S.kutu(20, 184, 340, 136, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Increased incidence of', 'postoperative wound infection', '(result of perioperative hypothermia)'], yc: 'k', lh: 24 });
          }
          return S.kutu(28, 56, 276, 152, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Increased intraoperative blood loss', 'Increased transfusion requirement'], lh: 26 })
            + S.kutu(336, 56, 276, 152, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Increased incidence of', 'postoperative wound infection'], lh: 26 });
        },
      },
      {
        ad: 'Recovery & stay',
        metin: REF('Postoperative recovery and hospital stay are prolonged; slowed drug metabolism and prolonged muscle relaxant action may contribute. [[K1 s. 437–438]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          if (S.dar) {
            return S.kutu(20, 24, 340, 86, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Enzymatic reactions slow', 'Muscle relaxant action prolonged'], yc: 'k', lh: 24 })
              + S.ok([[cx, 110], [cx, 152]], { renk: 'warn' })
              + S.kutu(20, 154, 340, 108, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Prolonged postoperative recovery', 'Prolonged hospital stay'], lh: 26 });
          }
          return S.kutu(32, 68, 250, 128, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Slowed drug metabolism', 'Prolonged muscle relaxant action'], yc: 'k', lh: 24 })
            + S.ok([[282, 132], [344, 132]], { renk: 'warn' })
            + S.kutu(346, 68, 262, 128, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Prolonged postoperative recovery', 'Prolonged hospital stay'], lh: 26 });
        },
      },
      {
        ad: 'Preventive measures',
        metin: REF('Forced-air warmers, heated mattresses, warming of IV fluids/blood and humidification of inspired gases are used to prevent intraoperative hypothermia. [[K1 s. 438]]'),
        ciz: (S, t) => {
          const cx = S.w / 2;
          if (S.dar) {
            return S.kutu(20, 14, 340, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Active surface warming', 'Forced-air warmer + heated mattress'], yc: 'k', lh: 22 })
              + S.kutu(20, 96, 340, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Warming of intravenous fluids and blood'], yc: 'k' })
              + S.kutu(20, 172, 340, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Humidification of inspired gases'], yc: 'k' })
              + S.ok([[cx, 234], [cx, 276]], { renk: 'ok' })
              + S.akis([[cx, 234], [cx, 276]], t, { renk: 'ok', n: 2, hiz: 0.6 })
              + S.kutu(40, 278, 300, 60, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Normothermia maintained', '36,5–37,5 °C'], lh: 22 });
          }
          return S.kutu(22, 24, 274, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Active warming: forced-air', 'warmers and heated mattresses'], yc: 'k', lh: 20 })
            + S.kutu(22, 102, 274, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Warming of intravenous fluids and', 'blood products'], yc: 'k', lh: 20 })
            + S.kutu(22, 180, 274, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Inspired gases', 'humidification'], yc: 'k', lh: 20 })
            + S.ok([[296, 55], [386, 126]], { renk: 'ok' })
            + S.ok([[296, 133], [386, 133]], { renk: 'ok' })
            + S.ok([[296, 211], [386, 140]], { renk: 'ok' })
            + S.akis([[296, 55], [386, 126]], t, { renk: 'ok', n: 2, hiz: 0.5 })
            + S.akis([[296, 133], [386, 133]], t, { renk: 'ok', n: 2, hiz: 0.5 })
            + S.akis([[296, 211], [386, 140]], t, { renk: 'ok', n: 2, hiz: 0.5 })
            + S.kutu(388, 76, 228, 114, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Normothermia maintained', 'Core 36.5–37.5 °C', 'Complications decrease'], lh: 23 });
        },
      },
    ],
  });
})();
