/* Kitap rehberi (K4: How to Pass the EDAIC, OUP 2023). Metinler bu atlas için kendi cümlelerimizle yazılır;
   kitabın metni, soruları ve model yanıtları aktarılmaz. Sayfa numaraları kitabın PDF sürümünün fiziksel sayfalarıdır.
   Deneme soruları (VERI.sorular['htp-…']) bu atlas için yazılmıştır; kitaptaki hiçbir sorunun kökü ya da önermesi kullanılmaz. */
VERI.sorular = VERI.sorular || {};
VERI.rehber = {
  bolumler: [
    { no: 1, ad: 'Introduction', kisim: 1, kagit: 'Introduction', s: 23, son: 25, rota: 'sinav/genel',
      ozet: 'Introduces the training need from which the diploma arose and the tools candidates can use while preparing for the written exam. [[K4 s. 23–25]]',
      odak: ['A common training goal in Europe [[K4 s. 23–24]]', 'Aims of the diploma [[K4 s. 25]]', 'Online assessment (OLA) [[K4 s. 25]]'] },
    { no: 2, ad: 'Structure of the EDAIC exam (Parts I and II)', kisim: 1, kagit: 'Introduction', s: 26, son: 30, rota: 'sinav/part1',
      ozet: 'Outlines the topics covered in the written papers, then explains how the oral exam is conducted and assessed. [[K4 s. 26–30]]',
      odak: ['Scope of the basic sciences [[K4 s. 26–27]]', 'Distribution of clinical topics [[K4 s. 27–28]]', 'Scoring in the oral exam [[K4 s. 30]]'] },
    { no: 3, ad: 'How do you answer multiple-choice questions (MCQs)?', kisim: 1, kagit: 'Part I', s: 31, son: 40, rota: 'hazirlik/part1',
      ozet: 'Compares different test formats. Using examples, it covers how to read an MTF stem and how to complete the answers in several passes. [[K4 s. 31–40]]',
      odak: ['Independent statements [[K4 s. 32]]', 'Assumptions in the question [[K4 s. 34]]', 'Second reading [[K4 s. 37–38]]'] },
    { no: 4, ad: 'How do you pass Part II?', kisim: 1, kagit: 'Part II', s: 41, son: 51, rota: 'hazirlik/part2',
      ozet: 'Describes what is expected of the candidate in each of the oral sessions. It suggests how to practise each stage, from making notes during preparation to the end of the oral exam. [[K4 s. 41–51]]',
      odak: ['Preparing graphs [[K4 s. 43]]', 'Practising with a partner [[K4 s. 46–47]]', 'The examiner\'s neutral manner [[K4 s. 50]]'] },
    { no: 5, ad: 'Physiology', kisim: 2, kagit: 'Paper A', s: 54, son: 103, rota: 'dersler/fizyoloji',
      ozet: '45 MTF questions range from the individual functions of organs to adaptation in pregnancy. The rationales follow the questions. [[K4 s. 54–103]]',
      odak: ['Control of breathing [[K4 s. 54–55]]', 'Cardiac cycle [[K4 s. 58–59]]', 'Physiology of pregnancy [[K4 s. 64]]'] },
    { no: 6, ad: 'Pharmacology', kisim: 2, kagit: 'Paper A', s: 104, son: 137, rota: 'dersler/farmakoloji',
      ozet: '45 MTF questions cover anaesthetics, cardiovascular drugs and medicines used to treat coexisting conditions. [[K4 s. 104–137]]',
      odak: ['Vasoactive agents [[K4 s. 104–106]]', 'Neuromuscular block and reversal [[K4 s. 108–109]]', 'Diuretics [[K4 s. 112]]'] },
    { no: 7, ad: 'Anatomy', kisim: 2, kagit: 'Paper A', s: 138, son: 151, rota: null,
      ozet: '10 MTF questions test nerve pathways, relations between body regions and the blood supply of organs. [[K4 s. 138–151]]',
      odak: ['Pain transmission in the spinal cord [[K4 s. 138]]', 'Nerves of the larynx [[K4 s. 139]]', 'Vessels and nerves of the thigh [[K4 s. 140–141]]'] },
    { no: 8, ad: 'Physics', kisim: 2, kagit: 'Paper A', s: 152, son: 181, rota: null,
      ozet: '25 MTF questions move from the behaviour of gases to operating theatre equipment. Measuring devices and electrical safety are also covered. [[K4 s. 152–181]]',
      odak: ['Flow in a tube [[K4 s. 153]]', 'Vaporisers [[K4 s. 155]]', 'Electrical protection [[K4 s. 156–157]]'] },
    { no: 9, ad: 'Statistics', kisim: 2, kagit: 'Paper A', s: 182, son: 191, rota: null,
      ozet: '10 MTF questions link the description of data, study design and statistical inference. [[K4 s. 182–191]]',
      odak: ['Measures of spread [[K4 s. 182]]', 'Blinding [[K4 s. 183]]', 'Interpreting test results [[K4 s. 184–185]]'] },
    { no: 10, ad: 'General anaesthesia', kisim: 3, kagit: 'Paper B', s: 194, son: 217, rota: null,
      ozet: '25 MTF questions cover preoperative assessment, anaesthetic monitoring and perioperative complications together. [[K4 s. 194–217]]',
      odak: ['Airway assessment [[K4 s. 194]]', 'Capnography [[K4 s. 198]]', 'Perioperative bleeding management [[K4 s. 201]]'] },
    { no: 11, ad: 'Regional anaesthesia', kisim: 3, kagit: 'Paper B', s: 218, son: 235, rota: null,
      ozet: '15 MTF questions deal with peripheral and neuraxial techniques, the anatomy of the site of intervention and patient-specific risks. [[K4 s. 218–235]]',
      odak: ['Analgesia in joint surgery [[K4 s. 218]]', 'Lumbar ultrasound [[K4 s. 220]]', 'Upper limb blocks [[K4 s. 222]]'] },
    { no: 12, ad: 'Special anaesthesia', kisim: 3, kagit: 'Paper B', s: 236, son: 283, rota: null,
      ozet: '30 MTF questions cover different surgical specialties, obstetric and paediatric anaesthesia, and chronic pain. [[K4 s. 236–283]]',
      odak: ['Peripartum problems [[K4 s. 236–237]]', 'Lung isolation [[K4 s. 239–240]]', 'Neuropathic pain [[K4 s. 244–245]]'] },
    { no: 13, ad: 'Intensive care', kisim: 3, kagit: 'Paper B', s: 284, son: 327, rota: null,
      ozet: '22 MTF questions discuss the assessment of the critically ill patient, from postoperative deterioration to multiple organ problems. [[K4 s. 284–327]]',
      odak: ['Types of shock [[K4 s. 285–286]]', 'Weaning from the ventilator [[K4 s. 289]]', 'Nutrition and delirium [[K4 s. 291–292]]'] },
    { no: 14, ad: 'Internal medicine', kisim: 3, kagit: 'Paper B', s: 328, son: 347, rota: null,
      ozet: '15 MTF questions relate coexisting diseases to history, laboratory results, ECG and respiratory tests. [[K4 s. 328–347]]',
      odak: ['Electrolytes and ECG [[K4 s. 328]]', 'Pulmonary function tests [[K4 s. 329]]', 'Adrenal and renal diseases [[K4 s. 331]]'] },
    { no: 15, ad: 'Emergency medicine', kisim: 3, kagit: 'Paper B', s: 348, son: 378, rota: null,
      ozet: '20 MTF questions cover diagnosis and initial management in acute presentations. They also include questions on trauma and poisoning. [[K4 s. 348–378]]',
      odak: ['Chest pain [[K4 s. 348–349]]', 'Toxicological emergencies [[K4 s. 351–352]]', 'Trauma in pregnancy [[K4 s. 354]]'] },
    { no: 16, ad: 'Applied physiology', kisim: 4, kagit: 'SOE', s: 381, son: 397, rota: 'dersler/fizyoloji',
      ozet: 'Five sets of oral questions cover oxygen transport, the brain, lungs, kidneys and calcium balance. [[K4 s. 381–397]]',
      odak: ['Haemoglobin curves [[K4 s. 381]]', 'Gas exchange [[K4 s. 382]]', 'Calcium balance [[K4 s. 383]]'] },
    { no: 17, ad: 'Applied pharmacology', kisim: 4, kagit: 'SOE', s: 398, son: 423, rota: 'dersler/farmakoloji',
      ozet: 'Five SOE series link the molecular action of drugs to their clinical use. Receptor behaviour and the choice of anaesthetic are handled in separate series. [[K4 s. 398–423]]',
      odak: ['Properties of local anaesthetics [[K4 s. 398]]', 'Dose–response graphs [[K4 s. 399]]', 'Muscle relaxants [[K4 s. 401]]'] },
    { no: 18, ad: 'Applied anatomy', kisim: 4, kagit: 'SOE', s: 424, son: 449, rota: null,
      ozet: 'Five sets of oral questions give you practice in describing anatomical structures and their relationships to surrounding structures during a procedure. [[K4 s. 424–449]]',
      odak: ['Larynx [[K4 s. 424]]', 'Abdominal wall [[K4 s. 425]]', 'Lumbar plexus [[K4 s. 426]]'] },
    { no: 19, ad: 'Clinical measurements', kisim: 4, kagit: 'SOE', s: 450, son: 472, rota: null,
      ozet: 'Five sets of SOE questions cover the signals monitors detect, when their readings can be misleading, and imaging methods. [[K4 s. 450–472]]',
      odak: ['Oximetry [[K4 s. 450]]', 'Arterial pressure measurement [[K4 s. 451]]', 'Monitoring neuromuscular block [[K4 s. 452]]'] },
    { no: 20, ad: 'General anaesthesia', kisim: 4, kagit: 'SOE', s: 473, son: 487, rota: null,
      ozet: 'Each of three clinical histories is handled in two stages. Six oral question series ask the candidate first to assess the patient and then to defend the anaesthetic and monitoring plan. [[K4 s. 473–487]]',
      odak: ['Monitoring in robotic surgery [[K4 s. 474]]', 'Obstetric assessment [[K4 s. 475]]', 'Emergency surgery in a child [[K4 s. 476]]'] },
    { no: 21, ad: 'Critical incidents', kisim: 4, kagit: 'SOE', s: 488, son: 511, rota: null,
      ozet: 'Oral series built around five incidents deal with re-prioritising as new information arrives and with decision-making within the team. [[K4 s. 488–511]]',
      odak: ['Breathing problem during surgery [[K4 s. 489]]', 'Altered consciousness [[K4 s. 490]]', 'Awareness during anaesthesia [[K4 s. 492]]'] },
    { no: 22, ad: 'Intensive care medicine', kisim: 4, kagit: 'SOE', s: 512, son: 520, rota: null,
      ozet: 'Five sets of oral questions cover three clinical topics. The questions on respiratory failure and pancreatitis each have two stages. The final set focuses on renal support. [[K4 s. 512–520]]',
      odak: ['Ventilation in ARDS [[K4 s. 512]]', 'Course of pancreatitis [[K4 s. 513]]', 'Renal replacement therapy [[K4 s. 513]]'] },
    { no: 23, ad: 'Image interpretation', kisim: 4, kagit: 'SOE', s: 521, son: 536, rota: null,
      ozet: 'Oral series built around five images move from describing the finding to discussing its clinical meaning. [[K4 s. 521–536]]',
      odak: ['Chest X-ray [[K4 s. 521–522]]', 'Cross-sectional imaging [[K4 s. 523–524]]', 'Echocardiography [[K4 s. 524–525]]'] },
  ],
};

