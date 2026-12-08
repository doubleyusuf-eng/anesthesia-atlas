/* Etkileşimli bileşenlerin verisi. Metinlerdeki [[S.. s. ..]] işaretleri data/kaynaklar.js'e bağlanır.
   Bu atlas için yazılmış örnekler (MTF sorusu, şematik grafi, puan senaryoları) öyle etiketlenir. */
window.VERI = {};

/* Giriş: tıp diplomasından EDAIC'e yol */
VERI.yol = [
  { k: 'Medical degree', s: 'entry level', h: 'The only requirement for Part I',
    t: 'Any physician with a medical degree can sit Part I, whatever their nationality. At registration, a copy of the medical diploma in its original language is uploaded. If the diploma is not in one of the examination languages, a sworn English translation is also required; since Turkish is one of the examination languages, a Turkish diploma needs no translation. [[S7 s. 8]] [[S2]]' },
  { k: 'OLA / HOLA', s: 'April · optional', h: 'Mock exam',
    t: 'A computer-based assessment with the same structure and scoring as Part I, held every April. Candidates from Turkey choose HOLA, which is taken from home. The report compares performance by paper and subject area with national and overall averages of candidates in the same training year. [[S4]]' },
  { k: 'Part I', s: 'September · written', h: 'Two papers, 120 questions, 600 statements',
    t: 'It can be taken at any stage of training. To improve the chance of success, the Examination Committee recommends sitting it after the 3rd year of specialty training. A Part I pass remains valid indefinitely. [[S6 s. 3]] [[S7 s. 9]]' },
  { k: 'Part II', s: 'February–December · oral', h: 'Four oral exams in one day',
    t: 'Taken after passing Part I. Requirements: a certificate of specialist training in anaesthesiology granting unrestricted right to practise, or being in the final year of training in a member country of the WHO European Region (including Turkey) or in Brazil. The Committee recommends sitting it after the 5th year. An unsuccessful candidate may re-sit without a time limit; their Part I pass remains valid. [[S7 s. 8–9]] [[S6 s. 13]]' },
  { k: 'Specialist certificate', s: 'for final-year trainees', h: 'The diploma is issued on receipt of the specialist certificate',
    t: 'For a candidate who passes Part II in the final year of training, the diploma is issued once a copy of the specialist certificate granting unrestricted right to practise reaches ESAIC. The certificate must be sent as soon as it is obtained. [[S7 s. 8]]' },
  { k: 'EDAIC', s: 'DESAIC title', h: 'Digital diploma',
    t: 'Successful candidates are sent a digital diploma, verifiable by blockchain, by e-mail. Diplomates use the title DESAIC (Diplomate of the ESAIC) and can attend the diploma ceremony at the Euroanaesthesia congress at a reduced fee. [[S1]] [[S7 s. 6]]' },
];

/* Part II: dört SOE */
VERI.soe = [
  { id: 1, grup: 'basic', yari: 'Morning · basic science', bas: 'Physiology and anatomy',
    t: 'It begins with a physiology question given 10 minutes beforehand. Questions may cover any topic in physiology or pathophysiology. At least one question concerns anatomy relevant to the anaesthetist. [[S6 s. 7]]' },
  { id: 2, grup: 'basic', yari: 'Morning · basic science', bas: 'Pharmacology and clinical measurement',
    t: 'It begins with a pharmacology question given 10 minutes beforehand and covers applied pharmacology relevant to the anaesthetist. At least one question is on clinical measurement. [[S6 s. 7]]' },
  { id: 3, grup: 'clin', yari: 'Afternoon · clinical', bas: 'Anaesthesia and critical incident management',
    t: 'It begins with an anaesthesia scenario given 10 minutes beforehand. It then moves on to topics such as regional anaesthesia and anaesthesia subspecialties. At least one question is on the management of a patient-related critical incident. [[S6 s. 7]]' },
  { id: 4, grup: 'clin', yari: 'Afternoon · clinical', bas: 'Intensive care and emergency medicine',
    t: 'It begins with an intensive care scenario given 10 minutes beforehand. It is followed by an internal medicine topic that may relate to the scenario, emergency medicine, and general topics of interest to the anaesthetist or intensivist. This SOE includes interpretation of images relevant to anaesthesia and intensive care. [[S6 s. 7]] [[S7 s. 6]]' },
];

