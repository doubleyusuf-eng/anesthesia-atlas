VERI.sorular = VERI.sorular || {};
VERI.sorular['kl02b-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Placement and function of supraglottic devices', kaynak: '[[K7 s. 580–587]]',
  onermeler: [
    {t:'The classic LMA provides the same protection as a cuffed tracheal tube if gastric contents are regurgitated.', d:false, n:'The LMA gives partial protection against pharyngeal secretions, but regurgitated gastric contents can reach the larynx. [[K7 s. 580–581]]'},
    {t:'Before the classic LMA is inserted, only the back of the cuff is lubricated.', d:true, n:'The leading edge of the cuff is flattened and lubricant is limited to the back surface. [[K7 s. 583]]'},
    {t:'A gastric tube can be passed through the ProSeal.', d:true, n:'The ProSeal allows a gastric tube to be passed to decompress the stomach. [[K7 s. 585]]'},
    {t:'With the Combitube in the oesophagus, ventilation is through the short clear lumen.', d:false, n:'In this position the side holes of the long blue lumen direct gas towards the larynx. [[K7 s. 586]]'},
    {t:'The King tube has two separate lines for inflating the balloons.', d:false, n:'A single inflation line supplies both the hypopharyngeal balloon and the oesophageal balloon. [[K7 s. 587]]'}
  ]
};
VERI.sorular['kl02b-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Endotracheal tube and cuff', kaynak: '[[K7 s. 588–590]]',
  onermeler: [
    {t:'The French size is three times the external diameter in millimetres.', d:true, n:'The French scale uses the external diameter, whereas the usual millimetre size of the tube is the internal diameter. [[K7 s. 588]]'},
    {t:'The Murphy eye provides an alternative gas pathway when the main opening of the tube rests against the tracheal wall.', d:true, n:'The additional hole near the tip reduces the chance of complete obstruction when the main opening rests against the wall or the carina. [[K7 s. 588]]'},
    {t:'A low-volume high-pressure cuff reduces the risk of mucosal ischaemia during prolonged intubation.', d:false, n:'Ischaemic mucosal injury is more frequent with a high-pressure cuff. [[K7 s. 589]]'},
    {t:'Nitrous oxide diffusion can increase cuff pressure during anaesthesia.', d:true, n:'Nitrous oxide can pass from the tracheal mucosa into the cuff. [[K7 s. 589]]'},
    {t:'Biting down on an armoured tube can permanently occlude its lumen.', d:true, n:'If excessive force deforms an armoured tube, its lumen may remain occluded and the tube must be replaced. [[K7 s. 589–590]]'}
  ]
};
VERI.sorular['kl02b-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Indirect visualisation of the glottis', kaynak: '[[K7 s. 592–598]]',
  onermeler: [
    {t:'The 60° GlideScope blade described in the book is suitable for direct laryngoscopy.', d:false, n:'This angulation prevents direct vision and requires a stylet matching the curve of the blade. [[K7 s. 595]]'},
    {t:'The Airtraq has a channel that directs the tube towards the glottis.', d:true, n:'Under optical visualisation the tube advances along the guide channel of the device. [[K7 s. 596]]'},
    {t:'A clear view of the glottis at video laryngoscopy guarantees that the tube will pass easily into the trachea.', d:false, n:'Directing the tube tip towards the glottis can be difficult even when the opening is fully seen. [[K7 s. 593]]'},
    {t:'Wires are used to angle the tip of the flexible fibreoptic bronchoscope.', d:true, n:'The angulation wires change the direction of the insertion tube. [[K7 s. 598]]'},
    {t:'With suitable blades of the Storz DCI system, both direct and indirect vision can be obtained.', d:true, n:'Video blades that retain their conventional shape allow both methods of viewing. [[K7 s. 593]]'}
  ]
};