VERI.sorular['htp-1'] = {
  no: 1, kagit: 'Paper A · Physiology',
  kok: '90 mL of urine is collected in one hour. The concentration of substance X is 40 mg/L in the urine and 2 mg/L in the plasma over the same period.', kaynak: '[[K4 s. 393–394]]',
  onermeler: [
    { t: 'The urinary excretion rate of X is 3.6 mg/h.', d: true, n: 'The mass excreted in one hour is found as 0.09 L × 40 mg/L. [[K4 s. 393]]' },
    { t: 'A urine flow of 90 mL/min should be used in the clearance calculation.', d: false, n: 'The collection time is 60 minutes. The volume per minute is 1.5 mL. [[K4 s. 393]]' },
    { t: 'These measurements give a clearance of 30 mL/min for X.', d: true, n: 'The urine volume per minute is multiplied by 20, the urine/plasma concentration ratio. [[K4 s. 393]]' },
    { t: 'Measuring the plasma concentration is unnecessary.', d: false, n: 'To go from the mass excreted to the volume of plasma cleared, the plasma concentration is needed. [[K4 s. 393]]' },
    { t: 'This result alone gives the patient\'s glomerular filtration rate.', d: false, n: 'The tubular handling of X is unknown. Reabsorption and secretion can make clearance differ from filtration. [[K4 s. 393–394]]' },
  ],
};