/* Part I soru biçimi: bu atlas için yazılmış örnek (resmi soru değildir) */
VERI.mtf = {
  kok: 'Which of the following shift the oxyhaemoglobin dissociation curve to the right?',
  kagit: 'Paper A · basic science (physiology)', kaynak: '[[K1 s. 32–33]]',
  onermeler: [
    { t: 'Increase in body temperature', d: true, n: 'True. A rise in temperature shifts the curve to the right: affinity falls and oxygen is released to the tissues more easily. [[K1 s. 32]]' },
    { t: 'Increase in 2,3-DPG level in the erythrocyte', d: true, n: 'True. 2,3-DPG binds to the β chains of deoxyhaemoglobin and stabilises this form, which reduces affinity: a rightward shift. [[K1 s. 32–33]]' },
    { t: 'Rise in arterial pH to 7.50', d: false, n: 'False. Alkalosis shifts the curve to the left and affinity increases. It is acidosis that shifts it to the right. [[K1 s. 32–33]]' },
    { t: 'Increase in PaCO₂', d: true, n: 'True. The Bohr effect: a rise in PCO₂ or a fall in pH shifts P50 to higher PO₂ values; the curve shifts to the right. [[K1 s. 32]]' },
    { t: 'Increase in the proportion of foetal haemoglobin', d: false, n: 'False. HbF shifts the curve to the left. 2,3-DPG binds only to β-globin chains and cannot bind to the γ chains of HbF; this increases the O₂ affinity of HbF. [[K1 s. 33]]' },
  ],
};

