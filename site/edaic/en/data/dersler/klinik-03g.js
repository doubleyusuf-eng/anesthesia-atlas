VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03g-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Classification of congenital heart disease and chronic cyanosis', kaynak: '[[K7 s. 779–781]]',
  onermeler: [
    {t:'Congenital heart disease occurs in about 5% of live births.', d:false, n:'The book states that the incidence approaches 1% of all live births. [[K7 s. 779]]'},
    {t:'Cyanosis is typically the result of a right-to-left shunt.', d:true, n:'An abnormal intracardiac communication that lets unoxygenated blood reach the systemic arterial circulation causes cyanosis. [[K7 s. 779]]'},
    {t:'In compensated erythrocytosis the haematocrit usually remains stable below 65%.', d:true, n:'Tissue oxygenation returns to normal, the haematocrit is stable (usually below 65%) and there are no symptoms of hyperviscosity. [[K7 s. 780]]'},
    {t:'Phlebotomy is recommended in an asymptomatic cyanotic patient with a haematocrit of 60%.', d:false, n:'Phlebotomy is generally not recommended if there are no symptoms of hyperviscosity and the haematocrit is below 65%. [[K7 s. 780]]'},
    {t:'Dehydration increases the risk of stroke in a cyanotic patient.', d:true, n:'In decompensated erythrocytosis there is a risk of thrombosis, especially stroke; dehydration worsens this risk, and the greatest risk is in children younger than 4 years. [[K7 s. 780]]'}
  ]
};
VERI.sorular['kl03g-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Predominantly left-to-right (simple) shunts', kaynak: '[[K7 s. 783–786]]',
  onermeler: [
    {t:'A Qp/Qs ratio greater than 1 generally indicates a left-to-right shunt.', d:true, n:'A ratio below 1 suggests a right-to-left shunt. A ratio of 1 suggests either no shunt or equal shunt flow in both directions. [[K7 s. 783–784]]'},
    {t:'In a nonrestrictive shunt the flow depends mainly on the size of the defect.', d:false, n:'Flow that depends on the defect is a feature of a restrictive (small) shunt; in a nonrestrictive shunt the balance between PVR and SVR determines the flow. [[K7 s. 784]]'},
    {t:'Most patients with an ostium primum ASD have a cleft in the anterior mitral leaflet.', d:true, n:'A primum defect lies in the lower part of the septum, above the mitral and tricuspid valves; in some patients the septal leaflet of the tricuspid valve is also abnormal. [[K7 s. 785]]'},
    {t:'If the shunt is left-to-right, air bubbles in intravenous fluids carry no risk of paradoxical embolism.', d:false, n:'Whatever the direction of flow, air and particles must be meticulously removed whenever a shunt is present; otherwise cerebral or coronary paradoxical embolism may occur. [[K7 s. 784]]'},
    {t:'Small muscular VSDs do not close spontaneously in childhood.', d:false, n:'Small VSDs, especially of the muscular type, may close in childhood. [[K7 s. 785]]'}
  ]
};
VERI.sorular['kl03g-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Tetralogy of Fallot and single-ventricle physiology', kaynak: '[[K7 s. 787–788]]',
  onermeler: [
    {t:'In tetralogy of Fallot, infundibular obstruction can increase with sympathetic tone.', d:true, n:'The obstruction is therefore dynamic and is probably responsible for hypercyanotic spells in very young patients. [[K7 s. 787]]'},
    {t:'In a patient with Fallot, agents that lower SVR are preferred for induction.', d:false, n:'The aim is to preserve intravascular volume and SVR; ketamine is often used because it maintains or increases SVR. [[K7 s. 788]]'},
    {t:'A right-to-left shunt can speed the onset of action of intravenous agents.', d:true, n:'The same shunt slows the uptake of inhalational anaesthetics. [[K7 s. 788]]'},
    {t:'In a hypercyanotic spell, intravenous fluid and phenylephrine 5 mcg/kg can be used.', d:true, n:'β-blockers such as propranolol may also be effective in relieving infundibular spasm. [[K7 s. 788]]'},
    {t:'The success of the Fontan circulation depends on a low PVR and a low left atrial pressure.', d:true, n:'Because systemic venous blood passes through the lungs without the help of the right ventricle, a high systemic venous pressure is also needed. [[K7 s. 788]]'}
  ]
};