VERI.sorular['htp-2'] = {
  no: 2, kagit: 'Paper A · Pharmacology',
  kok: 'In the same tissue X and Y stimulate the same receptor. With full receptor occupancy the response is 80 units with X and 32 units with Y. The largest response attainable in this system is 80 units.', kaynak: '[[K4 s. 405–408]]',
  onermeler: [
    { t: 'The maximal effect of Y in this experiment is 60% of that of X.', d: false, n: 'The ratio 32/80 is 0.40. [[K4 s. 405–406]]' },
    { t: 'Y behaves as a partial agonist in this tissue.', d: true, n: 'Even when all receptors are occupied, Y produces only a fraction of the response the tissue can give. [[K4 s. 405–406]]' },
    { t: 'From the two peak values it is clear that X binds more tightly to the receptor.', d: false, n: 'The size of the effect alone is not enough to measure affinity, which shows the strength of binding. [[K4 s. 405]]' },
    { t: 'Increasing the concentration of Y is not expected to raise the response to 80 units.', d: true, n: 'When receptor occupancy is already complete, the limit is set by the largest effect Y can produce. [[K4 s. 408]]' },
    { t: 'The effect of Y is equivalent to the response a neutral antagonist would produce alone.', d: false, n: 'Y stimulates the receptor. A neutral antagonist has no stimulatory effect of its own. [[K4 s. 405]]' },
  ],
};