const KL02B_OKUMA = {
  lma: [
    'The standard 15 mm connector at the proximal end of the wide airway tube connects the mask to the breathing circuit. [[K7 s. 581]]',
    'In the figure, the ring around the opening of the mask is the elliptical cuff at the distal end. [[K7 s. 581]] When inflated in the hypopharynx, the cuff forms a low-pressure seal around the laryngeal inlet. [[K7 s. 581]]',
    'Air is delivered to the cuff through a separate pilot line. [[K7 s. 581]]',
    'Gas passes from the wide-lumen tube to the mask opening, and from there through the glottis and trachea to the lungs. [[K7 s. 580–581]]'
  ],
  yerlestir: [
    'Select the appropriate size for the patient, check for leaks and fully deflate the cuff. [[K7 s. 582–583]] The leading edge should face away from the opening, no fold should remain at the tip, and lubricant should be applied to the back surface only. [[K7 s. 582–583]]',
    'Ensure adequate anaesthesia and place the patient in the sniffing position: neck flexed, head extended. [[K7 s. 582–583]] While the other hand stabilises the occiput, the middle finger can push the mandible down. [[K7 s. 582]]',
    'Press the tip against the hard palate under direct vision and advance it into the hypopharynx, following the palate with the index finger. [[K7 s. 582–583]] Forward pressure keeps the tip flat and prevents it from catching on the tongue. [[K7 s. 582]] Do not hold the jaw open once the mask is in the mouth, and keep the longitudinal black line on the tube facing the upper lip. [[K7 s. 582–583]]',
    'Withdraw the other fingers, slightly pronate the forearm and advance the mask in a single movement. [[K7 s. 582]] Grasp the tube with the other hand, withdraw the index finger and press slowly downwards until resistance is felt. [[K7 s. 582–583]]',
    'Inflate the cuff with the volume appropriate for the selected size and tape the tube to the facial skin. [[K7 s. 581–583]] Maintain the depth of anaesthesia while positioning the patient. [[K7 s. 583]]',
    'Coughing and opening the mouth on command can indicate the return of airway reflexes. [[K7 s. 581]] Delay pharyngeal suction, cuff deflation and mask removal until the patient is awake. [[K7 s. 583]]'
  ],
  combi: [
    'The distal tip lies in the oesophagus in approximately 95% of cases. [[K7 s. 586]] Gas delivered through the long blue tube leaves through the side holes towards the larynx, and the short clear tube can be used to empty the stomach. [[K7 s. 586]]',
    'If the distal tip has entered the trachea, the open end of the short clear tube forms the route to the lungs. [[K7 s. 586]] In this placement, use the clear lumen for ventilation. [[K7 s. 586]]',
    'In the King tube, the small balloon sits in the oesophagus and the large balloon in the hypopharynx, and both are inflated through a single line. [[K7 s. 587]] Gas to the lungs exits between the two balloons, and the suction port distal to the oesophageal balloon allows the stomach to be emptied. [[K7 s. 587]]',
    'If ventilation is difficult after the balloons are inflated, the tube has most likely been advanced too far. [[K7 s. 587]] Slowly withdraw the device until compliance improves. [[K7 s. 587]]'
  ],
  ett: [
    'The valve prevents air from escaping after the cuff has been inflated. [[K7 s. 589]]',
    'The pilot balloon gives only a rough assessment of cuff inflation. [[K7 s. 589]]',
    'The thin line runs within the tube wall and connects the valve to the cuff. [[K7 s. 589]]',
    'Contact of the cuff with the trachea limits leakage of gas delivered under positive pressure and reduces the likelihood of aspiration. [[K7 s. 589]]',
    'Even when the main opening rests against the carina or trachea, the Murphy eye provides a second opening through which gas can pass. [[K7 s. 588]]',
    'The bevel at the distal tip makes it easier to see the vocal cords and pass the tube between them. [[K7 s. 588]]'
  ],
  secim: [
    'First define the outcome you want: when bag-mask ventilation and tracheal intubation have failed, the aim is to deliver gas to the lungs again. [[K7 s. 580]] [[K7 s. 584]] Once the LMA is in place, the cuff around the glottis can achieve this, and the inside of the tube can be used as a conduit for a subsequent intubation attempt. [[K7 s. 581]] [[K7 s. 584]]',
    'If the problem is that the face mask does not fit the face, the LMA achieves its seal at the laryngeal inlet instead of the face. [[K7 s. 580–581]] This distinction matters in a patient whose mask ventilation is difficult for reasons such as a beard. [[K7 s. 580]]',
    'If the problem is the possibility of regurgitation of gastric contents, separate two questions: can the stomach be emptied, and how well is the trachea protected from aspiration? [[K7 s. 580–581]] A gastric tube can be passed through the ProSeal, but this channel does not provide the protection against aspiration that a cuffed tracheal tube gives. [[K7 s. 580]] [[K7 s. 585]]',
    'If the problem is the pressure needed to deliver gas to the lungs, consider the effect of low compliance. [[K7 s. 584]] K7 lists low compliance requiring a peak inspiratory pressure above 30 cmH₂O among the relative contraindications. [[K7 s. 584]] This value is a different quantity from the volume of air given to the LMA cuff. [[K7 s. 584]]'
  ],
  olcu: [
    'For a term infant, the oral tube recommended in the table has an internal diameter of 3.5 mm and a cut length of 12 cm. [[K7 s. 589]] In the adult and infant rows the values are read directly, whereas in the child row both measures are calculated from age. [[K7 s. 589]]',
    'In the child row, add one quarter of the age to 4 for the internal diameter, and half of the age to 12 for the cut length. [[K7 s. 589]] For example, if an age of five years is used, the equations give 4 + 5/4 = 5.25 mm and 12 + 5/2 = 14.5 cm respectively. [[K7 s. 589]] These are the mathematical results of the relationships in the table. [[K7 s. 589]]',
    'For an adult woman, the recommendation is a range of 7.0–7.5 mm rather than a single internal diameter, and the cut length is given as 24 cm. [[K7 s. 589]] Within the diameter range, the choice weighs the advantage for gas flow against the likelihood of airway trauma. [[K7 s. 588–589]]',
    'In the adult male row, the internal diameter range rises to 7.5–9.0 mm, but the recommended cut length is the same as for the adult woman. [[K7 s. 589]] The 24 cm in the two adult rows is the cut length the book gives for an oral tube. [[K7 s. 589]]'
  ],
  kaf: [
    'A cuff that generates high pressure with a small volume is associated with more ischaemic damage to the tracheal mucosa. [[K7 s. 589]] This property limits its use in prolonged intubation. [[K7 s. 589]]',
    'Mucosal injury is less common with a high-volume low-pressure cuff, and this type is used most often. [[K7 s. 589]] Because the cuff contacts a larger area of mucosa, it may increase the risk of a sore throat, and its floppiness can make the tube harder to insert. [[K7 s. 589]] The likelihood of aspiration and spontaneous extubation may also increase. [[K7 s. 589]]',
    'Cuff pressure depends on the volume of air delivered, the ratio of cuff diameter to tracheal diameter, the compliance of the trachea and cuff, and intrathoracic pressure. [[K7 s. 589]] Coughing raises cuff pressure. [[K7 s. 589]]',
    'During general anaesthesia, nitrous oxide can pass from the tracheal mucosa into the cuff and cuff pressure can rise. [[K7 s. 589]] Even if no additional air is put into the cuff, the pressure can rise during the course of anaesthesia. [[K7 s. 589]]'
  ],
  bleyd: [
    'The Macintosh is the most common curved blade design in North America. [[K7 s. 590]]',
    'The Miller is the most common straight blade design in North America. [[K7 s. 590]]'
  ],
  video: [
    'The Storz DCI system has Macintosh and Miller video blades in paediatric and adult sizes, with an optional optical intubation stylet. [[K7 s. 593–594]] The conventional blade shape also allows direct vision. [[K7 s. 593]]',
    'In the portable McGrath model, the blade length can be adjusted to suit patients ranging from a five-year-old child to an adult. [[K7 s. 594]] When the distance between the head and the upper chest is shortened in morbid obesity, detaching the blade from the handle can make insertion easier. [[K7 s. 594]] It is introduced in the midline and the laryngeal structures are viewed from a little distance. [[K7 s. 594]]',
    'The single-use paediatric and adult blades of the GlideScope are advanced in the midline until the glottis is seen. [[K7 s. 595]] The 60° angle of the model in the book prevents direct vision. [[K7 s. 595]] Once the glottis has been identified on the screen, a stylet matching the blade shape is used, because the tube must also follow a curved path. [[K7 s. 595]]',
    'The Airtraq is a single-use optical device available in paediatric and adult sizes. [[K7 s. 596]] The channel of the blade, advanced in the midline, directs the tube towards the glottis, and not bringing the tip too close to the glottis increases the chance of success. [[K7 s. 596]]',
    'The video intubation stylet is advanced with its own light and imaging system, and the glottis is then identified. [[K7 s. 597]] It may cause less movement of the cervical spine than other techniques. [[K7 s. 597]]'
  ],
  bronkoskop: [
    'The incoherent fibre bundle carries light from an external source or a source in the handle to the distal end. [[K7 s. 597–598]]',
    'After the light source illuminates the distal field, the coherent bundle is the pathway that carries the image of that field to the operator. [[K7 s. 597–598]] This bundle provides a high-resolution image. [[K7 s. 598]] Each of the two bundles in the insertion tube contains 10,000–15,000 fibres. [[K7 s. 597]]',
    'The separate channel is used for suctioning secretions, delivering oxygen and applying local anaesthetic. [[K7 s. 598]] It is difficult to clean, and inadequate cleaning or sterilisation can predispose to infection. [[K7 s. 598]]'
  ]
};
const kl02bSekil = (id, ad, not) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl02b_${id}">${KL02B_OKUMA[id].map(m=>'<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${not ? `<p class="viz-foot">${not}</p>` : ''}</div>`;
const KL02B_NAV = [['lma','Laryngeal mask'],['yer','Insertion and selection'],['combi','Combitube and King'],['ett','Tracheal tubes'],['bleyd','Direct vision'],['video','Video laryngoscopy'],['fob','Fibreoptic bronchoscope'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/klinik/02b'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 2 · Lesson 02b',
  baslik:'Supraglottic airway devices, laryngoscopes and video laryngoscopy',
  lede:'Which lumen will you use to deliver air? Why might the tube fail to advance even though you can see the glottis on the screen?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL02B_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl02b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl02b-lma">
<h2>Where does the laryngeal mask form its seal?</h2>
<p class="intro">A supraglottic airway device connects the breathing circuit or bag to a tube ending in the hypopharynx and directs gas towards the glottis. [[K7 s. 580]]</p>
${kl02bSekil('lma','From the circuit to the laryngeal inlet')}
<p>These devices can be used during anaesthesia in both spontaneously breathing and ventilated patients. [[K7 s. 580]] When bag-mask ventilation and intubation fail, some can also provide a conduit for an endotracheal tube (ETT). [[K7 s. 580]]</p>
<p>The arrangements that limit gas leakage through the mouth vary with the model. [[K7 s. 580]] By occluding the oesophagus to different degrees, they reduce gastric insufflation, and in some models gastric contents can be aspirated through a separate port. [[K7 s. 580]] None gives as much protection against aspiration pneumonitis as a correctly placed cuffed ETT. [[K7 s. 580]]</p>
<h3>Three structures bordering the cuff</h3>
<p>In the ideal position, the laryngeal mask airway (LMA) has the base of the tongue at its upper border, the piriform sinuses on either side, and the upper oesophageal sphincter at its lower border. [[K7 s. 581]] If the oesophageal opening lies inside the cuff ring, the stomach may be inflated and regurgitation may develop. [[K7 s. 581]] The mask partly prevents pharyngeal secretions from reaching the larynx. [[K7 s. 581]]</p>
<h3>What changes with the model?</h3>
<ul><li>A gastric tube can be passed through the <b>ProSeal</b> to decompress the stomach. [[K7 s. 585]]</li>
<li>The <b>i-gel</b> forms its seal with a gel structure rather than an inflated cuff. [[K7 s. 585]]</li>
<li>The <b>Fastrach</b> is designed to facilitate passage of an endotracheal tube through the mask. [[K7 s. 585]]</li>
<li>The <b>CTrach</b> contains a camera to facilitate passage of the tube. [[K7 s. 585]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl02b-yer">
<h2>LMA selection, insertion and removal</h2>
<p class="intro">The LMA is advanced blindly into the hypopharynx, but the tip can be seen directly as it is placed against the hard palate at the mouth entrance. [[K7 s. 581–582]] Slightly deeper anaesthesia and muscle relaxation are needed than for insertion of an oral airway. [[K7 s. 581]]</p>
${kl02bSekil('yerlestir','From preparation to the return of airway reflexes','Midline sagittal section, anterior to the left. The steps follow the order in Table 19–2 and Figure 19–14. [[K7 s. 582–583]]')}
<div class="viz"><div class="viz-head"><h3>Directing the LMA tip towards the hard palate</h3></div><div data-viz="kl02b_yerlestir_res"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Patient size and cuff volume</h3>
<table class="tbl kl02b-tablo"><thead><tr><th>Patient and weight</th><th>LMA size</th><th>Air in the cuff</th></tr></thead><tbody>
${[['Infant, &lt;6.5 kg','1','2–4 mL'],['Child, 6.5–20 kg','2','Up to 10 mL'],['Child, 20–30 kg','2,5','Up to 15 mL'],['Small adult, &gt;30 kg','3','Up to 20 mL'],['Medium-sized adult, &lt;70 kg','4','Up to 30 mL'],['Large adult, &gt;70 kg','5','Up to 30 mL']].map(([a,b,c])=>`<tr><th scope="row">${a}</th><td>${b}</td><td>${c} [[K7 s. 584]]</td></tr>`).join('')}
</tbody></table>
<p>First consider the patient's build and weight together, then look at the cuff volume for the size you have chosen. [[K7 s. 584]] For example, the maximum cuff volume for a size 3 LMA in a small adult is 20 mL. For sizes 4 and 5, the maximum is 30 mL. [[K7 s. 584]]</p>
<p>After insertion, common causes of obstruction are the epiglottis folding downwards and transient laryngospasm. [[K7 s. 583]] Anatomical differences can prevent the mask from seating. [[K7 s. 581]] When attempts to correct the position fail, most practitioners try one size larger or one size smaller. [[K7 s. 581]]</p>
<h3>Comparison with the face mask and the tracheal tube</h3>
<div class="cols"><div class="card"><h4>When changing from a face mask to an LMA</h4>
<ul><li>The hands are freed, keeping the airway open is often easier, and a better seal is obtained in a bearded patient. [[K7 s. 585]]</li>
<li>In ear, nose and throat surgery it obstructs the working field less, and facial nerve and eye injury and operating-theatre gas pollution are reduced. [[K7 s. 585]]</li>
<li>Protection against secretions is gained, but the procedure is more invasive and the likelihood of airway trauma increases. [[K7 s. 585]]</li>
<li>Its use requires a separate skill, deeper anaesthesia and some movement at the temporomandibular joint. [[K7 s. 585]] Nitrous oxide can diffuse into the cuff, and contraindications are considered in patient selection. [[K7 s. 585]]</li></ul></div>
<div class="card"><h4>Compared with tracheal intubation</h4>
<ul><li>The LMA is less invasive, requires neither neck movement nor a muscle relaxant, and can be useful in difficult intubation. [[K7 s. 584–585]]</li>
<li>Dental and laryngeal trauma, laryngospasm and bronchospasm may be less frequent. [[K7 s. 584–585]] The risk of oesophageal or endobronchial intubation is eliminated. [[K7 s. 585]]</li>
<li>The airway is less secure, safety is reduced in the prone and jackknife positions, and the positive ventilation pressure that can be applied is limited. [[K7 s. 585]]</li>
<li>Gas leakage and environmental pollution may increase, the stomach may be inflated, and the risk of aspiration of gastrointestinal contents rises. [[K7 s. 585]]</li></ul></div></div>
<h3>Relative contraindications</h3>
<ul><li>A pathology such as a pharyngeal abscess, or pharyngeal obstruction. [[K7 s. 584]]</li>
<li>Conditions that increase the risk of aspiration of gastric contents, such as pregnancy and hiatal hernia. [[K7 s. 584]]</li>
<li>Low lung compliance, as in restrictive disease, with a need for a peak inspiratory pressure above 30 cmH₂O. [[K7 s. 584]]</li></ul>

${kl02bSekil('secim','Which clinical problem changes the choice of device?','The 30 cmH₂O threshold is the only value on the gauge taken from the book. The needle movement is illustrative. [[K7 s. 584]]')}
<h3>Rescue and complications</h3>
<p>In a patient who cannot be ventilated with a mask or intubated, easy insertion and the reported success rate of 95–99% make the LMA a life-saving temporary option. [[K7 s. 584]] Once gas has been delivered to the lungs by insertion, using the mask as an intubation aid is a separate step. [[K7 s. 580]] [[K7 s. 584]]</p>
<p>An elastic bougie, a jet ventilation stylet, a flexible fibreoptic bronchoscope or a small-diameter ETT (6.0 mm) can be passed through the LMA. [[K7 s. 584]] Some models allow a larger tube to be passed, with or without a bronchoscope. [[K7 s. 584]] If the airway must be secured while the patient is awake, the LMA can be placed with topical anaesthesia and bilateral superior laryngeal nerve blocks. [[K7 s. 584]]</p>
<ul><li>A <b>common complaint</b> after use of a supraglottic device is sore throat. [[K7 s. 585]]</li>
<li><b>Reported nerve injuries</b> involve the lingual, hypoglossal and recurrent laryngeal nerves. [[K7 s. 585]]</li>
<li><b>Measures that may reduce the risk</b> are choosing the correct size, not overinflating the cuff, lubricating adequately and moving the jaw gently during insertion. [[K7 s. 585]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl02b-combi">
<h2>The path of gas in the Combitube and King tube</h2>
<p class="intro">In the Combitube, the lumen to use for ventilation depends on whether the distal tip has entered the oesophagus or the trachea. [[K7 s. 586]]</p>
${kl02bSekil('combi','Combitube and King tube: which hole does the gas leave through?','The devices in Figures 19–15 and 19–16 are placed in a sagittal section. [[K7 s. 585–587]]')}
<div class="viz"><div class="viz-head"><h3>Cuffs and gas outlets of the Combitube and King tube</h3></div><div data-viz="kl02b_combi_res"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The Combitube consists of two adjacent tubes, each with its own 15 mm connector proximally. [[K7 s. 585]] The tip of the long blue tube is closed, so gas leaves through its side holes. [[K7 s. 585]] The tip of the short clear tube is open and has no side hole. [[K7 s. 585]]</p>
<p>The device is usually advanced blindly through the mouth until the two black rings on its body lie between the upper and lower teeth. [[K7 s. 585–586]] After placement, both cuffs are fully inflated; the volume of the proximal cuff is 100 mL and that of the distal cuff is 15 mL. [[K7 s. 586]]</p>
<h3>Two balloons and one inflation line in the King laryngeal tube</h3>
<p>The small balloon lies in the oesophagus and the large balloon in the hypopharynx, and both are inflated through the same line. [[K7 s. 587]] Gas to the lungs exits between the two balloons, whereas the suction port used to empty the stomach lies distal to the oesophageal balloon. [[K7 s. 587]]</p>
<p class="note">If ventilation is difficult after the balloons are inflated, the King tube may have been advanced too far. [[K7 s. 587]] Slowly withdraw the tube until compliance improves. [[K7 s. 587]]</p>
<details class="card"><summary>Why is the same question answered differently for the two devices?</summary><p>For the Combitube the question should be "Where is the distal tip?", because one lumen connects to the side holes and the other to the opening at the tip. [[K7 s. 585–586]] In the King tube, the outlet that delivers gas to the lungs lies between the two balloons. [[K7 s. 587]] When ventilation becomes difficult after placement, the correction described in the book for this device is to withdraw the tube slowly and watch for a change in compliance. [[K7 s. 587]]</p></details>
</section>
<section class="wrap blk ders-sec" id="kl02b-ett">
<h2>Diameter, cuff and purpose of the endotracheal tube</h2>
<p class="intro">Endotracheal intubation is used both in general anaesthesia and in mechanical ventilation of the critically ill. [[K7 s. 587]] The cuff, which seals the space between the trachea and the tube, permits positive-pressure ventilation and reduces the likelihood of aspiration. [[K7 s. 589]]</p>
${kl02bSekil('ett','Airway and cuff inflation line in the Murphy tube')}
<p>ETT manufacture is governed by standards; for the USA the book cites ANSI Z–79. [[K7 s. 588]] The most commonly used material is polyvinyl chloride, and placing a stylet in the lumen changes the shape and stiffness of the tube. [[K7 s. 588]]</p>
<p>The bevel on the patient side makes it easier to see the vocal cords and to pass the tube between them. [[K7 s. 588]] The additional side opening in the Murphy tube reduces the likelihood of complete obstruction when the main opening at the tip rests against the carina or the tracheal wall. [[K7 s. 588]]</p>
<h3>Read the internal diameter and the cut length separately</h3>
<p>Diameter is the main determinant of resistance to flow, and the length and curvature of the tube also contribute. [[K7 s. 588]] A wider tube gives an advantage for flow, whereas a smaller diameter may limit airway trauma. [[K7 s. 588]] The size usually denotes the internal diameter in millimetres, whereas the less commonly used French size is three times the external diameter in millimetres. [[K7 s. 588]]</p>
<table class="tbl kl02b-tablo"><thead><tr><th>Oral ETT</th><th>Internal diameter (mm)</th><th>Cut length (cm)</th></tr></thead><tbody>
${[['Term infant','3,5','12'],['Child (age, years)','4 + age/4','12 + age/2'],['Adult woman','7,0–7,5','24'],['Adult man','7,5–9,0','24']].map(([a,b,c])=>`<tr><th scope="row">${a}</th><td>${b}</td><td>${c} [[K7 s. 589]]</td></tr>`).join('')}
</tbody></table>
${kl02bSekil('olcu','Use the table to find oral tube sizes by age','Table 19–5. The book gives no age limit for the child equation; the line is drawn for ages 1–12 years. [[K7 s. 589]]')}
<h3>The cuff inflation system</h3>
${kl02bSekil('kaf','How does cuff design change contact with the mucosa?','Pressure and contact are shown in relative terms; the book gives no numerical cuff pressure. [[K7 s. 589]]')}
<p>In most adult tubes the valve prevents air from leaking back, and the pilot balloon gives a rough indication of cuff inflation. [[K7 s. 589]] A thin line embedded in the tube wall connects the valve to the cuff. [[K7 s. 589]] Uncuffed tubes are commonly used in infants and small children, but cuffed paediatric tubes are increasingly preferred. [[K7 s. 589]]</p>
<p>Cuff pressure depends on the volume of air delivered, the ratio of cuff diameter to tracheal diameter, the compliance of the two structures and intrathoracic pressure. [[K7 s. 589]] Coughing increases the pressure, and passage of nitrous oxide from the tracheal mucosa into the cuff during anaesthesia can also cause a rise in pressure. [[K7 s. 589]]</p>
<h3>Special-purpose tubes</h3>
<ul><li><b>Head and neck surgery and the prone position.</b> A flexible tube reinforced with a spiral wire resists kinking. [[K7 s. 589]] Excessive pressure, such as biting by an awakening patient, can permanently close the lumen, in which case the tube is replaced. [[K7 s. 589–590]]</li>
<li><b>Surgical access.</b> Microlaryngeal tubes and preformed oral and nasal tubes for head and neck surgery are available. [[K7 s. 590]]</li>
<li><b>Lung isolation.</b> A double-lumen tube or an ETT with a bronchial blocker allows one-lung ventilation. [[K7 s. 590]] With the VivaSight-DL, the integrated camera helps guide placement of the double-lumen tube. With the VivaSight-SL, it helps guide placement of the endobronchial blocker. [[K7 s. 590]]</li>
<li><b>Laser surgery.</b> Metal tubes have been designed to reduce the fire hazard when a laser is used in the airway. [[K7 s. 590]]</li>
<li><b>Thyroid surgery.</b> Nerve integrity monitor (NIM) tubes allow the function of the recurrent laryngeal nerve to be monitored. [[K7 s. 590]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl02b-bleyd">
<h2>The line of sight in direct laryngoscopy</h2>
<p class="intro">To see the glottis with direct laryngoscopy, the structures of the mouth, pharynx and larynx must be suitably aligned. [[K7 s. 592]]</p>
${kl02bSekil('bleyd','Recognise the Macintosh and Miller blades in profile')}
<p>The laryngoscope is used to examine the larynx and to facilitate tracheal intubation. [[K7 s. 590]] Usually, batteries in the handle power a bulb at the tip of the blade, or a bulb illuminates a fibreoptic bundle that carries the light to the tip. [[K7 s. 590]] Laryngoscopes with a fibreoptic light bundle in the blade can be made compatible with magnetic resonance imaging. [[K7 s. 590]]</p>
<p>Blade selection is determined by the patient's anatomy and the operator's preference, so experience with different designs is needed. [[K7 s. 590]] The sniffing position and external manipulation of the larynx, including cricoid pressure, during direct laryngoscopy are the examples the book gives of manoeuvres to improve the view. [[K7 s. 592]]</p>
</section>
<section class="wrap blk ders-sec" id="kl02b-video">
<h2>The view and the path of the tube in video laryngoscopy</h2>
<p class="intro">In the difficult airway, indirect laryngoscopy generally improves the view of the larynx, but even when the glottis is clearly seen, directing the tube into the trachea can be difficult. [[K7 s. 593]]</p>
${kl02bSekil('video','Image and tube guidance by device','Profile diagram of the devices in Figures 19–20 to 19–23; proportions are approximate. [[K7 s. 593–597]]')}
<div class="viz"><div class="viz-head"><h3>View and tube path in four indirect laryngoscopes</h3></div><div data-viz="kl02b_video_res"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Devices such as the DCI, GlideScope, McGrath and Airway transmit the image to the operator with a video chip at the blade tip, whereas the Airtraq does so with a lens and mirror system. [[K7 s. 592]] In choosing a device, the angulation of the blade, the presence of a channel to guide the tube, and whether the device is single-use or reusable are important. [[K7 s. 592]]</p>
<div class="cols"><div class="card"><h3>Sharing the view</h3>
<p>In the authors' view, indirect vision offers limited additional benefit to an experienced operator intubating a normal airway. [[K7 s. 592–593]] In training, the instructor can follow what the trainee sees, and the assistant can modify the manoeuvre according to the same image. [[K7 s. 592–593]]</p>
<p>Use in easy airways builds familiarity with the device for situations in which direct vision cannot be obtained. [[K7 s. 593]] An experienced operator may not be available for every patient who needs emergency intubation. [[K7 s. 593]]</p></div>
<div class="card"><h3>Steering the tube</h3>
<p>An ETT stylet is recommended in video laryngoscopy, and some devices have their own dedicated stylets. [[K7 s. 593]] Shaping the tube and stylet similarly to the curve of the blade often makes it easier for the tube to pass through the glottis. [[K7 s. 593]]</p>
<p>Indirect laryngoscopy may move the cervical spine less. [[K7 s. 593]] All precautions for airway manipulation in a possible cervical fracture are maintained. [[K7 s. 593]] Because no single device succeeds in every situation, one must be proficient with more than one option. [[K7 s. 597]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="kl02b-fob">
<h2>Three separate pathways in the flexible fibreoptic bronchoscope</h2>
<p class="intro">Cervical instability, restricted movement of the temporomandibular joint, or congenital or acquired upper airway abnormalities can make direct and indirect laryngoscopy undesirable or impossible. [[K7 s. 597]]</p>
${kl02bSekil('bronkoskop','Follow the light, the image and the working channel','The section shows the structures in Figure 19–24A; the number of wires is schematic. [[K7 s. 597–598]] The book does not mention scrambling of the pattern in the incoherent bundle; it is drawn schematically to separate the functions of the two bundles. [[K7 s. 598]]')}
<div class="viz"><div class="viz-head"><h3>Controls and tube cross-section of the flexible bronchoscope</h3></div><div data-viz="kl02b_bronkoskop_res"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>In these situations, or when awake intubation is planned, the flexible fibreoptic bronchoscope allows indirect viewing of the larynx. [[K7 s. 597]] In a clad glass fibre, light travels by internal reflection and emerges from the opposite end. [[K7 s. 597]] For the optical basis of this principle, see the lesson <a href="#/dersler/fizik/15a">Refraction, optical fibres and fibreoptic endoscopes</a>.</p>
<p>The operator uses the angulation wires to steer the distal tip of the insertion tube. [[K7 s. 598]] The practical steps of intubation are covered in <a href="#/dersler/klinik/02c">the next lesson</a>.</p>
</section>
<section class="wrap blk ders-sec" id="kl02b-p1"><h2>Part I · Multiple true / false</h2><p>Judge each statement separately.</p>
<div data-viz="mtf" data-q="kl02b-1"></div><div data-viz="mtf" data-q="kl02b-2"></div><div data-viz="mtf" data-q="kl02b-3"></div></section>
<section class="wrap blk ders-sec" id="kl02b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Failed mask ventilation and intubation</h3><p>How would you explain the temporary role of the LMA in this situation? [[K7 s. 584]] Once the airway is patent, which options would you consider for passing a tube?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Give priority to ventilation and explain that the LMA can provide a temporary airway with the seal it forms around the glottis. [[K7 s. 580–581]] [[K7 s. 584]]</li>
<li>Weigh the risk of aspiration and the need for a high inspiratory pressure. [[K7 s. 584]]</li>
<li>Choose the appropriate size, test and deflate the cuff, lubricate its back surface, and advance it along the hard palate under adequate anaesthesia. [[K7 s. 582–583]]</li>
<li>If ventilation is inadequate, assess epiglottic folding, laryngospasm and the fit of the mask. [[K7 s. 581–583]]</li>
<li>Explain that for intubation a bougie, a fibreoptic bronchoscope or a small-diameter (6.0 mm) ETT can be passed through the mask. [[K7 s. 584]]</li></ol>
<p class="note"><b>Draw / Explain.</b> Show the base of the tongue, the piriform sinuses and the upper oesophageal sphincter around the LMA cuff. [[K7 s. 581]] Explain where the gas may go if the oesophageal opening lies inside the ring. [[K7 s. 581]]</p>
<h3>Possible follow-up questions</h3><ul><li>You have placed a King tube and inflated the balloons, but ventilation is difficult. Which positional error would you consider? [[K7 s. 587]]</li><li>You see the glottis clearly with the GlideScope, yet the tube will not advance. How does this affect your choice of stylet shape? [[K7 s. 595]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl02b-ozet"><h2>Summary</h2><ul class="ozet">
<li>The LMA surrounds the laryngeal inlet, and its protection against gastric contents is lower than that of a cuffed tracheal tube. [[K7 s. 580–581]]</li>
<li>If the tip of the Combitube is in the oesophagus, ventilate through the blue lumen; if it is in the trachea, through the clear lumen. [[K7 s. 586]]</li>
<li>ETT diameter is chosen by balancing flow against tissue trauma. [[K7 s. 588]]</li>
<li>In video laryngoscopy, seeing the glottis and bringing the tube tip to the glottis are separate skills. [[K7 s. 593]]</li>
<li>In the flexible bronchoscope, light and image are carried by different bundles, and the working channel is reserved for suction, oxygen and local anaesthetic. [[K7 s. 597–598]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="02b"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/02a">← Airway anatomy, assessment, preoxygenation and mask ventilation</a><a href="#/dersler/klinik/02c">Next: Direct, nasotracheal and flexible fibreoptic intubation →</a></nav></section>`
};
