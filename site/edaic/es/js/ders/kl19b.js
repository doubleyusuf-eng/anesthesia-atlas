(function () {
  'use strict';

  function mountPoca(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 260],
      vbDar: [360, 310],
      baslik: 'Registro POCA: perfil de la parada cardiaca perioperatoria pediátrica',
      oto: false,
      adimlar: [
        {
          ad: '1. Incidencia y grupo de riesgo',
          metin: 'Riesgo relacionado con la anestesia ~1,4/10.000; el 55% de las paradas ocurre en lactantes (mayor riesgo en <1 mes). La mayoría se desarrolla en la inducción; la mortalidad es del 4% en ASA 1–2 y del 37% en ASA 3–5, y la cirugía urgente también aumenta el riesgo [[K7 s. 1689]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 78, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Incidencia global y distribución por edad', 'Relacionada con la anestesia: ~1,4/10.000 (33% ASA 1–2)', '55% de las paradas en lactantes · Mayor riesgo: <1 mes'] }),
                S.ok([[180, 92], [180, 114]], { renk: 'crit' }),
                S.kutu(14, 114, 332, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Momento y señales de alarma', 'Ocurre sobre todo durante la INDUCCIÓN', 'Previas: bradicardia + hipotensión + ↓ SpO2'] }),
                S.ok([[180, 192], [180, 214]], { renk: 'warn' }),
                S.kutu(14, 214, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Mortalidad y resultado neurológico', 'Mortalidad 26% · Lesión permanente 6% · Nula/transitoria 68%', 'ASA 1–2 4% vs ASA 3–5 37% (cirugía urgente ↑)'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 290, 96, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Incidencia y perfil de edad', 'Riesgo ~1,4 / 10.000 · 33% ASA 1–2', '55% de las paradas en lactantes', 'Mayor riesgo en <1 mes de vida'] }),
              S.kutu(332, 22, 290, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Momento y señales previas', 'Ocurre sobre todo en la fase de inducción', 'Bradicardia · Hipotensión · SpO2 baja', 'ASA ≥3 y cirugía urgente aumentan la mortalidad'] }),
              S.ok([[163, 118], [163, 148]], { renk: 'crit' }),
              S.ok([[477, 118], [477, 148]], { renk: 'warn' }),
              S.kutu(60, 148, 520, 88, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Distribución del resultado (150 paradas relacionadas con la anestesia en 289 casos POCA)', 'Mortalidad 26% (4% en ASA 1–2 vs 37% en ASA 3–5) · Lesión permanente 6%', 'En el 68% de los pacientes no hay lesión o solo transitoria'] })
            ].join('');
          }
        },
        {
          ad: '2. Fármacos y mecanismo CV',
          metin: '2/3 de las paradas por fármacos se debieron a la depresión CV por halotano y el 9% a la inyección IV de anestésico local en un bloqueo caudal a pesar de una aspiración negativa; en el grupo CV, más del 50% tiene una cardiopatía congénita. Distribución: fármacos 37%, CV 21%, respiratoria 20%, equipo 7%, otras 4% [[K7 s. 1689–1690]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 86, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Parada relacionada con fármacos (grupo más frecuente)', '2/3: depresión CV por halotano', '9%: ¡AL IV tras aspiración negativa en el bloqueo caudal!'] }),
                S.ok([[180, 100], [180, 124]], { renk: 'clin' }),
                S.kutu(14, 124, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mecanismos cardiovasculares', 'En la mayoría sin causa clara (>50% cardiopatía congénita)', 'Conocidas: hemorragia · transfusión · líquidos'] }),
                S.kutu(14, 220, 332, 70, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Distribución del POCA (Figura 42–2)', 'Fármacos 37% · CV 21% · Respiratoria 20%', 'Equipo 7% · Otras 4%'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 292, 104, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Paradas por fármacos', 'Depresión CV por halotano: 2/3 del grupo de fármacos', '9%: inyección IV accidental de anestésico local', 'tras aspiración negativa en el abordaje caudal'] }),
              S.kutu(330, 28, 292, 104, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Causas cardiovasculares', 'En la mayoría sin causa clara (>50% con CC)', 'Identificables: hemorragia y transfusión,', 'fluidoterapia insuficiente o inadecuada'] }),
              S.kutu(60, 156, 520, 76, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Distribución de los mecanismos del POCA (Figura 42–2)', 'Fármacos 37% · Cardiovascular 21% · Respiratoria 20% · Equipo 7% · Otras 4%'] })
            ].join('');
          }
        },
        {
          ad: '3. Respiración y equipo',
          metin: 'Las causas respiratorias de parada son, por orden de frecuencia, laringoespasmo, obstrucción de la vía aérea y dificultad de intubación; en el equipo, el catéter central es el principal responsable (neumotórax, hemotórax, taponamiento) [[K7 s. 1690]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 92, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Mecanismos respiratorios (orden decreciente)', '1. Laringoespasmo (sobre todo en la inducción)', '2. Obstrucción · 3. Intubación difícil', '(la mayoría con enfermedad importante de base)'] }),
                S.kutu(14, 122, 332, 80, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Parada relacionada con el equipo (la más frecuente)', 'Complicación del catéter venoso central:', 'Neumotórax · Hemotórax · Taponamiento'] }),
                S.kutu(14, 218, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Neurotoxicidad e hipertermia maligna', 'Datos preocupantes en animales, sin correlato clínico', 'El riesgo de HM es mayor en niños que en adultos'] })
              ].join('');
            }
            return [
              S.kutu(18, 26, 292, 106, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Mecanismos respiratorios (orden decreciente)', '1) Laringoespasmo (sobre todo en la inducción)', '2) Obstrucción de la vía aérea', '3) Intubación difícil (la mayoría con enfermedad importante añadida)'] }),
              S.kutu(330, 26, 292, 106, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Equipo y otros riesgos', 'Principal causa ligada al equipo: catéter venoso central', '(neumotórax, hemotórax y taponamiento cardiaco)', 'Mayor riesgo de hipertermia maligna en niños'] }),
              S.kutu(60, 156, 520, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Evaluación de la neurotoxicidad del desarrollo', 'Hay preocupación constante en estudios animales; los datos clínicos no muestran un resultado adverso equivalente'] })
            ].join('');
          }
        }
      ]
    });
  }

  function mountPreop(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Valoración preoperatoria: decisión ante la IVRS, soplo y ayuno, y premedicación',
      secenek: {
        id: 'mod',
        ad: 'Título',
        liste: [
          { d: 'usye', ad: 'IVRS: cómo decidir' },
          { d: 'ufurum', ad: 'Soplo y ayuno 2-4-6' },
          { d: 'premed', ad: 'Dosis de premedicación' }
        ]
      },
      ciz: function (S, t, p) {
        var mod = p.mod || 'usye';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (mod === 'usye') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Riesgo con IVRS viral en las últimas 2–4 semanas', 'Sibilancias ×10 ↑ · Laringoespasmo ×5 ↑', 'Hipoxemia/atelectasia (↑ con fiebre/tos)'] }),
              S.ok([[180, 90], [180, 114]], { renk: 'warn' }),
              S.kutu(14, 114, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Tres criterios para posponer o continuar', '1. Gravedad de los síntomas (origen infeccioso o alérgico)', '2. Urgencia quirúrgica · 3. Enfermedades concomitantes'] }),
              S.kutu(14, 202, 332, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Plan de protección si se anestesia', 'Anticolinérgico / salbutamol · Evitar la intubación', 'Gas humidificado · Prolongar la vigilancia en la URPA'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 94, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Riesgo con IVRS viral en las últimas 2–4 semanas', 'Sibilancias ×10 ↑ · Laringoespasmo ×5 ↑', 'Con tos intensa, fiebre alta o antecedente', 'de vía aérea reactiva el riesgo es máximo'] }),
            S.kutu(330, 22, 292, 94, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Ejes de decisión clínica', 'Distinguir infección de rinitis alérgica/vasomotora', 'Gravedad de los síntomas + Urgencia quirúrgica +', 'Enfermedades concomitantes de base'] }),
            S.kutu(60, 138, 520, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Estrategia perioperatoria en el niño con IVRS', 'Considerar anticolinérgico o salbutamol inhalado · Si es posible, ML en lugar de intubación', 'Humidificar los gases inspirados · Prolongar la vigilancia en la URPA más de lo normal'] })
          ].join('');
        }
        if (mod === 'ufurum') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Soplo inocente (>30% de los niños normales)', 'Sistólico de eyección, suave y breve, sin irradiación', 'Superior izquierdo: flujo pulmonar · Inferior izquierdo: Still'] }),
              S.kutu(14, 110, 332, 80, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Indicaciones de cardiología + ecocardiografía', 'Sintomático (dificultad para alimentarse/retraso del crecimiento)', 'Rudo/holosistólico/diastólico · Diferencia de pulsos'] }),
              S.kutu(14, 204, 332, 72, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Reglas de ayuno de la ASA (aspiración ~1:1000)', 'Líquidos claros 2 h · Leche materna 4 h', 'Fórmula / leche / comida ligera 6 h'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Soplo inocente (>30% de los niños normales)', 'Suave, sistólico breve, sin irradiación', 'Borde esternal superior izquierdo: eyección pulmonar', 'Borde esternal inferior izquierdo: VI→aorta (soplo de Still)'] }),
            S.kutu(330, 22, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Soplo patológico (cardiología + ecocardiografía)', 'Dificultad para alimentarse, retraso del crecimiento, fatiga', 'Intenso, rudo, holosistólico o diastólico', 'Irradiación amplia · Pulsos saltones/débiles'] }),
            S.kutu(60, 142, 520, 78, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Ayuno preoperatorio en el niño sano (regla 2–4–6)', 'Líquidos claros: 2 h · Leche materna: 4 h · Fórmula / comida ligera: 6 h (aspiración ~1:1000)'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 84, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Premedicación sedante oral / nasal', 'Midazolam oral 0,3–0,5 mg/kg (máx. 15; 20–45 min)', 'Ketamina oral 4–6 mg/kg (+ midazolam)', 'Intranasal: dexmedetomidina 1–2 mcg/kg'] }),
            S.kutu(14, 112, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Alternativas IM / rectal / transmucosa', 'IM: midazolam 0,1–0,15 | ketamina 2–3 + atropina 0,02', 'Rectal: midazolam 0,5–1 | metohexital 25–30', 'Piruleta de fentanilo 5–15 mcg/kg (niveles elevados prolongados)'] }),
            S.kutu(14, 208, 332, 68, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Atropina y restricción por edad', 'En el recién nacido o lactante enfermo se evitan los sedantes', 'Atropina <3 meses: reduce hipotensión y secreciones'] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Premedicación oral e intranasal', 'Midazolam oral: 0,3–0,5 mg/kg (máx. 15 mg)', 'Ingresado: midazolam a dosis baja + ketamina oral 4–6', 'Intranasal: dexmedetomidina 1–2 mcg/kg', 'Piruleta de fentanilo: 5–15 mcg/kg (absorción prolongada)'] }),
          S.kutu(330, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['IM / rectal (si no hay colaboración)', 'Midazolam IM 0,1–0,15 mg/kg (máx. 10 mg)', 'Ketamina IM 2–3 mg/kg + atropina 0,02 mg/kg', 'Midazolam rectal 0,5–1 mg/kg (máx. 20 mg)', 'Metohexital rectal al 10%: 25–30 mg/kg'] }),
          S.kutu(60, 144, 520, 76, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Recién nacido/lactante enfermo y nota sobre anticolinérgicos', 'Por lo general no se da premedicación sedante · Atropina (<3 meses, IVRS, ketamina): se prefiere IV en la inducción'] })
        ].join('');
      },
      metin: function (p) {
        var mod = p.mod || 'usye';
        if (mod === 'usye') return 'Una IVRS en las últimas 2–4 semanas aumenta 10 veces las sibilancias y 5 veces el laringoespasmo; la decisión se toma según la gravedad de los síntomas, la urgencia y la enfermedad asociada [[K7 s. 1691–1692]].';
        if (mod === 'ufurum') return 'Los soplos inocentes aparecen en >30% de los niños; la regla de ayuno de la ASA es 2 horas para líquidos claros, 4 horas para la leche materna y 6 horas para la fórmula/comida ligera [[K7 s. 1692–1693]].';
        return 'En el recién nacido y el lactante enfermo se evita la premedicación sedante; el midazolam oral actúa en 20–45 min [[K7 s. 1693]].';
      }
    });
  }

  function mountMonit(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Monitorización pediátrica, errores de la capnografía y protección metabólica',
      oto: false,
      adimlar: [
        {
          ad: '1. Preductal y T.ª ≥26°C',
          metin: 'En el recién nacido, para la SpO2 preductal se elige la mano derecha o el lóbulo de la oreja y, para la canulación arterial, la arteria radial derecha; la temperatura del quirófano debe mantenerse ≥26°C [[K7 s. 1694–1695]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 78, { dolgu: 'ok-soft', renk: 'ok', yazi: ['SpO2 preductal y elección de la arteria', 'SpO2: mano derecha o lóbulo de la oreja', 'Arteria: radial derecha (O2 carotídeo/retiniano)'] }),
                S.kutu(14, 108, 332, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Protección térmica y aviso de quemaduras', 'Quirófano ≥26°C · Gases/líquidos calientes', 'Manta/lámpara (cuidado con las quemaduras)'] }),
                S.kutu(14, 202, 332, 72, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Auscultación clínica', 'Estetoscopio precordial / esofágico:', 'FC + calidad de los tonos + vía aérea permeable'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 96, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Monitorización preductal (recién nacido)', 'Sensor de SpO2: mano derecha o lóbulo de la oreja', 'Línea arterial: radial derecha (O2 carotídeo/retiniano)', 'Alternativa: femoral, radial izquierda, dorsal del pie'] }),
              S.kutu(330, 22, 292, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Manejo de la temperatura (HM e hipotermia)', 'Sala ≥26°C · Calentar gases y líquidos IV/de irrigación', 'Manta/lámpara (evitar quemaduras por sobrecalentamiento)', 'El estetoscopio precordial/esofágico es muy útil'] }),
              S.kutu(60, 140, 520, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Vías invasivas y ecografía', 'Ecografía obligatoria en la VYI (útil en arterias) · Lavado mínimo (evitar aire y exceso de líquido o heparina)'] })
            ].join('');
          }
        },
        {
          ad: '2. Error capnográfico',
          metin: 'En <10 kg el capnógrafo de flujo principal es poco fiable; en el de flujo lateral se observan CO2 inspirado alto y CO2 pico bajo. Solución: muestreo en el extremo distal del TET + línea corta + flujo de 100–150 mL/min [[K7 s. 1694]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 78, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Problema de la capnografía en el niño pequeño', 'Flujo principal (<10 kg): baja exactitud', 'Flujo lateral: basal ↑, CO2 pico ↓ (falso)'] }),
                S.ok([[180, 92], [180, 118]], { renk: 'ok' }),
                S.kutu(14, 118, 332, 92, { dolgu: 'ok-soft', renk: 'ok', yazi: ['3 pasos técnicos que mejoran la exactitud', '1. Muestreo cerca del extremo distal del TET', '2. Acortar la línea de muestreo todo lo posible', '3. Reducir el flujo de aspiración a 100–150 mL/min'] }),
                S.kutu(14, 224, 332, 52, { dolgu: 'clin-soft', renk: 'clin', yazi: ['EtCO2: posición del tubo + GC + aviso precoz de HM'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 284, 108, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Fuentes de error en el niño pequeño', 'Flujo principal: baja la exactitud en <10 kg', 'Flujo lateral:', '• CO2 inspirado (basal) falsamente ALTO', '• CO2 espirado (pico) falsamente BAJO'] }),
              S.ok([[302, 82], [336, 82]], { renk: 'ok' }),
              S.kutu(336, 28, 286, 108, { dolgu: 'ok-soft', renk: 'ok', yazi: ['3 medidas correctoras', '1) Muestreo lo más cerca posible del extremo distal del TET', '2) La línea de muestreo más corta', '3) Flujo de muestreo bajo: 100–150 mL/min'] }),
              S.kutu(60, 158, 520, 62, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Función de la capnografía: adecuación de la ventilación · Cambios del gasto cardiaco · Posición del TET · Detección precoz de HM'] })
            ].join('');
          }
        },
        {
          ad: '3. Umbrales de hipoglucemia',
          metin: 'En prematuros, lactantes PEG o con NPT e hijos de madre diabética se debe medir la glucemia con frecuencia: el límite de tratamiento es <30 en el recién nacido, <40 en el lactante, <60 en el niño y <80 mg/dL en el adulto [[K7 s. 1695]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Grupo de alto riesgo de hipoglucemia', 'Prematuros · PEG (pequeños para la edad gestacional)', 'Lactantes con NPT · Hijos de madre diabética'] }),
                S.kutu(14, 104, 332, 92, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Umbrales que exigen tratamiento urgente', 'Recién nacido: <30 · Lactante: <40 mg/dL', 'Niño: <60 · Adulto: <80 mg/dL'] }),
                S.kutu(14, 210, 332, 64, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Muestreo en cirugía mayor y transfusión', 'GSA · Hemoglobina · Potasio · Ca ionizado'] })
              ].join('');
            }
            return [
              S.kutu(18, 26, 292, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Quienes necesitan controles frecuentes de glucemia', 'Recién nacidos prematuros y PEG', 'Con nutrición parenteral total (NPT)', 'Hijos de madre diabética (HMD)'] }),
              S.kutu(330, 26, 292, 96, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Umbrales de acción urgente', 'Recién nacido: <30 mg/dL | Lactante: <40 mg/dL', 'Niño: <60 mg/dL | Adulto: <80 mg/dL'] }),
              S.kutu(60, 144, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Laboratorio en el paciente crítico / cirugía mayor / transfusión', 'Se monitorizan con frecuencia la gasometría arterial, la hemoglobina, el potasio sérico y el calcio ionizado'] })
            ].join('');
          }
        }
      ]
    });
  }

  function mountInduksiyon(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Vías de inducción pediátrica, medidas frente a la excitación y acceso vascular urgente',
      secenek: {
        id: 'sec',
        ad: 'Fase',
        liste: [
          { d: 'iv_inh', ad: 'IV vs inhalatoria' },
          { d: 'sevo', ad: 'Sevo y laringoespasmo' },
          { d: 'damar', ad: 'IV difícil e IO tibial' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'iv_inh';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'iv_inh') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Inducción IV (si hay vía / aspiración)', 'Propofol 2–3 + BNM (o + lidocaína + opiáceo)', 'Efecto rápido y vía de urgencia · En la ML no hace falta BNM'] }),
              S.kutu(14, 110, 332, 84, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Inducción inhalatoria / furtiva', 'EMLA requiere ≥30–60 min · La mayoría no tiene vía IV', 'Midazolam oral → furtiva · Sentado · Aroma'] }),
              S.kutu(14, 208, 332, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Caso especial: despierto y ketamina IM', 'Falta de colaboración/autismo: ketamina IM 5–10 mg/kg', 'Vía aérea difícil crítica: intubación con el paciente despierto y anestesia tópica'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Inducción intravenosa', 'Propofol 2–3 mg/kg + BNM (atropina antes de la succinilcolina)', 'Alternativa: propofol + lidocaína + opiáceo (sin bloqueantes neuromusculares)', 'Ventaja: control rápido + vía lista para fármacos urgentes'] }),
            S.kutu(330, 22, 292, 102, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Inducción inhalatoria (sin agujas)', 'EMLA (30–60 min de contacto) no siempre basta', 'Inducción furtiva + soplar gas + sentado + aroma', 'Falta de colaboración/autismo: ketamina IM 5–10 mg/kg'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Necesidad de intubar al paciente despierto y soporte de la vía aérea', 'Paciente crítico/vía aérea difícil: intubación en vigilia con anestesia tópica · La cánula orofaríngea sostiene la lengua · ¡Evitar la nasal!'] })
          ].join('');
        }
        if (sec === 'sevo') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 80, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Secuencias con sevoflurano', '70% N2O/30% O2 + 0,5% más de sevo cada pocas respiraciones', 'Una/dos respiraciones: sevoflurano 7–8% en 60% N2O'] }),
              S.kutu(14, 108, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Seguridad frente a la excitación y el laringoespasmo', '¡Olor penetrante del desflurano/isoflurano → tos/laringoespasmo!', 'Una PEEP continua de 10 cm H2O suele resolver el espasmo'] }),
              S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Kit de rescate IM si no hay vía IV', 'Succinilcolina IM 4 mg/kg (máx. 150 mg)', '¡+ atropina IM 0,02 mg/kg (máx. 0,4 mg) preparada!'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Técnica de inducción con sevoflurano', 'Incrementos de 0,5% de sevoflurano en 70% N2O / 30% O2', 'Inducción con una/dos respiraciones: 60% N2O + sevo 7–8%', 'Evitar desflurano e isoflurano por su olor penetrante'] }),
            S.kutu(330, 22, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Excitación y riesgo del sevo profundo', 'Estímulo en la excitación → laringoespasmo (PEEP 10 cm H2O)', 'Sevo profundo sin vía IV en la intubación: riesgo de parada', 'Distensión gástrica tras presión positiva con mascarilla: colocar sonda OG/NG con cuidado'] }),
            S.kutu(60, 140, 520, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Fármacos de urgencia preparados antes del acceso intravenoso', 'Succinilcolina IM 4 mg/kg (máx. 150 mg) + atropina IM 0,02 mg/kg (máx. 0,4 mg)'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Acceso intravenoso difícil (fácil en mayores de 2 años)', 'Difícil en lactantes de UCI y por la grasa subcutánea en niños de 1 año', 'Safena del tobillo + transiluminación / ecografía'] }),
            S.kutu(14, 110, 332, 78, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Catéter y embolia gaseosa paradójica', 'Si no hay transfusión, 24G basta en el recién nacido/lactante', '¡Por el FOP oculto, eliminar todas las burbujas de aire!'] }),
            S.kutu(14, 202, 332, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Vía intraósea (IO) tibial urgente', 'Aguja IO de 18G en el sinusoide medular de la tibia (PALS)', 'Todos los fármacos IV actúan casi tan rápido como por vía IV'] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Consejos de acceso venoso periférico', 'Difícil por el tejido adiposo en niños de 1 año y en lactantes de UCI', 'La posición de la safena del tobillo es constante', 'Transiluminación o ecografía · Catéter de 24G'] }),
          S.kutu(330, 22, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Embolia gaseosa y vía intraósea urgente', 'FOP oculto: retirar todas las burbujas de la línea', 'Urgencia sin vía IV: aguja IO de 18G en la médula tibial', 'Estándar PALS/ACLS · Velocidad de efecto cercana a la IV'] }),
          S.kutu(60, 140, 520, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Aviso anatómico en la ventilación con mascarilla', 'No presionar los tejidos blandos submandibulares · La cánula nasofaríngea provoca sangrado nasal o adenoideo → usar cánula orofaríngea'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'iv_inh';
        if (sec === 'iv_inh') return 'Si no hay vía IV se elige la inhalación de sevoflurano («inducción furtiva»); EMLA requiere 30–60 min de contacto [[K7 s. 1695–1696]].';
        if (sec === 'sevo') return 'El laringoespasmo de la excitación se resuelve con PEEP de 10 cm H2O; antes de la anestesia profunda con sevoflurano deben estar preparadas succinilcolina IM + atropina [[K7 s. 1697–1698]].';
        return 'La safena del tobillo, la transiluminación/ecografía y una línea sin burbujas por el FOP son esenciales; en la urgencia, la vía IO tibial de 18G salva vidas [[K7 s. 1698]].';
      }
    });
  }

  function mountEttLma(el) {
    if (!window.SEKIL) return;
    function lmaNo(yas) {
      if (yas < 3) return '#2 (1–3 años)';
      if (yas < 8) return '#2,5 (3–8 años)';
      return '#3 (8–12 años)';
    }
    function fmtNum(v) {
      return Number(v).toFixed(1).replace('.', ',');
    }
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 300],
      baslik: 'Calculadora interactiva del tamaño y la profundidad del TET pediátrico, la prueba de fuga, la ML y la ventilación',
      secenek: {
        id: 'grup',
        ad: 'Grupo',
        liste: [
          { d: 'yas', ad: 'Por edad (1–12 a)' },
          { d: 'term', ad: 'RN a término' },
          { d: 'prem', ad: 'Prematuro' }
        ]
      },
      param: [
        { id: 'yas', ad: 'Edad', min: 1, max: 12, adim: 0.5, deger: 4, ondalik: 1, birim: ' años' },
        { id: 'kg', ad: 'Peso', min: 2, max: 50, adim: 1, deger: 16, ondalik: 0, birim: ' kg' }
      ],
      ciz: function (S, t, p) {
        var grup = p.grup || 'yas';
        var yas = Number(p.yas) || 4;
        var kg = Number(p.kg) || 16;
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);

        var kafsizTxt, kafliTxt, derinlikTxt, ventTxt, lmaTxt, yedekTxt;
        if (grup === 'prem') {
          kafsizTxt = '2,5–3,0 mm';
          kafliTxt = 'Reducido si hay riesgo de aspiración';
          yedekTxt = '2,0 y 3,5 mm preparados';
          derinlikTxt = '6–9 cm · glotis + 1–2 cm';
          ventTxt = 'VCP (PIP 15–18 cm H2O) · Bolsa de 1 L';
          lmaTxt = 'ML: sin dato en tabla (—)';
        } else if (grup === 'term') {
          kafsizTxt = '3,0–3,5 mm';
          kafliTxt = 'Reducido si hay riesgo de aspiración';
          yedekTxt = '2,5 y 4,0 mm preparados';
          derinlikTxt = '9–10 cm · glotis + 1–2 cm';
          ventTxt = 'VCP (PIP 15–18 cm H2O) · Bolsa de 1 L';
          lmaTxt = 'ML #1';
        } else {
          var id = 4 + yas / 4;
          var kafId = id - 0.5;
          var len = 12 + yas / 2;
          kafsizTxt = fmtNum(id) + ' mm (4 + edad/4)';
          kafliTxt = fmtNum(kafId) + ' mm (ejemplo: −0,5 mm)';
          yedekTxt = fmtNum(Math.max(2.5, id - 0.5)) + ' y ' + fmtNum(id + 0.5) + ' mm';
          derinlikTxt = fmtNum(len) + ' cm en labios (12 + edad/2)';
          ventTxt = kg < 10
            ? 'VCP (PIP 15–18 cm H2O) · <10 kg Mapleson/VCP'
            : 'VCV 6–8 mL/kg (' + Math.round(kg * 6) + '–' + Math.round(kg * 8) + ' mL) · O VCP';
          lmaTxt = 'ML ' + lmaNo(yas);
        }

        if (dar) {
          return [
            S.kutu(14, 14, 332, 86, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Tubo endotraqueal (diámetro interno y de repuesto)', 'Sin balón: ' + kafsizTxt, 'Con balón sugerido: ' + kafliTxt + ' · Repuesto: ' + yedekTxt] }),
            S.kutu(14, 114, 332, 84, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Colocación, prueba de fuga y ML', 'Profundidad: ' + derinlikTxt, 'Prueba de fuga: 15–25 cm H2O · ' + lmaTxt] }),
            S.kutu(14, 212, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Ventilación y elección del circuito', ventTxt, 'Circuito corto/rígido · Atención al espacio muerto del ICH'] })
          ].join('');
        }
        return [
          S.kutu(18, 20, 292, 102, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Tamaño del TET', 'Sin balón: ' + kafsizTxt, 'Con balón (menor): ' + kafliTxt, 'Reserva en carro: ' + yedekTxt] }),
          S.kutu(330, 20, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Profundidad y tamaño de ML', 'Nivel labial: ' + derinlikTxt, 'Objetivo de la prueba de fuga: 15–25 cm H2O', 'Tamaño de ML: ' + lmaTxt] }),
          S.kutu(60, 142, 520, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Circuito respiratorio y estrategia de ventilación (' + kg + ' kg)', ventTxt + ' · Toalla bajo los hombros + almohadilla en anillo + pala recta'] })
        ].join('');
      },
      metin: function (p) {
        var grup = p.grup || 'yas';
        var yas = Number(p.yas) || 4;
        var kg = Number(p.kg) || 16;
        if (grup === 'prem') {
          return 'En el prematuro se elige un tubo de 2,5–3,0 mm; debe sobrepasar la glotis 1–2 cm, se hace una prueba de fuga a 15–25 cm H2O y en <10 kg se aplica VCP (15–18 cm H2O) [[K7 s. 1699–1701]].';
        }
        if (grup === 'term') {
          return 'En el recién nacido a término se usan un tubo de 3,0–3,5 mm y una pala recta; 9–10 cm en los labios (Tabla 42–6); una alternativa es avanzar hasta el bronquio principal derecho y retirar el tubo hasta que se igualen los ruidos respiratorios [[K7 s. 1697, 1699–1700]].';
        }
        var id = fmtNum(4 + yas / 4);
        var len = fmtNum(12 + yas / 2);
        return yas + ' años (' + kg + ' kg): fórmula sin balón ≈ ' + id + ' mm (la mayoría de los clínicos elige un tubo con balón 0,5 mm menor si el diámetro es ≥4,0 mm), profundidad en los labios ≈ ' + len + ' cm; prueba de fuga 15–25 cm H2O [[K7 s. 1699–1700]].';
      }
    });
  }

  window.VIZ = window.VIZ || {};
  window.VIZ.kl19b_poca = mountPoca;
  window.VIZ.kl19b_preop = mountPreop;
  window.VIZ.kl19b_monit = mountMonit;
  window.VIZ.kl19b_induksiyon = mountInduksiyon;
  window.VIZ.kl19b_ett_lma = mountEttLma;
})();