VERI.sorular['htp-3'] = {
  no: 3, kagit: 'Paper A · Anatomy',
  kok: 'A training screen shows a cross-section of the groin. The level is just below the inguinal ligament; the left edge of the screen is the medial side of the patient. In typical anatomy the central marker points to the femoral artery.', kaynak: '[[K4 s. 150]]',
  onermeler: [
    { t: 'The neighbouring vessel to the left of the artery is consistent with the femoral vein.', d: true, n: 'At this level the vein lies medially, so it appears on the left of the screen. [[K4 s. 150]]' },
    { t: 'To find the femoral nerve, move to the left from the artery.', d: false, n: 'The nerve lies lateral to the artery. In the given screen orientation this side is the right. [[K4 s. 150]]' },
    { t: 'If the outer border of the femoral sheath is drawn, the nerve also lies within the line.', d: false, n: 'The sheath surrounds the proximal vessels. The nerve lies outside the sheath. [[K4 s. 150]]' },
    { t: 'If the image is mirrored horizontally, the femoral nerve appears to the left of the artery.', d: true, n: 'Mirroring swaps the right and left of the screen; the lateral relation of the nerve is preserved. [[K4 s. 150]]' },
    { t: 'In a section taken more distally in the thigh, looking for the vein at the same screen coordinates can mislead.', d: true, n: 'Towards the apex of the triangle the relation of the vein to the artery changes and the vein passes behind. [[K4 s. 150]]' },
  ],
};

VERI.sorular['htp-4'] = {
  no: 4, kagit: 'Paper A · Physics',
  kok: 'In a bench experiment, the same liquid passes through two rigid cylindrical tubes in steady laminar flow. Tube P is 12 cm long and tube R is 36 cm. The internal radii are equal. Initially the pressure difference between the ends is the same in both.', kaynak: '[[K4 s. 163]]',
  onermeler: [
    { t: 'The flow in R is three times that in P.', d: false, n: 'When the length is tripled, the same pressure difference produces only one-third of the flow. [[K4 s. 163]]' },
    { t: 'If 9 mL/s passes through P, 3 mL/s passes through R.', d: true, n: 'With equal radius and viscosity, the flow ratio is the inverse of the length ratio. [[K4 s. 163]]' },
    { t: 'Tripling the pressure difference across R equalises the two flows.', d: true, n: 'The increase in pressure difference offsets the threefold resistance of the long tube. [[K4 s. 163]]' },
    { t: 'If the radius of R is increased by 10% with its length held constant, its resistance also increases by 10%.', d: false, n: 'Resistance varies inversely with the fourth power of the radius. [[K4 s. 163]]' },
    { t: 'If the original P and R are joined end to end, at the same total pressure difference the flow is one quarter of that measured with P alone.', d: true, n: 'The two tubes have the same diameter and a combined length of 48 cm when connected in series. This is four times the length of P. [[K4 s. 163]]' },
  ],
};

VERI.sorular['htp-5'] = {
  no: 5, kagit: 'Paper A · Statistics',
  kok: 'In a study the mean of 36 independent measurements is 70 ms, with a sample standard deviation of 12 ms. The team will show one standard error of the mean on the graph.', kaynak: '[[K4 s. 187]]',
  onermeler: [
    { t: 'The error bar extends 2 ms in each direction from the mean.', d: true, n: '12 ms is divided by 6, the square root of 36. [[K4 s. 187]]' },
    { t: 'The range 68–72 ms covers about 95% of individual measurements.', d: false, n: 'This bar expresses the uncertainty of the mean. The proportion of individual measurements covered cannot be derived from it. [[K4 s. 187]]' },
    { t: 'If the number of independent measurements rises to 144 and the standard deviation stays the same, the new standard error is 1 ms.', d: true, n: 'The denominator, the square root of the sample size, increases to 12. [[K4 s. 187]]' },
    { t: 'Adding 5 ms to all measurements widens the first error bar.', d: false, n: 'Adding a constant shifts the mean. The spread and the sample size stay the same. [[K4 s. 187]]' },
    { t: 'If standard deviation had been chosen for the graph, the first bar would extend 6 ms in each direction from the mean.', d: false, n: 'If standard deviation is used directly, 12 ms in each direction from the mean is shown. [[K4 s. 187]]' },
  ],
};

