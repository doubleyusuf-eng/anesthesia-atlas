VERI.sorular = VERI.sorular || {};
VERI.sorular['kl17a-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Bone cement implantation syndrome and the pneumatic tourniquet', kaynak: '[[K7 s. 1500–1502]]',
  onermeler: [
    {t:'Because uncemented hip prostheses do not require active bone formation, they are the first choice in osteoporotic patients over 80 years.', d:false, n:'Uncemented implants are most suitable for young, active patients with good bone quality because they require active bone formation; cemented prostheses are preferred in patients over 80 years who are less active and osteoporotic. [[K7 s. 1500–1501]]'},
    {t:'In bone cement implantation syndrome, increased pulmonary vascular resistance, hypoxia due to increased shunt, hypotension, reduced cardiac output, and heart block or sinus arrest may be seen.', d:true, n:'All five of these clinical features (hypoxia, hypotension, arrhythmias including heart block and sinus arrest, pulmonary hypertension and reduced cardiac output) are part of the BCIS picture. [[K7 s. 1497]][[K7 s. 1500]]'},
    {t:'Pneumatic tourniquet inflation pressure is generally set about 100 mmHg above the patient’s baseline diastolic blood pressure.', d:false, n:'Inflation pressure is generally set about 100 mmHg above the baseline systolic, not diastolic, blood pressure. [[K7 s. 1501]]'},
    {t:'Under general anaesthesia, a gradual rise in mean arterial pressure, tachycardia and sweating may develop about 1 hour after tourniquet inflation.', d:true, n:'Even under general anaesthesia, the noxious stimulus of tourniquet compression causes progressive sympathetic activation (rise in MAP, marked hypertension, tachycardia and sweating) starting about 1 hour after inflation. [[K7 s. 1501]]'},
    {t:'In patients with sickle cell disease, pneumatic tourniquets have been used safely if oxygenation, normocapnia or hypocapnia, hydration and normothermia are carefully maintained.', d:true, n:'The book reports that a tourniquet can be used safely in sickle cell disease with particular attention to these four conditions. [[K7 s. 1502]]'}
  ]
};
VERI.sorular['kl17a-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Fat embolism syndrome, DVT prophylaxis and anticoagulant timing', kaynak: '[[K7 s. 1502–1505]]',
  onermeler: [
    {t:'Fat embolism syndrome classically presents within 72 hours of a long bone or pelvic fracture with the triad of dyspnoea, confusion and petechiae.', d:true, n:'The syndrome classically presents in the first 72 hours (1–3 days) after the fracture with the triad of dyspnoea, confusion and petechiae, and carries 10–20% mortality. [[K7 s. 1497]][[K7 s. 1502–1503]]'},
    {t:'In fat embolism syndrome, a rise in serum lipase level reliably predicts the severity of the disease.', d:false, n:'Serum lipase activity may rise but does not predict the severity of the disease. [[K7 s. 1503]]'},
    {t:'In postoperative patients receiving prophylactic LMWH once daily, the neuraxial catheter can be left in place and removed at least 12 hours after the previous dose.', d:true, n:'With postoperative once-daily prophylactic LMWH, the catheter can be kept; it is removed at least 12 hours after the previous dose and the next dose is given with a 4-hour delay. [[K7 s. 1498]][[K7 s. 1505]]'},
    {t:'In postoperative patients receiving prophylactic LMWH twice daily, the neuraxial catheter should be left in place and removed 1 hour before the first dose.', d:false, n:'With twice-daily prophylactic LMWH, the catheter should not be left in place and should be removed 4 hours or longer before the first LMWH dose. [[K7 s. 1498]][[K7 s. 1505]]'},
    {t:'In patients taking warfarin, an INR of 2.0 or below is sufficient for the neuraxial catheter to be removed safely.', d:false, n:'In those taking warfarin the INR must be normal for a block, and neuraxial catheters should be removed when the INR is 1.5 or lower. [[K7 s. 1505]]'}
  ]
};
VERI.sorular['kl17a-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Proximal femur fracture: blood loss, hypoxia and choice of anaesthesia', kaynak: '[[K7 s. 1506–1509]]',
  onermeler: [
    {t:'Intracapsular femoral neck fractures cause more occult blood loss than extracapsular fractures because the joint capsule does not act as a tourniquet.', d:false, n:'On the contrary, the joint capsule acts like a tourniquet and limits bleeding; therefore intracapsular fractures (subcapital, transcervical) are associated with less occult blood loss than extracapsular fractures. [[K7 s. 1506–1507]]'},
    {t:'A normal initial haematocrit in a patient with a femur fracture excludes significant occult blood loss.', d:false, n:'Because haemoconcentration can mask occult blood loss, a normal or low-normal preoperative haematocrit can be misleading. [[K7 s. 1506]]'},
    {t:'A meta-analysis of fifteen randomised clinical trials found lower 1-month mortality with regional anaesthesia, but this benefit did not persist beyond 3 months.', d:true, n:'Although the meta-analysis showed a reduction with regional anaesthesia in postoperative DVT and 1-month mortality, these advantages were found not to persist beyond 3 months; no difference in 30–60-day mortality was found in large multicentre and database studies either. [[K7 s. 1507–1508]]'},
    {t:'Spinal anaesthesia with hypobaric or isobaric local anaesthetics allows the patient to stay in the same position for both the block and the surgery.', d:true, n:'In spinal anaesthesia, choosing hypobaric or isobaric agents eases positioning by allowing the patient to stay in the same position throughout the block and the surgery. [[K7 s. 1508]]'},
    {t:'Continuous peripheral nerve block with a fascia iliaca catheter carries a similar risk of delayed respiratory depression as intrathecal morphine.', d:false, n:'Intrathecal opioids require close monitoring for delayed respiratory depression, whereas a fascia iliaca catheter provides selective and long-acting analgesia without the risk of delayed respiratory depression. [[K7 s. 1508]]'}
  ]
};

