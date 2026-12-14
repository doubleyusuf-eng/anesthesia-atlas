/* Bölüm 82 · Gebelikte maternal fizyoloji — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = window.REF || ((s) => s);

  /* 1) Gebelik hormonlarının haftalara göre şematik seyri */
  VIZ.f82_endokrin = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Niveles de las principales hormonas según la semana de gestación',
    secenek: {
      id: 'h', ad: 'Hormona',
      liste: [
        { d: 'hcg', ad: 'β-hCG' },
        { d: 'hpl', ad: 'hPL' },
        { d: 'prog', ad: 'Progesterona' },
        { d: 'ost', ad: 'Estriol' },
      ],
    },
    x: { min: 0, max: 40, ad: 'Semana de gestación', adimlar: [0, 10, 20, 30, 40] },
    y: { min: 0, max: 100, ad: 'Nivel relativo (esquemático)', adimlar: [0, 50, 100] },
    dikey: () => [{ x: 10, ad: 'Sem. 10: relevo placentario', renk: 'muted' }],
    egriler: [
      {
        renk: 'accent', w: 3, ad: 'β-hCG', adYer: 0.56,
        f: (x) => (x < 2 ? 0 : 88 * Math.pow((x - 2) / 8, 1.6) * Math.exp(1.6 * (1 - (x - 2) / 8)) + 10 * (1 - Math.exp(-x / 6))),
        goster: (p) => p.h === 'hcg',
      },
      {
        renk: 'warn', w: 3, ad: 'hPL (pico cerca del término)', adYer: 0.72,
        f: (x) => (x < 4 ? 0 : 95 * Math.pow((x - 4) / 36, 1.5)),
        goster: (p) => p.h === 'hpl',
      },
      {
        renk: 'ok', w: 3, ad: 'Progesterona', adYer: 0.72,
        f: (x) => 12 + 82 * Math.pow(x / 40, 1.35),
        goster: (p) => p.h === 'prog',
      },
      {
        renk: 'clin', w: 3, ad: 'Estriol (DHEAS fetal)', adYer: 0.68,
        f: (x) => 6 + 90 * Math.pow(x / 40, 2.0),
        goster: (p) => p.h === 'ost',
      },
    ],
    noktalar: (p) => {
      if (p.h === 'hcg') return [{ x: 10, y: 96, ad: 'Pico: sem. 10', renk: 'accent' }];
      if (p.h === 'hpl') return [{ x: 38, y: 88, ad: 'Pico a término', renk: 'warn' }];
      if (p.h === 'prog') return [{ x: 10, y: 24, ad: 'Relevo placentario', renk: 'ok' }];
      return [{ x: 38, y: 87, ad: 'Flujo uteroplacentario ↑', renk: 'clin' }];
    },
    okuma: (p) => {
      if (p.h === 'hcg') return REF('<b>β-hCG.</b> Se detecta desde la semana 2 de gestación, se duplica cada 2 días y alcanza su pico en la semana 10; después desciende cuando la placenta asume la síntesis y el cuerpo lúteo involuciona. [[K1 s. 405]]');
      if (p.h === 'hpl') return REF('<b>Lactógeno placentario humano (hPL).</b> Aumenta con el crecimiento del feto y de la placenta y alcanza su pico cerca del término; aumenta la lipólisis y, al reducir la sensibilidad periférica a la insulina, aporta abundante glucosa al feto. [[K1 s. 405]]');
      if (p.h === 'prog') return REF('<b>Progesterona.</b> Es secretada por el cuerpo lúteo al comienzo del embarazo y por la placenta en el 2.º–3.er trimestre; relaja el miometrio, forma el tapón de moco cervical y estimula el centro respiratorio. [[K1 s. 405–407]]');
      return REF('<b>Estriol.</b> Es el estrógeno predominante en el embarazo y se produce a partir del precursor DHEAS suprarrenal fetal; aumenta el flujo sanguíneo uteroplacentario, el crecimiento uterino, la sensibilidad a la oxitocina y el riesgo de tromboembolia. [[K1 s. 406]]');
    },
  });

  /* 2) Solunum değişiklikleri ve genel anestezi riskleri */
  VIZ.f82_solunum = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 350],
    baslik: 'Cambios del sistema respiratorio en el embarazo',
    secenek: {
      id: 's', ad: 'Vista',
      liste: [
        { d: 'vent', ad: 'Ventilación y gases' },
        { d: 'frc', ad: 'Volúmenes pulmonares (CRF)' },
        { d: 'ga', ad: 'Vía aérea difícil y reserva de O₂' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 336 : 520, bx = cx - bw / 2;
      let s = '';
      if (p.s === 'vent') {
        const satir = [
          ['Ventilación minuto (V̇E)', '+50%', 0.85, 'ok'],
          ['Volumen corriente (VT)', '+40%', 0.68, 'accent'],
          ['Frec. resp. (FR)', '+10%', 0.17, 'basic'],
          ['Consumo de O₂ (a término)', '+20%', 0.34, 'warn'],
        ];
        const barW = S.dar ? 120 : 210, xBar = S.dar ? 196 : 290;
        satir.forEach(([ad, val, fr, col], i) => {
          const y = 38 + i * 52;
          s += S.t(bx + 6, y + 18, S.dar ? ad.replace('Ventilación minuto ', '') : ad, { c: 'b k' });
          s += S.kutu(xBar, y, barW, 24, { dolgu: 'bg', renk: 'line', r: 6 });
          s += S.kutu(xBar, y, barW * fr, 24, { dolgu: col + '-soft', renk: col, r: 6 });
          s += S.t(xBar + barW + 8, y + 17, val, { c: 'b k', renk: col });
        });
        s += S.rozet(cx, S.dar ? 286 : 258, S.dar ? 'PaCO₂ 4,3 kPa · HCO₃⁻ 20 mmol/L' : 'Hiperventilación por progesterona: PaCO₂ 4,3 kPa · HCO₃⁻ 20 mmol/L', { dolgu: 'basic-soft', renk: 'basic', w: S.dar ? 305 : 445 });
      } else if (p.s === 'frc') {
        const barW = S.dar ? 150 : 240, xBar = S.dar ? 168 : 260;
        const rows = [
          ['CRF no gestante', '100%', 1.0, 'muted'],
          ['Gestante de pie', '−20%', 0.8, 'warn'],
          ['Gestante supina', 'ek −30%', 0.56, 'crit'],
          ['Capacidad vital', 'Sin cambios', 1.0, 'ok'],
        ];
        rows.forEach(([ad, val, fr, col], i) => {
          const y = 36 + i * 50;
          s += S.t(bx + 6, y + 18, ad, { c: 'b k' });
          s += S.kutu(xBar, y, barW, 24, { dolgu: 'bg', renk: 'line', r: 6 });
          s += S.kutu(xBar, y, barW * fr, 24, { dolgu: col + '-soft', renk: col, r: 6 });
          s += S.t(xBar + barW + 8, y + 17, val, { c: 'b k', renk: col });
        });
        s += S.rozet(cx, S.dar ? 284 : 256, S.dar ? 'C pulmonar estable · C de pared torácica −20%' : 'Distensibilidad pulmonar sin cambios · Distensibilidad de la pared torácica −20% · Diám. AP +2–3 cm', { dolgu: 'accent-soft', renk: 'accent', w: S.dar ? 330 : 515 });
      } else {
        if (!S.dar) {
          s += S.kutu(bx, 34, 248, 166, { dolgu: 'crit-soft', renk: 'crit', r: 12 });
          s += S.t(bx + 124, 64, 'Vía aérea difícil: ~1/250 (8×)', { a: 'middle', c: 'b k', renk: 'crit' });
          s += S.t(bx + 124, 96, ['• Edema de mucosa/laringe', '• Vascularización ↑ (sangrado)', '• Mamas grandes, cuello corto', '• Presión cricoidea errónea'], { a: 'middle', c: 'k', lh: 22 });
          s += S.kutu(bx + 272, 34, 248, 166, { dolgu: 'warn-soft', renk: 'warn', r: 12 });
          s += S.t(bx + 396, 64, 'Desaturación rápida', { a: 'middle', c: 'b k', renk: 'warn' });
          s += S.t(bx + 396, 102, ['Consumo de O₂ +20%', '+', 'Reserva de O₂ (CRF) ↓'], { a: 'middle', c: 'b k', lh: 24 });
          s += S.rozet(cx, 246, 'Preparación: preoxigenación ≥3 min · buena posición · equipo listo', { dolgu: 'ok-soft', renk: 'ok', w: 460 });
        } else {
          s += S.kutu(bx, 18, bw, 134, { dolgu: 'crit-soft', renk: 'crit', r: 12 });
          s += S.t(cx, 44, 'Vía aérea difícil: ~1/250 (8×)', { a: 'middle', c: 'b k', renk: 'crit' });
          s += S.t(cx, 72, ['Edema · sangrado mucoso', 'Mamas grandes · cuello corto', 'Presión cricoidea errónea'], { a: 'middle', c: 'k', lh: 22 });
          s += S.kutu(bx, 166, bw, 94, { dolgu: 'warn-soft', renk: 'warn', r: 12 });
          s += S.t(cx, 194, 'Desaturación rápida', { a: 'middle', c: 'b k', renk: 'warn' });
          s += S.t(cx, 224, 'Consumo de O₂ +20% + CRF ↓', { a: 'middle', c: 'k' });
          s += S.rozet(cx, 304, 'Preoxigenación ≥3 min · buena posición', { dolgu: 'ok-soft', renk: 'ok', w: 320 });
        }
      }
      return s;
    },
    metin: (p) => {
      if (p.s === 'vent') return REF('<b>Ventilación y gases.</b> La progesterona estimula el centro respiratorio del bulbo raquídeo: la V̇E aumenta un 50% (VT +40%, frecuencia respiratoria +10%), la PaCO₂ desciende típicamente a 4,3 kPa y el HCO₃⁻ a 20 mmol/L. [[K1 s. 407]]');
      if (p.s === 'frc') return REF('<b>Volúmenes pulmonares.</b> El diafragma es empujado hacia arriba pero su contracción no se restringe; la CRF disminuye un 20% en bipedestación y un 30% adicional en supino (principalmente por la caída del VR), mientras que la capacidad vital no cambia. [[K1 s. 407]]');
      return REF('<b>Riesgos de la anestesia general.</b> La frecuencia de vía aérea difícil en obstetricia es de aproximadamente 1/250 (8 veces la de la población general); por el mayor consumo de O₂ y la CRF reducida, la desaturación es muy rápida. [[K1 s. 407]]');
    },
  });

  /* 3) Kalp debisi profili ve fizyolojik anemi */
  VIZ.f82_kardiyo = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Gasto cardiaco y volumen sanguíneo en el embarazo y el parto',
    secenek: {
      id: 'm', ad: 'Indicador',
      liste: [{ d: 'co', ad: 'Gasto cardiaco (GC %)' }, { d: 'kan', ad: 'Volumen sanguíneo y anemia fisiológica' }],
    },
    x: { min: 0, max: 5, ad: 'Etapa (0: Antes · 3: 3.er trim. · 4: Parto · 5: Posparto temprano)', adimlar: [0, 1, 2, 3, 4, 5] },
    y: { min: 80, max: 195, ad: 'Respecto a la no gestante (%, esquemático)', adimlar: [100, 125, 150, 175] },
    yatay: () => [{ y: 100, ad: 'No gestante (100%)', renk: 'muted' }],
    egriler: [
      {
        renk: 'crit', w: 3, ad: 'Gasto cardiaco (GC)', adYer: 0.32,
        goster: (p) => p.m === 'co',
        f: (x) => {
          const pts = [100, 125, 140, 150, 165, 175];
          const i = Math.min(4, Math.floor(x)), u = x - i;
          return pts[i] + (pts[i + 1] - pts[i]) * u;
        },
      },
      {
        renk: 'basic', w: 3, ad: 'Plasma (+45%)', adYer: 0.45,
        goster: (p) => p.m === 'kan',
        f: (x) => 100 + 45 * Math.min(1, x / 3.2),
      },
      {
        renk: 'crit', w: 3, ad: 'Eritrocitos (+20–30%)', adYer: 0.52,
        goster: (p) => p.m === 'kan',
        f: (x) => 100 + 25 * Math.min(1, x / 3.2),
      },
    ],
    noktalar: (p) => (p.m === 'co'
      ? [{ x: 3, y: 150, renk: 'warn' }, { x: 5, y: 175, renk: 'crit' }]
      : [{ x: 3.2, y: 145, renk: 'basic' }]),
    ek: (S, p, X, Y) => (p.m === 'co'
      ? S.t(X(3), Y(158), 'Trim. 3 +50%', { a: 'middle', c: 'b k', renk: 'warn' }) + S.t(X(4.85), Y(184), 'PP +60–80%', { a: 'end', c: 'b k', renk: 'crit' })
      : S.t(X(3.5), Y(155), 'Anemia fisiológica (Hb ~120 g/L)', { a: 'middle', c: 'b k', renk: 'basic' })),
    okuma: (p) => REF(p.m === 'co'
      ? '<b>Gasto cardiaco (GC).</b> Empieza a aumentar en la semana 4 y alcanza un incremento del 50% en el 3.er trimestre (RVS −20%, FC +25%, VS +30%; contractilidad constante) y sube más en el parto; la autotransfusión posparto de 500 mL lo aumenta además un 60–80%. [[K1 s. 408]]'
      : '<b>Anemia fisiológica.</b> El volumen sanguíneo total aumenta alrededor del 40%; como el volumen plasmático (+45%, SRAA) aumenta mucho más que la masa eritrocitaria (+20–30%, EPO), la Hb baja del valor típico de 150 g/L a ~120 g/L y el Hto a ~0,35. [[K1 s. 408]]'),
  });

  /* 4) Aortokaval bası: supin uyanık, anestezi altında, yana eğim */
  VIZ.f82_aortokaval = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 350], hareket: true, sure: 6,
    baslik: 'Compresión aortocava en el embarazo y efecto de la posición',
    secenek: {
      id: 'dur', ad: 'Posición y estado',
      liste: [
        { d: 'uyanik', ad: 'Supino (despierta)' },
        { d: 'anes', ad: 'Supino (bajo anestesia)' },
        { d: 'yan', ad: 'Inclinación / lateral total' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 540, bx = cx - bw / 2;
      const basi = p.dur !== 'yan';
      const utX = basi ? cx : cx + (S.dar ? 100 : 130); /* sola yer değiştirme: kesit ayaktan bakılır (hastanın solu ekranın sağı) */
      let s = '';
      s += S.daire(utX, 92, S.dar ? 48 : 54, { dolgu: 'warn-soft', renk: 'warn', w: 2 });
      s += S.t(utX, 88, ['Útero grávido', '(≥ sem. 20)'], { a: 'middle', c: 'b k', lh: 16 });

      const vy = 176;
      s += S.kutu(cx - (S.dar ? 92 : 120), vy - 18, S.dar ? 78 : 96, 36, { dolgu: basi ? 'crit-soft' : 'basic-soft', renk: basi ? 'crit' : 'basic', yazi: 'VCI', yc: 'b' });
      s += S.kutu(cx + (S.dar ? 14 : 24), vy - 18, S.dar ? 78 : 96, 36, { dolgu: basi ? 'crit-soft' : 'ok-soft', renk: basi ? 'crit' : 'ok', yazi: 'Aorta', yc: 'b' });

      if (basi) {
        s += S.ok([[cx, 144], [cx - 34, 158]], { renk: 'crit', w: 2.2 });
        s += S.ok([[cx, 144], [cx + 34, 158]], { renk: 'crit', w: 2.2 });
      } else {
        s += S.akis([[cx - (S.dar ? 53 : 72), 214], [cx - (S.dar ? 53 : 72), 146]], t, { renk: 'basic', n: 3, hiz: 0.65, r: 4 });
        s += S.akis([[cx + (S.dar ? 53 : 72), 146], [cx + (S.dar ? 53 : 72), 214]], t, { renk: 'ok', n: 3, hiz: 0.65, r: 4 });
      }

      if (p.dur === 'uyanik') {
        s += S.rozet(cx, 240, S.dar ? 'Compensación parcial: simpático ↑ + colaterales' : 'Compensación: descarga simpática (RVS/FC ↑) + venas ácigos, paravertebrales y epidurales', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 344 : 535 });
        if (S.dar) s += S.t(cx, 286, 'Venas ácigos, paravertebrales y epidurales', { a: 'middle', c: 'k m' });
      } else if (p.dur === 'anes') {
        s += S.rozet(cx, 242, S.dar ? 'Sin respuesta simpática → ¡hipotensión grave!' : 'La anestesia suprime la respuesta simpática → riesgo de hipotensión grave / parada cardiaca', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 336 : 475 });
        s += S.t(cx, S.dar ? 286 : 276, 'El flujo sanguíneo placentario no autorregulado se deteriora con rapidez', { a: 'middle', c: 'b k', renk: 'crit' });
      } else {
        s += S.rozet(cx, 242, S.dar ? 'VCI y aorta libres · Retorno venoso normal' : 'Desaparece la compresión de los grandes vasos → se preservan el retorno venoso y la perfusión placentaria', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 330 : 485 });
        s += S.t(cx, S.dar ? 286 : 276, 'El alivio completo solo está garantizado en posición lateral completa', { a: 'middle', c: 'k m' });
      }
      return s;
    },
    metin: (p) => {
      if (p.dur === 'uyanik') return REF('<b>Supino (gestante despierta).</b> La compresión de la VCI reduce el retorno venoso y la de la aorta el flujo uteroplacentario; la mayoría de las gestantes despiertas lo compensan en parte con una mayor descarga simpática y colaterales de las venas ácigos, paravertebrales y epidurales. [[K1 s. 408]]');
      if (p.dur === 'anes') return REF('<b>Supino (anestesia general o bloqueo neuroaxial).</b> Desaparece la compensación simpática; pueden aparecer con rapidez hipotensión grave, parada cardiaca e intercambio gaseoso fetal insuficiente. [[K1 s. 408]]');
      return REF('<b>Inclinación lateral / posición lateral completa.</b> Una cuña o la inclinación de la mesa (también en la RCP) suele aliviar la compresión; el alivio completo solo está garantizado en posición lateral completa. [[K1 s. 408–409]]');
    },
  });

  /* 5) Gİ reflü ve hematolojik değişiklikler (4 adım) */
  VIZ.f82_gihem = (el) => SEKIL.adim(el, {
    vb: [640, 270], vbDar: [380, 320], hareket: false, oto: false,
    baslik: 'Cambios gastrointestinales y hematológicos en el embarazo',
    adimlar: [
      {
        ad: 'Reflujo y presión de barrera',
        metin: REF('La progesterona reduce el tono del EEI. El útero reduce el ángulo gastroesofágico y eleva la presión intragástrica en el 3.er trimestre, lo que aumenta el riesgo de reflujo. [[K1 s. 409]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          let s = '';
          s += S.kutu(cx - 145, 28, 290, 52, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Tono del EEI ↓ (progesterona)', 'El ángulo gastroesofágico se estrecha'], yc: 'b k', lh: 18 });
          s += S.ok([[cx, 152], [cx, 84]], { renk: 'crit', w: 2.5 });
          s += S.kutu(cx - 145, 154, 290, 56, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Presión intragástrica ↑ (3.er trimestre)', 'La presión de barrera cae de forma marcada'], yc: 'b k', lh: 18 });
          s += S.rozet(cx, 240, 'Después del 1.er trimestre ISR + antiácido sin partículas', { dolgu: 'accent-soft', renk: 'accent', w: S.dar ? 328 : 350 });
          return s;
        },
      },
      {
        ad: 'Vaciamiento gástrico y pH',
        metin: REF('El vaciamiento gástrico no se altera en el embarazo normal, pero se retrasa de forma notable durante el trabajo de parto y se enlentece con opioides; después de la semana 15 la gastrina placentaria aumenta el volumen gástrico y reduce el pH. [[K1 s. 409]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          let s = '';
          if (!S.dar) {
            s += S.kutu(40, 42, 260, 118, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Embarazo normal', 'Vaciado gástrico SIN CAMBIOS', '(pero con gastrina volumen ↑, pH ↓)'], yc: 'b k', lh: 20 });
            s += S.kutu(340, 42, 260, 118, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Parto + opioide', 'Vaciado gástrico RETRASADO', 'Aspiración ácida (Mendelson) ↑'], yc: 'b k', lh: 20 });
          } else {
            s += S.kutu(20, 26, 340, 88, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Embarazo normal: vaciamiento sin cambios', 'Sem. 15 gastrina placentaria → pH ↓'], yc: 'b k', lh: 20 });
            s += S.kutu(20, 132, 340, 88, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Parto + opioide: vaciamiento retrasado', 'Riesgo de síndrome de Mendelson ↑'], yc: 'b k', lh: 20 });
          }
          s += S.rozet(cx, S.dar ? 264 : 216, 'El contenido ácido agrava la lesión pulmonar en la aspiración', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 344 : 390 });
          return s;
        },
      },
      {
        ad: 'Leucocitos y plaquetas',
        metin: REF('Por el aumento de neutrófilos y monocitos, el recuento de leucocitos después de la semana 12 suele ser de 6000–16.000/mm³ (hasta 30.000/mm³ en el parto); las plaquetas disminuyen por la hemodilución y el acortamiento de su vida media (límite inferior a término 115×10⁹/L). [[K1 s. 409]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          let s = '';
          s += S.kutu(cx - (S.dar ? 164 : 220), 34, S.dar ? 328 : 440, 72, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Leucocitos ↑ (neutrófilos + monocitos)', 'Sem. 12: 6000–16.000 · Parto: ≤30.000/mm³'], yc: 'b k', lh: 20 });
          s += S.kutu(cx - (S.dar ? 164 : 220), 126, S.dar ? 328 : 440, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Plaquetas ↓ (hemodilución + vida corta)', 'Límite inferior normal a término: 115 × 10⁹/L'], yc: 'b k', lh: 20 });
          return s;
        },
      },
      {
        ad: 'Hipercoagulabilidad',
        metin: REF('Aumentan el fibrinógeno y los factores de coagulación VII, X y XII, mientras que la fibrinólisis disminuye; este equilibrio eleva de forma notable el riesgo de tromboembolia venosa. [[K1 s. 409]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          let s = '';
          s += S.kutu(cx - (S.dar ? 158 : 210), 34, S.dar ? 316 : 420, 62, { dolgu: 'crit-soft', renk: 'crit', yazi: 'Fibrinógeno ↑ · Factores VII, X, XII ↑', yc: 'b k' });
          s += S.kutu(cx - (S.dar ? 158 : 210), 114, S.dar ? 316 : 420, 56, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Fibrinólisis ↓', yc: 'b k' });
          s += S.rozet(cx, 214, 'Riesgo de enfermedad tromboembólica venosa (ETV) ↑', { dolgu: 'crit-soft', renk: 'crit', w: 300 });
          return s;
        },
      },
    ],
  });

  /* 6) Renal fizyoloji */
  VIZ.f82_renal = (el) => SEKIL.sahne(el, {
    vb: [640, 270], vbDar: [380, 330], hareket: true, sure: 5,
    baslik: 'Flujo sanguíneo renal, TFG y límites tubulares en el embarazo',
    secenek: { id: 'r', ad: 'Foco', liste: [{ d: 'gfr', ad: 'FSR / TFG (+50%) y orina' }, { d: 'anatomi', ad: 'Dilatación ureteral y ácido úrico' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      if (p.r === 'gfr') {
        s += S.kutu(bx, 20, bw, S.dar ? 64 : 56, { dolgu: 'ok-soft', renk: 'ok', yazi: S.dar ? ['FSR y TFG +50%', 'Creatinina y urea séricas ↓'] : 'FSR +50% · TFG +50% → Creatinina y urea séricas ↓', yc: 'b k', lh: 19 });
        s += S.akis([[cx, 82], [cx, 128]], t, { renk: 'ok', n: 3, hiz: 0.6, r: 4.5 });
        if (!S.dar) {
          s += S.kutu(bx, 134, 248, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Glucosuria', 'La reabsorción tubular no puede seguir el ritmo', 'Tira reactiva poco fiable'], yc: 'b k', lh: 19 });
          s += S.kutu(bx + 272, 134, 248, 96, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Umbral de proteinuria ↑', 'Normal: ≤300 mg/24 h', '(No gestante: ≤150 mg/24 h)'], yc: 'b k', lh: 19 });
        } else {
          s += S.kutu(bx, 132, bw, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Glucosuria: la reabsorción no puede seguir el ritmo', 'Tira reactiva poco fiable para detectar diabetes'], yc: 'b k', lh: 19 });
          s += S.kutu(bx, 222, bw, 76, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Proteinuria normal: ≤300 mg/24 h', '(No gestante: 150 mg · ↑ en la preeclampsia)'], yc: 'b k', lh: 19 });
        }
      } else {
        s += S.kutu(bx, 28, bw, 86, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Dilatación de los uréteres y de la pelvis renal', 'Compresión mecánica + progesterona → ITU / pielonefritis ↑'], yc: 'b k', lh: 20 });
        s += S.kutu(bx, 138, bw, 94, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Evolución del ácido úrico', 'Embarazo temprano: ↓ (TFG ↑) · 3.er trim.: ↑ (reabsorción ↑)', 'La hiperuricemia se asocia a la preeclampsia'], yc: 'b k', lh: 20 });
      }
      return s;
    },
    metin: (p) => REF(p.r === 'gfr'
      ? '<b>FSR y TFG (+50%).</b> Reflejan el aumento del gasto cardiaco y reducen los niveles séricos de creatinina y urea; como la reabsorción tubular no puede seguir el ritmo, pueden aparecer glucosuria y proteinuria de hasta 300 mg/24 h. [[K1 s. 409–410]]'
      : '<b>Dilatación ureteral y ácido úrico.</b> La compresión mecánica y la progesterona dilatan los uréteres y hacen más frecuentes la ITU y la pielonefritis; el ácido úrico desciende al comienzo del embarazo y sube en el 3.er trimestre. [[K1 s. 409]]'),
  });

  /* 7) SSS, epidural/BOS basıncı ve hepatik proteinler */
  VIZ.f82_cnshep = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 350],
    baslik: 'Presión epidural y del LCR, CAM y proteínas hepáticas en el embarazo',
    secenek: { id: 'k', ad: 'Sistema', liste: [{ d: 'epi', ad: 'Presión epidural y del LCR' }, { d: 'mac', ad: 'CAM, hígado y relaxina' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      if (p.k === 'epi') {
        const rows = [
          ['Epidural no gestante', '−1 cmH₂O', 0.08, 'muted'],
          ['Gestante (reposo)', '+1 cmH₂O', 0.14, 'basic'],
          ['Parto, 1.ª etapa', '+4–10 cmH₂O', 0.25, 'warn'],
          ['Parto, 2.ª etapa (pujo)', '+60 cmH₂O', 0.86, 'crit'],
          ['Presión LCR (2.ª etapa)', '≤70 cmH₂O', 1.0, 'accent'],
        ];
        const barW = S.dar ? 105 : 190, xBar = S.dar ? 185 : 275;
        rows.forEach(([ad, val, fr, col], i) => {
          const y = 26 + i * 46;
          s += S.t(bx + 4, y + 17, ad, { c: 'b k' });
          s += S.kutu(xBar, y, barW, 22, { dolgu: 'bg', renk: 'line', r: 5 });
          s += S.kutu(xBar, y, barW * fr, 22, { dolgu: col + '-soft', renk: col, r: 5 });
          s += S.t(xBar + barW + 6, y + 17, val, { c: 'b k', renk: col });
        });
        s += S.rozet(cx, S.dar ? 296 : 266, S.dar ? 'Ingurgitación venosa epidural → canulación venosa ↑' : 'Las venas epidurales ingurgitadas por la compresión de la VCI hacen más frecuente la canulación venosa involuntaria', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 340 : 495 });
      } else {
        const items = [
          ['CAM de volátiles: −30–40%', 'Se cree que intervienen la progesterona y las β-endorfinas placentarias', 'accent'],
          ['Albúmina: 35 → 25 g/L · FA ↑', 'Hemodilución; la FA es de origen hepático y placentario', 'basic'],
          ['Colinesterasa plasmática: −25%', 'Menor síntesis + hemodilución → se prolonga el efecto de la succinilcolina', 'crit'],
          ['Laxitud ligamentosa (relaxina)', 'Cuidar la posición lumbar y articular en anestesia general', 'warn'],
        ];
        items.forEach(([h, sub, col], i) => {
          const y = 18 + i * (S.dar ? 78 : 66);
          s += S.kutu(bx, y, bw, S.dar ? 68 : 56, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 19 });
        });
      }
      return s;
    },
    metin: (p) => REF(p.k === 'epi'
      ? '<b>Presión epidural y del LCR.</b> Las venas epidurales ingurgitadas por la compresión de la VCI elevan la presión de −1 a +1 cmH₂O, a +4–10 en el 1.er periodo del parto y a +60 cmH₂O con el pujo en el 2.º (la del LCR a 70 cmH₂O). [[K1 s. 410]]'
      : '<b>CAM, hígado y relaxina.</b> La CAM disminuye un 30–40%; la albúmina baja a ~25 g/L y la colinesterasa plasmática un 25% (se prolonga el efecto de la succinilcolina); la relaxina placentaria relaja los ligamentos. [[K1 s. 410]]'),
  });
})();
