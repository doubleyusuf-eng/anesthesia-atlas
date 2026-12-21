(function () {
  'use strict';

  function mountSiviHesap(el) {
    if (!window.SEKIL) return;
    function idame421(kg) {
      if (kg <= 10) return kg * 4;
      if (kg <= 20) return 40 + (kg - 10) * 2;
      return 60 + (kg - 20) * 1;
    }
    SEKIL.sahne(el, {
      vb: [640, 248],
      vbDar: [360, 302],
      baslik: 'Calculadora pediátrica interactiva de mantenimiento 4-2-1, déficit de ayuno y VSE/transfusión',
      secenek: {
        id: 'yas',
        ad: 'Grupo',
        liste: [
          { d: 'bebek', ad: 'Lactante (1–12 meses)' },
          { d: 'term', ad: 'Neonato a término' },
          { d: 'prem', ad: 'Prematuro' },
          { d: 'cocuk', ad: 'Niño mayor' }
        ]
      },
      param: [
        { id: 'kg', ad: 'Peso', min: 2, max: 50, adim: 0.5, deger: 5, ondalik: 1, birim: ' kg' },
        { id: 'aclik', ad: 'Tiempo de ayuno', min: 0, max: 8, adim: 1, deger: 4, ondalik: 0, birim: ' h' }
      ],
      ciz: function (S, t, p) {
        var kg = Number(p.kg) || 5;
        var aclik = Number(p.aclik) || 0;
        var yas = p.yas || 'bebek';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);

        var idame = Math.round(idame421(kg));
        var acik = Math.round(idame * aclik);
        var s1 = Math.round(idame + acik * 0.5);
        var s2 = Math.round(idame + acik * 0.25);

        var ebvPerKg = yas === 'prem' ? 100 : (yas === 'term' ? 87.5 : (yas === 'bebek' ? 80 : 70));
        var ebvAd = yas === 'prem' ? '100' : (yas === 'term' ? '85–90' : (yas === 'bebek' ? '80' : 'adulto 65–75'));
        var ebv = Math.round(kg * ebvPerKg);
        var hctHedef = (yas === 'prem' || yas === 'term') ? 'hasta 40% (prematuro/neonato enfermo)' : (yas === 'cocuk' ? '20–26% (sano)' : 'libro sin umbral específico');
        var siviOneri = yas === 'prem' ? 'D5 1/4 SF (carga de Na limitada) · glucosa 6–8 mg/kg/min'
          : (yas === 'term' ? 'D5 1/4 SF (carga de Na limitada) · glucosa 6 mg/kg/min' : 'D5 1/2 SF + 20 KCl · Para el déficit: lactato de Ringer/SF 1/2');
        var tdpDoz = Math.round(kg * 10) + '–' + Math.round(kg * 15) + ' mL';
        var plkUnite = (kg / 10).toFixed(1).replace('.', ',') + ' U';

        if (dar) {
          return [
            S.kutu(14, 14, 332, 84, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Mantenimiento 4-2-1 y déficit de ayuno', 'Mant.: ' + idame + ' mL/h · Déficit total: ' + acik + ' mL', '1.ª h: ' + s1 + ' mL/h · 2.ª–3.ª h: ' + s2 + ' mL/h'] }),
            S.kutu(14, 112, 332, 82, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Elección del líquido y advertencia sobre la glucosa', siviOneri, '¡No administre bolos de glucosa! Hiperglucemia↑'] }),
            S.kutu(14, 208, 332, 80, { dolgu: 'crit-soft', renk: 'crit', yazi: ['VSE (~' + ebv + ' mL) y pérdida masiva', 'Hto diana: ' + hctHedef, 'PFC/Plaq: ' + tdpDoz + ' · Plaq/Crio: ' + plkUnite] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Mantenimiento 4:2:1 y déficit 50–25–25%', 'Mant. horario: ' + idame + ' mL/h', acik + ' mL déficit → 1.ª h: ' + s1 + ' | 2.ª–3.ª h: ' + s2 + ' mL/h', '¡Hipotensión sin taquicardia en la deshidratación!'] }),
          S.kutu(330, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Volemia y transfusión (' + kg + ' kg)', 'VSE (' + ebvAd + ' mL/kg): ~' + ebv + ' mL', 'Hto diana: ' + hctHedef, 'PFC/Plaq: ' + tdpDoz + ' · Plaq/Crio: ' + plkUnite] }),
          S.kutu(60, 146, 520, 78, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Tipo de líquido y tercer espacio (atraumático 0–2 frente a traumático 6–10 mL/kg/h de lactato de Ringer)', siviOneri + ' · Sobrecarga: se borra el pliegue del párpado, Na↓'] })
        ].join('');
      },
      metin: function (p) {
        var kg = Number(p.kg) || 5;
        var aclik = Number(p.aclik) || 0;
        var idame = Math.round(idame421(kg));
        var acik = Math.round(idame * aclik);
        var s1 = Math.round(idame + acik * 0.5);
        var s2 = Math.round(idame + acik * 0.25);
        return kg + ' kg, ' + aclik + ' h de ayuno: mant. ' + idame + ' mL/h, déficit ' + acik + ' mL → en la 1.ª h ' + s1 + ' mL, en la 2.ª y la 3.ª h ' + s2 + ' mL en cada una (no se administran bolos de glucosa) [[K7 s. 1702–1703]].';
      }
    });
  }

  function mountKaudal(el) {
    if (!window.SEKIL) return;
    SEKIL.cizim(el, {
      baslik: 'Anatomía de la anestesia caudal pediátrica y técnica de avance de la aguja',
      giris: 'Haga clic en los puntos para examinar, sobre un corte sagital esquemático lumbosacro pediátrico, el extremo del saco dural y la entrada segura de la aguja caudal [[K7 s. 1704–1705]].',
      gorunumler: [
        {
          ad: 'Corte sagital',
          resim: '../img/klinik/19c-kaudal.webp',
          en: 1024,
          boy: 683, kirp: [114, 0, 800, 683],
          noktalar: [
            {
              x: 521,
              y: 296,
              ad: 'Polo caudal del saco dural',
              metin: 'Tras atravesar la membrana sacrococcígea, la aguja se avanza solo unos milímetros para no entrar en el saco dural; la aspiración confirma la ausencia de LCR [[K7 s. 1704]].'
            },
            {
              x: 528,
              y: 410,
              ad: 'Espacio epidural caudal y punta de la aguja',
              metin: 'Al entrar en el espacio epidural con una aguja de 22G de bisel corto, se aspira para comprobar si se obtiene sangre o LCR y se descarta la colocación intravenosa con una dosis de prueba de 2 mL con adrenalina 1:200.000 (ausencia de taquicardia) [[K7 s. 1704–1705]].'
            },
            {
              x: 551,
              y: 482,
              ad: 'Ligamento sacrococcígeo (membrana) («chasquido»)',
              metin: 'La aguja atraviesa el ligamento con un característico «chasquido» (resalte); si se usa la pérdida de resistencia, la jeringa debe llenarse con suero salino y no con aire para evitar la embolia gaseosa [[K7 s. 1704]].'
            },
            {
              x: 574,
              y: 423,
              ad: 'Hiato sacro y límite del cuerno sacro posterior',
              metin: 'La infección, la coagulopatía o una anomalía anatómica alrededor del hiato sacro contraindican el bloqueo caudal; el procedimiento se realiza en decúbito lateral bajo anestesia ligera [[K7 s. 1704]].'
            },
            {
              x: 465,
              y: 414,
              ad: 'Cuerpo anterior del sacro',
              metin: 'Si no se reduce el ángulo de la aguja justo después de atravesar la membrana, puede penetrarse en el cuerpo óseo anterior del sacro [[K7 s. 1704]].'
            },
            {
              x: 613,
              y: 516,
              ad: 'Ángulo de entrada de la aguja de 22G y volumen del fármaco',
              metin: 'Bupivacaína al 0,125–0,25% o ropivacaína al 0,2%: bloqueo sacro 0,5 mL/kg, torácico medio 1,25 mL/kg (efecto de 4–12 h); con una sola dosis la retención urinaria no es un problema [[K7 s. 1705]].'
            }
          ]
        }
      ]
    });
  }

  function mountSedasyon(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Manejo de la sedación pediátrica en procedimientos dentro y fuera del quirófano',
      secenek: {
        id: 'sec',
        ad: 'Tema',
        liste: [
          { d: 'standart', ad: 'Estándar y riesgos' },
          { d: 'ajanlar', ad: 'Comparación de fármacos' },
          { d: 'goruntu', ad: 'Imagen y TCI' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'standart';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'standart') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Espectro de sedación (¡mismo estándar!)', 'Ansiólisis → moderada → profunda → anestesia general', 'Ayuno, preparación y monitorización exactamente iguales'] }),
              S.kutu(14, 108, 332, 80, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Complicaciones más comunes', 'Moderada/profunda: obstrucción de la vía aérea + hipoventilación', 'Profunda/general: depresión cardiovascular'] }),
              S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Alerta: varios fármacos', 'Por la depresión respiratoria y CV sinérgica', 'deben reducirse las dosis si se usa más de un agente'] })
            ].join('');
          }
          return [
            S.kutu(18, 24, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Obligatoriedad del mismo estándar de seguridad', 'Imagen, broncoscopia, endoscopia, cateterismo', 'Sedación moderada/profunda = estándar de la anestesia general', '(Ayuno · Evaluación preoperatoria · Monitor · URPA)'] }),
            S.kutu(330, 24, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Sedación: riesgos más comunes', 'Moderada/profunda: obstrucción de la vía aérea,', 'hipoventilación y desaturación de oxígeno', 'Sedación profunda: depresión cardiovascular'] }),
            S.kutu(60, 146, 520, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Regla de combinación: si se administran varios sedantes juntos, reduzca las dosis por la depresión respiratoria/CV sinérgica'] })
          ].join('');
        }
        if (sec === 'ajanlar') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Hidrato de cloral (25–100 mg/kg VO/rectal)', 'Inicio lento (≤60 min) · Semivida de 8–11 h', 'Riesgo de arritmia con dosis altas → MALA ELECCIÓN'] }),
              S.kutu(14, 110, 332, 78, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Midazolam (0,5 VO / 0,1–0,15 IV mg/kg)', 'Mayor ventaja: se revierte con flumazenilo', 'Debe reducirse la dosis si se combina con otros agentes'] }),
              S.kutu(14, 202, 332, 74, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Propofol (el sedante-hipnótico más útil)', '¡No está aprobado para la sedación en la UCI pediátrica!', 'Solo equipo con formación en anestesia general + O2/monitorización'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Agente que debe evitarse: hidrato de cloral', '25–100 mg/kg VO/rectal · Inicio del efecto ≤60 min', 'Semivida larga (8–11 h) → somnolencia prolongada', '¡Tendencia a la arritmia cardiaca en la sedación moderada!'] }),
            S.kutu(330, 22, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Preferidos: midazolam y propofol', 'Midazolam 0,5 VO / 0,1–0,15 IV (¡flumazenilo!)', 'Propofol, con diferencia el agente más útil (compatible con ML)', 'No aprobado en la UCI ni sin formación en anestesia'] }),
            S.kutu(60, 146, 520, 74, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Monitorización obligatoria: con propofol y con todos los agentes son imprescindibles el aporte de O2 y la vigilancia estrecha de la vía aérea/ventilación'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Dexmedetomidina intranasal (imagen)', 'En lactantes sin acceso IV o que no lo necesitan', 'es muy útil para estudios de imagen sin movimiento'] }),
            S.kutu(14, 110, 332, 80, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Propofol controlado por ordenador (Diprifusor)', 'Fuera de EE. UU., se usa a menudo para la sedación', 'con una bomba TCI que mantiene la concentración objetivo'] }),
            S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['ML y tolerancia de la vía aérea', 'Con dosis altas de propofol, la ML suele', 'ser bien tolerada'] })
          ].join('');
        }
        return [
          S.kutu(18, 24, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Estudios de imagen en un lactante sin vía IV', 'La dexmedetomidina intranasal es práctica y sin agujas', 'Permite mantener inmóviles a los lactantes', 'bajo sedación, sobre todo en RM/TC · Se vigilan las constantes vitales'] }),
          S.kutu(330, 24, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Diprifusor TCI y apoyo con ML', 'Fuera de EE. UU., bombas Diprifusor con concentración objetivo en el sitio de efecto', 'Las dosis altas de propofol permiten tolerar fácilmente la ML', 'O2 suplementario + vigilancia de la vía aérea/ventilación obligatorios'] }),
          S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Cuidados tras el procedimiento: la recuperación tras la sedación se realiza con los mismos estándares de URPA que tras la anestesia general'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'standart';
        if (sec === 'standart') return 'En la sedación moderada y profunda rigen las mismas reglas de ayuno, preparación y monitorización que en la anestesia general [[K7 s. 1706]].';
        if (sec === 'ajanlar') return 'El hidrato de cloral es una mala elección por su semivida de 8–11 h y el riesgo de arritmia; el propofol solo debe administrarlo un equipo con formación en anestesia [[K7 s. 1707]].';
        return 'La dexmedetomidina intranasal es eficaz en los estudios de imagen de lactantes sin acceso IV [[K7 s. 1707]].';
      }
    });
  }

  function mountLaringospazm(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 248],
      vbDar: [360, 300],
      baslik: 'Prevención del laringospasmo y algoritmo de tratamiento urgente paso a paso',
      oto: false,
      adimlar: [
        {
          ad: '1. Riesgo y extubación',
          metin: 'Aparece por estimulación del nervio laríngeo superior en ~1:50 anestesias (sobre todo en lactantes de 1–3 meses; infección respiratoria alta y tabaquismo pasivo↑). El plano superficial entre el despertar completo y la extubación profunda es el más peligroso [[K7 s. 1708]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 84, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mecanismo y grupo de alto riesgo', 'Estimulación del nervio laríngeo superior → espasmo de la laringe', 'Frecuencia: ~1:50 anestesias · Más frecuente: lactante de 1–3 meses', 'Desencadenante: infección respiratoria alta reciente + tabaquismo pasivo'] }),
                S.kutu(14, 114, 332, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['La extubación segura se hace en los dos extremos', '• Completamente despierto (ojos abiertos)', '• Plano profundo (respira espontáneamente, no tose)'] }),
                S.kutu(14, 212, 332, 74, { dolgu: 'crit-soft', renk: 'crit', yazi: ['PLANO MÁS PELIGROSO: ¡intermedio/superficial!', 'En este intervalo se evita extubar'] })
              ].join('');
            }
            return [
              S.kutu(18, 24, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Fisiopatología e incidencia', 'Estimulación del nervio laríngeo superior → espasmo involuntario', 'En niños ~1:50 · Más frecuente en lactantes de 1–3 meses', 'Riesgo: infección respiratoria alta reciente + tabaquismo pasivo'] }),
              S.kutu(330, 24, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Momento de la extubación (quirófano/URPA)', 'O COMPLETAMENTE DESPIERTO (al abrir los ojos) o', 'BAJO ANESTESIA PROFUNDA (respiración espontánea, sin tos ni deglución)', 'No hay superioridad demostrada entre ambos protocolos'] }),
              S.kutu(60, 148, 520, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Regla crítica: ¡evite extubar en el plano superficial entre la anestesia profunda y el despertar completo!'] })
            ].join('');
          }
        },
        {
          ad: '2. Maniobras y fármacos',
          metin: 'El primer paso es la ventilación con presión positiva suave + subluxación mandibular (avance mandibular); si no se resuelve, se profundiza con propofol IV y se administra lidocaína IV (1–1,5 mg/kg) [[K7 s. 1708]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 80, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Paso 1: apertura mecánica y física', 'Ventilación con presión positiva suave', '+ subluxación mandibular marcada (avance mandibular)'] }),
                S.ok([[180, 94], [180, 118]], { renk: 'warn' }),
                S.kutu(14, 118, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Paso 2: profundizar la anestesia', 'Si no hay respuesta, profundice con un bolo de propofol IV', 'o administre lidocaína IV (1–1,5 mg/kg)'] }),
                S.kutu(14, 214, 332, 72, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Posición de seguridad en la recuperación (URPA)', 'Coloque al niño somnoliento en decúbito lateral + padres a su lado'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 284, 104, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Paso 1: intervención conservadora', 'Ventilación con presión positiva suave', '+ Subluxación mandibular (avance mandibular)', '(el orden es didáctico; el libro enumera opciones)'] }),
              S.ok([[302, 80], [336, 80]], { renk: 'warn' }),
              S.kutu(336, 28, 286, 104, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Paso 2: profundización farmacológica', 'Profundizar la anestesia con propofol IV', 'y/o lidocaína IV (1–1,5 mg/kg)', 'Si no hay respuesta, relajante muscular (paso 3)'] }),
              S.kutu(60, 156, 520, 72, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Seguridad en la URPA: ¡coloque al niño somnoliento en decúbito LATERAL para que las secreciones fluyan lejos de las cuerdas vocales!'] })
            ].join('');
          }
        },
        {
          ad: '3. Rescate con relajante muscular',
          metin: 'Si fallan las medidas conservadoras: succinilcolina IV (0,5–1 mg/kg) o rocuronio (0,4 mg/kg) + ventilación controlada; sin vía IV, succinilcolina IM (4–6 mg/kg) con atropina [[K7 s. 1708]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 86, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Paso 3 (con vía IV): parálisis', 'Succinilcolina IV (0,5–1 mg/kg) O', 'rocuronio IV (0,4 mg/kg) + VPP controlada'] }),
                S.ok([[180, 100], [180, 124]], { renk: 'crit' }),
                S.kutu(14, 124, 332, 86, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Paso 3 (sin vía IV): rescate IM', 'Si las medidas conservadoras no bastan:', 'Succinilcolina IM (4–6 mg/kg) + atropina'] }),
                S.kutu(14, 224, 332, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Despertar en la URPA: la familia junto al niño reduce la ansiedad'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 292, 106, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Rescate intravenoso (parálisis + VPP)', 'Succinilcolina IV: 0,5–1 mg/kg (resolución rápida del espasmo)', 'o rocuronio IV: 0,4 mg/kg', 'Después se asegura la ventilación controlada'] }),
              S.kutu(330, 28, 292, 106, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Sin vía venosa (alternativa IM)', 'Si fracasan los métodos conservadores:', 'Succinilcolina IM (4–6 mg/kg) + atropina', '(alternativa aceptable)'] }),
              S.kutu(60, 156, 520, 70, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Psicología del despertar: cuando el niño empieza a recuperar la conciencia, la presencia de los padres a su lado reduce la ansiedad'] })
            ].join('');
          }
        }
      ]
    });
  }

  function mountKrupAgri(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 292],
      baslik: 'Tratamiento del crup tras la intubación y protocolos de analgesia multimodal pediátrica',
      secenek: {
        id: 'sec',
        ad: 'Capítulo',
        liste: [
          { d: 'krup', ad: 'Crup postintubación' },
          { d: 'agri', ad: 'Multimodal y PCA' },
          { d: 'epi', ad: 'Infusión epidural' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'krup';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'krup') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 86, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Factores de riesgo de crup (edema cricoideo)', '1–4 años · Tubo grande (sin fuga a 10–25 cm)', 'Reintubación · Cabeza-cuello · Movimiento del tubo'] }),
              S.kutu(14, 114, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Diferencia temporal (laringospasmo frente a crup)', 'Laringospasmo, inmediato; el crup se desarrolla en ≤3 h'] }),
              S.kutu(14, 202, 332, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Prevención y tto. eficaz', 'Prevención: dexametasona IV 0,25–0,5 mg/kg', 'Tratamiento: adrenalina racémica nebulizada (2,25%)'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Factores de riesgo de crup (región cricoidea)', '1–4 años · Tubo sin fuga a 10–25 cm H2O', 'Intentos repetidos de intubación · Cirugía prolongada o de cabeza y cuello', 'Tos / movimiento de la cabeza con el tubo colocado'] }),
            S.kutu(330, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Momento y tratamiento específico', 'Más tardío que el laringospasmo, casi siempre aparece en ≤3 h', 'Prevención: dexametasona IV 0,25–0,5 mg/kg', 'Tratamiento: 0,25–0,5 mL de adrenalina racémica al 2,25% (+2,5 mL de suero fisiológico)'] }),
            S.kutu(60, 146, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Elección del tubo para prevenir el crup: con un tubo del tamaño adecuado, una ligera fuga de gas a 10–25 cm H2O reduce el riesgo de crup'] })
          ].join('');
        }
        if (sec === 'agri') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 88, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Opioides parenterales y apoyo multimodal', 'Fentanilo 1–2 mcg/kg · Morfina 0,05–0,1 mg/kg', 'Hidromorfona 15 mcg/kg · Ketorolaco 0,5–0,75 mg/kg', '+ dexmedetomidina IV + paracetamol'] }),
              S.kutu(14, 110, 332, 84, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Analgesia controlada por el paciente (¡≥5 años!)', 'Bloqueo de 10 min: morfina 20 mcg/kg | hidromorfona 5 mcg/kg', '¡La infusión basal aumenta la depresión respiratoria!'] }),
              S.kutu(14, 208, 332, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Otras vías', 'Morfina SC posible · Controlada por enfermería/padres: controvertida'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Pauta parenteral con ahorro de opioides', 'Fentanilo 1–2 mcg/kg · Morfina 0,05–0,1 mg/kg', 'Hidromorfona 15 mcg/kg (también morfina subcutánea)', 'Ketorolaco 0,5–0,75 mg/kg + dexmed. + paracetamol'] }),
            S.kutu(330, 22, 292, 102, { dolgu: 'clin-soft', renk: 'clin', yazi: ['PCA (incluso desde los 5 años)', 'Bloqueo de 10 min: morfina 20 | hidromorfona 5 mcg/kg', 'Basal 0–12 / 0–3 mcg/kg/h: depr. respiratoria↑', 'La analgesia controlada por enfermería/padres es habitual y controvertida'] }),
            S.kutu(60, 146, 520, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Principio multimodal: la técnica regional + paracetamol/ketorolaco/dexmedetomidina reducen la necesidad de opioides'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 84, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Mezclas para la analgesia epidural', 'Bupivacaína al 0,1–0,125% o ropivacaína al 0,1–0,2%', '+ fentanilo 2–2,5 mcg/mL (o morfina/hidromorfona)'] }),
            S.kutu(14, 112, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Velocidad de infusión y posición del catéter', 'Según el nivel del catéter y el peso: 0,1–0,4 mL/kg/h'] }),
            S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Catéteres periféricos continuos', 'Se eligen con menos frecuencia en niños que en adultos'] })
          ].join('');
        }
        return [
          S.kutu(18, 24, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Mezcla de anestésico local + opioide', 'Bupivacaína al 0,1–0,125% o ropivacaína al 0,1–0,2%', '+ 2–2,5 mcg/mL de fentanilo (o morfina/hidromorfona)'] }),
          S.kutu(330, 24, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Velocidad de infusión y catéteres nerviosos', 'Velocidad recomendada: 0,1–0,4 mL/kg/h', '(según el nivel del catéter, el peso y la concentración)'] }),
          S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Comparación: las infusiones continuas de bloqueo nervioso periférico se usan con menos frecuencia en niños que en adultos'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'krup';
        if (sec === 'krup') return 'El crup postintubación aparece en ≤3 h; para la prevención se usa dexametasona IV (0,25–0,5 mg/kg) y para el tratamiento, adrenalina racémica nebulizada [[K7 s. 1708–1709]].';
        if (sec === 'agri') return 'La PCA puede usarse desde los 5 años (con bloqueo de 10 min, morfina 20 mcg/kg o hidromorfona 5 mcg/kg); la infusión basal aumenta la depresión respiratoria [[K7 s. 1709]].';
        return 'La infusión epidural posoperatoria se administra con bupivacaína al 0,1–0,125%/ropivacaína al 0,1–0,2% + fentanilo 2–2,5 mcg/mL a 0,1–0,4 mL/kg/h [[K7 s. 1709]].';
      }
    });
  }

  window.VIZ = window.VIZ || {};
  window.VIZ.kl19c_sivi_hesap = mountSiviHesap;
  window.VIZ.kl19c_kaudal = mountKaudal;
  window.VIZ.kl19c_sedasyon = mountSedasyon;
  window.VIZ.kl19c_laringospazm = mountLaringospazm;
  window.VIZ.kl19c_krup_agri = mountKrupAgri;
})();
