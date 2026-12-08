VERI.sorular = VERI.sorular || {};
VERI.sorular['fk21a-1'] = {
  no: 1, kok: 'Capacitor structure, energy, and AC/DC behaviour', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 345–347]]',
  onermeler: [
    { t: 'In a parallel-plate capacitor, capacitance falls as the distance between the plates decreases.', d: false, n: 'Capacitance increases as the plate area increases and as the distance between the plates decreases. [[K6 s. 346]]' },
    { t: 'The electrical energy stored in a capacitor is proportional to the square of the applied voltage (E = ½·C·V²).', d: true, n: 'The stored energy is calculated as E = ½·C·V² = ½·Q·V. [[K6 s. 347]]' },
    { t: 'A fully charged capacitor blocks continuous current flow in a direct current (DC) circuit.', d: true, n: 'Because the dielectric is an insulator, a capacitor blocks DC; in an AC circuit, however, current can pass depending on frequency and capacitance. [[K6 s. 347]]' },
    { t: 'During normal operation, electrons cross the dielectric layer directly to the opposite plate.', d: false, n: 'The dielectric is an insulator; electrons cannot cross this gap, and in practice only very slow leakage through the casing or dielectric can occur. [[K6 s. 347]]' },
    { t: 'When a capacitor is disconnected from the charging circuit and connected to a load, it discharges and its stored charge falls over time.', d: true, n: 'When a charged capacitor is connected into a circuit, it discharges as electrons flow from the negative plate through the circuit to the positive plate. [[K6 s. 346–347]]' },
  ],
};
VERI.sorular['fk21a-2'] = {
  no: 2, kok: 'External defibrillator circuit and AED safety', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 347–349]]',
  onermeler: [
    { t: 'The capacitor in an external defibrillator is charged directly from the AC mains without a rectifier.', d: false, n: 'The step-up transformer increases the voltage, and the rectifier provides the direct current needed to charge the capacitor. [[K6 s. 348]]' },
    { t: 'The inductor in the circuit lengthens the capacitor discharge time to about 3 milliseconds.', d: true, n: 'The inductor extends the discharge to ≈ 3 ms, so that ≈ 30 A passes through the chest during discharge. [[K6 s. 348]]' },
    { t: 'In internal defibrillators, a lower voltage is sufficient to deliver the same energy to the heart.', d: true, n: 'With direct application to the heart, the high resistance of the skin is removed from the current path. [[K6 s. 348]]' },
    { t: 'In automated external defibrillators, incorrect electrode placement can cause skin burns.', d: true, n: 'Incorrectly placed electrodes can cause burns; in addition, staff touching the patient or a conductive bed are at risk of electric shock. [[K6 s. 348–349]]' },
    { t: 'The switch to self-adhesive pads has improved staff safety.', d: true, n: 'The switch to adhesive pads has improved staff safety, positioning accuracy and skin contact, and has reduced burns. [[K6 s. 348]]' },
  ],
};
VERI.sorular['fk21a-3'] = {
  no: 3, kok: 'Biphasic waveform, synchronisation, and the ICD', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 349–351]]',
  onermeler: [
    { t: 'A biphasic defibrillator passes current through the heart in opposite directions, achieving the same effect with a lower peak current and less energy.', d: true, n: 'Bidirectional current achieves the same effect with a lower peak current and less energy. [[K6 s. 349–350]]' },
    { t: 'In ventricular fibrillation, the shock must be synchronised to the ECG R wave.', d: false, n: 'In VF, the shock does not need to be timed to the R wave. [[K6 s. 350]] Synchronisation to the R wave is required in other arrhythmias such as atrial fibrillation, flutter and VT. [[K6 s. 350–351]]' },
    { t: 'An implantable cardioverter defibrillator must always attempt anti-tachycardia pacing before delivering a shock.', d: false, n: 'When the ICD detects a dangerous ventricular arrhythmia, it may deliver a shock immediately according to its programmed algorithm, or move on to a shock if ATP fails. [[K6 s. 349]]' },
    { t: 'The only situation requiring replacement of the ICD generator is lead dislodgement.', d: false, n: 'The ICD pulse generator is usually replaced about every 5 years, and repeated discharges can deplete the battery early. [[K6 s. 349]]' },
    { t: 'The most common indication for an ICD for primary prevention is poor left ventricular function due to ischaemic heart disease (left ventricular ejection fraction below 30%).', d: true, n: 'Table 21.1 lists the most common indication for primary prevention as a left ventricular ejection fraction below 30% due to ischaemic heart disease (energy 25–40 J). [[K6 s. 351]]' },
  ],
};

