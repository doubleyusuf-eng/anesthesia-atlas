VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => s.length === 1
      ? `<tr><th colspan="${basliklar.length}">${s[0]}</th></tr>`
      : `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['benzersiz', 'Why a separate field?'],
    ['gecis', 'Transitional circulation'],
    ['miyokard', 'The neonatal myocardium'],
    ['prematur', 'Premature infant'],
    ['sinif', 'Physiological classification'],
    ['sant', 'Shunts'],
    ['karisim', 'Mixing lesions'],
    ['obstruktif', 'Obstruction and regurgitation'],
    ['kronik', 'Chronic consequences'],
    ['sendrom', 'Syndromes'],
    ['cerrahi', 'Surgery and timing'],
    ['evre', 'Norwood–Glenn–Fontan'],
    ['perfuzyon', 'Perfusion in arch repair'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/37a'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 37 · Lesson 37a · Miller supplement',
    baslik: 'Paediatric cardiac physiology, congenital heart diseases, syndromes and staged single-ventricle palliation (Norwood–Glenn–Fontan)',
    lede: `Congenital heart defects are classified into four physiological groups. ${K8(899)} Identifying the group helps the anaesthetist predict how drugs, ventilation and fluids will affect the circulation. ${K8(903)}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37a-benzersiz">
  <h2>Why is paediatric cardiac anaesthesia a separate field?</h2>
  <p class="intro">Paediatric cardiac surgery differs from adult surgery in four ways: maturing organs, different pathophysiology, a wide variety of repairs and special cardiopulmonary bypass (CPB) techniques. ${K8(900)}</p>
  ${sekil('devre', 'The same circuit, a small patient', `Schematic; the source gives no figure for circuit volume. ${K8(902)}`)}
  <p>The ratio of pump prime volume to blood volume is much higher in a small child, so haemodilution is more pronounced. ${K8(902)} Blood elements contact a larger non-endothelial circuit surface relative to body surface area, and the inflammatory response increases. ${K8(902)}</p>
  <ul>
    <li><b>Physiological extremes.</b> Complex repairs may require cooling to 18 °C, acute haemodilution with a volume exceeding 50% of the extracellular fluid volume, and up to 1 h of total circulatory arrest. ${K8(900)} Perfusion pressure is also low and pump flow varies widely. ${K8(899)} Special techniques include regional cerebral and three-region perfusion. ${K8(900)}</li>
    <li><b>Maturation.</b> At birth the circulation, myocardial compliance, vascular beds and β-receptors change. ${K8(900)} The respiratory quotient, closing capacity and chest wall compliance; brain growth, cerebral blood flow and autonomic regulation; glomerular filtration and creatinine clearance; hepatic blood flow and microsomal enzymes are also still developing. ${K8(900)}</li>
    <li><b>Disease and growth.</b> Developing organs compensate and recover better. ${K8(902)} However, congenital heart disease (CHD) can impair growth and development of the body, brain, myocardium and lungs, sometimes permanently. ${K8(902)} The infant is also immunologically immature. ${K8(900)}</li>
    <li><b>Small size.</b> Airways, veins and arteries are small. ${K8(902)} Ultrasound makes arterial cannulation easier even in the smallest patient and reduces the need for cut-down. ${K8(902)}</li>
    <li><b>Pressure monitoring.</b> A pulmonary artery catheter is rarely used: it is difficult to place, and with a defect present pulmonary flow may not reflect systemic output. ${K8(902)} A transthoracic catheter can be inserted via the surgical field to monitor pressure and administer vasoactive drugs. ${K8(902)}</li>
    <li><b>Checking the repair.</b> The repair and cardiac function are assessed by transoesophageal echocardiography using a paediatric probe and colour Doppler. ${K8(902)}</li>
    <li><b>Surgery.</b> Procedures are varied; intracardiac and right ventricular procedures are common. ${K8(900)} Repair in early infancy, deep hypothermia and circulatory arrest are common. ${K8(900)}</li>
  </ul>
  <p>The main determinants of outcome are the quality of the repair, CPB and postoperative care; the anaesthetist, surgeon, cardiologist, intensivist, nurse and perfusionist work together. ${K8(900)} Preoperative assessment, CPB and weaning from CPB are covered in the following lessons: <a href="#/dersler/klinik/37b">37b</a>, <a href="#/dersler/klinik/37c">37c</a>, <a href="#/dersler/klinik/37d">37d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-gecis">
  <h2>Transitional circulation: danger or lifeline</h2>
  <p class="intro">At birth the foramen ovale and ductus arteriosus close functionally. ${K8(900)} Persistence of right-to-left shunting can cause severe hypoxaemia. ${K8(900)} In some cardiac defects, however, keeping the ductus open is vital. ${K8(900)} Shunt direction is affected by pulmonary vascular resistance (PVR) and systemic vascular resistance (SVR). ${K8(902)}</p>
  ${sekil('gecis', 'Change the pulmonary and systemic vascular resistances: when does flow through each opening become right-to-left?', `Schematic; the indicators are relative. RA and LA denote the right and left atria, RV and LV the right and left ventricles. Right-to-left flow across the foramen ovale rests on the assumption that right ventricular compliance is reduced. In the atresia example the atrial crossing is schematic. ${K8(902)}`)}
  <p>The normal fetal circulation and the closure of shunts at birth are in the physiology lesson: <a href="#/dersler/fizyoloji/83">Fetal physiology</a>. Part of the blood from the placenta reaches the inferior vena cava through the umbilical vein and ductus venosus. ${K8(901)} In the fetus, blood returning to the right atrium bypasses the fluid-filled lungs by two routes: through the foramen ovale to the left atrium, and from the right ventricle through the ductus to the systemic circulation. ${K8(900)} The two umbilical arteries carry blood back to the placenta. ${K8(901)}</p>
  <div class="cols">
    <div class="card">
      <h3>PVR falls in two stages</h3>
      <ul>
        <li><b>First major fall:</b> lung expansion and the vasodilator effect of a PaO<sub>2</sub> higher than that in the uterus. ${K8(902)}</li>
        <li><b>Next 2 months:</b> regression of the smooth muscle layer in the pulmonary arterioles. ${K8(902)} Pulmonary artery pressure falls with it. ${K8(902)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>How does the reversal begin?</h3>
      <ul>
        <li>Acute stresses such as hypoxaemia and acidosis raise pulmonary artery pressure and PVR. ${K8(902)}</li>
        <li>If right ventricular hypertension lowers ventricular compliance, a right-to-left shunt may arise at the <b>foramen ovale</b>. ${K8(902)}</li>
        <li>If PVR exceeds SVR, a right-to-left shunt develops at the <b>ductus</b>. ${K8(902)} Both worsen hypoxaemia and restrict tissue oxygen delivery. ${K8(902)}</li>
      </ul>
    </div>
  </div>
  <p>A persisting transitional circulation can cause serious hypoxaemia, acidosis and haemodynamic instability. ${K8(900)} In pulmonary atresia, however, the picture is reversed: without collaterals the main source of pulmonary flow is the ductus, and its closure means hypoxaemia and death. ${K8(900)} <b>Prostaglandin E1</b> keeps the ductus open. ${K8(900)} Drugs and ventilation strategy can steer this circulation and improve stability. ${K8(900)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-miyokard">
  <h2>The neonatal myocardium: limited reserve, dependence on heart rate and calcium</h2>
  <p class="intro">The resting myocardial performance of the neonate may be higher than that of the adult and older child. ${K8(901)} Resting ventricular tone is high, leaving little reserve under stress. ${K8(901)}</p>
  ${sekil('dolum', 'Raise the filling pressure: where does stroke volume level off?', `The shapes of the curves and the adult curve are schematic; the limits of 1–7 and 7–10 mm Hg are from the source. ${K8(901)}`)}
  <ul>
    <li><b>Preload.</b> Increasing preload is effective at filling pressures of 1–7 mm Hg. ${K8(901)} Once the left-sided filling pressure exceeds 7–10 mm Hg, stroke volume increases very little. ${K8(901)}</li>
    <li><b>Heart rate.</b> Beyond these pressures, output depends mainly on heart rate and to a lesser extent on preload. ${K8(901)} Clinical implications: <a href="#/dersler/klinik/19a">Paediatric development</a>.</li>
    <li><b>Receptors and catecholamines.</b> The book reports a high resting catecholamine level and a reduced number of adrenergic receptors. ${K8(901)} Box 78.1 mentions β receptors in relation to development, and the main text mentions α receptors in relation to reduced numbers. ${K8('900–901')} Sensitivity to beta blockade is high; dobutamine and isoprenaline improve cardiac performance only slightly. ${K8(901)}</li>
    <li><b>Mechanics.</b> Effective contractile mass, ventricular compliance and stroke work are limited. ${K8(901)}</li>
    <li><b>Calcium.</b> The transport system is immature; the heart depends on extracellular calcium more than the adult heart. ${K8(901)} Normal, even high, ionised calcium may be needed for stroke volume. ${K8(901)} In adult cardiac surgery, by contrast, calcium is avoided because of concern about ischaemia and reperfusion injury. ${K8(901)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37a-prematur">
  <h2>The premature infant with CHD</h2>
  <p class="intro">In the premature infant, heart disease places an additional burden on organs with minimal functional reserve. ${K8('902–903')} Cardiovascular malformations are twice as common as in term infants. Excluding cases of patent ductus arteriosus (PDA) and atrial septal defect (ASD), one in six infants with CHD is born preterm. ${K8('902–903')}</p>
  ${sekil('prematur', 'Which organs are under strain in premature infants, and how?', `The training manikin shows the surface anatomy of the organs. ${K8('902–903')}`)}
  ${tablo(['Example groups in K8', 'Gestational age', 'Weight'], [
    ['Low birth weight', '31–34', `1–1.5 kg ${K8(902)}`],
    ['Very low birth weight', '26–30', `600 g–1 kg ${K8(902)}`],
    ['Extremely low birth weight', '&lt; 26', `400–600 g ${K8(902)}`]
  ])}
  <p>Do not use the ranges in the table as diagnostic limits. ${K8('902–903')} On the next page the book uses a limit of &lt; 1.5 kg for “very low birth weight”. ${K8(903)}</p>
  <ul>
    <li><b>Lung.</b> Small airways become obstructed, airway resistance and the work of breathing increase, and the infant tires quickly. ${K8(902)} Surfactant deficiency lowers compliance; intrapulmonary shunt and ventilation–perfusion mismatch develop. ${K8(902)} Mechanical ventilation keeps the airway open, prevents alveolar collapse and preserves lung volume. ${K8(902)} To minimise barotrauma and oxidative injury, a low peak inspiratory pressure and the lowest oxygen fraction that gives adequate oxygenation are chosen. ${K8(902)}</li>
    <li><b>Apnoea.</b> It is central or obstructive; anaesthetics, sudden changes in oxygenation or lung mechanics, cerebral haemorrhage and hypothermia trigger it. ${K8(902)} Episodes may continue for up to 48 h after surgery. ${K8(902)} The risk is related to gestational age, anaemia and type of surgery. ${K8(902)} Among the options listed in the book are correcting anaemia (haematocrit &gt; 30%), continuous apnoea and saturation monitoring, and intravenous caffeine. ${K8(902)} Age thresholds: <a href="#/dersler/klinik/19d">Neonatal surgical emergencies</a>.</li>
    <li><b>Heart.</b> Contractility is inadequate and diastolic function is poor; the heart is sensitive to changes in intracellular calcium. ${K8(902)} Cardiac output depends mainly on heart rate. ${K8(902)}</li>
    <li><b>Volume.</b> Blood volume is small and autoregulation is poor. ${K8(902)} Blood loss impairs cerebral and coronary perfusion before the other signs of hypovolaemia; excess fluid is also poorly tolerated. ${K8(902)}</li>
    <li><b>PDA.</b> A left-to-right shunt and heart failure cause pulmonary overload. ${K8(902)} If uncorrected, pulmonary hypertension develops through intimal hypertrophy. ${K8(902)}</li>
    <li><b>Heat.</b> Brown fat is scarce and non-shivering thermogenesis is poor. ${K8(902)} Warm the room and all intravenous fluids, warm and humidify the gases, and use an incubator for transport. ${K8(902)}</li>
    <li><b>Glucose.</b> Both hypoglycaemia and hyperglycaemia may develop. ${K8(902)} Check blood glucose frequently; continue parenteral glucose in the perioperative period. ${K8(902)}</li>
    <li><b>Eye and brain.</b> High oxygen levels contribute to retinopathy; there is a risk of intraventricular haemorrhage. ${K8('902–903')} Avoid swings in haemodynamics and saturation. ${K8('902–903')}</li>
    <li><b>Drugs.</b> Immature organs increase the effect and its duration; titrate carefully. ${K8(903)}</li>
  </ul>
  <p>Tetralogy of Fallot (TOF), pulmonary stenosis, pulmonary atresia with ventricular septal defect (VSD), complete atrioventricular (AV) septal defect, large VSD (with or without coarctation) and aortic stenosis are more common in the premature infant. ${K8(903)} In TOF, complete AV septal defect, hypoplastic left heart, pulmonary stenosis and large VSD, the infant is also more often small for gestational age. ${K8(903)}</p>
  <p>Below 1.5 kg, catheterisation, intervention and complete repair can be performed successfully, but morbidity and mortality increase. ${K8(903)} Mortality risk is high in low-weight neonates undergoing palliative surgery for complex single-ventricle defects. ${K8(903)} The added risk of interventional catheterisation comes from vascular access, arrhythmia and respiratory failure. ${K8(903)}</p>
  <p><b>Goals:</b> euglycaemia, normothermia, fluid and electrolyte balance; for oxygen delivery, an age-appropriate blood pressure, adequate intravascular volume and haematocrit. ${K8(903)} Identify the cause of any acidosis and correct the acidosis aggressively. ${K8(903)} Monitoring should take place in the paediatric cardiac intensive care unit whenever possible. ${K8(903)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-sinif">
  <h2>Four lesion groups, three loads</h2>
  <p class="intro">The anaesthetic plan is determined by the physiology of the lesion and the effects of previous repairs. ${K8('899, 903')} Residual stenosis, ventricular failure, arrhythmia and pulmonary hypertension are specifically sought. ${K8(899)} Each group of lesions causes one or more of the following: volume loading, pressure loading or hypoxaemia; myocardial failure or pulmonary vascular disease may develop. ${K8(903)}</p>
  ${sekil('lezyon', 'Choose a group: which load does the ventricle carry?', `Schematic; the load indicators are qualitative. ${K8('903–905')}`)}
  ${tablo(['Group', 'Examples', 'Pulmonary blood flow', 'Consequence'], [
    ['Left-to-right shunt', 'VSD, ASD, PDA, AV canal', `Increased ${K8('903–904')}`, `Volume-loaded ventricle; congestive heart failure (CHF) ${K8(903)}`],
    ['Right-to-left shunt', 'TOF, pulmonary atresia/VSD, Eisenmenger', `Decreased ${K8(904)}`, `Pressure-loaded ventricle; cyanosis, hypoxaemia ${K8(903)}`],
    ['Mixing', 'Transposition/VSD, tricuspid atresia, anomalous venous return, single ventricle', `Variable; depends on the resistances and outflow obstruction ${K8(904)}`, `Volume or pressure load varies; usually cyanotic ${K8(903)}`],
    ['Obstructive', 'Interrupted aortic arch, critical aortic and pulmonary stenosis, hypoplastic left heart syndrome (HLHS), coarctation of the aorta, mitral stenosis', `Blank in the source table ${K8(903)}`, `Ventricular dysfunction, pressure-loaded ventricle, duct dependence ${K8(903)}`],
    ['Regurgitant', 'Ebstein anomaly; secondary causes', `Blank in the source table ${K8(903)}`, `Volume-loaded ventricle; CHF ${K8(903)}`]
  ])}
  <p>Five defects, namely uncomplicated VSD, ASD, PDA, pulmonary stenosis and coarctation, make up 60% of all CHD. ${K8(905)} Most of the remaining 40% are mixing lesions, complicated obstructions and right-to-left shunts; morbidity and mortality are markedly higher in these. ${K8(905)}</p>
  <p>Even in an isolated cardiac defect, the whole cardiopulmonary system is usually affected. ${K8(903)} Myocardial changes make the ventricle vulnerable to intraoperative ischaemia and failure. ${K8(903)} Anatomy of the lesions and anaesthetic goals: <a href="#/dersler/klinik/03g">Congenital heart disease</a>.</p>
  <div class="note plain"><b>Atlas note.</b> Table 78.1 of the book shows pulmonary flow as “↑” in right-to-left shunts and “usually ↓” in mixing lesions; the arrows contradict the text. ${K8('903–904')} The text of the same chapter says that flow is reduced in right-to-left shunts and typically markedly increased in a mixing lesion with open outflow. ${K8('903–904')}</div>
</section>

<section class="wrap blk ders-sec" id="kl37a-sant">
  <h2>Shunts: direction, size and what happens when closed</h2>
  <p class="intro">ASD and VSD are intracardiac shunts, and PDA is an extracardiac shunt. ${K8(904)} The direction of the shunt is determined by the resistances on the two sides and the size of the opening; at atrial level ventricular compliance and AV valve function also play a part. ${K8(904)} In a non-restrictive VSD and PDA, the deciding factor is the PVR–SVR difference. ${K8(904)}</p>
  ${sekil('popoff', 'Load on the left ventricle when the VSD is closed', `Schematic. The columns show relative stroke volume and wall tension. Early failure is rare. ${K8(904)}`)}
  <div class="cols">
    <div class="card">
      <h3>Left-to-right: PVR &lt; SVR</h3>
      <p>A large shunt and low PVR cause three problems: ${K8(904)}</p>
      <ol>
        <li>Pulmonary congestion. ${K8(904)}</li>
        <li>Increased left ventricular work from the volume load. ${K8(904)}</li>
        <li>PVR rising progressively with the excess flow. ${K8(904)}</li>
      </ol>
      <p>The ventricle dilates, diastolic compliance falls, the venous bed fills and early CHF appears. ${K8(904)} Because infants have limited capacity to increase cardiac output, a large shunt may also impair systemic perfusion. ${K8(904)}</p>
    </div>
    <div class="card">
      <h3>Right-to-left: pulmonary vascular or right ventricular outflow resistance &gt; SVR</h3>
      <p>The obstruction is in the pulmonary vessels or in the right ventricular outflow. ${K8(904)} There are two problems: ${K8(904)}</p>
      <ol>
        <li>Reduced pulmonary flow: hypoxaemia and cyanosis. ${K8(904)}</li>
        <li>Rising impedance to right ventricular ejection: eventually dysfunction and failure. ${K8(904)}</li>
      </ol>
      <p>Pure PVR elevation is seen in persistent pulmonary hypertension of the newborn and in Eisenmenger syndrome. ${K8(904)} More common is low PVR with proximal outflow obstruction; the classic example is TOF. ${K8(904)}</p>
    </div>
  </div>
  <p>In right-to-left shunts, systemic perfusion is usually normal unless hypoxaemia becomes severe enough to impair tissue oxygen delivery. ${K8(904)} Isolated pressure load, unlike volume load, usually leads the ventricle to failure only over years. ${K8(904)}</p>
  <p><b>After VSD closure.</b> In a haemodynamically significant VSD, the stroke volume requirement of the left ventricle usually falls immediately. ${K8(904)} Rarely, when the low-resistance escape (“pop-off”) to the lungs disappears, the dilated ventricle works only against SVR; wall tension suddenly rises and failure may worsen in the early postoperative period. ${K8(904)}</p>
  <p><b>If not repaired.</b> PVR rises progressively; arteriolar changes can progress to irreversible pulmonary vascular obstructive disease. ${K8(904)} Early on, regression of the medial muscle is delayed and intimal changes begin. ${K8(902)} Reversal of the shunt: <a href="#/dersler/klinik/03g">Eisenmenger</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-karisim">
  <h2>Mixing lesions: parallel circulation</h2>
  <p class="intro">This is the largest group of cyanotic CHD. ${K8(904)} Mixing is so great that systemic and pulmonary arterial saturations approach each other; the circulations work in parallel rather than in series. ${K8(904)}</p>
  ${sekil('paralel', 'Distribution of blood flow in single-ventricle physiology', `Schematic model; the source gives no target figure for Q̇p/Q̇s or saturation. ${K8(904)}`)}
  <p>The ratio of pulmonary to systemic flow (Q̇p/Q̇s) depends not on the size of the shunt but entirely on vascular resistances or outflow obstruction. ${K8(904)}</p>
  ${tablo(['Condition', 'Where does the flow go?', 'Consequence'], [
    ['Outflow open, SVR &gt; PVR (typical)', 'To the lungs', `Excessive pulmonary flow, ventricular volume load, PVR rising over time ${K8(904)}`],
    ['Outflow open, PVR &gt; SVR', 'To the systemic circulation', `Pulmonary flow markedly reduced, hypoxaemia; may be episodic in ductal lesions such as HLHS ${K8(904)}`],
    ['Left ventricular outflow obstruction', 'To the lungs', `Systemic perfusion may be impaired ${K8(904)}`],
    ['Right ventricular outflow obstruction', 'According to the obstruction', `Ranges from balanced flow to greatly reduced pulmonary flow ${K8(904)}`]
  ])}
  <p>Typical examples: truncus arteriosus, single ventricle, total anomalous pulmonary venous return, pulmonary atresia with a large VSD and single atrium. ${K8(904)} Double outlet right ventricle follows the same rule if its outflow is open. ${K8(904)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-obstruktif">
  <h2>Obstructive and regurgitant lesions; duct dependence</h2>
  <p class="intro">In critical obstruction the ductus bypasses the obstruction. ${K8('904–905')} It supplies the body in left-sided obstruction and the lungs in right-sided obstruction. ${K8('904–905')}</p>
  ${sekil('duktus', 'Which vascular bed does the ductus supply?', `The diagram shows examples of HLHS with aortic atresia and pulmonary atresia with an intact ventricular septum. The ECG is representative and does not show the frequency of ectopy. ${K8(905)}`)}
  ${tablo(['', 'Critical left heart obstruction', 'Critical right heart obstruction'], [
    ['Duct-dependent lesions', `Coarctation of the aorta, interrupted aortic arch, HLHS, critical aortic stenosis ${K8(904)}`, `Pulmonary atresia, critical pulmonary stenosis, severe subpulmonary stenosis + VSD, tricuspid atresia + pulmonary stenosis ${K8(904)}`],
    ['Flow through the ductus', `From the right ventricle to the aorta, desaturated blood ${K8(905)}`, `From the aorta to the pulmonary artery ${K8(905)}`],
    ['Ventricle', `Advanced left ventricular failure ${K8(905)}`, `Right ventricular dysfunction ${K8(905)}`],
    ['Perfusion', `Systemic hypotension; in aortic atresia the coronaries fill retrogradely from the descending aorta, their perfusion is impaired and ventricular ectopy increases ${K8(905)}`, `Pulmonary flow falls ${K8(905)}`],
    ['Common finding', `Systemic hypoxaemia ${K8(905)}`, `Systemic hypoxaemia ${K8(905)}`]
  ])}
  <p>In a severe lesion the ventricle proximal to the obstruction is pressure-loaded, small or severely dysfunctional. ${K8(905)} The extreme examples are aortic atresia (HLHS) and pulmonary atresia with an intact ventricular septum: the hypoplastic ventricle does not take part in the circulation. ${K8(905)} It makes more sense to manage these as a single ventricle with dominant mixing physiology. ${K8(905)}</p>
  <p>In mild to moderate aortic stenosis, pulmonary stenosis and coarctation, compensation develops; the child often remains asymptomatic for years. ${K8(905)}</p>
  <p><b>Regurgitant valves</b> are rare as a primary defect. ${K8(905)} The only pure example presenting in the neonate is Ebstein malformation of the tricuspid valve. ${K8(905)} Regurgitation more often accompanies incomplete or partial AV canal, truncus arteriosus and TOF with absent pulmonary valve. ${K8(905)} Volume loading causes ventricular dilatation and failure. ${K8(905)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-kronik">
  <h2>Chronic consequences: how loading shapes the ventricle</h2>
  <p class="intro">Complete correction is rare. ${K8(905)} Most repairs are palliative. ${K8(905)} Most residua are clinically insignificant. ${K8(905)} Residua and sequelae can affect the ventricle, conduction system, central nervous system and pulmonary flow throughout life; they must be sought at every new anaesthetic and reflected in the plan. ${K8(905)}</p>
  ${sekil('remodel', 'Pressure loading thickens the wall, volume loading dilates the cavity', `Catheterisation and echocardiography data from 30 adolescents and adults (mean ± spread in the source; * P = 0.01). ${K8(906)}`)}
  ${tablo(['Left ventricle', 'Normal', 'Pressure load', 'Volume load'], [
    ['Pressure, systolic', '117 ± 7', '220* ± 6', `139 ± 7 ${K8(906)}`],
    ['Pressure, end-diastolic', '10 ± 1', '23* ± 3', `24* ± 2 ${K8(906)}`],
    ['Wall thickness (h)', '0.8 ± 0.1', '1.5* ± 0.1', `1.1* ± 0.1 ${K8(906)}`],
    ['Radius (r)', '2.4 ± 0.1', '2.8 ± 0.2', `3.3* ± 0.1 ${K8(906)}`],
    ['h/r', '0.34 ± 0.02', '0.58* ± 0.05', `0.34 ± 0.02 ${K8(906)}`],
    ['Peak systolic wall stress', '151 ± 14', '161 ± 24', `175 ± 7 ${K8(906)}`],
    ['End-diastolic wall stress', '17 ± 2', '23 ± 3', `41* ± 3 ${K8(906)}`]
  ])}
  <div class="note plain"><b>Atlas note.</b> The figure legend in the book gives wall thickness in “mm”. ${K8(906)} Although the numbers seem more consistent with cm, the unit could not be verified, so h and r are shown with their printed values, without conversion. ${K8(906)}</div>
  <p>Remodelling begins in utero. ${K8(905)} Wall stress causes myocyte hyperplasia and hypertrophy and mass increases; the changed geometry impairs systole and diastole. ${K8(905)} In TOF there is right ventricular hypertrophy with a very small left ventricle; in aortic stenosis there is severe left ventricular hypertrophy with the septum shifted to the right. ${K8(905)}</p>
  <ul>
    <li><b>Which is more harmful?</b> Compensation for pressure loading causes less dysfunction than compensation for volume loading, particularly in diastole. ${K8(906)} This is why CHF develops late in isolated obstructions that do not need treatment in the neonate. ${K8(906)}</li>
    <li><b>Repaired TOF.</b> The volume load of pulmonary regurgitation is associated with chronic right ventricular failure more often than the pressure load of residual stenosis. ${K8(906)} The worst combination is a pressure load added to a dilated, volume-loaded ventricle: for example, pulmonary regurgitation with pulmonary artery branch stenosis. ${K8(906)}</li>
    <li><b>Pressure loading can also be harmful.</b> Chronic or severe pressure loading impairs perfusion of the hypertrophied myocardium; ischaemia and fibroblast proliferation permanently impair structure and function. ${K8(906)}</li>
    <li><b>Sources.</b> Ventricular impairment at rest and on exercise arises from chronic loading, recurrent ischaemia and surgical residua (ventriculotomy, altered coronary arterial supply, inadequate myocardial protection). ${K8(906)}</li>
    <li><b>Chronic hypoxaemia.</b> Blood flow is directed to the heart, brain and kidney; the splanchnic bed, skin, muscle and bone receive less. ${K8(906)} The work of breathing increases. ${K8(906)} Erythrocytosis and coagulation: <a href="#/dersler/klinik/03g">Chronic hypoxaemia</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37a-sendrom">
  <h2>Syndromes: assess the airway, rhythm and heart together</h2>
  <p class="intro">A syndrome name raises three questions: is the airway difficult, is there a risk of arrhythmia, and which cardiac lesion is expected? ${K8(907)} An associated syndrome also affects the long-term outcome. ${K8(906)}</p>
  ${sekil('havayolu', 'How do three anatomical features complicate airway management?', `The pictures show the feature; they are not a portrait of a single syndrome. ${K8(907)}`)}
  ${tablo(['Syndrome with an airway problem', 'Cardiac lesion', 'Airway'], [
    ['CHARGE', 'VSD, ASD, PDA, TOF', `Micrognathia; possible difficult airway ${K8(907)}`],
    ['Edwards (trisomy 18)', 'VSD, ASD, PDA', `Micrognathia, small mouth; difficult intubation ${K8(907)}`],
    ['DiGeorge (22q11.2 microdeletion)', 'Aortic arch, conotruncal', `Short trachea; tendency to endobronchial intubation ${K8(907)}`],
    ['Goldenhar', 'VSD, PDA, TOF, coarctation', `Hypoplasia of the maxilla and mandible, cervical vertebral anomalies; difficult intubation ${K8(907)}`],
    ['Hurler (mucopolysaccharidosis type 1)', 'Multivalvular disease, coronary artery disease, cardiomyopathy', `Macroglossia, short neck; extremely difficult intubation ${K8(907)}`],
    ['Noonan', 'Pulmonary stenosis (PS), ASD, cardiomyopathy', `Short webbed neck; micrognathia may be seen (see the correction below); difficult intubation ${K8(907)}`],
    ['Turner (monosomy X)', 'Left ventricular outflow obstruction, aortic stenosis, HLHS, coarctation', `Micrognathia, webbed neck; difficult intubation ${K8(907)}`],
    ['VATER association', 'VSD, TOF, ASD, PDA', `Potentially difficult intubation ${K8(907)}`]
  ])}
  ${tablo(['Condition with arrhythmia risk', 'Expected rhythm problem'], [
    ['Long QT syndrome', `Torsades de pointes, sudden cardiac death ${K8(907)}`],
    ['Brugada syndrome', `Ventricular tachycardia/fibrillation, sudden cardiac death ${K8(907)}`],
    ['Arrhythmogenic right ventricular dysplasia', `Ventricular tachycardia, sudden cardiac death ${K8(907)}`],
    ['Catecholaminergic polymorphic ventricular tachycardia', `Polymorphic ventricular tachycardia, sudden cardiac death ${K8(907)}`],
    ['Wolff–Parkinson–White syndrome', `Supraventricular tachycardia ${K8(907)}`],
    ['Maternal lupus', `Congenital complete heart block in the neonate ${K8(907)}`]
  ])}
  ${tablo(['Chromosomal disorder', 'Change', 'Cardiac lesion'], [
    ['Down', 'Trisomy 21', `VSD, ASD, complete AV canal ${K8(907)}`],
    ['Edwards', 'Trisomy 18', `VSD, ASD, PDA ${K8(907)}`],
    ['Patau', 'Trisomy 13', `VSD, PDA, ASD ${K8(907)}`],
    ['Turner', 'Monosomy X', `Left ventricular outflow obstruction, aortic stenosis, HLHS, coarctation ${K8(907)}`],
    ['3p and 8p', 'Deletion 3p, 8p', `Complete AV canal ${K8(907)}`],
    ['Cri du chat', '5p deletion (see the correction below)', `Variable ${K8(907)}`],
    ['9p', 'Deletion 9p', `VSD, PDA, PS ${K8(907)}`],
    ['Williams', '7q11 microdeletion', `Supravalvular aortic and pulmonary stenosis, branch pulmonary artery stenosis ${K8(907)}`],
    ['Miller–Dieker', '17p13.3 microdeletion', `TOF, VSD, PS ${K8(907)}`],
    ['Smith–Magenis', 'Not stated in the book', `Not stated in the book ${K8(907)}`]
  ])}
  <p><b>CHARGE</b>: coloboma, heart defects, choanal atresia, growth retardation, genital and ear anomalies. <b>VATER</b>: vertebral defects, imperforate anus, tracheo-oesophageal fistula, radial and renal dysplasia. ${K8(907)}</p>
  <div class="note plain"><b>Atlas note.</b> The book's table gives a 4p deletion for cri du chat and macrognathia for Noonan. ${K8(907)} Cri du chat has a 5p deletion, and micrognathia may be seen in Noonan. ${K8(907)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37a-cerrahi">
  <h2>Surgery: correct or redirect, but at the right time</h2>
  <p class="intro">Anatomical deficiencies may limit complete repair. ${K8(906)} In this case palliation is usually chosen. ${K8(906)} Timing is determined by medical necessity, age, anatomy and the experience of the team. ${K8(906)}</p>
  ${sekil('zamanlama', 'Surgical window as PVR falls', `The PVR curve and the width of the windows are schematic; “first few weeks” and “a few weeks or months” are from the source. ${K8('902, 906')}`)}
  <ul>
    <li><b>In the neonatal period:</b> duct-dependent defects (pulmonary atresia, HLHS, interrupted aortic arch, critical aortic and pulmonary stenosis). ${K8(906)}</li>
    <li><b>In the first few weeks:</b> arterial switch in transposition of the great arteries. ${K8(906)} High PVR keeps left ventricular systolic pressure high; ventricular function may be better preserved. ${K8(906)}</li>
    <li><b>After PVR has fallen:</b> in TOF and AV canal defect, waiting a few weeks or months may make postoperative physiology more stable. ${K8(906)}</li>
    <li><b>Situations in which delayed repair may be considered:</b> TOF with anomalous coronary branching or multiple VSDs; transposition with VSD and severe left ventricular outflow obstruction. ${K8(907)}</li>
  </ul>
  <div class="cols">
    <div class="card">
      <h3>Five surgical goals</h3>
      <ol>
        <li>To separate the systemic and pulmonary circulations physiologically. ${K8(906)}</li>
        <li>To relieve outflow obstruction. ${K8(906)}</li>
        <li>To preserve or restore ventricular mass and function. ${K8(906)}</li>
        <li>To normalise life expectancy. ${K8(906)}</li>
        <li>To preserve quality of life. ${K8(906)}</li>
      </ol>
    </div>
    <div class="card">
      <h3>Three routes of palliation</h3>
      <ul>
        <li><b>Increase pulmonary flow:</b> Blalock–Taussig, central and Glenn shunts; pulmonary outflow reconstruction; enlarging the VSD. ${K8(906)}</li>
        <li><b>Decrease pulmonary flow:</b> pulmonary artery banding, PDA ligation. ${K8(906)}</li>
        <li><b>Increase mixing:</b> atrial septostomy (balloon, surgical, Blalock–Hanlon). ${K8(906)}</li>
      </ul>
    </div>
  </div>
  <p>In the book's palliation examples the structures that may be absent or hypoplastic are as follows: the right ventricle and pulmonary artery in pulmonary atresia, the right ventricle and tricuspid valve in tricuspid atresia, the hypoplastic left ventricle with aortic atresia in HLHS, the left ventricle in mitral atresia, and one of the two ventricles in single ventricle. ${K8(906)}</p>
  ${tablo(['Defect', 'Palliative in K8', 'Complete repair in K8'], [
    ['TOF', '—', `VSD closure and right ventricular outflow tract patch ${K8(908)}`],
    ['TOF with pulmonary atresia or an anomalous right coronary artery', `Shunt and Rastelli are listed together in the table. ${K8(908)} The row alignment is uncertain. ${K8(908)}`, '—'],
    ['HLHS', `Norwood I / transplant ${K8(908)}`, '—'],
    ['Transposition of the great arteries', `Atrial switch (Senning) if the coronary anatomy is problematic ${K8(908)}`, `Arterial switch ${K8(908)}`],
    ['Tricuspid atresia; pulmonary atresia (with VSD or intact septum)', `Shunt, then Fontan ${K8(908)}`, '—'],
    ['Single ventricle', `Banding if the pulmonary arteries are normal, shunt if they are small; then Fontan ${K8(908)}`, '—'],
    ['Critical aortic stenosis', '—', `Aortic valvotomy ${K8(908)}`],
    ['Interrupted aortic arch', '—', `End-to-end anastomosis, reversed subclavian flap or tube graft ${K8(908)}`],
    ['Total anomalous pulmonary venous return', '—', `Connection of the pulmonary veins to the left atrium ${K8(908)}`],
    ['Truncus arteriosus', '—', `Right ventricle–pulmonary artery (RV–PA) conduit and VSD closure ${K8(908)}`],
    ['AV canal', '—', `Repair of the valve clefts, patch closure of the ASD, suspension of the valves to the patch ${K8(908)}`]
  ])}
  <p>The book emphasises the trend towards repair in infancy. ${K8(907)} The aim is to reduce the burden of long-term medical treatment and repeated palliations. ${K8(907)} Early correction should reduce ventricular loading, cyanosis and pulmonary vascular disease; the plasticity of the infant's organs may also provide protection. ${K8(908)}</p>
  <p><b>Long-term lessons.</b> The occurrence of right ventricular failure after the Mustard operation in transposition led to the development of the arterial switch. ${K8(908)} In TOF, the valve can be preserved with a transatrial–transpulmonary approach to prevent permanent pulmonary regurgitation. ${K8(908)} If regurgitation develops, early placement of a pulmonary homograft is an option. ${K8(908)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-evre">
  <h2>Norwood–Glenn–Fontan: from parallel circulation to circulation in series</h2>
  <p class="intro">In HLHS the right ventricle initially feeds both the body and the lungs in parallel. ${K8('904–905')} Staged palliation progressively diverts venous return directly to the lungs, leaving the ventricle to supply the systemic circulation. ${K8('908–909')}</p>
  ${sekil('evre', 'Route of blood in three stages', `The diagram shows flow directions. V is the single functional ventricle. The source gives no age, pressure or saturation for the stages. ${K8('908–909')}`)}
  <p>The anatomy of the stages and the pressure conditions in the Glenn and Fontan are in the lesson <a href="#/dersler/klinik/03g">Congenital heart disease</a>. What Miller adds are the details that change the outcome:</p>
  ${tablo(['Stage', 'Source of pulmonary flow', 'Point that affects the outcome'], [
    ['1. Norwood', 'Modified Blalock–Taussig shunt (mBTS) or RV–PA conduit', `Arch reconstruction and coronary perfusion ${K8(908)}`],
    ['2. Superior cavopulmonary anastomosis (Glenn)', 'Superior vena cava', `Intermediate stage of the Fontan procedure ${K8(909)}`],
    ['3. Completion of the Fontan', 'Systemic venous return', `Fenestration between the right and left atria; modified ultrafiltration (MUF), at least in the first years ${K8(909)}`]
  ])}
  <h3>Stage 1: shunt or conduit?</h3>
  ${sekil('stage1', 'mBTS and RV–PA conduit', `Anatomy after Norwood; the views compare the shunt source. ${K8(908)}`)}
  <ul>
    <li><b>mBTS</b> runs from a systemic artery to the pulmonary artery. ${K8(908)} Run-off to the lungs also occurs in diastole. ${K8(908)}</li>
    <li><b>The RV–PA conduit</b> abolishes this diastolic run-off. ${K8(908)} Diastolic pressure rises, myocardial work falls and myocardial perfusion may improve. ${K8(908)}</li>
    <li><b>Result.</b> In the randomised study of the Pediatric Heart Network completed in 2008, early survival was better in the conduit group. ${K8(908)} This difference could not be shown in the long term. ${K8(908)}</li>
    <li><b>The cost.</b> The long-term effect of right ventriculotomy in a univentricular heart is unknown. ${K8(908)}</li>
  </ul>
  <h3>The limit and future of the Fontan</h3>
  <p>The Fontan, designed for tricuspid atresia, is now used in various univentricular hearts including HLHS. ${K8(909)} Its extension to complex defects considered inoperable initially increased morbidity and mortality. ${K8(909)} Staging, fenestration and MUF reversed this trend. ${K8(909)}</p>
  <p>With advancing age, <b>refractory arrhythmia, single ventricle failure, protein-losing enteropathy and plastic bronchitis</b> may be seen. ${K8(909)} Most of these adults are followed in joint paediatric–adult programmes and need intensive multidisciplinary follow-up. ${K8(909)} With smaller myocardial incisions and delicate sutures, ventricular dysfunction, arrhythmia and residual obstruction are expected to decrease. ${K8(909)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-perfuzyon">
  <h2>Brain and organ perfusion in arch repair</h2>
  <p class="intro">Three-region perfusion feeds the brain, heart and lower body separately. ${K8(908)}</p>
  ${sekil('ucbolge', 'Three-region perfusion: cannulae and the area supplied', `Flow rates and the saturation trace are schematic. No compulsory order of interventions is shown. ${K8(908)}`)}
  <ul>
    <li><b>Three routes.</b> The brain is perfused continuously through the innominate artery cannula; the coronaries and distal thoracic aorta are fed directly. ${K8(908)}</li>
    <li><b>Technique.</b> The arch is repaired from distal to proximal, at normothermia. ${K8(908)} In theory, coronary and splenic ischaemic times are shortened; cardiac dysfunction, abdominal organ injury and the haematological effect of hypothermia are reduced. ${K8(908)}</li>
    <li><b>Why the brain?</b> In a patient with CHD, cerebral blood flow may already be reduced before surgery; a low value is associated with periventricular leukomalacia. ${K8(908)}</li>
    <li><b>Monitoring.</b> Some centres routinely measure the regional cerebral oxygen saturation index and use transcranial Doppler to measure cerebral blood flow velocity during regional low-flow cerebral perfusion. ${K8(908)}</li>
  </ul>
  <div class="card">
    <h3>If cerebral saturation or blood flow falls</h3>
    <p>The book mentions a fall of more than 20%. ${K8(908)} Because the wording “lower limit” in the translation does not make the reference value clear, this proportion cannot be used alone as a treatment threshold. ${K8(908)} The interventions described in the book are as follows: ${K8(908)}</p>
    <ul>
      <li>Raise the mean perfusion pressure. ${K8(908)}</li>
      <li>Give a red cell transfusion. ${K8(908)}</li>
      <li>Keep PaCO<sub>2</sub> at the upper limit to produce cerebral vasodilatation. ${K8(908)}</li>
    </ul>
  </div>
  <p>Even so, complex repair in a small patient usually requires deep hypothermic CPB at 18 °C and total circulatory arrest; their effects on the organs are described in <a href="#/dersler/klinik/37c">37c</a>. ${K8(909)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on neonatal physiology, lesion groups and staged palliation; assess each statement separately.</p>
  <div data-viz="mtf" data-q="kl37a-1"></div>
  <div data-viz="mtf" data-q="kl37a-2"></div>
  <div data-viz="mtf" data-q="kl37a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37a-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A neonate with hypoplastic left heart syndrome with aortic atresia is being prepared for stage 1 (Norwood) surgery. ${K8('905, 908')} Describe this infant's circulation, what could disturb it and how the operation will change it.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>Classification.</b> A duct-dependent lesion with left heart obstruction; in practice a single ventricle with mixing physiology. ${K8(905)} The left ventricle does not contribute to the circulation. ${K8(905)}</li>
    <li><b>Flow route.</b> The right ventricle sends desaturated blood through the ductus to the aorta; the coronaries fill retrogradely. ${K8(905)} Prostaglandin E1 can be used to keep the ductus open. ${K8(900)}</li>
    <li><b>Balance.</b> The two circulations are in parallel. ${K8(904)} If PVR falls, pulmonary blood flow increases, a volume load develops and systemic perfusion may be impaired; if PVR rises, hypoxaemia deepens. ${K8(904)} I choose drugs and ventilation according to this balance. ${K8(900)}</li>
    <li><b>Neonatal heart.</b> Output depends on heart rate; once filling pressure exceeds 7–10 mm Hg, additional volume offers little benefit. ${K8(901)} I monitor ionised calcium. ${K8(901)} A normal, sometimes high, level may be needed for effective stroke volume. ${K8(901)}</li>
    <li><b>Stage 1.</b> The arch is reconstructed; pulmonary flow comes from an mBTS or an RV–PA conduit. ${K8(908)} The conduit prevents diastolic run-off and preserves coronary perfusion; the long-term effect of ventriculotomy is unknown. ${K8(908)}</li>
    <li><b>Brain.</b> Regional or three-region perfusion may be planned. ${K8(908)} If cerebral saturation or flow falls markedly, I would consider raising the mean perfusion pressure, red cell transfusion and keeping PaCO<sub>2</sub> at the upper limit. ${K8(908)}</li>
    <li><b>Roadmap.</b> The subsequent stages are the superior cavopulmonary anastomosis and the Fontan. ${K8(909)} Fenestration is an option. ${K8(909)} I would discuss with the family the risks of arrhythmia, ventricular failure, protein-losing enteropathy and plastic bronchitis. ${K8(909)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> First draw two parallel circuits arising from a single ventricle: lungs and body. ${K8('904, 909')} Label the branches PVR and SVR and use thicker arrows to show how flow can shift in either direction. ${K8('904, 909')} Alongside these, draw the Fontan circuit in series: ventricle → body → veins → lungs → atrium. ${K8('904, 909')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) How do the triggers for right-to-left shunting differ between the foramen ovale and the ductus? ${K8(902)} (2) Why may the ventricle deteriorate after VSD closure? ${K8(904)} (3) Why is the arterial switch in transposition done in the first weeks? ${K8(906)} (4) Which combination of loads is the most dangerous after TOF repair? ${K8(906)} (5) Why does the position of the tube need special care in an infant with DiGeorge syndrome? ${K8(907)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Hypoxaemia and acidosis raise PVR; flow across the foramen ovale and through the ductus may reverse and become right-to-left. ${K8(902)} Prostaglandin E1 can keep the ductus open. ${K8(900)}</li>
    <li>In the neonate, once the filling pressure exceeds 7–10 mm Hg, output depends mainly on heart rate; the heart depends on extracellular calcium. ${K8(901)}</li>
    <li>Four groups (shunt, mixing, obstruction, regurgitation) produce three loads: volume, pressure, hypoxaemia. ${K8(903)}</li>
    <li>In a mixing lesion, Q̇p/Q̇s is determined by resistance or outflow obstruction, not by shunt size. ${K8(904)}</li>
    <li>With pressure loading, h/r rises from 0.34 to 0.58; with volume loading, h/r is unchanged and end-diastolic wall stress rises from 17 to 41. ${K8(906)}</li>
    <li>Intubation is extremely difficult in Hurler syndrome; in DiGeorge syndrome the short trachea may lead to endobronchial intubation. ${K8(907)}</li>
    <li>The RV–PA conduit prevents diastolic run-off; the early survival advantage over the mBTS in the trial could not be shown in the long term. ${K8(908)}</li>
    <li>Staging, atrial fenestration and MUF improved Fontan outcomes; the late problems are arrhythmia, ventricular failure, protein-losing enteropathy and plastic bronchitis. ${K8(909)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/36e">← Paediatric trunk, head–neck blocks and IVRA</a>
    <a href="#/dersler/klinik/37b">Next: Preoperative assessment, TOE/NIRS monitoring and drug pharmacokinetics →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })) };
  }

  VERI.sorular['kl37a-1'] = soru(1, 'Which of the following are true about cardiovascular physiology in the neonate and premature infant?', 'K8 C2 B78 · Developmental physiology', [
    ['Raising the left-sided filling pressure above 10 mm Hg in the neonate markedly increases stroke volume.', false, 'False. Increasing preload is effective in the range 1–7 mm Hg; above 7–10 mm Hg stroke volume increases very little [[K8 C2 s. 901]].'],
    ['The neonatal myocardium is more dependent on extracellular calcium than the adult myocardium.', true, 'True. The calcium transport system is poorly developed; normal or even high ionised calcium may be needed [[K8 C2 s. 901]].'],
    ['The further fall in PVR in the 2 months after birth is due to regression of smooth muscle in the pulmonary arterioles.', true, 'True. The first major fall is due to lung expansion and rising PaO₂ [[K8 C2 s. 902]].'],
    ['Dobutamine markedly increases cardiac performance in the neonate.', false, 'False. Resting tone is high and reserve is small; dobutamine and isoprenaline produce only a mild increase [[K8 C2 s. 901]].'],
    ['Premature infants may continue to have apnoeic episodes for up to 48 h after anaesthesia.', true, 'True. Options are correcting anaemia, continuous monitoring and intravenous caffeine [[K8 C2 s. 902]].']
  ]);

  VERI.sorular['kl37a-2'] = soru(2, 'Which of the following are true about the physiology of congenital heart lesions?', 'K8 C2 B78 · Physiological classification', [
    ['In hypoplastic left heart with aortic atresia, the ductus supplies the systemic circulation with desaturated blood from the right ventricle.', true, 'True. In aortic atresia the coronaries fill by retrograde flow from the descending aorta [[K8 C2 s. 905]].'],
    ['In mixing lesions Q̇p/Q̇s depends mainly on the size of the shunt.', false, 'False. It is independent of shunt size; vascular resistance or outflow obstruction determines it [[K8 C2 s. 904]].'],
    ['In critical pulmonary stenosis, closure of the ductus cuts off systemic flow and does not affect pulmonary flow.', false, 'False. In this lesion the ductus provides pulmonary flow [[K8 C2 s. 904–905]].'],
    ['With pressure loading, the ratio of left ventricular wall thickness to radius (h/r) increases compared with normal.', true, 'True. The ratio rises from 0.34 to 0.58 and peak systolic wall stress stays within the normal range [[K8 C2 s. 906]].'],
    ['Regurgitant valve lesions form the most common group of primary congenital heart defects.', false, 'False. These lesions are rare as primary defects; the only pure example presenting in the neonate is Ebstein malformation [[K8 C2 s. 905]].']
  ]);

  VERI.sorular['kl37a-3'] = soru(3, 'Which of the following are true about syndromes, surgical timing and staged palliation?', 'K8 C2 B78 · Syndromes and surgery', [
    ['In the DiGeorge sequence a short trachea predisposes to endobronchial intubation.', true, 'True. The cardiac lesions lie in the aortic arch and conotruncal region [[K8 C2 s. 907]].'],
    ['In transposition, left ventricular function may be better preserved if the arterial switch is done in the first few weeks of life.', true, 'True. In this period the high PVR keeps left ventricular systolic pressure high [[K8 C2 s. 906]].'],
    ['In the stage 1 Norwood procedure, diastolic run-off to the lungs is greater with an RV–PA conduit than with an mBTS.', false, 'False. The conduit abolishes diastolic run-off; diastolic pressure rises and myocardial perfusion improves [[K8 C2 s. 908]].'],
    ['Protein-losing enteropathy and plastic bronchitis are late complications after the Fontan.', true, 'True. Refractory arrhythmia and single ventricle failure are also seen [[K8 C2 s. 909]].'],
    ['Pulmonary artery banding is a palliative procedure that reduces pulmonary blood flow.', true, 'True. PDA ligation is in the same group; Blalock–Taussig and Glenn shunts, on the other hand, increase flow [[K8 C2 s. 906]].']
  ]);
})();