/* Beklenen bilgi alanları ve sınandıkları yer. 1 = rehberde açıkça; 2 = rehberde dolaylı. [[S6 s. 4–9]] */
VERI.alanlar = [
  { id: 'fizyoloji', ad: 'Physiology and biochemistry', grup: 'basic', yer: { A: 1, s1: 1 },
    ozet: 'Normal and pathological physiology and biochemistry: respiratory, cardiovascular and neurophysiology; renal and liver physiology, endocrinology; physiology of pregnancy, childhood and ageing; coagulation and acid–base regulation; physiological measurement (blood pressure, cardiac output, lung, renal and liver function, blood gas analysis, coagulation). [[S6 s. 4]]',
    p2: 'SOE 1 begins with a physiology question given 10 minutes beforehand. Examiners test cardiovascular and respiratory physiology in detail. Candidates should also understand how neurophysiology and renal and hepatic physiology apply to anaesthesia and intensive care. [[S6 s. 7]] [[S6 s. 9]]' },
  { id: 'anatomi', ad: 'Anatomy', grup: 'basic', yer: { A: 1, s1: 1 },
    ozet: 'Anatomy of the head, neck, thorax, spine and spinal canal; the peripheral nerve and vascular systems; surface markings of the related structures. [[S6 s. 4]]',
    p2: 'In SOE 1, at least one question is on anatomy relevant to the anaesthetist. Basic anatomy of the sites where needles, cannulae, and endotracheal and endobronchial tubes are placed is expected, as well as applied anatomy of the heart and lung. [[S6 s. 7]] [[S6 s. 9]]' },
  { id: 'farmakoloji', ad: 'Pharmacology', grup: 'basic', yer: { A: 1, s2: 1 },
    ozet: 'Basic principles of drug action; pharmacokinetics and pharmacodynamics; receptor–drug interaction; physicochemical properties and formulations of drugs; drug effects and toxicity; pharmacology of the drugs used in anaesthesia and internal medicine. [[S6 s. 4]]',
    p2: 'SOE 2 begins with a pharmacology question given 10 minutes beforehand. The principles of pharmacokinetics and pharmacodynamics are tested in detail. The pharmacology and toxicology of anaesthetic drugs and of drugs commonly used in intensive care should be well known. [[S6 s. 7]] [[S6 s. 9]]' },
  { id: 'fizik', ad: 'Physics and principles of measurement', grup: 'basic', yer: { A: 1, s2: 1 },
    ozet: 'The SI system of units; properties of liquids, gases and vapours; gas and fluid laws as applied to pressure gauges, pressure regulators, flowmeters, vaporisers and breathing systems; relevant electricity, optics, spectrophotometry and temperature measurement; operating principles of commonly used anaesthesia and monitoring devices; electrical, fire and explosion hazards in the operating theatre. [[S6 s. 4]]',
    p2: 'In SOE 2, at least one question is on clinical measurement. Topics include the operating principles, limitations, accuracy and sources of error of monitors; physics of gases and vapours; electrical safety; and the operating principles, safety features and causes of failure of anaesthesia machines and ventilators. [[S6 s. 7]] [[S6 s. 9]]' },
  { id: 'istatistik', ad: 'Statistics', grup: 'basic', yer: { A: 1, s2: 2 },
    ozet: 'Basic principles of data handling, probability theory, population distribution; application of parametric and non-parametric tests of significance. [[S6 s. 4]]',
    p2: 'The guide mentions under pharmacology that research protocols and statistical methods must be understood in order to judge the value of papers; it does not link statistics to a particular SOE. [[S6 s. 9]]' },
  { id: 'klinik', ad: 'Clinical anaesthesiology', grup: 'clin', yer: { B: 1, s3: 1 },
    ozet: 'Preoperative assessment and coexisting diseases; interpretation of images such as X-ray, ECG, ultrasound, PET and MRI, of pulmonary function tests, cardiac catheterisation data and biochemistry results; scoring systems such as ASA. General and regional anaesthesia techniques, agents, equipment, monitoring, infusions and complications; obstetric anaesthesia and analgesia; neonatal resuscitation; special requirements of groups such as paediatric, elderly, cardiothoracic and neurosurgical patients. Perioperative care, perioperative emergencies, postoperative analgesia; management of complications and incidents. [[S6 s. 5]]',
    p2: 'SOE 3 begins with an anaesthesia scenario, followed by topics such as regional anaesthesia and subspecialties; at least one question is on critical incident management. Candidates are tested on the principles and practice of paediatric anaesthesia, neuroanaesthesia, cardiac anaesthesia and obstetric anaesthesia, but extensive experience in these areas is not expected. [[S6 s. 7]] [[S6 s. 9]]' },
  { id: 'yogun', ad: 'Intensive care', grup: 'clin', yer: { B: 1, s4: 1 },
    ozet: 'In general intensive care: principles of diagnosis and management of surgical and medical patients, prognostic scores; circulatory and respiratory failure, artificial ventilation; infection, sepsis, antimicrobial agents; fluid–electrolyte balance, crystalloids and colloids, blood and blood products, parenteral and enteral nutrition; acid–base disorders, diabetic ketoacidosis, hyperosmolar syndrome and acute poisoning; renal failure including dialysis and continuous venovenous haemodiafiltration; acute neurosurgical and neurological conditions; multiple trauma, burns, multiple organ failure; principles of ethical decision-making. [[S6 s. 5]]',
    p2: 'SOE 4 begins with an intensive care scenario; it is followed by an internal medicine topic that may relate to the scenario, emergency medicine and questions of general interest. [[S6 s. 7]]' },
  { id: 'acil', ad: 'Resuscitation and emergency medicine', grup: 'clin', yer: { B: 1, s4: 1 },
    ozet: 'Cardiopulmonary resuscitation; basic and advanced life support techniques. Emergency medicine: pre-hospital care; initial management of medical and surgical emergencies, including trauma. [[S6 s. 5]]',
    p2: 'Resuscitation and life support algorithms for every age group, pre-hospital care, and intra-hospital and inter-hospital transport are expected. A haphazard approach to critical situations and failure to follow ALS protocols are common causes of failure: assessment should be based on ABCDE and, once CPR has started, on the 4Hs and 4Ts; the ERC guidelines should be followed where appropriate. [[S6 s. 10]]' },
  { id: 'agri', ad: 'Pain', grup: 'clin', yer: { B: 1 },
    ozet: 'Physiology of pain; methods that can be used in pain treatment; psychological management of the patient in pain and the concept of multidisciplinary care; pain and symptom control in the terminal phase. In Paper B, pain is placed under the heading "special anaesthesia". [[S6 s. 5]] [[S6 s. 6]]',
    p2: 'Part II questions may cover any aspect of pain medicine: pain physiology, the difference between acute and chronic pain, pharmacological treatment, other methods, psychological management, multidisciplinary care and the terminal phase. The guide does not link pain to a particular SOE. [[S6 s. 10]]' },
  { id: 'goruntu', ad: 'Image interpretation', grup: 'clin', yer: { B: 1, s4: 1 },
    ozet: 'Interpretation of medical images such as X-ray, ECG, ultrasound, PET and MRI in preoperative assessment falls within clinical anaesthesiology. [[S6 s. 5]]',
    p2: 'SOE 4 tests interpretation of images relevant to anaesthesia and intensive care. The clinical oral exams use X-rays, CT, MRI and ultrasound images. Be prepared to interpret any medical image systematically and explain your approach to the examiner. [[S6 s. 7]] [[S6 s. 11]] [[S7 s. 6]]' },
];

