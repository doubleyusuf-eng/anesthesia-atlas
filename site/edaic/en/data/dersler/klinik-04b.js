VERI.sorular = VERI.sorular || {};
VERI.sorular['kl04b-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Preparation and invasive monitoring in cardiac surgery', kaynak: '[[K7 s. 823–825]]',
  onermeler: [
    {t:'Long-acting lorazepam is preferred as premedication because it facilitates rapid recovery.', d:false, n:'Long-acting premedication agents such as lorazepam are avoided so that the patient can follow the fast-track pathway. [[K7 s. 823]]'},
    {t:'After the sternal retractor is opened, the radial artery pressure may read falsely low.', d:true, n:'The subclavian artery can be compressed between the clavicle and the first rib. [[K7 s. 824]]'},
    {t:'Placing a pulmonary artery catheter in the awake patient has been shown to be superior to placing it under anaesthesia.', d:false, n:'Studies have not shown a benefit of placing a central venous or pulmonary artery catheter in the awake patient. [[K7 s. 823]]'},
    {t:'During cardiopulmonary bypass the pulmonary artery catheter is routinely withdrawn 2–3 cm.', d:true, n:'During bypass the catheter migrates distally and may wedge without balloon inflation, and inflating the balloon can rupture the artery. [[K7 s. 825]]'},
    {t:'The catheter advances most easily into the superior vena cava when inserted via the left internal jugular vein.', d:false, n:'The right internal jugular vein offers a straight path to the right atrium; a catheter advances less easily from the left internal and external jugular routes. [[K7 s. 825]]'}
  ]
};
VERI.sorular['kl04b-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Intraoperative transoesophageal echocardiography', kaynak: '[[K7 s. 827–836]]',
  onermeler: [
    {t:'In colour flow imaging, flow towards the probe is usually shown in red.', d:true, n:'Colours are usually set so that flow towards the probe is red and flow in the opposite direction is blue. [[K7 s. 831]]'},
    {t:'Doppler flow across the aortic valve should be measured from the mid-oesophageal four-chamber view.', d:false, n:'Doppler flow across the aortic valve is measured looking upward from the deep transgastric view. [[K7 s. 831]]'},
    {t:'Regional wall motion abnormality due to myocardial ischaemia may be seen before ECG changes.', d:true, n:'The book states that these abnormalities often appear before ECG changes. [[K7 s. 835]]'},
    {t:'Dyskinesis means that a wall segment does not move at all.', d:false, n:'Absence of motion is akinesis; dyskinesis is paradoxical wall motion. [[K7 s. 835]]'},
    {t:'The short-axis view at the mid-papillary level includes the supply territories of the three main coronary arteries.', d:true, n:'The book states that the short-axis view at the mid-papillary muscle level includes the territories of the three main coronary arteries. [[K7 s. 836]]'}
  ]
};
VERI.sorular['kl04b-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Temperature, laboratory and brain monitoring', kaynak: '[[K7 s. 826–840]]',
  onermeler: [
    {t:'During cooling and warming, oesophageal temperature reflects mean body temperature.', d:false, n:'During this period, bladder and rectal temperatures reflect mean body temperature, while oesophageal temperature reflects core temperature. [[K7 s. 826]]'},
    {t:'Nasopharyngeal and tympanic probes may give the value closest to brain temperature.', d:true, n:'According to the book, measurements at these two sites give the closest estimate of brain temperature. [[K7 s. 826]]'},
    {t:'Most strokes associated with cardiopulmonary bypass are heralded by EEG changes.', d:false, n:'The EEG does not change before most strokes and permanent neurobehavioural deficits. [[K7 s. 839]]'},
    {t:'An increased number of emboli detected by TCD is associated with the risk of postoperative neurobehavioural dysfunction.', d:true, n:'TCD and carotid Doppler detect cerebral emboli, and an increased number of emboli has been associated with this risk. [[K7 s. 840]]'},
    {t:'Anaemia can lower cerebral oxygen saturation.', d:true, n:'Low PaCO₂, anaemia, low arterial oxygen saturation and reduced cardiac output can lower the value by impairing oxygen delivery. [[K7 s. 840]]'}
  ]
};

