(function () {
  'use strict';

  function mountPremVolv(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Prematurity, postoperative apnoea thresholds and management of malrotation/volvulus',
      secenek: {
        id: 'sec',
        ad: 'Condition',
        liste: [
          { d: 'rop', ad: 'Prematurity & ROP' },
          { d: 'apne', ad: 'PCA Apnoea Monitoring' },
          { d: 'volv', ad: 'Volvulus & ACS' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'rop';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'rop') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Prematurity (<37 wk) vs SGA (<5th Percentile)', 'RDS (surfactant), BPD, PDA → CHF, NEC, ICH', 'Kernicterus, hypothermia, congenital anomalies↑'] }),
              S.kutu(14, 106, 332, 84, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Retinopathy of Prematurity (ROP) & O2', 'Fluctuating O2 may be more harmful than sustained high O2', 'PCA <44 wk: monitor SpO2 · keep PaO2 60–80 mm Hg'] }),
              S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Anaesthetic Choice & CMV Protection', 'Opioid-based anaesthesia (less myocardial depression from volatile agents)', 'Only leucocyte-reduced red cells (CMV prevention)'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 100, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Organ Fragility in Prematurity (<37 wk)', 'Distinct from SGA infant (<5th percentile) · most <1000 g', 'RDS (exogenous surfactant), apnoea, BPD, PDA shunt', 'NEC, ICH, hypothermia, infection, kernicterus'] }),
            S.kutu(330, 22, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['ROP and Oxygen Titration (PCA <44 wk)', 'Fluctuating O2 level may be more harmful than excess O2', 'Normal PaO2 60–80 mm Hg · Mix air/O2', 'Excessive FiO2 increases the risk of chronic lung disease'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Anaesthetic & Blood Protection: Opioid-based anaesthesia + only leucodepleted red cells (CMV prevention)'] })
          ].join('');
        }
        if (sec === 'apne') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Postoperative Apnoea (PCA <50 / 60 Weeks)', 'Obstructive + central apnoeic episodes in the first 24 hours', 'Risks: Low GA, anaemia <30%, hypothermia, sepsis'] }),
              S.kutu(14, 110, 332, 84, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Postponement & Mandatory Monitoring Thresholds', 'Defer elective surgery until PCA ≥50 wk (BPD/apnoea: 6 months symptom-free)', '<50 wk: 12–24 h SpO2 · 50–60 wk: ≥2 h PACU'] }),
              S.kutu(14, 208, 332, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Pharmacological Apnoea Prophylaxis', 'IV caffeine (10 mg/kg) or aminophylline reduces apnoea risk'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Postoperative Apnoea Risk Factors', 'Apnoea for up to 24 h at PCA <50 (or <60) weeks', 'Low gestational age at birth · Anaemia <30%', 'Hypothermia · Sepsis · Neurological abnormality'] }),
            S.kutu(330, 22, 292, 100, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mandatory Observation & Surgical Timing', 'Defer elective surgery until PCA ≥50 wk (6 months symptom-free if BPD/apnoea)', 'If early, <50 wk: 12–24 h SpO2 monitoring', 'PCA 50–60 wk: close observation in PACU for ≥2 h'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Prophylaxis: IV caffeine (10 mg/kg) or IV aminophylline reduces the risk of postoperative apnoea'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Malrotation (1:500) & Midgut Volvulus', '1/3 in the first week · Mortality up to 25%', 'Bilious vomiting, acidosis, shock, bloody diarrhoea (infarction)'] }),
            S.kutu(14, 106, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Anaesthetic Management (True Surgical Emergency!)', 'NG/OG decompression + fluids/blood + correct acidosis · RSI or awake intubation', 'Opioid-based anaesthesia + arterial/central line'] }),
            S.kutu(14, 202, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Abdominal Compartment Syndrome (ACS)', 'Ventilation↓, venous return↓, AKI → Delayed closure', '+ second-look laparotomy after 24–48 hours'] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 100, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Clinical Picture (Mortality up to 25%)', 'Twist around the SMA (1:500) · 1/3 in the first week', 'Bilious vomiting · Distension · Metabolic acidosis', 'Bloody diarrhoea = bowel infarction · Upper GI imaging'] }),
          S.kutu(330, 22, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Perioperative Emergency Strategy', 'NG/OG decompression · Antibiotics · Fluid/blood', 'RSI (or awake intubation) · Opioid anaesthesia', 'Arterial/central line · Postop ventilation'] }),
          S.kutu(60, 144, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Closure Problem: If bowel oedema causes ACS, delayed fascial closure + second-look laparotomy at 24–48 h'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'rop';
        if (sec === 'rop') return 'In premature infants, fluctuations in O2 are avoided to reduce the risk of ROP (PaO2 60–80 mm Hg, continuous SpO2 at PCA <44 wk) and only leucocyte-reduced blood is given [[K7 s. 1710–1711]].';
        if (sec === 'apne') return 'At PCA <50 weeks 12–24 h of SpO2 monitoring is mandatory (50–60 wk ≥2 h PACU); IV caffeine (10 mg/kg) reduces the risk of apnoea [[K7 s. 1711]].';
        return 'Volvulus is a surgical emergency with 25% mortality: RSI/awake intubation, correction of acidosis and, if there is oedema, delayed closure + second-look laparotomy at 24–48 h are required [[K7 s. 1712]].';
      }
    });
  }

  function mountCdhTef(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 248],
      vbDar: [360, 300],
      baslik: 'Management of congenital diaphragmatic hernia (CDH) and tracheo-oesophageal fistula (TEF)',
      oto: false,
      adimlar: [
        {
          ad: '1. CDH Physiology & Ventilation',
          metin: 'In CDH (90% left Bochdalek), cardiopulmonary compromise is mainly due to pulmonary hypoplasia and pulmonary hypertension (40–50% mortality); stabilisation uses PIP <30 cm H2O, HFOV, iNO and, if necessary, VA-ECMO [[K7 s. 1713–1714]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['CDH (90% Left Bochdalek · 1:3000–5000)', 'Hypoxaemia + scaphoid abdomen + bowel in the thorax', 'Main problem: Pulmonary hypoplasia + PHT (40–50% mortality)'] }),
                S.kutu(14, 110, 332, 86, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Stabilisation (Goal Before Surgery)', 'Pressure-limited / HFOV · iNO · VA-ECMO', 'Permissive: Postductal PaCO2 <65, SpO2 >85%'] }),
                S.kutu(14, 210, 332, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Intraoperative Ventilation Rules', 'Insert NG · No high PPV · N2O CONTRAINDICATED!', 'Peak pressure (PIP) <30 cm H2O · Preductal ABG'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Pathophysiology (90% Left Bochdalek)', 'Hypoxaemia · Scaphoid abdomen · Bowel in the thorax', 'Pulmonary hypoplasia + PHT (worse than mass effect)', 'Almost always accompanied by bowel malrotation'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Stabilisation and Intensive Care', 'Permissive hypercapnia (<65) + Preductal SpO2 >85%', 'HFOV · Inhaled NO (no survival benefit) · VA-ECMO', 'Prenatal intrauterine surgery does not improve outcome'] }),
              S.kutu(60, 146, 520, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Anaesthetic Rule: NG decompression · Intubation without a muscle relaxant · N2O FORBIDDEN · PIP <30 cm H2O!'] })
            ].join('');
          }
        },
        {
          ad: '2. CDH Pneumothorax Warning',
          metin: 'In CDH repair a sudden fall in compliance, blood pressure or SpO2 indicates a contralateral (usually right) pneumothorax (chest tube!); after repair, aggressively inflating the hypoplastic lung is harmful [[K7 s. 1714]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 86, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Sudden Fall in Compliance, BP and Oxygenation!', 'Warning of contralateral (usually RIGHT) pneumothorax', 'Emergency treatment: Immediate chest tube placement'] }),
                S.ok([[180, 100], [180, 124]], { renk: 'crit' }),
                S.kutu(14, 124, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Ban on Lung Expansion After Repair', 'Bowel is brought down into the abdomen through a subcostal incision', 'Aggressively inflating the ipsilateral lung is HARMFUL'] }),
                S.kutu(14, 220, 332, 66, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Prognosis: Degree of pulmonary hypoplasia and additional anomalies'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 292, 104, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Intraoperative Sudden Collapse Scenario', 'Compliance ↓ + Blood pressure ↓ + SpO2 ↓', '= CONTRALATERAL (usually right) PNEUMOTHORAX', 'Emergency solution: Immediate chest tube on the opposite side!'] }),
              S.kutu(330, 28, 292, 104, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Golden Rule After Surgical Reduction', 'Subcostal incision on the affected side + diaphragm', 'Trying to forcibly inflate the hypoplastic', 'ipsilateral lung is HARMFUL!'] }),
              S.kutu(60, 156, 520, 70, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Monitoring: If there is no umbilical artery catheter, ABG samples are always taken from a PREDUCTAL artery'] })
            ].join('');
          }
        },
        {
          ad: '3. TEF Type IIIB & ETT Position',
          metin: '90% of TEFs are Type IIIB (3 Cs + VATER/VACTERL). PPV is forbidden before intubation; the ideal ETT tip is distal to the fistula / proximal to the carina, and a precordial stethoscope in the left axilla helps detect bronchial obstruction during retraction [[K7 s. 1714–1716]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['TEF Type IIIB (90%) + 3 Cs & VATER/VACTERL', 'Blind upper oesophageal pouch + distal oesophagus connected to trachea (gastric distension)', 'Head up · Upper pouch suction · Treat pneumonia'] }),
                S.kutu(14, 110, 332, 86, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Airway Goal (Pre-intubation PPV FORBIDDEN)', 'Usually awake intubation, without a muscle relaxant!', 'ETT tip: DISTAL TO THE FISTULA — PROXIMAL TO THE CARINA'] }),
                S.kutu(14, 210, 332, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Right Extrapleural Thoracotomy (Left Side Down)', 'Stethoscope in the left axilla (main bronchus compression↓SpO2)', 'Postop: Neck extension & oesophageal tube FORBIDDEN'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Type IIIB (90%) and Preoperative Preparation', '3 Cs in feeding (choking, coughing, cyanosis)', 'VATER / VACTERL (cardiac, vertebral, anal, limb)', 'Head up + pouch suction + gastrostomy under local anaesthesia'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Intubation & Thoracotomy Monitoring', 'No PPV beforehand · Intubate awake, without a muscle relaxant', 'ETT tip: Distal to the fistula, proximal to the carina', 'Stethoscope in the left axilla in right thoracotomy + arterial line'] }),
              S.kutu(60, 146, 520, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Postoperative Protection: Neck extension and oesophageal suctioning/instrumentation tear the anastomosis!'] })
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
      baslik: 'Management of abdominal wall defects (omphalocele/gastroschisis) and pyloric stenosis',
      secenek: {
        id: 'sec',
        ad: 'Pathology',
        liste: [
          { d: 'duvar', ad: 'Omphalocele vs Gastroschisis' },
          { d: 'silo', ad: 'Silastic Silo Thresholds' },
          { d: 'pilor', ad: 'Pyloric Stenosis & Aciduria' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'duvar';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'duvar') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Omphalocele (Umbilical Base · SAC PRESENT)', 'Frequently associated with trisomy 21, CDH, cardiac and bladder', 'anomalies'] }),
              S.kutu(14, 110, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Gastroschisis (Lateral · NO SAC)', 'Usually isolated, but the absence of a sac', 'makes hypothermia, infection and dehydration more severe!'] }),
              S.kutu(14, 206, 332, 70, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Common Plan: 38-Wk Elective C/S + Urgent Repair', 'NG decompression · Do not use N2O · Muscle relaxant'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Omphalocele Features', 'Location: Umbilical base · HERNIA SAC PRESENT', 'Frequent additional anomalies: Trisomy 21, CDH,', 'heart and bladder malformations'] }),
            S.kutu(330, 22, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Gastroschisis Features', 'Location: Lateral to the umbilicus · NO SAC', 'Usually isolated, but without a protective sac,', 'hypothermia, infection and dehydration are more severe'] }),
            S.kutu(60, 142, 520, 76, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Anaesthesia: Preop NG decompression · Avoid N2O · Muscle relaxation needed to reduce the bowel'] })
          ].join('');
        }
        if (sec === 'silo') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Why Is Primary Closure Dangerous?', 'Single-stage closure may lead to abdominal compartment', 'syndrome (ACS)'] }),
              S.kutu(14, 104, 332, 96, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Staged Silastic "Silo" Closure Thresholds', '• Intragastric or intravesical pressure > 20 cm H2O', '• Peak inspiratory pressure (PIP) > 35 cm H2O', '• End-tidal CO2 > 50 mm Hg'] }),
              S.kutu(14, 214, 332, 64, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Postop: left intubated, weaned in the ICU over 1–2 days'] })
            ].join('');
          }
          return [
            S.kutu(18, 24, 292, 100, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Single-Stage Closure Risk vs Silo', 'Because primary closure may cause ACS, it is', 'often not recommended; a temporary Silastic "silo" and', 'complete closure after a few days may be required'] }),
            S.kutu(330, 24, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['3 Recommended Criteria for Staged Closure', '1) Intragastric / intravesical pressure > 20 cm H2O', '2) Peak inspiratory pressure (PIP) > 35 cm H2O', '3) End-tidal CO2 (EtCO2) > 50 mm Hg'] }),
            S.kutu(60, 146, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Postoperative Course: The neonate stays intubated and is weaned from the ventilator in the ICU over the next 1–2 days'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Metabolic Picture (NEVER an Emergency Operation!)', 'Vomiting → loss of K+, Cl-, H+, Na+ → alkalosis', 'Late: paradoxical aciduria to conserve Na+!'] }),
            S.kutu(14, 110, 332, 84, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Mandatory Preop Preparation', 'Correct with NaCl with added KCl, not RL', 'Empty stomach via NG/OG tube in supine and lateral positions (including contrast!)'] }),
            S.kutu(14, 208, 332, 68, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Postop Risk: Persistent CSF / arterial', 'alkalosis → respiratory depression↑ in PACU'] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Course of Hypochloraemic Metabolic Alkalosis', 'At first the kidney compensates by excreting NaHCO3', 'As dehydration/hyponatraemia increase, to retain Na+', 'it excretes H+ in the urine = PARADOXICAL ACIDURIA'] }),
          S.kutu(330, 22, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Preoperative Rule (Surgery Is Postponed!)', 'Full hydration with NaCl with added KCl (not RL!)', 'Suction stomach contents, including contrast, via NG/OG tube in supine and lateral positions', 'Awake intubation, RSI or inhalational induction in selected patients'] }),
          S.kutu(60, 146, 520, 74, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Recovery Warning: Even if arterial pH normalises, persistent CSF alkalosis increases the risk of postop hypoventilation'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'duvar';
        if (sec === 'duvar') return 'Because gastroschisis has no protective sac, hypothermia and dehydration are more severe; in omphalocele, associated anomalies are common [[K7 s. 1716]].';
        if (sec === 'silo') return 'If intragastric/vesical pressure is >20 cm H2O, PIP >35 cm H2O or EtCO2 >50 mm Hg, staged closure with a Silastic silo is performed [[K7 s. 1716]].';
        return 'Pyloric stenosis is not a surgical emergency: correct fluid and electrolyte deficits with NaCl and KCl and empty the stomach in both supine and lateral positions; beware of hypoventilation due to postop CSF alkalosis! [[K7 s. 1717]].';
      }
    });
  }

  function mountUstHavayolu(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 294],
      baslik: 'Acute upper airway emergencies, tonsillectomy and myringotomy in children',
      secenek: {
        id: 'sec',
        ad: 'Emergency',
        liste: [
          { d: 'krup_epig', ad: 'Croup, Foreign Body & Epiglottitis' },
          { d: 'tonsil', ad: 'Tonsillectomy & Bleeding' },
          { d: 'miringo', ad: 'Myringotomy & Button Battery' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'krup_epig';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'krup_epig') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Infectious Croup (3 months–3 years · Subglottic)', 'Barking cough · Gradual onset · O2, humidified air, IV dexamethasone 0.25–0.5', 'Racemic adrenaline · Intubation rarely needed (fatigue/cyanosis)'] }),
              S.kutu(14, 106, 332, 92, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Acute Epiglottitis / Supraglottitis (Hib · 2–6 y / Adult)', 'Stridor, drooling, dysphagia, sitting upright · Thumb sign on X-ray', 'Laryngoscopy BEFORE INDUCTION FORBIDDEN · Tracheostomy!', 'Inhalational induction sitting upright + ETT 0.5–1 size smaller (then nasal)'] }),
              S.kutu(14, 212, 332, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Foreign Body (6 months–5 y): Supraglottic→stridor', 'Subglottic → wheeze · Even gentle manipulation can cause complete obstruction!'] })
            ].join('');
          }
          return [
            S.kutu(18, 20, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Infectious Croup & Foreign Body', 'Croup (3 months–3 y): O2 + humidified air + racemic adrenaline + IV dexamethasone', 'Foreign body (6 months–5 y): Upper→stridor, Lower→wheeze', 'Supraglottic: inhalational induction + endoscopy. Subglottic: rigid/flexible bronchoscopy'] }),
            S.kutu(330, 20, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Acute Epiglottitis (Emergency Airway Plan)', 'Stridor, drooling, hoarseness, preference for sitting upright', 'Tracheostomy ready beforehand · Laryngoscopy FORBIDDEN!', 'Volatile induction with O2 sitting upright → oral ETT 0.5–1 size smaller (then nasal)'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Common Danger: In epiglottitis and supraglottic foreign body, stimulation before induction may cause complete obstruction!'] })
          ].join('');
        }
        if (sec === 'tonsil') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Adenotonsillectomy (OSAS & RAE Tube)', 'If obstruction/apnoea, NO paralysis until PPV is confirmed', 'RAE / armoured ETT prevents kinking by the mouth gag'] }),
              S.kutu(14, 110, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Extubation & PACU Monitoring (Admit Children <3 Years Old)', 'Suction the stomach · Extubate AWAKE to prevent aspiration', 'Bleeding alarm: Restlessness, pallor, tachycardia'] }),
              S.kutu(14, 206, 332, 74, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Management Sequence for Re-operation After Bleeding', 'If no airway obstruction: volume replacement FIRST', 'Then empty the stomach with NG + Rapid Sequence Induction!'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 100, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Tonsillectomy Induction & Extubation', 'Postpone surgery if acute infection/coagulopathy', 'OSAS/apnoea: no paralysing agent until PPV is confirmed', 'RAE/armoured tube · Gastric suction · Awake extubation'] }),
            S.kutu(330, 22, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Post-tonsillectomy Bleeding Re-operation', 'Occult blood loss: Restlessness, pallor, tachycardia', 'If there is no immediate airway obstruction: restore intravascular volume FIRST', 'Then empty the stomach with NG + intubate with RSI!'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Admission Criteria: Age <3 years, sleep apnoea and recent infection require hospital monitoring on the first postop night'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 84, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Lithium Button Battery Aspiration / Ingestion', 'Large diameter + high voltage/current → rapid, severe', 'tissue burns! MUST be removed urgently'] }),
            S.kutu(14, 112, 332, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Myringotomy & Tube (10–15 min Day Case)', 'Short exposure: N2O diffusion into the middle ear is not a problem', 'In a healthy child, IV access is usually unnecessary'] }),
            S.kutu(14, 208, 332, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Airway Choice: Face mask or LMA', '(Avoids intubation-related laryngospasm)'] })
          ].join('');
        }
        return [
          S.kutu(18, 24, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Button Battery Foreign Body (Emergency)', 'Larger batteries are more likely to obstruct the lumen or become impacted', 'Lithium battery burns rapidly with high current/voltage', 'Remove IMMEDIATELY from the airway or oesophagus'] }),
          S.kutu(330, 24, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Myringotomy and Tympanostomy Tube', '10–15 min day-case procedure · Inhalation + mask/LMA', 'Unlike in tympanoplasty, N2O diffusion is not a problem', 'No IV access needed if no bleeding & healthy'] }),
          S.kutu(60, 144, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Common Accompanying Condition: Because of a history of recurrent otitis, a URTI on the day of surgery is common in these children'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'krup_epig';
        if (sec === 'krup_epig') return 'In epiglottitis, laryngoscopy before induction causes laryngospasm; prepare for tracheostomy, induce anaesthesia by inhalation with the patient sitting upright and use an ETT 0.5–1 size smaller than usual [[K7 s. 1718–1719]].';
        if (sec === 'tonsil') return 'In tonsillectomy bleeding, if the airway is not obstructed, volume is replaced first, then the stomach is emptied with an NG tube and RSI is performed [[K7 s. 1720]].';
        return 'Lithium button batteries cause rapid, severe tissue burns (urgent removal!); in myringotomy, N2O diffusion is not a problem because of the short duration [[K7 s. 1718, 1721]].';
      }
    });
  }

  function mountOzel(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 244],
      vbDar: [360, 296],
      baslik: 'Anaesthetic principles in Down syndrome, cystic fibrosis and scoliosis',
      oto: false,
      adimlar: [
        {
          ad: '1. Trisomy 21 (Down)',
          metin: 'Key features are a short neck, a large tongue, subglottic stenosis (use an ETT smaller than predicted for age), atlanto-occipital instability (avoid neck flexion during intubation) and a 40% prevalence of congenital heart disease (keep IV lines free of air) [[K7 s. 1721–1722]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 84, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Airway & Cervical Spine Hazard', 'Short neck, large tongue, stenosis → SMALL ETT', 'Atlanto-occipital laxity: FLEXION FORBIDDEN!'] }),
                S.kutu(14, 112, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['40% Congenital Heart Disease & Associations', 'Endocardial cushion defect/VSD · TEF · Seizures', 'Right→left shunt: clear bubbles from the IV line'] }),
                S.kutu(14, 208, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Postoperative Follow-up', 'Postoperative stridor and apnoea are very common; SGA/premature'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Airway and Neck Safety', 'Short neck · Large tongue · Difficult airway (infant↑)', 'Subglottic stenosis → ETT SMALLER than estimated for age', 'Atlanto-occipital laxity: Do not flex the neck!'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Cardiac & Systemic Associations', '40% CHD (endocardial cushion defect and VSD)', 'TEF · Chronic lung infection · Hypotonia · Seizures', 'Often born premature and SGA'] }),
              S.kutu(60, 146, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['IV Safety & PACU: Keep the IV line free of air to prevent embolism through a shunt. Postoperative stridor and apnoea are common.'] })
            ].join('');
          }
        },
        {
          ad: '2. Cystic Fibrosis',
          metin: 'Thick viscous secretions cause bronchiectasis and, in severe disease, prolonged inhalation induction; to avoid triggering coughing and stimulating mucus secretion, intubation under deep anaesthesia and frequent suctioning are essential [[K7 s. 1722]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Pathophysiology (Exocrine Gland Disease)', 'Thick mucus + ciliary insufficiency → bronchiectasis', 'PFT: ↑ RV & airway resistance · ↓ VC & flow rate'] }),
                S.kutu(14, 110, 332, 84, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Anaesthetic Induction & Intubation', 'In severe disease inhalation induction MAY BE PROLONGED', 'DO NOT INTUBATE without deep anaesthesia (mucus/cough!)'] }),
                S.kutu(14, 208, 332, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Suction & Respiratory Physiotherapy', 'Suction during anaesthesia/before extubation + antibiotics'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Pulmonary and GI Effects', 'Thick secretions → pneumonia, wheeze, bronchiectasis', '↑ RV & resistance · ↓ Vital capacity & expiratory flow', 'Malabsorption → dehydration and electrolyte loss'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Induction and Airway Management', 'In severe lung involvement inhalation induction is prolonged', 'Do NOT intubate before the patient is in DEEP anaesthesia!', 'No clear difference has been seen with the choice of anticholinergic'] }),
              S.kutu(60, 146, 520, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['What Improves Outcome: Suction + bronchodilator + incentive spirometry + postural drainage + antibiotics'] })
            ].join('');
          }
        },
        {
          ad: '3. Scoliosis & Muscular Dystrophy',
          metin: 'Scoliosis causes restrictive lung disease and can lead to pulmonary hypertension and RV hypertrophy (↑ PaCO2 indicates severe disease). Monitor with SSEP/MEP or a wake-up test during surgery. In muscular dystrophy, consider the risks of suxamethonium (hyperkalaemia/contracture) and MH [[K7 s. 1722–1723]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Cardiopulmonary Effect (↓ Lung Volume)', 'Chronic hypoxia → ↑ PVR → PHT + RV hypertrophy', 'V/Q mismatch ↓ PaO2 · ↑ PaCO2 = SEVERE DISEASE'] }),
                S.kutu(14, 110, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Surgical Risks & Spinal Cord Monitoring', 'Prone position + major blood loss + paraplegia', 'Monitoring: SSEP / MEP or intraoperative wake-up test'] }),
                S.kutu(14, 206, 332, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Scoliosis Due to Muscular Dystrophy!', 'Suxamethonium → hyperkalaemia, myoglobinuria, contracture', '+ Arrhythmia & susceptibility to malignant hyperthermia (Atlas note!)'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Respiratory/Cardiac & Preop Assessment', '↓ Lung volumes & chest wall compliance', 'V/Q disturbance → ↓ PaO2; ↑ PaCO2 severe disease!', 'Chronic hypoxia→PHT/RVH · Assess PFT, ABG, ECG'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Corrective Surgery & Neuromonitoring', 'Prone position + major bleeding + risk of paraplegia', 'Spinal cord monitoring: SSEP/MEP or intraoperative wake-up test', 'Patients with severe respiratory disease may stay intubated postop'] }),
              S.kutu(60, 146, 520, 74, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Muscular Dystrophy Warning: ABSOLUTELY avoid suxamethonium (hyperkalaemia, myoglobinuria, contracture, arrhythmia/MH)'] })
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
