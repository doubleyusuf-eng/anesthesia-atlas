VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['fark', 'Differences from adult CPB'],
    ['yontem', 'Hypothermia and dilution'],
    ['prime', 'Priming solution'],
    ['hct', 'Haematocrit calculation'],
    ['gaz', 'α-stat and pH-stat'],
    ['kanul', 'Cannulation'],
    ['baslatma', 'Going on bypass'],
    ['dhsa', 'DHCA and cerebral perfusion'],
    ['glukoz', 'Glucose'],
    ['organ', 'Kidney and lung'],
    ['stres', 'Stress response and anaesthesia'],
    ['ayrilma', 'Weaning from bypass'],
    ['uf', 'Ultrafiltration'],
    ['muf', 'MUF'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/37c'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 37 · Lesson 37c · Miller supplement',
    baslik: 'Paediatric CPB: prime/haematocrit calculation, α-stat vs pH-stat, DHCA, organ protection and modified ultrafiltration (MUF)',
    lede: `Cardiopulmonary bypass (CPB) exposes neonates to extremes rarely encountered in adults: 18 °C, a perfusion pressure of 20–30 mm Hg, dilution up to 3–5 times the circulating blood volume, even total circulatory arrest. This lesson explains how the dilution is calculated, how the brain is protected and how excess water is removed. ${K8(918)} ${K8('925–926')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37c-fark">
  <h2>Paediatric CPB is not a small version of adult CPB</h2>
  <p class="intro">The circuit works on the same principle (<a href="#/dersler/klinik/04a">CPB circuit, 04a</a>), but in children, temperature, dilution, pressure and flow can differ markedly from physiological values. ${K8(918)}</p>
  ${sekil('sinir', 'What ranges are used for bypass in adults and children?', `The prime/blood volume ratio in Table 78.8 and the total dilution in the text are different quantities. For pressure, the text gives the lower values and the table the wider range. ${K8(918)}`)}
  ${tablo(['Parameter', 'Adult', 'Child'], [
    ['Hypothermic temperature', '25–30 °C, rarely lower', `Usually 15–20 °C ${K8(918)}`],
    ['Total circulatory arrest', 'Rarely', `Commonly used ${K8(918)}`],
    ['Prime volume / blood volume', '25–33%', `150–300%; blood and albumin are added ${K8(918)}`],
    ['Perfusion pressure', '50–80 mm Hg', `20–50 mm Hg ${K8(918)}`],
    ['Pump flow', '50–65 mL/kg/min', `From 0 (arrest) up to 200 mL/kg/min ${K8(918)}`],
    ['Effect of the α-stat / pH-stat choice', 'Minimal during moderate hypothermia', `Marked in deep hypothermia ${K8(918)}`],
    ['Measured PaCO<sub>2</sub>', '30–45 mm Hg', `20–80 mm Hg ${K8(918)}`],
    ['Hypoglycaemia', 'Rare; significant liver damage is required', `Common; liver glycogen is low ${K8(918)}`],
    ['Hyperglycaemia', 'Frequent; easily controlled with insulin', `Less frequent; rebound hypoglycaemia may occur after insulin ${K8(918)}`]
  ])}
  <p>The addition of glucose, the position of the cannula, aortopulmonary collaterals and the patient's age also affect organ function. In adults the cannulae distort the atrium and aorta less, and their positions are more predictable. ${K8(918)}</p>
  <div class="card">
    <h3>Modifiable factors in central nervous system injury</h3>
    <ul>
      <li>Air or particulate embolism ${K8(919)}</li>
      <li>Speed and depth of central cooling; deep hypothermic circulatory arrest (DHCA) ${K8(919)}</li>
      <li>Reperfusion injury and inflammation ${K8(919)}</li>
      <li>Rate of rewarming, hyperthermia ${K8(919)}</li>
      <li>Hyperglycaemia and hyperoxia ${K8(919)}</li>
      <li>pH and haematocrit management during CPB ${K8(919)}</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl37c-yontem">
  <h2>Hypothermia protects organs but increases blood viscosity</h2>
  <p class="intro">The viscosity of cooled blood rises. Haemodilution offsets this increase but reduces oxygen-carrying capacity. ${K8(919)}</p>
  ${sekil('kapiller', 'Change the temperature and haematocrit: what happens in the capillaries?', `Flow speed and cluster size are schematic; the source gives no figures. ${K8(919)}`)}
  ${tablo(['Method', 'For whom?', 'What does it provide, and at what cost?'], [
    ['Moderate hypothermia, 25–32 °C', `The main method in older children and adolescents; simple repairs such as ASD and uncomplicated VSD ${K8(919)}`, `Bicaval cannulation reduces the blood returning to the right atrium and improves intracardiac visibility. It is technically difficult in neonates and infants and may cause brief haemodynamic instability. ${K8(919)}`],
    ['Deep hypothermia, 18 °C', `Neonates and infants requiring complex repair; some older children with severe arch disease ${K8(919)}`, `Pump flow can be reduced to 50 mL/kg/min; the field is almost bloodless. ${K8(919)}`],
    ['DHCA', `Complete cessation of circulation in deep hypothermia ${K8(919)}`, `The atrial or aortic cannula can be removed; repair is more precise in a bloodless, cannula-free field. The brain is the organ at greatest risk. ${K8(919)}`]
  ])}
  <p>The choice is determined by the surgical conditions, the patient's size, the type of operation and the expected physiological effect. Regional perfusion techniques may be an alternative to deep hypothermic CPB, but more studies are needed. ${K8(919)}</p>
  <h3>The two faces of haemodilution</h3>
  <ul>
    <li><b>Benefit:</b> It reduces homologous blood use and viscosity, and improves the microcirculation. When hypothermia and non-pulsatile flow are combined, small vessels may become obstructed and many tissues may remain hypoperfused. ${K8(919)}</li>
    <li><b>Harm:</b> It lowers perfusion pressure. By increasing cerebral blood flow (CBF) it may increase the microembolic load reaching the brain. It reduces O<sub>2</sub>-carrying capacity. ${K8(919)}</li>
    <li>The correct degree of dilution for a given level of hypothermia is not well defined. ${K8(919)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37c-prime">
  <h2>The prime volume may exceed the infant's blood volume</h2>
  <p class="intro">In neonates and infants the prime may exceed 200% of blood volume. In low-volume circuits with a small oxygenator and thin tubing, however, it does not exceed the blood volume of a small neonate. ${K8(918)}</p>
  ${sekil('devre', 'Where is volume stored in a low-volume paediatric circuit?')}
  <p>The main components are crystalloid, colloid and, if needed, banked blood for a haematocrit appropriate to the temperature. Adding a large volume of banked blood raises electrolyte, glucose and lactate concentrations. If little is added, these concentrations may remain quite low. Calcium is usually very low and may contribute to the heart slowing rapidly as bypass starts. ${K8(919)}</p>
  ${tablo(['Component', 'Why is it added?', 'Caution'], [
    ['Red cells', `To keep the haematocrit after dilution at no less than 20–25%, and usually higher in a cyanotic patient ${K8(919)}`, `Every blood product markedly increases the glucose concentration in the prime. If cerebral ischaemia occurs, hyperglycaemia may increase the risk of injury. ${K8(919)}`],
    ['Fresh frozen plasma', `To correct procoagulant levels ${K8(919)}`, `Whole blood can replace red cells and plasma. In a low-volume circuit the perfusionist and the anaesthetist share a single unit, and the number of donors falls. ${K8(919)}`],
    ['Albumin', `In experimental studies, low plasma protein levels impair lymphatic flow and increase capillary leak. ${K8(919)}`, `In adults it has not changed outcome; one study suggests that a normal colloid osmotic pressure may improve survival in infants. ${K8(919)}`],
    ['Mannitol', `To induce osmotic diuresis and scavenge free O<sub>2</sub> radicals ${K8(919)}`, '–'],
    ['Buffer', `Sodium bicarbonate or THAM ${K8(919)}`, '–'],
    ['Steroid', `To stabilise the membrane, reduce inflammation and low output, and improve fluid balance (theoretical) ${K8(919)}`, `It raises glucose and may suppress immunity. In neonates undergoing the Norwood procedure, retrospective data show an association with reduced survival; its use is debated. ${K8(919)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37c-hct">
  <h2>Calculate the mixed haematocrit and the red cells to add</h2>
  <p class="intro">With a bloodless prime the patient's red cell volume does not change; the volume in which the cells are distributed increases. Both formulae follow from this single idea. ${K8(920)}</p>
  ${sekil('hct', 'Enter your patient\'s values', `The slider limits and inputs are examples. In the calculation the total prime is fixed. Enter the haematocrit in the formula as a fraction (30% = 0.30). ${K8(920)}`)}
  <div class="cols">
    <div class="card">
      <h3>1. Haematocrit with a bloodless prime</h3>
      <p><b>Hct<sub>CPB</sub> = (BV<sub>pt</sub> × Hct<sub>pt</sub>) / (BV<sub>pt</sub> + TPV)</b> ${K8(920)}</p>
      <p>BV<sub>pt</sub> is the patient's blood volume (kg × estimated mL/kg), TPV is the total prime volume and Hct<sub>pt</sub> is the starting haematocrit. This formula is useful in older children and adolescents. ${K8(920)}</p>
    </div>
    <div class="card">
      <h3>2. Red cells to add for the target</h3>
      <p><b>Red cells (mL) = (BV<sub>pt</sub> + TPV) × Hct<sub>desired</sub> − BV<sub>pt</sub> × Hct<sub>pt</sub></b> ${K8(920)}</p>
      <p>In neonates and infants, if the 25–30% target cannot be reached with a bloodless prime, banked blood must be added to the prime. ${K8(920)}</p>
    </div>
  </div>
  <p><b>Worked example.</b> An infant with a blood volume of 320 mL and a haematocrit of 40%, with a 320 mL bloodless prime: 128 / 640 = 20%. If the target is 30%, 640 × 0.30 − 128 = 64 mL of red cells are required. ${K8(920)}</p>
  <div class="note plain"><b>Atlas note.</b> The formula in the book gives the volume of pure red cells. ${K8(920)} For the volume of the suspension, divide the result by the haematocrit of the unit (as a fraction) and count this volume within the total prime.</div>
  <h3>Why is the target 25–30% and not 20%?</h3>
  <p>Jonas and colleagues randomised infants younger than 9 months to a haematocrit of 20% or 30%. In the lower haematocrit group: ${K8(920)}</p>
  <ul>
    <li><b>Early:</b> the cardiac index was lower, the lactate 1 hour after CPB was higher, and the rise in total body water on the first day was greater. ${K8(920)}</li>
    <li><b>At one year:</b> mental development was similar, but the psychomotor development score was significantly lower; scores 2 standard deviations below the mean were seen. ${K8(920)}</li>
  </ul>
  <p>In an animal model, O<sub>2</sub> delivery was inadequate when haematocrit fell below 10%; cerebral recovery after DHCA was good above 30%. In deep hypothermia, particularly for rewarming after arrest, a value close to 30% is preferred. According to the book, most centres maintain about 25–30% on CPB, because cerebral autoregulation is impaired in deep hypothermia and after DHCA. ${K8('919–920')}</p>
  ${tablo(['After CPB', 'Haematocrit'], [
    ['Neonate, residual hypoxaemia, moderate–severe myocardial dysfunction', `40% or above is beneficial ${K8(920)}`],
    ['Physiological correction and very good myocardial function', `25–30% can be tolerated ${K8(920)}`],
    ['Mild–moderate myocardial dysfunction', `Choose a value between these two levels with caution ${K8(920)}`]
  ])}
  <p>The optimal value after CPB is not known with certainty. The decision is made according to the post-repair anatomy and function. In a patient with physiological correction, moderate ventricular function and stable haemodynamics, weigh the risks of transfusion carefully in the early period. ${K8(920)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-gaz">
  <h2>α-stat or pH-stat? In infants, the key issue is brain cooling</h2>
  <p class="intro">The acid–base principle of the two methods is in <a href="#/dersler/klinik/04c">04c</a>. The core of the paediatric debate is whether the rise in CBF from added CO<sub>2</sub> is a benefit or a risk. ${K8(920)}</p>
  ${sekil('gaz', 'Add CO₂ to the oxygenator and watch the cerebral vessels', `Vessel diameter and the number of emboli are schematic. The source does not compare cooling rates. ${K8(920)}`)}
  <ul>
    <li><b>The rationale for pH-stat.</b> CO<sub>2</sub> is added to the gas mixture during cooling; CBF rises, and cerebral tissue oxygenation and outcome may improve. ${K8(920)}</li>
    <li><b>Microemboli.</b> In adults they are seen as the main risk of brain injury. Because infants have no atherosclerosis, this risk is thought to be lower. ${K8(920)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The Turkish text calls pH-stat “optimal” in adults, in whom the risk of microemboli is prominent. ${K8(920)} In moderate hypothermia, α-stat is generally preferred in adults.</div>
  <p><b>The Boston Children's Hospital study.</b> Infants younger than 9 months undergoing biventricular repair with deep hypothermic CPB were randomised to the two methods. ${K8(920)}</p>
  <ul>
    <li><b>Short term:</b> with pH-stat postoperative morbidity was lower and the first electroencephalographic activity returned earlier. In transposition of the great arteries, the duration of intubation and intensive care was shorter. ${K8(920)}</li>
    <li><b>At 2 and 4 years:</b> neither method was clearly associated with improved or impaired neurodevelopmental outcome. ${K8(920)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37c-kanul">
  <h2>Cannula position affects organ perfusion</h2>
  <p class="intro">In the neonate the arterial pressure during CPB is 20–40 mm Hg. A large, rigid cannula easily injures or obstructs the pliable vein; perfusion pressure falls rapidly. ${K8(920)}</p>
  ${sekil('kanul', 'Cannula positions and warning signs')}
  ${tablo(['Problem', 'Consequence', 'What do you look for?'], [
    ['Inferior vena cava (IVC) obstruction', `Splanchnic venous return is obstructed: ascites; low perfusion of the mesentery, kidneys and liver ${K8(920)}`, `In infants with unexplained ascites, expect renal, hepatic and gastrointestinal dysfunction. ${K8(920)}`],
    ['Superior vena cava (SVC) obstruction', `Cerebral oedema; regional or global reduction in CBF; inadequate cooling of the brain ${K8(920)}`, `Measure SVC pressure via the internal jugular catheter and examine the head for oedema. ${K8('920–921')}`],
    ['Aortic cannula slipping into the innominate artery', `Blood goes selectively to the right side of the brain. ${K8(921)}`, `A large difference between right and left hemisphere flow ${K8(921)}`],
    ['Direction of the aortic cannula tip', `Blood is directed down the aorta or is stolen from the cerebral circulation by the Venturi effect. ${K8(921)}`, `The same hemispheric difference ${K8(921)}`],
    ['Large patent ductus arteriosus (PDA) or aortopulmonary collateral', `Blood is shunted from the systemic to the pulmonary circulation; CBF and cooling of the brain are reduced. ${K8(921)}`, `The ductus is controlled immediately before or after starting bypass. Where possible, collaterals are embolised beforehand in the catheterisation laboratory. ${K8(921)}`]
  ])}
  <p>Monitor venous return together with the perfusionist. An excessive difference between upper and lower limb temperature suggests a venous cannula problem. The risk is particularly high with a persistent left SVC and with interrupted IVC with azygos continuation. ${K8(921)}</p>
  <p>In aortic atresia or interrupted aortic arch the arrangement changes. The main pulmonary artery can be cannulated and its branches temporarily occluded so that systemic perfusion is provided through the PDA; sometimes the ascending aorta and the main pulmonary artery are cannulated together. ${K8(921)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-baslatma">
  <h2>In the neonate, arterial pump first, then the venous clamp</h2>
  <p class="intro">The venous line is not opened before aortic flow is established. This prevents possible blood loss in aortic dissection or malposition of the cannula. ${K8(921)}</p>
  ${sekil('basla', 'Follow the steps for initiating bypass', `Filling levels are schematic. ${K8(921)}`)}
  <ol>
    <li>The arterial pump is started slowly and forward flow is confirmed. ${K8(921)}</li>
    <li>The venous clamp is opened; blood flows from the right atrium to the oxygenator. If drainage exceeds aortic flow, intravascular volume falls suddenly. ${K8(921)}</li>
    <li>Once the cannula position is confirmed, flow is increased. When the 18–22 °C prime reaches the myocardium the heart slows at once and soon stops; in an infant close to normothermia, full flow is reached quickly. ${K8(921)}</li>
    <li>The circuit connections, myocardial perfusion and decompression of the heart are checked. ${K8(921)}</li>
  </ol>
  <div class="cols">
    <div class="card">
      <h3>When do you reduce the flow?</h3>
      <p>If venous return falls, or if arterial line pressure or mean arterial pressure (MAP) rises. High line pressure suggests malposition or kinking of the arterial cannula; inadequate return suggests malposition or kinking of the venous cannula. ${K8(921)}</p>
      <p>The drainage rate is determined by the height difference between patient and oxygenator and by cannula and line diameter; sometimes drainage is assisted by vacuum. ${K8(921)}</p>
    </div>
    <div class="card">
      <h3>If the ventricle distends</h3>
      <p>The infant heart, with low compliance, tolerates excess preload poorly. Reduce the pump flow and reposition the venous cannula; if needed, a small vent or a cardiotomy suction catheter is placed in a suitable chamber. ${K8(921)}</p>
      <p>Giving cold fluid from the pump before bypass, when the team is not ready, may cause bradycardia and contractile dysfunction. ${K8(921)}</p>
    </div>
  </div>
  <p>Because coronary artery disease is rare, the myocardium cools evenly unless the cannula compromises coronary flow. ${K8(921)} Pump flow recommendations for children are based on body mass and signs of effective perfusion: arterial blood gas, acid–base balance and whole-body O<sub>2</sub> consumption. Because metabolism falls in hypothermia, flow may also be reduced. ${K8(921)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-dhsa">
  <h2>DHCA: a bloodless field, an uncertain safe duration</h2>
  <p class="intro">The basis of DHCA is that cold slows metabolism. Each 10 °C fall reduces whole-body and brain O<sub>2</sub> consumption by a factor of 2–2.5; the Arrhenius equation describes the relationship of reaction rate to temperature. ${K8(921)}</p>
  ${sekil('cyt', 'The brain before and after DHCA: CMRO₂ and cytochrome aa₃', `CMRO₂ is the rate of cerebral O₂ consumption. Mean values were estimated from Figure 78.9. Error bars are not shown. The measurement times are not defined. ${K8(922)}`)}
  <p>In complex congenital defects the technique provides a bloodless and cannula-free field and usually shortens total CPB time. Deep hypothermic <em>low flow</em>, on the other hand, protects in three ways: metabolism falls, flow is directed to vital organs, and tissue O<sub>2</sub> extraction rises. ${K8(921)}</p>
  <h3>What happens in the brain?</h3>
  <ul>
    <li>Lactate and pyruvate production indicate the risk of ischaemia–reperfusion in all organs; the brain is the most sensitive organ. ${K8(922)}</li>
    <li>The electroencephalogram and the brainstem and cortical evoked potentials change. Evoked potential abnormalities appear to be related to duration. ${K8(922)}</li>
    <li>In neonates and small infants, CBF and metabolism are depressed on reperfusion. Autoregulation is lost; cerebral perfusion depends on the pump and possibly on post-bypass haemodynamics. ${K8(922)}</li>
  </ul>
  <h3>Is there a safe duration?</h3>
  <p>No clear limit has been established. The neurological harm of very long uninterrupted DHCA is accepted. The association of short DHCA with an adverse outcome, however, is inconsistent. The effect is not linear with time; it varies with the patient and with preoperative and postoperative factors. ${K8(922)} In 549 patients who had Norwood stage 1 with DHCA, more than 45 minutes was a risk factor for 30-day mortality. ${K8(922)}</p>
  <h3>Regional cerebral perfusion</h3>
  <p>The aim is to avoid or shorten DHCA by continuously perfusing the brain during arch or intracardiac repair. This prolongs CPB, which in turn worsens early and late outcomes. Which is better is debated. ${K8(922)}</p>
  ${tablo(['Study', 'Perfusion', 'Consequence'], [
    ['Wypij, not randomised; stage 1 palliation, 29 infants', '30–40 mL/kg/min in 9 infants', `No difference in mental and psychomotor development at 1 year ${K8(922)}`],
    ['Randomised; single ventricle, 77 patients', '20 mL/kg/min, compared with DHCA', `Survival similar at discharge (88%) and at 1 year (75%). Scores tended to be lower in the perfusion group; the difference was not significant ${K8(922)}`]
  ])}
  <p>In the Norwood procedure, three-region perfusion supplies the coronaries from the proximal aorta, the splanchnic bed from the distal thoracic aorta and the brain from the innominate artery. ${K8(922)} The arch is repaired from distal to proximal on the beating heart at a higher temperature. The aim is to reduce coronary and splanchnic ischaemia and the effects of hypothermia. ${K8(922)} The technique is drawn in <a href="#/dersler/klinik/37a">37a</a>. Larger, longer-term studies are needed to confirm its theoretical benefit. ${K8(922)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-glukoz">
  <h2>Glucose: too much or too little can harm the ischaemic brain</h2>
  <p class="intro">Without O<sub>2</sub>, glucose metabolism consumes ATP before it generates any. This is why high glucose in ischaemia can deepen the energy deficit. ${K8(922)}</p>
  ${sekil('glukoz', 'What happens to glucose and lactate in the ischaemic neuron?', `The ATP level is schematic; “2 ATP” is from the source. ${K8(922)}`)}
  <div class="cols">
    <div class="card">
      <h3>Hyperglycaemia</h3>
      <ul>
        <li>In ischaemia ATP can be depleted rapidly, and accumulating lactate inhibits glycolysis and slows anaerobic ATP production. ${K8(922)}</li>
        <li>In children, very little evidence links hyperglycaemia during CPB or DHCA to poor neurological outcomes. ${K8(922)}</li>
        <li>In hypoplastic left heart syndrome (HLHS) it has been found to be associated with extensive cerebral necrosis and intraventricular haemorrhage after stage 1. Hypoxia, low blood pressure and thrombocytopenia are also associated; whether glucose is the cause or merely a marker is not known. ${K8('922–923')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Hypoglycaemia</h3>
      <ul>
        <li>Neonates have limited glycogen stores and a low capacity for gluconeogenesis. In critical coarctation, HLHS and critical aortic stenosis, liver perfusion is also low. A 20–30% dextrose infusion may be needed before CPB to maintain euglycaemia. ${K8(923)}</li>
        <li>An older child with low cardiac output on high-dose inotropes (cardiomyopathy, pre-transplant, critically ill postoperative patient) is also at high risk. ${K8(923)}</li>
        <li>In deep hypothermia even mild hypoglycaemia can alter autoregulation and increase cortical damage. ${K8(923)}</li>
      </ul>
    </div>
  </div>
  <p>In dogs, hypoglycaemia of 30 mg/dL induced with insulin did not change the electroencephalogram (EEG); when 10 minutes of hypocapnia was added, the EEG became flat. In this model, hypoglycaemia alone does not normally cause loss of EEG activity above 8 mg/dL. ${K8(923)}</p>
  <p>This has an important clinical implication. Hyperventilation used to lower pulmonary vascular resistance (PVR) when coming off CPB may worsen hypoglycaemic injury. Monitor glucose and maintain euglycaemia meticulously. ${K8(923)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-organ">
  <h2>Kidney and lung: excess water, leaky capillaries</h2>
  <p class="intro">Cardioplegia protects the heart, not the lung. Haemodilution lowers oncotic pressure, while inflammation makes the alveolocapillary membrane permeable. ${K8('923–924')}</p>
  ${sekil('akciger', 'Reveal injury to the alveolocapillary membrane layer by layer', `The amount of oedema is schematic. ${K8('923–924')}`)}
  ${tablo(['Organ', 'Cause', 'Finding'], [
    ['Kidney', 'Immature organ, pre-existing renal disease, low output after CPB, DHCA', `Reduced glomerular filtration rate (GFR) and acute tubular necrosis ${K8(923)}`],
    ['Lung', 'Endothelial damage, capillary leak, complement activation, leucocyte degranulation', `Low compliance and functional residual capacity, increased A–a gradient ${K8(923)}`],
    ['Central nervous system after DHCA', 'Loss of autoregulation, depressed metabolism and CBF, cellular acidosis, cerebral vasoparesis', `Seizures, developmental delay, choreoathetosis, learning difficulty, behavioural disorder ${K8(923)}`]
  ])}
  <h3>Kidney</h3>
  <ul>
    <li><b>Mechanism.</b> Hypothermia, non-pulsatile flow and low MAP raise angiotensin, renin, catecholamines and antidiuretic hormone; renal vessels constrict and renal blood flow falls. ${K8(923)}</li>
    <li><b>What predicts renal impairment?</b> In the book the strongest associations are reported with preoperative renal impairment and a marked fall in cardiac output after CPB. No association was found with low flow, low pressure or non-pulsatile perfusion. The causes of preoperative impairment are primary renal disease, low output and contrast agent. ${K8(923)}</li>
    <li><b>Frequency.</b> The incidence of acute kidney injury is 20–60% depending on the diagnostic criterion; the common outcome is oliguria and a rise in creatinine. ${K8(923)}</li>
    <li><b>Diuretic doses in the book.</b> For diuresis after CPB, furosemide 1–2 mg/kg or ethacrynic acid 1 mg/kg every 4–6 hours is reported. The route of administration is not stated. ${K8(923)}</li>
    <li><b>After DHCA.</b> Oliguria or anuria lasting 24 hours may resolve over the next 12–24 hours. In this situation the book states that a diuretic is effective only once spontaneous urine output resumes. ${K8(923)}</li>
    <li><b>Fluid load.</b> In neonates and small children, GFR, creatinine clearance and medullary concentrating capacity are low. Water accumulates in the lungs and heart and makes weaning from the ventilator difficult. Ultrafiltration during rewarming or after CPB reduces total body water and ventilation time. ${K8(923)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book also mentions using them together. ${K8(923)} According to US product information, these two drugs should not be used together because of the risk of ototoxicity, and oral ethacrynic acid is contraindicated in infants.</div>
  <h3>Lung</h3>
  <ul>
    <li><b>Two pathways.</b> Inflammatory pathway: leucocyte and complement activation. Mechanical pathway: surfactant loss, atelectasis, ventilation–perfusion mismatch, loss of volume. ${K8('923–924')}</li>
    <li><b>Result.</b> Static and dynamic compliance fall. Platelet accumulation and mediators impair the microcirculation and raise PVR. ${K8(924)}</li>
    <li><b>Most common causes.</b> Atelectasis and increased capillary leak. MUF is fairly effective in reducing lung water and pulmonary morbidity. ${K8(924)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37c-stres">
  <h2>The stress response peaks on rewarming</h2>
  <p class="intro">Depth of anaesthesia suppresses this response. The aim is to attenuate the response; it may not need to be abolished completely. ${K8(924)}</p>
  ${sekil('stres', 'Stress hormones and depth of anaesthesia throughout CPB', `The curve is schematic; the source states only that the peak is on rewarming and that depth suppresses it. ${K8(924)}`)}
  <div class="cols">
    <div class="card">
      <h3>Why does it rise?</h3>
      <p><b>Release:</b> contact with a non-endothelial surface, non-pulsatile flow, low pressure, haemodilution, hypothermia, light anaesthesia. ${K8(924)}</p>
      <p><b>Failure of clearance:</b> slowed renal and hepatic clearance, myocardial damage, exclusion of the lungs from the circulation. The lungs clear most of these hormones. ${K8(924)}</p>
      <p>Catecholamines, cortisol, growth hormone, prostaglandins, complement, glucose, insulin and endorphins are released. ${K8(924)}</p>
    </div>
    <div class="card">
      <h3>What does it do?</h3>
      <ul>
        <li>Myocardial damage: catecholamines ${K8(924)}</li>
        <li>Systemic and pulmonary hypertension: catecholamines, prostaglandins ${K8(924)}</li>
        <li>Pulmonary endothelial damage: complement, prostaglandins ${K8(924)}</li>
        <li>Pulmonary vascular reactivity: thromboxane ${K8(924)}</li>
      </ul>
    </div>
  </div>
  <p>The benefit of suppression has been shown with fentanyl in premature infants undergoing PDA ligation and with sufentanil in neonates with complex congenital heart disease (CHD). On the other hand, catecholamine release may be a vital adaptation at birth. How far the haemodynamics of an acutely ill neonate depend on it is not known. ${K8(924)}</p>
  <h3>Anaesthesia during CPB</h3>
  <ul>
    <li><b>Options:</b> continuous inhalational anaesthetic from a vaporiser attached to the oxygenator, dexmedetomidine infusion, titrated opioid, or an opioid ± benzodiazepine infusion. ${K8(924)}</li>
    <li><b>Opioid-based technique:</b> compared with halothane it reduces the stress hormone response, metabolic acidosis and lactate; it may be preferred in complex CHD. Very high doses of fentanyl or sufentanil require postoperative ventilation and are rarely used today. ${K8(924)}</li>
    <li><b>Inhalational anaesthetic:</b> halothane or isoflurane remaining at the end of CPB may make weaning difficult through transient myocardial depression. ${K8(924)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37c-ayrilma">
  <h2>Identify the cause of difficulty weaning from bypass</h2>
  <p class="intro">If separation is difficult, the diagnosis is made before leaving the operating theatre. Leaving with a significant residual defect reduces survival and increases morbidity. ${K8('924–925')}</p>
  ${sekil('hava', '“Snowy” septum in the short-axis view: intramyocardial air', `Schematic short axis; the findings are from Figure 78.10. ${K8(925)}`)}
  <div class="cols">
    <div class="card">
      <h3>Criteria for weaning</h3>
      <ul>
        <li>The heart is assessed directly, and the right or left atrial filling pressure is adequate. ${K8(924)}</li>
        <li>The patient is fully rewarmed, acid–base balance is normal, the heart rate is adequate and sinus rhythm is present. ${K8(924)}</li>
        <li>Venous drainage is stopped. The arterial cannula is left in place to give the remaining pump blood slowly. ${K8(924)}</li>
        <li>Function is monitored by direct observation, a transthoracic atrial or percutaneous internal jugular catheter, and echocardiography. A low saturation or a lost pulse on pulse oximetry suggests very low output and high systemic resistance. ${K8(924)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Three diagnoses to consider if weaning fails</h3>
      <ol>
        <li>A residual defect requiring repair ${K8(924)}</li>
        <li>Pulmonary arterial hypertension ${K8(924)}</li>
        <li>Right or left ventricular dysfunction ${K8(924)}</li>
      </ol>
      <p>Two tools are used, alone or together. During “intraoperative catheterisation”, pressure gradients are measured by catheter pullback or direct needle puncture. O<sub>2</sub> saturation measurements reveal shunts. Echo-Doppler images structure and function. In a structural defect, CPB is resumed. ${K8(924)}</p>
    </div>
  </div>
  <p>Echo also shows regional wall motion abnormality due to ischaemia or intramyocardial air, and the result of treatment. In the case in the source, phenylephrine raised systemic and coronary perfusion pressure; the air cleared and wall motion returned to normal. ${K8(925)} Pulmonary hypertensive crisis and ventricular support are in <a href="#/dersler/klinik/37d">37d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-uf">
  <h2>Ultrafiltration: removing water and small molecules</h2>
  <p class="intro">A semipermeable membrane removes plasma water and low-molecular-weight substances. The aim is to prevent organ dysfunction and improve oxygenation. ${K8(925)}</p>
  ${sekil('lif', 'Choose the method: what comes out of the filter, and what goes in to replace it?', `Volumes and concentrations are schematic. ${K8('925–926')}`)}
  <p>Dilution is useful in cooling, because temperature and haematocrit are the main determinants of viscosity. The perfusion mode, cardiotomy suction, the roller pump and the tensile forces of the circuit also have an effect. The viscoelastic change persists after CPB. Then the same water leaks into the tissue from vessels made permeable by inflammation; the heart, lung and brain are most affected. ${K8(925)}</p>
  <p>Besides the foreign surface, ischaemia, deep hypothermia, rewarming and surgical trauma also trigger inflammation. Complement toxins, vasoactive amines and cytokines such as tumour necrosis factor-α (TNF-α) increase vascular permeability. ${K8(925)}</p>
  <p>The three methods used during CPB share a goal: to remove excess fluid and mediators, to concentrate the blood and to bring electrolytes to a safe level. ${K8(926)}</p>
  ${tablo(['Method', 'When?', 'How, and what for?'], [
    ['Prime ultrafiltration', 'Before CPB, when red cells have been added to the prime', `It replaces the crystalloid with a blood prime, brings pH and electrolytes to a safe level and removes the mediators in the donor blood. ${K8(925)}`],
    ['Conventional (CUF)', 'At every stage of CPB', `The filter is connected to the venous line or the reservoir. It is often used to remove a volume of fluid equal to the volume of cardioplegia given. Excessive removal lowers the fluid level in the reservoir. ${K8(925)}`],
    ['Zero-balance', 'During CPB', `The fluid removed is replaced with crystalloid; net volume does not change. ${K8(925)}`],
    ['Dilutional', 'During CPB, when an electrolyte such as potassium rises', `Half of the ultrafiltrate withdrawn is replaced with normal saline, and the electrolyte is diluted. ${K8('925–926')}`],
    ['Modified (MUF)', 'After separation from CPB', `The patient's blood and the circuit blood are concentrated together. ${K8(926)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37c-muf">
  <h2>MUF: reversing dilution after bypass</h2>
  <p class="intro">In MUF, described by Naik and colleagues in 1991, blood is either taken from the aortic cannula and returned through the venous line (arteriovenous) or taken from the vein and returned to the atrium (venovenous). ${K8(926)}</p>
  ${sekil('muf', 'Follow the blood in the arteriovenous MUF circuit', `Changes in blood flow and haematocrit are schematic. The book gives blood flow as 10–30 mL/kg and does not state the time unit. ${K8(926)}`)}
  <ul>
    <li><b>Route.</b> The blood drawn back from the aortic cannula passes through the filter together with the blood remaining in the venous reservoir and oxygenator. ${K8(926)}</li>
    <li><b>Flow.</b> A roller pump drives the blood through the filter. With slow flow the volume shift is more gradual and, most likely, better tolerated. ${K8(926)}</li>
    <li><b>Volume.</b> To keep the atrial pressure constant, crystalloid is added to the reservoir as needed. ${K8(926)}</li>
    <li><b>Suction.</b> Suction is applied to the filtration port; the book mentions ultrafiltration rates of up to 100–150 mL/min. This value is not a patient-specific target. ${K8(926)}</li>
    <li><b>End-point.</b> Duration (15–20 minutes), target haematocrit (usually 40%), replacement of the circuit volume with crystalloid or haemodynamic intolerance of the procedure. ${K8(926)}</li>
  </ul>
  ${sekil('mufveri', 'How did MUF change blood pressure and brain metabolism?', `Values were estimated from Figures 78.11 and 78.12. Error bars are not shown. ${K8('926–927')}`)}
  ${tablo(['Organ', 'Finding', 'Limit'], [
    ['Heart', `In a small infant, prolonged CPB and clamp times depress the myocardium; after MUF systolic and diastolic function improve. Wall thickness decreases, end-diastolic length increases and end-diastolic pressure falls; one possible explanation is reduced myocardial oedema. ${K8(926)}`, `It is not clear that the early benefit lasts for 24 hours. ${K8(926)}`],
    ['Lung', `Compliance and oxygenation increase; airway resistance and pulmonary reactivity decrease. For this reason it is widely accepted in patients with single-ventricle physiology, where low PVR is vital. ${K8(926)}`, `Whether the benefit lasts longer than 6 hours is debated; in some studies the benefit at 24 hours is small. ${K8(926)}`],
    ['Brain', `In a piglet DHCA model, haematocrit and cerebral O<sub>2</sub> delivery and consumption improved. A rise in PCO<sub>2</sub>, MAP and haematocrit improves delivery. ${K8(926)}`, `If MUF flow is increased too much, diastolic run-off into the aortic cannula may steal blood from the brain. Do not raise the flow to shorten the duration. ${K8(926)}`],
    ['Blood', `Haematocrit rises, and blood use and postoperative bleeding fall. In an older child donor blood can be avoided altogether. ${K8(927)}`, '–']
  ])}
  <p>The ultrafiltrate contains C3a, C5a, interleukins 6 and 8, TNF, myocardial depressant factor and endothelin. Removal of endothelin-1 is very important in infants younger than 4–6 months with high pulmonary reactivity who are undergoing staged cavopulmonary reconstruction. MUF is the most effective method for removing TNF, which contributes to capillary leak. ${K8(927)}</p>
  <div class="card">
    <h3>The cost of MUF</h3>
    <ul>
      <li>A more complex circuit, an additional potential source of complications; air entering the arterial cannula ${K8(927)}</li>
      <li>Prolonged anticoagulation, hypovolaemia related to the volume withdrawn ${K8(927)}</li>
      <li>Hypothermia: the filtered blood does not pass through the heater/oxygenator ${K8(927)}</li>
      <li>Rise in the plasma level of drugs (e.g. fentanyl) ${K8(927)}</li>
      <li>Fall in thyroid hormone: in acute hypothyroidism contractility may fall, systemic vascular resistance may rise and cardiac function may deteriorate ${K8(927)}</li>
    </ul>
  </div>
  <p>No method has been shown to be clearly superior to the others. The best strategy appears to be to combine ultrafiltration during CPB with post-CPB MUF. ${K8('926–927')} Some centres have made the circuit smaller and abandoned MUF: they prefer prevention to reversing dilution. However, a very small circuit may limit increases in pump flow. ${K8(927)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on the dilution calculation, going on bypass, brain protection and ultrafiltration; assess each statement separately.</p>
  <div data-viz="mtf" data-q="kl37c-1"></div>
  <div data-viz="mtf" data-q="kl37c-2"></div>
  <div data-viz="mtf" data-q="kl37c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37c-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <p class="tag">Opening question · worked calculation scenario</p>
    <p>A neonate with transposition of the great arteries is to have an arterial switch operation with deep hypothermic CPB. The estimated blood volume is 270 mL, the haematocrit is 42% and the total prime volume of the circuit is 300 mL. How would you plan the prime? How would you protect the brain when initiating bypass and afterwards?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>Calculate the dilution.</b> 270 × 0.42 = 113.4 mL of red cells. 113.4 / 570 ≈ 19.9%. A bloodless prime is not enough. ${K8(920)}</li>
    <li><b>Set the target.</b> For 30%, 570 × 0.30 − 113.4 = 57.6 mL of pure red cells are required. The total prime remains 300 mL. In the 20% group lactate was higher early on and the psychomotor score was lower at one year. ${K8(920)}</li>
    <li><b>Balance the prime.</b> I would check glucose, lactate, electrolytes and calcium; I would consider albumin for oncotic pressure and plasma for procoagulants. ${K8(919)}</li>
    <li><b>Going on bypass.</b> Arterial flow first, then the venous clamp. I would monitor line pressure, venous return, decompression of the heart and signs of oedema of the head; I would measure the SVC pressure. ${K8('920–921')}</li>
    <li><b>Blood gas.</b> During cooling, pH-stat increases CBF. In transposition the duration of intubation and intensive care was shorter; across the whole study the neurodevelopmental difference at 2 and 4 years was unclear. ${K8(920)}</li>
    <li><b>If DHCA is needed.</b> I would minimise the duration; the safe limit is not known, and in the Norwood series more than 45 minutes was a mortality risk. I would maintain euglycaemia. Hyperventilation may increase hypoglycaemic injury. ${K8('922–923')}</li>
    <li><b>Weaning and MUF.</b> I would confirm full rewarming, normal acid–base balance, an adequate heart rate, sinus rhythm and filling pressures. ${K8(924)} If MUF is chosen, 15–20 minutes or a haematocrit of about 40% are among the end-point criteria. If the haemodynamics deteriorate, I would stop early. ${K8(926)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw two boxes: the patient's blood and the prime. Colour the red cells in the first box only, then join the boxes and write the two formulae underneath. Next to it add the arteriovenous MUF route: aortic cannula → roller pump → ultrafilter → venous line → right atrium. ${K8(920)} ${K8(926)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) Why do you open the venous clamp after arterial flow? ${K8(921)} (2) If the SVC cannula is obstructed, what three problems develop in the brain? ${K8(920)} (3) Is regional cerebral perfusion superior to DHCA? ${K8(922)} (4) What are the three diagnoses in a child who cannot be weaned from CPB? ${K8(924)} (5) How do CUF, zero-balance and dilutional ultrafiltration differ? ${K8('925–926')} (6) What is the drawback of increasing pump flow during MUF? ${K8(926)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37c-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In children the prime may be 150–300% of blood volume; in adults it is 25–33%. ${K8(918)}</li>
    <li>With a bloodless prime, mixed haematocrit = the patient's red cell volume / (blood volume + prime). In the infant the target is 25–30%. ${K8(920)}</li>
    <li>pH-stat increases CBF during cooling and may improve early outcomes; at 2 and 4 years the difference is unclear. ${K8(920)}</li>
    <li>In the neonate the arterial pump starts first, then the venous clamp is opened. ${K8(921)}</li>
    <li>Each 10 °C fall reduces O<sub>2</sub> consumption by a factor of 2–2.5. The safe duration of DHCA has not been established. ${K8('921–922')}</li>
    <li>The neonate is prone to hypoglycaemia; hyperventilation may worsen hypoglycaemic brain injury. ${K8(923)}</li>
    <li>The stress response peaks on rewarming; depth of anaesthesia suppresses it. ${K8(924)}</li>
    <li>MUF is performed after separation from CPB; it improves haematocrit and myocardial and lung function early on. A lasting advantage has not been shown. ${K8('926–927')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37c"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/37b">← Preoperative assessment, TOE/NIRS monitoring and drug pharmacokinetics</a>
    <a href="#/dersler/klinik/37d">Next: Weaning from paediatric CPB (PAH crisis), haemostasis, neuromorbidity, mechanical support and heart transplantation →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })) };
  }

  VERI.sorular['kl37c-1'] = soru(1, 'Which of the following are true about prime, haemodilution and haematocrit in paediatric CPB?', 'K8 C2 B78 · Prime and haemodilution', [
    ['In an infant with a blood volume of 300 mL and a haematocrit of 40%, a 300 mL bloodless prime reduces the mixed haematocrit to 30%.', false, 'False. 300 × 0.40 / 600 = 20% [[K8 C2 s. 920]].'],
    ['Calcium concentrations in paediatric priming solutions are usually very low and may contribute to a fall in heart rate at the start of bypass.', true, 'True. Electrolytes, glucose and lactate, on the other hand, vary with the amount of banked blood added [[K8 C2 s. 919]].'],
    ['In infants younger than 9 months, keeping the CPB haematocrit at 20% instead of 30% resulted in a lower psychomotor development score at one year.', true, 'True. Mental development scores, on the other hand, were similar [[K8 C2 s. 920]].'],
    ['Haemodilution increases blood viscosity in hypothermia.', false, 'False. It improves the microcirculation by reducing viscosity; hypothermia increases viscosity [[K8 C2 s. 919]].'],
    ['In adults the prime volume is about 25–33% of the patient\'s blood volume.', true, 'True. In neonates and infants this proportion may exceed 200% [[K8 C2 s. 918]].']
  ]);

  VERI.sorular['kl37c-2'] = soru(2, 'Which of the following are true about going on bypass in the neonate, DHCA and brain protection?', 'K8 C2 B78 · Starting bypass and special techniques', [
    ['Starting arterial flow before the venous clamp is opened prevents possible blood loss when the aortic cannula is malpositioned.', true, 'True. The same order also protects in aortic dissection [[K8 C2 s. 921]].'],
    ['Superior vena cava obstruction speeds cooling of the brain by increasing the share of pump flow going to the brain.', false, 'False. The share reaching the brain falls and cooling is inadequate; cerebral oedema and reduced CBF may also develop [[K8 C2 s. 920]].'],
    ['In the randomised study, pH-stat management was clearly associated with better neurodevelopment than α-stat at 2 and 4 years.', false, 'False. There were short-term benefits; no clear association was found at 2 and 4 years of follow-up [[K8 C2 s. 920]].'],
    ['In 549 patients who had Norwood stage 1 with DHCA, arrest of more than 45 minutes was a risk factor for 30-day mortality.', true, 'True. Even so, no clear safe duration has been established [[K8 C2 s. 922]].'],
    ['Cerebral autoregulation is preserved in the neonate after DHCA.', false, 'False. Autoregulation is lost; cerebral perfusion becomes dependent on pump flow and possibly on subsequent haemodynamics [[K8 C2 s. 922]].']
  ]);

  VERI.sorular['kl37c-3'] = soru(3, 'Which of the following are true about organ effects, the stress response and ultrafiltration?', 'K8 C2 B78 · Organ effects and ultrafiltration', [
    ['In zero-balance ultrafiltration the fluid removed is not replaced and net volume falls.', false, 'False. The fluid removed is replaced with crystalloid; there is no net fluid removal [[K8 C2 s. 925]].'],
    ['The stress response usually peaks in the rewarming period of CPB.', true, 'True. Increasing the depth of anaesthesia may suppress the response [[K8 C2 s. 924]].'],
    ['In arteriovenous MUF, increasing filter flow may steal blood from the brain through diastolic run-off into the aortic cannula.', true, 'True. For this reason, increasing flow to shorten the duration of MUF should be avoided [[K8 C2 s. 926]].'],
    ['MUF may raise the plasma fentanyl level.', true, 'True. Hypothermia, hypovolaemia and air entering the arterial cannula are also possible problems [[K8 C2 s. 927]].'],
    ['Preoperative renal impairment and a marked fall in cardiac output after CPB are the factors most strongly associated with postoperative renal impairment.', true, 'True. Low flow, low pressure and non-pulsatile perfusion, on the other hand, were not found to be associated [[K8 C2 s. 923]].']
  ]);
})();