const KL03G_NAV = [
  ['giris','Classification'], ['hipoksemi','Chronic hypoxaemia'], ['risk','Risk and groups'], ['ps','Pulmonary stenosis'],
  ['basit','Simple shunts'], ['eisenmenger','Eisenmenger'], ['asd','ASD'], ['vsd','VSD'], ['diger','AVSD, PDA, PAPVR'],
  ['karmasik','Complex shunts'], ['fallot','Fallot'], ['fontan','Tricuspid atresia'], ['tga','TGA and truncus'],
  ['hlhs','HLHS'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
function kl03gSekil(id, baslik, cap, foot) {
  return `<div class="viz kl03g-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03g_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03g'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 3 · Lesson 03g', baslik: 'Congenital heart disease',
  lede: 'Which way does the shunt flow and what changes it? How do you plan non-cardiac surgery in a patient with Fallot, a Fontan circulation or Eisenmenger physiology?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL03G_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03g-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03g-giris"><h2>Adults with congenital heart disease</h2>
<p class="intro">Congenital heart disease occurs in about 1% of live births, and the number of adults who have had corrective or palliative surgery is steadily increasing. [[K7 s. 779]]</p>
${kl03gSekil('siniflama','Choose a group: mechanism and flow in the heart','Each group is animated in a realistic heart section: narrowed outflow tracts in obstruction, oxygenated blood returning to the right heart in left-to-right shunt, and unoxygenated blood mixing into the aorta in right-to-left shunt; the bars compare pulmonary and systemic flow. [[K7 s. 779–781]]','Schematic; flow bars are relative. The “Survival to adulthood” view shows the sites of the six defects with which patients may reach adulthood without treatment. [[K7 s. 779]]')}
<p>These patients may present for non-cardiac surgery and for delivery; before anaesthesia it is essential to know the anatomy of the original defect and the repairs that have been made. [[K7 s. 779]] The book stresses that classification is difficult because the pathophysiology is complex and variable. [[K7 s. 779]] Common defects with which patients may reach adulthood without treatment: bicuspid aortic valve, coarctation of the aorta, pulmonary valve stenosis, ostium secundum ASD, VSD and PDA. [[K7 s. 779]]</p>
<table class="tbl"><thead><tr><th>Group</th><th>Lesions</th></tr></thead><tbody>
<tr><td>Outflow obstruction</td><td>Left ventricle: coarctation of the aorta, aortic stenosis; right ventricle: pulmonary valve stenosis [[K7 s. 780]]</td></tr>
<tr><td>Left-to-right shunt</td><td>VSD, PDA, ASD, endocardial cushion defect, partial anomalous pulmonary venous return [[K7 s. 780]]</td></tr>
<tr><td>Right-to-left shunt, decreased pulmonary flow</td><td>Tetralogy of Fallot, pulmonary atresia, tricuspid atresia [[K7 s. 781]]</td></tr>
<tr><td>Right-to-left shunt, increased pulmonary flow</td><td>Transposition of the great arteries, truncus arteriosus, single ventricle, double-outlet right ventricle, total anomalous pulmonary venous return, hypoplastic left heart [[K7 s. 781]]</td></tr>
</tbody></table>
<ul><li><b>Cyanosis.</b> This is the result of an abnormal intracardiac communication that lets unoxygenated blood reach the systemic arterial circulation, that is, a right-to-left shunt. [[K7 s. 779]]</li>
<li><b>Congestive heart failure.</b> This is prominent in defects that obstruct left ventricular outflow or markedly increase pulmonary flow; the latter is usually a left-to-right shunt that returns oxygenated blood to the right heart. [[K7 s. 779]]</li>
<li><b>Asymptomatic anomaly.</b> Some patients present only with an incidental finding. [[K7 s. 779]]</li></ul>
<p>Right-to-left shunts generally decrease pulmonary flow, but some complex lesions increase flow despite a right-to-left shunt. [[K7 s. 779–780]] Many patients have more than one lesion: in transposition, total anomalous venous return and pulmonary atresia, survival before correction depends on a second shunt such as a PDA, PFO or VSD. [[K7 s. 780]] Preoperative echocardiography is very valuable in showing the anatomy, the associated lesions and complications, their physiological significance and the effect of previous interventions. [[K7 s. 781]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-hipoksemi"><h2>Chronic hypoxaemia: erythrocytosis, coagulation and the kidney</h2>
<p class="intro">In a cyanotic patient, chronic hypoxaemia increases renal secretion of erythropoietin; the increased red cell mass restores tissue oxygen to normal, but blood viscosity can rise enough to impair oxygen delivery. [[K7 s. 780]]</p>
${kl03gSekil('eritrositoz','Erythrocytosis according to haematocrit and symptoms','Change the haematocrit and symptoms: the figure shows whether erythrocytosis is compensated or decompensated and whether phlebotomy is recommended. [[K7 s. 780]]','The 65% threshold is from the book; the viscosity curve is schematic.')}
<div class="grid2"><div class="card"><h3>Compensated erythrocytosis</h3><p>Tissue oxygenation returns to normal, the haematocrit is stable (usually below 65%) and there are no symptoms of hyperviscosity. [[K7 s. 780]]</p></div>
<div class="card"><h3>Decompensated erythrocytosis</h3><p>Equilibrium cannot be achieved; there are symptoms of hyperviscosity and a risk of thrombotic complications, especially stroke. [[K7 s. 780]]</p></div></div>
<ul><li><b>Stroke.</b> Dehydration worsens the risk; the greatest risk is seen in children younger than 4 years. [[K7 s. 780]] Take this into account in the fasting and fluid plan.</li>
<li><b>Phlebotomy.</b> It is generally not recommended if there are no symptoms of hyperviscosity and the haematocrit is below 65%. [[K7 s. 780]]</li>
<li><b>Coagulation.</b> The platelet count tends to be low–normal; many patients have defects in the coagulation cascade. [[K7 s. 781]]</li>
<li><b>Hyperuricaemia.</b> It results from increased urate reabsorption secondary to renal hypoperfusion and can progressively impair renal function. [[K7 s. 781]]</li></ul>
<p>When reading the figure, distinguish the two ends: an increase in red cells improves oxygen transport, but an excessive increase impairs oxygen delivery again through viscosity. [[K7 s. 780]] The haematocrit alone cannot guide this decision; the presence of symptoms and whether the haematocrit remains stable are assessed together. [[K7 s. 780]] In a cyanotic patient, coagulation defects and a tendency to thrombosis can coexist, so in the preoperative assessment the risks of bleeding and thrombosis are considered together. [[K7 s. 780–781]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-risk"><h2>Four patient groups and perioperative risk</h2>
<p class="intro">The plan is determined first by the patient’s surgical history: patients who have undergone complete repair can often receive routine perioperative care, whereas management in the other groups requires an understanding of the defect’s pathophysiology. [[K7 s. 781]]</p>
${kl03gSekil('risk','Sites of the six problems in survivors','Select a problem: its site in the heart is highlighted with a number and its mechanism is animated; if it has a counterpart in the risk table it is marked with a badge. [[K7 s. 781–782]]','Schematic; the sites shown for arrhythmia and endocarditis are examples. The risk table is taken from the 2008 ACC/AHA guideline. [[K7 s. 782]]')}
<ol><li>Those who have had corrective cardiac surgery and need no further cardiac surgery: apart from prophylactic antibiotics, management may be the same as for a normal patient. [[K7 s. 781]] <a href="#/dersler/klinik/03f">Endocarditis prophylaxis →</a></li>
<li>Those who have had only palliative surgery. [[K7 s. 781]]</li>
<li>Those who have never had cardiac surgery. [[K7 s. 781]]</li>
<li>Those who cannot be operated on and may await a heart transplant. [[K7 s. 781]]</li></ol>
<p><b>Common problems in survivors of surgery:</b> arrhythmias, hypoxaemia, pulmonary hypertension, residual shunts, paradoxical embolism and bacterial endocarditis. [[K7 s. 781–782]]</p>
<table class="tbl"><thead><tr><th>Risk of non-cardiac surgery</th><th>Conditions</th></tr></thead><tbody>
<tr><td>High</td><td>Primary or secondary pulmonary hypertension; cyanotic disease; NYHA class III–IV; severe systemic ventricular dysfunction (ejection fraction below 35%); severe left heart obstructive lesions [[K7 s. 782]]</td></tr>
<tr><td>Intermediate</td><td>Prosthetic valve or conduit; intracardiac shunt; moderate left heart obstruction; moderate systemic ventricular dysfunction [[K7 s. 782]]</td></tr></tbody></table>
<p>For anaesthesia, defects are divided into obstructive lesions, predominantly left-to-right shunts and predominantly right-to-left shunts. [[K7 s. 782]] Shunts may also be bidirectional and may change direction under certain conditions. [[K7 s. 782]]</p>
<p>The problem list is also a preoperative checklist: rhythm, oxygen saturation, pulmonary pressure, residual shunt and the need for endocarditis prophylaxis are each checked in turn. [[K7 s. 782]] If a residual shunt is present, the risk of paradoxical embolism directly affects preparation of the intravenous access and fluids. [[K7 s. 782]] [[K7 s. 784]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-ps"><h2>Obstructive lesion: pulmonary stenosis</h2>
<p class="intro">Pulmonary valve stenosis obstructs right ventricular outflow and leads to concentric right ventricular hypertrophy. [[K7 s. 783]]</p>
${kl03gSekil('ps','Anatomy and anaesthetic goals in pulmonary stenosis','The anatomy view shows the doming valve, hypertrophic right ventricle, poststenotic dilatation and the right ventricle–pulmonary artery pressure gradient; the goals view shows heart rate, preload and PVR indicators. [[K7 s. 783]]','Schematic; the pressure bars are relative, only the 60–80 mm Hg threshold is from the book.')}
<ul><li><b>Course.</b> Severe obstruction presents in the neonatal period; milder degrees may go unnoticed until adulthood. [[K7 s. 783]]</li>
<li><b>Valve.</b> It is usually deformed, bicuspid or tricuspid; the leaflets are partly fused and show systolic doming on echocardiography. [[K7 s. 783]] There is often poststenotic dilatation of the pulmonary artery. [[K7 s. 783]]</li>
<li><b>Symptoms.</b> The picture is one of right heart failure: because of limited pulmonary flow and increased tissue oxygen extraction, exertional fatigue, dyspnoea and peripheral cyanosis develop. [[K7 s. 783]]</li>
<li><b>Severe stenosis.</b> The valve gradient exceeds 60–80 mm Hg depending on age; if a PFO or ASD is present, a right-to-left shunt can also occur. [[K7 s. 783]]</li>
<li><b>Treatment.</b> In most symptomatic patients the first choice is percutaneous balloon valvuloplasty. [[K7 s. 783]]</li></ul>
<p>Cardiac output is highly dependent on a high heart rate, but excessive tachycardia impairs ventricular filling. [[K7 s. 783]] The heart rate is therefore kept normal or slightly high, preload is increased, and factors that raise PVR, such as hypoxaemia and hypercarbia, are avoided. [[K7 s. 783]] Of the left outflow obstructions, aortic stenosis is covered in the valve lesson. <a href="#/dersler/klinik/03f">Aortic stenosis →</a></p></section>

<section class="wrap blk ders-sec" id="kl03g-basit"><h2>Simple shunts: Qp/Qs and the SVR–PVR balance</h2>
<p class="intro">A simple shunt is an isolated abnormal communication between the right and left heart; because left-sided pressure is normally higher, blood flows from left to right and the flow through the right heart and lungs increases. [[K7 s. 783]]</p>
${kl03gSekil('denge','Defect size and SVR/PVR ratio','When the defect is small, flow depends only on the opening and the balance scale is inactive; with a large defect, as the SVR/PVR ratio is shifted the direction of the arrow across the VSD, the pulmonary flow and Qp/Qs change. [[K7 s. 783–784]]','Qp/Qs values are schematic; the book defines only the direction relative to 1.')}
<p>Depending on the size and site of the communication, the right ventricle is also exposed to left-sided pressures and both pressure and volume loads occur. [[K7 s. 783]] Because right ventricular afterload is normally about 5% of that of the left ventricle, even a small left-to-right pressure difference greatly increases pulmonary flow. [[K7 s. 783]]</p>
<table class="tbl"><thead><tr><th>Qp/Qs</th><th>Meaning</th></tr></thead><tbody>
<tr><td>&gt; 1</td><td>Generally a left-to-right shunt [[K7 s. 783]]</td></tr><tr><td>&lt; 1</td><td>Right-to-left shunt [[K7 s. 783]]</td></tr>
<tr><td>= 1</td><td>No shunt, or equal shunt flow in both directions [[K7 s. 783–784]]</td></tr></tbody></table>
<ul><li><b>Restrictive shunt.</b> If the communication is small, flow depends mainly on the size of the opening. [[K7 s. 784]]</li>
<li><b>Nonrestrictive shunt.</b> If the communication is large, the balance between PVR and SVR determines flow: a rise in SVR relative to PVR favours a left-to-right shunt, and a rise in PVR relative to SVR favours a right-to-left shunt. [[K7 s. 784]]</li>
<li><b>Common chamber.</b> A single atrium, a single ventricle and truncus arteriosus are the most extreme nonrestrictive shunts; flow is bidirectional and depends entirely on the relative changes in ventricular afterload. [[K7 s. 784]]</li></ul>
<p>In the figure, first make the defect smaller: the direction and size of the arrow become independent of the SVR/PVR ratio, because the opening limits flow. [[K7 s. 784]] When you enlarge the defect and raise SVR, the left-to-right arrow thickens and Qp/Qs rises above 1; when you raise PVR, the arrow thins, finally reverses, and the ratio falls below 1. [[K7 s. 783–784]] In anaesthesia, any intervention that changes SVR and PVR therefore also changes the shunt. [[K7 s. 784]]</p>
<p class="note"><b>Safety.</b> Whatever the direction of flow, if a shunt is present, air bubbles and particles must be meticulously removed from intravenous fluids; otherwise paradoxical embolism to the cerebral or coronary circulation may occur. [[K7 s. 784]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-eisenmenger"><h2>Consequences of increased pulmonary flow and Eisenmenger</h2>
<p class="intro">A large left-to-right shunt initially causes pulmonary congestion and, over the years, may reverse shunt flow by irreversibly raising PVR. [[K7 s. 784]]</p>
${kl03gSekil('eisenmenger','Reversal of the shunt over the years','Advance the steps: increased flow through the VSD causes pulmonary congestion and bronchial compression, the arteriolar wall thickens and PVR rises, and when right pressure exceeds left pressure the arrow reverses. [[K7 s. 784]]','The time axis and pressure bars are schematic; the book says “a few years”.')}
<ul><li><b>Lung water.</b> Pulmonary vascular congestion and increased extravascular lung water impair gas exchange, reduce compliance and increase the work of breathing. [[K7 s. 784]]</li>
<li><b>Bronchial compression.</b> The enlarged left atrium compresses the left main bronchus, and the distended pulmonary vessels compress the smaller bronchi. [[K7 s. 784]]</li>
<li><b>Eisenmenger syndrome.</b> Chronically increased flow irreversibly raises PVR, the right ventricle hypertrophies and right-sided pressures progressively increase. [[K7 s. 784]] In advanced disease, right heart pressure exceeds left heart pressure and the shunt reverses to right-to-left. [[K7 s. 784]]</li></ul>
<p>The book emphasises this transformation separately for several lesions: a large VSD is therefore closed before Eisenmenger develops, and in AV septal defect and untreated truncus, cyanosis and Eisenmenger physiology appear as pulmonary hypertension increases. [[K7 s. 785–786]] [[K7 s. 789]] Pulmonary hypertension is a high-risk criterion in non-cardiac surgery. [[K7 s. 782]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-asd"><h2>Atrial septal defects</h2>
<p class="intro">Ostium secundum ASD is the commonest type and is usually an isolated lesion in the region of the fossa ovalis. [[K7 s. 784]]</p>
${kl03gSekil('asd','Choose the ASD type','Septal surface in the opened right atrium: the chosen defect site is highlighted and left-to-right flow is animated; the side panel draws the associated anomaly. [[K7 s. 784–785]]','View from the right atrium, schematic.')}
<ul><li><b>Secundum.</b> It is sometimes accompanied by partial anomalous pulmonary venous return, most often of the right upper pulmonary vein; there may be a single opening or several (fenestrated). [[K7 s. 784]]</li>
<li><b>Sinus venosus.</b> It is less common and is usually associated with other anomalies; it lies in the upper part of the septum near the superior vena cava, and one or more right pulmonary veins often drain into the superior vena cava. [[K7 s. 784–785]]</li>
<li><b>Primum.</b> It lies in the lower part of the septum, above the mitral and tricuspid valves; most patients have a cleft in the anterior mitral leaflet and some have an abnormal tricuspid septal leaflet. [[K7 s. 785]] The shunt is often large and significant mitral regurgitation may develop. [[K7 s. 785]]</li></ul>
<p>Most children with ASD have few symptoms and some have recurrent chest infections; congestive heart failure and pulmonary hypertension are more common in adults. [[K7 s. 785]] If there is no heart failure, the response to inhalational and intravenous agents is not markedly altered. [[K7 s. 785]] A large increase in SVR is avoided, because it can increase the left-to-right shunt. [[K7 s. 785]]</p>
<p>The clinical difference between the three sites in the figure is the associated anomaly: in secundum, think of pulmonary vein return to the right atrium; in sinus venosus, of the right pulmonary veins draining into the superior vena cava; in primum, of AV valve regurgitation. [[K7 s. 784–785]] In the echocardiography report, therefore, look not only at the type of defect but also at the state of the veins and valves. [[K7 s. 781]] [[K7 s. 785]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-vsd"><h2>Ventricular septal defects</h2>
<p class="intro">VSD is a common defect and makes up as much as 25–35% of congenital heart disease. [[K7 s. 785]]</p>
${kl03gSekil('vsd','Choose the VSD site and size','Septal surface in the right ventricle with the free wall lifted: the chosen defect site is highlighted and the left-to-right jet varies with size; the panel shows the decision to observe or operate. [[K7 s. 785–786]]','View from the right ventricle, schematic.')}
${kl03gSekil('vsd_res','VSD sites seen from the right ventricle','Four VSD sites relative to the tricuspid valve and the crista. [[K7 s. 785]]','')}
<ul><li><b>Membranous (infracristal).</b> This is the commonest type; it lies posteriorly, in front of the septal leaflet of the tricuspid valve. [[K7 s. 785]]</li>
<li><b>Muscular.</b> This is the second most common; in the middle or apical part of the septum there may be a single opening or several, like Swiss cheese. [[K7 s. 785]]</li>
<li><b>Subpulmonary (supracristal).</b> Because the right coronary cusp can prolapse into the defect, aortic regurgitation often accompanies it. [[K7 s. 785]]</li>
<li><b>Inlet.</b> In development and location it is generally similar to AV septal defects. [[K7 s. 785]]</li></ul>
<p>Functional impairment is determined by the size of the defect, the PVR and associated anomalies. [[K7 s. 785]] Small VSDs, especially muscular ones, may close in childhood; in restrictive defects the shunt is small. [[K7 s. 785]] A small VSD is managed medically and followed with an ECG for right ventricular hypertrophy and with echocardiography. [[K7 s. 785]] A large VSD is closed surgically before pulmonary vascular disease and Eisenmenger physiology develop. [[K7 s. 785–786]]</p>
<p>If there is no heart failure, anaesthetic responses are not markedly altered, and an increase in SVR increases the left-to-right shunt. [[K7 s. 786]] If there is a right-to-left shunt, a sudden rise in PVR or a sudden fall in SVR is poorly tolerated. [[K7 s. 786]]</p>
<p>When you select the supracristal site in the figure, you see that it lies just below the aortic valve; prolapse of the right coronary cusp into this opening explains the aortic regurgitation. [[K7 s. 785]] The inlet defect lies next to the AV valves and shares the same developmental origin as the AV septal defect in the next section. [[K7 s. 785–786]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-diger"><h2>AV septal defect, PDA and partial anomalous venous return</h2>
<p class="intro">All three lesions produce a predominantly left-to-right shunt; they differ in the site of the communication and in their course. [[K7 s. 786]]</p>
${kl03gSekil('diger','Choose the lesion','The communication site of the chosen lesion is highlighted in the heart section and the shunt flow is animated. [[K7 s. 786]]','Schematic.')}
<table class="tbl"><thead><tr><th>Lesion</th><th>Anatomy</th><th>Course and anaesthesia</th></tr></thead><tbody>
<tr><td>AV septal (endocardial cushion, AV canal) defect</td><td>Contiguous atrial and ventricular septal defects, often with markedly abnormal AV valves; common in Down syndrome [[K7 s. 786]]</td><td>Large shunt at two levels; mitral and tricuspid regurgitation increase the ventricular volume load; the shunt is first left-to-right, and as pulmonary hypertension increases Eisenmenger develops with marked cyanosis [[K7 s. 786]]</td></tr>
<tr><td>Patent ductus arteriosus</td><td>Persistence of the connection between the main pulmonary artery and the aorta; restrictive or nonrestrictive shunt [[K7 s. 786]]</td><td>A common cause of cardiopulmonary deterioration in premature infants; sometimes presents at an older age and can be corrected thoracoscopically; the goals are as for ASD and VSD [[K7 s. 786]]</td></tr>
<tr><td>Partial anomalous venous return</td><td>One or more pulmonary veins, usually from the right lung, drain into the right atrium, the superior or inferior vena cava, or the coronary sinus [[K7 s. 786]]</td><td>Variable left-to-right shunt; the course and prognosis are generally excellent, similar to secundum ASD [[K7 s. 786]]</td></tr></tbody></table>
<p class="note"><b>Emergency.</b> Obstructed total anomalous pulmonary venous return is corrected by emergency surgery immediately after birth. [[K7 s. 786]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-karmasik"><h2>Complex shunts: obstruction fixes the shunt</h2>
<p class="intro">The lesions in this group (some are called mixing lesions) often produce both ventricular outflow obstruction and a shunt; the obstruction directs flow toward the unobstructed side. [[K7 s. 787]]</p>
${kl03gSekil('karmasik','Increase the degree of obstruction','The heart cross-section on the left shows deoxygenated blood flowing through the VSD into the aorta; the curve on the right shows how the shunt changes with the SVR/PVR ratio: as obstruction increases the fixed part (yellow area) grows and the curve flattens; in atresia the shunt is completely fixed and a PDA is needed. [[K7 s. 787]]','Schematic; the curve has no numerical values.')}
<ul><li><b>Mild obstruction.</b> The SVR/PVR ratio affects the amount of shunt. [[K7 s. 787]]</li>
<li><b>Increasing obstruction.</b> It progressively fixes the direction and size of the shunt. [[K7 s. 787]]</li>
<li><b>Atresia.</b> Atresia of any valve is the most extreme form of obstruction; the shunt occurs proximal to the atretic valve and is entirely fixed. [[K7 s. 787]] Survival depends on a distal shunt in which blood flows in the opposite direction (usually a PDA, PFO, ASD or VSD). [[K7 s. 787]]</li></ul>
<p>These defects are also divided into those that increase and those that decrease pulmonary flow; the list is in the classification table. [[K7 s. 787]] That the shunt in Fallot has both a fixed and a variable part, and that survival in tricuspid atresia and hypoplastic left heart depends on the foramen ovale or the ductus, are examples of this principle. [[K7 s. 787–788]] [[K7 s. 790]]</p>
<table class="tbl"><caption>Lesions for which the book gives an anaesthetic goal</caption><thead><tr><th>Lesion</th><th>Goal</th></tr></thead><tbody>
<tr><td>Pulmonary stenosis</td><td>Heart rate normal or slightly high, preload increased, no rise in PVR (hypoxaemia, hypercarbia) [[K7 s. 783]]</td></tr>
<tr><td>ASD, VSD, PDA</td><td>If there is no heart failure the response to agents is unchanged; a large increase in SVR is avoided [[K7 s. 785–786]]</td></tr>
<tr><td>VSD with right-to-left shunt</td><td>A sudden rise in PVR and a sudden fall in SVR are avoided [[K7 s. 786]]</td></tr>
<tr><td>Tetralogy of Fallot</td><td>Volume and SVR maintained, a rise in PVR avoided [[K7 s. 788]]</td></tr>
<tr><td>Fontan or Glenn</td><td>High systemic venous pressure, low PVR, low left atrial pressure [[K7 s. 788]]</td></tr></tbody></table></section>

<section class="wrap blk ders-sec" id="kl03g-fallot"><h2>Tetralogy of Fallot</h2>
<p class="intro">The classic picture is a VSD with right ventricular outflow obstruction, right ventricular hypertrophy and an overriding aorta. [[K7 s. 787]]</p>
${kl03gSekil('fallot','From anatomy to spell treatment in Fallot','The steps animate the anatomy in a heart section with an overriding aorta, the fixed and variable shunt, the dynamic infundibular narrowing, the two surgical routes, the anaesthetic goals and the treatment of a hypercyanotic spell. [[K7 s. 787–788]]','Schematic heart; the drug dose is from the book.')}
${kl03gSekil('fallot_res','Four anatomical components of tetralogy of Fallot','Narrowed infundibulum, VSD, overriding aorta and hypertrophic right ventricle. [[K7 s. 787]]','')}
<ul><li><b>Obstruction.</b> In most patients it is infundibular stenosis due to hypertrophy of the subpulmonary muscle (crista ventricularis); in at least 20–25% there is also pulmonary stenosis, and in a small proportion supravalvular obstruction. [[K7 s. 787]] The pulmonary valve is often bicuspid and less often atretic. [[K7 s. 787]]</li>
<li><b>Dynamic component.</b> Infundibular obstruction can increase with sympathetic tone and is probably responsible for hypercyanotic spells in very young patients. [[K7 s. 787]]</li>
<li><b>Shunt.</b> Both unoxygenated right ventricular blood and oxygenated left ventricular blood are ejected into the aorta. [[K7 s. 787]] The fixed part is determined by the severity of the obstruction, and the variable part by SVR and PVR. [[K7 s. 787]]</li></ul>
<p>Surgery is either a palliative systemic–pulmonary shunt or total correction. [[K7 s. 787]] For palliation, to increase pulmonary flow the modified Blalock–Thomas–Taussig (BTT) shunt is most often used: a synthetic graft connects a subclavian artery to the ipsilateral pulmonary artery. [[K7 s. 787–788]] In total correction the VSD is closed, the obstructing infundibular muscle is resected and, if necessary, pulmonary valvotomy or valvuloplasty is performed. [[K7 s. 788]]</p>
<div class="grid2"><div class="card"><h3>Anaesthetic goals</h3><ul><li>Maintain intravascular volume and SVR. [[K7 s. 788]]</li><li>Avoid factors that raise PVR, such as acidosis or excessive airway pressure. [[K7 s. 788]]</li><li>Avoid muscle relaxants that release histamine. [[K7 s. 788]]</li></ul></div>
<div class="card"><h3>Induction</h3><ul><li>Ketamine (intramuscular or intravenous) is often used because it maintains or increases SVR and does not worsen the shunt. [[K7 s. 788]]</li><li>Patients with a milder shunt generally tolerate inhalational induction. [[K7 s. 788]]</li><li>A right-to-left shunt slows the uptake of inhalational agents and can speed the onset of intravenous agents; oxygenation often improves after induction. [[K7 s. 788]]</li></ul></div></div>
<p>The rationale is the balance seen in simple shunts: a rise in SVR relative to PVR pushes flow from left to right, so ketamine, which maintains SVR, does not worsen the shunt; if PVR rises with acidosis or high airway pressure, more unoxygenated blood escapes into the aorta. [[K7 s. 784]] [[K7 s. 788]]</p>
<p class="note"><b>Hypercyanotic spell.</b> It is treated with intravenous fluid and phenylephrine (5 mcg/kg); β-blockers such as propranolol may also be effective in relieving infundibular spasm. [[K7 s. 788]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-fontan"><h2>Tricuspid atresia and the Fontan circulation</h2>
<p class="intro">In tricuspid atresia, blood can leave the right atrium only through a PFO or ASD; to reach the lungs from the left ventricle, a PDA or VSD is also needed. [[K7 s. 788]]</p>
${kl03gSekil('fontan','Treatment steps from birth to Fontan','As the steps advance, the source of pulmonary flow moves from the ductus to a shunt and then directly to the systemic veins; the final step shows the pressure gradient that drives passive flow. [[K7 s. 788]]','Schematic; the pressure columns are relative, and the ages of the stages are not given in the book.')}
${kl03gSekil('fontan_res','Modified extracardiac Fontan connections','Blood from the SVC and IVC flows directly to the pulmonary arteries without being pumped by the right ventricle. [[K7 s. 788]]','')}
<ol><li><b>Birth.</b> Cyanosis is usually evident at birth and its severity depends on the pulmonary flow provided. [[K7 s. 788]] Early survival depends on a prostaglandin E1 infusion that keeps the ductus open; percutaneous balloon atrial septostomy may be added. [[K7 s. 788]]</li>
<li><b>Severe cyanosis.</b> A modified BTT shunt is needed early. [[K7 s. 788]]</li>
<li><b>Glenn.</b> In some centres, before or instead of the Fontan, a bidirectional Glenn shunt is made from the superior vena cava to the main pulmonary artery. [[K7 s. 788]]</li>
<li><b>Fontan.</b> The preferred surgery is the modified Fontan: systemic venous return is directed to the pulmonary circulation. [[K7 s. 788]]</li></ol>
<p>In both procedures, systemic venous blood flows through the lungs to the left atrium without the help of the right ventricle. [[K7 s. 788]] Success depends on a high systemic venous pressure, a low PVR and a low left atrial pressure. [[K7 s. 788]] In a failed Fontan, heart transplantation may be needed. [[K7 s. 788]]</p>
<p>Because there is no ventricle to drive flow, blood passes through the lungs only by the pressure difference between the systemic veins and the left atrium; any factor that raises PVR or raises left atrial pressure narrows this difference. [[K7 s. 788]] Hypoxaemia, hypercarbia and acidosis are factors that raise PVR. [[K7 s. 783]] [[K7 s. 788]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-tga"><h2>Transposition of the great arteries and truncus arteriosus</h2>
<p class="intro">In transposition, venous return reaches the usual atria, but the aorta arises from the right ventricle and the pulmonary artery from the left ventricle: unoxygenated blood returns to the systemic circulation and oxygenated blood to the lungs. [[K7 s. 789]]</p>
${kl03gSekil('tga','Choose the circulation and repair','Each option uses two colours to trace the paths of oxygenated and deoxygenated blood; the repair views show how the connections change, and the truncus view shows how PVR changes over time. [[K7 s. 789]]','Schematic; the PVR curve is not numerical.')}
<ul><li><b>Mixing.</b> Survival is possible only through mixing across the foramen ovale and PDA; a VSD increases mixing and reduces hypoxaemia. [[K7 s. 789]] A prostaglandin E1 infusion is generally needed. [[K7 s. 789]]</li>
<li><b>Arterial switch.</b> The aorta is divided and connected to the left ventricle, and the pulmonary artery is divided and connected to the right ventricle; the coronary arteries are re-implanted into the old pulmonary artery root, and a VSD, if present, is closed. [[K7 s. 789]]</li>
<li><b>Atrial switch (Senning).</b> If an arterial switch is not possible, this less common operation is performed: an intra-atrial baffle is created from atrial wall tissue, and pulmonary venous blood passes through an ASD to the right ventricle and is ejected into the systemic circulation. [[K7 s. 789]]</li>
<li><b>TGA + VSD + pulmonary stenosis.</b> It mimics Fallot, but the obstruction is in left ventricular outflow. [[K7 s. 789]] In the Rastelli procedure the VSD is closed with a patch so that left ventricular outflow is directed to the aorta, the proximal pulmonary artery is ligated and the right ventricle is connected to the pulmonary artery with a valved conduit. [[K7 s. 789]]</li></ul>
<p>Because the two circulations run in parallel, if the mixing point closes, oxygenated blood cannot reach the systemic circulation; prostaglandin E1 is therefore given to keep the ductus open. [[K7 s. 788–789]] The arterial switch is an anatomical correction, whereas Senning redirects blood at the atrial level and leaves the right ventricle as the systemic ventricle. [[K7 s. 789]]</p>
<p><b>Truncus arteriosus.</b> A single arterial trunk supplies both the pulmonary and systemic circulations; because the trunk always overrides a VSD, both ventricles eject into it. [[K7 s. 789]] As PVR falls after birth, pulmonary flow increases greatly and heart failure develops; if untreated, PVR rises, cyanosis reappears and Eisenmenger physiology develops. [[K7 s. 789]] In the correction, the VSD is closed, the pulmonary artery is separated from the trunk and the right ventricle is connected to the pulmonary artery with a conduit (Rastelli repair). [[K7 s. 789]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-hlhs"><h2>Hypoplastic left heart syndrome</h2>
<p class="intro">In this syndrome the aortic valve is atretic and the left ventricle is markedly underdeveloped; the right ventricle is the main pump of both the systemic and the pulmonary circulation. [[K7 s. 790]]</p>
${kl03gSekil('hlhs','Anatomy, Norwood and hybrid approach','The options compare the native anatomy, the Norwood repair and hybrid palliation; the source of flow to the aorta is animated in each view. [[K7 s. 790]]','Schematic.')}
<p>The right ventricle ejects normally into the pulmonary artery; all or nearly all of the flow into the aorta usually comes through the PDA. [[K7 s. 790]] The surgical options are the Norwood repair and hybrid palliation. [[K7 s. 790]]</p>
<div class="grid2"><div class="card"><h3>Norwood</h3><p>A new aorta is created from the hypoplastic aorta and the main pulmonary artery, pulmonary flow is provided by a BTT shunt, and the right ventricle becomes the systemic pump. [[K7 s. 790]]</p></div>
<div class="card"><h3>Hybrid</h3><p>Bands are placed on the pulmonary arteries to reduce pulmonary flow, and a stent is placed in the PDA to provide systemic flow. [[K7 s. 790]]</p></div></div>
<p>With both approaches, the right ventricle remains the systemic pump. [[K7 s. 790]] In the Norwood, systemic flow is provided by the new aorta and pulmonary flow by the shunt; in the hybrid, systemic flow remains dependent on the stented ductus, while excessive pulmonary flow is limited by the bands. [[K7 s. 790]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03g-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03g-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03g-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03g-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A small child with tetralogy of Fallot who has had only palliative surgery presents for emergency non-cardiac surgery. [[K7 s. 781]] After induction the saturation falls rapidly. [[K7 s. 787–788]] How would you explain the fall in oxygen saturation, how would you plan induction and how would you treat the spell?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I classify the patient in the palliative surgery group and regard cyanotic disease as high risk; I review the original anatomy, the repair and the echocardiographic findings. [[K7 s. 779]] [[K7 s. 781–782]]</li>
<li>I assess the haematocrit, symptoms of hyperviscosity, platelets and coagulation, and I prevent dehydration. [[K7 s. 780–781]] I meticulously remove air and particles from the lines. [[K7 s. 784]]</li>
<li>I explain that the fixed part of the shunt is determined by the obstruction and the variable part by SVR and PVR; my aim is to maintain volume and SVR and to avoid acidosis and excessive airway pressure. [[K7 s. 787–788]]</li>
<li>For induction I choose intramuscular or intravenous ketamine and avoid histamine-releasing relaxants; I know that inhalational agent uptake will be slowed and that intravenous agents may act quickly. [[K7 s. 788]]</li>
<li>In a hypercyanotic spell I give intravenous fluid and phenylephrine 5 mcg/kg; for infundibular spasm I consider a β-blocker such as propranolol. [[K7 s. 788]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw the anatomy of Fallot and show the fixed and variable parts of the right-to-left shunt; then explain how the SVR/PVR ratio changes the direction of flow in a nonrestrictive shunt. [[K7 s. 784]] [[K7 s. 787]]</div>
<h3>Additional questions</h3><ul><li>What does the Qp/Qs ratio show, and what does it mean if it equals 1?</li><li>How does Eisenmenger syndrome develop?</li><li>Which three conditions do you maintain in a patient with a Fontan circulation?</li><li>What sustains the neonate’s life in transposition, and what does an arterial switch involve?</li><li>How do the Norwood and hybrid approaches differ in hypoplastic left heart?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03g-ozet"><h2>Summary</h2><ul class="ozet">
<li>The incidence is about 1% of live births; cyanosis suggests a right-to-left shunt, and heart failure suggests left outflow obstruction or a large left-to-right shunt. [[K7 s. 779]]</li>
<li>In compensated erythrocytosis the haematocrit is usually below 65%; if there are no symptoms and the haematocrit is below 65%, phlebotomy is generally not recommended; dehydration increases the risk of stroke. [[K7 s. 780]]</li>
<li>Pulmonary hypertension, cyanosis, NYHA III–IV, EF below 35% and severe left-sided cardiac obstruction indicate high perioperative risk. [[K7 s. 782]]</li>
<li>In a nonrestrictive shunt, a rise in SVR increases left-to-right flow and a rise in PVR increases right-to-left flow; air embolism is prevented in every shunt. [[K7 s. 784]]</li>
<li>In Fallot, SVR and volume are maintained and ketamine is often chosen; in a spell, fluid and phenylephrine 5 mcg/kg are given. [[K7 s. 788]]</li>
<li>The Fontan circulation requires a high systemic venous pressure, a low PVR and a low left atrial pressure. [[K7 s. 788]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03g"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/03f">← Aortic and tricuspid valve disease, endocarditis prophylaxis and anticoagulation</a><a href="#/dersler/klinik/03h">Next: Anaesthesia for the heart transplant patient and perioperative assessment of syncope →</a></nav></section>`
};
