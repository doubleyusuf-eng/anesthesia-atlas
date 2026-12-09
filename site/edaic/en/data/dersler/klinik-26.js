VERI.sorular = VERI.sorular || {};
VERI.sorular['kl26-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Perioperative hypothermia and shivering', kaynak: '[[K7 s. 2293–2296]]',
  onermeler: [
    {t:'The fall in temperature in the first hour after induction is mainly explained by heat loss to the environment.', d:false, n:'In the first hour the main mechanism is redistribution of heat from the core to peripheral tissues as a result of vasodilatation. [[K7 s. 2293]]'},
    {t:'Pre-warming narrows the temperature difference between the core and the periphery.', d:true, n:'Half an hour of forced-air warming reduces this difference and limits the fall in the first phase. [[K7 s. 2295]]'},
    {t:'Spinal anaesthesia raises the shivering threshold.', d:false, n:'Spinal and epidural anaesthesia lower the shivering threshold and reduce the vasoconstrictor response to cold. [[K7 s. 2295]]'},
    {t:'Severe postoperative shivering can increase oxygen consumption up to fivefold.', d:true, n:'During severe shivering, arterial oxygen saturation may fall and the risk of myocardial ischaemia may rise. [[K7 s. 2296]]'},
    {t:'Hypothermia shifts the haemoglobin–oxygen dissociation curve to the right.', d:false, n:'In hypothermia the curve shifts to the left. [[K7 s. 2293]]'}
  ]
};
VERI.sorular['kl26-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Recognising a malignant hyperthermia episode', kaynak: '[[K7 s. 2297–2304]]',
  onermeler: [
    {t:'A halogenated anaesthetic alone can trigger an episode.', d:true, n:'In about half the cases reported during the decade reviewed in the book, the only trigger was a volatile anaesthetic. [[K7 s. 2297]]'},
    {t:'A doubling of end-tidal carbon dioxide with unchanged ventilation is an early clue.', d:true, n:'An unexpected two- or three-fold rise is an early and sensitive sign. [[K7 s. 2299]]'},
    {t:'Generalised muscle rigidity must be present for the diagnosis.', d:false, n:'Generalised rigidity is absent in some episodes. [[K7 s. 2298]]'},
    {t:'The false-negative rate of the contracture test is close to zero.', d:true, n:'When fresh, viable muscle is tested, the false-positive rate may be 10–20%, while the false-negative rate is close to zero. [[K7 s. 2304]]'},
    {t:'A raised baseline creatine kinase level alone confirms susceptibility.', d:false, n:'In 50–70% of those at risk the baseline value may be persistently raised, but it does not establish the diagnosis. [[K7 s. 2304]]'}
  ]
};
VERI.sorular['kl26-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Dantrolene and trigger-free anaesthesia', kaynak: '[[K7 s. 2301–2307]]',
  onermeler: [
    {t:'The effective half-life of dantrolene is about 24 hours.', d:false, n:'The effective half-life is about 6 hours. [[K7 s. 2301]]'},
    {t:'Giving a calcium channel blocker together with dantrolene is recommended.', d:false, n:'Calcium channel blockers are avoided because combined use may promote hyperkalaemia. [[K7 s. 2303]]'},
    {t:'Recurrence can occur in the 24 hours after the first episode is controlled.', d:true, n:'To prevent recurrence, intravenous dantrolene 1 mg/kg every 6 hours for 24–48 hours is recommended. [[K7 s. 2302]]'},
    {t:'Susceptible patients should receive prophylactic dantrolene if trigger-free anaesthesia is planned.', d:false, n:'Intravenous dantrolene prophylaxis is not considered appropriate when a trigger-free technique is used. [[K7 s. 2307]]'},
    {t:'Local anaesthetics are avoided in a patient susceptible to malignant hyperthermia.', d:false, n:'The book considers all local anaesthetics safe for these patients. [[K7 s. 2307]]'}
  ]
};

