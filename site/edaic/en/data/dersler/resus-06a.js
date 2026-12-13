VERI.sorular = VERI.sorular || {};
VERI.sorular['rs06a-1'] = {
  no: 1, kok: 'Burn shock and inhalation injury', kagit: 'Paper B · Resuscitation', kaynak: '[[K8 C2 s. 1188–1191]]',
  onermeler: [
    { t: 'For cardiac output to fall, marked plasma loss must develop first.', d: false, n: 'Cardiac output can fall before volume loss becomes evident. [[K8 C2 s. 1189]]' },
    { t: 'Most of the loss due to imbibition occurs in the first 3–4 h.', d: true, n: 'Early fluid loss due to imbibition is shorter-lived than the pronounced loss due to increased permeability. [[K8 C2 s. 1189]]' },
    { t: 'Protein loss in distant, undamaged tissue is equivalent to that in the burn bed.', d: false, n: 'In distant intact tissue, crystalloid loss is not accompanied by protein. [[K8 C2 s. 1188]]' },
    { t: 'A normal FOB excludes alveolar injury.', d: false, n: 'Endoscopy may underestimate parenchymal injury. [[K8 C2 s. 1191]]' },
    { t: 'Lung injury can develop after scalding even without smoke inhalation.', d: true, n: 'The systemic effects of a skin burn can produce similar bronchoscopic findings. [[K8 C2 s. 1190]]' }
  ]
};
VERI.sorular['rs06a-2'] = {
  no: 2, kok: 'Lund–Browder and fluids in children', kagit: 'Paper B · Resuscitation', kaynak: '[[K8 C2 s. 1194–1196]]',
  onermeler: [
    { t: 'In the first year the head accounts for 19%.', d: true, n: 'In adults, the proportion accounted for by the same region falls to 7%. [[K8 C2 s. 1195]]' },
    { t: 'The share of one thigh decreases from the first year to adulthood.', d: false, n: 'The share rises from 5.5% to 9.5%. [[K8 C2 s. 1195]]' },
    { t: 'The share of each foot stays at 3.5% across the age groups.', d: true, n: 'The foot is among the regions whose share does not change with age. [[K8 C2 s. 1195]]' },
    { t: 'The daily maintenance fluid requirement for a 28 kg child is 1660 mL.', d: true, n: 'The contributions of the three weight bands are 1000, 500 and 160 mL. [[K8 C2 s. 1196]]' },
    { t: 'When estimating the size of a small burn, the 0.5% allowance for the palm includes the fingers.', d: false, n: 'This estimate is made with the fingers excluded. [[K8 C2 s. 1194]]' }
  ]
};
VERI.sorular['rs06a-3'] = {
  no: 3, kok: 'Special injuries', kagit: 'Paper B · Resuscitation', kaynak: '[[K8 C2 s. 1197–1199]]',
  onermeler: [
    { t: 'After electrical injury, normal cardiac enzyme levels rule out damage to the cardiac conduction system.', d: false, n: 'Cardiac enzyme levels may be normal despite damage to the cardiac conduction system. [[K8 C2 s. 1197]]' },
    { t: 'While myoglobinuria persists, the urine output target may be 1–2 mL/kg/h.', d: true, n: 'Once the pigment has cleared, the target can be lowered to 1 mL/kg/h. [[K8 C2 s. 1197]]' },
    { t: 'Attempts to neutralise the chemical may release additional heat.', d: true, n: 'For this reason dilution is essential for most chemicals. [[K8 C2 s. 1198]]' },
    { t: 'In frostbite, loss of sensation despite prolonged normothermia suggests a poor prognosis.', d: true, n: 'Failure of sensation to return after rewarming is an unfavourable sign. [[K8 C2 s. 1198]]' },
    { t: 'Exactly 30% epidermal detachment falls in the overlap group.', d: true, n: 'For TEN, detachment must exceed 30%. [[K8 C2 s. 1198]]' }
  ]
};

