VERI.sorular = VERI.sorular || {};
VERI.sorular['kl16a-1'] = {
  no:1, kok:'Evaluate the airway and ventilation during laryngeal endoscopy.', kagit:'Paper B · Clinical anaesthesia', kaynak:'[[K7 s. 1469–1471]]',
  onermeler:[
    {t:'Tracheostomy prevents intraoperative obstruction caused by surgical manipulation.',d:false,n:'Even after tracheostomy, manipulation, a foreign body or bleeding can obstruct the airway. [[K7 s. 1469]]'},
    {t:'The length of a microlaryngeal tube corresponds to that of an adult tube.',d:true,n:'Despite its narrow lumen, it is of adult length and has a high-volume, low-pressure cuff. [[K7 s. 1470]]'},
    {t:'In intermittent apnoea, the oxygen saturation trend determines how long the surgeon can operate.',d:true,n:'Apnoea usually lasts 2–3 minutes, and the duration is adjusted according to the saturation monitored by pulse oximetry. [[K7 s. 1471]]'},
    {t:'In manual jet ventilation, expiration is achieved with active pressure.',d:false,n:'Expiration is passive, and enough time is allowed for the gas to escape. [[K7 s. 1471]]'},
    {t:'During jet ventilation, capnography reliably measures end-tidal carbon dioxide.',d:false,n:'Continuous and marked dilution of alveolar gas impairs the accuracy of the measurement. [[K7 s. 1471]]'}
  ]
};
VERI.sorular['kl16a-2'] = {
  no:2, kok:'Evaluate the statements about airway lasers.', kagit:'Paper B · Clinical anaesthesia', kaynak:'[[K7 s. 1472–1475]]',
  onermeler:[
    {t:'The tissue effect of the CO₂ laser is more superficial than that of the YAG laser.',d:true,n:'At its longer wavelength, the CO₂ laser is absorbed more by water. [[K7 s. 1472]]'},
    {t:'Metal tape wrapped around the tube also protects the cuff.',d:false,n:'The tape does not protect the cuff, and its adhesive can ignite. [[K7 s. 1474]]'},
    {t:'Adding methylene blue to the saline in the cuff can make it easier to detect cuff rupture.',d:true,n:'Some practitioners dye the cuff fluid to make a leak visible. [[K7 s. 1474]]'},
    {t:'Nitrous oxide supports combustion.',d:true,n:'Nitrous oxide is not used during airway laser surgery. [[K7 s. 1474]]'},
    {t:'Bronchial lavage is mandatory in every patient after a fire.',d:false,n:'The book recommends considering bronchial lavage and steroids. [[K7 s. 1475]]'}
  ]
};
VERI.sorular['kl16a-3'] = {
  no:3, kok:'Evaluate the perioperative management of nasal and sinus surgery.', kagit:'Paper B · Clinical anaesthesia', kaynak:'[[K7 s. 1475–1477]]',
  onermeler:[
    {t:'If a patient has both nasal polyps and a history of aspirin allergy, ketorolac is suitable for postoperative analgesia.',d:false,n:'Non-steroidal anti-inflammatory drugs, including ketorolac, are avoided in these patients. [[K7 s. 1475]]'},
    {t:'The maximum stated dose of intranasal cocaine is 3 mg/kg.',d:true,n:'Cocaine is rapidly absorbed from the nasal mucosa, and its systemic blood level peaks at 30 minutes. [[K7 s. 1476]]'},
    {t:'Topical local anaesthetic is given at least 10 minutes before nasal instrumentation.',d:true,n:'Drug-soaked gauze or a drug-soaked cotton-tipped applicator is left in place for at least 10 minutes before instrumentation. [[K7 s. 1476]]'},
    {t:'During sinus dissection, the surgeon may want to check eye movement.',d:true,n:'Because the orbit is close by, the surgeon may request intermittent observation; the eyes are protected until then. [[K7 s. 1476–1477]]'},
    {t:'Straining at extubation can increase bleeding by raising venous pressure.',d:true,n:'Coughing and straining increase postoperative bleeding. [[K7 s. 1477]]'}
  ]
};

