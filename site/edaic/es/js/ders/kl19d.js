(function () {
  'use strict';

  function mountPremVolv(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Prematuridad, umbrales de apnea posoperatoria y manejo de la malrotación/vólvulo',
      secenek: {
        id: 'sec',
        ad: 'Estado',
        liste: [
          { d: 'rop', ad: 'Prematuridad y ROP' },
          { d: 'apne', ad: 'Control apnea (EPC)' },
          { d: 'volv', ad: 'Vólvulo y SCA' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'rop';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'rop') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Prematuridad (<37 sem) vs PEG (percentil <5)', 'SDR (surfactante), DBP, DAP → ICC, ECN, HIC', 'Kernicterus, hipotermia, anomalías congénitas↑'] }),
              S.kutu(14, 106, 332, 84, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Retinopatía del prematuro (ROP) y O2', 'El O2 fluctuante puede dañar más que el O2 alto', 'EPC <44 sem: vigilar SpO2 · mantener PaO2 60–80 mm Hg'] }),
              S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Elección anestésica y protección frente a CMV', 'Anestesia con opioides (menos depresión por volátiles)', 'Solo CH leucorreducidos (prevención de CMV)'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 100, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Fragilidad orgánica en la prematuridad (<37 sem)', 'Se distingue del PEG (peso < percentil 5) · la mayoría <1000 g', 'SDR (surfactante exógeno), apnea, DBP, cortocircuito del DAP', 'ECN, HIC, hipotermia, infección, kernicterus'] }),
            S.kutu(330, 22, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['ROP y titulación de oxígeno (EPC <44 sem)', 'El O2 fluctuante puede dañar más que el O2 excesivo', 'PaO2 normal 60–80 mm Hg · mezclar aire/O2', 'Una FiO2 excesiva aumenta el riesgo de enfermedad pulmonar crónica'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Protección anestésica y sanguínea: anestesia con opioides + solo CH leucorreducidos (prevención de CMV)'] })
          ].join('');
        }
        if (sec === 'apne') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Apnea posoperatoria (EPC <50 / 60 semanas)', 'Episodios de apnea obstructiva + central en las primeras 24 h', 'Riesgos: baja edad gestacional, anemia <30%, hipotermia, sepsis'] }),
              S.kutu(14, 110, 332, 84, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Umbrales de aplazamiento y vigilancia obligatoria', 'Aplazar lo electivo: EPC ≥50 sem (DBP/apnea: 6 meses)', '<50 sem: SpO2 12–24 h · 50–60 sem: ≥2 h en URPA'] }),
              S.kutu(14, 208, 332, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Profilaxis farmacológica de la apnea', 'La cafeína IV (10 mg/kg) o la aminofilina reducen el riesgo'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Factores de riesgo de apnea posoperatoria', 'EPC <50 (o <60) semanas: apnea hasta 24 h', 'Baja edad gestacional al nacer · Anemia <30%', 'Hipotermia · Sepsis · Anomalía neurológica'] }),
            S.kutu(330, 22, 292, 100, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Observación obligatoria y momento de la cirugía', 'Aplazar lo electivo: EPC ≥50 sem (6 meses en DBP/apnea)', 'Si es precoz, <50 sem: monitorizar SpO2 12–24 h', 'EPC 50–60 sem: observación estrecha ≥2 h en la URPA'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Profilaxis: la cafeína IV (10 mg/kg) o la aminofilina IV reducen el riesgo de apnea posoperatoria'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Malrotación (1:500) y vólvulo del intestino medio', '1/3 en la primera semana · Mortalidad de hasta el 25%', 'Vómito bilioso, acidosis, shock, diarrea sanguinolenta (infarto)'] }),
            S.kutu(14, 106, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Manejo anestésico (¡verdadera urgencia quirúrgica!)', 'SNG/SOG + líquidos/sangre + corregir acidosis · ISR / despierto', 'Anestesia con opioides + vía arterial/central'] }),
            S.kutu(14, 202, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Síndrome compartimental abdominal (SCA)', 'Ventilación↓, retorno venoso↓, LRA → Cierre diferido', '+ laparotomía de revisión a las 24–48 h'] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 100, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Cuadro clínico (mortalidad hasta el 25%)', 'Giro alrededor de la AMS (1:500) · 1/3 en la primera semana', 'Vómito bilioso · Distensión · Acidosis metabólica', 'Diarrea sanguinolenta = infarto intestinal · Radiografía digestiva alta'] }),
          S.kutu(330, 22, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Estrategia perioperatoria urgente', 'Descompresión SNG/SOG · Antibiótico · Líquidos/sangre', 'ISR (o intubación despierto) · Anestesia con opioides', 'Vía arterial/central · Ventilación posoperatoria'] }),
          S.kutu(60, 144, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Problema del cierre: si el edema intestinal causa SCA, cierre fascial tardío + laparotomía de revisión a las 24–48 h'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'rop';
        if (sec === 'rop') return 'En los prematuros se evita el O2 fluctuante por la ROP (PaO2 60–80 mm Hg, SpO2 continua con EPC <44 sem) y solo se transfunde sangre leucorreducida [[K7 s. 1710–1711]].';
        if (sec === 'apne') return 'Con EPC <50 semanas la vigilancia de SpO2 durante 12–24 h es obligatoria (50–60 sem ≥2 h en la URPA); la cafeína IV (10 mg/kg) reduce el riesgo de apnea [[K7 s. 1711]].';
        return 'El vólvulo es una urgencia quirúrgica con un 25% de mortalidad: requiere ISR/intubación despierto, corrección de la acidosis y, si hay edema, cierre diferido + laparotomía de revisión a las 24–48 h [[K7 s. 1712]].';
      }
    });
  }

  function mountCdhTef(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 248],
      vbDar: [360, 300],
      baslik: 'Manejo de la hernia diafragmática congénita (HDC) y de la fístula traqueoesofágica (FTE)',
      oto: false,
      adimlar: [
        {
          ad: '1. HDC: fisiología y ventilación',
          metin: 'En la HDC (90% Bochdalek izquierda), el deterioro se debe sobre todo a hipoplasia pulmonar e hipertensión pulmonar (40–50% de mortalidad); en la estabilización se aplican PIP <30 cm H2O, VAFO, NOi y, si es necesario, ECMO VA [[K7 s. 1713–1714]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['HDC (90% Bochdalek izq. · 1:3000–5000)', 'Hipoxemia + abdomen excavado + intestino en el tórax', 'Problema central: hipoplasia pulmonar + HTP (40–50% mort.)'] }),
                S.kutu(14, 110, 332, 86, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Estabilización (objetivo antes de la cirugía)', 'Presión limitada / VAFO · NOi · ECMO VA', 'Permisiva: PaCO2 posductal <65, SpO2 >85%'] }),
                S.kutu(14, 210, 332, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Reglas de ventilación intraoperatoria', 'Poner SNG · No dar VPP alta · ¡N2O CONTRAINDICADO!', 'Presión máxima (PIP) <30 cm H2O · GSA preductal'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Fisiopatología (90% Bochdalek izquierda)', 'Hipoxemia · Abdomen excavado · Intestino en el tórax', 'Hipoplasia pulmonar + HTP (más grave que el efecto de masa)', 'Casi siempre se asocia malrotación intestinal'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Estabilización y cuidados intensivos', 'Hipercapnia permisiva (<65) + SpO2 preductal >85%', 'VAFO · NO inhalado (sin mayor supervivencia) · ECMO VA', 'La cirugía intrauterina prenatal no mejora el resultado'] }),
              S.kutu(60, 146, 520, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Regla anestésica: descompresión SNG · Intubación sin relajante · N2O PROHIBIDO · ¡PIP <30 cm H2O!'] })
            ].join('');
          }
        },
        {
          ad: '2. Alerta de neumotórax en la HDC',
          metin: 'En la reparación de la HDC, un descenso brusco de la distensibilidad, la presión arterial o la SpO2 indica neumotórax contralateral (en general derecho) (¡tubo torácico!); tras la reparación, insuflar de forma agresiva el pulmón hipoplásico es perjudicial [[K7 s. 1714]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 86, { dolgu: 'crit-soft', renk: 'crit', yazi: ['¡Descenso súbito de distensibilidad, PA y oxigenación!', 'Alerta de neumotórax contralateral (en general DERECHO)', 'Tratamiento urgente: colocar de inmediato un tubo torácico'] }),
                S.ok([[180, 100], [180, 124]], { renk: 'crit' }),
                S.kutu(14, 124, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Prohibido expandir el pulmón tras la reparación', 'El intestino se baja al abdomen por incisión subcostal', 'Insuflar a la fuerza el pulmón ipsilateral es PERJUDICIAL'] }),
                S.kutu(14, 220, 332, 66, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Pronóstico: grado de hipoplasia pulmonar y de anomalías asociadas'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 292, 104, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Escenario de colapso súbito intraoperatorio', 'Distensibilidad ↓ + Presión arterial ↓ + SpO2 ↓', '= NEUMOTÓRAX CONTRALATERAL (en general derecho)', 'Solución urgente: ¡tubo torácico inmediato en el lado contrario!'] }),
              S.kutu(330, 28, 292, 104, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Regla de oro tras la reducción quirúrgica', 'Incisión subcostal del lado afectado + diafragma', '¡Forzar la insuflación del pulmón hipoplásico', 'ipsilateral es PERJUDICIAL!'] }),
              S.kutu(60, 156, 520, 70, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Vigilancia: si no hay catéter arterial umbilical, la GSA se toma SIEMPRE de una arteria PREDUCTAL'] })
            ].join('');
          }
        },
        {
          ad: '3. FTE tipo IIIB y posición del TET',
          metin: 'El 90% de las FTE son tipo IIIB (3 C + VATER/VACTERL). Antes de la intubación está prohibida la VPP; la posición ideal de la punta del TET es distal a la fístula / proximal a la carina, y el estetoscopio precordial en la axila izquierda permite detectar los efectos de la retracción [[K7 s. 1714–1716]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['FTE tipo IIIB (90%) + 3 C y VATER/VACTERL', 'Saco superior ciego + fístula traqueal inferior (el estómago se distiende)', 'Cabeza elevada · Aspirar el saco superior · Tratar la neumonía'] }),
                S.kutu(14, 110, 332, 86, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Objetivo de vía aérea (¡PROHIBIDA la VPP antes de intubar!)', '¡Por lo general, intubación despierto, sin paralizante!', 'Punta del TET: DISTAL A LA FÍSTULA — PROXIMAL A LA CARINA'] }),
                S.kutu(14, 210, 332, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Toracotomía extrapleural derecha (decúbito lateral izq.)', 'Estetoscopio en la axila izq. (compresión del bronquio principal↓SpO2)', 'Posop: PROHIBIDAS la extensión del cuello y la sonda esofágica'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Tipo IIIB (90%) y preparación preoperatoria', '3 C en inglés al alimentarse (atragantamiento, tos, cianosis)', 'VATER / VACTERL (cardiaca, vertebral, anal, de extremidades)', 'Cabeza elevada + aspiración del saco + gastrostomía con anestesia local'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Intubación y monitorización en la toracotomía', 'Sin VPP previa · Intubar despierto, sin paralizante', 'Punta del TET: distal a la fístula, proximal a la carina', 'Estetoscopio en axila izq. + vía arterial en toracotomía derecha'] }),
              S.kutu(60, 146, 520, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Protección posoperatoria: ¡la extensión del cuello y la aspiración/instrumentación del esófago rompen la anastomosis!'] })
            ].join('');
          }
        }
      ]
    });
  }

  function mountKarin(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Manejo de los defectos de la pared abdominal (onfalocele/gastrosquisis) y de la estenosis pilórica',
      secenek: {
        id: 'sec',
        ad: 'Patología',
        liste: [
          { d: 'duvar', ad: 'Onfalocele vs gastrosquisis' },
          { d: 'silo', ad: 'Umbrales del silo Silastic' },
          { d: 'pilor', ad: 'Estenosis pilórica y aciduria' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'duvar';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'duvar') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Onfalocele (base del ombligo · CON SACO)', 'Con frecuencia asociado a trisomía 21, HDC,', 'anomalías cardiacas y vesicales'] }),
              S.kutu(14, 110, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Gastrosquisis (lateral · SIN SACO)', 'Suele ser un hallazgo aislado, pero al no tener saco,', '¡hipotermia, infección y deshidratación graves!'] }),
              S.kutu(14, 206, 332, 70, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Plan común: cesárea electiva sem 38 + reparación urgente', 'Descompresión con SNG · No usar N2O · Relajante muscular'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Rasgos del onfalocele', 'Localización: base del ombligo · CON SACO HERNIARIO', 'Anomalías asociadas frecuentes: trisomía 21, HDC,', 'malformaciones cardiacas y vesicales'] }),
            S.kutu(330, 22, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Rasgos de la gastrosquisis', 'Localización: lateral al ombligo · SIN SACO', 'Con frecuencia aislada; pero al no tener saco', 'la hipotermia, la infección y la deshidratación son más graves'] }),
            S.kutu(60, 142, 520, 76, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Anestesia: descompresión SNG preop · Evitar N2O · Se necesita relajación muscular al reducir el intestino'] })
          ].join('');
        }
        if (sec === 'silo') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['¿Por qué es peligroso el cierre primario?', 'El cierre en un solo tiempo puede causar', 'síndrome compartimental abdominal (SCA)'] }),
              S.kutu(14, 104, 332, 96, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Umbrales para el cierre por etapas con «silo» de Silastic', '• Presión intragástrica o intravesical > 20 cm H2O', '• Presión inspiratoria máxima (PIP) > 35 cm H2O', '• CO2 al final de la espiración > 50 mm Hg'] }),
              S.kutu(14, 214, 332, 64, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Posop: 1–2 días intubado en la UCI para el destete'] })
            ].join('');
          }
          return [
            S.kutu(18, 24, 292, 100, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Riesgo del cierre en un solo tiempo vs silo', 'Como el cierre primario puede causar SCA, a menudo', 'no se recomienda; puede ser necesario un «silo»', 'de Silastic temporal y el cierre completo unos días después'] }),
            S.kutu(330, 24, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['3 criterios recomendados para el cierre por etapas', '1) Presión intragástrica / intravesical > 20 cm H2O', '2) Presión inspiratoria máxima (PIP) > 35 cm H2O', '3) CO2 al final de la espiración (EtCO2) > 50 mm Hg'] }),
            S.kutu(60, 146, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Curso posoperatorio: el recién nacido sigue intubado y se desteta del ventilador en la UCI en 1–2 días'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Cuadro metabólico (¡NUNCA cirugía urgente!)', 'Vómitos → pérdida de K+, Cl-, H+, Na+ → alcalosis', '¡En fase tardía, aciduria paradójica por conservar Na+!'] }),
            S.kutu(14, 110, 332, 84, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Preparación preop. esencial', 'Corregir con NaCl + KCl en vez de RL', 'Vaciar con SNG/SOG en supino + lateral (¡contraste!)'] }),
            S.kutu(14, 208, 332, 68, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Riesgo posop: por la alcalosis persistente del LCR /', 'arterial, ↑ depresión respiratoria en la URPA'] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Curso de la alcalosis metabólica hipoclorémica', 'Al principio el riñón compensa eliminando NaHCO3', 'Al aumentar la deshidratación/hiponatremia, para retener Na+', 'elimina H+ por la orina = ACIDURIA PARADÓJICA'] }),
          S.kutu(330, 22, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Regla preoperatoria (¡se aplaza la cirugía!)', 'Hidratación completa con NaCl + KCl (¡no RL!)', 'SNG/SOG en supino y lateral + aspiración del contraste', 'Intubación despierto, ISR o inducción inhalatoria en casos seleccionados'] }),
          S.kutu(60, 146, 520, 74, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Aviso en la recuperación: aunque el pH arterial se corrija, la alcalosis persistente del LCR aumenta el riesgo de hipoventilación posop'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'duvar';
        if (sec === 'duvar') return 'En la gastrosquisis, al no haber saco protector, la hipotermia y la deshidratación son más graves; en el onfalocele son frecuentes las anomalías asociadas [[K7 s. 1716]].';
        if (sec === 'silo') return 'Si la presión intragástrica/vesical es >20 cm H2O, la PIP >35 cm H2O o el EtCO2 >50 mm Hg, se hace un cierre por etapas con silo de Silastic [[K7 s. 1716]].';
        return 'La estenosis pilórica no es una urgencia quirúrgica: se corrige el déficit hidroelectrolítico con NaCl y KCl y se vacía el estómago en decúbito supino y lateral; ¡atención a la hipoventilación por alcalosis del LCR posoperatoria! [[K7 s. 1717]].';
      }
    });
  }

  function mountUstHavayolu(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 294],
      baslik: 'Urgencias agudas de la vía aérea superior en niños, amigdalectomía y miringotomía',
      secenek: {
        id: 'sec',
        ad: 'Urgencia',
        liste: [
          { d: 'krup_epig', ad: 'Crup, cuerpo extraño y epiglotitis' },
          { d: 'tonsil', ad: 'Amigdalectomía y hemorragia' },
          { d: 'miringo', ad: 'Miringotomía y pila de botón' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'krup_epig';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'krup_epig') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Crup infeccioso (3 meses–3 años · Subglótico)', 'Tos perruna · Lento · O2, humedad, dexametasona IV 0,25–0,5', 'Adrenalina racémica · Rara vez intubación (fatiga/cianosis)'] }),
              S.kutu(14, 106, 332, 92, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Epiglotitis aguda / supraglotitis (Hib · 2–6 años / adulto)', 'Estridor, sialorrea, disfagia, sedestación · Signo del pulgar en la radiografía', '¡Laringoscopia PROHIBIDA ANTES DE LA INDUCCIÓN · Traqueostomía!', 'Inducción inhalatoria en sedestación + TET 0,5–1 tallas menor (después nasal)'] }),
              S.kutu(14, 212, 332, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Cuerpo extraño (6 meses–5 años): Supraglótico→estridor', 'Subglótico→sibilancias · ¡Una manipulación leve obstruye del todo la vía aérea!'] })
            ].join('');
          }
          return [
            S.kutu(18, 20, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Crup infeccioso y cuerpo extraño', 'Crup (3 meses–3 años): O2 + humedad + adrenalina racémica + dexametasona IV', 'Cuerpo extraño (6 meses–5 años): Superior→estridor, Inferior→sibilancias', 'Arriba inhalación+endoscopia; abajo broncoscopia rígida/flexible'] }),
            S.kutu(330, 20, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Epiglotitis aguda (plan urgente de vía aérea)', 'Estridor, sialorrea, disfonía, prefiere sentarse erguido', 'Traqueostomía preparada de antemano · ¡Laringoscopia PROHIBIDA!', 'Volátil + O2 en sedestación → TET oral 0,5–1 tallas menor (→nasal)'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Peligro común: en la epiglotitis y el cuerpo extraño supraglótico, ¡la estimulación de la vía aérea antes de la inducción puede causar obstrucción completa!'] })
          ].join('');
        }
        if (sec === 'tonsil') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Adenoamigdalectomía (SAOS y tubo RAE)', 'Si hay obstrucción/apnea, SIN paralizante hasta confirmar VPP', 'El tubo RAE / blindado evita el acodamiento por el abrebocas'] }),
              S.kutu(14, 110, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Extubación y vigilancia en URPA (<3 años ingresan)', 'Aspirar el estómago · Extubar DESPIERTO para evitar la aspiración', 'Alarma de sangrado: inquietud, palidez, taquicardia'] }),
              S.kutu(14, 206, 332, 74, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Secuencia clave en la reintervención por sangrado', 'Si no hay obstrucción de la vía aérea: PRIMERO reponer volumen', 'Después vaciar el estómago con SNG + ¡ISR!'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 100, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Inducción y extubación en la amigdalectomía', 'Aplazar la cirugía si hay infección aguda/coagulopatía', 'SAOS/apnea: no dar paralizante hasta confirmar VPP', 'Tubo RAE/blindado · Aspirar estómago · Extubar despierto'] }),
            S.kutu(330, 22, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Reintervención por hemorragia tras amigdalectomía', 'Pérdida oculta de sangre: inquietud, palidez, taquicardia', 'Si no hay obstrucción urgente: PRIMERO reponer volumen intravascular', '¡Después vaciar el estómago con SNG e intubar con ISR!'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Criterio de ingreso: <3 años, apnea del sueño e infección reciente requieren vigilancia hospitalaria la primera noche posoperatoria'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 84, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Aspiración / ingestión de pila de botón de litio', 'Gran diámetro + alto voltaje/corriente → ¡quemadura tisular grave', 'de aparición rápida! Debe extraerse DE INMEDIATO'] }),
            S.kutu(14, 112, 332, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Miringotomía y tubos (10–15 min ambulatorio)', 'Exposición corta: la difusión del N2O al oído medio no es problema', 'En un niño sano, por lo general no hace falta vía IV'] }),
            S.kutu(14, 208, 332, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Vía aérea preferida: mascarilla facial o ML', '(Evita el laringoespasmo por intubación)'] })
          ].join('');
        }
        return [
          S.kutu(18, 24, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Pila de botón como cuerpo extraño (urgencia)', 'El mayor diámetro de las pilas aumentó el riesgo de obstrucción o impactación', 'La pila de litio quema rápido por su alta corriente/voltaje', 'Debe extraerse DE INMEDIATO de la vía aérea o del esófago'] }),
          S.kutu(330, 24, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Miringotomía y tubo de timpanostomía', 'Procedimiento ambulatorio de 10–15 min · Inhalación + mascarilla/ML', 'A diferencia de la timpanoplastia, la difusión del N2O no plantea problemas', 'Sin sangrado y sano: no hace falta acceso IV'] }),
          S.kutu(60, 144, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Situación asociada frecuente: por los antecedentes de otitis recurrente, la IVRS el día de la cirugía es frecuente en estos niños'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'krup_epig';
        if (sec === 'krup_epig') return 'En la epiglotitis la laringoscopia antes de la inducción causa laringoespasmo; se elige la inducción inhalatoria con el paciente sentado, todo preparado para la traqueostomía y un TET 0,5–1 tallas más pequeño [[K7 s. 1718–1719]].';
        if (sec === 'tonsil') return 'En la hemorragia tras amigdalectomía, si la vía aérea no está obstruida, primero se repone el volumen, y después se vacía el estómago con SNG y se aplica ISR [[K7 s. 1720]].';
        return 'Las pilas de botón de litio causan rápidamente quemaduras graves en los tejidos (¡extracción urgente!); en la miringotomía, por su corta duración, la difusión del N2O no es problema [[K7 s. 1718, 1721]].';
      }
    });
  }

  function mountOzel(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 244],
      vbDar: [360, 296],
      baslik: 'Principios anestésicos en el síndrome de Down, la fibrosis quística y la escoliosis',
      oto: false,
      adimlar: [
        {
          ad: '1. Trisomía 21 (Down)',
          metin: 'Destacan el cuello corto, la lengua grande, la estenosis subglótica (¡TET más pequeño de lo previsto para la edad!), la inestabilidad atlantooccipital (¡evitar la flexión del cuello al intubar!) y el 40% de CC (¡vía IV sin burbujas de aire!) [[K7 s. 1721–1722]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 84, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Vía aérea y riesgo cervical', 'Cuello corto, lengua grande, estenosis → TET PEQUEÑO', 'Laxitud atlantooccipital: ¡FLEXIÓN PROHIBIDA!'] }),
                S.kutu(14, 112, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Cardiopatía congénita (40%) y otras anomalías', 'Defecto del cojín endocárdico/CIV · FTE · Convulsión', 'Cortocircuito der→izq: purgar las burbujas de la vía IV'] }),
                S.kutu(14, 208, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Vigilancia posop.', 'El estridor y la apnea posoperatorios son muy frecuentes; PEG/prematuro'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Vía aérea y seguridad del cuello', 'Cuello corto · Lengua grande · Vía aérea difícil (lactante↑)', 'Estenosis subglótica → TET MENOR que el previsto por la edad', 'Laxitud atlantooccipital: ¡no flexionar el cuello!'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Asociaciones cardiacas y sistémicas', '40% de CC (defecto del cojín endocárdico y CIV)', 'FTE · Infección pulmonar crónica · Hipotonía · Convulsión', 'Con frecuencia nacen prematuros y PEG'] }),
              S.kutu(60, 146, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Seguridad IV y URPA: se previene la embolia gaseosa (¡cortocircuito!); el estridor y la apnea posoperatorios son frecuentes'] })
            ].join('');
          }
        },
        {
          ad: '2. Fibrosis quística',
          metin: 'Las secreciones espesas y viscosas causan bronquiectasias y, en la enfermedad grave, una inducción inhalatoria prolongada; para no provocar tos ni estimular la secreción de moco es imprescindible intubar con anestesia profunda y aspirar con frecuencia [[K7 s. 1722]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Fisiopatología (enfermedad de glándulas exocrinas)', 'Moco espeso + insuficiencia ciliar → bronquiectasias', 'PFR: ↑ VR y resistencia de vías aéreas · ↓ CV y flujo'] }),
                S.kutu(14, 110, 332, 84, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Inducción anestésica e intubación', 'En la enfermedad grave la inducción inhalatoria PUEDE PROLONGARSE', '¡NO intubar sin anestesia profunda (moco/tos)!'] }),
                S.kutu(14, 208, 332, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Aspiración y fisioterapia respiratoria', 'Aspiración durante la anestesia/antes de extubar + antibiótico'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Efectos pulmonares y digestivos', 'Secreción espesa → neumonía, sibilancias, bronquiectasias', '↑ VR y resistencia · ↓ Capacidad vital y flujo espiratorio', 'Malabsorción → deshidratación y pérdida de electrolitos'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Inducción y manejo de la vía aérea', 'En la afectación pulmonar grave la inducción inhalatoria se prolonga', '¡No intubar sin anestesia PROFUNDA!', 'No se observó una diferencia notable según el anticolinérgico'] }),
              S.kutu(60, 146, 520, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Mejoran el resultado: Aspiración + broncodilatador + espirometría incentivada + drenaje postural + antibiótico'] })
            ].join('');
          }
        },
        {
          ad: '3. Escoliosis y distrofia muscular',
          metin: 'La escoliosis causa HTP restrictiva/hipertrofia del VD (¡↑ PaCO2 = enfermedad grave!); en la cirugía se aplican PESS/PEM o prueba de despertar; en la distrofia muscular son críticos los riesgos asociados a la succinilcolina (hiperpotasemia/contractura) y el riesgo de HM [[K7 s. 1722–1723]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Efecto cardiopulmonar (↓ volumen pulmonar)', 'Hipoxia crónica → ↑ RVP → HTP + hipertrofia del VD', 'Desajuste V/Q ↓ PaO2 · ↑ PaCO2 = ENFERMEDAD GRAVE'] }),
                S.kutu(14, 110, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Riesgos quirúrgicos y vigilancia medular', 'Decúbito prono + gran pérdida de sangre + paraplejía', 'Vigilancia: PESS / PEM o prueba de despertar intraoperatoria'] }),
                S.kutu(14, 206, 332, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['¡Escoliosis por distrofia muscular!', 'Succinilcolina → hiperpotasemia, mioglobinuria, contractura', '+ Predisposición a arritmias e hipertermia maligna (¡Nota del Atlas!)'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Respiración/corazón y valoración preop', '↓ Volúmenes pulmonares y distensibilidad de la pared torácica', 'Alteración V/Q → ↓ PaO2; ¡↑ PaCO2 enfermedad grave!', 'Hipoxia crónica→HTP/HVD · Evaluar PFR, GSA, ECG'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Cirugía correctora y neuromonitorización', 'Decúbito prono + hemorragia masiva + riesgo de paraplejía', 'Médula: PESS/PEM o despertar intraoperatorio', 'Los pacientes respiratorios graves pueden seguir intubados en el posop'] }),
              S.kutu(60, 146, 520, 74, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Aviso en distrofia muscular: EVITAR ESTRICTAMENTE la succinilcolina (hiperpotasemia, mioglobinuria, contractura, arritmia/HM)'] })
            ].join('');
          }
        }
      ]
    });
  }

  window.VIZ = window.VIZ || {};
  window.VIZ.kl19d_prem_volv = mountPremVolv;
  window.VIZ.kl19d_cdh_tef = mountCdhTef;
  window.VIZ.kl19d_karin = mountKarin;
  window.VIZ.kl19d_usthavayolu = mountUstHavayolu;
  window.VIZ.kl19d_ozel = mountOzel;
})();