const KL17A_NAV = [
  ['giris', 'Approach and cement'],
  ['turnike', 'Pneumatic tourniquet'],
  ['fes', 'Fat embolism'],
  ['dvt', 'DVT and ASRA timing'],
  ['femur', 'Proximal femur fracture'],
  ['p1', 'Part I'],
  ['p2', 'Part II'],
  ['ozet', 'Summary']
];
function kl17aSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl17a_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/17a'] = {
  grup: 'dersler',
  eyebrow: 'Clinical · Chapter 17 · Lesson 17a',
  baslik: 'Principles of orthopaedic anaesthesia (cement, tourniquet, fat embolism, DVT) and femoral fracture',
  lede: 'Why does the circulation collapse during polymethylmethacrylate cementing, what does a pneumatic tourniquet trigger at 1 hour and after 2 hours, when is fat embolism syndrome recognised, how are neuraxial procedures timed in patients receiving DVT prophylaxis, and how is a patient with a proximal femur fracture managed?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL17A_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl17a-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl17a-giris"><h2>Approach to orthopaedic anaesthesia and bone cement (BCIS)</h2>
<p class="intro">Orthopaedic surgery is performed in patients of every age with widely varying comorbidities; bone cement, tourniquet use, fat embolism and thromboembolism are the four main considerations in perioperative management. [[K7 s. 1499]]</p>
${kl17aSekil('bcis', 'Bone cement implantation syndrome (BCIS)', 'In the longitudinal section of the femur, follow step by step the pressure gauge as the stem advances into the cement, the venous embolic pathway, the monitor traces and the precautions. [[K7 s. 1497–1501]]', 'The femur section, monitor traces and timing of the pressure rise are schematic; the >500 mmHg and >80 years thresholds are from the book [[K7 s. 1500–1501]].')}
<p>In the interactive figure above you can follow the four steps of bone cement use, from polymerisation to circulatory collapse and the protective measures. [[K7 s. 1500]] The first two steps show how mechanical pressure and chemical mediators combine; the last two show how to respond to the clinical findings. [[K7 s. 1500]]</p>
<p>The orthopaedic patient profile ranges from neonates with congenital limb deformities to adolescents with sports injuries, adults undergoing procedures ranging from excision of a small soft tissue mass to joint arthroplasty, and patients of any age with bone cancer or traumatic fractures. [[K7 s. 1499]] Coexisting diseases are equally variable; perioperative care for cervical, thoracic and lumbar spine surgery is covered in a separate chapter. [[K7 s. 1499]] <a href="#/dersler/klinik/08c">Anaesthesia for spine surgery →</a></p>
<p>Long bone fractures predispose to fat embolism syndrome; pelvic, hip and other lower limb procedures increase the risk of venous thromboembolism. [[K7 s. 1499]] While bone cement use in arthroplasty can cause haemodynamic instability, limb tourniquets reduce blood loss but bring their own particular risks. [[K7 s. 1499]]</p>
<p>Neuraxial and other regional anaesthetic techniques play an important role in reducing perioperative thromboembolic and other complications, providing postoperative analgesia, and facilitating early rehabilitation and discharge. [[K7 s. 1499]] The development of minimally invasive surgical approaches in knee and hip replacement has made it necessary to adapt anaesthesia and perioperative care to support patients who once needed days in hospital being discharged after one night or even on the same day. [[K7 s. 1499]]</p>

<h3>Bone cement implantation syndrome: pathophysiology and clinical features</h3>
<p>The bone cement commonly used in joint arthroplasty is polymethylmethacrylate. [[K7 s. 1500]] The cement enters and interlocks with the spaces of cancellous bone, binding the prosthetic implant firmly to the patient’s bone. [[K7 s. 1500]] Mixing polymerised methyl methacrylate powder with liquid methyl methacrylate monomer starts the polymerisation and cross-linking of polymer chains. [[K7 s. 1500]] This exothermic reaction causes the cement to harden and expand against the prosthetic components. [[K7 s. 1500]]</p>
<p>The resulting intramedullary hypertension above 500 mmHg can cause embolisation of fat, bone marrow, cement and air into the venous channels. [[K7 s. 1500]] Although most patients do not respond adversely to bone cement, emboli are common in hip arthroplasty, especially while the femoral prosthesis is being inserted. [[K7 s. 1500]]</p>
<ul>
<li><b>Residual monomer absorption.</b> Passage of residual methyl methacrylate monomer into the systemic circulation can cause vasodilatation and a fall in systemic vascular resistance (SVR). [[K7 s. 1500]]</li>
<li><b>Thromboplastin and vasoactive mediators.</b> Release of tissue thromboplastin can trigger platelet aggregation, embolic microthrombus formation, and cardiovascular instability through vasoactive substances entering the circulation. [[K7 s. 1500]]</li>
<li><b>Clinical picture (BCIS).</b> The clinical features of bone cement implantation syndrome are hypoxia due to increased pulmonary shunt, hypotension, arrhythmias including heart block and sinus arrest, pulmonary hypertension due to increased pulmonary vascular resistance, and reduced cardiac output. [[K7 s. 1497]][[K7 s. 1500]]</li>
</ul>