(function () {
  const nav = [
    ['kapasitans', 'Capacitance'], ['enerji', 'Charge and energy'], ['devre', 'Defibrillator circuit'], ['ped', 'Pads and safety'], ['icd', 'Implanted device'],
    ['dalga', 'Waveform and timing'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
  ];
  function sekil(ad, baslik, alt) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk21a_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  }
  SAYFALAR['dersler/fizik/21a'] = {
    grup: 'dersler', eyebrow: 'Physics · Chapter 21 · Lesson 21a', baslik: 'Capacitance and defibrillators',
    lede: 'A capacitor stores electrical energy as charge and releases it rapidly when connected into a circuit. [[K6 s. 345–347]] External and implantable defibrillators use this controlled discharge to reset the myocardium. [[K6 s. 347–350]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk21a-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk21a-kapasitans">
<h2>How is charge held between two plates?</h2>
<p class="intro">A capacitor is a charge-storing device made of two or more parallel metal plates separated by an insulating dielectric such as air, paper, wax or porcelain. [[K6 s. 345]]</p>
${sekil('plaka', 'Field between two plates, electron flow in the external circuit', 'Select, in turn, the phases of charging, disconnection from the source and connection to the external circuit. [[K6 s. 345–347]]')}
<p>When a direct voltage is applied, the flow of electrons to the plates is called the <b>charging current</b>. [[K6 s. 345]] The plate that collects electrons becomes negatively charged, while the opposite plate has an equal deficit of electrons and therefore a positive charge. [[K6 s. 345]] When the voltage between the plates reaches the voltage applied by the source, the capacitor is fully charged and the charging current stops. [[K6 s. 345–346]]</p>
<p>As the plates charge, an electrostatic field develops across the dielectric, and the electrons on the negative plate are attracted to the positive plate. [[K6 s. 347]] Because they cannot cross the insulator between them, an ideal capacitor disconnected from the external circuit can hold its charge indefinitely. [[K6 s. 347]] In a real capacitor, there is very slow charge leakage through the casing or the dielectric. [[K6 s. 347]]</p>
${sekil('gerilim', 'Source first, then external circuit', 'The voltage–time plot is schematic and does not show the duration of the phases numerically. [[K6 s. 346–347]]')}
<p><b>Read the graph.</b> The vertical axis shows the voltage between the two plates. [[K6 s. 346–347]] In the rising section, the source is connected and charge accumulates. [[K6 s. 345–346]] At the peak of the curve, the plate voltage has reached the source voltage. [[K6 s. 346]] The falling section shows the phase in which the capacitor is connected to a load. [[K6 s. 346–347]]</p>
<p><b>Follow the discharge path.</b> When you join the charged plates with an external circuit, electrons leave the negative plate and travel through the circuit to the positive plate. [[K6 s. 346]] The plate voltage that rose during charging falls during discharge, and the charge remaining in the capacitor decreases. [[K6 s. 346–347]]</p>
</section>

<section class="wrap blk ders-sec" id="fk21a-enerji">
<h2>Capacitance, charge and energy</h2>
<p class="intro">Capacitance describes the charge that can be stored per volt applied, and is measured in farads (F). [[K6 s. 345–347]]</p>
${sekil('kapasitor', 'Stored energy as voltage changes', 'Move the slider and observe how, in the same capacitor, charge and energy respond differently to voltage. The 28.8 µF capacitor is an example derived from the book\'s values. [[K6 s. 346–348]]')}
<ul>
<li><b>Area.</b> Capacitance increases as the plate area increases. [[K6 s. 346]]</li>
<li><b>Separation.</b> With other properties unchanged, bringing the plates closer together increases capacitance. [[K6 s. 346]]</li>
<li><b>Insulator.</b> For the same plate area and separation, capacitance also depends on the properties of the dielectric between the plates. [[K6 s. 345–346]]</li></ul>
<div class="card fk21a-hesap"><h3>From voltage to charge, from charge to energy</h3>
<p><i>Q</i> is the charge in coulombs, <i>V</i> the plate voltage in volts and <i>C</i> the capacitance in farads. [[K6 s. 345–347]] Since <i>C</i> = <i>Q</i>/<i>V</i>, the charge stored at full charge is <i>Q</i> = <i>C</i>·<i>V</i>. [[K6 s. 346–347]]</p>
<p>The stored energy in joules is <i>E</i> = ½<i>C</i>·<i>V</i><sup>2</sup>, or equivalently ½<i>Q</i>·<i>V</i>. [[K6 s. 347]] For the calculation in the figure, if a capacitor storing 360 J at 5000 V is chosen, <i>C</i> = 2 × 360 / 5000<sup>2</sup> = 28.8 µF. [[K6 s. 347–348]] For the same capacitor at 3000 V, the charge is 0.0864 C and the energy is 129.6 J. [[K6 s. 346–348]]</p></div>
<details><summary>Does the same voltage mean the same charge in every capacitor?</summary><p>If two capacitors are connected to the same source and fully charged, the plate voltage of both equals the source voltage. [[K6 s. 345–346]] However, the device with the larger capacitance holds more charge for each volt. [[K6 s. 346–347]] For this reason, the energy it stores at the same voltage is also greater. [[K6 s. 347]]</p></details>
<div class="cols"><div class="card"><h3>Direct and alternating current</h3><p>In a direct current circuit, once the initial charging current has ceased, the capacitor blocks continuous current. [[K6 s. 345–347]] In an alternating current circuit, some current can pass, and the amount depends on both frequency and capacitance. [[K6 s. 347]]</p></div>
<div class="card"><h3>Use in power supplies</h3><p>The power supply of many electronic devices contains large capacitors. [[K6 s. 347]] When the mains supply is interrupted, the stored charge is released in a controlled way, powering the device until the supply returns. [[K6 s. 347]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="fk21a-devre">
<h2>Charging and discharge circuits of the external defibrillator</h2>
<p class="intro">A defibrillator delivers a controlled electrical charge, and the size of the shock is expressed in units of energy. [[K6 s. 347]] The purpose of the current through the heart is to depolarise a critical mass of myocardium, terminating the arrhythmia and allowing the sinoatrial node to regain its role as the natural pacemaker. [[K6 s. 347]]</p>
${sekil('devre', 'From 240 V AC mains to 30 A through the chest', 'Move the switch and trace the closed path of the current. [[K6 s. 348]]')}
${sekil('defib3b', 'Charging and biphasic discharge in a defibrillator cross-section', 'Drag the scene to rotate it. Compare the field between the plates and the direction of current between the pads in the two phases. The motion is slowed down. [[K6 s. 346–350]]')}
<div class="cols"><div class="card"><h3>Charging side</h3>
<p>There are two differences between the 240 V alternating voltage from the mains and the supply needed to charge the capacitor. [[K6 s. 348]] The step-up transformer raises the voltage to the range of 3000–5000 V, and the rectifier provides direct current for charging. [[K6 s. 348]] When the large capacitor has been charged to the set voltage, the energy is ready to be discharged through the paddles. [[K6 s. 348]]</p></div>
<div class="card"><h3>Discharge side</h3><p>In the book's example of an external circuit, the typical energy is 360 J. [[K6 s. 348]] The inductor in the discharge path slows the discharge, so that about 30 A passes through the chest during a discharge lasting about 3 milliseconds. [[K6 s. 348]] In this example, stored energy is measured in joules, current through the chest in amperes and discharge duration in milliseconds. [[K6 s. 348]]</p></div></div>
<p><b>Why does the chest wall matter?</b> For a given applied voltage, tissue resistance determines the magnitude of the current passing through the tissue. [[K6 s. 347]] With external application, the path between the electrodes and the heart includes the skin. [[K6 s. 347–348]] With an internal defibrillator, the high skin resistance is removed from the path, so a much lower voltage is sufficient to deliver the same energy to the heart. [[K6 s. 348]]</p>
<p><b>Wearable device.</b> Vest-type defibrillators have been developed for patients at short-term risk of a potentially life-threatening arrhythmia. [[K6 s. 348]]</p>
</section>

<section class="wrap blk ders-sec" id="fk21a-ped">
<h2>Chest contact and AED safety</h2>
<p class="intro">An external shock is delivered through two paddles held on the chest or through contact electrodes that adhere to the skin. [[K6 s. 348]] The position of the electrode and the degree of skin contact can affect the success of the shock. [[K6 s. 347–348]]</p>
${sekil('defib', 'External unit, cable and pads', 'Follow the cables from the unit to the contact electrodes and tap the numbers. [[K6 s. 348]]')}
<p>The use of self-adhesive pads instead of hand-held paddles has improved placement accuracy and the quality of skin contact. [[K6 s. 348]] Staff safety has also improved, and skin burns have become less frequent. [[K6 s. 348]] The book reports that, with this change, the proportion of energy transferred to the tissue has also decreased. [[K6 s. 348]]</p>
<p><b>Automated external defibrillator (AED).</b> Automation allows users with limited experience to carry out a life-saving intervention. [[K6 s. 348]] Besides hospitals and ambulances, the book gives public places such as airports and shopping centres as examples. [[K6 s. 348]]</p>
<ul><li><b>Burns.</b> If the electrode is incorrectly placed, a burn can occur on the patient's skin. [[K6 s. 349]]</li>
<li><b>Staff receiving a shock.</b> Contact may be directly with the patient or through a bed or other conductive object touching the patient. [[K6 s. 349]]</li>
<li><b>Rhythm misclassification.</b> A shock delivered after an arrhythmia is misdiagnosed can induce ventricular fibrillation. [[K6 s. 349]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="fk21a-icd">
<h2>How does the implantable cardioverter defibrillator monitor the rhythm?</h2>
<p class="intro">The implantable cardioverter defibrillator (ICD) is a small, battery-powered pulse generator used in patients at high risk of sudden cardiac death from ventricular fibrillation (VF) or ventricular tachycardia (VT). [[K6 s. 349]]</p>
${sekil('icd', 'When a ventricular arrhythmia is detected', 'Change the programmed response to compare an immediate shock with an initial attempt at pacing. [[K6 s. 349]]')}
<p>The generator is usually placed in the pre-pectoral fascia. [[K6 s. 349]] One or more electrode leads run through the venous system into the right heart chambers, and the device monitors the heart rhythm continuously through these leads. [[K6 s. 349]]</p>
<p>When a dangerous ventricular arrhythmia is detected, the device may deliver a shock immediately, or it may try to terminate the arrhythmia with anti-tachycardia pacing (ATP), which paces the heart at a rate faster than the tachycardia. [[K6 s. 349]] If ATP fails, the device delivers a shock. [[K6 s. 349]] The intervention algorithm is usually programmed at implantation, and its specificity for discriminating rhythms can be readjusted as the patient's clinical condition changes. [[K6 s. 349]]</p>
<p>In patients at high risk of VF, the advantage of the ICD over an external defibrillator is that it can deliver the life-saving intervention without delay; it is therefore more effective in these patients. [[K6 s. 349]] The pulse generator usually needs to be replaced about every five years. [[K6 s. 349]]</p>
<ul><li><b>Inappropriate shock.</b> Damage to the lead, misclassification of an atrial arrhythmia or, occasionally, external interference can cause shocks that produce pain and distress in the patient. [[K6 s. 349]]</li>
<li><b>Repeated discharge.</b> The myocardium may suffer permanent damage, and if the battery is depleted early the device may fail. [[K6 s. 349]]</li>
<li><b>Long term.</b> The surface of the electrodes may become coated with tissue, the electrodes may become displaced or, in extreme cases, cause myocardial laceration. [[K6 s. 349]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="fk21a-dalga">
<h2>Monophasic and biphasic waveforms, and types of defibrillator</h2>
<p class="intro">A biphasic waveform passes current through the heart in two directions, achieving the same defibrillation effect with a lower peak current and energy. [[K6 s. 349–350]]</p>
${sekil('dalga', 'Monophasic and biphasic current–time waveforms', 'Compare the schematic waveforms one by one or overlaid. In the book\'s example curve, the monophasic discharge (200 J) peaks at ≈ 45 A; the biphasic discharge (150 J) starts at ≈ 30 A, reverses to ≈ −15 A at ≈ 5 ms and ends at ≈ 10 ms. [[K6 s. 350]]')}
<p>A monophasic defibrillator works by discharging the capacitor in a single direction. [[K6 s. 349]] The <b>biphasic</b> method, developed initially to prolong battery life and reduce myocardial damage in ICDs, is now also common in external devices. [[K6 s. 349]] Advanced devices estimate body impedance and adjust the shock voltage accordingly; combined with a biphasic waveform, this reduces the likelihood of myocardial damage. [[K6 s. 350]]</p>
<p><b>Read the curve.</b> The horizontal axis shows time and the vertical axis the current through the heart. [[K6 s. 349–350]] The monophasic curve stays on one side of the time axis, whereas the second part of the biphasic curve crosses to the opposite side of the axis. [[K6 s. 349–350]] This crossing shows that the current changes direction within the same shock. [[K6 s. 349–350]] When comparing peak currents, look at the greatest distance of each curve from the zero line. [[K6 s. 350]]</p>
<p><b>Synchronisation.</b> In ventricular fibrillation, the shock does not need to be matched to a specific moment in the cardiac cycle. [[K6 s. 350]] The book states that in other arrhythmias the device is programmed to deliver the shock <b>synchronised with the R wave on the ECG</b>. [[K6 s. 350]] If the timing is wrong, the intervention may fail, or the shock may trigger a more serious arrhythmia, including ventricular fibrillation. [[K6 s. 350]]</p>
<p><b>Read the table.</b> In the first two rows, the shock can be delivered externally with the same equipment, but the indication and energy range differ. [[K6 s. 350–351]] The elective group includes DC cardioversion synchronised with the R wave for atrial fibrillation, atrial flutter and ventricular tachycardia. [[K6 s. 350–351]] Direct application during cardiac surgery and the permanently implanted device are shown in separate rows. [[K6 s. 351]]</p>
<div class="tbl-wrap"><table class="tbl fk21a-tablo"><caption>Table 21.1 · Types of defibrillator, their indications and energy levels [[K6 s. 350–351]]</caption><thead><tr><th>Type</th><th>Indication</th><th>Route of application</th><th>Energy (J)</th></tr></thead><tbody>
<tr><th scope="row">Emergency defibrillator</th><td data-alan="Endikasyon">Any arrhythmia causing haemodynamic compromise</td><td data-alan="Uygulama">External pad / paddle</td><td data-alan="Enerji">200–360 J [[K6 s. 350]]</td></tr>
<tr><th scope="row">Elective synchronised DC cardioversion</th><td data-alan="Endikasyon">Atrial fibrillation, atrial flutter, ventricular tachycardia</td><td data-alan="Uygulama">External pad / paddle</td><td data-alan="Enerji">50–360 J [[K6 s. 350–351]]</td></tr>
<tr><th scope="row">Direct to the heart</th><td data-alan="Endikasyon">During cardiac surgery</td><td data-alan="Uygulama">Internal paddles</td><td data-alan="Enerji">5–50 J [[K6 s. 351]]</td></tr>
<tr><th scope="row">Implanted (ICD)</th><td data-alan="Endikasyon">Primary prevention: most commonly left ventricular ejection fraction below 30% in ischaemic heart disease · Secondary prevention: most commonly patients who have had VT/VF with haemodynamic compromise or poor left ventricular function</td><td data-alan="Uygulama">Implanted like a normal pacemaker</td><td data-alan="Enerji">25–40 J [[K6 s. 351]]</td></tr>
</tbody></table></div>
<p><b>Distinguish the two patient groups in the ICD row.</b> In the book's example of primary prevention, selection is based on left ventricular dysfunction due to ischaemic heart disease. [[K6 s. 351]] In the example of secondary prevention, the patient has previously had VT or VF, and the assessment includes haemodynamic compromise or poor left ventricular function. [[K6 s. 351]] The table gives the most common examples and refers the reader to the NICE guideline for the full list of indications. [[K6 s. 351]]</p>
</section>

<section class="wrap blk ders-sec" id="fk21a-p1"><h2>Part I · True or false?</h2><p>Assess each statement independently.</p>
<div data-viz="mtf" data-q="fk21a-1"></div><div data-viz="mtf" data-q="fk21a-2"></div><div data-viz="mtf" data-q="fk21a-3"></div></section>

<section class="wrap blk ders-sec" id="fk21a-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Clinical measurement and equipment</h3><p>Describe the electrical circuit of an external defibrillator in terms of its main components. Why does the circuit contain a rectifier and an inductor, and what advantage does a biphasic waveform offer over a monophasic one? [[K6 s. 348–350]]</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li><b>Power and voltage preparation.</b> The 240 V AC mains voltage is raised to 3000–5000 V by a step-up transformer and converted to DC by passing through a rectifier. [[K6 s. 348]]</li>
<li><b>Energy storage.</b> A large capacitor stores charge and holds the typical 360 J of energy (<i>E</i> = ½<i>CV</i>²) ready for discharge. [[K6 s. 347–348]]</li>
<li><b>Role of the inductor.</b> The inductor in the discharge path extends the discharge to ≈ 3 ms, allowing a controlled current of ≈ 30 A to flow through the chest. [[K6 s. 348]]</li>
<li><b>Biphasic waveform.</b> The current changes direction, and the peak current and energy needed for the same effect are reduced. [[K6 s. 349–350]] In advanced devices, the voltage is also adjusted according to the impedance estimate. [[K6 s. 350]]</li>
<li><b>Timing and safety.</b> Except in VF, synchronisation to the R wave is essential; adhesive pads improve contact and staff safety. [[K6 s. 348]] [[K6 s. 350]]</li>
</ol>
<p class="note"><b>Draw.</b> Draw the defibrillator circuit, consisting of a rectifier + 3000–5000 V source on the charging side, a switchable capacitor in the middle, and an inductor, pad switch and patient pads on the discharge side, together with the biphasic current–time curve. [[K6 s. 348]] [[K6 s. 350]]</p>
<p><b>Additional questions.</b> Which three factors determine capacitance? State the energy ranges for emergency defibrillation, elective cardioversion, internal defibrillation and ICD shocks. By what mechanisms can an ICD deliver an inappropriate shock? [[K6 s. 346]] [[K6 s. 349–351]]</p></section>

<section class="wrap blk ders-sec" id="fk21a-ozet"><h2>Summary</h2><ul class="ozet">
<li>A capacitor stores charge as <i>Q</i> = <i>C</i>·<i>V</i> and energy as <i>E</i> = ½<i>CV</i>² = ½<i>QV</i>; it blocks DC and passes AC depending on frequency and capacitance. [[K6 s. 346–347]]</li>
<li>An external defibrillator uses a capacitor charged to 3000–5000 V DC and an inductor that slows the discharge to ≈ 3 ms (≈ 30 A, typically 360 J). [[K6 s. 348]]</li>
<li>Compared with paddles, self-adhesive pads improve staff safety and skin contact and reduce burns. [[K6 s. 348]]</li>
<li>Biphasic defibrillation delivers current in both directions with a lower peak current; advanced devices adjust the voltage according to body impedance. [[K6 s. 349–350]]</li>
<li>Except in VF, the shock must be synchronised with the R wave; internal paddles use 5–50 J and ICDs 25–40 J. [[K6 s. 350–351]]</li>
</ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="21a"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/20">← Electric shock, earthing, microshock and electrosurgery</a><a href="#/dersler/fizik/21b">Next: Biological potentials: ECG, EMG, EEG and pacemakers →</a></nav></section>`,
  };
})();
