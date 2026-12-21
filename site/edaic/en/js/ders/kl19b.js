(function () {
  'use strict';

  function mountPoca(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 260],
      vbDar: [360, 310],
      baslik: 'POCA Registry: profile of paediatric perioperative cardiac arrest',
      oto: false,
      adimlar: [
        {
          ad: '1. Incidence & Risk Group',
          metin: 'Anaesthesia-related risk is ~1.4/10,000; 55% of arrests occur in infants (<1 month is the highest risk). Most develop during induction; mortality is 4% in ASA 1–2 and 37% in ASA 3–5; emergency surgery also increases risk [[K7 s. 1689]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 78, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Overall Incidence & Age Distribution', 'Anaesthesia-related: ~1.4/10,000 (33% ASA 1–2)', '55% of arrests in infants · Highest risk: <1 month'] }),
                S.ok([[180, 92], [180, 114]], { renk: 'crit' }),
                S.kutu(14, 114, 332, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Timing and Warning Signs', 'Most often occurs during INDUCTION', 'Precursors: Bradycardia + Hypotension + ↓ SpO2'] }),
                S.ok([[180, 192], [180, 214]], { renk: 'warn' }),
                S.kutu(14, 214, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Mortality & Neurological Outcome', 'Mortality 26% · Permanent 6% · None/temporary 68%', 'ASA 1–2 4% vs ASA 3–5 37% (emergency surgery ↑)'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 290, 96, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Incidence and Age Profile', 'Risk ~1.4 / 10,000 · 33% ASA 1–2', '55% of arrests in infants', 'Highest risk in neonates <1 month'] }),
              S.kutu(332, 22, 290, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Timing & Warning Signs', 'Most often develops during the induction phase', 'Bradycardia · Hypotension · Low SpO2', 'ASA ≥3 and emergency surgery increase mortality'] }),
              S.ok([[163, 118], [163, 148]], { renk: 'crit' }),
              S.ok([[477, 118], [477, 148]], { renk: 'warn' }),
              S.kutu(60, 148, 520, 88, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Outcome Distribution (150 anaesthesia-related arrests among 289 POCA cases)', 'Mortality 26% (4% in ASA 1–2 vs 37% in ASA 3–5) · Permanent injury 6%', '68% of patients had no injury or only temporary injury'] })
            ].join('');
          }
        },
        {
          ad: '2. Drug & CV Mechanism',
          metin: '2/3 of drug-related arrests were due to halothane CV depression, and 9% to IV local anaesthetic injection during caudal block despite negative aspiration; more than 50% of the CV group have congenital heart disease. Distribution: drug 37%, CV 21%, respiratory 20%, equipment 7%, other 4% [[K7 s. 1689–1690]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 86, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Drug-Related Arrest (Most Common Group)', '2/3 due to halothane-induced CV depression', '9%: intravascular LA injection despite negative aspiration during caudal block'] }),
                S.ok([[180, 100], [180, 124]], { renk: 'clin' }),
                S.kutu(14, 124, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Cardiovascular Mechanisms', 'No clear cause in most (>50% congenital heart disease)', 'Identified: Bleeding · Transfusion · Fluids'] }),
                S.kutu(14, 220, 332, 70, { dolgu: 'ok-soft', renk: 'ok', yazi: ['POCA distribution (Figure 42–2)', 'Drug 37% · CV 21% · Respiratory 20%', 'Equipment 7% · Other 4%'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 292, 104, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Drug-Related Arrests', 'Halothane CV depression: 2/3 of the drug group', '9%: accidental IV local anaesthetic injection', 'after negative aspiration during caudal block'] }),
              S.kutu(330, 28, 292, 104, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Cardiovascular Causes', 'No clear cause in most (>50% have CHD)', 'Identifiable: Bleeding and transfusion,', 'inadequate or inappropriate fluid therapy'] }),
              S.kutu(60, 156, 520, 76, { dolgu: 'ok-soft', renk: 'ok', yazi: ['POCA mechanism distribution (Figure 42–2)', 'Drug 37% · Cardiovascular 21% · Respiratory 20% · Equipment 7% · Other 4%'] })
            ].join('');
          }
        },
        {
          ad: '3. Respiratory & Equipment',
          metin: 'The respiratory causes of cardiac arrest, in descending order of frequency, are laryngospasm, airway obstruction and difficult intubation. Central venous catheterisation is the most frequent equipment-related cause (pneumothorax, haemothorax, tamponade) [[K7 s. 1690]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 92, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Respiratory Mechanisms (Descending Order)', '1. Laryngospasm (mostly at induction)', '2. Obstruction · 3. Difficult intubation', '(Most have a major underlying disease)'] }),
                S.kutu(14, 122, 332, 80, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Equipment-Related Arrest (Most Common)', 'Central venous catheter complication:', 'Pneumothorax · Haemothorax · Tamponade'] }),
                S.kutu(14, 218, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Neurotoxicity & Malignant Hyperthermia', 'Animal studies raise concern. Clinical studies show no comparable findings.', 'MH risk is higher in children than in adults'] })
              ].join('');
            }
            return [
              S.kutu(18, 26, 292, 106, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Respiratory Mechanisms (Descending Order)', '1) Laryngospasm (most often at induction)', '2) Airway obstruction', '3) Difficult intubation (most have a major comorbidity)'] }),
              S.kutu(330, 26, 292, 106, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Equipment & Other Risks', 'Central venous catheterisation is the leading equipment-related cause: pneumothorax,', 'haemothorax or cardiac tamponade', 'Malignant hyperthermia risk is higher in children'] }),
              S.kutu(60, 156, 520, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Assessment of Developmental Neurotoxicity', 'Animal studies show consistent concern; clinical data show no equivalent adverse outcome'] })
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
      baslik: 'Preoperative assessment: decisions about URTI, heart murmurs, fasting and premedication',
      secenek: {
        id: 'mod',
        ad: 'Title',
        liste: [
          { d: 'usye', ad: 'URTI Decision Tree' },
          { d: 'ufurum', ad: 'Murmur & 2-4-6 Fasting' },
          { d: 'premed', ad: 'Premedication Doses' }
        ]
      },
      ciz: function (S, t, p) {
        var mod = p.mod || 'usye';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (mod === 'usye') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Risk after a Viral URTI in the Last 2–4 Weeks', 'Wheeze 10× ↑ · Laryngospasm 5× ↑', 'Hypoxaemia/atelectasis (↑ with fever/cough)'] }),
              S.ok([[180, 90], [180, 114]], { renk: 'warn' }),
              S.kutu(14, 114, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Postpone / Proceed: Three Criteria', '1. Symptom severity (infectious vs allergic)', '2. Urgency of surgery · 3. Comorbidities'] }),
              S.kutu(14, 202, 332, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Protection Plan if Anaesthesia Is Given', 'Anticholinergic / salbutamol · Avoid intubation', 'Give humidified gas · Prolong PACU observation'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 94, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Risk after a Viral URTI in the Last 2–4 Weeks', 'Wheeze 10× ↑ · Laryngospasm 5× ↑', 'Risk is highest with severe cough, high fever or', 'a history of reactive airway disease'] }),
            S.kutu(330, 22, 292, 94, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Factors Guiding the Clinical Decision', 'Distinguish infectious from allergic/vasomotor', 'Symptom severity + Urgency of surgery +', 'Underlying comorbidities'] }),
            S.kutu(60, 138, 520, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Perioperative Strategy in a Child with URTI', 'Consider an anticholinergic or inhaled salbutamol · LMA instead of intubation if possible', 'Humidify inspired gases · Keep PACU observation longer than usual'] })
          ].join('');
        }
        if (mod === 'ufurum') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Innocent Murmur (>30% of normal children)', 'Soft, short systolic ejection, no radiation', 'Upper left: pulmonary flow · Lower left: Still'] }),
              S.kutu(14, 110, 332, 80, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Cardiology + Echo Indications', 'Symptoms: feeding difficulty or failure to thrive', 'Harsh/holosystolic/diastolic · Pulse differences'] }),
              S.kutu(14, 204, 332, 72, { dolgu: 'clin-soft', renk: 'clin', yazi: ['ASA Fasting Rules (Aspiration ~1:1000)', 'Clear fluids 2 h · Breast milk 4 h', 'Formula / Milk / Light meal 6 h'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Innocent Murmur (>30% of Normal Children)', 'Soft, short systolic, no radiation', 'Upper left sternal border: pulmonary ejection', 'Lower left sternal border: LV→Aorta (Still’s murmur)'] }),
            S.kutu(330, 22, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Pathological Murmur (Cardiology + Echo)', 'Feeding difficulty, failure to thrive, fatigue', 'Loud, harsh, holosystolic or diastolic', 'Wide radiation · Bounding/weak pulses'] }),
            S.kutu(60, 142, 520, 78, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Preoperative Fasting in a Healthy Child (2–4–6 Rule)', 'Clear fluids: 2 h · Breast milk: 4 h · Formula / light meal: 6 h (aspiration ~1:1000)'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 84, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Oral / Nasal Sedative Premedication', 'Oral midazolam 0.3–0.5 mg/kg (max 15; 20–45 min)', 'Oral ketamine 4–6 mg/kg (+ midazolam)', 'Intranasal: Dexmedetomidine 1–2 mcg/kg'] }),
            S.kutu(14, 112, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['IM / Rectal / Transmucosal Alternatives', 'IM: Midazolam 0.1–0.15 | Ketamine 2–3 + Atropine 0.02', 'Rectal: Midazolam 0.5–1 | Methohexital 25–30', 'Fentanyl lollipop 5–15 mcg/kg (drug levels remain elevated)'] }),
            S.kutu(14, 208, 332, 68, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Atropine & Age Restriction', 'Avoid sedatives in neonates/sick infants', 'Atropine reduces hypotension and secretions in infants <3 months'] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Oral and Intranasal Premedication', 'Oral midazolam: 0.3–0.5 mg/kg (max 15 mg)', 'Inpatient: low-dose midazolam + oral ketamine 4–6', 'Intranasal: dexmedetomidine 1–2 mcg/kg', 'Fentanyl lollipop: 5–15 mcg/kg (prolonged absorption)'] }),
          S.kutu(330, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['IM / Rectal (If Uncooperative)', 'IM midazolam 0.1–0.15 mg/kg (max 10 mg)', 'IM ketamine 2–3 mg/kg + atropine 0.02 mg/kg', 'Rectal midazolam 0.5–1 mg/kg (max 20 mg)', 'Rectal methohexital 10%: 25–30 mg/kg'] }),
          S.kutu(60, 144, 520, 76, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Neonate/Sick Infant & Anticholinergic Note', 'Sedative premedication is generally not given · Atropine (<3 months, URTI, ketamine) preferably IV at induction'] })
        ].join('');
      },
      metin: function (p) {
        var mod = p.mod || 'usye';
        if (mod === 'usye') return 'A URTI in the last 2–4 weeks increases the risk of wheeze 10-fold and the risk of laryngospasm 5-fold. The decision to postpone depends on symptom severity, surgical urgency and comorbidity [[K7 s. 1691–1692]].';
        if (mod === 'ufurum') return 'Innocent murmurs occur in >30% of children; the ASA rule is 2 hours for clear fluids, 4 hours for breast milk and 6 hours for formula/light meal [[K7 s. 1692–1693]].';
        return 'Sedative premedication is avoided in neonates and sick infants; oral midazolam acts within 20–45 min [[K7 s. 1693]].';
      }
    });
  }

  function mountMonit(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Paediatric monitoring, capnography errors and metabolic protection',
      oto: false,
      adimlar: [
        {
          ad: '1. Preductal Monitoring & Theatre Temperature ≥26°C',
          metin: 'In the neonate, the right hand/earlobe is chosen for preductal SpO2 and the right radial artery for arterial cannulation; room temperature should be kept ≥26°C [[K7 s. 1694–1695]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 78, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Preductal SpO2 and Choice of Artery', 'SpO2: Right hand or earlobe', 'Artery: Right radial (carotid/retinal O2)'] }),
                S.kutu(14, 108, 332, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Maintaining Body Temperature and Preventing Burns', 'Operating theatre ≥26°C · Warmed gas/fluids', 'Blanket/lamp (watch for burn risk)'] }),
                S.kutu(14, 202, 332, 72, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Clinical Acoustic Monitoring', 'Precordial / oesophageal stethoscope:', 'Heart rate + heart sound quality + airway patency'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 96, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Preductal Monitoring (Neonate)', 'SpO2 probe: Right hand or earlobe', 'Arterial line: Right radial (carotid/retinal O2)', 'Alternative: Femoral, left radial, dorsalis pedis'] }),
              S.kutu(330, 22, 292, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Temperature Management (MH & Hypothermia)', 'Room ≥26°C · Warm gases and IV/irrigation fluids', 'Blanket/lamp (prevent burns from overheating)', 'Precordial/oesophageal stethoscope is very useful'] }),
              S.kutu(60, 140, 520, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Invasive Line and Ultrasound Rule', 'Use ultrasound for internal jugular cannulation (also helpful for arterial access) · Use small flushes to avoid air embolism, fluid overload and excess heparin'] })
            ].join('');
          }
        },
        {
          ad: '2. Capnography Error',
          metin: 'Mainstream capnography is inaccurate in children <10 kg. Sidestream readings may be falsely high for inspired CO2 and falsely low for peak CO2. Sample at the distal ETT tip with a short line and a flow of 100–150 mL/min [[K7 s. 1694]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 78, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Capnography Problem in the Small Child', 'Mainstream (<10 kg): low accuracy', 'Sidestream: Baseline ↑, Peak CO2 ↓ (false)'] }),
                S.ok([[180, 92], [180, 118]], { renk: 'ok' }),
                S.kutu(14, 118, 332, 92, { dolgu: 'ok-soft', renk: 'ok', yazi: ['3 Technical Steps to Improve Accuracy', '1. Sample close to the distal ETT tip', '2. Make the sampling line as short as possible', '3. Reduce the aspiration flow to 100–150 mL/min'] }),
                S.kutu(14, 224, 332, 52, { dolgu: 'clin-soft', renk: 'clin', yazi: ['EtCO2: Tube position + cardiac output + early MH warning'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 284, 108, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Sources of Error in the Small Child', 'Mainstream: reduced accuracy in children <10 kg', 'Sidestream:', '• Inspired (baseline) CO2 falsely HIGH', '• Expired (peak) CO2 falsely LOW'] }),
              S.ok([[302, 82], [336, 82]], { renk: 'ok' }),
              S.kutu(336, 28, 286, 108, { dolgu: 'ok-soft', renk: 'ok', yazi: ['3 Corrective Measures', '1) Sampling closest to the distal ETT tip', '2) Shortest possible sampling line', '3) Low sampling flow: 100–150 mL/min'] }),
              S.kutu(60, 158, 520, 62, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Capnography: adequacy of ventilation · changes in cardiac output · ETT position · early detection of MH'] })
            ].join('');
          }
        },
        {
          ad: '3. Hypoglycaemia Thresholds',
          metin: 'Premature infants, SGA infants, those on TPN and infants of diabetic mothers need frequent glucose measurement: the treatment threshold is <30 in the neonate, <40 in the infant, <60 in the child and <80 mg/dL in the adult [[K7 s. 1695]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Group at High Risk of Hypoglycaemia', 'Premature · SGA (small for gestational age)', 'Infants on TPN · Infants of diabetic mothers'] }),
                S.kutu(14, 104, 332, 92, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Thresholds Requiring Urgent Treatment', 'Neonate: <30 · Infant: <40 mg/dL', 'Child: <60 · Adult: <80 mg/dL'] }),
                S.kutu(14, 210, 332, 64, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Major Surgery & Transfusion Sampling', 'ABG · Haemoglobin · Potassium · Ionised Ca'] })
              ].join('');
            }
            return [
              S.kutu(18, 26, 292, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Those Needing Frequent Blood Glucose Monitoring', 'Premature and SGA neonates', 'Those receiving total parenteral nutrition (TPN)', 'Infants of diabetic mothers (IDM)'] }),
              S.kutu(330, 26, 292, 96, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Thresholds for Urgent Intervention', 'Neonate: <30 mg/dL | Infant: <40 mg/dL', 'Child: <60 mg/dL | Adult: <80 mg/dL'] }),
              S.kutu(60, 144, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Laboratory Tests in Critical Illness, Major Surgery or Transfusion', 'Frequently monitor arterial blood gases, haemoglobin, serum potassium and ionised calcium'] })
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
      baslik: 'Paediatric induction routes, excitation precautions and emergency vascular access',
      secenek: {
        id: 'sec',
        ad: 'Stage',
        liste: [
          { d: 'iv_inh', ad: 'IV vs Inhalation' },
          { d: 'sevo', ad: 'Sevo & Laryngospasm' },
          { d: 'damar', ad: 'Difficult IV & Tibial IO' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'iv_inh';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'iv_inh') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['IV Induction (IV Access Available / Aspiration Risk)', 'Propofol 2–3 + NMB (or + lidocaine + opioid)', 'Rapid onset & access for emergency drugs · No NMB needed for an LMA'] }),
              S.kutu(14, 110, 332, 84, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Inhalation / Steal Induction', 'EMLA needs ≥30–60 min · Most have no IV access', 'Oral midazolam → steal · Sitting · Scent'] }),
              S.kutu(14, 208, 332, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Special Situation: Awake & IM Ketamine', 'Uncooperative or autistic child: IM ketamine 5–10 mg/kg', 'Anticipated difficult airway in a critically ill child: awake intubation under topical anaesthesia'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Intravenous Induction', 'Propofol 2–3 mg/kg + NMB (atropine before suxamethonium)', 'Alternative: Propofol + lidocaine + opioid (no paralysis)', 'Advantage: Rapid control + emergency drug route ready'] }),
            S.kutu(330, 22, 292, 102, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Inhalation Induction (Needle-Free)', 'EMLA (30–60 min contact) is not always sufficient', 'Steal induction + gas insufflation + sitting + scent', 'Uncooperative or autistic child: IM ketamine 5–10 mg/kg'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mandatory Awake Intubation and Airway Support', 'Critical illness/difficult airway: awake intubation under topical anaesthesia · An oral airway supports the tongue · Avoid nasal airways'] })
          ].join('');
        }
        if (sec === 'sevo') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 80, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Sevoflurane Gas Sequences', '70% N2O/30% O2 + increase sevo by 0.5% every few breaths', 'One/two breaths: 7–8% sevoflurane in 60% N2O'] }),
              S.kutu(14, 108, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Excitation & Laryngospasm Safety', 'Desflurane/isoflurane are pungent → cough/laryngospasm!', 'Continuous 10 cm H2O PEEP usually breaks the spasm'] }),
              S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Emergency IM Rescue Kit When No IV', 'IM suxamethonium 4 mg/kg (max 150 mg)', '+ IM atropine 0.02 mg/kg (max 0.4 mg) ready!'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Sevoflurane Induction Technique', 'Increase sevoflurane by 0.5% in 70% N2O / 30% O2', 'One/two breath induction: 60% N2O + 7–8% sevo', 'Avoid desflurane & isoflurane because of pungency'] }),
            S.kutu(330, 22, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Excitation & Deep Sevo Risk', 'Stimulation during excitation → laryngospasm (10 cm H2O PEEP)', 'Deep sevo with no IV at intubation risks arrest', 'If stomach distends after mask PPV, gently decompress via OG/NG'] }),
            S.kutu(60, 140, 520, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Emergency Drugs Ready Before Intravenous Access', 'IM suxamethonium 4 mg/kg (max 150 mg) + IM atropine 0.02 mg/kg (max 0.4 mg)'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Difficult IV Access (Easier After Age 2)', 'IV access can be difficult in infants in intensive care and in 1-year-olds with thick subcutaneous fat', 'Ankle saphenous vein + transillumination / ultrasound'] }),
            S.kutu(14, 110, 332, 78, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Catheter & Paradoxical Air Embolism', '24G suffices in neonates/infants if no transfusion', 'Remove all air bubbles because of occult PFO!'] }),
            S.kutu(14, 202, 332, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Emergency Tibial Intraosseous (IO) Route', '18G IO needle into tibial medullary sinusoids (PALS)', 'All IV drugs can be given by this route, with an onset nearly as rapid as with IV administration'] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Peripheral Venous Access Tips', 'IV access is difficult in infants in intensive care and in 1-year-olds with thick subcutaneous fat', 'The ankle saphenous vein has a constant position', 'Transillumination or ultrasound · 24G catheter'] }),
          S.kutu(330, 22, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Air Embolism & Emergency Intraosseous Route', 'Occult PFO: clear all bubbles from the line', 'Emergency without IV access: insert an 18G IO needle into the tibial medullary cavity', 'PALS/ACLS standard · Onset close to IV'] }),
          S.kutu(60, 140, 520, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Anatomical Warning for Mask Ventilation', 'Avoid pressure on submandibular soft tissues · A nasal airway can cause nasal or adenoidal bleeding → use an oral airway'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'iv_inh';
        if (sec === 'iv_inh') return 'If there is no IV access, sevoflurane inhalation ("steal induction") is chosen; EMLA needs 30–60 min contact [[K7 s. 1695–1696]].';
        if (sec === 'sevo') return 'Laryngospasm during excitation is broken with 10 cm H2O PEEP; IM suxamethonium + atropine must be ready before deep sevoflurane [[K7 s. 1697–1698]].';
        return 'The ankle saphenous vein, transillumination/ultrasound and a bubble-free line (for PFO) are essential; in an emergency an 18G tibial IO route saves lives [[K7 s. 1698]].';
      }
    });
  }

  function mountEttLma(el) {
    if (!window.SEKIL) return;
    function lmaNo(yas) {
      if (yas < 3) return '#2 (1–3 years)';
      if (yas < 8) return '#2.5 (3–8 years)';
      return '#3 (8–12 years)';
    }
    function fmtNum(v) {
      return Number(v).toFixed(1);
    }
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 300],
      baslik: 'Live paediatric ETT size/depth, leak test, LMA and ventilation calculator',
      secenek: {
        id: 'grup',
        ad: 'Patient Group',
        liste: [
          { d: 'yas', ad: 'Age-Based (1–12 y)' },
          { d: 'term', ad: 'Term Neonate' },
          { d: 'prem', ad: 'Preterm infant' }
        ]
      },
      param: [
        { id: 'yas', ad: 'Age', min: 1, max: 12, adim: 0.5, deger: 4, ondalik: 1, birim: ' years' },
        { id: 'kg', ad: 'Weight', min: 2, max: 50, adim: 1, deger: 16, ondalik: 0, birim: ' kg' }
      ],
      ciz: function (S, t, p) {
        var grup = p.grup || 'yas';
        var yas = Number(p.yas) || 4;
        var kg = Number(p.kg) || 16;
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);

        var kafsizTxt, kafliTxt, derinlikTxt, ventTxt, lmaTxt, yedekTxt;
        if (grup === 'prem') {
          kafsizTxt = '2.5–3.0 mm';
          kafliTxt = 'Smaller size if aspiration risk is high';
          yedekTxt = '2.0 and 3.5 mm ready';
          derinlikTxt = '6–9 cm · glottis + 1–2 cm';
          ventTxt = 'PCV (PIP 15–18 cm H2O) · 1 L bag';
          lmaTxt = 'LMA: not in table (—)';
        } else if (grup === 'term') {
          kafsizTxt = '3.0–3.5 mm';
          kafliTxt = 'Smaller size if aspiration risk is high';
          yedekTxt = '2.5 and 4.0 mm ready';
          derinlikTxt = '9–10 cm · glottis + 1–2 cm';
          ventTxt = 'PCV (PIP 15–18 cm H2O) · 1 L bag';
          lmaTxt = 'LMA #1';
        } else {
          var id = 4 + yas / 4;
          var kafId = id - 0.5;
          var len = 12 + yas / 2;
          kafsizTxt = fmtNum(id) + ' mm (4 + Age/4)';
          kafliTxt = fmtNum(kafId) + ' mm (example: −0.5 mm)';
          yedekTxt = fmtNum(Math.max(2.5, id - 0.5)) + ' and ' + fmtNum(id + 0.5) + ' mm';
          derinlikTxt = fmtNum(len) + ' cm at the lips (12 + Age/2)';
          ventTxt = kg < 10
            ? 'PCV (PIP 15–18 cm H2O) · <10 kg Mapleson/PCV'
            : 'VCV 6–8 mL/kg (' + Math.round(kg * 6) + '–' + Math.round(kg * 8) + ' mL) · Or PCV';
          lmaTxt = 'LMA ' + lmaNo(yas);
        }

        if (dar) {
          return [
            S.kutu(14, 14, 332, 86, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Endotracheal Tube (Internal Diameter & Spare)', 'Uncuffed: ' + kafsizTxt, 'Suggested cuffed size: ' + kafliTxt + ' · Spare: ' + yedekTxt] }),
            S.kutu(14, 114, 332, 84, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Placement, Leak Test & LMA', 'Depth: ' + derinlikTxt, 'Leak test: 15–25 cm H2O · ' + lmaTxt] }),
            S.kutu(14, 212, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Ventilation & Circuit Choice', ventTxt, 'Short/rigid circuit · Beware HME dead space'] })
          ].join('');
        }
        return [
          S.kutu(18, 20, 292, 102, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Endotracheal Tube Size', 'Uncuffed: ' + kafsizTxt, 'Cuffed (smaller size): ' + kafliTxt, 'Spare on the trolley: ' + yedekTxt] }),
          S.kutu(330, 20, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Depth & LMA Size', 'At the lips: ' + derinlikTxt, 'Leak test target: 15–25 cm H2O', 'LMA size: ' + lmaTxt] }),
          S.kutu(60, 142, 520, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Breathing Circuit and Ventilation Strategy (' + kg + ' kg)', ventTxt + ' · Towel under shoulders + doughnut pillow + straight blade'] })
        ].join('');
      },
      metin: function (p) {
        var grup = p.grup || 'yas';
        var yas = Number(p.yas) || 4;
        var kg = Number(p.kg) || 16;
        if (grup === 'prem') {
          return 'In the premature infant a 2.5–3.0 mm tube is chosen; it should pass 1–2 cm beyond the glottis, with a 15–25 cm H2O leak test and PCV (15–18 cm H2O) for <10 kg [[K7 s. 1699–1701]].';
        }
        if (grup === 'term') {
          return 'In the term neonate a 3.0–3.5 mm tube and a straight blade are used; 9–10 cm at the lips (Table 42–6); an alternative is to advance into the right main bronchus and withdraw until breath sounds are equal [[K7 s. 1697, 1699–1700]].';
        }
        var id = fmtNum(4 + yas / 4);
        var len = fmtNum(12 + yas / 2);
        return yas + ' years (' + kg + ' kg): Uncuffed formula ≈ ' + id + ' mm (for sizes ≥4.0 mm, most clinicians choose a cuffed tube 0.5 mm smaller), depth at the lips ≈ ' + len + ' cm; leak test 15–25 cm H2O [[K7 s. 1699–1700]].';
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