<div class="cols">
<div class="card"><h4>BCIS prevention and treatment strategies</h4><ul>
<li>Increase the inspired oxygen concentration (FiO₂) before cementing [[K7 s. 1500]]</li>
<li>Ensure close monitoring to maintain euvolaemia and adequate blood pressure [[K7 s. 1500]]</li>
<li>Drill a vent hole in the distal femur to lower intramedullary pressure [[K7 s. 1500]]</li>
<li>Apply high-pressure lavage to the femoral shaft to remove debris that could form microemboli [[K7 s. 1500]]</li>
<li>Use a femoral prosthetic component that does not require cement [[K7 s. 1500]]</li>
</ul></div>
<div class="card"><h4>Cemented vs uncemented implant selection</h4><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Feature</th><th>Uncemented</th><th>Cemented</th></tr></thead><tbody>
<tr><td>Fixation mechanism</td><td>Natural bone ingrowth into a porous coating [[K7 s. 1500]]</td><td>Mechanical interlocking with cancellous bone [[K7 s. 1500]]</td></tr>
<tr><td>Suitable patient profile</td><td>Young, active patients with good bone quality, since active bone formation is required [[K7 s. 1500]]</td><td>Older (&gt;80 years), less active patients, often with osteoporosis or thin cortical bone [[K7 s. 1501]]</td></tr>
<tr><td>Advantage and risk</td><td>Shorter operating time and avoidance of cement complications; aseptic loosening is still possible [[K7 s. 1500–1501]]</td><td>Possibility of progressive aseptic loosening over time and risk of acute instability during cementing [[K7 s. 1500]]</td></tr>
</tbody></table></div></div>
</div>
<p>The choice between cemented and uncemented prostheses continues to evolve according to the joint involved, patient characteristics, surgical technique and the emergence of new implant designs. [[K7 s. 1501]]</p>
<div class="viz"><div class="viz-head"><h3>Femoral stem fixation</h3></div><div data-viz="kl17a_bcis_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl17a-turnike"><h2>Pneumatic tourniquets: pain, haemodynamics and metabolic effects</h2>
<p class="intro">A pneumatic tourniquet provides a bloodless field that facilitates surgery; however, the inflation, prolonged compression and deflation phases each carry a risk of pain and of haemodynamic, metabolic and thromboembolic complications. [[K7 s. 1497]][[K7 s. 1501]]</p>
${kl17aSekil('turnike', 'Effects of the pneumatic tourniquet by phase', 'Select the tourniquet phase and move the time slider: the vessels under the cuff, distal metabolite accumulation, and the MAP, pain and ETCO₂ on the time trace change. [[K7 s. 1501–1502]]', 'The curves are relative and schematic; only the thresholds in the book (SBP + ~100 mmHg, ~1 hour, >2 hours) are numerical [[K7 s. 1501]].')}
<p>As you advance the time slider in the figure, you can see how the sympathetic response comes into play at about minute 60, and how the risk of muscle ischaemia, rhabdomyolysis and neuropathy emerges after minute 120. [[K7 s. 1501]] The phase buttons summarise the physiological transitions between exsanguination, prolonged inflation, deflation and sickle cell precautions. [[K7 s. 1501–1502]]</p>
<p>Tourniquet inflation pressure is generally set about 100 mmHg above the patient’s baseline systolic blood pressure. [[K7 s. 1501]] Prolonged inflation (more than 2 hours) can cause muscle ischaemia leading to rhabdomyolysis, or contribute to perioperative neuropathy. [[K7 s. 1501]] In addition, tourniquet inflation has been associated with a rise in body temperature in paediatric patients undergoing lower limb surgery. [[K7 s. 1501]]</p>

<h3>Responses to inflation, tourniquet pain and deflation</h3>
<p>Exsanguination of the lower limb and inflation of the tourniquet rapidly shift blood to the central circulation. [[K7 s. 1501]] Although rarely performed, bilateral lower limb exsanguination increases central venous pressure (CVP) and arterial blood pressure; this increase may be poorly tolerated in patients with low ventricular compliance and diastolic dysfunction. [[K7 s. 1501]]</p>
<p>When inflation pressures 100 mmHg above systolic blood pressure last longer than a few minutes, tourniquet pain predictably develops in awake patients. [[K7 s. 1501]] Even when a regional block is adequate to cover the surgical incision, tourniquet pain can intensify over time and require intensive intravenous analgesia or conversion to general anaesthesia. [[K7 s. 1501]] During general anaesthesia, the noxious stimulus of tourniquet compression also shows itself as a rise in mean arterial pressure (MAP) starting about 1 hour after inflation, and progressive sympathetic activation causes marked hypertension, tachycardia and sweating. [[K7 s. 1501]]</p>

