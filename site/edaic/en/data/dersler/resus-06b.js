VERI.sorular = VERI.sorular || {};
VERI.sorular['rs06b-1'] = {
  no: 1, kok: 'Respiration and airway in burns', kagit: 'Paper B · Resuscitation', kaynak: '[[K8 C2 s. 1199–1204]]',
  onermeler: [
    { t: 'If inhalation injury is excluded in a scalded child, respiratory failure accompanying resuscitation is also excluded.', d: false, n: 'Respiratory failure can develop during or after resuscitation even without inhalation injury. [[K8 C2 s. 1199]]' },
    { t: 'Fixed neck flexion can make placement of a laryngeal mask difficult.', d: true, n: 'The device may rest against the chest wall. [[K8 C2 s. 1202]]' },
    { t: 'Glottic opening is measured directly by the leak that occurs when the cuff is deflated.', d: false, n: 'The leak is an indirect finding. [[K8 C2 s. 1204]]' },
    { t: 'In an adult with an extensive burn, minute ventilation can exceed 20 L/min.', d: true, n: 'Carbon dioxide production may increase in the hypermetabolic phase. [[K8 C2 s. 1204]]' },
    { t: 'Reduced abdominal compliance prevents gas from passing into the stomach with an LMA.', d: false, n: 'Gas may enter the stomach and make regurgitation more likely. [[K8 C2 s. 1203]]' }
  ]
};
VERI.sorular['rs06b-2'] = {
  no: 2, kok: 'Drug response and neuromuscular block', kagit: 'Paper B · Resuscitation', kaynak: '[[K8 C2 s. 1204–1208]]',
  onermeler: [
    { t: 'Increased AAG reduces the free fraction of some cationic drugs.', d: true, n: 'When AAG rises in the acute phase, binding of these drugs increases. [[K8 C2 s. 1204]]' },
    { t: 'Propofol clearance falls in the hyperdynamic phase.', d: false, n: 'In an extensive burn, both clearance and volume of distribution increase in this phase. [[K8 C2 s. 1205]]' },
    { t: 'An increase in extrajunctional receptors can increase potassium efflux with suxamethonium.', d: true, n: 'Hyperkalaemia due to depolarisation can progress to cardiac arrest. [[K8 C2 s. 1207]]' },
    { t: 'Resistance to atracurium is explained only by increased hepatic clearance.', d: false, n: 'Reduced effect despite organ-independent elimination supports a PD component. [[K8 C2 s. 1207]]' },
    { t: 'In Figure 87.5, the time to onset in the burn group exceeds 120 s with 0.9 mg/kg of rocuronium.', d: true, n: 'With the same dose, the time to onset in the control group is 60 s or less. [[K8 C2 s. 1208]]' }
  ]
};
VERI.sorular['rs06b-3'] = {
  no: 3, kok: 'Excision and healing', kagit: 'Paper B · Resuscitation', kaynak: '[[K8 C2 s. 1207–1211]]',
  onermeler: [
    { t: 'Fascial excision causes more bleeding than tangential excision.', d: false, n: 'Blood loss is lower with the fascial approach. [[K8 C2 s. 1209]]' },
    { t: 'The donor site for a split-thickness skin graft can be more painful than the graft bed.', d: true, n: 'A separate donor site may need to be included in the block plan. [[K8 C2 s. 1207]]' },
    { t: 'Shivering can displace a new graft.', d: true, n: 'Shivering can move the graft and increase oxygen consumption. [[K8 C2 s. 1209]]' },
    { t: 'Fluids given subcutaneously can contribute to late pulmonary oedema.', d: true, n: 'Absorption of tumescent fluid can take hours. [[K8 C2 s. 1208]]' },
    { t: 'Itch can persist after the wound has healed completely.', d: true, n: 'Itch generally decreases but can also be permanent. [[K8 C2 s. 1211]]' }
  ]
};

