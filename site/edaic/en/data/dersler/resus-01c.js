VERI.sorular = VERI.sorular || {};
VERI.sorular['rs01c-1'] = {
  no: 1, kok: 'Burn depth and fluid replacement', kagit: 'Paper B · Resuscitation', kaynak: '[[K7 s. 1556–1558]]',
  onermeler: [
    { t: 'An area of first-degree sunburn is included in the Parkland calculation.', d: false, n: 'An area where the burn is confined to the epidermis is excluded from the fluid calculation. [[K7 s. 1556]]' },
    { t: 'Sensation may be lost at the centre of a full-thickness burn.', d: true, n: 'Even when deep nerve structures are destroyed, the surrounding viable tissue can be very painful. [[K7 s. 1556]]' },
    { t: 'The modified Brooke formula uses 4 mL/kg/% for the first day.', d: false, n: 'The modified Brooke coefficient is 2 and the Parkland coefficient is 4 mL/kg per % TBSA burned. [[K7 s. 1557]]' },
    { t: 'Half of the Parkland volume is allocated to the first 8 hours after the burn.', d: true, n: 'The other half is given over the following 16 hours. [[K7 s. 1557]]' },
    { t: 'In an infant younger than one year the target urine output is 0.5 mL/kg/h.', d: false, n: 'In this age group the target is 1–2 mL/kg/h. [[K7 s. 1558]]' },
  ],
};
VERI.sorular['rs01c-2'] = {
  no: 2, kok: 'Misleading findings and safety in burns', kagit: 'Paper B · Resuscitation', kaynak: '[[K7 s. 1559–1561]]',
  onermeler: [
    { t: 'Sedation-related hypotension can lead to unplanned fluid loading.', d: true, n: 'Giving extra fluid for a fall in blood pressure unrelated to volume depletion can take the total above the calculated volume. [[K7 s. 1559]]' },
    { t: 'When measuring through a Foley catheter, the pressure is read as soon as fluid is instilled.', d: false, n: 'After 20 mL of fluid is instilled, wait 60 seconds so that the bladder can relax. [[K7 s. 1559]]' },
    { t: 'In carbon monoxide exposure the pulse oximeter may show a high saturation.', d: true, n: 'The device cannot distinguish oxyhaemoglobin from carboxyhaemoglobin. [[K7 s. 1560]]' },
    { t: 'Singed facial hair alone is an indication for intubation.', d: false, n: 'When deciding whether to intubate urgently, look for hoarseness, dyspnoea, tachypnoea or altered consciousness. [[K7 s. 1561]]' },
    { t: 'Early regional analgesia may mask the signs of compartment syndrome.', d: true, n: 'The choice of analgesia also affects the monitoring of clinical findings related to the burn. [[K7 s. 1561]]' },
  ],
};
VERI.sorular['rs01c-3'] = {
  no: 3, kok: 'Trauma triage and the bleeding patient', kagit: 'Paper B · Resuscitation', kaynak: '[[K7 s. 1562–1567]]',
  onermeler: [
    { t: 'A fixed number of patients is needed to define a mass casualty incident.', d: false, n: 'The defining feature is that the number of patients exceeds the hospital’s available capacity. [[K7 s. 1562]]' },
    { t: 'In older people, oral anticoagulant use is an independent predictor of 30-day mortality after a fall.', d: true, n: 'In similar injuries, the group taking anticoagulants has a lower GCS and higher morbidity. [[K7 s. 1562]]' },
    { t: 'The CAVEAT examination also covers the extremities.', d: true, n: 'Bedside ultrasound assessment of the chest, abdomen, vena cava and extremities supports triage. [[K7 s. 1563]]' },
    { t: 'Functional assessment of coagulation can change the choice of component therapy.', d: true, n: 'The TEG or ROTEM pattern helps to assess the need for platelets, fibrinogen and plasma. [[K7 s. 1566]]' },
    { t: 'Once bleeding had stopped, the team considered whether further transfusion might increase the circulatory load.', d: true, n: 'The risk of circulatory overload, together with a normal coagulation pattern and resolving acidosis, influenced the vasopressor decision. [[K7 s. 1567]]' },
  ],
};