/* Part II puan senaryoları: her SOE için 5 konu × 2 sınavcı (bu atlas için örnek) */
(function () {
  const all = (v) => Array.from({ length: 10 }, () => v);
  const mix = (twos, ones) => Array.from({ length: 10 }, (_, i) => (i < twos ? 2 : i < twos + ones ? 1 : 0));
  VERI.puanSenaryo = [
    { id: 'ust', ad: 'All "pass"', p: [all(2), all(2), all(2), all(2)] },
    { id: 'esik', ad: 'Pass at the threshold', p: [mix(5, 5), mix(5, 5), mix(5, 5), mix(5, 5)] },
    { id: 'kotu', ad: 'One SOE went badly', p: [all(2), mix(0, 5), all(2), all(2)] },
    { id: 'dengesiz', ad: 'Strong performance in the morning, borderline in the afternoon', p: [all(2), all(2), all(1), all(1)] },
    { id: 'sinirda', ad: 'All "borderline"', p: [all(1), all(1), all(1), all(1)] },
  ];
})();

/* Hazırlık: klinik senaryo yapısı (rehberdeki örnek üzerinden) [[S6 s. 10]] */
VERI.senaryo = {
  vaka: 'A 67-year-old man, 100 kg, 1.67 m tall, is scheduled for elective repair of a 10 cm abdominal aortic aneurysm. He had a myocardial infarction six months ago and has had non-insulin-dependent diabetes for over 10 years. "Discuss the anaesthetic management of this case."',
  adimlar: [
    { k: 'Identify the problems', t: 'The primary problem is the aneurysm and its repair: what will the operation require? Secondary problems: the patient is obese (BMI ≈ 35.9 kg/m²), his cardiovascular problems have not yet been quantified, and he is diabetic.', ex: 'Anaesthetic management begins on the ward.' },
    { k: 'History, examination, investigations', t: 'A full medical history focused on these problems; appropriate examination and investigations to identify possible complications.', ex: 'Say what you want and why.' },
    { k: 'Choice of technique', t: 'The choice of anaesthetic technique and its rationale.', ex: 'Rely on the methods that are usual in your own institution and that you know well; do not stray into unfamiliar approaches that you think the examiner wants to hear.' },
    { k: 'Monitoring', t: 'Monitoring appropriate to the case.', ex: 'The examiner cannot assume that you check a monitor: you have to say so.' },
    { k: 'Management of complications', t: 'Prevention and management of the expected complications.', ex: 'The examiner may challenge your answer to see whether you are sure of your position; an evidence-based, reasoned opinion is accepted.' },
    { k: 'Postoperative analgesia', t: 'Pain control after surgery.', ex: 'This topic alone can take up most of the time; the examiner may cut the topic off abruptly and move on to another. This does not mean they are dissatisfied with the answer.' },
  ],
};

