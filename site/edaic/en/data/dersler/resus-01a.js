VERI.sorular = VERI.sorular || {};
VERI.sorular['rs01a-1'] = {
  no: 1, kok: 'Initial assessment of the trauma patient', kagit: 'Paper B · Resuscitation', kaynak: '[[K7 s. 1531–1535]]',
  onermeler: [
    {t:'A soft cervical collar provides adequate stabilisation during intubation.', d:false, n:'A soft collar does little to immobilise the cervical spine. [[K7 s. 1532]]'},
    {t:'If ventilation improves with basic life support, intubation may no longer be needed.', d:true, n:'As oxygenation improves and hypercarbia decreases, some patients become sufficiently alert. [[K7 s. 1531]]'},
    {t:'The King LT secures the airway against aspiration.', d:false, n:'The two cuffs isolate the glottic opening but do not provide a definitive airway. [[K7 s. 1533]]'},
    {t:'Collapse immediately after starting mechanical ventilation suggests pneumothorax.', d:true, n:'A lung injury that was not apparent at first can progress to tension pneumothorax under positive pressure. [[K7 s. 1533–1534]]'},
    {t:'To prevent heat loss, platelets are warmed like the other blood products.', d:false, n:'The book excludes platelets from its recommendation to warm blood products during administration. [[K7 s. 1535]]'}
  ]
};
VERI.sorular['rs01a-2'] = {
  no: 2, kok: 'FAST, blood loss and early coagulopathy', kagit: 'Paper B · Resuscitation', kaynak: '[[K7 s. 1536–1539]]',
  onermeler: [
    {t:'Free fluid on FAST, together with penetrating injury and a systolic pressure below 90 mmHg, indicates high risk.', d:true, n:'When free fluid is accompanied by two of the three clinical criteria, patients are likely to need massive transfusion and are at high risk of death. [[K7 s. 1536]]'},
    {t:'In class II haemorrhage, diastolic pressure may rise.', d:true, n:'Sympathetic vasoconstriction raises diastolic pressure while the rise in heart rate helps maintain cardiac output. [[K7 s. 1536–1537]]'},
    {t:'In class III haemorrhage, compensation meets tissue demand.', d:false, n:'In this class, blood pressure falls and arterial blood gas analysis shows metabolic acidosis due to inadequate perfusion. [[K7 s. 1537]]'},
    {t:'Thrombin bound to thrombomodulin continues to form fibrin from fibrinogen.', d:false, n:'Binding to thrombomodulin prevents thrombin from converting fibrinogen to fibrin. [[K7 s. 1538]]'},
    {t:'An excess of activated protein C can increase fibrinolysis.', d:true, n:'When PAI-1 falls, the activity of tissue plasminogen activator increases. [[K7 s. 1538–1539]]'}
  ]
};
VERI.sorular['rs01a-3'] = {
  no: 3, kok: 'Haemostatic resuscitation and transfusion safety', kagit: 'Paper B · Resuscitation', kaynak: '[[K7 s. 1541–1544]]',
  onermeler: [
    {t:'A mixture prepared with equal numbers of units of each component reaches the haematocrit of whole blood.', d:false, n:'The haematocrit and clotting factor concentration of the mixture reach only a fraction of whole blood values. [[K7 s. 1541]]'},
    {t:'Red cell support increases oxygen delivery to hypoperfused tissues.', d:true, n:'The role of red cells in damage control resuscitation is to improve oxygen transport to ischaemic tissue. [[K7 s. 1541]]'},
    {t:'On a TEG trace, a fall in maximum amplitude earlier than expected suggests increased fibrinolysis.', d:true, n:'If the clot lyses prematurely, the two limbs of the trace begin to converge earlier than expected. [[K7 s. 1543]]'},
    {t:'HLA antibodies in donor plasma are an important risk factor for TRALI.', d:true, n:'Because these antibodies are the main risk factor, selection of plasma and platelet donors has reduced the incidence of TRALI. [[K7 s. 1543–1544]]'},
    {t:'Telling the team when bleeding has stopped is part of managing the risk of TACO.', d:true, n:'A team not told that bleeding has stopped may continue giving products at a rate exceeding the patient’s cardiac output. [[K7 s. 1544]]'}
  ]
};