<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Phase</th><th>Main physiological and clinical effects</th></tr></thead><tbody>
<tr><td>Exsanguination and inflation</td><td>Rapid shift of blood to the central circulation; rise in CVP and arterial pressure with bilateral lower limb exsanguination (poorly tolerated in diastolic dysfunction); rise in body temperature in children. [[K7 s. 1501]]</td></tr>
<tr><td>Tourniquet pain and sympathetic response</td><td>Pain within a few minutes in the awake patient; progressively worsening pain even when the incision is fully blocked under regional anaesthesia; under general anaesthesia, rise in MAP after ~1 hour, marked hypertension, tachycardia and sweating; muscle ischaemia, rhabdomyolysis and neuropathy at &gt;2 hours. [[K7 s. 1501]]</td></tr>
<tr><td>Cuff deflation (haemodynamics and temperature)</td><td>Tourniquet pain and the associated hypertension always resolve immediately; however, a sudden and marked fall in CVP and arterial pressure can develop, heart rate usually rises and core body temperature falls. [[K7 s. 1502]]</td></tr>
<tr><td>Ischaemic washout</td><td>Metabolic waste accumulated in the ischaemic limb entering the circulation raises PaCO₂, ETCO₂, serum lactate and potassium levels; minute ventilation increases in the spontaneously breathing patient and arrhythmias may rarely occur. [[K7 s. 1502]]</td></tr>
<tr><td>Thromboembolic events</td><td>Tourniquet-related lower limb circulatory stasis can lead to deep vein thrombosis; TEE detects miliary emboli (subclinical PE) in the right atrium and ventricle after deflation even in minor orthopaedic cases, rare massive PE related to inflation/deflation has been reported in total knee arthroplasty; arterial thromboembolism is also among the tourniquet risks. [[K7 s. 1497]][[K7 s. 1502]]</td></tr>
</tbody></table></div>

<div class="cols">
<div class="card"><h4>Factors determining tourniquet pain and hypertension</h4><ul>
<li>Duration of cuff inflation [[K7 s. 1501]]</li>
<li>Anaesthetic technique (regional vs general anaesthesia) [[K7 s. 1501–1502]]</li>
<li>Dermatomal spread of the regional block or breadth of peripheral nerve coverage [[K7 s. 1502]]</li>
<li>Choice and dose of local anaesthetic (the “intensity” of the block) [[K7 s. 1502]]</li>
<li>Adjuvants added intravenously or with local anaesthetic solutions [[K7 s. 1502]]</li>
</ul></div>
<div class="card"><h4>Tourniquet use in sickle cell disease</h4><p>Pneumatic tourniquets have been used safely in patients with sickle cell disease; however, special care must be taken to maintain four physiological targets: [[K7 s. 1502]]</p><ul>
<li>Maintaining adequate oxygenation [[K7 s. 1502]]</li>
<li>Maintaining normocapnia or hypocapnia [[K7 s. 1502]]</li>
<li>Ensuring adequate hydration [[K7 s. 1502]]</li>
<li>Maintaining normothermia [[K7 s. 1502]]</li>
</ul></div>
</div>
<div class="viz"><div class="viz-head"><h3>Pneumatic tourniquet setup</h3></div><div data-viz="kl17a_turnike_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl17a-fes"><h2>Fat embolism syndrome (FES)</h2>
<p class="intro">Although some fat embolism develops in all long bone fractures, fat embolism syndrome, which carries 10–20% mortality, classically presents within the first 72 hours with the triad of dyspnoea, confusion and petechiae. [[K7 s. 1497]][[K7 s. 1502]]</p>
${kl17aSekil('fes', 'Fat embolism syndrome: pathogenesis, diagnosis and management', 'Follow in four steps the fat globules passing from the fractured bone to the alveolar and brain capillaries, the 72-hour triad window, the anaesthetic monitor findings and supportive treatment. [[K7 s. 1502–1503]]', 'The capillary drawings and monitor traces are schematic; the 10–20% mortality and the 72-hour (1–3 days) window are from the book [[K7 s. 1502–1503]].')}
<p>The four steps in the figure bring together, in sequence, how fat globules and free fatty acids entering the circulation after a fracture target the lung and brain capillaries, the diagnostic clues and supportive treatment. [[K7 s. 1502–1503]]</p>
<p>Fat embolism syndrome most often develops 1 to 3 days (classically 72 hours) after long bone or pelvic fractures; it can also be seen after cardiopulmonary resuscitation, parenteral nutrition with lipid infusion and liposuction. [[K7 s. 1502–1503]] Two theories are proposed for the pathogenesis: the mechanical theory holds that fat cells in the fractured bone are disrupted and fat globules pass into the circulation through torn medullary vessels; the alternative theory proposes that, with a change in fatty acid metabolism, circulating free fatty acids aggregate to form chylomicrons. [[K7 s. 1502]]</p>
<p>Whatever the source, increased free fatty acid levels are toxic to the capillary–alveolar membrane and can trigger the development of acute respiratory distress syndrome (ARDS) by causing the release of vasoactive amines and prostaglandins. [[K7 s. 1503]] Neurological signs such as agitation, confusion, stupor or coma most likely arise from capillary damage and brain oedema in the cerebral circulation, and are made worse by hypoxia. [[K7 s. 1503]]</p>

