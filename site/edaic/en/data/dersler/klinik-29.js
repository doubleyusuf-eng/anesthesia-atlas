VERI.sorular = VERI.sorular || {};
VERI.sorular['kl29-1'] = {
  no: 1, kok: 'What conclusions can be drawn from safety studies?', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 2550–2552]]',
  onermeler: [
    { t: 'The National Halothane Study settled the halothane hepatitis debate.', d: false, n: 'The comparison showed halothane to be safe relative to the alternatives of the time, but the specific question of hepatitis remained open. [[K7 s. 2550]]' },
    { t: 'A spinal meningioma was found in the patient who developed severe, lasting neurological sequelae in the spinal anaesthesia series.', d: true, n: 'This patient’s meningioma had not been recognised before the spinal anaesthetic. [[K7 s. 2550]]' },
    { t: 'Basic monitoring standards included detection of carbon dioxide in exhaled gas.', d: true, n: 'The ASA standards included looking for carbon dioxide in the exhaled gas during general anaesthesia. [[K7 s. 2550]]' },
    { t: 'In Deming’s approach, the main way to reduce error is to supervise the worker more closely.', d: false, n: 'Deming’s approach aims to change the processes that predispose to error. [[K7 s. 2552]]' },
    { t: 'When a system fails, a root cause analysis is expected to arrive at a single explanation.', d: false, n: 'Several factors often contribute to a failure. [[K7 s. 2552]]' },
  ],
};
VERI.sorular['kl29-2'] = {
  no: 2, kok: 'Pre-procedure verification and team communication', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 2552–2557]]',
  onermeler: [
    { t: 'The universal protocol also confirms that the images needed for the procedure are available.', d: true, n: 'Before the procedure, the team checks that the required equipment and images are available. [[K7 s. 2552]]' },
    { t: 'In the book’s central line bundle, povidone-iodine is preferred for skin preparation.', d: false, n: 'In the bundle reported in the studies, the insertion site was prepared with chlorhexidine. [[K7 s. 2552]]' },
    { t: 'In the book’s example, the team pauses again when the patient is repositioned for the second block.', d: true, n: 'The Virginia Commonwealth University form has space to record the additional pause. [[K7 s. 2554–2555]]' },
    { t: 'The non-physician team member who records the checklist may ask the team to follow it.', d: true, n: 'The person recording the checks also has the authority to ensure the team follows the checklist. [[K7 s. 2557]]' },
    { t: 'A complete description of the planned operation helps the team choose the appropriate regional anaesthetic technique.', d: true, n: 'The surgical booking guides both the nurse’s choice of instruments and the plan for regional anaesthesia. [[K7 s. 2557]]' },
  ],
};
VERI.sorular['kl29-3'] = {
  no: 3, kok: 'Quality measurement and continuous improvement', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 2558–2559]]',
  onermeler: [
    { t: 'The patient’s temperature in the recovery unit after colorectal surgery is a consensus measure that directly determines the quality of anaesthesia.', d: false, n: 'The book lists this temperature among the surrogate indicators that are monitored. [[K7 s. 2558]]' },
    { t: 'Electronic anaesthesia records make it easier to pool the data needed for valid statistics.', d: true, n: 'Collecting a sufficient amount of data depends on the widespread use of electronic records and anaesthesia information management systems. [[K7 s. 2558]]' },
    { t: 'In a PDSA project, the team decides during planning how to measure progress towards the goal.', d: true, n: 'The method for assessing success is defined together with the goal. [[K7 s. 2559]]' },
    { t: 'In PDSA, the step of implementing the change is followed by reviewing the results.', d: true, n: 'The team reviews the results of implementation and decides on the next adjustment on the basis of these findings. [[K7 s. 2559]]' },
    { t: 'The book describes Six Sigma training as a prerequisite for starting PDSA.', d: false, n: 'Six Sigma requires more specialised training, whereas PDSA can be applied without special training. [[K7 s. 2559]]' },
  ],
};

