VERI.sorular = VERI.sorular || {};
VERI.sorular['kl02a-1'] = {
  no: 1, kok: 'Voice change and the airway', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 566–568]]',
  onermeler: [
    {t:'The motor nerve of the cricothyroid muscle is the recurrent laryngeal nerve.', d:false, n:'The cricothyroid muscle is supplied by the external branch of the superior laryngeal nerve. [[K7 s. 567]]'},
    {t:'The posterior cricoarytenoid muscle opens the vocal cords.', d:true, n:'The posterior cricoarytenoid abducts the vocal cords, and the lateral cricoarytenoid is their principal adductor. [[K7 s. 567]]'},
    {t:'Acute bilateral recurrent laryngeal nerve palsy can cause stridor.', d:true, n:'If the superior branches are intact, the unopposed tension of the cricothyroids can make breathing difficult. [[K7 s. 568]]'},
    {t:'In bilateral vagal injury the vocal cords stay tense.', d:false, n:'With loss of both motor pathways the cords are lax and in the intermediate position. [[K7 s. 568]]'},
    {t:'General sensation of the posterior third of the tongue is carried by the lingual nerve.', d:false, n:'In this region cranial nerve IX carries both general sensation and taste. [[K7 s. 566]]'}
  ]
};
VERI.sorular['kl02a-2'] = {
  no: 2, kok: 'Examination and oxygen reserve', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 570–571]] [[K7 s. 577]]',
  onermeler: [
    {t:'In an adult, an interincisor distance of at least 3 cm is desirable.', d:true, n:'The desired mouth opening is 3 cm or more. [[K7 s. 570]]'},
    {t:'In Mallampati IV, the soft palate is seen.', d:false, n:'In class IV only the hard palate is visible. [[K7 s. 571]]'},
    {t:'Being unable to bite the upper lip with the lower incisors suggests difficult intubation.', d:true, n:'Being able to bite beyond the lower border of the upper lip suggests easier intubation. [[K7 s. 571]]'},
    {t:'Pregnancy can reduce apnoea tolerance by altering both oxygen demand and oxygen reserve.', d:true, n:'In pregnancy, oxygen consumption increases and functional residual capacity decreases. [[K7 s. 577]]'},
    {t:'Apnoeic oxygenation requires an open pathway through which gas can reach the lungs.', d:true, n:'When alveolar pressure falls, oxygen can be drawn in through an open airway. [[K7 s. 577]]'}
  ]
};
VERI.sorular['kl02a-3'] = {
  no: 3, kok: 'Bag, mask and adjuncts', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 574–580]]',
  onermeler: [
    {t:'High circuit pressure with no chest rise primarily suggests a leak around the mask.', d:false, n:'With this combination, look for obstruction in the airway or the tubing. [[K7 s. 578]]'},
    {t:'An adult Guedel No. 4 is usually 90 mm long.', d:true, n:'The small, medium and large adult sizes are 80, 90 and 100 mm respectively. [[K7 s. 574]]'},
    {t:'When lifting the jaw, pressure is applied to the soft tissue under the mandible.', d:false, n:'The fingers rest on the bony part of the mandible. [[K7 s. 578]]'},
    {t:'Valve-type obstruction during expiration can resolve if the jaw thrust is released in this phase.', d:true, n:'Relaxing the manoeuvre during expiration can ease the escape of gas. [[K7 s. 579]]'},
    {t:'With prolonged mask application, branches of the trigeminal nerve can be compressed.', d:true, n:'Prolonged pressure can injure trigeminal or facial branches. [[K7 s. 579–580]]'}
  ]
};