/* Hazırlık: akciğer grafisi okuma sistemi [[S6 s. 11]]; çizim şematik, gerçek grafi değildir */
VERI.grafi = [
  { k: 'Marker and projection', hl: ['hl-mark'], t: 'First check the side marker (R/L), projection (PA or AP) and patient position (e.g. supine). The diagram shows a supine AP radiograph taken in intensive care. The AP projection magnifies the cardiac silhouette.' },
  { k: 'Quality', hl: ['hl-rot', 'hl-pen', 'hl-insp'], t: 'Penetration, rotation and inspiration. Common criteria: there is no rotation if the medial ends of the clavicles are equidistant from the spinous process; penetration is adequate if the vertebrae can be seen behind the cardiac shadow; inspiration is adequate if about 6 anterior or 10 posterior ribs are visible above the diaphragm.' },
  { k: 'Zones', hl: ['hl-soft', 'hl-bone', 'hl-lung', 'hl-heart', 'hl-med', 'hl-dia', 'hl-abd'], seq: true, t: 'In order: extrathoracic soft tissues, bones, lungs, heart, mediastinum, diaphragm and the visible abdomen. Always following the same order prevents you from skipping an area.' },
  { k: 'Devices and artefacts', hl: ['hl-dev'], t: 'Name every item placed by the surgeon or anaesthetist one by one: endotracheal tube, central venous catheter, nasogastric tube, ECG electrodes. Find the tip of each.' },
  { k: 'Diagnostic suggestion', hl: ['hl-dx'], t: 'In this diagram the tip of the endotracheal tube is at the level of the carina: the tube has advanced too far and there is a risk of it entering the right main bronchus. (In an adult, the tip should usually lie a few centimetres above the carina when the head is in a neutral position.)' },
  { k: 'Clinical impact', hl: ['hl-dx'], t: 'Discuss the effect of the finding on management: the risk of one-lung ventilation, left lung atelectasis and hypoxaemia. Discuss withdrawing the tube, reassessing breath sounds on both sides and capnography, and repeating the radiograph if needed.' },
];

/* Hazırlık: çevrim içi Part II için donanım ve oda [[S10 s. 3–5]] [[S6 s. 11]] */
VERI.ekipman = [
  { t: 'A private room that no one will enter, with a closed door, quiet and well lit. The main light source (for example a window) should not be behind you or beside you.', r: '[[S10 s. 4]]' },
  { t: 'A laptop with a built-in camera (tablets and phones are not accepted). The camera must show your face and upper chest, as in an ID photograph.', r: '[[S10 s. 4]]' },
  { t: 'A wired internet connection or stable Wi-Fi. Test the connection weeks in advance; a stable speed of at least 10–20 Mbps is recommended for a smooth Zoom call.', r: '[[S10 s. 4]]' },
  { t: 'A good wired headset with a microphone. Bluetooth is not recommended; the computer\'s built-in speaker and microphone cannot be used.', r: '[[S10 s. 4]]' },
  { t: 'The latest version of Zoom installed on the exam computer, with the account created using the e-mail you use on myESAIC.', r: '[[S10 s. 4]]' },
  { t: 'On the desk only the computer, a mouse, a few blank white sheets of paper, a few standard black pens and a glass of water. Choose black pens with a thick enough line for drawing graphs.', r: '[[S10 s. 3]] [[S6 s. 11]]' },
  { t: 'Keep your phone switched on and set to silent or vibrate, out of reach (preferably in another room). Show it if the invigilator asks.', r: '[[S10 s. 3–4]]' },
  { t: 'When the invigilator asks, show the room on camera, share your screen and give them control of your computer using Zoom\'s "give control" feature.', r: '[[S10 s. 4–5]]' },
  { t: 'Show the invigilator your paper and pen before each session. Tear up and discard the questions and notes immediately after each session.', r: '[[S10 s. 3]] [[S10 s. 5]]' },
  { t: 'Join a mock-test session. The exam is mostly at the weekend; others may also use the bandwidth at home, and your hospital\'s connection may be better.', r: '[[S6 s. 11]]' },
];

