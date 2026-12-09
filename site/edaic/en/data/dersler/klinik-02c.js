VERI.sorular = VERI.sorular || {};
VERI.sorular['kl02c-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Preparing for direct laryngoscopy and passing the tube', kaynak: '[[K7 s. 599–602]]',
  onermeler: [
    {t:'Every patient receiving general anaesthesia needs tracheal intubation.', d:false, n:'For short, minor procedures, ventilation by face mask or laryngeal mask is often sufficient. [[K7 s. 599]]'},
    {t:'Flickering when the laryngoscope bulb is moved suggests poor electrical contact.', d:true, n:'A contact fault makes the light intermittent, whereas a failing battery makes it progressively dimmer. [[K7 s. 599]]'},
    {t:'The tip of a curved blade is usually placed in the vallecula.', d:true, n:'The tip of a curved blade lies in the vallecula, whereas a straight blade lifts the epiglottis directly. [[K7 s. 602]]'},
    {t:'Feeling the firmness of the pilot balloon with a finger reliably shows that cuff pressure is adequate.', d:false, n:'Palpating the pilot balloon cannot reliably distinguish inadequate from excessive cuff pressure. [[K7 s. 602]]'},
    {t:'In the sniffing position the lower cervical spine is extended.', d:false, n:'Head support produces flexion of the lower cervical region, and extension occurs at the atlanto-occipital joint. [[K7 s. 600]]'}
  ]
};
VERI.sorular['kl02c-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Confirming tube placement and choosing an approach when difficulties arise', kaynak:'[[K7 s. 603–611]]',
  onermeler: [
    {t:'If there is no cardiac output, end-tidal CO₂ may not be detected.', d:true, n:'When there is no blood flow to the lungs, end-tidal CO₂ cannot be obtained from a tracheal tube either. [[K7 s. 603]]'},
    {t:'A continuous capnogram excludes endobronchial intubation.', d:false, n:'Exhaled CO₂ can also be detected with a tube that has advanced into a bronchus. [[K7 s. 603]]'},
    {t:'An early sign of endobronchial intubation may be a rise in peak inspiratory pressure.', d:true, n:'According to the book, a rise in pressure is often the first clue. [[K7 s. 603]]'},
    {t:'If the glottis is seen but the tube cannot be directed, a bougie can be used together with video laryngoscopy.', d:true, n:'A bougie can help pass the tube through the visualised laryngeal opening. [[K7 s. 611]]'},
    {t:'When mask ventilation also becomes difficult, the same failed intubation attempt should be continued.', d:false, n:'Switch immediately to an alternative airway technique. [[K7 s. 606]]'}
  ]
};
VERI.sorular['kl02c-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Nasal route and flexible fibreoptic intubation', kaynak:'[[K7 s. 612–616]]',
  onermeler: [
    {t:'The bevel of a nasotracheal tube is turned towards the turbinates.', d:false, n:'The bevel faces laterally, away from the turbinates. [[K7 s. 612]]'},
    {t:'In the blind nasal technique the tube is advanced during inspiration in the direction where the breath sounds are loudest.', d:true, n:'In a spontaneously breathing patient, breath sounds guide the tube towards the glottis. [[K7 s. 613]]'},
    {t:'Limited mouth opening favours the nasal fibreoptic route.', d:true, n:'When the mouth cannot be opened enough, the flexible bronchoscope can be advanced through the nose. [[K7 s. 614]]'},
    {t:'Keeping the bronchoscope shaft relatively straight makes the direction of the tip easier to control.', d:true, n:'When the handle is rotated, the distal tip rotates by a similar amount and in the same direction. [[K7 s. 615]]'},
    {t:'In an adult, the tube tip can be seen 3 cm above the carina before the bronchoscope is withdrawn.', d:true, n:'The book describes confirming the final position by direct vision at this distance. [[K7 s. 616]]'}
  ]
};

