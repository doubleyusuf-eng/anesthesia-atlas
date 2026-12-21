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
      baslik: 'Live paediatric 4-2-1 maintenance, fasting deficit and EBV/transfusion calculator',
      secenek: {
        id: 'yas',
        ad: 'Patient group',
        liste: [
          { d: 'bebek', ad: 'Infant (1–12 months)' },
          { d: 'term', ad: 'Term neonate' },
          { d: 'prem', ad: 'Preterm neonate' },
          { d: 'cocuk', ad: 'Older child' }
        ]
      },
      param: [
        { id: 'kg', ad: 'Weight', min: 2, max: 50, adim: 0.5, deger: 5, ondalik: 1, birim: ' kg' },
        { id: 'aclik', ad: 'Fasting time', min: 0, max: 8, adim: 1, deger: 4, ondalik: 0, birim: ' h' }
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
        var ebvAd = yas === 'prem' ? '100' : (yas === 'term' ? '85–90' : (yas === 'bebek' ? '80' : 'adult 65–75'));
        var ebv = Math.round(kg * ebvPerKg);
        var hctHedef = (yas === 'prem' || yas === 'term') ? 'up to 40% (preterm or sick neonates)' : (yas === 'cocuk' ? '20–26% (healthy)' : 'no separate threshold in the book');
        var siviOneri = yas === 'prem' ? 'D5 1/4 NS (limited Na load) · 6–8 mg/kg/min glucose'
          : (yas === 'term' ? 'D5 1/4 NS (limited Na load) · 6 mg/kg/min glucose' : 'D5 1/2 NS + 20 KCl · LR/1/2 NS for the deficit');
        var tdpDoz = Math.round(kg * 10) + '–' + Math.round(kg * 15) + ' mL';
        var plkUnite = (kg / 10).toFixed(1) + ' Ü';

        if (dar) {
          return [
            S.kutu(14, 14, 332, 84, { dolgu: 'basic-soft', renk: 'basic', yazi: ['4-2-1 Maintenance and Fasting Deficit', 'Maintenance: ' + idame + ' mL/h · Total deficit: ' + acik + ' mL', '1. sa: ' + s1 + ' mL/h · 2–3. sa: ' + s2 + ' mL/h'] }),
            S.kutu(14, 112, 332, 82, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Fluid Choice and Dextrose Warning', siviOneri, 'No dextrose bolus! Hyperglycaemia↑'] }),
            S.kutu(14, 208, 332, 80, { dolgu: 'crit-soft', renk: 'crit', yazi: ['EBV (~' + ebv + ' mL) & Massive Loss', 'Target Hct: ' + hctHedef, 'FFP/Plt: ' + tdpDoz + ' · Plt/Cryo: ' + plkUnite] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['4:2:1 Maintenance & 50–25–25% Deficit', 'Hourly maintenance: ' + idame + ' mL/h', acik + ' mL deficit → 1st h: ' + s1 + ' | 2–3. sa: ' + s2 + ' mL/h', 'Hypotension without tachycardia in dehydration!'] }),
          S.kutu(330, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Blood Volume & Transfusion (' + kg + ' kg)', 'EBV (' + ebvAd + ' mL/kg): ~' + ebv + ' mL', 'Target Hct: ' + hctHedef, 'FFP/Plt: ' + tdpDoz + ' · Plt/Cryo: ' + plkUnite] }),
          S.kutu(60, 146, 520, 78, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Fluid Type and Third-Space Losses (Atraumatic 0–2 vs Traumatic 6–10 mL/kg/h LR)', siviOneri + ' · Overload: eyelid folds disappear, Na↓'] })
        ].join('');
      },
      metin: function (p) {
        var kg = Number(p.kg) || 5;
        var aclik = Number(p.aclik) || 0;
        var idame = Math.round(idame421(kg));
        var acik = Math.round(idame * aclik);
        var s1 = Math.round(idame + acik * 0.5);
        var s2 = Math.round(idame + acik * 0.25);
        return kg + ' kg, ' + aclik + ' h fasting: Maintenance ' + idame + ' mL/h, deficit ' + acik + ' mL → in the 1st hour ' + s1 + ' mL, in the 2nd and 3rd hours ' + s2 + ' mL each (no dextrose bolus) [[K7 s. 1702–1703]].';
      }
    });
  }

  function mountKaudal(el) {
    if (!window.SEKIL) return;
    SEKIL.cizim(el, {
      baslik: 'Paediatric caudal anaesthesia anatomy and needle advancement technique',
      giris: 'Click the points on the schematic sagittal paediatric lumbosacral section to examine the lower end of the dural sac and safe caudal needle entry [[K7 s. 1704–1705]].',
      gorunumler: [
        {
          ad: 'Sagittal section',
          resim: '../img/klinik/19c-kaudal.webp',
          en: 1024,
          boy: 683, kirp: [114, 0, 800, 683],
          noktalar: [
            {
              x: 521,
              y: 296,
              ad: 'Lower end of the dural sac',
              metin: 'After the sacrococcygeal membrane is crossed, the needle is advanced only a few mm so that the dural sac is not entered, and the absence of CSF is confirmed by aspiration [[K7 s. 1704]].'
            },
            {
              x: 528,
              y: 410,
              ad: 'Caudal epidural space and needle tip',
              metin: 'After entering the epidural space with a short-bevel 22G needle, aspirate to check for blood or CSF. Absence of tachycardia after a 2 mL test dose containing 1:200,000 adrenaline is used to exclude intravascular placement [[K7 s. 1704–1705]].'
            },
            {
              x: 551,
              y: 482,
              ad: 'Sacrococcygeal ligament/membrane ("pop" sensation)',
              metin: 'The needle crosses the ligament with a characteristic "pop"; if loss of resistance is used, the syringe must be filled with saline instead of air to prevent air embolism [[K7 s. 1704]].'
            },
            {
              x: 574,
              y: 423,
              ad: 'Sacral hiatus and posterior sacral cornu margin',
              metin: 'Infection around the sacral hiatus, coagulopathy or an anatomical abnormality contraindicates a caudal block. The procedure is performed in the lateral position under light anaesthesia [[K7 s. 1704]].'
            },
            {
              x: 465,
              y: 414,
              ad: 'Anterior body of the sacrum',
              metin: 'If the needle angle is not lowered immediately after crossing the membrane, the needle may enter the anterior body of the sacrum [[K7 s. 1704]].'
            },
            {
              x: 613,
              y: 516,
              ad: '22G needle insertion angle and local anaesthetic volume',
              metin: '0.125–0.25% bupivacaine or 0.2% ropivacaine: sacral block 0.5 mL/kg, mid-thoracic block 1.25 mL/kg (4–12 h effect); urinary retention is not a problem with a single dose [[K7 s. 1705]].'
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
      baslik: 'Paediatric sedation management for procedures inside and outside the operating theatre',
      secenek: {
        id: 'sec',
        ad: 'Topic',
        liste: [
          { d: 'standart', ad: 'Standard & Risks' },
          { d: 'ajanlar', ad: 'Drug Comparison' },
          { d: 'goruntu', ad: 'Imaging & TCI' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'standart';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'standart') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Sedation Spectrum (Same Standard!)', 'Anxiolysis → Moderate → Deep → General anaesthesia', 'Fasting, preparation and monitoring exactly the same'] }),
              S.kutu(14, 108, 332, 80, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Most Common Complications', 'Moderate/deep: Airway obstruction + hypovent.', 'Deep/general: Cardiovascular depression'] }),
              S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Multiple-Agent Warning', 'Because of synergistic respiratory and CV depression,', 'doses must be reduced with more than one agent'] })
            ].join('');
          }
          return [
            S.kutu(18, 24, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Mandatory Equal Safety Standard', 'Imaging, bronchoscopy, endoscopy, catheterisation', 'Moderate/deep sedation = General anaesthesia standard', '(Fasting · Preop assessment · Monitor · PACU)'] }),
            S.kutu(330, 24, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Most Common Sedation Risks', 'Moderate/deep: Airway obstruction,', 'hypoventilation and oxygen desaturation', 'Deep sedation: Cardiovascular depression'] }),
            S.kutu(60, 146, 520, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Combined Drug Rule: If more than one sedative is given together, reduce the doses because of synergistic respiratory/CV depression'] })
          ].join('');
        }
        if (sec === 'ajanlar') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Chloral Hydrate (25–100 mg/kg PO/Rectal)', 'Slow onset (≤60 min) · Half-life 8–11 hours', 'Arrhythmia risk at high doses → POOR CHOICE'] }),
              S.kutu(14, 110, 332, 78, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Midazolam (0.5 mg/kg orally or 0.1–0.15 mg/kg IV)', 'Key advantage: Reversed by flumazenil', 'Dose should be reduced with multiple agents'] }),
              S.kutu(14, 202, 332, 74, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Propofol (Most Useful Sedative-Hypnotic)', 'Not approved for paediatric ICU sedation!', 'Only a team trained in general anaesthesia + O2/monitoring'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Agent to Avoid: Chloral Hydrate', '25–100 mg/kg orally or rectally · Onset ≤60 min', 'Long half-life (8–11 h) → prolonged somnolence', 'Tendency to cardiac arrhythmia in moderate sedation!'] }),
            S.kutu(330, 22, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Preferred: Midazolam & Propofol', 'Midazolam 0.5 PO / 0.1–0.15 IV (flumazenil!)', 'Propofol by far the most useful agent (LMA compatible)', 'Not approved in the ICU or for use without anaesthesia training'] }),
            S.kutu(60, 146, 520, 74, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Mandatory Monitoring: With propofol and all agents, O2 support and close monitoring of the airway/ventilation are essential'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Intranasal Dexmedetomidine (Imaging)', 'In infants who lack or do not need IV access,', 'it helps the infant remain still during imaging'] }),
            S.kutu(14, 110, 332, 80, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Computer-Controlled Propofol (Diprifusor)', 'Outside the USA, propofol is often given for sedation', 'via a TCI pump that maintains the target concentration'] }),
            S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['LMA and Airway Tolerance', 'At high propofol doses the LMA is generally', 'well tolerated'] })
          ].join('');
        }
        return [
          S.kutu(18, 24, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Imaging in an Infant Without IV Access', 'Intranasal dexmedetomidine is a practical needle-free option', 'Sedation helps infants remain still, especially for MRI/CT', 'Monitor vital signs'] }),
          S.kutu(330, 24, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['TCI Diprifusor and LMA Support', 'Outside the USA: Diprifusor pumps target the site concentration', 'Children tolerate the LMA well at higher propofol doses', 'Supplemental O2 + airway/ventilation monitoring mandatory'] }),
          S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Post-Procedure Care: Recovery after sedation is conducted to the same PACU standards as after general anaesthesia'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'standart';
        if (sec === 'standart') return 'The same fasting, preparation and monitoring rules as for general anaesthesia apply to moderate and deep sedation [[K7 s. 1706]].';
        if (sec === 'ajanlar') return 'Chloral hydrate is a poor choice because of its 8–11 hour half-life and arrhythmia risk, whereas propofol should be given only by a team trained in anaesthesia [[K7 s. 1707]].';
        return 'Intranasal dexmedetomidine is effective for imaging studies in infants without IV access [[K7 s. 1707]].';
      }
    });
  }

  function mountLaringospazm(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 248],
      vbDar: [360, 300],
      baslik: 'Laryngospasm prevention and stepwise emergency treatment algorithm',
      oto: false,
      adimlar: [
        {
          ad: '1. Risk & Extubation',
          metin: 'It occurs in ~1:50 anaesthetics through superior laryngeal nerve stimulation (most often at 1–3 months; URTI and passive smoking↑). The light plane between fully awake and deep extubation is the most dangerous [[K7 s. 1708]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 84, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mechanism & High-Risk Group', 'Superior laryngeal nerve stimulation → laryngeal spasm', 'Frequency: ~1:50 anaesthetics · Most common: 1–3-month-old infant', 'Triggers: Recent URTI and exposure to second-hand smoke'] }),
                S.kutu(14, 114, 332, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Safe Extubation Is Done at Two Extremes', '• Fully awake (eyes open)', '• Deep plane (breathing spontaneously, not coughing)'] }),
                S.kutu(14, 212, 332, 74, { dolgu: 'crit-soft', renk: 'crit', yazi: ['MORE DANGEROUS PLANE: Intermediate / Light Plane!', 'Extubation is avoided in this range'] })
              ].join('');
            }
            return [
              S.kutu(18, 24, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Pathophysiology and Incidence', 'Superior laryngeal nerve stimulation → involuntary spasm', '~1:50 in children · Most common in infants aged 1–3 months', 'Risk: Recent URTI + passive smoke exposure'] }),
              S.kutu(330, 24, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Timing of Extubation (Theatre / PACU)', 'Either FULLY AWAKE (as the eyes open) or', 'UNDER DEEP ANAESTHESIA (breathing spontaneously, no coughing or swallowing)', 'No proven superiority between the two protocols'] }),
              S.kutu(60, 148, 520, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Critical Rule: Avoid extubation in the light plane between awake and deep!'] })
            ].join('');
          }
        },
        {
          ad: '2. Relieving Laryngospasm: Manoeuvres and Drugs',
          metin: 'The first step is gentle PPV + jaw thrust; if this does not resolve it, deepen with IV propofol and give IV lidocaine (1–1.5 mg/kg) [[K7 s. 1708]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 80, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Step 1: Airway Manoeuvres', 'Gentle positive-pressure ventilation', '+ Pronounced jaw thrust'] }),
                S.ok([[180, 94], [180, 118]], { renk: 'warn' }),
                S.kutu(14, 118, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Step 2: Deepen the Anaesthesia', 'If there is no response, deepen with an IV propofol bolus', 'or give IV lidocaine (1–1.5 mg/kg)'] }),
                S.kutu(14, 214, 332, 72, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Recovery (PACU) Protective Position', 'Place the drowsy child on their side with a parent at the bedside'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 284, 104, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Step 1: Conservative Intervention', 'Gentle positive-pressure ventilation', '+ Jaw thrust', '(the order is didactic; the book lists the options)'] }),
              S.ok([[302, 80], [336, 80]], { renk: 'warn' }),
              S.kutu(336, 28, 286, 104, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Step 2: Pharmacological Deepening', 'Deepening anaesthesia with IV propofol', 'and/or IV lidocaine (1–1.5 mg/kg)', 'If there is no response, muscle relaxant (Step 3)'] }),
              S.kutu(60, 156, 520, 72, { dolgu: 'basic-soft', renk: 'basic', yazi: ['PACU Safety: Place the drowsy child ON THEIR SIDE so that secretions drain away from the vocal cords!'] })
            ].join('');
          }
        },
        {
          ad: '3. Muscle Relaxant Rescue',
          metin: 'If conservative steps fail, give IV suxamethonium (0.5–1 mg/kg) or rocuronium (0.4 mg/kg) + controlled ventilation; if there is no IV access, give IM suxamethonium (4–6 mg/kg) with atropine [[K7 s. 1708]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 86, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Step 3 (If IV Access Present): Paralysis', 'IV suxamethonium (0.5–1 mg/kg) OR', 'IV rocuronium (0.4 mg/kg) + controlled PPV'] }),
                S.ok([[180, 100], [180, 124]], { renk: 'crit' }),
                S.kutu(14, 124, 332, 86, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Step 3 (If No IV Access): IM Rescue', 'If conservative measures are not enough:', 'IM suxamethonium (4–6 mg/kg) + atropine'] }),
                S.kutu(14, 224, 332, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['PACU Emergence: Family at the bedside reduces anxiety'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 292, 106, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Intravenous Rescue (Paralysis + PPV)', 'IV suxamethonium: 0.5–1 mg/kg (rapid relief of laryngospasm)', 'or IV rocuronium: 0.4 mg/kg', 'Controlled ventilation is then provided'] }),
              S.kutu(330, 28, 292, 106, { dolgu: 'warn-soft', renk: 'warn', yazi: ['If No Venous Access (IM Alternative)', 'If conservative methods fail:', 'IM suxamethonium (4–6 mg/kg) + atropine', '(acceptable alternative)'] }),
              S.kutu(60, 156, 520, 70, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Emergence Psychology: Having the parents at the bedside as the child begins to regain consciousness reduces anxiety'] })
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
      baslik: 'Post-intubation croup treatment and paediatric multimodal pain protocols',
      secenek: {
        id: 'sec',
        ad: 'Chapter',
        liste: [
          { d: 'krup', ad: 'Post-intubation Croup' },
          { d: 'agri', ad: 'Multimodal & PCA' },
          { d: 'epi', ad: 'Epidural Infusion' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'krup';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'krup') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 86, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Croup Risk Factors (Cricoid Oedema)', '1–4 years · Large tube (if no leak at 10–25 cm)', 'Repeat intubation · Head and neck surgery · Tube movement'] }),
              S.kutu(14, 114, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Timing Difference (Laryngospasm vs Croup)', 'Laryngospasm immediate; croup develops within ≤3 h'] }),
              S.kutu(14, 202, 332, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Prevention & Effective Treatment', 'Prevention: IV dexamethasone 0.25–0.5 mg/kg', 'Treatment: Nebulised racemic adrenaline (2.25%)'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Croup Risk Factors (Cricoid Region)', '1–4 years · Tube with no leak at 10–25 cm H2O', 'Repeated intubation attempts · Prolonged surgery · Head and neck surgery', 'Coughing / head movement with the tube in place'] }),
            S.kutu(330, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Timing & Specific Treatment', 'Later than laryngospasm, almost always within 3 h', 'Prevention: IV dexamethasone 0.25–0.5 mg/kg', 'Treatment: 0.25–0.5 mL 2.25% racemic adrenaline (+2.5 mL saline)'] }),
            S.kutu(60, 146, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Protective Tube Principle: A slight gas leak at 10–25 cm H2O pressure with a correctly sized tube reduces the risk of croup'] })
          ].join('');
        }
        if (sec === 'agri') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 88, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Parenteral Opioids & Multimodal Support', 'Fentanyl 1–2 mcg/kg · Morphine 0.05–0.1 mg/kg', 'Hydromorphone 15 mcg/kg · Ketorolac 0.5–0.75 mg/kg', '+ IV dexmedetomidine + paracetamol'] }),
              S.kutu(14, 110, 332, 84, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Patient-Controlled Analgesia (≥5 Years!)', '10-min lockout: Morphine 20 mcg/kg | Hydromorphone 5 mcg/kg', 'A basal infusion increases respiratory depression!'] }),
              S.kutu(14, 208, 332, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Other Routes of Administration', 'Morphine can be given SC · Nurse/parent-controlled: controversial'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Parenteral & Opioid-Sparing Regimen', 'Fentanyl 1–2 mcg/kg · Morphine 0.05–0.1 mg/kg', 'Hydromorphone 15 mcg/kg (subcutaneous morphine also available)', 'Ketorolac 0.5–0.75 mg/kg + dexmedetomidine + paracetamol'] }),
            S.kutu(330, 22, 292, 102, { dolgu: 'clin-soft', renk: 'clin', yazi: ['PCA (Even in Children as Young as 5 Years)', '10-min lockout: Morphine 20 | Hydromorphone 5 mcg/kg', 'Basal 0–12 / 0–3 mcg/kg/h: resp. depr.↑', 'Nurse/parent-controlled analgesia common/controversial'] }),
            S.kutu(60, 146, 520, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Multimodal Principle: A regional technique + paracetamol/ketorolac/dexmedetomidine reduces the opioid requirement'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 84, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Epidural Analgesia Mixtures', '0.1–0.125% bupivacaine or 0.1–0.2% ropivacaine', '+ Fentanyl 2–2.5 mcg/mL (or morphine/hydromorphone)'] }),
            S.kutu(14, 112, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Infusion Rate and Catheter Position', 'By catheter level & weight: 0.1–0.4 mL/kg/h'] }),
            S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Peripheral Continuous Catheters', 'Chosen less often in children than in adults'] })
          ].join('');
        }
        return [
          S.kutu(18, 24, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Local Anaesthetic + Opioid Mixture', '0.1–0.125% bupivacaine or 0.1–0.2% ropivacaine', '+ 2–2.5 mcg/mL fentanyl (or morphine/hydromorphone)'] }),
          S.kutu(330, 24, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Infusion Rate & Nerve Catheters', 'Recommended rate: 0.1–0.4 mL/kg/h', '(According to catheter level, weight and concentration)'] }),
          S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Comparison: Continuous peripheral nerve block infusions are used less often in children than in adults'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'krup';
        if (sec === 'krup') return 'Post-intubation croup appears within ≤3 hours; IV dexamethasone (0.25–0.5 mg/kg) is used for prevention and nebulised racemic adrenaline for treatment [[K7 s. 1708–1709]].';
        if (sec === 'agri') return 'PCA can be used from 5 years of age (10-min lockout, morphine 20 mcg/kg or hydromorphone 5 mcg/kg); a basal infusion increases respiratory depression [[K7 s. 1709]].';
        return 'Postoperative epidural infusion is given as 0.1–0.125% bupivacaine/0.1–0.2% ropivacaine + 2–2.5 mcg/mL fentanyl at 0.1–0.4 mL/kg/h [[K7 s. 1709]].';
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
