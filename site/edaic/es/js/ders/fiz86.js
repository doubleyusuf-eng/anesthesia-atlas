/* Bölüm 86 · Obezite fizyolojisi — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = window.REF || ((s) => s);

  /* 1) Etkileşimli VKİ ve DSÖ sınıfı hesaplayıcısı */
  VIZ.f86_bmi = (el) => SEKIL.sahne(el, {
    vb: [640, 260], vbDar: [380, 320],
    baslik: 'Calculadora interactiva del IMC según la OMS',
    param: [
      { id: 'kg', ad: 'Peso', min: 45, max: 165, adim: 1, deger: 100, birim: 'kg' },
      { id: 'cm', ad: 'Talla', min: 150, max: 200, adim: 1, deger: 170, birim: 'cm' },
    ],
    ciz: (S, t, p) => {
      const bmi = p.kg / Math.pow(p.cm / 100, 2);
      const bStr = bmi.toFixed(1).replace('.', ',');
      let sinif = 'Peso saludable', col = 'ok';
      if (bmi < 18.5) { sinif = 'Bajo peso (<18,5)'; col = 'basic'; }
      else if (bmi < 25) { sinif = 'Peso saludable (18,5–24,9)'; col = 'ok'; }
      else if (bmi < 30) { sinif = 'Sobrepeso (25,0–29,9)'; col = 'warn'; }
      else if (bmi < 35) { sinif = 'Obesidad clase I (30,0–34,9)'; col = 'warn'; }
      else if (bmi < 40) { sinif = 'Obesidad clase II (35,0–39,9)'; col = 'crit'; }
      else { sinif = 'Obesidad clase III (>40,0)'; col = 'crit'; }

      const cx = S.w / 2, bw = S.dar ? 340 : 540, bx = cx - bw / 2;
      let s = '';
      s += S.kutu(bx, 18, bw, 76, { dolgu: col + '-soft', renk: col, r: 12, yazi: [`IMC = ${bStr} kg/m²`, sinif], yc: 'b', lh: 24 });

      const yBar = 122, minB = 15, maxB = 50;
      const segs = [
        [15, 18.5, 'basic-soft', 'basic'],
        [18.5, 25, 'ok-soft', 'ok'],
        [25, 30, 'warn-soft', 'warn'],
        [30, 35, 'warn-soft', 'warn'],
        [35, 40, 'crit-soft', 'crit'],
        [40, 50, 'crit-soft', 'crit'],
      ];
      segs.forEach(([a, b, d, r]) => {
        const x1 = bx + ((a - minB) / (maxB - minB)) * bw;
        const x2 = bx + ((b - minB) / (maxB - minB)) * bw;
        s += S.kutu(x1, yBar, x2 - x1, 24, { dolgu: d, renk: r, r: 3 });
      });
      const px = bx + (S.clamp(bmi, minB, maxB) - minB) / (maxB - minB) * bw;
      s += S.cizgi([[px, yBar - 8], [px, yBar + 32]], { renk: 'ink', w: 3 });
      [18.5, 25, 30, 35, 40].forEach((v) => {
        const vx = bx + ((v - minB) / (maxB - minB)) * bw;
        s += S.t(vx, yBar + 46, String(v).replace('.', ','), { a: 'middle', c: 'k m' });
      });
      s += S.rozet(cx, S.dar ? 236 : 216, S.dar ? 'Inmunidad innata → TNF-α e IL-6 ↑' : 'Obesidad → estimulación de la inmunidad innata → TNF-α e IL-6 (inflamación de bajo grado)', { dolgu: 'accent-soft', renk: 'accent', w: S.dar ? 310 : 515 });
      return s;
    },
    metin: (p) => {
      const bmi = p.kg / Math.pow(p.cm / 100, 2);
      const bStr = bmi.toFixed(1).replace('.', ',');
      const sinif = bmi < 18.5 ? 'Bajo peso' : bmi < 25 ? 'Peso saludable' : bmi < 30 ? 'Sobrepeso' : bmi < 35 ? 'Obesidad clase I' : bmi < 40 ? 'Obesidad clase II' : 'Obesidad clase III';
      return REF(`<b>IMC ${bStr} kg/m² · ${sinif}.</b> Modifique el peso (${p.kg} kg) y la talla (${p.cm} cm) para examinar las clases de obesidad de la OMS. [[K1 s. 427]]`);
    },
  });

  /* 2) Solunum, sol kalp ve sağ kalp / VTE */
  VIZ.f86_solkvs = (el) => SEKIL.sahne(el, {
    vb: [640, 270], vbDar: [380, 340], hareket: true, sure: 6,
    baslik: 'Cambios respiratorios y cardiovasculares en la obesidad',
    secenek: {
      id: 's', ad: 'Sistema',
      liste: [
        { d: 'sol', ad: 'Respiración y desaturación' },
        { d: 'solk', ad: 'Corazón izquierdo y coronarias' },
        { d: 'sagk', ad: 'Corazón derecho y ETV' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      const rows = p.s === 'sol'
        ? [
            ['CRF ↓ + distensib. torácica ↓', S.dar ? 'CC > CRF → atelectasia · V̇/Q̇ ↓' : 'CC > CRF → atelectasia y desajuste V̇/Q̇ · trabajo respiratorio ↑', 'crit'],
            ['Consumo de O₂ ↑ + producción de CO₂ ↑', S.dar ? 'Desaturación rápida → preoxigenar con OAF' : 'Desaturación rápida en la inducción → preoxigenación (OAF)', 'warn'],
            ['AOS y riesgo de asma 2×', S.dar ? 'Almohada que eleve la cabeza: crítica' : 'Colapso de la vía aérea superior y laringoscopia difícil → almohada que eleve la cabeza', 'basic'],
          ]
        : p.s === 'solk'
          ? [
              ['Volemia ↑ · volumen sistólico ↑ → GC ↑', 'Adaptación al aumento de masa tisular y de demanda metabólica', 'basic'],
              ['HTA sistémica + VS ↑ → hipertrofia del VI', 'El trabajo del ventrículo izquierdo aumenta notablemente', 'crit'],
              ['Cardiopatía isquémica (HTA, DM, dislipemia)', S.dar ? 'La inactividad enmascara los síntomas' : 'Los síntomas de una estenosis coronaria significativa pueden quedar enmascarados por la inactividad', 'warn'],
            ]
          : [
              ['Hipoxemia/hipercapnia (AOS, V̇/Q̇) → VPH', 'Resistencia vascular pulmonar y presión arterial pulmonar ↑', 'warn'],
              ['Hipertensión pulmonar → cor pulmonale', 'Trabajo del VD ↑ → hipertrofia e insuficiencia del VD', 'crit'],
              ['Riesgo de enfermedad tromboembólica venosa (ETV) ↑', S.dar ? 'Compresión intermitente de pantorrillas intra y postop.' : 'Compresión intermitente de las pantorrillas durante y después de la cirugía hasta que el paciente se movilice', 'ok'],
            ];
      let s = '';
      rows.forEach(([h, sub, col], i) => {
        const y = 20 + i * (S.dar ? 96 : 76);
        s += S.kutu(bx, y, bw, S.dar ? 82 : 64, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 20 });
      });
      return s;
    },
    metin: (p) => {
      if (p.s === 'sol') return REF('<b>Respiración y desaturación rápida.</b> El mayor consumo de O₂ y la CRF reducida (CC > CRF) se combinan y provocan desaturación rápida en la inducción; en la preoxigenación destaca el oxígeno nasal de alto flujo (OAF). [[K1 s. 427]]');
      if (p.s === 'solk') return REF('<b>Corazón izquierdo y coronarias.</b> Con un VS aumentado el GC se eleva, con la hipertensión sistémica se desarrolla HVI y la inactividad física puede enmascarar una estenosis coronaria significativa. [[K1 s. 427–428]]');
      return REF('<b>Corazón derecho y ETV.</b> La VPH puede progresar a hipertensión pulmonar y cor pulmonale; por el mayor riesgo de ETV se necesita compresión intermitente de las pantorrillas hasta que el paciente se movilice. [[K1 s. 428]]');
    },
  });

  /* 3) Leptin döngüsü, direnci ve pratik zorluklar */
  VIZ.f86_leptin = (el) => SEKIL.sahne(el, {
    vb: [640, 250], vbDar: [380, 310],
    baslik: 'Bucle de retroalimentación negativa de la leptina y resistencia a la leptina en la obesidad',
    secenek: { id: 'm', ad: 'Estado', liste: [{ d: 'norm', ad: 'Ciclo normal de la leptina' }, { d: 'obez', ad: 'Resistencia a la leptina en la obesidad' }, { d: 'pratik', ad: 'Práctica y monitorización' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
      if (p.m === 'norm') {
        return S.kutu(bx, 22, bw, 56, { dolgu: 'basic-soft', renk: 'basic', yazi: 'Células grasas (adipocitos) → secreción de leptina ↑', yc: 'b k' })
          + S.ok([[cx, 80], [cx, 114]], { renk: 'ok', w: 2.2 })
          + S.kutu(bx, 118, bw, S.dar ? 66 : 58, { dolgu: 'ok-soft', renk: 'ok', yazi: S.dar ? ['Hipotálamo: suprime el hambre (saciedad)', 'Reservas grasas en equilibrio'] : 'Hipotálamo: suprime el hambre (saciedad) → depósitos de grasa en equilibrio', yc: 'b k', lh: 19 })
          + S.rozet(cx, S.dar ? 236 : 214, S.dar ? 'Supresores: leptina, CCK · Estimulante: grelina' : 'Supresores del apetito: leptina, CCK · Estimulante del apetito: grelina (intestino)', { dolgu: 'accent-soft', renk: 'accent', w: S.dar ? 320 : 440 });
      }
      if (p.m === 'obez') {
        return S.kutu(bx, 22, bw, 56, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Mayor masa grasa → leptina paradójicamente ALTA', yc: 'b k' })
          + S.ok([[cx, 80], [cx, 114]], { renk: 'crit', w: 2.2, kesik: true })
          + S.kutu(bx, 118, bw, 62, { dolgu: 'crit-soft', renk: 'crit', yazi: ['El hipotálamo es RESISTENTE a la leptina circulante', 'No aparece saciedad → continúa la ingesta excesiva de energía'], yc: 'b k', lh: 19 });
      }
      return S.kutu(bx, 20, bw, 64, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Difíciles: acceso vascular, anestesia regional, acceso quirúrgico y ajuste del torniquete', 'PANI en el brazo poco fiable → manguito en antebrazo/pantorrilla o línea arterial'], yc: 'b k', lh: 19 })
        + S.kutu(bx, 106, bw, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Más personal para posicionar y trasladar', 'Almohada de intubación · colchón de aire · mesa/cama bariátrica'], yc: 'b k', lh: 19 });
    },
    metin: (p) => {
      if (p.m === 'norm') return REF('<b>Ciclo normal de la leptina.</b> A medida que aumentan los adipocitos, la leptina secretada suprime el hambre en el hipotálamo y mantiene en equilibrio los depósitos de grasa. [[K1 s. 428]]');
      if (p.m === 'obez') return REF('<b>Resistencia a la leptina en la obesidad.</b> La leptina circulante está paradójicamente elevada, pero como el hipotálamo desarrolla resistencia a la leptina, no puede generar sensación de saciedad. [[K1 s. 428]]');
      return REF('<b>Práctica y monitorización.</b> Si el manguito del brazo no es fiable, se usa un manguito en el antebrazo o la pantorrilla o una línea arterial invasiva; para posicionar y trasladar se necesitan más personal y equipamiento bariátrico. [[K1 s. 428]]');
    },
  });

  /* 4) Farmakokinetik (4 adım) */
  VIZ.f86_pk = (el) => SEKIL.adim(el, {
    vb: [640, 240], vbDar: [380, 290], hareket: false, oto: false,
    baslik: 'Absorción, distribución, metabolismo y volátiles en la obesidad',
    adimlar: [
      {
        ad: 'Absorción',
        metin: REF('El vaciamiento gástrico puede acelerarse o enlentecerse; por la mala perfusión, la absorción subcutánea disminuye; la administración IM con agujas cortas puede fracasar y el acceso IV se complica. [[K1 s. 428]]'),
        ciz: (S) => {
          if (S.dar) {
            const items = [
              ['Oral · Estómago', 'Vaciamiento gástrico ↑ o ↓', 'warn'],
              ['Subcutánea (SC)', 'Mala perfusión → absorción ↓', 'basic'],
              ['Intramuscular (IM)', 'Puede fallar con aguja corta', 'crit'],
              ['Intravenosa (IV)', 'Acceso vascular difícil', 'accent'],
            ];
            return items.map(([bas, alt, col], i) => {
              const y = 16 + i * 66;
              return S.kutu(20, y, 340, 56, { dolgu: col + '-soft', renk: col, r: 10, yazi: [bas, alt], yc: 'b k', lh: 19 });
            }).join('');
          }
          return S.kutu(28, 22, 282, 88, { dolgu: 'warn-soft', renk: 'warn', r: 10, yazi: ['Oral · Estómago', 'Vaciamiento gástrico ↑ o ↓'], yc: 'b k', lh: 22 })
            + S.kutu(330, 22, 282, 88, { dolgu: 'basic-soft', renk: 'basic', r: 10, yazi: ['Subcutánea (SC)', 'Mala perfusión → absorción ↓'], yc: 'b k', lh: 22 })
            + S.kutu(28, 128, 282, 88, { dolgu: 'crit-soft', renk: 'crit', r: 10, yazi: ['Intramuscular (IM)', 'Puede fallar con aguja corta'], yc: 'b k', lh: 22 })
            + S.kutu(330, 128, 282, 88, { dolgu: 'accent-soft', renk: 'accent', r: 10, yazi: ['Intravenosa (IV)', 'Acceso vascular difícil'], yc: 'b k', lh: 22 });
        },
      },
      {
        ad: 'Distribución y dosis',
        metin: REF('En los bolos lipófilos (midazolam, fentanilo, propofol, tiopental) se usa PCI/MCM, en los no despolarizantes hidrófilos MCM; la succinilcolina se dosifica con PCT y la farmacocinética del remifentanilo es similar. [[K1 s. 428–429]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
          return S.kutu(bx, 20, bw, 64, { dolgu: 'basic-soft', renk: 'basic', yazi: S.dar ? ['Bolo lipófilo → PCI o MCM', '(propofol, fentanilo, midazolam)'] : ['Bolo lipófilo (propofol, fentanilo, midazolam, tiopental)', 'Vd ↑ → PCI o MCM en lugar de PCT'], yc: 'b k', lh: 19 })
            + S.kutu(bx, 102, bw, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: S.dar ? ['No despolarizante (hidrófilo) → MCM', 'Succinilcolina: PCT · remifentanilo similar'] : ['No despolarizante hidrófilo → MCM', 'Excepción: succinilcolina PCT · farmacocinética del remifentanilo similar'], yc: 'b k', lh: 19 });
        },
      },
      {
        ad: 'Metabolismo y eliminación',
        metin: REF('La infiltración grasa del hígado puede aumentar o disminuir el aclaramiento hepático; las comorbilidades como la nefropatía diabética/hipertensiva afectan a la eliminación renal. [[K1 s. 429]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          return S.kutu(bx, 24, bw, 60, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Infiltración grasa hepática → aclaramiento hepático ↑ o ↓', yc: 'b k' })
            + S.kutu(bx, 104, bw, 60, { dolgu: 'crit-soft', renk: 'crit', yazi: 'Nefropatía diabética / hipertensiva → eliminación renal posiblemente alterada', yc: 'b k' });
        },
      },
      {
        ad: 'Volátiles',
        metin: REF('El tiempo de recuperación con anestésicos volátiles es similar en pacientes obesos y no obesos; el desflurano, el menos lipófilo, solo tiene una pequeña ventaja frente al isoflurano, el más lipófilo. [[K1 s. 429]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          return S.kutu(bx, 34, bw, 88, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Tiempo de recuperación similar en obesos y no obesos', 'Desflurano (el menos lipófilo) frente a isoflurano: solo una pequeña ventaja'], yc: 'b k', lh: 22 });
        },
      },
    ],
  });

  /* 5) TCI modelleri: James LBM formülünün yüksek VKİ'de paradoksal düşüşü */
  VIZ.f86_tci = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Comportamiento de la fórmula de MCM de James con un IMC alto en los modelos TCI de Schnider y Minto',
    secenek: { id: 'c', ad: 'Sexo (MCM de James)', liste: [{ d: 'e', ad: 'Varón (umbral IMC 42)' }, { d: 'k', ad: 'Mujer (umbral IMC 37)' }] },
    x: { min: 20, max: 56, ad: 'IMC (kg/m²)', adimlar: [20, 30, 37, 42, 50, 56] },
    y: { min: 30, max: 85, ad: 'MCM calculada (kg)', adimlar: [30, 45, 60, 75] },
    dikey: (p) => [p.c === 'e' ? { x: 42, ad: 'IMC 42 (V)', renk: 'crit' } : { x: 37, ad: 'IMC 37 (M)', renk: 'crit' }],
    egriler: [
      {
        renk: 'accent', w: 3, ad: 'MCM de James (varón, 175 cm)', adYer: 0.34,
        goster: (p) => p.c === 'e',
        f: (bmi) => { const h = 1.75, w = bmi * h * h; return 1.1 * w - 128 * Math.pow(w / 175, 2); },
      },
      {
        renk: 'clin', w: 3, ad: 'MCM de James (mujer, 165 cm)', adYer: 0.3,
        goster: (p) => p.c === 'k',
        f: (bmi) => { const h = 1.65, w = bmi * h * h; return 1.07 * w - 148 * Math.pow(w / 165, 2); },
      },
    ],
    ek: (S, p, X, Y) => S.rozet(X(S.dar ? 40 : 45), Y(40), S.dar ? 'MCM ↓ → Schnider sobredosis / Minto infradosis' : 'Descenso paradójico de la MCM → Schnider (sobredosis de propofol) · Minto (infradosificación de remifentanilo)', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 275 : 405 }),
    okuma: (p) => REF(p.c === 'e'
      ? '<b>Paciente varón (umbral de IMC 42 kg/m²).</b> La fórmula de MCM de James, usada por Schnider y Minto, funciona correctamente hasta un IMC de 42 y, por encima de este umbral, la MCM calculada desciende paradójicamente: Schnider conduce a sobredosis de propofol y Minto a infradosificación de remifentanilo. [[K1 s. 429]]'
      : '<b>Paciente mujer (umbral de IMC 37 kg/m²).</b> En las mujeres con un IMC superior a 37, la MCM estimada con la fórmula de James empieza a descender paradójicamente. Para una TIVA segura con los modelos de Schnider y Minto, deben ajustarse las infusiones con ayuda del EEG procesado. [[K1 s. 429]]'),
  });
})();