const KL02C_SEKILLER = {
  oral_res: [
    ['Blade tip and vallecula','The tip of a curved blade sits in the vallecula between the base of the tongue and the epiglottis. [[K7 s. 602]]'],
    ['Epiglottis','The tip of a curved blade is placed in the vallecula in front of the epiglottis, whereas the tip of a straight blade covers the epiglottis. [[K7 s. 602]]'],
    ['Vocal cords','The tube passes between the open vocal cords. [[K7 s. 602]]'],
    ['Tongue','The flange of the blade moves the tongue to the left and opens the field of view. [[K7 s. 602]]'],
    ['Upper incisors','Leave a gap between the blade and the upper incisors. [[K7 s. 602]]'],
    ['Handle','The handle is lifted upwards and away from the patient in a plane perpendicular to the jaw. [[K7 s. 602]]'],
    ['Oesophageal inlet','The pharynx opens into the oesophagus at the level of the cricoid. [[K7 s. 564]]']
  ],
  membran_res: [
    ['Thyroid cartilage','Forms the upper border of the cricothyroid membrane. [[K7 s. 568–569]]'],
    ['Cricothyroid membrane','Extends between the thyroid and cricoid cartilages. [[K7 s. 568–569]]'],
    ['Cricoid cartilage','The trachea begins immediately below this cartilage. [[K7 s. 569]]'],
    ['Tracheal rings','The cartilaginous rings support the trachea anteriorly. [[K7 s. 569]]'],
    ['Isthmus of the thyroid gland','In the drawing, the tissue between the two lobes is translucent. The cartilaginous rings of the trachea can be seen behind it. [[K7 s. 569]]'],
    ['Hyoid bone','In airway examination, the distance between the chin and the hyoid is assessed. [[K7 s. 628]]'],
    ['Suprasternal notch','The cuff of the tube can be assessed by palpation at the level of this notch. [[K7 s. 603–604]]']
  ],
  stile: [
    ['Connector','Seat the connector firmly in the tube to reduce the chance of disconnection from the breathing circuit. [[K7 s. 599]]'],
    ['Stylet','After placing the stylet inside the tube, shape the tip like a hockey stick. [[K7 s. 599–600]]'],
    ['Distal curve','With an anterior larynx, this curve makes it easier to direct the tube tip towards the glottis. [[K7 s. 599]]'],
    ['Cuff','Inflate the cuff with a syringe and detach the syringe. [[K7 s. 599]] Maintained pressure shows that the cuff and valve work. [[K7 s. 599]]'],
    ['Pilot balloon','Squeezing the pilot balloon cannot establish that the pressure applied to the tracheal mucosa is safe. [[K7 s. 602]]']
  ],
  pozisyon: [
    ['Head support','Place a pillow or soft support under the occiput to raise the head 5–10 cm above the operating table. [[K7 s. 600]]'],
    ['Lower cervical region','The support flexes the lower cervical spine. [[K7 s. 600]]'],
    ['Head extension','When extension at the atlanto-occipital joint is added to flexion of the lower neck, the sniffing position is achieved. [[K7 s. 600]]']
  ],
  oral: [
    ['Mouth','Open the mouth and, holding the laryngoscope in the left hand, advance the blade along the right side of the oropharynx without touching the teeth. [[K7 s. 602]] Sweep the tongue to the left and upwards with the flange of the blade to open the field of view for the tube. [[K7 s. 602]]'],
    ['Epiglottis','Usually place the tip of a curved blade in the vallecula, and lift the epiglottis directly with a straight blade. [[K7 s. 602]] With either blade, lift the handle upwards and away from the patient in a plane perpendicular to the mandible to see the vocal cords. [[K7 s. 602]]'],
    ['Glottis','To bring an anterior glottis into the line of sight, the operator or an assistant can apply external pressure on the larynx backwards, upwards and to the right (BURP). [[K7 s. 602]] Pass the tip of the tube, held in the right hand, between the open vocal cords. [[K7 s. 602]]'],
    ['Cuff','Leave the cuff beyond the larynx, in the upper trachea, and remove the blade while protecting the teeth. [[K7 s. 602]] Inflate the cuff with the minimum air that prevents a leak during positive-pressure ventilation. [[K7 s. 602]]']
  ],
  kontrol: [
    ['CO₂ persists','Persistent exhaled CO₂ over successive breaths is the strongest confirmation of tracheal placement, but it does not exclude advancement of the tube into a bronchus. [[K7 s. 603]]'],
    ['No CO₂','If there is no cardiac output, end-tidal CO₂ is not detected either. [[K7 s. 603]] If it is uncertain whether the tube is in the oesophagus or the trachea, repeat laryngoscopy to visualise the tube directly. [[K7 s. 603]]'],
    ['Peak pressure has risen','In endobronchial intubation, the first noticeable change is often a rise in peak inspiratory pressure. [[K7 s. 603]]'],
    ['Cuff high','A cuff palpated above the cricoid cartilage is too high. [[K7 s. 604]] A cuff left in the larynx for a long time can cause postoperative hoarseness and increases the risk of accidental extubation. [[K7 s. 604]]']
  ],
  asa: [
    ['Awake attempt','In an awake patient, non-invasive intubation or invasive access can be planned. [[K7 s. 607]] If the non-invasive attempt fails, cancelling the procedure, other anaesthetic options and the feasibility of invasive access are considered. [[K7 s. 607–608]]'],
    ['Adequate mask ventilation','If intubation fails after induction, consider calling for help, returning to spontaneous breathing and waking the patient. [[K7 s. 607]] As long as adequate ventilation by mask continues, a different intubation approach can be tried on the non-emergency pathway. [[K7 s. 607–608]] If ventilation by mask and SGA also becomes inadequate on this pathway, move to the emergency pathway. [[K7 s. 607]]'],
    ['Inadequate mask ventilation','If intubation fails and mask ventilation is inadequate, try a supraglottic airway device (SGA). [[K7 s. 607]] If adequate ventilation is achieved with the SGA, time is gained to consider alternative intubation approaches. [[K7 s. 607–608]]'],
    ['SGA ventilation also inadequate','If an SGA cannot be placed or ventilation remains inadequate, call for help and move to emergency airway management. [[K7 s. 607]] An SGA is used for emergency non-invasive ventilation, and if ventilation cannot be achieved with it either, emergency invasive access is needed. [[K7 s. 607–608]]']
  ],
  das: [
    ['Plan A','Ventilate with a mask, optimise head and neck position, and provide preoxygenation and adequate neuromuscular block. [[K7 s. 609]] If there is difficulty, call for help and observe the limit of 3 + 1 attempts with direct or video laryngoscopy. [[K7 s. 609]] Consider external laryngeal manipulation, a bougie and, if applied, release of cricoid pressure. [[K7 s. 609]] Maintain oxygenation and anaesthesia, and confirm success with capnography. [[K7 s. 609]]'],
    ['Plan B','Tell the team that intubation has failed and try to provide oxygenation with a second-generation SGA. [[K7 s. 609]] Make at most three attempts in total, changing the device or its size. [[K7 s. 609]] If ventilation is achieved, stop and weigh the risks. [[K7 s. 609]] The options are waking the patient, intubation through the device, proceeding without intubation, or tracheostomy or cricothyroidotomy. [[K7 s. 609–610]]'],
    ['Plan C','Announce failure of ventilation with the SGA and make a final attempt at two-person mask ventilation with adjuncts. [[K7 s. 609]] If mask ventilation is impossible, ensure neuromuscular block. [[K7 s. 609]] If ventilation succeeds, wake the patient. [[K7 s. 609–610]]'],
    ['Plan D','Declare a cannot intubate, cannot oxygenate (CICO) situation and call for help. [[K7 s. 609–610]] While continuing to deliver 100% oxygen via the upper airway, ensure neuromuscular block, extend the neck and proceed to scalpel cricothyroidotomy. [[K7 s. 610–611]]']
  ],
  membran: [
    ['Preparation','If intubation and oxygenation fail in an anaesthetised, paralysed patient, call for help for emergency front-of-neck access. [[K7 s. 610]] In the DAS plan in the book, the equipment needed is a No. 10 scalpel, a bougie and a cuffed tube with an internal diameter of 6 mm. [[K7 s. 610–611]] Locate the cricothyroid membrane by gripping the larynx by hand. [[K7 s. 611]]'],
    ['Not palpable','Make an 8–10 cm vertical skin incision, caudal to cephalad. [[K7 s. 611]] Separate the tissues bluntly with the fingers of both hands, identify and stabilise the larynx, and proceed to the step described for a palpable membrane. [[K7 s. 611]]'],
    ['Palpable','Make a transverse incision through the cricothyroid membrane and rotate the scalpel 90° so that the sharp edge faces caudally. [[K7 s. 611]] Slide the curved tip of the bougie along the blade into the trachea. [[K7 s. 611]]'],
    ['Tube placement and confirmation','Advance a lubricated 6 mm cuffed tube over the bougie into the trachea. [[K7 s. 611]] Ventilate, inflate the cuff, confirm the position of the tube with capnography and secure the tube. [[K7 s. 611]]']
  ],
  nazal: [
    ['Floor of the nose','Advance the tube, lubricated with water-soluble gel, along the floor of the nose, perpendicular to the face. [[K7 s. 612]] Drawing the proximal end towards the head helps the distal end follow the floor. [[K7 s. 612]]'],
    ['Inferior turbinate','The tube passes under the inferior turbinate, and its bevel faces laterally, away from the turbinates. [[K7 s. 612]]'],
    ['Tip in the oropharynx','Advance the tube slowly until its tip is seen in the oropharynx, then find the open vocal cords by laryngoscopy. [[K7 s. 612]] The tip often advances directly; if necessary it is directed between the cords with Magill forceps, without damaging the cuff. [[K7 s. 612]]']
  ],
  secim: [
    ['Difficult mask ventilation','If inability to ventilate by mask is anticipated or the upper airway is obstructed, awake fibreoptic intubation is chosen. [[K7 s. 614]]'],
    ['Easy mask ventilation','If intubation is expected to be difficult but mask ventilation appears easy, a fibreoptic attempt under anaesthesia can be considered. [[K7 s. 614]] This approach can also be used after failed intubation. [[K7 s. 614]]'],
    ['Neck movement','Minimising cervical movement in trauma and rheumatoid arthritis is one of the reasons for choosing the fibreoptic method. [[K7 s. 614]] In a patient who does not accept an awake procedure, fibreoptic intubation under anaesthesia can be considered for the same purpose. [[K7 s. 614]]'],
    ['Face or skull','Facial deformity and facial trauma are suitable conditions for the fibreoptic method. [[K7 s. 614]] In facial or skull injury, the mouth is chosen as the route of entry. [[K7 s. 614]]'],
    ['Limited mouth opening','If mouth opening is limited, the nasal route may be preferable for fibreoptic intubation. [[K7 s. 614]]']
  ],
  fob: [
    ['Oxygenation','Oxygen can be delivered into the channel through the suction port of the bronchoscope. [[K7 s. 614]] While supporting oxygenation, this flow can blow secretions away from the optical tip. [[K7 s. 614]]'],
    ['Pass the cords','Place the lubricated bronchoscope shaft in the lumen of the endotracheal tube and keep the shaft as straight as possible. [[K7 s. 615]] This way, when the handle is rotated, the distal tip rotates by a similar amount in the same direction. [[K7 s. 615]] As the bronchoscope tip emerges from the tube, use the view of the epiglottis or glottis to guide it between the open vocal cords. [[K7 s. 615]]'],
    ['Find the carina','Advance the bronchoscope until the carina comes into view. [[K7 s. 616]] Seeing the tracheal rings and the carina together proves that the bronchoscope is in the trachea. [[K7 s. 616]]'],
    ['Advance the tube','Hold the bronchoscope as a guide and advance the tube over it. [[K7 s. 616]] The sharp angle around the arytenoids and epiglottis can obstruct passage. [[K7 s. 616]] An armoured tube often passes more easily because it has greater lateral flexibility and a more obtusely angled distal end. [[K7 s. 616]]'],
    ['Final position','Before withdrawing the bronchoscope, assess the tube tip in the same view as the carina. [[K7 s. 616]] Confirm that the tube tip is 3 cm above the carina in an adult. [[K7 s. 616]]']
  ]
};

