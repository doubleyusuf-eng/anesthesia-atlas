VERI.sorular = VERI.sorular || {};
VERI.sorular['fk17-1'] = {
  "no": 1,
  "kok": 'Device failure and safety limits',
  "kagit": 'Paper A · Physics, Chapter 17',
  "kaynak": "[[K6 s. 291–294]]",
  "onermeler": [
    {
      "t": 'A device that is overdue for servicing can still be used until its next service if it is working.',
      "d": false,
      "n": 'The device is withdrawn from use until maintenance is completed. [[K6 s. 291]]'
    },
    {
      "t": 'A separately located oxygen cylinder manifold provides backup against failure of the main supply.',
      "d": true,
      "n": 'The vacuum-insulated evaporator itself is a single point of failure; for this reason most hospitals keep a cylinder manifold in a separate location. [[K6 s. 293]]'
    },
    {
      "t": 'The pump\'s hard flow limit can be exceeded by acknowledging the warning.',
      "d": false,
      "n": 'The hard limit sets the maximum permitted flow rate based on data in the drug library. [[K6 s. 294]]'
    },
    {
      "t": 'So that the clinical engineer can assess the fault, the circumstances in which it occurred are reported.',
      "d": true,
      "n": 'Fault details are passed to clinical engineering through the appropriate form or reporting system. [[K6 s. 291]]'
    },
    {
      "t": 'Training staff to use a device replaces the need for a competence assessment.',
      "d": false,
      "n": 'After training the staff, a competent trainer assesses whether they can use the device correctly. [[K6 s. 292]]'
    }
  ]
};
VERI.sorular['fk17-2'] = {
  "no": 2,
  "kok": 'Interpreting measurement results',
  "kagit": 'Paper A · Physics, Chapter 17',
  "kaynak": "[[K6 s. 295–296]]",
  "onermeler": [
    {
      "t": 'When repeated measurements are close to one another, their mean may still be far from the reference value.',
      "d": true,
      "n": 'Small scatter indicates high precision, which may be accompanied by systematic error. [[K6 s. 295]]'
    },
    {
      "t": 'A photodetector that senses ambient light can show zero drift.',
      "d": true,
      "n": 'Ambient light can cause a constant output offset independent of the input. [[K6 s. 296]]'
    },
    {
      "t": 'In sensitivity drift, the absolute error is independent of the size of the input.',
      "d": false,
      "n": 'The error produced by sensitivity drift is proportional to the size of the input. [[K6 s. 296]]'
    },
    {
      "t": 'A mixture of known CO₂ concentration can be used to calibrate a gas sensor.',
      "d": true,
      "n": 'The reference mixture in the book contains exactly 5% CO₂. [[K6 s. 296]]'
    },
    {
      "t": 'Zero drift and sensitivity drift are not expected to occur together in the same sensor.',
      "d": false,
      "n": 'The two drifts often occur together. [[K6 s. 296]]'
    }
  ]
};
VERI.sorular['fk17-3'] = {
  "no": 3,
  "kok": 'Decontamination and reuse',
  "kagit": 'Paper A · Physics, Chapter 17',
  "kaynak": "[[K6 s. 297–300]]",
  "onermeler": [
    {
      "t": 'Cleaning alone meets the minimum requirement for an endoscope that comes into contact with a mucous membrane.',
      "d": false,
      "n": 'For a semi-critical endoscope, at least high-level disinfection is required after cleaning. [[K6 s. 297]]'
    },
    {
      "t": 'Boiling does not guarantee destruction of all microorganisms.',
      "d": true,
      "n": 'For this reason the book does not count boiling as a method of sterilisation. [[K6 s. 298]]'
    },
    {
      "t": 'A syringe sterilised with gamma rays does not become radioactive.',
      "d": true,
      "n": 'Irradiated material does not become radioactive; the need for protection arises from the source, which emits radiation continuously. [[K6 s. 299]]'
    },
    {
      "t": 'The ‘single patient, multiple use’ symbol permits reuse of the device for more than one procedure on the same patient.',
      "d": true,
      "n": 'This mark limits reuse to the same patient. [[K6 s. 300]]'
    },
    {
      "t": 'Prions are resistant to most sterilisation processes.',
      "d": true,
      "n": 'The book regards prions as resistant to most sterilisation processes; their small size also allows them to lodge in the pits of stainless steel. [[K6 s. 299]]'
    }
  ]
};

