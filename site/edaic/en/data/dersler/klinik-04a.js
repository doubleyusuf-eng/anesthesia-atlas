VERI.sorular = VERI.sorular || {};
VERI.sorular['kl04a-1'] = {
  no: 1, kok: 'Pump and circuit safety', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 812–815]]',
  onermeler: [
    {t:'In a centrifugal pump, the rotational speed alone determines the flow.', d:false, n:'Flow is monitored with a flowmeter because it depends on distal pressure. [[K7 s. 813–814]]'},
    {t:'A roller pump can send air from an empty reservoir to the patient.', d:true, n:'The pump also compresses an air-containing line and drives its contents forward. [[K7 s. 812–813]]'},
    {t:'To detect obstruction of the arterial filter, pressure is measured at the filter inlet.', d:true, n:'The arterial line pressure upstream of the filter is monitored for this purpose. [[K7 s. 814]]'},
    {t:'In a membrane oxygenator, the main variable for adjusting PaCO₂ is the oxygen percentage.', d:false, n:'PaCO₂ is adjusted by varying the total gas flow on the gas side of the membrane. [[K7 s. 813]]'},
    {t:'The cardiotomy sucker first sends blood to a separate washing reservoir.', d:false, n:'Cardiotomy suction returns blood to the main reservoir. The red cell salvage system collects and washes blood separately. [[K7 s. 814–815]]'}
  ]
};
VERI.sorular['kl04a-2'] = {
  no: 2, kok: 'Myocardial protection and reperfusion', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 816–820]]',
  onermeler: [
    {t:'Potassium cardioplegia arrests the heart in diastole.', d:true, n:'When extracellular potassium rises, the transmembrane potential difference decreases and diastolic arrest develops. [[K7 s. 818]]'},
    {t:'Ventricular distension improves subendocardial perfusion.', d:false, n:'Distension reduces subendocardial flow while increasing oxygen requirement. [[K7 s. 818]]'},
    {t:'Retrograde cardioplegia can be given via the coronary sinus.', d:true, n:'The catheter is advanced from the right atrium into the coronary sinus. [[K7 s. 818]]'},
    {t:'Hypercalcaemia is avoided at the very start of reperfusion.', d:true, n:'Intracellular calcium accumulation after ischaemia can contribute to myocardial injury. [[K7 s. 819–820]]'},
    {t:'After the clamp is removed, the heart is allowed a recovery period while empty.', d:true, n:'Letting the heart beat empty for 5–10 minutes before separation from bypass limits its metabolic load. [[K7 s. 820]]'}
  ]
};
VERI.sorular['kl04a-3'] = {
  no: 3, kok: 'Temperature, inflammation and drugs', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 816–822]]',
  onermeler: [
    {t:'The temperature range given for tepid bypass is 20–32 °C.', d:false, n:'In tepid bypass, the temperature may be allowed to drift down spontaneously to 30–35 °C. [[K7 s. 816]]'},
    {t:'The circuit surface activates complement only through the classical pathway.', d:false, n:'Both the classical and alternative pathways are activated. [[K7 s. 821]]'},
    {t:'When bypass starts, the plasma concentration of most water-soluble drugs falls rapidly.', d:true, n:'Nondepolarising muscle relaxants are an example of this group. [[K7 s. 821]]'},
    {t:'Free fatty acids released by heparin increase the binding of drugs to plasma proteins.', d:false, n:'Free fatty acids can compete with drugs for binding. [[K7 s. 821–822]]'},
    {t:'With a constant infusion during bypass, the blood concentration usually falls progressively.', d:false, n:'Reduced elimination and metabolism usually lead to accumulation over time. [[K7 s. 822]]'}
  ]
};