// Etkileşimli şeklin seçeneklerine klavye veya düz metinle de erişilebilir.
const RS01A_OKUMA = {
  hacim: [
    ['Initial volume','First decide which circulating volume the loss is expressed against. [[K7 s. 1536]] In the book’s example of an 80 kg adult, there is 70 mL of blood per kilogram, so the calculation is based on 80 × 70 = 5,600 mL. [[K7 s. 1536]]'],
    ['Class I limit','For this adult, 15% of 5,600 mL is 840 mL. [[K7 s. 1536]] Accordingly, the loss described in class I, usually below 15% of circulating volume, corresponds in the example to less than 840 mL. [[K7 s. 1536]]'],
    ['Class II range','In the same adult, a loss between 15% and 30% is approximately 840–1,680 mL. [[K7 s. 1536–1537]] In this range heart rate rises and blood vessels constrict to preserve perfusion, so a rise in diastolic pressure does not exclude bleeding. [[K7 s. 1536–1537]]'],
    ['Class III range','30–40% of the initial volume corresponds in this example to 1,680–2,240 mL. [[K7 s. 1536–1537]] A fall in blood pressure despite the rise in heart rate, together with metabolic acidosis on the arterial blood gas, shows that the loss is affecting the tissues. [[K7 s. 1537]]'],
    ['Class IV limit','Losing more than 40% of 5.6 L means a blood loss of more than 2,240 mL in the example. [[K7 s. 1536–1537]] In this calculation the volume per kilogram applies to adults; the book gives separate initial volumes for children and infants. [[K7 s. 1536]]']
  ],
  baz: [
    ['Base deficit below 6 mEq/L','Coagulopathy was also seen in the group with the smaller base deficit: the reported rate is 2%. [[K7 s. 1538]] The observation therefore does not show that clotting stays normal in all patients in this group. [[K7 s. 1538]]'],
    ['Base deficit above 6 mEq/L','In the group with the larger base deficit, the frequency of coagulopathy reached 20%. [[K7 s. 1538]] This finding shows the association between more severe hypoperfusion and more frequent coagulopathy, rather than allowing a firm diagnosis from a single patient’s blood gas. [[K7 s. 1537–1538]]']
  ],
  uyum: [
    ['Emergency release','In severe bleeding, the blood bank can issue O Rh-negative products immediately before the patient’s blood group is known. [[K7 s. 1541]] When the resuscitation team requests the next product, besides the urgency it also needs to know how many units have so far been given without crossmatching. [[K7 s. 1541–1542]]'],
    ['Urgency is easing','Once the patient’s blood group is known, the usual sequence is to give group-specific products followed by crossmatched units. [[K7 s. 1541]] The purpose of this sequence is to benefit from the results of compatibility testing as the urgent need decreases. [[K7 s. 1541]]'],
    ['More than eight units','The book treats a patient who has received many uncrossmatched units separately from the usual transition sequence. [[K7 s. 1541–1542]] If the uncrossmatched O Rh-negative red cells exceed eight units, it advises continuing with O Rh-negative even if the recipient’s group becomes known. [[K7 s. 1541–1542]]']
  ],
  tarama: [
    ['Airway','In an unresponsive patient, first correct oxygenation and ventilation, keep the possibility of cervical spine injury in mind and anticipate that intubation may fail. [[K7 s. 1531]]'],
    ['Breathing','A chest injury that was initially silent can also compromise the circulation once mechanical ventilation is started. [[K7 s. 1533–1534]]'],
    ['Circulation','While checking pulse and pressure, stop serious extremity bleeding that can be controlled with external pressure at the earliest opportunity. [[K7 s. 1534–1535]]'],
    ['Disability (neurological status)','Once circulation is confirmed, look for brain or spinal cord injury by checking consciousness, pupils and lateralising signs. [[K7 s. 1535]]'],
    ['Exposure (full examination)','Expose the patient fully to find hidden injuries while also preventing cooling. [[K7 s. 1535]]']
  ],
  boyun: [
    ['Support at ear level','The assistant holds the patient’s head on both sides at ear level and fixes the neck in line with the trunk. [[K7 s. 1532]]'],
    ['Mouth opening','The position of the hands must allow the patient’s mouth to open during laryngoscopy. [[K7 s. 1532]]'],
    ['Neutral neck','If the front part of the rigid collar is to be removed, a designated assistant keeps the head and neck in the neutral position. [[K7 s. 1532]]']
  ],
  king: [
    ['Proximal cuff','The large cuff sitting at the base of the tongue can obstruct venous return from the tongue if it stays inflated for a long time. [[K7 s. 1532]]'],
    ['Gap between the cuffs','The glottis lies between these two cuffs and is isolated from the oropharynx and proximal oesophagus. [[K7 s. 1533]]'],
    ['Distal cuff','The likely position of the smaller cuff is the proximal part of the oesophagus. [[K7 s. 1532–1533]]']
  ],
  toraks: [
    ['Midclavicular line','The surface landmark the book gives for needle thoracostomy is the line passing through the midpoint of the clavicle. [[K7 s. 1534]]'],
    ['Second intercostal space','K7 describes decompression with a 14 G intravenous catheter through the second intercostal space on this line. [[K7 s. 1534]]']
  ],
  arrest: [
    ['Blunt trauma','If no pulse or pressure is detectable after blunt trauma, the American College of Surgeons Committee on Trauma no longer supports emergency thoracotomy because no survival benefit has been demonstrated. [[K7 s. 1534]]'],
    ['Penetrating trauma','In penetrating injury with no detectable pulse or blood pressure, if an organised cardiac rhythm persists, resuscitative thoracotomy may offer some patients a chance of survival, but mortality is very high. [[K7 s. 1534]]']
  ],
  fast: [
    ['Regions','The surgeon or emergency physician uses ultrasound to examine the perihepatic and perisplenic spaces, the pericardium and the pelvis for free fluid. [[K7 s. 1536]]'],
    ['Accompanying criteria','Penetrating injury, a systolic blood pressure below 90 mmHg and a heart rate above 120/min are each assessed separately. [[K7 s. 1536]]'],
    ['Decision','If at least two of these three criteria are present together with free fluid, the risk of death and trauma-induced coagulopathy, and the need for massive transfusion, are high. [[K7 s. 1536]]']
  ],
  kayip: [
    ['Class I','In most patients, less than 15% of the circulating volume has been lost and the loss is not reflected haemodynamically. [[K7 s. 1536]] Heart rate does not change and blood pressure does not fall. [[K7 s. 1536]] As in minor elective procedures, if bleeding is stopped quickly, intravenous resuscitation is not needed. [[K7 s. 1536]]'],
    ['Class II','When 15–30% of the volume is lost, the sympathetic response is activated to maintain perfusion. [[K7 s. 1536–1537]] As the vessels constrict, diastolic pressure rises, and heart rate increases to preserve cardiac output. [[K7 s. 1537]] At this level intravenous fluid replacement is needed; continued bleeding suggests progression to class III and the need for transfusion. [[K7 s. 1537]]'],
    ['Class III','When 30–40% of the circulating blood is lost, pressure falls and tachycardia with vasoconstriction can no longer meet the metabolic needs of the tissues. [[K7 s. 1537]] Arterial blood gas analysis shows metabolic acidosis. Blood transfusion is needed to restore adequate perfusion and oxygenation. [[K7 s. 1537]]'],
    ['Class IV','When the loss of circulating blood volume exceeds 40%, the patient is unresponsive and profoundly hypotensive. [[K7 s. 1537]] Coagulopathy contributes to the picture to varying degrees and massive transfusion is needed. [[K7 s. 1537]] Because the risk of death rises markedly, the team controls the bleeding rapidly while moving to intensive resuscitation with blood products. [[K7 s. 1537]]']
  ],
  tic: [
    ['Bind thrombin','In hypoperfusion, thrombomodulin released from the endothelium binds thrombin, so that thrombin cannot convert fibrinogen to fibrin. [[K7 s. 1538]]'],
    ['Activate protein C','The thrombin–thrombomodulin complex activates protein C, and activated protein C limits further thrombin generation through the cofactors V and VIII. [[K7 s. 1538–1539]]'],
    ['Dissolve the clot','An excess of activated protein C reduces plasminogen activator inhibitor 1 (PAI-1), which removes the brake on tissue plasminogen activator (tPA). [[K7 s. 1538–1539]] tPA released from the endothelium activates plasminogen, and plasmin breaks down the existing clot, leading to hyperfibrinolysis. [[K7 s. 1539]]']
  ],
  txa: [
    ['Time window','In the CRASH-II trial, which included 20,000 trauma patients with, or at risk of, significant bleeding, starting treatment within the first 3 hours after injury reduced the risk of death from bleeding. [[K7 s. 1539]]'],
    ['Loading','In the trial, 1 g of tranexamic acid was given as a loading dose over 10 minutes. [[K7 s. 1539]]'],
    ['Maintenance','After the loading dose, a further 1 g of tranexamic acid was given as an 8-hour infusion. [[K7 s. 1539]]']
  ],
  urun: [
    ['Red cells','Red cells increase oxygen delivery to tissues that are ischaemic because of hypoperfusion. [[K7 s. 1541]]'],
    ['Fresh frozen plasma','Plasma supplies fibrinogen, factor V and factor VIII. [[K7 s. 1541]] The improvement in clotting may be partly related to overcoming the effect of the thrombin–thrombomodulin complex. [[K7 s. 1541]]'],
    ['Platelets and cryoprecipitate','Because platelet and fibrinogen levels may be normal in early coagulopathy, the book notes that these two products may not be needed in the initial phase. [[K7 s. 1541]]']
  ],
  teg: [
    ['Onset','In the enzymatic phase, the trace remains a flat line until the clot forms. [[K7 s. 1543]]'],
    ['Widening','As the clot develops, resistance in the measuring system increases and the two limbs of the trace move apart. [[K7 s. 1543]] The α angle of the widening trace gives information about fibrinogen stores. [[K7 s. 1543]]'],
    ['Widest point','Maximum amplitude (MA) contributes to the assessment of platelet function. [[K7 s. 1543]]'],
    ['Early narrowing','When fibrinolysis starts, amplitude decreases, and seeing this decrease earlier than expected suggests increased fibrinolysis. [[K7 s. 1543]]']
  ],
  mtp: [
    ['Activate','If the team knows in advance who can activate the protocol, the blood bank can start preparing products in the planned ratios when severe bleeding occurs. [[K7 s. 1544]]'],
    ['Continue','Because waiting for non-red-cell products can be a problem in both military and civilian centres, the protocol ensures that haemostatic support continues for as long as the need persists. [[K7 s. 1544]]'],
    ['Ask again about bleeding','The team stopping the bleeding and the team giving products must communicate, because continuing rapid transfusion without knowing about source control can lead to circulatory overload. [[K7 s. 1544]]']
  ]
};
function rs01aSekil(id, baslik, sayfa) {
  return `<figure class="viz rs01a-sekil"><h3>${baslik}</h3><div data-viz="rs01a_${id}"></div><p class="viz-cap">Examine the figure. [[K7 s. ${sayfa}]]</p><details><summary>Read the figure as text</summary><dl>${RS01A_OKUMA[id].map(([ad,metin])=>`<dt>${ad}</dt><dd>${metin}</dd>`).join('')}</dl></details></figure>`;
}
const RS01A_NAV = [
  ['ilk','Initial assessment'], ['hava','Airway'], ['toraks','Breathing and circulation'], ['fast','Neurological examination and FAST'],
  ['kayip','Blood loss'], ['tic','Early coagulopathy'], ['kan','Damage control'], ['teg','Clot formation and lysis'], ['mtp','Massive transfusion'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
SAYFALAR['dersler/resus/01a'] = {
  grup:'dersler', eyebrow:'Resuscitation · Chapter 1 · Lesson 01a', baslik:'Primary survey and resuscitation in trauma',
  lede:'In a patient whose circulation collapses as soon as ventilation begins, what do you look for first? While bleeding continues, which findings should prompt the team to prepare for massive transfusion?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${RS01A_NAV.map(([id,ad])=>`<button type="button" data-scroll="rs01a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="rs01a-ilk"><h2>Which threat needs immediate attention during the initial assessment?</h2>
<p class="intro">In trauma care, coordination between teams, from intervention at the scene through transport, resuscitation, surgery, intensive care and rehabilitation, improves the patient’s chance of recovery. [[K7 s. 1530–1531]]</p>
<ul><li>Assess the airway and recheck oxygenation after basic life support. [[K7 s. 1531]]</li><li>During ventilation, monitor peak pressure and tidal volume. If there is sudden collapse, look for pneumothorax. [[K7 s. 1533–1534]]</li><li>When assessing circulation, stop compressible bleeding. [[K7 s. 1534–1535]]</li><li>Perform a neurological examination and examine the whole body while preserving warmth. [[K7 s. 1535]]</li></ul>
${rs01aSekil('tarama','Sequence of the primary survey','1531–1535')}
<details class="rs01a-detay"><summary>Which three pieces of information do you link at handover?</summary><ol>
<li><b>Before the intervention.</b> Consider together the first vital signs at the scene and the pulse and pressure measured in the emergency department, and if an airway team has been called, take into account which routine approach may have failed. [[K7 s. 1531]] [[K7 s. 1534]]</li>
<li><b>During the intervention.</b> Assess whether consciousness has improved with basic life support and, if mechanical ventilation has been started, how the circulation changed as ventilation began. [[K7 s. 1531]] [[K7 s. 1534]]</li>
<li><b>After the intervention.</b> When reporting the class of blood loss, convey dependence on fluid support, the blood pressure trend and the metabolic acidosis together, so that the team can discuss the possible need for damage control. [[K7 s. 1537]]</li></ol></details>
<p>Trauma is a major cause of illness and death at every age, and is among the leading causes of death especially in the young under 20 and in those over 70. [[K7 s. 1530]] Advanced Trauma Life Support (ATLS) training from the American College of Surgeons Committee on Trauma helps different teams carry out the initial assessment in a common sequence. [[K7 s. 1531]]</p>
<p>Level 1 trauma centre criteria have improved care by directing severely injured patients to centres with appropriate resources. [[K7 s. 1531]] Many principles of trauma resuscitation also apply to a surgical patient who is bleeding or haemodynamically unstable. [[K7 s. 1531]]</p>
<details class="rs01a-detay"><summary>Special situations that change the initial assessment</summary>
<ul><li><b>Head injury.</b> A patient with altered consciousness is assumed to have traumatic brain injury until proven otherwise, and cerebral perfusion pressure and oxygenation are protected throughout care. [[K7 s. 1529]] If there is no sedation or neuromuscular blockade, the most reliable clinical tool for assessing the severity of the injury is the Glasgow Coma Scale. [[K7 s. 1529]] The brain injury that most often leads to urgent neurosurgical intervention and has the highest mortality is acute subdural haematoma. [[K7 s. 1529]]</li>
<li><b>Secondary injury.</b> A systolic pressure &lt;90 mmHg, PaO₂ &lt;60 mmHg, PaCO₂ &gt;50 mmHg and a temperature &gt;38.0 °C worsen the outcome of head injury, and cerebral oedema and raised intracranial pressure may play a part in this. [[K7 s. 1529]] The targets the book reports for severe head injury are 50–70 mmHg for cerebral perfusion pressure and &lt;20 mmHg for intracranial pressure. [[K7 s. 1529]] <b>Atlas note.</b> The book gives a lower limit of 50 mmHg for cerebral perfusion pressure; the current Brain Trauma Foundation guideline (4th edition, 2016) recommends a target of 60–70 mmHg and treatment of intracranial pressure above 22 mmHg.</li>
<li><b>Spinal cord.</b> When compression or vascular injury reduces blood flow to the spinal cord, keeping the mean arterial pressure above normal to maintain perfusion may be more useful than giving steroids. [[K7 s. 1530]] <a href="#/dersler/resus/01b">Brain and spinal cord injury</a></li>
<li><b>Burn shock.</b> In second- or third-degree burns involving at least 20% of body surface area, intense vasoconstriction can reduce cardiac output by up to 50% in the first 30 minutes, and normovolaemic hypoperfusion can develop. [[K7 s. 1530]] Unlike blunt and penetrating trauma, where crystalloid is avoided, in burn resuscitation balanced crystalloids are preferred to albumin, hydroxyethyl starch, isotonic or hypertonic saline and blood. [[K7 s. 1530]]</li>
<li><b>Two safety points in burns.</b> With altered consciousness after burns or smoke inhalation, carbon monoxide and cyanide poisoning are considered. [[K7 s. 1530]] More than 48 hours after a major burn, suxamethonium can cause fatal hyperkalaemia. [[K7 s. 1530]]</li>
<li><b>Age and triage.</b> Older people are the fastest-growing group among trauma patients, and survival declines from about the age of 50. [[K7 s. 1530]] Comorbidities increase morbidity and mortality even in injuries that might be considered mild. [[K7 s. 1530]] In incidents with many casualties, bedside ultrasound examination of the chest, abdomen, vena cava and extremities (CAVEAT) helps triage for surgical and non-surgical treatment. [[K7 s. 1530]] <a href="#/dersler/resus/01c">Burns and new approaches in trauma care</a></li></ul></details></section>

<section class="wrap blk ders-sec" id="rs01a-hava"><h2>Protect the neck while opening the airway</h2>
<p class="intro">In acute trauma the stomach is assumed to be full and the risk of aspiration into the lung is increased. [[K7 s. 1528]] In the initial assessment, consider together the need for basic life support, a possible cervical injury and the possibility that tracheal intubation will fail. [[K7 s. 1531]]</p>
${rs01aSekil('boyun','Manual in-line stabilisation','1532')}
<p>In North America, paramedics, air-transport critical care nurses and emergency physicians may undertake airway interventions before or in hospital. [[K7 s. 1531]] The anaesthesia team’s role in the first intervention has therefore diminished, and an anaesthetist called to the emergency department should expect to manage an airway after routine techniques have failed. [[K7 s. 1531]]</p>
<ul><li><b>Ventilation first.</b> In an unresponsive trauma patient, effective basic life support can improve oxygenation and reduce hypercarbia, so that consciousness improves enough to avoid the need for intubation. [[K7 s. 1531]] Even if unresponsiveness persists, this intervention improves preoxygenation and reduces the risk of hypoxia during the subsequent intervention. [[K7 s. 1531]]</li>
<li><b>Choose the collar.</b> A cervical spine injury is assumed if there is neck pain, suspected neurological injury, loss of consciousness, significant head injury or intoxication. [[K7 s. 1532]] An appropriate rigid collar applied before transport protects the spinal cord by restricting extension. [[K7 s. 1532]] The book gives the Aspen, Miami-J and Philadelphia models as examples, and stresses that the traditional soft collar does not provide meaningful stabilisation. [[K7 s. 1532]]</li>
<li><b>Prepare for intubation.</b> Because a rigid collar makes positioning for direct laryngoscopy difficult, a videolaryngoscope or fibreoptic bronchoscope should be immediately available. [[K7 s. 1532]] The assistant can stand beside the patient’s trunk or kneel at the head of the bed. [[K7 s. 1532]]</li></ul>
${rs01aSekil('king','Between which two cuffs does the glottis lie in the King LT?','1532–1533')}
<p>If direct laryngoscopy fails, a blindly placed supraglottic device can be used in settings ranging from the scene to the intensive care unit. [[K7 s. 1532]] Isolation of the glottis between the two cuffs of the King LT does not mean that the airway is definitively secured. [[K7 s. 1533]] <a href="#/dersler/klinik/02b">Supraglottic devices and laryngoscopes</a></p>
<p>Prolonged obstruction of venous return by the large proximal cuff can cause marked swelling of the tongue. [[K7 s. 1532]] In some patients the swelling is severe enough to require a tracheostomy before the device is removed. [[K7 s. 1532]]</p>
<p>Evidence that prehospital advanced airway intervention improves outcomes is limited, but failed intubation carries marked morbidity. [[K7 s. 1533]] If the systemic hypoxaemia common in failed attempts recurs, the damage can worsen even if the initial neurological injury was mild (“second hit”). [[K7 s. 1533]]</p>
<div class="note"><b>Before giving sedation.</b> In most trauma patients the airway is managed without difficulty and a surgical airway is rarely needed. [[K7 s. 1533]] The approach changes if the facial or upper airway anatomy is so disrupted that mask ventilation is impossible, or if bleeding into the airway prevents lying supine. [[K7 s. 1533]] Before giving a sedative or muscle relaxant for oral intubation, planned cricothyroidotomy or tracheostomy should be considered. [[K7 s. 1533]]</div></section>

<section class="wrap blk ders-sec" id="rs01a-toraks"><h2>If the circulation collapses after ventilation</h2>
<p class="intro">In blunt or penetrating trauma, a lung injury that was silent on arrival at hospital can turn into tension pneumothorax with mechanical ventilation. [[K7 s. 1533–1534]]</p>
${rs01aSekil('toraks','The decompression site described in K7','1534')}
<p>Throughout the initial resuscitation, monitor peak inspiratory pressure and tidal volume. [[K7 s. 1534]] Sudden cardiovascular collapse developing as soon as mechanical ventilation starts may be a sign of pneumothorax. [[K7 s. 1534]] For trauma-related collapse, the book describes disconnecting the ventilator and bilateral needle thoracostomy. [[K7 s. 1534]]</p>
<p>Initial decompression is followed by a larger, more effective chest drain placed in the midaxillary line. [[K7 s. 1534]] K7’s safety emphasis is relieving a possible tension pneumothorax in a trauma patient who is dying. [[K7 s. 1528]] <a href="#/dersler/anatomi/01d">Anatomy of the pleura and chest wall</a></p>
${rs01aSekil('arrest','If there is no pulse or pressure, how does the mechanism of injury change the decision?','1534')}
<p>During the primary survey, the team checks the pulse and blood pressure, and for a patient brought by ambulance the first vital signs can often be learned from the prehospital team. [[K7 s. 1534]] The absence of a pulse after trauma carries a very low chance of survival. [[K7 s. 1534]]</p>
<p>In every patient arriving in traumatic arrest, urgent bedside chest and abdominal ultrasound is indicated in addition to bilateral needle thoracostomy. [[K7 s. 1534]] Does the heart look empty on ultrasound? [[K7 s. 1534]] Has a large amount of blood collected in the chest or abdomen? [[K7 s. 1534]]</p>
<div class="note"><b>Stop compressible bleeding.</b> The tourniquet is still underused for compressible bleeding. [[K7 s. 1534]] A tourniquet should be applied at the earliest opportunity to a limb with significant vascular injury. [[K7 s. 1534]] Fear of limb ischaemia or loss of function can delay effective intervention, yet it is the blood loss that is life-threatening at that moment. [[K7 s. 1534–1535]]</div></section>

<section class="wrap blk ders-sec" id="rs01a-fast"><h2>From the neurological examination to bedside ultrasound</h2>
<p class="intro">Once the circulation is confirmed, a brief neurological examination is performed, and then the patient is fully exposed to assess the extent of injury. [[K7 s. 1535]] Focused assessment with sonography for trauma (FAST) completes this survey at the bedside by looking for free fluid. [[K7 s. 1536]]</p>
${rs01aSekil('fast','Which findings accompany a positive FAST?','1536')}
<ul><li><b>Consciousness and lateralisation.</b> The level of consciousness is usually determined with the Glasgow Coma Scale, and the size and light response of the pupils are assessed. [[K7 s. 1535]] Look for lateralising signs suggesting intracranial or extracranial injury and for signs of possible spinal cord injury. [[K7 s. 1535]]</li>
<li><b>Reversible causes.</b> Hypercarbia, which often suppresses the neurological response after trauma, can be corrected with basic airway support. [[K7 s. 1535]] Alcohol or substance intoxication, prescribed drugs, hypoglycaemia and hypoperfusion also enter the differential diagnosis alongside brain and spinal cord injuries. [[K7 s. 1535]]</li>
<li><b>If consciousness does not improve.</b> Review the mechanism of injury and consider other causes. [[K7 s. 1535]] If the reduced responsiveness persists, a central nervous system injury is assumed until urgent diagnostic investigations such as computed tomography show otherwise. [[K7 s. 1535]]</li></ul>
<details class="rs01a-detay"><summary>Test the FAST decision with three different combinations of findings</summary><ul>
<li><b>Penetrating injury and hypotension.</b> When free fluid is detected, a penetrating mechanism and a systolic pressure below 90 mmHg complete the two additional criteria without needing the heart rate criterion. [[K7 s. 1536]]</li>
<li><b>Blunt injury and tachycardia.</b> Even without a penetrating mechanism, free fluid, a systolic pressure below 90 mmHg and a heart rate above 120/min make up the same high-risk pattern. [[K7 s. 1536]]</li>
<li><b>Free fluid and a single criterion.</b> A penetrating mechanism alone accompanying free fluid does not complete the combination the book describes. [[K7 s. 1536]] The result in the figure shows whether these specific criteria are present together. [[K7 s. 1536]]</li></ul></details>
<p>Exposing the patient completely helps to find hidden injuries, but it increases the risk of hypothermia, and hypothermia is associated with more bleeding. [[K7 s. 1535]] The resuscitation area and the operating theatre should be kept uncomfortably warm for the team, close to body temperature. [[K7 s. 1535]]</p>
<p>Warm intravenous fluids and blood products other than platelets during administration, and use a forced-air warmer placed under the patient. [[K7 s. 1535]] Rapid recognition of life-threatening injuries by the team is decisive for survival, and in most urban trauma centres the initial major trauma assessment is completed within 20 minutes of presentation. [[K7 s. 1535]]</p>
<div class="note"><b>Report the FAST result to the team.</b> The high-risk pattern, in which free fluid is accompanied by two of the three stated criteria, has been validated in several trauma studies and requires immediate surgical intervention for bleeding control. [[K7 s. 1536]]</div></section>

<section class="wrap blk ders-sec" id="rs01a-kayip"><h2>Which haemorrhage class would you report to the team?</h2>
<p class="intro">The terms haemorrhage class, damage control resuscitation and damage control surgery quickly convey to the team taking over a bleeding patient which interventions may be needed. [[K7 s. 1536]]</p>
${rs01aSekil('kayip','Change the haemorrhage class and read the perfusion response','1536–1537')}
<p>The denominator of the percentages is the patient’s initial circulating blood volume. [[K7 s. 1536]] The book’s approximate volumes are 70 mL/kg in adults, 80 mL/kg in children and 90 mL/kg in infants. [[K7 s. 1536]] For example, in an adult weighing 80 kg, the initial volume is about 5.6 L. [[K7 s. 1536]]</p>
${rs01aSekil('hacim','Convert the percentage to blood volume in an 80 kg adult','1536–1537')}
<table class="rs01a-tablo"><caption>Findings that change the team’s decision as bleeding progresses [[K7 s. 1536–1537]]</caption><thead><tr><th scope="col">Transition</th><th scope="col">What should the team notice?</th></tr></thead><tbody>
<tr><th scope="row">I → II</th><td>A loss tolerated without a change in pulse and pressure now requires a sympathetic response, and at this stage intravenous fluid replacement is indicated. [[K7 s. 1536–1537]]</td></tr>
<tr><th scope="row">II → III</th><td>When dependence on fluid support develops, tell the whole team and discuss whether a damage control intervention is needed to stop the bleeding. [[K7 s. 1537]]</td></tr>
<tr><th scope="row">III → IV</th><td>In profound hypotension and unresponsiveness, rapid administration of blood products and damage control surgery must proceed together. [[K7 s. 1537]]</td></tr></tbody></table>
<p>The definition of massive transfusion the book uses in this classification is the administration of more than 10 units of red cells within 24 hours. [[K7 s. 1537]] In class IV, instead of simply trying to raise the pressure, the team that will stop the bleeding and the team that will give the blood must act together. [[K7 s. 1537]]</p></section>

<section class="wrap blk ders-sec" id="rs01a-tic"><h2>Why can clotting be impaired before any fluid is given?</h2>
<p class="intro">In up to 25% of severely injured patients, trauma-induced coagulopathy (TIC) is present immediately after injury and before resuscitation. [[K7 s. 1528]] The early abnormality therefore cannot be explained solely by the dilutional effect of administered fluids, and TIC is an independent risk factor for death. [[K7 s. 1537]]</p>
${rs01aSekil('tic','From hypoperfusion to fibrin loss','1538–1539')}
<p>Widespread tissue hypoperfusion appears to be one of the main contributors to the development of early coagulopathy. [[K7 s. 1537]] In hypoperfusion, the endothelial response involving thrombomodulin and activated protein C prevents thrombosis in the microcirculation while also limiting new clot formation. [[K7 s. 1538]] In the book’s mechanism diagram, fibrin degradation products are shown with the abbreviation FDP. [[K7 s. 1539]] Breakdown of existing fibrin by plasmin is added to suppression of the extrinsic pathway of coagulation. [[K7 s. 1538–1539]]</p>
${rs01aSekil('baz','How does the observed frequency change when the base deficit changes?','1537–1538')}
<table class="rs01a-tablo"><caption>Relationship between base deficit and coagulopathy in one study [[K7 s. 1537–1538]]</caption><thead><tr><th scope="col">Base deficit</th><th scope="col">Those who developed coagulopathy</th></tr></thead><tbody>
<tr><th scope="row">&lt;6 mEq/L</th><td>2% [[K7 s. 1538]]</td></tr><tr><th scope="row">&gt;6 mEq/L</th><td>20% [[K7 s. 1538]]</td></tr></tbody></table>
<p>In this series, the injury severity scores of the patients with coagulopathy were probably higher, but the feature found to be associated with the development of TIC was metabolic acidosis. [[K7 s. 1537–1538]] The more frequent occurrence of coagulopathy as the base deficit rises suggests a relationship with the degree of hypoperfusion. [[K7 s. 1538]]</p>
<p>In a prospective study, as the base deficit increased, the clotting abnormality progressed, plasma thrombomodulin rose and protein C levels fell, consistent with activation. [[K7 s. 1538]] This pattern supports the possibility that the anticoagulant effect of these proteins plays a part in the prolongation of prothrombin and partial thromboplastin times. [[K7 s. 1538]] Early-onset TIC was accompanied by increased mortality. [[K7 s. 1538]]</p>
${rs01aSekil('txa','The time window and the two phases of administration in CRASH-II','1539–1540')}
<p>Tranexamic acid is associated with less bleeding in cardiac and orthopaedic surgery, an effect probably due to its antifibrinolytic property. [[K7 s. 1539]] In the randomised comparison of CRASH-II, the outcome measure is death from bleeding, and the benefit depends on when treatment starts relative to injury. [[K7 s. 1539–1540]]</p>
<p>In the time–effect graph in the book, an odds ratio for death from bleeding below 1 indicates benefit and above it indicates harm, and uncertainty is given with a 95% confidence interval. [[K7 s. 1540]] Although the trial popularised the use of tranexamic acid in trauma, the fact that very few participants required or received transfusion has led to renewed debate about how applicable the results are. [[K7 s. 1539]]</p></section>

<section class="wrap blk ders-sec" id="rs01a-kan"><h2>Blood products and surgery in damage control</h2>
<p class="intro">Damage control resuscitation (DCR) aims to give red cells, fresh frozen plasma and platelet units early in a 1:1:1 ratio in severe bleeding. [[K7 s. 1528]] This approach has been adopted to prevent or correct early TIC. [[K7 s. 1541]]</p>
${rs01aSekil('urun','What does each component provide in a balanced transfusion?','1541')}
<p>Military teams in combat zones have used whole blood for decades when the number of casualties exceeds the available blood supplies, especially at remote or forward bases. [[K7 s. 1540]] It takes about one hour to draw blood from one soldier, process it and deliver it to another. [[K7 s. 1540]] The blood is still warm, and platelets and clotting factors are at suitable temperature and pH. [[K7 s. 1540]]</p>
<p>In these conditions whole blood is life-saving, but because the US Department of Defense can maintain blood banking and component use in most combat areas, the need for whole blood is infrequent. [[K7 s. 1540–1541]] A retrospective evaluation of severely injured soldiers in the conflicts of the 2000s linked early plasma administration in resuscitation with better survival. [[K7 s. 1541]]</p>
<p>Balanced component therapy, aiming to approximate the properties of whole blood, was first adopted in military protocols and then in large civilian trauma centres, with improved survival reported. [[K7 s. 1541]] However, the resulting mixture is pancytopenic, and the haematocrit and clotting factor concentrations are only a fraction of those in whole blood. [[K7 s. 1541]] As more emphasis has been placed on early blood products, the use of crystalloid in the initial resuscitation of trauma has fallen markedly. [[K7 s. 1541]]</p>
${rs01aSekil('uyum','From emergency release to compatibility testing: which branch is followed?','1541–1542')}
<h3>When choosing emergency blood</h3>
<ol><li><b>When there is no time to wait.</b> Most trauma centres keep emergency-release O Rh-negative red cells ready so that they can be given immediately to a patient with severe bleeding. [[K7 s. 1541]] Those who receive this product without crossmatching are the group with a higher need for massive transfusion. [[K7 s. 1541]]</li>
<li><b>When urgency eases.</b> The general sequence is a switch from emergency O Rh-negative product to the patient’s group-specific product, then to crossmatched units. [[K7 s. 1541]] <a href="#/dersler/klinik/25b">Blood groups and compatibility tests</a></li>
<li><b>When many uncrossmatched units have been given.</b> K7 describes continuing with O Rh-negative, rather than returning to the patient’s own group, once the amount of uncrossmatched O Rh-negative red cells exceeds eight units. [[K7 s. 1541–1542]] The book states that returning to the patient’s group in this situation carries a risk of a transfusion reaction that could adversely affect resuscitation and survival. [[K7 s. 1542]]</li></ol>
<div class="note"><b>What does the surgical team aim for?</b> Damage control surgery aims to stop bleeding in a severely injured, bleeding patient and to limit spillage of gastrointestinal contents into the abdominal cavity. [[K7 s. 1529]] During emergency exploratory laparotomy, while bleeding foci are found and controlled, pauses in surgery give the anaesthesia team an opportunity to resuscitate and are intended to prevent prolonged hypotension and hypothermia. [[K7 s. 1529]] <a href="#/dersler/resus/01b">Definitive trauma interventions</a></div>
<p>Most studies evaluating DCR are retrospective. [[K7 s. 1542]] The book reports that in the prospective PROMTT study, published in 2013 and covering 10 level 1 trauma centres in the USA, the risk of TIC requiring massive transfusion, and of death, increased as injury and haemorrhagic shock became more severe. [[K7 s. 1542]] It also stresses the contribution of activated protein C and the benefit of blood-based resuscitation over a crystalloid-heavy approach in haemorrhagic shock. [[K7 s. 1542]]</p></section>

<section class="wrap blk ders-sec" id="rs01a-teg"><h2>Which product is missing? Follow the clot over time</h2>
<p class="intro">Because bedside functional coagulation tests can show specific deficiencies, the team does not rely solely on a fixed 1:1:1 ratio when choosing the blood product. [[K7 s. 1542]]</p>
${rs01aSekil('teg','Formation, strength and lysis on the thromboelastogram','1542–1543')}
<p>Thromboelastography (TEG) and rotational thromboelastometry (ROTEM) assess the speed of clot formation and its strength. [[K7 s. 1542]] The result reflects the interaction of the coagulation cascades with platelets and the fibrinolytic system. [[K7 s. 1542]] For the basic mechanisms, see the lesson on <a href="#/dersler/fizyoloji/72">Haemostasis</a>.</p>
<p>Deficiencies in different components of coagulation show up in different phases of the trace. [[K7 s. 1543]] When reading a trace, one can examine first the flat initial period, then the slope of widening and the maximum width, and last when the width begins to decrease. [[K7 s. 1543]]</p>
<details class="rs01a-detay"><summary>Ask three separate questions of the same TEG trace</summary><ul>
<li><b>When does the trace open?</b> The line staying flat at the start corresponds to the period when clot formation has not yet begun, while separation of the two limbs shows that the forming clot has begun to create resistance on the strain gauge. [[K7 s. 1543]]</li>
<li><b>How does the trace widen?</b> The α angle, read from the slope of the opening limbs, is related to fibrinogen stores, while the maximum width the limbs reach gives information about platelet function. [[K7 s. 1543]]</li>
<li><b>When does the trace narrow?</b> As the clot finally lyses, a decrease in amplitude is expected; the feature suggesting increased fibrinolysis is early onset of narrowing after the maximum amplitude. [[K7 s. 1543]] When the final phase is selected in the figure, this early narrowing is seen instead of a numerical patient measurement. [[K7 s. 1543]]</li></ul></details>
<p>In the figure legend, ACT is the abbreviation for activated clotting time, and the notations R, K, EPL and Ly30 also appear on the trace. [[K7 s. 1543]] In interpreting changes in the trace, the distinction the book emphasises is between the widening that occurs as the clot develops and the narrowing that appears when fibrinolysis begins. [[K7 s. 1543]]</p>
<p>In trauma resuscitation, these methods can detect fibrinolysis and reduce the use of blood products. [[K7 s. 1542]] Giving fewer products reduces both possible infectious exposure and cost. [[K7 s. 1542]]</p></section>

<section class="wrap blk ders-sec" id="rs01a-mtp"><h2>Ending a massive transfusion is as important as starting it</h2>
<p class="intro">The massive transfusion protocol (MTP) enables the blood bank to prepare products in predetermined ratios and ensures that haemostatic resuscitation proceeds without interruption while bleeding continues. [[K7 s. 1544]]</p>
${rs01aSekil('mtp','Team communication from the blood bank to bleeding control','1544')}
<ul><li><b>Infection.</b> AIDS, hepatitis B and hepatitis C are among the known risks of transfusion, but modern donor screening has reduced the frequency of these infections by up to 10,000-fold. [[K7 s. 1543]]</li>
<li><b>Lung injury.</b> The incidence of transfusion-related acute lung injury (TRALI), until recently the leading cause of transfusion-related death, has fallen markedly. [[K7 s. 1543]] Because the main risk is HLA antibodies in donor plasma, most blood banks accept plasma and platelets from men, from women who have never been pregnant, or from women who test negative for anti-HLA. [[K7 s. 1543–1544]]</li>
<li><b>Circulatory overload.</b> According to K7, the greatest transfusion risk during DCR is transfusion-associated circulatory overload (TACO), which develops when the rate of product administration exceeds the patient’s cardiac output. [[K7 s. 1544]] It is particularly dangerous if the team giving products is unaware that bleeding has been controlled. [[K7 s. 1544]]</li></ul>
<p>Compared with crystalloid-heavy resuscitation, protocol-based blood therapy increases survival in trauma and reduces the total blood products used in the first 24 hours. [[K7 s. 1544]] Acute infectious complications such as severe sepsis, septic shock and ventilator-associated pneumonia are reduced. [[K7 s. 1544]] Organ dysfunction after resuscitation is less, and an 80% reduction in the odds of developing multiple organ failure has been reported. [[K7 s. 1544]]</p>
<p>The protocol benefits the patient through survival and fewer complications, and the institution through more efficient use of scarce blood bank resources. [[K7 s. 1544]] Most hospitals that perform complex surgery, transplantation or trauma resuscitation have an MTP, but the transfusion needs of transplant, cancer and cardiac surgery patients may differ from those in trauma. [[K7 s. 1544]]</p>
<details class="rs01a-detay"><summary>Which questions do the blood bank and the operating theatre answer?</summary><ul>
<li><b>Will the products arrive in time?</b> If only red cells are immediately available in the blood bank, haemostatic resuscitation may be delayed, whereas the MTP ensures that plasma and other products are also prepared in the planned ratios. [[K7 s. 1544]]</li>
<li><b>Is there news from the team stopping the bleeding?</b> The rate of product administration needed while bleeding continues may, once bleeding has stopped, exceed the patient’s cardiac output. [[K7 s. 1544]] As part of resuscitation, the team that controls the bleeding must therefore tell the person administering blood products when it has stopped. [[K7 s. 1544]]</li>
<li><b>Which outcome does the institution track?</b> For the patient, the total products used early, infectious complications and subsequent organ function matter, while for the institution, using limited stocks efficiently is also a benefit of the protocol. [[K7 s. 1544]]</li></ul></details>
<p>Who may activate the protocol should be determined in advance because activation has costs, effects on stocks, a need for trained staff and effects on the blood bank’s routine work. [[K7 s. 1544]] An annual review helps ensure that current knowledge, technology and drugs are reflected in blood product use. [[K7 s. 1544]]</p></section>

<section class="wrap blk ders-sec" id="rs01a-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="rs01a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs01a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs01a-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs01a-p2"><h2>Part II · SOE 4 · Resuscitation and emergency medicine</h2>
<div class="card soe-soru"><b>Case opening</b><p>In a trauma patient, the circulation collapses immediately after mechanical ventilation is started. [[K7 s. 1534]] Which reversible cause do you look for at once? How do you assess concurrent bleeding?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>I would consider tension pneumothorax, made apparent by ventilation, and review peak inspiratory pressure and tidal volume. [[K7 s. 1533–1534]] In the book’s approach to collapse, I would disconnect the ventilator, describe bilateral needle thoracostomy followed by tube thoracostomy. [[K7 s. 1534]]</li>
<li>I would check pulse and pressure and, if there is arrest, look for an empty heart or a large collection of blood on bedside chest and abdominal ultrasound. [[K7 s. 1534]] In serious extremity vascular injury, I would achieve early bleeding control with a tourniquet. [[K7 s. 1534–1535]]</li>
<li>I would interpret the FAST result together with the penetrating mechanism, systolic pressure and heart rate. [[K7 s. 1536]] I would immediately tell the team about the high-risk pattern in terms of surgical bleeding control and the need for massive transfusion. [[K7 s. 1536]]</li>
<li>In severe bleeding, I would start balanced blood product support, guide it with coagulation tests, and reassess the transfusion rate once bleeding is controlled. [[K7 s. 1541–1544]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Show the four regions of FAST and add the risk criteria to the free fluid branch. [[K7 s. 1536]] On the TEG, mark the maximum amplitude and the early narrowing in increased fibrinolysis. [[K7 s. 1543]]</div>
<div class="note plain"><b>Additional questions.</b> When the front of the collar is removed, who holds the head, and how? [[K7 s. 1532]] What relationship has been observed between base deficit and early coagulopathy? [[K7 s. 1537–1538]] Which risk is reduced when the surgeon tells the transfusion team that bleeding has stopped? [[K7 s. 1544]]</div></section>
<section class="wrap blk ders-sec" id="rs01a-ozet"><h2>Summary</h2><ul class="ozet">
<li>In acute trauma, consider together the full stomach, the possibility of cervical injury and an alternative airway for failed intubation. [[K7 s. 1531–1532]]</li>
<li>Rapidly assess for tension pneumothorax in collapse after ventilation, and for intrathoracic and intra-abdominal bleeding in traumatic arrest. [[K7 s. 1534]]</li>
<li>When FAST shows free fluid, the mechanism of injury, blood pressure and tachycardia help determine how urgently bleeding must be controlled. [[K7 s. 1536]]</li>
<li>TIC can appear before resuscitation begins and involves both impaired fibrin formation and rapid clot lysis. [[K7 s. 1537–1539]]</li>
<li>Guide balanced product support with bedside coagulation findings, and warn the team about circulatory overload when bleeding stops. [[K7 s. 1541–1544]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="01a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/resus">← Contents</a><a href="#/dersler/resus/01b">Next: Definitive trauma interventions, traumatic brain injury and spinal cord injury →</a></nav></section>`
};