<div class="cols">
<div class="card"><h4>Diagnostic findings and course</h4><ul>
<li><b>Petechial distribution.</b> Petechiae on the chest, upper limbs, axillae and conjunctivae suggest the diagnosis. [[K7 s. 1503]]</li>
<li><b>Microscopy and coagulation.</b> Fat globules may occasionally be seen in the retina on ophthalmoscopy, or in urine or sputum; thrombocytopenia or prolonged clotting times may accompany them. [[K7 s. 1503]]</li>
<li><b>Biochemistry.</b> Serum lipase activity may rise but does not predict the severity of the disease. [[K7 s. 1503]]</li>
<li><b>Lung involvement.</b> It typically progresses from mild hypoxia and a normal chest radiograph to severe hypoxia or respiratory failure accompanied by diffuse pulmonary opacities on the radiograph. [[K7 s. 1503]]</li>
<li><b>General anaesthesia findings.</b> During surgery, a fall in ETCO₂ and arterial oxygen saturation, a rise in pulmonary artery pressures, and a pattern of right heart strain with ischaemic ST segment changes on the ECG may be seen. [[K7 s. 1503]]</li>
</ul></div>
<div class="card"><h4>Prevention and supportive treatment</h4><ul>
<li><b>Anticipation and preparation.</b> Management relies on careful planning that anticipates the possible syndrome and on providing cardiopulmonary support immediately when it develops. [[K7 s. 1503]]</li>
<li><b>Early stabilisation.</b> Early surgical stabilisation of the fracture reduces the likelihood of developing FES and, in particular, the risk of pulmonary complications. [[K7 s. 1503]]</li>
<li><b>Respiratory support.</b> Oxygen therapy with continuous positive airway pressure (CPAP) ventilation is given to prevent hypoxia; special ventilator strategies are applied when ARDS develops. [[K7 s. 1503]]</li>
<li><b>Circulatory support.</b> Systemic hypotension requires appropriate vasopressor support; selective pulmonary vasodilators can help manage pulmonary hypertension. [[K7 s. 1503]]</li>
<li><b>Corticosteroids.</b> The use of corticosteroids for the prevention or treatment of FES is controversial. [[K7 s. 1503]]</li>
</ul></div>
</div>
</section>

<section class="wrap blk ders-sec" id="kl17a-dvt"><h2>Deep vein thrombosis, thromboembolism and neuraxial timing</h2>
<p class="intro">Pelvic and lower limb surgery carries a high venous thromboembolism burden; mechanical and pharmacological prophylaxis, balanced against the risk of bleeding, directly determine the timing of neuraxial block. [[K7 s. 1497–1498]][[K7 s. 1503–1505]]</p>
${kl17aSekil('asra', 'Timing of neuraxial and deep blocks by anticoagulant regimen', 'Select a regimen to see the intervals between the dose (syringe), the block or catheter removal (hour 0) and the next dose on the timeline. The figure also shows the INR threshold for warfarin and an epidural haematoma for agents for which neuraxial block is not recommended. [[K7 s. 1498]][[K7 s. 1505]]', 'Intervals are from the summary of the ASRA 4th edition in K7; the position of the dose hours on the axis is illustrative. They also cover deep peripheral nerve/plexus blocks [[K7 s. 1505]].')}
<p>When you select the anticoagulant regimen in the figure, the waiting time before the block, whether the catheter can stay in place, and the delay to the next dose are compared at a glance. [[K7 s. 1498]][[K7 s. 1505]]</p>
<p>Deep vein thrombosis (DVT) and pulmonary embolism (PE) are important causes of morbidity and mortality during and after orthopaedic operations, especially pelvic and lower limb procedures. [[K7 s. 1497]][[K7 s. 1503–1504]] The underlying pathophysiology is venous stasis and a hypercoagulable state created by local and systemic inflammatory responses to surgery. [[K7 s. 1504]] The patients at highest risk are those undergoing major hip surgery, knee replacement or major surgery for lower limb trauma; in this group the DVT rate without prophylaxis reaches 40–80%, while the incidence of clinically significant PE after hip surgery can rise to 20% and that of fatal PE to 1–3%. [[K7 s. 1504]]</p>