// Her seçimin kaynaklı açıklaması hem şekilde hem de açılır okuma listesinde kullanılabilir.
const KL29_SEKIL = {
  kanit: [
    ['Spinal anaesthesia', 'The development of paraplegia in two patients after spinal anaesthesia in the United Kingdom almost ended use of the technique. [[K7 s. 2550]] Before North America could follow suit, Dripps and Vandam examined how often severe neurological sequelae occurred in a large group of patients given spinal anaesthesia. [[K7 s. 2550]]'],
    ['Halothane', 'When halothane entered clinical use in 1954, the question arose whether it increased the risk of liver damage. [[K7 s. 2550]] The National Halothane Study, before the term outcomes research became common, compared the outcomes of patients given halothane with those of patients given the other agents available at the time. [[K7 s. 2550]]'],
    ['Basic monitoring', 'The adoption of monitoring standards that included looking for carbon dioxide in exhaled gas during general anaesthesia was associated with fewer patients suffering brain damage or dying as a result of ventilation-related mishaps. [[K7 s. 2550]]'],
  ],
  sistem: [
    ['The worker', 'When an error is seen, the first reaction may be to retrain the worker, demand better performance from them, or increase managerial supervision. [[K7 s. 2552]] This view explains the error as the individual’s failure. [[K7 s. 2552]]'],
    ['The process', 'A systems approach examines how different aspects of the way work is done combine to allow an error to occur. [[K7 s. 2552]] Changing the process to reduce unwanted variation in practice makes random errors less likely. [[K7 s. 2549]]'],
  ],
  protokol: [
    ['Invasive procedure', 'Before the procedure, team members jointly confirm the patient’s identity, the planned procedure, the site and the identity of the doctor performing it. [[K7 s. 2552]] It checks that informed consent has been obtained and that the necessary equipment and images are available. [[K7 s. 2552]]'],
    ['Second block', 'At the Virginia Commonwealth University Health System, a verification pause is performed before every regional anaesthetic procedure. [[K7 s. 2554]] When the patient’s position changes for the second block, the team stops again and records this verification separately. [[K7 s. 2554–2555]]'],
    ['Central line', 'When use of a checklist is mandatory before every central venous catheter insertion, the likelihood that individual practices in the infection prevention bundle will be skipped is reduced. [[K7 s. 2552–2553]]'],
  ],
  iletisim: [
    ['Protamine', 'In cardiac surgery, after extracorporeal perfusion is terminated, the anaesthetist announces that the protamine infusion has started so that the surgeon and the perfusionist clearly hear it. [[K7 s. 2557]] This warning helps prevent the surgeon from using the pump sucker for blood in the surgical field and the perfusionist from restarting extracorporeal perfusion without additional heparin. [[K7 s. 2557]]'],
    ['Surgical booking', 'When the surgeon gives accurate and complete details of the planned operation, theatre nurses can prepare the appropriate instruments. [[K7 s. 2557]] An accurate booking also helps the team choose a regional anaesthetic technique suited to the operation. [[K7 s. 2557]]'],
    ['Safety concern', 'In a well-functioning team, differences in seniority do not prevent a safety concern from being voiced. [[K7 s. 2557]] To prevent harm to the patient, every team member has the authority to stop the process and sees doing so, when necessary, as their own responsibility. [[K7 s. 2557]]'],
  ],
  olcum: [
    ['Surgical outcome', 'A very low rate of surgical site infection is among the accepted indicators of the quality of surgical care. [[K7 s. 2558]] A very low frequency of perioperative death is also an outcome measure used for the same purpose. [[K7 s. 2558]]'],
    ['Antibiotic', 'Which antibiotic was chosen before surgery and when it was given can be tracked from the records. [[K7 s. 2558]] Organisations have used these two pieces of information as surrogate indicators in assessing the quality of anaesthesia care. [[K7 s. 2558]]'],
    ['Temperature', 'The patient’s body temperature in the post-anaesthesia care unit after colorectal surgery is also one of the surrogate indicators that are monitored. [[K7 s. 2558]]'],
  ],
  bildirim: [
    ['2006', 'The Centers for Medicare and Medicaid Services started a pay-for-performance programme. [[K7 s. 2558]] At this stage, the bonus depended on the healthcare provider reporting quality measures. [[K7 s. 2558]]'],
    ['2013', 'According to the book, all anaesthetists, pain physicians and certified registered nurse anaesthetists became obliged to report Medicare quality measures. [[K7 s. 2558]]'],
    ['2015', 'The book states that from this date no bonus was paid to those who reported quality measures. [[K7 s. 2558]] In the period described, the penalty applied to those who did not report was 0.5%. [[K7 s. 2558]]'],
  ],
  pdsa: [
    ['Plan', 'Define at the outset what you want to achieve with the change and how you will measure the team’s progress towards that goal. [[K7 s. 2559]] Whatever the name of the method, proper planning is needed for success. [[K7 s. 2559]]'],
    ['Do', 'If the group keeps planning and puts off implementation, it cannot make progress. [[K7 s. 2559]] Implement the planned change in the care process. [[K7 s. 2559]]'],
    ['Study', 'After making the change, review the results obtained. [[K7 s. 2559]] Having defined at the start how you will measure achievement of the goal makes it possible to evaluate these results. [[K7 s. 2559]]'],
    ['Act', 'Use the results to decide how to improve the current improvement plan. [[K7 s. 2559]] The updated plan is the start of the next cycle. [[K7 s. 2559]]'],
    ['If the cycle stops', 'Continuous improvement requires further cycles even after results are achieved, because performance declines over time if the cycles stop. [[K7 s. 2559]]'],
  ],
};