// Her durumdaki kısa yol SVG'de, ayrıntılı gerekçesi alt yazıda gösterilir.
const KL02C_YOLLAR = {
  oral: [
    ['Blade enters from the right','Tongue swept to the left'], ['Blade tip in place','Handle lifted upwards'],
    ['Vocal cords open','Tube passes the cords'], ['Cuff in the upper trachea','Inflate until the leak stops']
  ],
  kontrol: [
    ['CO₂ with every breath','Check the depth separately'], ['No CO₂ detected','Assess cardiac output and tube position'],
    ['Peak pressure rose','Consider advancement into a bronchus'], ['Cuff above the cricoid','Intralaryngeal position']
  ],
  asa: [
    ['Awake intubation','If it fails, change the plan'], ['Adequate mask ventilation','Different intubation method'],
    ['Inadequate mask ventilation','Ventilate with an SGA'], ['No oxygenation with an SGA','Emergency invasive access']
  ],
  das: [
    ['Mask and laryngoscopy','Success → capnography','Failure → B'],
    ['Supraglottic device','Success → stop and think','Failure → C'],
    ['Final mask attempt','Success → wake','CICO → D'],
    ['Emergency front-of-neck access','Scalpel cricothyroidotomy','Capnography and monitoring']
  ],
  membran: [
    ['Declare CICO and call for help','Palpate the membrane'], ['Membrane not clearly palpable','Find and stabilise the larynx'],
    ['Membrane clearly palpable','Scalpel and bougie'], ['Tube over the bougie','Ventilation and capnography']
  ],
  secim: [
    ['Anticipated difficult mask ventilation','Awake fibreoptic intubation'], ['Difficult intubation, easy mask ventilation','Attempt under anaesthesia'],
    ['Reduce cervical movement','Under anaesthesia if the patient declines awake intubation'], ['Facial or skull trauma','Oral fibreoptic route'],
    ['Limited mouth opening','Nasal fibreoptic route']
  ],
  fob: [
    ['Oxygen source','Bronchoscope suction channel'], ['Epiglottis or glottis visible','Bronchoscope passes the cords'],
    ['Tracheal rings and carina','Bronchoscope in the trachea'], ['Guided by the bronchoscope','Tube advances into the trachea'],
    ['Tube tip visible','3 cm above the carina in an adult']
  ]
};