// Her seçimin açıklaması [ad, metin]; şekil kurulmadan önce de okunabilir.
const KL02A_SECIM = {
  rutin: [
    ['Assessment','The airway is assessed before every anaesthetic procedure; the aim is effective ventilation, with or without a tube. [[K7 s. 570]] If difficult intubation is expected, a flexible fibreoptic bronchoscope should be immediately accessible; it need not be in the room for every routine intubation. [[K7 s. 574]]'],
    ['Equipment check','For general anaesthesia, the next step is to check that the equipment to be used in the procedure is at hand and working. [[K7 s. 569]] The items on the tray (except the fibreoptic bronchoscope, shown with a dashed frame) are routinely kept ready. [[K7 s. 573–574]]'],
    ['Position and O₂','In the routine sequence, denitrogenation follows positioning. [[K7 s. 569]] Giving oxygen by mask for a few minutes washes the nitrogen out of the FRC. [[K7 s. 577]]'],
    ['Bag and mask','In most cases the first method of ventilation is bag and mask; the approach differs in rapid-sequence or planned awake intubation. [[K7 s. 577]] An oral or nasal airway helps keep the airway open. [[K7 s. 579]]'],
    ['Tube or LMA','If needed, the trachea is intubated or a laryngeal mask is placed. [[K7 s. 569]] Laryngoscopes, tubes of different sizes, a stylet and a bougie, together with alternatives to tracheal tubes, are the equipment for this step. [[K7 s. 573–574]]'],
    ['Confirmation','Confirming placement is a separate step, and extubation comes at the end of the routine sequence. [[K7 s. 569]] Persistent detection of exhaled CO₂ by capnography is the best confirmation of tracheal placement but does not exclude bronchial intubation. [[K7 s. 563]]']
  ],
  sinir: [
    ['Intact','The posterior cricoarytenoid muscle abducts the vocal cords. Their principal adductor is the lateral cricoarytenoid. [[K7 s. 567]] The cricothyroid muscle is supplied by the external branch of the superior laryngeal nerve, and the other intrinsic muscles by the recurrent laryngeal nerve. [[K7 s. 567]] In the figure the cords open in inspiration.'],
    ['Unilateral RLN injury','When one recurrent laryngeal nerve is damaged, the vocal cord on that side is paralysed and the quality of the voice changes. [[K7 s. 568]]'],
    ['Bilateral RLN injury','If the superior laryngeal nerves are working, the muscle activity that would balance the tension of the cricothyroids is lost; acute bilateral palsy can cause stridor and respiratory distress. [[K7 s. 568]] In chronic bilateral loss, adaptive mechanisms such as atrophy of the laryngeal muscles make airway problems less frequent. [[K7 s. 568]]'],
    ['Bilateral SLN injury','Denervation of a single cricothyroid muscle produces very subtle findings. [[K7 s. 567]] In bilateral superior laryngeal palsy the voice may be hoarse or tire quickly, but airway control is preserved. [[K7 s. 567–568]]'],
    ['Bilateral vagal injury','When the superior and recurrent branches are lost together, the cords are lax and in the intermediate position, as after suxamethonium. [[K7 s. 568]] Although speech is severely impaired, airway control is rarely a problem. [[K7 s. 568]]']
  ],
  damak: [
    ['I','In class I, the whole palatal arch and the faucial pillars on both sides are seen down to their bases. [[K7 s. 571]]'],
    ['II','In class II, only the upper part of the pillars is seen and most of the uvula is in view. [[K7 s. 571]]'],
    ['III','In class III, the visible structures are limited to the hard palate and soft palate. [[K7 s. 571]]'],
    ['IV','In class IV, only the hard palate is seen. [[K7 s. 571]] A class III or IV view in the seated patient suggests that a grade III or IV view may be encountered at laryngoscopy. [[K7 s. 570–571]]']
  ],
  ultrason: [
    ['Ring','If you have a transverse section of the trachea in front of you, first find the cartilage, then look at the anechoic area behind it. [[K7 s. 572]] The black area is the shadow produced when the ultrasound beam is attenuated as it passes through the dense cartilage of the tracheal ring. [[K7 s. 572]]'],
    ['Tracheal passage','As the tube advances, focus on where movement occurs beneath the probe rather than relying on a single still image. [[K7 s. 572–573]] Real-time movement is most often seen in the slightly bright area just deep to the tracheal cartilage. [[K7 s. 572–573]]'],
    ['Oesophageal passage','The oesophagus is seen behind and beside the trachea. [[K7 s. 573]] In the proximal oesophagus, two parallel echogenic lines are the inner and outer walls of the tube passing through the lumen. [[K7 s. 573]]']
  ],
  kanul: [
    ['Loss of tone','Under anaesthesia, when the tone of muscles such as genioglossus falls, the tongue and epiglottis drop onto the posterior pharyngeal wall; gas coming through the nasal route cannot advance. [[K7 s. 574]]'],
    ['Jaw thrust','Repositioning the head, lifting the chin or thrusting the jaw forward are the preferred methods of opening the airway. [[K7 s. 574]]'],
    ['Oral airway','The curved part of the oral airway follows the tongue; by holding the tongue and epiglottis away from the posterior pharyngeal wall, it leaves a passage for air between these structures and the pharyngeal wall. [[K7 s. 575]] Adult sizes are 80, 90 and 100 mm (Guedel No. 3, 4, 5). [[K7 s. 574]]'],
    ['Nasal airway','The lubricated airway advances along the floor of the nasal passage; once in place, its distal tip lies just above the epiglottis. [[K7 s. 575]] Its length is estimated from the distance between the nostril and the opening of the external auditory meatus; it is about 2–4 cm longer than the oral airway. [[K7 s. 575]]']
  ],
  rampa: [
    ['Sniffing','The sniffing position brings the oral and pharyngeal axes closer to alignment. Positioning the patient correctly from the outset makes airway manipulation much easier. [[K7 s. 576]]'],
    ['Suspected cervical spine pathology','If cervical spine pathology is suspected, the head is kept neutral and the neck stabilised in line until an appropriate specialist has reviewed the relevant radiographs and cleared the cervical spine. [[K7 s. 576–577]]'],
    ['Obese: 30° ramp','The morbidly obese patient is placed on a ramp inclined upwards at 30°. [[K7 s. 577]]'],
    ['Obese: lying flat','In the morbidly obese patient, lying supine reduces functional residual capacity (FRC); if ventilation is impaired, oxygen falls faster. [[K7 s. 577]]']
  ],
  rezerv: [
    ['No O₂ flow','Taking the normal FRC as 2 L, preoxygenation can fill up to 90% of this volume with oxygen; since normal consumption is 200–250 mL/min, the book gives roughly 5–8 minutes of extra reserve; if ventilation is delayed after induction, being able to tolerate apnoea for longer increases safety. [[K7 s. 577]] Sepsis and pregnancy increase consumption; morbid obesity, pregnancy and ascites reduce the FRC; the time to desaturation is shortened. [[K7 s. 577]]'],
    ['100% O₂ flow','More oxygen passes from the FRC into the blood than carbon dioxide comes from the blood into the alveolus; the negative pressure produced in the alveolus draws oxygen into the lung. [[K7 s. 577]] With an open airway and a flow of 100% oxygen, arterial saturation can be maintained for longer even without ventilation. [[K7 s. 577]]']
  ],
  maske: [
    ['Path of the gas','Oxygen or anaesthetic gas from the circuit reaches the mask through the right-angled connector and the 22 mm port, and from there the patient. [[K7 s. 575]] The transparent mask lets you see condensation during expiration and spot any vomit immediately. [[K7 s. 575]] A head strap can be attached to the hooks around the port. [[K7 s. 575]]'],
    ['Leak','The contour of the cushioned edge adapts to different face shapes. [[K7 s. 575]] When there is a marked leak at the edge, the reservoir bag may keep deflating even with the pressure-limiting valve closed. [[K7 s. 578]]'],
    ['Dead space','The gas between the mask body and the face is the apparatus dead space. The shallow body of the paediatric Rendell–Baker–Soucek mask minimises this dead space. [[K7 s. 575–576]]']
  ],
  tutus: [
    ['One hand','The left thumb and index finger press the mask onto the face, and the right hand squeezes the bag. [[K7 s. 578]] The middle and ring fingers grip the bony mandible, a hold that eases extension at the atlanto-occipital joint; the most important movement for opening the airway is to lift the jaw forward with the little finger beneath the angle of the mandible. [[K7 s. 578]]'],
    ['Two hands','While the thumbs hold the mask down, the fingertips or knuckles bring the mandible forward; an assistant squeezes the bag, or the ventilator of the machine is used. [[K7 s. 579]]'],
    ['Wrong place','Finger pressure should be applied to the bony mandible, not to the nearby soft tissues. [[K7 s. 578]] In the figure, pressure on soft tissue pushes the tongue back and closes the airway.']
  ],
  sorun: [
    ['Normal','If the airway is open, the chest rises when the bag is squeezed. [[K7 s. 580]] With effective ventilation, end-tidal CO₂ is detected and misting is seen in the transparent mask. [[K7 s. 580]] Positive pressure with a mask is normally limited to 20 cmH₂O. [[K7 s. 579]]'],
    ['Bag deflating','If the reservoir bag keeps deflating while the adjustable pressure-limiting (APL) valve is closed, this usually indicates a significant gas leak around the mask. [[K7 s. 563]] [[K7 s. 578]]'],
    ['High pressure','If the chest rises very little and breath sounds are barely audible despite the rise in pressure, the obstruction may be in the airway or the circuit tubing. [[K7 s. 578]]'],
    ['No exhalation','Obstruction at expiration may be due to excessive mask pressure or to the one-way valve effect of the jaw thrust. [[K7 s. 579]] In the first, reduce the mask pressure; in the second, release the jaw thrust during expiration. [[K7 s. 579]]']
  ]
};
const KL02A_DERECE = [
  'A grade I laryngoscopic view gives a full view of the vocal cords and the opening between them. [[K7 s. 570]]',
  'In grade II, only a part of the glottis is seen. [[K7 s. 570]]',
  'In grade III, the epiglottis is seen but the vocal cords are not. [[K7 s. 570]]',
  'In grade IV, even the epiglottis cannot be made out. [[K7 s. 570]]'
];
const KL02A_BASLIK = {
  tutus:'Forces on the mask and mandible', ultrason:'Trachea and oesophagus in transverse section',
  rutin:'Which equipment is used at each stage of the routine sequence?', sinir:'Which nerve, which vocal cord position?', damak:'Oral examination and laryngoscopic view',
  kanul:'When the tongue falls back: jaw thrust, oral and nasal airways', maske:'Path of the gas in the mask', rampa:'Sniffing, neutral head and 30° ramp',
  rezerv:'How long does the oxygen store in the FRC last in apnoea?', sorun:'Identifying the cause from bag behaviour, circuit pressure and chest movement'
};
const KL02A_DIP = {
  rutin:'Schematic equipment drawings; list K7 s. 573–574. Dashed frame: only when difficult intubation is expected. [[K7 s. 574]]',
  sinir:'Schematic laryngoscopic view; the cord positions are qualitative. [[K7 s. 567–568]]',
  damak:'Schematic view of the mouth and larynx; Mallampati classes and laryngoscopic grades K7 s. 570–571.',
  ultrason:'Schematic transverse neck image; the oesophagus lies behind and beside the trachea. The thyroid and strap muscles are added schematically as landmarks. [[K7 s. 572–573]]',
  kanul:'Schematic midsagittal section; anterior is on the left. [[K7 s. 574–575]]',
  rampa:'Schematic section and FRC indicator; the only numerical value is the 30° ramp; the pillow is schematic. [[K7 s. 576–577]]',
  rezerv:'Rough calculation: FRC × O₂ fraction ÷ consumption, assuming linear consumption. The green band is the 5–8 min of extra reserve the book gives for a normal patient; the dashed room-air (21%) line is for comparison and is not in the book. [[K7 s. 577]]',
  maske:'Schematic mask section; 22 mm port and parts K7 s. 575–576.',
  tutus:'Schematic force arrows; one- and two-handed holds K7 s. 578–579.',
  sorun:'Schematic circuit; gauge values are qualitative, only the 20 cmH₂O limit is from the book. [[K7 s. 578–580]]'
};
const KL02A_RESIM = {
  kanul: ['Compare oral and nasal airways. [[K7 s. 574–575]]',
    'The curved part follows the tongue; by holding the tongue and epiglottis away from the posterior pharyngeal wall, it leaves an air passage. [[K7 s. 575]] Adult sizes are 80, 90 and 100 mm. [[K7 s. 574]]',
    'Its length is estimated from the distance between the nostril and the opening of the external auditory meatus; it is about 2–4 cm longer than the oral airway. [[K7 s. 575]]',
    'It advances along the floor of the nasal passage; once in place, the distal tip lies just above the epiglottis. [[K7 s. 575]]'],
  maske: ['Pick out the port, the body and the edge. [[K7 s. 575]]',
    'A right-angled connector is fitted to the 22 mm port; gas from the circuit reaches the mask by this route. [[K7 s. 575]]',
    'The transparent mask lets you see condensation from humid expired gas and any vomit. [[K7 s. 575]] Absence of misting on the mask is a sign of ineffective ventilation. [[K7 s. 580]]',
    'The contour of the edge adapts to face shapes. [[K7 s. 575]] With a marked leak, the bag deflates even with the APL closed. [[K7 s. 578]]'],
  rampa: ['Examine the orientation of the head and trunk relative to the table in the morbidly obese patient. [[K7 s. 577]]',
    'The support rises towards the head end; for the morbidly obese patient the book recommends a ramp inclined upwards at 30°. [[K7 s. 577]]',
    'Lying supine reduces FRC; if ventilation stops, oxygen falls faster. [[K7 s. 577]]']
};
const kl02aResim = (id) => `<div class="viz"><div class="viz-head"><h3>${KL02A_BASLIK[id]}${typeof document !== 'undefined' && document.documentElement.lang === 'en' ? ' · image' : ' · resim'}</h3></div><div data-viz="kl02a_${id}_res">${KL02A_RESIM[id].map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite">${KL02A_RESIM[id][0]}</p></div>`;
const kl02aSekil = (id) => `<div class="viz"><div class="viz-head"><h3>${KL02A_BASLIK[id]}</h3></div><div data-viz="kl02a_${id}">${KL02A_SECIM[id].map(s => '<p><b>'+s[0]+'</b> · '+s[1]+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${KL02A_DIP[id]}</p></div>`;
const KL02A_NAV = [['plan','Preparation'],['anatomi','Anatomy'],['muayene','Assessment'],['kanul','Airways'],['pozisyon','Position'],['oksijen','Oxygen reserve'],['maske','Mask technique'],['sorun','Troubleshooting'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/klinik/02a'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 2 · Lesson 02a', baslik:'Airway anatomy, assessment, preoxygenation and mask ventilation',
  lede:'The mask covers the face but the chest does not rise. How do the behaviour of the bag, the circuit pressure and the breath sounds change your next step?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL02A_NAV.map(([id,ad],i)=>'<button type="button" data-scroll="kl02a-'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl02a-plan"><h2>Before you open the airway</h2>
<p class="intro">While trying to predict difficult intubation at the first examination, keep the real goal in mind: it must be possible to ventilate the patient effectively, with or without a tube. [[K7 s. 570]]</p>
<ol class="kl02a-dizi"><li>Assessment</li><li>Preparation and equipment check</li><li>Position</li><li>Preoxygenation (denitrogenation)</li><li>Bag-and-mask ventilation</li><li>Tracheal intubation or laryngeal mask, if needed</li><li>Confirmation of placement</li><li>Extubation [[K7 s. 569]]</li></ol>
${kl02aSekil('rutin')}
<h3>Which equipment should be within reach?</h3>
<ul><li><b>Oxygen and ventilation.</b> An oxygen source, a bag and face mask, and suction equipment to clear secretions when needed should be ready. [[K7 s. 573–574]]</li>
<li><b>Airway management options.</b> Besides the direct laryngoscope and the video laryngoscope, endotracheal tubes (ETT) of different sizes, a stylet and a bougie should be available. [[K7 s. 573–574]] Oral, nasal and supraglottic airways are the options other than a tube. [[K7 s. 574]]</li>
<li><b>Monitoring and venous access.</b> A pulse oximeter, a CO₂ detector (preferably a capnometer showing the waveform), a stethoscope, blood pressure and ECG monitors, fixation tape and intravenous access are needed. [[K7 s. 574]]</li>
<li><b>Anticipated difficult intubation.</b> A flexible fibreoptic bronchoscope should be immediately accessible; it need not be in the room for every routine intubation. [[K7 s. 574]]</li></ul>
<details class="kl02a-detay"><summary>Which findings matter for safety after placement?</summary>
<p>The laryngeal mask partly protects the larynx against pharyngeal secretions but gives no protection against regurgitation of stomach contents. [[K7 s. 563]] Inflating the ETT cuff with the least air that prevents a leak during positive-pressure ventilation limits the pressure transmitted to the tracheal mucosa. [[K7 s. 563]]</p>
<p>The cuff should not be palpable above the cricoid; if it stays within the larynx for long, the risk of postoperative hoarseness and accidental extubation increases. [[K7 s. 563]]</p>
<p><b>In the oesophagus?</b> Unrecognised oesophageal intubation can have serious consequences. [[K7 s. 564]] See the tube tip pass through the cords, listen to both lungs during ventilation and check that there is no gurgling over the stomach. [[K7 s. 564]] Exhaled CO₂ analysis is the most reliable automated method; chest radiography, airway ultrasound or fibreoptic bronchoscopy can also be used to assess placement. [[K7 s. 564]]</p>
<p><b>In a main bronchus?</b> Continuous capnographic CO₂ is the best confirmation of tracheal entry, but the tube may have advanced into a bronchus. [[K7 s. 563]] The first clue is often a rise in peak inspiratory pressure. [[K7 s. 563]] Unilateral breath sounds, reduced bag compliance and failure to feel the cuff in the suprasternal notch while inflating it are also warning signs. [[K7 s. 564]] Unexpected hypoxia may be seen; at a high inspired oxygen concentration the oximeter is unreliable for this purpose. [[K7 s. 564]]</p>
<p>In laryngospasm, a patient trying to breathe against a closed airway can generate a very negative intrathoracic pressure; negative-pressure pulmonary oedema can develop, especially in a healthy patient. [[K7 s. 564]]</p></details></section>

<section class="wrap blk ders-sec" id="kl02a-anatomi"><h2>Sensation and movement along the airway</h2>
<p class="intro">The epiglottis covers the glottis, the opening of the larynx, during swallowing; the effects on voice and breathing depend on which nerve supplying the vocal cord muscles is damaged. [[K7 s. 565–568]]</p>
${kl02aSekil('sinir')}
<details class="kl02a-detay"><summary>Compare the nerve injuries side by side</summary>
<table><caption>Effects of laryngeal motor nerve injury by side and duration [[K7 s. 567–568]]</caption><thead><tr><th>Injury</th><th>Expected finding</th></tr></thead><tbody>
<tr><th>Unilateral superior laryngeal nerve injury</th><td>Loss of cricothyroid function on one side causes very few symptoms. [[K7 s. 567–568]]</td></tr>
<tr><th>Bilateral superior laryngeal nerve injury</th><td>There may be hoarseness or rapid tiring when speaking; airway control is maintained. [[K7 s. 568]]</td></tr>
<tr><th>Unilateral recurrent laryngeal nerve injury</th><td>Paralysis of the cord on the same side shows itself as hoarseness. [[K7 s. 568]]</td></tr>
<tr><th>Acute bilateral recurrent laryngeal nerve injury</th><td>If the superior laryngeal branches are intact, stridor and respiratory distress can develop. [[K7 s. 568]]</td></tr>
<tr><th>Chronic bilateral recurrent laryngeal nerve injury</th><td>Loss of voice (aphonia) may be seen; because of adaptation over time, airway problems are less frequent than with acute palsy. [[K7 s. 568]]</td></tr>
<tr><th>Unilateral vagal injury</th><td>Unilateral vagal injury causes hoarseness. [[K7 s. 568]]</td></tr>
<tr><th>Bilateral vagal injury</th><td>Aphonia may develop; because the lax cords remain in the intermediate position, airway control is usually preserved. [[K7 s. 568]]</td></tr>
</tbody></table></details>
<h3>From nose to carina</h3>
<p>The upper airway consists of the nose, mouth, pharynx, larynx, trachea and main bronchi. [[K7 s. 564]] The nose opens into the nasopharynx and the mouth into the oropharynx; these two routes, separated anteriorly by the palate, join behind in the pharynx. [[K7 s. 564]] The mouth and pharynx are also parts of the digestive tract; the laryngeal structures contribute to preventing aspiration into the trachea. [[K7 s. 564]]</p>
<p>The U-shaped fibromuscular pharynx extends from the skull base to the cricoid at the entrance of the oesophagus. [[K7 s. 564]] The nasopharynx, oropharynx and laryngopharynx are related anteriorly to the nasal cavity, mouth and larynx respectively. [[K7 s. 564–565]] The epiglottis at the base of the tongue is the functional border between the oropharynx and the hypopharynx. [[K7 s. 565]]</p>
<p>Of the nine cartilages of the larynx, held together by ligaments and muscles, the thyroid, cricoid and epiglottis are single; the arytenoid, corniculate and cuneiform cartilages are paired. [[K7 s. 565]] The thyroid cartilage shields the conus elasticus, which takes part in forming the vocal cords. [[K7 s. 565]]</p>
<p>The larynx receives its blood from branches of the thyroid arteries. [[K7 s. 568]] The superior thyroid artery, the first branch of the external carotid, runs along the lateral border of the membrane between the thyroid and the cricoid; its branch, the cricothyroid artery, crosses the upper part of the membrane. [[K7 s. 568–569]]</p>
<p>The trachea, which begins below the cricoid, has cartilaginous rings in its anterior wall and a membrane in its posterior wall. [[K7 s. 569]] The trachea ends at the carina, where it divides into the right and left main bronchi. [[K7 s. 569]]</p>
<h3>Which nerve supplies sensation to which surface?</h3>
<ul><li><b>Nose.</b> General sensation of the anterior mucosa is carried by the anterior ethmoidal branch of V1, and that of the posterior mucosa by the sphenopalatine branches of V2. [[K7 s. 566]] Smell is carried by cranial nerve I. [[K7 s. 566]]</li>
<li><b>Palate and pharynx.</b> The palatine nerves from V2 give sensory fibres to the upper and lower surfaces of the hard and soft palate. [[K7 s. 566]] Nerve IX also supplies the roof of the pharynx, the tonsils and the lower surface of the soft palate. [[K7 s. 566]]</li>
<li><b>Tongue.</b> In the anterior two thirds, general sensation is carried by the lingual branch of V3 and taste by branches of nerve VII. [[K7 s. 566]] In the posterior third the glossopharyngeal nerve carries both general sensation and taste. [[K7 s. 566]]</li>
<li><b>Epiglottis to trachea.</b> Below the epiglottis the vagus provides sensation; the internal branch of the superior laryngeal nerve carries sensation from between the epiglottis and the vocal cords, and its external branch is motor. [[K7 s. 567]] The innervation of the larynx below the cords and of the trachea comes from the recurrent laryngeal nerve. [[K7 s. 567]]</li></ul>
<p>The motor nerve of the laryngeal muscles is the recurrent laryngeal nerve; the only exception is the cricothyroid muscle, supplied by the external branch of the superior laryngeal nerve. [[K7 s. 567]] The posterior cricoarytenoid abducts the vocal cords and the principal adductor is the lateral cricoarytenoid; during phonation, several muscles work together. [[K7 s. 567]]</p>
<p>Examine the anatomical sections · <a href="#/dersler/anatomi/01a">Mouth, palate and nose</a> · <a href="#/dersler/anatomi/01b">Pharynx and swallowing</a> · <a href="#/dersler/anatomi/01c">Larynx</a> · <a href="#/dersler/anatomi/01d">Trachea and main bronchi</a></p></section>

<section class="wrap blk ders-sec" id="kl02a-muayene"><h2>Predicting difficulty at the bedside</h2>
<p class="intro">In the Mallampati examination you assess the size of the tongue relative to the oral cavity in the seated patient; the more the tongue covers the pharyngeal structures, the more difficult intubation may be. [[K7 s. 570–571]]</p>
${kl02aSekil('damak')}
<ul><li><b>Mouth opening.</b> In an adult, an interincisor distance of 3 cm or more is desirable. [[K7 s. 570]]</li>
<li><b>Thyromental distance.</b> Assess the distance between the tip of the chin and the superior notch of the thyroid cartilage; more than three fingerbreadths is desired. [[K7 s. 571]]</li>
<li><b>Neck circumference.</b> A circumference greater than 17 inches is associated with difficulty in seeing the glottic opening. [[K7 s. 571]]</li>
<li><b>Upper lip bite test.</b> Ask the patient to bite the upper lip with the lower incisors. [[K7 s. 571]] Inability to do so suggests difficult intubation, and being able to bite beyond the lower border of the upper lip suggests a greater likelihood of easier intubation. [[K7 s. 571]]</li></ul>
<details class="kl02a-detay"><summary>Distinguish the class on oral examination from the grade at laryngoscopy</summary>
<p>For the oral examination, inspect the pharyngeal structures visible through the mouth with the patient seated. [[K7 s. 570–571]] At the second observation, the laryngeal structures visible during laryngoscopy are assessed. [[K7 s. 570]]</p>
<ul><li><b>Grades I and II.</b> In the book's laryngoscopy drawing, in grade I the vocal cords and the opening between them are fully visible; in grade II only a part of the glottis is seen. [[K7 s. 570]]</li>
<li><b>Grades III and IV.</b> In the grade III drawing the epiglottis can be seen but the vocal cords cannot; in grade IV even the epiglottis cannot be made out. [[K7 s. 570]]</li></ul>
<p>Finding class III or IV on preoperative oral examination creates an expectation of difficulty; the definitive laryngoscopic view can only be assessed during the procedure. [[K7 s. 570–571]]</p></details>
<p>The sensitivity of these findings in detecting difficult intubation may be limited; the absence of adverse findings suggests relatively easy intubation. [[K7 s. 571]] Even when the examination is reassuring, remain prepared for unexpected difficulty. [[K7 s. 571]]</p>
<p>The book notes that patients with a body mass index of 30 kg/m² or more are being encountered with increasing frequency. [[K7 s. 571]] In morbid obesity, head and neck anatomy may be relatively normal; in some patients, however, excess pharyngeal tissue and a large neck make both intubation and mask ventilation difficult. [[K7 s. 571]]</p>
<aside class="note plain"><b>Atlas note.</b> The book mentions morbid obesity together with BMI ≥30 kg/m²; BMI ≥30 defines obesity, and the threshold for morbid (class III) obesity is BMI ≥40 kg/m².</aside>
<h3>What questions can ultrasound answer?</h3>
${kl02aSekil('ultrason')}
<ul><li><b>Where is the trachea?</b> In transverse section, the dense cartilage of the rings attenuates the ultrasound beam; the anechoic area behind is an acoustic shadow. [[K7 s. 572]]</li>
<li><b>Where is the tube passing?</b> During tracheal passage, real-time movement is mostly seen in the area of slightly increased echogenicity just deep to the cartilage. [[K7 s. 572–573]] In the example of oesophageal intubation, the two parallel echogenic lines seen in the proximal oesophagus, posterolateral to the trachea, correspond to the inner and outer walls of the tube. [[K7 s. 573]]</li>
<li><b>Where is the entry site?</b> Ultrasound helps confirm tube position; it can also be used to find the cricothyroid membrane in emergency cricothyroidotomy. [[K7 s. 571–572]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl02a-kanul"><h2>A passage between the tongue and the posterior pharyngeal wall</h2>
<p class="intro">When upper airway muscle tone falls under anaesthesia, for example when genioglossus weakens, the tongue and epiglottis can fall back and rest against the posterior pharyngeal wall. [[K7 s. 574]]</p>
${kl02aSekil('kanul')}
<div class="viz"><div class="viz-head"><h3>Placement of the airways in sagittal section</h3></div><div data-viz="kl02a_kanul_yerinde_res"><p>The oral airway follows the tongue. The tip of the nasal airway lies just above the epiglottis. [[K7 s. 575]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
${kl02aResim('kanul')}
<p>First correct the head position, lift the chin or thrust the jaw forward. [[K7 s. 574]] To preserve the opened route, an airway placed through the mouth or nose creates a channel between the tongue and the posterior wall through which gas can pass. [[K7 s. 574]]</p>
<h3>When choosing the oral route</h3>
<p>The oropharyngeal airway follows the curve of the tongue and keeps the tongue and epiglottis away from the posterior wall. [[K7 s. 575]] In an awake patient or one under light anaesthesia, if laryngeal reflexes are preserved, coughing or even laryngospasm may develop during insertion. [[K7 s. 574]] Suppressing the reflexes and pushing the tongue down with a tongue depressor sometimes makes insertion of the oral airway easier. [[K7 s. 574]]</p>
<ul class="kl02a-boy"><li>Small · Guedel No. 3 · 80 mm [[K7 s. 574]]</li><li>Medium · Guedel No. 4 · 90 mm [[K7 s. 574]]</li><li>Large · Guedel No. 5 · 100 mm [[K7 s. 574]]</li></ul>
<h3>When choosing the nasal route</h3>
<p>Estimate the required length from the distance between the nostril and the opening of the external auditory meatus; the nasal airway should be about 2–4 cm longer than the oral airway. [[K7 s. 575]] Its tip reaches just above the epiglottis. [[K7 s. 575]]</p>
<ul><li><b>Bleeding risk.</b> In patients taking anticoagulants or with thrombocytopenia, a nasal airway may need to be avoided because of the risk of epistaxis; if it is used, advance it carefully. [[K7 s. 575]] Applying a vasoconstrictor nasal spray containing phenylephrine or oxymetazoline hydrochloride beforehand may reduce the risk. [[K7 s. 575]]</li>
<li><b>Skull base fracture.</b> Entry of a nasogastric tube into the cranial cavity has been reported; in these patients use caution when inserting either a nasal airway or a nasogastric tube. [[K7 s. 575]]</li>
<li><b>Direction of advance.</b> A nasal airway, nasogastric catheter or nasotracheal tube passed through the nose is lubricated and then advanced along the floor of the nasal passage. [[K7 s. 575]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02a-pozisyon"><h2>Positioning the head and trunk</h2>
<p class="intro">The sniffing position brings the oral and pharyngeal axes closer together; suspected cervical pathology and morbid obesity change the choice of position. [[K7 s. 576–577]]</p>
${kl02aSekil('rampa')}${kl02aResim('rampa')}
<figure class="kl02a-aci"><svg viewBox="0 0 300 155" role="img" aria-label="Angle between the horizontal table and a support rising at 30 degrees"><path d="M32 20 L240 140 H32 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><path d="M185 140 A55 55 0 0 1 192.37 112.5" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="140" y="131" fill="var(--ink)" font-size="20">30°</text></svg><figcaption>In the picture, look at how the head and trunk are supported; in this section, look at the recommended 30° angle to the horizontal. [[K7 s. 577]]</figcaption></figure>
<ul><li><b>Routine procedure.</b> Position the patient correctly from the outset to facilitate airway manipulation; in the sniffing position the goal is relative alignment of the oral and pharyngeal axes. [[K7 s. 576]]</li>
<li><b>Suspected cervical spine pathology.</b> The head is kept neutral and the neck stabilised in line until the relevant radiographs have been assessed by an appropriate specialist and the cervical spine found safe. [[K7 s. 576–577]]</li>
<li><b>Morbid obesity.</b> In the supine position FRC falls; if ventilation is impaired, the oxygen level falls faster. [[K7 s. 577]] The recommended angle of the rising ramp for the head and trunk is 30°. [[K7 s. 577]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02a-oksijen"><h2>If ventilation is delayed, how long does the reserve last?</h2>
<p class="intro">Whenever possible, oxygen is given by mask before every airway intervention; the aim is to increase the oxygen content of the gas remaining in the lung before induction. [[K7 s. 577]]</p>
${kl02aSekil('rezerv')}
<p><b>Before induction.</b> When the patient breathes oxygen from a mask for a few minutes, the nitrogen within the FRC is washed out. [[K7 s. 577]] Thus, if the patient cannot be ventilated immediately after induction, oxygen consumption can be met for a time from the reserve in the lung. [[K7 s. 577]]</p>
<details class="kl02a-detay"><summary>What assumptions are you making when calculating the reserve?</summary>
<p>First look at the store: if the oxygen fraction within a 2 L FRC has reached 90%, this volume contains about 1.8 L of oxygen (2 L × 0.90). [[K7 s. 577]] Then ask how much oxygen is used per minute from this store; the book's normal consumption range is 200–250 mL/min. [[K7 s. 577]]</p>
<p>In pregnancy, for example, you cannot assume the same volume and the same consumption; the initial reserve in the lung is smaller while the requirement per minute is higher. [[K7 s. 577]] In sepsis the change the book emphasises is increased consumption, and in ascites, reduced FRC. [[K7 s. 577]] Under these conditions, do not assume that the 5–8 minutes of extra reserve quoted for a normal patient will apply. [[K7 s. 577]]</p>
<p><a href="#/dersler/fizyoloji/12">Examine the FRC in the volume diagram · Static lung volumes</a></p></details>
<p><b>During apnoea.</b> If there is an open airway, oxygen delivered to the pharynx can be drawn into the lung even without breathing movements. [[K7 s. 577]] With the 100% oxygen flow described in the book, this mechanism can provide extra time for repeated attempts in a difficult airway. [[K7 s. 577]]</p></section>

<section class="wrap blk ders-sec" id="kl02a-maske"><h2>One hand on the mask, the other on the bag</h2>
<p class="intro">Mask ventilation has two conditions: the mask edge must make a leak-free seal with the face, and the airway through which gas will pass into the lung must be open. [[K7 s. 578]]</p>
${kl02aSekil('maske')}${kl02aResim('maske')}
<p>The edge, which adapts to the shape of the face, allows oxygen or anaesthetic gas from the circuit to reach the patient. [[K7 s. 575]] The 22 mm port of the mask joins the anaesthetic circuit with a right-angled connector. [[K7 s. 575]] The transparent body allows condensation of exhaled moisture to be seen, and vomit, if present, to be seen immediately. [[K7 s. 575]]</p>
<p>In some masks a head strap can be attached to hooks around the opening, reducing the need for continuous hand holding. [[K7 s. 575]] The shallow body of the paediatric Rendell–Baker–Soucek mask minimises the apparatus dead space. [[K7 s. 575–576]]</p>
<h3>When is bag-and-mask ventilation used?</h3>
<p>In most cases the first method of ventilation is bag and mask; rapid-sequence intubation and planned awake intubation are the exceptions to this order. [[K7 s. 577]] In rapid-sequence induction, mask ventilation is avoided, especially in a patient with a full stomach or delayed gastric emptying, so as not to inflate the stomach and to reduce the likelihood of aspiration. [[K7 s. 577]] In an emergency, mask ventilation may be used to oxygenate the patient before attempting intubation, taking the risk of aspiration into account. [[K7 s. 577–578]]</p>
<h3>Separate the roles of the fingers</h3>
${kl02aSekil('tutus')}
<div class="viz"><div class="viz-head"><h3>Contact points of the hand holding the mask</h3></div><div data-viz="kl02a_tutus_res"><p>Compare the contact points on the mask and mandible in the one- and two-handed holds. [[K7 s. 578–579]]</p></div><p class="viz-cap" aria-live="polite"></p></div>

<ol><li>The left thumb and index finger press the mask onto the face, while the right hand squeezes the reservoir bag to produce positive pressure. [[K7 s. 578]]</li>
<li>The middle and ring fingers grip the bony mandible; this hold eases extension at the atlanto-occipital joint. [[K7 s. 578]] Do not apply finger pressure to the adjacent soft tissues. [[K7 s. 578]]</li>
<li>Place the little finger under the angle of the mandible and lift the jaw forward; in the one-handed hold this is the most important movement for opening the airway. [[K7 s. 578]] The book notes that this hand placement is taught more easily when demonstrated on a manikin or a patient. [[K7 s. 578]]</li></ol>
<p><b>If two hands are needed.</b> While the thumbs hold the mask, bring the jaw forward with the fingertips or knuckles; thus both jaw thrust and a seal can be achieved. [[K7 s. 579]] Meanwhile an assistant can squeeze the bag, or the ventilator of the anaesthetic machine can be used. [[K7 s. 579]]</p></section>

<section class="wrap blk ders-sec" id="kl02a-sorun"><h2>If the chest does not rise</h2>
<p class="intro">When the airway is patent, the chest rises when the bag is squeezed; if movement is lost, assess circuit pressure, whether the delivered gas can escape during expiration, and the mask seal together. [[K7 s. 578–580]]</p>
${kl02aSekil('sorun')}
<p><b>Check effectiveness.</b> The chest not rising, no end-tidal CO₂ being detected and no misting seen in the transparent mask are signs of ineffective ventilation. [[K7 s. 580]] In obstruction caused by laxity of the upper airway or by excess pharyngeal tissue, an oral or nasal airway can be used. [[K7 s. 580]]</p>
<ul><li><b>Contact between the patient and the mask.</b> Morbid obesity, a beard or a craniofacial deformity can make bag-and-mask ventilation difficult. [[K7 s. 580]] In an edentulous patient, it can be hard to seat the mask edge without a leak, especially at the cheeks. [[K7 s. 580]]</li>
<li><b>Avoiding gastric insufflation.</b> Positive pressure with a mask is normally limited to 20 cmH₂O. [[K7 s. 579]] Even when ventilation is achieved, an oral or nasopharyngeal airway can reduce the required airway pressure and the amount of gas going into the stomach. [[K7 s. 579]]</li>
<li><b>Protecting the nerves.</b> Prolonged mask pressure can injure trigeminal or facial nerve branches. [[K7 s. 579–580]] In spontaneous breathing there is no positive airway pressure, so light pressure is enough for a seal. [[K7 s. 580]] In prolonged application, change the position of the mask and straps regularly. [[K7 s. 580]]</li>
<li><b>Protecting the cornea.</b> Avoid contact of the mask and fingers with the eye; to reduce the risk of corneal abrasion, tape the eyelids closed as soon as possible. [[K7 s. 580]]</li></ul>
<details class="kl02a-detay"><summary>Which finding suggests that improving the mask seal would help?</summary>
<p>If the bag keeps deflating despite a closed APL, examine the line where the mask sits on the face; it is hard to obtain a seal especially at the cheeks of an edentulous patient. [[K7 s. 578–580]] With a two-handed hold, you can keep the mask in place while lifting the jaw forwards. [[K7 s. 579]]</p>
<p>If gas entry is achieved but expiration is obstructed, excessive mask pressure may itself be the problem. [[K7 s. 579]] In this case, instead of pressing harder, reduce the force applied to the mask; if the problem is the valve effect of the jaw thrust, make the change in the expiratory phase. [[K7 s. 579]]</p></details>
<p>In most patients a mask and an oral or nasal airway are enough to keep the airway open. [[K7 s. 579]] In the past anaesthesia was often maintained with a mask or ETT alone, whereas supraglottic devices have provided rescue in inadequate mask ventilation and a routine management option in patients who do not need intubation. [[K7 s. 580]]</p></section>

<section class="wrap blk ders-sec" id="kl02a-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl02a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl02a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl02a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl02a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="note plain"><b>Scenario.</b> After induction in a patient with morbid obesity, you squeeze the bag. Circuit pressure rises, there is little chest rise and breath sounds are faint. [[K7 s. 571]] [[K7 s. 578]] Starting from preparation, how do you interpret the finding?</div>
<h3>Answer outline</h3><ol><li>I assess the airway using mouth opening, Mallampati class, thyromental distance, neck circumference and the upper lip bite test; even with a reassuring examination I prepare for difficulty. [[K7 s. 570–571]]</li>
<li>I check oxygen, ventilation, suction and alternative airway devices; in morbid obesity I use a 30° ramp and preoxygenate before induction. [[K7 s. 573–574]] [[K7 s. 577]]</li>
<li>With this combination of pressure and chest movement, I assess the airway and the circuit tubing for obstruction. [[K7 s. 578]] I lift the jaw with my fingers on the bony mandible and, if needed, use the two-handed hold with an assistant squeezing the bag, or a suitable airway. [[K7 s. 578–580]]</li>
<li>I assess chest movement, exhaled CO₂ and condensation on the mask; I limit positive pressure to 20 cmH₂O as a rule. [[K7 s. 579–580]] If adequate ventilation cannot be achieved, a supraglottic device is the rescue option. [[K7 s. 580]]</li></ol>
<p><b>Draw/Explain.</b> Starting from the bag, draw two branches: the bag that deflates despite a closed APL, and the chest that does not rise despite high pressure. In each branch show the first place you will check. [[K7 s. 578]]</p>
<p><b>Additional questions.</b> By which two mechanisms does pregnancy reduce apnoea reserve? [[K7 s. 577]] How would you change the two-handed hold if expiration is obstructed? [[K7 s. 579]] Which tube malposition is still possible when exhaled CO₂ is persistently detected by capnography? [[K7 s. 563]]</p></section>
<section class="wrap blk ders-sec" id="kl02a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Acute bilateral recurrent nerve loss can cause stridor; in bilateral loss of the superior laryngeal nerve, the voice may tire and the airway is preserved. [[K7 s. 568]]</li>
<li>Even when airway management appears straightforward, preparation for unexpected difficulty is needed. [[K7 s. 571]]</li>
<li>Preoxygenation washes the nitrogen out of the FRC; a small reserve or high consumption shortens the time gained in apnoea. [[K7 s. 577]]</li>
<li>Look for a leak when the bag deflates with the APL closed, and for airway or circuit obstruction when there is little chest movement with high pressure. [[K7 s. 578]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="02a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/01b">← Premedication, perioperative documentation and case discussion</a><a href="#/dersler/klinik/02b">Next: Supraglottic airway devices, laryngoscopes and video laryngoscopy →</a></nav></section>`
};