/* Hazırlık listem (tarayıcıda saklanır) */
VERI.liste = [
  { g: 'Before applying', m: [
    { id: 'uygun', t: 'Before registering for Part I, check from ESAIC\'s country list that your specialist certificate is eligible for Part II. Checking eligibility is the candidate\'s responsibility.', r: '[[S11]] [[S2]]' },
    { id: 'hesap', t: 'Check that you can log in to your myESAIC account before registration opens; add exam@esaic.org and info@esaic.org to your trusted senders.', r: '[[S2]]' },
    { id: 'dil', t: 'Choose the exam language and centre correctly from the start: changing either requires cancellation (a €50 processing fee applies). No changes are possible after registration closes.', r: '[[S2]] [[S3]]' },
    { id: 'erken', t: 'Register early: places at centres and in Part II languages are limited, and there is no waiting list for a full centre.', r: '[[S2]] [[S3]]' },
    { id: 'kural', t: 'Read and accept the candidate rules (Part I rules, Part II candidate agreement, cancellation policy).', r: '[[S2]] [[S10]]' },
    { id: 'vize', t: 'If you will sit the exam abroad, apply for the visa at the same time as registering; the fee is not refunded if the visa is refused.', r: '[[S2]] [[S3]]' },
  ] },
  { g: 'Part I preparation', m: [
    { id: 'plan', t: 'Turn the list of expected knowledge into a study plan: Paper A basic sciences, Paper B clinical topics.', r: '[[S6 s. 4–6]]' },
    { id: 'hola', t: 'Sit the HOLA in April and identify your weak areas from the subject-area report.', r: '[[S4]]' },
    { id: 'strateji', t: 'Choose an MTF strategy and practise it under timed conditions in a mock exam.', r: '[[S6 s. 6]]' },
    { id: 'aktar', t: 'In the paper exam, plan to set aside about 30 minutes to transfer the answers to the optical answer sheet.', r: '[[S6 s. 6]]' },
    { id: 'ornek', t: 'Use ESAIC\'s sample questions (also available in Turkish) and the EDAIC Trainer app.', r: '[[S5]] [[S13]]' },
  ] },
  { g: 'Part II preparation', m: [
    { id: 'sunum', t: 'Practise presenting and discussing cases with your trainers and colleagues. This is even more important if you are not sitting the exam in your mother tongue.', r: '[[S6 s. 10]] [[S6 s. 13]]' },
    { id: 'yapi', t: 'Practise using the same structure every time you present a clinical scenario: problems, assessment, technique, monitoring, complications, postoperative analgesia.', r: '[[S6 s. 10]]' },
    { id: 'goruntu', t: 'Practise reading images (e.g. a chest X-ray) systematically and explaining your system aloud.', r: '[[S6 s. 11]]' },
    { id: 'cizim', t: 'Practise drawing commonly used graphs and diagrams with their values (e.g. oxyhaemoglobin dissociation curves, pharmacokinetic and pharmacodynamic curves).', r: '[[S6 s. 11]]' },
    { id: 'als', t: 'Keep your knowledge of resuscitation algorithms for all age groups and of the ERC guidelines up to date. Use the ABCDE approach in critical situations.', r: '[[S6 s. 10]]' },
    { id: 'vivac', t: 'Consider the VIVAC course and the Part II mock exam workshop to get used to the exam format.', r: '[[S5]]' },
  ] },
  { g: 'Exam day', m: [
    { id: 'kimlik', t: 'Bring the invitation letter and a valid ID (preferably a passport); a candidate whose identity cannot be verified is not admitted to the exam.', r: '[[S6 s. 11]] [[S8]]' },
    { id: 'p1saat', t: 'In Part I, be ready 30 minutes before each paper; a latecomer is not admitted to that paper and fails Part I.', r: '[[S8]]' },
    { id: 'p2saat', t: 'In Part II, be in your place at least 15 minutes (30 minutes online) before each SOE.', r: '[[S6 s. 12]] [[S10 s. 2–3]]' },
    { id: 'cihaz', t: 'Do not take any device, including a watch, into the preparation room or the exam hall; even if switched off or in aeroplane mode, it is grounds for disqualification.', r: '[[S10 s. 2]]' },
    { id: 'anonim', t: 'Introduce yourself only with your candidate number; do not give your name or hospital.', r: '[[S10 s. 2]]' },
  ] },
];

