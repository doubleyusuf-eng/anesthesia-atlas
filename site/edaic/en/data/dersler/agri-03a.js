/* Ağrı 03a · Akut postoperatif ağrı (K8 = Miller Anestezi 9. baskı Türkçe çevirisi, C2 B81, PDF s. 1054–1064).
   Ders metni, sorular ve şekil açıklamaları bu atlas için yazılmıştır; kitaptan metin ya da şekil kopyalanmaz. */
VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag03a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (baslik, sutun, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${baslik}</caption><thead><tr>${sutun.map((s) => `<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((h) => `<td>${h}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['donusum', 'Acute to chronic'],
    ['etki', 'Acute effects'],
    ['preventif', 'Preventive analgesia'],
    ['cokyonlu', 'Multimodal analgesia'],
    ['hka', 'IV PCA'],
    ['nnt', 'NNT chart'],
    ['nsaii', 'NSAID safety'],
    ['adjuvan', 'Other nonopioids'],
    ['noro', 'Neuraxial opioid'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/agri/03a'] = {
    grup: 'dersler',
    eyebrow: 'Pain · Chapter 3 · Lesson 03a · Miller supplement',
    baslik: 'Acute-to-chronic pain transition, preventive analgesia, the NNT chart, IV PCA and CSF pharmacokinetics of neuraxial opioids',
    lede: `Poorly controlled postoperative pain can become chronic. ${K8(1054)} This lesson explains the rationale for preventing sensitisation, then covers patient-controlled analgesia settings, the relative efficacy of nonopioids and the journey of opioids through the cerebrospinal fluid. ${K8('1054–1064')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="ag03a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="ag03a-donusum">
  <h2>When does acute pain become chronic?</h2>
  <p class="intro">There is no precise time limit for the transition from acute to chronic pain. ${K8(1055)} A noxious stimulus can trigger new gene expression in the dorsal horn within an hour; this change is enough to alter pain behaviour over the same period. ${K8(1055)}</p>
  ${sekil('duyarli', 'Sensitisation of the dorsal horn', `Schematic model; the discharge frequency is not a measured value. ${K8(1055)}`)}
  <p>Nociceptive transmission can change at many levels, and continuous stimulation can sensitise the nervous system rapidly. ${K8(1054)}</p>
  <p>Surgical tissue damage leads to the release of histamine, bradykinin, prostaglandin, serotonin and nerve growth factor. ${K8(1055)} Substance P and calcitonin gene-related peptide released from the nerve endings produce vasodilatation and extravasation through neurogenic inflammation. ${K8(1055)} Input carried by Aδ and C fibres is integrated in the dorsal horn with descending serotonergic, noradrenergic, GABA-mediated and enkephalin-mediated signals. ${K8(1055)}</p>
  <p>Details of the pain pathways are in <a href="#/dersler/agri/01a">Lesson 01a</a>, and sensitisation and wind-up are in <a href="#/dersler/agri/01b">Lesson 01b</a>.</p>
  <ul>
    <li><b>Peripheral sensitisation:</b> the activation threshold falls, the frequency of response to a stimulus and the basal (spontaneous) discharge increase, and silent nociceptors are also activated. ${K8(1055)}</li>
    <li><b>Central sensitisation:</b> hypersensitivity to pain caused by changes that persist in the central nervous system (CNS) after tissue damage. ${K8(1055)}</li>
    <li><b>Hyperexcitability:</b> an exaggerated and prolonged response of neurons to normal afferent stimulation. ${K8(1055)}</li>
    <li><b>Molecular candidate:</b> the NMDA receptor may be particularly important in the progression to chronicity after acute injury; substance P and protein kinase C may also contribute. ${K8(1055)}</li>
  </ul>

  <h3>Chronic postsurgical pain (CPSP)</h3>
  <p>CPSP is a largely overlooked problem. ${K8(1056)} Depending on the type of operation, it develops in 10–65% of patients; in 2–10% of these patients it is severe. ${K8(1056)}</p>
  ${sekil('csda', 'How common is chronic pain after each operation?', `The sections show the operative site schematically. The ranges are the frequencies cited in the book. ${K8(1056)} For sternotomy a single value is given, and for gallbladder surgery only an upper limit. ${K8(1056)}`)}
  <p>CPSP can limit activities of daily living. ${K8(1056)}</p>
  <p>Severe acute postoperative pain is an important predictor of CPSP, but a definite causal relationship has not been established. ${K8(1056)} The area of postoperative hyperalgesia may be more important for prediction. ${K8(1056)} Intense pain before surgery can also pre-sensitise the CNS and predispose to both postoperative and chronic pain. ${K8(1056)}</p>
  <p>In the USA, acute pain guidelines emphasise the responsibility of institutions for perioperative analgesia. ${K8(1054)} The acute pain service developed by anaesthetists provides perioperative consultation and treatment outside the operating theatre as well. ${K8('1054–1055')}</p>
  <p>Because of the risk of severe pain, involving the pain team in preoperative assessment is recommended; this involvement may reduce the frequency and severity of postoperative pain. ${K8('1055–1056')} A surgical patient with chronic pain is often poorly served because of the arbitrary separation of “acute” and “chronic” pain services. ${K8(1055)}</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-etki">
  <h2>Acute consequences of unrelieved pain</h2>
  <p class="intro">Nociceptive input can cause harm by three routes: the neuroendocrine stress response, sympathetic activation and inhibitory spinal reflexes. ${K8('1055–1056')}</p>
  ${sekil('organ', 'How does uncontrolled pain affect different organs?', K8(1056))}
  <p>In damaged tissue, mediators such as cytokines, prostaglandins, leukotrienes and tumour necrosis factor α accompany the systemic stress response. ${K8('1055–1056')} Metabolism accelerates, oxygen consumption rises and energy sources are released from stores. ${K8(1056)} Protein breakdown and negative nitrogen balance make recovery harder. ${K8(1056)}</p>
  ${tablo('Three pathways and their clinical consequences', ['Pathway', 'What happens?', 'Possible outcome'], [
    ['Neuroendocrine stress', `Cortisol, ACTH, ADH, glucagon, aldosterone, renin, angiotensin II and catecholamines rise; anabolic hormones fall. ${K8(1056)}`, `Sodium and water retention; increases in blood glucose, free fatty acids, ketones and lactate; negative nitrogen balance. ${K8(1056)}`],
    ['Coagulation and immunity', `Natural anticoagulants fall, procoagulants rise and fibrinolysis is suppressed; platelet reactivity and plasma viscosity increase. ${K8(1056)}`, `Deep vein thrombosis, graft failure, myocardial ischaemia. ${K8(1056)} Immunosuppression related to the severity of surgical damage may increase; hyperglycaemia may contribute to this and to poor wound healing. ${K8(1056)}`],
    ['Sympathetic activation', `Myocardial O₂ consumption rises. ${K8(1056)} Coronary vasoconstriction and weakened metabolic vasodilatation reduce O₂ delivery. ${K8(1056)}`, `Myocardial ischaemia and infarction; delayed gastrointestinal motility, paralytic ileus. ${K8(1056)}`],
    ['Spinal reflex', `Phrenic nerve activity and gastrointestinal function are suppressed reflexly; skeletal muscle tone increases. ${K8('1055–1056')}`, `Respiratory function falls, particularly after upper abdominal and thoracic surgery; shallow breathing and inadequate coughing predispose to pulmonary complications. ${K8(1056)}`]
  ])}
  <p>In ileus, central and local inhibitory effects act together. ${K8(1056)} The stress response is proportional to the degree of surgical trauma and is influenced by the type of anaesthesia. ${K8(1056)} The details of the hormones are in <a href="#/dersler/fizyoloji/79">Physiology 79</a>. When the stress response, sympathetic activity and spinal reflexes are attenuated, the risk of complications and death may fall and patient satisfaction may rise. ${K8(1056)}</p>
  <p>A patient whose pain is controlled early, particularly with a continuous epidural or peripheral catheter, can take an active part in rehabilitation; quality of life may also improve. ${K8(1056)}</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-preventif">
  <h2>Pre-emptive or preventive?</h2>
  <p class="intro">The intensity and duration of the blockade may matter more than the exact timing of the intervention. ${K8(1057)}</p>
  ${sekil('zaman', 'The same operation, three analgesia windows', `The curves are a schematic model illustrating the concept; the book gives no numerical time course. ${K8(1057)}`)}
  <div class="cols">
    <div class="card">
      <h3>Pre-emptive analgesia (the old term)</h3>
      <p>An intervention given before surgical injury that is more effective than the same treatment given after surgery. ${K8(1056)} A single dose before incision does not reduce pain behaviour beyond the expected duration of the drug. ${K8(1057)} When the afferent block wears off, the injury can restart central sensitisation. ${K8(1057)} This definition has fallen out of favour because clinical trials were negative. ${K8(1057)}</p>
    </div>
    <div class="card">
      <h3>Preventive analgesia</h3>
      <p><b>Any regimen</b> given <b>at any time</b> in the perioperative period to control the sensitisation caused by pain. ${K8(1057)} It covers preoperative, intraoperative and postoperative treatment together. ${K8(1057)}</p>
    </div>
  </div>
  <p>Definitions in the literature become progressively broader: before incision only; the intraoperative period covering incisional injury only; the intraoperative and postoperative periods covering incisional and inflammatory injury; the whole perioperative period. ${K8(1057)} The first two narrow definitions may have contributed to the failure of studies to find an effect. ${K8(1057)}</p>
  <ul>
    <li>An incomplete or inadequate intervention does not count as preventive, even if it is given before the incision. ${K8(1057)}</li>
    <li>The inflammatory response keeps sensitisation going in the postoperative period too; the definition cannot be limited to the intraoperative period. ${K8(1057)}</li>
    <li>The greatest benefit is seen with complete multisegmental blockade of the noxious stimulus, extended into the postoperative period. ${K8(1057)}</li>
    <li>In a patient with pre-existing pain, central sensitisation may have begun before the incision; postoperative pain may be more severe. ${K8(1057)}</li>
  </ul>
  <p>In a patient with no history of pain, the process can begin with the incision. ${K8(1057)} Existing acute or chronic pain, on the other hand, can worsen in both inpatient and day-case surgery. ${K8(1057)} Preventing sensitisation could theoretically reduce early hyperalgesia and chronic pain and improve quality of life during recovery. ${K8(1057)}</p>
  <p>Experimental studies strongly support the concept; the clinical evidence, however, is doubtful, mostly because of methodological problems. ${K8(1054)} In many studies the design is unclear and the two terms are confused. ${K8(1057)}</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-cokyonlu">
  <h2>Multimodal analgesia and ERAS</h2>
  <p class="intro">Because several mechanisms contribute to surgical pain, a single method may be inadequate. ${K8(1057)} Drugs acting on different targets can strengthen analgesia together and reduce the side effects of each. ${K8(1054)} ${K8(1057)}</p>
  ${sekil('yol', 'Where along the pain pathway does each intervention act?', `The rings show the selected targets, and the flow is schematic. ${K8(1055)} ${K8('1057–1058')} ${K8('1060–1063')}`)}
  <p>The approach extends beyond medication. Patient education and management of expectations, local infiltration, peripheral nerve blocks and neuraxial analgesia, early mobilisation, enteral feeding and attenuation of the stress response go together. ${K8(1057)}</p>
  <p>In major abdominal or thoracic procedures, this strategy has provided the following compared with conventional treatment: ${K8(1057)}</p>
  <ul>
    <li>Less hormonal and metabolic stress, and preserved body protein ${K8(1057)}</li>
    <li>Earlier extubation and lower pain scores ${K8(1057)}</li>
    <li>Earlier return of bowel function and earlier achievement of intensive care discharge criteria ${K8(1057)}</li>
  </ul>
  <p>Enhanced recovery after surgery (ERAS) programmes can shorten hospital stay, reduce morbidity and cost, and increase satisfaction while maintaining safety. ${K8(1057)} Although interest in paediatric ERAS is growing, these programmes are more widely used in adults. ${K8(1057)}</p>
  <p>The key to multimodal analgesia in ERAS is to minimise opioid requirements and side effects with nonopioids. ${K8(1057)} Its wider adoption requires interdisciplinary collaboration, additional resources and an expanded pain service. ${K8('1057–1058')} The protocols themselves are in <a href="#/dersler/klinik/24a">Clinical 24a</a> and <a href="#/dersler/klinik/24c">24c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-hka">
  <h2>Intravenous patient-controlled analgesia (IV PCA)</h2>
  <p class="intro">PCA is a negative feedback loop: a patient in pain presses the button, and a patient whose pain eases does not. ${K8(1058)} If the loop is disrupted, oversedation and respiratory depression can develop. ${K8(1058)}</p>
  ${sekil('hka', 'Demand dose, lockout interval and background infusion', `A one-compartment teaching model; the horizontal zones and the curve are not measured plasma levels. ${K8(1059)} The demand dose and lockout interval are taken from Table 81.1. ${K8(1059)} The time axis illustrates the 4-hour recording limit. ${K8(1058)} The model is not used to calculate doses. ${K8('1058–1059')}`)}

  <p>When choosing treatment, consider the patient’s preferences together with the individual benefits and risks of systemic and regional methods. ${K8(1058)} Anatomical, physiological, pharmacological and psychosocial needs may differ in children and in patients with obesity, opioid tolerance or obstructive sleep apnoea. ${K8(1054)}</p>
  <h3>Why opioids, and why titration?</h3>
  <p>Opioids are the cornerstone of postoperative analgesia. ${K8(1058)} Peripheral receptors may also play a role. ${K8(1058)} Opioids exert their effects mainly through μ receptors in the CNS; in theory they have no analgesic ceiling. ${K8(1058)} The real limit is set by tolerance and by nausea, vomiting, sedation and respiratory depression. ${K8(1058)} Receptor-level detail is in <a href="#/dersler/farmakoloji/10a">Pharmacology 10a</a>.</p>
  <p>For systemic treatment, the oral and IV routes are chosen most often. ${K8(1058)} Subcutaneous, transcutaneous, transmucosal and intramuscular (IM) administration are also possible. ${K8(1058)} A patient who cannot tolerate oral intake may need parenteral administration. ${K8(1058)}</p>
  <p>The relationship between dose, serum level and analgesia varies from patient to patient and over time in the same patient. ${K8(1058)} With the IM route, the serum level is more variable than with the IV route. ${K8(1058)} An “as required” (PRN) prescription, together with the delay in administration, cannot accommodate this variability. ${K8(1058)} With PCA, the patient titrates to their own requirement, so the effect of pharmacokinetic and pharmacodynamic differences may be reduced. ${K8(1058)}</p>
  <p>In moderate to severe pain, parenteral administration provides faster and more reliable pain relief than oral administration. ${K8(1058)} When the pain is controlled and oral intake begins, treatment is switched to the oral route. ${K8(1058)}</p>

  <h3>The pump’s three settings</h3>
  <ul>
    <li><b>Demand (bolus) dose.</b> If it is too small, analgesia is inadequate; if it is too large, the risk of respiratory depression rises. ${K8(1058)} The optimal demand dose has not been established. ${K8(1058)} In an opioid-naive patient, the data suggest 1 mg for morphine and 40 µg for fentanyl. ${K8(1058)} In clinical practice, the usual fentanyl dose is lower at 10–20 µg. ${K8('1058–1059')}</li>
    <li><b>Lockout interval.</b> This is a safety feature of the pump. ${K8(1059)} If it is long, efficacy falls; if it is short, the patient may receive a new dose before fully feeling the effect of the previous one, and side effects may increase. ${K8(1059)} Most are 5–10 min. ${K8(1059)} The optimal interval is unknown; changing it within this range has not been shown to affect analgesia or side effects. ${K8(1059)}</li>
    <li><b>Background infusion.</b> It is not routinely recommended in opioid-naive adults: it does not improve analgesia, sleep or recovery, and it increases the opioid dose and respiratory events. ${K8(1059)} It may be useful in opioid-tolerant or paediatric patients. ${K8(1059)}</li>
  </ul>

  ${tablo(`IV PCA regimens ${K8(1059)}`, ['Drug (concentration)', 'Bolus', 'Lockout (min)', 'Continuous infusion'], [
    ['<b>Morphine</b> (1 mg/mL), adult', '0.5–2.5 mg', '5–10', '—'],
    ['Morphine, paediatric', '0.01–0.03 mg/kg (maximum 0.15 mg/kg/h)', '5–10', '0.01–0.03 mg/kg/h'],
    ['<b>Fentanyl</b> (0.01 mg/mL), adult', '10–20 µg', '4–10', '—'],
    ['Fentanyl, paediatric', '0.5–1 µg/kg (maximum 4 µg/kg/h)', '5–10', 'The printed value is doubtful; see the note'],
    ['<b>Hydromorphone</b> (0.2 mg/mL), adult', '0.05–0.25 mg', '5–10', '—'],
    ['Hydromorphone, paediatric', '0.003–0.005 mg/kg (maximum 0.02 mg/kg/h)', '5–10', '0.003–0.005 mg/kg/h'],
    ['<b>Alfentanil</b> (0.1 mg/mL)', '0.1–0.2 mg', '5–8', '—'],
    ['<b>Methadone</b> (1 mg/mL)', '0.5–2.5 mg', '8–20', '—'],
    ['<b>Oxymorphone</b> (0.25 mg/mL)', '0.2–0.4 mg', '8–10', '—'],
    ['<b>Sufentanil</b> (0.002 mg/mL)', '2–5 µg', '4–10', '—'],
    ['<b>Buprenorphine</b> (0.03 mg/mL) *', '0.03–0.1 mg', '8–20', '—'],
    ['<b>Nalbuphine</b> (1 mg/mL) *', '1–5 mg', '5–15', '—'],
    ['<b>Pentazocine</b> (10 mg/mL) *', '5–30 mg', '5–15', '—']
  ])}
  <p>* Agonist–antagonist. ${K8(1059)} Unless otherwise stated, doses are for adults. ${K8(1059)} If necessary, analgesia is first achieved with an IV loading dose that is titrated. ${K8(1059)} The dose is reduced in the elderly and in high-risk patients. ${K8(1059)}</p>
  <div class="note plain"><b>Atlas note.</b> The book prints the paediatric fentanyl infusion as 0.003–0.005 “µxg/kg/h”; the numerical range is the same as in the hydromorphone row, and the unit is unclear. ${K8(1059)} Because there may be a typesetting error, do not use this value as a dose. ${K8(1059)}</div>

  <h3>What advantages does IV PCA offer over PRN opioids?</h3>
  ${tablo('IV PCA compared with PRN opioids', ['Outcome', 'Finding'], [
    ['Analgesia and patient satisfaction', `Better with PCA ${K8(1059)}`],
    ['Opioid consumption and itching', `Greater with PCA ${K8(1059)}`],
    ['Overall frequency of adverse events', `No difference ${K8('1059–1060')}`],
    ['Respiratory depression', `Rare (about 1.5%); no more frequent than with PRN systemic or neuraxial opioids ${K8(1060)}`],
    ['Cost', `It is not clear whether it is cheaper ${K8(1059)}`]
  ])}
  <p>Patients generally prefer IV PCA to IV, IM or subcutaneous PRN opioids. ${K8(1059)} The sense of control and not having to ask a nurse for medication also play a part in satisfaction, which makes it complicated to measure. ${K8('1059–1060')} Superiority over conventional methods is not specific to the IV route: PCA can also be given orally, subcutaneously, iontophoretically, paravertebrally and epidurally. ${K8(1054)}</p>
  <p><b>Risk factors for respiratory depression:</b> background infusion, advanced age, co-administered sedative–hypnotics, coexisting respiratory disease such as obstructive sleep apnoea (OSA), and programming or administration errors. ${K8(1060)} The device is relatively trouble-free; most problems arise from the user or operator. ${K8(1058)}</p>
  ${sekil('pompa', 'PCA at the bedside: what do you check?', K8(1058))}
  <p>In daily monitoring, review the written order, the administration record and the patient’s clinical response together. ${K8(1058)} These monitoring items apply to both systemic opioids and regional analgesia. ${K8(1058)}</p>
  ${tablo(`Monitoring and documentation in postoperative analgesia ${K8(1058)}`, ['Heading', 'What to record'], [
    ['Drug and pump', 'Drug, concentration, dose; demand dose, lockout, background rate; total amount delivered, successful and unsuccessful requests; 1-hour and 4-hour limits; additional analgesics'],
    ['Routine monitoring', 'Temperature, pulse, blood pressure, respiratory rate, mean pain score; pain score at rest and on movement; pain relief'],
    ['Side effects', 'Hypotension, bradycardia, tachycardia; respiratory rate and <b>sedation level</b>; nausea and vomiting, itching, urinary retention'],
    ['Neurological examination', 'Motor block or function, sensory level, signs of epidural haematoma'],
    ['Instructions', 'Treatment of side effects; concurrent CNS depressants; thresholds for calling the doctor; contact details for 24-hour cover, 7 days a week; emergency analgesia in the event of pump failure']
  ])}
</section>

<section class="wrap blk ders-sec" id="ag03a-nnt">
  <h2>How to read the NNT chart</h2>
  <p class="intro">In moderate to severe postoperative pain, NNT is the number of patients who need to be treated to obtain more than 50% relief in one additional patient compared with placebo. ${K8('1060–1061')} For this endpoint, <b>the smaller the mean NNT, the greater the efficacy</b>. ${K8('1060–1061')}</p>
  ${sekil('nnt', 'Efficacy ranking of single-dose analgesics', `Dots show the mean NNT, and lines show the 95% confidence interval. ${K8(1060)} Drug icons are schematic. In the narrow view, Oxy. denotes oxycodone, Cod. denotes codeine and Para. denotes paracetamol. Select the row to see the full name and dose. ${K8('1060–1061')}`)}
  ${tablo(`NNT for single-dose analgesics ${K8(1060)}`, ['Drug and dose', 'NNT', '95% CI'], [
    ['Diclofenac 100 mg PO', '1.9', '1.6–2.2'],
    ['Celecoxib 400 mg PO', '2.1', '1.8–2.5'],
    ['Diclofenac 50 mg PO', '2.3', '2.3–2.7'],
    ['Ibuprofen 600 mg PO', '2.4', '1.9–3.3'],
    ['Oxycodone 15 mg PO', '2.4', '1.5–4.9'],
    ['Oxycodone 5 mg + paracetamol 325 mg PO', '2.5', '2.0–3.2'],
    ['Ketorolac 10 mg PO', '2.6', '2.3–3.1'],
    ['Naproxen 550 mg PO', '2.7', '2.3–3.3'],
    ['Morphine 10 mg IM', '2.9', '2.6–3.6'],
    ['Ketorolac 30 mg IM', '3.4', '2.5–4.9'],
    ['Celecoxib 200 mg PO', '3.5', '2.9–4.4'],
    ['Paracetamol 1000 mg PO (Figure 81.1)', '3.8', '3.4–4.4'],
    ['Aspirin 1000 mg PO', '4.0', '3.2–5.4'],
    ['Codeine 60 mg + paracetamol 600–650 mg PO', '4.2', '3.4–5.3'],
    ['Aspirin 600–650 mg PO', '4.4', '4.0–4.9'],
    ['Tramadol 100 mg PO', '4.8', '3.8–6.1'],
    ['Gabapentin 600 mg PO', '11', '6.0–35'],
    ['Codeine 60 mg PO', '16.7', '11.0–48.0']
  ])}
  <div class="note plain"><b>Atlas note.</b> The book’s Table 81.2 prints the paracetamol dose as 100 mg, but Figure 81.1 shows 1000 mg. ${K8('1060–1061')} The lesson uses the 1000 mg label on the chart. ${K8('1060–1061')}</div>
  <p>PO denotes oral and IM denotes intramuscular administration. ${K8(1060)} Make three comparisons.</p>
  <ul><li>First, many single-dose oral NSAIDs lie in the same region as IM morphine 10 mg. ${K8(1060)}</li><li>When celecoxib is increased from 200 mg to 400 mg, the NNT falls from 3.5 to 2.1. ${K8(1060)}</li><li>For codeine alone, the confidence interval is as wide as 11–48. ${K8(1060)}</li></ul>
  <p>Figure 81.1 also shows ibuprofen 400 mg, paracetamol 1000 mg + codeine 60 mg, valdecoxib 20 and 40 mg, and rofecoxib 50 mg; their 95% CIs, read from the chart, lie between about 1.3 and 2.9. ${K8(1061)} Details of the coxibs are in <a href="#/dersler/farmakoloji/10d">Pharmacology 10d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-nsaii">
  <h2>NSAIDs: benefit, bleeding, kidney and bone</h2>
  <p class="intro">NSAIDs suppress cyclo-oxygenase, and therefore the prostaglandins that mediate peripheral sensitisation; spinal COX inhibition may also contribute to analgesia. ${K8(1060)} Enzyme and drug details are in <a href="#/dersler/farmakoloji/10c">Pharmacology 10c</a>.</p>
  ${sekil('cox', 'Select the enzyme and observe the effect on the tissue', `Schematic illustration. ${K8('1060–1061')}`)}
  <p>NSAIDs, which can be given orally or parenterally, provide analgesia by a mechanism different from that of opioids and local anaesthetics. ${K8(1060)} Constitutive COX-1 contributes to haemostasis and protection of the gastric mucosa, whereas COX-2, which is inducible by inflammation, contributes to pain and fever. ${K8(1060)}</p>
  <p>Alone they are effective in mild to moderate pain, and in moderate to severe pain they are added to an opioid. ${K8(1060)} When added to opioid-based IV PCA, NSAIDs lower pain scores by a statistically significant but probably clinically unimportant amount. ${K8(1060)} NSAIDs, COX-2 inhibitors and paracetamol all reduce morphine consumption. <b>Only NSAIDs reduce nausea, vomiting and sedation.</b> ${K8(1060)}</p>
  ${tablo('NSAID safety: question and evidence', ['Question', 'The book’s answer'], [
    ['Bleeding', `The COX-1 product thromboxane A₂ mediates vasoconstriction and platelet aggregation. ${K8(1060)} Its reduction can impair haemostasis. ${K8(1060)} The evidence is uncertain: ketorolac surveillance showed no significant increase in operative site bleeding, and recent meta-analyses found no increase in perioperative bleeding with ibuprofen and ketorolac. ${K8('1060–1061')} COX-2 inhibitors affect platelets very little, even above therapeutic doses. ${K8(1061)} Meta-analyses have shown no increase in perioperative bleeding with these drugs. ${K8('1060–1061')}`],
    ['Kidney', `Prostaglandins dilate renal vessels and contribute to diuresis and natriuresis. ${K8(1061)} The risk rises with hypovolaemia, abnormal renal function or electrolyte disturbance. ${K8(1061)} In a euvolaemic patient with normal kidneys, there may be only a transient, insignificant decline in renal function; NSAIDs should not be withheld from such a patient. ${K8(1061)}`],
    ['Stomach and bronchus', `COX-1 inhibition increases the risk of gastrointestinal bleeding; complications are fewer with COX-2 inhibitors. ${K8(1061)} NSAIDs, including aspirin, can increase bronchospasm. ${K8(1061)}`],
    ['Fracture healing', `The effect on osteogenesis is debated. ${K8(1060)} In high-quality studies, the risk of nonunion was not increased; they can be used for a short time in fracture pain. ${K8(1060)} They have also been used to reduce heterotopic ossification after acetabular/hip fracture and hip replacement. ${K8(1060)}`],
    ['Spinal fusion', `The book finds short-term (&lt;14 days) normal-dose use safe and gives the example of &lt;120 mg for ketorolac. ${K8(1060)} In this example the time unit is not stated. ${K8('1060–1061')} An increased risk of nonunion has been reported with ketorolac &gt;120 mg/day. ${K8('1060–1061')} Spine surgeons may nevertheless be reluctant. ${K8('1060–1061')}`],
    ['Anastomotic leak', `Most studies suggesting an association are flawed or biased; one meta-analysis shows no statistically significant increase. ${K8(1061)}`]
  ])}
  <h3>COX-2 inhibitors and the heart</h3>
  <p>Long-term use increases cardiovascular risk; rofecoxib was withdrawn for this reason. ${K8(1061)} The risk varies with the drug, the dose and the patient. ${K8(1061)} Perioperative use of potent COX-2 inhibitors increased complications in high-risk patients such as those undergoing coronary bypass, and did not increase them in low-risk patients outside major cardiac surgery. ${K8(1061)}</p>
  <ul>
    <li><b>Celecoxib</b> is less COX-2 selective than rofecoxib. ${K8(1061)} In a randomised trial of 24 081 patients, it was non-inferior to ibuprofen and naproxen in terms of cardiovascular safety. ${K8(1061)}</li>
    <li>In 10 873 patients undergoing total joint arthroplasty, perioperative NSAIDs were not associated with an increase in myocardial ischaemia and may have shortened hospital stay. ${K8(1061)}</li>
  </ul>
  <p>IV ibuprofen and intranasal ketorolac are newer forms approved for acute postoperative pain; cost remains a problem. ${K8('1061–1062')}</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-adjuvan">
  <h2>Paracetamol, gabapentinoids, ketamine and tramadol</h2>
  <p class="intro">When comparing analgesics, evaluate the change in pain intensity and side effects together with opioid requirement. ${K8('1062–1063')}</p>
  ${sekil('sinaps', 'One synapse, different targets', `Schematic illustration; the numbers of molecules are not measured values. ${K8('1062–1063')}`)}

  <h3>Paracetamol</h3>
  <ul>
    <li>It acts centrally: it activates descending serotonergic pathways and suppresses prostaglandin synthesis. ${K8(1062)} Its relationship with COX-3 is uncertain. ${K8(1060)}</li>
    <li>The recommended maximum dose in adults is <b>4 g/day</b>. ${K8(1062)}</li>
    <li>In a joint arthroplasty study, the IV form (FDA approval 2011) reduced pain and opioid consumption compared with placebo, prolonged the time to rescue morphine and increased satisfaction. ${K8(1062)}</li>
    <li>A meta-analysis of 4 studies and 865 patients in hip and knee arthroplasty found reductions in pain, opioid use, nausea and vomiting on days 1–3; the quality of the studies has been questioned. ${K8(1062)}</li>
    <li>Peak concentrations are reached sooner after IV administration, but this has not been shown to increase clinical efficacy. ${K8(1062)} The decision is made according to oral intake and cost. ${K8(1062)}</li>
  </ul>
  <p>Paracetamol, which also has an antipyretic effect, is generally used together with other analgesics. ${K8(1062)} In the 2013 data cited by the book, the cost increase in hospitals adopting the IV form could be significant depending on the quantity used. ${K8(1062)}</p>

  <h3>Gabapentin and pregabalin</h3>
  <ul>
    <li>They bind to the α₂δ subunit of the calcium channel and reduce calcium entry and excitatory neurotransmitter release. ${K8(1062)}</li>
    <li>Pregabalin is absorbed faster; its bioavailability is ≥90%, compared with &lt;60% for gabapentin. ${K8(1062)} Kinetics: <a href="#/dersler/farmakoloji/18c">Pharmacology 18c</a>.</li>
    <li>Gabapentin enhances the opioid effect at rest and on movement, and reduces opioid consumption and side effects; it probably increases sedation and dizziness. ${K8(1062)}</li>
    <li>One pregabalin meta-analysis found a reduction in opioid consumption and related side effects but no difference in pain intensity; the other reported a short-term additional analgesic effect at the cost of increased dizziness and visual disturbance. ${K8(1062)}</li>
    <li>In some studies, the quality of the evidence for clinical benefit is low and the reporting of serious side effects is inadequate. ${K8(1062)}</li>
    <li>In studies at low risk of bias, the opioid-sparing effect is very small. ${K8(1062)} In laparoscopic surgery, gabapentinoid use is associated with an increase in <b>respiratory depression</b>. ${K8(1062)} In total hip arthroplasty, they may provide no additional analgesia. ${K8(1062)} Use is individualised. ${K8(1062)}</li>
  </ul>

  <h3>Ketamine</h3>
  <ul>
    <li>At a subanaesthetic (analgesic) dose, through NMDA antagonism, it can reduce central sensitisation and opioid tolerance. ${K8(1062)} Its general pharmacology is in <a href="#/dersler/farmakoloji/09c">Pharmacology 09c</a>.</li>
    <li>It can be given orally, IV (PCA or infusion), subcutaneously and IM. ${K8(1062)}</li>
    <li>In systematic reviews, ketamine at analgesic doses reduced pain intensity, the need for rescue analgesics, morphine consumption via PCA over 24 hours, and nausea and vomiting, with few side effects reported. ${K8(1062)} IV ketamine is particularly useful in upper abdominal, thoracic and major orthopaedic surgery. ${K8(1062)} It also reduces pain intensity in children. ${K8(1062)}</li>
    <li>At analgesic doses, amnestic and cognitive effects are rare. ${K8(1062)} The optimal dose and duration have not been determined. ${K8(1062)}</li>
    <li><b>Racemic ketamine is neurotoxic; its neuraxial use is strongly discouraged.</b> ${K8(1062)}</li>
  </ul>

  <h3>Tramadol</h3>
  <ul>
    <li>Tramadol is a synthetic opioid that acts mainly in the CNS. ${K8(1062)} It is a weak μ agonist and inhibits serotonin and noradrenaline reuptake; it also has peripheral local anaesthetic properties and has been added to brachial plexus blocks. ${K8('1062–1063')} Details: <a href="#/dersler/farmakoloji/10b">Pharmacology 10b</a>.</li>
    <li>The relative contribution of μ agonism and reuptake inhibition to analgesia has not been established. ${K8(1062)}</li>
    <li>In mild to moderate pain, it is comparable with aspirin 650 mg, codeine 60 mg or ibuprofen 400 mg. ${K8(1063)}</li>
    <li>Combining it with paracetamol can reduce side effects without lowering efficacy. ${K8(1063)} When used for PCA, it produces pain scores similar to those seen with opioids; nausea and vomiting are more common, and itching is less common. ${K8(1063)}</li>
    <li>Advantages: the relative absence of respiratory depression, major organ toxicity and suppression of motility; theoretically lower potential for abuse. ${K8(1063)}</li>
    <li>Side effects (1.6–6.1%): dizziness, drowsiness, sweating, nausea, vomiting, dry mouth, headache. ${K8(1063)}</li>
    <li><b>It is contraindicated in patients taking an MAO inhibitor;</b> it is used with caution in those with a history of seizures or raised intracranial pressure. ${K8(1063)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="ag03a-noro">
  <h2>Where does a neuraxial opioid go in the CSF?</h2>
  <p class="intro">One of the main determinants of the onset and duration of a single-dose neuraxial opioid is its degree of <b>lipophilicity</b>. ${K8(1063)} Morphine stays in the CSF and spreads cephalad; fentanyl is cleared rapidly from the CSF. ${K8(1063)}</p>
  ${sekil('bos', 'Morphine and fentanyl: a 24-hour journey', `The spread is schematic; the onset and duration ranges are from the book. ${K8(1063)}`)}
  <p>The opioid can be used alone or as an additional analgesic. ${K8(1063)} With intrathecal injection, the drug reaches the cerebrospinal fluid (CSF) directly, whereas passage from the epidural space is gradual. ${K8(1063)} The prolonged stay of hydrophilic agents in the CSF can increase upward spread and supraspinal side effects. ${K8(1063)}</p>
  ${tablo(`Lipophilic and hydrophilic opioids ${K8(1063)}`, ['Feature', 'Lipophilic: fentanyl, sufentanil', 'Hydrophilic: morphine, hydromorphone'], [
    ['Onset', '5–10 min', '30–60 min'],
    ['Duration (variable)', '2–4 h', '6–24 h'],
    ['CSF spread', 'Minimal', 'Extensive'],
    ['Site of action', 'Spinal ± systemic', 'Mainly spinal ± supraspinal'],
    ['Nausea and vomiting, itching', 'Less frequent', 'More frequent'],
    ['Respiratory depression', 'Usually early; delayed respiratory depression is very rare', 'Both early (&lt;6 h) and delayed (&gt;6 h) respiratory depression can occur']
  ])}
  <p><b>Choice:</b> in ambulatory surgery, an intrathecal lipophilic opioid with rapid onset and a duration of less than 4 hours is useful. ${K8(1063)} A hydrophilic opioid may be useful in an inpatient who is <b>monitored</b>. ${K8(1063)} How much of the effect of a single-dose lipophilic opioid is spinal and how much is systemic is not certain. ${K8(1063)}</p>

  <h3>Two clinical decisions with epidural administration</h3>
  <ul>
    <li><b>Dilute the fentanyl.</b> Giving 50–100 µg in at least 10 mL of preservative-free saline probably speeds onset and prolongs duration by increasing initial spread and diffusion. ${K8(1063)}</li>
    <li><b>If the catheter tip and incision are at different spinal levels, consider a hydrophilic opioid.</b> A single epidural dose of morphine given through a lumbar catheter for thoracic surgery is an example. ${K8(1063)}</li>
  </ul>
  ${tablo(`Neuraxial opioid doses ${K8(1064)}`, ['Drug', 'Intrathecal single dose', 'Epidural single dose', 'Epidural infusion'], [
    ['Fentanyl', '5–25 µg', '50–100 µg', '25–100 µg/h'],
    ['Sufentanil', '2–10 µg', '10–50 µg', '10–20 µg/h'],
    ['Alfentanil', '—', '0.5–1 mg', '0.2 mg/h'],
    ['Morphine', '0.1–0.3 mg', '1–5 mg', '0.1–1 mg/h'],
    ['Hydromorphone', '—', '0.5–1 mg', '0.1–0.2 mg/h'],
    ['Extended-release morphine', 'Not recommended', '5–15 mg', 'Not recommended']
  ])}
  <p>The doses are for use of the opioid alone; the table does not give a continuous intrathecal infusion dose. ${K8('1063–1064')} In the elderly and with cervical or thoracic injection, a lower dose may be sufficient. ${K8('1063–1064')} For extended-release morphine, refer to the product information. ${K8('1063–1064')}</p>
  <p>The incidence of respiratory depression varies little with the route of opioid administration; appropriate monitoring is required with every route. ${K8(1054)} Epidural and peripheral techniques, particularly with a local anaesthetic, provide better analgesia than systemic opioids and may reduce morbidity and mortality. ${K8(1063)} In a patient taking anticoagulants, the risk and benefit are weighed separately. ${K8(1063)}</p>
  <h3>How does analgesia change over the first days?</h3>
  <p>In the comparison cited by the book, the mean visual analogue scale (VAS) pain score is lower in the epidural group on every day. ${K8(1064)}</p>
  ${sekil('vas', 'Parenteral opioid and epidural analgesia', `The positions of the markers in Figure 81.2 are approximate; the numbers of observations are the printed values. The routes of administration are shown schematically. ${K8(1064)}`)}
  <p>In high-risk patients, epidural analgesia can facilitate the return of bowel function and reduce respiratory, coagulation and cardiovascular complications. ${K8(1054)} The effect may vary with the level of the catheter relative to the incision, the duration of treatment, and the choice of local anaesthetic or opioid. ${K8(1054)} The benefit and risk are weighed separately for each patient, and a monitoring protocol is applied. ${K8(1054)}</p>
  <p>Continuous epidural regimens are in <a href="#/dersler/agri/03b">Lesson 03b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Assess each statement separately, then open the rationale.</p>
  <div data-viz="mtf" data-q="ag03a-1"></div>
  <div data-viz="mtf" data-q="ag03a-2"></div>
  <div data-viz="mtf" data-q="ag03a-3"></div>
</section>

<section class="wrap blk ders-sec" id="ag03a-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>How would you plan the care of an elderly, opioid-naive patient with obstructive sleep apnoea undergoing thoracotomy? Discuss a single dose of an analgesic before incision and the option of IV morphine PCA with a background infusion afterwards. ${K8(1056)} ${K8(1057)} ${K8('1059–1060')}</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Define the risk.</strong> Chronic pain occurs in 22–67% of patients after thoracotomy. ${K8(1056)} Ask about the severity of preoperative pain. ${K8(1056)} In thoracic surgery, reflex phrenic inhibition and inadequate coughing predispose to pulmonary complications. ${K8(1056)}</li>
    <li><strong>Revise the single-dose strategy.</strong> A pre-emptive single dose gives no benefit beyond its duration of action. ${K8(1057)} Plan preventive analgesia with dense multisegmental blockade extending into the postoperative period. ${K8(1057)}</li>
    <li><strong>Multimodal foundation.</strong> Unless contraindicated, a regional technique, paracetamol (maximum 4 g/day) and an NSAID. ${K8('1060–1063')} First check the volume status and renal function. ${K8('1060–1063')} In thoracic surgery, subanaesthetic ketamine can be considered. ${K8('1060–1063')}</li>
    <li><strong>Programme the PCA safely.</strong> Reduce the reported 1 mg morphine demand dose for an opioid-naive adult to suit an elderly, high-risk patient. ${K8('1058–1059')} The lockout interval for morphine is 5–10 min. ${K8('1058–1059')} Do not add a background infusion. ${K8('1058–1059')}</li>
    <li><strong>Assess the combined respiratory risk.</strong> Advanced age, OSA, background infusion and sedatives can increase the risk of respiratory depression. ${K8(1060)} Assess the need for a gabapentinoid individually. ${K8(1062)}</li>
    <li><strong>If neuraxial morphine is chosen.</strong> It is also effective through a lumbar catheter; however, it can cause respiratory depression after 6 hours as well. ${K8('1063–1064')} A lower dose may be needed; observe the patient in a monitored bed. ${K8('1063–1064')}</li>
    <li><strong>Monitor and document.</strong> Respiratory rate, sedation level, pain on movement, pump records, whom to contact and what to do if the pump fails. ${K8(1058)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the spinal cord and the CSF. ${K8(1063)} From the lumbar injection point, show the rapid clearance of fentanyl from the CSF and the cephalad spread of morphine to the brainstem. ${K8(1063)} Below it, add bars for onset (5–10 and 30–60 min) and duration (2–4 and 6–24 h). ${K8(1063)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) How would you explain the difference between an NNT of 2.4 and 4.4 to a patient? ${K8(1060)} (2) Would you give ketorolac after spinal fusion? ${K8('1060–1061')} (3) Why is epidural fentanyl diluted in at least 10 mL of preservative-free saline? ${K8(1063)} (4) Under what circumstances does the PCA loop lose its safety? ${K8('1058–1060')}</div>
</section>

<section class="wrap blk ders-sec" id="ag03a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Change in the dorsal horn can begin within an hour. ${K8('1055–1056')} CPSP has a frequency of 10–65%; the highest rates are after amputation (30–83%) and thoracotomy (22–67%). ${K8('1055–1056')}</li>
    <li>In preventive analgesia, intensity and duration may matter more than timing. ${K8(1057)} The benefit of a single dose before incision is limited to its expected duration of effect. ${K8(1057)}</li>
    <li>IV PCA: morphine 1 mg, lockout 5–10 min; no routine background infusion in an opioid-naive adult. ${K8('1058–1060')} Respiratory depression about 1.5%. ${K8('1058–1060')}</li>
    <li>The smaller the NNT, the greater the efficacy: diclofenac 100 mg 1.9; morphine 10 mg IM 2.9; tramadol 100 mg 4.8; codeine 60 mg 16.7. ${K8(1060)}</li>
    <li>With NSAIDs, look first at volume status and renal function, then at dose and duration. ${K8('1060–1061')}</li>
    <li>The benefit of gabapentinoids is questioned and they carry a risk of respiratory depression; racemic ketamine is not given neuraxially; tramadol is contraindicated with an MAO inhibitor. ${K8('1062–1063')}</li>
    <li>Fentanyl has a rapid onset, a short duration and little spread. ${K8(1063)} Morphine has a slower onset, lasts 6–24 h, spreads to the brainstem and can cause delayed respiratory depression. ${K8(1063)}</li>
  </ul>
  <div data-viz="tamam" data-modul="agri" data-bolum="03a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/agri/02b">← Death trajectories, end-of-life symptom control, withdrawal of life support and paediatric palliative care</a>
    <a href="#/dersler/agri/03b">Next: Continuous epidural/PCEA regimens, equianalgesic conversion in opioid tolerance, OSA safety and the Acute Pain Service (APS) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Pain', onermeler });

  VERI.sorular['ag03a-1'] = soru(1, 'Regarding the transition from acute to chronic postoperative pain and preventive analgesia:', 'K8 C2 B81 · Sensitisation and preventive analgesia', [
    { t: 'A causal link between poorly controlled acute pain and chronic postoperative pain has been conclusively established.', d: false, n: 'False. The severity of acute pain is an important predictor, but a definite causal relationship has not been established [[K8 C2 s. 1056]].' },
    { t: 'A noxious stimulus can lead to new gene expression in the dorsal horn within an hour.', d: true, n: 'True. This change is enough to alter pain behaviour over the same time frame [[K8 C2 s. 1055]].' },
    { t: 'The definition of preventive analgesia requires treatment to begin before the surgical incision.', d: false, n: 'False. It covers regimens aimed at controlling sensitisation that are given at any time in the perioperative period [[K8 C2 s. 1057]].' },
    { t: 'A single dose of analgesic given before incision does not reduce pain behaviour beyond the drug’s expected duration of action.', d: true, n: 'True. When the afferent block wears off, surgical injury can restart central sensitisation [[K8 C2 s. 1057]].' },
    { t: 'In peripheral sensitisation, the activation threshold of the nociceptor rises.', d: false, n: 'False. The threshold falls; stimulus-evoked and spontaneous discharges increase [[K8 C2 s. 1055]].' }
  ]);

  VERI.sorular['ag03a-2'] = soru(2, 'About intravenous patient-controlled analgesia and nonopioid analgesics:', 'K8 C2 B81 · PCA and nonopioids', [
    { t: 'Patients using IV PCA consume more opioids and experience more itching than those receiving PRN opioids.', d: true, n: 'True. Analgesia and satisfaction are also better; no difference was found in the overall frequency of adverse events [[K8 C2 s. 1059]].' },
    { t: 'Adding a nocturnal background infusion in an opioid-naive adult improves sleep patterns.', d: false, n: 'False. Sleep, analgesia and recovery do not improve; the opioid dose and respiratory events increase [[K8 C2 s. 1059]].' },
    { t: 'A lower NNT means higher analgesic efficacy.', d: true, n: 'True. This NNT is the number of patients who need to be treated for more than 50% pain reduction [[K8 C2 s. 1060]].' },
    { t: 'NSAIDs added to opioid-based IV PCA reduce opioid-related nausea, vomiting and sedation.', d: true, n: 'True. All nonopioid regimens reduced morphine consumption, but only NSAIDs reduced these side effects [[K8 C2 s. 1060]].' },
    { t: 'Gabapentinoid use in laparoscopic surgery is associated with increased rates of respiratory depression.', d: true, n: 'True. In studies at low risk of bias, the opioid-sparing effect is also very small [[K8 C2 s. 1062]].' }
  ]);

  VERI.sorular['ag03a-3'] = soru(3, 'About neuraxial opioids and analgesic adjuvants:', 'K8 C2 B81 · Neuraxial opioid, ketamine and tramadol', [
    { t: 'The analgesic effect of intrathecal morphine begins later than that of fentanyl.', d: true, n: 'True. The onset of action is 30–60 minutes for hydrophilic opioids and 5–10 minutes for lipophilic opioids [[K8 C2 s. 1063]].' },
    { t: 'Racemic ketamine can be given safely by the intrathecal route to achieve opioid sparing.', d: false, n: 'False. Racemic mixtures are neurotoxic; their neuraxial use is strongly discouraged [[K8 C2 s. 1062]].' },
    { t: 'Tramadol is contraindicated in a patient taking a monoamine oxidase inhibitor.', d: true, n: 'True. It is also used with caution in patients with a history of seizures or raised intracranial pressure [[K8 C2 s. 1063]].' },
    { t: 'After neuraxial morphine, respiratory depression is seen only in the first 6 hours.', d: false, n: 'False. With hydrophilic opioids, early (before 6 hours) and delayed (after 6 hours) respiratory depression can occur [[K8 C2 s. 1063]].' },
    { t: 'Diluting an epidural fentanyl bolus in at least 10 mL of preservative-free saline prolongs the duration of analgesia.', d: true, n: 'True. Onset is also faster; the probable reason is increased initial spread and diffusion [[K8 C2 s. 1063]].' }
  ]);
})();
