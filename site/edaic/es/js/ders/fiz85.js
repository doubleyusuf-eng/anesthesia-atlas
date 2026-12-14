/* Bölüm 85 · Yaşlanma fizyolojisi — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = window.REF || ((s) => s);

  /* 1) Yaşla akciğer hacimleri (CC vs FRC) ve toplam solunum kompliyansı */
  VIZ.f85_solunum = (el) => { const C = {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Volúmenes pulmonares y capacidad de cierre con el envejecimiento',
    secenek: { id: 'm', ad: 'Gráfico', liste: [{ d: 'hacim', ad: 'Volúmenes (CC vs CRF)' }, { d: 'komp', ad: 'Presión–volumen (distensibilidad)' }] },
    x: { min: 20, max: 80, ad: 'Edad (años)', adimlar: [20, 30, 45, 60, 80] },
    y: { min: 0, max: 6.2, ad: 'Volumen (L, esquema)', adimlar: [0, 2, 4, 6] },
    yatay: (p) => (p.m === 'hacim' ? [{ y: 5.8, ad: 'CPT (~fija)', renk: 'muted' }] : []),
    dikey: (p) => (p.m === 'hacim' ? [{ x: 45, ad: '45 años en supino: CC > CRF', renk: 'crit' }] : []),
    egriler: [
      {
        renk: 'crit', w: 3, ad: 'Capacidad de cierre (CC)', adYer: 0.72,
        goster: (p) => p.m === 'hacim',
        f: (x) => 1.6 + 0.036 * (x - 20),
      },
      {
        renk: 'basic', w: 3, ad: 'CRF (supino)', adYer: 0.25,
        goster: (p) => p.m === 'hacim',
        f: (x) => 2.3 + 0.008 * (x - 20),
      },
      {
        renk: 'warn', w: 2.5, kesik: true, ad: 'VR (aumenta)', adYer: 0.75,
        goster: (p) => p.m === 'hacim',
        f: (x) => 1.2 + 0.017 * (x - 20),
      },
      {
        renk: 'ok', w: 3, ad: '20 años (mayor pendiente)', adYer: 0.65,
        goster: (p) => p.m === 'komp',
        f: (x) => 1.2 + 4.4 / (1 + Math.exp(-(x - 44) / 9)),
      },
      {
        renk: 'crit', w: 3, ad: '70 años (más plana = menor distensibilidad total)', adYer: 0.55,
        goster: (p) => p.m === 'komp',
        f: (x) => 2.1 + 3.1 / (1 + Math.exp(-(x - 48) / 14)),
      },
    ],
    /* x ekseni görünüme göre: hacim = yaş; kompliyans = intraplevral basınç (şematik, sayısız) */
    bolgeler: (p) => { C.x.ad = p.m === 'komp' ? 'Presión intrapleural (esquema; más negativa hacia la derecha)' : 'Edad (años)'; C.x.adimlar = p.m === 'komp' ? [] : [20, 30, 45, 60, 80]; return []; },
    noktalar: (p) => (p.m === 'hacim' ? [{ x: 45, y: 2.5, renk: 'crit' }] : []),
    okuma: (p) => REF(p.m === 'hacim'
      ? '<b>Volúmenes pulmonares (20–80 años).</b> Con la pérdida de fibras elásticas aumentan el VR, la CRF y, sobre todo, la capacidad de cierre (CC); en decúbito supino la CC supera la CRF hacia los 45 años y provoca desajuste V̇/Q̇. [[K1 s. 422–423]]'
      : '<b>Distensibilidad respiratoria total (esquema).</b> Aunque la pérdida de fibras elásticas alveolares aumenta la distensibilidad pulmonar, por el endurecimiento de la pared torácica la distensibilidad respiratoria total (pendiente) disminuye con la edad y el VR aumenta. [[K1 s. 422–423]]'),
  }; return SEKIL.grafik(el, C); };

  /* 2) Kardiyovasküler mekanizmalar */
  VIZ.f85_kardiyo = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 350], hareket: true, sure: 6,
    baslik: 'Cambios cardiovasculares en el anciano',
    secenek: {
      id: 'm', ad: 'Mecanismo',
      liste: [
        { d: 'aort', ad: 'Aorta rígida y onda' },
        { d: 'lv', ad: 'HVI, FA y rigidez venosa' },
        { d: 'beta', ad: 'Respuesta β y GC (−1%/año)' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      if (p.m === 'aort') {
        s += S.kutu(bx, 22, bw, 62, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Aorta endurecida → Hipertensión sistólica', 'El VI genera mayor presión para el mismo volumen sistólico'], yc: 'b k', lh: 19 });
        s += S.akis([[bx + 30, 122], [bx + bw - 30, 122]], t, { renk: 'warn', n: 4, hiz: 0.75, r: 4.5 });
        s += S.akis([[bx + bw - 30, 146], [bx + 30, 146]], t, { renk: 'crit', n: 4, hiz: 0.75, r: 4.5 });
        s += S.rozet(cx, 134, S.dar ? 'Reflexión rápida → ¡sístole tardía!' : 'La onda reflejada, más rápida, vuelve al corazón en la sístole tardía', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 250 : 370 });
        s += S.kutu(bx, 184, bw, 66, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Poscarga ↑ → Hipertrofia del ventrículo izquierdo (HVI)', 'Calcificación de la válvula aórtica → estenosis aórtica'], yc: 'b k', lh: 19 });
      } else if (p.m === 'lv') {
        s += S.kutu(bx, 24, bw, 88, { dolgu: 'crit-soft', renk: 'crit', yazi: ['HVI → Ventrículo rígido → Disfunción diastólica', 'Llenado dependiente de la contracción auricular → la FA causa rápidamente insuficiencia del VI'], yc: 'b k', lh: 20 });
        s += S.kutu(bx, 138, bw, 92, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Venas que se endurecen → Distensibilidad venosa ↓', 'Se amortiguan peor los cambios de precarga del VD → hipotensión en hipovolemia leve'], yc: 'b k', lh: 20 });
      } else {
        const items = [
          ['Menor sensibilidad β-adrenérgica', 'FC máxima ↓ (FC en reposo constante) · Efecto de la efedrina ↓', 'warn'],
          ['Se debilita la respuesta barorrefleja', 'Se altera la respuesta rápida de la FC a la presión arterial → hipotensión postural', 'basic'],
          ['Gasto cardíaco: cae ~1% al año', 'Respuesta β ↓ + función de los miocitos ↓ → contractilidad del VI ↓', 'crit'],
        ];
        items.forEach(([h, sub, col], i) => {
          const y = 20 + i * (S.dar ? 96 : 80);
          s += S.kutu(bx, y, bw, S.dar ? 82 : 68, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 20 });
        });
      }
      return s;
    },
    metin: (p) => {
      if (p.m === 'aort') return REF('<b>Aorta rígida e hipertensión sistólica.</b> La aorta no puede dilatarse y la onda de presión reflejada, más rápida, vuelve al corazón en la sístole tardía y aumenta la poscarga del VI. [[K1 s. 424]]');
      if (p.m === 'lv') return REF('<b>HVI, FA y rigidez venosa.</b> Al alterarse la relajación diastólica, la FA provoca con facilidad insuficiencia del VI; por el endurecimiento de las venas, aparece rápidamente hipotensión ante una hipovolemia leve. [[K1 s. 424]]');
      return REF('<b>Pérdida de la respuesta β y GC.</b> La FC en reposo no cambia, pero la FC máxima disminuye. La hipotensión postural es frecuente y el gasto cardíaco disminuye alrededor de un 1% al año. [[K1 s. 424]]');
    },
  });

  /* 3) SSS, böbrek, karaciğer, endokrin (4 adım) */
  VIZ.f85_organlar = (el) => SEKIL.adim(el, {
    vb: [640, 260], vbDar: [380, 310], hareket: false, oto: false,
    baslik: 'Envejecimiento del SNC, el riñón, el hígado y el sistema endocrino',
    adimlar: [
      {
        ad: 'SNC',
        metin: REF('Con la pérdida de células disminuyen el peso del cerebro y la CMRO₂ (FSC −10–20%); la hipoacusia es muy frecuente, la deficiencia visual afecta a ~1/3 y el deterioro cognitivo a un 20% de los mayores de 80 años. [[K1 s. 424]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          return S.kutu(bx, 24, bw, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: S.dar ? ['Pérdida neuronal → CMRO₂ ↓ → FSC −10–20%', 'Parkinson (DA) · demencia (colinérgica)'] : ['Pérdida neuronal → CMRO₂ ↓ → FSC −10–20%', 'Pérdida dopaminérgica (Parkinson) · Pérdida colinérgica (demencia)'], yc: 'b k', lh: 19 })
            + S.kutu(bx, 114, bw, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Hipoacusia muy frecuente · Deficiencia visual ~1/3', '>80 años: deterioro cognitivo en el 20% de los pacientes'], yc: 'b k', lh: 19 });
        },
      },
      {
        ad: 'Riñón',
        metin: REF('Desde los 30 años, la pérdida progresiva de glomérulos y la caída del FPR reducen la TFG y el aclaramiento de creatinina; en los varones mayores es frecuente la nefropatía obstructiva por prostatismo. [[K1 s. 424–425]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          return S.kutu(bx, 28, bw, 66, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Desde los 30 años: pérdida de glomérulos y FPR ↓', 'La TFG y el aclaramiento de creatinina disminuyen gradualmente'], yc: 'b k', lh: 19 })
            + S.kutu(bx, 116, bw, 62, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Varones mayores: prostatismo → nefropatía obstructiva frecuente', yc: 'b k' });
        },
      },
      {
        ad: 'Hígado',
        metin: REF('Como el tamaño y el flujo sanguíneo del hígado disminuyen, baja el aclaramiento hepático de fármacos; se reduce la síntesis de albúmina y de colinesterasa plasmática. [[K1 s. 425]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          return S.kutu(bx, 28, bw, 66, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Tamaño del hígado ↓ · Flujo sanguíneo hepático ↓', 'Disminuye el aclaramiento hepático de fármacos'], yc: 'b k', lh: 19 })
            + S.kutu(bx, 116, bw, 66, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Síntesis de proteínas plasmáticas ↓: albúmina ↓ (fármaco libre ↑)', 'Colinesterasa plasmática ↓ (se prolonga la acción del mivacurio)'], yc: 'b k', lh: 19 });
        },
      },
      {
        ad: 'Endocrino',
        metin: REF('La resistencia periférica a la insulina aumenta y la secreción de insulina ante la hiperglucemia se altera; por ello la diabetes mellitus es frecuente en los ancianos. [[K1 s. 425]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          return S.kutu(bx, 48, bw, 88, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Resistencia periférica a la insulina ↑ + secreción de insulina ↓', 'La diabetes mellitus es frecuente en los ancianos'], yc: 'b k', lh: 22 });
        },
      },
    ],
  });

  /* 4) Kas-iskelet, deri ve termoregülasyon */
  VIZ.f85_kasisi = (el) => SEKIL.sahne(el, {
    vb: [640, 270], vbDar: [380, 340],
    baslik: 'Aparato locomotor, piel y termorregulación en el anciano',
    secenek: { id: 'm', ad: 'Foco', liste: [{ d: 'kas', ad: 'Sarcopenia, piel y anestesia regional' }, { d: 'isi', ad: 'Balance térmico y compartimentos' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      const list = p.m === 'kas'
        ? [
            ['Sarcopenia: −6 kg de músculo a los 80 años', 'Pérdida de motoneuronas → Ca²⁺ sarcoplásmico ↓ (hipótesis)', 'warn'],
            ['Piel fina y venas frágiles', 'Acceso venoso difícil · extravasación · riesgo de úlceras por presión', 'crit'],
            ['Artritis y ligamentos calcificados', S.dar ? 'Anestesia regional difícil · aguja más gruesa · CPPD infrecuente' : 'Posición y anestesia regional difíciles · aguja espinal más gruesa · CPPD muy infrecuente', 'ok'],
          ]
        : [
            ['Riesgo de hipotermia (TMB −1%/año)', 'Menor vasoconstricción · temblor / reserva insuficientes', 'basic'],
            ['Riesgo de hipertermia', 'La respuesta sudorípara se altera con la edad', 'crit'],
            ['Compartimentos y proteínas cambiantes', 'Volemia ↓ · porcentaje de grasa ↑ · albúmina ↓ → fármaco libre ↑', 'accent'],
          ];
      list.forEach(([h, sub, col], i) => {
        const y = 20 + i * (S.dar ? 96 : 76);
        s += S.kutu(bx, y, bw, S.dar ? 82 : 64, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 20 });
      });
      return s;
    },
    metin: (p) => REF(p.m === 'kas'
      ? '<b>Aparato locomotor y piel.</b> La piel fina y las venas frágiles dificultan el acceso venoso; a los 80 años ya se han perdido 6 kg de músculo (sarcopenia); los ligamentos calcificados dificultan la anestesia regional, pero la CPPD es mucho menos frecuente. [[K1 s. 425]]'
      : '<b>Balance térmico y compartimentos.</b> La TMB disminuye un 1% al año y se alteran la vasoconstricción y la sudoración; la menor volemia, el aumento de la grasa corporal y la menor concentración de proteínas plasmáticas modifican la distribución de los fármacos. [[K1 s. 425]]'),
  });

  /* 5) Yaşlanmanın 3 kuramı */
  VIZ.f85_kuram = (el) => SEKIL.sahne(el, {
    vb: [640, 230], vbDar: [380, 290],
    baslik: 'Las tres teorías principales del envejecimiento',
    secenek: { id: 'k', ad: 'Teoría', liste: [{ d: 'tel', ad: 'Telómero' }, { d: 'ros', ad: 'Radicales libres' }, { d: 'mut', ad: 'Mutación somática' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
      if (p.k === 'tel') {
        return S.kutu(bx, 24, bw, 58, { dolgu: 'basic-soft', renk: 'basic', yazi: 'Extremos cromosómicos: los telómeros no codificantes protegen el ADN', yc: 'b k' })
          + S.ok([[cx, 84], [cx, 118]], { renk: 'warn', w: 2.2 })
          + S.kutu(bx, 122, bw, 72, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Con la edad el telómero se desgasta → se daña el ADN codificante', 'Respuesta al daño del ADN → apoptosis celular'], yc: 'b k', lh: 20 });
      }
      if (p.k === 'ros') {
        return S.kutu(bx, 24, bw, 58, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Metabolismo normal → Especies reactivas de oxígeno (ROS)', yc: 'b k' })
          + S.ok([[cx, 84], [cx, 118]], { renk: 'crit', w: 2.2 })
          + S.kutu(bx, 122, bw, 72, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Acumulación de estrés oxidativo', 'Envejecimiento y daño celulares'], yc: 'b k', lh: 20 });
      }
      return S.kutu(bx, 24, bw, 58, { dolgu: 'accent-soft', renk: 'accent', yazi: 'Divisiones celulares → Mutaciones somáticas aleatorias', yc: 'b k' })
        + S.ok([[cx, 84], [cx, 118]], { renk: 'crit', w: 2.2 })
        + S.kutu(bx, 122, bw, 72, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Las células ineficientes se acumulan con la edad', 'Disfunción orgánica progresiva'], yc: 'b k', lh: 20 });
    },
    metin: (p) => {
      if (p.k === 'tel') return REF('<b>Teoría de los telómeros.</b> A medida que se desgastan los telómeros no codificantes de los extremos cromosómicos, se daña el ADN codificante y las células entran en apoptosis. [[K1 s. 425]]');
      if (p.k === 'ros') return REF('<b>Teoría de los radicales libres.</b> Las especies reactivas de oxígeno (ROS), subproducto del metabolismo normal, provocan envejecimiento celular por estrés oxidativo. [[K1 s. 425]]');
      return REF('<b>Teoría de la mutación somática.</b> Las mutaciones aleatorias acumuladas durante la división aumentan el número de células ineficientes y causan una pérdida progresiva de función orgánica. [[K1 s. 425]]');
    },
  });

  /* 6) Yaşlıda anestezi farmakolojisi */
  VIZ.f85_farm = (el) => SEKIL.sahne(el, {
    vb: [640, 270], vbDar: [380, 340],
    baslik: 'Comportamiento de los fármacos anestésicos en el anciano',
    secenek: {
      id: 'g', ad: 'Grupo de fármacos',
      liste: [
        { d: 'iv', ad: 'Inducción IV y vasopresor' },
        { d: 'inh', ad: 'Inhalatorios (CAM −30%)' },
        { d: 'nmb', ad: 'Relajantes musculares' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      const rows = p.g === 'iv'
        ? [
            ['Inducción IV: DOSIS ↓ · inyectar DESPACIO', S.dar ? 'Fármaco libre ↑ · mayor tiempo de circulación brazo–cerebro' : 'Vd bajo + proteínas plasmáticas ↓ → fármaco libre ↑ · mayor tiempo de circulación brazo–cerebro', 'crit'],
            ['Benzodiazepinas: efecto prolongado', 'Mayor depósito en grasa + menor aclaramiento → efecto que persiste en el postoperatorio', 'warn'],
            ['Fenilefrina (α) > efedrina (α/β)', S.dar ? 'Respuesta β ↓ → efedrina menos eficaz, fenilefrina eficaz' : 'Al disminuir la respuesta β, la efedrina pierde eficacia y la fenilefrina la conserva', 'ok'],
          ]
        : p.g === 'inh'
          ? [
              ['La CAM disminuye hasta un 30%', 'Menor concentración telespiratoria para la misma profundidad anestésica', 'accent'],
              ['La inducción inhalatoria puede alargarse', 'Menor difusión alveolar + mayor desajuste V̇/Q̇', 'warn'],
            ]
          : [
              ['Dosis sin cambios · Inicio más lento', 'Las condiciones de intubación se alcanzan más tarde por el GC bajo', 'basic'],
              ['Atracurio: duración SIN CAMBIOS', 'Esterasa plasmática + eliminación de Hofmann (independiente de la función orgánica)', 'ok'],
              ['Mivacurio / aminoesteroides: pueden durar más', 'Colinesterasa baja (prolongación sin relevancia clínica con la succinilcolina) · menor aclaramiento hepático/renal', 'warn'],
            ];
      let s = '';
      rows.forEach(([h, sub, col], i) => {
        const y = 20 + i * (S.dar ? 96 : 76);
        s += S.kutu(bx, y, bw, S.dar ? 82 : 64, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 20 });
      });
      return s;
    },
    metin: (p) => {
      if (p.g === 'iv') return REF('<b>Inducción IV y vasopresor.</b> Por el alto nivel de fármaco libre se reduce la dosis de inducción y, por el mayor tiempo de circulación brazo–cerebro, se administra despacio; la fenilefrina conserva su eficacia mientras que el efecto de la efedrina disminuye. [[K1 s. 426]]');
      if (p.g === 'inh') return REF('<b>Anestésicos inhalatorios.</b> La CAM disminuye hasta un 30%; la menor difusión alveolar y el mayor desajuste V̇/Q̇ pueden prolongar la inducción inhalatoria. [[K1 s. 426]]');
      return REF('<b>Relajantes musculares.</b> La dosis de los no despolarizantes se mantiene, pero el inicio de acción se retrasa por el bajo GC; la duración del atracurio no cambia, mientras que la de los aminoesteroides y la del mivacurio pueden prolongarse. [[K1 s. 426]]');
    },
  });
})();
