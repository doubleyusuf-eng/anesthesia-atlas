VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl35a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (bas, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${bas.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => `<tr>${s.map((h) => `<td>${h}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['endikasyon', 'Who needs TOE?'],
    ['goruntu', 'TOE views'],
    ['tte', 'TTE and FoCUS'],
    ['solv', 'Left ventricle, by eye'],
    ['sagv', 'Right ventricle'],
    ['yetersizlik', 'Valve and regurgitation'],
    ['ef', 'EF and systole'],
    ['diyastol', 'Diastole'],
    ['debi', 'Stroke volume'],
    ['darlik', 'Stenosis, gradient'],
    ['basinc', 'Chamber pressures'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/35a'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 35 · Lesson 35a · Miller supplement',
    baslik: 'Indications for perioperative TOE, quantitative ventricular and valve measurements, and acoustic windows for focused cardiac ultrasound (TTE / FoCUS)',
    lede: `An image becomes a measurement when you ask the right question: Who needs TOE? Which chest wall window should you use? What pressure difference in mmHg does the displayed velocity imply? This lesson takes you from indications to measurements. ${K8('1242–1254')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl35a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl35a-endikasyon">
  <h2>Who should undergo TOE and when should the probe not be advanced?</h2>
  <p class="intro">In adult open-heart surgery, transoesophageal echocardiography (TOE) is recommended unless there is a contraindication. ${K8(1242)} In non-cardiac surgery, persistent, unexplained, life-threatening haemodynamic instability is an indication for TOE. ${K8(1242)}</p>
  ${sekil('yol', 'What lies along the probe\'s path?', `Choose a finding: where along the path is it, and is the contraindication absolute or relative? ${K8(1242)}`, `Schematic path. Groups of contraindications: ${K8(1242)}`)}
  ${tablo(['Setting', 'ASA/SCA recommendation'], [
    ['All open-heart and thoracic aortic surgery in adults', `<b>Should be used</b> if there is no contraindication ${K8(1242)}`],
    ['Coronary artery bypass grafting', `<b>Should be considered</b> to confirm the diagnosis, detect pathology, guide the anaesthetic or surgical plan and assess the surgery ${K8(1242)}`],
    ['Small child undergoing cardiac surgery', `<b>Decide case by case</b> because of the risks specific to this group ${K8(1242)}`],
    ['Catheter-based intracardiac procedure', `<b>May be used</b> ${K8(1242)}`],
    ['Non-cardiac surgery', `<b>Indicated</b> in persistent, unexplained, life-threatening haemodynamic instability. <b>May be used</b> if the surgery or the patient's known or suspected disease carries a serious haemodynamic, pulmonary or neurological risk ${K8(1242)}`],
    ['Intensive care', `<b>Recommended</b> if the diagnosis cannot be made by other methods and the result will change treatment ${K8(1242)}`]
  ])}
  <p>The first ASA/SCA guideline was published in 1996 and the indications were updated in 2010. European guidelines give similar recommendations; the AHA/ACC is more restrictive for certain intraoperative indications. ${K8(1242)}</p>
  <p>Training has two levels: basic and advanced. The 2002 ASE/SCA training guideline covers TOE, epicardial and epiaortic examination but not TTE; it defined the skills required and the minimum number of examinations. Intensive care societies make a similar basic–advanced distinction and provide evidence-based recommendations for bedside TOE and TTE in critically ill patients. ${K8(1242)}</p>

  <h3>Contraindications</h3>
  <p>TOE is relatively minimally invasive. Insertion and manipulation of the probe can cause complications. In oesophageal or gastric disease, weigh benefit and risk together. ${K8(1242)}</p>
  ${tablo(['Absolute', 'Relative'], [
    [`Oesophageal diverticulum, laceration, stricture, tumour ${K8(1242)}`, `History of dysphagia, neck and chest radiotherapy, upper gastrointestinal surgery ${K8(1242)}`],
    [`Active upper gastrointestinal bleeding ${K8(1242)}`, `Recent upper gastrointestinal bleeding ${K8(1242)}`],
    [`History of oesophagectomy ${K8(1242)}`, `Active peptic ulcer, oesophagitis; oesophageal varices; Barrett's oesophagus; symptomatic hiatus hernia ${K8(1242)}`],
    [`Perforated viscus ${K8(1242)}`, `Limited cervical mobility (atlantoaxial instability, severe cervical arthritis); coagulopathy or thrombocytopenia ${K8(1242)}`]
  ])}
  <h3>How often do complications occur?</h3>
  <ul>
    <li><b>Review.</b> In adults, overall complications 0.18–2.8%, major complications 0.2–1.2%. ${K8(1242)}</li>
    <li><b>2017 retrospective cardiac surgery series.</b> Of 7948 patients, 111 (1.4%) had complications probably related to TOE; significant dysphagia 0.3%, oesophageal or gastric complication 0.9%. ${K8(1243)}</li>
    <li><b>Independent risk factors.</b> Age, body mass index, history of stroke, operations other than isolated coronary bypass, cardiopulmonary bypass (CPB) time, and return to theatre for any reason. ${K8(1243)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl35a-goruntu">
  <h2>The basic examination in eleven views</h2>
  <p class="intro">Basic perioperative TOE is a monitoring tool that looks for a cardiac cause of circulatory or respiratory compromise and consists of 11 views. ${K8(1243)}</p>
  ${sekil('onbir', 'Where is the probe, and at what angle?', `Move on to the next view: probe level, beam angle and the section on the screen change together. ${K8('1243–1244')}`, `Sections are schematic; level, angle and manoeuvres ${K8(1244)}`)}
  <p>The probe is advanced, withdrawn, and turned to the right or left. The large knob on the handle controls anteflexion–retroflexion and the small knob controls right–left flexion. The imaging plane rotates through 0–180°. ${K8(1243)} There are four levels: upper oesophageal (UE), mid-oesophageal (ME), transgastric (TG) and deep transgastric (DTG). ${K8(1243)} Details of the probe tip: <a href="#/dersler/klinik/04b">Lesson 04b</a>.</p>
  ${tablo(['Basic views (recommended order)', 'Angle', 'Main structures'], [
    ['1. ME four-chamber (ME 4C)', '0–10°', `Two atria, two ventricles, septa, mitral (A3A2–P2P1) and tricuspid valves ${K8(1244)}`],
    ['2. ME two-chamber (ME 2C)', '80–100°', `Left atrium and its appendage, coronary sinus, left ventricle, mitral valve (P3–A3A2A1) ${K8(1244)}`],
    ['3. ME long axis (ME LAX)', '120–140°', `Left atrium, left ventricle, LVOT, RVOT, mitral (P2–A2) and aortic valves, proximal ascending aorta ${K8(1244)}`],
    ['4. Ascending aortic long axis', '90–110°', `Mid ascending aorta, right pulmonary artery ${K8(1244)}`],
    ['5. Ascending aortic short axis', '0–30°', `Ascending aorta, main pulmonary artery and its bifurcation, superior vena cava ${K8(1244)}`],
    ['6. ME aortic valve short axis', '25–45°', `Aortic valve, atria, upper part of the interatrial septum, RVOT, pulmonary valve ${K8(1244)}`],
    ['7. ME right ventricular inflow–outflow', '50–70°', `Tricuspid valve, RVOT, pulmonary valve, aortic valve, atria ${K8(1244)}`],
    ['8. ME bicaval', '90–110°', `Both venae cavae, right atrium and its appendage, interatrial septum, left atrium ${K8(1244)}`],
    ['9. TG mid-papillary short axis', '0–20°', `Mid-level of both ventricles, papillary muscles ${K8(1244)}`],
    ['10. Descending aortic short axis', '0–10°', `Descending aorta, left thorax, azygos–hemiazygos veins, intercostal arteries ${K8(1244)}`],
    ['11. Descending aortic long axis', '90–100°', `Descending aorta, left thorax ${K8(1244)}`]
  ])}
  <h3>Comprehensive examination: 28 views</h3>
  <p>LV and RV denote the left and right ventricles, LA and RA the left and right atria. LVOT and RVOT are the outflow tracts of the respective ventricles. ${K8(1244)}</p>
  <p>A suitably trained physician adds 17 more views to these 11. A systematic sequence prevents an important finding being missed; even so, because of anatomy and time pressure in the operation, not every view may be obtained in every patient. ${K8(1243)}</p>
  ${tablo(['Level', 'Added views and their angles'], [
    ['Mid-oesophageal', `Five-chamber 0–10° · mitral commissural 50–70° · aortic valve long axis 120–140° · modified bicaval (tricuspid) 50–70° · left atrial appendage 90–110° ${K8(1244)}`],
    ['Upper oesophageal', `Right pulmonary vein 0–30° (named ME) · right and left pulmonary veins 90–110° · aortic arch long axis 0–10° · aortic arch short axis 70–90° ${K8(1244)}`],
    ['Transgastric', `Basal short axis, apical short axis, RV basal, RV inflow–outflow and deep TG five-chamber 0–20° · two-chamber and RV inflow 90–110° · long axis 120–140° ${K8(1244)}`]
  ])}
  <h3>Where TOE falls short: epicardial and epiaortic probes</h3>
  <p>If TOE is contraindicated, or if the anterior surface of the heart needs to be seen better, epicardial echocardiography is an option. ${K8(1243)} Epiaortic ultrasound shows the parts of the ascending aorta and arch that are hidden from TOE. It detects ascending aortic atheroma better than TOE and manual palpation. It can change the surgical strategy, but data showing that it improves outcome are heterogeneous and limited. ${K8('1243–1245')}</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-tte">
  <h2>The view from the chest wall: TTE windows and FoCUS</h2>
  <p class="intro">Most focused cardiac ultrasound (FoCUS) protocols seek a "yes" or "no" answer to a specific clinical question with five views from three windows. ${K8('1245–1246')}</p>
  ${sekil('pencere', 'Place the probe, see the section', `Choose one of the five views: the probe moves across the chest wall and the corresponding cross-section and TOE view appear opposite it. ${K8('1246–1247')}`, `Sections are schematic. Window positions ${K8(1246)}`)}
  <p>In transthoracic echocardiography (TTE), three elements define a view: the window, the image plane and the structures seen. If possible, the patient places the left hand behind the head and turns to the left. The main windows are parasternal, apical, subcostal and suprasternal. The probe is slid, tilted, angled and rotated. ${K8(1245)}</p>
  ${tablo(['View', 'Where is the probe?', 'What is seen, and what is it for?'], [
    ['Parasternal long axis (PLAX)', `Left of the sternum, 3rd–5th intercostal space ${K8(1246)}`, `RVOT, left ventricle, mitral and aortic valves, left atrium, descending aorta. TOE counterpart: ME LAX ${K8(1246)}`],
    ['Parasternal short axis (PSAX)', `Same window ${K8(1246)}`, `Right ventricle, septum, left ventricle. TOE counterpart: TG mid-papillary short axis ${K8(1246)}`],
    ['Apical four-chamber (A4C)', `Near the point of maximal impulse, usually the 5th intercostal space ${K8(1246)}`, `Four chambers. TOE counterpart: ME 4C ${K8(1247)}`],
    ['Subcostal four-chamber (S4C)', `Just below the xiphoid, in the midline or slightly to the right ${K8(1246)}`, `Four chambers. Useful in cardiac arrest because it can be obtained without interrupting chest compressions ${K8(1247)}`],
    ['Subcostal inferior vena cava (SIVC)', `Same window ${K8(1246)}`, `IVC diameter and collapsibility; estimate of right atrial pressure in spontaneous breathing ${K8(1247)}`]
  ])}
  <p><b>Do not read the screen upside down.</b> Structures close to the probe appear at the top. In parasternal TTE these are anterior structures; in mid-oesophageal TOE they are posterior structures. ${K8(1246)}</p>
  <div class="note plain"><b>Atlas note.</b> The book describes the apical window in the mid-axillary line. ${K8(1246)} The point of maximal impulse is normally close to the mid-clavicular line.</div>
  <h3>FoCUS or limited TTE?</h3>
  ${tablo(['', 'FoCUS', 'Limited TTE'], [
    ['Purpose', `Complements the physical examination; a specific question in a specific context ${K8(1245)}`, `Broad in scope; interprets normal, pathological and incidental findings ${K8(1245)}`],
    ['Answer', `Abnormality present or absent; qualitative or semi-quantitative ${K8(1245)}`, `Quantitative techniques may be used ${K8(1245)}`],
    ['User', `Usually the clinician looking after the patient, at the bedside ${K8(1245)}`, `Requires advanced training and expertise ${K8(1245)}`],
    ['View', `Five main views in most protocols; lung ultrasound is often added ${K8(1245)}`, `Fewer views than in a comprehensive examination ${K8(1245)}`]
  ])}
  <p>FoCUS is also goal-directed and problem-oriented, simplified, time-sensitive and repeatable. ${K8(1245)} If it finds an abnormality, a comprehensive echocardiogram is needed. If it finds none but clinical suspicion persists, a comprehensive examination is still requested. ${K8(1245)}</p>
  <p>Few anaesthetists have the training to perform or formally interpret a comprehensive TTE. This examination adds: PLAX right ventricular inflow and outflow; PSAX at the apical, mitral (basal) and aortic levels; right-ventricle-focused apical, apical five-chamber (A5C), two-chamber (A2C) and three-chamber (A3C) views; suprasternal notch long axis. ${K8(1245)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-solv">
  <h2>Assessing the left ventricle by eye</h2>
  <p class="intro">In a normal left ventricle all walls thicken symmetrically and forcefully in systole; what you look for is the segment where this symmetry is lost. ${K8(1245)}</p>
  ${sekil('segment', 'The wall does not thicken: which artery?', `Choose the view and the type of motion, then touch a segment: the name of the wall and the artery supplying it appear. ${K8('1245–1248')}`, `Typical distribution; coronary territories vary from person to person. ${K8(1248)}`)}
  <p>Visual estimation of left ventricular ejection fraction (EF) by TTE agrees well with quantitative methods. Real-time interpretation of TOE in the operating theatre also gives an estimate close to offline measurement. ${K8(1245)}</p>
  ${tablo(['TOE for global function', 'TTE counterpart', 'Walls seen on TOE'], [
    ['TG SAX', 'PSAX', `Inferior, inferolateral, anterolateral, anterior, anteroseptal, inferoseptal ${K8('1245–1247')}`],
    ['ME 4C', 'A4C', `Inferoseptal, anterolateral ${K8('1245–1248')}`],
    ['ME 2C', 'A2C', `Inferior, anterior ${K8('1245–1248')}`],
    ['ME LAX', 'PLAX', `Inferolateral, anteroseptal ${K8('1245–1248')}`]
  ])}
  <p>TG SAX shows the territory of all three coronary arteries at once, so it is useful for detecting new ischaemia. It does not show the basal and apical segments, so ME or TG LAX views are also obtained. ${K8(1247)}</p>
  <h3>17 segments</h3>
  <ul>
    <li><b>6 basal:</b> from the mitral annulus to the tips of the papillary muscles. ${K8(1245)}</li>
    <li><b>6 mid:</b> from the tips to the base of the papillary muscles. ${K8(1245)}</li>
    <li><b>4 apical:</b> from the base of the papillary muscles to the apex. ${K8(1245)}</li>
    <li><b>1 apical cap:</b> difficult to visualise on TOE because it appears foreshortened. ${K8(1245)}</li>
  </ul>
  ${tablo(['Artery', 'Always or typically', 'Variable contribution'], [
    ['LAD', `Anterior and anteroseptal segments, apex ${K8(1245)}`, `Mid inferoseptal, anterolateral ${K8('1245–1246')}`],
    ['RCA', `Right ventricle; basal inferior, basal inferoseptal, mid inferior ${K8(1245)}`, `Mid inferoseptal, inferolateral ${K8('1245–1246')}`],
    ['Circumflex', `Lateral segments ${K8(1245)}`, `May share the anterolateral segment with the LAD and the inferolateral segment with the RCA ${K8('1245–1246')}`]
  ])}
  <p>Each segment is graded as normal/hyperkinetic, hypokinetic (reduced thickening), akinetic (very little or none) or dyskinetic (thinning, stretching, aneurysm). Echocardiography is more sensitive to ischaemic change than the ECG. ${K8(1246)}</p>
  <p><b>Mimics.</b> Translational motion of the heart, tethering of a segment by adjacent tissue, dyssynchrony due to conduction delay or pacing. ${K8(1245)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-sagv">
  <h2>Right ventricle: septal shape reflects loading and annular motion reflects contraction</h2>
  <p class="intro">The geometry of the right ventricle is complex; in ME 4C or A4C it should appear about two-thirds the size of the left ventricle and typically should not extend to the apex of the left ventricle. ${K8('1246–1247')}</p>
  ${sekil('septum', 'When does the letter D appear?', `Choose normal, volume overload or pressure overload and follow the cycle: in which phase does the septum flatten? ${K8(1247)}`, `The short-axis section is schematic. ${K8(1247)}`)}
  <ul>
    <li><b>Normal.</b> The septum curves towards the right ventricle, and the left ventricular cavity is circular in short axis. ${K8(1247)}</li>
    <li><b>Volume overload.</b> The septum flattens, and the cavity takes a D shape mainly in mid-to-late diastole. ${K8(1247)}</li>
    <li><b>Pressure overload.</b> The leftward shift and flattening persist throughout the cycle, most marked at end-systole. ${K8(1247)}</li>
    <li><b>Hypertrophy.</b> Suggests chronic pulmonary hypertension or cardiomyopathy. ${K8(1247)}</li>
  </ul>
  ${sekil('tapse', 'Tricuspid annular plane systolic excursion (TAPSE)', `Use the slider to vary systolic annular excursion and compare the M-mode trace with the 17 mm threshold. ${K8(1251)}`, `The trace and the effect of the oblique cursor are schematic. Threshold ${K8(1251)}`)}
  ${tablo(['Measurement', 'Abnormal', 'How, and with what cut-off?'], [
    ['FAC', `&lt; 35% ${K8(1251)}`, `(End-diastolic area − end-systolic area) / end-diastolic area × 100. The endocardium is traced from the annulus to the apex on the free wall and from the apex to the annulus on the septum; trabeculae are excluded ${K8(1250)}`],
    ['TAPSE', `&lt; 17 mm ${K8(1251)}`, `In A4C the M-mode cursor is kept parallel to the motion of the tricuspid annulus ${K8(1251)}`],
    ['Annular s′ (Doppler tissue imaging, DTI)', `&lt; 9.5 cm/s ${K8(1251)}`, `Shows longitudinal function like TAPSE; may fall after cardiac surgery ${K8(1251)}`],
    ['MPI', `&gt; 0.43 with PWD; &gt; 0.54 with DTI ${K8(1251)}`, `Myocardial performance index ${K8(1251)}`],
    ['3D EF', `Usually &lt; 45% ${K8(1251)}`, `Recommended if expertise is available. 2D EF requires geometric assumptions and guidelines do not recommend it ${K8(1251)}`],
    ['Strain and strain rate', `Reference value is device-specific ${K8(1251)}`, `Developing as a prognostic measure; not yet routine ${K8(1251)}`]
  ])}
  <div class="note plain"><b>Atlas note.</b> In the book's printed RV FAC formula, the denominator is "RV EDV". ${K8(1250)} FAC is an area ratio, and the correct denominator is the end-diastolic area (RV EDA).</div>
  <p><b>TAPSE is hard to measure with TOE.</b> It is difficult to keep the cursor parallel to annular motion; the ME 4C measurement correlates poorly with TTE. Anatomical M-mode in ME 4C and DTG four-chamber (0°) agrees with TTE. Speckle tracking also correlates well, and its perioperative usefulness is under investigation. ${K8(1251)}</p>
  <p>TAPSE may fall after cardiac surgery. Whether this reflects true loss of function or the change in geometry after pericardiotomy is debated. ${K8(1251)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-yetersizlik">
  <h2>Looking at the valve and grading the regurgitation</h2>
  <p class="intro">Look at the leaflets first, then turn on colour: the visible area of the jet alone does not reliably show the severity of regurgitation. ${K8('1247–1249')}</p>
  ${sekil('jet', 'Three parts of a regurgitant jet', `Choose a part of the jet and turn the jet from central to eccentric. ${K8('1247–1249')}`, `Mitral regurgitation diagram; colours are representative. ${K8(1249)}`)}
  <p>The valve is examined in more than one plane: leaflet motion, thickening, calcification, vegetation or mass. A coaptation defect and annular dilatation show the cause of regurgitation; 3D imaging clarifies the location of the abnormality. ${K8(1247)} If you see colour aliasing or turbulence in the forward flow, look for stenosis. ${K8(1247)} Thickened aortic leaflets that open poorly also require quantitative measurement of stenosis. ${K8(1248)}</p>
  <ul>
    <li><b>Flow convergence.</b> Blood accelerates as it approaches the orifice and forms hemispheric shells of shrinking area. Flow convergence helps assess severity qualitatively. The radius of the hemisphere is used to calculate the proximal isovelocity surface area (PISA). ${K8('1247–1249')} ${K8(1252)}</li>
    <li><b>Vena contracta.</b> The narrowest part of the jet, at or just beyond the orifice. Its width is a semi-quantitative measure, and the threshold differs from valve to valve. ${K8(1249)} ${K8(1252)}</li>
    <li><b>Jet area.</b> It suggests the mechanism: an eccentric jet usually arises from a structural abnormality, and a central jet may be secondary. Its size depends on technical and haemodynamic factors, and visual estimation of jet area is unreliable for grading severity. ${K8(1249)}</li>
  </ul>
  <p>Dilatation of the atrium and ventricle suggests that severe regurgitation is chronic; a normal chamber size is not usual in chronic severe regurgitation. The density and shape of the continuous-wave Doppler (CWD) trace provide further information. ${K8(1249)}</p>
  <h3>Flow findings specific to severe regurgitation</h3>
  <p>Flow patterns are assessed semi-quantitatively with pulsed-wave Doppler (PWD). ${K8(1252)}</p>
  ${tablo(['Valve', 'Finding'], [
    ['Mitral', `Reversal of systolic flow in the pulmonary vein ${K8(1252)}`],
    ['Tricuspid', `Reversal of systolic flow in the hepatic vein ${K8(1252)}`],
    ['Aortic', `Holodiastolic flow reversal in the descending aorta at a sustained velocity above 20 cm/s ${K8(1252)}`]
  ])}
  <p>A footnote specifies that atrial fibrillation, atrioventricular dissociation and pacing with ventriculoatrial conduction must all be absent. It does not identify which finding this condition applies to. ${K8(1252)}</p>
  <p>Quantitative methods give the regurgitant volume, regurgitant fraction and effective regurgitant orifice area (EROA). These calculations use the stroke volume, ventricular volume or PISA method. With 3D, the vena contracta area can be measured; this can be an advantage with multiple jets or a non-circular orifice. ${K8(1252)}</p>
  <div class="note"><b>Anaesthesia can make the regurgitation look milder.</b> General anaesthesia lowers preload, afterload and contractility and usually makes mitral regurgitation look milder than it is. Raising afterload with a drug may give a more representative measurement, but it can also markedly exaggerate severity. ${K8(1249)} Mechanism and management: <a href="#/dersler/klinik/03e">Lesson 03e</a>.</div>
</section>

<section class="wrap blk ders-sec" id="kl35a-ef">
  <h2>Ejection fraction and other indices of systolic function</h2>
  <p class="intro">Most systolic indices ask the same question: by what percentage does the end-diastolic value decrease during systole? ${K8(1249)}</p>
  ${sekil('ef', 'From a stack of discs to EF', `Change the end-diastolic and end-systolic volumes: the sum of the disc volumes, the EF and its grade change together. ${K8(1249)}`, `Ventricular shape is schematic. Formula and grading thresholds ${K8(1249)}`)}
  <p>EDV is the end-diastolic volume and ESV the end-systolic volume. ${K8(1249)} The relative change is fractional shortening if measured by length, fractional area change (FAC) if by area, and EF if by volume: <b>EF = (EDV − ESV) / EDV</b>. Fractional shortening and FAC are of limited value when regional wall motion is abnormal. ${K8(1249)}</p>
  <p>The recommended 2D method is the biplane method of discs (modified Simpson’s rule): the endocardium is traced in two mutually perpendicular views, and the cavity is modelled as a stack of elliptical discs. 3D measurement is more accurate than 2D. ${K8(1249)} In Figure 37.16, the software tracks the hand-drawn borders at end-diastole and end-systole through the other frames. The volumes are 88.6 and 63.7 mL, the stroke volume 24.9 mL and the EF 28.1%. ${K8(1250)}</p>
  ${tablo(['', 'Male', 'Female'], [
    ['Normal EF', '52–72%', `54–74% ${K8(1249)}`],
    ['Mild impairment', '41–51%', `41–53% ${K8(1249)}`],
    ['Moderate impairment', '30–40%', `30–40% ${K8(1249)}`],
    ['Severe impairment', '&lt; 30%', `&lt; 30% ${K8(1249)}`],
    ['EDV upper limit', '74 mL/m²', `61 mL/m² ${K8(1249)}`],
    ['ESV upper limit', '31 mL/m²', `24 mL/m² ${K8(1249)}`]
  ])}
  <div class="note"><b>EF can be misleading in two situations.</b> Most indices are load-dependent. During surgery, interpret serial measurements in context and avoid relying on a single value. In significant valvular regurgitation, however, the EF can remain normal even though contractility is reduced and output is low. ${K8(1249)}</div>
  <h3>Measures other than EF</h3>
  <ul>
    <li><b>Mitral annular s′.</b> Pulsed tissue Doppler measures the systolic velocity of the myocardium towards the apex. This velocity correlates with EF. The normal range varies with sex, age and site of measurement. ${K8(1249)}</li>
    <li><b>MPI.</b> (Isovolumetric contraction time + isovolumetric relaxation time) / ejection time. It evaluates systole and diastole together and is prognostic; it is not used routinely in perioperative care. ${K8(1249)}</li>
    <li><b>dP/dt.</b> Obtained from the CWD recording of mitral regurgitation. Normal is &gt; 1200 mmHg/s; &lt; 800 mmHg/s is consistent with severe impairment. ${K8(1249)}</li>
    <li><b>Global longitudinal strain.</b> It can show systolic impairment before the EF falls. Although it varies by device, about −20% or more negative is expected in normal systolic function. ${K8(1249)} In the 17-segment map obtained by speckle tracking, the global value can be normal even if strain is reduced in some segments (−20.8% in the example). ${K8(1250)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl35a-diyastol">
  <h2>Diastole: E, A and e′ are read together</h2>
  <p class="intro">Relaxation determines early filling and compliance determines late filling; as disease progresses, E:A first falls, then falsely normalises, and finally rises. ${K8(1251)}</p>
  ${sekil('diyastol', 'What happens as E:A "returns to normal"?', `Choose the stage: mitral inflow, annular velocity (e′) and left atrial pressure change side by side. ${K8('1251–1252')}`, `On TOE, mitral E and A lie below the baseline. The waves and the pressure gauge are schematic. ${K8('1250–1252')}`)}
  ${tablo(['Stage', 'Mitral inflow', 'What is happening?'], [
    ['Normal', `E:A &gt; 1 ${K8(1251)}`, `Most filling occurs in early diastole, through relaxation and suction ${K8(1251)}`],
    ['Grade 1 · impaired relaxation', `E &lt; A; prolonged deceleration time ${K8(1251)}`, `Early filling decreases and atrial contraction compensates ${K8(1251)}`],
    ['Grade 2 · pseudonormal', `E:A "normalised" ${K8(1251)}`, `Compliance falls. Left ventricular end-diastolic pressure (LVEDP) and left atrial pressure rise, increasing early filling ${K8(1251)}`],
    ['Grade 3 · restrictive', `E:A &gt; 2; short deceleration time ${K8(1251)}`, `Pressures are very high; left ventricular and left atrial pressures equalise rapidly ${K8(1251)}`]
  ])}
  <p>In mitral inflow, E shows early filling and A atrial contraction. In tissue Doppler, e′ and a′ are the early and late diastolic annular velocities. ${K8('1250–1251')} Isovolumetric relaxation time, deceleration time, pulmonary venous flow and propagation velocity support the grading. ${K8(1251)}</p>
  <h3>Why is e′ low in a pseudonormal pattern?</h3>
  <p>e′ is less affected by loading conditions than E and falls when relaxation is impaired. This is why it helps to distinguish a pseudonormal pattern from normal. ${K8('1251–1252')}</p>
  <ul>
    <li><b>Lateral e′ ≥ 10 cm/s:</b> almost excludes diastolic dysfunction; pericardial constriction is the exception. ${K8(1252)}</li>
    <li><b>Mean E:e′ &lt; 8:</b> filling pressure is usually normal. <b>&gt; 14:</b> usually raised. ${K8(1252)}</li>
    <li><b>Limits to the interpretation of e′:</b> mitral stenosis, marked annular calcification, mitral prosthesis or ring, left bundle branch block, ventricular pacing, severe mitral regurgitation. ${K8(1252)}</li>
    <li><b>Direction of the wave:</b> in TOE s′ is negative and e′ and a′ are positive; in TTE it is the opposite. ${K8(1250)}</li>
  </ul>
  <p>The ASE approach reported in the book considers e′, mitral inflow, left atrial volume index and the peak velocity of the tricuspid regurgitant jet together if EF is preserved. If EF is low, the assessment starts with E:A. ${K8(1252)} An enlarged left atrium is a marker of long-standing high LVEDP. This guideline cannot be generalised to the perioperative period; TOE also cannot reliably measure left atrial size. ${K8(1252)} Clinical implications in older patients: <a href="#/dersler/klinik/20a">Lesson 20a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-debi">
  <h2>One diameter, one velocity: stroke volume and cardiac output</h2>
  <p class="intro">Think of the blood passing through the outflow tract with each beat as a cylinder: its base is the cross-sectional area (CSA) and its length is the velocity–time integral (VTI). ${K8('1252–1253')}</p>
  ${sekil('debi', 'Build the blood cylinder', `Change the LVOT diameter, VTI and heart rate: the cylinder, stroke volume and output are recalculated. ${K8(1253)}`, `Initial values are taken from the book. The Doppler envelope is schematic. ${K8(1253)}`)}
  <p>For stroke volume (SV): <b>SV = CSA × VTI</b> and <b>output = SV × heart rate</b>. VTI is the area under the Doppler envelope; it gives the distance travelled by an average blood cell in that beat, and is also called the "stroke distance". ${K8('1252–1253')}</p>
  ${tablo(['Step', 'TOE', 'TTE', 'Example from the book'], [
    ['LVOT diameter', 'ME aortic valve long axis', 'Parasternal long axis', `2.1 cm → 3.14 × (2.1/2)² = 3.46 cm² ${K8(1253)}`],
    ['LVOT VTI (PWD)', 'Deep TG long axis', 'A5C', `17.6 cm → SV ≈ 61 mL ${K8(1253)}`],
    ['Heart rate', '', '', `76/min → output ≈ 4.6 L/min ${K8(1253)}`]
  ])}
  <p><b>Where are errors made?</b> With VTI constant, stroke volume is proportional to the square of the diameter. The Doppler beam may not be well aligned with flow. The diameter and the velocity may have been measured at different anatomical sites; both should be taken at the same site. ${K8(1253)}</p>
  <p>Agreement with thermodilution is debated: some authors find it good, others argue that the two methods cannot be used interchangeably. There is stronger evidence for using echocardiography to track the cardiac output <b>trend</b> over time. ${K8(1253)}</p>
  <h3>The continuity principle</h3>
  <p>Stroke volume is the same immediately upstream of a narrow orifice and at the orifice: <b>CSA₁ × VTI₁ = CSA₂ × VTI₂</b>. You measure three and find the fourth. The area of a stenosed valve, a prosthetic valve and a regurgitant orifice is calculated this way. ${K8('1253–1254')} <a href="#/dersler/fizik/23">Ultrasound physics</a> · <a href="#/dersler/fizik/05b">The Doppler effect</a> · <a href="#/dersler/klinik/23a">Ultrasound in nerve blocks</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-darlik">
  <h2>From velocity to gradient: measuring aortic stenosis</h2>
  <p class="intro">Echocardiography cannot measure pressure directly; it measures velocity and estimates the pressure difference with the Bernoulli equation. ${K8(1254)}</p>
  ${sekil('bernoulli', 'The gradient increases with the square of jet velocity', `Change the velocity at the valve and proximal to it: the Doppler envelope deepens, and the gradient and the grade of stenosis change. ${K8(1252)} ${K8(1254)}`, `The envelope is schematic; equation ${K8(1254)}, grades ${K8(1252)}`)}
  <p><b>ΔP = 4 (V₂² − V₁²)</b>. V₂ is the peak velocity at the valve and V₁ the peak velocity just proximal to it. V₁ is usually very small and the equation becomes <b>ΔP = 4V²</b>. If V₁ exceeds 1.5 m/s, it must be taken into account. ${K8(1254)}</p>
  <p>In the book's example, continuous-wave Doppler in the deep TG view gives a peak velocity of 452 cm/s: peak gradient 82 and mean gradient 53 mmHg, i.e. severe stenosis. The mean gradient is the average of the instantaneous gradients throughout systole and is found by tracing the envelope. ${K8(1254)}</p>
  ${tablo(['Aortic stenosis', 'Mild', 'Moderate', 'Severe'], [
    ['Peak velocity (m/s)', '2.6–2.9', '3.0–4.0', `≥ 4.0 ${K8(1252)}`],
    ['Mean gradient (mmHg)', '&lt; 20', '20–40', `≥ 40 ${K8(1252)}`],
    ['Valve area (cm²)', '&gt; 1.5', '1.0–1.5', `&lt; 1.0 ${K8(1252)}`],
    ['Indexed valve area (cm²/m²)', '&gt; 0.85', '0.6–0.85', `&lt; 0.6 ${K8(1252)}`]
  ])}
  <p>In the table, the moderate and severe ranges overlap at the boundary. Because of the ≥ sign in the severe column, 4.0 m/s and 40 mmHg fall in the severe range for the respective criterion. ${K8(1252)}</p>
  <p>In a small patient the area is indexed to body surface area; a small area may then represent only moderate stenosis. Indexing at a very large body surface area is debated. ${K8(1252)}</p>
  <h3>When the numbers disagree</h3>
  <ul>
    <li><b>Echocardiography versus catheterisation.</b> Echocardiography reports the peak <em>instantaneous</em> pressure gradient, whereas catheterisation gives the difference between the peak left ventricular and aortic pressures (peak-to-peak). ${K8(1252)}</li>
    <li><b>Area versus mean gradient.</b> When they are discordant, left ventricular function, stroke volume and flow reserve are assessed. The dimensionless index and 3D planimetry are supportive. ${K8(1252)}</li>
    <li><b>General anaesthesia.</b> The gradient may make the stenosis look milder. ${K8(1252)}</li>
    <li><b>High output.</b> A high gradient may reflect output, not stenosis. ${K8(1252)}</li>
    <li><b>Continuity equation.</b> Geometric assumptions can make the calculated area smaller than it is. ${K8(1252)}</li>
  </ul>
  <p><b>In mitral stenosis</b> the gradient, planimetry and pressure half-time are recommended; the continuity equation and PISA give additional information. ${K8(1252)} Anaesthesia for stenotic lesions: <a href="#/dersler/klinik/03e">mitral</a>, <a href="#/dersler/klinik/03f">aortic</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-basinc">
  <h2>Chamber pressures: first the IVC, then the jet</h2>
  <p class="intro">The velocity of a regurgitant or shunt jet gives the pressure difference between two chambers; add the pressure of the receiving chamber and you find that of the source chamber. ${K8(1254)}</p>
  ${sekil('basinc', 'From IVC diameter to pulmonary artery pressure', `Change the IVC diameter, the diameter on inspiration and the tricuspid jet velocity: right atrial pressure and pulmonary artery systolic pressure are estimated. ${K8('1254–1255')}`, `Estimating RAP from the IVC applies to spontaneous breathing only. The Doppler trace is schematic. ${K8('1254–1255')}`)}
  <h3>1. Right atrial pressure (RAP)</h3>
  <p>In a spontaneously breathing patient, the largest IVC diameter in expiration and the smallest in inspiration ("sniff" manoeuvre) are measured: <b>cIVC = (D<sub>max</sub> − D<sub>min</sub>) / D<sub>max</sub> × 100</b>. ${K8(1254)}</p>
  ${tablo(['IVC diameter', 'cIVC', 'RAP (range), mmHg'], [
    ['≤ 2.1 cm', '&gt; 50%', `<b>3</b> (0–5), normal ${K8(1254)}`],
    ['≤ 2.1 cm', '&lt; 50%', `<b>8</b> (5–10), moderate ${K8(1254)}`],
    ['&gt; 2.1 cm', '&gt; 50%', `<b>8</b> (5–10), moderate ${K8(1254)}`],
    ['&gt; 2.1 cm', '&lt; 50%', `<b>15</b> (10–20), high ${K8(1254)}`]
  ])}
  <p>In intermediate cases, use secondary signs of raised RAP to adjust the estimate downwards or upwards. ${K8(1254)}</p>
  <h3>2. Source chamber pressure = 4V² + receiving chamber pressure</h3>
  <p>Pulmonary artery systolic pressure (PASP) can be estimated from the peak velocity of the tricuspid regurgitant jet. ${K8(1254)} In the modified bicaval ME view, align continuous-wave Doppler with the jet. For right ventricular systolic pressure (RVSP): <b>RVSP = 4V² + RAP</b>. If there is no right ventricular outflow obstruction or pulmonary stenosis, RVSP and PASP are taken as equal. Example: 213 cm/s → 18 mmHg + RAP. ${K8(1255)}</p>
  <p><b>mPAP = 0.61 × PASP + 2 mmHg</b>. The book defines pulmonary hypertension as mPAP ≥ 25 mmHg; this corresponds to a PASP of about 38 mmHg. mPAP can also be estimated from the peak velocity of pulmonary regurgitation. ${K8(1254)}</p>
  <div class="note plain"><b>Atlas note.</b> The book gives the threshold for pulmonary hypertension as mPAP ≥ 25 mmHg. ${K8(1254)} The current ESC/ERS definition (2022) is mPAP &gt; 20 mmHg measured at rest by right heart catheterisation.</div>
  <p>All these measurements come together in shock. Echocardiography distinguishes the mechanism (cardiogenic, hypovolaemic, distributive, obstructive) and follows the response to treatment serially. Most clinicians rely on visual assessment in this situation. Quantitative measurements are also valuable in trained hands. ${K8(1254)} Continued: <a href="#/dersler/klinik/35b">Lesson 35b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Mark each statement as true or false, independently of the others.</p>
  <div data-viz="mtf" data-q="kl35a-1"></div>
  <div data-viz="mtf" data-q="kl35a-2"></div>
  <div data-viz="mtf" data-q="kl35a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl35a-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>In non-cardiac surgery, unexplained, life-threatening haemodynamic instability persists. Explain the indication for TOE and the effect of Barrett's oesophagus on your decision. If you suspect aortic stenosis, which measurements do you make? ${K8(1242)} ${K8(1252)}</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>Indication.</b> In non-cardiac surgery, persistent, unexplained, life-threatening instability is an indication for TOE. ${K8(1242)}</li>
    <li><b>Risk.</b> Barrett's oesophagus is a relative contraindication. Weigh benefit against harm; do not advance the probe if there is a stricture, diverticulum, tumour, oesophageal laceration, history of oesophagectomy, active upper gastrointestinal bleeding or perforation. ${K8(1242)}</li>
    <li><b>Alternative.</b> If the window is favourable, FoCUS: PLAX, PSAX, A4C, S4C and SIVC. Ask a brief question about whether an abnormality is present or absent; if an abnormality is found or clinical suspicion persists, request a comprehensive examination. ${K8(1245)}</li>
    <li><b>First look.</b> If you choose TOE, use the 11 basic views to assess left ventricular systolic wall thickening, the right-to-left ventricular size ratio (about two-thirds), septal shape and the valves. ${K8('1243–1247')}</li>
    <li><b>Aortic valve.</b> If you see a thickened leaflet with restricted opening, measure velocity using continuous-wave Doppler in the deep TG view. Peak velocity ≥ 4 m/s, mean gradient ≥ 40 mmHg and valve area &lt; 1 cm² are consistent with severe stenosis. ${K8(1248)} ${K8(1252)} ${K8(1254)}</li>
    <li><b>Interpretation.</b> Under anaesthesia, the gradient can make stenosis look milder, and the colour jet can make mitral regurgitation look milder. If gradient and area disagree, look at left ventricular function, stroke volume and flow reserve. ${K8(1249)} ${K8(1252)}</li>
    <li><b>Follow-up.</b> Measure stroke volume serially by multiplying the LVOT cross-sectional area by the VTI; rely on the trend more than a single value, and follow the response to treatment this way. ${K8('1253–1254')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the cylinder: base π(d/2)², length VTI. With 2.1 cm, 17.6 cm and 76/min, find 4.6 L/min. ${K8(1253)} Beside it, add normal, impaired relaxation, pseudonormal and restrictive mitral inflow as four small E–A pairs. ${K8(1251)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) How do you distinguish pseudonormal flow from normal? ${K8('1251–1252')} (2) How do you calculate PASP from the tricuspid jet, and when is it invalid? ${K8('1254–1255')} (3) How does the timing of septal flattening distinguish volume overload from pressure overload? ${K8(1247)} (4) Why is TAPSE interpreted with caution after cardiac surgery? ${K8(1251)} (5) Why epiaortic ultrasound for ascending aortic atheroma? ${K8('1243–1245')}</div>
</section>

<section class="wrap blk ders-sec" id="kl35a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>TOE in adult open-heart and thoracic aortic surgery, if there is no contraindication; in non-cardiac surgery, TOE for unexplained, persistent, life-threatening instability. ${K8(1242)}</li>
    <li>The basic examination has 11 views and the comprehensive examination 28; in a large series, 1.4% of patients had complications possibly related to TOE. ${K8(1243)}</li>
    <li>FoCUS: three windows, five views, a yes–no answer. Clinical suspicion may persist despite a negative result. ${K8('1245–1246')}</li>
    <li>If the left ventricle is most obviously D-shaped in diastole, this indicates volume overload. If the D shape is most pronounced at end-systole, it indicates pressure overload. ${K8(1247)}</li>
    <li>Abnormal in the right ventricle: FAC &lt; 35%, TAPSE &lt; 17 mm, s′ &lt; 9.5 cm/s. ${K8(1251)}</li>
    <li>Even if E:A looks normal, a low e′ and a mean E:e′ above 14 suggest high filling pressure. ${K8('1251–1252')}</li>
    <li>SV = CSA × VTI. If the proximal velocity can be neglected, ΔP = 4V². If there is no right ventricular outflow obstruction or pulmonary stenosis, PASP ≈ 4V² + RAP (V is the peak velocity of the tricuspid regurgitant jet). ${K8('1252–1255')}</li>
    <li>Under general anaesthesia, the severity of mitral regurgitation and aortic stenosis can be underestimated. ${K8(1249)} ${K8(1252)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="35a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/34c">← Viscoelastic coagulation tests (TEG/ROTEM algorithm), TXA, factor concentrates and emergency anticoagulant reversal</a>
    <a href="#/dersler/klinik/35b">Next: Emergency echocardiography (Rescue Echo: hypovolaemia, SAM, tamponade, PE), perioperative FoCUS and fluid responsiveness (ΔIVC/ΔSVC) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler });

  VERI.sorular['kl35a-1'] = soru(1,
    'Which of the following are true about perioperative TOE and focused cardiac ultrasound (FoCUS)?',
    'K8 C1 B37 · Indications, safety and image acquisition', [
      { t: 'Oesophageal varices are an absolute contraindication to TOE.', d: false,
        n: 'False. Oesophageal varices are a relative contraindication. Absolute contraindications include diverticulum, laceration, stricture, tumour, active upper gastrointestinal bleeding, history of oesophagectomy and perforated viscus [[K8 C1 s. 1242]].' },
      { t: 'Persistent, unexplained, life-threatening haemodynamic instability in non-cardiac surgery is an indication for TOE.', d: true,
        n: 'True. The guideline regards TOE as indicated in this situation [[K8 C1 s. 1242]].' },
      { t: 'The basic perioperative TOE examination consists of 28 views.', d: false,
        n: 'False. The basic examination comprises 11 views. The comprehensive examination comprises 28 views, including these 11 [[K8 C1 s. 1243]].' },
      { t: 'When FoCUS detects no pathology, a comprehensive echocardiogram is not needed even if clinical suspicion of heart disease persists.', d: false,
        n: 'False. If clinical suspicion persists, a comprehensive echocardiogram should be performed even after a negative FoCUS [[K8 C1 s. 1245]].' },
      { t: 'The subcostal four-chamber view can be obtained without interrupting chest compressions.', d: true,
        n: 'True. This feature makes it useful in cardiac arrest [[K8 C1 s. 1247]].' }
    ]);

  VERI.sorular['kl35a-2'] = soru(2,
    'Which of the following are true about the echocardiographic assessment of ventricular function?',
    'K8 C1 B37 · Systolic and diastolic function', [
      { t: 'A TAPSE of 14 mm measured by TTE is consistent with right ventricular systolic dysfunction.', d: true,
        n: 'True. The threshold is 17 mm; a smaller value is consistent with systolic dysfunction [[K8 C1 s. 1251]].' },
      { t: 'In right ventricular pressure overload, septal flattening is most marked at end-systole.', d: true,
        n: 'True. In pressure overload the flattening is present throughout the cycle and peaks at end-systole; in volume overload it occurs mainly in mid-to-late diastole [[K8 C1 s. 1247]].' },
      { t: 'In grade 1 diastolic dysfunction, the transmitral E:A ratio is above 2.', d: false,
        n: 'False. In grade 1, E is smaller than A; a ratio above 2 is a finding of the restrictive pattern (grade 3) [[K8 C1 s. 1251]].' },
      { t: 'Global longitudinal strain can reveal systolic dysfunction before the EF falls.', d: true,
        n: 'True. Strain can be impaired before the EF falls. In normal systolic function a value of about −20% or more negative is expected [[K8 C1 s. 1249]].' },
      { t: 'A normal EF in significant valvular regurgitation proves that myocardial contractility is normal.', d: false,
        n: 'False. In these patients the EF may remain normal even though contractility is reduced and cardiac output is low [[K8 C1 s. 1249]].' }
    ]);

  VERI.sorular['kl35a-3'] = soru(3,
    'Which of the following are true about Doppler measurements of valves and pressures?',
    'K8 C1 B37 · Valve function and haemodynamic measurements', [
      { t: 'Visual estimation of the colour Doppler jet area is a reliable way to determine the severity of mitral regurgitation.', d: false,
        n: 'False. The size of the jet area depends on technical and haemodynamic factors, and visual estimation is unreliable [[K8 C1 s. 1249]].' },
      { t: 'At the aortic valve, a peak velocity of 5 m/s corresponds to a peak gradient of 100 mmHg by the simplified Bernoulli equation.', d: true,
        n: 'True. ΔP = 4V² = 4 × 5² = 100 mmHg [[K8 C1 s. 1254]].' },
      { t: 'With VTI constant, the calculated stroke volume is directly proportional to the square of the LVOT diameter.', d: true,
        n: 'True. Since SV = π(d/2)² × VTI, doubling the diameter quadruples the volume calculated with the same VTI [[K8 C1 s. 1253]].' },
      { t: 'In a spontaneously breathing patient, an IVC of 2.5 cm that narrows by less than 50% on inspiration suggests high right atrial pressure.', d: true,
        n: 'True. If the diameter is above 2.1 cm and collapsibility is below 50%, the estimate is 15 (10–20) mmHg [[K8 C1 s. 1254]].' },
      { t: 'Holodiastolic flow reversal in the descending aorta at a sustained velocity above 20 cm/s is specific for severe aortic regurgitation.', d: true,
        n: 'True. The corresponding finding is systolic flow reversal in the pulmonary vein for mitral regurgitation and in the hepatic vein for tricuspid regurgitation [[K8 C1 s. 1252]].' }
    ]);
})();