VERI.sorular['htp-6'] = {
  no: 6, kagit: 'Paper B · General anaesthesia',
  kok: 'Two capnographs are tried during an equipment change. K draws gas through a thin line to a remote analyser. The measuring head of L is in the breathing circuit. Both are connected to the same test lung supplied with CO₂.', kaynak: '[[K4 s. 465]]',
  onermeler: [
    { t: 'If the sampling line of K is kinked, the CO₂ trace may disappear while the test lung is ventilated.', d: true, n: 'When gas does not reach the analyser, the sample flow stops. [[K4 s. 465]]' },
    { t: 'The sample transit time in K is independent of the rate at which gas is drawn from the source.', d: false, n: 'For a given sampling line volume, gas transit time depends on the sampling flow rate. [[K4 s. 465]]' },
    { t: 'To produce a signal in L, gas must be drawn through a separate hose as in K.', d: false, n: 'L makes a mainstream measurement. The optical head analyses the gas in the circuit. [[K4 s. 465]]' },
    { t: 'When the trace disappears in K, it cannot be concluded from this alone that the main breathing circuit has disconnected.', d: true, n: 'Water or an obstruction in the sampling line can also distort the signal. [[K4 s. 465]]' },
    { t: 'Dirt on the optical window of L may explain the difference between the results of the two devices.', d: true, n: 'Dirt on the window affects the detection of light passing through the gas. [[K4 s. 465]]' },
  ],
};

VERI.sorular['htp-7'] = {
  no: 7, kagit: 'Paper B · Regional anaesthesia',
  kok: 'Two syringes are prepared for a nerve block exercise with no patient involved. A contains 8 mL of 0.25% bupivacaine and B contains 3 mL of 0.5% bupivacaine. The labels give the percentage concentrations by mass per volume.', kaynak: '[[K4 s. 487]]',
  onermeler: [
    { t: 'A contains 2 mg of drug.', d: false, n: 'Each mL contains 2.5 mg. Eight mL contain a total of 20 mg. [[K4 s. 487]]' },
    { t: 'B contains less drug although it has a higher concentration than A.', d: true, n: 'B has 3 × 5 = 15 mg and A has 20 mg. [[K4 s. 487]]' },
    { t: 'If the two are pooled in one container, the total mass is 35 mg.', d: true, n: 'The mixture contains the original 20 mg and 15 mg together. [[K4 s. 487]]' },
    { t: 'When 8 mL of drug-free diluent is added to A, the total drug in it falls to 10 mg.', d: false, n: 'The diluent increases the volume. If there is no loss, the mass of drug stays at 20 mg. [[K4 s. 487]]' },
    { t: '1 mL taken from B and 2 mL taken from A carry the same mass of drug.', d: true, n: 'In both samples the product of concentration and volume is 5 mg. [[K4 s. 487]]' },
  ],
};

VERI.sorular['htp-8'] = {
  no: 8, kagit: 'Paper B · Special anaesthesia',
  kok: 'In a thoracic surgery rehearsal, one-lung ventilation is demonstrated with a model. No gas goes to the right lung. Initially 30% of the total pulmonary blood flow goes to the right, and gas exchange in the left lung is normal.', kaynak: '[[K4 s. 390–392]]',
  onermeler: [
    { t: 'In the model, blood from the right lung joins the arterial mixture without being oxygenated.', d: true, n: 'If perfusion continues in a region where ventilation is zero, the blood cannot take up oxygen from alveolar gas. [[K4 s. 390–391]]' },
    { t: 'It is appropriate to call this state of the right lung alveolar dead space.', d: false, n: 'In dead space, the region reached by gas does not receive enough blood. In this model, it is ventilation that has stopped. [[K4 s. 391]]' },
    { t: 'If the share going to the right falls to 10%, the shunt fraction in the model decreases by 20 percentage points.', d: true, n: 'The flow to the unventilated side has fallen from 30% to 10% of the total. [[K4 s. 391]]' },
    { t: 'Hypoxic vasoconstriction on the right preferentially directs blood to the unventilated side.', d: false, n: 'The local increase in resistance diverts flow towards the side that receives gas. [[K4 s. 392]]' },
    { t: 'Knowing the share of blood going to the right is enough on its own to calculate the oxygen content of the mixture.', d: false, n: 'For the mixing calculation the oxygen content of the blood from both sides is also needed. [[K4 s. 391]]' },
  ],
};

VERI.sorular['htp-9'] = {
  no: 9, kagit: 'Paper B · Intensive care',
  kok: 'In ventilator monitoring PEEP is 8 cmH₂O at both measurements. In the morning PaO₂ is 72 mmHg and FiO₂ 40%; at noon PaO₂ is 84 mmHg and FiO₂ 60%. Compare the P/F ratios.', kaynak: '[[K4 s. 514]]',
  onermeler: [
    { t: 'In the morning calculation 40 is used as the denominator.', d: false, n: 'FiO₂ is entered as a fraction. For 40% the denominator is 0.40. [[K4 s. 514]]' },
    { t: 'The morning P/F value is 180 mmHg.', d: true, n: 'The calculation 72/0.40 gives 180. [[K4 s. 514]]' },
    { t: 'Because PaO₂ rose at noon, the P/F ratio has also risen.', d: false, n: 'At noon, with higher oxygen support, 84/0.60 = 140 mmHg is obtained. [[K4 s. 514]]' },
    { t: 'If the diagnosis of ARDS is confirmed by other criteria, both measurements correspond to moderate impairment of oxygenation in the Berlin definition.', d: true, n: 'Both ratios are above 100 and below 200. The PEEP condition is also met. [[K4 s. 514]]' },
    { t: 'These two blood gas results alone prove the onset of ARDS.', d: false, n: 'Timing, imaging and the likely source of the oedema are also assessed. [[K4 s. 514]]' },
  ],
};