const KL04A_NAV = [
  ['devre','Blood pathway'], ['pompa','Pump head'], ['yardim','Auxiliary circuits'],
  ['sogutma','Hypothermia'], ['koruma','Myocardium'], ['pleji','Cardioplegia'],
  ['donus','Reperfusion'], ['yanit','Systemic response'], ['ilac','Drugs'],
  ['guven','Surgical safety'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];

const KL04A_OKUMA = {
  antegrad: [
    ['Aortic cross-clamp','With the clamp closed, the blood the machine sends to the body cannot reach the coronary ostia and coronary flow stops. [[K7 s. 817]]'],
    ['Tip of the antegrade catheter','The tip lies in the proximal aorta between the clamp and the aortic valve. [[K7 s. 817–818]] Cardioplegia given by this route enters the coronary circulation in the antegrade direction. [[K7 s. 818]]'],
    ['Coronary ostium','Too little solution may reach the myocardium beyond a severe coronary stenosis, leaving the area most in need of protection inadequately protected. [[K7 s. 819]]'],
    ['Aortic valve','The aortic valve marks the proximal end of the aortic segment containing the cardioplegia catheter. [[K7 s. 817–818]] A competent valve prevents blood leaking from the aorta into the left ventricle. [[K7 s. 814]]']
  ],
  "devre": [
    [
      'Roller pump',
      'Blood leaving the reservoir first passes through the oxygenator and heat exchanger, then the roller pump drives it through the filter towards the arterial cannula. [[K7 s. 812–814]]'
    ],
    [
      'Centrifugal pump',
      'Note the position of the pump. The centrifugal head is usually between the reservoir outlet and the oxygenator inlet, and when outlet pressure rises, flow at the same speed falls. [[K7 s. 813–814]]'
    ]
  ],
  "pompa": [
    [
      'Double-armed head',
      'As the arms extending to either side of the centre rotate, the rollers advance along the tubing and drive the blood in the wide-bore tubing forward. [[K7 s. 813]]'
    ],
    [
      'Roller',
      'The roller presses the tubing against the raceway. [[K7 s. 813]] Adjusting the roller so that it does not fully occlude the tubing limits mechanical trauma to red cells. [[K7 s. 813]]'
    ],
    [
      'Pump tubing',
      'If the line from the reservoir contains air, the roller head continues to compress the tubing and can send air from the circuit to the patient. [[K7 s. 812–813]]'
    ]
  ],
  "yardim": [
    [
      'Right superior pulmonary vein',
      'In this approach, the catheter enters through the right superior pulmonary vein and advances into the heart from where the vein opens into the left atrium. [[K7 s. 815]]'
    ],
    [
      'Left atrium',
      'Follow the part of the catheter within the atrium. The catheter passes through the left atrium from the pulmonary vein opening to the mitral valve. [[K7 s. 815]]'
    ],
    [
      'Mitral valve',
      'To empty the left ventricle by this route, the catheter must pass through the mitral valve opening and its tip must lie in the ventricle. [[K7 s. 815]]'
    ],
    [
      'Tip of the vent catheter',
      'Even on full bypass, accumulating blood is aspirated through the catheter tip. [[K7 s. 815]] Blood withdrawn by the vent pump normally reaches the main venous reservoir after passing through a filter. [[K7 s. 815]]'
    ]
  ],
  "sogutma": [
    [
      'Tepid bypass',
      'If the core temperature is allowed to drift downwards, tepid bypass at 30–35 °C can be achieved while systemic perfusion is maintained by the pump. [[K7 s. 816]]'
    ],
    [
      'Systemic hypothermia',
      'While the pump circulation continues, blood passing through the heat exchanger can be cooled. [[K7 s. 813]] Lowering the core temperature to 20–32 °C reduces metabolic oxygen requirement. [[K7 s. 816]]'
    ],
    [
      'Circulatory arrest',
      'In complex repairs, cooling to 15–18 °C can allow total circulatory arrest for up to 60 minutes while the heart and the machine are both stopped. [[K7 s. 816]]'
    ]
  ],
  "koruma": [
    [
      'Clamp closed',
      'When coronary flow is interrupted, fatty acid oxidation falters and the cell obtains its energy predominantly anaerobically. [[K7 s. 817]] Rapid depletion of high-energy phosphates is accompanied by progressively deepening acidosis. [[K7 s. 817]]'
    ],
    [
      'Ventricle full',
      'With distension, oxygen requirement rises while flow to the subendocardial layer of the heart wall falls. [[K7 s. 818]] If the distended ventricle also fibrillates, oxygen consumption may rise further. [[K7 s. 818]]'
    ],
    [
      'Clamp open',
      'Even after the clamp is opened, perfusion of the distal myocardium may remain inadequate if arterial pressure is low or if the graft is occluded, kinked or in spasm. [[K7 s. 817]]'
    ]
  ],
  "pleji": [
    [
      'Antegrade',
      'Solution given into the aortic root between the cross-clamp and the valve enters the coronary arteries, but may not adequately reach myocardium beyond a severe stenosis. [[K7 s. 817–819]]'
    ],
    [
      'Retrograde',
      'The tip of the catheter inserted via the right atrium lies in the coronary sinus. [[K7 s. 818]] Being able to protect the myocardium distal to a severe coronary obstruction is one of the reasons surgeons prefer this route. [[K7 s. 819]]'
    ],
    [
      'Combined',
      'The antegrade and retrograde routes can be used together to complement each other. [[K7 s. 819]] Some centres have reported better results with this approach than with either route alone. [[K7 s. 819]]'
    ]
  ],
  "donus": [
    [
      'Before clamp release',
      'Because coronary autoregulation is altered, systemic perfusion pressure is lowered just before the clamp is removed. [[K7 s. 820]] Metabolites can be washed out with a low-potassium solution or warm blood cardioplegia. [[K7 s. 820]]'
    ],
    [
      'Initial flow',
      'When the clamp is removed and blood again reaches the coronary bed, systemic perfusion pressure is initially brought to about 40 mmHg. [[K7 s. 820]]'
    ],
    [
      'Gradual increase',
      'After the initial low-pressure period, the pressure is increased gradually and maintained at about 70 mmHg. [[K7 s. 820]]'
    ],
    [
      'Empty heart',
      'The aim is to keep metabolic demand low while the heart resumes contracting unloaded. [[K7 s. 820]] A recovery period of 5–10 minutes is allowed before attempting separation, and acidosis and hypoxaemia are corrected. [[K7 s. 820]]'
    ]
  ],
  "yanit": [
    [
      'Complement',
      'Contact between blood and the circuit surface activates both the alternative and classical complement pathways. [[K7 s. 821]] The effect of the classical pathway extends to platelets, coagulation, plasminogen and kallikrein. [[K7 s. 821]]'
    ],
    [
      'Platelets',
      'Although mechanical contact activates platelets, their surface glycoprotein receptors are altered and decrease in number. [[K7 s. 821]] The loss of function adds to other haemostatic abnormalities and may increase bleeding. [[K7 s. 821]]'
    ],
    [
      'Leucocytes',
      'Mechanical contact of blood with the apparatus also activates leucocytes, and an inflammatory response similar to that in sepsis may develop. [[K7 s. 821]] Removing leucocytes reduces inflammation. [[K7 s. 821]]'
    ]
  ],
  "ilac": [
    [
      'Water-soluble',
      'As the priming fluid mixes with the blood, the volume of distribution suddenly expands and the blood level of most water-soluble drugs falls rapidly. [[K7 s. 821]]'
    ],
    [
      'Lipid-soluble',
      'At the start of bypass, blood concentrations of lipid-soluble drugs such as fentanyl and sufentanil may change very little. [[K7 s. 821]]'
    ],
    [
      'Ongoing infusion',
      'Reduced renal and hepatic perfusion slows elimination, and hypothermia slows metabolism. [[K7 s. 822]] The drug is diluted abruptly at the start of bypass, but its blood concentration may rise progressively as the infusion continues. [[K7 s. 821–822]]'
    ]
  ],
  "guven": [
    [
      'Vena cava',
      'During cannulation, manipulation of the heart or venae cavae can impair ventricular filling, and arterial pressure may fall as a result. [[K7 s. 808]]'
    ],
    [
      'Aorta clamped',
      'Applying the aortic clamp during aortic surgery abruptly increases left ventricular afterload. [[K7 s. 809]] In a patient with poor ventricular function or coronary disease, ischaemia and acute failure may develop. [[K7 s. 809]]'
    ],
    [
      'Aortic clamp released',
      'After clamp release, the sudden fall in afterload can lead to severe hypotension if compounded by blood loss and vasodilating acidic metabolites from the lower body. [[K7 s. 809–810]]'
    ]
  ]
};
SAYFALAR['dersler/klinik/04a'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 4 · Lesson 04a',
  baslik:'Cardiopulmonary bypass: circuit, hypothermia, cardioplegia and physiological effects',
  lede:'The bypass circuit maintains the systemic circulation. [[K7 s. 810]] The aortic clamp, however, interrupts coronary flow. [[K7 s. 817]] To protect the heart, circulatory support and the myocardium\'s own oxygen requirement must be considered separately. [[K7 s. 816–818]]',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL04A_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl04a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-devre"><h2>How does blood travel from the patient to the machine and back?</h2>
<p class="intro">In cardiopulmonary bypass (CPB), almost all the blood reaches the systemic arteries without passing through the heart and lungs. [[K7 s. 807]] In full bypass, the machine provides gas exchange and systemic blood flow. [[K7 s. 810]]</p>
<div class="viz"><h3>Select a pump, change the reservoir level and follow the path of the blood</h3><div data-viz="kl04a_devre">${KL04A_OKUMA.devre.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The circuit components and their order are drawn according to the basic design in K7 Figure 22–1; proportions are schematic. [[K7 s. 811–814]]</p></div>
<p><b>Venous end.</b> One or two cannulae placed in the right atrium, the superior or inferior vena cava, or the femoral vein carry blood to the reservoir through tubing. [[K7 s. 812]] The greater the height difference between the supine patient and the reservoir below, the greater the pressure difference driving drainage. [[K7 s. 812]] Increased resistance in the cannula or tubing reduces flow. [[K7 s. 812]]</p>
<p>A fluid-filled line works like a siphon. [[K7 s. 812]] Air entering the venous line can form an air lock and stop flow. [[K7 s. 812]] If drainage is inadequate, particularly with a small venous cannula, controlled vacuum can be applied to the hard-shell reservoir, or drainage can be assisted with a centrifugal pump. [[K7 s. 812]]</p>
<p><b>Gas exchange.</b> In the book's roller-pump arrangement, blood passes from the bottom of the reservoir to the oxygenator by gravity. [[K7 s. 812]] On the other side of the thin, gas-permeable silicone membrane is a gas mixture containing predominantly oxygen, to which a volatile anaesthetic is often added. [[K7 s. 812–813]] PaO₂ and PaCO₂ can be adjusted independently by varying the oxygen percentage and the total gas flow on the gas side of the membrane, respectively. [[K7 s. 813]]</p>
<p><b>Heat exchange.</b> Blood leaving the oxygenator is cooled or warmed by conduction, according to the temperature of the water circulating in a separate compartment. [[K7 s. 813]] Gas solubility decreases in warmed blood. [[K7 s. 813]] The unit contains a filter or trap to catch bubbles that may form during rewarming. [[K7 s. 813]]</p>
<p><b>Arterial end.</b> Blood driven forward by the pump passes through a final arterial filter and returns to the patient via a cannula usually placed in the ascending aorta, less often in the femoral artery. [[K7 s. 814]] If the aortic valve is competent, the returned blood does not leak into the left ventricle. [[K7 s. 814]] Mean arterial pressure is often below normal, and systemic flow is usually non-pulsatile. [[K7 s. 810]]</p>
<h3>Before starting bypass</h3>
<ul><li>In modern machines, the reservoir, oxygenator and heat exchanger may be contained in a single disposable unit. [[K7 s. 811]] The main pump, arterial filter, and venous and arterial tubing complete the circuit. [[K7 s. 811]] The circuit has additional filters and alarms, and in-line monitors measure pressure, oxygen saturation and temperature. [[K7 s. 811]]</li>
<li>An adult circuit is usually filled with 1200–1800 mL of bubble-free priming fluid (prime). [[K7 s. 812]] The base fluid is usually a balanced salt solution such as lactated Ringer’s. [[K7 s. 812]] Albumin or starch, mannitol to support diuresis, 500–5000 units of heparin and bicarbonate may be added. [[K7 s. 812]]</li>
<li>When a crystalloid prime mixes into the circulation in an adult, the haematocrit usually falls to about 22–27%. [[K7 s. 812]] In small children and adults with severe anaemia, blood is added to the prime to limit excessive dilution. [[K7 s. 812]]</li>
<li>The machine is run by a trained and certified perfusionist. [[K7 s. 811]] Open communication between the surgeon, anaesthetist and perfusionist throughout the procedure helps anticipate the circulatory effect of every surgical manoeuvre on the heart and great vessels. [[K7 s. 810–811]]</li></ul>

<details><summary>The reservoir level is falling. Where do you look for the blood?</summary>
<p>First follow the path from the patient to the reservoir. The height difference between the patient and the reservoir and the resistance of the venous line determine the incoming flow. [[K7 s. 812]] Air in the line can break the siphon, and a small cannula can restrict drainage. [[K7 s. 812]]</p>
<p>Next, trace where blood suctioned from the surgical field goes. Cardiotomy suction returns blood to the main reservoir, whereas blood collected by the red cell salvage system remains in a separate reservoir. [[K7 s. 814–815]] Particularly in rapid bleeding, heavy use of the second route reduces circuit volume. [[K7 s. 815]]</p></details>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-pompa"><h2>Does the same speed mean the same thing in every pump?</h2>
<p class="intro">In a roller pump, each revolution propels a defined volume forward. [[K7 s. 812]] In a centrifugal pump, flow at the same speed varies with the pressure against the pump. [[K7 s. 813–814]]</p>
<div class="viz"><h3>Examine the head of the roller pump</h3><div data-viz="kl04a_pompa">${KL04A_OKUMA.pompa.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Roller pump.</b> The rollers of the double-armed (positive displacement) head, driven by an electric motor, compress the wide-bore tubing against the pump housing wall. [[K7 s. 813]] Not occluding the tubing completely prevents excessive red cell trauma. [[K7 s. 813]] Forward flow is almost continuous, continues despite the resistance encountered, and is directly proportional to the revolutions per minute. [[K7 s. 813]]</p>
<p>If the reservoir empties, the same mechanism can push air as far as the patient’s artery and cause organ damage or even death. [[K7 s. 807]] This is why the low reservoir level alarm is important. [[K7 s. 812]] If the power fails, some models switch to a backup battery. [[K7 s. 813]] All roller pumps have a hand crank, but providing flow in this way for long is difficult. [[K7 s. 813]]</p>
<p><b>Centrifugal pump.</b> As the cones within the plastic housing rotate, blood drawn in through the central inlet is accelerated towards the periphery. [[K7 s. 813]] The usual position is between the reservoir and the oxygenator. [[K7 s. 814]] If distal pressure rises, flow at the same speed falls. [[K7 s. 813–814]] The pump speed is increased to compensate for the decrease seen on the flowmeter. [[K7 s. 813–814]] Because it is non-occlusive, it causes less mechanical damage to blood than the roller pump and cannot pump air to the patient. [[K7 s. 814]]</p>
<p><b>Pulsatile flow.</b> In some roller pumps, pulsatile flow can be provided by varying the instantaneous rotation speed of the head or by adding pulsation to the generated flow afterwards. [[K7 s. 814]] The centrifugal pumps described in the book do not have this option. [[K7 s. 814]] Some clinicians believe that pulsatile flow improves tissue perfusion and oxygen extraction and reduces stress hormone release and systemic vascular resistance. [[K7 s. 814]] Research results are conflicting and there is no consensus on clinical benefit. [[K7 s. 814]]</p>
<h3>How do you monitor the arterial filter?</h3>
<ul><li>Thrombus, fat droplets and tissue fragments can enter the circuit with cardiotomy suction. [[K7 s. 814]] The final filter reduces the likelihood of systemic embolism, but particles smaller than the 27–40 µm filter pore size can pass. [[K7 s. 814]]</li>
<li>To detect obstruction, arterial line pressure is measured upstream of the filter. [[K7 s. 814]] A normally clamped bypass limb runs parallel to the filter. [[K7 s. 814]]</li>
<li>The filter also traps gas bubbles, and accumulated gas can be vented through the stopcock on top. [[K7 s. 814]]</li></ul>

</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-yardim"><h2>Blood returning from the surgical field and the left ventricle</h2>
<p class="intro">Auxiliary pumps can be used separately to collect blood from the surgical field, to drain the left ventricle and to deliver cardioplegia. [[K7 s. 811]]</p>
<div class="viz"><h3>Follow the vent catheter from its entry to its tip</h3><div data-viz="kl04a_yardim">${KL04A_OKUMA.yardim.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Which reservoir are you collecting the blood into?</h3>
<ul><li><b>Cardiotomy suction.</b> Blood taken from the surgical field goes directly to the main venous reservoir and is added back to the circuit volume. [[K7 s. 814]] The price of this is that aspirated fat and other debris can enter the circuit by the same route and embolise to organs. [[K7 s. 814]]</li>
<li><b>Red cell salvage system.</b> When enough blood has been collected in the separate reservoir, or at the end of the operation, the blood is centrifuged, washed and given back to the patient. [[K7 s. 814–815]] If most of the suction is done this way in rapid bleeding, the volume of the bypass circuit falls because the blood does not return to the main reservoir immediately. [[K7 s. 815]]</li>
<li><b>Suction pressure.</b> Excessive negative pressure can contribute to red cell trauma. [[K7 s. 815]] Because the high negative pressure of standard wall suction damages red cells too much, blood collected from it cannot be used for salvage. [[K7 s. 815]]</li></ul>
<h3>Why does the left ventricle fill on full bypass?</h3>
<p>The bronchial arteries arise from the aorta or the intercostal arteries and supply the remaining blood flow to the lung. [[K7 s. 815]] This flow, blood from the Thebesian veins, or aortic regurgitation can cause the left ventricle to refill. [[K7 s. 815]] Aortic regurgitation may be due to a structural valve disorder, or may arise during surgical manipulation of the heart. [[K7 s. 815]]</p>
<p>When distension impairs myocardial protection, decompression with a vent catheter is needed. [[K7 s. 815]] A catheter introduced through the right superior pulmonary vein passes through the left atrium and the mitral valve to reach the left ventricle. [[K7 s. 815]] Alternative entry sites are the left ventricular apex and a route through the aortic valve. [[K7 s. 815]] The aspirated blood is usually passed through a filter and returned to the venous reservoir. [[K7 s. 815]]</p>
<h3>Cardioplegia and ultrafiltration</h3>
<p>Cardioplegia is usually given with a separate auxiliary pump, so that delivery pressure and rate can be adjusted, and a separate heat exchanger controls the temperature of the solution. [[K7 s. 815]] Less often, infusion is performed by pressurising a bag of cold intravenous fluid. [[K7 s. 815]]</p>
<p>Blood can be directed to the ultrafilter from the arterial side of the main pump or from the venous reservoir via an auxiliary pump. [[K7 s. 815]] Water and electrolytes pass through the walls of hollow capillary fibres under hydrostatic pressure, while cells and proteins remain on the blood side. [[K7 s. 815]] In this way the haematocrit can be raised without transfusion. [[K7 s. 815]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-sogutma"><h2>Distinguish systemic cooling from cooling of the heart</h2>
<p class="intro">Each 10 °C fall in body temperature generally halves metabolic oxygen requirement. [[K7 s. 816]] The degree of cooling helps distinguish bypass with continued pump flow from temporary total circulatory arrest. [[K7 s. 816]]</p>
<div class="viz"><h3>Change the temperature and read the oxygen requirement</h3><div data-viz="kl04a_sogutma">${KL04A_OKUMA.sogutma.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curve is drawn from the “halves with every 10 °C” rule; the 37 °C starting point is schematic. [[K7 s. 816–817]]</p></div>
<ul><li><b>Systemic hypothermia.</b> After CPB begins, core temperature can be lowered in a controlled way to 20–32 °C. [[K7 s. 816]] The degree of cooling applied to limit organ damage may vary. [[K7 s. 810]]</li>
<li><b>Tepid bypass.</b> The temperature may be allowed to drift down spontaneously to 30–35 °C. [[K7 s. 816]] Tepid bypass therefore also allows core temperature to fall below normal. [[K7 s. 816]]</li>
<li><b>Profound hypothermia.</b> In complex repairs, cooling to 15–18 °C can allow total circulatory arrest for up to 60 minutes, with the heart and the pump stopped together. [[K7 s. 816]]</li></ul>
<p>Cooling may impair platelet function, cause coagulopathy and depress myocardial contractility. [[K7 s. 816]] As the surgical procedure is completed, the patient is rewarmed with the heat exchanger and returned to normal body temperature. [[K7 s. 816]]</p>
<p><b>Which temperature is being measured?</b> Applying an ice slush around the heart is topical hypothermia. [[K7 s. 810]] Myocardial temperature is often measured directly, and 10–15 °C is generally desired. [[K7 s. 817]] This value is separate from the ranges given for the core temperature of the whole patient. [[K7 s. 816–817]]</p>
<p><b>Depth of anaesthesia.</b> Hypothermia below 34 °C increases the potency of general anaesthetics. [[K7 s. 808]] Failing to give an anaesthetic, particularly during rewarming, can result in intraoperative awareness and later recall. [[K7 s. 808]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-koruma"><h2>Why is the myocardium vulnerable during aortic cross-clamping?</h2>
<p class="intro">The aortic cross-clamp completely prevents systemic pump flow from reaching the coronary arteries. [[K7 s. 817]] To protect the myocardium, energy consumption must be reduced while coronary flow is interrupted. [[K7 s. 817]]</p>
<div class="viz"><h3>Compare oxygen delivery with oxygen requirement in the left ventricular wall</h3><div data-viz="kl04a_koruma">${KL04A_OKUMA.koruma.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The bars show direction only; the scale is schematic. [[K7 s. 817–818]]</p></div>
<p>In cardiac surgery, rapid and complete repair is important together with limiting physical trauma to the heart. [[K7 s. 816]] Almost every patient sustains at least minor myocardial damage, but with good protection most of the damage can be reversible. [[K7 s. 816]] Haemodynamic deterioration before or after bypass and surgical technique can also cause damage, but the most frequent cause appears to be inadequate protection during bypass. [[K7 s. 816]]</p>
<h3>Where do oxygen delivery and consumption diverge?</h3>
<ul><li><b>When coronary flow is interrupted</b>, the cell’s main source of energy becomes anaerobic metabolism, and fatty acid oxidation falters. [[K7 s. 817]] High-energy phosphates are rapidly depleted, acidosis progresses and calcium accumulates within the cell. [[K7 s. 817]]</li>
<li><b>When the ventricle fibrillates</b>, the myocardial oxygen requirement can increase dangerously. [[K7 s. 818]] Distension also increases oxygen consumption and lowers delivery by impairing subendocardial flow. [[K7 s. 818]] The coexistence of these two conditions is particularly harmful. [[K7 s. 818]]</li>
<li><b>When the clamp is opened</b>, low arterial pressure, occlusion of the graft ostium, spasm of a coronary artery or graft, and reperfusion injury can cause ischaemia. [[K7 s. 817]] A graft of unsuitable length can kink, and turning the heart can compress or twist the coronaries. [[K7 s. 817]] Thrombus, platelets, air, fat and atheroma debris are also sources of coronary embolism. [[K7 s. 817]]</li></ul>
<h3>Which patients are most at risk, and what findings should you look for?</h3>
<p>Risk is highest in those with poor preoperative ventricular function, a hypertrophic ventricle or extensive severe coronary disease. [[K7 s. 816]] Myocardium distal to a severe coronary stenosis is particularly vulnerable. [[K7 s. 817]] Because patient susceptibility and the protective techniques used vary, it is difficult to give a safe clamp or CPB time for everyone. [[K7 s. 817]] Although often unavoidable, CPB beyond 120 minutes increases the risk. [[K7 s. 817]]</p>
<p>At the end of bypass, low cardiac output, deteriorating ventricular function on transoesophageal echocardiography (TEE) or arrhythmia suggest inadequate protection. [[K7 s. 816]] Because electrical pacing is frequently used, it may be difficult to pick out signs of ischaemia on the electrocardiogram. [[K7 s. 816]] The systolic and diastolic function of myocardium stunned after ischaemia and reperfusion recovers over time and often responds to positive inotropes. [[K7 s. 816–817]] Necrosis, on the other hand, produces permanent damage. [[K7 s. 817]]</p>
<p>In reperfusion, oxygen-derived free radicals, excessive calcium entry into the cell, abnormal endothelial–leucocyte interaction and cellular oedema can contribute to injury. [[K7 s. 816]] Excessive use of positive inotropes or calcium salts can also increase perioperative myocardial injury. [[K7 s. 818]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-pleji"><h2>What does potassium cardioplegia protect?</h2>
<p class="intro">Arresting electrical and mechanical activity with potassium reduces energy expenditure, while cooling lowers basal myocardial oxygen consumption. [[K7 s. 817]] The aim is to preserve cell integrity and available high-energy phosphates. [[K7 s. 817]]</p>
<div class="viz"><h3>Follow the path of cardioplegia through the coronary bed</h3><div data-viz="kl04a_pleji">${KL04A_OKUMA.pleji.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The vessel layout and the stenosis slider are schematic. [[K7 s. 818–819]]</p></div>
<p>After CPB begins and the aorta is clamped, a potassium-rich crystalloid or blood–crystalloid solution is delivered into the coronary circulation. [[K7 s. 818]] The rise in extracellular potassium reduces the potential difference across the membrane and the heart stops in diastole. [[K7 s. 818]] The first dose may be cold, or a warm initial dose may be followed by cold delivery. [[K7 s. 817]]</p>
<p>Cold cardioplegia is usually given intermittently and needs to be renewed about every 30 minutes. [[K7 s. 818]] As the solution is gradually washed out, blood in the adjacent descending aorta and the warmer air in the operating theatre warm the myocardium. [[K7 s. 818]] Repeated doses can also prevent excessive accumulation of metabolites that suppress anaerobic metabolism. [[K7 s. 818]] Systemic hypothermia and ice slush applied to the heart can help maintain protection. [[K7 s. 817]]</p>
<h3>Match the contents of the solution to their function</h3>
<ul><li><b>Potassium.</b> Although formulations vary, the range given for K⁺ in the initial dose is 10–40 mEq/L. [[K7 s. 818–819]] The book also notes that the concentration is kept below 40 mEq/L to limit excess potassium load and hyperkalaemia at the end of bypass. [[K7 s. 819]]</li>
<li><b>Sodium.</b> Because ischaemia tends to increase intracellular sodium, the concentration in the solution is usually lower than in plasma (&lt;140 mEq/L). [[K7 s. 819]]</li>
<li><b>Calcium and magnesium.</b> A small amount of calcium (0.7–1.2 mmol/L) is needed for cell integrity. [[K7 s. 819]] Magnesium (1.5–15 mmol/L) is often added to limit excessive calcium entry into the cell. [[K7 s. 819]]</li>
<li><b>Buffer.</b> Bicarbonate is most often used to limit the accumulation of acid metabolites; histidine and trometamol (THAM) are other options. [[K7 s. 819]] Better myocardial protection has been reported with alkaline perfusates. [[K7 s. 819]]</li>
<li><b>Other additives.</b> Hypertonic mannitol may be added to limit cellular oedema, and lidocaine or glucocorticoids for their possible membrane-stabilising effects. [[K7 s. 819]] Glucose, glutamate and aspartate can provide energy substrate, but the main goal of protection is to reduce consumption. [[K7 s. 817–819]]</li></ul>
<h3>Carrier and route of delivery</h3>
<div class="viz"><h3>Find the catheter tip between the clamp and the valve</h3><div data-viz="kl04a_antegrad">${KL04A_OKUMA.antegrad.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p>In North America, blood is frequently used as the cardioplegia carrier. [[K7 s. 819]] A solution given with oxygenated blood may have a higher oxygen content than a crystalloid, and some high-risk patients may benefit from blood cardioplegia. [[K7 s. 819]]</p>
<p>The antegrade catheter is placed in the proximal aorta between the aortic valve and the cross-clamp. [[K7 s. 817–818]] Because enough solution may not reach beyond a severe stenosis by this route, many surgeons give retrograde cardioplegia through a catheter placed in the coronary sinus via the right atrium. [[K7 s. 818–819]] Some centres have reported better results when the two routes are used together than with each alone. [[K7 s. 819]]</p>
<p>It has been suggested that continuous warm blood cardioplegia may be superior to intermittent cold delivery, but many surgeons avoid continuous delivery in order to have a bloodless operative field. [[K7 s. 819]] Operating at true normothermia also raises concern about losing the possible protection of systemic hypothermia against brain injury. [[K7 s. 819]]</p>
<details><summary>Why does systemic flow not protect the myocardium while the aortic clamp is closed?</summary>
<p>While blood delivered through the arterial cannula reaches the body, the cross-clamp separates the coronary arteries from this flow. [[K7 s. 817]] This is why the catheter tip delivering antegrade solution into the aortic root stays on the valve side of the clamp. [[K7 s. 817–818]]</p>
<p>Delivering the solution through the correct entry does not mean every coronary territory will be equally protected. [[K7 s. 819]] Cells distal to a severe stenosis are particularly sensitive to ischaemia, and too little antegrade solution may reach this very area. [[K7 s. 817–819]] Explain the rationale for retrograde delivery via the coronary sinus on the basis of this distribution problem. [[K7 s. 819]]</p></details>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-donus"><h2>How do you manage reperfusion as the clamp is opened?</h2>
<p class="intro">After a long ischaemic period, the return of blood can cause a rapid rise in intracellular calcium, widespread injury and sometimes necrosis. [[K7 s. 819]] Because coronary autoregulation is altered, reperfusion pressure must be closely controlled. [[K7 s. 820]]</p>
<div class="viz"><h3>Follow the reperfusion pressure stage by stage</h3><div data-viz="kl04a_donus">${KL04A_OKUMA.donus.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Only ≈40 and ≈70 mmHg and 5–10 min come from the book; the time axis is schematic. [[K7 s. 820]]</p></div>
<ul><li><b>Before the clamp is opened.</b> Cardioplegia with reduced potassium can help remove accumulated metabolites. [[K7 s. 820]] The other option is a final flush with warm blood cardioplegia (hot shot). [[K7 s. 820]] In this way, energy substrates can also be replenished while metabolites are removed. [[K7 s. 820]]</li>
<li><b>As flow restarts.</b> Systemic perfusion pressure is lowered just before the clamp is removed. [[K7 s. 820]] After the clamp is opened, pressure is first brought to about 40 mmHg, then gradually increased and held at about 70 mmHg. [[K7 s. 820]] Hypercalcaemia is avoided in early reperfusion. [[K7 s. 820]]</li>
<li><b>Before separation.</b> Allowing the heart a further 5–10 minutes to resume contracting empty and recover limits metabolic demand. [[K7 s. 820]] Acidosis and hypoxaemia are corrected before attempting to wean the patient from the pump. [[K7 s. 820]]</li>
<li><b>Free radicals.</b> Oxygen-derived radicals may play a role in ischaemia–reperfusion injury. [[K7 s. 819]] Mannitol, which can scavenge them, may lessen the injury and is often added to both the cardioplegia and the circuit prime. [[K7 s. 819–820]]</li></ul>
<h3>De-airing and the first ejection</h3>
<p>In open-heart procedures, it is critical to de-air and vent the cardiac chambers before and during the first ejection. [[K7 s. 818]] The aim is to prevent coronary air embolism and cerebral air embolism, which can cause stroke. [[K7 s. 818]] Air in coronary bypass grafts must also be removed. [[K7 s. 818]]</p>
<p>Even a small air bubble can impair ventricular function at the end of CPB, depending on its volume and location. [[K7 s. 818]] In a supine patient, the right coronary ostium lies higher in the aortic root, so air passes there more easily than to the left ostium. [[K7 s. 818]]</p>
<h3>If the heart does not contract well</h3>
<p>Besides inadequate protection, incomplete washout of cardioplegia or failure to allow the heart time to recover can also cause asystole, conduction block or weak contraction. [[K7 s. 820]] Delivering an excessive volume of high-potassium solution can lead to systemic hyperkalaemia persisting after bypass. [[K7 s. 820]] Calcium salts partly counteract the effect of hyperkalaemia, but excess calcium can aggravate myocardial injury. [[K7 s. 820]] In the usual course, performance improves over time as the cardioplegia components are cleared from the heart. [[K7 s. 820]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-yanit"><h2>Which systems are activated when the circuit contacts blood?</h2>
<p class="intro">The start of CPB is accompanied by a rise in stress hormones and systemic inflammation of varying severity. [[K7 s. 807]] The magnitude of the response may be influenced by depth of anaesthesia, blood pressure, the type of surgical repair and whether pump flow is pulsatile. [[K7 s. 820]]</p>
<div class="viz"><h3>Select which system is activated at the circuit surface</h3><div data-viz="kl04a_yanit">${KL04A_OKUMA.yanit.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<ul><li><b>Endocrine response.</b> Levels of catecholamines, cortisol, arginine vasopressin and angiotensin are increased. [[K7 s. 820]]</li>
<li><b>Humoral response.</b> The complement, coagulation, fibrinolytic and kallikrein systems are activated. [[K7 s. 820]] Contact of blood with the inner surface of the circuit stimulates the alternative (C3) and classical pathways of complement. [[K7 s. 821]] The classical pathway also activates the coagulation cascade, platelets, plasminogen and kallikrein. [[K7 s. 821]]</li>
<li><b>Cellular response.</b> Mechanical trauma within the circuit activates platelets and leucocytes, and production of oxygen-derived free radicals increases. [[K7 s. 821]] A systemic inflammatory response resembling that in sepsis or trauma may develop. [[K7 s. 821]]</li>
<li><b>Bleeding tendency.</b> CPB alters the glycoprotein receptors on the platelet surface and reduces their number. [[K7 s. 821]] The resulting dysfunction probably increases perioperative bleeding and aggravates other accompanying coagulation disorders. [[K7 s. 821]]</li></ul>
<h3>Does attenuating the response change the clinical outcome?</h3>
<p>Removal of leucocytes reduces inflammation and may reduce complications. [[K7 s. 821]] In some studies, leucocyte-depleted blood cardioplegia improved myocardial protection. [[K7 s. 821]] Haemofiltration appears to be beneficial in children, and this is thought to be related to the removal of inflammatory cytokines. [[K7 s. 821]]</p>
<p>Radical scavengers such as high-dose vitamins C and E and mannitol have improved outcomes in some studies, but their use for this purpose remains investigational. [[K7 s. 821]] Systemic corticosteroids before and during bypass can modify the inflammatory response. [[K7 s. 821]] The benefit of routine systemic corticosteroid or statin use for patient outcomes is debated. [[K7 s. 821]]</p>
<p>The protease inhibitor aprotinin has reduced inflammation and surgical bleeding after CPB. [[K7 s. 821]] The book reports that mortality increased when its use spread beyond licensed indications and that the drug is no longer available in North America. [[K7 s. 821]]</p>
<div class="note plain"><b>Atlas note · Aprotinin in Europe.</b> The book says aprotinin is not available in North America; the European Medicines Agency lifted the suspension in 2012. In Europe, the drug may be used with a restricted indication for isolated CABG in adults at high risk of major blood loss.</div>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-ilac"><h2>Drug levels at the start and during bypass</h2>
<p class="intro">The causes of the sudden change in concentration seen when the circuit first joins the circulation differ from those of the accumulation that develops over time with an ongoing infusion. [[K7 s. 821–822]]</p>
<div class="viz"><h3>Compare blood drug concentrations at the start of CPB and as bypass continues</h3><div data-viz="kl04a_ilac">${KL04A_OKUMA.ilac.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curves show direction only; the book gives no numerical values. [[K7 s. 821–822]]</p></div>
<p><b>The first minutes.</b> The plasma and serum concentration of most water-soluble drugs falls rapidly at the start of CPB; nondepolarising muscle relaxants are an example. [[K7 s. 821]] For most lipid-soluble drugs, for example fentanyl and sufentanil, this change may be clinically insignificant. [[K7 s. 821]]</p>
<p>Haemodilution suddenly increases the volume of distribution and protein binding decreases. [[K7 s. 821]] As tissue perfusion changes, redistribution between the peripheral and central compartments also changes. [[K7 s. 821]] Some drugs, such as opioids, bind to circuit components, but the effect of this on blood concentration is negligible. [[K7 s. 821]] For the basic concepts of distribution, see the lesson <a href="#/dersler/farmakoloji/06b">Compartment models</a>.</p>
<p><b>When heparin is given.</b> Heparin causes the release and activation of lipoprotein lipase. [[K7 s. 821]] This enzyme breaks down plasma triglycerides into free fatty acids. [[K7 s. 821–822]] Free fatty acids can compete with drugs for binding to plasma proteins and can bind free calcium ions. [[K7 s. 822]]</p>
<p><b>While the infusion continues.</b> Reduced hepatic and renal perfusion slows elimination, while hypothermia slows metabolism. [[K7 s. 822]] With an infusion at a constant rate, the blood concentration therefore usually rises progressively. [[K7 s. 822]] This can be seen even with target-controlled infusion, which is adjusted to keep the effect-site concentration constant. [[K7 s. 822]] The model’s pharmacokinetic data come from patients not undergoing CPB, but target-controlled infusion of propofol may be an exception to this general trend. [[K7 s. 822]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-guven"><h2>What risk can you anticipate at each stage of surgery?</h2>
<p class="intro">Manipulation of the heart and great vessels can alter the circulation markedly. [[K7 s. 810]] By following which step the surgeon is at, the anaesthetist can anticipate the problem specific to that step. [[K7 s. 810]]</p>
<div class="viz"><h3>Select a surgical step and follow the arterial pressure trace</h3><div data-viz="kl04a_guven">${KL04A_OKUMA.guven.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The pressure trace is schematic; the book gives no numerical values. [[K7 s. 808–810]]</p></div>
<h3>Preparation and going on bypass</h3>
<ul><li><b>Functional reserve.</b> Exercise tolerance, measures of contractility such as ejection fraction, the location and severity of coronary stenoses, wall motion, end-diastolic pressures, cardiac output, and valve areas and gradients are assessed together. [[K7 s. 807]] Two-dimensional multiplane TEE can show regional and global ventricular function, chamber size, valve anatomy and intracardiac air. [[K7 s. 808]] <a href="#/dersler/klinik/04b">Preparation and perioperative TEE</a></li>
<li><b>Redo sternotomy.</b> The right ventricle or a previous coronary graft may be adherent to the sternum. [[K7 s. 807–808]] Because these structures may be injured as the sternum is reopened, blood must be immediately available for transfusion. [[K7 s. 807–808]]</li>
<li><b>Induction and cannulation.</b> Anaesthetic requirement is variable. In advanced loss of function, anaesthetics are given in small incremental doses, and tolerance to inhalational agents generally falls as ventricular function declines. [[K7 s. 808]] While the heart and venae cavae are manipulated, ventricular filling may be impaired and hypotension may develop. [[K7 s. 808]] In tamponade, induction of general anaesthesia can trigger severe hypotension and cardiac arrest. [[K7 s. 809]]</li>
<li><b>Haemostasis plan.</b> Anticoagulation must be achieved before CPB begins to prevent acute disseminated intravascular coagulation and clot formation in the pump. [[K7 s. 808]] Reoperation, existing coagulopathy, a long and complex procedure, or refusal of blood products (for example in Jehovah’s Witnesses) are situations in which antifibrinolytic therapy may be especially useful. [[K7 s. 808]] A high bleeding risk because of recent administration of a glycoprotein IIb/IIIa inhibitor (abciximab, eptifibatide or tirofiban) also belongs in this group. [[K7 s. 808]]</li></ul>
<h3>Bleeding after bypass and protamine</h3>
<ul><li><b>Protamine.</b> Some adverse haemodynamic effects are immune-mediated. [[K7 s. 808]] When protamine is given slowly over 5–10 minutes, adverse haemodynamic effects are usually minimal. [[K7 s. 808]] Vasodilatation caused by rapid administration can usually be corrected with blood from the pump oxygenator and a small dose of phenylephrine. [[K7 s. 808–809]] In severe reactions, myocardial depression and marked pulmonary hypertension may develop. [[K7 s. 809]] The risk may be higher in patients with diabetes who have previously used protamine-containing insulin such as NPH. [[K7 s. 809]]</li>
<li><b>Ongoing bleeding.</b> Bleeding is common after bypass lasting more than two hours and often has multiple causes. [[K7 s. 809]] A surgical bleeding source, incomplete reversal of heparin, thrombocytopenia, platelet dysfunction and a coagulation defect due to hypothermia are investigated. [[K7 s. 809]] A previously unrecognised haemostatic disorder, a new factor deficiency or hypofibrinogenaemia may also be responsible. [[K7 s. 809]]</li>
<li><b>Drain monitoring.</b> In the absence of a haemostatic defect, chest drainage above 250–300 mL/h (10 mL/kg/h) in the first two hours is excessive and may require surgical re-exploration. [[K7 s. 809]] If blood collects in a poorly drained area, tamponade may develop and the chest may need to be reopened immediately. [[K7 s. 809]]</li></ul>
<h3>Changes of direction in shunt and vascular surgery</h3>
<ul><li><b>Right-to-left shunt.</b> Acidosis, hypercapnia, hypoxia, increased sympathetic tone and high mean airway pressures, which raise pulmonary vascular resistance, are avoided. [[K7 s. 809]] Hyperventilation with 100% oxygen and the resulting hypocapnia are usually effective in lowering resistance. [[K7 s. 809]] In a left-to-right shunt, on the other hand, systemic vasodilatation and a rise in pulmonary resistance may be beneficial. [[K7 s. 809]]</li>
<li><b>Aortic surgery.</b> When the aorta is clamped, the sudden rise in left ventricular afterload can cause acute left ventricular failure and ischaemia, particularly in ventricular dysfunction or coronary disease. [[K7 s. 809]] The most marked haemodynamic instability is seen after the clamp is opened. [[K7 s. 809–810]] A sudden fall in afterload, bleeding and vasodilating acidic metabolites released from the ischaemic lower body can produce severe systemic hypotension. [[K7 s. 809–810]]</li>
<li><b>Carotid surgery.</b> In anaesthetic management, priority is given to keeping both cerebral and cardiac perfusion adequate. [[K7 s. 810]]</li></ul>

</section>
<section class="wrap blk ders-sec" id="kl04a-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="kl04a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl04a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><b>Opening question</b><p>The aortic clamp is about to be released. As you prepare to separate from bypass, you see air in the heart chambers. What do you do? If the first contractions are weak, how do you differentiate the possible causes? [[K7 s. 816–820]]</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Discuss de-airing the cardiac chambers and grafts with the surgical team, including venting the heart before and during the first ejection. [[K7 s. 818]]</li>
<li>Lower perfusion pressure before the clamp is released; after release, bring it first to about 40 mmHg, then gradually to about 70 mmHg. [[K7 s. 820]]</li>
<li>Allow the heart to recover for 5–10 minutes while empty, and correct hypoxaemia and acidosis before separation. [[K7 s. 820]]</li>
<li>Assess ventricular function with TEE, and consider ischaemia, coronary air embolism, graft occlusion or kinking, and reperfusion injury. [[K7 s. 816–818]] Also take into account incomplete washout of cardioplegia and persisting hyperkalaemia. [[K7 s. 820]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Mark the cross-clamp, the aortic valve and the coronary sinus, and draw the entry sites of antegrade and retrograde cardioplegia. [[K7 s. 817–819]]</div>
<div class="note plain"><b>Additional questions</b><ul><li>In a supine patient, which coronary ostium is air more likely to enter? [[K7 s. 818]]</li><li>Why is ventricular distension together with fibrillation particularly harmful? [[K7 s. 818]]</li><li>How does the time course distinguish stunned myocardium from myocardial necrosis? [[K7 s. 816–817]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl04a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Monitor the reservoir level to prevent the roller pump from delivering air. Use the flowmeter to measure actual flow from the centrifugal pump. [[K7 s. 812–814]]</li>
<li>The oxygen fraction in the gas mixture allows PaO₂ to be adjusted, and the gas flow through the oxygenator allows PaCO₂ to be adjusted. [[K7 s. 813]]</li>
<li>Hypothermia reduces basal myocardial oxygen consumption, and potassium cardioplegia stops electrical and mechanical work. [[K7 s. 817–818]]</li>
<li>De-airing the heart, increasing reperfusion pressure gradually and allowing it to recover while empty are parts of preparation for separation. [[K7 s. 818–820]]</li>
<li>CPB can trigger inflammation and platelet dysfunction, and can alter the distribution and elimination of drugs. [[K7 s. 820–822]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="04a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/03h">← Anaesthesia for the heart transplant recipient and perioperative syncope assessment</a><a href="#/dersler/klinik/04b">Next: Preparation, monitoring and perioperative TEE in adult cardiac surgery →</a></nav></section>`
};
