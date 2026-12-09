/* Klinik · Bölüm 28 · Ders 28b: Rutin derlenme, ağrı, ajitasyon, PONV, titreme ve taburculuk ölçütleri (K7 s. 2428–2439). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['kl28b-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Routine PACU monitoring, pain and emergence agitation', kaynak: '[[K7 s. 2428–2432]]',
  onermeler: [
    { t: 'During emergence from general anaesthesia, if the patient is still unresponsive, the oral or nasal airway should be removed immediately and the head of the bed raised to improve oxygenation.', d: false, n: 'False. Raising the head of the bed in an unresponsive patient may cause airway obstruction; therefore a previously placed oral or nasal airway should be left in place until the patient wakes and can protect the airway. [[K7 s. 2429]]' },
    { t: 'In the PACU, blood pressure, heart rate and respiratory rate are measured at least every 5 minutes for the first 15 minutes or until the patient is stable.', d: true, n: 'True. Measurements are then routinely continued every 15 minutes; pulse oximetry and ECG are monitored continuously in all patients. [[K7 s. 2428]]' },
    { t: 'With intravenous morphine or hydromorphone, the analgesic effect peaks within minutes, while maximum respiratory depression may be delayed until 20–30 minutes later.', d: true, n: 'True. Because of this delay, patients should not be discharged without being observed in the PACU for at least 20–30 minutes after the last parenteral opioid dose. [[K7 s. 2431]][[K7 s. 2435]]' },
    { t: 'In patients given epidural morphine (3–5 mg), the risk of delayed respiratory depression is limited to the first 4 hours only.', d: false, n: 'False. After epidural morphine administration, close monitoring for 24 hours is required because of delayed respiratory depression. [[K7 s. 2431]]' },
    { t: 'The most effective treatment for central anticholinergic delirium due to atropine or hyoscine (scopolamine) is intravenous physostigmine 1–2 mg.', d: true, n: 'True. The physostigmine dose in children is 0.05 mg/kg; for persistent agitation after pain and serious systemic disturbances have been excluded, intermittent IV midazolam can be used. [[K7 s. 2431–2432]]' }
  ]
};
VERI.sorular['kl28b-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'PONV, hypothermia and postoperative shivering', kaynak: '[[K7 s. 2432–2435]]',
  onermeler: [
    { t: 'A history of smoking before surgery and volatile agents increase the likelihood of postoperative nausea and vomiting (PONV).', d: false, n: 'False. Volatile agents, nitrous oxide and opioids increase the risk of PONV, whereas a history of smoking before surgery and propofol anaesthesia reduce the likelihood of PONV. [[K7 s. 2432–2433]]' },
    { t: 'Intravenous dexamethasone (4–10 mg), in addition to its antiemetic effect, provides protection lasting up to 24 hours and can therefore also be useful for post-discharge nausea and vomiting.', d: true, n: 'True. Dexamethasone also has the advantage of providing varying degrees of analgesia and a sense of well-being or mild euphoria. [[K7 s. 2433]]' },
    { t: 'Compared with metoclopramide, ondansetron more often causes acute extrapyramidal (dystonic) reactions.', d: false, n: 'False. 5-HT₃ antagonists (ondansetron, granisetron, dolasetron) are not associated with the acute extrapyramidal and dysphoric reactions that can be seen with metoclopramide or phenothiazines. [[K7 s. 2432]]' },
    { t: 'The most important cause of intraoperative hypothermia is redistribution of heat from the body core to the peripheral compartments.', d: true, n: 'True. A cold operating theatre, a large open wound, unwarmed fluids and dry high-flow gases also contribute to hypothermia. [[K7 s. 2434]]' },
    { t: 'The most effective pharmacological agent to stop postoperative shivering is intravenous physostigmine 1–2 mg.', d: false, n: 'False. Small intravenous doses of pethidine (10–25 mg) are used to reduce or stop shivering; physostigmine is the treatment for anticholinergic delirium. [[K7 s. 2431]][[K7 s. 2435]]' }
  ]
};
VERI.sorular['kl28b-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'PACU and day-case surgery discharge criteria', kaynak: '[[K7 s. 2435–2439]]',
  onermeler: [
    { t: 'If a spinal or epidural block has not resolved 6 hours after the last dose of local anaesthetic, urgent neurological and radiological investigation is needed to exclude a spinal subdural or epidural haematoma.', d: true, n: 'True. Documenting regression of the block is important; in a neuraxial block that has not resolved by 6 hours, haematoma must be rapidly excluded. [[K7 s. 2437]]' },
    { t: 'In the Modified Aldrete scoring system, a score of at least 7 is sufficient for PACU discharge.', d: false, n: 'False. Ideally the patient is discharged when the total score is 10, and at least 9 points are required. [[K7 s. 2436]]' },
    { t: 'Patients receiving a single injection or a continuous perineural catheter infusion for regional analgesia can be discharged from the PACU while the block is still active.', d: true, n: 'True. Many institutions have protocols for early transfer to suitably monitored areas, and discharge is possible while peripheral block analgesia continues. [[K7 s. 2436–2437]]' },
    { t: 'In day-case surgery, voiding and oral intake are generally not required before discharge home; however, patients with a history of urinary retention and diabetic patients are exceptions.', d: true, n: 'True. Voiding and eating/drinking before discharge are generally no longer required; a history of urinary retention and diabetes are exceptions. [[K7 s. 2437]]' },
    { t: 'Being ready to go home after day-case anaesthesia does not mean full psychomotor recovery; 24–72 hours may be needed for activities such as driving and decision-making.', d: true, n: 'True. Patients are discharged with written instructions in the company of a responsible adult and are followed up the next day. [[K7 s. 2438–2439]]' }
  ]
};

const KL28B_NAV = [
  ['izlem', 'Routine monitoring'], ['agri', 'Pain control'], ['ajitasyon-titreme', 'Agitation and shivering'],
  ['ponv', 'PONV and Apfel'], ['taburcu', 'Discharge criteria'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary']
];
function kl28bSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl28b_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/28b'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 28 · Lesson 28b',
  baslik: 'Routine recovery, pain, agitation, PONV, shivering and discharge criteria',
  lede: 'What should be monitored during the first five minutes after arrival in the PACU, and what information should be handed over to the nurse? How should pain, agitation, nausea and vomiting, and shivering be managed, and when can the patient be safely discharged?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL28B_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl28b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl28b-izlem"><h2>Routine recovery after general and regional anaesthesia</h2>
<p class="intro">In every patient reaching the post-anaesthesia care unit (PACU), the first aim is to secure airway patency, oxygenation and haemodynamic stability at once. [[K7 s. 2428]]</p>
${kl28bSekil('izlem', 'PACU arrival, routine monitoring and handover steps', 'Move through the steps to examine the arrival check, measurement frequency, handover report and differences in regional monitoring. [[K7 s. 2428–2429]]', 'The monitor traces, record form and block regression curve are schematic; the measurement intervals (at least every 5 min for the first 15 min, then every 15 min) are from the book. [[K7 s. 2428–2429]]')}
<p>The diagram summarises four steps running from arrival to the handover report and on to O₂/regional monitoring; the handover report is given once the first vital signs have been recorded. [[K7 s. 2428–2429]]</p>
<h3>Monitoring after general anaesthesia</h3>
<p>On arrival in the PACU, airway patency, vital signs, oxygenation and level of consciousness are assessed. [[K7 s. 2428]] Blood pressure, heart rate and respiratory rate are measured at least every 5 minutes for the first 15 minutes or until stable, and every 15 minutes thereafter. [[K7 s. 2428]] Pulse oximetry and ECG are monitored continuously in all patients, and body temperature is measured at least once. [[K7 s. 2428]]</p>
<p>In awake patients, neuromuscular function is tested clinically with head lift and hand grip strength. [[K7 s. 2428]] Pain, nausea or vomiting are assessed together with hydration and output adequacy (urine flow, surgical drainage and bleeding). [[K7 s. 2428]]</p>
<div class="cols"><div class="card"><h4>Handover report to the PACU nurse</h4><ol>
<li>Relevant preoperative history (including mental status and communication problems such as language barrier, deafness, blindness or intellectual disability). [[K7 s. 2428–2429]]</li>
<li>Important intraoperative events (type of anaesthesia, surgical procedure, blood loss, fluid replacement, antibiotics and other drugs, complications). [[K7 s. 2429]]</li>
<li>Expected postoperative problems. [[K7 s. 2429]]</li>
<li>Anticipated medication needs in the PACU, such as antibiotics. [[K7 s. 2429]]</li>
<li>Post-anaesthesia orders. [[K7 s. 2429]]</li></ol></div>
<div class="card"><h4>Scope of post-anaesthesia orders</h4><ul>
<li>Analgesia and treatment of nausea and vomiting. [[K7 s. 2429]]</li>
<li>Care of epidural or perineural catheters, including the need for involvement of the acute pain service. [[K7 s. 2429]]</li>
<li>Administration of fluids or blood products. [[K7 s. 2429]]</li>
<li>Need for postoperative ventilation. [[K7 s. 2429]]</li>
<li>Chest X-ray order to follow up central venous catheterisation. [[K7 s. 2429]]</li></ul></div></div>
<p>Because transient hypoxaemia can develop even in healthy patients, all patients emerging from general anaesthesia receive supplemental oxygen and pulse oximetry. [[K7 s. 2429]] The decision to continue supplemental oxygen at discharge is based on the room-air SpO₂; an arterial blood gas sample may be taken to confirm abnormal oximetry but is often unnecessary. [[K7 s. 2429]] Oxygen therapy must be adjusted carefully in patients at risk of CO₂ retention. [[K7 s. 2429]]</p>
<p>To optimise oxygenation, patients are usually monitored with the back raised, and intermittent deep breathing and coughing are encouraged. [[K7 s. 2429]] However, because raising the head of the bed in an unresponsive patient may cause airway obstruction, a previously placed oral or nasal airway is left in place until the patient is awake and can protect their airway. [[K7 s. 2429]]</p>
<h3>Monitoring after regional anaesthesia</h3>
<p>Patients who are deeply sedated or haemodynamically unstable after regional anaesthesia should also receive supplemental oxygen in the PACU. [[K7 s. 2429]] Sensory and motor levels are recorded at regular intervals to document regression of the block. [[K7 s. 2429]]</p>
<ul><li><b>Upper limb blocks.</b> After brachial plexus blocks, padding or repeated reminders are needed so that uncoordinated arm movements do not cause self-injury. [[K7 s. 2429]]</li>
<li><b>Neuraxial blocks.</b> After spinal and epidural anaesthesia, blood pressure is monitored closely and bladder catheterisation is performed if necessary. [[K7 s. 2429]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl28b-agri"><h2>Postoperative pain control and opioid safety</h2>
<p class="intro">Although moderate and severe pain is often treated with opioids, multimodal opioid-sparing strategies and careful parenteral titration are essential to reduce opioid side effects. [[K7 s. 2430]]</p>
${kl28bSekil('analjezi', 'Analgesia and respiratory depression window by route of opioid administration', 'Select the route of administration to compare the onset of analgesia, the risk window for delayed respiratory depression and the dose ranges. [[K7 s. 2430–2431]]', 'The curve shapes are schematic; the marked times (peak within minutes, 20–30 min, 10–20 min, up to 1 hour, 24 h) and doses are from the book. The book gives no times for epidural fentanyl/sufentanil. [[K7 s. 2430–2431]]')}
<p>The route selection in the figure highlights the time difference between peak analgesia and the onset of respiratory depression: with intravenous opioids, analgesia peaks within minutes while maximum respiratory depression (especially with morphine and hydromorphone) may be delayed by 20–30 minutes, and with epidural morphine, surveillance extends to 24 hours. [[K7 s. 2431]]</p>
<h3>Opioid-sparing and oral/parenteral treatment steps</h3>
<p>Perioperative opioids cause side effects that impair recovery, such as nausea and vomiting, respiratory depression, pruritus, ileus and urinary retention. [[K7 s. 2430]] Giving oral NSAIDs, paracetamol (acetaminophen), gabapentin or pregabalin before surgery can markedly reduce postoperative opioid requirements; these drugs are continued once the patient can take oral medication again. [[K7 s. 2430]] Techniques that make use of local anaesthetics also reduce opioid consumption and its side effects. [[K7 s. 2430]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Pain level / route</th><th>Drugs and adult (paediatric) doses</th><th>Clinical features and key points</th></tr></thead><tbody>
<tr><td>Mild–moderate (oral)</td><td>Paracetamol, NSAIDs, hydrocodone or oxycodone [[K7 s. 2430]]</td><td>Mild–moderate pain can be treated orally [[K7 s. 2430]]</td></tr>
<tr><td>Mild–moderate (IV)</td><td>Ketorolac 15–30 mg (or an equivalent dose of diclofenac or ibuprofen); paracetamol 15 mg/kg (1 g if &gt;50 kg) [[K7 s. 2430]]</td><td>Intravenous alternatives to the oral route [[K7 s. 2430]]</td></tr>
<tr><td>Moderate–severe (IV opioid)</td><td>Hydromorphone 0.25–0.5 mg (child 0.015–0.02 mg/kg); morphine 2–4 mg (child 0.025–0.05 mg/kg) [[K7 s. 2430]]</td><td>Titrate carefully in small doses; peak respiratory depression may be delayed to 20–30 min [[K7 s. 2430–2431]]</td></tr>
<tr><td>IM opioid</td><td>Disadvantageous (delayed and variable onset) [[K7 s. 2431]]</td><td>Onset 10–20+ min; respiratory depression may be delayed by up to 1 hour [[K7 s. 2431]]</td></tr>
<tr><td>Epidural bolus</td><td>Fentanyl 50–100 mcg or sufentanil 10–20 mcg + 5–10 mL 0.1% bupivacaine [[K7 s. 2431]]</td><td>Can provide excellent pain relief in adults [[K7 s. 2431]]</td></tr>
<tr><td>Epidural morphine</td><td>3–5 mg epidural [[K7 s. 2431]]</td><td>Close monitoring for 24 hours is essential because of delayed respiratory depression [[K7 s. 2431]]</td></tr></tbody></table></div>
<p>In moderate–severe pain, or when oral intake is not possible, parenteral or intrathecal opioids, single-shot or continuous nerve blocks, wound infiltration, field blocks, intravenous lidocaine infusion and continuous epidural analgesia are often combined. [[K7 s. 2430]] Small doses of intravenous pethidine are used to treat postoperative shivering. [[K7 s. 2430]]</p>
<div class="cols"><div class="card"><h4>Patient-controlled analgesia and chronic opioid use</h4><p>Patient-controlled analgesia (PCA) can be started in inpatients once they are fully awake. [[K7 s. 2431]] In patients with a history of chronic opioid use, requirements are greatly increased because of tolerance and especially psychological dependence; consulting a pain specialist is often helpful in these cases. [[K7 s. 2430–2431]]</p></div>
<div class="card"><h4>Liposomal bupivacaine (Exparel) safety</h4><p>If liposomal bupivacaine has been used for wound infiltration, written and verbal communication must be complete to prevent administration of additional local anaesthetic, which could cause local anaesthetic systemic toxicity. [[K7 s. 2431]]</p></div></div></section>

<section class="wrap blk ders-sec" id="kl28b-ajitasyon-titreme"><h2>Emergence agitation, hypothermia and postoperative shivering</h2>
<p class="intro">When agitation or shivering is seen in the PACU, life-threatening causes such as hypoxaemia, acidosis, hypotension, occult bleeding and sepsis must be excluded first, and specific treatment is then given. [[K7 s. 2431]][[K7 s. 2434–2435]]</p>
${kl28bSekil('ajit_titreme', 'Management of postoperative agitation and mechanisms of hypothermia and shivering', 'In the first two steps follow the decision flow and specific treatment of agitation, and in the last two steps the distribution of heat from the core to the periphery and the treatment of shivering. [[K7 s. 2431–2435]]', 'The decision flow is built from the differential diagnosis items in the book (the order of steps is for teaching purposes; in the book, pain is at the head of the list); the heat compartments and bar heights are schematic, while the doses and 38–39 °C are from the book. [[K7 s. 2431–2435]]')}
<p>The first two steps of the diagram deal with agitation and the last two with shivering; in both, systemic causes are excluded before any drug is given. [[K7 s. 2431]][[K7 s. 2435]]</p>
<h3>Emergence agitation and delirium</h3>
<p>Before the patient is fully awake, pain may present as restlessness or agitation. [[K7 s. 2431]] In the differential diagnosis, serious systemic disorders such as hypoxaemia, respiratory or metabolic acidosis and hypotension, bladder distension, and surgical complications such as occult intra-abdominal bleeding, must always be sought. [[K7 s. 2431]]</p>
<p>Besides marked preoperative anxiety and fear, the effects of drugs such as high-dose centrally acting anticholinergics, phenothiazines or ketamine can also cause agitation. [[K7 s. 2431]] Severe agitation may require restraint of the arms and legs to prevent self-injury, especially in children. [[K7 s. 2431]]</p>
<ul><li><b>Paediatric approach.</b> Once serious physiological disturbances have been excluded, being held and spoken to lovingly by an understanding attendant, or preferably by a parent, often calms the paediatric patient. [[K7 s. 2431]]</li>
<li><b>Anticholinergic delirium.</b> The most effective drug for central delirium caused by atropine and hyoscine (scopolamine) is intravenous physostigmine 1–2 mg (0.05 mg/kg in children). [[K7 s. 2431]]</li>
<li><b>Resistant agitation.</b> If serious systemic problems and pain have been excluded, persistent agitation may require sedation with intermittent intravenous midazolam 0.5–1 mg (0.05 mg/kg in children). [[K7 s. 2431–2432]]</li></ul>
<h3>Hypothermia and postoperative shivering</h3>
<p>Shivering in the PACU results from intraoperative hypothermia, the effects of anaesthetic agents, or both, and is also common in the early postpartum period. [[K7 s. 2434]] The most important cause of hypothermia is redistribution of heat from the body core to the peripheral compartments; a cold operating theatre, a large wound left open for a long time, large volumes of unwarmed intravenous fluid or high-flow unhumidified gas exacerbate hypothermia. [[K7 s. 2434]]</p>
<p>Almost all anaesthetics, above all volatile agents and spinal and epidural anaesthesia, lower sympathetic tone and thereby weaken the normal vasoconstrictor response to hypothermia. [[K7 s. 2434]] Although anaesthetics also lower the shivering threshold, shivering seen during emergence is often the body's attempt to increase heat production and accompanies intense vasoconstriction. [[K7 s. 2434]]</p>
<p>Shivering can be seen even on emergence from brief general anaesthesia; it may be one of the nonspecific neurological findings such as posturing, clonus and a Babinski sign, but the most common cause is hypothermia, and it appears to be related to the duration of surgery and the use of volatile agents. [[K7 s. 2434]]</p>
<div class="cols"><div class="card"><h4>Harms of shivering and hypothermia</h4><ul>
<li>Severe shivering can cause hyperthermia of 38–39 °C and marked metabolic acidosis; both resolve quickly once shivering stops. [[K7 s. 2434–2435]]</li>
<li>Abrupt increases in oxygen consumption, CO₂ production and cardiac output are poorly tolerated by patients with limited cardiac or pulmonary reserve. [[K7 s. 2435]]</li>
<li>Hypothermia is associated with myocardial ischaemia, arrhythmias, coagulopathy with increased transfusion requirements, and prolonged action of muscle relaxants. [[K7 s. 2435]]</li>
<li>Bacteraemia, sepsis, drug allergy and transfusion reaction must be excluded. [[K7 s. 2435]]</li></ul></div>
<div class="card"><h4>Principles of treatment</h4><ul>
<li>Hypothermia is treated with a forced-air warming device or, less effectively, with a warming lamp or a warming blanket. [[K7 s. 2435]]</li>
<li>Small intravenous doses of pethidine (10–25 mg) reduce or stop shivering. [[K7 s. 2435]]</li>
<li>In intubated, mechanically ventilated and sedated patients, a small dose of muscle relaxant, just enough to abolish shivering, may be given until normothermia is achieved with active rewarming. [[K7 s. 2435]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="kl28b-ponv"><h2>Postoperative nausea and vomiting (PONV): risk and prophylaxis</h2>
<p class="intro">PONV, which occurs in about 30% or more of patients after general anaesthesia, is multifactorial, and as the number of risk factors increases, multi-agent antiemetic prophylaxis targeting different receptors is needed. [[K7 s. 2432]][[K7 s. 2434]]</p>
${kl28bSekil('apfel', 'PONV probability and prophylaxis by number of Apfel risk factors', 'Change the number of risk factors with the slider to follow the estimated PONV probability and the appropriate intensity of prophylaxis. [[K7 s. 2432–2434]]', 'The Apfel score percentages (10%, 21%, 39%, 61%, 79% for 0–4 factors) do not appear in the K7 text; they are taken from the standard clinical classification.')}
<p>The graph shows that the probability rises rapidly once the number of risk factors reaches two; for this reason K7 stresses that all patients with more than one risk factor must receive prophylaxis and that two or three agents acting on different receptors should be combined. [[K7 s. 2434]]</p>
<div class="note plain"><b>Atlas note.</b> The book lists the PONV risk factors but gives no numerical score; in the simplified Apfel score widely used in clinical practice, four factors (female sex, non-smoking, history of PONV or motion sickness, postoperative opioid use) are summed to 0–4 points, corresponding to PONV probabilities of about 10%, 21%, 39%, 61% and 79% respectively.</div>
<h3>Aetiology and risk factors</h3>
<p>PONV is the most common early complication after general anaesthesia, and many day-case patients develop post-discharge nausea and vomiting (PDNV) at home within 24 hours after an uneventful discharge. [[K7 s. 2432]] Nausea is frequently reported at the onset of hypotension after spinal or epidural anaesthesia; increased vagal tone, heralded by sudden bradycardia, often precedes or accompanies vomiting. [[K7 s. 2432]]</p>
<p>A history of smoking before surgery reduces the likelihood of PONV and propofol anaesthesia lowers its incidence; the highest incidence is in young women. [[K7 s. 2432]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Group</th><th>K7 Table 56–1 PONV risk factors</th></tr></thead><tbody>
<tr><td>Patient factors</td><td>Young age; female sex (especially menstruation on the day of surgery or first trimester of pregnancy); large body habitus; history of vomiting after previous operations; history of motion sickness [[K7 s. 2433]]</td></tr>
<tr><td>Anaesthesia and drugs</td><td>General anaesthesia; opioids; volatile agents; nitrous oxide [[K7 s. 2433]]</td></tr>
<tr><td>Surgical procedures</td><td>Strabismus surgery; ear surgery; laparoscopy (intraperitoneal); orchidopexy; oocyte retrieval; tonsillectomy; breast surgery [[K7 s. 2432–2434]]</td></tr>
<tr><td>Postoperative factors</td><td>Postoperative pain; hypotension [[K7 s. 2434]]</td></tr></tbody></table></div>
<h3>Antiemetic prophylaxis and treatment options</h3>
<p>The basic receptor pharmacology and side-effect details of antiemetics are covered in the relevant pharmacology lessons. <a href="#/dersler/farmakoloji/19a">Dopamine antagonists and the physiology of vomiting →</a> <a href="#/dersler/farmakoloji/19b">5-HT₃, NK1 and other antiemetics →</a> The doses and clinical warnings that K7 emphasises for the PACU and perioperative period are given below:</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Agent / method</th><th>Dose</th><th>Clinical features and key points</th></tr></thead><tbody>
<tr><td>Ondansetron</td><td>4 mg IV (child 0.1 mg/kg); 8 mg orodispersible tablet [[K7 s. 2432]]</td><td>Usually effective immediately; effective for prevention, less effective for treating established PONV, causes no extrapyramidal effects; the 8 mg tablet is useful for PDNV [[K7 s. 2432]]</td></tr>
<tr><td>Granisetron</td><td>0.01–0.04 mg/kg IV [[K7 s. 2432]]</td><td>Selective 5-HT₃ antagonist; causes no dystonic or dysphoric effects [[K7 s. 2432]]</td></tr>
<tr><td>Dolasetron</td><td>12.5 mg IV [[K7 s. 2432]]; child 0.35 mg/kg, maximum 12.5 mg [[L10 s. 10]]</td><td>Unlike ondansetron, it takes 15 minutes to act [[K7 s. 2432]]</td></tr>
<tr><td>Dexamethasone</td><td>4–10 mg IV (child 0.10 mg/kg) [[K7 s. 2433]]</td><td>May provide analgesia and mild euphoria; effective for up to 24 hours and useful for PDNV [[K7 s. 2433]]</td></tr>
<tr><td>Aprepitant</td><td>40 mg orally [[K7 s. 2433]]</td><td>Given within 3 hours before induction of anaesthesia [[K7 s. 2433]]</td></tr>
<tr><td>Droperidol</td><td>0.625–1.25 mg IV [[K7 s. 2433]]; child 10–15 µg/kg, maximum 1.25 mg [[L10 s. 10]]</td><td>Markedly reduces the likelihood of PONV when given intraoperatively; high doses (5–15 mg) carry an FDA black box warning because of QT prolongation and the risk of fatal arrhythmia [[K7 s. 2433]]</td></tr>
<tr><td>Metoclopramide</td><td>0.15 mg/kg IV [[K7 s. 2432]]</td><td>Less effective than 5-HT₃ antagonists; like phenothiazines, it can cause acute extrapyramidal dystonia and dysphoria [[K7 s. 2432]]</td></tr>
<tr><td>Transdermal hyoscine</td><td>Patch [[K7 s. 2432]]</td><td>May cause sedation, dysphoria, blurred vision, dry mouth, urinary retention or exacerbation of glaucoma, especially in the elderly [[K7 s. 2432]]</td></tr>
<tr><td>Non-pharmacological measures</td><td>Adequate hydration and stimulation of the P6 acupuncture point [[K7 s. 2433]]</td><td>Pressure, electrical current or injection can be applied to the P6 point on the volar aspect of the wrist [[K7 s. 2433]]</td></tr></tbody></table></div>
<div class="note plain"><b>Atlas note.</b> The book gives paediatric doses of 0.035 mg/kg for dolasetron and 0.05–0.075 mg/kg for droperidol [[K7 s. 2432–2433]]. The paediatric table of the 5th consensus guideline recommends 0.35 mg/kg for dolasetron (maximum 12.5 mg) and 10–15 µg/kg for droperidol (maximum 1.25 mg) [[L10 s. 10]]; the consensus doses are used in the table. For a full discussion of paediatric PONV prophylaxis, see the <a href="#/dersler/literatur/09">literature lesson</a>.</div>
<p>Although routine prophylaxis for all patients is controversial, because of the cost of treating established PONV, giving prophylaxis to all patients in groups such as day-case surgery appears cost-effective. [[K7 s. 2434]]</p></section>

<section class="wrap blk ders-sec" id="kl28b-taburcu"><h2>PACU and day-case surgery discharge criteria</h2>
<p class="intro">Safe discharge from the PACU rests on at least 20–30 minutes of respiratory observation after the last parenteral opioid dose, objective recovery scoring (Aldrete/PADS) and documented regression of the regional block. [[K7 s. 2435–2438]]</p>
${kl28bSekil('aldrete', 'Modified Aldrete recovery score: five criteria and total', 'Select the Modified (SpO₂) or Original (Colour) mode and adjust the slider for each of the five criteria to test whether the total score meets the ≥9 threshold. [[K7 s. 2436]]', 'The radar shows the score (0–2) for each criterion, and the gauge shows the total and the ≥9 threshold; the SpO₂, respiration and BP traces are schematic representations of the selected score level. [[K7 s. 2436]]')}
<p>As the score calculator shows, the ideal Modified Aldrete score is 10 and the minimum score required for discharge from the PACU is 9; however, patients to be transferred to intensive care do not need to meet all the criteria. [[K7 s. 2436]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Criterion</th><th>Original Aldrete</th><th>Modified Aldrete</th><th>Score</th></tr></thead><tbody>
<tr><td>Colour / Oxygenation</td><td>Pink / pale or dusky / cyanotic [[K7 s. 2436]]</td><td>SpO₂ &gt;92% on room air (2) · &gt;90% with O₂ (1) · &lt;90% with O₂ (0) [[K7 s. 2436]]</td><td>2 / 1 / 0</td></tr>
<tr><td>Respiration</td><td>Breathes deeply and coughs / shallow but adequate / apnoea or obstruction [[K7 s. 2436]]</td><td>Breathes deeply and coughs freely (2) · dyspnoeic, shallow or limited (1) · apnoea (0) [[K7 s. 2436]]</td><td>2 / 1 / 0</td></tr>
<tr><td>Circulation</td><td>BP deviates from normal by ≤20% / 20–50% / &gt;50% [[K7 s. 2436]]</td><td>BP within ±20 mmHg of normal (2) · ±20–50 mmHg (1) · more than 50 mmHg above or below normal (0) [[K7 s. 2436]]</td><td>2 / 1 / 0</td></tr>
<tr><td>Consciousness</td><td>Awake and oriented / rousable / no response [[K7 s. 2436]]</td><td>Fully awake (2) · rousable to voice (1) · not responding (0) [[K7 s. 2436]]</td><td>2 / 1 / 0</td></tr>
<tr><td>Activity</td><td>All limbs (2) / two limbs (1) / no movement (0) [[K7 s. 2436]]</td><td>Same (all limbs 2 · two limbs 1 · no movement 0) [[K7 s. 2436]]</td><td>2 / 1 / 0</td></tr></tbody></table></div>
<h3>A. PACU discharge criteria and fast-tracking</h3>
<p>PACU discharge standards are set by the department of anaesthesia and the hospital medical staff; if all criteria are met, nurses may be allowed to make the transfer decision without a qualified anaesthesia practitioner being present. [[K7 s. 2435]] The criteria vary according to whether the patient is going to intensive care, a general ward, phase 2 recovery or directly home. [[K7 s. 2435]]</p>
<p>Most patients meet the criteria within 60 minutes of arrival in the PACU and should be discharged promptly to free up beds and reduce costs. [[K7 s. 2436]] In patients recovering from general anaesthesia, at least 20–30 minutes of observation for respiratory depression is required after the last parenteral opioid dose, and pain and PONV must be controlled and normothermia achieved. [[K7 s. 2435–2436]]</p>
<div class="cols"><div class="card"><h4>Minimum PACU discharge criteria</h4><ol>
<li>Easily rousable. [[K7 s. 2435]]</li>
<li>Full orientation. [[K7 s. 2435]]</li>
<li>Ability to maintain and protect the airway. [[K7 s. 2435]]</li>
<li>Stable vital signs for at least 15–30 minutes. [[K7 s. 2435]]</li>
<li>Ability to call for help when necessary. [[K7 s. 2436]]</li>
<li>No significant surgical complication such as active bleeding. [[K7 s. 2436]]</li></ol></div>
<div class="card"><h4>Regional block and fast-tracking</h4><ul>
<li>Regression of sensory and motor block is assessed and documented; complete resolution prevents injuries due to weakness or loss of sensation. [[K7 s. 2436–2437]]</li>
<li>Institutional protocols may allow early transfer to suitably monitored areas; a patient may be discharged while a peripheral nerve block with a single injection or a continuous perineural catheter is still active. [[K7 s. 2436–2437]]</li>
<li><b>Urgent warning:</b> A spinal or epidural block that has not resolved 6 hours after the last dose of local anaesthetic suggests a spinal subdural or epidural haematoma; it must be rapidly excluded by neurological assessment and imaging. [[K7 s. 2437]]</li>
<li>Day-case patients who meet the criteria on leaving the operating theatre may bypass the PACU and go straight to phase 2 recovery (“fast-track”), and inpatients may go directly to the ward if suitable staff and monitoring are available. [[K7 s. 2437]]</li></ul></div></div>
<h3>B. Discharge home of day-case patients (PADS)</h3>
<p>Recovery from day-case surgery includes, in addition to emergence, readiness for going home (phase 2 recovery) and full psychomotor recovery. [[K7 s. 2437]] Readiness for going home is assessed with the Post-anaesthesia Discharge Scoring System (PADS); the total score must be ≥9 for discharge. [[K7 s. 2437–2438]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>PADS criterion</th><th>2 points</th><th>1 point</th><th>0 points</th></tr></thead><tbody>
<tr><td>Vital signs</td><td>≤20% deviation from preop value [[K7 s. 2438]]</td><td>20–40% deviation from preop value [[K7 s. 2438]]</td><td>&gt;40% deviation from preop value [[K7 s. 2438]]</td></tr>
<tr><td>Activity level</td><td>Steady gait, no dizziness, at preop level [[K7 s. 2438]]</td><td>Needs assistance [[K7 s. 2438]]</td><td>Unable to walk [[K7 s. 2438]]</td></tr>
<tr><td>Nausea and vomiting</td><td>Minimal, treated with oral medication [[K7 s. 2438]]</td><td>Moderate, treated with parenteral medication [[K7 s. 2438]]</td><td>Continues despite repeated medication [[K7 s. 2438]]</td></tr>
<tr><td>Pain (minimal/none, acceptable, controlled orally)</td><td>Yes [[K7 s. 2438]]</td><td>No [[K7 s. 2438]]</td><td>— [[K7 s. 2438]]</td></tr>
<tr><td>Surgical bleeding</td><td>Minimal: no dressing change needed [[K7 s. 2438]]</td><td>Moderate: up to 2 dressing changes [[K7 s. 2438]]</td><td>Severe: ≥3 dressing changes [[K7 s. 2438]]</td></tr></tbody></table></div>
<p>After regional anaesthesia, recovery of proprioception, sympathetic tone, bladder function and motor strength is also sought; for example, after spinal anaesthesia, intact proprioception in the big toe, minimal orthostatic change in blood pressure/heart rate and normal plantar flexion are important signs of recovery. [[K7 s. 2437]] Passing urine, eating and drinking are generally no longer required before discharge; however, patients with a history of urinary retention and diabetic patients are exceptions. [[K7 s. 2437]]</p>
<ul><li><b>Escort and written instructions.</b> After general anaesthesia, all day-case patients are sent home with a responsible adult who will stay with them overnight; the patient and escort are given written instructions covering both routine care and situations needing emergency help. [[K7 s. 2438]]</li>
<li><b>Authority and responsibility.</b> Assessing readiness for going home is the responsibility of a qualified anaesthesia practitioner; if approved criteria are applied, discharge authority may be delegated to a nurse. [[K7 s. 2438–2439]]</li>
<li><b>Full psychomotor recovery.</b> Being ready to go home does not mean being able to make important decisions, drive or return to work; full psychomotor recovery often does not occur until 24–72 hours after surgery. [[K7 s. 2439]]</li>
<li><b>Next-day follow-up.</b> All day-case centres should carry out postoperative follow-up on the day after discharge, preferably by telephone or by smartphone/web application. [[K7 s. 2439]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl28b-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl28b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl28b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl28b-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl28b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A 32-year-old non-smoking woman with a history of motion sickness, who has undergone laparoscopic cholecystectomy, is admitted to the PACU. [[K7 s. 2432–2433]] 10 minutes after arrival she develops severe shivering, restlessness and pain, followed by the onset of nausea. How would you assess and manage the patient?</p></div>
<h3>Model answer outline</h3><ol class="iskelet">
<li>On arrival I first assess airway patency, oxygenation (supplemental O₂ and continuous SpO₂), ECG and vital signs (at least every 5 min for the first 15 min), and take at least one temperature measurement. [[K7 s. 2428–2429]]</li>
<li>For restlessness and agitation, rather than attributing it to pain alone, I first exclude systemic/surgical causes such as hypoxaemia, respiratory/metabolic acidosis, hypotension, bladder distension and occult bleeding. [[K7 s. 2431]]</li>
<li>I confirm hypothermia and start active warming with a forced-air warming device; aware that severe shivering increases O₂ consumption, CO₂ production and cardiac output, I exclude sepsis/drug allergy/transfusion reaction and give a small dose of IV pethidine (10–25 mg). [[K7 s. 2434–2435]]</li>
<li>For pain I consider multimodal analgesia with IV paracetamol or ketorolac, and if needed titrate IV hydromorphone (0.25–0.5 mg) or morphine (2–4 mg) in small doses, bearing in mind that peak respiratory depression may be delayed by 20–30 min. [[K7 s. 2430–2431]]</li>
<li>Her young age, female sex, history of motion sickness, non-smoking status, laparoscopic surgery and opioid exposure put her at high risk of PONV; since nausea is also common at the onset of hypotension, I check the BP, give ondansetron 4 mg IV and ensure hydration; for prophylaxis I state that 2–3 agents acting on different receptors are more effective than a single agent. [[K7 s. 2432–2434]]</li>
<li>Before discharge, I observe for at least 20–30 min after the last parenteral opioid, confirm normothermia and control of pain/PONV, and establish that the Modified Aldrete score is ≥9 (ideal 10). [[K7 s. 2435–2436]]</li></ol>
<div class="note"><b>Draw / Explain.</b> List the five criteria of the Modified Aldrete score (Oxygenation, Respiration, Circulation, Consciousness, Activity) with their scoring ranges, and explain the difference between the PADS criteria in day-case surgery and the 24–72 hours that full psychomotor recovery may take. [[K7 s. 2436–2439]]</div>
<h3>Follow-up questions</h3><ul><li>If agitation were still present in this patient 2 hours later and high-dose hyoscine had been given during the operation, which drug would you consider and at what dose?</li><li>What should the PADS score be in a day-case patient to be sent home the same day, when is voiding mandatory, and why is an escort compulsory?</li><li>In a patient who has had spinal anaesthesia and whose block has not regressed for 6 hours, what do you suspect first and what do you request?</li></ul></section>

<section class="wrap blk ders-sec" id="kl28b-ozet"><h2>Summary</h2><ul class="ozet">
<li>In the PACU, BP, HR and RR are measured at least every 5 min for the first 15 min (or until stable) and every 15 min thereafter; SpO₂ and ECG are monitored continuously, supplemental O₂ is given to every patient during emergence, and the 5-item handover report is completed. [[K7 s. 2428–2429]]</li>
<li>Opioid-sparing strategies (NSAIDs, paracetamol, gabapentin/pregabalin and local anaesthetics) reduce side effects; peak respiratory depression with IV morphine/hydromorphone may be delayed to 20–30 min and with epidural morphine to 24 hours. [[K7 s. 2430–2431]]</li>
<li>In postoperative agitation, hypoxaemia, acidosis, hypotension, bladder distension and occult bleeding are excluded first; IV physostigmine (1–2 mg) is effective in anticholinergic delirium. [[K7 s. 2431]]</li>
<li>For PONV (~30%+), if there is more than one risk factor, 2–3 agents acting on different receptors (5-HT₃ antagonist, dexamethasone, aprepitant, low-dose droperidol) are combined; smoking and propofol reduce the risk. [[K7 s. 2432–2434]]</li>
<li>The main cause of hypothermia is redistribution of heat from the core to the periphery; forced-air warming and small-dose IV pethidine (10–25 mg) control shivering. [[K7 s. 2434–2435]]</li>
<li>For discharge from the PACU, ≥20–30 min of observation after the last parenteral opioid and a Modified Aldrete score ≥9 are required; in a neuraxial block that has not resolved by 6 hours, spinal/epidural haematoma must be rapidly excluded. [[K7 s. 2435–2437]]</li>
<li>For day-case discharge, PADS ≥9, a responsible adult escort, written instructions and next-day follow-up are needed; full psychomotor recovery may take 24–72 hours. [[K7 s. 2438–2439]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="28b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/28a">← PACU set-up, emergence, delayed emergence and patient transport</a><a href="#/dersler/klinik/28c">Next: Respiratory and circulatory complications in the PACU and differential diagnosis →</a></nav></section>`
};
