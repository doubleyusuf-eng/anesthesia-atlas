/* Ek ders 89 · Termogenez, termonötral bölge ve hipotermiye yanıtlar — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = (window.VIZ_YARDIM && window.VIZ_YARDIM.REF) || window.REF || ((s) => s);

  /* 1) Termonötral bölge: ortam sıcaklığına göre metabolizma hızı ve ısı kaybı (K2 Şekil 12.24) */
  const fMet = (x) => (x < 27 ? 38 + (27 - x) * 4.4 : x <= 31 ? 38 : 38 + Math.pow(x - 31, 1.35) * 1.4);
  const fDuy = (x) => Math.max(0, 76 - (x - 15) * 3.8);
  const fEvap = (x) => (x <= 29 ? 10 : 10 + Math.pow(x - 29, 1.55) * 1.85);

  VIZ.fek89_tnz = (el) => SEKIL.grafik(el, {
    vb: [640, 345], vbDar: [380, 385],
    baslik: 'Metabolic rate, sensible heat loss and evaporation according to ambient temperature',
    x: { min: 15, max: 40, ad: 'Ambient temperature (°C)', adimlar: [15, 20, 27, 31, 35, 40] },
    y: { min: 0, max: 100, ad: 'Relative rate (qualitative)', adimlar: [0, 50, 100] },
    param: [{ id: 'ort', ad: 'Ambient temperature', min: 15, max: 40, adim: 1, deger: 28, birim: '°C' }],
    bolgeler: () => [
      { x1: 27, x2: 31, renk: 'ok-soft', ad: 'TNZ' },
    ],
    egriler: [
      { f: fMet, renk: 'accent', w: 3 },
      { f: fDuy, renk: 'basic', kesik: true, w: 2.5 },
      { f: fEvap, renk: 'crit', w: 2.5 },
    ],
    dikey: (p) => [
      { x: 27, renk: 'ok' },
      { x: p.ort, renk: 'muted' },
    ],
    noktalar: (p) => [
      { x: p.ort, y: fMet(p.ort), renk: 'accent' },
      { x: p.ort, y: fDuy(p.ort), renk: 'basic' },
      { x: p.ort, y: fEvap(p.ort), renk: 'crit' },
    ],
    ek: (S, p, X, Y) => {
      let s = '';
      s += S.t(X(15.6), Y(94), S.dar ? 'Metabolism' : 'Metabolic rate', { c: 'b k', renk: 'accent' });
      s += S.t(X(15.6), Y(35), S.dar ? ['Radiation / conv.', '/ conduction'] : 'Radiation, convection, conduction', { c: 'b k', renk: 'basic', lh: 15 });
      s += S.t(X(39.4), Y(94), 'Evaporation', { a: 'end', c: 'b k', renk: 'crit' });
      s += S.t(X(26.5), Y(4), S.dar ? 'Critical' : 'Critical (27 °C)', { a: 'end', c: 'k', renk: 'ok' });
      return s;
    },
    okuma: (p) => {
      const T = p.ort;
      if (T < 27) return REF(`<b>${T} °C (below the critical temperature).</b> Vasoconstriction alone is not enough; cold receptors (Aδ) are stimulated and metabolic heat production (shivering/NST) rises steeply. [[K2 s. 384–385]]`);
      if (T <= 31) return REF(`<b>${T} °C (thermoneutral zone: 27–31 °C, unclothed 70 kg man).</b> Metabolic rate is at its lowest; temperature is maintained by skin blood flow alone (1–150 mL/min/100 g). [[K2 s. 384–385]]`);
      if (T <= 35) return REF(`<b>${T} °C (above the TNZ).</b> Warm receptors (C fibres) and the anterior hypothalamus are activated; AV shunt vasodilatation (augmented by bradykinin) and evaporative loss increase rapidly. [[K2 s. 384–385]]`);
      return REF(`<b>${T} °C (high ambient temperature).</b> When ambient temperature exceeds skin temperature, heat is gained from the environment; evaporation becomes the only effective route of heat loss. [[K2 s. 384–385]]`);
    },
  });

  /* 2) Titreme frekans bileşenleri ve kahverengi yağ NST döngüsü (K2 Şekil 12.25) */
  VIZ.fek89_termo = (el) => SEKIL.sahne(el, {
    vb: [640, 315], vbDar: [380, 455],
    baslik: 'Shivering thermogenesis and non-shivering thermogenesis in brown fat',
    hareket: true, sure: 6,
    secenek: {
      id: 'tur', ad: 'Type of thermogenesis',
      liste: [
        { d: 'titreme', ad: 'Shivering (adult)' },
        { d: 'bat', ad: 'Brown fat (neonate)' },
        { d: 'lipoliz', ad: 'Adult NST' },
      ],
    },
    ciz: (S, t, p) => {
      let s = '';
      if (p.tur === 'titreme') {
        /* 3 frekans katmanı: hızlı 250 Hz, yavaş 4-8/dk, şiddetli 10-20 Hz rigor */
        if (S.dar) {
          s += S.kutu(18, 14, 344, 62, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Hypothalamus → involuntary muscle contraction', 'Adult metabolic rate rises by up to 100%'], lh: 21 });
          s += S.kutu(18, 92, 344, 96, { dolgu: 'basic-soft', renk: 'basic', yazi: ['1 · Fast tremors (≤250 Hz)', 'Unsynchronised muscle activity', 'Suggests a peripheral mechanism'], yc: 'k', lh: 22 });
          s += S.kutu(18, 202, 344, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['2 · Slow synchronous waves (4–8/min)', 'Superimposed on fast tremors, waxing and waning', 'Suggests central control'], yc: 'k', lh: 22 });
          s += S.kutu(18, 312, 344, 96, { dolgu: 'crit-soft', renk: 'crit', yazi: ['3 · Cyclic muscle rigors (10–20 Hz)', 'Appear as shivering intensifies', 'High mechanical heat production'], yc: 'k', lh: 22 });
          return s;
        }
        s += S.kutu(20, 14, 600, 52, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Shivering thermogenesis · Hypothalamic control · Can increase the metabolic rate by 100% in adults'] });
        /* Şematik dalga bandı */
        const pts = [];
        for (let k = 0; k <= 120; k++) {
          const x = 36 + (k / 120) * 568;
          const env = 0.5 + 0.5 * Math.sin((k / 120) * Math.PI * 4 - t * 2.2);
          const y = 114 + Math.sin(k * 1.9 + t * 14) * (6 + 18 * env);
          pts.push([x, y]);
        }
        s += S.kutu(20, 78, 600, 72, { dolgu: 'paper', renk: 'line' });
        s += S.cizgi(pts, { renk: 'accent', w: 2 });
        s += S.t(320, 144, 'Slow waxing and waning envelope (4–8/min) + fast tremor (≤250 Hz) — schematic', { a: 'middle', c: 'k m' });

        s += S.kutu(20, 166, 190, 130, { dolgu: 'basic-soft', renk: 'basic', yazi: ['≤250 Hz tremor', 'Not synchronised', 'Peripheral mechanism'], yc: 'k', lh: 24 });
        s += S.kutu(225, 166, 190, 130, { dolgu: 'warn-soft', renk: 'warn', yazi: ['4–8 cycles/min', 'Slow synchronous wave', 'Central control'], yc: 'k', lh: 24 });
        s += S.kutu(430, 166, 190, 130, { dolgu: 'crit-soft', renk: 'crit', yazi: ['10–20 Hz rigor', 'In intense shivering', 'Cyclic contraction'], yc: 'k', lh: 24 });
        return s;
      }

      if (p.tur === 'bat') {
        if (S.dar) {
          s += S.kutu(18, 12, 344, 54, { dolgu: 'warn-soft', renk: 'warn', yazi: ['β₃-sympathetic stimulation → uncoupled oxidative phosphorylation', 'Neonatal metabolism ×2 (no mechanical work)'], yc: 'k', lh: 20 });
          s += S.kutu(34, 80, 312, 46, { dolgu: 'paper', renk: 'accent', yazi: ['Triglycerides (brown fat)'] });
          s += S.ok([[190, 126], [190, 156]], { renk: 'accent' });
          s += S.akis([[190, 126], [190, 156]], t, { renk: 'accent', n: 2, hiz: 0.6 });
          s += S.kutu(34, 158, 312, 48, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Glycerol + Free fatty acids'] });
          s += S.ok([[190, 206], [190, 236]], { renk: 'basic' });
          s += S.akis([[190, 206], [190, 236]], t, { renk: 'basic', n: 2, hiz: 0.6 });
          s += S.kutu(34, 238, 312, 54, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Fatty acyl-CoA (re-esterification)', 'Glucose-derived glycerol replaces CoA'], yc: 'k', lh: 20 });
          s += S.ok([[190, 292], [190, 324]], { renk: 'crit' });
          s += S.akis([[190, 292], [190, 324]], t, { renk: 'crit', n: 2, hiz: 0.6 });
          s += S.kutu(18, 326, 344, 62, { dolgu: 'crit-soft', renk: 'crit', yazi: ['1 ATP → ADP + P + HEAT (each cycle)', 'Small fraction oxidised → O₂ consumption ↑'], yc: 'k', lh: 21 });
          s += S.kutu(18, 400, 344, 44, { dolgu: 'paper', renk: 'line', yazi: ['Sites: interscapular and perinephric fat, around intra-abdominal vessels'], yc: 'k' });
          return s;
        }
        s += S.kutu(20, 14, 600, 48, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Brown fat (neonate): β₃-sympathetic stimulation → uncoupled oxidative phosphorylation · Metabolism ×2'] });
        s += S.kutu(26, 86, 162, 60, { dolgu: 'paper', renk: 'accent', yazi: ['Triglycerides', '(hydrolysis)'], lh: 21 });
        s += S.ok([[188, 116], [234, 116]], { renk: 'accent' });
        s += S.akis([[188, 116], [234, 116]], t, { renk: 'accent', n: 2, hiz: 0.55 });
        s += S.kutu(236, 86, 174, 60, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Free fatty acids', '+ Glycerol'], lh: 21 });
        s += S.ok([[410, 116], [456, 116]], { renk: 'basic' });
        s += S.akis([[410, 116], [456, 116]], t, { renk: 'basic', n: 2, hiz: 0.55 });
        s += S.kutu(458, 86, 162, 60, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Fatty acyl-CoA', '(glucose-derived glycerol)'], yc: 'k', lh: 21 });
        /* Geri dönüş döngüsü + ATP -> ISI */
        s += S.ok([[539, 146], [539, 198], [107, 198], [107, 146]], { renk: 'crit' });
        s += S.akis([[539, 146], [539, 198], [107, 198], [107, 146]], t, { renk: 'crit', n: 4, hiz: 0.35 });
        s += S.rozet(323, 198, 'Each cycle: 1 ATP → ADP + P + HEAT', { dolgu: 'crit-soft', renk: 'crit', w: 290 });

        s += S.kutu(20, 232, 290, 68, { dolgu: 'paper', renk: 'line', yazi: ['Sites: interscapular fat, perinephric fat and', 'around intra-abdominal vessels', '(rich in mitochondria, highly vascular, adrenergic)'], yc: 'k', lh: 19 });
        s += S.kutu(330, 232, 290, 68, { dolgu: 'crit-soft', renk: 'crit', yazi: ['A small fraction of the fatty acids is oxidised', 'instead of being re-esterified', '→ O₂ consumption increases'], yc: 'k', lh: 19 });
        return s;
      }

      /* Erişkin NST / lipoliz */
      if (S.dar) {
        s += S.kutu(18, 22, 344, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['β₃-sympathetic activity', 'Lipolysis stimulated in adipose tissue'], lh: 22 });
        s += S.ok([[190, 90], [190, 134]], { renk: 'warn' });
        s += S.akis([[190, 90], [190, 134]], t, { renk: 'warn', n: 2, hiz: 0.6 });
        s += S.kutu(18, 136, 344, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Glycerol + Free fatty acids (FFAs)', 'Released into the circulation'], lh: 22 });
        s += S.ok([[190, 204], [190, 248]], { renk: 'accent' });
        s += S.akis([[190, 204], [190, 248]], t, { renk: 'accent', n: 2, hiz: 0.6 });
        s += S.kutu(18, 250, 344, 80, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Skeletal muscle and myocardium', 'FFAs used as an energy source', 'Heat production without mechanical work'], yc: 'k', lh: 22 });
        return s;
      }
      s += S.kutu(24, 96, 170, 92, { dolgu: 'warn-soft', renk: 'warn', yazi: ['β₃-sympathetic', 'adipose tissue', 'lipolysis'], lh: 22 });
      s += S.ok([[194, 142], [238, 142]], { renk: 'warn' });
      s += S.akis([[194, 142], [238, 142]], t, { renk: 'warn', n: 2, hiz: 0.6 });
      s += S.kutu(240, 96, 168, 92, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Glycerol and', 'free fatty', 'acids'], lh: 22 });
      s += S.ok([[408, 142], [452, 142]], { renk: 'accent' });
      s += S.akis([[408, 142], [452, 142]], t, { renk: 'accent', n: 2, hiz: 0.6 });
      s += S.kutu(454, 86, 164, 112, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Skeletal muscle and', 'myocardium', 'energy source', '(heat without mechanical work)'], yc: 'k', lh: 22 });
      return s;
    },
    metin: (p) => {
      if (p.tur === 'titreme') return REF('<b>Shivering (adult).</b> Can increase the metabolic rate by 100%: fast unsynchronised tremor up to 250 Hz (peripheral), slow synchronous waves of 4–8/min (central) and, in intense shivering, 10–20 Hz rigors. [[K2 s. 384]]');
      if (p.tur === 'bat') return REF('<b>Brown fat (neonate).</b> β₃-sympathetic stimulation uncouples oxidative phosphorylation; each fatty acid re-esterification–breakdown cycle converts the energy of 1 ATP molecule into heat. A small fraction of the fatty acids is oxidised, increasing O₂ consumption. [[K2 s. 384–385]]');
      return REF('<b>Adult non-shivering thermogenesis.</b> Free fatty acids released by lipolysis of adipose tissue provide an energy source for skeletal muscle and myocardium; β₃-sympathetic activity increases heat production without mechanical work. [[K2 s. 384]]');
    },
  });

  /* 3) Anestezide genişleyen eşikler arası aralık ve poikilotermik bölge */
  VIZ.fek89_esik = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 410],
    baslik: 'Thermoregulatory thresholds and the poikilothermic range in the awake state and under general anaesthesia',
    secenek: {
      id: 'durum', ad: 'State',
      liste: [
        { d: 'ga', ad: 'General anaesthesia' },
        { d: 'uyanik', ad: 'Awake (baseline)' },
      ],
    },
    param: [{ id: 'sic', ad: 'Core temperature', min: 32, max: 39, adim: 0.2, deger: 35.4, birim: '°C' }],
    ciz: (S, t, p) => {
      const T = p.sic;
      const isGA = p.durum === 'ga';
      const coldThr = isGA ? 34.3 : 36.8;
      const warmThr = isGA ? 38.5 : 37.2;
      const minT = 32, maxT = 39;
      const bx = S.dar ? 22 : 40, bw = S.w - bx * 2;
      const mapX = (v) => bx + ((S.clamp(v, minT, maxT) - minT) / (maxT - minT)) * bw;
      const yBar = S.dar ? 102 : 96;

      let s = '';
      /* Üst başlık kutusu */
      const inPoik = T > coldThr && T < warmThr;
      const col = T < 35 ? 'crit' : inPoik ? (isGA ? 'warn' : 'ok') : (T <= coldThr ? 'basic' : 'crit');
      const durumText = T <= coldThr
        ? (isGA ? (S.dar ? 'Below cold threshold → vasoconstriction / NST' : 'Below the cold threshold → vasoconstriction / NST (agent- and dose-dependent)') : 'Below the cold threshold → vasoconstriction and shivering')
        : T >= warmThr
          ? 'Above the warm threshold → sweating and skin vasodilatation'
          : (isGA ? (S.dar ? 'Poikilothermic range (no active response)' : 'Widened interthreshold range → POIKILOTHERMIC (no active response)') : 'Narrow normal range → heat balance maintained');

      s += S.kutu(bx, 14, bw, 60, {
        dolgu: col + '-soft', renk: col,
        yazi: [`Core: ${T.toFixed(1)} °C ${T < 35 ? '· HYPOTHERMIA (<35 °C)' : ''}`, durumText],
        yc: 'k', lh: 22,
      });

      /* Sıcaklık ölçeği çubuğu */
      const xC = mapX(coldThr), xW = mapX(warmThr), x35 = mapX(35), xCur = mapX(T);
      s += S.kutu(bx, yBar, xC - bx, 26, { dolgu: 'basic-soft', renk: 'basic', r: 4 });
      s += S.kutu(xC, yBar, xW - xC, 26, { dolgu: isGA ? 'warn-soft' : 'ok-soft', renk: isGA ? 'warn' : 'ok', r: 2 });
      s += S.kutu(xW, yBar, bx + bw - xW, 26, { dolgu: 'crit-soft', renk: 'crit', r: 4 });

      /* 35 °C klinik hipotermi çizgisi */
      s += S.cizgi([[x35, yBar - 8], [x35, yBar + 34]], { renk: 'crit', w: 1.8, kesik: true });
      s += S.t(x35, yBar + 49, '35 °C', { a: 'middle', c: 'b k', renk: 'crit' });

      /* Eşik etiketleri (çubuğun altında, işaretçiyle çakışmaz) */
      s += S.t((bx + xC) / 2, yBar + 49, 'Cold', { a: 'middle', c: 'b k', renk: 'basic' });
      s += S.t(isGA ? (x35 + xW) / 2 + 12 : (xC + xW) / 2, yBar + 49, isGA ? 'Poikilothermic' : 'Narrow', { a: 'middle', c: 'b k', renk: isGA ? 'warn' : 'ok' });
      if (bx + bw - xW > 42) s += S.t((xW + bx + bw) / 2, yBar + 49, 'Warm', { a: 'middle', c: 'b k', renk: 'crit' });

      /* Ölçek uçları ve işaretçi */
      [32, 34, 36, 37, 38, 39].forEach((v) => {
        s += S.t(mapX(v), yBar - 10, `${v}°`, { a: 'middle', c: 'k m' });
      });
      s += S.cizgi([[xCur, yBar - 6], [xCur, yBar + 32]], { renk: 'ink', w: 3 });
      s += S.daire(xCur, yBar + 13, 5.5, { dolgu: 'ink', renk: 'paper', w: 2 });

      /* Alt bilgi kutuları */
      if (S.dar) {
        s += S.kutu(bx, 186, bw, 94, {
          dolgu: 'warn-soft', renk: 'warn',
          yazi: ['Threshold shift under general anaesthesia (K2):', 'Cold threshold falls ≈ 2.5 °C', 'Warm threshold rises ≈ 1.3 °C'],
          yc: 'k', lh: 22,
        });
        s += S.kutu(bx, 294, bw, 102, {
          dolgu: 'paper', renk: 'line',
          yazi: ['In the anaesthetised, paralysed, hypothermic patient', 'the only remaining responses:', '1) Vasoconstriction (agent/dose-dependent)', '2) Non-shivering thermogenesis (significant in infants)'],
          yc: 'k', lh: 21,
        });
      } else {
        s += S.kutu(bx, 178, 268, 94, {
          dolgu: 'warn-soft', renk: 'warn',
          yazi: ['Threshold shift under general anaesthesia (K2):', 'Cold threshold falls ≈ 2.5 °C', 'Warm threshold rises ≈ 1.3 °C'],
          yc: 'k', lh: 22,
        });
        s += S.kutu(328, 178, 272, 94, {
          dolgu: 'paper', renk: 'line',
          yazi: ['Remaining responses in the paralysed hypothermic patient:', '• Vasoconstriction (agent/dose-dependent)', '• Non-shivering thermogenesis (significant in infants)'],
          yc: 'k', lh: 22,
        });
      }
      return s;
    },
    metin: (p) => {
      const T = p.sic.toFixed(1);
      if (p.durum === 'ga') {
        return REF(`<b>General anaesthesia · ${T} °C.</b> The cold threshold falls ≈2.5 °C and the warm threshold rises ≈1.3 °C; in this widened range the patient is poikilothermic and temperature changes passively according to the difference between heat production and heat loss. [[K2 s. 385]]`);
      }
      return REF(`<b>Awake · ${T} °C.</b> The threshold range is narrow; in the cold, behavioural responses, vasoconstriction and shivering come into play rapidly. The clinical definition of hypothermia is &lt;35 °C. [[K2 s. 385]]`);
    },
  });
})();