<div class="cols">
<div class="card"><h4>VTE risk factors and principles of prophylaxis</h4><ul>
<li><b>Risk factors.</b> Obesity, age over 60, procedures lasting longer than 30 minutes, tourniquet use, lower limb fracture and immobilisation longer than 4 days. [[K7 s. 1504]]</li>
<li><b>Mechanical prophylaxis.</b> Mechanical devices such as intermittent pneumatic compression (IPC) reduce the incidence of DVT and PE and should be considered for every patient; patients with markedly increased bleeding risk can be managed with mechanical prophylaxis alone until the risk falls. [[K7 s. 1504]]</li>
<li><b>Pharmacological prophylaxis.</b> In patients at high DVT risk with a “normal” bleeding risk, low-dose subcutaneous unfractionated heparin (LUFH), warfarin or LMWH is used in addition to mechanical prophylaxis; in patients without an epidural catheter in place, anticoagulants are generally started on the day of surgery. [[K7 s. 1504]]</li>
<li><b>New DOACs.</b> Direct oral anticoagulants that inhibit factor Xa or thrombin have a rapid onset of action, are renally excreted and require special consideration in the context of regional anaesthesia. [[K7 s. 1504]]</li>
</ul></div>
<div class="card"><h4>Protective mechanisms of neuraxial anaesthesia</h4><p>Neuraxial anaesthesia, given alone or together with general anaesthesia, can reduce thromboembolic complications through six mechanisms: [[K7 s. 1497–1498]][[K7 s. 1504]]</p><ul>
<li>Increased lower limb venous blood flow due to sympathectomy [[K7 s. 1497]][[K7 s. 1504]]</li>
<li>Systemic anti-inflammatory effects of local anaesthetics [[K7 s. 1497]][[K7 s. 1504]]</li>
<li>Reduced platelet reactivity [[K7 s. 1498]][[K7 s. 1504]]</li>
<li>Attenuation of the postoperative rise in factor VIII and von Willebrand factor [[K7 s. 1498]][[K7 s. 1504]]</li>
<li>Attenuation of the postoperative fall in antithrombin III [[K7 s. 1498]][[K7 s. 1504]]</li>
<li>Changes in stress hormone release [[K7 s. 1498]][[K7 s. 1504]]</li>
</ul></div>
</div>

<h3>Timing of neuraxial and deep blocks with anticoagulants</h3>
<p>According to the 4th edition guidelines of the American Society of Regional Anesthesia and Pain Medicine (ASRA) reported in K7, neuraxial anaesthesia is not recommended in patients who are still receiving antiplatelet agents, thrombolytics, fondaparinux, direct thrombin inhibitors or therapeutic LMWH regimens, because of the unacceptable risk of spinal or epidural haematoma. [[K7 s. 1505]] It is recommended that the same advice also be applied to deep peripheral nerve and deep plexus blocks and their catheters; because the guidelines are updated regularly, the authors strongly recommend using the ASRA Coags mobile app as a bedside decision support tool. [[K7 s. 1505]] <a href="#/dersler/klinik/22b">Anticoagulant guidelines for neuraxial blocks →</a></p>

<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Agent / regimen</th><th>Wait before block / removal</th><th>Postoperative catheter and next dose</th></tr></thead><tbody>
<tr><td>LUFH 5000 U SC (2 or 3 times daily)</td><td>Block or catheter removal 4–6 hours after the previous dose [[K7 s. 1505]]</td><td>The next dose can be given 1 hour after catheter removal [[K7 s. 1505]]</td></tr>
<tr><td>LMWH prophylactic (preoperative)</td><td>Wait at least 12 hours after the prophylactic dose [[K7 s. 1498]][[K7 s. 1505]]</td><td>—</td></tr>
<tr><td>Prophylactic LMWH (1 dose daily after surgery)</td><td>Catheter is removed at least 12 hours after the previous dose [[K7 s. 1498]][[K7 s. 1505]]</td><td>Catheter may stay in place; next dose 4 hours after removal [[K7 s. 1498]][[K7 s. 1505]]</td></tr>
<tr><td>Prophylactic LMWH (2 doses daily after surgery)</td><td>Catheter is not left in place; removed ≥4 hours before the first LMWH dose [[K7 s. 1498]][[K7 s. 1505]]</td><td>First dose is given after the catheter is removed and ≥4 hours have passed [[K7 s. 1498]][[K7 s. 1505]]</td></tr>
<tr><td>LMWH therapeutic</td><td>Wait 24 hours after the previous dose before any neuraxial technique [[K7 s. 1498]][[K7 s. 1505]]</td><td>Neuraxial anaesthesia is not recommended during an active therapeutic regimen [[K7 s. 1505]]</td></tr>
<tr><td>Warfarin</td><td>No block unless the INR is normal [[K7 s. 1505]]</td><td>Catheters are removed when INR ≤ 1.5 [[K7 s. 1505]]</td></tr>
</tbody></table></div>

<div class="note plain"><b>Atlas note.</b> The book generally does not recommend neuraxial block in those taking antiplatelet agents; the ASRA guidelines, however, do not regard aspirin and NSAIDs alone as a contraindication, and give drug-specific waiting times for P2Y12 inhibitors. For this reason, current intervals should be verified with ASRA Coags in every patient.</div>
</section>