const RS01C_NAV = [
  ['derinlik','Burn depth'], ['sivi','Area and fluid'], ['kompartman','Fluid load'],
  ['solunum','Smoke and airway'], ['yas','Trauma in the elderly'], ['triyaj','Capacity and triage'],
  ['vaka','Abdominal trauma'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
];
const RS01C_OKUMA = {
  derinlik: [
    ['Epidermis', 'When you select an area affected only by sunburn, the damage is confined to the epidermis. [[K7 s. 1556]] Finding a deeper burn elsewhere does not mean that this superficial area must be included in the replacement calculation. [[K7 s. 1556]]'],
    ['Partial thickness', 'The damage under the blister has reached the dermis, but part of the dermis is preserved. [[K7 s. 1556]] When assessing the need for grafting, consider the site and size of the wound together with the depth of the burn. [[K7 s. 1556]]'],
    ['Full thickness', 'A very painful peripheral zone and an insensate centre can be present in the same wound. [[K7 s. 1556]] The absence of pain at the centre can be explained by deeper destruction in that area, including nerves and vessels. [[K7 s. 1556]]'],
  ],
  sok: [
    ['First 30 minutes', 'A rapid fall in cardiac output from vasoconstriction reduces flow to the tissues even when the circulating volume is normal. [[K7 s. 1556]] A serious underlying disease can make this initial haemodynamic response harder to tolerate. [[K7 s. 1556]]'],
    ['Within 48 hours', 'The recovery shown on the timeline assumes that adequate intravenous fluid has been given. [[K7 s. 1556]] Restoring the circulating volume with protocol-based crystalloid is therefore central to early treatment. [[K7 s. 1556]]'],
    ['Recovery period', 'The return of cardiac function to normal is not the final stage of the response. [[K7 s. 1556]] While tissue healing raises metabolic demand, the circulation typically becomes hyperdynamic. [[K7 s. 1556]]'],
  ],
  alan: [
    ['Adult', 'If both surfaces of one leg are involved, add 9% for the back to the 9% for the front. [[K7 s. 1558]] If both legs are affected, assess the relevant surfaces of each limb separately. [[K7 s. 1558]]'],
    ['Child', 'In a child, the front of the head alone accounts for twice the proportion of total body surface area that it does in an adult. [[K7 s. 1558]] In the diagram of the child, the percentages for the back and each buttock add up to the percentage for the front of the trunk. [[K7 s. 1558]]'],
  ],
  hacim: [
    ['Parkland', 'The diagram shows the volume per kilogram. Multiply this by the patient’s body weight to obtain the total fluid volume. [[K7 s. 1557]] If the first-day plan is applied in full for the selected area, give half that volume on the second day. [[K7 s. 1557]]'],
    ['Modified Brooke', 'At the same weight and the same burn percentage, the first-day volume calculated with modified Brooke is half of the Parkland volume. [[K7 s. 1557]] With both methods, the volume given in the first 8 hours equals the volume given in the following 16 hours. [[K7 s. 1557]]'],
  ],
  mesane: [
    ['Foley catheter', 'The pressure in the bladder lumen serves as an indirect assessment of intra-abdominal pressure. [[K7 s. 1559]] This measurement is particularly important in monitoring a patient with a circumferential abdominal burn or one who has received more than the recommended fluid. [[K7 s. 1559]]'],
    ['Three-way stopcock', 'The transducer\'s pressure line is connected to the three-way stopcock where the Foley catheter meets its drainage tube. [[K7 s. 1559]]'],
    ['Drainage tube', 'Find the junction of the Foley catheter and the drainage tube and trace the pressure line leaving this junction as far as the transducer. [[K7 s. 1559]]'],
    ['Pressure transducer', 'Zero the transducer at the level of the pelvic brim. [[K7 s. 1559]] If you read immediately after instilling fluid into the bladder, you will not have waited the 60 seconds stated in the book for the muscle to relax. [[K7 s. 1559]]'],
  ],
  hava: [
    ['Facial burn', 'Begin with inspection. A facial burn or singed nasal hairs alone do not indicate a need for emergency intubation. [[K7 s. 1561]] Assess the voice, the pattern of breathing and consciousness. [[K7 s. 1561]]'],
    ['Voice or breathing', 'If there is hoarseness, respiratory distress or tachypnoea, emergency airway management is needed. [[K7 s. 1561]] During mechanical ventilation, monitor oxygenation with the measured oxygen level rather than with pulse oximetry, which can be misleading in smoke exposure. [[K7 s. 1560–1561]]'],
    ['Altered consciousness', 'When assessing altered consciousness in a patient who has inhaled smoke, consider cyanide poisoning as well as CO. [[K7 s. 1560]] Plan mechanical ventilation with a high inspired oxygen concentration and measure HbCO in an early blood gas sample. [[K7 s. 1560–1561]]'],
  ],
  dusme: [
    ['Mechanism', 'Intracranial haemorrhage, skeletal fractures or major vessel injury resulting from a fall from standing can have serious consequences. [[K7 s. 1562]] The frequency of falls increases the importance of prevention efforts. [[K7 s. 1562]]'],
    ['Physiological reserve', 'Even at the same injury severity, mortality was found to be higher in the older age group. [[K7 s. 1562]] When assessing a person\'s capacity to recover, ask how their pre-existing diseases affect physiological reserve. [[K7 s. 1561]]'],
    ['Medication history', 'When comparing two older patients with similar injuries, ask separately about oral anticoagulant use. [[K7 s. 1562]] This history is associated with a lower GCS and higher morbidity, and independently predicts 30-day mortality after a fall. [[K7 s. 1562]]'],
  ],
  triyaj: [
    ['Capacity adequate', 'In a multiple-casualty incident, several patients from the same event may leave overall hospital operations largely unaffected. [[K7 s. 1562]] Briefly reassigning resources set aside for non-critical patients may be enough to care for the patients arriving. [[K7 s. 1562]]'],
    ['Capacity exceeded', 'When presentations exceed resources, elective work is interrupted and non-critical patients are diverted to other institutions. [[K7 s. 1562]] At this stage triage is needed in order to allocate the available surgical capacity, intensive care beds and blood products to salvageable critically injured patients. [[K7 s. 1562–1563]]'],
  ],
  vaka: [
    ['Induction', 'Induction proceeds when the surgeon is ready to make the incision, blood products are in theatre and the incision site is prepared. [[K7 s. 1564–1565]] Even if invasive arterial pressure monitoring has not yet been established, surgical control of life-threatening bleeding is not delayed. [[K7 s. 1564–1565]]'],
    ['Abdominal packing', 'Blood components are given rapidly while packing and aortic compression are applied. [[K7 s. 1565–1566]] A rise in end-tidal CO₂, a fuller aorta on palpation and the cuff blood pressure reading mark the point at which the surgeon resumes exploration. [[K7 s. 1566]]'],
    ['Coagulation test', 'Despite the low haemoglobin, the functional test shows a hypercoagulable pattern. [[K7 s. 1566]] In this case the anaesthetist increases the ratio of red cells to the other two components and, once the sources of bleeding are controlled, reassesses with the surgical team the need for rapid infusion. [[K7 s. 1566]]'],
    ['After haemostasis', 'When systolic pressure falls again, the fact that bleeding has been controlled changes the decision. [[K7 s. 1567]] The case-specific choice of vasopressor is made by weighing the resolving acidosis, the normal functional test and the burden of additional transfusion together. [[K7 s. 1567]]'],
  ],
};
function rs01cSekil(id, ad, metin) {
  const okumalar = RS01C_OKUMA[id];
  const anahtar = okumalar ? `<details class="rs01c-okuma"><summary>Read all the descriptions of the figure</summary><dl>${okumalar.map(([ad, bilgi]) => `<dt>${ad}</dt><dd>${bilgi}</dd>`).join('')}</dl></details>` : '';
  return `<figure class="viz rs01c-sekil"><div class="viz-head"><b>${ad}</b></div><div data-viz="rs01c_${id}"></div><figcaption class="viz-cap">${metin}</figcaption>${anahtar}</figure>`;
}

SAYFALAR['dersler/resus/01c'] = {
  grup: 'dersler', eyebrow: 'Resuscitation · Chapter 1 · Lesson 01c', baslik: 'Burns and new approaches in trauma care',
  lede: 'Which burn area do you include in the fluid calculation? In a trauma patient, how does your resuscitation decision change once the bleeding is controlled?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${RS01C_NAV.map(([id,ad]) => `<button type="button" data-scroll="rs01c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="rs01c-derinlik"><h2>How does burn depth change the fluid calculation?</h2>
<p class="intro">When planning fluid replacement, first determine how deep the heat injury reaches in the skin, then the area covered by the burn at that depth. [[K7 s. 1556–1557]]</p>
${rs01cSekil('derinlik','Select the burn boundary on the skin section (schematic)','A burn may remain confined to the epidermis, progress into part of the dermis, or involve the whole dermis. [[K7 s. 1556]]')}
<p>The extent and depth of a burn depend on the temperature of the heat source and the duration of contact. [[K7 s. 1555]] In children the body surface is large relative to mass, whereas in older people the thin skin burns deeper at the same heat exposure. [[K7 s. 1555]] The book ranks burns second after motor vehicle crashes among the causes of accidental death. [[K7 s. 1555]]</p>
<ul><li><b>First degree.</b> Sunburn and superficial thermal injury are confined to the epidermis. [[K7 s. 1556]] No fluid replacement is needed for this area, and it is left out of the calculation even if deeper burns are present in the same patient. [[K7 s. 1556]]</li>
<li><b>Second degree.</b> The damage passes through the epidermis and extends into part of the dermis, and blisters form. [[K7 s. 1556]] This partial-thickness burn may be superficial or deep. [[K7 s. 1556]] If it involves more than 20% of total body surface area (TBSA), fluid replacement is needed, and a graft may also be needed depending on the site and size of the wound. [[K7 s. 1556]]</li>
<li><b>Third degree.</b> Through the full thickness of the dermis, nerves, vessels, lymphatics and other deep structures may be destroyed. [[K7 s. 1556]] The centre is insensate despite the severe damage, while the viable tissue around it is very painful; this distinction identifies the burn. [[K7 s. 1556]] Debridement and skin grafting are almost always needed for healing. [[K7 s. 1556]]</li></ul>
<h3>Burn shock and the circulatory response that follows</h3>
<p>The book defines a major burn as a second- or third-degree burn involving at least 20% of TBSA. [[K7 s. 1556]] When the area exceeds 20%, particularly at these depths, burn-specific care is best provided in a burn treatment centre. [[K7 s. 1555–1556]] Early oxygen therapy and vigorous fluid resuscitation improve survival. [[K7 s. 1556]]</p>
${rs01cSekil('sok','Vessel lumen and flow in burn shock (schematic)','Early hypoperfusion is followed by recovery of the circulation once adequate intravascular fluid is given; flow is schematic. [[K7 s. 1556]]')}
<p>In the first 30 minutes severe vasoconstriction can reduce cardiac output by up to 50%. [[K7 s. 1556]] This early normovolaemic hypoperfusion is burn shock, and a person with serious accompanying disease may tolerate it poorly. [[K7 s. 1556]] Plasma volume and urine output are also reduced initially. [[K7 s. 1556]]</p>
<p>Survival depends on restoring the circulating volume and giving crystalloid according to protocol. [[K7 s. 1556]] With adequate fluid, cardiac function returns to normal within 48 hours, and a hyperdynamic circulation then typically develops with the metabolic load of healing. [[K7 s. 1556]]</p></section>

<section class="wrap blk ders-sec" id="rs01c-sivi"><h2>From the burned area to the fluid plan for the first two days</h2>
<p class="intro">The Rule of Nines gives the percentage of total body surface area burned. The Parkland and modified Brooke formulae convert this percentage into the first-day crystalloid volume. [[K7 s. 1557–1558]]</p>
<ul><li><b>Adult.</b> The front and back of the head are 4.5% each, and the front and back of each arm are 4.5% each. [[K7 s. 1558]] The front of the trunk is 18%, the back 18%, the perineum 1%, and the front and back of each leg 9% each. [[K7 s. 1558]]</li>
<li><b>Child.</b> The front and back of the head are 9% each, and the front and back of each arm are 4.5% each. [[K7 s. 1558]] The front of the trunk is 18%, the back 13% and each buttock 2.5%. [[K7 s. 1558]] The front and back of each leg are 7% each. [[K7 s. 1558]]</li></ul>
${rs01cSekil('alan','Rule of Nines · front and back of the adult','In the Rule of Nines, the shares of the head and leg vary with age group. [[K7 s. 1557–1558]]')}
<p>Assess the front and back separately, and add up only the percentages of regions at a depth that enters the fluid replacement calculation. [[K7 s. 1556–1558]] The surface share given for an arm or leg belongs to a single limb. [[K7 s. 1557–1558]]</p>
${rs01cSekil('hacim','Change the protocol and compare the volumes for the same burn','The protocol determines the coefficient used to calculate fluid volume for the first 24 hours per kilogram of body weight and per percentage point of total body surface area burned. [[K7 s. 1557]]')}
<p><b>Which fluid?</b> Unlike the approach to bleeding in blunt or penetrating trauma, balanced crystalloid is preferred in burn resuscitation. [[K7 s. 1556–1557]] The book does not recommend albumin, hydroxyethyl starch, normal saline, hypertonic saline or blood as first-choice alternatives to balanced crystalloid for initial replacement. [[K7 s. 1556–1557]] For the properties of fluid types, see the lesson <a href="#/dersler/klinik/25a">Intravascular volume and crystalloids</a>. [[K7 s. 1556–1557]]</p>
<p>Acute kidney failure was more frequent in those given hypertonic saline initially, and death was more frequent in those given blood. [[K7 s. 1557]] The outcome of resuscitation with albumin was not found to differ from that achieved with crystalloid. [[K7 s. 1557]]</p>
<ol><li><b>Total for the first day.</b> In an adult, multiply 4 mL for Parkland or 2 mL for modified Brooke by body weight (kg) and the percentage of total body surface area burned. [[K7 s. 1557]]</li>
<li><b>Start the clock at the injury.</b> The infusion runs for the first 24 hours, with half of the calculated volume given in the first 8 hours and the remainder in the following 16 hours. [[K7 s. 1557]]</li>
<li><b>Adjust to urine output.</b> In an adult, urine output of 0.5–1.0 mL/kg/h indicates an adequate circulating volume, and the infusion is slowed if output exceeds 1.0 mL/kg/h. [[K7 s. 1557]] This target is followed throughout early resuscitation. [[K7 s. 1557]]</li>
<li><b>Second day.</b> In both protocols, the volume to be given in the second 24 hours is half of the volume actually given in the first 24 hours. [[K7 s. 1557]]</li></ol>
<p>The same fluid protocols are used in children, but below 30 kg the intravenous fluid should contain 5% dextrose. [[K7 s. 1558]] In children the target urine output is 1.0 mL/kg/h, and in an infant younger than one year it is 1–2 mL/kg/h. [[K7 s. 1558]]</p></section>

<section class="wrap blk ders-sec" id="rs01c-kompartman"><h2>What do you reassess if the volume target is exceeded?</h2>
<p class="intro">Responding with additional fluid to a haemodynamic change that has a cause other than the circulating volume can lead to the planned volume being progressively exceeded (fluid creep). [[K7 s. 1559]]</p>
${rs01cSekil('mesane','Measuring bladder pressure through a Foley catheter','The three-way stopcock at the junction of the Foley catheter and the drainage tube connects the bladder to the pressure transducer. [[K7 s. 1559]]')}
<p><b>Check the calculation and the cause of hypotension.</b> Adding first-degree burn to the area makes the initial target higher than it should be. [[K7 s. 1559]] In hypotension caused by prolonged sedation, giving repeated fluid instead of a vasoconstrictor can also lead to the plan being exceeded. [[K7 s. 1559]] This overload is associated with abdominal compartment syndrome and pulmonary complications and can cause resuscitation-related morbidity. [[K7 s. 1559]]</p>
<ol><li><b>Recognise the risk.</b> A burn encircling the abdomen, or intravenous fluid exceeding 6 mL/kg per % TBSA burned, carries a risk of abdominal compartment syndrome in both adults and children. [[K7 s. 1559]]</li>
<li><b>Prepare the measurement.</b> Connect the transducer to the stopcock at the junction of the Foley catheter and the drainage line, and zero it at the level of the pelvic brim. [[K7 s. 1559]]</li>
<li><b>Wait for the bladder to relax.</b> Instil 20 mL of fluid into the bladder and read the intraluminal pressure after 60 seconds to assess intra-abdominal pressure. [[K7 s. 1559]]</li>
<li><b>Interpret the finding.</b> In the book, an intra-abdominal pressure above 20 mmHg is the indication for decompression. [[K7 s. 1559]] If the laparotomy incision is close to burned tissue, the risk of intra-abdominal <i>Pseudomonas</i> infection is particularly increased. [[K7 s. 1559]]</li></ol>
<p>Assessing intra-abdominal pressure early and often, and looking for causes of hypotension other than hypovolaemia, are parts of the preventive approach. [[K7 s. 1559]] The development of compartment syndrome can also adversely affect lung function. [[K7 s. 1560]]</p>
<h3>Pulmonary complications</h3>
<p>Lung injury often accompanies severe burns, and giving more fluid than recommended is associated with an increase in the frequency of pneumonia. [[K7 s. 1559]] Reduced tracheal ciliary activity, resuscitation-related pulmonary oedema, a weakened immune response and tracheal intubation predispose to pneumonia. [[K7 s. 1559–1560]]</p>
<p>Monitor and record the intravenous volume given closely, and compare it with the Parkland or modified Brooke plan of the American Burn Association as reported in the book. [[K7 s. 1560]] Reassess the justification for every increase above the target. [[K7 s. 1560]]</p></section>
<section class="wrap blk ders-sec" id="rs01c-solunum"><h2>Smoke inhalation and anaesthesia for burns</h2>
<p class="intro">Examine the airway at the first assessment, and in altered consciousness after a burn and smoke inhalation consider carbon monoxide (CO) and cyanide together. [[K7 s. 1560–1561]]</p>
${rs01cSekil('hava','How does an airway finding change the next step?','A burn visible on the face and a change in voice or breathing do not lead to the same intubation decision. [[K7 s. 1561]]')}
<ul><li><b>Examination.</b> Singed facial and nasal hairs alone are not a reason for tracheal intubation. [[K7 s. 1561]] Hoarseness, dyspnoea, tachypnoea or a change in the level of consciousness indicate the need for emergency airway management, mechanical ventilation and oxygen therapy. [[K7 s. 1561]]</li>
<li><b>Oxygen delivery.</b> The affinity of CO for haemoglobin is about 250 times that of oxygen. [[K7 s. 1560]] The carboxyhaemoglobin (HbCO) that forms reduces the haemoglobin available to bind oxygen and shifts the oxyhaemoglobin dissociation curve to the left. [[K7 s. 1560]] Both oxygen-carrying capacity and oxygen delivery to the tissues are thus impaired. [[K7 s. 1560]]</li>
<li><b>Measurement.</b> The pulse oximeter cannot distinguish oxyhaemoglobin from HbCO and may misleadingly show a high saturation. [[K7 s. 1560]] HbCO can be measured directly in an arterial or venous blood gas sample, and an arterial blood gas should be taken early in the assessment. [[K7 s. 1560–1561]]</li>
<li><b>Ventilation.</b> Intubation and mechanical ventilation with a high inspired oxygen concentration are indicated for altered consciousness with smoke exposure. [[K7 s. 1560]] The lowest tidal volumes that provide adequate saturation according to the measured oxygen value are chosen. [[K7 s. 1561]]</li></ul>
<div class="card"><h3>When reading an HbCO result</h3><ul>
<li>In regular smokers HbCO can reach 10%; the book gives levels above 10% as clinically significant poisoning. [[K7 s. 1560]]</li>
<li>The book states that when HbCO exceeds 20%, intubation and mechanical ventilation are used to improve tissue oxygenation and speed CO elimination. [[K7 s. 1560]]</li>
<li>The book gives levels above 60% as associated with death, and defines hyperbaric oxygen as indicated in CO poisoning whatever its cause. [[K7 s. 1560]] It states that more than one session is needed to reduce long-term sequelae. [[K7 s. 1560]] <b>Atlas note.</b> In current practice, hyperbaric oxygen is considered not for every CO poisoning but for severe cases, such as loss of consciousness, neurological findings, pregnancy or a high HbCO.</li></ul></div>
<h3>Heat, muscle relaxants and analgesia</h3>
<ul><li><b>Prepare the environment before the patient.</b> Temperature regulation is impaired in a burn patient, and the resuscitation environment needs to be kept close to body temperature. [[K7 s. 1560]] The book gives about 40 °C for the burn care environment and describes radiant heating, forced-air warming devices and fluid warmers. [[K7 s. 1560]] <b>Atlas note.</b> The 40 °C in the book goes beyond the principle in the same paragraph of an environment close to body temperature; in practice the room is kept warm but below this, and the patient is actively warmed.</li>
<li><b>Ask about timing for suxamethonium (succinylcholine).</b> The book states that in the early period after the burn, up to the first 48 hours, suxamethonium may be used to facilitate intubation. [[K7 s. 1561]] In a major burn exceeding 20% of TBSA, damage to the neuromuscular end plate is followed by an increase in acetylcholine receptors. [[K7 s. 1561]] According to the book, after 48 hours suxamethonium can cause fatal hyperkalaemia, and the risk may last up to two years. [[K7 s. 1561]] For the mechanism, see the lesson <a href="#/dersler/farmakoloji/12b">Depolarising muscle relaxants</a>. [[K7 s. 1561]]</li>
<li><b>Plan pain control and monitoring together.</b> Opioid tolerance and psychosocial difficulties are common concerns in burn treatment, and multimodal analgesia is advantageous. [[K7 s. 1561]] Regional analgesia may be useful but in the early period can mask compartment syndrome or other important findings of the initial injury. [[K7 s. 1561]]</li></ul></section>

<section class="wrap blk ders-sec" id="rs01c-yas"><h2>Falls from standing height in the older patient</h2>
<p class="intro">In an older patient, the outcome of seemingly minor trauma may be affected more by diseases that reduce physiological reserve and capacity to recover than by chronological age. [[K7 s. 1561]]</p>
${rs01cSekil('dusme','Trauma in older people · mortality risk and proportion of injuries due to falls','Even when injury severity is similar, age and anticoagulant use change the interpretation of outcomes. [[K7 s. 1562]]')}
<p>Older people are the fastest-growing group presenting to trauma centres worldwide, and even after relatively minor trauma their risk of serious complications and death is high. [[K7 s. 1561]] There is no precise age cut-off for geriatric trauma, and in some studies outcomes were observed to begin worsening at ages 45–55 years. [[K7 s. 1561–1562]] This observation suggests that the physiological reserve available after trauma may decline earlier than expected. [[K7 s. 1562]]</p>
<ul><li><b>If injury severity is the same.</b> In some studies, among people over 65 matched for injury severity, the risk of death was found to be twice that of those under 65. [[K7 s. 1562]]</li>
<li><b>If the mechanism is simple.</b> Falls from standing height account for 90% of injuries in people over 65, and preventing falls is an increasingly important public health issue. [[K7 s. 1562]] Intracranial haemorrhage, skeletal fractures and major vessel injuries within the thorax or abdomen increase morbidity and mortality. [[K7 s. 1562]]</li>
<li><b>If an oral anticoagulant is taken.</b> Among older people with similar trauma, those taking these drugs have a lower Glasgow Coma Scale (GCS) score and higher morbidity. [[K7 s. 1562]] Oral anticoagulant use is an independent predictor of 30-day mortality after a fall. [[K7 s. 1562]]</li></ul></section>

<section class="wrap blk ders-sec" id="rs01c-triyaj"><h2>From multiple casualties to mass casualties</h2>
<p class="intro">The meaning of the number of patients from the same event depends on the hospital's usual emergency care capacity, and there is no fixed number that defines a mass casualty incident. [[K7 s. 1562]]</p>
${rs01cSekil('triyaj','Choose the route according to the hospital\'s capacity','When usual resources are exceeded, triage preserves the capacity needed for critical patients. [[K7 s. 1562–1563]]')}
<p>Preparedness drills for mass casualty incidents have become widespread in trauma centres, and the anaesthesia team should take part in this preparation. [[K7 s. 1562]] When more than one person arrives at the same institution from a single traumatic event, it is a multiple-casualty incident. [[K7 s. 1562]] In a small hospital these presentations may exceed capacity, whereas most trauma centres in or around a city can continue their usual operation by shifting their resources briefly to priority patients. [[K7 s. 1562]]</p>
<p>When presentations exceed available resources, non-critical patients need to be diverted to other centres and usual hospital work, including elective surgery, is interrupted. [[K7 s. 1562]] In triage, bedside ultrasound examination of the chest, abdomen, vena cava and extremities (CAVEAT) helps to assess quickly whether a severely injured patient is salvageable. [[K7 s. 1562–1563]]</p>
<h3>Which presentations can be anticipated in preparation?</h3>
<p>The book's estimates relate to events such as bus and train crashes, explosions in open spaces, or attacks in which people are not trapped inside a building. [[K7 s. 1563]] Learning the nature of the event and the likely number of casualties makes it possible to estimate which resources will be needed. [[K7 s. 1563]]</p>
<ul><li>About 10% die at the scene, and another 10% are critically injured and need emergency surgery. [[K7 s. 1563]]</li><li>About 20% need surgery within the first 8 hours, and non-urgent procedures are anticipated for 30%. [[K7 s. 1563]]</li></ul>
<p><b>The first casualty may arrive without warning.</b> Bystanders or law enforcement officers may carry the injured to the nearest hospital, even if it does not provide trauma services. [[K7 s. 1563]] Thus, while first responders at the scene are already busy, a need arises for transfer between centres. [[K7 s. 1563]]</p>
<p><b>When resources run out.</b> In mass casualty conditions the book describes reserving capacity for salvageable patients, prioritising those with a pulse, and allocating surgical resources, intensive care beds and blood products to these patients. [[K7 s. 1563]]</p></section>

<section class="wrap blk ders-sec" id="rs01c-vaka"><h2>Case card · Blunt abdominal trauma</h2>
<div class="card"><p>A previously healthy 22-year-old, 70 kg man received repeated kicks to the abdomen the previous evening, fainted at home in the morning, and was brought to the emergency department by his mother at 09.00. [[K7 s. 1563]] He is pale and lethargic, with a pulse of 140/min and blood pressure of 60/34 mmHg, and the FAST examination shows free fluid in the abdomen. [[K7 s. 1563]]</p></div>
${rs01cSekil('vaka','How did the ratio of blood components change in the case?','In this case damage control surgery and blood component resuscitation are carried out simultaneously. [[K7 s. 1565–1566]]')}
<h3>What is done concurrently before induction?</h3>
<p>Two 18 G intravenous cannulas are placed in the antecubital fossae, samples are sent for blood group and crossmatch, and the massive transfusion protocol is started. [[K7 s. 1563–1564]] The patient is taken to the operating theatre within 16 minutes of arrival in the emergency department. [[K7 s. 1564]] Preparations are completed in advance so that if induction causes circulatory collapse the surgeon can make the incision immediately. [[K7 s. 1564]]</p>
<ul><li><b>Prevent hypothermia.</b> The room is kept as warm as possible until the patient is draped, and the skin from chin to toes is prepared with warm solution before or during induction. [[K7 s. 1564]]</li>
<li><b>Have the blood and the team ready.</b> Red cells and other blood products are requested to be ready before induction, and in this case group O (0) Rh-negative red cells are brought to theatre before crossmatching is complete. [[K7 s. 1564]] While warmed intravenous fluid is given rapidly, standard ASA monitors are applied, preoxygenation is performed and the surgeons scrub and gown. [[K7 s. 1564]]</li>
<li><b>Do not delay the incision.</b> Invasive monitoring catheters and ultrasound are kept ready, and the incision is not held up for an arterial or central venous catheter. [[K7 s. 1564]] If there is enough staff, a second scrubbed team member can obtain vascular access while the surgeon operates, using bedside ultrasound when needed. [[K7 s. 1564–1565]]</li></ul>
<p>Lethargy may be due to cerebral hypoperfusion, brain injury or intoxication. [[K7 s. 1564]] Because of the blunt mechanism, cervical immobilisation is maintained until a detailed neurological assessment is made, and rapid sequence induction and intubation are planned on the assumption of a full stomach. [[K7 s. 1564]] The reduction of sympathetic tone by benzodiazepines, opioids and propofol can be life-threatening in this patient. [[K7 s. 1564]]</p>
<p>In this case, with the drapes in place and the surgeon and blood ready, intravenous hyoscine (scopolamine) 0.4 mg is immediately followed by intravenous suxamethonium 100 mg. [[K7 s. 1565]] The tube is passed with a videolaryngoscope while the cervical spine is held in line, and once its position is confirmed and it is secured, the surgeon starts the incision. [[K7 s. 1565]] During the full laparotomy the second anaesthetist places a left subclavian catheter. [[K7 s. 1565]] As blood drains from the surgical field the circulation collapses, there is not yet an arterial line, and the first massive transfusion pack reaches the room. [[K7 s. 1565]]</p>
<h3>Active bleeding, haemostasis and the hypotension afterwards</h3>
<ol><li><b>While bleeding continues.</b> The priority of damage control surgery is to stop the bleeding, buy time until the circulation recovers, and limit gastrointestinal contamination in the abdomen. [[K7 s. 1565]] The surgeon packs the abdomen and applies aortic compression; the book describes aortic compression as the most effective intervention in this collapse due to blood loss and states that CPR is not beneficial. [[K7 s. 1565–1566]]</li>
<li><b>Give blood components together.</b> In damage control resuscitation, red cell, fresh frozen plasma and platelet units are initially given in a 1:1:1 ratio to mimic whole blood. [[K7 s. 1565]] Limiting crystalloid and warming blood products reduce hypothermia, acidosis and trauma-induced coagulopathy, and products other than platelets are passed through a warmer that can deliver large volumes. [[K7 s. 1565]] The general properties of blood components are covered in the lesson <a href="#/dersler/fizyoloji/73">Transfusion</a>. [[K7 s. 1565]]</li>
<li><b>Monitor the return to surgery.</b> Allowing a systolic pressure of 80–90 mmHg during active haemostasis reduces disruption of the forming clot, blood loss and transfusion requirement. [[K7 s. 1565–1566]] With rapid infusion the end-tidal CO₂ rises, the surgeon feels the aorta is fuller, and when the cuff systolic pressure measures 82 mmHg, he removes a pack and returns to exploration. [[K7 s. 1566]] Surgery is repeatedly interrupted because of continuing instability, and finally a brachial arterial line is placed under ultrasound. [[K7 s. 1566]]</li>
<li><b>Change the ratio according to the test result.</b> Thromboelastography (TEG) or rotational thromboelastometry (ROTEM) assesses clot formation functionally and can give a result within 5 minutes of sampling. [[K7 s. 1566]] The clot pattern guides the choice of platelets, fibrinogen and plasma, and detection of clot breakdown suggests the need for antifibrinolytic therapy. [[K7 s. 1566]]</li>
<li><b>Ask again about the source of bleeding.</b> When blood gas analysis shows metabolic acidosis, haemoglobin is 7.0 g/dL and the functional test shows a hypercoagulable pattern, the ratio of red cells, plasma and platelets in the case is changed to 3:1:1. [[K7 s. 1566]] Once bleeding from the splenic rupture and renal laceration is controlled, the anaesthetist tells the team that rapid blood product infusion is no longer needed unless instability recurs. [[K7 s. 1566]]</li></ol>
<p><b>The decision after haemostasis.</b> While the surgeons look for other injuries, systolic pressure falls to 70 mmHg, with a core temperature of 35.5 °C, a base excess of −4 mmol and haemoglobin of 10.0 g/dL. [[K7 s. 1567]] The acidosis has improved, and the TEG pattern and ionised calcium are normal. [[K7 s. 1567]] The book gives no defined threshold for switching from transfusion to a vasopressor once bleeding has been surgically stopped. [[K7 s. 1566–1567]]</p>
<p>In this previously healthy patient, low-dose vasopressin and adrenaline (epinephrine) infusions are chosen, on the view that additional blood products would increase the risk of transfusion-associated circulatory overload (TACO). [[K7 s. 1567]] Pressure and heart rate return to normal, the abdomen is temporarily closed, and the patient is taken to the surgical intensive care unit intubated and sedated. [[K7 s. 1567]]</p>
<p><b>What can be carried over to bleeding that begins during surgery?</b> In trauma, hypotension often lasts more than an hour, whereas surgical bleeding is usually recognised quickly, and severe acidosis is less likely to develop before resuscitation. [[K7 s. 1567]] Coagulopathy in surgery is more often related to dilution, whereas in trauma it is related to endothelium-derived clot breakdown. [[K7 s. 1567]] There is therefore no support for applying the trauma approach in full to surgical bleeding. [[K7 s. 1567]]</p>
<p>For acute surgical bleeding that disturbs haemodynamics, the book retains three principles: allowing a lower systolic pressure until the source is found and controlled, limiting crystalloid and prioritising blood products, and using TEG or ROTEM to guide blood component therapy. [[K7 s. 1567]]</p></section>
<section class="wrap blk ders-sec" id="rs01c-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="rs01c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs01c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs01c-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs01c-p2"><h2>Part II · SOE 4 · Resuscitation and emergency medicine</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>In a patient with blunt abdominal trauma, FAST is positive, pulse is 140/min and blood pressure is 60/34 mmHg. [[K7 s. 1563]] While the surgeon prepares to make the incision, which tasks do you carry out together? If pressure falls again after the bleeding has stopped, what do you base your decision on?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Prepare the team and blood products before induction, warm the patient, and carry out preoxygenation and standard monitoring concurrently. [[K7 s. 1564]]</li>
<li>Plan rapid sequence induction while maintaining cervical immobilisation, take into account the circulation's dependence on sympathetic tone, and do not delay the incision for an invasive line. [[K7 s. 1564–1565]]</li>
<li>Pair bleeding control with resuscitation, limit crystalloid, and describe the initial 1:1:1 ratio for red cells, plasma and platelets. [[K7 s. 1565]]</li>
<li>Explain the approach of a systolic pressure of 80–90 mmHg during active haemostasis and how the components can be changed according to the coagulation pattern. [[K7 s. 1565–1566]]</li>
<li>When bleeding has stopped, interpret haemoglobin, the course of the acidosis, the functional coagulation test and ionised calcium together, and weigh the circulatory load of additional transfusion. [[K7 s. 1566–1567]]</li></ol>
<div class="note"><b>Draw/Describe.</b> On a timeline, place abdominal packing, 1:1:1 transfusion, the switch to 3:1:1 according to the functional test, and surgical haemostasis. [[K7 s. 1565–1566]] Where on this line would you place the final hypotension decision? [[K7 s. 1567]]</div>
<div class="note plain"><b>Further questions.</b> In this case, why did the team proceed to induction before crossmatching was complete? [[K7 s. 1564]] Which three principles remain valid in bleeding that begins during surgery? [[K7 s. 1567]] How are the same resources prioritised in a mass casualty incident? [[K7 s. 1562–1563]]</div></section>
<section class="wrap blk ders-sec" id="rs01c-ozet"><h2>Summary</h2><ul class="ozet">
<li>Burn depth determines which areas to include in the fluid calculation, and adding superficial erythema to the area inflates the initial volume target. [[K7 s. 1556–1559]]</li>
<li>In burn fluid therapy, body weight and burned area guide the initial plan, and urine output guides how it is carried out. [[K7 s. 1557–1558]]</li>
<li>Before giving additional fluid for hypotension, reassess the cause, and monitor bladder pressure especially in a circumferential abdominal burn. [[K7 s. 1559]]</li>
<li>In smoke inhalation the pulse oximeter can mislead; assess airway findings and measured HbCO together. [[K7 s. 1560–1561]]</li>
<li>Even a fall from standing height can cause severe injury in an older person, while in a mass casualty event the hospital's available resources are also taken into account when setting the priority of response. [[K7 s. 1562–1563]]</li>
<li>In the abdominal trauma case, control of the source of bleeding and the coagulation pattern changed the next decision at every stage of resuscitation. [[K7 s. 1565–1567]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="01c"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/resus/01b">← Definitive trauma procedures, traumatic brain injury and spinal cord injury</a><a href="#/dersler/resus/02a">Next: CPR: airway, breathing and circulation →</a></nav></section>`,
};
