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
    baslik: 'Tasa metabólica, pérdida de calor sensible y evaporación según la temperatura ambiente',
    x: { min: 15, max: 40, ad: 'Temperatura ambiente (°C)', adimlar: [15, 20, 27, 31, 35, 40] },
    y: { min: 0, max: 100, ad: 'Tasa relativa (cual.)', adimlar: [0, 50, 100] },
    param: [{ id: 'ort', ad: 'Temp. ambiente', min: 15, max: 40, adim: 1, deger: 28, birim: '°C' }],
    bolgeler: () => [
      { x1: 27, x2: 31, renk: 'ok-soft', ad: 'ZTN' },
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
      s += S.t(X(15.6), Y(94), S.dar ? 'Metabolismo' : 'Tasa metabólica', { c: 'b k', renk: 'accent' });
      s += S.t(X(15.6), Y(35), S.dar ? ['Radiación / conv.', '/ conducción'] : 'Radiación, convección, conducción', { c: 'b k', renk: 'basic', lh: 15 });
      s += S.t(X(39.4), Y(94), 'Evaporación', { a: 'end', c: 'b k', renk: 'crit' });
      s += S.t(X(26.5), Y(4), S.dar ? 'Crítica' : 'Crítica (27 °C)', { a: 'end', c: 'k', renk: 'ok' });
      return s;
    },
    okuma: (p) => {
      const T = p.ort;
      if (T < 27) return REF(`<b>${T} °C (por debajo de la temperatura crítica).</b> La vasoconstricción por sí sola no basta; se estimulan los receptores del frío (Aδ) y la producción metabólica de calor (temblor o termogénesis sin temblor (TST)) aumenta de forma brusca. [[K2 s. 384–385]]`);
      if (T <= 31) return REF(`<b>${T} °C (zona termoneutra: 27–31 °C, varón de 70 kg sin ropa).</b> La tasa metabólica es la más baja; la temperatura se mantiene solo con el flujo sanguíneo cutáneo (1–150 mL/min/100 g). [[K2 s. 384–385]]`);
      if (T <= 35) return REF(`<b>${T} °C (por encima de la ZTN).</b> Se activan los receptores del calor (fibras C) y el hipotálamo anterior; la vasodilatación de los cortocircuitos AV (reforzada por la bradicinina) y la pérdida por evaporación aumentan con rapidez. [[K2 s. 384–385]]`);
      return REF(`<b>${T} °C (temperatura ambiente alta).</b> Cuando la temperatura ambiente supera la de la piel, se gana calor del entorno; la evaporación pasa a ser la única vía eficaz de pérdida de calor. [[K2 s. 384–385]]`);
    },
  });

  /* 2) Titreme frekans bileşenleri ve kahverengi yağ NST döngüsü (K2 Şekil 12.25) */
  VIZ.fek89_termo = (el) => SEKIL.sahne(el, {
    vb: [640, 315], vbDar: [380, 455],
    baslik: 'Termogénesis con escalofríos y termogénesis sin escalofríos en la grasa parda',
    hareket: true, sure: 6,
    secenek: {
      id: 'tur', ad: 'Tipo de termogénesis',
      liste: [
        { d: 'titreme', ad: 'Escalofríos (adulto)' },
        { d: 'bat', ad: 'Grasa parda (neonato)' },
        { d: 'lipoliz', ad: 'TST (adulto)' },
      ],
    },
    ciz: (S, t, p) => {
      let s = '';
      if (p.tur === 'titreme') {
        /* 3 frekans katmanı: hızlı 250 Hz, yavaş 4-8/dk, şiddetli 10-20 Hz rigor */
        if (S.dar) {
          s += S.kutu(18, 14, 344, 62, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Hipotálamo → contracción muscular involuntaria', 'Tasa metabólica del adulto hasta +100%'], lh: 21 });
          s += S.kutu(18, 92, 344, 96, { dolgu: 'basic-soft', renk: 'basic', yazi: ['1 · Temblores rápidos (≤250 Hz)', 'Actividad muscular no sincronizada', 'Sugiere un mecanismo periférico'], yc: 'k', lh: 22 });
          s += S.kutu(18, 202, 344, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['2 · Ondas lentas sincrónicas (4–8/min)', 'Se superponen a los temblores rápidos, crecen y decrecen', 'Sugieren un control central'], yc: 'k', lh: 22 });
          s += S.kutu(18, 312, 344, 96, { dolgu: 'crit-soft', renk: 'crit', yazi: ['3 · Contracciones musculares cíclicas (10–20 Hz)', 'Aparecen al intensificarse los escalofríos', 'Alta producción de calor mecánico'], yc: 'k', lh: 22 });
          return s;
        }
        s += S.kutu(20, 14, 600, 52, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Termogénesis con escalofríos · Control hipotalámico · Puede aumentar la tasa metabólica del adulto un 100%'] });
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
        s += S.t(320, 144, 'Envoltura lenta creciente y decreciente (4–8/min) + temblor rápido (≤250 Hz) — esquemático', { a: 'middle', c: 'k m' });

        s += S.kutu(20, 166, 190, 130, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Temblor ≤250 Hz', 'No sincronizado', 'Mecanismo periférico'], yc: 'k', lh: 24 });
        s += S.kutu(225, 166, 190, 130, { dolgu: 'warn-soft', renk: 'warn', yazi: ['4–8 ciclos/min', 'Onda lenta sincrónica', 'Control central'], yc: 'k', lh: 24 });
        s += S.kutu(430, 166, 190, 130, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Contr. 10–20 Hz', 'En escalofríos intensos', 'Contracción cíclica'], yc: 'k', lh: 24 });
        return s;
      }

      if (p.tur === 'bat') {
        if (S.dar) {
          s += S.kutu(18, 12, 344, 54, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Estímulo β₃-simpático → fosforilación oxidativa desacoplada', 'Metabolismo del neonato ×2 (sin trabajo mecánico)'], yc: 'k', lh: 20 });
          s += S.kutu(34, 80, 312, 46, { dolgu: 'paper', renk: 'accent', yazi: ['Triglicéridos (grasa parda)'] });
          s += S.ok([[190, 126], [190, 156]], { renk: 'accent' });
          s += S.akis([[190, 126], [190, 156]], t, { renk: 'accent', n: 2, hiz: 0.6 });
          s += S.kutu(34, 158, 312, 48, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Glicerol + ácidos grasos libres'] });
          s += S.ok([[190, 206], [190, 236]], { renk: 'basic' });
          s += S.akis([[190, 206], [190, 236]], t, { renk: 'basic', n: 2, hiz: 0.6 });
          s += S.kutu(34, 238, 312, 54, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Acil-CoA graso (reesterificación)', 'El glicerol derivado de la glucosa sustituye a la CoA'], yc: 'k', lh: 20 });
          s += S.ok([[190, 292], [190, 324]], { renk: 'crit' });
          s += S.akis([[190, 292], [190, 324]], t, { renk: 'crit', n: 2, hiz: 0.6 });
          s += S.kutu(18, 326, 344, 62, { dolgu: 'crit-soft', renk: 'crit', yazi: ['1 ATP → ADP + P + CALOR (en cada ciclo)', 'Una pequeña fracción se oxida → consumo de O₂ ↑'], yc: 'k', lh: 21 });
          s += S.kutu(18, 400, 344, 44, { dolgu: 'paper', renk: 'line', yazi: ['Localización: grasa interescapular y perirrenal, vasos intraabd.'], yc: 'k' });
          return s;
        }
        s += S.kutu(20, 14, 600, 48, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Grasa parda (neonato): β₃-simpático → fosforilación oxidativa desacoplada · Metabolismo ×2'] });
        s += S.kutu(26, 86, 162, 60, { dolgu: 'paper', renk: 'accent', yazi: ['Triglicéridos', '(hidrólisis)'], lh: 21 });
        s += S.ok([[188, 116], [234, 116]], { renk: 'accent' });
        s += S.akis([[188, 116], [234, 116]], t, { renk: 'accent', n: 2, hiz: 0.55 });
        s += S.kutu(236, 86, 174, 60, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Ácidos grasos libres', '+ Glicerol'], lh: 21 });
        s += S.ok([[410, 116], [456, 116]], { renk: 'basic' });
        s += S.akis([[410, 116], [456, 116]], t, { renk: 'basic', n: 2, hiz: 0.55 });
        s += S.kutu(458, 86, 162, 60, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Acil-CoA graso', '(glicerol de la glucosa)'], yc: 'k', lh: 21 });
        /* Geri dönüş döngüsü + ATP -> ISI */
        s += S.ok([[539, 146], [539, 198], [107, 198], [107, 146]], { renk: 'crit' });
        s += S.akis([[539, 146], [539, 198], [107, 198], [107, 146]], t, { renk: 'crit', n: 4, hiz: 0.35 });
        s += S.rozet(323, 198, 'En cada ciclo 1 ATP → ADP + P + CALOR', { dolgu: 'crit-soft', renk: 'crit', w: 290 });

        s += S.kutu(20, 232, 290, 68, { dolgu: 'paper', renk: 'line', yazi: ['Localización: grasa interescapular, perirrenal y', 'alrededor de vasos intraabdominales', '(abundantes mitocondrias, muy vascularizada, adrenérgica)'], yc: 'k', lh: 19 });
        s += S.kutu(330, 232, 290, 68, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Una pequeña fracción de ácidos grasos', 'se oxida en lugar de reesterificarse', '→ ↑ consumo de O₂'], yc: 'k', lh: 19 });
        return s;
      }

      /* Erişkin NST / lipoliz */
      if (S.dar) {
        s += S.kutu(18, 22, 344, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Actividad β₃-simpática', 'Se estimula la lipólisis en el tejido adiposo'], lh: 22 });
        s += S.ok([[190, 90], [190, 134]], { renk: 'warn' });
        s += S.akis([[190, 90], [190, 134]], t, { renk: 'warn', n: 2, hiz: 0.6 });
        s += S.kutu(18, 136, 344, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Glicerol + ácidos grasos libres (AGL)', 'Pasan a circulación'], lh: 22 });
        s += S.ok([[190, 204], [190, 248]], { renk: 'accent' });
        s += S.akis([[190, 204], [190, 248]], t, { renk: 'accent', n: 2, hiz: 0.6 });
        s += S.kutu(18, 250, 344, 80, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Músculo esquelético y miocardio', 'Los AGL se usan como fuente de energía', 'Producción de calor sin trabajo mecánico'], yc: 'k', lh: 22 });
        return s;
      }
      s += S.kutu(24, 96, 170, 92, { dolgu: 'warn-soft', renk: 'warn', yazi: ['β₃-simpático', 'lipólisis en', 'tejido adiposo'], lh: 22 });
      s += S.ok([[194, 142], [238, 142]], { renk: 'warn' });
      s += S.akis([[194, 142], [238, 142]], t, { renk: 'warn', n: 2, hiz: 0.6 });
      s += S.kutu(240, 96, 168, 92, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Glicerol y', 'ácidos grasos', 'libres'], lh: 22 });
      s += S.ok([[408, 142], [452, 142]], { renk: 'accent' });
      s += S.akis([[408, 142], [452, 142]], t, { renk: 'accent', n: 2, hiz: 0.6 });
      s += S.kutu(454, 86, 164, 112, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Fuente de energía', 'para el miocardio', 'y el músculo esquelético', '(calor sin trabajo mecánico)'], yc: 'k', lh: 22 });
      return s;
    },
    metin: (p) => {
      if (p.tur === 'titreme') return REF('<b>Escalofríos (adulto).</b> Pueden aumentar la tasa metabólica un 100%: temblores rápidos no sincronizados de hasta 250 Hz (periféricos), ondas lentas sincrónicas de 4–8/min (centrales) y, en escalofríos intensos, contracciones cíclicas de 10–20 Hz. [[K2 s. 384]]');
      if (p.tur === 'bat') return REF('<b>Grasa parda (neonato).</b> El estímulo β₃-simpático desacopla la fosforilación oxidativa; por cada ácido graso que entra en el ciclo de reesterificación y degradación, 1 ATP se convierte en calor, y una pequeña fracción se oxida y aumenta el consumo de O₂. [[K2 s. 384–385]]');
      return REF('<b>Termogénesis sin escalofríos del adulto.</b> Los ácidos grasos libres liberados por la lipólisis del tejido adiposo aportan energía al músculo esquelético y al miocardio; la actividad β₃-simpática aumenta la producción de calor sin trabajo mecánico. [[K2 s. 384]]');
    },
  });

  /* 3) Anestezide genişleyen eşikler arası aralık ve poikilotermik bölge */
  VIZ.fek89_esik = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 410],
    baslik: 'Umbrales de termorregulación en vigilia y bajo anestesia general, y rango poiquilotermo',
    secenek: {
      id: 'durum', ad: 'Estado',
      liste: [
        { d: 'ga', ad: 'Anestesia general' },
        { d: 'uyanik', ad: 'Vigilia (basal)' },
      ],
    },
    param: [{ id: 'sic', ad: 'Temperatura central', min: 32, max: 39, adim: 0.2, deger: 35.4, birim: '°C' }],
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
        ? (isGA ? (S.dar ? 'Por debajo del umbral del frío → vasoconstricción / TST' : 'Por debajo del umbral del frío → vasoconstricción / TST (según agente y dosis)') : 'Por debajo del umbral del frío → vasoconstricción y escalofríos')
        : T >= warmThr
          ? 'Por encima del umbral del calor → sudoración y vasodilatación cutánea'
          : (isGA ? (S.dar ? 'Rango poiquilotermo (sin respuesta eficaz)' : 'Rango interumbral ampliado → POIQUILOTERMO (sin respuesta eficaz)') : 'Rango normal estrecho → equilibrio térmico');

      s += S.kutu(bx, 14, bw, 60, {
        dolgu: col + '-soft', renk: col,
        yazi: [`Central: ${T.toFixed(1).replace('.', ',')} °C ${T < 35 ? '· HIPOTERMIA (<35 °C)' : ''}`, durumText],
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
      s += S.t((bx + xC) / 2, yBar + 49, 'Frío', { a: 'middle', c: 'b k', renk: 'basic' });
      s += S.t(isGA ? (x35 + xW) / 2 + 12 : (xC + xW) / 2, yBar + 49, isGA ? 'Poiquilotermo' : 'Estrecho', { a: 'middle', c: 'b k', renk: isGA ? 'warn' : 'ok' });
      if (bx + bw - xW > 42) s += S.t((xW + bx + bw) / 2, yBar + 49, 'Calor', { a: 'middle', c: 'b k', renk: 'crit' });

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
          yazi: ['Desplazamiento de umbrales por anestesia general (K2):', 'El umbral del frío desciende ≈ 2,5 °C', 'El umbral del calor asciende ≈ 1,3 °C'],
          yc: 'k', lh: 22,
        });
        s += S.kutu(bx, 294, bw, 102, {
          dolgu: 'paper', renk: 'line',
          yazi: ['En el paciente anestesiado, paralizado e hipotérmico', 'solo quedan:', '1) Vasoconstricción (según agente/dosis)', '2) Termogénesis sin escalofríos (relevante en lactantes)'],
          yc: 'k', lh: 21,
        });
      } else {
        s += S.kutu(bx, 178, 268, 94, {
          dolgu: 'warn-soft', renk: 'warn',
          yazi: ['Desplazamiento de umbrales por anestesia general (K2):', 'El umbral del frío desciende ≈ 2,5 °C', 'El umbral del calor asciende ≈ 1,3 °C'],
          yc: 'k', lh: 22,
        });
        s += S.kutu(328, 178, 272, 94, {
          dolgu: 'paper', renk: 'line',
          yazi: ['Respuestas conservadas en el paciente paralizado e hipotérmico:', '• Vasoconstricción (según agente/dosis)', '• Termogénesis sin escalofríos (relevante en lactantes)'],
          yc: 'k', lh: 22,
        });
      }
      return s;
    },
    metin: (p) => {
      const T = p.sic.toFixed(1).replace('.', ',');
      if (p.durum === 'ga') {
        return REF(`<b>Anestesia general · ${T} °C.</b> El umbral del frío desciende ≈2,5 °C y el del calor asciende ≈1,3 °C; en este rango ampliado el paciente es poiquilotermo y su temperatura varía de forma pasiva según la diferencia entre producción y pérdida. [[K2 s. 385]]`);
      }
      return REF(`<b>Vigilia · ${T} °C.</b> El rango interumbral es estrecho; con el frío se activan con rapidez las respuestas conductuales, la vasoconstricción y los escalofríos. La definición clínica de hipotermia es &lt;35 °C. [[K2 s. 385]]`);
    },
  });
})();