<section class="wrap blk ders-sec" id="kl17a-femur"><h2>Proximal femur fracture: preoperative and intraoperative management</h2>
<p class="intro">Most patients with a proximal femur fracture are frail elderly people with multiple comorbidities; occult blood loss and preoperative hypoxia must always be assessed before surgery. [[K7 s. 1506–1507]]</p>
${kl17aSekil('femur', 'Proximal femur fracture site, occult blood loss and surgical options', 'Select the fracture site: in the anterior view of the proximal femur, the fracture line, the haematoma confined within the capsule or spreading outside, the typical implant and the order of occult blood loss change. [[K7 s. 1506–1509]]', 'The bone and capsule drawing is schematic; the bars show only the ranking (subtrochanteric, intertrochanteric > base of neck > transcervical, subcapital), K7 Figure 38–1 [[K7 s. 1507]].')}
<p>When you shift the fracture level in the figure from subcapital towards the subtrochanteric region, you can see the fracture line move outside the joint capsule boundary, the occult blood loss bar rise, and the fixation methods change. [[K7 s. 1506–1508]]</p>
<p>Commonly performed hip procedures in adults are hip fracture repair, total hip arthroplasty (THA) and closed reduction of hip dislocation. [[K7 s. 1506]] Most patients presenting with a femoral neck fracture are frail elderly adults; rarely, a young patient may have sustained major trauma to the femur or pelvis. [[K7 s. 1506]] Studies have reported mortality of up to 10% during the initial hospital stay and over 20% within 1 year; most have coexisting coronary artery disease, cerebrovascular disease, COPD or diabetes. [[K7 s. 1506]]</p>

<h3>Preoperative hypovolaemia and hypoxia</h3>
<p>Patients with a femur fracture are often hypovolaemic because of occult blood loss and inadequate oral intake. [[K7 s. 1506]] Because the joint capsule acts like a tourniquet and limits blood loss, intracapsular fractures (subcapital, transcervical) are associated with less occult blood loss than extracapsular fractures (base of the femoral neck, intertrochanteric, subtrochanteric); the order of bleeding is subtrochanteric, intertrochanteric &gt; base of the femoral neck &gt; transcervical, subcapital. [[K7 s. 1506–1507]] A normal or low-normal preoperative haematocrit can be misleading when haemoconcentration masks the occult loss. [[K7 s. 1506]]</p>
<p>Preoperative hypoxia is also common in these patients and may be due, at least in part, to fat embolism. [[K7 s. 1507]] Other important causes include bibasal atelectasis due to immobility, pulmonary congestion and pleural effusion due to congestive heart failure, consolidation due to infection, and pre-existing lung disease such as COPD. [[K7 s. 1507]]</p>

<h3>Intraoperative anaesthetic and surgical management</h3>
<p>The choice between regional anaesthesia (spinal or epidural) and general anaesthesia for hip fracture surgery has been extensively studied; while no marked difference has been found in long-term mortality and delirium, regional techniques offer advantages early on and in postoperative analgesia. [[K7 s. 1507–1508]]</p>

