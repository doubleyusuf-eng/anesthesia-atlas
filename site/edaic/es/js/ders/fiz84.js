/* Bölüm 84 · Pediatrik fizyoloji — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = window.REF || ((s) => s);

  /* 1) Hava yolu farkları ve yaşa göre ETT hesaplayıcı */
  VIZ.f84_havayolu = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 350],
    baslik: 'Vía aérea pediátrica y tamaño del TET',
    secenek: { id: 'm', ad: 'Vista', liste: [{ d: 'ett', ad: 'Tamaño del TET por edad' }, { d: 'anat', ad: 'Diferencias anatómicas' }] },
    param: [{ id: 'yas', ad: 'Edad del niño', min: 1, max: 10, adim: 1, deger: 4, birim: 'años' }],
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 540, bx = cx - bw / 2;
      let s = '';
      if (p.m === 'ett') {
        const kafsiz = (p.yas / 4 + 4).toFixed(2).replace('.', ',');
        const kafli = (p.yas / 4 + 3.5).toFixed(2).replace('.', ',');
        const r = 10 + p.yas * 1.4;
        if (!S.dar) {
          s += S.kutu(bx, 28, 256, 152, { dolgu: 'basic-soft', renk: 'basic', r: 12 });
          s += S.t(bx + 128, 56, 'TET sin balón: (edad/4) + 4', { a: 'middle', c: 'b k', renk: 'basic' });
          s += S.daire(bx + 128, 108, r, { dolgu: 'paper', renk: 'basic', w: 2.5 });
          s += S.t(bx + 128, 113, kafsiz + ' mm', { a: 'middle', c: 'b k' });
          s += S.t(bx + 128, 162, 'Ligera fuga de aire a presión positiva', { a: 'middle', c: 'k m' });

          s += S.kutu(bx + 284, 28, 256, 152, { dolgu: 'accent-soft', renk: 'accent', r: 12 });
          s += S.t(bx + 412, 56, 'TET con balón: (edad/4) + 3,5', { a: 'middle', c: 'b k', renk: 'accent' });
          s += S.daire(bx + 412, 108, r + 6, { dolgu: 'warn-soft', renk: 'warn', w: 1.5 });
          s += S.daire(bx + 412, 108, r - 3, { dolgu: 'paper', renk: 'accent', w: 2.5 });
          s += S.t(bx + 412, 113, kafli + ' mm', { a: 'middle', c: 'b k' });
          s += S.t(bx + 412, 162, 'Balón de baja presión · diámetro interno menor', { a: 'middle', c: 'k m' });
        } else {
          s += S.kutu(bx, 20, bw, 110, { dolgu: 'basic-soft', renk: 'basic', r: 12, yazi: ['TET sin balón: (edad/4) + 4', kafsiz + ' mm · ligera fuga de aire'], yc: 'b k', lh: 22 });
          s += S.kutu(bx, 146, bw, 110, { dolgu: 'accent-soft', renk: 'accent', r: 12, yazi: ['TET con balón: (edad/4) + 3,5', kafli + ' mm · balón de baja presión (R ↑)'], yc: 'b k', lh: 22 });
        }
        s += S.rozet(cx, S.dar ? 302 : 232, S.dar ? 'Edema cricoideo → R ∝ 1/r⁴ (aumenta rápido)' : 'Hagen–Poiseuille (R ∝ 1/r⁴): un pequeño edema en el anillo cricoideo multiplica la resistencia', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 336 : 485 });
      } else {
        const items = [
          ['Cabeza en posición neutra', 'Occipucio grande · cuello corto · lengua grande · epiglotis en U', 'basic'],
          ['Respiración nasal obligatoria', 'Primeros 4 meses críticos; riesgo de obstrucción por secreciones o SNG', 'warn'],
          ['Laringe C3 / C4 · Tráquea ~4 cm', 'Ángulo bronquial derecho/izquierdo similar · fijar el TET al maxilar', 'accent'],
          ['Mínimo calibre: anillo cricoideo', 'Epitelio pseudoestratificado laxo → propenso al edema', 'crit'],
        ];
        items.forEach(([h, sub, col], i) => {
          const y = 16 + i * (S.dar ? 80 : 66);
          s += S.kutu(bx, y, bw, S.dar ? 70 : 56, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 19 });
        });
      }
      return s;
    },
    metin: (p) => {
      const kafsiz = (p.yas / 4 + 4).toFixed(2).replace('.', ',');
      const kafli = (p.yas / 4 + 3.5).toFixed(2).replace('.', ',');
      return REF(p.m === 'ett'
        ? `<b>TET según la edad (${p.yas} años).</b> TET sin balón = (edad/4) + 4 = ${kafsiz} mm; TET moderno con balón de baja presión y alto volumen = (edad/4) + 3,5 = ${kafli} mm (medio número menor, mayor resistencia). [[K1 s. 418–419]]`
        : '<b>Diferencias anatómicas.</b> Occipucio grande (posición neutra), respiración nasal obligatoria (<4 meses), epiglotis en U, laringe C3/C4, tráquea que puede medir apenas 4 cm y zona más estrecha en el anillo cricoideo. [[K1 s. 418]]');
    },
  });

  /* 2) Solunum rezervi: yenidoğan vs erişkin */
  VIZ.f84_solunum = (el) => SEKIL.sahne(el, {
    vb: [640, 280], vbDar: [380, 340],
    baslik: 'Comparación de la fisiología respiratoria del recién nacido y del adulto',
    secenek: { id: 'm', ad: 'Foco', liste: [{ d: 'o2', ad: 'Consumo de O₂ y ventilación' }, { d: 'frc', ad: 'CRF, CC y fatiga' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      if (p.m === 'o2') {
        const barW = S.dar ? 130 : 210, xBar = S.dar ? 170 : 270;
        const rows = [
          ['Consumo de O₂ del RN', '6 mL/kg/min', 1.0, 'crit'],
          ['Consumo de O₂ en adultos', '3 mL/kg/min', 0.5, 'basic'],
          ['Volumen corriente (ambos)', '6–8 mL/kg', 0.65, 'ok'],
        ];
        rows.forEach(([ad, val, fr, col], i) => {
          const y = 32 + i * 58;
          s += S.t(bx + 4, y + 17, S.dar ? ad.replace('Consumo de O₂', 'V̇O₂') : ad, { c: 'b k' });
          s += S.kutu(xBar, y, barW, 24, { dolgu: 'bg', renk: 'line', r: 6 });
          s += S.kutu(xBar, y, barW * fr, 24, { dolgu: col + '-soft', renk: col, r: 6 });
          s += S.t(xBar + barW + 8, y + 17, val, { c: 'b k', renk: col });
        });
        s += S.rozet(cx, S.dar ? 256 : 236, S.dar ? 'Mayor V̇A → aumento de la FR' : 'El volumen corriente es similar; la mayor necesidad de V̇A se cubre aumentando la frecuencia respiratoria', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 320 : 475 });
      } else {
        const items = [
          ['Costillas blandas y horizontales', 'Distensibilidad torácica ↑ · Sin asa de cubo → retracción intercostal', 'warn'],
          ['CRF baja y efecto de la AG', 'La aducción de cuerdas vocales y el tono inspiratorio se pierden con la AG', 'crit'],
          ['CC > CRF (recién nacido)', 'Cierre de vías aéreas pequeñas → desajuste V̇/Q̇ marcado', 'accent'],
          ['Escasez de fibras tipo I', 'Diafragma e intercostales se fatigan con rapidez ante una carga alta', 'basic'],
        ];
        items.forEach(([h, sub, col], i) => {
          const y = 16 + i * (S.dar ? 78 : 64);
          s += S.kutu(bx, y, bw, S.dar ? 68 : 54, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 19 });
        });
      }
      return s;
    },
    metin: (p) => REF(p.m === 'o2'
      ? '<b>Consumo de O₂ y ventilación.</b> El consumo de O₂ del recién nacido es el doble que el del adulto (6 vs 3 mL/kg/min); como el VT es similar (6–8 mL/kg), el aumento de V̇A se logra aumentando la frecuencia respiratoria. [[K1 s. 419]]'
      : '<b>CRF, CC y fatiga.</b> Las costillas blandas reducen la CRF, CC > CRF genera un desajuste V̇/Q̇ y la escasez de fibras de tipo I fatiga rápidamente los músculos respiratorios; bajo AG la desaturación es muy rápida. [[K1 s. 419]]'),
  });

  /* 3) Kardiyovasküler: yaşla KH ve SKB eğrisi */
  VIZ.f84_kardiyo = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Frecuencia cardíaca y presión arterial sistólica típicas según la edad',
    x: { min: 0, max: 18, ad: 'Edad (años)', adimlar: [0, 1, 5, 10, 15, 18] },
    y: { min: 40, max: 140, ad: 'FC (lpm) · PAS (mmHg)', adimlar: [60, 80, 100, 120, 140] },
    yatay: () => [{ y: 60, ad: 'Recién nacido <60 lpm = RCP', renk: 'crit' }],
    egriler: [
      {
        renk: 'accent', w: 3, ad: 'FC (120→75)', adYer: 0.42,
        f: (x) => 75 + 45 * Math.exp(-x / 6.5),
      },
      {
        renk: 'basic', w: 3, ad: 'PA sistólica (70→120)', adYer: 0.68,
        f: (x) => 120 - 50 * Math.exp(-x / 6.5),
      },
    ],
    noktalar: () => [
      { x: 0, y: 120, renk: 'accent' },
      { x: 0, y: 70, renk: 'basic' },
    ],
    ek: (S, p, X, Y) => S.rozet(X(11.5), Y(130), S.dar ? 'Índice cardíaco +30–60% · VS fijo' : 'Índice cardíaco +30–60% en el recién nacido · VS fijo (GC dependiente de la FC)', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 255 : 375 }),
    okuma: () => REF('<b>FC y PAS según la edad.</b> La frecuencia cardíaca típica baja de 120 lpm en el recién nacido a 75 lpm en el adulto, mientras que la presión sistólica sube de 70 mmHg a 120 mmHg; por el VS fijo, en el recién nacido una FC <60 lpm es indicación de RCP y, en la bradicardia hipóxica, el primer tratamiento es O₂ + ventilación. [[K1 s. 419–420]]'),
  });

  /* 4) SSS, böbrek, hematoloji ve karaciğer (4 adım) */
  VIZ.f84_organlar = (el) => SEKIL.adim(el, {
    vb: [640, 270], vbDar: [380, 320], hareket: false, oto: false,
    baslik: 'Maduración del SNC, riñón, sangre e hígado en niños',
    adimlar: [
      {
        ad: 'SNC y médula espinal',
        metin: REF('La fontanela anterior y las suturas compensan en parte la HTIC; la BHE inmadura aumenta la sensibilidad a opioides y barbitúricos; la médula termina en L3 (recién nacido) → L2/3 (1 año) → L1/2 (~8 años). [[K1 s. 420]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 24, bw, 62, { dolgu: 'basic-soft', renk: 'basic', yazi: S.dar ? ['Fontanela anterior + suturas (compensación de la HTIC)', 'BHE inmadura: paso de opioides/barbitúricos ↑'] : ['Fontanela anterior + separación de suturas (compensación de la HTIC)', 'BHE inmadura → paso de bilirrubina, opioides, barbitúricos ↑'], yc: 'b k', lh: 19 });
          s += S.kutu(bx, 108, bw, 66, { dolgu: 'accent-soft', renk: 'accent', yazi: S.dar ? ['Médula: L3 → L2/3 (1 a) → L1/2 (8 a)', 'Penetración de AL ↑ · hipotensión infrecuente'] : ['Fin de la médula: L3 (RN) → L2/3 (1 año) → L1/2 (~8 años)', 'Mielinización incompleta: penetración de AL ↑ · hipotensión infrecuente con el bloqueo'], yc: 'b k', lh: 19 });
          return s;
        },
      },
      {
        ad: 'Riñón (2 años)',
        metin: REF('La función renal alcanza el nivel adulto a los 2 años; la TFG del lactante es la mitad de la del adulto (65 vs 120 mL/min), la capacidad de concentrar la orina es limitada en la primera semana y el pretérmino no puede eliminar la carga de Na⁺. [[K1 s. 420]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 24, bw, 62, { dolgu: 'warn-soft', renk: 'warn', yazi: S.dar ? ['TFG del lactante ~65 vs 120 (1,73 m²)', 'Función renal adulta ~2 años'] : ['TFG del lactante ~65 vs adulto 120 mL/min (1,73 m²)', 'Función renal adulta a los ~2 años'], yc: 'b k', lh: 19 });
          s += S.kutu(bx, 108, bw, 72, { dolgu: 'crit-soft', renk: 'crit', yazi: S.dar ? ['Primera semana: poca capacidad de concentrar la orina', 'El pretérmino no elimina una carga alta de Na⁺'] : ['Primera semana: poca capacidad de concentrar la orina → menor ahorro de agua', 'Con exceso de cristaloides, el pretérmino no puede aumentar la excreción de Na⁺'], yc: 'b k', lh: 19 });
          return s;
        },
      },
      {
        ad: 'Hematología',
        metin: REF('Hb ~180 g/L al nacer (+10–20 por hemoconcentración) → 100 g/L al 3.er mes; volemia 90 → 80 → 70 mL/kg; se administra vitamina K profiláctica (F II, VII, IX, X). [[K1 s. 420]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 20, bw, 62, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Hb: ~180 g/L (+10–20) → 100 g/L al 3.er mes → pubertad', 'Volemia: 90 (RN) → 80 (6 meses) → 70 mL/kg (1 año)'], yc: 'b k', lh: 19 });
          s += S.kutu(bx, 104, bw, 70, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Déficit de vitamina K (poco paso placentario, baja en leche materna)', 'Factores II, VII, IX, X ↓ → vitamina K profiláctica'], yc: 'b k', lh: 19 });
          return s;
        },
      },
      {
        ad: 'Hígado',
        metin: REF('La actividad insuficiente de la glucuronosiltransferasa aumenta la bilirrubina no conjugada y crea riesgo de kernicterus; se prolonga el efecto de los fármacos de fase 1–2 (barbitúricos, opioides). [[K1 s. 420]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 24, bw, 66, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Glucuronosiltransferasa baja → bilirrubina no conjugada ↑', 'Paso por la BHE inmadura → riesgo de kernicterus'], yc: 'b k', lh: 19 });
          s += S.kutu(bx, 112, bw, 64, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Metabolismo lento en fases 1 y 2 → efecto prolongado de barbitúricos y opioides', '(El libro indica función adulta a los 3 meses; véase la Nota del Atlas)'], yc: 'b k', lh: 19 });
          return s;
        },
      },
    ],
  });

  /* 5) Sıvı bölmeleri (TBW/ECF) ve metabolizma/ısı */
  VIZ.f84_metab = (el) => SEKIL.sahne(el, {
    vb: [640, 280], vbDar: [380, 340],
    baslik: 'Compartimentos de líquidos, TMB y termorregulación según la edad',
    secenek: { id: 'm', ad: 'Foco', liste: [{ d: 'sivi', ad: 'Compartimentos de líquidos (ACT y LEC)' }, { d: 'isi', ad: 'TMB y termorregulación' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      if (p.m === 'sivi') {
        const barW = S.dar ? 130 : 210, xBar = S.dar ? 170 : 265;
        const rows = [
          ['ACT pretérmino', '85%', 0.85, 'accent'],
          ['ACT del RN a término', '75%', 0.75, 'basic'],
          ['ACT adulto', '60%', 0.60, 'muted'],
          ['LEC recién nacido / adulto', '40% / 20%', 0.40, 'warn'],
        ];
        rows.forEach(([ad, val, fr, col], i) => {
          const y = 24 + i * 50;
          s += S.t(bx + 4, y + 17, S.dar ? ad.replace('RN a término', 'RN a término').replace('Recién nacido / Adulto', 'RN / Adulto') : ad, { c: 'b k' });
          s += S.kutu(xBar, y, barW, 22, { dolgu: 'bg', renk: 'line', r: 5 });
          s += S.kutu(xBar, y, barW * fr, 22, { dolgu: col + '-soft', renk: col, r: 5 });
          s += S.t(xBar + barW + 8, y + 17, val, { c: 'b k', renk: col });
        });
        s += S.rozet(cx, S.dar ? 268 : 244, S.dar ? 'Deshidratación rápida en ayunas (evaporación + V̇E)' : 'Deshidratación rápida en ayunas: elevada superficie/peso, elevada V̇E, baja concentración urinaria', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 336 : 515 });
      } else {
        const items = [
          ['TMB: 50 vs 25 kcal/kg/día', 'Intercambio gaseoso ≤25% de la TMB · Riesgo de hipoglucemia (glucosa IV)', 'warn'],
          ['Termogénesis sin temblor', 'Oxidación desacoplada en grasa parda → consumo de O₂ ↑', 'accent'],
          ['Principal pérdida de calor bajo AG: radiación', 'Hipotermia → acidosis, depresión respiratoria, GC ↓ (quirófano caliente)', 'crit'],
        ];
        items.forEach(([h, sub, col], i) => {
          const y = 24 + i * (S.dar ? 94 : 78);
          s += S.kutu(bx, y, bw, S.dar ? 80 : 66, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 20 });
        });
      }
      return s;
    },
    metin: (p) => REF(p.m === 'sivi'
      ? '<b>Compartimentos de líquidos.</b> El agua corporal total llega al 85% en el pretérmino y al 75% en el recién nacido a término (adulto, 60%), y el LEC al 40% en el recién nacido (adulto, 20%); la deshidratación en ayunas es muy rápida. [[K1 s. 421]]'
      : '<b>TMB y termorregulación.</b> La TMB neonatal es el doble que la del adulto (50 vs 25 kcal/kg/día); la termogénesis sin temblor en la grasa parda aumenta el consumo de O₂ y bajo AG la principal pérdida de calor es la radiación. [[K1 s. 420–421]]'),
  });

  /* 6) Yaşa göre volatil MAC seyri */
  VIZ.f84_pk = (el) => SEKIL.grafik(el, {
    vb: [640, 300], vbDar: [380, 320],
    baslik: 'CAM de los anestésicos volátiles según la edad',
    x: { min: 0, max: 16, ad: 'Edad (años · 0: nacimiento, 0,5: lactante, 15: adolescente)', adimlar: [0, 1, 4, 8, 12, 16] },
    y: { min: 80, max: 165, ad: '% de la CAM del adulto', adimlar: [100, 125, 150] },
    yatay: () => [{ y: 100, ad: 'CAM adulto (100%)', renk: 'muted' }],
    egriler: [
      {
        renk: 'accent', w: 3, ad: 'CAM volátiles', adYer: 0.55,
        f: (x) => (x < 0.5 ? 100 + 100 * x : 100 + 50 * Math.exp(-(x - 0.5) / 5.5)),
      },
    ],
    noktalar: () => [{ x: 0, y: 100, renk: 'basic' }, { x: 0.5, y: 150, renk: 'warn' }],
    ek: (S, p, X, Y) => S.t(X(1.3), Y(155), 'Lactante +50%', { c: 'b k', renk: 'warn' }) + S.rozet(X(S.dar ? 8.8 : 10.2), Y(136), S.dar ? 'CRF pequeña + V̇A alta → inducción rápida con gases' : 'CRF pequeña + FSC y V̇A altos → inducción y despertar rápidos con gases', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 240 : 385 }),
    okuma: () => REF('<b>Evolución de la CAM de los volátiles.</b> La CAM es igual a la del adulto al nacer, aumenta un 50% en la lactancia y desciende gradualmente hasta el nivel adulto en la pubertad; la CRF pequeña, el elevado FSC y la elevada V̇A aceleran la inducción con gases. [[K1 s. 421]]'),
  });
})();
