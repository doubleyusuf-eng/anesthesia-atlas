VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb07a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${bas.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['hacim', 'Volume, pressure, herniation'],
    ['akim', 'Blood flow and vicious circles'],
    ['sivi', 'Blood–brain barrier and fluid'],
    ['bakim', 'Lungs, nutrition, temperature'],
    ['muayene', 'Examination and scales'],
    ['ikb', 'ICP and CPP monitoring'],
    ['oto', 'Flow and autoregulation monitoring'],
    ['oksijen', 'SjvO₂, PbtO₂ and NIRS'],
    ['diyaliz', 'Microdialysis'],
    ['elektrik', 'EEG and evoked potentials'],
    ['goruntu', 'CT scores'],
    ['tbh', 'Treatment of severe TBI'],
    ['spinal', 'Spinal cord injury'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/yogun/07a'] = {
    grup: 'dersler',
    eyebrow: 'Intensive care · Chapter 7 · Lesson 07a · Miller supplement',
    baslik: 'Neurointensive care: ICP/CPP, severe traumatic brain injury and advanced neuromonitoring',
    lede: `In traumatic brain injury (TBI), treatment does not change the extent of primary injury. To prevent secondary injury, neurointensive care teams monitor pressure, blood flow, oxygenation and metabolism and correct any abnormalities. ${K8('1111, 1121')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb07a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb07a-hacim">
  <h2>Intracranial volume, pressure and herniation</h2>
  <p class="intro">The rigid skull cannot expand. Once the limited buffering capacity is exhausted, a small increase in volume raises intracranial pressure (ICP) disproportionately. ${K8('1111–1112')} For the Monro–Kellie doctrine and the Cushing response, see <a href="#/dersler/fizyoloji/49">Intracranial pressure and head injury</a>.</p>
  ${sekil('herni', 'The same volume increase, a different pressure', `The curve and the section are schematic; no numbers are given on the pressure axis. ${K8('1112–1113')}`)}
  <p>This relationship is often called the compliance curve, but its correct name is the <strong>intracranial elastance curve</strong>. A rise in elastance means worsening compliance. Small volume increases are accommodated by displacement of cerebrospinal fluid (CSF) into the spinal canal. ${K8(1112)}</p>
  <p>Volume is increased by tissue (a mass) or by fluid: blood, oedema or CSF. Blood may collect outside the vessels (haemorrhage) or mainly in the venous bed. ${K8(1112)} There are two types of oedema.</p>
  <ul>
    <li><strong>Cytotoxic oedema:</strong> the intracellular compartment swells because of hypoxia. ${K8(1112)}</li>
    <li><strong>Vasogenic oedema:</strong> the blood–brain barrier is disrupted, usually by high blood pressure, and fluid accumulates in the interstitium. Serum proteins enter the tissue and their effects persist. Vasogenic oedema is more pronounced in white matter than in grey matter. ${K8('1112–1113')}</li>
  </ul>
  <h3>Compartments and herniation</h3>
  <p>The falx cerebri and tentorium cerebelli divide the cranial cavity into compartments; initially, displacement of CSF into extracranial spaces equalises pressures across compartments. Eventually the rising volume pushes tissue through the openings between these compartments. ${K8(1112)}</p>
  ${tablo(['Stage', 'What happens?', 'Finding'], [
    ['Lateral herniation', 'The foramen of Monro may be obstructed and CSF drainage impaired', `Pressure rises further ${K8(1112)}`],
    ['Tentorial herniation', 'The third ventricle and aqueduct are obstructed and the midbrain is compressed', `Unilateral pupillary dilatation, paralysis on the same side as the mass (Kernohan notch phenomenon) or on the opposite side, abnormal respiration ${K8(1112)}`],
    ['Cerebellar descent', 'The brainstem is compressed at the foramen magnum', `Bilateral fixed pupils, tachycardia or bradycardia, systemic hypertension ${K8(1112)}`]
  ])}
  <p>Venous drainage also enters a vicious circle. Swollen tissue compresses the bridging veins running from the cortex to the sinuses. Because these veins behave like Starling resistors, when flow in them falls the pressure rise becomes both larger and longer-lasting. ${K8(1112)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-akim">
  <h2>Cerebral blood flow and the vicious circles of secondary injury</h2>
  <p class="intro">Cerebral arterioles continually change their calibre to keep cerebral blood flow (CBF) constant and matched to metabolic demand. When they dilate, cerebral blood volume (CBV) and ICP also rise. ${K8('1112–1113')}</p>
  ${sekil('ska', 'Changes in vessel calibre and blood flow as PaO₂, PaCO₂ and MAP change', `The curves approximate those in Figure 84.3. Vessel diameter and arrow length are schematic. ${K8(1113)}`)}
  <p>Arterioles respond to a rise in PaCO₂, a fall in PaO₂ and a low mean arterial pressure (MAP) by dilating. Besides CO₂, hydrogen, potassium, calcium, nitric oxide, adenosine and lactate are also metabolic mediators. ${K8(1112)} Normal mechanism: <a href="#/dersler/fizyoloji/48">Cerebral blood flow</a>.</p>
  ${sekil('dongu', 'Two vicious circles: respiratory and haemodynamic', `The flow is schematic. ${K8('1113–1114')}`)}
  <p>The respiratory cycle starts with loss of consciousness and the haemodynamic cycle with systemic hypotension. Both converge on vasodilatation, a rise in CBV and ICP, and a fall in cerebral perfusion pressure (CPP). ${K8('1113–1114')} Therefore cardiac output and CPP are maintained and loss of the airway is prevented. Hypotension accompanied by hypoxaemia is a proven cause of cerebral morbidity. ${K8(1113)}</p>
  <h3>Primary and secondary injury</h3>
  <p><strong>Primary injury</strong> occurs at the moment of trauma or ischaemia. <strong>Secondary injury</strong> spreads slowly into healthy tissue. The physiological derangements that start it are hypotension, hypoxia, hyper- and hypocapnia, hyper- and hypoglycaemia, fever and seizures. ${K8(1113)}</p>
  <p>When oxygen and nutrient delivery falls below the cell’s threshold, cytokine and chemokine release begins. Inflammation widens the injury, disrupts the blood–brain barrier and may lead to apoptosis and necrosis. ${K8('1112–1113')}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-sivi">
  <h2>Blood–brain barrier, osmolality and fluid choice</h2>
  <p class="intro">An intact blood–brain barrier restricts even the free passage of sodium and chloride. For this reason, in the brain the direction of water movement is determined not by oncotic pressure but by the <strong>total osmolar gradient</strong>. ${K8(1114)}</p>
  ${sekil('kbb', 'Choose the fluid and observe which way water moves', `Arrow thicknesses are schematic; osmolalities are mean measured values. ${K8('1114–1115')}`)}
  <p>Net fluid flux across a capillary: <strong>J<sub>v</sub> = K<sub>f</sub> × ([P<sub>c</sub> − P<sub>i</sub>] − σ[π<sub>c</sub> − π<sub>i</sub>])</strong>. P is hydrostatic and π is osmotic pressure; c denotes the capillary and i the interstitium. K<sub>f</sub> is the product of surface area and hydraulic conductivity, and σ is the reflection coefficient. ${K8(1114)}</p>
  <p>In the rest of the body, small solutes cross the basement membrane and only large proteins generate osmotic force. In the brain, the contribution of oncotic pressure is only about <strong>1 mOsm/kg</strong>. ${K8(1114)}</p>
  <p>Plasma osmolality is 280–300 mOsm/kg and, unless an exogenous osmotic agent such as mannitol is administered, depends almost entirely on sodium: <strong>2 × [Na] + glucose/18 + blood urea nitrogen (BUN)/2.8</strong>. A fall of only 4–5 mOsm/kg increases cerebral oedema; hypotonic fluid is not given. ${K8(1114)}</p>
  ${tablo(['Fluid', 'Measured osmolality (mOsm/kg)', 'Theoretical osmolarity (mOsm/L)'], [
    ['Plasma', '288 [280–300]', '291'],
    ['0.9% saline', '285 [282–286]', '308'],
    ['Lactated Ringer’s', '257 [257–258]', '276'],
    ['4% gelatin', '271 [270–272]', '274'],
    ['4% human albumin', '266 [266–267]', `274.4 ${K8(1115)}`]
  ])}
  <p>The lesson of the table is this: the measured value is often lower than the calculated one. ${K8(1114)} Disruption of the barrier varies with time and disease; the benefit of a hypertonic agent also depends on this. Excessive perfusion pressure and intravascular hypotonicity increase oedema. ${K8(1111)} Details: <a href="#/dersler/fizyoloji/47">Blood–brain barrier</a>.</p>
  <p>Brain injury itself also disturbs fluid balance. Diabetes insipidus causes polyuria, hypovolaemia and, if untreated, hypotension. Osmotic diuretics are an iatrogenic cause. In brainstem or spinal cord injury, sympathetic denervation may reduce venous return through venous pooling. ${K8(1114)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-bakim">
  <h2>Whole-body care to protect the brain: lungs, nutrition, glucose and temperature</h2>
  <p class="intro">Brain injury impairs the function of other organs, which in turn affects the brain; this is called organ crosstalk. Care by a neurointensive care team is associated with lower in-hospital mortality and a shorter hospital stay. ${K8(1111)}</p>
  ${sekil('yatak', 'Bedside of a brain-injured patient', `Angles and devices are representative. ${K8('1115–1116, 1121–1122')}`)}
  ${tablo(['System', 'Possible complications in severe TBI'], [
    ['General', 'Fever, inflammatory activation'],
    ['Cardiovascular', 'Bradycardia, tachycardia, atrial fibrillation; hypertension, hypotension; left ventricular dysfunction'],
    ['Respiratory', 'Apnoea; pneumonia (aspiration, hypostatic, ventilator-associated); pulmonary oedema; ARDS'],
    ['Gastrointestinal', 'Gastric erosion, ileus, constipation, perforation, malabsorption'],
    ['Renal', 'Dehydration, acute renal failure, urinary tract infection'],
    ['Haematological', 'Anaemia, leucocytosis, coagulopathy and DIC, deep vein thrombosis, pulmonary embolism'],
    ['Metabolic/endocrine', `Fall or rise in Na, K and glucose; hypomagnesaemia, hypophosphataemia; catabolic azotaemia; rhabdomyolysis ${K8(1112)}`]
  ])}
  <h3>Lungs</h3>
  <p>A fall in PaO₂ below 60 mmHg both reduces oxygen delivery and raises ICP through vasodilatation. Impaired reflexes and recurrent aspiration make pneumonia more frequent. Cytokines released from the brain can trigger ARDS and SIRS; ARDS can in turn trigger inflammation in the brain. ${K8(1114)} See also <a href="#/dersler/yogun/04a">Respiratory failure</a>, <a href="#/dersler/yogun/04b">Acute kidney injury</a> and <a href="#/dersler/yogun/04c">Septic shock</a>.</p>
  <p>The “open lung” approach, based on low tidal volume, a high respiratory rate and high PEEP, appears to be feasible in neurosurgical patients. <strong>PEEP up to 15 cmH₂O</strong> seems to improve brain tissue oxygenation without adversely affecting ICP or CPP. ${K8(1114)}</p>
  <h3>Nutrition and glucose</h3>
  <p>Energy and protein deficits prolong the stay. Enteral feeding is started as early as possible. Starting on the first day may reduce infections and complications. The target on days 5–7 is to meet basal calorie requirements. ${K8('1115, 1122')} A transgastric jejunal tube is recommended to reduce ventilator-associated pneumonia. ${K8(1115)} For methods, see <a href="#/dersler/yogun/03">Nutrition in intensive care</a>.</p>
  <p>Stress hyperglycaemia is associated with a poor outcome. By contrast, tight control targeting 80–120 mg/dL increased hypoglycaemia and gave no better results than conventional treatment with an upper limit of 150 mg/dL. The target recommended by Miller is <strong>110–150 mg/dL</strong>. ${K8(1115)}</p>
  <h3>Temperature</h3>
  <p>More than 70% of brain-injured patients develop fever, and in a third no cause is found; this is often called central fever. Catheters (arterial, venous, CSF) and the injured lung are the main sources of infection. The threshold for progressive thermal injury to cells, the barrier and the endothelium appears to be in the range of <strong>39–40 °C</strong>. The degree and duration of early hyperthermia are associated with high morbidity and mortality. Fever increases oxygen consumption and metabolic stress. Temperature management comprises mild hypothermia, controlled normothermia and aggressive fever treatment. ${K8(1115)}</p>
  <ul>
    <li><strong>Method:</strong> gel pads or an intravascular temperature-regulating device to minimise deviation; in addition, cold saline infusion. ${K8(1115)}</li>
    <li><strong>Monitoring:</strong> continuous core temperature with an oesophageal or bladder probe. ${K8(1115)}</li>
    <li><strong>Shivering:</strong> treat immediately, first with non-sedating methods such as paracetamol rather than opioids, sedatives or muscle relaxants. ${K8(1115)}</li>
    <li><strong>Hypothermia:</strong> mild–moderate hypothermia did not improve outcome in head injury. Miller reports neurological benefit in neonates with hypoxic–ischaemic encephalopathy and in some studies after out-of-hospital cardiac arrest. ${K8(1115)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07a-muayene">
  <h2>Clinical examination and severity scales</h2>
  <p class="intro">No monitor replaces a regular neurological examination: the examination shows the function of the whole nervous system and can be repeated. ${K8(1115)}</p>
  ${sekil('gks', 'Calculate the GCS score and see the WFNS grade', `The posture drawings are schematic. ${K8(1117)}`)}
  <p>The most basic finding is the pupillary light reflex. <strong>Unilateral loss</strong> is an emergency that may indicate midbrain compression from uncal herniation. <strong>Bilateral loss</strong> suggests impending or established cerebellar herniation; it may reverse with rapid treatment. ${K8(1115)}</p>
  <p>The Glasgow Coma Scale (GCS) scores eye opening, verbal response and the <em>best</em> motor response separately using graded stimuli. Sedatives and anaesthetics reduce its accuracy. The duration of loss of consciousness, altered consciousness and post-traumatic amnesia are also assessed. ${K8(1115)}</p>
  ${tablo(['Score', 'Motor', 'Verbal', 'Eye'], [
    ['6', 'Normal (obeys commands)', '–', '–'],
    ['5', 'Localises pain', 'Normal communication', '–'],
    ['4', 'Withdraws from pain', 'Disoriented', 'Spontaneous'],
    ['3', 'Abnormal flexion', 'Inappropriate words', 'To voice'],
    ['2', 'Abnormal extension', 'Sounds only', 'To pain'],
    ['1', 'No response', 'No response', `No response ${K8(1117)}`]
  ])}
  <p>The World Federation of Neurosurgical Societies (WFNS) scale adds motor deficit to the GCS. The Hunt–Hess scale describes the severity of subarachnoid haemorrhage (SAH) and predicts outcome. ${K8(1115)} Both are used in the management of SAH: <a href="#/dersler/yogun/07b">SAH and vasospasm</a>.</p>
  ${tablo(['Grade', 'WFNS', 'Hunt–Hess', 'Hunt–Hess survival'], [
    ['1', 'GCS 15, no motor deficit', 'Asymptomatic or mild headache', '70%'],
    ['2', 'GCS 13–14, no motor deficit', 'Moderate–severe headache, neck stiffness; no deficit other than possible cranial nerve palsy', '60%'],
    ['3', 'GCS 13–14, motor deficit present', 'Mild impairment of consciousness (confusion, lethargy), mild focal deficit', '50%'],
    ['4', 'GCS 7–12, with or without deficit', 'Stupor and/or hemiparesis', '20%'],
    ['5', 'GCS 3–6, with or without deficit', 'Coma and/or decerebrate rigidity', `10% ${K8(1117)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="yb07a-ikb">
  <h2>Monitoring ICP and cerebral perfusion pressure</h2>
  <p class="intro">Raised ICP, especially if refractory to treatment, is associated with high mortality and poor long-term outcomes. In the randomised trial reported by Miller, ICP monitoring alone did not change long-term outcome. ${K8('1115–1116')}</p>
  ${sekil('monitor', 'Where are the monitors placed?', `The picture is representative; the devices need not be used together in the same patient. ${K8(1116)}`)}
  <p>One indication for monitoring is severe head injury with an abnormal computed tomography (CT) finding; the treatment threshold is <strong>22 mmHg</strong>. Both are based more on expert opinion than on evidence. ${K8(1116)} Indications: <a href="#/dersler/resus/01b">Traumatic brain injury</a>.</p>
  ${tablo(['', 'Microtransducer (strain gauge, fibreoptic)', 'Ventricular catheter'], [
    ['Pressure shown', 'Only the compartment where it lies', 'Global ICP: gold standard'],
    ['CSF drainage', 'No', 'Yes, with therapeutic benefit'],
    ['Placement and risk', 'Easy, less invasive', `Requires access to the ventricle; higher risk of haemorrhage and infection ${K8(1116)}`]
  ])}
  <p>Non-invasive ICP measurement is not yet reliable enough, cannot track changes continuously and remains investigational. ${K8(1116)}</p>
  <h3>Duration matters as much as pressure</h3>
  <p>In one study, an ICP of 20 mmHg for a <strong>cumulative duration of more than 37 minutes</strong> was associated with a poor outcome. This association was not seen with shorter durations. High ICP is tolerated less well if autoregulation is impaired or CPP is below 50 mmHg. Considering the duration of raised ICP alongside the pressure reading and data from other monitors helps tailor treatment to the patient. ${K8(1116)}</p>
  <h3>Cerebral perfusion pressure</h3>
  <p><strong>CPP = MAP − ICP</strong>; the zero point for MAP is the <strong>tragus of the ear</strong>. Head elevation and barbiturate coma lower MAP together with ICP, so CPP may fall. Values that are too high and too low are both harmful; the target is <strong>60–70 mmHg</strong>. A patient-specific “optimal CPP” is a new approach and may give better results than the standard threshold. ${K8(1116)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-oto">
  <h2>Bedside monitoring of blood flow and autoregulation</h2>
  <p class="intro">The brain has no energy or oxygen store and needs uninterrupted flow. Even when pressure looks adequate, flow may be inadequate. ${K8(1116)}</p>
  ${tablo(['CBF (mL/100 g/min)', 'Outcome'], [
    ['50', 'Normal'],
    ['20', 'Slowing on EEG; function is impaired below this'],
    ['15', 'Isoelectric EEG'],
    ['6–15', 'Ischaemic penumbra'],
    ['&lt;6', `Neuronal death ${K8('1116–1117')}`]
  ])}
  <p>CT perfusion and PET give detailed information but do not allow continuous monitoring. There are two bedside methods: ${K8('1116–1117')}</p>
  ${tablo(['', 'Thermal diffusion flowmeter', 'Transcranial Doppler (TCD)'], [
    ['Principle', 'Temperature difference between a thermistor heated a few degrees above tissue temperature and a reference probe → absolute CBF', 'Doppler shift → flow <em>velocity</em> in large arteries'],
    ['Feature', 'Invasive, continuous, quantitative, local', 'Non-invasive, continuous; very good temporal resolution'],
    ['Site', 'Region at risk of hypoperfusion', 'Ophthalmic, temporal and foramen magnum windows; circle of Willis'],
    ['Use', 'Vasospasm, autoregulation', 'Inadequate CBF, autoregulation, CO₂ reactivity, vasospasm, stenosis, prognosis in TBI'],
    ['Limitation', 'Placement error, loss of data on recalibration', `Flow velocity varies linearly with CBF only if the vessel cross-sectional area and Doppler angle remain constant ${K8(1117)}`]
  ])}
  <p>A high velocity in the middle cerebral artery may result from vasospasm or from hyperaemia. The <strong>Lindegaard ratio</strong> (middle cerebral artery velocity / extracranial carotid velocity) distinguishes the two. ${K8(1117)} For the threshold, see <a href="#/dersler/klinik/08b">Head injury and aneurysm</a>.</p>
  <h3>Is autoregulation working?</h3>
  ${sekil('prx', 'Pressure reactivity index: do the two waves move in the same direction?', `The waves and scatter plot are a model; the index lies between −1 and +1. ${K8(1118)}`)}
  <ul>
    <li><strong>Static autoregulation:</strong> a sustained change in blood pressure is induced by a tilt test or a vasopressor. ${K8(1117)}</li>
    <li><strong>Dynamic autoregulation:</strong> thigh cuffs inflated above systolic pressure are released rapidly. ${K8('1117–1118')}</li>
    <li><strong>Continuous monitoring:</strong> the pressure reactivity index is the Pearson correlation coefficient between the ICP and arterial pressure curves. ${K8(1118)}</li>
  </ul>
  <p>An autoregulatory index can also be calculated from TCD flow velocity, PbtO₂ or NIRS data instead of ICP. Loss of autoregulation is associated with a poor outcome and guides treatment and prognosis. ${K8(1118)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-oksijen">
  <h2>Cerebral oxygenation: SjvO₂, PbtO₂ and NIRS</h2>
  <p class="intro">These three methods show the balance between oxygen delivery and consumption, but the volume of brain tissue assessed differs between methods. ${K8('1118–1119')}</p>
  ${sekil('fokal', 'Which problems can each monitor detect?', `The scan is schematic; the ranges are from the book. ${K8('1118–1119')}`)}
  ${tablo(['', 'SjvO₂', 'PbtO₂', 'NIRS'], [
    ['Site', 'Jugular bulb via the internal jugular vein', 'Viable subcortical white matter at risk', `On the skin of the forehead, non-invasive ${K8('1116, 1118–1119')}`],
    ['Normal', '55–75%', '20–45 mmHg', '60–75%; the lower threshold varies greatly between patients'],
    ['Low', '&lt;50%: inadequate delivery or excessive consumption', '&lt;15–20 mmHg ischaemia, &lt;10 mmHg severe ischaemia', 'In cardiac surgery, a fall from the awake baseline is associated with a poor outcome'],
    ['High', '&gt;75%: hyperaemia or stroke', '–', '–'],
    ['Limitation', 'Global average: may miss a focal change, the catheter may migrate', 'Local: only around the probe', `Low sensitivity to isolated cerebral hypoperfusion ${K8('1118–1119')}`]
  ])}
  <h3>Jugular venous oxygen saturation</h3>
  <p>The Fick principle is applied in reverse to assess flow. If haematocrit and metabolism are constant, the arteriovenous difference widens as flow falls: <strong>(SaO₂ − SjvO₂) × Hb × 1.34 = CMRO₂ / CBF</strong>. Saturations are entered as fractions. If dissolved oxygen is neglected, the left side is the arteriovenous oxygen content difference. CMRO₂ is the cerebral metabolic rate of oxygen consumption. ${K8(1118)}</p>
  <p>The catheter tip lies in the jugular bulb at the level of the foramen, or beyond it in the larger sinuses; on a lateral radiograph it is seen above the lower border of C1. Measurement is made with intermittent blood sampling or continuously with fibreoptics. Both low and high values are associated with a poor outcome. ${K8(1118)}</p>
  <p>The arteriovenous oxygen content difference better reflects flow adequacy and outcome. Some authors add the cerebral lactate gradient to this; the aim is to base treatment on metabolic indicators rather than on pressures. Technical problems and low sensitivity have reduced the use of the method. ${K8(1118)}</p>
  <h3>Brain tissue oxygen pressure</h3>
  <p>A miniature Clark electrode can be combined with an ICP catheter. In some studies using the targets ICP &lt;20, CPP 60–70 and PbtO₂ &gt;20 mmHg together, benefit over monitoring ICP and CPP alone has been reported. Low PbtO₂ is associated with poor outcome after TBI in some studies. ${K8(1118)} If PbtO₂ falls below 20 mmHg:</p>
  <ol>
    <li>Optimise the ventilator settings. ${K8(1118)}</li>
    <li>If necessary, give 100% oxygen for 2 minutes; this temporary step both raises the value and confirms that the probe is working. ${K8(1118)}</li>
    <li>Optimise CPP, ICP, haemoglobin and the level of sedation. ${K8(1118)}</li>
  </ol>
  <h3>Near-infrared spectroscopy</h3>
  <p>Light passes through bone and scatters in tissue. The intensity of the reflected light is inversely proportional to the concentration of absorbers such as haemoglobin. One detector receives the light that has travelled into the cortex and back, and the detector right next to it receives the signal of the superficial tissue; the algorithm estimates tissue saturation from the two. ${K8(1118)} Physical principle: <a href="#/dersler/fizik/15b">NIRS</a>.</p>
  <p>There are no good-quality data to support its use in TBI, SAH and stroke. By contrast, in hypoperfusion of <em>systemic</em> origin, as in cardiac surgery, it is a very good trend monitor. ${K8(1119)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-diyaliz">
  <h2>Cerebral microdialysis: the biochemistry of the tissue</h2>
  <p class="intro">Microdialysis helps to distinguish reduced substrate delivery from a disorder of cellular energy use. ${K8(1119)}</p>
  ${sekil('diyaliz', 'Why has the lactate/pyruvate ratio risen?', `Particle numbers are representative; the book gives no numerical threshold for this ratio. ${K8(1119)}`)}
  <p>The probe is placed through a burr hole in the skull into tissue at risk. The semipermeable membrane at its tip has a cut-off of <strong>20 kDa</strong>. Lactate, pyruvate, glucose, glycerol and glutamate pass into the dialysate down their gradients and are measured at the bedside by high-pressure liquid chromatography. ${K8(1119)}</p>
  ${tablo(['Pattern', 'Interpretation'], [
    ['Lactate/pyruvate ↑ + pyruvate ↓ + glucose ↓', 'May indicate markedly reduced energy substrate delivery and is associated with a poor outcome'],
    ['Lactate/pyruvate ↑ + pyruvate and glucose normal', 'Non-ischaemic cause, for example mitochondrial dysfunction'],
    ['Glutamate ↑', 'Excitotoxic injury'],
    ['Glycerol ↑', `Damage to the neuronal membrane ${K8(1119)}`]
  ])}
  <p>Newer probes with a cut-off of <strong>100 kDa</strong> also capture biomarkers such as S100B and cytokines. The clinical benefit of microdialysis-guided treatment is still debated. ${K8(1119)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-elektrik">
  <h2>EEG, evoked potentials and multimodal monitoring</h2>
  <p class="intro">Electroencephalography (EEG), evoked potentials and electroneuromyography are used in diagnosis and monitoring. Neurophysiological monitoring shows the function of the brain <em>at that moment</em>; it does not predict future complications. ${K8(1119)} Technical detail: <a href="#/dersler/klinik/07b">Electrophysiological monitoring</a>.</p>
  ${sekil('eeg', 'Traces that herald a good or poor outcome', `The traces are schematic. ${K8(1119)}`)}
  <h3>EEG</h3>
  <ul>
    <li>Electrodes in the 10/20 system record the spontaneous activity of cortical neurones; frequency, amplitude and power are analysed. Processed EEG uses these data to assess depth of anaesthesia. ${K8(1119)}</li>
    <li><strong>Non-convulsive seizures</strong> are common in unconscious patients; they are associated with intracranial hypertension and metabolic disorders. Continuous EEG is needed to detect them. ${K8(1119)}</li>
    <li>Automated seizure detection produces many false positives and false negatives and does not replace an EEG-trained neurologist. ${K8(1119)}</li>
    <li>After anoxic injury, <strong>burst suppression, alpha coma and low-voltage delta</strong> are indicators of a poor outcome, and persistent EEG reactivity is an indicator of a good outcome. ${K8(1119)}</li>
    <li>Invasive electrocorticography can continuously detect spreading depolarisations, which occur in about half of head-injured patients and can cause secondary injury. ${K8(1119)}</li>
  </ul>
  <h3>Evoked potentials</h3>
  <p>The latency and amplitude of the response to acoustic, somatosensory, visual or transcranial magnetic stimulation are measured; the integrity of central and peripheral pathways is monitored. ${K8(1119)}</p>
  <ul>
    <li>In the absence of a peripheral or cervical disorder, <strong>bilateral absence of the N20 response</strong> following median nerve stimulation is, according to Miller, the most reliable indicator of failure to awaken in anoxic coma. ${K8(1119)}</li>
    <li>Preservation of cognitive evoked potentials predicts awakening with high probability, whatever the cause of the coma. ${K8(1119)}</li>
    <li>After TBI, the best indicator of a poor outcome is impairment of brainstem activity. ${K8(1119)}</li>
  </ul>
  <h3>Multimodal monitoring</h3>
  <p>ICP, autoregulation, PbtO₂, continuous EEG and microdialysis are interpreted together to look for the mechanism of secondary injury and to individualise treatment. In the future, computational models are expected to summarise these data for each patient. ${K8(1119)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-goruntu">
  <h2>Imaging and CT scores</h2>
  <p class="intro">In the unconscious, brain-injured patient, the basic diagnostic tools are CT (with CT angiography) and MRI. MRI takes longer but is more sensitive to brainstem lesions and axonal injury. ${K8('1119–1120')}</p>
  ${sekil('marshall', 'Marshall: cisterns, midline shift and lesion volume', `The sections are schematic. ${K8(1120)}`)}
  <p>The lesions sought are: intracranial mass, contusion, neuronal/axonal injury, epidural and subdural haematoma, SAH, ischaemic or haemorrhagic stroke, vein/sinus thrombosis, and postoperative oedema or rebleeding. ${K8(1120)}</p>
  ${tablo(['Marshall category', 'Cisterns', 'Midline shift', 'High/mixed density lesion larger than 25 mL'], [
    ['Diffuse injury I', 'No visible pathology', '–', 'None'],
    ['Diffuse injury II', 'Open; there may be small lesion densities', '0–5 mm', 'None'],
    ['Diffuse injury III', 'Compressed or absent', '0–5 mm', 'None'],
    ['Diffuse injury IV', '–', '&gt;5 mm', 'None'],
    ['V: evacuated mass', '–', '–', 'Any lesion evacuated surgically'],
    ['VI: non-evacuated mass', '–', '–', `Present, not evacuated ${K8(1120)}`]
  ])}
  <p>In TBI, the Stockholm and Helsinki CT scores appear to give more accurate outcome prediction than Marshall and Rotterdam. In stroke, ASPECTS scores the early ischaemic signs in the M1–M6 regions and basal ganglia. ${K8(1120)}</p>
  <h3>Amount of blood in SAH</h3>
  ${tablo(['Grade', 'Fisher', 'Modified Fisher*'], [
    ['0', '–', 'No blood'],
    ['1', 'No blood', 'Thin SAH, no intraventricular haemorrhage'],
    ['2', 'Thin, diffuse layer of blood, no clot', 'Thin SAH, with intraventricular haemorrhage'],
    ['3', 'Localised clot and/or vertical blood layer ≥1 mm', 'Thick SAH, no intraventricular haemorrhage'],
    ['4', 'Diffuse SAH present or absent; intracerebral or intraventricular clot', `Thick SAH, with intraventricular haemorrhage ${K8(1120)}`]
  ])}
  <p>*A vertical thickness of 1 mm distinguishes thin from thick layers of blood. The Hijdra total score appears to be superior to the modified Fisher in assessing the amount of blood and predicting vasospasm. ${K8(1120)}</p>
  <div class="note plain"><b>Atlas note.</b> For Fisher grade 2, the Turkish translation of the book says “no blood layer smaller than 1 mm”; the correct statement is that no layer of 1 mm or thicker is present. A thickness of at least 1 mm is the grade 3 criterion. ${K8(1120)}</div>
</section>

<section class="wrap blk ders-sec" id="yb07a-tbh">
  <h2>Severe traumatic brain injury: targets and treatment</h2>
  <p class="intro">There is no proven drug that reduces secondary injury. Treatment means delivering oxygen and glucose to brain cells: maintain CPP, lower ICP, ensure oxygenation. ${K8('1111, 1121')} For surgery and intraoperative management, see <a href="#/dersler/klinik/08a">Intracranial hypertension</a> and <a href="#/dersler/klinik/08b">Head injury</a>.</p>
  <p>The main causes of severe TBI are road traffic accidents, assault, falls and domestic abuse; it is the leading cause of death and disability in young men. Outcome is worse in old age and after falls. Primary injury is blunt or penetrating; it ranges from local contusion to diffuse foci, laceration and haematoma. Penetrating injury that crosses the midbrain bilaterally is usually fatal. ${K8(1120)}</p>
  ${tablo(['Criterion', 'Mild', 'Moderate', 'Severe'], [
    ['Structural imaging', 'Normal', 'Normal or abnormal', 'Normal or abnormal'],
    ['Loss of consciousness', '&lt;30 min', '30 min–24 h', '&gt;24 h'],
    ['Post-traumatic amnesia', '0–1 day', '&gt;1 and &lt;7 days', '&gt;7 days'],
    ['GCS (best in 24 hours)', '13–15', '9–12', '3–8'],
    ['Abbreviated Injury Scale (AIS): head', '1–2', '3', `4–6 ${K8(1120)}`]
  ])}
  <p>The AIS scores mortality risk from 1 (minor) to 6 (unsurvivable). In severe TBI it predicts short-term mortality as well as the GCS does. Because occult injury may escape the first survey, the examination is repeated according to advanced trauma life support principles. ${K8(1120)}</p>
  <h3>Steps of secondary injury</h3>
  <p>The extent of primary injury cannot be changed by treatment; the only remedy is preventive measures such as helmets and airbags. ${K8(1121)}</p>
  <p>Oedema, haemorrhage and obstruction of CSF flow raise ICP. CPP and arterial flow may fall. Tissue hypoxia and loss of autoregulation worsen the injury. Release of excitatory neurotransmitters, anaerobic glycolysis and lactic acid, ATP depletion, a rise in intracellular Ca²⁺, free radicals, proteolysis, inflammation and apoptosis enlarge the injury. ${K8(1121)}</p>
  <p>Sympathetic discharge, inflammation, and endocrine, electrolyte, coagulation, cardiac and respiratory disturbances also contribute to secondary injury; they are treated immediately. Traumatic SAH is present in 60% of TBI admissions and in about 20% of these, vasospasm causing ischaemic injury may develop. ${K8(1121)}</p>
  <h3>ICP checklist</h3>
  ${sekil('basamak', 'How do interventions lower ICP?', `Volume and pressure changes are representative. The diagram does not compare the efficacy of the interventions. ${K8('1112, 1121')}`)}
  <p>An ICP above 22 mmHg is associated with increased mortality and requires treatment. Deep sedation can be provided with a barbiturate or propofol. ${K8(1121)} The book’s nine-item list:</p>
  <ol>
    <li>Normotension, normocapnia, normoxia, normothermia, normoglycaemia and normovolaemia. ${K8(1121)}</li>
    <li>Head 30° up; avoid rotation. ${K8(1121)}</li>
    <li>CPP 60–70 mmHg; do not administer large volumes of fluid or high-dose vasoconstrictors. ${K8(1121)}</li>
    <li>PaCO₂ 35–40 mmHg. If ICP is &gt;20–25 mmHg, <em>short-term</em> hyperventilation: PaCO₂ 30–35 mmHg. ${K8(1121)}</li>
    <li>Adequate sedation. ${K8(1121)}</li>
    <li>CSF drainage if the ventricles can still be identified. ${K8(1121)}</li>
    <li>Consider mannitol or hypertonic saline. ${K8(1121)}</li>
    <li>Consider a barbiturate under EEG monitoring. ${K8(1121)}</li>
    <li>Control fever. ${K8(1121)}</li>
  </ol>
  <ul>
    <li><strong>Hyperventilation</strong> reduces CBV and ICP by vasoconstriction, but may let oxygen delivery fall behind consumption. It is a bridge until the other measures take effect. ${K8(1121)}</li>
    <li><strong>Decompressive craniectomy</strong> lowers ICP in the studies reported by Miller, but increases the number of patients surviving in a vegetative state or with severe disability. ${K8(1121)}</li>
    <li><strong>Prophylactic mild hypothermia</strong> is not superior to normothermia. ${K8(1121)}</li>
    <li><strong>High-dose steroids</strong> adversely affected mortality and morbidity in a study of more than 10,000 patients: they are not given for ICP. ${K8(1121)}</li>
  </ul>
  <h3>Blood pressure, oxygen and ventilation</h3>
  ${sekil('sistolik', 'Age-dependent lower limit of systolic pressure according to Miller', `${K8(1121)}`)}
  <p>Forcing CPP above 70 mmHg with fluid and vasopressors increases the risk of respiratory failure. A systolic pressure below 90 mmHg is a strong indicator of a poor outcome. The relationship between systolic pressure or MAP and outcome is a broad U shape. 135 mmHg is discussed in the book as a possible systolic target. ${K8(1121)}</p>
  <div class="note plain"><b>Atlas note.</b> In this paragraph the Turkish translation of the book says “CPP below 90 mmHg”; the correct term is systolic arterial pressure (SBP in English). ${K8(1121)} For ages 50–69, the translation says &gt;100 mmHg whereas the 4th edition of the Brain Trauma Foundation guidelines says ≥100 mmHg.</div>
  <p>If GCS is ≤8, intubate the patient and keep PaO₂ above 80 mmHg. If necessary, PEEP up to 15 cmH₂O can be used. Arterial pressure, heart rate and SpO₂ are monitored continuously; volume status, urine output and GCS regularly. ${K8(1121)}</p>
  <h3>Sedation and choice of drugs</h3>
  ${tablo(['Drug', 'Role in TBI'], [
    ['Propofol', `Its short context-sensitive half-time facilitates daily neurological examination. Screen for propofol infusion syndrome when high doses are infused for several days. ${K8(1121)}`],
    ['Barbiturate, benzodiazepine', `Most have a long half-life; not well suited to infusion. ${K8(1122)}`],
    ['Volatile anaesthetic', `Can be used at low doses. At high concentrations, direct vasodilatation increases CBV and ICP. ${K8(1122)}`],
    ['Ketamine', `Miller notes concerns that ketamine may raise ICP. However, <strong>in an intubated and ventilated patient</strong> it has no adverse effect on ICP. It reduces vasopressor and opioid requirements, increases gut motility and is a bronchodilator. ${K8(1122)}`],
    ['Sufentanil, fentanyl, remifentanil', `They do not adversely affect ICP if MAP is maintained. ${K8(1122)}`],
    ['Muscle relaxants', `Miller excludes suxamethonium because of concerns that it may raise ICP. ${K8(1122)}`],
    ['Nitrous oxide, etomidate', `Miller does not recommend these agents after severe TBI. ${K8(1122)}`]
  ])}
  <h3>Supportive treatments</h3>
  <ul>
    <li><strong>Nutrition:</strong> as early as possible, through a transgastric jejunal tube; basal calorie requirements are met between days 5 and 7. ${K8(1122)}</li>
    <li><strong>Early tracheostomy:</strong> may reduce ventilator days; there is no evidence that it reduces mortality or nosocomial pneumonia. ${K8(1122)}</li>
    <li><strong>Thromboprophylaxis:</strong> deep vein thrombosis occurs in 25% of patients with isolated TBI. Low-molecular-weight heparin or low-dose unfractionated heparin is added to mechanical prophylaxis, taking into account the risk of haemorrhage expansion. The Parkland protocol guides the timing of prophylaxis based on this risk. ${K8(1122)}</li>
    <li><strong>Seizures:</strong> phenytoin reduces early seizures in the first week; since these seizures are reported not to affect outcome, prophylaxis is not mandatory. Late seizures do not respond to prophylaxis. ${K8(1122)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07a-spinal">
  <h2>Intensive care of spinal cord injury</h2>
  <p class="intro">The cord is injured in as many as 5% of major trauma patients, and in about 14% of these patients the spine is unstable. The need for circulatory and respiratory support depends on the level of the lesion. ${K8(1122)}</p>
  ${sekil('spinal', 'Lesion level: which respiratory muscles still function?', `The body and spine are schematic. ${K8(1122)}`)}
  ${tablo(['ASIA', 'What is preserved below the lesion?'], [
    ['A · complete', 'No sensory or motor function in segments S4–S5'],
    ['B · incomplete', 'Sensation present, including S4–S5, but no motor function'],
    ['C · incomplete', 'Motor function present; more than half of the key muscles have a strength grade below 3 (0–2)'],
    ['D · incomplete', 'Motor function present; at least half of the key muscles have a strength grade of 3 or higher'],
    ['E · normal', `Sensation and motor function normal ${K8(1122)}`]
  ])}
  <p>Surgical decompression is performed <strong>within the first 24 hours</strong> and is associated with a better neurological outcome. ${K8(1122)} Spinal shock and autonomic hyperreflexia: <a href="#/dersler/klinik/09b">Spinal cord injury</a>.</p>
  <h3>Circulation</h3>
  <ul>
    <li><strong>Neurogenic shock:</strong> sympathetic outflow is cut off, and unopposed vagal tone causes hypotension and bradycardia. Miller gives the risk of severe cardiovascular instability in lesions above T7 as 85%. ${K8(1122)}</li>
    <li><strong>The target in Miller</strong> is to keep MAP above 85–90 mmHg for the first 7 days. Cardiac output monitoring guides fluid therapy. ${K8(1122)}</li>
    <li><strong>Do not give:</strong> hypotonic fluids such as 5% dextrose, lactated Ringer’s and 0.45% saline may increase cord oedema. ${K8(1122)}</li>
    <li><strong>Vasopressor:</strong> dopamine or noradrenaline, with α₁ and β₁ effects. Dobutamine is usually unsuitable because of its β₂ and vasodilator effects. ${K8(1122)}</li>
    <li><strong>Life-threatening bradycardia:</strong> a pacemaker is considered. ${K8(1122)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The 7-day target in the book reflects the older approach. ${K8(1122)} The 2024 guideline on acute traumatic spinal cord injury makes a weak recommendation to raise MAP to at least 75–80 mmHg for 3–7 days and to avoid actively raising it above 90–95 mmHg.</div>
  <h3>Respiration</h3>
  <p>The diaphragm is supplied by the phrenic nerve (C3–C5), the intercostals by the thoracic nerves, the sternocleidomastoid by the 11th cranial nerve and the scalenes by the cervical plexus. Even in a lesion below C5, loss of intercostal and abdominal muscle function may cause respiratory failure. Bowel atony and distension due to sympathectomy strain the diaphragm further. ${K8(1122)}</p>
  <p>In a complete cervical lesion, functional residual capacity falls abruptly and the chest wall cannot be stabilised; acute respiratory failure is common. Do not delay intubation, since hypoxia worsens the outcome. Start weaning early; if it goes poorly, tracheostomy reduces ventilator days and sedation and eases clearance of secretions. ${K8(1122)}</p>
  <h3>Thrombosis and neuroprotection</h3>
  <p>Pooling reduces leg blood flow and raises the risk of thromboembolism. Prophylaxis is started within the first <strong>72 hours</strong>; an inferior vena cava filter is not suitable for prophylaxis. ${K8(1122)}</p>
  <p>High-dose methylprednisolone, GM-1 ganglioside, riluzole, fibroblast growth factor, minocycline and magnesium have not improved outcome in large trials. Early mild hypothermia is promising but unconfirmed. ${K8(1122)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Mark each statement separately as true or false.</p>
  <div data-viz="mtf" data-q="yb07a-1"></div>
  <div data-viz="mtf" data-q="yb07a-2"></div>
  <div data-viz="mtf" data-q="yb07a-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb07a-p2">
  <h2>Part II · SOE · Intensive care</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>In severe TBI before intubation, GCS is 3–8, CT shows compressed cisterns, a midline shift of 0–5 mm and no high or mixed density lesion larger than 25 mL. ICP is &gt;22 mmHg, CPP &lt;60 mmHg and PbtO₂ &lt;15 mmHg. How do you proceed? ${K8('1116, 1118, 1120–1121')}</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Classify:</strong> GCS 3–8 is the range of severe TBI. Compressed cisterns, a 0–5 mm shift and no lesion larger than 25 mL mean Marshall diffuse injury III. ${K8(1120)}</li>
    <li><strong>Calculate:</strong> CPP = MAP − ICP. The value is below the target of 60–70 mmHg. Confirm that the transducer is zeroed at the level of the tragus. ${K8(1116)}</li>
    <li><strong>Check immediately:</strong> pupils, head elevated to 30° and in a neutral position, adequate sedation, fever, fluid status, age-adjusted systolic pressure, intubation and PaO₂ &gt;80 mmHg. ${K8('1115, 1121')}</li>
    <li><strong>Lower ICP:</strong> drain CSF if the ventricle can be identified. Consider mannitol or hypertonic saline. Hyperventilation (PaCO₂ 30–35 mmHg) is only a short bridge and may reduce oxygen delivery. ${K8(1121)}</li>
    <li><strong>Interpret PbtO₂:</strong> below 15 mmHg suggests local ischaemia. Below 10 mmHg is the range of severe ischaemia. Evaluate ventilation, ICP, CPP, haemoglobin and sedation. If necessary, test the probe with 100% oxygen for 2 minutes. ${K8(1118)}</li>
    <li><strong>Refractory intracranial hypertension:</strong> use a barbiturate under EEG monitoring; discuss decompressive craniectomy with its benefit and the risk of survival with severe disability. Do not recommend steroids or prophylactic hypothermia. ${K8(1121)}</li>
    <li><strong>Support:</strong> glucose 110–150 mg/dL, early enteral feeding, mechanical prophylaxis with heparin timed according to bleeding risk, continuous EEG. ${K8('1115, 1119, 1122')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the intracranial elastance curve: volume on the horizontal axis, pressure on the vertical. For two equal ΔV, show ΔP₁ and ΔP₂, then add the cycle hypotension → vasodilatation → CBV ↑ → ICP ↑ → CPP ↓. ${K8('1112, 1114')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> What does an SjvO₂ &gt;75% suggest, and why does it miss focal ischaemia? ${K8(1118)} What would a high lactate/pyruvate ratio with normal pyruvate and glucose suggest? ${K8(1119)} Would you use ketamine in an intubated patient? ${K8(1122)} How would your MAP target and fluid choice change with a coexisting complete cervical lesion? ${K8(1122)}</div>
</section>

<section class="wrap blk ders-sec" id="yb07a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Treat at ICP &gt;22 mmHg, with a CPP target of 60–70 mmHg; MAP is zeroed at the level of the tragus. ${K8('1116, 1121')}</li>
    <li>The ventricular catheter is the gold standard and drains CSF; a microtransducer measures pressure only in its own compartment. ${K8(1116)}</li>
    <li>SjvO₂ is a global measure (normal range 55–75%) and PbtO₂ is a local measure (normal range 20–45 mmHg); NIRS is a good trend monitor in systemic hypoperfusion. ${K8('1118–1119')}</li>
    <li>A high lactate/pyruvate ratio with low glucose and pyruvate indicates substrate insufficiency; with normal glucose and pyruvate it indicates a non-ischaemic cause. ${K8(1119)}</li>
    <li>In the brain, water follows the osmolar gradient: a fall of 4–5 mOsm/kg increases oedema. ${K8(1114)}</li>
    <li>In TBI, no steroids and no prophylactic hypothermia; hyperventilation is only a bridge; Miller does not recommend suxamethonium, nitrous oxide and etomidate. ${K8('1121–1122')}</li>
    <li>In spinal cord injury, decompression is performed within the first 24 hours and thromboprophylaxis within the first 72 hours. For the MAP target, see the Atlas note in the spinal cord section. ${K8(1122)}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="07a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/yogun/06b">← ECMO mechanics, gas exchange physiology, cannulation, anticoagulation and weaning</a>
    <a href="#/dersler/yogun/07b">Next: SAH/vasospasm, ICH, status epilepticus, GBS/MG crisis, CNS infections and brain death →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Intensive care', onermeler });

  VERI.sorular['yb07a-1'] = soru(1, 'Regarding intracranial pressure, fluid balance and general care:', 'K8 C2 B84 · Physiology and care', [
    { t: 'When the blood–brain barrier is intact, water movement across cerebral capillaries is determined mainly by plasma oncotic pressure.', d: false, n: 'False. The determinant is the total osmolar gradient; the contribution of oncotic pressure is only about 1 mOsm/kg [[K8 C2 s. 1114]].' },
    { t: 'When calculating cerebral perfusion pressure, the zero point of mean arterial pressure is at the level of the tragus of the ear.', d: true, n: 'True. CPP is the difference between MAP zeroed at the level of the tragus and ICP [[K8 C2 s. 1116]].' },
    { t: 'The measured osmolality of lactated Ringer’s is lower than that of plasma.', d: true, n: 'True. The mean measured value is 257 mOsm/kg in lactated Ringer’s and 288 in plasma [[K8 C2 s. 1115]].' },
    { t: 'According to Miller, the recommended blood glucose target in a brain-injured intensive care patient is 80–120 mg/dL.', d: false, n: 'False. This tight target increased hypoglycaemia and did not improve outcome; the recommended range is 110–150 mg/dL [[K8 C2 s. 1115]].' },
    { t: 'In brainstem compression at the foramen magnum, bilateral fixed pupils and systemic hypertension are seen.', d: true, n: 'True. Cerebellar descent is also accompanied by tachycardia or bradycardia [[K8 C2 s. 1112]].' }
  ]);

  VERI.sorular['yb07a-2'] = soru(2, 'Regarding advanced neuromonitoring:', 'K8 C2 B84 · Monitoring', [
    { t: 'A jugular venous oxygen saturation above 75% suggests hyperaemia or stroke and is associated with a poor outcome.', d: true, n: 'True. The normal range is 55–75%; both high and low values are associated with a poor outcome [[K8 C2 s. 1118]].' },
    { t: 'Jugular venous oximetry shows focal ischaemia more reliably than a brain tissue oxygen probe.', d: false, n: 'False. SjvO₂ reflects the global venous average and is at times insensitive to focal changes; PbtO₂ is measured in the tissue at risk [[K8 C2 s. 1118]].' },
    { t: 'In microdialysis, a high lactate/pyruvate ratio with normal pyruvate and glucose is specific for a severe reduction in substrate delivery.', d: false, n: 'False. This pattern points to a non-ischaemic cause such as mitochondrial dysfunction; with reduced delivery, pyruvate and glucose are low [[K8 C2 s. 1119]].' },
    { t: 'The Lindegaard ratio helps determine whether high flow velocity in the middle cerebral artery is due to vasospasm or hyperaemia.', d: true, n: 'True. The middle cerebral artery velocity is compared with the extracranial carotid velocity [[K8 C2 s. 1117]].' },
    { t: 'A parenchymal microtransducer is the gold standard of ICP monitoring because it measures global ICP.', d: false, n: 'False. A microtransducer measures pressure only in the compartment in which it lies; the gold standard is the ventricular catheter [[K8 C2 s. 1116]].' }
  ]);

  VERI.sorular['yb07a-3'] = soru(3, 'Regarding treatment of severe traumatic brain injury and spinal cord injury:', 'K8 C2 B84 · TBI and spinal cord', [
    { t: 'In traumatic brain injury, high-dose steroids improve survival because they lower ICP.', d: false, n: 'False. In a study of more than 10,000 patients, mortality and morbidity were adversely affected; steroids are not recommended [[K8 C2 s. 1121]].' },
    { t: 'In an intubated and ventilated patient with traumatic brain injury, ketamine has no adverse effect on ICP.', d: true, n: 'True. The potential contraindication relates to the risk of a rise in ICP; this effect is not seen in an intubated, ventilated patient [[K8 C2 s. 1122]].' },
    { t: 'Phenytoin reduces seizures in the first week after trauma but does not prevent late post-traumatic seizures.', d: true, n: 'True. Late seizures are not responsive to prophylactic interventions [[K8 C2 s. 1122]].' },
    { t: 'The 9th edition of Miller recommends maintaining MAP above 85–90 mmHg for the first 7 days after acute spinal cord injury.', d: true, n: 'True. This is the older target reported in the book. For the current approach, see the Atlas note in the spinal cord section [[K8 C2 s. 1122]].' },
    { t: 'Respiratory failure can also develop in spinal cord injury below the C5 level.', d: true, n: 'True. Paralysis of the intercostal and abdominal muscles reduces the efficiency of the diaphragm [[K8 C2 s. 1122]].' }
  ]);
})();