function kl29Sekil(id, baslik) {
  const secimler = KL29_SEKIL[id];
  return `<figure class="viz kl29-sekil"><h3>${baslik}</h3><div data-viz="kl29_${id}"></div><p class="viz-cap">${secimler[0][1]}</p>
  <details><summary>Read all descriptions</summary><dl>${secimler.map(([ad, metin]) => `<dt>${ad}</dt><dd>${metin}</dd>`).join('')}</dl></details></figure>`;
}

SAYFALAR['dersler/klinik/29'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 29', baslik: 'Patient safety, quality and performance improvement',
  lede: 'Why does the team stop again when the patient’s position changes for the second nerve block? How do you measure whether a safety practice works?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${Object.entries({kanit:'Safety evidence',sistem:'System errors',protokol:'Checklists',iletisim:'Team communication',olcum:'Quality measures',pdsa:'PDSA',p1:'Part I',p2:'Part II',ozet:'Summary'}).map(([id,ad]) => `<button type="button" data-scroll="kl29-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl29-kanit"><h2>How is a safety concern investigated?</h2>
<p class="intro">Some of the first studies assessing the safety of care examined how anaesthesia was administered and what subsequently happened to the patient. [[K7 s. 2550]]</p>
${kl29Sekil('kanit','What conclusion follows from the observation?')}
<div class="card"><h3>Case card · Neurological sequelae after spinal anaesthesia</h3>
<p>Of the 10,098 patients followed by Dripps and Vandam, only one developed severe, long-lasting neurological sequelae. [[K7 s. 2550]] A previously unrecognised spinal meningioma was found in this patient. [[K7 s. 2550]] The results of the series helped prevent the abandonment of spinal anaesthesia in North America. [[K7 s. 2550]]</p></div>
<p>In the National Halothane Study, halothane was found to be fairly safe compared with the alternatives of the period. [[K7 s. 2550]] However, the results of the study were not enough to resolve the question of whether a halothane-specific hepatitis really exists. [[K7 s. 2550]]</p>
<p>In the 1980s, anaesthesia was recognised as the first specialty to adopt mandatory clinical safety guidelines. [[K7 s. 2549–2550]] The decision by the American Society of Anesthesiologists (ASA) to set standards for how doctors should practise was initially controversial. [[K7 s. 2550]] After the standards were accepted, the cost of professional liability insurance for anaesthetists in the USA also fell. [[K7 s. 2550]]</p>
<p><a href="#/dersler/fizik/11a">Measurement principle of capnography →</a></p>
<h3>From a single study to continuous safety work</h3>
<ul><li><b>ASA and APSF.</b> ASA president Ellison Pierce established the Committee on Patient Safety and Risk Management in 1984. [[K7 s. 2550]] The Anesthesia Patient Safety Foundation (APSF), also founded by him, celebrated its 35th anniversary in 2021. [[K7 s. 2550]] The foundation works to improve the safety of anaesthesia and perioperative care for both patients and staff. [[K7 s. 2550]]</li>
<li><b>Continuity in the clinic.</b> The ASA guides clinicians with guidelines, opinion statements, recommendations and practice parameters. [[K7 s. 2550]] According to Pierce, safety is a continuing need, sustained through research, education and daily practice in the workplace. [[K7 s. 2550–2551]]</li>
<li><b>Across specialties.</b> The Institute of Medicine (IOM) of the US National Academy of Sciences, in its 1999 report <i>To Err Is Human</i>, brought safety data together and showed where care could be improved. [[K7 s. 2551]] The subsequent report <i>Crossing the Quality Chasm</i> examined how unnecessary variation in practice reduces quality and safety. [[K7 s. 2551]]</li>
<li><b>Care models.</b> The Institute for Healthcare Improvement (IHI) strengthens the will for change, identifies and tests new care models with patients and healthcare workers, and supports the spread of effective innovations and good practices. [[K7 s. 2551]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl29-sistem"><h2>If an error keeps recurring, what should be changed?</h2>
<p class="intro">Quality and safety are closely linked to doing the same task consistently and to reducing unnecessary variability in the process. [[K7 s. 2549]]</p>
${kl29Sekil('sistem','Two views of the same error')}
<p>Walter Shewhart and his colleague W. Edwards Deming popularised the use of statistics and control charts to improve process reliability in industry. [[K7 s. 2551]] The origins of quality and safety work in medicine rest on this approach. [[K7 s. 2551]]</p>
<ul><li><b>In manufacturing.</b> When the error rate in a process falls, the number of defective products and the need to inspect products one by one decrease. [[K7 s. 2551]] Customer satisfaction with both the product and the manufacturer increases. [[K7 s. 2551]]</li>
<li><b>In the clinic.</b> Giving prophylactic antibiotics at the right time and in the right way, and performing surgery or a regional block on the correct side and at the correct site, are examples of the same principle. [[K7 s. 2551–2552]] Reducing errors in these processes reduces preventable patient harm, eliminates the extra cost caused by the error and improves the quality of care. [[K7 s. 2552]]</li></ul>
<p>Although the name root cause analysis suggests a single cause, several factors usually act together when a system fails. [[K7 s. 2552]] According to the view expressed by Arthur Jones and popularised by Paul Batalden, accidents too are among the results produced by an organisation’s existing way of working. [[K7 s. 2552]]</p></section>

<section class="wrap blk ders-sec" id="kl29-protokol"><h2>What does the team verify before starting the procedure?</h2>
<p class="intro">The universal protocol is a system change that builds the critical verifications before an invasive procedure into the usual flow of work. [[K7 s. 2552]]</p>
${kl29Sekil('protokol','Choose the procedure and see the required verification')}
<figure class="viz kl29-sekil"><h3>Time-out before regional anaesthesia</h3><div data-viz="kl29_duraklama_resim"></div><p class="viz-cap">Correct patient, marked site, untouched tray and checklist. [[K7 s. 2552]][[K7 s. 2554–2557]]</p></figure>
<p>If prophylactic antibiotics are needed, the team also verifies that the right drug has been given at the right time. [[K7 s. 2552]] The standard checklist, which Atul Gawande introduced to a wide readership, is a cognitive aid. [[K7 s. 2552]] The list determines which topics the team will voice during the pre-procedure pause. [[K7 s. 2552]]</p>
<p>The need to reposition the patient for a second block arises most often in lower limb surgery. [[K7 s. 2555]] The institution in the book records both pauses on the same form and, for ease of use, prints the list on the back of the anaesthesia consent form. [[K7 s. 2554–2555]]</p>
<h3>Infection prevention bundle for central venous catheters</h3>
<ul><li><b>Hands.</b> The person inserting the catheter adequately cleans and disinfects their hands. [[K7 s. 2552]]</li>
<li><b>Barriers.</b> The operator wears a surgical cap and mask, a sterile gown and sterile gloves. [[K7 s. 2552]]</li>
<li><b>Skin preparation.</b> The agent used in the studies for antisepsis of the insertion site is chlorhexidine rather than povidone-iodine. [[K7 s. 2552]]</li>
<li><b>Drape.</b> Sterile drapes wide enough to protect the sterile field throughout the procedure are used. [[K7 s. 2552]]</li></ul>
<figure class="viz kl29-sekil"><h3>Central venous catheter infection prevention bundle</h3><div data-viz="kl29_kateter_resim"></div><p class="viz-cap">Hand hygiene, full sterile barrier and chlorhexidine preparation. [[K7 s. 2552–2553]]</p></figure>
<p>Studies have shown that these practices can reduce the incidence of catheter-related bloodstream infections. [[K7 s. 2552]] In the Virginia Commonwealth University example, the mandatory form is used when a catheter is inserted in patients who are not receiving anaesthesia or surgery at that time. [[K7 s. 2556]] The anaesthesia information management system includes a similar electronic document for central lines. [[K7 s. 2556–2557]]</p></section>

<section class="wrap blk ders-sec" id="kl29-iletisim"><h2>What information should reach whom?</h2>
<p class="intro">Correct use of a checklist prompts the physician to talk with the team and reminds every member that they have a stake in patient safety and surgical outcome. [[K7 s. 2557]]</p>
${kl29Sekil('iletisim','Choose a team situation')}
<figure class="viz kl29-sekil"><h3>Protamine and the pump sucker during cardiopulmonary bypass</h3><div data-viz="kl29_cpb_resim"></div><p class="viz-cap">Stopping the pump sucker before the protamine infusion depends on team communication. [[K7 s. 2557]]</p></figure>
<p>The authors chose both the protamine and the surgical booking examples because they know patients who were harmed when this information was not passed on. [[K7 s. 2557]]</p>
<p>Good communication prevents errors in the team, improves quality and increases satisfaction with the work environment. [[K7 s. 2557]] The person who records the checklist results is usually someone other than a doctor, and the role includes the authority to ensure that the list is followed. [[K7 s. 2557]]</p>
<p>In poorly functioning teams that defer excessively to authority, staff may feel their opinions are not valued and may be reluctant to voice a safety concern for fear of a negative response. [[K7 s. 2557]] In the practice at Toyota, any worker who suspects a problem can stop the production line. [[K7 s. 2557]]</p></section>

<section class="wrap blk ders-sec" id="kl29-olcum"><h2>What question does the measured value answer?</h2>
<p class="intro">There are accepted outcome indicators for surgical care, but at the time the book was published there was no consensus on which measurements best show the quality of anaesthesia care. [[K7 s. 2558]]</p>
${kl29Sekil('olcum','Distinguish the outcome measure from the surrogate indicator')}
<h3>Quality reporting in the USA · The period described in the book</h3>
<p>The Physician Quality Reporting System (PQRS) encouraged eligible healthcare providers and practice groups to report data on quality of care to the US Medicare programme. [[K7 s. 2558]]</p>
${kl29Sekil('bildirim','Choose the year: bonus, reporting obligation and penalty')}
<div class="note plain"><b>Atlas note.</b> The book gives the penalty for non-reporting as 0.5%; the penalty applied by CMS was 1.5% in 2015 and 2% from 2016. In 2017 PQRS was replaced by the MIPS (Merit-based Incentive Payment System) programme.</div>
<h3>What are one physician’s results compared with?</h3>
<p>In 2009 the ASA tasked the Anesthesia Quality Institute (AQI) with developing and collecting valid indicators of anaesthesia care that can be used in improvement programmes. [[K7 s. 2558]] The institute, supported and funded by the ASA, enables physicians and practice groups to compare their performance with a national database containing tens of millions of anaesthetics. [[K7 s. 2551]]</p>
<p>Bringing together the large volume of data needed for a statistically valid evaluation depends on the widespread use of electronic medical records and anaesthesia information management systems (AIMS). [[K7 s. 2558]] The expectation is that the pooled indicators will clarify the relationship between the quality of anaesthesia and the clinical outcomes that matter to patients. [[K7 s. 2558]]</p></section>

<section class="wrap blk ders-sec" id="kl29-pdsa"><h2>How is an improvement cycle carried out?</h2>
<p class="intro">The authors recommend that every centre use a standard method to plan and conduct quality improvement projects. [[K7 s. 2559]]</p>
${kl29Sekil('pdsa','Plan → Do → Study → Act')}
<p>In every department and medical centre there are many opportunities to improve the quality of care, and anaesthesia staff need to take part in many of them. [[K7 s. 2558]] The US Accreditation Council for Graduate Medical Education requires residents to participate in quality improvement work. [[K7 s. 2558]]</p>
<div class="card"><h3>Apply the cycle to the central line example</h3>
<p><b>What is your goal?</b> If you aim to reduce catheter-related bloodstream infections, the patient outcome to follow is the incidence of these infections. [[K7 s. 2552–2553]] <b>What can you change?</b> Having the team review the practices in the bundle with a checklist before each catheter insertion reduces the likelihood that items will be skipped. [[K7 s. 2552–2553]]</p>
<p><b>What do you do next?</b> After implementing the change, review the results and decide how to adjust the process in the next cycle. [[K7 s. 2559]]</p></div>
<p>The book notes that few anaesthetists are familiar with the method, while the IHI offers various tools for teaching performance improvement. [[K7 s. 2558–2559]] Six Sigma, preferred by some centres, is a reasonable method but requires more specialised training. [[K7 s. 2559]]</p>
<p>The authors prefer the PDSA cycle, developed by Shewhart and adapted by Deming and the IHI, because of its simplicity and because it can be applied without special training. [[K7 s. 2559]] Continuous improvement requires further cycles even after results are achieved, because performance declines over time if the cycles stop. [[K7 s. 2559]]</p></section>

<section class="wrap blk ders-sec" id="kl29-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl29-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl29-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl29-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl29-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>The patient’s position was changed for a second regional block in lower limb surgery. [[K7 s. 2555]] What would you check with the team before starting the block? How would you respond if a team member raised a safety concern?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Once the patient is in the new position, I pause again before the second block and record the verification separately. [[K7 s. 2554–2555]]</li>
<li>Together with the team, I confirm the patient’s identity, the procedure, the side and site, who will perform the block and whether informed consent has been obtained. [[K7 s. 2552]] I check that the necessary equipment and images are available and, if required, that the appropriate antibiotic has been given on time. [[K7 s. 2552]]</li>
<li>I support the authority of the member who voices a concern to stop the procedure. [[K7 s. 2557]] If any part of the check breaks down, I examine the process factors that contributed. [[K7 s. 2552]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw a PDSA cycle to improve a time-out practice: define the goal and the measure, implement the change, review the result, adjust the next plan. [[K7 s. 2559]]</div>
<div class="note plain"><b>Further questions.</b> Which barriers are included in the central line checklist? [[K7 s. 2552]] Which two errors does announcing that protamine has been started help prevent? [[K7 s. 2557]] What kind of indicator is temperature in the recovery unit? [[K7 s. 2558]]</div></section>
<section class="wrap blk ders-sec" id="kl29-ozet"><h2>Summary</h2><ul class="ozet">
<li>To prevent errors from recurring, investigate at which stages the process allows variability. [[K7 s. 2549–2552]]</li>
<li>Conduct the pre-procedure pause with the team and ensure that every member with a safety concern can stop the procedure. [[K7 s. 2552–2557]]</li>
<li>Define the improvement goal and the measure of success at the outset, then carry the results of implementation into the next PDSA cycle. [[K7 s. 2559]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="29"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/28c">← Respiratory and circulatory complications in the PACU and differential diagnosis</a><a href="#/dersler/klinik">Contents →</a></nav></section>`,
};