VERI.sorular['htp-10'] = {
  no: 10, kagit: 'Paper B · Emergency medicine',
  kok: 'In the emergency department two patients have a first troponin result three times the laboratory\'s upper reference limit. One has chest pressure on exertion; the other has fever and new-onset breathlessness.', kaynak: '[[K4 s. 348]] [[K4 s. 357–358]]',
  onermeler: [
    { t: 'Equal values show the same coronary lesion in the two patients.', d: false, n: 'An elevated troponin indicates myocardial injury. The value alone cannot identify its site or cause. [[K4 s. 357]]' },
    { t: 'The possibility of myocarditis in the second patient is compatible with this laboratory result.', d: true, n: 'Inflammation of the heart muscle can also cause troponin release. [[K4 s. 358]]' },
    { t: 'The ischaemic symptoms of the first patient do not affect the interpretation of the troponin result.', d: false, n: 'To explain the cardiac injury, the nature of the complaint and the ECG are assessed together. [[K4 s. 357]]' },
    { t: 'A single sample shows that troponin has risen in the last few hours in both patients.', d: false, n: 'Troponin can remain raised for up to two weeks after an acute event; a single measurement does not give the direction of change, so measurements over time are compared. [[K4 s. 348]] [[K4 s. 357]]' },
    { t: 'Pulmonary embolism is among the diagnoses that could explain the elevated troponin level in the second patient.', d: true, n: 'In pulmonary embolism the load on the heart can increase and myocardial injury can develop. [[K4 s. 358]]' },
  ],
};

SAYFALAR['rehber/genel'] = {
  grup: 'rehber', eyebrow: 'Book guide · How to Pass the EDAIC', baslik: 'How to Pass the EDAIC',
  lede: 'How to Pass the EDAIC (Oxford University Press, 2023) prepares candidates for the written and oral exams through the question formats they will meet. Its editors, Andrey Varvinskiy, Mario Zerafa and Sue Hill, are physicians who have served in EDAIC exams and chaired exam committees. [[K4 s. 4]] [[K4 s. 6–7]]',
  html: `
<section class="wrap blk"><h2>The four parts of the book</h2>
<p class="intro">The first part explains the logic of the exam. In the second part you work on the basic sciences with Paper A questions, and in the third on clinical decisions with Paper B questions. In the fourth part you use the same knowledge in the structured oral exam (SOE). [[K4 s. 23]] [[K4 s. 11–12]]</p>
<div data-viz="bolumharita" data-kisim="1"></div></section>
<section class="wrap blk"><h2>How to use the atlas</h2>
<p>Two preparation opportunities stand out in the introduction. With the OLA you can try the question format of the written exam in advance, and with the basic and clinical sciences course you can address gaps in your knowledge. The editors recommend combining reading with oral rehearsal and ESAIC training materials. [[K4 s. 25]] [[K4 s. 6]]</p>
<ol><li>Choose a basic topic. After the <a href="#/dersler/fizyoloji">Physiology</a> or <a href="#/dersler/farmakoloji">Pharmacology</a> lesson, work through the relevant question group in the book.</li>
<li>Choose a statement you are unsure about. Write down your reasoning and compare it with the explanation in the book. Try again under timed conditions with <a href="#/hazirlik/part1">Part I preparation</a>.</li>
<li>Explain the same topic aloud to a colleague. Refine your answer with <a href="#/hazirlik/part2">Part II preparation</a>, then rehearse with <a href="#/rehber/sorular">the atlas's original questions</a>.</li></ol></section>
<section class="wrap blk"><div data-viz="yerelkitap"></div></section>`,
};

SAYFALAR['rehber/part1'] = {
  grup: 'rehber', eyebrow: 'Book guide · How to Pass the EDAIC', baslik: 'Part I chapters',
  lede: 'Chapter 2 of the book shows what is measured in the two sessions, and Chapter 3 shows which details change the decision when reading a statement. [[K4 s. 26–40]]',
  html: `
<section class="wrap blk"><h2>When working through an MTF set</h2><div class="cols">
<article class="card"><h3>Assess the two sessions separately</h3><p>After a practice test, work out your basic science and clinical scores separately. In the scoring described in the book, each session is judged against its own pass mark. [[K4 s. 29]]</p></article>
<article class="card"><h3>Re-read the stem with each item</h3><p>Carry the condition in the stem over to all five statements. The decision you made on the previous item gives no clue about whether the next one is true. [[K4 s. 32–33]]</p></article>
<article class="card"><h3>Which patient is meant?</h3><p>In a physiology question, check whether age, disease or anaesthesia is specified. Unless a special condition is given, the book's starting assumption is an awake, healthy adult. [[K4 s. 34]]</p></article>
<article class="card"><h3>Set aside time to return to doubtful items</h3><p>On the first pass, record the ones you are sure of. On the second pass, return to those that need calculation or reasoning. On the last round, scan for blanks. In the book's scoring example a wrong choice does not lose marks. [[K4 s. 37–40]]</p></article>
</div></section>
<section class="wrap blk"><h2>Basic science and clinical chapters</h2><div data-viz="bolumharita" data-kisim="2,3"></div></section>`,
};