const KL16A_METIN = {
  karar:[
    'Is positive-pressure ventilation with a face mask or laryngeal mask possible? [[K7 s. 1469]] Is intubation by direct or video laryngoscopy possible? [[K7 s. 1469]] If both seem likely, agree with the surgeon how to maintain the surgical view and provide ventilation throughout the procedure. [[K7 s. 1468–1471]]',
    'If mask ventilation does not seem likely, the apparent feasibility of intubation alone is not sufficient reassurance. [[K7 s. 1469]] Secure the airway by an alternative route before induction. [[K7 s. 1469]]',
    'If intubation by direct or video laryngoscopy does not seem likely, choose an alternative route before induction, even if mask ventilation is expected. [[K7 s. 1469]] The options are awake fibreoptic intubation and tracheostomy under local anaesthesia. [[K7 s. 1469]]',
    'If neither positive-pressure mask ventilation nor intubation by standard laryngoscopy seems possible, plan an alternative airway with the surgeon before induction. [[K7 s. 1468–1469]] For an awake approach, assess the patient\'s cooperation and confirm that staff able to perform an emergency tracheostomy and the appropriate equipment are immediately available. [[K7 s. 1467–1469]]'
  ],
  mlt:[
    'Follow the thin shaft of the tube and the part that passes through the level of the larynx where the surgeon will work. [[K7 s. 1470–1471]] This tube is longer than a standard small-diameter paediatric tube, so it can be used in the adult trachea. [[K7 s. 1470]] It is more resistant to compression than a standard tube of the same diameter. [[K7 s. 1470]]',
    'The cuff, which looks wide relative to the shaft, is high-volume and low-pressure. [[K7 s. 1470]] If a standard paediatric tube of the same diameter is used in an adult, the pressure that its small-volume cuff exerts on the tracheal mucosa increases. [[K7 s. 1470]]',
    'With the tube in place, positive-pressure ventilation and inhalational anaesthesia can be delivered through it, and end-tidal CO₂ can be monitored continuously. [[K7 s. 1470–1471]] When the surgeon needs to see the posterior commissure or the vocal cords, even the narrow tube itself can obscure the field of view. [[K7 s. 1471]]'
  ],
  zaman:[
    'When a pledget soaked in local anaesthetic contacts the septum and the lateral wall, the aim is to block the sensation carried by the anterior ethmoidal and sphenopalatine nerves. [[K7 s. 1476]] If cocaine is chosen, the same application provides both anaesthesia and vasoconstriction of the mucosa. [[K7 s. 1476]]',
    'Allow at least 10 minutes after topical application before instrumentation. [[K7 s. 1476]] Completion of the waiting time does not show that an adequate block has developed in every patient; submucosal local anaesthetic supplementation is often needed. [[K7 s. 1476]]',
    'When cocaine is used, 30 minutes is the time at which its systemic blood level peaks. [[K7 s. 1476]] This time point describes the rapid mucosal absorption associated with cardiovascular side effects; the waiting time before instrumentation is different. [[K7 s. 1476]]'
  ],
  dolasim:[
    'Stimulation suddenly intensifies during laryngoscopy and the surgical procedure. [[K7 s. 1471–1472]] If the depth of anaesthesia is left unchanged, this period can present as a rise in blood pressure. [[K7 s. 1472]] Discussing with the surgeon when stimulation will begin helps to match short-acting supplementation to the moment it is needed. [[K7 s. 1468]] [[K7 s. 1472]]',
    'In the quiet period between two laryngoscopies, surgical stimulation may be very low. [[K7 s. 1471–1472]] If the level of anaesthesia needed for the most intense stimulation is maintained unchanged, hypotension may be the next problem. [[K7 s. 1472]] The approach the book recommends is to add short-acting supplementation during periods of intense stimulation on top of a moderate baseline level. [[K7 s. 1472]]'
  ],
  jet:[
    'A jet of oxygen delivered at 30–50 psi through the side port of the laryngoscope passes through the glottis. [[K7 s. 1471]] During the 1–2 seconds of inspiration, the jet also entrains the surrounding room air, and a mixture of oxygen and air reaches the lungs (Venturi effect). [[K7 s. 1471]]',
    'When the jet stops, 4–6 seconds are allowed for passive expiration. [[K7 s. 1471]] Watch chest wall movement. [[K7 s. 1467]] [[K7 s. 1471]] If insufficient time is allowed for gas to escape, air trapping and barotrauma can result. [[K7 s. 1471]]'
  ],
  jet_res:[
    'A high-pressure O₂ jet delivered through the side port of the suspension laryngoscope is an option when a tube would obstruct the surgical view. [[K7 s. 1471]]'
  ],
  isik:[
    'The wavelength of the CO₂ laser is 10,600 nm. [[K7 s. 1472]] The longer wavelength is absorbed more by water and penetrates tissue less, so the effect is more limited and superficial. [[K7 s. 1472]]',
    'The yttrium aluminium garnet (YAG) laser has a wavelength of 1064 or 1320 nm. [[K7 s. 1472]] Being less absorbed by water than the CO₂ laser, the beam reaches deeper into the tissue. [[K7 s. 1472]]'
  ],
  tup:[
    'A flexible stainless steel shaft is relatively resistant to ignition by a laser pulse. [[K7 s. 1473]] A metal shaft can conduct heat and reflect the beam. [[K7 s. 1473]]',
    'Filling the proximal cuff with saline helps to absorb the thermal energy. [[K7 s. 1473]] Some practitioners add methylene blue to the saline so that a leak can be seen if the cuff ruptures. [[K7 s. 1474]]',
    'When the proximal cuff is punctured by the laser and loses its fluid, the distal cuff maintains the seal in the airway. [[K7 s. 1473]] A well-fitting cuff helps to limit the oxygen concentration in the pharynx. [[K7 s. 1474]]'
  ],
  yangin:[
    'Stop ventilation immediately and remove the burning tube from the airway. [[K7 s. 1475]] If there is burning material other than the tube, remove that too. [[K7 s. 1475]]',
    'Immediately turn off the flow of air and oxygen on the anaesthesia machine and disconnect the circuit from the machine. [[K7 s. 1475]]',
    'Immerse the removed tube in water. [[K7 s. 1475]] A fire in the airway can be extinguished with saline. [[K7 s. 1475]]',
    'Re-establish ventilation with a face mask, then reintubate the patient. [[K7 s. 1475]]',
    'Examine the airway and make sure that all fragments of foreign material have been removed. [[K7 s. 1475]] Assess the damage with bronchoscopy, serial chest radiographs and arterial blood gases. [[K7 s. 1475]]',
    'After assessing the damage, consider whether bronchial lavage and steroid therapy are needed. [[K7 s. 1475]]'
  ],
  sinus:[
    'Because the sinuses lie so close to the orbit, a fracture of the orbital wall can occur during endoscopic procedures. [[K7 s. 1477]]',
    'The proximity of the ethmoid cells to the orbit shows why the surgeon may want to check eye movements during dissection. [[K7 s. 1476–1477]]',
    'The maxillary sinus lies below the orbit. [[K7 s. 1477]] Opening the maxillary sinus (Caldwell–Luc) is one of the operations performed in this region. [[K7 s. 1475]]'
  ]
};
const kl16aSekil = (ad, baslik) => `<figure class="viz kl16a-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl16a_${ad}">${KL16A_METIN[ad].map(m => '<p>'+m+'</p>').join('')}</div><figcaption class="viz-cap" aria-live="polite"></figcaption></figure>`;
const kl16aNav = [['plan','Airway decision'],['vent','Ventilation'],['isik','Laser and tissue'],['tup','Tube and cuffs'],['yangin','Fire'],['sinus','Nose and sinuses'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];

SAYFALAR['dersler/klinik/16a'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 16 · Lesson 16a', baslik:'Airway endoscopy, laser safety and nasal and sinus surgery',
  lede:'How do you keep the surgeon’s field of view clear? How does your plan change if a laser is to be used while oxygen is being delivered in the same airway? [[K7 s. 1469–1474]]',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${kl16aNav.map(([id,ad])=>`<button type="button" data-scroll="kl16a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl16a-plan"><h2>Two separate decisions before induction</h2>
<p class="intro">When a surgeon works in or right next to the airway, especially if the anatomy is distorted, the surgeon and anaesthetist plan together how to open, maintain and protect the airway. [[K7 s. 1468–1469]]</p>
${kl16aSekil('karar','Assess the likelihood of successful ventilation and intubation separately')}
<p>Endoscopy includes diagnostic or surgical laryngoscopy, microlaryngoscopy performed with an operating microscope, oesophagoscopy and bronchoscopy. [[K7 s. 1469]] These procedures may be accompanied by laser surgery. [[K7 s. 1469]]</p>
<h3>How do the history and examination change the decision?</h3>
<ul><li><b>Presenting complaint.</b> A voice disorder (especially hoarseness), stridor or haemoptysis may lead to endoscopic examination of the upper airway. [[K7 s. 1469]]</li>
<li><b>Possible causes.</b> Aspiration of a foreign body, trauma to the respiratory or digestive tract, papilloma, tracheal stenosis, tumour and vocal cord dysfunction are sought. [[K7 s. 1469]]</li>
<li><b>Available evidence.</b> Before deciding on the plan, complete an airway-focused history and examination. [[K7 s. 1469]] The findings of previous indirect laryngoscopy or fibreoptic nasopharyngoscopy are often decisive. [[K7 s. 1469]] When necessary, review or request the flow–volume loop, radiographs, and CT, ultrasound or MR images. [[K7 s. 1469]]</li>
<li><b>Premedication.</b> Avoid sedative premedication if there is a threat of upper airway obstruction. [[K7 s. 1469]] Glycopyrronium (glycopyrrolate) 0.2–0.3 mg one hour before surgery can improve the view by reducing secretions. [[K7 s. 1469–1470]] For this purpose, the intramuscular route has a stronger and longer-lasting effect than the intravenous route. [[K7 s. 1469–1470]]</li></ul>
<p>When there is serious concern about the airway, awake direct or fibreoptic laryngoscopy can be chosen in a cooperative patient. [[K7 s. 1467–1468]] If cooperation cannot be achieved, inhalational induction preserving spontaneous breathing followed by direct or fibreoptic intubation may be considered. [[K7 s. 1468]] An experienced team and equipment for emergency tracheostomy must be immediately accessible. [[K7 s. 1468]] Even if a tracheostomy is in place, manipulation, bleeding or a foreign body can obstruct the airway during the procedure. [[K7 s. 1469]]</p>
<details><summary>Warnings about other operations from the chapter opening</summary><ul>
<li>In neck dissection, thyroidectomy or parotidectomy, the surgeon may ask that neuromuscular block be avoided so that the spinal accessory or facial nerve can be identified and protected by direct stimulation. [[K7 s. 1468]]</li>
<li>In radical neck dissection, stimulation of the carotid sinus and stellate ganglion is associated with blood pressure fluctuation, bradycardia, arrhythmia, sinus arrest and QT prolongation. [[K7 s. 1468]] Local anaesthetic infiltration of the carotid sheath usually attenuates these responses. [[K7 s. 1468]] In bilateral dissection, denervation of the carotid sinuses and bodies can lead to postoperative hypertension and loss of the hypoxic respiratory drive. [[K7 s. 1468]]</li>
<li>In maxillofacial reconstruction or orthognathic surgery, if difficult mask ventilation or intubation is expected, the airway is secured before general anaesthesia. [[K7 s. 1468]] If there is a risk of obstruction from tongue or pharyngeal oedema, close observation and, if necessary, leaving the patient intubated are considered. [[K7 s. 1468]]</li>
<li>In tympanoplasty, nitrous oxide is not used or is discontinued before the graft is placed. [[K7 s. 1468]]</li></ul></details>
<p><a href="#/dersler/anatomi/01c">Go to the Anatomy lesson · Larynx</a></p></section>

<section class="wrap blk ders-sec" id="kl16a-vent"><h2>Oxygenation, ventilation and immobility during endoscopy</h2>
<p class="intro">For suspension laryngoscopy, the masseter must be sufficiently relaxed and the surgical field must remain still. [[K7 s. 1467]] [[K7 s. 1470]] While the intensity of stimulation changes rapidly, oxygenation, ventilation and circulatory stability must all be maintained together. [[K7 s. 1470]]</p>
${kl16aSekil('jet','Manual jet cycle · Follow gas entry and exit')}
${kl16aSekil('jet_res','Suspension laryngoscope and manual jet set-up')}
<h3>Choosing ventilation according to the surgical view</h3>
${kl16aSekil('mlt','Microlaryngeal tube · Narrow shaft, wide cuff')}
<ul><li><b>Positive pressure through a small-diameter tube.</b> This is the most commonly used method. [[K7 s. 1470]] Intubation protects against aspiration and allows inhalational anaesthesia to be given and end-tidal CO₂ to be monitored continuously. [[K7 s. 1470–1471]]</li>
<li><b>Microlaryngeal tube.</b> Standard narrow tubes are made for children, are too short for the adult trachea, and their small-volume cuffs exert high pressure on the mucosa. [[K7 s. 1470]] The diameter of a special microlaryngeal tube may be 4.0, 5.0 or 6.0 mm. [[K7 s. 1470]] Its shaft, which is of adult tube length, is stiffer than a standard tube of the same diameter and collapses less under pressure. [[K7 s. 1470]] Its cuff, which is large relative to the lumen, works at high volume and low pressure. [[K7 s. 1470]]</li>
<li><b>Oxygen through a tracheal catheter.</b> A tube can obscure the surgeon’s view and restrict access in posterior commissure or vocal cord surgery. [[K7 s. 1471]] Insufflation of high-flow oxygen through a thin catheter can maintain oxygenation in a patient with good lung function. [[K7 s. 1471]] If there is no spontaneous breathing, ventilation is inadequate in long procedures. [[K7 s. 1471]]</li>
<li><b>Intermittent apnoea.</b> Ventilate with positive pressure, giving oxygen by mask or tube, then leave the apnoeic interval to the surgeon. [[K7 s. 1471]] Set the interval, usually 2–3 minutes, according to how well saturation is maintained on pulse oximetry. [[K7 s. 1471]] Hypoventilation and hypercarbia, failure to re-establish the airway, and pulmonary aspiration are the risks of this method. [[K7 s. 1471]]</li>
<li><b>Jet ventilation.</b> Total intravenous anaesthesia is needed while manual jet ventilation is delivered through the side port of the laryngoscope. [[K7 s. 1471]] In the high-frequency method, gas is injected 80–300 times per minute through a thin cannula or tube in the trachea. [[K7 s. 1471]] During jet ventilation, because alveolar gas is continuously and substantially diluted, capnography does not reliably reflect end-tidal CO₂. [[K7 s. 1471]]</li></ul>
<h3>Anaesthesia up to the last surgical stimulus</h3>
${kl16aSekil('dolasim','Pressure response when the surgical stimulus changes')}
<p>In day-case endoscopy, rapid recovery is desired, but deep muscle relaxation may be needed until the very end. [[K7 s. 1470]] Of the intermediate-acting non-depolarising neuromuscular blockers, rocuronium, vecuronium or cisatracurium can be given by intermittent bolus or infusion. [[K7 s. 1470]] This is one of the few uses of a suxamethonium infusion, but the ability of sugammadex to reverse deep rocuronium or vecuronium block has greatly reduced its use. [[K7 s. 1470]]</p>
<p>Advanced age and long-term heavy tobacco and alcohol use predispose some patients to cardiovascular disease. [[K7 s. 1471]] The intense stimulation of repeated laryngoscopies alternates with quiet periods in between, and heart rate and pressure can fluctuate markedly. [[K7 s. 1471–1472]] A fixed level of anaesthesia results in periods of hypertension and hypotension. [[K7 s. 1472]]</p>
<p>During intense stimulation, supplement a moderate baseline depth of anaesthesia with short-acting propofol or remifentanil, a drug that suppresses the sympathetic response such as esmolol, or both. [[K7 s. 1472]] More rarely, glossopharyngeal and superior laryngeal nerve blocks are used to limit pressure fluctuations. [[K7 s. 1472]]</p></section>

<section class="wrap blk ders-sec" id="kl16a-isik"><h2>How does the choice of laser change the tissue effect?</h2>
<p class="intro">The medium that produces the beam determines the wavelength, so the use and side effects of the laser depend on the medium chosen. [[K7 s. 1472]]</p>
${kl16aSekil('isik','Choose the laser · Relative depth of tissue penetration (schematic)')}
<p>Laser light is of a single wavelength (monochromatic), its waves oscillate in phase (coherent) and it travels as a narrow, parallel beam (collimated). [[K7 s. 1472]] These properties allow the surgeon to operate precisely and achieve haemostasis, while postoperative oedema and pain are minimal. [[K7 s. 1472]]</p>
<h3>Who is protected in the operating theatre, and why?</h3>
<ul><li><b>Smoke.</b> Toxic laser smoke produced as tissue vaporises may carry pathogens, so it is removed by suction at source. [[K7 s. 1472]] When significant smoke is produced, all operating theatre staff should wear individually fitted masks with respirator filters that meet the standards of the US occupational safety agency OSHA. [[K7 s. 1472]]</li>
<li><b>Eyes.</b> All staff in the room wear eye protection appropriate to the type of laser in use, and the patient's eyelids are taped shut. [[K7 s. 1472]]</li>
<li><b>Entry to the room.</b> Windows are covered and warning signs are placed to let people entering know that a laser is in use. [[K7 s. 1472]]</li></ul>
<p><a href="#/dersler/fizik/24">Go to the Physics lesson · Lasers</a></p></section>

<section class="wrap blk ders-sec" id="kl16a-tup"><h2>When choosing the tube, consider the shaft and the cuff separately</h2>
<p class="intro">In airway laser surgery, the most serious danger is fire. [[K7 s. 1467]] If a tube is needed, a model relatively resistant to ignition by the laser is chosen, but no tube or protective device is reliably laser-proof. [[K7 s. 1473–1474]]</p>
${kl16aSekil('tup','Double-cuffed laser tube · Function of the other cuff if one is punctured')}
<h3>Comparison of tube materials</h3>
<dl class="kl16a-malzeme"><dt>Polyvinyl chloride (PVC)</dt><dd>It is cheap and does not reflect the beam, but it has a low melting point and ignites easily. [[K7 s. 1473]]</dd>
<dt>Red rubber</dt><dd>It is resistant to puncture, keeps its shape and does not reflect the beam, but it ignites easily. [[K7 s. 1473]]</dd>
<dt>Silicone rubber</dt><dd>It does not reflect the beam, but it can burn and turns into toxic ash when it does. [[K7 s. 1473]]</dd>
<dt>Metal</dt><dd>It is resistant to burning and to kinking and obstruction. [[K7 s. 1473]] Its cuff is thick-walled and flammable, the shaft conducts heat and reflects the beam, and it is cumbersome to use. [[K7 s. 1473]]</dd></dl>
<p>Flammability depends on the inspired oxygen fraction and the laser energy. [[K7 s. 1473]] If a ready-made, flexible stainless steel laser tube is available, wrapping a standard tube with metal tape should be avoided. [[K7 s. 1473]]</p>
<h3>Limits of metal tape</h3><ul>
<li>The cuff is left exposed and the external diameter of the tube increases. [[K7 s. 1474]]</li>
<li>Protection depends on the metal of the foil, and this arrangement is not approved by the US Food and Drug Administration (FDA). [[K7 s. 1474]]</li>
<li>The adhesive layer can ignite, the metal surface can reflect the laser onto non-target tissue, and rough edges can damage the mucosa. [[K7 s. 1474]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl16a-yangin"><h2>Airway fire · Preparation and first response</h2>
<p class="intro">When a laser or electrocautery is used near the airway, the anaesthetist must address the fire hazard before the procedure begins. [[K7 s. 1474]]</p>
<ol class="kl16a-adim"><li>Stop ventilation, remove the tube.</li><li>Turn off the oxygen, disconnect the circuit from the machine.</li><li>Immerse the tube in water. A fire in the airway can be extinguished with saline. [[K7 s. 1475]]</li><li>Ventilate with a face mask, reintubate.</li><li>Assess the damage with bronchoscopy, serial chest radiographs and arterial blood gases; make sure that no fragments of foreign material remain. [[K7 s. 1475]]</li><li>Consider bronchial lavage and steroids. [[K7 s. 1475]]</li></ol>
${kl16aSekil('yangin','When a fire is noticed · Follow the order of response')}
<h3>Before the laser is activated</h3><ul>
<li><b>Flammable material.</b> When there is no material in the airway that can burn, such as a tube, catheter or dry cotton pledget, the book states that this fire risk is eliminated. [[K7 s. 1467]] [[K7 s. 1473]] If a tube is in place, precautions reduce the risk but do not eliminate it completely. [[K7 s. 1474]]</li>
<li><b>Gas mixture.</b> If the patient tolerates it, FiO₂ is kept below 30%. [[K7 s. 1473]] Add air to the inspired mixture to keep the oxygen level as low as possible; many patients tolerate 21%. [[K7 s. 1474]] Do not use nitrous oxide, because it supports combustion. [[K7 s. 1474]]</li>
<li><b>Cuffs and surrounding tissue.</b> Fill the cuffs with saline instead of air. [[K7 s. 1473–1474]] Pledgets moistened with saline are placed to limit the risk of ignition of the tube and damage to adjacent tissue; these too are potentially flammable. [[K7 s. 1474]]</li>
<li><b>Energy and extinguishing.</b> Reduce the power of the laser and the duration of application as far as possible. [[K7 s. 1474]] Water must be immediately available for a fire; for example, a 60 mL syringe filled with water and a basin of water are kept ready. [[K7 s. 1474]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl16a-sinus"><h2>Nasal and sinus surgery · From mask to extubation</h2>
<p class="intro">Nasal obstruction can make mask ventilation difficult at induction, and when the sinuses are being instrumented the closeness of the orbit makes immobility especially important. [[K7 s. 1475–1477]]</p>
${kl16aSekil('sinus','Find the sinuses surrounding the orbit')}
<p>In the book's frontal view, the frontal, sphenoid and maxillary sinuses are distinguished together with the anterior, middle and posterior ethmoid sinus groups. [[K7 s. 1477]] In the coronal section, follow the ethmoid cells medial to the orbit and the maxillary sinus below it. [[K7 s. 1477]]</p>
<p>In the book's coronal section, the midline is marked by the crista galli above, and below by the septum separating the two nasal cavities and the hard palate. [[K7 s. 1477]] The superior, middle and inferior turbinates extend into the nasal cavity at different levels on the lateral wall. [[K7 s. 1477]]</p>
<p>Polypectomy, endoscopic sinus surgery, maxillary sinusotomy, rhinoplasty and septoplasty are common procedures. [[K7 s. 1475]]</p>
<h3>Three questions that guide the assessment</h3>
<ul><li><b>Does air pass through the nose?</b> Mucosal congestion due to polyps, septal deviation or infection can cause marked obstruction. [[K7 s. 1475]] If there is also obesity or maxillofacial deformity, mask ventilation may be more difficult. [[K7 s. 1475]]</li>
<li><b>Which features of the history are relevant in a patient with nasal polyps?</b> Nasal polyps often accompany allergic diseases such as asthma and are also common in cystic fibrosis. [[K7 s. 1475]] If there is also a history of allergic reaction to aspirin, no non-steroidal anti-inflammatory drug, including ketorolac, should be given for postoperative analgesia. [[K7 s. 1475]]</li>
<li><b>How likely is bleeding?</b> Because of the rich vascular network of the nasal mucosa, ask specifically at the interview about drugs such as aspirin and clopidogrel and about previous bleeding problems. [[K7 s. 1476]]</li></ul>
<h3>Local anaesthesia and sedation</h3>
${kl16aSekil('zaman','Two different time points in topical application')}
<p>Many nasal procedures can be performed under local anaesthesia and sedation. [[K7 s. 1476]] The anterior ethmoidal and sphenopalatine nerves carry sensation from the septum and the lateral nasal walls. [[K7 s. 1476]] To block both, gauze pledgets or cotton-tipped applicators soaked in local anaesthetic are placed in the nose. [[K7 s. 1476]]</p>
<ul><li><b>Contact time.</b> Wait at least 10 minutes before instrumentation; supplemental submucosal injection of local anaesthetic is often needed. [[K7 s. 1476]]</li>
<li><b>Vasoconstriction.</b> Either an adrenaline (epinephrine) solution or cocaine can shrink the mucosa and reduce intraoperative blood loss. [[K7 s. 1476]]</li>
<li><b>Cocaine.</b> The maximum intranasal dose is 3 mg/kg. [[K7 s. 1476]] It provides both anaesthesia and vasoconstriction, but it is rapidly absorbed and its systemic blood level peaks at 30 minutes. [[K7 s. 1476]] Cardiovascular side effects may occur. [[K7 s. 1476]]</li></ul>
<h3>General anaesthesia and protection of the eyes</h3>
<p>Because of discomfort and incomplete block with topical anaesthesia, general anaesthesia is often preferred. [[K7 s. 1476]] To reduce the effect of nasal obstruction, use an oral airway during mask ventilation. [[K7 s. 1476]] For intubation, a spiral-reinforced or preformed oral Ring–Adair–Elwyn (RAE) tube can be chosen. [[K7 s. 1476]] Support the arms and tuck them at the sides, and protect the fingers. [[K7 s. 1476]]</p>
<p>Because the surgical field is close to the eye, the eyelids are taped to protect against corneal abrasion. [[K7 s. 1476]] In endoscopic sinus dissection, the surgeon may want to check eye movement intermittently; until then the eyes are protected. [[K7 s. 1476]] Neuromuscular blockers are often used, because movement while an instrument is inside the sinus can cause neurological or ophthalmic injury. [[K7 s. 1476]]</p>
<h3>Limiting bleeding and emergence</h3>
<ul><li><b>During the operation.</b> Topical vasoconstriction with local anaesthetic containing cocaine or adrenaline, slight elevation of the head and mild controlled hypotension help to reduce blood loss. [[K7 s. 1467]] [[K7 s. 1477]] A posterior pharyngeal pack is often placed to limit aspiration of blood. [[K7 s. 1477]]</li>
<li><b>Vascular tumour.</b> Despite these measures, be prepared for major blood loss, particularly in the resection of vascular tumours such as juvenile nasopharyngeal angiofibroma. [[K7 s. 1477]]</li>
<li><b>Extubation.</b> Coughing and straining on emergence raise venous pressure and increase postoperative bleeding. [[K7 s. 1477]] The relatively deep extubation used to prevent them, however, can increase the risk of aspiration. [[K7 s. 1477]]</li></ul>
<p><a href="#/dersler/anatomi/01a">Go to the Anatomy lesson · Mouth, palate and nose</a></p></section>

<section class="wrap blk ders-sec" id="kl16a-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl16a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl16a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl16a-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl16a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><span class="tag clin">Opening question</span><p>Microlaryngoscopy is planned for hoarseness, and the surgeon wants to use a laser on the vocal cord. [[K7 s. 1469]] [[K7 s. 1471–1473]] What do you find out before induction? How do you proceed if the tube obscures the surgical view?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Review the available endoscopic findings, and assess separately the likelihood of mask ventilation and of intubation. [[K7 s. 1469]] If either is low, explain the method that will secure the airway before induction and the availability of emergency tracheostomy. [[K7 s. 1468–1469]]</li>
<li>While checking movement and masseter tone, adjust anaesthesia to changes in stimulation. [[K7 s. 1470–1472]] Discuss with the surgeon the effect of the tube on the view, the risks of intermittent apnoea, and the time to be allowed for expiration in jet ventilation. [[K7 s. 1471]]</li>
<li>If a tube is needed during laser use, mention a laser-resistant tube, saline-filled cuffs, a low FiO₂ that the patient tolerates, and water immediately available in the room to extinguish a fire. [[K7 s. 1473–1474]]</li>
<li>If ignition occurs, stop ventilation, remove the burning material and cut off the gas flow immediately. [[K7 s. 1475]] Set out the steps of disconnecting the circuit, extinguishing and resuming ventilation in order. [[K7 s. 1475]]</li>
<li>At bronchoscopy, look for both the damage and any retained fragments, and use serial radiographs and arterial blood gases for follow-up. [[K7 s. 1475]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Describe the response in order, from stopping ventilation and removing the tube when it ignites to bronchoscopic damage assessment. [[K7 s. 1475]]</div>
<div class="note plain"><b>Follow-up questions.</b> Why can the capnogram be misleading in jet ventilation? [[K7 s. 1471]] What is the function of the distal cuff if the proximal cuff is punctured? [[K7 s. 1473]] Which two risks do you weigh when deciding on deeper extubation in nasal surgery? [[K7 s. 1477]]</div></section>
<section class="wrap blk ders-sec" id="kl16a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Assess the likelihood of successful mask ventilation and intubation separately. If either is unlikely to succeed, the induction plan changes. [[K7 s. 1469]]</li>
<li>In manual jet ventilation, watch chest movement and leave time for passive expiration. [[K7 s. 1471]]</li>
<li>Short-acting supplementation for intense laryngoscopy stimulation makes it easier to adapt anaesthesia to the quiet periods in between. [[K7 s. 1472]]</li>
<li>Even with a laser-resistant tube, check the gas mixture, the cuffs and readiness to respond to a fire. [[K7 s. 1473–1475]]</li>
<li>In sinus surgery, protect the eyes until the surgeon asks to check eye movement during dissection, and weigh bleeding and aspiration risk together at emergence. [[K7 s. 1476–1477]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="16a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/15b">← Ophthalmic regional blocks and open globe injury</a><a href="#/dersler/klinik/16b">Next: Head and neck cancer, maxillofacial surgery and ear surgery →</a></nav></section>`
};