function kl02cSekil(id, baslik, foot) {
  const icerik = KL02C_SEKILLER[id].map(([ad, metin], i) => {
    const yol = KL02C_YOLLAR[id]?.[i];
    return '<p><b>' + (yol ? yol.join(' → ') : ad) + '</b> · ' + metin + '</p>';
  }).join('');
  return '<div class="viz kl02c-sekil"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="kl02c_' + id + '">' + icerik + '</div><p class="viz-cap" aria-live="polite"></p>' + (foot ? '<p class="viz-foot">' + foot + '</p>' : '') + '</div>';
}

const KL02C_NAV = [
  ['hazirlik','Decision and preparation'], ['pozisyon','Position'], ['oral','Orotracheal route'],
  ['kontrol','Tube position'], ['asa','Failed attempt'], ['das','DAS plans'],
  ['nazal','Nasotracheal route'], ['secim','Choosing the fibreoptic route'], ['fob','Advancing with the bronchoscope'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
SAYFALAR['dersler/klinik/02c'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 2 · Lesson 02c',
  baslik:'Direct, nasotracheal and flexible fibreoptic intubation',
  lede:'If you see the glottis but the tube will not pass, what do you change? After the tube has passed, how do you show that it is in the trachea and that its tip stays at the correct depth?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL02C_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl02c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl02c-hazirlik"><h2>Which patient needs intubation?</h2>
<p class="intro">Tracheal intubation is commonly performed in general anaesthesia, but the procedure carries risk and is not necessary for every patient. [[K7 s. 598–599]]</p>
${kl02cSekil('stile','Prepare the tube with a stylet')}
<div class="cols"><div class="card"><h3>Airway protection and access</h3><p>Aspiration risk, surgery involving body cavities, and head and neck operations are among the indications for intubation. [[K7 s. 599]] Intubation is indicated in the prone position or when the patient's head is turned away from the anaesthetic workstation, because access to the airway will be limited. [[K7 s. 599]]</p></div>
<div class="card"><h3>Short and minor procedures</h3><p>For cystoscopy, examination under anaesthesia, inguinal hernia repair or limb surgery, a face mask or laryngeal mask airway (LMA) is often sufficient. [[K7 s. 599]] The book notes that the range of use of supraglottic devices in anaesthesia is expanding. [[K7 s. 599]]</p></div></div>
<h3>At the table before induction</h3><ul>
<li><b>Endotracheal tube (ETT).</b> Inspect the tube and complete the cuff and valve check. [[K7 s. 599]] Some anaesthetists shorten the tube to a predetermined length to reduce dead space, the chance of advancement into a bronchus, or the risk of kinking and obstruction. [[K7 s. 599]]</li>
<li><b>Laryngoscope.</b> Lock the blade you have chosen onto the handle and check that the light stays steady by gently moving the bulb. [[K7 s. 599]] Flickering points to a problem with electrical contact, and a progressively dimming light points to a failing battery. [[K7 s. 599]]</li>
<li><b>Backups and suction.</b> A spare handle, a spare blade, an ETT one size smaller than the intended tube, a stylet and a tracheal tube introducer (bougie) should be immediately available. [[K7 s. 599]] Confirm that the suction works so that unexpected secretions, blood or vomit can be cleared. [[K7 s. 599]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02c-pozisyon"><h2>Line of sight from the mouth to the glottis</h2>
<p class="intro">In direct laryngoscopy, the soft tissues of the pharynx are displaced and a direct line of sight from the mouth to the glottis is opened. [[K7 s. 600]]</p>
${kl02cSekil('pozisyon','Head and neck in the sniffing position')}
<p>Obtaining an adequate view of the glottis often depends on the starting position. [[K7 s. 600]] So that the operator does not strain their back unnecessarily, the patient's head should be at the same level as the anaesthetist's waist or higher. [[K7 s. 600]]</p>
<ul><li><b>Preparing for apnoea.</b> Routine preoxygenation is performed before induction. [[K7 s. 601]] This step can be omitted in a patient who does not tolerate the mask, but the risk of rapid desaturation after apnoea increases. [[K7 s. 601]] In this case, preoxygenation by bag-mask ventilation can be performed after induction of general anaesthesia and before intubation. [[K7 s. 601]] <a href="#/dersler/klinik/02a">Preoxygenation and mask ventilation</a></li>
<li><b>Protecting the eyes.</b> General anaesthesia abolishes the protective corneal reflex. [[K7 s. 602]] To prevent corneal abrasion during airway manipulation, the eyelids are taped shut as early as possible, often after applying eye ointment. [[K7 s. 602]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02c-oral"><h2>Orotracheal intubation</h2>
<p class="intro">When the tongue is moved to the left, the operator can see the glottis and watch the tube pass between the vocal cords while advancing it with the right hand. [[K7 s. 602]]</p>
${kl02cSekil('oral','From insertion of the blade to inflation of the cuff','Left: the glottis as the operator sees it with a curved blade; right: position of the blade, BURP and cuff. [[K7 s. 602–603]]')}
${kl02cSekil('oral_res','Position of the curved blade in the vallecula')}
<p>Do not allow the blade to touch the teeth directly or the lip to be trapped between the blade and the teeth. [[K7 s. 602]] The pressure that an overinflated cuff transmits to the tracheal mucosa can obstruct capillary blood flow and cause tissue damage. [[K7 s. 602]]</p>
<div class="note"><b>If the patient is awake</b><p>This sequence is described for an unconscious patient; awake patients in good general condition often tolerate oral intubation poorly. [[K7 s. 605]] Intravenous sedation, local anaesthetic spray to the oropharynx, regional nerve block and reassuring communication with the patient throughout the procedure make the attempt easier. [[K7 s. 605]]</p></div></section>

<section class="wrap blk ders-sec" id="kl02c-kontrol"><h2>Is the tube in the trachea, and is the depth appropriate?</h2>
<p class="intro">Immediately after intubation, during manual ventilation listen over the apices of both lungs and the epigastrium, while simultaneously monitoring the capnography trace. [[K7 s. 603–605]]</p>
${kl02cSekil('kontrol','Select a finding and see which question it answers','Larynx, trachea and oesophagus from the front. The capnogram and peak pressure bar show the trend, not numerical values. [[K7 s. 603–604]]')}
<p>Seeing the tracheal rings and the carina when looking through the ETT with a bronchoscope also confirms placement. [[K7 s. 603]] If the tube is in the correct place, it is secured with tape or a tie. [[K7 s. 603]] <a href="#/dersler/fizik/11a">How capnography works</a></p>
<p>Palpating the cuff at the suprasternal notch with one hand while squeezing the pilot balloon with the other helps to recheck the level of the tube. [[K7 s. 603–604]] The position of the tube can also be documented by chest X-ray or bedside ultrasonography. [[K7 s. 604]]</p></section>

<section class="wrap blk ders-sec" id="kl02c-asa"><h2>If the attempt fails, which condition has changed?</h2>
<p class="intro">Rather than repeating a failed attempt under the same conditions, assess whether the patient can be ventilated and change the method of the next attempt. [[K7 s. 606–608]]</p>
${kl02cSekil('asa','Choosing the pathway according to ventilation in the ASA approach','Awake and post-induction branches of the ASA difficult airway algorithm, simplified. [[K7 s. 607–608]]')}
<p>The American Society of Anesthesiologists (ASA) algorithm reported in the book first assesses difficulty with cooperation and consent, mask ventilation, SGA placement, laryngoscopy, intubation and surgical access. [[K7 s. 607]] The likelihood and clinical consequences of each difficulty are taken into account when determining the initial strategy and its backup. [[K7 s. 607]]</p>
<p>Weigh up an awake or post-induction attempt, an invasive or non-invasive start, video laryngoscopy as the first method, and the benefit of preserving spontaneous ventilation. [[K7 s. 607]] Use opportunities to give supplemental oxygen throughout, and confirm ventilation, SGA placement or intubation with exhaled CO₂. [[K7 s. 607]]</p>
<ul><li><b>Inadequate view or tube passage.</b> Correcting the position, a smaller tube, a stylet, a different blade, an indirect laryngoscope, the nasal route and help from another anaesthetist are the first options for change. [[K7 s. 606]] If the glottis is well seen but the tube cannot be directed, using a bougie together with video laryngoscopy often facilitates passage. [[K7 s. 611–612]]</li>
<li><b>Alternative intubation.</b> Video laryngoscopy, different laryngoscope blades, fibreoptic intubation, fibreoptic-guided or blind passage through a standard or intubating LMA, a tube exchanger, an intubating stylet, a lightwand, and blind oral or nasal intubation are the options in the algorithm. [[K7 s. 608]]</li>
<li><b>Ventilation is maintained but intubation fails.</b> If the alternatives also fail, invasive access, waking the patient and re-preparing for awake intubation, or cancelling surgery are considered. [[K7 s. 607–608]] Other options are to proceed with surgery using a mask, LMA, intubating LMA or laryngeal tube, or to use local infiltration or regional block. [[K7 s. 607–608]] These generally assume that mask ventilation will not cause problems, and their benefit on the emergency pathway may be limited. [[K7 s. 608]]</li>
<li><b>Ventilation is also difficult.</b> Turn immediately to alternatives such as a second-generation SGA, jet ventilation through a percutaneous tracheal catheter, cricothyroidotomy or tracheostomy. [[K7 s. 606]] If ventilation is regained by an emergency non-invasive attempt, waking the patient, the feasibility of other options or invasive access is reassessed. [[K7 s. 607–608]] The ASA algorithm lists surgical and percutaneous access, jet ventilation and retrograde intubation among the invasive routes. [[K7 s. 608]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02c-das"><h2>DAS plans for unanticipated difficult intubation</h2>
<p class="intro">The 2015 Difficult Airway Society (DAS) algorithm in the book progresses from plan A to plan D in adults while maintaining oxygenation, instead of repeating the method that has failed. [[K7 s. 608–611]]</p>
${kl02cSekil('das','In each plan, follow the goal and the exit route','General flow of DAS 2015: the strip on the left shows that oxygenation continues in every plan. [[K7 s. 609–611]]')}
${kl02cSekil('membran','Plan D: next steps according to whether the membrane is palpable','Left: laryngeal skeleton from the front; right: midline sagittal section. [[K7 s. 610–611]]')}
${kl02cSekil('membran_res','Cricothyroid membrane on the anterior neck')}
<p><b>After the procedure.</b> After cricothyroidotomy, if there is no immediate life-threatening problem, surgery is postponed and the site of the procedure is urgently assessed surgically. [[K7 s. 611]] Plan the subsequent airway management, monitor for complications and complete the airway alert form. [[K7 s. 609]] Give the patient a face-to-face and written explanation, and send written notification to the general practitioner and the local registry system. [[K7 s. 609]]</p></section>

<section class="wrap blk ders-sec" id="kl02c-nazal"><h2>Nasotracheal intubation</h2>
<p class="intro">In the nasal route, before laryngoscopy the ETT is advanced through the nose into the nasopharynx and from there into the oropharynx. [[K7 s. 612]]</p>
${kl02cSekil('nazal','Internal course from the floor of the nose to the oropharynx')}
<ul><li><b>Preparation.</b> Choose and prepare the nostril through which the patient breathes more easily. [[K7 s. 612]] Phenylephrine 0.5% or 0.25%, or tolazoline nasal drops, reduce the volume of the mucosa by vasoconstriction. [[K7 s. 612]] In an awake patient, ointment can be applied to the nostril with a nasopharyngeal airway coated in local anaesthetic ointment, and oropharyngeal spray and nerve blocks can be added. [[K7 s. 612]]</li>
<li><b>Mid-face trauma.</b> In severe mid-face trauma, passing a tube, airway device or nasogastric catheter through the nose carries a risk of intracranial placement. [[K7 s. 612]] Examine the radiographic example of a skull base fracture in the card below. [[K7 s. 613]]</li>
<li><b>Blind nasal technique.</b> In this less commonly used method, the patient breathes spontaneously. [[K7 s. 613]] After topical anaesthesia of the nostril and pharynx, the tube is passed through the nasopharynx and directed towards the glottis by following the breath sounds. [[K7 s. 613]] Where the sound is heard loudest, an attempt is made to advance the tube into the trachea during inspiration. [[K7 s. 613]]</li></ul><aside class="card"><h3>Radiograph case · Skull base fracture</h3><p>In the radiograph in K7, a 7.0 mm endotracheal tube passes through the cribriform plate into the cranium in a patient with a skull base fracture. [[K7 s. 613]] In this example, the finding that changes the choice of route is facial or skull injury; if fibreoptic intubation is planned, the oral route is chosen. [[K7 s. 613–614]]</p></aside></section>

<section class="wrap blk ders-sec" id="kl02c-secim"><h2>Choosing the patient and route for fibreoptic intubation</h2>
<p class="intro">Flexible fibreoptic intubation can be performed in an awake or sedated patient with a difficult airway, and in selected cases under general anaesthesia as well. [[K7 s. 613–614]]</p>
<table class="tbl"><thead><tr><th>Situation</th><th>Fibreoptic approach</th></tr></thead><tbody>
<tr><td>Anticipated difficulty with mask ventilation or upper airway obstruction</td><td>Awake [[K7 s. 614]]</td></tr>
<tr><td>Failed intubation, or difficult intubation expected but mask ventilation easy</td><td>Under anaesthesia [[K7 s. 614]]</td></tr>
<tr><td>Minimising neck movement (trauma, rheumatoid arthritis)</td><td>Fibreoptic method suitable; under anaesthesia in a patient who refuses the awake procedure [[K7 s. 614]]</td></tr>
<tr><td>Facial deformity or facial trauma</td><td>Fibreoptic method suitable [[K7 s. 614]]</td></tr>
<tr><td>Facial or skull injury</td><td>Oral route [[K7 s. 614]]</td></tr>
<tr><td>Limited mouth opening</td><td>Nasal route [[K7 s. 614]]</td></tr></tbody></table>
${kl02cSekil('secim','Determine the approach by selecting the clinical situation','Airway lumens from the side: the nasal and oral routes join in the pharynx, with the cervical vertebrae behind. [[K7 s. 614]]')}
<p>Upper airway obstruction due to angio-oedema or a tumour mass is among the examples in which this method is particularly suitable. [[K7 s. 614]] Explain to the patient in the informed consent discussion why awake intubation is needed. [[K7 s. 614]] Planning the preparation in advance avoids unnecessarily prolonging the preoperative anaesthesia time. [[K7 s. 614]]</p>
<p>Anaesthetise the airway with local anaesthetic spray and titrate sedation to patient tolerance. [[K7 s. 614]] The advantage of dexmedetomidine is that it provides sedation while preserving respiration. [[K7 s. 614]]</p></section>

<section class="wrap blk ders-sec" id="kl02c-fob"><h2>Advancing the bronchoscope and the tube</h2>
<p class="intro">First confirm visually that the flexible fibreoptic bronchoscope (FOB) is in the trachea. After advancing the tube over the bronchoscope, check its position relative to the carina. [[K7 s. 615–616]]</p>
${kl02cSekil('fob','Confirmation sequence from the optical tip to the tube tip','Left: trachea from the front, bronchoscope with ETT over it; right: bronchoscope cross-section and view. [[K7 s. 598, 615–616]]')}
<div class="cols"><div class="card"><h3>Oxygen with nasal entry</h3><p>Prepare both nostrils with vasoconstrictor spray and determine the side on which the patient breathes more easily. [[K7 s. 614]] As an alternative to oxygen through the bronchoscope channel, a wide nasopharyngeal airway, for example 36 Fr, can be placed in the other nostril. [[K7 s. 614]]</p>
<p>The breathing circuit can be connected directly to this device and 100% oxygen delivered during laryngoscopy. [[K7 s. 614]] In an unconscious patient who is not breathing spontaneously, ventilation through a single nasal device can be attempted with the mouth closed. [[K7 s. 614]] The adequacy of ventilation and oxygenation must be confirmed with capnography and pulse oximetry. [[K7 s. 615]]</p></div>
<div class="card"><h3>If the view is lost</h3><p>An assistant's jaw thrust or cricoid pressure can improve the view in difficult cases. [[K7 s. 616]] Grasping the tongue with gauze and pulling it forward also helps to clear the view. [[K7 s. 616]] Oral fibreoptic intubation follows a similar sequence; oral airway devices guide the bronchoscope towards the glottis and reduce obstruction of the view by the tongue. [[K7 s. 616]]</p></div></div></section>

<section class="wrap blk ders-sec" id="kl02c-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl02c-1"></div></div><div class="viz"><div data-viz="mtf" data-q="kl02c-2"></div></div><div class="viz"><div data-viz="mtf" data-q="kl02c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl02c-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>In a patient with a tumour mass in the upper airway, you anticipate that mask ventilation will be difficult. [[K7 s. 614]] How would you plan the intubation, how would you maintain the view, and how would you confirm the final position of the tube?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Justify the choice of awake fibreoptic intubation because of upper airway obstruction and anticipated difficulty with ventilation, and explain the consent discussion. [[K7 s. 614]]</li>
<li>Choose the route of entry considering mouth opening and facial or skull injury. [[K7 s. 614]]</li>
<li>Describe topical anaesthesia, tolerated sedation and the importance of preserving respiration. [[K7 s. 614]]</li>
<li>Describe how oxygen can be delivered through the bronchoscope channel, how the other nostril can be used as an alternative during nasal intubation, and monitoring. [[K7 s. 614–615]]</li>
<li>Keeping the bronchoscope shaft relatively straight, pass through the cords and find the tracheal rings and the carina. [[K7 s. 615–616]]</li>
<li>After advancing the tube over the bronchoscope, see that the tip is 3 cm above the carina in an adult, then withdraw the bronchoscope. [[K7 s. 616]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Mark the tips of the bronchoscope and the tube separately, and explain at which two stages the carina is used as a reference. [[K7 s. 616]]</div>
<div class="note plain"><b>Additional questions.</b> If the tongue obstructs the view, what do you ask your assistant to do? [[K7 s. 616]] If the tube catches on an arytenoid, which feature of the armoured tube helps? [[K7 s. 616]] Why do you check the depth of the tube separately when a continuous capnogram is present? [[K7 s. 603]]</div></section>
<section class="wrap blk ders-sec" id="kl02c-ozet"><h2>Summary</h2><ul class="ozet">
<li>The decision to intubate takes into account aspiration risk, the site of surgery and access to the airway during the procedure. [[K7 s. 599]]</li>
<li>In the sniffing position, a head support flexes the lower neck while the head extends at the atlanto-occipital joint. [[K7 s. 600]]</li>
<li>A continuous capnogram supports tracheal placement but can also be seen with a tube that has advanced into a bronchus. [[K7 s. 603]]</li>
<li>After a failed attempt, ventilation and oxygenation determine which alternative there is time for. [[K7 s. 606–611]]</li>
<li>The course of the nasal tube is under the inferior turbinate, along the floor of the nose. [[K7 s. 612]]</li>
<li>In the fibreoptic method, the carina is used first to confirm the position of the bronchoscope and then the depth of the ETT tip. [[K7 s. 616]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="02c"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/02b">← Supraglottic airway devices, laryngoscopes and video laryngoscopy</a><a href="#/dersler/klinik/02d">Next: Surgical airway, extubation, complications and difficult airway management →</a></nav></section>`
};