SAYFALAR['rehber/part2'] = {
  grup: 'rehber', eyebrow: 'Book guide · How to Pass the EDAIC', baslik: 'Part II chapters',
  lede: 'If you think you know the answer to a question, close the book and try to explain it. The fourth chapter covers how to move from silent revision to practising aloud with a partner. [[K4 s. 42–47]]',
  html: `
<section class="wrap blk"><h2>Try this in a practice oral exam</h2><div class="cols">
<article class="card"><h3>Set up the drawing before you speak</h3><p>During preparation, choose the graph that will make your explanation easier. Write the names of the axes and use the paper at a scale that the person opposite can read comfortably. [[K4 s. 43]]</p></article>
<article class="card"><h3>Open the case with a decision</h3><p>In your first sentence, state the finding that changes your plan. Then say which possibility you will investigate and how the result will affect your management. [[K4 s. 43–44]]</p></article>
<article class="card"><h3>Give the listener a task</h3><p>Choose a topic in advance with a colleague. In a five-minute rehearsal, ask them to note where you got stuck. When you receive the feedback, give the same explanation again in the exam language. [[K4 s. 46–47]]</p></article>
<article class="card"><h3>Move from one question to the next</h3><p>Say openly which detail you cannot remember. Trying to guess your score from the examiner's neutral reaction distracts you from the next question. [[K4 s. 48–50]]</p></article>
</div></section>
<section class="wrap blk"><h2>Topics for oral rehearsal</h2><div data-viz="bolumharita" data-kisim="4"></div></section>`,
};