<div class="cols">
<div class="card"><h4>Evidence for regional vs general anaesthesia</h4><ul>
<li><b>Meta-analysis of 15 RCTs.</b> Regional anaesthesia showed a reduction in postoperative DVT and 1-month mortality; however, these advantages do not persist beyond 3 months. [[K7 s. 1507]]</li>
<li><b>New York State database (&gt;50 000 patients).</b> No difference in 30-day mortality was found by anaesthetic technique, but length of hospital stay was slightly shorter in those given regional anaesthesia. [[K7 s. 1507–1508]]</li>
<li><b>Large prospective multicentre study.</b> No difference was shown between spinal and general anaesthesia in 60-day mortality or the incidence of delirium. [[K7 s. 1508]]</li>
</ul></div>
<div class="card"><h4>Analgesia and surgical fixation options</h4><ul>
<li><b>Spinal baricity and catheter choice.</b> A regional technique, with concurrent general anaesthesia or alone, adds postoperative pain control; in spinal anaesthesia, hypobaric or isobaric local anaesthetics allow the patient to stay in the same position for both the block and the surgery. [[K7 s. 1508]] Intrathecal opioids such as morphine prolong analgesia but require close monitoring for delayed respiratory depression; a continuous peripheral nerve block such as a fascia iliaca catheter, on the other hand, provides selective, long-acting analgesia without the risk of delayed respiratory depression. [[K7 s. 1508]]</li>
<li><b>Choice of fixation.</b> The type of reduction and fixation depends on the fracture site, the degree of displacement, the patient’s preoperative functional status and the surgeon’s preference. [[K7 s. 1508]]</li>
<li><b>Undisplaced proximal femur fracture.</b> Fixation with percutaneous pinning or cannulated screws with the patient supine. [[K7 s. 1508]]</li>
<li><b>Intertrochanteric / extracapsular fracture.</b> For intertrochanteric fractures a compression hip screw and side plate are most often used; extracapsular fractures are treated with an extramedullary implant (sliding screw and plate) or an intramedullary nail. [[K7 s. 1508]]</li>
<li><b>Displaced intracapsular fracture.</b> Internal fixation, hemiarthroplasty or THA may be required. [[K7 s. 1508]] Hemiarthroplasty and THA are longer and more invasive than most other orthopaedic procedures; they are generally performed in the lateral decubitus position, cause more blood loss and, especially when cement is used, greater haemodynamic changes, so venous access allowing rapid transfusion is essential. [[K7 s. 1509]]</li>
</ul></div>
</div>
<div class="viz"><div class="viz-head"><h3>Proximal femur and joint capsule</h3></div><div data-viz="kl17a_femur_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl17a-p1"><h2>Part I · Multiple true–false</h2>
<p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl17a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl17a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl17a-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="kl17a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>An 84-year-old patient with a history of coronary artery disease and COPD presents to the emergency department after a fall with a displaced subcapital femoral neck fracture, and a cemented hemiarthroplasty is planned. [[K7 s. 1501]][[K7 s. 1506–1509]] How would you assess this patient preoperatively and plan intraoperative anaesthesia, given that the patient’s SpO₂ is 90% on room air and they receive daily prophylactic LMWH?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I recognise that the patient is in the frail elderly group, with in-hospital mortality of up to 10% and 1-year mortality above 20%; I assess coronary artery disease, COPD and possible occult hypovolaemia. [[K7 s. 1506]]</li>
<li>Although I know that, because a subcapital fracture is intracapsular, the tourniquet effect of the capsule relatively limits bleeding, I give fluid resuscitation, taking into account that inadequate oral intake and haemoconcentration can mask hypovolaemia even with a normal haematocrit. [[K7 s. 1506–1507]]</li>
<li>For the causes of preoperative hypoxia I look for early fat embolism, bibasal atelectasis due to immobility, pulmonary congestion due to heart failure, infection and underlying COPD. [[K7 s. 1507]]</li>
<li>If I plan a neuraxial block, I wait at least 12 hours after the last prophylactic LMWH dose; with once-daily postoperative LMWH I again apply the rule of at least 12 hours for catheter removal and a 4-hour delay for the next dose (verifying against current ASRA Coags recommendations). [[K7 s. 1498]][[K7 s. 1505]]</li>
<li>Bearing in mind that hemiarthroplasty is performed in the lateral decubitus position, takes longer and involves more bleeding, I secure large-bore intravenous access suitable for rapid transfusion; if I choose spinal, I may consider an isobaric/hypobaric local anaesthetic for ease of positioning, or a fascia iliaca catheter for analgesia without the risk of respiratory depression. [[K7 s. 1508–1509]]</li>
<li>When a cemented prosthesis is inserted in a patient over 80, against BCIS (hypoxia, hypotension, raised PVR, reduced CO, arrhythmia) I increase FiO₂ before cementing, maintain euvolaemia and blood pressure, and coordinate with the surgeon regarding a vent hole and high-pressure lavage. [[K7 s. 1497]][[K7 s. 1500–1501]]</li>
</ol>
<div class="note"><b>Draw / Explain.</b> Draw the proximal femur and the joint capsule boundary and place the subcapital, transcervical, base of femoral neck, intertrochanteric and subtrochanteric fractures; explain the tourniquet effect of the capsule and the order of occult bleeding. [[K7 s. 1506–1507]]</div>
<h3>Follow-up questions</h3><ul>
<li>In lower limb surgery with a pneumatic tourniquet, what would you suspect if MAP began to rise 1 hour after inflation? What metabolic and haemodynamic changes would you expect on deflation? [[K7 s. 1501–1502]]</li>
<li>If the patient develops dyspnoea, confusion and axillary petechiae on postoperative day 2, what is your diagnosis and your supportive treatment? [[K7 s. 1502–1503]]</li>
<li>When do you remove the epidural catheter in a patient who will start twice-daily prophylactic LMWH? [[K7 s. 1505]]</li>
<li>How does the choice between cemented and uncemented prostheses vary with the patient’s age and bone quality? [[K7 s. 1500–1501]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="kl17a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Polymethylmethacrylate cementing causes embolisation with &gt;500 mmHg intramedullary pressure, residual monomer vasodilatation and thromboplastin release; BCIS presents with hypoxia, hypotension, pulmonary hypertension, low cardiac output and arrhythmias. [[K7 s. 1500]]</li>
<li>FiO₂ is increased before cementing, euvolaemia is maintained, and a distal femoral vent hole and high-pressure lavage can be used; cemented prostheses are preferred in patients &gt;80 years and in those with osteoporosis. [[K7 s. 1500–1501]]</li>
<li>A pneumatic tourniquet is generally inflated ~100 mmHg above SBP; sympathetic hypertension develops at ~1 hour and ischaemia/rhabdomyolysis/neuropathy at &gt;2 hours, and after deflation hypotension and a rise in PaCO₂/ETCO₂/lactate/K⁺ are seen. [[K7 s. 1501–1502]]</li>
<li>Fat embolism syndrome appears within 72 hours of a fracture with the triad of dyspnoea, confusion and petechiae (10–20% mortality); early fracture stabilisation and cardiopulmonary support with O₂/CPAP are essential. [[K7 s. 1502–1503]]</li>
<li>In hip surgery, knee replacement and major lower limb trauma surgery, DVT without prophylaxis reaches 40–80%; mechanical/pharmacological prophylaxis and neuraxial anaesthesia reduce the risk, and ASRA timing intervals also apply to deep blocks. [[K7 s. 1504–1505]]</li>
<li>Extracapsular femur fractures cause more occult blood loss than intracapsular fractures; regional and general anaesthesia are similar in long-term mortality, and the fascia iliaca catheter provides analgesia without respiratory depression. [[K7 s. 1506–1508]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="17a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/16b">← Head and neck cancer, maxillofacial surgery and ear surgery</a><a href="#/dersler/klinik/17b">Next: Total hip and knee arthroplasty, upper limb and blood conservation (Jehovah’s Witness) →</a></nav></section>`
};