SAYFALAR['dersler/fizik/17'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 17',
  baslik: 'Equipment management: calibration, cleaning and sterilisation',
  lede: 'The safe use of a device, from the purchase decision to the end of its use, depends on maintenance, measurement reliability and infection control. [[K6 s. 290–292]] [[K6 s. 296–300]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson"><button type="button" data-scroll="fk17-yonetim">The service life of a device</button>
<button type="button" data-scroll="fk17-guvenlik">How can a single fault affect the patient?</button>
<button type="button" data-scroll="fk17-kalibrasyon">Calibration and measurement error</button>
<button type="button" data-scroll="fk17-temizlik">Decontamination by site of contact</button>
<button type="button" data-scroll="fk17-sterilizasyon">Choosing a sterilisation method</button>
<button type="button" data-scroll="fk17-ambalaj">Reuse and packaging marks</button>
<button type="button" data-scroll="fk17-p1">Part I</button>
<button type="button" data-scroll="fk17-p2">Part II</button>
<button type="button" data-scroll="fk17-ozet">Summary</button></nav>
<section class="wrap blk ders-sec" id="fk17-yonetim">
<h2>The service life of a device</h2><p class="intro">Good equipment practice ensures the safe and reliable use of a device throughout its whole life cycle, from purchase to disposal. [[K6 s. 290]]</p>
<div class="viz"><div class="viz-head"><h3>From fault to reuse</h3></div><div data-viz="fk17_ariza"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Anaesthetists used to try out new set-ups in the anaesthetic room or the operating theatre. [[K6 s. 290]] Some of the breathing systems in use today arose in this way. [[K6 s. 290]] As protocols and legal responsibilities became more important, development work shifted largely to industry research departments. [[K6 s. 290]]</p>
<h3>From purchase to service</h3><ul>
<li><b>Standardisation.</b> As the use of devices grows in anaesthesia and other fields, large hospitals may, for example, put out a tender for a single type of syringe pump. [[K6 s. 290]] Working with the same type of device can make training and maintenance easier and may benefit safety and cost. [[K6 s. 290]]</li>
<li><b>Specification and trial.</b> Define the features required, ask manufacturers for candidate devices, and trial the shortlist against criteria set in advance. [[K6 s. 292]] Compare how often maintenance, servicing and calibration are required and what each involves. [[K6 s. 292]]</li>
<li><b>True cost.</b> Judge price together with performance. [[K6 s. 292]] Take into account the service life, running costs, device-specific consumables, and the availability of spare parts, replacement equipment and consumables. [[K6 s. 292]] The aim is to obtain the best clinical device on financial terms suitable for the institution. [[K6 s. 292]]</li>
<li><b>Authorisation and competence.</b> Local rules must comply with national or international protocols. [[K6 s. 290]] The protocol states who may use the device, when and how. [[K6 s. 291]] A competent trainer teaches staff how to use the device and assesses their ability to do so. [[K6 s. 292]] Those trained are recorded, the training is documented, and it is updated and reviewed at appropriate intervals. [[K6 s. 292]]</li></ul>
<h3>Monitoring in service</h3><ul>
<li><b>Preventive maintenance.</b> Clinical engineering services devices at set intervals, or the manufacturer does so for complex or critical devices. [[K6 s. 291]] The device is given an identification number, a service record is kept, and a device whose maintenance date has passed is taken out of use until the service is completed. [[K6 s. 291]] Lapses in maintenance increase the risk of failure, of the device not being available when needed, and of harm to patient or staff. [[K6 s. 291]]</li>
<li><b>Electrical safety.</b> During routine servicing, clinical engineering or the manufacturer carries out electrical safety tests. [[K6 s. 291]] The book gives as examples the UK regulation on the provision and use of work equipment (1988) and the Health and Safety at Work Act (1974). [[K6 s. 291]] This scope also covers non-clinical electrical appliances such as the kettle in the staff room. [[K6 s. 291]]</li>
<li><b>Calibration.</b> For some devices calibration at routine service is sufficient, whereas for others clinical staff may need to calibrate every day or before each use. [[K6 s. 291]] The frequency is determined by the manufacturer's instructions and local protocol. [[K6 s. 300]]</li>
<li><b>Data security.</b> For each device, assess how the data it generates are managed, how access is protected and how data integrity is ensured. [[K6 s. 292]] Patient confidentiality must be protected. [[K6 s. 292]]</li>
<li><b>Alerts and recalls.</b> The institution's medical device safety officer (MDSO) supports safe use and provides the link with regulatory bodies. [[K6 s. 292]] Organisations such as the MHRA (Medicines and Healthcare products Regulatory Agency) and MIMS (Monthly Index of Medical Specialties) notify clinicians and engineers of possible problems and of devices withdrawn from use. [[K6 s. 292]]</li></ul>
<p><b>At end of life</b>, because failure may become more likely and reliability may decline, a device that has exceeded its design life is preferably withdrawn from service permanently. [[K6 s. 292]] On disposal, environmental and decontamination rules are followed. [[K6 s. 292]] Recycling or reuse in another country may be possible. [[K6 s. 292]] For a device to be reused, appropriate arrangements must be made for the data stored on it. [[K6 s. 292]]</p>
<h3>Distinguish the two records</h3><p>The <b>device record</b> is for tracking service and fault history. [[K6 s. 291]] The <b>training record</b> shows who has been trained in using that device. [[K6 s. 292]] The first shows the technical condition of the device. The second shows whether staff are prepared to use it. [[K6 s. 291–292]] Even if the device type is standardised, a competent trainer must teach its use and assess the staff. [[K6 s. 290–292]]</p>
<h3>Three decisions from the service file</h3><dl class="fk17-vaka">
<dt>The identification number on the pump can be read, but its maintenance date has passed. Is a trial run enough?</dt>
<dd>The fact that the device is working at that moment does not decide the matter. [[K6 s. 291]] Clinical engineering or the relevant manufacturer must complete the planned service. [[K6 s. 291]] The identification number on the device and the service record kept allow you to track which pump has been through maintenance. [[K6 s. 291]]</dd>
<dt>The nurse reported the fault only as "the pump did not work". What should be added to the report?</dt>
<dd>So that the engineer can assess the problem, the circumstances in which the fault occurred and the relevant details should be recorded. [[K6 s. 291]] Reporting does not replace withdrawing the device from service. [[K6 s. 291]] Return to the manufacturer and disposal are also possible outcomes. [[K6 s. 291]]</dd>
<dt>A supplier offered a low purchase price. On what basis do you compare the bids?</dt>
<dd>Test the required clinical features of the shortlisted devices against the same criteria. [[K6 s. 292]] For each bid, assess not only the purchase price but also the consumable and service costs that will be needed over the life of the device. [[K6 s. 292]] The availability of parts or a replacement device is also part of the choice. [[K6 s. 292]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="fk17-guvenlik">
<h2>How can a single fault affect the patient?</h2><p class="intro">If the pressure sensor of an infusion pump fails, continued infusion may cause extravasation injury. If the infusion stops and the anaesthetist fails to notice, the patient may experience awareness during anaesthesia. [[K6 s. 293]]</p>
<div class="viz"><div class="viz-head"><h3>Try to exceed the pump's flow limit</h3></div><div data-viz="fk17_pompa"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>A system whose failure can result in injury or death is safety critical. [[K6 s. 293]] Most hospital devices fall into this category, especially those in anaesthesia and intensive care. [[K6 s. 293]] The design aims both to prevent serious failure and, when a failure occurs, to put the system into a state that minimises harm. [[K6 s. 293]]</p>
<h3>Two separate questions about the oxygen supply</h3><ol>
<li><b>If the tank empties, who notices?</b> Hospital oxygen is usually supplied from a vacuum-insulated evaporator (VIE). [[K6 s. 293]] If the device that weighs the remaining oxygen fails, an empty tank may go unnoticed and patients' lives may be endangered. [[K6 s. 293]] Monitoring the quantity with two independent devices is an example of multiple redundancy protecting a critical system. [[K6 s. 293]]</li>
<li><b>If the evaporator fails, where does the gas come from?</b> Even if both gauges are working, the source itself remains a single point of failure. [[K6 s. 293]] Most hospitals keep a separate manifold, connected to oxygen cylinders, in a different physical location. [[K6 s. 293]]</li></ol>
<p>Keeping two laryngoscopes on the airway trolley and an aircraft taking off with two pilots are examples of the same principle of redundancy. [[K6 s. 293]] Aircraft, cars, lifts and traffic lights are also systems whose failure can endanger human life. [[K6 s. 293–294]] Clinical examples include the defibrillator, infusion pump, anaesthetic machine, heart valve and ventilator. [[K6 s. 294]]</p>
<p><b>When assessing a design or its use</b>, ask what the consequence of failure is, which mode of failure would cause the least harm, and what the safety margin is. [[K6 s. 293]] When assessing reliability, consider function, material, manufacturing quality and consumables together. [[K6 s. 293]]</p>
<div class="viz"><div class="viz-head"><h3>Select the fault in the oxygen supply</h3></div><div data-viz="fk17_oksijen"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>If a fault occurs, which adverse outcome is more likely?</b> In the pressure sensor example, the pump continuing to run and the pump stopping by itself lead to different clinical consequences. [[K6 s. 293]] The designer must consider which outcome would be less harmful to the patient, and the user how it would affect the patient if the device failed. [[K6 s. 293]] Here, awareness is a risk if the anaesthetist fails to notice that the infusion has stopped. [[K6 s. 293]]</p>
<h3>Which faults do redundancy and limits cover?</h3><dl class="fk17-vaka">
<dt>Independence of backup hardware</dt><dd>A fault in the device that weighs the tank may lead to the remaining quantity being misjudged and the oxygen running out without warning. [[K6 s. 293]] The role of the second gauge is to prevent this information from depending on a single device. [[K6 s. 293]] If the real danger arises from the evaporator itself, however, the backup gauge cannot supply oxygen. [[K6 s. 293]] This time safety rests on the manifold in the separate location. [[K6 s. 293]]</dd>
<dt>Which decision the pump software leaves to the user</dt><dd>The pump's drug library defines the maximum flow rate for the hard limit, and the software prevents this value from being exceeded. [[K6 s. 294]] At the soft limit there is a warning, and the user can override it and select a flow above the limit. [[K6 s. 294]] These two limits help define the operating range of the pump. [[K6 s. 294]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="fk17-kalibrasyon">
<h2>Calibration and measurement error</h2><p class="intro">When we measure the same quantity repeatedly, we answer two separate questions. [[K6 s. 295]] How close is the mean to the reference, and how close are the measurements to one another? [[K6 s. 295]]</p>
<div class="viz"><div class="viz-head"><h3>Accuracy and precision on the archer's target</h3></div><div data-viz="fk17_hedef"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Accuracy</b> reflects systematic error. [[K6 s. 295]] If the mean of repeated measurements is close to the true value, the measurement is accurate even if the individual measurements are spread over a wide range. [[K6 s. 295]] The true value is known in advance or determined by a reference method. [[K6 s. 295]] <b>Precision</b> reflects random error. [[K6 s. 295]] Arrows that lie far from the centre of the target but very close to one another correspond to a measurement with high precision and low accuracy. [[K6 s. 295]]</p>
<h3>How does the error behave when the input changes?</h3><div class="viz fk17-kayma"><div data-viz="fk17_kayma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The dashed line shows the reference response and the solid line the drifted response. [[K6 s. 296]] The axes and slider are for qualitative comparison.</p></div>
<ul><li><b>Sensitivity drift.</b> The error grows in proportion to the input as it increases. [[K6 s. 296]] For example, the supply voltage of a bridge circuit containing a thermistor may change. [[K6 s. 296]] The book states that this drift reduces accuracy and precision across the measurement range. [[K6 s. 296]]</li>
<li><b>Zero drift.</b> For a reason such as a photodetector sensing ambient light, the output may shift by the same amount at all input values. [[K6 s. 296]] In this case only accuracy is reduced. [[K6 s. 296]] Zero drift and sensitivity drift often occur together. [[K6 s. 296]]</li></ul>
<p><b>Adjusting against a reference.</b> Calibration adjusts the measurement system for these changes. [[K6 s. 296]] For example, the gas sensor is exposed to a mixture containing exactly 5% CO₂. [[K6 s. 296]] In most devices, this measurement taken in calibration mode corrects the signal processing later used to calculate unknown values. [[K6 s. 296]]</p>
<p>For some sensors, physical changes over their service life do not affect their readings, and a single calibration at manufacture may be sufficient. [[K6 s. 296]] The book gives the pulse oximeter probe and the single-use pressure transducer as examples. [[K6 s. 296]] The more common situation is that sensor characteristics change over time. [[K6 s. 296]]</p>
<h3>Read the measurement</h3><dl class="fk17-vaka">
<dt>Readings on the same gas mixture are very close to one another. What does this observation alone tell you?</dt>
<dd>Close results suggest that random error is small in the repeated measurements. [[K6 s. 295]] To assess accuracy, compare the mean reading with the known concentration of the gas mixture. [[K6 s. 295–296]] The mean may lie far from the reference even when the readings are very close to one another. [[K6 s. 295]]</dd>
<dt>The error grows as the measured input grows. What do you look at on the graph?</dt>
<dd>Follow the vertical distance between the reference and sensor responses at the same input. [[K6 s. 296]] In sensitivity drift the slope of the response changes and the difference depends on the size of the input. [[K6 s. 296]] In zero drift there is a difference from the start, and increasing the input does not change this difference. [[K6 s. 296]] When both changes are seen together, a change in slope is added to the initial offset. [[K6 s. 296]]</dd>
<dt>What changes after the reference is measured in calibration mode?</dt>
<dd>Measuring the known concentration gives the device a point of reference. [[K6 s. 296]] When the device reports an unknown concentration in later measurements, it processes the signal taking this calibration into account. [[K6 s. 296]] Whether the adjustment made at manufacture is sufficient depends on whether the sensor's characteristics change over its service life. [[K6 s. 296]]</dd></dl>
<div class="note plain"><b>Atlas note.</b> The book says that sensitivity drift also reduces precision. [[K6 s. 296]] Strictly, a slope error that stays constant at a fixed input need not on its own increase the scatter of repeated readings.</div>
</section>
<section class="wrap blk ders-sec" id="fk17-temizlik">
<h2>Decontamination by site of contact</h2><p class="intro">In Philadelphia in 1939, Earl Spaulding proposed classifying items for reuse by their site of contact. [[K6 s. 296]] The FDA also uses these criteria, which he later refined. [[K6 s. 296]]</p>
<table class="tbl"><thead><tr><th scope="col">Contact and class</th><th scope="col">Minimum process</th><th scope="col">If needed</th></tr></thead><tbody><tr><td>Intact skin · non-critical</td><td>Cleaning</td><td>Low-level disinfection [[K6 s. 297]]</td></tr><tr><td>Mucosa · semi-critical</td><td>Cleaning, then high-level disinfection</td><td>Sterilisation [[K6 s. 297]]</td></tr><tr><td>Sterile cavity · critical</td><td>Cleaning, then sterilisation [[K6 s. 297]]</td><td>—</td></tr></tbody></table>
<div class="viz"><div class="viz-head"><h3>Where does the instrument contact the patient?</h3></div><div data-viz="fk17_temas"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul><li><b>Non-critical items.</b> They contact intact skin rather than mucosa. [[K6 s. 297]] Because skin forms an effective barrier against most microorganisms, sterility is not essential. [[K6 s. 297]] The blood pressure cuff, walking aid and patient-controlled analgesia pump used in patient care belong to this group. [[K6 s. 297]] Environmental surfaces such as bed rails, floors and device casings can be a link in the chain of secondary transmission. [[K6 s. 297]]</li>
<li><b>Semi-critical items.</b> Instruments that contact mucosa, such as endoscopes, are cleaned and then undergo high-level disinfection. [[K6 s. 297]] In some cases sterilisation may also be required. [[K6 s. 297]]</li>
<li><b>Critical items.</b> For surgical instruments and implants that pierce the skin or enter a sterile body cavity, any microorganism poses a high risk of transmission. [[K6 s. 297]] A reusable critical instrument is cleaned and sterilised between uses. [[K6 s. 297]]</li></ul>
<h3>What does cleaning remove, and what does disinfection kill?</h3>
<p><b>Cleaning</b> is the removal of all foreign material. [[K6 s. 297]] Water, detergent and mechanical action are generally used together. [[K6 s. 297]] A medical washer or an ultrasonic bath may be used. [[K6 s. 297]] Manual cleaning is preferred for delicate instruments or where mechanical washing is not available. [[K6 s. 297–298]]</p>
<p><b>Disinfection</b> aims to destroy pathogens and kills most microorganisms. [[K6 s. 297–298]] Its range of action depends on the level used. [[K6 s. 298]]</p>
<ul><li><b>Low level.</b> It is effective against vegetative bacteria other than the causative organism of tuberculosis, and against some fungi and viruses; it does not kill endospores. [[K6 s. 298]] Examples in the book are chlorhexidine, 70% alcohol and sodium hypochlorite. [[K6 s. 298]]</li>
<li><b>High level.</b> It kills vegetative bacteria, fungi and viruses, but does not eliminate all endospores. [[K6 s. 298]] Sufficiently long contact can achieve sterilisation. [[K6 s. 298]] Glutaraldehyde and peracetic acid are examples of this group. [[K6 s. 298]]</li></ul>
<h3>Prepare three items for reuse</h3><dl class="fk17-vaka">
<dt>Can a blood pressure cuff and a bed rail be in the same group?</dt><dd>The cuff touches the patient's intact skin and is a patient care item. [[K6 s. 297]] The rail is an environmental surface and can mediate secondary transmission. [[K6 s. 297]] Both are non-critical items and require cleaning. Low-level disinfection may also be needed. [[K6 s. 297]]</dd>
<dt>An endoscope that touched mucosa at an examination has been washed. Is the minimum process complete?</dt><dd>Washing removes foreign material. [[K6 s. 297]] Because the endoscope contacts mucosa, high-level disinfection is required after cleaning. [[K6 s. 297]] At this level fungi and viruses are killed, while some endospores may remain viable. [[K6 s. 298]]</dd>
<dt>A surgical instrument will enter a sterile cavity at the next procedure. Which step changes?</dt><dd>Cleaning remains the first step. [[K6 s. 297]] Sterilisation is then required, because even a single remaining microorganism on a critical item poses a high risk of transmitting infection. [[K6 s. 297]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="fk17-sterilizasyon">
<h2>Choosing a sterilisation method</h2><p class="intro">Sterilisation destroys all forms of microbial life, including bacteria, viruses, spores and fungi. [[K6 s. 298]] Boiling and flaming do not kill all microorganisms and therefore do not meet this definition. [[K6 s. 298]]</p>
<div class="viz"><div class="viz-head"><h3>Identify the water, steam and closed chamber in the cross-section of the autoclave</h3></div><div data-viz="fk17_otoklav"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul><li><b>Pressurised steam.</b> In the autoclave, steam at about 137 °C is obtained from water boiling in a closed system at a pressure of about 35 psi (241 kPa). [[K6 s. 298]] This effective, cheap and non-toxic method is not suitable for powders, ointments, oils and heat- or moisture-sensitive devices. [[K6 s. 298]]</li>
<li><b>Dry heat.</b> A hot-air oven reaches 140–180 °C and the process can take up to 3 hours. [[K6 s. 298]] It can be used for powders, oils and glass, and does not accelerate rusting and corrosion. [[K6 s. 298]] The process is long and the high temperature may damage some devices. [[K6 s. 298]]</li>
<li><b>Gas.</b> The book lists ethylene oxide (ETO) and hydrogen peroxide gas plasma under this heading. [[K6 s. 298]] ETO, which is widely used in industry, can be applied at 50–60 °C without damaging rubber and plastics. [[K6 s. 298]] Because ETO is highly toxic and explosive, de-gassing must be carried out after the process. [[K6 s. 298]] Completing the process can take days. [[K6 s. 298]]</li>
<li><b>Gamma rays.</b> Single-use syringes, needles and intravenous sets are frequently sterilised with gamma rays. [[K6 s. 299]] The material does not become radioactive, but strong shielding is needed to protect workers. [[K6 s. 299]] The radioisotope that has to be stored, usually cobalt-60, emits gamma rays continuously and cannot be switched off. [[K6 s. 299]]</li></ul>
<h3>Why are prions considered separately?</h3><p>Prions are small proteins that cause transmissible spongiform encephalopathies. [[K6 s. 299]] One disease in this group, variant Creutzfeldt–Jakob disease (vCJD), has been of particular concern. [[K6 s. 299]] Prions are resistant to most sterilisation processes and, because of their small size, can lodge in pits on the surface of stainless steel. [[K6 s. 299]]</p>
<p>Special attention is needed for reusable instruments that touch the brain, spinal cord and posterior part of the eye, where prion concentration is highest. [[K6 s. 299]] Post-mortem examinations of patients who died of vCJD have also found high prion levels in the tonsils, appendix, spleen and gastrointestinal lymph nodes. [[K6 s. 299]] By contrast, the failure to detect vCJD prion in a cross-sectional study examining 63,007 anonymised tonsil samples suggests that the disease may be extremely rare in the population. [[K6 s. 299]]</p>
<p><b>Separate the tissue finding from the population frequency.</b> The autopsy finding shows in which tissues high prion levels may be found in people who died of the disease. [[K6 s. 299]] Examination of anonymised tonsil samples, on the other hand, addresses the question of how often this finding may be encountered in the population. [[K6 s. 299]] The absence of positive results in a large sample is considered together with the need for special attention to reusable instruments that contact at-risk tissues. [[K6 s. 299]]</p>
<h3>Match the material and the method</h3><dl class="fk17-vaka">
<dt>Which heat method can be considered for powder or oil?</dt><dd>The book gives dry heat as an option for both materials. [[K6 s. 298]] Although pressurised steam is an effective method, it cannot be used to sterilise powders, oils or ointments. [[K6 s. 298]] If dry heat is chosen, the long process time and the possibility of heat damage to equipment must be taken into account. [[K6 s. 298]]</dd>
<dt>Why can sterilisation take a long time when ETO is used for plastic and rubber?</dt><dd>ETO can sterilise these materials without damaging them, but when sterilisation is finished extra time is needed for the gas to clear. [[K6 s. 298]] What is decisive for safety is the high toxicity and explosiveness of the gas. [[K6 s. 298]]</dd>
<dt>Which must staff protect themselves from, the irradiated intravenous set or the radiation source?</dt><dd>The set itself does not become radioactive. [[K6 s. 299]] The need for protection arises because the people carrying out the process may be exposed to the gamma rays emitted by the source. [[K6 s. 299]] Because the source cannot be switched off, shielding and storage of the radioisotope are considered together. [[K6 s. 299]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="fk17-ambalaj">
<h2>Reuse and packaging marks</h2><p class="intro">Universal precautions are based on the assumption that every patient may be a source of infection. [[K6 s. 299]] The aim is to prevent unprotected contact with blood, other body fluids, non-intact skin and mucosa, both between staff and patient and from patient to patient. [[K6 s. 299]]</p>
<table class="tbl"><thead><tr><th scope="col">Packaging wording</th><th scope="col">Meaning</th></tr></thead><tbody><tr><td>Single patient, multiple use</td><td>More than one procedure on the same patient. [[K6 s. 300]]</td></tr><tr><td>Do not reuse</td><td>One procedure on one patient. [[K6 s. 300]]</td></tr><tr><td>Sterile</td><td>The device has been sterilised. [[K6 s. 300]]</td></tr><tr><td>Expiry date</td><td>Not to be used after the stated date. [[K6 s. 300]]</td></tr></tbody></table>
<div class="viz"><div class="viz-head"><h3>Read the label on the packaging</h3></div><div data-viz="fk17_ambalaj"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>This approach has encouraged greater use of single-use equipment. [[K6 s. 299]] Reprocessing is given particular attention when expensive items such as fibreoptic endoscopes and specialised surgical instruments must be reused. [[K6 s. 299]]</p>
<p><b>Separate the two dates.</b> It must be stated when the device was cleaned, disinfected or sterilised. [[K6 s. 299]] An expiry date should also indicate how long the item remains sterile. [[K6 s. 299]]</p>
<h3>Four separate decisions when reading the packaging</h3><ul>
<li><b>A new procedure on the same patient.</b> The wording "single patient, multiple use" permits use in more than one intervention on the same patient. [[K6 s. 300]] This permission does not apply once you move on to another patient. [[K6 s. 300]]</li>
<li><b>Single procedure.</b> The "do not reuse" mark indicates one use, or a single procedure on a single patient. [[K6 s. 300]] The fact that a second intervention will be performed on the same patient does not turn this mark into permission for multiple use. [[K6 s. 300]]</li>
<li><b>Having been processed.</b> The "sterile" mark states that the device has undergone a sterilisation process. [[K6 s. 300]] Permission for reuse carries a separate meaning on the packaging. [[K6 s. 300]]</li>
<li><b>Period of use.</b> The expiry mark states that the device should not be used after the stated date. [[K6 s. 300]] For reprocessed items, check both the processing date and the date until which the item remains sterile. [[K6 s. 299]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk17-p1"><h2>Part I · Multiple true–false</h2><p>Judge each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="fk17-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk17-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk17-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk17-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>You suspect the CO₂ reading from the gas analyser in the operating theatre may be inaccurate. What reference do you use to check the device? How do you interpret the differences between measurements, and what do you do when you suspect a fault?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Start with a known concentration. [[K6 s. 296]] In the book's example the reference gas contains exactly 5% CO₂. [[K6 s. 296]]</li><li>Compare the mean of the repeated measurements with the reference, and the individual measurements with one another. [[K6 s. 295]]</li><li>An error that stays constant when the input changes suggests zero drift; an error that changes in proportion to the input suggests sensitivity drift. [[K6 s. 296]]</li><li>Withdraw the faulty device immediately, record the circumstances and report to clinical engineering. [[K6 s. 291]] The device cannot be reused until repair and engineering checks are complete. [[K6 s. 291]]</li></ol>
<div class="note plain"><b>Draw it.</b> Draw the reference response with input on the horizontal axis and output on the vertical axis. Show zero drift as a parallel shift and sensitivity drift as a change in slope. [[K6 s. 296]]</div>
<h3>Follow-up questions</h3><ul><li>In an oxygen tank with two independent quantity gauges, which single point of failure remains?</li><li>How is the soft limit in an infusion pump distinguished from the hard limit?</li><li>What is the minimum treatment required after cleaning an endoscope that has been in contact with a mucous membrane?</li></ul></section>
<section class="wrap blk ders-sec" id="fk17-ozet"><h2>Summary</h2><ul class="ozet"><li>The service date, the circumstances of faults and the competence of staff must be traceable. [[K6 s. 291–292]]</li><li>When looking for a single point of failure, consider failure of the measuring system and failure of the supply itself. [[K6 s. 293]]</li><li>Calibration uses a known input; zero drift and sensitivity drift may be found together. [[K6 s. 296]]</li><li>Contact with intact skin, mucosa and a sterile cavity determines the minimum level of reprocessing. [[K6 s. 297]]</li><li>Pressurised steam, ETO and gamma rays are sterilisation options for different materials. [[K6 s. 298–299]] [[K6 s. 301]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="17"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/16">← Blood flow measurement: indicator dilution, thermodilution and Doppler</a><a href="#/dersler/fizik/18">Next: Basics of electricity and the Wheatstone bridge →</a></nav></section>`
};