const KL04B_NAV = [
  ['hazir','Assessment and preparation'], ['yol','Vascular access and arterial pressure'], ['pak','CVP and PA catheter'],
  ['isi','Urine, temperature and laboratory tests'], ['tee','TOE views'], ['kapak','Valves'],
  ['ventrikul','Ventricular function'], ['aort','Aorta and air'], ['beyin','Brain monitoring'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
function kl04bSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl04b_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/04b'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 4 · Lesson 04b', baslik: 'Preparation, monitoring and perioperative TOE in adult cardiac surgery',
  lede: 'What should be ready before the patient arrives in theatre for cardiac surgery? Why can radial arterial pressure be misleading, what happens to the PA catheter during bypass, and what does each TOE view show?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL04B_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl04b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl04b-hazir"><h2>Assessment, premedication and preparation</h2>
<p class="intro">Patients undergoing cardiac surgery have advanced heart disease by definition. Keep the plan simple and prepare for every eventuality. [[K7 s. 822–823]]</p>
${kl04bSekil('hazirlik', 'Four steps before entering the room', 'Follow what must be ready at each step from assessment to the first incision. [[K7 s. 822–823]]', 'The heart, equipment and sternum are drawn schematically.')}
<p>The principles of preoperative assessment and anaesthesia in common cardiovascular diseases are the same as in non-cardiac surgery. [[K7 s. 822]] <a href="#/dersler/klinik/03a">The cardiovascular patient in non-cardiac surgery →</a> The difference is that the aim of cardiac surgery is to correct cardiac function, and in most patients it achieves this. [[K7 s. 822]] Patients have usually been investigated in detail before surgery. [[K7 s. 822]]</p>
<div class="cols"><div class="card"><h4>Adequacy of cardiac function</h4><ul>
<li>Exercise capacity and left ventricular ejection fraction [[K7 s. 822]]</li>
<li>Site and severity of coronary stenoses, ventricular wall motion abnormalities [[K7 s. 822]]</li>
<li>End-diastolic pressures and cardiac output [[K7 s. 822]]</li>
<li>Valve function, valve areas and gradients [[K7 s. 822]]</li></ul></div>
<div class="card"><h4>Other organs</h4><p>Pulmonary, neurological and renal function are also assessed. [[K7 s. 822]] Preoperative impairment in these systems predisposes to many postoperative complications. [[K7 s. 822]]</p></div></div>
<h3>Premedication: past and present</h3>
<ul><li><b>In the past.</b> Because cardiac surgery is frightening, relatively heavy premedication was prescribed: oral diazepam 5–10 mg, alone or with intramuscular morphine 5–10 mg or hydromorphone 1–2 mg. [[K7 s. 823]]</li>
<li><b>Today.</b> Most patients receive no premedication until they reach the surgical unit, where most are given small doses of intravenous midazolam. [[K7 s. 823]]</li>
<li><b>Avoided.</b> Long-acting agents such as lorazepam are not given, so that the patient can follow the fast-track pathway. [[K7 s. 823]]</li></ul>
<p>The logic of the change is not to delay the enhanced postoperative recovery programme with prolonged sedation. [[K7 s. 823]]</p>
<h3>Preparation</h3>
<p>In an emergency there is no time to wait for an assistant to look for drugs and equipment. [[K7 s. 823]] Preparation, order and attention to detail allow unexpected problems to be solved more effectively. [[K7 s. 823]] The anaesthetic machine, monitors, infusion pumps and blood warmer are checked before the patient arrives, and anaesthetic and vasoactive drugs are kept at hand. [[K7 s. 823]] The authors require a vasoconstrictor and a vasodilator infusion to be ready before the procedure starts. [[K7 s. 823]]</p></section>

<section class="wrap blk ders-sec" id="kl04b-yol"><h2>Vascular access, ECG and arterial pressure</h2>
<p class="intro">Cardiac surgery can involve rapid, major blood loss and require multiple drug infusions. Every patient therefore needs large-bore venous access and an arterial cannula. [[K7 s. 823–824]]</p>
${kl04bSekil('yol', 'Choose a catheter site', 'Choose a site to see the course of the venous catheter and when a radial arterial pressure reading can be misleading. [[K7 s. 824–825]]', 'Schematic anterior view; the amplitude of the pressure traces is not from the book.')}
<p>In the figure, follow the route from the neck veins to the superior vena cava and right atrium, and in the arm the situations in which the radial artery can mislead. [[K7 s. 824–825]] The difference between the straight path on the right and the tortuous path on the left explains why the right internal jugular vein is preferred. [[K7 s. 825]]</p>
<h3>Venous access</h3>
<ul><li><b>Number and size.</b> At least two intravenous catheters of 16 G or larger are preferred, one of them in a large central vein: usually the internal or external jugular or subclavian vein. [[K7 s. 823]]</li>
<li><b>Timing.</b> The benefit of placing a central venous or pulmonary artery catheter in the awake patient rather than under anaesthesia has not been shown. [[K7 s. 823]]</li>
<li><b>Infusion route.</b> Drug infusions are given into the central catheter, if possible directly or through the injection port nearest the catheter, to reduce dead space. [[K7 s. 823]] Multilumen central catheters and multilumen introducer sheaths allow pressure to be measured at the same time as infusion. [[K7 s. 824]]</li>
<li><b>Right internal jugular vein.</b> Because it offers a straight path from the vein to the right atrium, it is preferred for intraoperative central cannulation. [[K7 s. 825]] Catheters inserted through the left internal and external jugular veins advance into the superior vena cava with more difficulty. [[K7 s. 825]]</li>
<li><b>Separate ports.</b> One port is reserved for infusions only, and boluses of drugs and fluids are given elsewhere. [[K7 s. 824]]</li>
<li><b>Redo operation.</b> At a previous sternotomy the right ventricle or coronary grafts may have adhered to the sternum and may be cut or torn at the new sternotomy, so blood must be ready for immediate transfusion. [[K7 s. 824]]</li></ul>
<h3>ECG</h3>
<p>The ECG is monitored continuously with two leads, usually II and V5, and a baseline recording of all leads can be taken for later comparison. [[K7 s. 824]] Computerised ST-segment analysis and TOE have markedly improved the detection of ischaemic episodes. [[K7 s. 824]]</p>
<h3>Arterial pressure</h3>
<p>In addition to all the basic monitors, arterial cannulation is performed in every patient before or just after induction. [[K7 s. 824]] The radial artery needs attention in four situations. [[K7 s. 824]]</p>
<ol><li><b>Sternal retraction.</b> The subclavian artery can be compressed between the clavicle and the first rib, and the radial arterial pressure reading is falsely low. [[K7 s. 824]]</li>
<li><b>Just after bypass.</b> During rewarming, arteriovenous shunts in the hand open and the value may again read falsely low. [[K7 s. 824]]</li>
<li><b>Old brachial cut-down.</b> The radial artery on the side of a previous brachial artery cut-down is avoided because thrombosis and waveform distortion are more frequent there. [[K7 s. 824]]</li>
<li><b>Radial graft.</b> A radial artery that will be harvested for coronary bypass cannot be used for pressure monitoring. [[K7 s. 824]]</li></ol>
<p>The brachial, femoral and axillary arteries can also be used, and a manual or automatic blood pressure cuff is available as a backup. [[K7 s. 824]]</p></section>

<section class="wrap blk ders-sec" id="kl04b-pak"><h2>CVP and the pulmonary artery catheter</h2>
<p class="intro">CVP is monitored in almost every cardiac patient, but a single measurement is of little use in diagnosing hypovolaemia; the authors use it as a trend indicator. [[K7 s. 824]]</p>
${kl04bSekil('pak', 'PA catheter migrating during bypass', 'Follow the cross-section at the dashed line. How does the lumen close with the balloon deflated? [[K7 s. 825]]', 'The sections are schematic. The vessel diameter in cross-section is scaled to fit the screen. [[K7 s. 825]]')}
<p>The slider shows the volume of air in mL needed for the catheter to wedge. A smaller volume indicates that the tip has advanced into a smaller, more distal branch. [[K7 s. 825]] Below 1.5 mL, the figure states that the catheter must be withdrawn further. [[K7 s. 825]]</p>
<p>Pulmonary artery occlusion (wedge) pressure reflects left ventricular filling pressure better. [[K7 s. 824–825]] When wedge pressure cannot be measured, a left atrial pressure catheter placed by the surgeon during bypass can be used during and after the operation. [[K7 s. 825]]</p>
<ul><li><b>Declining use.</b> Because there is very little evidence of a favourable effect on patient outcome, use of the PA catheter has fallen rapidly in almost every setting. [[K7 s. 825]]</li>
<li><b>Who decides?</b> In theory the decision should depend on the patient and the procedure, but in most centres the preference of the anaesthesia, surgical and intensive care teams is decisive. [[K7 s. 825]] In many centres it is placed either in every patient or in almost none. [[K7 s. 825]]</li>
<li><b>Patients in whom it is often used.</b> Reduced ventricular function, pulmonary hypertension, heart transplantation and other complex procedures. [[K7 s. 825]]</li>
<li><b>Most useful data.</b> Pulmonary artery pressures, wedge pressure and cardiac output by thermodilution. [[K7 s. 825]] <a href="#/dersler/fizik/16">Thermodilution →</a></li>
<li><b>Special catheters.</b> They offer additional infusion ports, continuous measurement of mixed venous oxygen saturation and cardiac output, and right ventricular or atrioventricular sequential pacing. [[K7 s. 825]] Because every PA catheter carries a risk, some clinicians find it reasonable to insert only these advanced devices. [[K7 s. 825]]</li></ul>
<div class="note"><b>Safety.</b> During bypass the catheter migrates distally and may wedge spontaneously without balloon inflation; inflating the balloon in this situation can rupture the pulmonary artery and cause fatal haemorrhage. [[K7 s. 825]] The catheter is therefore routinely withdrawn 2–3 cm on bypass, the balloon is inflated slowly afterwards, and if it wedges with less than 1.5 mL of air the catheter is withdrawn further. [[K7 s. 825]]</div></section>

<section class="wrap blk ders-sec" id="kl04b-isi"><h2>Urine, temperature, laboratory tests and the surgical field</h2>
<p class="intro">After the patient is anaesthetised, a urinary catheter and several temperature probes are placed, and each measurement site represents a different temperature. [[K7 s. 825–826]]</p>
${kl04bSekil('isi', 'Where is temperature measured?', 'Select a measurement site. [[K7 s. 826]]', 'During cooling and rewarming, oesophageal temperature reflects core temperature, while bladder and rectal temperatures reflect mean body temperature. [[K7 s. 826]]')}
<p>Bladder, rectal, oesophageal and pulmonary artery temperatures are often monitored together. [[K7 s. 826]] During cooling and warming these values diverge, so one must know what each probe shows. [[K7 s. 826]]</p>
<table class="tbl"><thead><tr><th>Measurement site</th><th>What does it represent?</th></tr></thead><tbody>
<tr><td>Bladder or rectum</td><td>Mean body temperature during cooling and warming [[K7 s. 826]]</td></tr>
<tr><td>Oesophagus</td><td>Core temperature [[K7 s. 826]]</td></tr>
<tr><td>Pulmonary artery</td><td>Blood temperature, equal to core temperature when there is no active cooling or warming [[K7 s. 826]]</td></tr>
<tr><td>Nasopharynx, tympanic membrane</td><td>Closest estimate of brain temperature [[K7 s. 826]]</td></tr>
<tr><td>Myocardium</td><td>Often measured directly while cardioplegia is being given [[K7 s. 826]]</td></tr></tbody></table>
<p>Although bladder temperature is used to estimate core temperature, it may track it poorly when urine flow is low. [[K7 s. 825–826]] <a href="#/dersler/fizik/04b">The physics of temperature measurement →</a></p>
<ul><li><b>Urine.</b> Sudden reddish urine may indicate excessive red cell haemolysis related to bypass, or a transfusion reaction. [[K7 s. 826]]</li>
<li><b>Laboratory.</b> Laboratory testing is mandatory in cardiac surgery: blood gases, haemoglobin, potassium, ionised calcium and glucose must be measurable immediately. [[K7 s. 826]] The activated clotting time (ACT) approximates the Lee–White clotting time and is used to monitor heparin anticoagulation and its reversal with protamine. [[K7 s. 826]] Some centres use routine thromboelastography (TEG) to find the cause of bleeding after bypass. [[K7 s. 826]]</li>
<li><b>Surgical field.</b> Continuous observation of the field is among the most important forms of intraoperative monitoring. [[K7 s. 826]] When the sternum is opened, lung expansion is seen through the pleura, and when the pericardium is opened the visible heart (mainly the right ventricle) often gives an impression by eye of rhythm, volume and contractile force. [[K7 s. 826]] Blood loss and surgical manoeuvres are watched closely and correlated with changes in haemodynamics and rhythm. [[K7 s. 826]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04b-tee"><h2>TOE: probe, levels and views</h2>
<p class="intro">Multiplane two-dimensional TOE gives valuable information about the anatomy and function of the heart during surgery. [[K7 s. 826]]</p>
${kl04bSekil('prob', 'TOE probe position and tip', 'Tap a number to see which part of the probe changes the image. [[K7 s. 830]]')}
<p>Different images are obtained from each position by flexing the probe tip forward (anteflexion) or backward (retroflexion) and by varying the beam angle between 0° and 180°. [[K7 s. 830]] The probe is also rotated clockwise or anticlockwise to show the structures best. [[K7 s. 830]] In the transverse image the display shows the patient’s right and left and anterior and posterior; in the sagittal image it shows head and foot together with anterior and posterior. [[K7 s. 828]]</p>
<p>TOE detects regional and global ventricular abnormalities, chamber size, valve anatomy and intracardiac air. [[K7 s. 826–827]] It also helps to confirm coronary sinus cannulation for cardioplegia. [[K7 s. 827]] Three-dimensional echocardiography shows complex anatomy, especially of the valves, better. [[K7 s. 827]] <a href="#/dersler/fizik/05b">The Doppler effect →</a></p>
${kl04bSekil('kesit', 'View by probe level and beam angle', 'Select a probe level and adjust the beam angle to display the name of the corresponding view from the book. [[K7 s. 827–839]]', 'The lateral section and echo images are schematic. Angle ranges and Doppler numbers are the values given in the book.')}
<p>Images are obtained from the upper oesophageal, mid-oesophageal and transgastric positions in transverse, sagittal and intermediate planes. [[K7 s. 827]] The two views most often used for monitoring in cardiac surgery are the mid-oesophageal four-chamber view and the transgastric short-axis view at the level of the papillary muscles. [[K7 s. 827]][[K7 s. 831]] The four-chamber view shows both atria and both ventricles together. [[K7 s. 830]] In the short-axis view the probe looks upward from the lower oesophageal or transgastric level at the left ventricle, at the level of the papillary muscles. [[K7 s. 831]] Together with computerised ST analysis, TOE has markedly improved the detection of ischaemic episodes. [[K7 s. 824]]</p>
<p>In the section figure, first take the probe tip to a level, then turn the beam angle: at the same level, changing the angle alone moves from the short axis of the valve to its long axis. [[K7 s. 830–832]]</p>
<table class="tbl"><thead><tr><th>Level</th><th>Views in the book</th></tr></thead><tbody>
<tr><td>Upper part of the mid-oesophagus</td><td>Main pulmonary artery, aortic valve short and long axis, long axis of the ascending aorta, bicaval view [[K7 s. 828]]</td></tr>
<tr><td>Lower part of the mid-oesophagus</td><td>Four-chamber, two-chamber, mitral commissural, left ventricular long axis, coronary sinus and right ventricular inflow [[K7 s. 829]]</td></tr>
<tr><td>Transgastric</td><td>Papillary muscle short axis, two-chamber long axis, deep transgastric view [[K7 s. 829]]</td></tr></tbody></table></section>

<section class="wrap blk ders-sec" id="kl04b-kapak"><h2>Assessment of valve function</h2>
<p class="intro">Valve morphology is assessed with multiplane and three-dimensional TOE; pressure gradient, the area and severity of stenosis and the degree of regurgitation are assessed with Doppler and colour flow. [[K7 s. 831]]</p>
${kl04bSekil('mitral', 'Mitral valve regions and section plane', 'Change the beam angle: which regions of the valve does the section plane cut? [[K7 s. 831]][[K7 s. 834]]', 'Schematic view of the valve from above; the rotation of the section plane with angle is approximate.')}
<p>The posterior leaflet has three segments named P1, P2 and P3. [[K7 s. 834]] The anterior leaflet is usually divided into two, A1 and A2, or in some classifications into three, A1, A2 and A3, corresponding to the opposing posterior regions. [[K7 s. 834]] The mitral valve is adjacent to the aortic valve and the left circumflex artery. [[K7 s. 834]]</p>
<ul><li><b>Colour code.</b> Flow towards the probe is usually red and flow in the opposite direction is blue. [[K7 s. 831]] Pulsed-wave Doppler shows the early filling (E) and atrial filling (A) waves in mitral inflow, and colour flow shows the regurgitant mitral jet flowing backward in systole. [[K7 s. 832]]</li>
<li><b>Prosthetic valve.</b> TOE can detect prosthetic dysfunction in the form of obstruction, regurgitation, paravalvular leak and endocarditic vegetation. [[K7 s. 831]]</li>
<li><b>Aortic valve.</b> In the upper part of the mid-oesophagus, the 40–60° view usually shows all three leaflets together, and the 110–130° view shows the left ventricular outflow tract, the valve and the ascending aorta. [[K7 s. 831–832]] The diameter of the valve annulus can be estimated accurately. [[K7 s. 831]] Doppler flow across the valve should be measured looking upward from the deep transgastric view. [[K7 s. 831]]</li>
<li><b>Mitral valve.</b> From the mid-oesophagus the valve apparatus is examined between 0° and 180° with and without colour Doppler; the book’s example views are 0°, 71° and 142°. [[K7 s. 831]][[K7 s. 835]] The commissural view at about 60° is particularly useful because it cuts through many segments. [[K7 s. 831]] TOE is very valuable in guiding mitral repair and in assessing its adequacy. [[K7 s. 831]]</li></ul>
<div class="card"><h4>Example measurement from the book</h4><p>Continuous-wave Doppler directed at the aortic valve from the deep transgastric view records a peak velocity of 409 cm/s in severe aortic stenosis, corresponding to a gradient of 66.9 mmHg. [[K7 s. 833]]</p></div></section>

<section class="wrap blk ders-sec" id="kl04b-ventrikul"><h2>Ventricular function and coronary supply territories</h2>
<p class="intro">In myocardial ischaemia, regional wall motion abnormality is often seen before ECG changes, and its location can show which coronary artery has reduced flow. [[K7 s. 835–836]]</p>
${kl04bSekil('duvar', 'Wall motion and coronary territories', 'Choose a type of motion, then switch on the coronary territories: watch what the wall does in systole in the short axis. [[K7 s. 835–836]]', 'The short-axis view is schematic. The coronary territories shown are approximate and vary between individuals.')}
<h3>Three aspects of ventricular function</h3>
<ul><li><b>Global systolic.</b> Ejection fraction (often by Simpson’s method of discs) and left ventricular end-diastolic volume. [[K7 s. 835]]</li>
<li><b>Diastolic.</b> Abnormal relaxation and restrictive filling patterns are sought by looking at mitral flow velocity or, with tissue Doppler, at mitral annular motion. [[K7 s. 835]]</li>
<li><b>Regional systolic.</b> Wall motion and thickening abnormalities are assessed. [[K7 s. 835]]</li></ul>
<table class="tbl"><thead><tr><th>Severity</th><th>What does the wall do?</th></tr></thead><tbody>
<tr><td>Hypokinesis</td><td>Motion is reduced [[K7 s. 835]]</td></tr>
<tr><td>Akinesis</td><td>There is no motion [[K7 s. 835]]</td></tr>
<tr><td>Dyskinesis</td><td>It moves paradoxically [[K7 s. 835]]</td></tr></tbody></table>
<p>In the figure, first choose the type of motion of a segment, then switch on the coronary territories and read which artery may supply that segment. [[K7 s. 835–836]] The location of a regional abnormality suggests the artery with reduced flow. [[K7 s. 835–836]]</p>
<p>Classification is made by comparing the position of the segment at end-diastole with its position at end-systole. [[K7 s. 836]] A normal segment moves inward and thickens in systole; as severity increases this inward motion decreases, disappears and finally reverses. [[K7 s. 835–836]]</p>
<p>The left ventricular myocardium is supplied by the left anterior descending artery, the left circumflex artery and the right coronary artery. [[K7 s. 836]] The left main coronary artery soon divides into the left anterior descending and circumflex branches. [[K7 s. 838]] Regions classically counted as the circumflex territory may also be supplied by the right coronary or left anterior descending artery. [[K7 s. 836]] The short-axis view at the mid-papillary muscle level includes the territories of all three arteries. [[K7 s. 836]] The book shows this distribution in short-axis, four-chamber and three-chamber views. [[K7 s. 838]]</p>
<div class="cols"><div class="card"><h4>Branches of the left coronary artery</h4><p>The left anterior descending artery with its septal branches, ramus medianus, diagonal artery, first septal branch, left circumflex, left atrial circumflex and obtuse marginal artery. [[K7 s. 838]]</p></div>
<div class="card"><h4>Branches of the right coronary artery</h4><p>Conus artery, sinoatrial node artery, acute marginal artery, posterior descending artery with its septal branches, atrioventricular node artery and posterior left ventricular artery. [[K7 s. 838]]</p></div></div></section>

<section class="wrap blk ders-sec" id="kl04b-aort"><h2>Other structures, the aorta and residual air</h2>
<p class="intro">During surgery TOE also shows unexpected structural problems, aortic disease and air remaining in the heart. [[K7 s. 838–839]]</p>
${kl04bSekil('aort', 'Assessing the aorta and detecting residual air with TOE', 'Follow the steps: which part of the aorta is seen, where the blind spot is, and where residual air collects. [[K7 s. 838–839]]', 'The lateral section (anterior on the left) and TOE images are schematic.')}
<ul><li><b>Previously unknown findings.</b> In adults undergoing elective cardiac surgery, TOE can identify previously undetected congenital abnormalities such as atrial or ventricular septal defects. It can also reveal pericardial effusion, constrictive pericarditis and cardiac tumours. [[K7 s. 838]] Colour Doppler reveals intracardiac flows and shunts. [[K7 s. 838]]</li>
<li><b>Hypertrophic cardiomyopathy.</b> In idiopathic hypertrophic subaortic stenosis the extent of the myectomy can be assessed. [[K7 s. 838]]</li>
<li><b>Aortic disease.</b> Upper, mid and lower oesophageal views are valuable in diagnosing dissection, aneurysm and atheroma, and the extent of a dissection in the ascending and descending aorta is determined accurately. [[K7 s. 838]] Airway structures prevent visualisation of the whole arch. [[K7 s. 838]] The arch and descending aorta are imaged from the upper oesophagus in long- and short-axis views. [[K7 s. 839]] The ascending aorta is seen from the upper part of the mid-oesophagus, at the level of the aortic valve with anteflexion, in the 110–130° view. [[K7 s. 839]]</li>
<li><b>Atheroma.</b> Atheroma protruding into the lumen of the ascending aorta increases the risk of postoperative stroke. [[K7 s. 838]] In this case epiaortic scanning can be done to find an atheroma-free cannulation site, or the cannulation site can be changed. [[K7 s. 838–839]]</li>
<li><b>Residual air.</b> In all open-heart procedures such as valve surgery, air enters the cardiac chambers and may remain in the apex of the left ventricle even after the best de-airing manoeuvres. [[K7 s. 839]] By showing how much air remains, TOE helps the surgical team decide whether additional surgical manoeuvres are needed to protect against cerebral or coronary embolism. [[K7 s. 839]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04b-beyin"><h2>Brain monitoring: EEG, TCD and NIRS</h2>
<p class="intro">Brain monitoring shows the depth of anaesthesia and electrical silence before circulatory arrest, but it does not forewarn of most strokes related to bypass. [[K7 s. 839]]</p>
${kl04bSekil('eeg', 'Cooling, deepening anaesthesia and pump artefact', 'Move the slider to see how the EEG changes as hypothermia or anaesthesia deepens. Switch the pump on and off. [[K7 s. 839–840]]', 'The traces are schematic. The upper trace shows cerebral activity and the lower trace shows the raw recording. Computerised processing usually identifies pump artefact. [[K7 s. 840]]')}
<p>The slider in the figure represents cooling or deepening of anaesthesia; at each step the trace becomes somewhat slower and flatter. [[K7 s. 839–840]] When pump artefact is switched on in the raw record, regular spikes are added, and the processed record filters them out. [[K7 s. 840]]</p>
<ul><li><b>Processed EEG.</b> The computer-processed record can be used to assess depth of anaesthesia. [[K7 s. 839]] Processed or raw EEG serves to confirm complete electrical silence achieved with drugs before circulatory arrest, in the hope of cerebral protection. [[K7 s. 839]]</li>
<li><b>Cooling and deepening.</b> As hypothermia progresses or anaesthesia deepens, the EEG first slows, then moves to a burst suppression pattern and finally becomes isoelectric. [[K7 s. 839–840]]</li>
<li><b>Limitation.</b> A conventional one- or two-channel recording is generally not useful for detecting neurological injury during bypass. [[K7 s. 839]] The EEG does not change before most bypass-related strokes and permanent neurobehavioural deficits. [[K7 s. 839]]</li>
<li><b>Artefact.</b> A roller pump can cause artefact in the raw EEG through the piezoelectric effect arising from tubing compression; computer processing can usually distinguish it. [[K7 s. 840]] <a href="#/dersler/fizik/21b">The physics of EEG →</a></li>
<li><b>Transcranial Doppler (TCD).</b> It measures blood flow velocity in the middle cerebral artery non-invasively through the temporal bone. [[K7 s. 840]] TCD and carotid Doppler detect cerebral emboli, and an increased number of emboli has been associated with an increased risk of postoperative neurobehavioural dysfunction. [[K7 s. 840]]</li></ul>
<div class="card"><h4>Cerebral oximetry (NIRS)</h4><p>Near-infrared cerebral oximetry is increasingly used in cardiac surgery, and in each patient a baseline value is taken before preoxygenation. [[K7 s. 840]] Four conditions that impair oxygen delivery can lower cerebral oxygen saturation: [[K7 s. 840]]</p><ul>
<li>low PaCO₂ [[K7 s. 840]]</li><li>anaemia [[K7 s. 840]]</li><li>low arterial oxygen saturation [[K7 s. 840]]</li><li>reduced cardiac output [[K7 s. 840]]</li></ul>
<p><a href="#/dersler/fizik/15b">The physics of NIRS →</a></p></div></section>

<section class="wrap blk ders-sec" id="kl04b-p1"><h2>Part I · Multiple true–false</h2>
<p>Judge each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl04b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04b-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl04b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A mitral valve repair is planned in a patient who has previously had coronary bypass and has reduced ventricular function. [[K7 s. 824–825]][[K7 s. 831]] What do you prepare before the patient arrives, and which monitors do you use throughout the operation?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I assess the heart from exercise capacity, ejection fraction, coronary anatomy, wall motion, filling pressures and valve data, and also pulmonary, neurological and renal function. [[K7 s. 822]]</li>
<li>I check the machine, monitors, pumps and blood warmer, keep a vasoconstrictor and a vasodilator infusion ready, and give no long-acting premedication. [[K7 s. 823]]</li>
<li>I place at least two large-bore lines (16 G or larger bore), one central (preferably right internal jugular), and have blood ready because of the repeat sternotomy. [[K7 s. 823–825]]</li>
<li>I place the arterial cannula before or just after induction, and know that radial arterial pressure may read falsely low during sternal retraction and rewarming. [[K7 s. 824]] Reduced ventricular function is a reason for a PA catheter, and I withdraw the catheter 2–3 cm on bypass. [[K7 s. 825]]</li>
<li>I use TOE to guide the repair and assess its adequacy, and look for air in the apex of the left ventricle before closure. [[K7 s. 831]][[K7 s. 839]] I monitor temperature at several sites, and ACT, blood gases, potassium, ionised calcium and glucose regularly. [[K7 s. 826]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw the mitral valve from above and show the A1–A2(–A3) and P1–P3 regions and its proximity to the aortic valve and the circumflex artery, then mark the supply territories of the three coronary arteries on the transgastric short axis. [[K7 s. 834–838]]</div>
<h3>Follow-up questions</h3><ul><li>Why can the radial artery be unusable or misleading, and what is your alternative?</li><li>What do you do if the PA catheter wedges with 1 mL of air during bypass?</li><li>What would you suspect if the urine suddenly turned red during bypass?</li><li>If the cerebral oximetry value falls from baseline, which causes do you look for?</li></ul></section>

<section class="wrap blk ders-sec" id="kl04b-ozet"><h2>Summary</h2><ul class="ozet">
<li>In the cardiac surgical patient the plan is simple and preparation is complete: a vasoconstrictor and a vasodilator infusion are ready from the start, and no long-acting premedication is given. [[K7 s. 823]]</li>
<li>At least two large lines, one of them central, and an arterial cannula in every patient are used; radial pressure may read falsely low during retraction and rewarming. [[K7 s. 823–824]]</li>
<li>The PA catheter migrates distally on bypass, is withdrawn 2–3 cm, and is withdrawn further if it wedges with less than 1.5 mL of air. [[K7 s. 825]]</li>
<li>The views most used for monitoring in TOE are the mid-oesophageal four-chamber and the transgastric short axis; a wall motion abnormality can show ischaemia before the ECG. [[K7 s. 827]][[K7 s. 835]]</li>
<li>The EEG often does not forewarn of stroke on bypass, TCD shows emboli, and a fall in NIRS suggests impaired oxygen delivery. [[K7 s. 839–840]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="04b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/04a">← Cardiopulmonary bypass: circuit, hypothermia, cardioplegia and physiological effects</a><a href="#/dersler/klinik/04c">Next: Induction, anticoagulation and management of the CPB period in cardiac surgery →</a></nav></section>
`
};