const KL26_NAV = [
  ['isi','Temperature curve'], ['isitma','Warming and shivering'], ['kas','Muscle metabolism'],
  ['bulgu','Recognising the episode'], ['kriz','First response'], ['tani','Trismus and tests'],
  ['ayrim','Differential diagnosis'], ['hazirlik','Safe anaesthesia'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
// Adım metinleri hem etkileşimli görünümde hem şekil yüklenmeden okunabilir.
const KL26_OKUMA = {
  isi: [
    ['First hour','In the steep descending part of the curve, the 1–2 °C cooling of the core mainly reflects heat exchange between the warm trunk and the cooler extremities. [[K7 s. 2293]]'],
    ['Next 3–4 hours','In this part the slope flattens. [[K7 s. 2293]] While core temperature continues to fall, the dominant factor is heat loss to the environment, so warming the patient and the infused fluids targets this phase. [[K7 s. 2293–2295]]'],
    ['Plateau','In the horizontal part heat exchange continues. [[K7 s. 2293]] Because the heat the patient produces by metabolism matches the heat given off to the environment, core temperature no longer falls. [[K7 s. 2293]]']
  ],
  isitma: [
    ['Warming unit','In postoperative hypothermia a forced-air warming device is used if available; when none is available, body temperature can be restored to normal with a warming blanket or lamp. [[K7 s. 2291]][[K7 s. 2296]]'],
    ['Warm-air blanket','Convective warming for half an hour before induction narrows the temperature difference between the periphery and the core and limits the fall in core temperature in the first phase of anaesthesia. [[K7 s. 2295]]']
  ],
  kas: [
    ['Channel','RyR1 is the calcium channel involved in depolarisation in skeletal muscle. [[K7 s. 2298]] Exposure to a trigger agent can cause sudden release of calcium from the sarcoplasmic reticulum in susceptible muscle. [[K7 s. 2297]]'],
    ['Contraction','When intracellular calcium rises uncontrollably, the inhibitory effect of troponin on contraction is lifted; as the muscle stays contracted, ATPase activity rises markedly. [[K7 s. 2297]]'],
    ['Metabolism','The muscle\'s oxygen requirement and carbon dioxide production rise rapidly. [[K7 s. 2297]] The two consequences of hypermetabolism, severe lactic acidosis and heat production, arise from the same muscle process. [[K7 s. 2297]]']
  ],
  bulgu: [
    ['Capnography','If ventilation is unchanged, a two- or three-fold rise in end-tidal CO₂ suggests increased production. [[K7 s. 2299]] If the patient is breathing spontaneously, the increased CO₂ load may also show itself as tachypnoea. [[K7 s. 2298]]'],
    ['Haemodynamics','Early hypertension and tachyarrhythmia reflect sympathetic overactivity. [[K7 s. 2298]] Even if the patient\'s blood pressure is high at first, hypotension and depressed cardiac function can appear shortly afterwards. [[K7 s. 2298]]'],
    ['Muscle damage','Dark urine may indicate myoglobinuria. [[K7 s. 2298]] The CK peak is usually measured 12–18 hours after anaesthesia; a value above 20,000 IU/L strengthens the suspicion of MH. [[K7 s. 2299]]']
  ],
  kriz: [
    ['Suspected episode','The initial response includes stopping the triggering agents, calling for help and preparing dantrolene. [[K7 s. 2300]] The patient is hyperventilated with 100% oxygen and intravenous dantrolene is given without delay. [[K7 s. 2301]]'],
    ['Persistent acidosis','After dantrolene, acid–base balance returns to normal rapidly in most patients. [[K7 s. 2302]] If metabolic acidosis persists, intravenous bicarbonate is used, bearing in mind that hypercarbia will worsen further. [[K7 s. 2302]]'],
    ['Severe hyperkalaemia','For severe hyperkalaemia in an adult, give 25–50 g of intravenous dextrose with 10–20 units of intravenous soluble insulin. [[K7 s. 2301]] In addition to glucose and insulin, diuresis is ensured. [[K7 s. 2302]]'],
    ['Fever','When fever develops, surface cooling is started at once, and the stomach and body cavities opened at surgery are lavaged with iced saline. [[K7 s. 2303]] If other methods fail, hypothermic bypass may be considered. [[K7 s. 2303]]'],
    ['Episode control','Improvement of the first signs does not exclude recurrence. [[K7 s. 2302]] For dantrolene maintenance, 1 mg/kg intravenously every 6 hours, continued for 24–48 hours, is recommended. [[K7 s. 2302]]']
  ],
  doz: [
    ['First administration','As soon as a crisis is suspected, the first intravenous dose is given as 2.5 mg/kg. [[K7 s. 2301]] Track separately the amount given in a single administration and the total of the doses given during the episode. [[K7 s. 2301]]'],
    ['Episode continues','If the episode has not ended, the same amount is given again 5 minutes after the first administration, so that the total of the two administrations is 5 mg/kg. [[K7 s. 2301]]'],
    ['Subsequent assessment','If the episode persists, a third dose given 5 minutes after the second brings the total to 7.5 mg/kg. [[K7 s. 2301]] If the episode has been brought under control, the recurrence-prevention regimen is used instead of repeated acute doses. [[K7 s. 2301–2302]]'],
    ['Upper limit in the book','Four equal acute doses bring the total to 10 mg/kg; the upper limit in the book is stated for this total amount. [[K7 s. 2301]] The size and interval of the maintenance dose differ from acute treatment. [[K7 s. 2302]]']
  ],
  trismus: [
    ['Jaw did not relax','The dose of the muscle relaxant and the time elapsed since its administration are assessed. [[K7 s. 2303]] If the time or dose is insufficient for full relaxation, this must be distinguished from true masseter spasm. [[K7 s. 2303]]'],
    ['Isolated spasm','If true masseter spasm is the only finding, the patient may be susceptible to MH. [[K7 s. 2300]] Most anaesthetists continue surgery with non-triggering agents; a subsequently raised CK level may suggest an underlying myopathy. [[K7 s. 2303]]'],
    ['Additional finding','The addition of unexplained hypercarbia or tachycardia to the spasm raises the likelihood of MH. [[K7 s. 2298]] If an episode is suspected, triggers are stopped, help is called and intravenous dantrolene is given immediately. [[K7 s. 2300–2301]]']
  ],
  ayrim: [
    ['Insufflation','During laparoscopic CO₂ insufflation, end-tidal CO₂ and heart rate may rise together. [[K7 s. 2304]] Marked metabolic acidosis and venous desaturation weigh in favour of MH. [[K7 s. 2304]]'],
    ['Thyroid storm','Look for high fever and tachyarrhythmia, usually occurring postoperatively on a background of hyperthyroidism. [[K7 s. 2304]] Atrial fibrillation and hypokalaemia help in assessing this possibility. [[K7 s. 2304]]'],
    ['History of neuroleptic use','Ask about the interval between a dose change and the onset of symptoms. [[K7 s. 2306]] Rigidity accompanied by dyskinesia, altered consciousness and autonomic instability suggests neuroleptic malignant syndrome. [[K7 s. 2306]]']
  ],
  hazirlik: [
    ['Vaporiser','The vaporiser is removed or secured in the off position. [[K7 s. 2307]] Because recommendations vary with design in modern anaesthesia machines, the manufacturer\'s instructions specific to the model in the operating theatre are consulted for preparation. [[K7 s. 2307]]'],
    ['Fresh gas','In the consensus reported in the book, the machine is flushed with air or oxygen at a fresh gas flow of 10 L/min for at least 5 minutes. [[K7 s. 2307]] The aim is to bring the volatile agent level below one part per million. [[K7 s. 2307]]'],
    ['Absorbent and circuit','Preparing the machine also includes changing the CO₂ absorbent and the hoses of the circle system or other breathing circuit. [[K7 s. 2307]] Where general anaesthesia is given, the dantrolene stock must be adequate. [[K7 s. 2307]]']
  ]
};
function kl26Sekil(id, baslik, metin, foot) {
  return `<figure class="viz kl26-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl26_${id}"><dl>${KL26_OKUMA[id].map(([ad, bilgi]) => `<dt>${ad}</dt><dd>${bilgi}</dd>`).join('')}</dl></div><figcaption class="viz-cap">${metin}</figcaption>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</figure>`;
}

SAYFALAR['dersler/klinik/26'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 26', baslik: 'Perioperative hypothermia and malignant hyperthermia',
  lede: 'Why does core temperature fall after induction? If end-tidal carbon dioxide rises with unchanged ventilation, which findings would prompt you to treat the patient for malignant hyperthermia?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL26_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl26-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl26-isi"><h2>Where does the heat go in the first hour?</h2>
<p class="intro">In general anaesthesia without active warming, core temperature usually falls by 1–2 °C in the first hour, declines more slowly over the following 3–4 hours and finally stabilises. [[K7 s. 2291]]</p>
${kl26Sekil('isi','Changes in core temperature during general anaesthesia (Figure 52–1)','The slope of the curve shows the transition from redistribution of heat between tissues to loss to the environment. [[K7 s. 2293–2294]]','The curve without warming shows data from K7 Figure 52–1 (0 h 37 °C → 1 h 35 °C → 4 h 34 °C); the pre-warming and active warming curves are schematic [[K7 s. 2293–2295]].')}
<p>Under usual conditions core temperature equals central venous blood temperature. [[K7 s. 2293]] During periods of rapid temperature change, such as during and after extracorporeal perfusion, these two values can diverge. [[K7 s. 2293]]</p>
<p>In the book's example curve, a starting temperature of 37 °C falls to 35 °C in the first hour and to 34 °C by the fourth hour, and stays at this level until the seventh hour. [[K7 s. 2294]]</p><ol><li><b>Redistribution.</b> With the vasodilatation caused by general, spinal or epidural anaesthesia, heat moves from warm regions such as the chest and abdomen to the cooler arms and legs. [[K7 s. 2293]] In this phase the contribution of true heat loss to the environment is small. [[K7 s. 2293]]</li>
<li><b>Loss to the environment.</b> In the second phase the main factor sustaining the fall is the patient's continuous heat loss to the environment. [[K7 s. 2293]]</li>
<li><b>Plateau.</b> When metabolic heat production and loss to the environment are equal, core temperature reaches a steady level. [[K7 s. 2293]]</li></ol>
<p>In the awake patient the thresholds for sweating and vasodilatation and for vasoconstriction and shivering lie close together; this narrow band is called the interthreshold range. [[K7 s. 2294]] Even when core temperature changes by a small fraction of a degree, the hypothalamus initiates the response appropriate to the direction of change. [[K7 s. 2294]] <a href="#/dersler/fizyoloji/89">Physiological control of body temperature →</a></p>
<p>General anaesthetics suppress hypothalamic reflexes and widen the interthreshold range. [[K7 s. 2294]] For example, each percentage-point increase in inhaled isoflurane concentration lowers the temperature at which vasoconstriction begins by 3 °C. [[K7 s. 2294]] The range also widens in neuraxial block, and heat loss continues. [[K7 s. 2294]] The hypothalamus may interpret temperature signals from the blocked dermatomes differently, contributing to this effect. [[K7 s. 2294]]</p></section>

<section class="wrap blk ders-sec" id="kl26-isitma"><h2>Preventing hypothermia and assessing shivering in recovery</h2>
<p class="intro">Perioperative hypothermia is generally defined as a body temperature below 36 °C. [[K7 s. 2292]] While half an hour of pre-warming reduces the gradient between the core and the periphery, warming during surgery limits loss to the environment. [[K7 s. 2295]]</p>
${kl26Sekil('isitma','Forced-air warming','A forced-air blanket before induction limits the fall in temperature in the first phase. [[K7 s. 2295]]')}
<h3>Which patient, and when?</h3>
<ul><li><b>At-risk patient.</b> Hypothermia is more common at the extremes of age and in abdominal or prolonged procedures. [[K7 s. 2292]] If precautions are not taken, especially in a cold operating theatre, it develops in almost all of these patients. [[K7 s. 2292]]</li>
<li><b>During surgery.</b> A cold operating theatre, a large wound left open for a long time, large volumes of intravenous fluid given at room temperature, and unhumidified gas used at high flow can increase losses. [[K7 s. 2295]] Using forced-air or warm-water blankets, warming and humidifying the inhaled gas, warming fluids and raising the room temperature target the second phase. [[K7 s. 2295]]</li>
<li><b>Passive covers.</b> Warmed cotton blankets or reflective covers have limited benefit when they do not cover the whole body. [[K7 s. 2295]]</li>
<li><b>In recovery.</b> To correct hypothermia, a forced-air warming device is used if available; a heating lamp or warming blanket may be chosen as an alternative. [[K7 s. 2296]]</li></ul>
<h3>The cost of a falling core temperature</h3>
<p>In the absence of shivering, hypothermia reduces metabolic oxygen requirement and may be protective in cerebral or myocardial ischaemia. [[K7 s. 2292]] On the other hand, inadvertent perioperative hypothermia is associated with increased mortality. [[K7 s. 2292]]</p>
<ul><li><b>Circulation and oxygen.</b> Peripheral vascular resistance rises, the haemoglobin–oxygen curve shifts to the left, and arrhythmia and myocardial ischaemia may occur. [[K7 s. 2293]] Hypothermia is also associated with hypertension during recovery. [[K7 s. 2296]]</li>
<li><b>Bleeding and wound healing.</b> Platelet dysfunction can cause a reversible coagulopathy. [[K7 s. 2293]] Haemostasis may be impaired, and the need for transfusion and the rate of surgical site infection may increase. [[K7 s. 2296]] Wound healing is also impaired. [[K7 s. 2293]]</li>
<li><b>Organs and recovery.</b> Mental state may change, renal function may be impaired, and postoperative protein catabolism and the stress response may increase. [[K7 s. 2293]] Drug metabolism slows. [[K7 s. 2293]] Hypothermia may prolong both the stay in recovery and the effects of muscle relaxants. Prolonged muscle relaxation is particularly dangerous immediately after extubation. [[K7 s. 2296]]</li></ul>
<h3>Assessing the shivering patient</h3>
<p>In the recovery or intensive care unit, shivering may reflect hypothermia or the neurological after-effect of general anaesthesia. [[K7 s. 2295]] It is also common immediately after delivery. [[K7 s. 2295]] Shivering is the body's attempt to generate heat and may be accompanied by marked vasoconstriction. [[K7 s. 2295]] Even on emergence from a brief general anaesthetic it may be seen together with posturing, clonus or a Babinski sign. [[K7 s. 2295]]</p>
<p>Shivering is more often associated with hypothermia, prolonged surgery and high volatile agent concentrations. [[K7 s. 2295]] Although spinal and epidural anaesthesia lower the vasoconstrictor response to cold and the shivering threshold, shivering may occur in recovery after regional anaesthesia. [[K7 s. 2295]] Sepsis, drug allergy and transfusion reaction must also be excluded. [[K7 s. 2295]]</p>
<p>Severe shivering sometimes raises body temperature to 38–39 °C and causes metabolic acidosis; both resolve quickly when shivering stops. [[K7 s. 2295]] CO₂ production and cardiac output may increase, and those with heart or lung disease may tolerate this load poorly. [[K7 s. 2295–2296]]</p>
<p>Oxygen consumption can rise up to fivefold, arterial oxygen saturation may fall and the risk of myocardial ischaemia may rise. [[K7 s. 2296]] The priority is to maintain normothermia; in an adult, established shivering can be relieved by 12.5–25 mg of intravenous pethidine (meperidine). [[K7 s. 2296]] In an intubated, mechanically ventilated patient, sedation and a muscle relaxant can be used until normothermia is achieved and the effects of anaesthesia have worn off. [[K7 s. 2296]]</p></section>

<section class="wrap blk ders-sec" id="kl26-kas"><h2>Why does muscle produce heat in malignant hyperthermia?</h2>
<p class="intro">Malignant hyperthermia (MH) is an inherited hypermetabolic disease in which intracellular calcium rises uncontrollably in susceptible skeletal muscle. [[K7 s. 2296–2297]]</p>
${kl26Sekil('kas','RyR1 channel, contraction and hypermetabolism in skeletal muscle','Release of calcium from the sarcoplasmic reticulum results in sustained contraction and high energy consumption. [[K7 s. 2297]]','Schematic cellular model; the RyR1 mechanism and the rise in ATPase/O₂/CO₂ are taken from the book [[K7 s. 2297–2298, 2301]].')}
<p>The ryanodine receptor RyR1 is a channel involved in muscle depolarisation that releases calcium from the sarcoplasmic reticulum. [[K7 s. 2298]] The gene encoding the channel is on chromosome 19, and most susceptible families carry one of the known RyR1 mutations. [[K7 s. 2298]] Different mutations contribute to the complex inheritance pattern between families. [[K7 s. 2298]]</p>
<p>When calcium is suddenly released, troponin no longer inhibits contraction and contraction continues. [[K7 s. 2297]] Adenosine triphosphatase (ATPase) activity rises markedly, the muscle consumes more oxygen and produces more CO₂, and severe lactic acidosis and hyperthermia can develop. [[K7 s. 2297]]</p>
<h3>In whom, and after which exposure?</h3>
<ul><li><b>Incidence.</b> The book gives the incidence of MH as one in 15,000 in children and one in 40,000 in adults. [[K7 s. 2296]] Reports are most frequent in young males, with hardly any in infants and few in the elderly, but every age and both sexes can be affected. [[K7 s. 2296]]</li>
<li><b>Geography.</b> Together with differences in gene pools, susceptibility varies between countries and within the same country; in the USA the highest incidence appears to be in the northern Midwest. [[K7 s. 2296]]</li>
<li><b>Exposure and timing.</b> Signs mostly appear after an inhalational anaesthetic or suxamethonium. [[K7 s. 2296]] An episode may sometimes begin more than an hour after emergence, and rarely without a known trigger. [[K7 s. 2296]]</li>
<li><b>Trigger drugs.</b> The book's list includes ether, halothane, methoxyflurane, enflurane, isoflurane, desflurane, sevoflurane and the depolarising muscle relaxant suxamethonium. [[K7 s. 2297]] A halogenated agent alone is sufficient, while the ability of suxamethonium alone to trigger an episode without a volatile agent is considered controversial in the book. [[K7 s. 2297]]</li>
<li><b>Previous anaesthesia.</b> In older cases masseter rigidity was observed when a halogenated agent and suxamethonium were used together. [[K7 s. 2297]] During the decade reviewed in the book, suxamethonium was used less often and a volatile anaesthetic was the only trigger in about half the cases. [[K7 s. 2297]] About half of those who have an episode previously had at least one uneventful anaesthetic with a known trigger; why not every exposure leads to an episode is unclear. [[K7 s. 2291]]</li></ul>
<h3>History suggesting susceptibility</h3>
<p>Most of those who have an episode have a relative who has had a similar episode or has an abnormal halothane–caffeine contracture test. [[K7 s. 2298]] A family history of anaesthetic complications, unexplained fever or muscle cramps may be a clue, and episodes have been reported in those with a history of exertional rhabdomyolysis. [[K7 s. 2300]] An uneventful previous anaesthetic and a negative family history do not safely exclude susceptibility. [[K7 s. 2300]]</p>
<p>Susceptibility may be increased in central core disease, multi-minicore myopathy and King–Denborough syndrome. [[K7 s. 2300]] MH-like findings have been reported in Duchenne and other muscular dystrophies, nonspecific myopathies, heat stroke and osteogenesis imperfecta, but their relationship to MH is disputed. [[K7 s. 2300]]</p></section>

<section class="wrap blk ders-sec" id="kl26-bulgu"><h2>From the monitor change to muscle damage</h2>
<p class="intro">Unexplained hypercarbia, tachycardia, rigidity or a rise in temperature during anaesthesia can give early warning, and the coexistence of at least two of these findings markedly increases the likelihood of MH. [[K7 s. 2298]]</p>
${kl26Sekil('bulgu','Capnography, haemodynamics, temperature and muscle breakdown in an MH episode','Different measurements reflect CO₂ production, sympathetic activity and muscle damage. [[K7 s. 2298–2299]]','Waveforms are schematic; the 2–3× rise in ETCO₂, +1 °C/5 min and CK >20,000 IU/L (12–18 h) are taken from the book [[K7 s. 2298–2299]].')}
<ul><li><b>Ventilation and metabolism.</b> An unexpected two- or three-fold rise in end-tidal CO₂ with ventilator settings unchanged is an early and sensitive sign. [[K7 s. 2299]] In a spontaneously breathing patient, increased CO₂ production causes tachypnoea. [[K7 s. 2298]] As oxygen consumption rises, mixed venous oxygen tension falls, and metabolic acidosis, cyanosis and skin mottling may be seen. [[K7 s. 2298]]</li>
<li><b>Circulation.</b> Sympathetic overactivity causes tachycardia, tachyarrhythmia, hypertension and mottled cyanosis. [[K7 s. 2298]] Initial hypertension may be followed rapidly by hypotension and depressed cardiac function. [[K7 s. 2298]]</li>
<li><b>Muscle and temperature.</b> Masseter spasm or generalised rigidity may be seen, but generalised rigidity is not always present. [[K7 s. 2298–2299]] Fever and sweating may develop; hyperthermia may be an early sign and, once it develops, core temperature can rise by about 1 °C every 5 minutes. [[K7 s. 2298–2299]]</li>
<li><b>Blood gas and electrolytes.</b> The typical pattern is metabolic and respiratory acidosis with a marked base deficit, hyperkalaemia, hypermagnesaemia and low mixed venous oxygen saturation. [[K7 s. 2299]] Respiratory acidosis alone has also been reported in the early period. [[K7 s. 2299]] Ionised calcium may initially rise and then fall, and hypernatraemia and hyperphosphataemia may accompany muscle damage. [[K7 s. 2299]]</li>
<li><b>Markers of muscle breakdown.</b> Serum myoglobin, creatine kinase (CK), lactate dehydrogenase and aldolase are usually raised. [[K7 s. 2299]] Dark-coloured urine suggests myoglobinuria. [[K7 s. 2298]] CK usually peaks 12–18 hours after anaesthesia, and a peak value exceeding 20,000 IU/L increases suspicion of MH. [[K7 s. 2299]] Suxamethonium can cause a marked rise in myoglobin and CK even without MH developing. [[K7 s. 2299]]</li></ul>
<p>In the patient who survives the first crisis, acute kidney failure and disseminated intravascular coagulation (DIC) can develop rapidly. [[K7 s. 2299]] Cerebral oedema with seizures and liver failure are other complications. [[K7 s. 2300]] In most MH deaths due to DIC and organ failure, dantrolene was delayed or not given. [[K7 s. 2300]]</p></section>

<section class="wrap blk ders-sec" id="kl26-kriz"><h2>First response in an MH crisis and preventing recurrence</h2>
<p class="intro">Stop the trigger at once and give intravenous dantrolene without delay, while treating the consequences of hypermetabolism. [[K7 s. 2292]] The book reports mortality of 5–30% despite rapid treatment. [[K7 s. 2300]]</p>
${kl26Sekil('kriz','Which finding calls for which intervention in a crisis?','Persistent acidosis, hyperkalaemia or fever after the first intervention determines the direction of treatment. [[K7 s. 2300–2303]]')}
<ol><li><b>End the exposure.</b> Stop the volatile anaesthetic and suxamethonium, inform the surgeon and call for help. [[K7 s. 2300]] Even trace amounts of anaesthetic released from soda lime, breathing hoses and the bag can be harmful. [[K7 s. 2301]] Hyperventilate the patient with 100% oxygen against the increased oxygen consumption and uncontrolled CO₂ production. [[K7 s. 2301]]</li>
<li><b>Start dantrolene.</b> Give dantrolene sodium, reconstituted with sterile distilled water, at 2.5 mg/kg intravenously as soon as possible. [[K7 s. 2300]] Repeat the dose every 5 minutes until the episode ends; the book gives the total upper limit as 10 mg/kg. [[K7 s. 2301]] Dantrolene, a hydantoin derivative, binds to the RyR1 channel, suppresses calcium release from the reticulum and directly reduces contraction. [[K7 s. 2292]][[K7 s. 2301]]</li>
<li><b>Monitor the response.</b> Follow end-tidal CO₂, electrolytes, blood gases, CK, serum myoglobin, core temperature, urine volume and colour, and coagulation status. [[K7 s. 2301]] When needed, the on-duty physicians on the 24-hour MHAUS crisis hotline in the USA can be consulted (1-800-644-9737). [[K7 s. 2301]]</li></ol>
<aside class="note plain"><b>Atlas note.</b> The book gives the total upper limit as 10 mg/kg. [[K7 s. 2301]] In the current MHAUS recommendation this limit may be exceeded if signs persist; the European (EMHG 2020) guideline recommends repeat doses of 1 mg/kg as needed after the first 2.5 mg/kg.</aside>
${kl26Sekil('doz','How does the total dantrolene dose change if the episode continues?','Each step shows the acute dose to be given only if the episode continues; the totals are sums of 2.5 mg/kg doses. [[K7 s. 2301]]')}
<h3>Which vial is being prepared?</h3>
<p>Reconstituting the first dose of the conventional lyophilised preparation can take time, so the concentrated form, prepared in a small volume, is attractive for the urgent first dose. [[K7 s. 2301]] The costs and formulary decisions below come from the 2018 example of a US centre cited in the book. [[K7 s. 2302]]</p>
<div class="kl26-kartlar"><article class="card"><h4>Revonto</h4><p>One vial contains 20 mg of dantrolene and 3,000 mg of mannitol and is reconstituted with 60 mL of sterile water. [[K7 s. 2302]] The pH of the solution is about 9.5 and the shelf life is 3 years. [[K7 s. 2302]] In the example the vial costs 62 US dollars, and the preparation remains on the formulary for subsequent doses. [[K7 s. 2302]]</p></article>
<article class="card"><h4>Ryanodex</h4><p>One vial contains 250 mg of dantrolene and 125 mg of mannitol and is reconstituted with 5 mL of sterile water. [[K7 s. 2302]] The pH of the solution is about 10.3 and the shelf life is 2 years. [[K7 s. 2302]] In the example the vial costs 2,581 US dollars, and its use is restricted to the first dose. [[K7 s. 2302]]</p></article></div>
<h3>Treatment guided by clinical findings after the first dose</h3>
<ul><li><b>Acidosis.</b> After dantrolene, acid–base balance rapidly returns to normal in most patients and no additional drug is needed. [[K7 s. 2302]] If metabolic acidosis persists, intravenous sodium bicarbonate is given, bearing in mind that this will worsen hypercarbia. [[K7 s. 2302]]</li>
<li><b>Hyperkalaemia.</b> For severe hyperkalaemia in an adult, 25–50 g of intravenous dextrose and 10–20 units of intravenous soluble insulin are given. [[K7 s. 2301]] Diuresis is also ensured; the book attributes no useful role to intravenous calcium salts in MH treatment. [[K7 s. 2302]]</li>
<li><b>Rhythm and circulation.</b> If arrhythmia persists despite correction of hyperkalaemia and acidosis, an antiarrhythmic is used. [[K7 s. 2301]] A vasopressor and inotrope are given when needed; calcium channel blockers are not used with dantrolene because they may promote hyperkalaemia. [[K7 s. 2303]]</li>
<li><b>Myoglobinuria.</b> Furosemide can be used for diuresis to prevent acute kidney failure. [[K7 s. 2303]] Because the conventional 20 mg vial already contains 3 g of mannitol, furosemide or bumetanide is preferred to additional mannitol. [[K7 s. 2303]]</li>
<li><b>Fever.</b> If fever is present, surface cooling is started at once with ice packs over the large arteries, cold-air convection and a cooling blanket. [[K7 s. 2303]] Cold intravenous fluid can be given, and the stomach and surgically opened body cavities are lavaged with iced saline. [[K7 s. 2300]][[K7 s. 2303]] If other measures fail, hypothermic cardiopulmonary bypass may be appropriate. [[K7 s. 2303]]</li></ul>
<h3>Maintenance and drug safety</h3>
<p>The effective half-life of dantrolene is about 6 hours. [[K7 s. 2301]] Because recurrence can occur within 24 hours of the first episode, intravenous dantrolene 1 mg/kg every 6 hours for 24–48 hours is recommended once symptoms are under control. [[K7 s. 2302]]</p>
<p>The most serious complication of acute administration is generalised muscle weakness; respiratory failure or aspiration pneumonia may develop. [[K7 s. 2302]] Because it can cause phlebitis, a central venous line is used if available. [[K7 s. 2302]] In spastic disorders chronic use is associated with hepatic dysfunction; dantrolene is also used to lower temperature in thyroid storm and neuroleptic malignant syndrome. [[K7 s. 2302]]</p></section>

<section class="wrap blk ders-sec" id="kl26-tani"><h2>Case card · The jaw will not open at induction</h2>
<p class="intro">Any patient who develops masseter rigidity at induction may be susceptible to MH. [[K7 s. 2300]] Trismus is contraction of the jaw muscles so strong that it prevents the mouth from opening fully. [[K7 s. 2303]]</p>
${kl26Sekil('trismus','What to do if masseter spasm occurs','After reviewing the muscle relaxant dose and waiting time, assess accompanying MH findings. [[K7 s. 2298]][[K7 s. 2303]]')}
<div class="card"><h3>Decision point</h3><p>In a child, the jaw cannot be opened after halothane and suxamethonium, and no other MH finding is detected. [[K7 s. 2303]] First distinguish true spasm from failure of the jaw to relax because of an inadequate dose or insufficient waiting after the drug. [[K7 s. 2303]] Myotonia can also cause spasm; history, neurological examination and electromyography help to distinguish it. [[K7 s. 2303]]</p>
<p>In older paediatric series, masseter rigidity occurred in at least 1% after this drug combination, and only a small proportion of these developed MH. [[K7 s. 2303]] Because this combination is rarely used today, the picture is mainly of historical interest. [[K7 s. 2303]] If the spasm is isolated, most anaesthetists proceed with surgery using non-triggering agents; a high CK afterwards may point to an underlying myopathy. [[K7 s. 2303]]</p></div>
<h3>Confirming susceptibility after surgery</h3>
<ul><li><b>Clinical history.</b> A patient who survives an unequivocal MH episode is considered susceptible; if the diagnosis is doubtful, testing is needed. [[K7 s. 2304]] In 50–70% of those at risk, baseline CK may be chronically raised, which alone is not diagnostic. [[K7 s. 2304]]</li>
<li><b>Contracture test.</b> A fresh biopsy sample from living skeletal muscle is placed in a bath containing caffeine, halothane or both. [[K7 s. 2304]] The false-positive rate may be 10–20%, the false-negative rate is close to zero, and few centres in the world perform the test. [[K7 s. 2304]]</li>
<li><b>Genetic evaluation.</b> Genetic testing of the patient and first-degree relatives is an easier and more widely used approach. [[K7 s. 2304]] European and North American registry systems help in identifying and treating patients with suspected MH and support standardisation of diagnosis and testing. [[K7 s. 2304]] MHAUS updates information on genetic testing and diagnosis; the association's general telephone number is 1-800-986-4287. [[K7 s. 2304]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl26-ayrim"><h2>Differential diagnosis of hypercarbia, fever and rigidity</h2>
<p class="intro">In MH, metabolic acidosis and venous desaturation are generally more marked than in other perioperative conditions with similar features. [[K7 s. 2304]]</p>
${kl26Sekil('ayrim','From the same finding to the distinguishing clue','The context of the CO₂ rise, the direction of change in potassium and the drug history help to tell the possibilities apart. [[K7 s. 2304–2306]]')}
<ul><li><b>Laparoscopy.</b> The condition most often confused with MH is hypercarbia due to the CO₂ used for insufflation; an unexpected rise in end-tidal CO₂ may be accompanied by tachycardia. [[K7 s. 2304]]</li>
<li><b>Thyroid storm.</b> In unrecognised or inadequately controlled hyperthyroidism, anaesthesia and surgery can trigger a storm, and the picture usually develops after surgery. [[K7 s. 2304]] Tachycardia, especially atrial fibrillation, fever often ≥40 °C, hypotension and sometimes congestive heart failure are seen, and hypokalaemia is very common. [[K7 s. 2304]]</li>
<li><b>Phaeochromocytoma.</b> A dramatic rise in heart rate and blood pressure may be accompanied by arrhythmia or ischaemia; typically CO₂ production, end-tidal CO₂ and temperature do not rise. [[K7 s. 2304]] Rarely, while catecholamines accelerate metabolism, vasoconstriction reduces heat dissipation and temperature may exceed 38 °C. [[K7 s. 2304]]</li>
<li><b>Sepsis and transfusion.</b> Fever, tachypnoea, tachycardia and metabolic acidosis are also seen in sepsis, and diagnosis may be difficult when there is no obvious focus of infection. [[K7 s. 2304–2305]] Transfusion reaction is also in the differential diagnosis of intraoperative or early postoperative hyperthermia. [[K7 s. 2305]]</li>
<li><b>Serotonin syndrome.</b> Drug combinations that can markedly increase serotonergic activity in the brain can cause hyperthermia, confusion, shivering, sweating, hyperreflexia and myoclonus. [[K7 s. 2305]] A monoamine oxidase inhibitor used with pethidine or with a selective serotonin reuptake inhibitor is an example. [[K7 s. 2305]]</li>
<li><b>Other substances.</b> MDMA (ecstasy), cocaine, amphetamines, phencyclidine (PCP) and lysergic acid diethylamide (LSD) can cause hyperthermia. [[K7 s. 2305]]</li>
<li><b>External heat and central damage.</b> Especially in children, a ventilator humidifier, warming blanket, lamp or high room temperature can cause overheating. [[K7 s. 2305]] Damage to the brainstem, hypothalamus or adjacent regions may also be associated with marked hyperthermia. [[K7 s. 2305]]</li></ul>
<h3>How do you distinguish neuroleptic malignant syndrome?</h3>
<p>In neuroleptic malignant syndrome (NMS), hyperthermia and rigidity are accompanied by extrapyramidal movements (dyskinesia), altered consciousness and autonomic instability. [[K7 s. 2306]] It can develop during the use of antidopaminergic drugs such as phenothiazines, butyrophenones, thioxanthenes or metoclopramide. [[K7 s. 2306]] More rarely it follows withdrawal of levodopa or amantadine in a patient with Parkinson's disease. [[K7 s. 2306]]</p>
<p>In NMS the basic problem is an imbalance in central dopaminergic transmission, whereas in MH it is calcium release in peripheral muscle. [[K7 s. 2306]] Non-depolarising muscle relaxants resolve NMS rigidity but do not resolve MH rigidity. [[K7 s. 2306]] NMS does not appear to be inherited, develops over hours to weeks, and in most cases appears within two weeks of a dose change. [[K7 s. 2306]]</p>
<ul><li><b>Clinical course.</b> Fever is generally mild and appears proportional to the degree of rigidity. [[K7 s. 2306]] Tachycardia, labile blood pressure, sweating, increased secretions and urinary incontinence reflect autonomic dysfunction. [[K7 s. 2306]]</li>
<li><b>Complications.</b> Rigidity can cause dyspnoea and respiratory distress and, together with increased secretions, promotes aspiration pneumonia. [[K7 s. 2306]] CK is typically raised, and myoglobinaemia, myoglobinuria and acute kidney failure may accompany rhabdomyolysis. [[K7 s. 2306]]</li>
<li><b>Treatment.</b> Mild cases resolve quickly when the responsible drug is stopped or antiparkinsonian therapy is restarted. [[K7 s. 2306]] In severe cases oxygen is given, and the trachea is intubated if there is respiratory distress or altered consciousness. [[K7 s. 2306]]</li>
<li><b>Rigidity.</b> Depending on severity and speed of development, muscle paralysis, dantrolene or a dopaminergic drug (amantadine, bromocriptine, levodopa) may be used; temperature generally falls once muscle stiffness resolves. [[K7 s. 2306]]</li></ul>
<p>Although NMS is a separate syndrome, some clinicians avoid suxamethonium and volatile anaesthetics in these patients, in the belief that it may predispose to MH. [[K7 s. 2306]] In a patient susceptible to MH, however, phenothiazines can be used safely. [[K7 s. 2306]]</p></section>

<section class="wrap blk ders-sec" id="kl26-hazirlik"><h2>Anaesthetic plan in the susceptible patient and discharge</h2>
<p class="intro">Giving prophylactic intravenous dantrolene to a susceptible patient receiving trigger-free anaesthesia is not appropriate, but adequate dantrolene must be available wherever general anaesthesia is given. [[K7 s. 2307]]</p>
${kl26Sekil('hazirlik','Machine preparation for trigger-free anaesthesia and dantrolene stock','To reduce volatile agent residue, the vaporiser, fresh gas pathway, absorbent and breathing circuit are addressed together. [[K7 s. 2307]]','Schematic equipment illustration; preparation criteria are taken from the K7 text [[K7 s. 2307]].')}
<ul><li><b>Choice of drugs.</b> Propofol, etomidate, benzodiazepines, ketamine, thiopental and methohexital can be used. [[K7 s. 2307]] Opioids, droperidol, nitrous oxide, non-depolarising muscle relaxants and all local anaesthetics are also considered safe. [[K7 s. 2307]]</li>
<li><b>Decontaminating the machine.</b> According to the consensus reported in the book, vaporisers are removed or secured in the off position, and the machine is flushed with air or oxygen at 10 L/min for at least 5 minutes. [[K7 s. 2307]] This is expected to bring the volatile agent concentration below one part per million. [[K7 s. 2307]]</li>
<li><b>Circuit and manufacturer's instructions.</b> The CO₂ absorbent and the hoses of the circle system or other circuit used are changed. [[K7 s. 2307]] Because the designs of modern machines and the required preparation differ, the manufacturer's recommendations specific to the model in use should be consulted. [[K7 s. 2307]]</li>
<li><b>Discharge.</b> A susceptible patient who has had an uneventful procedure under trigger-free anaesthesia can be discharged from the recovery or day-surgery unit once standard criteria are met. [[K7 s. 2307]] The book notes that no susceptible patient has been reported to develop MH after such a procedure. [[K7 s. 2307]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl26-p1"><h2>Part I · Multiple true–false</h2>
<p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl26-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl26-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl26-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl26-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>At induction you notice masseter rigidity. [[K7 s. 2303]] Although you have not changed ventilation, end-tidal CO₂ doubles and tachycardia develops. [[K7 s. 2298–2299]] How does this change affect your decision, and what tasks do you assign to the team?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>If the jaw does not relax, I question the dose and the waiting time, but once unexplained hypercarbia and tachycardia are added, I do not regard the picture as isolated trismus. [[K7 s. 2298–2299]][[K7 s. 2303]]</li>
<li>Considering MH, I stop the volatile agent and suxamethonium, inform the surgeon, call for help and begin hyperventilation with 100% oxygen. [[K7 s. 2300–2301]]</li>
<li>I give dantrolene 2.5 mg/kg intravenously immediately and repeat it every 5 minutes until the episode ends; in the book the total upper limit is 10 mg/kg. [[K7 s. 2301]]</li>
<li>I monitor core temperature, capnography, blood gases and potassium, and treat fever, persistent acidosis and hyperkalaemia. [[K7 s. 2300–2303]] I follow CK, myoglobin, urine volume and colour, and coagulation. [[K7 s. 2301]]</li>
<li>Once symptoms are under control, to prevent recurrence I continue intravenous dantrolene 1 mg/kg every 6 hours for 24–48 hours. [[K7 s. 2302]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw the sequence from stopping the trigger through oxygen and dantrolene administration, the treatment pathways for fever and hyperkalaemia, and the transition to monitoring for recurrence. [[K7 s. 2300–2303]]</div>
<h3>Follow-up questions</h3><ul><li>How would you continue the anaesthetic if there were only masseter spasm?</li><li>How much sterile water do you use to reconstitute the two dantrolene forms?</li><li>How does an uneventful previous anaesthetic affect your suspicion?</li><li>How would you assess the patient and the family after a suspected episode?</li></ul></section>
<section class="wrap blk ders-sec" id="kl26-ozet"><h2>Summary</h2><ul class="ozet"><li>Redistribution of heat explains the rapid fall in the first hour, and pre-warming reduces this fall. [[K7 s. 2293–2295]]</li><li>A rapid rise in end-tidal CO₂ with constant ventilation is an early clue to MH; generalised rigidity is not present in every patient. [[K7 s. 2298–2299]]</li><li>Stopping the triggers, hyperventilating with oxygen and giving intravenous dantrolene immediately are the basis of the first response. [[K7 s. 2300–2301]]</li><li>Once the episode is controlled, dantrolene is continued for 24–48 hours to prevent recurrence, while a susceptible patient whose trigger-free anaesthetic was uneventful is discharged by standard criteria. [[K7 s. 2302]][[K7 s. 2307]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="26"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/25c">← Transfusion complications, massive transfusion, blood conservation and sickle cell disease</a><a href="#/dersler/klinik/27a">Next: Medicolegal aspects, ASA closed claims analysis and unintended anaesthetic outcomes →</a></nav></section>`
};