SAYFALAR['dersler/resus/06b'] = {
  grup: 'dersler',
  eyebrow: 'Resuscitation · Chapter 6 · Lesson 06b · Miller supplement',
  baslik: 'Difficult airway in burn surgery, PK/PD changes, resistance to neuromuscular block (NMB), suxamethonium, rocuronium, burn pain and pruritus',
  lede: 'The time elapsed since the burn changes both the airway obstruction and the response to muscle relaxants. [[K8 C2 s. 1202]] [[K8 C2 s. 1207]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
<button type="button" data-scroll="rs06b-cocuk"><span>01</span>Special groups</button>
<button type="button" data-scroll="rs06b-enf"><span>02</span>Infection</button>
<button type="button" data-scroll="rs06b-enerji"><span>03</span>Metabolism</button>
<button type="button" data-scroll="rs06b-hava"><span>04</span>Difficult airway</button>
<button type="button" data-scroll="rs06b-karar"><span>05</span>Induction</button>
<button type="button" data-scroll="rs06b-kaf"><span>06</span>Ventilation and monitoring</button>
<button type="button" data-scroll="rs06b-pk"><span>07</span>PK and PD</button>
<button type="button" data-scroll="rs06b-bag"><span>08</span>Proteins</button>
<button type="button" data-scroll="rs06b-opioid"><span>09</span>Analgesia</button>
<button type="button" data-scroll="rs06b-ketamin"><span>10</span>Ketamine and blocks</button>
<button type="button" data-scroll="rs06b-nmb"><span>11</span>NMB resistance</button>
<button type="button" data-scroll="rs06b-roku"><span>12</span>Rocuronium</button>
<button type="button" data-scroll="rs06b-kan"><span>13</span>Blood loss</button>
<button type="button" data-scroll="rs06b-cerrahi"><span>14</span>Excision and heat</button>
<button type="button" data-scroll="rs06b-agri"><span>15</span>Recovery and itch</button>
<button type="button" data-scroll="rs06b-p1"><span>16</span>Part I</button>
<button type="button" data-scroll="rs06b-p2"><span>17</span>Part II</button>
<button type="button" data-scroll="rs06b-ozet"><span>18</span>Summary</button>
</nav>
<section class="wrap blk ders-sec rs06b-ders" id="rs06b-cocuk">
<h2>The narrow airway of the child, the limited reserve of the elderly</h2>
<p class="intro">Even without inhalation injury, a scalded child can develop respiratory failure during or after fluid therapy. [[K8 C2 s. 1199]]</p>
<div class="viz"><div class="viz-head"><h3>Early tracheostomy in a child with facial and neck oedema</h3></div><div data-viz="rs06b_cocuk"></div><p class="viz-cap" aria-live="polite"></p></div>
<p class="note plain"><strong>Case · Figure 87.4</strong> Because of extreme swelling of the airway in a child with a facial and neck burn, the team performed an early tracheostomy. [[K8 C2 s. 1203]]</p>
<p>Consider this case together with <a href="#/dersler/resus/01c">basic burn care</a> and <a href="#/dersler/yogun/04a">smoke inhalation</a>. [[K8 C2 s. 1199]] When assessing respiratory distress after a burn, the child's age and the changes during fluid therapy are also important. [[K8 C2 s. 1199]]</p>
<p>In the child's small airway, oedema rapidly narrows the lumen and increases resistance. [[K8 C2 s. 1199]] Infants and small children have less pulmonary reserve than older children and adults. [[K8 C2 s. 1199]] Stridor and retractions suggest that breathing is deteriorating and that intubation is needed. [[K8 C2 s. 1199]]</p>
<p>Smoke can worsen asthma, which is common in children. [[K8 C2 s. 1199]] Bronchospasm, which often accompanies inhalation injury, needs early and effective treatment. [[K8 C2 s. 1199]]</p>
<table class="tbl"><thead><tr><th>Assessment</th><th>What may be missed in the child</th></tr></thead><tbody>
<tr><th scope="row">Skin and heat</th><td>Thin skin can burn deeply even at low temperatures. [[K8 C2 s. 1199]] A wound that looks partial-thickness may be full-thickness from the start or may deepen later. [[K8 C2 s. 1199]] Because the ratio of surface area to mass is high, evaporation, fluid requirement per unit weight and the risk of hypothermia increase. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Heat loss</th><td>Monitor temperature closely, warm the examination room, and use warmed intravenous (IV) fluid, warm blankets and, if necessary, a heated water mattress. [[K8 C2 s. 1199]] Avoid cold fluids and wet, cold dressings. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Circulation</th><td>The infant has limited contractile reserve, and heart rate largely determines cardiac output. [[K8 C2 s. 1199]] The kidney of a small infant also has a low capacity to concentrate urine. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Fluid load</th><td>To avoid overload, especially in the small child, include flushes, drugs and carrier fluids in the total. [[K8 C2 s. 1199]] Add the tumescent fluid injected subcutaneously to raise the donor site and the burn bed. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Catheter</th><td>Movement and oedema can dislodge a short peripheral catheter from the vein. [[K8 C2 s. 1199]] A central catheter may restrict limb circulation. [[K8 C2 s. 1199]] Malposition, displacement or leakage around an intraosseous needle can lead to compartment syndrome and limb loss. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Consciousness</th><td>Resuscitation-related cerebral oedema can progress to seizures or herniation. [[K8 C2 s. 1199]] Experimental data suggest that in a major burn the blood–brain barrier may be disrupted more easily in the child. [[K8 C2 s. 1199]] If a child who would normally cry shows little or no response, suspect shock requiring urgent intervention. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Dressing</th><td>In a child who cannot describe complaints, use age-appropriate pain and anxiety scales. [[K8 C2 s. 1199]] Opioid tolerance can develop faster in a small child. [[K8 C2 s. 1199]] In a child who resists wound care, ketamine and benzodiazepines are among the options. [[K8 C2 s. 1199]] Because the drug effect can outlast the procedure, monitor especially for oversedation once the painful stimulus ends. [[K8 C2 s. 1199]]</td></tr>
</tbody></table>
<p><strong>Abuse or neglect</strong> may account for up to 20% of burns in children. [[K8 C2 s. 1199]] A burn that does not fit the history, injuries of different ages or delayed presentation raise suspicion. [[K8 C2 s. 1199]]</p>
<p>Look for sharply demarcated lesions of uniform depth, an isolated symmetrical distribution on the buttocks and lower limbs, sparing of skin creases, and absence of splash marks. [[K8 C2 s. 1199]] Other wounds, fear, withdrawal or passivity are also warning signs. [[K8 C2 s. 1199]] If abuse is suspected, contact the child protection team. [[K8 C2 s. 1199]]</p>
<h3>The elderly patient: goals and discharge</h3>
<p>Apart from the share of the total body surface area (TBSA) that is burned, age is the strongest determinant of outcome. [[K8 C2 s. 1199]] Loss of vision, manual dexterity, coordination and mobility both increases the risk of burning and makes escape more difficult. [[K8 C2 s. 1199]] Compensatory capacity falls, complications become more severe and the risk of death rises. [[K8 C2 s. 1199]]</p>
<p>In an extensive skin burn, especially with inhalation injury as well, mortality can exceed 90%. [[K8 C2 s. 1199–1200]] When deciding whether to resuscitate, find out the patient's previously stated wishes and consult the authorised proxy and the family early. [[K8 C2 s. 1199–1200]]</p>
<p>There is no evidence that older people have less pain, and pain is often undertreated. [[K8 C2 s. 1200]] Assess in advance who can provide wound care, transport and support at home. [[K8 C2 s. 1200]]</p>
<table class="tbl"><thead><tr><th>Area</th><th>Approach in the elderly patient</th></tr></thead><tbody>
<tr><th scope="row">Heart and lung</th><td>Multiple diseases and medications can blunt the stress response. [[K8 C2 s. 1199]] In heart and lung disease, fluid therapy can lead to pulmonary oedema, congestive heart failure and pneumonia, so monitor circulation and breathing closely. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Organ reserve</th><td>Low pulmonary reserve may require ventilatory support earlier. [[K8 C2 s. 1200]] Kidney disease increases sensitivity to nephrotoxic drugs, and variable, impaired immunity increases susceptibility to infection. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Donor site</th><td>Thinned skin is prone to deep burns. [[K8 C2 s. 1200]] Slow regeneration of the epidermis and dermis can particularly prevent repeat graft harvesting. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Nutrition</th><td>A low resting metabolic rate may not rise sufficiently after a burn. [[K8 C2 s. 1200]] Even in a small burn, nutritional support and optimisation of nutritional status before surgery may be beneficial. [[K8 C2 s. 1200]] With impaired consciousness, beware of aspiration during enteral feeding. [[K8 C2 s. 1200]]</td></tr>
</tbody></table>
<h3>Which weight in obesity?</h3>
<p>In morbid obesity, area measurement, fluid calculation, ventilator settings, drug dosing, mobilisation and nutritional targets become difficult. [[K8 C2 s. 1200]] Reaching resuscitation targets and correcting metabolic disturbances may take longer. [[K8 C2 s. 1200]] Persistent metabolic acidosis and severe multiple organ failure contribute to the risk of death. [[K8 C2 s. 1200]]</p>
<p>It is uncertain whether actual or ideal weight is better. [[K8 C2 s. 1200]] Volume calculated with actual weight may be excessive. [[K8 C2 s. 1200]] The book discusses using actual weight and TBSA to start and then reducing the rate according to the hourly requirement. [[K8 C2 s. 1200]] The reason for the better survival reported in mild obesity is not known. [[K8 C2 s. 1200]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-enf">
<h2>How does an antibiotic reach the wound surface?</h2>
<p class="intro">Oedema and clots occluding small vessels can prevent a systemically administered drug from reaching adequate concentrations in the wound. [[K8 C2 s. 1200]]</p>
<div class="viz"><div class="viz-head"><h3>Microthrombi and the route of the drug to the wound</h3></div><div data-viz="rs06b_enf"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Green dots represent the drug. The number of particles in the diagram does not measure tissue concentration. [[K8 C2 s. 1200]]</p></div>
<p>In the figure, change the route of administration and follow the region the active agent reaches first. [[K8 C2 s. 1200]] An agent arriving through the circulation must pass through the vessels surrounding the wound. [[K8 C2 s. 1200]] For an agent applied to the surface, the main question is how far the active agent can penetrate the eschar. [[K8 C2 s. 1200]]</p>
<p>Infection is one of the main causes of illness and death after a burn. [[K8 C2 s. 1200]] The skin barrier is lost, immunity changes, inhalation damages the airway surface, and gut permeability is impaired. [[K8 C2 s. 1200]] The endotracheal tube (ETT), vascular and urinary catheters bypass natural defences. [[K8 C2 s. 1200]]</p>
<p>Hospital-acquired infection may arise from the patient's own flora, the environment or staff. [[K8 C2 s. 1200]] In bloodstream infections, which often occur in the first week, investigate pneumonia, the central line and the wound as possible sources. [[K8 C2 s. 1200]]</p>
<table class="tbl"><thead><tr><th>Aim</th><th>Path to follow</th></tr></thead><tbody>
<tr><th scope="row">Reducing colonisation</th><td>Early eschar excision improves local perfusion. [[K8 C2 s. 1200]] Limit the use of invasive devices, and apply antimicrobial dressings and follow infection control procedures. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Systemic treatment</th><td>Avoid routine systemic prophylaxis to prevent selection of resistant organisms. [[K8 C2 s. 1200]] Base empirical treatment on local pathogen prevalence and susceptibility patterns in the unit. For confirmed infection, use culture results. [[K8 C2 s. 1200]] Adjust the dose to organ function and monitor levels regularly, because in many patients the target cannot be reached. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Surface treatment</th><td>Topical agents aim to reduce contamination and wound infection with a high local concentration. [[K8 C2 s. 1200]] Weigh eschar penetration, safety, spectrum of activity, tolerance and duration of use together. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Silver</th><td>Silver nitrate, silver sulfadiazine and silver-containing dressings are frequently used. [[K8 C2 s. 1200]] Silver is fast-acting and covers Gram-positive and Gram-negative bacteria and fungi. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Mafenide</th><td>Its penetration of eschar is an advantage in deep burns. [[K8 C2 s. 1200]] Rare reactions in sulfonamide allergy and metabolic acidosis through carbonic anhydrase inhibition have been reported. [[K8 C2 s. 1200]]</td></tr>
</tbody></table>
<h3>Infection, or the systemic response to the burn?</h3>
<p>Early diagnosis and treatment can improve survival, but hyperdynamic circulation, hypermetabolism and inflammation make the distinction difficult. [[K8 C2 s. 1200]] Irrespective of infection and clinical stability, more than 90% of patients meet the criteria for the systemic inflammatory response. [[K8 C2 s. 1200]]</p>
<p>In the burn-specific definition of <strong>sepsis</strong> given in the book, <strong>confirmed infection is accompanied by at least three of the following six findings</strong>. [[K8 C2 s. 1200–1201]]</p>
<ul>
<li>Temperature &gt;39 °C or &lt;36.5 °C. [[K8 C2 s. 1200]]</li>
<li>Heart rate &gt;110 beats/min or more than two standard deviations above the age norm. [[K8 C2 s. 1200]]</li>
<li>Progressive tachypnoea, &gt;25/min in spontaneous breathing or a corresponding increase in mechanical ventilation. [[K8 C2 s. 1200–1201]]</li>
<li>Hyperglycaemia in the absence of diabetes. [[K8 C2 s. 1201]]</li>
<li>Thrombocytopenia after 3 days have passed since the initial resuscitation. [[K8 C2 s. 1201]]</li>
<li>Inability to continue enteral feeding for longer than 24 hours. [[K8 C2 s. 1201]]</li>
</ul>
<p class="note plain"><strong>Atlas note.</strong> The book prints “≥230 mg/mL” for hyperglycaemia and “≤100,000 µ/L” for thrombocytopenia. [[K8 C2 s. 1201]] The correct units are mg/dL and /µL; the thresholds should be read as ≥230 mg/dL and ≤100,000/µL.</p>
<p>Increased fluid requirement, hypotension, cognitive change and worsening renal function are also warning signs. [[K8 C2 s. 1201]] Findings assessed together can increase the sensitivity and specificity of early diagnosis. [[K8 C2 s. 1201]]</p>
<p>The risk of tetanus is high in burns. [[K8 C2 s. 1201]] The book describes no additional treatment for a patient whose immunisations are complete, but for an incomplete or unknown immunisation history it specifies tetanus immunoglobulin together with tetanus toxoid. [[K8 C2 s. 1201]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-enerji">
<h2>Does the energy requirement return to normal when the wound closes?</h2>
<p class="intro">When more than 40% of TBSA is burned, the metabolic rate can exceed 180% of normal at presentation, and even at complete healing can exceed 150%. [[K8 C2 s. 1201]]</p>
<div class="viz"><div class="viz-head"><h3>Resting metabolism in an extensive burn</h3></div><div data-viz="rs06b_enerji"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The arrows show that the reported values can be exceeded. The heart and muscle movement are schematic. [[K8 C2 s. 1201]]</p></div>
<p>When you switch between presentation and healing, the reference of the gauge always stays the same. [[K8 C2 s. 1201]] The comparison is made with the normal metabolic rate, and the value in the healing view is not read as a percentage of the rate at presentation. [[K8 C2 s. 1201]]</p>
<p>Metabolic and inflammatory changes can be seen even three years later, especially in children with extensive burns. [[K8 C2 s. 1201]] A response that is more severe and longer-lasting than in other trauma depletes lean muscle mass and makes recovery difficult. [[K8 C2 s. 1201]]</p>
<p>A persistent rise in catecholamine, glucocorticoid, glucagon and dopamine secretion is thought to initiate catabolism. [[K8 C2 s. 1201]] The role of damage-associated molecular patterns is unclear. [[K8 C2 s. 1201]]</p>
<p>Resting energy expenditure, myocardial oxygen consumption, body temperature and heart rate increase. [[K8 C2 s. 1201]] Glycolysis, proteolysis, lipolysis and futile substrate cycles are accelerated. [[K8 C2 s. 1201]]</p>
<p>Prolonged insulin resistance, hepatomegaly due to fatty infiltration, hormonal disturbances, growth problems and fracture risk may accompany the picture. [[K8 C2 s. 1201]] Cardiac work may increase, cardiac function and muscle strength may be impaired, and the risk of infection may rise. [[K8 C2 s. 1201]]</p>
<table class="tbl"><thead><tr><th>Hypermetabolic phase</th><th>Limiting catabolism</th></tr></thead><tbody>
<tr><th scope="row">Basic approach</th><td>Early excision and grafting, temperature control and early intensive enteral support have been tried. [[K8 C2 s. 1201]]</td></tr>
<tr><th scope="row">Propranolol</th><td>Non-selective beta blockade can favourably affect heart rate, resting energy expenditure, oxygen consumption and net muscle protein balance. [[K8 C2 s. 1201]]</td></tr>
<tr><th scope="row">Insulin</th><td>It preserves muscle without increasing hepatic triglyceride synthesis, accelerates donor site healing and reduces inflammation. [[K8 C2 s. 1201]]</td></tr>
<tr><th scope="row">Oxandrolone</th><td>This synthetic androgen, included in the guidelines cited in the book, can increase muscle protein synthesis, strength and bone mineral content. [[K8 C2 s. 1201]] Despite treatment, muscle loss can persist for years. [[K8 C2 s. 1201]]</td></tr>
</tbody></table>
<p class="note plain"><strong>Atlas note.</strong> The book cites oxandrolone as a current guideline recommendation. In the USA the drug's licence was withdrawn in 2023; check the local licensing status before using it.</p>
<h3>Nutrition plan and the day of surgery</h3>
<p>The requirement can rise to 200% of basal energy. [[K8 C2 s. 1201]] Formulae may lead to underfeeding in the most intense period and overfeeding in the late period. [[K8 C2 s. 1201]] To determine the individual requirement, measure resting energy expenditure by indirect calorimetry. [[K8 C2 s. 1201]]</p>
<p>Early support limits the stress hormone response, hypermetabolism and muscle protein loss, protects the mucosa, accelerates wound healing and reduces the risk of stress ulcer. [[K8 C2 s. 1201]] Delay can predispose to mucosal atrophy, microbial translocation, sepsis and multiple organ failure. [[K8 C2 s. 1201]]</p>
<ul>
<li>In choosing the <a href="#/dersler/yogun/03">route of feeding</a>, adequate oral intake is cheaper and has fewer complications. [[K8 C2 s. 1201]] In severe injury, intake may be insufficient and enteral tube feeding may be needed. [[K8 C2 s. 1201]] Reserve parenteral support for prolonged ileus or enteral intolerance. [[K8 C2 s. 1201]]</li>
<li>Feeding during ongoing shock is thought to carry a risk of bowel necrosis. [[K8 C2 s. 1201]] Early gastric ileus facilitates aspiration. [[K8 C2 s. 1201]] Excessive support can lead to fluid and electrolyte imbalance, hyperglycaemia and fatty liver. [[K8 C2 s. 1201]]</li>
<li>In repeated operations, stopping feeding at midnight each time can create a serious calorie deficit. [[K8 C2 s. 1201]] Postpyloric feeding has been reported to be continued successfully throughout surgery while the airway is secured with a cuffed ETT or tracheostomy tube. [[K8 C2 s. 1201]]</li>
<li>It is prudent to pause feeding in situations where intra-abdominal pressure may rise, such as the prone position or abdominal surgery, and during airway procedures such as tracheostomy. [[K8 C2 s. 1201]]</li>
</ul>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-hava">
<h2>Can the patient open their mouth and protrude their jaw?</h2>
<p class="intro">Acute oedema and subsequent scarring and contracture can limit both mouth opening and mandibular movement. [[K8 C2 s. 1202]]</p>
<div class="viz"><div class="viz-head"><h3>Working space of the laryngeal mask in fixed flexion</h3></div><div data-viz="rs06b_hava"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>During early surgery, fluid shifts, circulatory instability and respiratory failure can persist. [[K8 C2 s. 1201–1202]] The aim of removing dead tissue and temporarily or permanently closing the wound is to reduce colonisation and the burden of systemic sepsis. [[K8 C2 s. 1201–1202]]</p>
<h3>Preoperative interview</h3>
<ul>
<li><strong>Injury</strong> — Record age, comorbidities, mechanism, time elapsed, burn area, depth, site and associated injuries. [[K8 C2 s. 1202]] Assess <a href="#/dersler/resus/06a">inhalation injury</a>, lung function and airway patency. [[K8 C2 s. 1202]]</li>
<li><strong>Resuscitation</strong> — Check the fluid given, ongoing treatment, the response, and the position and accessibility of vascular lines. [[K8 C2 s. 1202]] Ask about gastric stasis, enteral tolerance and last intake. [[K8 C2 s. 1202]]</li>
<li><strong>Current risk</strong> — Look for altered consciousness, pain, anxiety, altered drug response, organ dysfunction, infection or susceptibility to infection, anaemia and coagulopathy. [[K8 C2 s. 1202]]</li>
<li><strong>Shared plan</strong> — Get an update from the patient's nurse and share intensive care unit (ICU) goals with the surgical team. [[K8 C2 s. 1202]] Anticipate blood loss according to the scope and duration of the procedure, request blood products, and plan vascular access, invasive monitoring and heat protection. [[K8 C2 s. 1202]]</li>
</ul>
<h3>From the mask to a surgical airway</h3>
<p>Separate pre-existing abnormality, new damage and signs of glottic narrowing. [[K8 C2 s. 1202]] Palpate the neck and the submental area. [[K8 C2 s. 1202]] Tight tissues can prevent the tongue from being displaced into the submental space during laryngoscopy. [[K8 C2 s. 1202]]</p>
<p>A facial wound is painful, exudate and topical antibiotics can make the mask slip, and dressings and a nasogastric tube can create a leak. [[K8 C2 s. 1202]] In the late period, look for scars of the face, mouth, nose, neck and chest. [[K8 C2 s. 1202]] Nostril narrowing, subglottic stenosis, tracheomalacia, granuloma and fixed neck flexion are among the sequelae. [[K8 C2 s. 1202]]</p>
<p><strong>The case in the picture</strong> represents a patient in whom general anaesthesia could be given with an LMA despite severe neck contracture. [[K8 C2 s. 1202]] That it was used in this case does not mean the device will fit in every contracture. [[K8 C2 s. 1202]] Find on the picture the two separate mechanical obstacles to success: the narrow entrance through the mouth and the device resting against the chest. [[K8 C2 s. 1202]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-karar">
<h2>When do you preserve spontaneous breathing?</h2>
<p class="intro">If mask ventilation is doubtful, confirming ventilation before apnoea develops, or maintaining spontaneous breathing throughout intubation, may be considered. [[K8 C2 s. 1202]]</p>
<div class="viz"><div class="viz-head"><h3>From mask and cooperation assessment to the fibreoptic approach</h3></div><div data-viz="rs06b_karar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The diagram highlights the pathway that can be considered in the selected situation. [[K8 C2 s. 1202–1203]]</p></div>
<p>In the diagram, first assess whether mask ventilation is adequate, then whether the patient can cooperate during the fibreoptic procedure. [[K8 C2 s. 1202–1203]] The last branch shows induction options aimed at maintaining spontaneous breathing. [[K8 C2 s. 1202–1203]]</p>
<table class="tbl"><thead><tr><th>Question</th><th>Burn-specific decision</th></tr></thead><tbody>
<tr><th scope="row">Is mask ventilation difficult?</th><td>From the outset, assess whether the usual methods, such as oral and nasal adjuncts, chin lift or jaw thrust, and a two-handed mask hold, can be applied. [[K8 C2 s. 1202]] Microstomia may prevent insertion of an oral airway and nasal scarring may prevent insertion of a nasal airway. [[K8 C2 s. 1202]] If neck extension and forward movement of the mandible are limited, jaw manoeuvres may not be possible. [[K8 C2 s. 1202]]</td></tr>
<tr><th scope="row">Will a laryngeal mask (LMA) fit?</th><td>A supraglottic LMA can be an alternative to intubation, a rescue device or support for fibreoptic intubation, and may reduce additional laryngeal trauma. [[K8 C2 s. 1202]] Assess separately the passage through the mouth and the space between the device and the chest. [[K8 C2 s. 1202]] Severe contracture may need to be surgically released under local anaesthesia before intubation. [[K8 C2 s. 1202]]</td></tr>
<tr><th scope="row">Are airway patency or mobility in doubt?</th><td>If there is concern about mask ventilation, airway patency or mobility, consider <a href="#/dersler/klinik/02c">fibreoptic intubation</a> while maintaining spontaneous breathing. [[K8 C2 s. 1202–1203]] If cooperation cannot be established, inhalation induction or ketamine, which preserves spontaneous breathing, can make it easier to advance the bronchoscope. [[K8 C2 s. 1202–1203]]</td></tr>
<tr><th scope="row">How are reflexes managed?</th><td>Avoid gagging and laryngospasm. [[K8 C2 s. 1203]] Nebulised lidocaine or a gargle before induction, and lidocaine sprayed directly onto the vocal cords through the fibrescope afterwards, are described. [[K8 C2 s. 1203]] Videolaryngoscopy is an alternative that also shows the hypopharynx and glottis. [[K8 C2 s. 1203]]</td></tr>
<tr><th scope="row">What are the options in a child?</th><td>The book does not consider awake intubation appropriate in a child. [[K8 C2 s. 1203]] Fibreoptic intubation with ketamine, which preserves pharyngeal tone, may be considered. [[K8 C2 s. 1203]] Tracheostomy under local anaesthesia is also described. [[K8 C2 s. 1203]] Because the anatomy can make both elective and emergency tracheostomy difficult, an experienced surgeon prepared for a difficult procedure should be present. [[K8 C2 s. 1203]]</td></tr>
<tr><th scope="row">Is there a risk of aspiration?</th><td>Gastric emptying may be unchanged, but sepsis, bowel oedema and opioids can delay it. [[K8 C2 s. 1203]] If ileus is suspected, rapid sequence intubation is generally required. [[K8 C2 s. 1203]] If chest or abdominal compliance is reduced, the volume delivered through an LMA may be directed to the stomach and cause regurgitation. [[K8 C2 s. 1203]]</td></tr>
</tbody></table>
<p>In a facial burn, ordinary tape and ties can irritate tissue or damage the graft. [[K8 C2 s. 1203]] To prevent the ETT from coming out, a tie around the head, wire fixation to a tooth or a dental arch bar may be used. [[K8 C2 s. 1203]]</p>
<p>Complications of prolonged translaryngeal intubation may necessitate tracheostomy, but the optimal timing and exact indications are uncertain. [[K8 C2 s. 1203]] If prolonged ventilation is expected because of inhalation injury, advanced age, chronic lung disease, serious comorbidity or an extensive burn, early tracheostomy may be considered. [[K8 C2 s. 1203]]</p>
<p>Passing through burned or oedematous tissue, especially in an emergency, may increase the risk of complications. [[K8 C2 s. 1203]] Dysphagia, dysphonia and other laryngeal pathology have been reported. [[K8 C2 s. 1203]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-kaf">
<h2>Tubes and monitors as oedema changes</h2>
<p class="intro">As oedema of the larynx, trachea and bronchi changes, a leak or excessive cuff pressure can develop during ventilation with the same tube. [[K8 C2 s. 1203]]</p>
<div class="viz"><div class="viz-head"><h3>The path air follows when the cuff is deflated</h3></div><div data-viz="rs06b_kaf"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Blue dots show the air inside the tube and yellow dots show the leak. Diameters and flow rates are schematic. [[K8 C2 s. 1203–1204]]</p></div>
<p>The book supports the use of a cuffed ETT in the operating theatre and ICU in burned children of every age. [[K8 C2 s. 1203]] To prevent a leak and avoid tracheomalacia due to high pressure, cuff pressure may need to be readjusted at intervals. [[K8 C2 s. 1203]]</p>
<p>Together with inhalation injury, inflammatory mediators, resuscitation and infection contribute to respiratory failure. [[K8 C2 s. 1203–1204]] To limit barotrauma, the <a href="#/dersler/yogun/05c">protective ventilation</a> approach used in the ICU is continued in theatre, although the book notes that this approach has not been specifically tested in burns. [[K8 C2 s. 1203–1204]]</p>
<p>In hypermetabolism beginning at about 48–72 hours, oxygen consumption and carbon dioxide production increase. [[K8 C2 s. 1203–1204]] In an adult with an extensive burn, minute ventilation can exceed 20 L/min. [[K8 C2 s. 1204]]</p>
<p>In major excision and grafting, absorption of tumescent fluid and release of bacteria and cytokines can impair lung function and may necessitate postoperative ventilation. [[K8 C2 s. 1204]] If there is circulatory instability, serious metabolic disturbance, hypothermia, sepsis or worsening lung function, extubation is postponed. [[K8 C2 s. 1204]]</p>
<p>Assess upper airway and glottic oedema separately. [[K8 C2 s. 1204]] An adequate leak when the cuff is deflated is an indirect indicator of patency. [[K8 C2 s. 1204]] Before planned extubation, the airway is often examined by direct laryngoscopy or flexible fibreoptic bronchoscopy. [[K8 C2 s. 1204]]</p>
<h3>Monitoring without losing vascular access</h3>
<p>Hypovolaemia, altered anatomy and resuscitation oedema make venous access difficult, especially in children. [[K8 C2 s. 1203]] For sudden bleeding in excision and grafting, establish an adequate number of lines before surgery. [[K8 C2 s. 1203]] Ultrasound can help locate peripheral and central vessels. [[K8 C2 s. 1203]]</p>
<ul>
<li>Sometimes a catheter is passed through burned tissue, and the surgeon may need to clean the entry site immediately beforehand. [[K8 C2 s. 1203]] If there is no IV access, temporary intraosseous access at any age can remove the need for emergency venous cut-down. [[K8 C2 s. 1203]]</li>
<li>Incompatibility of resuscitation fluids with drugs and blood, and intensive nutritional support, may require a multilumen central catheter. [[K8 C2 s. 1203]] When a new line is needed in repeated surgery, the jugular, subclavian and femoral sites can be used in turn. [[K8 C2 s. 1203]]</li>
<li>The book states that, with meticulous asepsis at insertion and at every use, a central catheter can remain unchanged for longer than 7–14 days. [[K8 C2 s. 1203]]</li>
</ul>
<p>Choose monitoring according to the patient's physiology and the magnitude of surgery. [[K8 C2 s. 1204]] Protect all tubes and catheters against contamination from outside. [[K8 C2 s. 1204]]</p>
<table class="tbl"><thead><tr><th>Monitoring</th><th>If the standard site cannot be used</th></tr></thead><tbody>
<tr><th scope="row">ECG and oximetry</th><td>If exudate and cream prevent electrodes from sticking, needle electrodes, surgical staples or areas that lie under the patient, such as the back, may be considered. [[K8 C2 s. 1204]] For the oximeter the ear, nose or tongue can be used. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Pressure</th><td>If a cuff over a wound or new graft is unavoidable, use a sterile cuff and protect the underlying tissue. [[K8 C2 s. 1204]] In rapid or severe bleeding, consider an arterial catheter for continuous measurement and sampling. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Waveform</th><td>The arterial waveform and respiratory variation can give information about cardiac output and fluid responsiveness and can guide fluid and vasoactive therapy. [[K8 C2 s. 1204]] A multilumen catheter allows central venous pressure monitoring and simultaneous therapy. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Temperature and muscle function</th><td>Monitor for hypothermia; a rise of &gt;2 °C during transfusion may suggest a reaction. [[K8 C2 s. 1204]] Continuous infusion of a muscle relaxant is rarely necessary. As dose requirements vary, monitor neuromuscular function whenever neuromuscular block is used. [[K8 C2 s. 1204]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-pk">
<h2>Why does the same dose have a different effect?</h2>
<p class="intro">In the first 0–48 hours, elimination of some drugs falls, whereas in the hyperdynamic phase after resuscitation, clearance of flow-sensitive drugs may increase. [[K8 C2 s. 1204]]</p>
<div class="viz"><div class="viz-head"><h3>Organ blood flow and drug clearance</h3></div><div data-viz="rs06b_pk"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Organ sizes, flow rate and bar lengths are schematic. [[K8 C2 s. 1204]]</p></div>
<p>The severity of the burn and the time elapsed change both pharmacokinetics (PK) and pharmacodynamics (PD). [[K8 C2 s. 1204]] In addition to changes in the circulation, lungs, liver, kidneys and plasma proteins, hormones and exogenous ligands affect receptors. [[K8 C2 s. 1204]]</p>
<p>Rapid loss of fluid from the vessels lowers cardiac output and tissue perfusion. [[K8 C2 s. 1204]] Despite adequate resuscitation, low output and reduced renal and hepatic blood flow may persist. [[K8 C2 s. 1204]] When gut perfusion is reduced, oral absorption is delayed. [[K8 C2 s. 1204]]</p>
<p>When the hyperdynamic circulation begins, cardiac output rises and more blood goes to the kidney and liver. [[K8 C2 s. 1204]] If drug clearance depends on organ blood flow, a higher dose may then be needed to maintain the same effect. [[K8 C2 s. 1204]]</p>
<p><strong>When reading the diagram</strong>, compare the slow flow in the early phase with the same organs receiving more blood after resuscitation. [[K8 C2 s. 1204]] This difference is particularly important for drugs with a high hepatic extraction ratio. [[K8 C2 s. 1204]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-bag">
<h2>Why distinguish between the total amount of drug and the free fraction?</h2>
<p class="intro">After a burn, the two main plasma proteins that bind drugs change in opposite directions. [[K8 C2 s. 1204]]</p>
<div class="viz"><div class="viz-head"><h3>Binding to albumin and α₁-acid glycoprotein (AAG)</h3></div><div data-viz="rs06b_bag"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The diagram uses the same number of drug symbols. Binding ratios and protein shapes are representative. [[K8 C2 s. 1204]]</p></div>
<p>Moving markers represent free drug, and markers on the protein represent bound drug. [[K8 C2 s. 1204]] In the AAG view, follow the binding of a cationic drug such as lidocaine or propranolol. [[K8 C2 s. 1204]] As protein abundance increases, the fraction of such a drug that remains free in the circulation falls. [[K8 C2 s. 1204]]</p>
<table class="tbl"><thead><tr><th>Determinant</th><th>Expected change and example</th></tr></thead><tbody>
<tr><th scope="row">Albumin</th><td>Albumin, which binds acidic and neutral drugs, falls. [[K8 C2 s. 1204]] This fall, together with ongoing fluid leak from the wound or during resuscitation, can contribute to an increased volume of distribution for propofol, fentanyl and muscle relaxants. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">α₁-acid glycoprotein (AAG)</th><td>AAG, an acute-phase reactant, can at least double. [[K8 C2 s. 1204]] Binding of cationic lidocaine, propranolol, muscle relaxants and some opioids increases, and the free fraction falls. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">High hepatic extraction</th><td>Clearance of propofol and fentanyl is determined mainly by hepatic blood flow. [[K8 C2 s. 1204]] The effect of protein binding is relatively small. [[K8 C2 s. 1204]] Clearance may fall in hypotension and hypovolaemia and may rise in the hyperdynamic phase. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Low hepatic extraction</th><td>Because only free drug is metabolised, clearance is sensitive to protein changes and little affected by hepatic blood flow. [[K8 C2 s. 1204–1205]]</td></tr>
<tr><th scope="row">Kidney</th><td>In hypermetabolism, renal blood flow and glomerular filtration increase. [[K8 C2 s. 1204]] Gentamicin, cephalosporins and ranitidine may be cleared more rapidly. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Metabolism</th><td>Phase I oxidation, reduction, hydroxylation and demethylation may be impaired (diazepam). [[K8 C2 s. 1205]] Phase II conjugation, glucuronidation and sulfation are less affected (lorazepam). [[K8 C2 s. 1205]]</td></tr>
<tr><th scope="row">Other losses</th><td>Systemic drug can leak from the wound, and bleeding during surgery can increase drug loss. [[K8 C2 s. 1205]]</td></tr>
</tbody></table>
<p><strong>The fentanyl example</strong> shows why it matters to think about distribution and elimination separately. [[K8 C2 s. 1204–1205]] Early hypovolaemia can reduce hepatic blood flow and fentanyl clearance. [[K8 C2 s. 1204–1205]] In the hyperdynamic period, increased clearance and an enlarged volume of distribution together can contribute to a higher requirement. [[K8 C2 s. 1204–1205]]</p>
<p>For a drug with low extraction, the same change in flow does not affect clearance to a similar extent. [[K8 C2 s. 1204–1205]] This time, ask which factors change the fraction that is not bound to proteins and is available for metabolism. [[K8 C2 s. 1204–1205]]</p>
<p>Because the drug–receptor interaction in the target organ also changes, the response may be unpredictable. [[K8 C2 s. 1204]] For this reason, the dose may need to be altered, and sometimes a drug such as suxamethonium may need to be excluded altogether. [[K8 C2 s. 1204]]</p>
<h3>Induction and maintenance</h3>
<p>In choosing an IV or inhalational agent, consider haemodynamic status, lung function and the difficulty of securing the airway together. [[K8 C2 s. 1205]] Rapid-acting, non-pungent sevoflurane facilitates inhalation induction in a child, in an adult with an abnormal airway, or when there is no vascular access. [[K8 C2 s. 1205]]</p>
<p>The choice of volatile agent does not appear to change the outcome markedly. [[K8 C2 s. 1205]] The long-term effect of repeated anaesthetics in a child is uncertain. [[K8 C2 s. 1205]] Because both the volume of distribution and the clearance of propofol increase in the hyperdynamic phase, a larger bolus or a higher infusion rate may be needed to reach the target concentration. [[K8 C2 s. 1205]] Monitor the circulatory effects while raising the dose. [[K8 C2 s. 1205]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-opioid">
<h2>Can the same plan manage both pain during dressing changes and continuous pain?</h2>
<p class="intro">For continuous pain a long-acting agent, and for a short procedure an agent with rapid onset and short duration, may be more appropriate. [[K8 C2 s. 1205]]</p>
<div class="viz"><div class="viz-head"><h3>Continuous pain and the stimulus added during the procedure</h3></div><div data-viz="rs06b_opioid"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The pain intensity and time intervals in the diagram are illustrative. [[K8 C2 s. 1205]] [[K8 C2 s. 1210]]</p></div>
<p><a href="#/dersler/farmakoloji/10a">Opioids</a> offer potent analgesia, dose-dependent sedation, different routes and durations of action. [[K8 C2 s. 1205]] The team's familiarity with their benefits and risks is a major advantage in wound care. [[K8 C2 s. 1205]] It is uncertain which agent causes fewer side effects. [[K8 C2 s. 1205]]</p>
<ul>
<li>In the acute period, morphine sulfate, hydromorphone or fentanyl is given IV and titrated to response. [[K8 C2 s. 1205]] Extended-release morphine, a fentanyl patch and methadone are given as examples for continuous pain, and IV fentanyl and alfentanil for procedures. [[K8 C2 s. 1205]]</li>
<li>Do not stop existing opioid and sedative infusions, in order to maintain a stable effect. [[K8 C2 s. 1205]] For surgical analgesia, it may be necessary to increase the rate or switch to another agent. [[K8 C2 s. 1205]]</li>
<li>Fentanyl is frequently used for analgesia in the operating theatre and for sedation in the burn unit. [[K8 C2 s. 1205]] For morphine, one study found reduced volume of distribution and clearance, and a prolonged half-life was expected. [[K8 C2 s. 1205]] Another adult study found no significant PK difference. [[K8 C2 s. 1205]]</li>
<li>IV patient-controlled analgesia has been found effective and safe for acute pain and procedural pain in both children and adults. [[K8 C2 s. 1205]] It also gives the patient some control over their care. [[K8 C2 s. 1205]]</li>
</ul>
<h3>Sedation and analgesia options</h3>
<p>The options given in Table 87.2 of the book vary with the patient's phase, ventilatory support and whether the target is anxiety or pain. [[K8 C2 s. 1206]]</p>
<table class="tbl"><thead><tr><th>Situation and target</th><th>Continuous care</th><th>During the procedure</th></tr></thead><tbody>
<tr><th scope="row">Acute, ventilated · anxiety</th><td>Midazolam, dexmedetomidine or propofol infusion, antipsychotics [[K8 C2 s. 1206]]</td><td>Midazolam bolus, faster dexmedetomidine infusion, antipsychotics or propofol boluses [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Acute, ventilated · pain</th><td>Morphine infusion [[K8 C2 s. 1206]]</td><td>Morphine bolus, IV ketamine [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Acute, non-ventilated · anxiety</th><td>Regular oral or IV lorazepam or dexmedetomidine [[K8 C2 s. 1206]]</td><td>Oral or IV lorazepam [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Acute, non-ventilated · pain</th><td>Regular oral or IV morphine [[K8 C2 s. 1206]]</td><td>Oral or IV morphine [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Transition to the chronic phase · anxiety</th><td>Regular oral lorazepam or an antipsychotic [[K8 C2 s. 1206]]</td><td>Oral lorazepam or an antipsychotic [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Transition to the chronic phase · pain</th><td>Regular morphine or methadone [[K8 C2 s. 1206]]</td><td>Oral morphine or oxycodone [[K8 C2 s. 1206]]</td></tr>
</tbody></table>
<h3>When tolerance increases</h3>
<p>Tolerance is a decrease in analgesic effect with repeated exposure. [[K8 C2 s. 1205]] It can begin in the first week of uninterrupted use, and doses far above the usual may be needed. [[K8 C2 s. 1205]] In burned animals, desensitisation and a decrease in number of μ-opioid receptors, and an increase in protein kinase C-γ and NMDA receptors, have been reported. [[K8 C2 s. 1205]]</p>
<p>The increase in NMDA receptors may explain the rise in ketamine requirement for anaesthesia. [[K8 C2 s. 1205]] Rapid dose escalation, respiratory depression, acute tolerance and hyperalgesia make it important to target different mechanisms together. [[K8 C2 s. 1205]] In advanced morphine tolerance, clonidine, dexmedetomidine, ketamine and methadone have been found useful. [[K8 C2 s. 1205]]</p>
<table class="tbl"><thead><tr><th>Adjunct</th><th>Benefit and limit</th></tr></thead><tbody>
<tr><th scope="row">Paracetamol and NSAIDs</th><td>They may be the first choice in a small burn, but a ceiling effect limits their benefit alone in severe pain. [[K8 C2 s. 1205]] Because of bleeding, gastrointestinal, cardiac and renal complications, non-steroidal anti-inflammatory drugs are generally avoided in an extensive burn. [[K8 C2 s. 1205]]</td></tr>
<tr><th scope="row">α₂ agonists</th><td>Clonidine and dexmedetomidine can contribute to analgesia without depressing breathing. [[K8 C2 s. 1205–1206]] Because of the risk of hypotension, especially in hypovolaemia and at high doses, they should not be used in a patient with unstable circulation. [[K8 C2 s. 1205–1206]]</td></tr>
<tr><th scope="row">Dexmedetomidine</th><td>It can reduce opioid requirement and, especially compared with benzodiazepines, the risk of delirium in the ICU. [[K8 C2 s. 1206]] The clinical significance of the increase in excitability of heat-sensitive nociceptors in the skin with α₂ agonists is uncertain. [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Benzodiazepines</th><td>Anxiety can increase acute pain. [[K8 C2 s. 1206]] Adding a benzodiazepine to the opioid before wound care may be helpful, especially if baseline pain or procedural anxiety is high. [[K8 C2 s. 1206]] Prolonged use of midazolam can increase opioid tolerance. [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Gabapentin</th><td>This anticonvulsant is used in chronic and neuropathic pain and may modulate central sensitisation and hyperalgesia. [[K8 C2 s. 1206]] Benefit has been reported in some studies when added to an opioid. [[K8 C2 s. 1206]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-ketamin">
<h2>Why can pressure fall after a ketamine bolus?</h2>
<p class="intro">In a major burn, persistently high catecholamine levels can desensitise β-adrenoceptors and reduce their number, and the direct myocardial depressant effect of ketamine can become prominent. [[K8 C2 s. 1206]]</p>
<div class="viz"><div class="viz-head"><h3>Catecholamine response and myocardial depression</h3></div><div data-viz="rs06b_ketamin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The arterial pressure trace, receptor number and contraction amplitude are schematic. [[K8 C2 s. 1206]]</p></div>
<p>In interpreting the effect of <a href="#/dersler/farmakoloji/09c">ketamine</a>, think separately about the amount of catecholamine released and the capacity of the myocardium to respond to this stimulus. [[K8 C2 s. 1206]] In the diagram the stimulus continues in both states, but in the desensitised cell the same stimulus has a weaker effect. [[K8 C2 s. 1206]]</p>
<p>Even when ketamine stimulates catecholamine release, a bolus can cause hypotension in some patients. [[K8 C2 s. 1206]] Even so, relative preservation of circulation, persistence of hypoxic and hypercapnic responses, and reduced airway resistance can be advantages in induction and maintenance. [[K8 C2 s. 1206]]</p>
<ul>
<li>In the cataleptic state, in which limbic and cortical functions are dissociated, rapid deep sedation, analgesia and amnesia develop. [[K8 C2 s. 1206]] Non-competitive NMDA antagonism is thought to limit central sensitisation and the increase in response with repeated stimulation (wind-up), and so may reduce tolerance and hyperalgesia. [[K8 C2 s. 1206]]</li>
<li>It can be used alone or as an adjunct in every phase. [[K8 C2 s. 1206]] With IV administration, rapid onset and a short duration of action due to distribution are useful in procedures needing deep sedation, such as dressings and vascular access. [[K8 C2 s. 1206]]</li>
<li>Preservation of muscle tone and protective reflexes may reduce the need for airway intervention in patients with fresh facial grafts, when removing stents or dressings, in short catheter changes and in toxic epidermal necrolysis. [[K8 C2 s. 1206]]</li>
<li>The anti-inflammatory effect may be useful in sepsis or burns, and peripheral vasoconstriction when there is a risk of hypothermia. [[K8 C2 s. 1206]] It is unclear whether vasoconstriction occurs in a major burn and whether it reduces bleeding. [[K8 C2 s. 1206]]</li>
<li>The book reports that when moving from the ICU to the ward the IV infusion can be continued and, after long use, rapidly stopped. [[K8 C2 s. 1206]] Tolerance can develop over time. [[K8 C2 s. 1206]]</li>
<li>Nausea, vomiting, hallucinations, mood changes, strange dreams and delirium can occur, especially when given alone, at high dose or rapidly. [[K8 C2 s. 1206]] Adding a benzodiazepine can reduce their frequency and severity. [[K8 C2 s. 1206]]</li>
</ul>
<h3>Assess the donor site separately</h3>
<p>The donor site for a split-thickness skin graft is often more painful than the grafted wound. [[K8 C2 s. 1207]] If the recipient and donor sites are in different regions, a single block may not cover both. [[K8 C2 s. 1207]] Regional techniques can also be used as the main anaesthetic, but they are more often added to reduce opioid consumption and improve postoperative analgesia. [[K8 C2 s. 1207]]</p>
<table class="tbl"><thead><tr><th>Area</th><th>Method and limitation</th></tr></thead><tbody>
<tr><th scope="row">Donor site</th><td>Before the skin is taken, tumescent local anaesthesia, subcutaneous catheter infusion, or a peripheral or central block may be considered. [[K8 C2 s. 1206–1207]]</td></tr>
<tr><th scope="row">Lower limb</th><td>Spinal and epidural anaesthesia can be effective, but coverage may be inadequate if the graft is on the leg and the donor site is on the arm or trunk. [[K8 C2 s. 1207]] Epidural local anaesthetic or opioid can reduce continuous and procedural pain. [[K8 C2 s. 1207]] Sympathetic block and peripheral vasodilatation can also be achieved. [[K8 C2 s. 1207]]</td></tr>
<tr><th scope="row">Trunk</th><td>A paravertebral block or <a href="#/dersler/klinik/23h">transversus abdominis plane block</a> can provide donor site analgesia. [[K8 C2 s. 1207]] With both techniques, a catheter can prolong the duration. [[K8 C2 s. 1207]]</td></tr>
<tr><th scope="row">Thigh</th><td>For the commonly used lateral thigh, a <a href="#/dersler/klinik/23d">block of the lateral femoral cutaneous nerve</a>, which carries sensation only, is suitable. [[K8 C2 s. 1207]] If skin will also be taken extensively from the anterior and medial thigh, a fascia iliaca compartment block may be considered. [[K8 C2 s. 1207]]</td></tr>
</tbody></table>
<p>Advancing a neuraxial needle through colonised burn tissue raises concern about contamination of the meninges. [[K8 C2 s. 1207]] Although increased infection has been reported in vascular catheters close to a burn, there are no data showing an increased incidence of epidural abscess. [[K8 C2 s. 1207]]</p>
<p>Despite the theoretical risk of infection with catheters used for truncal blocks, the book cites no reported cases. [[K8 C2 s. 1207]] It notes that the possible consequences may be milder than those of an epidural abscess. [[K8 C2 s. 1207]]</p>
<p>Liver function, protein binding and volume of distribution can alter the effect of local anaesthetics. [[K8 C2 s. 1207]] Although tolerance or the frequency of side effects does not appear markedly different, attention to nerve and cardiac toxicity is needed in a severely ill patient. [[K8 C2 s. 1207]] According to the book, liposomal lidocaine and bupivacaine may remain at the injection site and act for longer but have yet to be studied in burns. [[K8 C2 s. 1207]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-nmb">
<h2>One receptor change, two different dangers</h2>
<p class="intro">When extrajunctional acetylcholine receptors proliferate, depolarisation with suxamethonium can lead to excessive potassium efflux, hyperkalaemia and cardiac arrest. [[K8 C2 s. 1207]]</p>
<div class="viz"><div class="viz-head"><h3>Receptors spreading beyond the junction on the muscle membrane</h3></div><div data-viz="rs06b_nmb"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Channel shapes, receptor number and ion flow are schematic. [[K8 C2 s. 1207]]</p></div>
<p>In the diagram, first find the area where the nerve terminal meets the muscle. [[K8 C2 s. 1207]] In the view after a burn, acetylcholine receptors are present outside the junction as well. [[K8 C2 s. 1207]] When suxamethonium is chosen, the markers moving out of the muscle through the channels represent potassium. [[K8 C2 s. 1207]]</p>
<p>When you choose a non-depolarising agent, focus instead on how the same increase in receptors makes it harder to produce neuromuscular block (NMB). [[K8 C2 s. 1207]] In addition to the increase in receptor numbers, protein binding can reduce the amount of free drug in the circulation. [[K8 C2 s. 1207]]</p>
<p>The book uses the phrase <strong>avoid suxamethonium for 48–72 hours</strong> after the burn. [[K8 C2 s. 1207]] Because the same page states that the response can last more than a year, this period does not give a safe time to restart. [[K8 C2 s. 1207]]</p>
<p class="note plain"><strong>Atlas note.</strong> The book's phrase “for 48–72 hours” can be misread; the period during which suxamethonium should be avoided <em>begins</em> about 24–48 hours after the burn. <a href="#/dersler/resus/01c">Lesson 01c</a> reports that the risk can last up to two years, and the <a href="#/dersler/farmakoloji/12b">pharmacology lesson</a> up to 18 months.</p>
<ul>
<li>The duration of the hyperkalaemic response may depend on the severity of the injury, additional critical illness and recovery of the muscle. [[K8 C2 s. 1207]] Disuse due to contracture, prolonged bed rest, malnutrition and possible critical illness myopathy may increase the risk. [[K8 C2 s. 1207]]</li>
<li>Resistance to non-depolarising muscle relaxants has been reported in children even after <strong>463 days</strong>. [[K8 C2 s. 1207]] This indirect finding suggests that the risk of hyperkalaemia with suxamethonium may last longer than a year, but it is not known whether the hyperkalaemia can be fatal at that stage. [[K8 C2 s. 1207]]</li>
<li>Evidence is insufficient that a small dose of suxamethonium (0.1 mg/kg) for laryngospasm would cause less hyperkalaemia. [[K8 C2 s. 1207]]</li>
</ul>
<h3>Why does non-depolarising block weaken?</h3>
<p>Non-depolarising muscle relaxants are generally preferred in burns. [[K8 C2 s. 1207]] Sensitivity to these agents falls roughly in parallel with the tendency to a hyperkalaemic response. [[K8 C2 s. 1207]] The required dose rises, onset is delayed and paralysis may be shorter. [[K8 C2 s. 1207]] Resistance is closely related to the extent of the burn and the time elapsed since it. [[K8 C2 s. 1207]]</p>
<ul>
<li><strong>PD</strong> — Acetylcholine receptors on the muscle membrane, including the fetal and neuronal α7 types, increase. [[K8 C2 s. 1207]] The reduced effect of atracurium, which is broken down independently of organs by Hofmann elimination, supports the view that a large part of the resistance arises from the target tissue. [[K8 C2 s. 1207]]</li>
<li><strong>PK</strong> — Binding to AAG and elimination via the kidney and liver increase. [[K8 C2 s. 1207]]</li>
<li>No direct study of the effect of cisatracurium after a burn is cited. [[K8 C2 s. 1208]] It is inferred that pharmacodynamics may change and that dose adjustment may be necessary. [[K8 C2 s. 1208]]</li>
</ul>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-roku">
<h2>How much faster is onset as the dose increases?</h2>
<p class="intro">When suxamethonium is contraindicated and rapid paralysis is needed, rocuronium is preferred, and 1.2–1.5 mg/kg has been recommended for rapid sequence intubation in a severe burn. [[K8 C2 s. 1207]]</p>
<div class="viz"><div class="viz-head"><h3>Decline of the muscle response over time after rocuronium</h3></div><div data-viz="rs06b_roku"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curves and bars, read approximately from Figure 87.5, show the residual response. Onset times are taken from the book's caption. The stimulus trace is schematic. [[K8 C2 s. 1208]]</p></div>
<p><strong>Reading the curve</strong> — The vertical axis shows the declining TOF ratio, as in the book's graph. [[K8 C2 s. 1208]] A line going down shows that the muscle response is being suppressed. [[K8 C2 s. 1208]] The lines have been read approximately from the printed figure; for a numerical comparison of onset, use the caption values below. [[K8 C2 s. 1208]]</p>
<ul>
<li>First compare the two groups that received 0.9 mg/kg. [[K8 C2 s. 1208]] Because the curve of burned adults at the same dose stays further to the right, it takes longer to reach similar suppression. [[K8 C2 s. 1208]]</li>
<li>Then look only at the burn groups. [[K8 C2 s. 1208]] Raising the dose to 1.5 mg/kg speeds onset, but the curve does not coincide with the 0.9 mg/kg curve of the non-burned group. [[K8 C2 s. 1208]]</li>
<li>Move the time marker to the 60, 90 and 120 s positions. [[K8 C2 s. 1208]] Watch in which group the muscle response falls earlier and in which it lasts longer. [[K8 C2 s. 1208]]</li>
</ul>
<p>In Figure 87.5 there are about 25 adults in each group. [[K8 C2 s. 1208]] The group with a mean TBSA burn of 40% was studied at least one week after the injury. [[K8 C2 s. 1208]] The book defines the train-of-four (TOF) ratio from responses recorded in the muscle during 2 Hz nerve stimulation. [[K8 C2 s. 1208]]</p>
<table class="tbl"><thead><tr><th>Group and dose</th><th>Onset according to the caption of Figure 87.5</th></tr></thead><tbody>
<tr><th scope="row">No burn · 0.9 mg/kg</th><td>95% suppression of the evoked twitch is seen within ≤60 s. [[K8 C2 s. 1208]]</td></tr>
<tr><th scope="row">Burn · 0.9 mg/kg</th><td>Onset with the same dose takes &gt;120 s. [[K8 C2 s. 1208]]</td></tr>
<tr><th scope="row">Burn · 1.5 mg/kg</th><td>The curve shifts to the left, but onset still takes &gt;90 s. [[K8 C2 s. 1208]]</td></tr>
</tbody></table>
<p>The main text gives the time to effective muscle relaxation as about 90 s with the high dose and less than 60 s in the control group. [[K8 C2 s. 1207]] These do not determine the moment of readiness for intubation in an individual patient. [[K8 C2 s. 1207]]</p>
<p>Even at a high dose, the duration of action can vary widely. [[K8 C2 s. 1207]] Assess dose requirement and adequacy of recovery with neuromuscular monitoring. [[K8 C2 s. 1207]] Preliminary data suggest that with sugammadex, a modified cyclodextrin that reverses rocuronium and vecuronium block, muscle function may recover as quickly as in other patients. [[K8 C2 s. 1207]]</p>
<p>No burn-specific difficulty has been described in reversal with acetylcholinesterase inhibitors such as neostigmine. [[K8 C2 s. 1208]] Recovery from neuromuscular block in patients with burns has been observed even at serum concentrations that suppress the twitch by 100% in non-burned patients. [[K8 C2 s. 1208]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-kan">
<h2>How does the excised area affect blood loss?</h2>
<p class="intro">According to published estimates, 3.5–5% of circulating blood volume may be lost for every 1% of TBSA excised. [[K8 C2 s. 1208]]</p>
<div class="viz"><div class="viz-head"><h3>Estimated blood volume loss per area excised</h3></div><div data-viz="rs06b_kan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The skin section is schematic. The two lines show the proportional equivalent of the estimates reported for 1% of TBSA. [[K8 C2 s. 1208]]</p></div>
<p>In the graph, the horizontal axis shows the area excised as a percentage of TBSA and the vertical axis shows blood loss as a percentage of total blood volume. [[K8 C2 s. 1208]] The lower and upper lines represent the two ends of the published estimates. [[K8 C2 s. 1208]] Distinguish between these percentages, which have different denominators. [[K8 C2 s. 1208]]</p>
<p>Hyperdynamic circulation and inflammatory hyperaemia increase bleeding. [[K8 C2 s. 1208]] In partial-thickness burn excision, loss can exceed that in full-thickness or fascial excision. [[K8 C2 s. 1208]] Using diffuse bleeding, which shows viability, as the endpoint for the surgeon can also increase loss. [[K8 C2 s. 1208]]</p>
<ul>
<li><strong>Before starting</strong> — Correct intravascular volume before induction and have blood products ready before wide excision. [[K8 C2 s. 1208]] Agree with the surgeon on the area, duration, haemostasis method and tumescent volume. [[K8 C2 s. 1208]] Rapid removal of eschar can cause hypovolaemia and hypotension. [[K8 C2 s. 1208]]</li>
<li><strong>When measuring</strong> — Not all blood reaches the suction canister, swabs may already be soaked in a haemostatic agent, and large dressings can conceal ongoing bleeding. [[K8 C2 s. 1208]] Both too little and too much fluid can increase postoperative complications. [[K8 C2 s. 1208]]</li>
<li><strong>When deciding</strong> — No single measure is sufficient. [[K8 C2 s. 1208]] Evaluate perfusion with base deficit and lactate, together with red cell mass, coagulation, pulse and the arterial waveform. [[K8 C2 s. 1208]] Serial haemoglobin measurements are useful in euvolaemic patients. [[K8 C2 s. 1208]] Physiological requirement and expected ongoing loss may necessitate transfusion before severe anaemia develops. [[K8 C2 s. 1208]]</li>
<li><strong>In the small child</strong> — Minimise the tumescent volume given to the donor and burn sites. [[K8 C2 s. 1208]] Absorption after a few hours can cause pulmonary oedema. [[K8 C2 s. 1208]]</li>
</ul>
<h3>Massive bleeding and haemostasis</h3>
<p>The book lists among the criteria for <a href="#/dersler/klinik/25c">massive bleeding</a> loss of the total blood volume in 24 hours, administration of 4 units of red cells in one hour, and sustained loss of &gt;150 mL/min. [[K8 C2 s. 1208]]</p>
<p>In civilian and military trauma, lower mortality has been reported with early, high-volume fresh frozen plasma. [[K8 C2 s. 1208]] Patients resuscitated after burns differ from those in traumatic haemorrhagic shock. [[K8 C2 s. 1208]] That plasma may prevent coagulopathy in massive burn bleeding is an assumption based on this experience. [[K8 C2 s. 1208]]</p>
<p>In severe blood loss, platelets may be needed, but the targets are not clear. [[K8 C2 s. 1208]] Using thromboelastometry to guide blood product selection can reduce transfusion requirements. [[K8 C2 s. 1208]] Because more transfusion is associated with worse outcomes, surgical haemostasis and shortening the duration of the procedure are important. [[K8 C2 s. 1208]]</p>
<p>Diluted adrenaline (epinephrine) can be applied topically or subcutaneously to the burn or donor site. [[K8 C2 s. 1208]] Limb elevation, an extremity tourniquet, pressure dressings, topical thrombin and fibrinogen are other options. [[K8 C2 s. 1208]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-cerrahi">
<h2>Down to viable tissue, or down to fascia?</h2>
<p class="intro">In tangential excision the surgeon removes thin layers down to a viable graft bed, whereas in fascial excision the skin and subcutaneous tissue are removed down to the muscle fascia. [[K8 C2 s. 1209]]</p>
<div class="viz"><div class="viz-head"><h3>Tissue remaining after tangential and fascial excision</h3></div><div data-viz="rs06b_cerrahi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The thickness and number of the layers and the speed of removal are schematic. [[K8 C2 s. 1209]]</p></div>
<p>In the section, follow the line of fascia covering the muscle at the bottom. [[K8 C2 s. 1209]] In the tangential option, eschar is removed in layers while as much healthy tissue as possible is left. [[K8 C2 s. 1209]] In the fascial option the graft bed is deeper because the subcutaneous tissue is also removed. [[K8 C2 s. 1209]]</p>
<p>Area, site, depth, the patient's condition and the team's resources determine the plan. [[K8 C2 s. 1209]] The first excision is often performed within the first 72 hours. [[K8 C2 s. 1209]] In a major burn, early removal of necrotic tissue is associated with less infection, transfusion, hypermetabolism and death, and with better cardiac function. [[K8 C2 s. 1209]]</p>
<p>It may be delayed for stabilisation or to distinguish the area that will heal spontaneously. [[K8 C2 s. 1209]] The first target is usually the largest deep burn area, often on the front or back of the trunk or on the limbs, that can be safely excised and immediately closed. [[K8 C2 s. 1209]]</p>
<ul>
<li>In selected patients, excision of up to 50% of TBSA in a single session with less blood loss and hypothermia is reported. [[K8 C2 s. 1209]] If there is comorbidity or systemic instability, it may be safer to proceed with small procedures several days apart until all full-thickness burn tissue has been excised. [[K8 C2 s. 1209]]</li>
<li>At each stage, prepare sufficient autograft or allograft. [[K8 C2 s. 1209]] Immediate closure supports haemostasis. [[K8 C2 s. 1209]] The surgeon and anaesthetist must stay in constant communication and be able to stop the procedure if the patient becomes unstable. [[K8 C2 s. 1209]]</li>
<li>The tangential approach preserves viable tissue and generally gives a better cosmetic result. [[K8 C2 s. 1209]] The fascial approach, used in life-threatening burns requiring speed, is also seen in the elderly. [[K8 C2 s. 1209]] Dissection is easier, bleeding is less and the highly vascular fascia is favourable for a graft. [[K8 C2 s. 1209]]</li>
<li>The price of fascial excision can be contour deformity, permanent complete loss of sensation, and distal lymphoedema due to removal of lymphatic vessels. [[K8 C2 s. 1209]]</li>
</ul>
<p>An open bed predisposes to invasive infection and to loss of fluid, electrolytes and protein. [[K8 C2 s. 1209]] The ideal cover is autograft. [[K8 C2 s. 1209]] In a very extensive burn, allograft or a skin substitute can be used until autograft is available. [[K8 C2 s. 1209]]</p>
<p>Temporary cover reduces mechanical trauma, water and heat loss by evaporation, and bacterial passage. [[K8 C2 s. 1209]] It is also used to relieve pain, support epithelialisation, or protect the surface while healing continues under large grafts. [[K8 C2 s. 1209]] No ideal skin substitute has been found, including cultured epithelial cells and dermal analogues. [[K8 C2 s. 1209]]</p>
<h3>Why can hypothermia be so severe?</h3>
<p>Inflammation raises the hypothalamic temperature set point, and metabolism accelerates to reach this target. [[K8 C2 s. 1209]] Vasodilatation with anaesthesia and alcohol-based skin preparation can increase heat loss. [[K8 C2 s. 1209]] Cooling further raises oxygen requirement and catabolism. [[K8 C2 s. 1209]]</p>
<table class="tbl"><thead><tr><th>Phase</th><th>Consequence and precaution</th></tr></thead><tbody>
<tr><th scope="row">Excision</th><td>Cardiac output may fall, arrhythmia may develop, hypoxic pulmonary vasoconstriction may be impaired and the oxyhaemoglobin dissociation curve shifts to the left. [[K8 C2 s. 1209]] Coagulation, liver and kidney function and inotropic response may be impaired. [[K8 C2 s. 1209]]</td></tr>
<tr><th scope="row">&lt;36.0 °C</th><td>Hypothermia at this level during surgery is associated with more blood loss, wound infection and acute lung injury. [[K8 C2 s. 1209]]</td></tr>
<tr><th scope="row">Recovery</th><td>Hypothermia can impair drug clearance and mask hypovolaemia. [[K8 C2 s. 1209]] Shivering can displace the graft, increase oxygen consumption by up to 500%, and alter cardiac and respiratory load and nutritional requirement. [[K8 C2 s. 1209]]</td></tr>
<tr><th scope="row">Environment</th><td>Warm the room before induction and use warm blankets during transfer. [[K8 C2 s. 1209]] The book reports an operating theatre temperature of generally 27–38 °C (80–100 °F) according to age and severity. [[K8 C2 s. 1209]] Although it feels hot to staff, it may be necessary for the patient. [[K8 C2 s. 1209]]</td></tr>
<tr><th scope="row">Surface</th><td>Monitor temperature closely, reduce unnecessary exposure, and wrap the head and limbs in plastic or insulating material. [[K8 C2 s. 1209]] Use a warm air blanket, a blood and fluid warmer and, especially, a heated water mattress, which can be particularly effective. [[K8 C2 s. 1209]] A child loses heat more rapidly. [[K8 C2 s. 1209]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-agri">
<h2>How do pain and itch change as the wound closes?</h2>
<p class="intro">Fresh excision and donor sites can cause severe pain, and during healing, scratching can damage the thin epithelium and the graft and increase pain again. [[K8 C2 s. 1210–1211]]</p>
<div class="viz"><div class="viz-head"><h3>Repeated stimulus, sensitisation and new epithelium</h3></div><div data-viz="rs06b_agri"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the diagram, moving dots show sensory conduction. Their frequency is illustrative only. [[K8 C2 s. 1210–1211]]</p></div>
<p>Pain on mobilisation can be more troublesome than continuous pain at rest. [[K8 C2 s. 1210]] Breakthrough pain and procedural pain during dressing changes, excision, grafting, physiotherapy and vascular cannulation can become chronic over time. [[K8 C2 s. 1210]] Treatment is often inadequate in both children and adults, particularly for wound care and dressings. [[K8 C2 s. 1210]]</p>
<p>Tissue and nerve injury initiate inflammation. [[K8 C2 s. 1210]] Excess production of calcitonin gene-related peptide and substance P, with NMDA activation, can sensitise Aδ and C fibres. [[K8 C2 s. 1210]] With primary and secondary hyperalgesia the effect of a stimulus changes, and even intact skin can become oversensitive. [[K8 C2 s. 1210]]</p>
<p>Repeated tissue trauma with infection and inflammation can cause plastic changes in <a href="#/dersler/fizyoloji/60">pain pathways</a>. [[K8 C2 s. 1210]] Hyperexcitability of the spinal dorsal horn can amplify the same input and contribute to persistent pain. [[K8 C2 s. 1210]]</p>
<h3>Return to the ICU</h3>
<p>Call the burn unit before the operation ends, leaving time to warm the room and prepare the ventilator and infusions. [[K8 C2 s. 1209–1210]] Plan extubation, safe transfer, team handover and analgesia together. [[K8 C2 s. 1209–1210]]</p>
<ul>
<li><strong>Extubation</strong> — In addition to standard criteria, assess airway patency, metabolic state, fluid given, ongoing bleeding and the timing of the next operation. [[K8 C2 s. 1210]] Patients already receiving ventilatory support usually continue to need it. [[K8 C2 s. 1210]] Ventilation may also be needed to protect a delicate facial or neck graft from movement in the first days. [[K8 C2 s. 1210]]</li>
<li><strong>Transfer</strong> — In both directions, provide appropriate monitors, oxygen, respiratory support, heat protection, adequate staff, resuscitation drugs and an IV line within easy reach. [[K8 C2 s. 1210]] For mechanically ventilated patients, at least two members of the anaesthesia team, or one team member and one specialist, are needed to manage ventilation, monitor the patient and administer drugs. [[K8 C2 s. 1210]]</li>
<li><strong>Handover</strong> — When moving between stretcher, bed and table, maintain adequate sedation and analgesia to prevent agitation and tube displacement. [[K8 C2 s. 1210]] Because the patient may be more unstable on return, hand over respiratory and circulatory support with monitors carefully. [[K8 C2 s. 1210]]</li>
<li><strong>First hours</strong> — Look for bleeding under the dressing, hypothermia, emergence delirium and increasing analgesic requirement. [[K8 C2 s. 1210]] In a pre-warmed room, a radiant heater, fluid warmer and warm blankets can be useful. [[K8 C2 s. 1210]] Hypertension and pulmonary oedema have been reported with late absorption of subcutaneous fluid and vasopressors. [[K8 C2 s. 1210]]</li>
<li><strong>Refractory pain</strong> — When tolerance has developed, sedative and analgesic requirement can rise far above what is expected. [[K8 C2 s. 1210]] In continuous postoperative pain that appears unresponsive to opioids, a <strong>bolus of about 0.25 mg/kg IV ketamine</strong> has been useful in some cases. [[K8 C2 s. 1210]]</li>
</ul>
<h3>Anxiety, withdrawal and itch</h3>
<p>Inadequate control of pain and anxiety can impair circulation, patient–ventilator synchrony, wound healing and mental state. [[K8 C2 s. 1210]] Fear can make acute care and rehabilitation harder and prolong admission, and can increase morbidity and mortality. [[K8 C2 s. 1210]] With inadequate treatment in a severe burn, post-traumatic stress disorder has been reported at rates up to 30%. [[K8 C2 s. 1210]]</p>
<ul>
<li>Make consistent, age-appropriate measurements. [[K8 C2 s. 1210]] Individualise opioids and other analgesics according to PK and PD variability. [[K8 C2 s. 1210]] In a standard protocol, explain the choice of drug, the dose and the escalation steps, use a limited list of drugs familiar to the team, and review the protocol often. [[K8 C2 s. 1210]]</li>
<li>In acute care and rehabilitation, cognitive behavioural therapy, distraction, relaxation, virtual reality and hypnosis may provide additional benefit. [[K8 C2 s. 1210]]</li>
<li>The anaesthetist can improve the protocol, coordinate different disciplines and educate the patient and the team. [[K8 C2 s. 1210–1211]] Specialist rounds and on-site training that address pain measurement, control, drugs and the handling of side effects can improve analgesia. [[K8 C2 s. 1210–1211]]</li>
<li>As the wound closes, drug requirements fall. [[K8 C2 s. 1211]] Taper opioids and other sedatives gradually to continue analgesia and anxiety control and to prevent withdrawal. [[K8 C2 s. 1211]] Safe extubation may be possible even while an opioid infusion continues. [[K8 C2 s. 1211]]</li>
</ul>
<p>Itch may accompany pain, and during healing itch becomes a common problem. [[K8 C2 s. 1210–1211]] It can disturb sleep and daily activities. [[K8 C2 s. 1210–1211]] Opioids, heat, movement and stress can trigger or aggravate it. [[K8 C2 s. 1210–1211]] It often gradually decreases but can persist even after complete healing. [[K8 C2 s. 1210–1211]]</p>
<p>Moisturising lotion, loose clothing and systemic antihistamines can be used. [[K8 C2 s. 1211]] Gabapentin and pregabalin may also give relief. [[K8 C2 s. 1211]]</p>
<p>Despite advances in resuscitation, wound closure, the treatment of infection and inhalation injury, a major burn affects almost every organ and carries a serious risk of death. [[K8 C2 s. 1211]] Because the falling incidence in developed countries limits clinical experience, training retains its importance from the initial airway intervention to intensive care and pain management. [[K8 C2 s. 1211]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-p1">
<h2>Part I · True or false</h2>
<p>Assess each statement independently, then check the rationale.</p>
<div data-viz="mtf" data-q="rs06b-1"></div>
<div data-viz="mtf" data-q="rs06b-2"></div>
<div data-viz="mtf" data-q="rs06b-3"></div>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-p2">
<h2>Part II · SOE 4 · Resuscitation and emergency medicine</h2>
<div class="note plain"><strong>Case opening</strong><p>A child with a facial and neck burn develops severe airway oedema. [[K8 C2 s. 1203]] How do you secure the airway and how do you plan the postoperative handover?</p></div>
<h3>Answer outline</h3>
<ol>
<li>I check for stridor, chest retractions and signs of shock and assess the child's level of consciousness. [[K8 C2 s. 1199]] I check mouth opening, jaw movement and the mask seal. [[K8 C2 s. 1202]]</li>
<li>If ventilation is doubtful, I consider a fibreoptic approach with preserved spontaneous breathing. [[K8 C2 s. 1202]] I explain the ketamine option in the child and preparation for a difficult tracheostomy with an experienced surgeon. [[K8 C2 s. 1203]]</li>
<li>In the child in the book, early tracheostomy was performed because of intense swelling. [[K8 C2 s. 1203]] I cannot derive a fixed time for everyone from this case. [[K8 C2 s. 1203]]</li>
<li>I monitor all fluids given, catheter position and heat loss. [[K8 C2 s. 1199]] I notify the unit and prepare respiratory support, warming, analgesia and staff before transfer. [[K8 C2 s. 1210]]</li>
</ol>
<p class="note plain"><strong>Draw/Explain</strong> Draw the 0.9 mg/kg rocuronium curve for the non-burned and burned groups in the adult study, then add the 1.5 mg/kg curve for the burn group. [[K8 C2 s. 1208]]</p>
<h3>Follow-up questions</h3>
<ul><li>Which risk associated with suxamethonium is indirectly supported by the observation on day 463?</li><li>Why do you reassess sedation in the child when the dressing is finished?</li><li>While pain at the donor site decreases, how can itch affect the graft?</li></ul>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-ozet">
<h2>Summary</h2>
<ul>
<li>Oedema and contracture can create the same problem at different times; reassess jaw and neck movement. [[K8 C2 s. 1202]]</li>
<li>Consider organ blood flow, protein binding and the target tissue response together. [[K8 C2 s. 1204]]</li>
<li>The main concerns are hyperkalaemia with suxamethonium and delayed onset of block with non-depolarising agents. For rapid sequence intubation, 1.2–1.5 mg/kg of rocuronium has been recommended. [[K8 C2 s. 1207]]</li>
<li>At handover, mention bleeding hidden by the dressing and late fluid absorption. [[K8 C2 s. 1210]]</li>
<li>During recovery, while tapering drugs gradually, ask how itch affects sleep and the new skin. [[K8 C2 s. 1211]]</li>
</ul>
<div data-viz="tamam" data-modul="resus" data-bolum="06b"></div>
<nav class="ders-gec" aria-label="Between lessons">
<a href="#/dersler/resus/06a">← Burn pathophysiology, inhalation/bronchoscopy, Lund–Browder/fluid targets and special burns (electrical, HF acid, SJS/TEN)</a>
<a href="#/dersler/resus">Contents →</a>
</nav>
</section>`
};