SAYFALAR['dersler/resus/06a'] = {
  grup: 'dersler', eyebrow: 'Resuscitation · Chapter 6 · Lesson 06a · Miller supplement',
  baslik: 'Burn pathophysiology, inhalation injury and bronchoscopy, Lund–Browder/fluid targets and special burns (electrical, hydrofluoric acid, SJS/TEN)',
  lede: 'Where does intravascular fluid go in the first hours? How reassuring are normal-looking bronchi? In which patient does the surface area underestimate fluid needs?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
<button type="button" data-scroll="rs06a-sok"><span>01</span>Burn shock</button>
<button type="button" data-scroll="rs06a-basinc"><span>02</span>Imbibition</button>
<button type="button" data-scroll="rs06a-kacak"><span>03</span>Capillary leak</button>
<button type="button" data-scroll="rs06a-fob"><span>04</span>Inhalation and FOB</button>
<button type="button" data-scroll="rs06a-destek"><span>05</span>Respiratory support</button>
<button type="button" data-scroll="rs06a-eskar"><span>06</span>Primary survey and referral</button>
<button type="button" data-scroll="rs06a-alan"><span>07</span>Wound map</button>
<button type="button" data-scroll="rs06a-yas"><span>08</span>Area by age</button>
<button type="button" data-scroll="rs06a-idame"><span>09</span>Maintenance in children</button>
<button type="button" data-scroll="rs06a-hedef"><span>10</span>Fluid targets</button>
<button type="button" data-scroll="rs06a-elektrik"><span>11</span>Electrical injury</button>
<button type="button" data-scroll="rs06a-kimya"><span>12</span>Chemical burns and HF</button>
<button type="button" data-scroll="rs06a-donma"><span>13</span>Frostbite</button>
<button type="button" data-scroll="rs06a-ten"><span>14</span>SJS and TEN</button>
<button type="button" data-scroll="rs06a-p1"><span>15</span>Part I</button>
<button type="button" data-scroll="rs06a-p2"><span>16</span>Part II</button>
<button type="button" data-scroll="rs06a-ozet"><span>17</span>Summary</button>
</nav>
<section class="wrap blk ders-sec rs06a-ders" id="rs06a-sok">
<h2>Why does cardiac output not recover immediately once intravascular volume is restored?</h2>
<p class="intro">Burn shock is a form of ischaemia–reperfusion injury. [[K8 C2 s. 1188]] Early on, both intravascular volume and cardiac output fall. [[K8 C2 s. 1188]]</p>
<div class="viz"><div class="viz-head"><h3>Left ventricle and forward flow · schematic</h3></div><div data-viz="rs06a_sok"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The flow trace, heart rate and arteriolar diameter are schematic. They show the direction of change between the phases. [[K8 C2 s. 1189–1190]]</p></div>
<p>Severe burn shock has both hypovolaemic and distributive components. [[K8 C2 s. 1189]] Catecholamines, antidiuretic hormone and haemoconcentration worsen the picture by raising systemic vascular resistance (SVR). [[K8 C2 s. 1189]] Cardiac output can fall before plasma volume drops markedly, and it can remain low even when volume is restored. [[K8 C2 s. 1189]]</p>
<table class="tbl">
<thead><tr><th>Phase</th><th>Circulation and metabolism</th></tr></thead><tbody>
<tr><th scope="row">First 24–48 h · ebb</th><td>Fluid is rapidly lost from the vessels. [[K8 C2 s. 1188]] The large volumes needed to reperfuse the organs dilute the plasma proteins. [[K8 C2 s. 1188]] Untreated shock is fatal. [[K8 C2 s. 1188]]</td></tr>
<tr><th scope="row">Usually 24–36 h</th><td>Isovolumetric relaxation slows, and contractile force and left ventricular diastolic compliance decrease. [[K8 C2 s. 1189]] The impairment is most marked when 40% of total body surface area (TBSA) is burned and contributes to multiple organ failure and death. [[K8 C2 s. 1189]]</td></tr>
<tr><th scope="row">About 48 h after successful resuscitation · flow</th><td>Molecules released by damaged tissue (DAMPs) can start systemic inflammation even without infection. [[K8 C2 s. 1188]] Cardiac output, oxygen consumption, muscle protein breakdown and temperature rise. [[K8 C2 s. 1188]] Hypermetabolism can persist for months or even years after the wound has closed. [[K8 C2 s. 1188]]</td></tr>
<tr><th scope="row">Usually day 3–4</th><td>Cardiac output exceeds 1.5 times normal and the metabolic rate rises to about 1.5 times its basal value. [[K8 C2 s. 1190]] As liver and kidney blood flow increase, the flow-dependent elimination of some antibiotics and anaesthetics may change. [[K8 C2 s. 1190]]</td></tr>
</tbody></table>
<p>At the transition to the hyperkinetic phase (48–72 h), vascular permeability and SVR decrease and heart rate rises. [[K8 C2 s. 1189–1190]] Sepsis can raise cardiac output further and lower SVR. [[K8 C2 s. 1189–1190]]</p>
<p>Hyperglycaemia is also part of the late response. [[K8 C2 s. 1186]]</p>
<h3>After the wound has closed</h3>
<p>The annual figures that Miller cites are about 11 million presentations and more than 265,000 deaths worldwide. [[K8 C2 s. 1187]] More than 95% of cases are in low- and middle-income countries. [[K8 C2 s. 1187]] For the US, it reports about 486,000 treatments, 40,000 admissions and 3275 deaths. [[K8 C2 s. 1187]]</p>
<p>Insulin resistance, neuromuscular impairment, pain and itch can persist for years. [[K8 C2 s. 1187]] Infection and cardiomyopathy can lead to readmission. [[K8 C2 s. 1187]] Care that extends from the first hospital to the burn centre may require repeated operations, frequent dressings and long rehabilitation. [[K8 C2 s. 1187]]</p>
<p>Early life support and referral, better resuscitation, early excision and grafting, anaesthesia, intensive care, infection management, nutrition and mental health support have improved outcomes. [[K8 C2 s. 1187]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-basinc">
<h2>Why does fluid loss accelerate in the first hours?</h2>
<p class="intro">Burned tissue draws in more fluid than increased permeability can explain. [[K8 C2 s. 1188]]</p>
<div class="viz"><div class="viz-head"><h3>Interstitial pressure · approximate curves from Figure 87.1</h3></div><div data-viz="rs06a_basinc"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curves are read approximately from Figure 87.1. The arrows show the effect of negative pressure schematically and do not measure oedema volume. [[K8 C2 s. 1188]]</p></div>
<p><b>Negative imbibition pressure</b> draws water or crystalloid into tissue, increasing its volume independently of hydrostatic and osmotic effects. [[K8 C2 s. 1188]] Laboratory measurements of −25 to −50 mmHg confirmed the pressure drop proposed by Arturson in 1960, and in vivo experiments supported this finding. [[K8 C2 s. 1188]]</p>
<p>Heat may impair the function of the integrins that regulate interstitial pressure. [[K8 C2 s. 1188]] The larger the burn, the more marked the early pressure drop. [[K8 C2 s. 1188]] Giving more fluid can enhance the initial fluid uptake and leakage, thereby increasing fluid requirements. [[K8 C2 s. 1188]]</p>
<table class="tbl">
<thead><tr><th>Time</th><th>Predominant change</th></tr></thead><tbody>
<tr><th scope="row">First 3–4 h</th><td>Most of the loss due to imbibition takes place. [[K8 C2 s. 1189]]</td></tr>
<tr><th scope="row">First 8–10 h</th><td>According to human studies, loss due to increased permeability begins with the injury and is marked in this interval. [[K8 C2 s. 1189]] If there is no sepsis, a milder effect can persist with systemic inflammation even beyond 48 h. [[K8 C2 s. 1189]]</td></tr>
<tr><th scope="row">First 12–16 h</th><td>Fluid replacement may lag behind early losses, particularly with crystalloid-only regimens. [[K8 C2 s. 1189]] The patient may remain in controlled hypovolaemia. [[K8 C2 s. 1189]]</td></tr>
<tr><th scope="row">24–48 h</th><td>Most intravascular loss ends while tissue oedema reaches its peak. [[K8 C2 s. 1188–1189]]</td></tr>
<tr><th scope="row">Up to day 7–14</th><td>Oedema fluid slowly returns to the circulation and is excreted in the urine. [[K8 C2 s. 1189]] The duration depends on the extent of the burn. [[K8 C2 s. 1189]] During this time, hypervolaemia can impair lung function. [[K8 C2 s. 1189]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-kacak">
<h2>Do the burn bed and distant tissue lose the same thing?</h2>
<p class="intro">In the burned area, protein is lost together with crystalloid, whereas in intact distant tissue protein stays within the vessel. [[K8 C2 s. 1188]]</p>
<div class="viz"><div class="viz-head"><h3>Passage of fluid and protein across the venule wall · schematic</h3></div><div data-viz="rs06a_kacak"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Under magnification, follow the passage between the endothelial cells. Particle sizes, numbers and speeds are schematic. [[K8 C2 s. 1188–1189]]</p></div>
<p>Even in a burn involving only 5% of TBSA, an immediate rise in permeability can cause blistering. [[K8 C2 s. 1188]] Continuous cytokine release dilates the vessels and raises the hydrostatic pressure of the microcirculation. [[K8 C2 s. 1188]]</p>
<p>Follow fluid filtration (Jv) with the relationship <b>Jv = Kf × [(Pc − Pi) − σ × (πc − πi)]</b>. [[K8 C2 s. 1188]] Kf is the filtration coefficient and σ is the reflection coefficient. [[K8 C2 s. 1188]] P denotes hydrostatic pressure, π osmotic pressure, c the capillary and i the interstitium. [[K8 C2 s. 1188]]</p>
<ul>
<li><b>Hydrostatic difference</b> · Kf can exceed 20 times normal, Pc rises and Pi falls. [[K8 C2 s. 1188–1189]]</li>
<li><b>Protein distribution</b> · With the leak, πc falls and πi rises. [[K8 C2 s. 1189]] The effect appears stronger at the venular end. [[K8 C2 s. 1189]] Most of the proteins lost are small, but large proteins are also lost. [[K8 C2 s. 1189]]</li>
<li><b>Albumin</b> · Increased permeability, protein loss and dilution by resuscitation lower serum albumin. [[K8 C2 s. 1189]] Newly synthesised acute-phase proteins also contribute to intravascular oncotic pressure. [[K8 C2 s. 1189]]</li>
</ul>
<p>Serotonin, nitric oxide, thromboxanes, prostaglandins, reactive oxygen species, proinflammatory cytokines and leucocytes may play a role in the leak. [[K8 C2 s. 1189]] Coagulation and complement are also activated early. [[K8 C2 s. 1189]]</p>
<h3>Why is there no fixed time to start colloid therapy?</h3>
<p>Even in a person without a burn, only about 20% of crystalloid stays in the vessels. [[K8 C2 s. 1189]] A high volume can lower oncotic pressure and increase the loss. [[K8 C2 s. 1189]] On the other hand, colloid given while the protein leak continues can also increase tissue oedema. [[K8 C2 s. 1189]]</p>
<p>The large protein loss is the rationale for colloid rescue, an approach that aims to reduce colloid and fluid loss together. [[K8 C2 s. 1189]] The duration of the regional leak is uncertain. [[K8 C2 s. 1189]] According to Miller, the assumption of giving crystalloid alone for the first 24 h is no longer valid, and most burn physicians find it appropriate to start colloid after 8–12 h to reduce the total volume. [[K8 C2 s. 1189]]</p>
<p>Early albumin has also been tried to limit excess volume. [[K8 C2 s. 1197]] In the more common approach, colloid rescue starts at 12–24 h, when capillary integrity is thought to have returned. [[K8 C2 s. 1197]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-fob">
<h2>What does bronchoscopy show and what does it miss?</h2>
<p class="intro">A normal fibreoptic bronchoscopy (FOB) does not exclude alveolar injury. [[K8 C2 s. 1191]]</p>
<div class="viz"><div class="viz-head"><h3>Bronchial lumen · schematic endoscopic view</h3></div><div data-viz="rs06a_fob"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic bronchoscopy images illustrate different findings. The options do not form a grading scale. [[K8 C2 s. 1191]]</p></div>
<p>Inhalation injury determines prognosis together with age and burn area. [[K8 C2 s. 1190]] Duration of exposure alone does not explain severity. [[K8 C2 s. 1190]] The inhaled substances, the skin burn and the individual response also matter. [[K8 C2 s. 1190]]</p>
<table class="tbl">
<thead><tr><th>Injury</th><th>Mechanism and consequence</th></tr></thead><tbody>
<tr><th scope="row">Upper airway · heat or steam</th><td>The face, tongue, epiglottis and glottis may swell. [[K8 C2 s. 1190]] Scalding of the epiglottis can mimic epiglottitis. [[K8 C2 s. 1190]] Heat exchange in the nasopharynx and oropharynx and reflex laryngeal closure partly protect the lower airway from direct heat. [[K8 C2 s. 1190]]</td></tr>
<tr><th scope="row">Subglottic airway and alveoli · chemicals</th><td>Mediators are released through epithelial and endothelial injury, and oedema forms in the distal bronchi and alveoli. [[K8 C2 s. 1190]] Free radicals released by neutrophils amplify inflammation. [[K8 C2 s. 1190]] Secretions containing protein and necrotic debris accumulate when ciliary transport is impaired and form plugs. [[K8 C2 s. 1190]]</td></tr>
<tr><th scope="row">Systemic effect</th><td>Carbon monoxide (CO) and cyanide together can worsen tissue hypoxia. [[K8 C2 s. 1190–1191]] Miller considers hyperbaric oxygen in a patient with serious neurological involvement and HbCO &gt;50%, without extensive burns or serious lung injury, who does not improve with high-flow oxygen. [[K8 C2 s. 1190]] For diagnosis and antidotes, see the <a href="#/dersler/yogun/04a">smoke inhalation</a> lesson. [[K8 C2 s. 1190–1191]]</td></tr>
</tbody></table>
<p>Loss of surfactant or obstruction of small airways can collapse the alveoli. [[K8 C2 s. 1190]] Bacterial clearance is impaired. [[K8 C2 s. 1190]] Bronchospasm, atelectasis and pneumonia impair ventilation/perfusion matching, gas exchange and compliance. [[K8 C2 s. 1190]]</p>
<p>Even in a scald patient who has not inhaled smoke, systemic inflammation, fluids and infection can cause similar bronchoscopic findings. [[K8 C2 s. 1190]]</p>
<h3>From the history to reassessment</h3>
<ul>
<li>Ask whether exposure occurred in an enclosed space, how long it lasted and whether there was loss of consciousness at the scene or extensive skin injury from burns. [[K8 C2 s. 1191]] Look for facial burns, singed nasal hairs, hoarseness, sooty sputum, and redness and swelling of the oropharynx. [[K8 C2 s. 1191]]</li>
<li>Dyspnoea, tachypnoea, wheeze and a fall in saturation suggest lower airway involvement. [[K8 C2 s. 1191]] In upper airway narrowing, stridor, marked respiratory effort and cyanosis may indicate the critical stage. [[K8 C2 s. 1191]]</li>
<li>A high carboxyhaemoglobin (HbCO) level suggests significant exposure. [[K8 C2 s. 1190]] If oxygen was given during transport, a low value can be misleading. [[K8 C2 s. 1190]] PaO₂ and pulse oximetry do not show the effect of CO, so CO-oximetry is needed. [[K8 C2 s. 1190]]</li>
<li>High anion gap metabolic acidosis despite adequate oxygen delivery suggests cyanide poisoning. [[K8 C2 s. 1191]] Lactic acidosis is not specific to cyanide. [[K8 C2 s. 1191]] Because the half-life of cyanide in the blood is about 1 h, a late sample makes the diagnosis difficult. [[K8 C2 s. 1191]]</li>
<li>Although the initial chest radiograph is insensitive, it provides a comparison for later films. [[K8 C2 s. 1191]] CT, pulmonary function tests and xenon scanning may help. [[K8 C2 s. 1191]] Virtual bronchoscopy is rarely used. [[K8 C2 s. 1191]]</li>
<li>FOB is not needed if subglottic injury is not expected. [[K8 C2 s. 1191]] Predicting prognosis from the appearance of the mucosa is controversial. [[K8 C2 s. 1191]] Repeat the examination at intervals as needed or if the patient's condition deteriorates. [[K8 C2 s. 1191]] Miller regards the PaO₂/FiO₂ ratio as the most reliable measure for assessing the effect after resuscitation has begun. [[K8 C2 s. 1191]]</li>
<li>Examine the larynx before passing the tube and document any abnormal findings. [[K8 C2 s. 1191]] Early laryngology input can change the tracheostomy decision and may reduce long-term morbidity. [[K8 C2 s. 1191]]</li>
</ul>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-destek">
<h2>How is the airway protected while oedema progresses?</h2>
<p class="intro">Supraglottic oedema can peak a few hours after fluids are started and can last for days. [[K8 C2 s. 1191]]</p>
<div class="viz"><div class="viz-head"><h3>Head elevation and oxygen by mask</h3></div><div data-viz="rs06a_destek"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Children are at high risk of obstruction because of their small airways. Patients with circumferential neck burns are also at high risk. [[K8 C2 s. 1192]] Suction secretions and clear the bronchi frequently. [[K8 C2 s. 1192]] When inhalation injury is added to a skin burn, fluid requirements may increase. [[K8 C2 s. 1192]] When adequate diuresis is achieved (generally 0.5–1 mL/kg/h), inhalation injury alone is not a reason for additional fluid. [[K8 C2 s. 1192]]</p>
<ul>
<li><b>Close observation.</b> Sit the patient upright, ensure frequent assessment by an experienced anaesthetist and avoid excess fluid. [[K8 C2 s. 1191]]</li>
<li><b>If patency is threatened,</b> intubation or tracheostomy is required. [[K8 C2 s. 1191]] Intubation becomes harder as the swelling progresses. [[K8 C2 s. 1191]] Anticipated obstruction, impaired oxygenation or ventilation, and neurological deterioration due to hypoxia or CO poisoning are grounds for early intubation. [[K8 C2 s. 1191]]</li>
<li><b>If transport will be prolonged,</b> intubating beforehand appears safer given the risk of respiratory distress en route. [[K8 C2 s. 1193]] Even so, precautionary intubation is done only with a clear indication. [[K8 C2 s. 1191]] Symptomatic injury, stridor, oedema seen on laryngoscopy, upper airway trauma, altered consciousness or respiratory distress favour securing the airway early. [[K8 C2 s. 1193]]</li>
<li><b>Mild injury, very little oedema.</b> In a selected patient with good compliance who can cough and protect the airway, non-invasive ventilation (NIV) can prevent intubation or provide support after extubation. [[K8 C2 s. 1192]]</li>
<li><b>Facial burn or risk of obstruction.</b> NIV requiring a tight mask should not be used. [[K8 C2 s. 1192]] It can mask progressive obstruction. [[K8 C2 s. 1192]] Opioids and sedatives depress respiration and make application difficult. [[K8 C2 s. 1192]]</li>
</ul>
<p>NIV can make speaking, coughing and expectoration easier and reduce the need for sedation. [[K8 C2 s. 1192]] It offers the chance to avoid tube-related trauma, ulceration and ventilator-associated pneumonia. [[K8 C2 s. 1192]]</p>
<p>High-flow nasal oxygen washes out the nasopharyngeal dead space with humidified flow exceeding minute ventilation and reduces the work of breathing and of conditioning the gas. [[K8 C2 s. 1192]] It provides some positive pressure, but data in inhalation injury are limited. [[K8 C2 s. 1192]]</p>
<h3>Protecting the parenchyma</h3>
<p>Monitor recovery with blood gases and imaging. [[K8 C2 s. 1192]] Intubation may be needed when the work of breathing increases or gas exchange deteriorates. [[K8 C2 s. 1192]] Because systemic inflammation, oedema and sepsis also contribute to the failure, it is difficult to isolate the independent effect of inhalation. [[K8 C2 s. 1192]]</p>
<table class="tbl">
<thead><tr><th>Option</th><th>Miller's assessment</th></tr></thead><tbody>
<tr><th scope="row">Initial invasive ventilation settings</th><td>A tidal volume of 5–8 mL/kg predicted body weight, a plateau pressure &lt;28 cmH₂O and a positive end-expiratory pressure that keeps the alveoli open and provides oxygenation are recommended. [[K8 C2 s. 1192]]</td></tr>
<tr><th scope="row">Pressure limit</th><td>Unless there is suspected intracranial hypertension with neurological injury, permissive hypercapnia can be considered, keeping PaCO₂ &lt;60 mmHg. [[K8 C2 s. 1192]]</td></tr>
<tr><th scope="row">Severe ARDS</th><td>The prone position can improve oxygenation. [[K8 C2 s. 1192]] Evidence in favour of low tidal volume comes from ARDS studies. [[K8 C2 s. 1192]] There are conflicting data on its application to children. [[K8 C2 s. 1192]]</td></tr>
<tr><th scope="row">Rescue</th><td>High-frequency percussive or oscillatory ventilation can facilitate clearance of secretions, but an outcome benefit has not been proven. [[K8 C2 s. 1192]] Inhalation-specific evidence for ECMO in refractory hypoxaemia is insufficient. [[K8 C2 s. 1192]]</td></tr>
</tbody></table>
<p>There is no consensus on the best method. [[K8 C2 s. 1192]] High pressure causes barotrauma, overdistension causes volutrauma, repeated opening and closing cause atelectrauma, and the cytokine response causes biotrauma. [[K8 C2 s. 1192]] Prevent ventilator-associated pneumonia. [[K8 C2 s. 1192]] A bronchodilator may help in bronchospasm, and bronchoscopy may help with retained secretions and epithelial debris. [[K8 C2 s. 1192]]</p>
<p>Among the non-routine options, aerosolised racemic adrenaline may have bronchodilator, vasoconstrictor and mucolytic effects. [[K8 C2 s. 1192]] Nebulised N-acetylcysteine and heparin can scavenge radicals and dissolve mucus. [[K8 C2 s. 1192]] Inhaled nitric oxide can improve oxygenation and pulmonary haemodynamics through selective vasodilatation in the areas it reaches. [[K8 C2 s. 1192]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-eskar">
<h2>Which finding is urgent in a circumferential burn?</h2>
<p class="intro">Circumferential burns of the neck and trunk can impair breathing, and in a limb they can impair perfusion. [[K8 C2 s. 1193]]</p>
<div class="viz"><div class="viz-head"><h3>Perfusion under the eschar · schematic cross-section</h3></div><div data-viz="rs06a_eskar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The schematic cross-section and flow trace show the change in perfusion. The gap in the ring does not indicate the incision site. [[K8 C2 s. 1193]]</p></div>
<p>More than 5% of those presenting to a burn centre have additional trauma. [[K8 C2 s. 1193]] From the scene onward, apply the <a href="#/dersler/resus/01a">multiple-trauma assessment</a> and treat life-threatening problems as you identify them. [[K8 C2 s. 1193]]</p>
<ul>
<li><b>Breathing.</b> Secure the airway first and recognise coma quickly. [[K8 C2 s. 1193]] Assess the lungs, chest wall and diaphragm by breath sounds, rate and depth. [[K8 C2 s. 1193]] With circumferential constriction, bedside escharotomy may be needed. [[K8 C2 s. 1193]]</li>
<li><b>Circulation.</b> Monitor pulse, pressure and oximetry continuously. [[K8 C2 s. 1193]] Look at the colour of unburned skin and the perfusion of all limbs. [[K8 C2 s. 1193]] If perfusion is impaired in a circumferential burn, perform escharotomy. [[K8 C2 s. 1193]] In an adult, 100–120/min can be expected; a faster pulse suggests hypovolaemia, additional trauma or inadequate analgesia. [[K8 C2 s. 1193]]</li>
<li><b>Access.</b> Choose a wide-bore peripheral cannula for high flow. [[K8 C2 s. 1193]] Ultrasound may help. [[K8 C2 s. 1193]] If needed, access through burned tissue, a central line or intraosseous access can be used. [[K8 C2 s. 1193]] Plan fluids by weight and area. [[K8 C2 s. 1193]]</li>
<li><b>Consciousness and environment.</b> Record the eye, verbal and motor responses with the Glasgow Coma Scale (GCS). [[K8 C2 s. 1193]] Check for trauma, substance use, hypoxia, inhalation injury and pre-existing illness. [[K8 C2 s. 1193]] Undress the patient completely to remove the chemical and the heat source, and limit heat loss with a warm environment and clean drapes. [[K8 C2 s. 1193]]</li>
<li><b>Secondary survey.</b> If additional injury is suspected, consider whole-body CT, focused ultrasound for trauma and echocardiography. [[K8 C2 s. 1193]] Complete the laboratory tests and necessary imaging and insert a urinary catheter and a nasogastric tube. [[K8 C2 s. 1193]] Ask about the mechanism of injury, possible abuse, height, weight, CO exposure, facial burns, allergies, medication and medical history. [[K8 C2 s. 1193]]</li>
</ul>
<h3>Referral after stabilisation</h3>
<p>Early specialist care is associated with better outcomes. [[K8 C2 s. 1194]] When considering referral, distinguish Miller's narrative from the area limits of Box 87.1. [[K8 C2 s. 1193–1194]]</p>
<table class="tbl">
<thead><tr><th>Source</th><th>Area criterion</th></tr></thead><tbody>
<tr><th scope="row">Main text</th><td>The text specifies a partial-thickness burn involving &gt;10% of TBSA or a full-thickness burn of any size. [[K8 C2 s. 1193–1194]]</td></tr>
<tr><th scope="row">Box 87.1</th><td>For second- and third-degree burns, the thresholds are &gt;10% for patients aged under 10 or over 50 and &gt;20% for all other ages. [[K8 C2 s. 1193]] For third-degree burns, an additional threshold of &gt;5% applies at all ages. [[K8 C2 s. 1193]]</td></tr>
</tbody></table>
<p>The criteria for location, agent, comorbidity, trauma, children and social needs are shared with the list in the <a href="#/dersler/resus/03">prehospital</a> lesson. [[K8 C2 s. 1193]]</p>
<p>Burn surgery, anaesthesia, intensive care, nursing, physiotherapy and occupational therapy, pharmacy and nutrition teams work together. [[K8 C2 s. 1194]] Psychological support, exercise, education and vocational counselling support the return to school or work. [[K8 C2 s. 1194]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-alan">
<h2>Which depths count towards the burn area?</h2>
<p class="intro">At the first assessment, record the site and depth of the wound, and include only second- and third-degree burns in the total in Figure 87.2. [[K8 C2 s. 1195]]</p>
<div class="viz"><div class="viz-head"><h3>Lund–Browder · front and back in the adult</h3></div><div data-viz="rs06a_alan"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>On admission, the assessing physician records both the date of the burn and the date of assessment and signs the chart. [[K8 C2 s. 1195]] Cross-hatch second-degree burns and shade in third-degree burns completely. [[K8 C2 s. 1195]] The chart provides an estimate and lacks the precision of a photograph. [[K8 C2 s. 1195]]</p>
<p>Burn area, burn depth and inhalation injury together determine prognosis, the fluid plan, referral and the need for surgery. [[K8 C2 s. 1194]] Make an initial estimate during the primary survey and refine it during the secondary survey. [[K8 C2 s. 1194]] Coagulation and ischaemia can deepen the wound over the first 2–3 days. [[K8 C2 s. 1194]]</p>
<table class="tbl">
<thead><tr><th>Depth</th><th>Distinguishing feature</th></tr></thead><tbody>
<tr><th scope="row">I · epidermis</th><td>Dry, red and very painful to touch. [[K8 C2 s. 1194]] Heals in 3–5 days. [[K8 C2 s. 1194]]</td></tr>
<tr><th scope="row">II superficial · papillary dermis</th><td>Red, weeping, blistered surface that blanches on pressure. [[K8 C2 s. 1194]] Generally heals in less than 2 weeks. [[K8 C2 s. 1194]]</td></tr>
<tr><th scope="row">II deep · reticular dermis</th><td>Dry, yellow or white. [[K8 C2 s. 1194]] May be very painful, and sensation is sometimes lost. [[K8 C2 s. 1194]]</td></tr>
<tr><th scope="row">III · entire dermis</th><td>Dry, leathery, black or white, and does not blanch on pressure. [[K8 C2 s. 1194]] Nerve destruction can initially mask pain. [[K8 C2 s. 1194]] Later, subcutaneous inflammation can cause more pain than a superficial wound. [[K8 C2 s. 1194]]</td></tr>
<tr><th scope="row">IV · beyond the dermis</th><td>Extends to muscle, fascia or bone. [[K8 C2 s. 1194]]</td></tr>
</tbody></table>
<p>Deep second-degree burns and all third- and fourth-degree burns require surgical debridement and grafting, whereas superficial wounds generally do not. [[K8 C2 s. 1194]]</p>
<p>Loss of the skin and airway barrier and impaired gut function and permeability increase susceptibility to infection. [[K8 C2 s. 1187]] Early eschar excision supports local circulation and limits microbial growth. [[K8 C2 s. 1187]] Use invasive devices selectively and maintain antimicrobial dressings and infection control. [[K8 C2 s. 1187]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-yas">
<h2>How does the share of the same region change as the child grows?</h2>
<p class="intro">Correctly applied, the Lund–Browder chart takes into account the age-related proportions, especially in children, and is regarded as the most accurate method. [[K8 C2 s. 1194]]</p>
<div class="viz"><div class="viz-head"><h3>Lund–Browder · head, one thigh and one leg</h3></div><div data-viz="rs06a_yas"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The lines show the share of a single region, and the ring shows the share of the selected regions within total body surface. [[K8 C2 s. 1195]]</p></div>
<p>The <a href="#/dersler/resus/01c">rule of nines</a> is more reliable in adults. [[K8 C2 s. 1194]] For wounds smaller than 10% of TBSA, the patient's palm excluding the fingers can be counted as about 0.5%. [[K8 C2 s. 1194]] Error increases for large areas. [[K8 C2 s. 1194]] Computerised methods have high agreement and reproducibility. [[K8 C2 s. 1194]]</p>
<table class="tbl">
<thead><tr><th>Age</th><th>Head / one thigh / one leg · TBSA</th></tr></thead><tbody>
<tr><th scope="row">First year</th><td>19% / 5.5% / 5% [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">1–4 years</th><td>17% / 6.5% / 5% [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">5–9 years</th><td>13% / 8% / 5.5% [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">10–14 years</th><td>11% / 8.5% / 6% [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">15 years</th><td>9% / 9% / 6.5% [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">Adult</th><td>7% / 9.5% / 7% [[K8 C2 s. 1195]]</td></tr>
</tbody></table>
<p><b>Fixed shares.</b> The neck is 2%, the front and back of the trunk are 13% each, and the genital region is 1%. [[K8 C2 s. 1195]] Each buttock is 2.5%, the upper arm 4%, the forearm 3%, the hand 2.5% and the foot 3.5%. [[K8 C2 s. 1195]]</p>
<p>For example, in the first year the head plus one whole thigh make 24.5%, and in the adult the same regions make 16.5%. [[K8 C2 s. 1195]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-idame">
<h2>How are maintenance fluids added to burn resuscitation fluids in children?</h2>
<p class="intro">Because liver glycogen in children can be depleted by 12–14 h of fasting, glucose-containing maintenance fluids are given in addition to resuscitation fluids. [[K8 C2 s. 1194–1195]]</p>
<div class="viz"><div class="viz-head"><h3>Box 87.2 · daily maintenance by weight</h3></div><div data-viz="rs06a_idame"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The colours in the schematic bag show the contribution of the weight bands to daily maintenance. Fluid replacement for burn losses is calculated separately. [[K8 C2 s. 1195–1196]]</p></div>
<p>Calculate 100 mL/kg for the first 10 kg, 50 mL/kg for each additional kilogram in the 11–20 kg range, and 20 mL/kg for each kilogram above 20 kg. [[K8 C2 s. 1196]] For 28 kg this gives 1000 + 500 + 160 = 1660 mL/24 h. [[K8 C2 s. 1196]]</p>
<p>Adjust the glucose infusion according to the insulin resistance and hyperglycaemia that may develop. [[K8 C2 s. 1195]]</p>
<p>Miller states that in burns involving less than 15% of TBSA, 1.5 times maintenance as oral or intravenous fluid may be sufficient with careful hydration monitoring. [[K8 C2 s. 1194]]</p>
<h3>Reading Miller's formulas</h3>
<p>Underhill's work in the 1920s was followed by experience with intravenous treatment in mass burn cases in Boston. [[K8 C2 s. 1194]] In 1953 Evans developed the calculation based on weight and area. [[K8 C2 s. 1194]] The <a href="#/dersler/resus/01c">Parkland calculation</a> that Baxter published in 1974 became widespread because it is cheap, accessible and easy to monitor. [[K8 C2 s. 1194]]</p>
<table class="tbl">
<thead><tr><th>Formula</th><th>Distinction between the text and Table 87.1</th></tr></thead><tbody>
<tr><th scope="row">Parkland</th><td>The narrative gives 4 mL/kg/%TBSA of Ringer's lactate for the first 24 h, whereas the table gives 2–4 mL/kg/%TBSA. [[K8 C2 s. 1194–1196]] Half is for the first 8 h from the injury and the remainder for the following 16 h. [[K8 C2 s. 1194–1196]]</td></tr>
<tr><th scope="row">Modified Brooke</th><td>The table lists Ringer's lactate as 2–4 mL/kg/%TBSA. [[K8 C2 s. 1196]]</td></tr>
<tr><th scope="row">Brooke</th><td>The printed row contains Ringer's lactate 1.5 mL/kg/%TBSA, colloid 0.5 mL/kg and 5% glucose 2000 mL/24 h. [[K8 C2 s. 1196]] The colloid may be albumin or fresh frozen plasma. [[K8 C2 s. 1196]] Because the percentage multiplier for colloid is not stated, a dose should not be calculated from this row. [[K8 C2 s. 1196]]</td></tr>
<tr><th scope="row">Monafo</th><td>Ringer's lactate containing 250 mmol/L sodium, adjusted to a urine output of 30 mL/h. [[K8 C2 s. 1196]] Hyperosmolar effects limit its use. [[K8 C2 s. 1196]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-hedef">
<h2>When urine output is adequate, should every measurement be normalised?</h2>
<p class="intro">Trying to normalise cardiac output, oxygen utilisation or acidosis quickly with fluid has shown no advantage and has led to overload. [[K8 C2 s. 1196]]</p>
<div class="viz"><div class="viz-head"><h3>Intra-abdominal pressure and organ function · Miller's criteria</h3></div><div data-viz="rs06a_hedef"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The schematic dial shows the ranges in this chapter of Miller. The needle does not give an intermediate value. [[K8 C2 s. 1196–1197]] For the current definition, see the Atlas note below.</p></div>
<p>Hourly urine output via a Foley catheter is easy to measure, reflects renal blood flow and filtration, and gives indirect information about cardiac output and organ perfusion. [[K8 C2 s. 1195]] The target is given as 0.5 mL/kg/h in adults and 1 mL/kg/h in children. [[K8 C2 s. 1195]]</p>
<p>Miller appears to regard controlled hypovolaemia that maintains a diuresis of 30–50 mL/h in adults as the most appropriate strategy. [[K8 C2 s. 1196]] Regional hypoperfusion can persist even when pressure, diuresis and cardiac output are on target. [[K8 C2 s. 1196]] Severe microcirculatory impairment is associated with poor outcomes. [[K8 C2 s. 1196]]</p>
<ul>
<li><b>Early measurement.</b> Intrathoracic blood volume index, pulmonary artery wedge pressure, stroke volume or cardiac output measured by echocardiography may be low. [[K8 C2 s. 1196]] Central filling indicators can recover within 18 h, whereas normalisation of cardiac output and other measures can take at least 18–24 h. [[K8 C2 s. 1196]]</li>
<li><b>Measurement error.</b> PiCCO measures cardiac output and extravascular lung water by thermodilution. [[K8 C2 s. 1196]] Capillary leak due to inhalation injury and ventilation/perfusion mismatch can distort both measurements. [[K8 C2 s. 1196]]</li>
<li><b>Inadequate replacement.</b> Some data suggest that under-resuscitation may be increasing. [[K8 C2 s. 1196]] The effect of the increased early use of colloid, vasopressors and inotropes in Europe is uncertain. [[K8 C2 s. 1196]] α₁ receptors are dense in the skin. [[K8 C2 s. 1196]] In oedematous skin that takes up a large part of the fluid, ischaemia can cause a second-degree burn to progress to a third-degree burn. [[K8 C2 s. 1196]]</li>
</ul>
<h3>When the formula is exceeded</h3>
<p>Delay can lead to hypoperfusion, shock and multiple organ failure, while excess volume can lead to pulmonary and cerebral oedema and to raised pressure in the muscle, abdominal or orbital compartments. [[K8 C2 s. 1194]]</p>
<table class="tbl">
<thead><tr><th>Warning</th><th>Reassessment</th></tr></thead><tbody>
<tr><th scope="row">Oliguria, recurrent hypotension, need for vasopressors, rising base deficit or volume exceeding the first-day estimate</th><td>Resuscitation may be failing. [[K8 C2 s. 1196]] If the Parkland estimate is exceeded, adding albumin or plasma in place of or alongside crystalloid has been suggested to reduce the risk of compartment syndrome. [[K8 C2 s. 1196]]</td></tr>
<tr><th scope="row">&gt;6 mL/kg/%TBSA / 24 h</th><td>Look more closely at volume and cardiac function, especially in wounds extending beyond the dermis. [[K8 C2 s. 1196]] Transthoracic or transoesophageal echo, stroke volume variation, intrathoracic blood volume, wedge pressure and cardiac index may help. [[K8 C2 s. 1196]]</td></tr>
<tr><th scope="row">&gt;250 mL/kg/24 h</th><td>The risk of abdominal compartment syndrome rises markedly. [[K8 C2 s. 1196]] Monitor intra-abdominal pressure regularly via the bladder and also check the orbital and limb compartments regularly. [[K8 C2 s. 1196]]</td></tr>
</tbody></table>
<p>Central venous oxygen saturation, base deficit, lactate and gastric tonometry may provide additional information. [[K8 C2 s. 1196]] Not all of these measures have been validated as routine targets in burns. [[K8 C2 s. 1196]] Trying to correct many measurements at once can lead to excess fluid. [[K8 C2 s. 1196]]</p>
<p>In this chapter of Miller, close monitoring is advised when intra-abdominal pressure is 12–25 mmHg, and intervention is generally advised above 25 mmHg. [[K8 C2 s. 1196–1197]] A sustained pressure &gt;25 mmHg together with new organ failure is defined as abdominal compartment syndrome. [[K8 C2 s. 1196–1197]] In symptomatic pressure elevation or in the syndrome, decompression by paracentesis, laparoscopy or laparotomy is required. [[K8 C2 s. 1196–1197]]</p>
<aside class="note plain"><b>Atlas note.</b> This chapter gives a sustained &gt;25 mmHg for abdominal compartment syndrome. The current consensus definition is a sustained &gt;20 mmHg with new organ failure, which is consistent with the threshold in <a href="#/dersler/resus/01c">Lesson 01c</a>.</aside>
<p>To reduce the risk of <a href="#/dersler/resus/01c">over-resuscitation (fluid creep)</a>, review the area estimate, the supraphysiological targets, the opioid load, and whether you are reducing the rate once perfusion is adequate. [[K8 C2 s. 1197]]</p>
<p>Excess volume can extend damage through local oedema and can increase the risk of hospital infection, multiple organ failure and death. [[K8 C2 s. 1197]] Computerised decision support can reduce crystalloid early when urine output is adequate. [[K8 C2 s. 1197]] Although hypertonic saline can limit volume, its association with hypernatraemia and acute renal failure requires close monitoring. [[K8 C2 s. 1197]] Plasmapheresis has been tried but has not become established. [[K8 C2 s. 1197]]</p>
<p>In randomised animal and human studies, high-dose vitamin C, a radical scavenger, reduced fluid loss and also had an effect on imbibition. [[K8 C2 s. 1189]]</p>
<p>Although volume and duration may decrease, concerns about osmotic diuresis, renal failure and spurious hyperglycaemia limit its use. [[K8 C2 s. 1197]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-elektrik">
<h2>What deep injury can a small contact mark conceal?</h2>
<p class="intro">In an electrical injury, the skin area can underestimate deep muscle and internal organ damage, so the standard fluid calculation may fall short. [[K8 C2 s. 1197]]</p>
<div class="viz"><div class="viz-head"><h3>From muscle injury to tubular obstruction · schematic</h3></div><div data-viz="rs06a_elektrik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Muscle, circulation and tubule are shown at different scales. Pigment density and flow speed are schematic. [[K8 C2 s. 1197]]</p></div>
<p>Electricity accounts for 4% of burn centre presentations. [[K8 C2 s. 1197]] Severity is determined by voltage, the magnitude of the current, whether it is alternating or direct, its path, the duration of contact, tissue resistance and individual susceptibility. [[K8 C2 s. 1197]]</p>
<table class="tbl">
<thead><tr><th>Exposure</th><th>Visible wound and hidden risk</th></tr></thead><tbody>
<tr><th scope="row">&lt;1000 V</th><td>Low voltage can cause tissue injury at the contact site. [[K8 C2 s. 1197]] As electricity is converted to heat, wounds ranging from erythema to full-thickness burns may form. [[K8 C2 s. 1197]]</td></tr>
<tr><th scope="row">&gt;1000 V</th><td>With high voltage, damage can spread especially to the muscles around long bones. [[K8 C2 s. 1197]] It is difficult to define the extent of myonecrosis initially. [[K8 C2 s. 1197]]</td></tr>
<tr><th scope="row">Lightning</th><td>Because contact with the source is very brief, the skin burn is usually superficial. [[K8 C2 s. 1197]]</td></tr>
</tbody></table>
<p>With high voltage, loss of consciousness, arrhythmia, myoglobinuria and compartment syndrome can occur together. [[K8 C2 s. 1186]]</p>
<h3>Which first-day problems cannot wait?</h3>
<ul>
<li><b>Trauma.</b> Tetanic contraction can fracture bones, including the spine. [[K8 C2 s. 1197]] Assess the spine, trunk and abdomen for blunt injury. [[K8 C2 s. 1197]]</li>
<li><b>Limb.</b> Look for rhabdomyolysis and compartment syndrome and assess the need for fasciotomy. [[K8 C2 s. 1197]] Emergency surgery within the first 24 h can save life and limb. [[K8 C2 s. 1197]]</li>
<li><b>Heart.</b> Direct myocardial necrosis or rhythm disturbance may develop. [[K8 C2 s. 1197]] Sinus tachycardia is the most common, and non-specific ST and T changes may accompany it. [[K8 C2 s. 1197]] Heart block is also common. [[K8 C2 s. 1197]] The most serious outcomes are ventricular fibrillation and arrest. [[K8 C2 s. 1197]]</li>
<li><b>Interpret ECG findings and cardiac enzyme levels separately.</b> If the first ECG is normal, the likelihood of a life-threatening arrhythmia is low. [[K8 C2 s. 1197]] Normal cardiac enzyme levels do not rule out damage to the cardiac conduction system. [[K8 C2 s. 1197]] Myocardial injury often resembles a contusion with little haemodynamic effect. [[K8 C2 s. 1197]]</li>
<li><b>Kidney.</b> Myoglobin can precipitate in the tubule and cause acute injury. [[K8 C2 s. 1197]] Until the pigment has cleared, the urine output target may be 1–2 mL/kg/h, and afterwards 1 mL/kg/h. [[K8 C2 s. 1197]] Miller mentions sodium bicarbonate, mannitol and furosemide to support myoglobin excretion. [[K8 C2 s. 1197]]</li>
</ul>
<p>Because necrosis can progress, staged debridement may be needed after the first excision and before reconstruction. [[K8 C2 s. 1197]] Closure may require a graft, a local or distant flap and, in severe cases, amputation. [[K8 C2 s. 1197]] Chronic pain and resistant psychological symptoms may require long rehabilitation. [[K8 C2 s. 1197]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-kimya">
<h2>Why is the wound monitored after the chemical has been removed?</h2>
<p class="intro">Chemical remaining in the deeper layers can continue protein hydrolysis in a wound that initially looks superficial. [[K8 C2 s. 1198]]</p>
<div class="viz"><div class="viz-head"><h3>Chemical passage from surface to depth · schematic</h3></div><div data-viz="rs06a_kimya"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The skin cross-section and magnification are schematic. Removal of the agent from the surface does not exclude residual chemical in deeper layers. [[K8 C2 s. 1198]]</p></div>
<p>Chemicals make up about 3% of presentations but can cause serious morbidity. [[K8 C2 s. 1197–1198]] In middle- and high-income countries occupational accidents predominate, and sometimes there is an assault on the face. [[K8 C2 s. 1197–1198]]</p>
<p>Heat coagulates proteins rapidly through irreversible cross-links. [[K8 C2 s. 1198]] In chemical injury, the most important determinant is the duration of contact. [[K8 C2 s. 1198]] Concentration, penetration and mechanism of action are also important. [[K8 C2 s. 1198]] Systemic toxicity may develop. [[K8 C2 s. 1198]]</p>
<ul>
<li><b>Protect the team.</b> Plan the initial decontamination outside the hospital and include it in the disaster protocol. [[K8 C2 s. 1198]] Remove clothing while preventing contamination and wash with copious water. [[K8 C2 s. 1198]] Neutralising most chemicals is contraindicated because it can release heat and increase the injury. [[K8 C2 s. 1198]]</li>
<li><b>Hydrofluoric acid (HF).</b> As an exception to the general dilution approach, Miller cites injection of 10% calcium gluconate under the eschar. [[K8 C2 s. 1198]]</li>
<li><b>White phosphorus.</b> As a second exception, Miller cites lavage with 1% or 2% copper sulphate in water. [[K8 C2 s. 1198]] The text also introduces diphoterine as a chelator under investigation. [[K8 C2 s. 1198]]</li>
<li><b>Monitoring.</b> Use urine output to monitor fluid status and organ perfusion. [[K8 C2 s. 1198]] pH may change in systemic toxicity. [[K8 C2 s. 1198]] Repeat blood gases and electrolytes until the metabolic disturbance is controlled. [[K8 C2 s. 1198]]</li>
<li><b>Wound and lung.</b> Irrigation and debridement may be followed by a topical antimicrobial and a dressing. [[K8 C2 s. 1198]] It is difficult to predict depth, and early excision and grafting may be needed. [[K8 C2 s. 1198]] With aerosol exposure, manage inhalation injury like a smoke injury. [[K8 C2 s. 1198]]</li>
</ul>
<aside class="note plain"><b>Atlas note.</b> The book cites copper sulphate lavage for white phosphorus. Because absorbed copper can cause haemolysis and kidney injury, it is not recommended in current practice; instead, wash with copious water, keep the wound moist and remove the particles.</aside>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-donma">
<h2>Has flow returned after rewarming?</h2>
<p class="intro">Before rewarming a frozen limb, assess unstable comorbidities, trauma and hypothermia. [[K8 C2 s. 1198]]</p>
<div class="viz"><div class="viz-head"><h3>Microcirculation and vasospasm · schematic</h3></div><div data-viz="rs06a_donma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The schematic sections show the same arteriole in transverse and longitudinal view. The movement of the cells indicates the direction of flow. [[K8 C2 s. 1198]]</p></div>
<p>Staying below the tissue freezing point (typically −0.55 °C) for a long time causes injury. [[K8 C2 s. 1198]] The distal limbs and exposed parts of the face are often affected. [[K8 C2 s. 1198]] Temperature, duration, wetness, immersion, vascular disease, neuropathy, smoking, mental health problems and substance use affect severity. [[K8 C2 s. 1198]]</p>
<ul>
<li><b>Rewarm the core first.</b> Correct moderate or severe hypothermia and raise the core temperature above 35 °C. [[K8 C2 s. 1198]] Provide analgesia because rewarming the limb can be very painful. [[K8 C2 s. 1198]]</li>
<li><b>Then the limb.</b> Ideally, rewarm in a whirlpool bath at 37–39 °C until the tissue turns red or purple and becomes pliable. [[K8 C2 s. 1198]] This range may slow the process somewhat but reduces pain. [[K8 C2 s. 1198]] Loss of sensation despite prolonged normothermia is a sign of poor prognosis. [[K8 C2 s. 1198]]</li>
<li><b>If flow does not return,</b> early angiography, thrombolysis and anticoagulation may be needed. [[K8 C2 s. 1198]] Together with thrombolysis, intravenous glyceryl trinitrate or papaverine can relieve vasospasm. [[K8 C2 s. 1198]] MR angiography can show occluded vessels, surrounding tissues and the extent of ischaemia. [[K8 C2 s. 1198]]</li>
</ul>
<p>A bulla that looks superficial can progress to full-thickness loss within days or weeks through microvascular injury. [[K8 C2 s. 1198]] The digits may mummify. [[K8 C2 s. 1198]] The course ranges from full recovery to major limb amputation. [[K8 C2 s. 1198]]</p>
<p>Generally, one waits for the demarcation to become clear before excision. [[K8 C2 s. 1198]] A graft and a local or distant flap may be needed. [[K8 C2 s. 1198]] Miller does not consider routine prophylactic antibiotics necessary in frostbite. [[K8 C2 s. 1198]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-ten">
<h2>How should the thresholds for epidermal detachment be interpreted?</h2>
<p class="intro">Stevens–Johnson syndrome (SJS) and toxic epidermal necrolysis (TEN) lie on the same spectrum and are distinguished by the extent of epidermal detachment and mucosal erosions. [[K8 C2 s. 1198]]</p>
<div class="viz"><div class="viz-head"><h3>Detached surface · schematic classification</h3></div><div data-viz="rs06a_ten"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the schematic ruler, both thresholds belong to the overlap group. The classification is based on the share of the detached surface. [[K8 C2 s. 1198]]</p></div>
<p>Drugs or viral syndromes can trigger the immune response. [[K8 C2 s. 1198]] Ask specifically about the use of anticonvulsants, antibiotics and allopurinol. [[K8 C2 s. 1198]]</p>
<table class="tbl">
<thead><tr><th>Detached TBSA</th><th>Class and the mortality reported by Miller</th></tr></thead><tbody>
<tr><th scope="row">&lt;10%</th><td>SJS · &lt;5% [[K8 C2 s. 1198]]</td></tr>
<tr><th scope="row">10–30%</th><td>SJS/TEN overlap [[K8 C2 s. 1198]]</td></tr>
<tr><th scope="row">&gt;30%</th><td>TEN · about 15% [[K8 C2 s. 1198]]</td></tr>
</tbody></table>
<p>Age and area affect prognosis. [[K8 C2 s. 1198]] The main causes of death are infection and multiple organ failure. [[K8 C2 s. 1198]]</p>
<p>Because of their experience with skin loss, burn centres may also take on the care of these patients. [[K8 C2 s. 1198–1199]]</p>
<ul>
<li>Discontinue any suspected causative drugs. [[K8 C2 s. 1199]] When needed, protect the airway and provide fluid and nutritional support. [[K8 C2 s. 1199]] Continue eye care and sepsis monitoring. [[K8 C2 s. 1199]]</li>
<li>A topical antimicrobial is used to prevent drying and superinfection. [[K8 C2 s. 1199]] A wound membrane may be considered in selected patients. [[K8 C2 s. 1199]]</li>
<li>In TEN, corticosteroids, ciclosporin, cyclophosphamide, plasmapheresis, pentoxifylline, N-acetylcysteine, ulinastatin and infliximab have been tried. [[K8 C2 s. 1199]] Granulocyte colony-stimulating factor has also been tried in leucopenia. [[K8 C2 s. 1199]] The efficacy of these adjunctive treatments is uncertain. [[K8 C2 s. 1199]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="rs06a-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="rs06a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs06a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs06a-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs06a-p2"><h2>Part II · SOE 4 · Resuscitation and emergency medicine</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>A patient rescued from a fire in an enclosed space, with a facial burn and hoarseness, faces a long transfer. [[K8 C2 s. 1191–1193]] Which findings require you to secure the airway before transfer? What do you reassess while giving fluids?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Prioritise the airway with an advanced trauma approach, and look for associated injuries and altered consciousness. [[K8 C2 s. 1193]]</li>
<li>Give oxygen, assess oedema serially and record the laryngeal findings. [[K8 C2 s. 1191–1192]] Justify early intubation when obstruction is anticipated or gas exchange is deteriorating. [[K8 C2 s. 1191]]</li>
<li>Interpret HbCO together with the oxygen given during transport. [[K8 C2 s. 1190]] Assess the lumen with FOB and gas exchange with PaO₂/FiO₂. [[K8 C2 s. 1191]]</li>
<li>Reassess burn area and depth, and monitor hourly urine output. [[K8 C2 s. 1194–1195]] </li>
<li>If volume requirements are unexpected, check cardiac function and compartment pressures. [[K8 C2 s. 1196]]</li></ol>
<div class="note plain"><b>Draw/Explain.</b> On the same scale, plot the percentages of body surface area accounted for by the head and one thigh in infancy and adulthood. [[K8 C2 s. 1195]] Explain the course of negative interstitial pressure over the first hours. [[K8 C2 s. 1188]]</div>
<p><b>Possible follow-up questions.</b> Why is NIV unsafe in a facial burn? [[K8 C2 s. 1192]] How does myoglobinuria change the urine output target? [[K8 C2 s. 1197]] How does HF differ from other chemicals? [[K8 C2 s. 1198]]</p></section>
<section class="wrap blk ders-sec" id="rs06a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Both fluid uptake by tissue and increased permeability contribute to early fluid loss. [[K8 C2 s. 1188]]</li>
<li>Despite a normal bronchial appearance, there may be alveolar injury and later airway oedema. [[K8 C2 s. 1191]]</li>
<li>With age, the proportion of body surface area accounted for by the head decreases, while the proportions for the thigh and lower leg increase. [[K8 C2 s. 1195]]</li>
<li>Ask about deep muscle injury in electrical burns, continuing contact in chemical burns, reperfusion in frostbite and drug history in SJS/TEN. [[K8 C2 s. 1197–1199]]</li></ul>
<p>For oedema and late contractures, sedative tolerance, altered muscle relaxant response, excision bleeding, heat loss, handover to intensive care and pain, move on to the <a href="#/dersler/resus/06b">burn surgery</a> lesson. [[K8 C2 s. 1186–1187]]</p>
<div data-viz="tamam" data-modul="resus" data-bolum="06a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/resus/05c">← Paediatric resuscitation (BLS/ALS), foreign body, drowning and differences between ERC ALS/PLS guidelines</a><a href="#/dersler/resus/06b">Next: Difficult airway in burn surgery, PK/PD changes, NMB resistance (suxamethonium/rocuronium) and burn pain/itch →</a></nav></section>
`,
};
