/* Bölüm 89 · Sıcaklık düzenlenmesi — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = (window.VIZ_YARDIM && window.VIZ_YARDIM.REF) || window.REF || ((s) => s);

  /* 1) İleri besleme ve hipotalamik geri bildirim döngüsü */
  VIZ.f89_duzen = (el) => SEKIL.sahne(el, {
    vb: [640, 310], vbDar: [380, 440],
    baslik: 'Regulación de la temperatura: control anticipatorio y retroalimentación negativa hipotalámica',
    hareket: true, sure: 6,
    secenek: {
      id: 'mod', ad: 'Modo de regulación',
      liste: [
        { d: 'ileri', ad: 'Anticipatorio' },
        { d: 'sicak', ad: 'Pérdida (ant.)' },
        { d: 'soguk', ad: 'Conservación (post.)' },
      ],
    },
    ciz: (S, t, p) => {
      let s = '';
      const mod = p.mod;
      if (S.dar) {
        if (mod === 'ileri') {
          s += S.kutu(20, 14, 340, 62, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Señal ambiental (p. ej., nevada)', 'Antes de que cambie la temperatura central'] });
          s += S.ok([[190, 76], [190, 118]], { renk: 'basic' });
          s += S.akis([[190, 76], [190, 118]], t, { renk: 'basic', n: 2, hiz: 0.6 });
          s += S.kutu(20, 120, 340, 62, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Sistema nervioso central (SNC)', 'Interpreta el entorno y prevé cambios'] });
          s += S.ok([[190, 182], [190, 224]], { renk: 'accent' });
          s += S.akis([[190, 182], [190, 224]], t, { renk: 'accent', n: 2, hiz: 0.6 });
          s += S.kutu(20, 226, 340, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Conducta preventiva (ponerse un abrigo)', 'Se previene el cambio de temperatura corporal'] });
          s += S.kutu(20, 312, 340, 108, { dolgu: 'paper', renk: 'line', yazi: ['Central: 36,5–37,5 °C (control estricto)', 'Periferia: piel e hipodermis (diferencia habitual de 2–3 °C)', 'En condiciones extremas la diferencia puede llegar a 20 °C'], yc: 'k', lh: 22 });
        } else {
          const isCold = mod === 'soguk';
          const col = isCold ? 'basic' : 'warn';
          s += S.kutu(20, 14, 340, 60, { dolgu: col + '-soft', renk: col, yazi: ['Sensores de temperatura TRP', 'Receptores periféricos y centrales'] });
          s += S.ok([[190, 74], [190, 114]], { renk: col });
          s += S.akis([[190, 74], [190, 114]], t, { renk: col, n: 2, hiz: 0.55 });
          s += S.kutu(20, 116, 340, 62, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Hipotálamo (punto de ajuste)', isCold ? 'Hipotálamo posterior activo' : 'Hipotálamo anterior activo'] });
          s += S.ok([[190, 178], [190, 218]], { renk: col });
          s += S.akis([[190, 178], [190, 218]], t, { renk: col, n: 2, hiz: 0.55 });
          s += S.kutu(20, 220, 340, 96, {
            dolgu: col + '-soft', renk: col,
            yazi: isCold
              ? ['Vasoconstricción · Escalofrío (hasta ×6)', 'Termogénesis sin escalofrío (recién nacido/lactante)', 'Conducta: vestirse, encender la calefacción']
              : ['Sudoración (evaporación)', 'Vasodilatación cutánea', 'Pérdida de calor: radiación · convección · conducción'],
            yc: 'k', lh: 22,
          });
          s += S.kutu(20, 336, 340, 86, {
            dolgu: 'paper', renk: 'line',
            yazi: isCold
              ? ['Producción de calor: TMB, ejercicio, escalofrío, termogénesis sin escalofrío', 'La TMB no puede aumentarse para producir calor', 'El escalofrío multiplica la producción de calor hasta 6 veces']
              : ['5 vías de pérdida de calor: radiación, convección,', 'evaporación (sudor/respiración), conducción,', 'y pérdida por orina y heces'],
            yc: 'k', lh: 21,
          });
        }
        return s;
      }

      /* Geniş ekran: 640 x 310 */
      if (mod === 'ileri') {
        s += S.kutu(22, 42, 172, 92, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Señal ambiental', 'P. ej., nevada', '(sin cambio térmico aún)'], yc: 'k', lh: 20 });
        s += S.ok([[194, 88], [234, 88]], { renk: 'basic' });
        s += S.akis([[194, 88], [234, 88]], t, { renk: 'basic', n: 2, hiz: 0.65 });
        s += S.kutu(236, 42, 170, 92, { dolgu: 'accent-soft', renk: 'accent', yazi: ['El SNC interpreta', 'y anticipa', '(control anticipatorio)'], yc: 'b', lh: 20 });
        s += S.ok([[406, 88], [446, 88]], { renk: 'accent' });
        s += S.akis([[406, 88], [446, 88]], t, { renk: 'accent', n: 2, hiz: 0.65 });
        s += S.kutu(448, 42, 170, 92, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Conducta preventiva', 'Ponerse un abrigo', 'Se evita el cambio'], yc: 'k', lh: 20 });

        s += S.kutu(22, 168, 286, 118, { dolgu: 'paper', renk: 'line', yazi: ['Temperatura central: 36,5–37,5 °C', 'Periferia (piel e hipodermis): control más laxo', 'Diferencia habitual centro–periferia: 2–3 °C', '(hasta 20 °C en condiciones extremas)'], yc: 'k', lh: 21 });
        s += S.kutu(332, 168, 286, 118, { dolgu: 'paper', renk: 'line', yazi: ['Pérdida: radiación, convección,', 'evaporación (sudor/respiración), conducción,', 'orina y heces', 'Producción: TMB, ejercicio, escalofrío, termogénesis sin escalofrío'], yc: 'k', lh: 21 });
      } else {
        const isCold = mod === 'soguk';
        const col = isCold ? 'basic' : 'warn';
        s += S.kutu(20, 44, 158, 92, { dolgu: col + '-soft', renk: col, yazi: ['Canales TRP', 'Sensores de temperatura', 'periféricos y centrales'], yc: 'k', lh: 20 });
        s += S.ok([[178, 90], [218, 90]], { renk: col });
        s += S.akis([[178, 90], [218, 90]], t, { renk: col, n: 3, hiz: 0.5 });

        s += S.kutu(220, 24, 176, 56, { dolgu: isCold ? 'paper' : 'warn-soft', renk: isCold ? 'line' : 'warn', soluk: isCold, yazi: ['Hipotálamo anterior', 'Centro de pérdida de calor'], yc: 'k', lh: 19 });
        s += S.kutu(220, 96, 176, 56, { dolgu: isCold ? 'basic-soft' : 'paper', renk: isCold ? 'basic' : 'line', soluk: !isCold, yazi: ['Hipotálamo posterior', 'Conservación / producción de calor'], yc: 'k', lh: 19 });

        const yOut = isCold ? 124 : 52;
        s += S.ok([[396, yOut], [434, yOut]], { renk: col });
        s += S.akis([[396, yOut], [434, yOut]], t, { renk: col, n: 2, hiz: 0.55 });

        s += S.kutu(436, 20, 186, 134, {
          dolgu: col + '-soft', renk: col,
          yazi: isCold
            ? ['Vasoconstricción', 'Escalofrío (hasta ×6)', 'Termogénesis sin escalofrío', '(recién nacido / lactante)', 'Cambios de conducta']
            : ['Sudoración', '(evaporación)', 'Vasodilatación cutánea', '↑ Pérdida de calor'],
          yc: 'k', lh: 21,
        });

        /* Negatif geri bildirim oku */
        s += S.ok([[528, 154], [528, 198], [98, 198], [98, 136]], { renk: 'muted', kesik: true });
        s += S.t(314, 190, 'Retroalimentación negativa: la temperatura central vuelve al punto de ajuste', { a: 'middle', c: 'k m' });

        s += S.kutu(20, 222, 602, 68, {
          dolgu: 'paper', renk: 'line',
          yazi: isCold
            ? ['La TMB no puede aumentarse para producir más calor; el escalofrío, en cambio, puede multiplicar la producción de calor hasta 6 veces.', 'El hipotálamo posterior dirige también los cambios de conducta (ponerse más ropa, encender la calefacción central).']
            : ['5 vías de pérdida de calor: radiación, convección, evaporación (sudor y respiración), conducción, orina y heces.', 'El hipotálamo anterior aumenta la pérdida de calor mediante sudoración y vasodilatación cutánea.'],
          yc: 'k', lh: 22,
        });
      }
      return s;
    },
    metin: (p) => {
      if (p.mod === 'ileri') return REF('<b>Control anticipatorio.</b> El SNC prevé los cambios del entorno y actúa antes de que cambie la temperatura (p. ej., ponerse un abrigo cuando nieva). Examine la retroalimentación hipotalámica en las otras dos pestañas. [[K1 s. 436]]');
      if (p.mod === 'sicak') return REF('<b>Hipotálamo anterior (pérdida de calor).</b> La señal de calor de los sensores TRP desencadena sudoración y vasodilatación cutánea, y aumenta la pérdida de calor. [[K1 s. 436]]');
      return REF('<b>Hipotálamo posterior (conservación y producción de calor).</b> Dirige la vasoconstricción, el escalofrío (puede aumentar la producción de calor hasta 6 veces), la termogénesis sin escalofrío del recién nacido/lactante y los cambios de conducta. [[K1 s. 436]]');
    },
  });

  /* 2) İntraoperatif hipoterminin üç fazı ve anestezi türleri */
  const fNora = (x) => (x < 0.7 ? 36.8 - 1.15 * (x / 0.7) : x < 1.8 ? 35.65 - 0.35 * ((x - 0.7) / 1.1) : 35.3);
  const fGA = (x) => (x < 0.7 ? 36.8 - 1.65 * Math.pow(x / 0.7, 0.85) : x < 2.7 ? 35.15 - 0.95 * ((x - 0.7) / 2.0) : 34.2);
  const fKomb = (x) => (x < 0.7 ? 36.8 - 1.75 * Math.pow(x / 0.7, 0.85) : 35.05 - 2.35 * ((x - 0.7) / 2.3));

  VIZ.f89_faz = (el) => SEKIL.grafik(el, {
    vb: [640, 345], vbDar: [380, 380],
    baslik: 'Hipotermia intraoperatoria: cambio de la temperatura central con el tiempo',
    x: { min: 0, max: 3, ad: 'Tiempo (h)', adimlar: [0, 1, 2, 3] },
    y: { min: 32, max: 37, ad: 'Temperatura central (°C)', adimlar: [32, 33, 34, 35, 36, 37] },
    secenek: {
      id: 'tur', ad: 'Tipo de anestesia',
      liste: [
        { d: 'hepsi', ad: 'Todas' },
        { d: 'ga', ad: 'Anestesia general (AG)' },
        { d: 'komb', ad: 'AG + neuroaxial combinadas' },
      ],
    },
    param: [{ id: 'saat', ad: 'Duración de la cirugía', min: 0, max: 3, adim: 0.1, deger: 1.5, birim: 'h' }],
    bolgeler: () => [
      { x1: 0, x2: 0.7, renk: 'warn-soft', ad: 'Redistrib.' },
      { x1: 0.7, x2: 2.7, renk: 'basic-soft', ad: 'Lineal' },
      { x1: 2.7, x2: 3, renk: 'ok-soft', ad: 'Meseta' },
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
        s += S.t(X(2.96), Y(35.55), S.dar ? 'Neuroaxial' : 'Solo bloqueo neuroaxial', { a: 'end', c: 'b k', renk: 'ok' });
        s += S.t(X(2.96), Y(34.48), S.dar ? 'GA' : 'Anestesia general (AG)', { a: 'end', c: 'b k', renk: 'accent' });
        s += S.t(X(2.96), Y(32.25), S.dar ? 'AG + neuroaxial' : 'AG + neuroaxial combinadas', { a: 'end', c: 'b k', renk: 'crit' });
      } else if (p.tur === 'ga') {
        s += S.t(X(2.96), Y(34.48), 'AG · hay meseta', { a: 'end', c: 'b k', renk: 'accent' });
      } else {
        s += S.t(X(2.96), Y(32.25), 'Combinada · sin meseta', { a: 'end', c: 'b k', renk: 'crit' });
      }
      return s;
    },
    okuma: (p) => {
      const h = p.saat.toFixed(1).replace('.', ',');
      const faz = p.saat <= 0.7
        ? 'Fase de redistribución (30–45 min, descenso de 1,5–2,0 °C): anestésico vasodilatador + descenso del umbral de vasoconstricción.'
        : p.saat <= 2.7
          ? 'Fase lineal (2–3 h, descenso de 1 °C): radiación, convección y evaporación (máxima en la cirugía abdominal abierta).'
          : 'Fase de meseta: solo con AG, la vasoconstricción equilibra la pérdida de calor con la TMB; con AG + bloqueo neuroaxial combinados la vasoconstricción es ineficaz y el descenso continúa.';
      return REF(`<b>${h} h.</b> ${faz} [[K1 s. 436–437]]`);
    },
  });

  /* 3) Çekirdek sıcaklık düştükçe organ yanıtları */
  VIZ.f89_etki = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [380, 490],
    baslik: 'Efectos sistémicos de la hipotermia a medida que desciende la temperatura central',
    param: [{ id: 'sic', ad: 'Temperatura central', min: 20, max: 37, adim: 0.5, deger: 34.5, birim: '°C' }],
    ciz: (S, t, p) => {
      const T = p.sic;
      const dT = Math.max(0, 37 - T);
      const bmr = Math.round(100 * Math.pow(0.94, dT));
      const bmrCol = T >= 36.5 ? 'ok' : T >= 34 ? 'warn' : 'crit';
      const kvsCol = T >= 36.5 ? 'ok' : T > 28 ? 'warn' : 'crit';
      const mssCol = T >= 36.5 ? 'ok' : T > 20.5 ? 'warn' : 'crit';
      const metCol = T >= 36.5 ? 'ok' : 'warn';

      const kvsSatir = T >= 36.5
        ? ['SCV: ritmo sinusal normal', 'FC, PA y viscosidad normales']
        : T > 28
          ? ['SCV: FC y PA ↓ · pueden aparecer ondas J', 'Curva de HbO₂ a la izquierda · viscosidad ↑ → trabajo del VI ↑', 'Riesgo de isquemia/infarto de miocardio']
          : ['SCV (<28 °C): bradicardia grave (<30/min)', 'Riesgo de FV espontánea (mecanismo del Titanic)', 'Ondas J · HbO₂ a la izquierda · viscosidad ↑'];

      const mssSatir = T >= 36.5
        ? ['SNC: consciente', 'Actividad EEG normal']
        : T > 20.5
          ? ['SNC: la hipotermia leve causa confusión', 'e irritabilidad', '(arrastre a la izquierda para el umbral de 20 °C)']
          : ['SNC (20 °C): el EEG puede ser', 'compatible con muerte cerebral'];

      const metSatir = T >= 36.5
        ? ['Metabólico: TMB 100%', 'Actividad enzimática y captación de glucosa normales']
        : [`Metabólico: TMB ≈ ${bmr}% (−6%/°C)`, 'Captación celular de glucosa ↓ → hiperglucemia', '↓ Actividad enzimática → efecto miorrelajante más largo'];

      const renSatir = T >= 36.5
        ? ['Riñón y sangre: ADH normal', 'Plaquetas / coagulación normales']
        : ['Renal: supresión de ADH → diuresis por frío', 'Sangre: disfunción plaquetaria/de la coagulación', '(según el libro, efectos probablemente pequeños)'];

      let s = '';
      if (S.dar) {
        s += S.kutu(18, 12, 344, 62, { dolgu: bmrCol + '-soft', renk: bmrCol, yazi: [`Central: ${T.toFixed(1).replace('.', ',')} °C · TMB ≈ ${bmr}%`, T >= 36.5 ? 'Rango central normal (36,5–37,5 °C)' : T >= 34 ? 'Hipotermia leve (34,0–36,5 °C)' : T > 28 ? 'Hipotermia progresiva (<34 °C)' : 'Por debajo del umbral crítico (≤28 °C)'], yc: 'b', lh: 22 });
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
          `Temperatura central: ${T.toFixed(1).replace('.', ',')} °C  ·  TMB estimada: ≈ ${bmr}% (−6% / °C)`,
          T >= 36.5 ? 'Rango normal (36,5–37,5 °C)' : T >= 34 ? 'Hipotermia leve (34,0–36,5 °C)' : T > 28 ? 'Hipotermia progresiva (<34 °C)' : T > 20.5 ? 'Por debajo del umbral crítico (≤28 °C: bradicardia grave y FV espontánea)' : 'Umbral de 20 °C: el EEG puede ser compatible con muerte cerebral',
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
      const tStr = T.toFixed(1).replace('.', ',');
      if (T >= 36.5) return REF(`<b>${tStr} °C (normal).</b> La temperatura central está en el rango de 36,5–37,5 °C; arrastre el control deslizante a la izquierda para ver los cambios sistémicos en los umbrales de 34 °C, 28 °C y 20 °C. [[K1 s. 436–437]]`);
      if (T >= 34) return REF(`<b>${tStr} °C (hipotermia leve).</b> Aparecen confusión/irritabilidad, descenso de la TMB (6%/°C), hiperglucemia, ralentización enzimática (se prolonga el efecto de los relajantes musculares), diuresis por frío, desplazamiento de la curva de HbO₂ a la izquierda y aumento de la viscosidad. [[K1 s. 437–438]]`);
      if (T > 28) return REF(`<b>${tStr} °C.</b> Descienden la frecuencia cardíaca y la presión arterial, las arritmias se vuelven más frecuentes, pueden aparecer ondas J en el ECG; la TMB disminuye un 6% por cada 1 °C. Reduzca la temperatura a menos de 28 °C. [[K1 s. 437]]`);
      if (T > 20.5) return REF(`<b>${tStr} °C (umbral ≤28 °C).</b> La bradicardia grave (&lt;30 lpm) es muy frecuente y puede aparecer fibrilación ventricular (FV) espontánea. [[K1 s. 437]]`);
      return REF(`<b>${tStr} °C (umbral de 20 °C).</b> Con esta temperatura central el electroencefalograma (EEG) puede ser compatible con muerte cerebral. [[K1 s. 437]]`);
    },
  });

  /* 4) Klinik önem: perioperatif sonuçlar ve önleme */
  VIZ.f89_klinik = (el) => SEKIL.adim(el, {
    vb: [640, 270], vbDar: [380, 360],
    baslik: 'Consecuencias clínicas de la hipotermia perioperatoria leve y métodos de prevención',
    hareket: true, oto: false,
    adimlar: [
      {
        ad: 'Riesgo cardíaco',
        metin: REF('La hipotermia perioperatoria leve se asocia a isquemia de miocardio, infarto y arritmias. [[K1 s. 438]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          if (S.dar) {
            return S.kutu(20, 20, 340, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Hipotermia perioperatoria leve', '(34,0–36,5 °C)'], lh: 22 })
              + S.ok([[cx, 94], [cx, 134]], { renk: 'crit' })
              + S.kutu(20, 136, 340, 108, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Isquemia e infarto de miocardio', 'Arritmias', 'Viscosidad ↑ · HbO₂ a la izquierda · trabajo del VI ↑'], yc: 'k', lh: 24 })
              + S.rozet(cx, 290, 'Morbilidad cardíaca perioperatoria ↑', { dolgu: 'crit-soft', renk: 'crit', w: 280 });
          }
          return S.kutu(28, 72, 196, 108, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Hipotermia perioperatoria', 'leve', '(34,0–36,5 °C)'], lh: 22 })
            + S.ok([[224, 126], [278, 126]], { renk: 'crit' })
            + S.kutu(280, 52, 332, 148, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Isquemia e infarto de miocardio', 'Arritmias', 'Curva de HbO₂ a la izquierda · viscosidad ↑ → trabajo del VI ↑'], yc: 'k', lh: 26 });
        },
      },
      {
        ad: 'Hemorragia e infección',
        metin: REF('Aumentan la pérdida de sangre intraoperatoria, la necesidad de transfusión y la frecuencia de infección de la herida postoperatoria. [[K1 s. 438]]'),
        ciz: (S) => {
          if (S.dar) {
            return S.kutu(20, 24, 340, 136, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Mayor pérdida de sangre intraoperatoria', 'y necesidad de transfusión', '(disfunción plaquetaria/de la coagulación)'], yc: 'k', lh: 24 })
              + S.kutu(20, 184, 340, 136, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mayor frecuencia de infección', 'de la herida postoperatoria', '(consecuencia de la hipotermia perioperatoria)'], yc: 'k', lh: 24 });
          }
          return S.kutu(28, 56, 276, 152, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Mayor pérdida de sangre intraoperatoria', 'Mayor necesidad de transfusión'], lh: 26 })
            + S.kutu(336, 56, 276, 152, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mayor frecuencia de infección', 'de la herida postoperatoria'], lh: 26 });
        },
      },
      {
        ad: 'Recuperación y estancia',
        metin: REF('Se prolongan la recuperación postoperatoria y la estancia hospitalaria; la ralentización del metabolismo de los fármacos y la prolongación del efecto de los relajantes musculares pueden contribuir. [[K1 s. 437–438]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          if (S.dar) {
            return S.kutu(20, 24, 340, 86, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Las reacciones enzimáticas se ralentizan', 'Efecto miorrelajante prolongado'], yc: 'k', lh: 24 })
              + S.ok([[cx, 110], [cx, 152]], { renk: 'warn' })
              + S.kutu(20, 154, 340, 108, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Recuperación postoperatoria prolongada', 'Estancia hospitalaria prolongada'], lh: 26 });
          }
          return S.kutu(32, 68, 250, 128, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Metabolismo de fármacos más lento', 'Efecto del relajante muscular prolongado'], yc: 'k', lh: 24 })
            + S.ok([[282, 132], [344, 132]], { renk: 'warn' })
            + S.kutu(346, 68, 262, 128, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Recuperación postoperatoria prolongada', 'Estancia hospitalaria prolongada'], lh: 26 });
        },
      },
      {
        ad: 'Medidas de prevención',
        metin: REF('Para prevenir la hipotermia intraoperatoria se usan dispositivos de aire caliente forzado, colchones calefactables, calentamiento de líquidos IV y sangre y humidificación de los gases inspirados. [[K1 s. 438]]'),
        ciz: (S, t) => {
          const cx = S.w / 2;
          if (S.dar) {
            return S.kutu(20, 14, 340, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Calentamiento superficial activo', 'Aire caliente forzado + colchón calefactable'], yc: 'k', lh: 22 })
              + S.kutu(20, 96, 340, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Calentamiento de líquidos intravenosos y sangre'], yc: 'k' })
              + S.kutu(20, 172, 340, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Humidificación de los gases inspirados'], yc: 'k' })
              + S.ok([[cx, 234], [cx, 276]], { renk: 'ok' })
              + S.akis([[cx, 234], [cx, 276]], t, { renk: 'ok', n: 2, hiz: 0.6 })
              + S.kutu(40, 278, 300, 60, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Se mantiene la normotermia', '36,5–37,5 °C'], lh: 22 });
          }
          return S.kutu(22, 24, 274, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Calentamiento activo: dispositivos', 'de aire caliente forzado y colchones calefactables'], yc: 'k', lh: 20 })
            + S.kutu(22, 102, 274, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Calentamiento de líquidos IV', 'y de hemoderivados'], yc: 'k', lh: 20 })
            + S.kutu(22, 180, 274, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Humidificación de los', 'gases inspirados'], yc: 'k', lh: 20 })
            + S.ok([[296, 55], [386, 126]], { renk: 'ok' })
            + S.ok([[296, 133], [386, 133]], { renk: 'ok' })
            + S.ok([[296, 211], [386, 140]], { renk: 'ok' })
            + S.akis([[296, 55], [386, 126]], t, { renk: 'ok', n: 2, hiz: 0.5 })
            + S.akis([[296, 133], [386, 133]], t, { renk: 'ok', n: 2, hiz: 0.5 })
            + S.akis([[296, 211], [386, 140]], t, { renk: 'ok', n: 2, hiz: 0.5 })
            + S.kutu(388, 76, 228, 114, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Se mantiene la normotermia', 'Central 36,5–37,5 °C', 'Disminuyen las complicaciones'], lh: 23 });
        },
      },
    ],
  });
})();