SAYFALAR['rehber/sorular'] = {
  grup: 'rehber', eyebrow: 'Book guide · How to Pass the EDAIC', baslik: 'Practice questions',
  lede: 'The questions on this page were written for this atlas; they are not the questions in the book. Mark the five statements separately in each MTF. After scoring, review the rationales and the relevant K4 pages.',
  html: `
<section class="wrap blk"><h2>Questions chapter by chapter</h2><p class="intro">Questions written for this atlas according to the topics of each chapter of the book. The Part I chapters have five MTFs each, and the Part II chapters have two oral rehearsals each.</p>
<h3>Part I · Paper A</h3><div class="modul"><a class="card" href="#/rehber/sorular/05"><span class="no">Chapter 5 · Paper A</span><h3>Physiology</h3><p class="small muted">5 MTF questions</p></a><a class="card" href="#/rehber/sorular/06"><span class="no">Chapter 6 · Paper A</span><h3>Pharmacology</h3><p class="small muted">5 MTF questions</p></a><a class="card" href="#/rehber/sorular/07"><span class="no">Chapter 7 · Paper A</span><h3>Anatomy</h3><p class="small muted">5 MTF questions</p></a><a class="card" href="#/rehber/sorular/08"><span class="no">Chapter 8 · Paper A</span><h3>Physics</h3><p class="small muted">5 MTF questions</p></a><a class="card" href="#/rehber/sorular/09"><span class="no">Chapter 9 · Paper A</span><h3>Statistics</h3><p class="small muted">5 MTF questions</p></a></div>
<h3 style="margin-top:18px">Part I · Paper B</h3><div class="modul"><a class="card" href="#/rehber/sorular/10"><span class="no">Chapter 10 · Paper B</span><h3>General anaesthesia</h3><p class="small muted">5 MTF questions</p></a><a class="card" href="#/rehber/sorular/11"><span class="no">Chapter 11 · Paper B</span><h3>Regional anaesthesia</h3><p class="small muted">5 MTF questions</p></a><a class="card" href="#/rehber/sorular/12"><span class="no">Chapter 12 · Paper B</span><h3>Special anaesthesia</h3><p class="small muted">5 MTF questions</p></a><a class="card" href="#/rehber/sorular/13"><span class="no">Chapter 13 · Paper B</span><h3>Intensive care</h3><p class="small muted">5 MTF questions</p></a><a class="card" href="#/rehber/sorular/14"><span class="no">Chapter 14 · Paper B</span><h3>Internal medicine</h3><p class="small muted">5 MTF questions</p></a><a class="card" href="#/rehber/sorular/15"><span class="no">Chapter 15 · Paper B</span><h3>Emergency medicine</h3><p class="small muted">5 MTF questions</p></a></div>
<h3 style="margin-top:18px">Part II · SOE</h3><div class="modul"><a class="card" href="#/rehber/sorular/16"><span class="no">Chapter 16 · SOE</span><h3>Applied physiology</h3><p class="small muted">2 oral rehearsals</p></a><a class="card" href="#/rehber/sorular/17"><span class="no">Chapter 17 · SOE</span><h3>Applied pharmacology</h3><p class="small muted">2 oral rehearsals</p></a><a class="card" href="#/rehber/sorular/18"><span class="no">Chapter 18 · SOE</span><h3>Applied anatomy</h3><p class="small muted">2 oral rehearsals</p></a><a class="card" href="#/rehber/sorular/19"><span class="no">Chapter 19 · SOE</span><h3>Clinical measurements</h3><p class="small muted">2 oral rehearsals</p></a><a class="card" href="#/rehber/sorular/20"><span class="no">Chapter 20 · SOE</span><h3>General anaesthesia</h3><p class="small muted">2 oral rehearsals</p></a><a class="card" href="#/rehber/sorular/21"><span class="no">Chapter 21 · SOE</span><h3>Critical incidents</h3><p class="small muted">2 oral rehearsals</p></a><a class="card" href="#/rehber/sorular/22"><span class="no">Chapter 22 · SOE</span><h3>Intensive care medicine</h3><p class="small muted">2 oral rehearsals</p></a><a class="card" href="#/rehber/sorular/23"><span class="no">Chapter 23 · SOE</span><h3>Image interpretation</h3><p class="small muted">2 oral rehearsals</p></a></div></section>
<section class="wrap blk"><h2>Mixed practice test</h2><p class="intro">Ten mixed MTFs and two oral rehearsals from different chapters.</p></section>

<section class="wrap blk"><h2>Paper A · Basic sciences</h2>
<div class="viz" data-viz="mtf" data-q="htp-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-5"></div></section>
<section class="wrap blk"><h2>Paper B · Clinical practice</h2>
<div class="viz" data-viz="mtf" data-q="htp-6"></div>
<div class="viz" data-viz="mtf" data-q="htp-7"></div>
<div class="viz" data-viz="mtf" data-q="htp-8"></div>
<div class="viz" data-viz="mtf" data-q="htp-9"></div>
<div class="viz" data-viz="mtf" data-q="htp-10"></div></section>
<section class="wrap blk"><h2>Two oral rehearsals</h2><p class="intro">Answer the opening question aloud. Have a friend ask the follow-up questions in turn. At the end, open the answer outlines together.</p>
<div class="cols"><article class="card soe-soru"><h3>Critical incident · Oxygen alarm during transfer</h3>
<p><b>Opening question.</b> While taking an intubated patient to CT, the transport ventilator gives an oxygen supply pressure alarm. SpO₂ is 98%. How do you divide the team's tasks in the first minute?</p>
<h4>Follow-up questions</h4><ol><li>How would the person at the bedside check whether ventilation is continuing?</li><li>While the cylinder gauge shows pressure, which connections could explain gas not reaching the ventilator?</li><li>What do you confirm before restarting the transfer?</li></ol>
<details><summary>Expected answer outline</summary><ul class="iskelet"><li>Stopping the transfer, calling for help and dividing tasks at the bedside.</li><li>Checking chest movement, airway patency, the capnogram and oxygenation together. [[K4 s. 493–494]]</li><li>An independent oxygen source and ventilation with a self-inflating bag when needed. Checking the cylinder valve, regulator and supply line. [[K4 s. 27]] [[K4 s. 493]] [[K4 s. 500–501]]</li><li>Resuming the transfer with an adequate oxygen reserve, a working ventilator and a stable patient. [[K4 s. 166]] [[K4 s. 493–494]]</li></ul></details></article>
<article class="card soe-soru"><h3>Clinical measurement · Pressure that changes when the table is raised</h3>
<p><b>Opening question.</b> The operating table is raised by 20 cm. The arterial transducer is fixed on the wall. The mean pressure on the arterial line suddenly rises, while the reading from the cuff at heart level does not change. How would you test this discrepancy?</p>
<h4>Follow-up questions</h4><ol><li>In which direction and by roughly how many mmHg would the table movement alone change the pressure reading?</li><li>Is opening the transducer to atmosphere and zeroing enough on its own?</li><li>After correcting the level, if the peak of the waveform is still blunted, what do you look for in the line?</li></ol>
<details><summary>Expected answer outline</summary><ul class="iskelet"><li>Assessing the patient's circulation and an independent measurement together.</li><li>A reading about 15 mmHg too high with the transducer below the heart. [[K4 s. 460]]</li><li>Bringing the transducer to the reference level, checking the zero and repeating the measurements. [[K4 s. 460]]</li><li>Checking for air bubbles, clots and kinks as possible causes of overdamping. [[K4 s. 461]]</li></ul></details></article></div></section>`,
};
