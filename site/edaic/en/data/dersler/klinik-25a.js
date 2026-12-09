/* Klinik · Bölüm 25 · Ders 25a: İntravasküler hacim değerlendirmesi, kristalloid/kolloidler ve perioperatif sıvı (K7 s. 2246–2261). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['kl25a-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Assessment of intravascular volume and dynamic monitoring', kaynak: '[[K7 s. 2247–2250]]',
  onermeler: [
    { t: 'In hypovolaemia due to acute blood loss, haemoglobin and haematocrit fall markedly within the first hours.', d: false, n: 'Because there is not enough time for extravascular fluid to shift into the intravascular space, haemoglobin and haematocrit are usually unchanged in acute hypovolaemia secondary to acute blood loss. [[K7 s. 2249]]' },
    { t: 'In a mechanically ventilated patient, a stroke volume variation (SVV) above 10–15% suggests that the patient is more likely to respond to fluid.', d: true, n: 'In patients on controlled ventilation, normal SVV is below 10–15%, and higher values identify patients who may respond to fluid therapy. [[K7 s. 2250]]' },
    { t: 'A single central venous pressure (CVP) measurement is sufficient to determine a patient\'s volume status reliably.', d: false, n: 'All of these parameters are indirect and nonspecific measures; a single CVP measurement does not provide an accurate or reliable indicator of volume status. [[K7 s. 2247]][[K7 s. 2249]]' },
    { t: 'In a patient with low left ventricular compliance, a pulmonary artery occlusion pressure (PAOP) below 15 mmHg may be associated with relative hypovolaemia.', d: true, n: 'With normal left ventricular compliance a PAOP <8 mmHg suggests hypovolaemia, whereas in a ventricle with low compliance <15 mmHg may indicate relative hypovolaemia. [[K7 s. 2250]]' },
    { t: 'In dehydration, urine specific gravity is expected to be above 1.010 and urine osmolality above 450 mOsm/L.', d: true, n: 'Laboratory findings of dehydration include urine specific gravity >1.010, urine sodium <10 mEq/L, urine osmolality >450 mOsm/L and a BUN/creatinine ratio >10:1. [[K7 s. 2249]]' }
  ]
};
VERI.sorular['kl25a-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Properties of crystalloid and colloid solutions', kaynak: '[[K7 s. 2246]][[K7 s. 2251–2255]]',
  onermeler: [
    { t: 'The intravascular half-life of crystalloid solutions is about 20–30 minutes, whereas that of most colloids is 3–6 hours.', d: true, n: 'Crystalloids distribute rapidly through the extracellular space, whereas the high-molecular-weight substances in colloids keep fluid in the vessels through their oncotic activity. [[K7 s. 2246]][[K7 s. 2251]][[K7 s. 2253]]' },
    { t: 'Normal saline (0.9% NaCl) given in large volumes causes metabolic alkalosis because of its high bicarbonate content.', d: false, n: 'Because of its high chloride content and lack of bicarbonate, normal saline in large volumes produces hyperchloraemic metabolic acidosis and may contribute to perioperative acute kidney injury. [[K7 s. 2252]]' },
    { t: 'Correcting an intravascular volume deficit generally requires three to four times as much crystalloid as colloid.', d: true, n: 'Because crystalloids distribute throughout the whole extracellular fluid space, the same intravascular effect requires 3–4 times as much crystalloid as colloid. [[K7 s. 2251]]' },
    { t: 'Dextran 40 and 70 are safe first-line plasma expanders in patients with renal failure or at risk of acute kidney injury.', d: false, n: 'Dextran is associated with acute kidney injury and failure; it should not be given to patients with a history of kidney disease, to the elderly or to the critically ill. [[K7 s. 2254]]' },
    { t: 'Because plasma protein fraction (PPF) contains no albumin, it does not cause hypotensive allergic reactions even with rapid infusion.', d: false, n: 'In addition to albumin, PPF contains α- and β-globulins and has occasionally caused hypotensive allergic reactions, particularly when infused faster than 10 mL/min. [[K7 s. 2254]]' }
  ]
};
VERI.sorular['kl25a-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Perioperative fluid calculation, GDFT and allowable blood loss', kaynak: '[[K7 s. 2255–2261]]',
  onermeler: [
    { t: 'Patients who receive clear oral fluids and a carbohydrate load up to 2 hours before elective surgery arrive for surgery with an average deficit of 880 mL.', d: false, n: 'Patients who receive oral fluids and a carbohydrate load up to 2 hours before an elective procedure, and inpatients receiving preoperative IV maintenance fluids, arrive for surgery essentially without a fluid deficit. [[K7 s. 2256]]' },
    { t: 'By the 4-2-1 rule, the normal hourly maintenance fluid requirement of a 25-kg child is 85 mL/h.', d: false, n: '40 mL/h for the first 10 kg, 20 mL/h for the next 10 kg and 5 mL/h for the remaining 5 kg are added to give a total of 65 mL/h. [[K7 s. 2255–2256]]' },
    { t: 'A 4×4 surgical gauze swab fully soaked with blood holds about 10 mL, and a soaked laparotomy sponge holds 100–150 mL.', d: true, n: 'The book gives these values; irrigation fluid is subtracted from the volume in the suction canister; weighing gauze swabs and sponges improves accuracy, particularly in paediatrics. [[K7 s. 2257]]' },
    { t: 'When the haemoglobin concentration falls below 7 g/dL, resting cardiac output increases to maintain normal oxygen delivery.', d: true, n: 'There is no single mandatory transfusion threshold; however, resting cardiac output rises when Hb is <7 g/dL, and higher thresholds may be needed in patients with cardiopulmonary disease. [[K7 s. 2259]]' },
    { t: 'In adults, transfusion of 1 unit of red cells raises haemoglobin by about 1 g/dL and haematocrit by 2–3%.', d: true, n: 'According to clinical guidelines, in an adult 1 unit of RBC raises Hb by 1 g/dL and Hct by 2–3%, and 10 mL/kg of RBC raises Hb by 3 g/dL and Hct by 10%. [[K7 s. 2261]]' }
  ]
};

const KL25A_NAV = [
  ['hacim', 'Volume assessment'], ['dinamik', 'Static vs dynamic'],
  ['kristalloid', 'Crystalloids'], ['kolloid', 'Colloids'],
  ['periop', 'Perioperative fluids & GDT'], ['kanama', 'Blood loss & ABL'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary']
];

function kl25aSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl25a_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/25a'] = {
  grup: 'dersler',
  eyebrow: 'Clinical · Chapter 25 · Lesson 25a',
  baslik: 'Assessment of intravascular volume, crystalloids/colloids and perioperative fluids',
  lede: 'Almost all surgical patients need access for intravenous fluids and drugs; correctly assessing and replacing fluid and electrolyte deficits prevents morbidity and death. [[K7 s. 2247]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL25A_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl25a-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl25a-hacim">
<h2>Clinical and laboratory assessment of intravascular volume</h2>
<p class="intro">All bedside indicators of intravascular volume are indirect and nonspecific measures; relying on a single parameter is misleading, so serial assessment is essential. [[K7 s. 2247]]</p>
${kl25aSekil('bulgular', 'Arterial pressure, IVC, urine and tissue according to volume status', 'Select a clinical picture: compare the heart rate and respiratory variation on the arterial pressure waveform, the IVC diameter, urine flow and the skin/tissue finding. [[K7 s. 2248–2249]]', 'Thresholds are from Table 51–1 (HR &gt;100 and &gt;120/min; orthostatic HR increase &gt;15/min, BP fall &gt;10 mmHg) and the text on pp. 2248–2249; the waveform, IVC diameter and drip rate are schematic. [[K7 s. 2248–2249]]')}
<p>Almost all patients undergoing surgery need venous access for the administration of intravenous fluids and drugs. [[K7 s. 2247]] The anaesthesia practitioner must assess intravascular fluid, electrolytes and blood components with adequate accuracy in order to correct existing abnormalities and replace ongoing losses; errors in replacement can lead to serious morbidity or death. [[K7 s. 2247]]</p>
<p>Intravascular volume is estimated from the patient's history, physical examination and laboratory analyses, often with the help of advanced haemodynamic monitoring techniques. [[K7 s. 2247]] Serial assessments should be made at intervals to confirm the initial impression and to guide fluid, electrolyte and blood component therapy. [[K7 s. 2247]]</p>

<h3>Patient history and physical examination</h3>
<p>The history may reveal recent oral intake, ongoing vomiting or diarrhoea, gastric aspiration, significant blood loss or wound drainage, the intravenous fluids and blood products given, and, in patients with renal failure, the time of the last dialysis. [[K7 s. 2247–2248]]</p>
<div class="cols">
  <div class="card"><h4>Signs of hypovolaemia</h4><ul>
    <li>Abnormal skin turgor and dry mucous membranes [[K7 s. 2248]]</li>
    <li>Weak, thready peripheral pulses and an increased resting heart rate [[K7 s. 2248]]</li>
    <li>Falling blood pressure and decreased urine output [[K7 s. 2248]]</li>
    <li>Orthostatic changes in heart rate and blood pressure when moving from the supine to the sitting or standing position [[K7 s. 2248]]</li>
    <li>As the loss progresses, consciousness changes from normal to lethargy and marked depression [[K7 s. 2248]]</li>
  </ul></div>
  <div class="card"><h4>Intraoperative and hypervolaemic signs</h4><ul>
    <li>Drugs given during anaesthesia and the neuroendocrine stress response to surgery and anaesthesia frequently alter these signs and make them unreliable in the early postoperative period [[K7 s. 2248]]</li>
    <li>Intraoperatively, in addition to heart rate and blood pressure, the fullness of the peripheral pulse, urine flow rate, and the blood pressure response to positive-pressure ventilation and to the vasodilator or negative inotropic effects of anaesthetics provide guidance [[K7 s. 2248]]</li>
    <li>In patients with normal cardiac, hepatic and renal function, pitting oedema (presacral in a bedbound patient, pretibial in an ambulatory one) and increased urine flow indicate an excess of extracellular water and possible hypervolaemia [[K7 s. 2248]]</li>
    <li>In conditions such as congestive heart failure, late signs of hypervolaemia include tachycardia, tachypnoea, raised jugular pulse pressure, pulmonary crackles, wheezing, cyanosis and pink frothy pulmonary secretions [[K7 s. 2249]]</li>
  </ul></div>
</div>

<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Finding (Table 51–1)</th><th>5% loss</th><th>10% loss</th><th>15% loss</th></tr></thead><tbody>
<tr><td>Mucous membranes [[K7 s. 2248]]</td><td>Dry</td><td>Very dry</td><td>Severely dry</td></tr>
<tr><td>Level of consciousness [[K7 s. 2248]]</td><td>Normal</td><td>Lethargic</td><td>Markedly depressed</td></tr>
<tr><td>Orthostatic change (HR and BP) [[K7 s. 2248]]</td><td>Absent</td><td>Present</td><td>Marked (HR &gt;15/min ↑, BP &gt;10 mmHg ↓)</td></tr>
<tr><td>Urine flow rate [[K7 s. 2248]]</td><td>Slightly decreased</td><td>Decreased</td><td>Markedly decreased</td></tr>
<tr><td>Pulse rate [[K7 s. 2248]]</td><td>Normal or increased</td><td>Increased (&gt;100/min)</td><td>Markedly increased (&gt;120/min)</td></tr>
<tr><td>Blood pressure [[K7 s. 2248]]</td><td>Normal</td><td>Slightly decreased, with respiratory variation</td><td>Decreased</td></tr>
</tbody></table></div>

<h3>Laboratory and imaging indicators</h3>
<p>Serial haematocrit measurements, arterial blood pH, urine specific gravity or osmolality, urine sodium or chloride concentration, serum sodium and the ratio of blood urea nitrogen (BUN) to serum creatinine can be used to indicate intravascular volume and the adequacy of tissue perfusion. [[K7 s. 2249]] However, these measurements are only indirect indicators; because they are affected by many perioperative factors, they often cannot be relied on alone during surgery. [[K7 s. 2249]]</p>
<ul>
  <li><b>Signs of dehydration.</b> A rising haematocrit and haemoglobin, progressive metabolic acidosis including lactic acidosis, urine specific gravity &gt;1.010, urine sodium &lt;10 mEq/L, urine osmolality rising to &gt;450 mOsm/L, hypernatraemia and a BUN/creatinine ratio &gt;10:1 support dehydration. [[K7 s. 2249]]</li>
  <li><b>The acute blood loss trap.</b> Because there is not enough time for extravascular fluid to shift into the intravascular space, haemoglobin and haematocrit are usually initially unchanged in patients with acute hypovolaemia secondary to acute blood loss. [[K7 s. 2249]]</li>
  <li><b>Ultrasonography and radiography.</b> Ultrasonography may show a nearly collapsed vena cava or incompletely filled cardiac chambers; radiographic indicators of volume overload include increased pulmonary vascular and interstitial markings (Kerley “B” lines), diffuse alveolar infiltrates, or both. [[K7 s. 2249]]</li>
</ul>
${kl25aSekil('vciresim', 'Assessment of the inferior vena cava by subcostal ultrasonography', 'In hypovolaemia a nearly collapsed IVC or incompletely filled cardiac chambers may be seen. [[K7 s. 2249]]', '')}
${kl25aSekil('odemresim', 'Pretibial and presacral pitting oedema', 'With normal cardiac, hepatic and renal function, pitting oedema, pretibial in the ambulatory patient and presacral in the bedbound, indicates excess extracellular water. [[K7 s. 2248]]', '')}
</section>

<section class="wrap blk ders-sec" id="kl25a-dinamik">
<h2>Static and dynamic preload indicators</h2>
<p class="intro">Instead of a single static pressure measurement, dynamic indicators that follow the change in stroke volume with the respiratory cycle predict fluid responsiveness more accurately. [[K7 s. 2249–2250]]</p>
${kl25aSekil('starling', 'Frank–Starling preload response curve and SVV', 'Move the preload slider and choose a compliance level: watch how SVV changes between the steep limb of the curve and the plateau. [[K7 s. 2250]]', 'A schematic Frank–Starling model and a pedagogical SVV display; the clinical thresholds are taken from the text of K7 p. 2250.')}
<p>In the schematic model, when preload is low the respiratory change in filling on the steep limb of the curve produces a large stroke volume swing (high SVV), whereas on the plateau stroke volume does not rise appreciably even if preload increases. [[K7 s. 2250]] In a ventricle with low compliance, even a higher filling pressure (PAOP &lt;15 mmHg) may coexist with relative hypovolaemia. [[K7 s. 2250]]</p>

<h3>Central venous pressure and the pulmonary artery catheter</h3>
<p>Central venous pressure (CVP) monitoring has been used when volume status is difficult to assess by other means or when rapid or large changes are expected; however, a single CVP measurement does not provide an accurate or reliable indicator of volume status. [[K7 s. 2249]] Pulmonary artery pressure monitoring has been used when CVP measurements do not agree with the clinical assessment or when the patient has primary or secondary right ventricular dysfunction (due to lung or left ventricular disease, respectively). [[K7 s. 2249–2250]]</p>
<ul>
  <li><b>PAOP thresholds.</b> In patients with normal left ventricular compliance, pulmonary artery occlusion pressure (PAOP) values below 8 mmHg may indicate hypovolaemia; in contrast, in patients with low ventricular compliance, values below 15 mmHg may be associated with relative hypovolaemia. [[K7 s. 2250]] PAOP measurements above 18 mmHg are considered high and may suggest left ventricular volume overload. [[K7 s. 2250]]</li>
  <li><b>Factors that disrupt the normal relationship.</b> The normal relationship between PAOP and left ventricular end-diastolic volume is altered by mitral valve disease, severe aortic stenosis, or the presence of a left atrial myxoma or thrombus, as well as by increased thoracic and pulmonary airway pressures. [[K7 s. 2250]]</li>
  <li><b>Timing of measurement and the evidence.</b> All PAOP measurements should be taken at end-expiration and interpreted in the context of the clinical picture; many studies have failed to show that pulmonary artery pressure monitoring improves outcomes in critically ill patients, whereas echocardiography has provided a much more accurate and less invasive estimate of cardiac filling and function. [[K7 s. 2250]]</li>
</ul>

<h3>Dynamic noninvasive measures and respiratory variation</h3>
<p>In cases where accurate determination of haemodynamic and fluid status is important, noninvasive assessments should be considered, such as arterial pulse contour analysis and stroke volume variation (SVV) estimation (for example LIDCOunity, Vigileo FloTrak), oesophageal Doppler, transoesophageal echocardiography (TOE) and transthoracic echocardiography (TTE). [[K7 s. 2250]] The monitoring devices calculate SVV from the maximum, minimum and mean stroke volume values over a given time interval. [[K7 s. 2250]]</p>
<p>Compared with CVP monitoring, these methods assess volume and haemodynamic status better and also avoid the many risks associated with central venous and pulmonary artery catheters; for this reason pulmonary artery catheters are now rarely used to guide haemodynamic therapy. [[K7 s. 2250]]</p>
<div class="cols">
  <div class="card"><h4>Difference in ventilation physiology</h4><p>During spontaneous ventilation, blood pressure falls on inspiration; during positive-pressure ventilation the opposite occurs. [[K7 s. 2250]] In patients on controlled ventilation, normal SVV is below 10–15%; patients with higher SVV values are likely to respond to fluid therapy. [[K7 s. 2250]]</p></div>
  <div class="card"><h4>Combination with PPV</h4><p>In goal-directed fluid therapy protocols, pulse pressure variation (PPV) and SVV are used together with heart rate, blood pressure, stroke volume and cardiac output to monitor fluid responsiveness. [[K7 s. 2114]] <a href="#/dersler/klinik/24b">Intraoperative ERAS and GDFT →</a></p></div>
</div>
<div class="note plain"><b>Atlas note.</b> The book prints the stroke volume variation formula without parentheses as “SVV = SVmax – SVmin/SVmean”; the correct order of operations is “SVV = (SVmax − SVmin) / SVmean”.</div>
</section>

<section class="wrap blk ders-sec" id="kl25a-kristalloid">
<h2>Crystalloid solutions and hyperchloraemic acidosis</h2>
<p class="intro">Crystalloids are aqueous ionic solutions with or without glucose; they distribute rapidly throughout the extracellular fluid space, and their intravascular half-life is only 20–30 minutes. [[K7 s. 2246]][[K7 s. 2251]]</p>
${kl25aSekil('kristalloid', 'Distribution of infused fluid between the capillaries, interstitium and cells', 'Change the fluid type and volume. Watch the particles pass through endothelial gaps into the interstitium and, with D5W, into cells. Read the measuring cylinders and check the chloride load. [[K7 s. 2251–2252]]', 'Compartment proportions are schematic (with crystalloid ≈1/4 stays intravascular: the 3–4× rule); Cl⁻ values are from Table 51–2, the colloid carrier from p. 2254. [[K7 s. 2251–2254]]')}
<p>The choice between colloid and crystalloid in surgical patients has long been debated: advocates of colloids emphasise that by preserving plasma oncotic pressure they achieve the same effect with a smaller volume, whereas advocates of crystalloids state that, given in appropriate amounts, they are equally effective and much cheaper. [[K7 s. 2251]] Concerns that colloids would increase pulmonary oedema fluid in patients with increased pulmonary capillary permeability are unfounded. [[K7 s. 2251]]</p>
<ul>
  <li><b>Equal efficacy and the 3–4 times volume rule.</b> Given in adequate amounts, crystalloids are as effective as colloids in restoring intravascular volume; however, correcting an intravascular volume deficit with crystalloids generally requires three to four times the volume of colloid. [[K7 s. 2251]]</li>
  <li><b>Extracellular deficit and the difference in speed.</b> In surgical patients the extracellular fluid deficit may exceed the intravascular deficit; on the other hand, severe intravascular fluid deficits can be corrected more rapidly with colloid solutions. [[K7 s. 2251]]</li>
  <li><b>Excess crystalloid and tissue oedema.</b> Rapid administration of large volumes (&gt;4–5 L) of crystalloid often causes tissue oedema; tissue oedema due to excess fluid can impair oxygen transport, tissue healing and the return of bowel function after surgery, and may also increase the risk of surgical site infection. [[K7 s. 2251]]</li>
</ul>

<h3>Choice of solution and clinical indications</h3>
<p>Crystalloids are frequently considered the initial resuscitation fluid in haemorrhagic and septic shock, in burn patients, in patients with head injury (to preserve cerebral perfusion pressure), and in patients undergoing plasmapheresis and liver resection. [[K7 s. 2252]] After initial crystalloid resuscitation, colloids may also be added according to physician preference and institutional protocol. [[K7 s. 2252]] The basic principle is to match the type of fluid lost: a hypotonic solution is chosen if mainly water has been lost, and an isotonic solution if both water and electrolytes have been lost. [[K7 s. 2252]]</p>
<div class="cols">
  <div class="card"><h4>Balanced crystalloids (preferred)</h4><p>Because most intraoperative losses are isotonic, low-chloride lactated Ringer's, PlasmaLyte, Hartmann's and Ringer's acetate solutions, in which lactate, gluconate or acetate replaces Cl⁻ to preserve ionic balance, are preferred for most perioperative uses. [[K7 s. 2252–2253]] When normal tissue perfusion is achieved, an existing metabolic acidosis typically resolves; because lactate and citrate in resuscitation fluids and blood products are converted to bicarbonate in the liver, metabolic alkalosis frequently develops. [[K7 s. 2247]]</p></div>
  <div class="card"><h4>Normal saline, D5W and hypertonic saline</h4><p>Normal saline (0.9% NaCl), given in large volumes, causes hyperchloraemic metabolic acidosis because of its high chloride content and lack of bicarbonate, and may contribute to perioperative acute kidney injury. [[K7 s. 2252]] However, it is the preferred fluid for correcting hypochloraemic metabolic alkalosis and for diluting packed red blood cells (PRBC) before transfusion. [[K7 s. 2252]] Dextrose 5% in water (D5W) is used for pure water deficits and for maintenance in sodium-restricted patients; hypertonic 3% saline may be given in the treatment of severe symptomatic hyponatraemia. [[K7 s. 2252]]</p></div>
</div>
<p>Glucose is added to some solutions to preserve tonicity, to prevent starvation ketosis and hypoglycaemia, or for traditional reasons; children in particular are prone to develop hypoglycaemia (&lt;50 mg/dL) after 4–8 hours of fasting. [[K7 s. 2252]] Hypotonic solutions must always be given slowly to prevent haemolysis. [[K7 s. 2252]] For the electrolyte tables and tonicity differences of crystalloids, see the lesson <a href="#/dersler/farmakoloji/21a">Fluid compartments and crystalloids →</a>.</p>

<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Table 51–2 [[K7 s. 2252–2253]]</th><th>Plasma</th><th>0.9% NaCl</th><th>Hartmann</th><th>LR</th><th>Ringer's acetate</th><th>PlasmaLyte 148</th></tr></thead><tbody>
<tr><td>Osmolarity (mOsm/L)</td><td>275–295</td><td>308</td><td>278</td><td>273</td><td>276</td><td>295</td></tr>
<tr><td>pH</td><td>7.35–7.45</td><td>4.5–7.0</td><td>5.0–7.0</td><td>6.0–7.5</td><td>6.0–8.0</td><td>4.0–8.0</td></tr>
<tr><td>Na⁺ / Cl⁻ (mmol/L)</td><td>135–145 / 94–111</td><td>154 / 154</td><td>131 / 111</td><td>130 / 109</td><td>130 / 112</td><td>140 / 98</td></tr>
<tr><td>K⁺ / Ca²⁺ (mmol/L)</td><td>3.5–5.3 / 2.2–2.6</td><td>0 / 0</td><td>5 / 2</td><td>4 / 1.4</td><td>5 / 1</td><td>5 / 0</td></tr>
<tr><td>Buffer (mmol/L)</td><td>HCO₃⁻ 24–32</td><td>None</td><td>Lactate 29</td><td>Lactate 28</td><td>Acetate 27</td><td>Acetate 27, gluconate 23</td></tr>
</tbody></table></div>
<p>Losses should be replaced before surgery with a fluid of similar composition to the fluid lost (Table 51–4). [[K7 s. 2256]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Table 51–4 (mEq/L) [[K7 s. 2257]]</th><th>Na⁺</th><th>K⁺</th><th>Cl⁻</th><th>HCO₃⁻</th></tr></thead><tbody>
<tr><td>Sweat</td><td>30–50</td><td>5</td><td>45–55</td><td>–</td></tr>
<tr><td>Saliva</td><td>2–40</td><td>10–30</td><td>6–30</td><td>30</td></tr>
<tr><td>Gastric juice, high acidity</td><td>10–30</td><td>5–40</td><td>80–150</td><td>–</td></tr>
<tr><td>Gastric juice, low acidity</td><td>70–140</td><td>5–40</td><td>55–95</td><td>5–25</td></tr>
<tr><td>Pancreatic juice</td><td>115–180</td><td>5</td><td>55–95</td><td>60–110</td></tr>
<tr><td>Bile</td><td>130–160</td><td>5</td><td>90–120</td><td>30–40</td></tr>
<tr><td>Ileal fluid</td><td>40–135</td><td>5–30</td><td>20–90</td><td>20–30</td></tr>
<tr><td>Diarrhoeal stool</td><td>20–160</td><td>10–40</td><td>30–120</td><td>30–50</td></tr>
</tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl25a-kolloid">
<h2>Colloid solutions: natural and synthetic options</h2>
<p class="intro">Colloids contain high-molecular-weight proteins or glucose polymers; by preserving plasma oncotic pressure they remain largely within the vessels and have an intravascular half-life of 3–6 hours. [[K7 s. 2246]][[K7 s. 2251]][[K7 s. 2253]]</p>
${kl25aSekil('kolloid', 'Colloid molecules in the vessel: mechanisms of action and side effects', 'Step through: albumin heating and PPF hypotension, the microcirculatory effect and hapten of dextran, the elimination and risks of HES, gelatin-induced histamine release and the chloride load of the saline carrier. [[K7 s. 2253–2255]]', 'Molecule shapes and sizes are schematic; numbers are from the text of K7 pp. 2254–2255. The full list of properties and limits is in the table above.')}
<p>The relatively high cost of colloids and their occasional complications limit their use. [[K7 s. 2253]] There are two generally accepted indications: resuscitation of patients with a severe intravascular fluid deficit until blood for transfusion is available (for example in haemorrhagic shock), and fluid resuscitation in conditions with large protein losses such as severe hypoalbuminaemia or burns. [[K7 s. 2253]] In burn patients, colloids are not part of most initial resuscitation protocols; however, after initial resuscitation of extensive burn injuries they may be considered during later surgical procedures. [[K7 s. 2253]]</p>
<p>When the fluid requirement before blood transfusion exceeds 3–4 L, many clinicians give a colloid together with crystalloids; some approaches recommend that maintenance be met with crystalloid and blood loss be replaced millilitre for millilitre with colloid or blood products. [[K7 s. 2254]] All colloids are derived from plasma proteins or synthetic glucose polymers and are supplied in isotonic electrolyte solutions; because they are prepared in normal saline (Cl⁻ 145–154 mEq/L), it should be remembered that they too can cause hyperchloraemic metabolic acidosis. [[K7 s. 2254]]</p>

<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Colloid</th><th>Properties and use</th><th>Safety limits and contraindications</th></tr></thead><tbody>
<tr><td><b>Albumin (5% and 25%)</b> [[K7 s. 2254]]</td><td>Obtained from blood; heated at 60°C for at least 10 hours to reduce the risk of transmission of hepatitis and other viral diseases</td><td>More expensive than hetastarch [[K7 s. 2255]]</td></tr>
<tr><td><b>Plasma protein fraction (5%, PPF)</b> [[K7 s. 2254]]</td><td>Products such as Plasmanate are heated at 60°C for ≥10 h; contain α- and β-globulins in addition to albumin</td><td>May occasionally cause hypotensive allergic reactions, particularly with rapid (&gt;10 mL/min) infusion</td></tr>
<tr><td><b>Gelatins (e.g. Gelofusine)</b> [[K7 s. 2254]]</td><td>A synthetic colloid; not available in the United States</td><td>Associated with histamine-mediated allergic reactions</td></tr>
<tr><td><b>Dextran 40 (Rheomacrodex) and 70 (Macrodex)</b> [[K7 s. 2254]]</td><td>Polysaccharides with an average MW of 40,000 and 70,000; reduce blood viscosity, vWF antigen, platelet adhesion and RBC aggregation, improving flow after microvascular surgery and reducing thrombosis</td><td>&gt;20 mL/kg/day interferes with blood grouping, prolongs bleeding time and causes bleeding; contraindicated in renal patients, the elderly and the critically ill because of the risk of AKI; Dextran 1 (Promit) hapten against anaphylaxis</td></tr>
<tr><td><b>Hetastarch (HES)</b> [[K7 s. 2254–2255]]</td><td>6–10% concentration, MW 200–670, molar substitution 0.4–0.7, C2/C6 hydroxylation ratio; small molecules are excreted by the kidneys, large ones are first broken down by amylase; cheaper than albumin and a potent volume expander</td><td>Allergy is rare, anaphylactoid/anaphylactic reactions have been reported; reduces vWF antigen, prolongs PT and causes haemorrhagic complications; nephrotoxic, contraindicated in the elderly, the critically ill and renal patients; perioperative use in patients without AKI risk is debated</td></tr>
</tbody></table></div>
<p>For the detailed electrolyte contents of synthetic and plasma-derived colloids and the process of suspension of HES licences in the European Union, see the lesson <a href="#/dersler/farmakoloji/21b">Colloids, bicarbonate, minerals and nutrition →</a>.</p>
<div class="cols">
  <div class="card"><h4>Blood-derived products: heating and rate limit</h4><p>Both 5% and 25% albumin and 5% plasma protein fraction (PPF) are heated at 60°C for at least 10 hours to minimise the risk of transmission of hepatitis and viral disease. [[K7 s. 2254]] Because PPF additionally contains α- and β-globulins, rapid infusions above 10 mL/min can cause hypotensive allergic reactions. [[K7 s. 2254]]</p></div>
  <div class="card"><h4>Synthetics: elimination and anaphylaxis prevention</h4><p>Dextran 1 (Promit), given before Dextran 40 or 70, can prevent severe anaphylactic reactions by acting as a hapten that binds circulating dextran antibodies. [[K7 s. 2254]] In hetastarch formulations, small starch molecules are excreted directly by the kidneys, whereas large molecules must first be broken down by amylase. [[K7 s. 2255]]</p></div>
</div>
</section>

<section class="wrap blk ders-sec" id="kl25a-periop">
<h2>Perioperative fluid calculation, third space and GDFT</h2>
<p class="intro">Perioperative fluid therapy aims to meet normal maintenance requirements and to correct pre-existing deficits and surgical losses (evaporation, redistribution and blood loss). [[K7 s. 2255]]</p>
${kl25aSekil('idame', 'The 4-2-1 rule: hourly maintenance by weight and fasting deficit', 'Change the weight and fasting duration: read off the three-slope maintenance line and see the fasting deficit in the bag; the book examples are the points 25 kg → 65 mL/h and 70 kg → 110 mL/h. [[K7 s. 2255–2256]]', 'The curve is from Table 51–3 (4, +2, +1 mL/kg/h); the bag scale is schematic. For additional trauma losses see Table 51–6 below. [[K7 s. 2256]]')}
<p>When oral intake is stopped, fluid and electrolyte deficits develop rapidly because of continuing urine formation, gastrointestinal secretions, sweating and insensible losses from the skin and lungs. [[K7 s. 2255]] This normal maintenance requirement is calculated with the 4-2-1 rule in Table 51–3. [[K7 s. 2255–2256]]</p>

<div class="cols">
  <div class="card"><h4>The 4-2-1 maintenance rule (Table 51–3)</h4><ul>
    <li>For the first 10 kg: <b>4 mL/kg/h</b> [[K7 s. 2256]]</li>
    <li>For the next 10 kg: <b>+2 mL/kg/h</b> [[K7 s. 2256]]</li>
    <li>For each kg above 20 kg: <b>+1 mL/kg/h</b> [[K7 s. 2256]]</li>
    <li>Book example: maintenance in a 25-kg child = 40 + 20 + 5 = <b>65 mL/h</b> [[K7 s. 2256]]</li>
  </ul></div>
  <div class="card"><h4>Pre-existing deficits</h4><ul>
    <li>With traditional overnight fasting the theoretical deficit = maintenance rate × duration of fasting; for example, for a 70-kg patient after 8 hours of fasting (40+20+50)×8 = <b>880 mL</b>, but the real deficit is smaller because the kidneys conserve fluid [[K7 s. 2256]]</li>
    <li>In current anaesthetic practice, oral fluids are allowed up to 2 hours before an elective procedure and a preoperative carbohydrate-containing fluid load may be given; these patients, and inpatients receiving preoperative IV maintenance fluids, arrive for surgery essentially without a fluid deficit [[K7 s. 2256]]</li>
    <li>Fluid losses from preoperative bleeding, vomiting, nasogastric aspiration, diuresis, diarrhoea, fluid sequestration in traumatised/infected tissue, concealed haematoma, ascites and increased insensible losses from fever/hyperventilation/sweating should be replaced before surgery with a fluid of similar composition [[K7 s. 2256]]</li>
  </ul></div>
</div>

<h3>Surgical losses, redistribution and GDFT</h3>
<p>Many surgical procedures cause obligatory fluid losses other than blood through evaporation and internal redistribution; evaporation is particularly marked in large wounds and burns and is proportional to the exposed surface area and the duration of the procedure. [[K7 s. 2258]] Internal redistribution, often called “third-space shifting”, causes severe intravascular volume depletion in peritonitis, burns and inflamed or infected tissues by sequestering large amounts of fluid in the interstitial space and shifting fluid into serosal cavities (ascites) or the bowel lumen. [[K7 s. 2258]]</p>
<p>The shift of intravascular fluid into the interstitial space (oedema) is particularly important: the passage of protein-free fluid across an intact vascular barrier into the interstitium increases with hypervolaemia (excess water and sodium), whereas pathological disruption of the barrier allows leakage of protein-rich fluid. [[K7 s. 2258]] Intraoperative fluid choice is guided by the type of procedure and the expected blood loss; in minor procedures with very little blood loss, little or no fluid is given other than for drug administration and keeping the line patent, and in all other procedures a balanced crystalloid such as lactated Ringer's or PlasmaLyte is used for maintenance. [[K7 s. 2258]]</p>

<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Degree of tissue trauma (Table 51–6)</th><th>Additional fluid requirement</th></tr></thead><tbody>
<tr><td>Minimal (e.g. herniorrhaphy) [[K7 s. 2261]]</td><td>0–2 mL/kg</td></tr>
<tr><td>Moderate (e.g. open cholecystectomy) [[K7 s. 2261]]</td><td>2–4 mL/kg</td></tr>
<tr><td>Severe (e.g. open bowel resection) [[K7 s. 2261]]</td><td>4–8 mL/kg</td></tr>
</tbody></table></div>
<p>Redistribution and evaporation losses are related to wound size, dissection and duration of the procedure; these values are guidance only, the actual requirement varies widely from patient to patient, and it may also be guided by GDFT. [[K7 s. 2261]]</p>

<ul>
  <li><b>Restrictive vs liberal (the RELIEF trial).</b> In the multicentre RELIEF trial, a restrictive fluid strategy (≤5 mL/kg/h) was associated with a higher rate of acute kidney injury than a liberal approach (8 mL/kg/h); in major non-cardiac surgery, a positive balance of 1–2 L at the end of surgery with isotonic balanced crystalloids was targeted. [[K7 s. 2113]]</li>
  <li><b>Goal-directed fluid therapy (GDFT).</b> Arising from the 1983 study of Shoemaker and colleagues, GDFT uses haemodynamic variables such as stroke volume, cardiac output, cardiac index and mean arterial pressure to determine fluid responsiveness and to guide bolus fluid administration (in some regimens with the addition of inotropes and vasopressors). [[K7 s. 2258–2259]] Some studies have reported fewer complications and shorter hospital stay. Although GDFT is widely included in ERAS protocols, studies have given inconsistent results because of different regimens and operations that impose less physiological stress, such as laparoscopic/robotic surgery. [[K7 s. 2259]] <a href="#/dersler/klinik/24b">Intraoperative ERAS and GDFT →</a></li>
</ul>
</section>

<section class="wrap blk ders-sec" id="kl25a-kanama">
<h2>Estimating blood loss and allowable blood loss (ABL)</h2>
<p class="intro">Blood loss is replaced with 3–4 times the volume of balanced crystalloid or with colloid 1:1 until the danger of anaemia exceeds the risk of transfusion; thereafter it is replaced with red cell concentrate. [[K7 s. 2259]]</p>
${kl25aSekil('abl', 'Allowable blood loss: from red cell volume to number of sponges and bags', 'Adjust the patient group, weight, and initial and target Hct: see the red cell volume that can be lost in the Hct tubes and blood volume column, the ABL in the suction canister, and the equivalent in soaked sponges and replacement bags. [[K7 s. 2257]][[K7 s. 2259–2261]]', 'Blood volumes from Table 51–5: preterm neonate 95, term neonate 85, infant 80, adult man 75, woman 65 mL/kg. The number of sponges is schematic with a 125 mL average, the bags with a 1 L unit; crystalloid is the lower end (3×) of the 3–4× rule. [[K7 s. 2257]][[K7 s. 2259–2261]]')}
<p>One of the most important yet difficult tasks in anaesthesia is estimating blood loss; concealed bleeding into the wound, a hollow organ or under the surgical drapes makes estimation difficult. [[K7 s. 2257]] The most common method is to measure the blood in the suction canister and to estimate visually the blood in gauze swabs and sponges: the volume of irrigation solutions must always be subtracted; a fully soaked “4×4” gauze swab holds 10 mL and a soaked laparotomy sponge holds 100–150 mL of blood. [[K7 s. 2257]] Weighing gauze swabs and sponges before and after use gives a more accurate estimate, particularly in paediatric procedures; serial Hct and Hb measurements, because they are affected by rapid fluid shifts and IV replacement, reflect the ratio of red cells to plasma rather than blood loss. [[K7 s. 2257]]</p>
${kl25aSekil('kanresim', 'Estimating blood loss: suction canister, swabs and scales', 'Subtract the irrigation volume from the total volume in the suction canister; a soaked 4×4 swab holds ≈10 mL and a laparotomy sponge 100–150 mL. [[K7 s. 2257]]', '')}

<h3>Transfusion threshold and the 5-step ABL calculation</h3>
<p>There are no mandatory transfusion thresholds, and the decision is individualised according to the patient's procedure, comorbid diseases and rate of blood loss. [[K7 s. 2246]][[K7 s. 2259]] When haemoglobin falls below 7 g/dL, resting cardiac output increases to maintain normal oxygen delivery; in the elderly or in those with heart/lung disease, a higher haemoglobin may be targeted, particularly if mixed venous oxygen saturation is falling and tachycardia persists. [[K7 s. 2259]] Patients with a normal haematocrit are generally transfused after losing more than 10–20% of their blood volume; it is increasingly accepted today that it is possible to wait until Hct ≤24% (Hb &lt;8.0 g/dL). [[K7 s. 2246]][[K7 s. 2259]][[K7 s. 2261]]</p>
<div class="cols">
  <div class="card"><h4>The 5-step ABL method and the book example</h4><ol>
    <li>Estimate the average blood volume (Table 51–5; adult woman 65 mL/kg → <b>5525 mL</b> in an 85-kg woman) [[K7 s. 2260–2261]]</li>
    <li>Calculate the preoperative red cell volume (RBCV<sub>preop</sub>) (<b>1934 mL</b> at 35%) [[K7 s. 2260–2261]]</li>
    <li>Calculate RBCV<sub>30%</sub> for the target Hct (30%), assuming normal blood volume is maintained (<b>1658 mL</b>) [[K7 s. 2260–2261]]</li>
    <li>RBCV lost = RBCV<sub>preop</sub> − RBCV<sub>30%</sub> (1934 − 1658 = <b>276 mL</b>) [[K7 s. 2260–2261]]</li>
    <li>Allowable blood loss = RBCV<sub>lost</sub> × 3 (<b>828 mL</b> → transfusion is considered for a loss of &gt;800 mL) [[K7 s. 2260–2261]]</li>
  </ol></div>
  <div class="card"><h4>Guide to the transfusion response</h4><ul>
    <li>Except in massive trauma, up to the threshold <b>3–4 times</b> the blood loss is given as lactated Ringer's/PlasmaLyte or <b>1:1</b> as colloid; once the threshold is exceeded it is replaced unit for unit with reconstituted PRBC [[K7 s. 2259]]</li>
    <li>In an adult, <b>1 unit of PRBC</b> raises haemoglobin by about <b>1 g/dL</b> and haematocrit by <b>2–3%</b> [[K7 s. 2261]]</li>
    <li>Transfusion of <b>10 mL/kg PRBC</b> raises haemoglobin by <b>3 g/dL</b> and haematocrit by <b>10%</b> [[K7 s. 2261]]</li>
  </ul></div>
</div>
</section>

<section class="wrap blk ders-sec" id="kl25a-p1"><h2>Part I · Multiple true–false</h2>
<p>Judge each statement independently as true or false.</p>
<div class="viz"><div data-viz="mtf" data-q="kl25a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl25a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl25a-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl25a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A major open abdominal procedure is planned in a woman weighing 85 kg with a preoperative haematocrit of 35%; she says she arrived after an 8-hour overnight fast, but about 900 mL of blood loss is expected during the operation. [[K7 s. 2256]][[K7 s. 2260–2261]] How would you assess the patient's volume status, how would you calculate maintenance requirements and the fasting deficit, which fluid would you choose, and up to what point would you replace the blood loss without transfusion?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I assess the history, physical examination (mucous membranes, orthostatic change, pulse, urine flow) and laboratory findings together, and monitor serially without relying on any single criterion. [[K7 s. 2247–2249]]</li>
<li>Intraoperatively, under positive-pressure ventilation, I prefer dynamic indicators such as SVV from pulse contour analysis (normal &lt;10–15%) or echocardiography to a single CVP measurement. [[K7 s. 2249–2250]]</li>
<li>I calculate maintenance with the 4-2-1 rule as 40 + 20 + 65 = 125 mL/h, recognise that the classical 8-hour fasting deficit is smaller than the theoretical calculation because of renal conservation, and point out that in current practice clear fluids are allowed up to 2 hours before surgery. [[K7 s. 2255–2256]]</li>
<li>To avoid the risk of hyperchloraemic metabolic acidosis and perioperative acute kidney injury with large volumes, I choose a balanced crystalloid such as lactated Ringer's or PlasmaLyte instead of normal saline. [[K7 s. 2252]]</li>
<li>I calculate the blood volume of an adult woman as 5525 mL from 65 mL/kg and the allowable blood loss as 828 mL for Hct 35% to 30%; I replace the loss up to this threshold with 3–4× crystalloid or 1:1 colloid, and once the threshold is exceeded I prepare red cells according to the clinical situation and the current approach of Hct ≤24% / Hb &lt;8.0 g/dL. [[K7 s. 2259–2261]]</li>
</ol>
<div class="note"><b>Draw / Explain.</b> Draw the Frank–Starling preload–stroke volume curve, showing high SVV (&gt;15%) on the steep limb and non-responsiveness on the plateau; then write out the 5-step ABL calculation (EBV → RBCV<sub>preop</sub> → RBCV<sub>target</sub> → RBCV<sub>lost</sub> × 3) step by step. [[K7 s. 2250]][[K7 s. 2260]]</div>
<h3>Follow-up questions</h3><ul>
<li>Why may the initial haemoglobin and haematocrit be normal in acute blood loss?</li>
<li>What are the main disadvantages of dextran and hydroxyethyl starch (HES) for coagulation and the kidney?</li>
<li>How much blood (in mL) does each hold: a soaked 4×4 gauze swab and a laparotomy sponge in the surgical field?</li>
<li>In an adult, by how much do Hb and Hct rise after transfusion of 1 unit of PRBC or a dose of 10 mL/kg PRBC?</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl25a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Intravascular volume is monitored by serial assessment of history, physical examination, laboratory and haemodynamic data; in acute blood loss the initial Hb/Hct do not change. [[K7 s. 2247–2249]]</li>
<li>A single CVP measurement is unreliable; in controlled ventilation SVV &gt;10–15% predicts fluid responsiveness, and PAOP &lt;8 mmHg with normal compliance and &lt;15 mmHg with low compliance suggests relative hypovolaemia. [[K7 s. 2249–2250]]</li>
<li>The intravascular half-life of crystalloids is 20–30 min (3–4× the volume is needed, &gt;4–5 L causes oedema) and that of colloids is 3–6 hours; because normal saline in large volumes causes hyperchloraemic metabolic acidosis, balanced solutions are preferred. [[K7 s. 2246]][[K7 s. 2251–2253]]</li>
<li>Dextran (&gt;20 mL/kg/day bleeding and blood grouping error) and HES (vWF ↓, PT ↑) are contraindicated in patients at risk of AKI; PPF can cause a hypotensive reaction when infused at &gt;10 mL/min. [[K7 s. 2254–2255]]</li>
<li>Maintenance is calculated with the 4-2-1 rule; allowing clear fluids until 2 hours before surgery eliminates the fasting deficit, and GDFT guides the bolus using stroke volume and cardiac output targets. [[K7 s. 2255–2256]][[K7 s. 2258–2259]]</li>
<li>ABL is calculated by the formula (RBCV<sub>preop</sub> − RBCV<sub>target</sub>) × 3; 1 U of PRBC raises Hb by 1 g/dL and Hct by 2–3% in an adult. [[K7 s. 2260–2261]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="25a"></div>
<nav class="ders-gec" aria-label="Lesson navigation"><a href="#/dersler/klinik/24c">← Postoperative multimodal analgesia, ileus prevention and ERAS implementation</a><a href="#/dersler/klinik/25b">Next: Blood groups, compatibility testing and intraoperative blood components →</a></nav></section>`
};