/* Yıllık takvim (2026–2027 döngüsü, 21 Kasım 2026'da ESAIC sayfalarında yazan tarihler) */
VERI.takvim = [
  { ay: 0, c: 'ola kayit', k: 'HOLA registration opens', t: 'Individual registration opens on 6 January 2027 at 13:30 CET and closes on 10 March 2027. [[S4]]' },
  { ay: 1, c: 'ola kayit', k: 'HOLA group registration ends', t: 'Bulk (group) registration by training coordinators closes on 5 February 2027 at 13:30 CET. [[S4]]' },
  { ay: 1, c: 'p2', k: 'Part II begins', t: 'Part II is held at different centres from February to December. The first session of 2027 is on 19–21 February, online (French/English). [[S3]]' },
  { ay: 2, c: 'ola kayit', k: 'HOLA registration ends', t: 'Individual registration closes on 10 March 2027. [[S4]]' },
  { ay: 2, c: 'p2', k: 'Part II Ankara', t: '19–21 March 2027. The candidate is present at the centre; the examiners connect via Zoom. [[S3]]' },
  { ay: 3, c: 'ola', k: 'OLA · HOLA', t: 'OLA on 16 April 2027 (only for Moldova, Slovenia and French-speaking Belgium); HOLA from home between 22 April and 4 May 2027. [[S4]]' },
  { ay: 5, c: 'p1 kayit', k: 'Part I registration ends', t: 'In 2026, registration closed on 11 June at 23:59. The 2027 registration period has not yet been announced. [[S2]]' },
  { ay: 6, c: 'p2', k: 'Part II Izmir', t: '2–4 July 2027. The candidate is present at the centre; the examiners connect via Zoom. [[S3]]' },
  { ay: 8, c: 'p1', k: 'Part I', t: 'Saturday 11 September 2027. In Europe Paper A is in the morning and Paper B in the afternoon. [[S2]] [[S6 s. 6]]' },
  { ay: 9, c: 'p2', k: 'Part II Istanbul', t: '9–10 October 2027. [[S3]]' },
  { ay: 10, c: 'p2 kayit', k: 'Part II registration opens', t: 'Registration for the 2027 exams opened on 17 November 2026. On 2 December the remaining places open to everyone; on 15 December a limited number of extra places open for English, Portuguese and Turkish. [[S3]]' },
  { ay: 11, c: 'p2 kayit', k: 'Part II registration ends', t: '21 December 2026, 23:59 CET. No registration is possible after this date. [[S3]]' },
];
