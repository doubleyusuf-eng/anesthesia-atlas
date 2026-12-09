VERI.sorular = VERI.sorular || {};
(() => {
  const soru = (no, kok, kaynak, onermeler) => ({
    no, kok, kaynak, kagit: 'Paper B · Resuscitation', onermeler: onermeler.map(([t,d,n]) => ({t,d,n}))
  });
  VERI.sorular['rs02b-1'] = soru(1,'Electrical therapy','[[K7 s. 2393–2397]]',[
    ['In polymorphic VT the shock is synchronised with the QRS.',false,'Polymorphic VT is shocked without synchronisation, like VF. [[K7 s. 2397]]'],
    ['For atrial flutter, an initial 50–100 J may be sufficient.',true,'The book gives this range for flutter and paroxysmal supraventricular tachycardia. [[K7 s. 2394]]'],
    ['A second shock is routinely given immediately after the first shock.',false,'After a single shock, return to compressions immediately. [[K7 s. 2394]]'],
    ['During a biphasic shock the current changes direction.',true,'Energy is delivered in two directions, and similar success can be achieved with lower energy. [[K7 s. 2393–2394]]'],
    ['The energy required for successful defibrillation can be calculated precisely from body size.',false,'No precise relationship between energy requirement and body size has been shown. [[K7 s. 2393]]']
  ]);
  VERI.sorular['rs02b-2'] = soru(2,'Getting drugs into the circulation','[[K7 s. 2398–2399]]',[
    ['During CPR, delivery of a peripherally administered drug to the heart may be delayed by 1–2 min.',true,'Reduced peripheral blood flow slows the transport of the drug. [[K7 s. 2398]]'],
    ['In the proximal tibia the needle is directed towards the epiphyseal plate.',false,'The needle is directed away from the growth plate. [[K7 s. 2398–2399]]'],
    ['Blood can be given by the intraosseous route.',true,'The medullary sinusoids open into the systemic venous circulation and allow blood infusion. [[K7 s. 2398]]'],
    ['In an adult, a 20 mL fluid bolus can be given after peripheral administration of a drug.',true,'The bolus can be used together with elevation of the limb or on its own. [[K7 s. 2398]]'],
    ['Sodium bicarbonate is among the drugs that can be given through the endotracheal tube.',false,'The book excludes bicarbonate from endotracheal administration. [[K7 s. 2399]]']
  ]);
  VERI.sorular['rs02b-3'] = soru(3,'Pacing and special situations','[[K7 s. 2403–2405]]',[
    ['A wide QRS complex following a pacing spike is sufficient to prove mechanical capture.',false,'Mechanical response is confirmed by an improvement in pulse or blood pressure. [[K7 s. 2404]]'],
    ['The carbon dioxide produced after bicarbonate crosses the blood–brain barrier easily.',true,'The movement of carbon dioxide into the cell can explain intracellular acidosis in hypercapnia. [[K7 s. 2403]]'],
    ['In a pregnant patient, fetal monitoring is postponed during CPR.',true,'According to the book, fetal monitoring is not attempted during CPR; the priority is CPR and relief of aortocaval compression. [[K7 s. 2405]]'],
    ['A pericardial effusion can make transcutaneous capture more difficult.',true,'An effusion can increase transthoracic impedance. [[K7 s. 2404]]'],
    ['A precordial thump delivers about 5–10 J of mechanical energy to the heart.',true,'Spontaneous circulation rarely returns with this low-energy intervention. [[K7 s. 2405]]']
  ]);

  const nav = [
    ['erken','Early shock'],['ritim','Rhythm and energy'],['arrest','Arrest cycle'],['yol','Drug route'],
    ['ilac','Drugs'],['destek','Electrolytes and fluids'],['pac','Temporary pacing'],['gebe','Pregnancy'],
    ['p1','Part I'],['p2','Part II'],['ozet','Summary']
  ];
  const sekil = (id, baslik) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs02b_${id}"></div><p class="viz-cap" aria-live="polite"></p></div>`;
  const kart = (ad, ...satirlar) => `<article class="card rs02b-kart"><h3>${ad}</h3>${satirlar.map(s=>'<p>'+s+'</p>').join('')}</article>`;
  const ilaclar = [
    kart('Adenosine',
      'It slows conduction in the AV node and helps in the diagnosis or treatment of narrow-complex tachycardia, stable SVT, or wide-complex tachycardia of supraventricular origin. [[K7 s. 2395]]',
      'In adults, give a 6 mg IV bolus over 1–3 s, followed by 12 mg if needed. [[K7 s. 2395]] In a child the starting dose is 0.1–0.2 mg/kg, subsequent doses are doubled, and a single dose is at most 12 mg. [[K7 s. 2395]]',
      'Vasodilatation may lower blood pressure; angina, bronchospasm and proarrhythmia are theoretical risks. [[K7 s. 2395]] It interacts with theophylline and dipyridamole. [[K7 s. 2395]]'),
    kart('Atropine',
      'Parasympathetic blockade increases the rate and automaticity of the sinus node and conduction through the AV node. [[K7 s. 2395]] It may be considered in symptomatic bradycardia and AV block, and is not used in infranodal Mobitz II block. [[K7 s. 2395]]',
      'In the table the adult dose is 0.5–1 mg, the repeat interval 3–5 min, and the total upper limit 3 mg. [[K7 s. 2395]] In a child give 0.02 mg/kg (minimum 0.1 mg), which may be repeated at five-minute intervals up to a total of 0.5 mg in a child and 1 mg in an adolescent. [[K7 s. 2395]]'),
    kart('Adrenaline (epinephrine)',
      'The alpha effect increases myocardial and cerebral blood flow; the beta effect can increase myocardial work and may reduce subendocardial perfusion and cerebral flow. [[K7 s. 2395]] VF/VT, electromechanical dissociation, ventricular asystole, severe bradycardia unresponsive to atropine or pacing, and severe hypotension are listed in the table. [[K7 s. 2395]]',
      'In arrest an adult receives 1 mg and a child 0.01 mg/kg IV, and the same dose is repeated every 3–5 min if needed. [[K7 s. 2395]] In the severe hypotension row, the adult infusion is titrated up from 0.03 µg/kg/min according to response, and the paediatric starting dose is given as 1 µg/kg. [[K7 s. 2395]]',
      'For infusion, 1 mg in 250 mL of 5% dextrose or normal saline gives a concentration of 4 µg/mL. Titrate the infusion to response using 1–4 µg/min in an adult and 0.1–1 µg/kg/min in a child. [[K7 s. 2395]] In the table the tracheal dose is 2–2.5 mg in an adult and 0.1 mg/kg in a child, and a high dose in an adult (0.1 mg/kg) is described only after standard therapy has failed. [[K7 s. 2395]]'),
    kart('Lidocaine',
      'It reduces automaticity by slowing phase 4 depolarisation, suppresses conduction in re-entry pathways and raises the VF threshold. [[K7 s. 2395]] It shortens the action potential and the effective refractory period, and reduces the difference in action potential duration between normal and ischaemic tissue. [[K7 s. 2395]]',
      'The table describes its use after ROSC in shock-responsive VT and ventricular premature beats, and reports lower efficacy than amiodarone in out-of-hospital VF/pulseless VT. [[K7 s. 2395]] The same book\'s arrest algorithm, however, shows lidocaine as an alternative to amiodarone in refractory VF/pulseless VT. [[K7 s. 2401–2402]]',
      'In the table the initial dose is 1–1.5 mg/kg in an adult and 1 mg/kg in a child, repeated every 5–10 min at 0.5–1.5 mg/kg, with a total limit of 3 mg/kg. [[K7 s. 2395]] After infarction or successful resuscitation the infusion is 20–50 µg/kg/min (2–4 mg/min in most adults); the example solution is 1 g in 500 mL of 5% dextrose (2 mg/mL), and the therapeutic blood level is 1.5–6 µg/mL. [[K7 s. 2395]]'),
    kart('Vasopressin',
      'By directly stimulating the V₁ receptor it provides peripheral vasoconstriction independent of the adrenergic system, with a half-life of 10–20 min. [[K7 s. 2396]] Bleeding oesophageal varices, shock-refractory VF in adults, and circulatory support in vasodilatory septic shock are listed in the table. [[K7 s. 2396]]',
      'In an adult, 40 units IV are given once only; it is not recommended in children. [[K7 s. 2396]] Although it may be considered alone or with adrenaline, its superiority as a substitute for adrenaline in arrest has not been shown. [[K7 s. 2396]]'),
    kart('Procainamide',
      'It suppresses atrial and ventricular arrhythmias and can be used in AF/flutter, atrial arrhythmia with pre-excitation and a rapid ventricular response, and wide-complex tachycardia in which SVT cannot be distinguished from VT. [[K7 s. 2396]]',
      'In an adult start at 20 mg/min, and stop the loading infusion when the arrhythmia is suppressed, hypotension develops, the QRS widens by more than 50%, or a total of 17 mg/kg is reached. [[K7 s. 2396]] In an emergency 50 mg/min may be used up to the same upper limit; maintenance is 1–4 mg/min. [[K7 s. 2396]] In a child the 15 mg/kg loading dose is spread over 30–60 min. [[K7 s. 2396]]',
      'A bolus can be toxic; it is not used in tricyclic antidepressant or other antiarrhythmic overdose, in patients with a pre-existing prolonged QT interval, or in torsades de pointes. [[K7 s. 2396]] In children avoid routine combination with QT-prolonging drugs, and monitor blood levels in renal impairment or if an infusion above 3 mg/min exceeds 24 h. [[K7 s. 2396]]'),
    kart('Amiodarone',
      'It acts through sodium, potassium and calcium channels and alpha and beta receptors. [[K7 s. 2396]] It can be used in SVT with an accessory pathway, unstable VT/VF, stable or polymorphic VT, and wide-complex tachycardia of uncertain origin. [[K7 s. 2396]] It is listed in AF/flutter with heart failure or pre-excitation, and as an adjunct to cardioversion in refractory PSVT, atrial tachycardia or AF. [[K7 s. 2396]]',
      'In pulseless VT/VF the adult starting dose is 300 mg diluted in 20–30 mL of saline or dextrose in water, given as a rapid infusion. [[K7 s. 2396]] In tachycardia with perfusion an adult receives 150 mg over 10 min, then 1 mg/min for 6 h, then 0.5 mg/min; if needed, additional 150 mg infusions can raise the total to 2 g. [[K7 s. 2396]]',
      'In a child the dose is 5 mg/kg for pulseless VT/VF; for tachycardia with perfusion the loading dose is 5 mg/kg IV/IO, with a daily upper limit of 15 mg/kg. [[K7 s. 2396]] It is preferred particularly when cardiac function is impaired, with EF <40% or congestive failure; routine combination with QT-prolonging drugs is not recommended, and hypotension and bradycardia are the most common adverse effects. [[K7 s. 2396]]'),
    kart('Verapamil and diltiazem',
      'Calcium channel blockade slows AV conduction and increases refractoriness, can terminate AV node-dependent re-entry, and controls the ventricular rate in AF/flutter or multifocal atrial tachycardia. [[K7 s. 2396]]',
      'For narrow-complex PSVT or supraventricular arrhythmia, give an adult verapamil 2.5–5 mg IV over 2 min, repeating 5–10 mg every 15–30 min if there is no response, to a maximum total of 20 mg. [[K7 s. 2396]] It is not used in ventricular dysfunction or congestive failure. [[K7 s. 2396]]',
      'Diltiazem is given at 0.25 mg/kg, with a second dose of 0.35 mg/kg if needed, and AF/flutter maintenance at 5–15 mg/h. [[K7 s. 2396]] It may reduce contractility less than verapamil, but it can worsen heart failure in severe left ventricular dysfunction. [[K7 s. 2396]]'),
    kart('Dobutamine',
      'Used in severe systolic heart failure, this synthetic catecholamine provides dose-dependent inotropy through a predominant beta effect and lowers left ventricular filling pressures. [[K7 s. 2396]] In an adult 5–20 µg/kg/min is titrated to haemodynamic response; the response decreases with advanced age, and an increase in heart rate may precipitate or aggravate ischaemia. [[K7 s. 2396]]'),
    kart('Flecainide and propafenone',
      'Both slow conduction markedly; flecainide is a potent sodium channel blocker, and propafenone additionally has negative inotropic and non-selective beta-blocking effects. [[K7 s. 2396–2397]] Their uses are AF/flutter, ventricular or supraventricular arrhythmias arising without structural heart disease, atrial ectopy, AV nodal re-entry and SVT with an accessory pathway. [[K7 s. 2396–2397]] AF with pre-excitation is specifically stated for flecainide. [[K7 s. 2396]]',
      'The adult dose of both is 2 mg/kg at a rate of 10 mg/min, and the book notes that IV use is not approved in the USA. [[K7 s. 2396–2397]] Avoid them in left ventricular dysfunction or suspected coronary artery disease. [[K7 s. 2396–2397]]'),
    kart('Ibutilide',
      'This short-acting drug prolongs the action potential and refractory period and can be used to convert recent-onset AF/flutter or to assist electrical cardioversion. [[K7 s. 2397]] In an adult over 60 kg give 1 mg (10 mL) over 10 min, repeating the same dose once after 10 min if needed; under 60 kg the starting dose is 0.01 mg/kg. [[K7 s. 2397]] Arrhythmia monitoring lasts 4–6 h and is prolonged in hepatic impairment. [[K7 s. 2397]]'),
    kart('Magnesium',
      'Deficiency is associated with arrhythmia, heart failure and sudden death, can trigger refractory VF, and can make potassium replacement difficult. [[K7 s. 2397]] Magnesium can be used for torsades de pointes with a prolonged QT interval even when serum magnesium is normal. [[K7 s. 2397]]',
      'In an adult give 1–2 g in 50–100 mL of 5% dextrose over 15 min; in a child give 25–50 mg/kg IV/IO from the 500 mg/mL preparation, with a single dose of at most 2 g. [[K7 s. 2397]] Rapid IV infusion is reserved for torsades de pointes or suspected hypomagnesaemia. It is not recommended during cardiac arrest unless a related arrhythmia is suspected. [[K7 s. 2397]]'),
    kart('Sotalol',
      'It prolongs the action potential and cardiac refractoriness and causes non-selective beta blockade. [[K7 s. 2397]] For AF/flutter with pre-excitation and for ventricular and supraventricular arrhythmias, the adult dose is 1–1.5 mg/kg at a rate of 10 mg/min. [[K7 s. 2397]] The need for slow infusion limits its use, and it is avoided in long QT syndrome. [[K7 s. 2397]]')
  ];
  SAYFALAR['dersler/resus/02b'] = {
    grup:'dersler', eyebrow:'Resuscitation · Chapter 2 · Lesson 02b', baslik:'Defibrillation and resuscitation drugs',
    lede:'Which shock does the rhythm on the monitor require? Which drug do you give by which route during the compressions after the shock?',
    html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad])=>`<button type="button" data-scroll="rs02b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="rs02b-erken"><h2>Time to the first shock</h2>
<p class="intro">In non-traumatic adult cardiac arrest the most common rhythm is ventricular fibrillation (VF), and survival depends most on the time between collapse and defibrillation. [[K7 s. 2392]]</p>
${sekil('ped','Place the defibrillation pads')}
${sekil('zaman','What changes if the first shock is delayed?')}
<p>For every minute without defibrillation the chance of survival falls by 7–10%, so hospital and ambulatory care staff must be able to deliver an early shock in VF. [[K7 s. 2392–2393]] Shorten the pre-shock pause emphasised by the 2020 guidelines by delivering the shock the moment the person performing compressions takes their hands away. [[K7 s. 2393–2394]]</p>
<p>The microprocessor of the automated external defibrillator (AED) distinguishes shockable from non-shockable rhythms with high sensitivity and specificity. [[K7 s. 2393]] These devices are used not only by institutions but also by police, firefighters, security and sports staff, ski patrols and flight crews, and are often placed in areas where at least 20,000 people pass each day. [[K7 s. 2393]]</p>
<p>There is no precise relationship between the energy required and body size; too little energy cannot terminate the rhythm, while too much energy can damage the myocardium. [[K7 s. 2393]] A biphasic waveform is recommended for cardioversion; new defibrillators and AEDs are biphasic, and the change in direction of current achieves the same success with lower energy and possibly less myocardial damage. [[K7 s. 2393–2394]]</p>
<p>Impedance-compensating biphasic truncated exponential (BTE) or rectilinear (RBW) shocks at 120–200 J have been found to be as effective as, or more effective than, 200–360 J monophasic damped sine shocks. [[K7 s. 2394]] <a href="#/dersler/fizik/21a">Energy storage in the defibrillator</a></p></section>
<section class="wrap blk ders-sec" id="rs02b-ritim"><h2>Shock mode and energy by rhythm</h2>
<p class="intro">In stable wide-complex tachycardia, PSVT, atrial fibrillation (AF) and flutter requiring cardioversion, synchronise the shock with the QRS. [[K7 s. 2397]]</p>
${sekil('enerji','Choose the rhythm: synchronisation and initial shock energy')}
<p>For the initial shock energy, follow the manufacturer's recommendation for the device; after a failed shock the energy may be escalated stepwise. [[K7 s. 2394]] Some AEDs terminate VF with high success using a fixed 150 J. [[K7 s. 2394]] In the book's cardioversion text the monophasic starting energy is 200 J, whereas in the adult arrest algorithm monophasic defibrillation is 360 J. [[K7 s. 2394]] [[K7 s. 2402]]</p>
<p>The efficacy of the first shock is usually 90%, and two or more consecutive shocks without intervening compressions have not been shown to improve outcome. [[K7 s. 2394]] Consecutive shocks delay the next compressions; the book recommends returning to compressions immediately after a single shock. [[K7 s. 2394]]</p>
<p><b>Precordial thump.</b> It may be considered only in witnessed, monitored pulseless VT when a defibrillator is not immediately available. [[K7 s. 2405]] It delivers 5–10 J of mechanical energy to the heart; return of spontaneous circulation (ROSC) is uncommon, and the rhythm usually remains unchanged or deteriorates to VF/asystole. [[K7 s. 2405]] Ventricular arrhythmia or asystole caused by a blunt chest blow without structural trauma may be explained by <i>commotio cordis</i>. [[K7 s. 2405]]</p></section>
<section class="wrap blk ders-sec" id="rs02b-arrest"><h2>When reassessing the rhythm</h2>
<p class="intro">Movement, lead selection and device differences can distort the rhythm strip; to give electrical and pharmacological therapy you must recognise the underlying arrhythmia. [[K7 s. 2400]]</p>
${sekil('dongu','Rhythm branches in adult cardiac arrest')}
<p>The book's algorithm allows for the possibility of VF or pulseless VT at the onset of an unmonitored adult arrest. Subsequent treatment depends on the rhythm at each check. [[K7 s. 2401–2403]] For biphasic defibrillation, if the manufacturer's recommendation is unknown, select the device's highest energy; subsequent shocks may be at the same or a higher energy. [[K7 s. 2402]]</p>
<ul><li><b>Compressions.</b> The algorithm specifies a depth of at least 5 cm (2 inches), a rate of at least 100 compressions per minute, full chest recoil, minimal interruptions, and rotation of the rescuer every two minutes. [[K7 s. 2402]]</li>
<li><b>Ventilation.</b> Avoid hyperventilation; use 30:2 before an advanced airway, and during continuous compressions after a supraglottic device or intubation the algorithm lists 8–10 breaths per minute. [[K7 s. 2402]] Confirm and monitor tube position with waveform capnography. [[K7 s. 2402]] <a href="#/dersler/resus/02a">CPR technique and monitoring</a></li>
<li><b>Perfusion.</b> If the diastolic arterial pressure is &lt;20 mmHg, improve compression quality; if end-tidal CO₂ is &lt;10 mmHg after 20 min, weigh other clinical factors together when considering termination. [[K7 s. 2402]] Return of pulse and pressure, spontaneous arterial waveforms, and a sudden sustained rise in end-tidal CO₂ (typically ≥40 mmHg) are indicators of ROSC. [[K7 s. 2402]]</li>
<li><b>Reversible causes.</b> Look for hypovolaemia, hypoxia, acidosis, hypo/hyperkalaemia and hypothermia, as well as tension pneumothorax, tamponade, toxins, and pulmonary or coronary thrombosis. [[K7 s. 2402]]</li></ul>
<p><b>If closed-chest cardiac massage is ineffective.</b> Thoracotomy and open cardiac massage have frequent complications and are not used in routine CPR. [[K7 s. 2397]] They may be considered if closed-chest cardiac massage is ineffective in penetrating or blunt chest trauma, penetrating abdominal trauma, severe thoracic deformity, tamponade or pulmonary embolism. [[K7 s. 2397]] Extracorporeal membrane oxygenation is increasingly used in reversible causes such as local anaesthetic systemic toxicity. [[K7 s. 2397]]</p></section>
<section class="wrap blk ders-sec" id="rs02b-yol"><h2>Getting the drug to the heart</h2>
<p class="intro">Reliable vascular access has priority, but it must not delay the first compressions, airway management and defibrillation. [[K7 s. 2398]]</p>
${sekil('tibia','Intraosseous access in the proximal tibia')}
<ul><li><b>Intravenous (IV).</b> An existing internal jugular or subclavian catheter is ideal; if there is none, an antecubital or external jugular vein is tried. [[K7 s. 2398]] During CPR low peripheral flow delays the arrival of the drug at the heart by 1–2 min; after giving the drug, a 20 mL fluid bolus in adults, limb elevation for 10–20 s, or both may help. [[K7 s. 2398]] If the response is inadequate a central route may be considered, but the procedure may interrupt compressions. [[K7 s. 2398]]</li>
<li><b>Intraosseous (IO).</b> If IV access is difficult, in children and adults a rigid 18 G spinal needle with a stylet or a small bone marrow trephine needle can be inserted into the distal femur or proximal tibia. [[K7 s. 2398]] A needle that has passed through the cortex stands unsupported; marrow aspiration and free flow of fluid confirm its position. [[K7 s. 2398]]</li>
<li><b>Flow.</b> The medullary venous sinusoids open into the systemic circulation through nutrient or emissary veins, and drugs, crystalloid, colloid and blood can be given. [[K7 s. 2398]] Flow by gravity may exceed 100 mL/h; for example, a bag pressurised to 300 mmHg gives a much higher flow. [[K7 s. 2398]] The effect may be slightly delayed compared with the IV or tracheal route, and the book notes that higher doses of some drugs (for example adrenaline) may be required. [[K7 s. 2398]]</li>
<li><b>Limits of use.</b> General anaesthesia induction and maintenance, antibiotics, seizure control and inotropic support have been reported by the IO route, but studies are mostly in patients with preserved circulation or hypovolaemia. [[K7 s. 2398–2399]] Because of the risk of osteomyelitis and compartment syndrome, switch to the IV route as soon as possible. [[K7 s. 2399]] In right-to-left shunt, pulmonary hypertension or severe lung failure, avoid the IO route if possible because of the theoretical risk of marrow/fat embolism. [[K7 s. 2399]]</li>
<li><b>Endotracheal.</b> According to the recommendation cited in the book, lidocaine, adrenaline, atropine, naloxone or vasopressin may be given through a catheter passed beyond the tube tip only when neither IV nor IO administration is possible; bicarbonate is not given. [[K7 s. 2399]] In an adult 2–2.5 times the IV dose is diluted in 5–10 mL of normal saline or distilled water; fluid refluxing into the tube may give a misleading end-tidal CO₂ reading. [[K7 s. 2399]]</li></ul></section>
<section class="wrap blk ders-sec" id="rs02b-ilac"><h2>Drugs by rhythm and circulatory target</h2>
<p class="intro">The starting dose and rate of administration of amiodarone differ between pulseless VT/VF and tachycardia with preserved perfusion. [[K7 s. 2396]]</p>
<table class="tbl"><thead><tr><th scope="col">Rhythm</th><th scope="col">Adult</th><th scope="col">Child</th></tr></thead><tbody>
<tr><th scope="row">Shock-refractory VF / pulseless VT</th><td>300 mg rapid IV/IO, diluted in 20–30 mL of normal saline or dextrose in water. Second dose 150 mg; avoid an additional dose if infarction is suspected. [[K7 s. 2396]] [[K7 s. 2402]]</td><td>5 mg/kg. [[K7 s. 2396]]</td></tr>
<tr><th scope="row">Tachycardia with perfusion</th><td>150 mg over 10 min, then 1 mg/min for 6 h, then 0.5 mg/min. If needed, additional 150 mg infusions can raise the total to 2 g. [[K7 s. 2396]]</td><td>5 mg/kg IV/IO loading, maximum 15 mg/kg/day. [[K7 s. 2396]]</td></tr></tbody></table>
${sekil('amiodaron','Adult loading dose in tachycardia with preserved perfusion')}
<p>The dose cards show the adult and paediatric applications of K7 Table 55–3. [[K7 s. 2394–2397]] <a href="#/dersler/farmakoloji/15a">Drugs for supraventricular tachyarrhythmia</a> · <a href="#/dersler/farmakoloji/15b">Ventricular antiarrhythmics</a> · <a href="#/dersler/farmakoloji/13a">Catecholamines</a></p>
<div class="rs02b-kartlar">${ilaclar.join('')}</div></section>
<section class="wrap blk ders-sec" id="rs02b-destek"><h2>Electrolyte, acid–base and volume therapy</h2>
<p class="intro">Calcium chloride, sodium bicarbonate and bretylium are not included in the table of routine resuscitation drugs. [[K7 s. 2403]]</p>
<ul><li><b>Calcium.</b> In documented hypocalcaemia, hyperkalaemia, hypermagnesaemia or calcium channel blocker overdose, 10% calcium chloride 2–4 mg/kg may be given every 10 min. [[K7 s. 2403]]</li>
<li><b>Bicarbonate.</b> It is not routinely recommended in the guidelines; it is considered, at 0.5–1 mEq/kg, only in pre-existing metabolic acidosis, hyperkalaemia, or tricyclic antidepressant or barbiturate overdose. [[K7 s. 2403]]</li>
<li><b>Volume.</b> If intravascular volume is depleted in acute blood loss, diabetic ketoacidosis or burns, colloid or balanced salt solution is used. [[K7 s. 2404]]</li></ul>
${sekil('destek','Which molecule crosses from plasma into the cell?')}
<p>Bicarbonate combines with H⁺ to form carbonic acid, which dissociates into CO₂ and water, and plasma pH rises. [[K7 s. 2403]] CO₂ crosses the cell membrane and the blood–brain barrier easily whereas bicarbonate cannot, so arterial hypercapnia leads to intracellular acidosis. [[K7 s. 2403]]</p>
<p>The success of the shock is not related to arterial pH, but a rise in CO₂ within the myocardium may reduce the success of resuscitation. [[K7 s. 2403]] Bicarbonate can adversely affect osmolality and the oxyhaemoglobin dissociation curve; for coexisting respiratory and metabolic acidosis the book emphasises effective alveolar hyperventilation and adequate tissue perfusion. [[K7 s. 2403]]</p>
<p>Dextrose-containing fluids can worsen neurological outcome and cause hyperosmolar diuresis, and are avoided except when hypoglycaemia is suspected. [[K7 s. 2404]] 5% dextrose, which provides free water, can cause cerebral oedema. [[K7 s. 2404]]</p></section>
<section class="wrap blk ders-sec" id="rs02b-pac"><h2>Temporary pacing: electrical and mechanical response</h2>
<p class="intro">In unstable, marked bradycardia, transcutaneous pacing is started immediately while waiting for the response to drugs. [[K7 s. 2404]]</p>
${sekil('pacing','Anterior–posterior placement of transcutaneous pacing electrodes')}
<p>In symptomatic bradycardia atropine is a reasonable option; if it is ineffective, a dopamine, adrenaline or isoprenaline infusion may be considered as an alternative to pacing. [[K7 s. 2403]] If the use of atropine in high-grade block is a concern, transcutaneous pacing is appropriate. [[K7 s. 2404]]</p>
<p>Transcutaneous pacing can rapidly treat arrhythmias due to conduction disturbance or abnormal impulse formation, and is not routinely recommended in arrest. [[K7 s. 2404]] The book states that it may be considered in asystole, block-related bradycardia or re-entrant tachycardia. [[K7 s. 2404]] Some defibrillators have a built-in pacemaker, and disposable anterior–posterior electrodes do not prevent placement of defibrillation paddles. [[K7 s. 2404]]</p>
<ol><li>Increase the current slowly; a wide QRS following the pacing spike indicates electrical capture. [[K7 s. 2404]]</li>
<li>Confirm mechanical capture by looking for an improvement in pulse or blood pressure. [[K7 s. 2404]]</li>
<li>If there is no capture, assess electrode position, skin contact, and high transthoracic impedance due to a barrel chest or pericardial effusion. [[K7 s. 2404]]</li></ol>
<p>Skeletal muscle contractions may require sedation in a conscious patient. [[K7 s. 2404]] Most acute care staff can start transcutaneous pacing rapidly at the bedside, buying time for transvenous pacing or definitive treatment without taking on the time and risk of a central procedure. [[K7 s. 2404]]</p></section>
<section class="wrap blk ders-sec" id="rs02b-gebe"><h2>Arrest in the pregnant patient</h2>
<p class="intro">The priority is high-quality CPR and relief of aortocaval compression. [[K7 s. 2405]]</p>
${sekil('gebelik','Maternal resuscitation and the decision to deliver')}
<p>Oxygen consumption is increased by 30% compared with normal and, because of the predisposition to hypoxia, airway management has a higher priority than in other adults. [[K7 s. 2405]] Fetal monitoring is not attempted during CPR. [[K7 s. 2405]]</p></section>
<section class="wrap blk ders-sec" id="rs02b-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div data-viz="mtf" data-q="rs02b-1"></div><div data-viz="mtf" data-q="rs02b-2"></div><div data-viz="mtf" data-q="rs02b-3"></div></section>
<section class="wrap blk ders-sec" id="rs02b-p2"><h2>Part II · SOE 4 · Resuscitation and emergency medicine</h2>
<div class="card soe-soru"><h3>Wide-complex tachycardia on the monitor</h3><p>In a witnessed adult arrest the monitor shows VT and there is no pulse. [[K7 s. 2401–2402]] The defibrillator is ready. How would you lead your team from this point through the rhythm checks after the first shock?</p></div>
<ol class="iskelet"><li>Start CPR, give oxygen and attach the monitor/defibrillator. [[K7 s. 2401]]</li>
<li>Treat pulseless VT like VF, choose the defibrillation energy according to the manufacturer, and shorten the interval from the last compression to the shock. [[K7 s. 2394]] [[K7 s. 2401–2402]]</li>
<li>Give a single shock, return immediately to two minutes of compressions, and obtain IV/IO access. [[K7 s. 2394]] [[K7 s. 2401]]</li>
<li>If the rhythm remains shockable, give adrenaline 1 mg IV/IO every 3–5 min during CPR after the second shock, and consider an advanced airway and capnography. [[K7 s. 2401–2402]]</li>
<li>During CPR after the third shock, give amiodarone or lidocaine and treat reversible causes. [[K7 s. 2401–2402]]</li>
<li>If the rhythm becomes non-shockable, assess circulation; if there is ROSC, proceed to post-arrest care, and if not, move to the non-shockable rhythm branch. [[K7 s. 2401]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Draw the shockable and non-shockable rhythm branches and show where the drugs fall within the two-minute cycles. [[K7 s. 2401–2402]]</div>
<h3>Further questions</h3><ul><li>How do you support delivery to the heart after peripheral drug administration?</li><li>Which findings suggest that circulation has returned?</li><li>When you see a wide QRS after pacing in bradycardia, which clinical response do you look for?</li></ul></section>
<section class="wrap blk ders-sec" id="rs02b-ozet"><h2>Summary</h2><ul class="ozet">
<li>In VF, shorten the interval between the last compression and the shock, and return to compressions immediately after a single shock. [[K7 s. 2393–2394]]</li>
<li>Polymorphic VT is shocked without synchronisation. [[K7 s. 2397]]</li>
<li>Vascular access must not delay the first shock; if IV access is difficult, the IO route can be used. [[K7 s. 2398]]</li>
<li>In the arrest cycle, the order of drugs is determined by whether the rhythm remains shockable or a non-shockable rhythm is found. [[K7 s. 2401–2402]]</li>
<li>In transcutaneous pacing, confirm the pulse or pressure response after electrical capture. [[K7 s. 2404]]</li>
<li>In the pregnant patient, relieve aortocaval compression and, where conditions allow, aim for resuscitative delivery within five minutes of the arrest. [[K7 s. 2405]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="02b"></div>
<nav class="ders-gec"><a href="#/dersler/resus/02a">← CPR: airway, breathing and circulation</a><a href="#/dersler/resus/02c">Next: Resuscitation algorithms and post-cardiac arrest care →</a></nav></section>`
  };
})();
